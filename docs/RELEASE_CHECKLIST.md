# Indicia: from this repo to live in both stores

Ordered. **[repo]** = already done in the repo (W29-R and before), only re-check. **[owner]** = needs your accounts or a
decision; nobody else can do it. Detail for the backend steps is in `docs/GO_LIVE.md`; listing text, screenshots and
form answers are in `docs/store/`.

## 0. Decisions first (they are hard to change later)

- [ ] **[owner] Subscription name.** The app says "Detective Plus" (EN) and "Dedektif Plus" (TR), but TR calls the
      player "Komiser". Pick "Dedektif Plus" or "Komiser Plus" before the store products get their display names. If
      Komiser: the TR strings (`src/i18n/tr.ts`, `src/i18n/shell.ts`, `src/features/*/strings.ts`, grep "Dedektif Plus")
      and `docs/store/copy.tr.md` change together.
- [ ] **[owner] Bundle id / package** `com.hellocotidie.indicia` (`app.json`). Permanent after the first upload.
- [ ] **[owner] Store name.** "Indicia: Murder Mystery" / "Indicia: Cinayet Dedektifi" must be free in App Store Connect;
      reserve it early (creating the app record reserves it).
- [ ] **[owner] Web domain** for the privacy, terms and support pages and share links (e.g. `indicia.app`).

## 1. Repo state (re-check before every store build)

- [x] **[repo]** Version `1.0.0` in `app.json`; build numbers are kept by EAS (`appVersionSource: remote`,
      production `autoIncrement`), so never edit `ios.buildNumber` / `android.versionCode` by hand.
- [x] **[repo]** `eas.json`: development / preview / production, each on its own EAS environment; Node 22.14.0;
      production Android = app bundle; `eas submit` to Play's internal track as a draft.
- [x] **[repo]** Release guard in `app.config.js`: no store build without API, Supabase, RevenueCat (per platform) and
      share URL variables, none pointing at localhost, no RevenueCat `test_`/`sk_` key.
- [x] **[repo]** iOS: iPhone only (`supportsTablet: false`, reasons in `docs/store/PRIVACY_ANSWERS.md`), portrait, dark,
      `ITSAppUsesNonExemptEncryption: false`, `CFBundleLocalizations` en + tr with localized display name
      (`locales/*.json`), privacy manifest (`ios.privacyManifests`: required-reason APIs and collected data).
- [x] **[repo]** Android: adaptive icon with the art inside the safe zone + Android 13 themed icon, monochrome
      notification icon tinted brass, permissions trimmed (microphone, storage, overlay, media foreground service,
      AD_ID blocked; kept: internet, vibrate, notifications, boot-completed for reminders, billing).
- [x] **[repo]** Splash: INDICIA wordmark on `#111315` (`assets/art/icon/splash.png`, preview in
      `docs/store/release/splash-preview.jpg`). Regenerate icons and splash with `python scripts/store/icons.py`.
