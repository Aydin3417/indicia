# Indicia — Code, correctness, security, performance and release readiness review

Reviewer area: code quality, correctness, security, performance, native/release readiness. Date: 2026-11-29.
Method: I read `server/` (service, http, store, billing, ai, engine v2 actions/projection/coop), `src/` (api client,
desk store, purchases, art, sound), `app/` (root, desk layout, join, premium, settings) and `supabase/` (migrations,
Edge entry). I also ran things: `npm run check` (green: typecheck, boundary, validator, 129/129 tests, 54 s), a dev API
on :8823 with curl against a live Kessler session, a timing of the case validator, `npx expo export --platform android`
(passes) and `npx expo-doctor` (inconclusive: it needs the Expo API, the network dropped, and it timed out).

## Verdict

The **game engine is in good shape**: a clean, deterministic, server-authoritative design, a projection layer that
really does keep the solution off the client, a strong validator, and solid engine tests. I found no path where the
client can read the killer or any answer key before the verdict. The AI classifier can't be steered into anything
useful.

The **product around the engine has never left localhost**, and it will not run in production as it stands. Four
things block any live launch:

1. The app has **no real sign-in**. It only sends `dev.<uuid>` tokens, and the Edge Function rejects them.
2. The Supabase schema needs a **`cases` table that nothing ever fills**, so every session insert fails its foreign key.
3. Each new Edge isolate **checks every case on its first request**, which costs about 2.3 s of CPU. That is over
   Supabase's per-request CPU budget.
4. On more than one instance, **concurrent writes overwrite each other**. The lock lives in memory, the whole state is
   upserted, and even a GET writes the state back.

Also, the project is **not under version control**, and **no native build has ever been made**. Together with the
blockers, that puts it about 3–5 focused weeks of engineering from a TestFlight or Play internal track. Content is not
the bottleneck.

Severity: critical = blocks launch or loses data · high = will hurt real users or revenue soon · med · low.
Effort: S ≤ 1 day · M 2–5 days · L > 1 week.

---

## Findings

### Critical

**C1 — No production authentication; identity is a device-local dev token** · critical · M
`src/api/client.ts:24-37`, `server/http/app.ts:71-80`, `supabase/functions/api/index.ts:14`
- Scenario: you deploy the Edge Function (`allowDevAuth: false`). Every request carries `Bearer dev.<uuid>`, and
  `authenticate()` returns null. The result is 401 on `/cases`, so the app never gets past the first screen.
- Even locally, the "account" is a random token in AsyncStorage. Reinstalling, clearing data or tapping Settings →
  Reset (`app/settings.tsx:105`) throws away all progress and stars. Plus is lost as well until a restore succeeds.
- Fix: add `@supabase/supabase-js` auth in the app. Start every player with an anonymous sign-in
  (`signInAnonymously`), then offer to link Sign in with Apple / Google. Send the access token, and refresh it.
- Server side: verify the JWT locally against Supabase's JWKS with `jose`, instead of calling `/auth/v1/user` on every
  request (see H2).
- Keep `dev.` tokens behind `allowDevAuth` only.

**C2 — Schema foreign keys point at a `cases` table that is never seeded** · critical · S
`supabase/migrations/0001_init.sql:103` (`game_sessions.case_id references public.cases(id)`), `:167`
(`case_results`), `:40` (`case_versions`). `SupabaseStore.saveSession` (`server/store/supabaseStore.ts:43-62`).
- Scenario: the first `POST /sessions` on Supabase fails with an FK violation and returns 500. The truth comes from the
  TypeScript bundle (`server/cases/index.ts`), and no code or migration ever inserts rows into `cases`.
- `case_version int not null` and the user FKs to `auth.users` are fine once C1 is done.
- Fix, either of:
  - add a seed migration that writes `cases` rows for `kessler-workshop`, `first-watch` and `fennick-yard` (plus a
    deploy step that upserts them on every case release), or
  - drop the FKs on `case_id`.
- Also run the store once against a local `supabase start` before going live. `SupabaseStore` says in its own header
  that it has never been run.

**C3 — Case validation runs inside the first request of every Edge isolate (~2.3 s CPU)** · critical · S
`server/cases/index.ts:37-52` (`loadRegistry(validateCase)`), called from `GameService.cases()` (`server/service.ts:103`)
- Measured with `validateCase` per case: kessler 553 ms, first-watch 61 ms, fennick 1,687 ms, **2.3 s in total**. The
  first dev request took 5.7 s.
