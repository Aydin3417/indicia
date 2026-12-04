# Indicia — going live (Supabase + RevenueCat)

Exact steps from "runs on localhost" to "testers can play". Everything here needs the owner's accounts; nothing has been
created yet. Code side: wave 10 stream P (`docs/handoff/W10-P.md`). Review context: `docs/review/code.md`.

What the code already does, so you don't redo it:

- the app signs every player in anonymously with Supabase Auth (`src/api/auth.ts`) when `EXPO_PUBLIC_SUPABASE_URL` and
  `EXPO_PUBLIC_SUPABASE_ANON_KEY` are set;
- the `api` Edge Function checks those tokens itself against the project's JWKS (`server/http/auth.ts`);
- cases are hashed, not validated, at runtime; validation runs in `npm run check`;
- saves go through one `save_session` transaction with a rev check (`supabase/migrations/0004_platform.sql`);
- the RevenueCat webhook re-fetches the subscriber from RevenueCat;
- `DELETE /me` erases a player (sessions, profile, quotas, Mixpanel, auth user with its linked Apple / Google identity,
  and Apple's tokens when a code is sent);
- W32-S: "Keep your file" links Sign in with Apple (iOS, native ID token) or Google (Supabase-hosted OAuth + PKCE in the
  system browser) to the anonymous user, so the user id — progress, career, cold-case streak, RevenueCat customer —
  stays; on a new phone the same sign-in opens that file (`POST /me/merge` folds the new phone's guest file into it).
  Design and tests: `docs/handoff/W32-S.md`.

## 0. Before you start

- [ ] `npm run check` is green on the branch you ship.
- [ ] Install the Supabase CLI (`npm i -g supabase` or `scoop install supabase`) and log in (`supabase login`).
- [ ] Optional but recommended: Docker Desktop, so you can run everything once against `supabase start` (step 7).

## 1. Supabase project

1. Create the project in an **EU region** (Frankfurt `eu-central-1`; players and Mixpanel are in the EU). Write down:
   - the project ref (`<ref>`);
   - the URL `https://<ref>.supabase.co`;
   - the **anon** (publishable) key;
   - the **service_role** (secret) key. It must never go into the app or the repo.
2. In the repo root:
   ```sh
   supabase link --project-ref <ref>
   ```
   `supabase/config.toml` is already in the repo. It holds `verify_jwt = false` for the `api` function and turns on
   anonymous sign-ins for local runs.
3. Apply the schema (migrations 0001–0006; 0006 takes every write privilege away from the client roles — all writes go
   through the function with the service role):
   ```sh
   supabase db push
   ```
   0004 drops the unused v1 tables, keys `case_versions` by `(case_id, content_hash)`, and adds `session_state.rev`,
   `game_sessions.summary`, `session_players.seen_seq`, `rate_limits` and the RPCs `save_session`, `consume_question`,
   `adjust_questions`, `rate_hit` and `delete_player`.
4. Seed the cases. This step fills the `cases` rows that every session's foreign key points at, and stores the current
   editions:
   ```sh
   SUPABASE_URL=https://<ref>.supabase.co SUPABASE_SERVICE_ROLE_KEY=<service_role> npm run seed:cases
   ```
   Run it again on every case release. It is idempotent: existing editions are never touched. The server also stores
   an edition the first time a session uses it, so a forgotten seed does not break play.

## 2. Auth settings (Dashboard → Authentication)

1. **Sign In / Providers → Anonymous sign-ins: on.** Without it, the app's first launch fails with "Anonymous sign-in
   failed".
2. **Attack protection:** turn on CAPTCHA for anonymous sign-ins once you have real traffic. This needs the client
   change noted in W10-P. Leave it off for the first testers.
3. URL configuration: Site URL `indicia://`, redirect URLs `indicia://**` (covers `indicia://auth-callback`, where Google
   sign-in returns). For testing in Expo Go also add `exp://**` (remove it before launch if you like).
4. **JWT keys:** new projects sign with asymmetric keys (ES256), and the function reads them from
   `https://<ref>.supabase.co/auth/v1/.well-known/jwks.json`. Nothing to configure.
   - If the project still uses the legacy HS256 secret, either migrate to signing keys (Dashboard → JWT Keys), or set
     `SUPABASE_JWT_SECRET` as a function secret (step 3).

5. **W32-S — Sign In / Providers → "Allow manual linking": on** (the User Signups section of the same page). This is
   what lets a guest link Apple / Google and keep its id. Off → the app says sealing "is not open yet".
6. **Apple** (only if you ship Sign in with Apple; you must if you ship Google on iOS, App Store guideline 4.8):
   - Apple Developer → Certificates, Identifiers & Profiles → Identifiers → `com.hellocotidie.indicia` → enable **Sign in
     with Apple** (EAS turns the capability on by itself on the next build because `app.json` has
     `ios.usesAppleSignIn: true`; check it is ticked).
   - Supabase → Sign In / Providers → **Apple: on**. **Client IDs:** `com.hellocotidie.indicia` (add
     `host.exp.Exponent` while you test in Expo Go). The native flow needs **no** Services ID and **no** secret key (they
     are only for Apple sign-in on the web / Android, which Indicia does not offer).
   - For token revocation on account deletion (Apple asks for it): Keys → **+** → name "Indicia Sign in with Apple",
     tick **Sign in with Apple**, Configure → primary App ID `com.hellocotidie.indicia` → Save → download the `.p8` (only
     once). Note the Key ID and your Team ID. Set the four function secrets in step 3 below.
7. **Google** (iOS and Android):
   - Google Cloud Console → a project for Indicia → Google Auth Platform → **Branding** (app name Indicia, support
     e-mail, privacy policy URL `https://<domain>/privacy.html`, authorised domains `supabase.co` and your domain) →
     **Audience**: External, then **Publish app** (in "Testing" only listed test users can sign in) → **Data access**:
     `openid`, `.../auth/userinfo.email`, `.../auth/userinfo.profile` (no sensitive scopes, so no review).
   - **Clients → Create client → Web application**, name "Indicia (Supabase)". Authorised redirect URI: the callback
     shown on Supabase's Google provider page, `https://<ref>.supabase.co/auth/v1/callback`. Copy the client id and
     secret.
   - Supabase → Sign In / Providers → **Google: on**, Client IDs = the web client id, Client Secret = its secret. Leave
     **Skip nonce check** off.
   - No iOS / Android OAuth clients are needed: the app opens Supabase's own Google page in the system browser
     (`expo-web-browser`) and comes back on `indicia://auth-callback`. (Only if you later switch to native Google
     Sign-In would you add iOS / Android client ids — with the Android SHA-1s from `eas credentials` — to that list.)
8. **App switch:** set `EXPO_PUBLIC_SIGNIN_PROVIDERS` in the EAS environments (`apple,google`; RELEASE_CHECKLIST step 5).
   Unset, the card says sealing is not open yet and the HQ prompt never shows, so a build can ship before the providers
   are ready.

## 3. Edge Function secrets

`SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are provided by the platform. Set the rest:

```sh
supabase secrets set \
  REVENUECAT_SECRET_KEY=sk_... \
  REVENUECAT_WEBHOOK_AUTH='Bearer <long random string>' \
  REVENUECAT_ENTITLEMENT=plus \
  MIXPANEL_TOKEN=<project token> \
  MIXPANEL_API_HOST=https://api-eu.mixpanel.com \
  MIXPANEL_GDPR_TOKEN=<OAuth token for the GDPR deletion API>   # optional; without it only the people profile is deleted
# optional:
#   AI_PROVIDER=gemini GEMINI_API_KEY=...   (check code.md M4 first: Gemini may reject the response schema)
#   SUPABASE_JWT_SECRET=...                 (legacy HS256 projects only)
#   W32-S, Sign in with Apple token revocation on account deletion (all four, or none):
#   APPLE_TEAM_ID=<10-character team id> APPLE_KEY_ID=<key id> APPLE_CLIENT_ID=com.hellocotidie.indicia
#   APPLE_PRIVATE_KEY=<the .p8 file's text; one line with \n escapes works too>
```

- `REVENUECAT_SECRET_KEY` turns on the safe webhook path: every event is re-checked against RevenueCat.
- Without `REVENUECAT_SECRET_KEY`, the event body is trusted. That path is for development only, so never go live without
  the key.

## 4. Deploy the function

```sh
npm run sync:functions          # copies server/ + shared/ into supabase/functions/_shared (gitignored)
node scripts/sync-functions.mjs --check
supabase functions deploy api   # config.toml keeps verify_jwt = false for it
```

Smoke test:

```sh
curl https://<ref>.supabase.co/functions/v1/api/health        # {"ok":true}
curl -i https://<ref>.supabase.co/functions/v1/api/cases      # 401 without a token (expected)
```

Then get a real player token. This creates an anonymous test user:

```sh
curl -s -X POST https://<ref>.supabase.co/auth/v1/signup -H "apikey: <anon>" -H "content-type: application/json" -d '{}'
# → access_token
curl -H "authorization: Bearer <access_token>" https://<ref>.supabase.co/functions/v1/api/me
```

Look at the Edge logs for the first request of a cold isolate. It should be well under the 2 s CPU limit now, because
the cases are no longer validated per isolate.

## 5. RevenueCat

1. Store products: `indicia_plus_monthly` and `indicia_plus_annual` in App Store Connect and Play Console. Banking, tax
   and agreements must be done first.
2. RevenueCat project:
   - add both apps;
   - entitlement **`plus`**;
   - offering `default` with the monthly and annual packages.
3. Copy the public SDK keys into the EAS env as `EXPO_PUBLIC_REVENUECAT_IOS_KEY` and `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY`.
4. Copy the secret API key (v1) into `REVENUECAT_SECRET_KEY` (step 3).
   - W29-M: optionally a free trial / intro offer on the annual product. The paywall words it from the store's own data
     ("1 week free, then ₺449,99 a year") and only shows it to a player the store says is eligible.
   - Products need a price in every storefront you sell in (TRY, EUR, USD …); the app shows the store's formatted price
     as it is and never converts it.
5. Integrations → Webhooks:
   - URL `https://<ref>.supabase.co/functions/v1/api/webhooks/revenuecat`;
   - Authorization header = exactly the `REVENUECAT_WEBHOOK_AUTH` value.

   Send a test event. `TEST` events are acknowledged and ignored.
6. App identity: the app configures the SDK once, with our user id as the RevenueCat app user id (`src/state/hq.ts` →
   `store.configure`). It calls `logIn` when the player changes, and asks the server to re-check when the customer info
   changes. Nothing to set.
7. Project settings → **Restore behavior: "Transfer to new App User ID"** (the default). A guest file's reinstall or new
   phone is a new app user id; Restore must move the subscription to it (`TRANSFER` webhook). W32-S: a sealed file keeps
   its id, and when the player opens a sealed file over a guest one the app calls `logIn(<sealed id>)` and
   `syncPurchases()`; with this setting the receipt moves to the sealed file without a Restore tap.
8. Sandbox test (App Store sandbox testers in App Store Connect → Users and Access → Sandbox; Play license testers in
   Play Console → Setup → License testing). The full checklist with expected results is in `docs/handoff/W29-M.md`:
   - purchase → Plus within seconds (the app syncs, and the webhook confirms);
   - Ask to Buy (sandbox "Ask to Buy" / Play "slow test card") → "waiting for approval", Plus arrives by itself;
   - renewal (sandbox renews fast); billing retry and grace period (turn on Billing Grace Period in App Store Connect);
   - cancel → Plus stays until expiry; a Plus case opened before expiry stays playable after it;
   - refund → Plus ends;
   - delete the app, reinstall, Restore → Plus comes back on the new anonymous id (`TRANSFER`);
   - Restore on a store account that never bought → "No Detective Plus subscription found".

## 6. App build (EAS)

`eas.json` is in the repo (W29-R): development / preview / production profiles, each reading its own EAS environment
(`development`, `preview`, `production`), version numbers kept remotely (`appVersionSource: remote`, production
`autoIncrement`). The full order of steps, with the exact `eas env:create` commands, is `docs/RELEASE_CHECKLIST.md`.

1. `eas init` (links the project and writes `extra.eas.projectId`; commit that change).
2. Create the variables in the **preview** and **production** EAS environments (never in the repo):
   - `EXPO_PUBLIC_API_URL=https://<ref>.supabase.co/functions/v1/api`
   - `EXPO_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co`
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY=<anon>`
   - `EXPO_PUBLIC_REVENUECAT_IOS_KEY` (`appl_…`), `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY` (`goog_…`)
   - `EXPO_PUBLIC_SHARE_URL=https://<your web domain>`
3. `app.config.js` refuses a non-development EAS build (or `INDICIA_RELEASE=1 npx expo export`) when the API or Supabase
   variables are missing, or when the API points at localhost. A **production** build is also refused without the
   RevenueCat key for its platform and the share URL, or with a RevenueCat `test_`/`sk_` key.
4. A development build needs `expo-dev-client`, which is not installed yet (`npx expo install expo-dev-client`).
   Expo Go cannot run `react-native-purchases`. Until then, test on devices with the **preview** profile.

## 7. Before inviting testers

- [ ] Run once against a local stack, if Docker is available. The function sees Auth at an internal URL, so the
      issuer check needs the public one:
      ```sh
      supabase start
      supabase db reset
      SUPABASE_URL=http://127.0.0.1:54321 SUPABASE_SERVICE_ROLE_KEY=<local service key> npm run seed:cases
      npm run sync:functions
      echo INDICIA_JWT_ISSUER=http://127.0.0.1:54321/auth/v1 > supabase/functions/.env.local
      supabase functions serve api --no-verify-jwt --env-file supabase/functions/.env.local
      ```
      Then play a case from a web build with `EXPO_PUBLIC_API_URL=http://127.0.0.1:54321/functions/v1/api`,
      `EXPO_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321` and the local anon key.
- [ ] Concurrency in the real database: two devices in one co-op room tapping at once. Both actions must show up.
      Edge logs may show a `RevConflict` retry, which is fine; a 409 `busy` should be rare.
- [ ] Account deletion: Settings → "Delete my account and data" (two taps). Check that the user is gone from
      Authentication → Users, that their rows are gone, and that the RevenueCat customer is gone (Customers search).
- [ ] Data copy: Settings → Privacy and your data → "Get a copy of my data" (`GET /api/me/export`).
- [ ] W32-S, "Keep your file" on real phones (the full list with expected results is in `docs/handoff/W32-S.md`):
      seal with Apple (iPhone) and Google (iPhone + Android) → Authentication → Users shows the same user id with the
      provider added; delete + reinstall → seal again → the old file opens; a second phone with its own progress →
      the two-files card; sign out; delete a file sealed with Apple → gone from Users, and Indicia gone from the Apple
      ID's "Sign in with Apple" list.
- [ ] `select * from ai_cost_daily` and the Edge logs (cold-start CPU, p95 latency) after the first day.
- [ ] The privacy policy names Supabase (EU) and Mixpanel (EU), and says how deletion works: fill the placeholders in the draft
      `public/privacy.html` (same facts as `docs/legal/privacy.en.md` / `privacy.tr.md`), host them as `<site>/privacy.html` and `<site>/terms.html`, and set
      `EXPO_PUBLIC_LEGAL_URL=<site>` (falls back to `EXPO_PUBLIC_SHARE_URL`; `src/purchases/legal.ts`). Put the same
      links in App Store Connect / Play Console and the App Store description (Apple 3.1.2 wants them in the metadata
      too). Unset, the paywall's privacy link opens the in-app copy and Terms opens Apple's standard EULA.

## Every later release

- Case content changed: `npm run check`, then `npm run seed:cases`, then deploy. Players keep their open
  investigations:
  - a wording-only change keeps the edition (logic hash), and open sessions get the new text;
  - a structural change creates a new edition, and open sessions continue on their own stored edition.
- Server code changed: `npm run sync:functions && supabase functions deploy api`.
- Schema changed: a new numbered migration, then `supabase db push`, before deploying code that needs it.