- [x] **[repo]** Listing kit: copy EN/TR, 6 screenshots per language (iPhone 6.9" slot + Play), Play feature graphic,
      privacy/data-safety/age-rating answers, legal pages in `public/`.
- [ ] **[repo, next wave]** In-app links to the privacy policy and terms on the Plus screen (`app/premium.tsx`) and in
      Settings. Apple rejects auto-renewing subscriptions without them (Guideline 3.1.2). Use the URLs from step 2.
- [ ] **[repo, next wave]** `npx expo install expo-dev-client` if you want development builds (the development
      profile needs it). Not needed for preview/production.
- [ ] **[repo]** Launch day for the daily cold case: set `COLD_EPOCH` in `server/cold/calendar.ts` to the public launch
      date (Europe/Istanbul day, `YYYY-MM-DD`), then `npm run check` and `npm run sync:functions`, and deploy the
      function (step 4). Case #1 shows on that day.
- [ ] **[repo]** `npm run check`, `npm run simulate:budget -- --strict`, `npx tsx server/content/playthrough.ts` green
      on the commit you build.

## 2. Accounts and web pages

- [ ] **[owner]** Apple Developer Program (individual or organisation) and Google Play Console developer account.
      A **new personal** Play account must run a closed test with at least 12 testers for 14 days before it may
      publish to production; start that clock early (step 7).
- [ ] **[owner]** Agreements, tax and banking in App Store Connect (Paid Apps agreement) and a Play payments profile.
      Subscriptions cannot be sold until these are active.
- [ ] **[owner]** Fill the `[[…]]` fields in `public/privacy.html`, `terms.html`, `support.html` (legal name, contact
      email, date; delete the AI line if no AI provider is set) and have them read by someone who can sign them off.
- [ ] **[owner]** Publish the web build (`npx expo export --platform web`, with the production env vars) to the domain,
      so `/privacy.html`, `/terms.html`, `/support.html` resolve.

## 3. Backend (detail: `docs/GO_LIVE.md` steps 1–4)

- [ ] **[owner]** Supabase project in the EU, `supabase db push`, `npm run seed:cases`, auth settings (anonymous on),
      function secrets, `supabase functions deploy api`, smoke test.
- [ ] **[owner] W32-S, "Keep your file"** (`docs/GO_LIVE.md` §2.5–2.8): Supabase **Allow manual linking** on; Apple
      provider on with Client ID `com.hellocotidie.indicia`; Sign in with Apple capability on the App ID; a Sign in with
      Apple key (.p8) → `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY`, `APPLE_CLIENT_ID` function secrets; Google
      Cloud consent screen published + a **Web** OAuth client with redirect `https://<ref>.supabase.co/auth/v1/callback`,
      its id/secret in Supabase's Google provider; redirect URL `indicia://**` allowed. Then the device checks in
      `docs/handoff/W32-S.md`.

## 4. Store products and RevenueCat (detail: `docs/GO_LIVE.md` step 5)

- [ ] **[owner]** App records: App Store Connect (bundle id above, primary language English, add Turkish) and Play
      Console (same package).
- [ ] **[owner]** Subscriptions `indicia_plus_monthly`, `indicia_plus_annual` in one subscription group (iOS) / with a
      base plan each (Play); display names EN + TR with the name chosen in step 0; review screenshot = the Plus screen.
- [ ] **[owner]** RevenueCat: both apps, entitlement **`plus`**, offering `default` with both packages, webhook to the
      function, secret key into `REVENUECAT_SECRET_KEY`.

## 5. EAS

- [ ] **[owner]** `npm i -g eas-cli`, `eas login`, `eas init` (commit the `extra.eas.projectId` it writes).
- [ ] **[owner]** Variables, once per environment (`preview` and `production`; values from steps 2–4, the anon key
      and RevenueCat public keys are public by design, still keep them out of git):
      ```sh
      eas env:create --environment production --name EXPO_PUBLIC_API_URL --value https://<ref>.supabase.co/functions/v1/api --visibility plaintext
      eas env:create --environment production --name EXPO_PUBLIC_SUPABASE_URL --value https://<ref>.supabase.co --visibility plaintext
      eas env:create --environment production --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value <anon> --visibility sensitive
      eas env:create --environment production --name EXPO_PUBLIC_REVENUECAT_IOS_KEY --value appl_... --visibility sensitive
      eas env:create --environment production --name EXPO_PUBLIC_REVENUECAT_ANDROID_KEY --value goog_... --visibility sensitive
      eas env:create --environment production --name EXPO_PUBLIC_SHARE_URL --value https://<domain> --visibility plaintext
      # W32-S: which sign-ins "Keep your file" offers, once they are set up in Supabase (unset = the feature stays closed)
      eas env:create --environment production --name EXPO_PUBLIC_SIGNIN_PROVIDERS --value apple,google --visibility plaintext
      ```
      No Google client ids go into the app: Google sign-in runs on Supabase's hosted page (the web client id and
      secret live in the Supabase dashboard only).
      Same for `--environment preview` (RevenueCat keys optional there: without them preview uses the test store).
- [ ] **[owner]** Credentials: let EAS create and keep them (iOS distribution certificate and profile, Android upload
      keystore) on the first `eas build`. Back up the Android keystore (`eas credentials`).

## 6. First builds

- [ ] **[owner]** `eas build --profile preview --platform all`: install on a real iPhone and Android phone, play the
      tutorial, a free case and a co-op room; reminders; delete account.
- [ ] **[owner]** `eas build --profile production --platform all`.

## 7. Testing tracks

- [ ] **[owner]** iOS: `eas submit --platform ios --profile production` → TestFlight. Internal testers first; sandbox
      purchase, renewal, cancel, restore (`docs/GO_LIVE.md` 5.7).
- [ ] **[owner]** Android: upload the **first** `.aab` by hand in Play Console (the API cannot create the first release),
      then `eas submit --platform android` puts later builds on the internal track as drafts. Licence testers for
      purchases. New personal account: closed test, 12+ testers, 14 days.

## 8. Listings (copy from `docs/store/`)

- [ ] **[owner]** Name, subtitle, promo text, description (+ the Terms/Privacy footer line), keywords, what's new:
      `copy.en.md`, `copy.tr.md`. Play: title, short and full description, release notes.
- [ ] **[owner]** Screenshots: `docs/store/shots/<lang>/ios-67/` into the iPhone 6.9" slot, `play/` 01–06 as phone
      screenshots, `play/feature-1024x500.jpg`, Play icon `assets/art/icon/icon-512.png`. Tick the spoiler checklist in
      `docs/store/README.md` once more.
- [ ] **[owner]** App Privacy, Data safety, age rating, export compliance, target audience, ads = no:
      `docs/store/PRIVACY_ANSWERS.md`. Privacy, support and marketing URLs (step 2).
- [ ] **[owner]** App Review notes (no login needed, where Plus is): `copy.en.md` → "App Review notes".
- [ ] **[owner]** Category: Games → Puzzle (secondary Adventure); Play tags Detective, Mystery, Puzzle.

## 9. Ship

- [ ] **[owner]** `COLD_EPOCH` = launch day deployed (step 1) before the release goes live.
- [ ] **[owner]** Submit for review (iOS: attach both subscriptions to the version, since first subscriptions are
      reviewed with a binary); Play: promote to production (staged rollout 20% → 100%).
- [ ] **[owner]** Release manually once both are approved, so both stores open the same day.
- [ ] **[owner]** Day one: Edge logs, `ai_cost_daily`, RevenueCat events, first reviews.