- Supabase Edge Functions allow about 2 s of CPU per request. Every cold isolate would hit the limit and return 546 /
  WORKER_LIMIT on its first request, which will often be `/cases` or `/me`. The cost grows with every case you add.
- Fix: validate in CI and at build time (it is already in `npm run check`). At runtime, only hash and freeze the cases,
  or compare against a hash manifest made when you run `sync:functions`.

**C4 — Concurrent writes on more than one instance silently lose actions** · critical · M
`server/store/store.ts:51-58` (`KeyedMutex`, in-process), `server/service.ts:355-365` (`viewV2` writes the full state on
a GET), `server/service.ts:387-426` (`actV2`), `server/store/supabaseStore.ts:43-62` (blind upserts, three requests, no
transaction)
- How it happens: Supabase runs several isolates at once. A co-op teammate's action lands on isolate A while your
  `GET /v2` refetch (fired by your pulse) lands on isolate B. Both read version N, A writes its action and then B writes
  back its stale copy (only the `seen` marker changed). The action, its spent minutes and its found facts are gone.
- Solo play hits it too, for example a `refresh()` after a refusal racing the next tap.
- `ARCHITECTURE.md §4` admits the gap. I could not reproduce it locally because file I/O takes microseconds, but with
  50–150 ms PostgREST round-trips the window is wide open.
- `saveSession` also writes `game_sessions`, then `session_state`, then `case_results` as separate requests. If one
  fails partway, they no longer agree.
- Fix:
  - give `session_state` a `rev` column and save through an RPC
    `save_session(p_id, p_expected_rev, p_state, …)`. It should update all three tables in one transaction
    `where rev = p_expected_rev`, and the server retries on a conflict (re-run the action on the fresh state).
  - stop saving on GET: keep `seen` and `lastSeen` in `session_players`, or in a small separate table.

**C5 — The project is not a git repository** · critical · S
Nothing is under version control: no history, no backup, no way to review or bisect, and no CI. One bad agent edit or a
disk failure loses the project. Fix: run `git init`, add a private remote, protect `main`, and add a CI job that runs
`npm run check` and `expo export`.

### High

**H1 — Any content edit strands every open investigation** · high · M
`server/service.ts:228` (hash mismatch → "earlier edition … can no longer continue"), `server/cases/index.ts:28-32`
- A session is pinned to the SHA of the whole `CaseDefinition`. Fixing one Turkish typo in Kessler changes the hash, so
  every player midway through Kessler gets `desk.error.edition` and has to start over. On a live game that means content
  hotfixes cost you players.
- Fix: keep earlier editions loadable. The unused `case_versions` table was designed for exactly this: store each
  published def by hash and load the session's own edition. Or split the hash into a "logic" part (ids, accepts,
  breaks, clock) and a "text" part, and pin only the logic hash.

**H2 — Latency and cost on Supabase: 12–20 sequential round-trips per tap, N+1 loads, full state on every pulse** · high · M
`server/http/app.ts:77`, `server/service.ts:93-97, 215-232, 241-246, 387-426`, `server/store/supabaseStore.ts:17, 64-75`
- One `press` does, in order:
  - an auth fetch;
  - `getProfile` for the locale;
  - `getSession` (2 requests);
  - the owner's profile and every other player's profile;
  - `saveSession` (2–3 requests);
  - `touch`;
  - `presence` twice;
  - `getProfile` again inside `emit`.
- That is about 1 s per tap from Europe to a US project. `prefer: return=representation` also echoes the whole state
  JSON back on every save.
- `listSessions` loads every session's full state one at a time (up to 100 sessions, 2 requests each), and both
  `/cases` and `/me` call it. HQ will get slower the more a player plays.
- `GET /pulse` (every 2.5 s per co-op member) loads the full session plus members just to read `version`.
- Fix:
  - verify JWTs locally (C1);
  - cache profiles per request;
  - one RPC that returns session, members and presence;
  - use `return=minimal`;
  - give `listSessions` a light row query (`game_sessions` + `case_results`, no state) for the lists;
  - let pulse read `session_state.version` only, or move to Supabase Realtime;
  - put the Supabase project in the EU (players and Mixpanel are EU).

**H3 — RevenueCat webhook path is fragile** · high · S
`server/billing.ts:69-80`, `server/service.ts:768-777`, `supabase/functions/api/index.ts`
1. Supabase Edge Functions check for a Supabase JWT by default. RevenueCat's webhook doesn't carry one, so it gets 401
   and Plus renewals and expirations never arrive. There is no `supabase/config.toml` with `verify_jwt = false`, and no
   deploy note about it.
2. The server trusts the event body and its order. A delayed or retried `EXPIRATION` that arrives after a `RENEWAL`
   takes Plus away from a paying user.
3. Refunds (`CANCELLATION` with `cancel_reason: CUSTOMER_SUPPORT`) and `TRANSFER` are ignored, so refunded users keep
   Plus until the expiry date.
4. An event with no `entitlement_ids` grants Plus for any product.
5. `grace_period_expires_date` is ignored, so users in a billing grace period lose access early.
- Fix: treat the webhook only as a "something changed for user X" signal. After checking the auth header, call
  `fetchEntitlement` (already written) and store what RevenueCat says.

**H4 — Invite links only use the custom scheme** · high · M
`app/desk/[sessionId]/room.tsx:30` (`Linking.createURL('/join/CODE')` → `indicia://join/CODE` in a release build),
`app.json` (no `ios.associatedDomains`, no `android.intentFilters`)
- Scenario: the host shares a co-op invite on WhatsApp or iMessage. `indicia://…` usually isn't tappable, and it does
  nothing for a friend who hasn't installed the app. Co-op is the growth loop, and this link is where it breaks.
- Fix: put a small web page at `https://<domain>/join/CODE` that opens the app or sends people to the store. Add the
  matching apple-app-site-association / assetlinks files, the `associatedDomains` and `intentFilters` config, and share
  the https URL.

**H5 — No request timeout, and actions run one after another** · high · S
`src/api/client.ts:53-75` (bare `fetch`), `src/state/desk.ts:159-193` (global `queue`)
- Scenario: on a train, one request hangs. RN `fetch` has no default timeout, so the queued promise never settles,
  `busy` stays true and every later tap waits behind it. The desk looks frozen until the app is killed.
- Fix: an `AbortController` timeout (about 15 s, longer for `ask`), surfaced as a `network` failure, plus one retry for
  GETs.
- Also `throw` at build time when `EXPO_PUBLIC_API_URL` is unset. Right now a release falls back to `localhost:8787`,
  and that string is in the exported bundle.

**H6 — No account or data deletion and no data export** · high · S
`app/settings.tsx:105` only forgets the local token, so the server profile, sessions and analytics identity are
orphaned. Once sign-in exists (C1), Apple guideline 5.1.1(v) requires deleting the account in the app. GDPR (EU users,
Mixpanel EU) requires erasure. Fix: add `DELETE /me`, which deletes the profile, owned sessions and memberships, sends a
Mixpanel `$delete`, and signs out. Link it from Settings and the privacy policy.

### Medium

**M1 — Hidden-object search can be scripted** · med · S
`server/engine/v2/projection.ts:109-114`, `server/engine/v2/actions.ts:270-286`, `projection.ts:162-167`
- Verified on a live session: once a zone is inspected, the view lists **every** detail, found or not, with `id` and
  `x, y, r`. `POST /v2/detail` for a detail that needs no tool costs **0 minutes**: `d-glasses` returned `cost: 0` and
  `f-glasses`, with no tap.
- Document phrases flagged `subtle` (shown unmarked) still carry their `key`.
- This is a single-player cheat with no leaderboard, but it is cheap to close.
- Fix: send only found details. Make the client send the tap point and let the server hit-test it (as `probe` already
  does). Send `key` only for underlined phrases, or accept a tap position.

**M2 — Rate limits exist only for `ask`, and only per instance** · med · S
`server/service.ts:325-331`
- `/rooms/join` (6-character codes) can be brute-forced.
- `/me/entitlement/sync` can be spammed, which burns RevenueCat API quota.
- `/pulse` and `/v2` aren't limited at all.
- The `recent` Map is per instance and never pruned.
- The quota `countQuestions`→`incrementQuestions` is check-then-act (`service.ts:515-527`), so parallel asks go past it.
- Fix: a Postgres-backed token bucket (an RPC), or Supabase/Cloudflare rate limiting in front. Make the quota check and
  increment one atomic RPC that returns allowed/denied.

**M3 — The AI call runs while the session is locked** · med · S
`server/service.ts:521-529`. `classifyQuestion` (12 s timeout) runs inside `actV2`'s mutex, so every teammate's action
waits behind a slow model call. Fix: classify before taking the lock (it only needs the suspect def), then apply the
result inside it.

**M4 — AI routing may silently never work with Gemini** · med · S
`server/ai/gateway.ts:133-140`. `responseSchema` includes `additionalProperties: false`. Gemini's OpenAPI-subset schema
has historically rejected unknown fields with a 400. Every call would then fall back to keywords, logged only as
`ok:false`, so nobody would notice. Fix: test with a live key, use `responseJsonSchema` (or drop the field for Gemini),
and alert when the `ok:false` share exceeds 5 % (`ai_cost_daily.failures`).

**M5 — The pulse can bring back an older view** · med · S
`src/state/desk.ts:139-150`. `tick` checks `!busy` before fetching the view. An action can start and finish while that
fetch is in flight, and the slower, older view is adopted last, so facts disappear for one 2.5 s cycle. The same goes
for `refresh()` after a refusal. Fix: adopt only if `next.version >= current.version` (and give `seq`, or the new
`rev`, to the GET view too).

**M6 — Memory pressure from large layered art** · med · M
`src/art/components.tsx:106-108, 144` (RN `Image`). There are 30 scene layers at 2000×1640, each about 13 MB once
decoded. A scene draws its layers plus the previous art during a crossfade. Low-end Android (2–3 GB) will drop frames
or get killed. Fix: use `expo-image` (downsampling to the view size, a memory/disk cache, `recyclingKey`), prefetch the
next scene, and ship 1x/2x variants. Profile it on a real low-end Android.

**M7 — The Android keyboard will probably cover the interview input** · med · S
`src/features/interview/InterviewScreen.tsx:201`: `behavior={Platform.OS === 'ios' ? 'padding' : undefined}` with
`edgeToEdgeEnabled: true`. With edge-to-edge (forced on Android 15+), `adjustResize` no longer resizes the window, so
the free-question box sits under the keyboard. Fix: `react-native-keyboard-controller` (`KeyboardAvoidingView` /
`KeyboardStickyView`), then check it on a device.

**M8 — Analytics flush is awaited inside each response** · med · S
`server/http/app.ts:103-106`. Each request waits up to 5 s for Mixpanel. Fix: on Edge, use
`EdgeRuntime.waitUntil(service.flushAnalytics())`; on Node, fire and forget.

**M9 — The client hard-codes case ids** · med · M
`src/art/registry.ts` (generated, ids for all three cases), `src/art/index.ts:37-60` (`EVIDENCE_FALLBACK`),
`src/sound/catalog.ts:67+` (`LOCATION_ROOM`), `app/onboarding.tsx:31` (analytics only).
- Every new case needs an app store release.
- Every install carries all art for every case, including the Plus case. That is 29 MB of art and a 6.7 MB Hermes
  bundle, in a 37 MB export.
- Spoiler alt texts ("The Guadagnini in its open case.") are in the bundle.
- Fix: the server sends art keys and URLs, served from a CDN (Supabase Storage) and cached on first use. Keep only the
  shell art and the tutorial in the bundle.

**M10 — RevenueCat identity handling** · med · S
`app/premium.tsx:36-38`. `Purchases.configure` is called only when the paywall opens, and called again under a new id
after an identity reset. The SDK expects `configure` once at startup and `logIn` / `logOut` after that. Fix: configure
once in the root layout after auth, call `logIn(userId)` when the user changes, and listen with
`addCustomerInfoUpdateListener` → `syncEntitlement`.

**M11 — `supportsTablet: true` with no iPad pass** · med · S
`app.json` (`ios.supportsTablet`, portrait only). App Review often runs iPhone apps that support tablets on an iPad,
and a stretched phone layout gets rejected. Either test the iPad layout (max-width containers) or set it to `false` for
v1.

### Low

| # | Where | Issue | Fix | Effort |
|---|---|---|---|---|
| L1 | `server/engine/v2/coop.ts:194` | A member who is offline (no pulse for 12 s, phone in background) **and** hasn't spent anything today is left out of "everyone done". The day can end without them, and their share is lost. | Keep that member until they explicitly pass, or for a grace period (≥ 2 min). | S |
| L2 | `server/store/store.ts:51`, `service.ts:84` | `KeyedMutex.tails` and `recent` are never pruned, so they leak memory on a long-running Node host. | Delete a key once its tail settles; prune `recent` on a timer. | S |
| L3 | `server/store/fileStore.ts:23` | The tmp file name is per process. Two writes to the same file at once (profile) share one tmp file, and the rename can fail. Dev only. | Add a random suffix. | S |
| L4 | `server/store/supabaseStore.ts:66-67` | History limited to 50 owned + 50 joined, and joined is unordered. | Paginate; order by `updated_at`. | S |
| L5 | `server/service.ts:157` | Plus is checked only at start, so a lapsed subscriber keeps playing an open Plus case (probably fine; decide on purpose). | Document it. | S |
| L6 | `server/dev.ts:18` | The dev server listens on 0.0.0.0 with dev auth and free test purchases on. Anyone on the LAN who learns a token can act as that player. | Bind to 127.0.0.1 unless `HOST` is set. | S |
| L7 | `supabase/migrations/0001_init.sql` | `interrogation_messages`, `investigation_notes`, `final_accusations`, `achievements`, `subscriptions` and `generated_case_queue` are unused v1 tables, and RLS read policies stay on them. | Drop them, or mark them as planned. | S |
| L8 | `.gitignore` | `supabase/functions/_shared/shared/` isn't ignored (the `server` copy is). A stale copy can ship if `sync:functions` is forgotten. | Ignore all of `_shared/`; make deploy run `sync` first. | S |
| L9 | `server/service.ts:800-805` | Display names (seen by teammates) aren't moderated, and there is no report/kick feedback. | A simple profanity filter; the host can already remove a player. | S |

### Checked and found sound (so nobody re-audits them)

- **The truth stays on the server.** `projectV2` sends:
  - no accepted fills, no break tables, no finale `accept` lists;
  - hidden zones only after a probe hit; finale defences only up to the current round;
  - the killer only through the verdict;
  - timeline cards in a shuffle that is checked not to be trivial.
- `check:boundary` holds, and the exported Android bundle contains no `killerId` or answer data.
- **AI prompt injection is harmless.** The model only returns `topicIds`, which are checked against that suspect's
  topics (`gateway.ts:146-147`). `ask()` then checks `topicAvailable` again before opening a topic (`actions.ts:652`),
  so locked or gated topics can't be reached. `tone` is ignored by v2. Model text is never shown to players. The worst
  an injection can do is route to a topic the player could already tap.
- Deduction filings check that the player owns every chip, and a timeline must use each card exactly once. Wrong
  answers cost time and nudges never name the answer. Finale answers need owned items and the lead. Restarting after a
  wrong accusation shows the truth, but that is a design choice, not a leak.
- Webhook secret comparison is constant-time. Entitlements are set only by the server. Dev purchases are off on the
  Edge entry (`billingFromEnv(env, false)`).
- Partly applied actions are thrown away: state mutates in memory, a thrown `ActionError` skips the save, and the next
  request reads the store fresh.
- Sound: AAC loops; the WAV masters are not bundled; it stops in the background; iOS respects the silent switch.

---

## Test gaps and maintainability

- **Untested layers**:
  - `SupabaseStore` (never run against a database);
  - the HTTP auth path with real JWTs;
  - the Edge entry under Deno;
  - the webhook over HTTP;
  - all client code (no jest / RNTL; `src/state/desk.ts` queue and pulse logic in particular);
  - no load or concurrency test;
  - no device or end-to-end test (Maestro would fit).
- **Suggested additions**:
  - a `supabase start` integration test that runs `content/playthrough.ts` through `SupabaseStore`;
  - a concurrency test (two parallel actions plus a GET; the result must contain both actions);
  - a webhook contract test using RevenueCat sample payloads;
  - jest for `desk.ts` (timeout, stale view, refusal → refresh);
  - one Maestro flow: tutorial → Kessler day 1 → co-op join by link.
- **Test speed**: the suite takes 54 s, mostly playthroughs. Split it into `test:unit` and `test:content` so the inner
  loop stays fast.
- **Duplicated code**: `supabase/functions/_shared` is a full copy of `server/`. It matched today (`diff -rq` was clean
  apart from the excluded files), but nothing enforces that. Deploy should always sync first, and CI should fail on
  drift.
- **v1 leftovers**: `engine/state.ts`, `engine/projection.ts`, `legacyResult`, `legacyCrime`, `CaseSummary.crime`,
  `result.score/rating`, the unused tables. Remove them once v1 clients are confirmed gone (there are none).
- **Writing a new case is expensive**:
  - Kessler is about 3,800 lines of TypeScript and Fennick about 2,600.
  - You have to touch: `server/cases/<id>/*`, register in `server/cases/index.ts`, `assets/art/manifest.json` plus
    `npm run art`, `EVIDENCE_FALLBACK`, `LOCATION_ROOM` in `src/sound/catalog.ts`, and EN+TR text for every line.
  - The validator is excellent but it reports errors as text after the fact.
  - What would help:
    - a `npm run case:new <id>` scaffold;
    - a written schema reference (`docs/CASE_AUTHORING.md`) with a worked minimal case (First Watch is close);
    - validator messages with file paths and hints;
    - a playtest CLI that prints the ideal path and the budget curve (`simulate:budget` exists; link it);
    - in time, storing case content as data (`case_versions`) so cases ship without an app release (pairs with M9 and
      H1).

---

## Native and deploy checklist

### Native build (nothing has been built yet)

- [ ] **Git repo and CI** (C5).
- [ ] `eas.json` (development / preview / production profiles), `eas init` (projectId in `app.json`),
      `owner`, `ios.buildNumber` / `android.versionCode` (`autoIncrement`), `runtimeVersion`. Add `expo-updates` if you
      want over-the-air content and bugfix updates.
- [ ] A **development build** (`eas build --profile development`). Expo Go can't run it: `react-native-purchases`
      is a native module.
- [ ] Run `npx expo-doctor` and `npx expo install --check` with a working network (doctor didn't finish here).
      `react-native-screens ^4.30.1` and `react-native-svg ^15.16.0` use `^` instead of SDK-pinned versions; let
      `expo install --fix` pin them.
- [ ] Reanimated 4.7.1 + worklets 0.13.0 + RNGH 3.3 on the New Architecture: smoke test on a device the scene torch
      drag, timeline drag and drop, the sheet gestures and the `FeelOverlay`. There is no `babel.config.js` (fine with
      `babel-preset-expo`, which adds the worklets plugin).
- [ ] **Safe areas and edge-to-edge**: check the bottom TabBar, the interview input dock and full-screen scenes on
      Android 15 gesture navigation and on an iPhone with a Dynamic Island. Fix the keyboard (M7).
- [ ] **Haptics**: `expo-haptics` calls already swallow errors. Check that the strength feels right on iPhone and that
      Android vibration works (no permission is needed for `Haptics`).
- [ ] **Audio**: check `playsInSilentMode: false`, ducking, and crossfades on a device; and behaviour during a phone
      call (interruption).
- [ ] **Memory**: profile Kessler's 30-scene path on a 3 GB Android (M6). App size: assets are about 37 MB, so expect a
      50–60 MB download. If it grows, move case art to a CDN (M9).
- [ ] **Offline**: there is no offline mode (server-authoritative by design). Make sure the "cannot reach HQ" state,
      the timeouts (H5) and retry work, and that a backgrounded app resumes the pulse and refetches on foreground
      (`AppState`).
- [ ] **Deep links**: `indicia://join/CODE` (cold start and warm), then universal / app links (H4). Today an invited
      user who isn't signed in yet will hit 401 until C1 lands.
- [ ] **Icons and splash**: the Android adaptive icon foreground is the full 1024 icon, with no 66 % safe-zone padding,
      so it will be cropped. Make a padded foreground and a monochrome icon. The splash reuses the 512 icon.
- [ ] **iPad**: decide on `supportsTablet` (M11).
- [ ] **Privacy**: iOS privacy manifest (Expo collects the module manifests; check the AsyncStorage
      `NSPrivacyAccessedAPITypes` entry is in the build). App Store privacy labels: identifiers and usage data go to
      Mixpanel. A privacy policy URL. Google Play Data safety form.
- [ ] Set `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_SUPABASE_URL` / `ANON_KEY` and `EXPO_PUBLIC_REVENUECAT_IOS_KEY` /
      `_ANDROID_KEY` per EAS profile, and fail the build when any is missing (H5).

### Going from the file store to live Supabase (exact steps)

1. Create the Supabase project (an **EU** region). Install the CLI, then `supabase init`, `supabase link`.
2. Fix the schema first:
   - seed or drop the `cases` FK (C2);
   - add `session_state.rev` and the `save_session` RPC (C4);
   - add a `consume_question(p_user, p_day, p_limit)` RPC (M2);
   - drop the unused tables (L7).
   Then run `supabase db push` (migrations 0001–0003 plus the new ones).
3. Auth: enable **Anonymous sign-ins** and the Apple and Google providers. Set the redirect URLs for the app scheme. In
   the app, add `supabase-js`, keep the session in AsyncStorage (or SecureStore), and send the access token (C1).
4. Edge Function:
   - remove the runtime validation (C3);
   - verify JWTs with JWKS;
   - add `supabase/config.toml` → `[functions.api] verify_jwt = false`, because the function does its own auth and
     the webhook needs to get through (or use a separate `webhooks` function with verify off);
   - `npm run sync:functions && supabase functions deploy api`.
5. Secrets (`supabase secrets set`):
   - `REVENUECAT_SECRET_KEY`, `REVENUECAT_WEBHOOK_AUTH`, `REVENUECAT_ENTITLEMENT=plus`;
   - `MIXPANEL_TOKEN` (`MIXPANEL_API_HOST` for EU);
   - `AI_PROVIDER` and the key (optional; check M4 first).
   `SUPABASE_URL` / `SERVICE_ROLE_KEY` / `ANON_KEY` are provided by the platform.
6. Smoke test against the deployed URL:
   - run `content/playthrough.ts` pointed at `https://<ref>.supabase.co/functions/v1/api` with a test user's JWT;
   - a co-op join with two accounts;
   - the concurrency test.
7. Look at `ai_cost_daily` and the Edge logs (cold-start CPU, p95 latency) before inviting testers.

### RevenueCat

1. Create the products in App Store Connect and Play Console: `indicia_plus_monthly`, `indicia_plus_annual`. Both
   stores need banking, tax and agreement setup done first.
2. In RevenueCat: the project, both apps, the entitlement `plus`, an offering `default` with monthly and annual
   packages, the public SDK keys copied into the EAS env.
3. In RevenueCat: the webhook URL `https://<ref>.supabase.co/functions/v1/api/webhooks/revenuecat`, with an
   Authorization header equal to `REVENUECAT_WEBHOOK_AUTH`.
4. App: configure once at startup with the Supabase user id, `logIn` / `logOut` on identity changes, a customer-info
   listener → `/me/entitlement/sync` (M10).
5. Server: have the webhook re-fetch from RevenueCat (H3).
6. Test with an App Store sandbox / StoreKit configuration and Play license testers: purchase, renew (sandbox makes
   renewals fast), cancel, refund, restore on a second device. Check that the paywall copy shows store prices (it does
   when packages load) and the required subscription terms and links (Apple 3.1.2: terms of use and privacy links on
   the paywall).

---

## Top 10 actions, ranked

| # | Action | Fixes | Effort |
|---|---|---|---|
| 1 | Put the project under git with a private remote and CI (`npm run check` + `expo export`) | C5 | S |
| 2 | Real auth: Supabase anonymous sign-in + Apple/Google linking in the app; JWKS verification on the server | C1, part of H2 | M |
| 3 | Make the Supabase path actually run: seed or drop the `cases` FK, take validation out of the request path, `verify_jwt` config, a `supabase start` integration test running the playthrough through `SupabaseStore` | C2, C3, H3.1 | M |
| 4 | Optimistic concurrency: `rev` column + transactional `save_session` RPC + retry; stop writing state on GET | C4, M5 | M |
| 5 | First EAS development build on a real iPhone and Android; work through the native checklist (gestures, keyboard, safe areas, memory, audio, icon) | M6, M7, M11 | M |
| 6 | Client resilience: fetch timeouts and retry, build-time env assertion, version-guarded view adoption, foreground refetch | H5, M5 | S |
| 7 | Cut round-trips: per-request profile cache, light `listSessions`, version-only pulse (or Realtime), `return=minimal`, analytics via `waitUntil`, AI call outside the lock | H2, M3, M8 | M |
| 8 | Webhook re-fetches from RevenueCat; configure the SDK once with `logIn`; sandbox-test the purchase, renew, refund and restore cycle | H3, M10 | S |
| 9 | Universal / app links with a web fallback for `/join/CODE`, plus account deletion (`DELETE /me`) and the privacy items | H4, H6 | M |
| 10 | Make cases survive edits and ship without app releases: keep old editions loadable (`case_versions`), move case art to a CDN, add a `case:new` scaffold and authoring doc; then close the scene-detail cheat | H1, M9, M1 | L |
