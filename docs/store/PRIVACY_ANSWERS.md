# Store questionnaires: privacy, data safety, age rating, export compliance

The answers the App Store Connect and Play Console forms ask for, taken from what the code does at the W29 build.
`public/privacy.html` states the same facts for players; `app.json` → `ios.privacyManifests` declares them in the
binary. If one of these changes, change all three.

What the build does (so the answers can be re-checked):

- **Identity**: anonymous Supabase sign-in on first launch (`src/api/auth.ts`). W32-S: **optional** Sign in with Apple /
  Google ("Keep your file", `src/features/account/`) links that identity to the same user; Supabase Auth then holds the
  provider's user id and the e-mail the provider shares (Apple: e-mail scope only, may be a relay address; no name).
  The game server never stores or reads the e-mail.
- **Server data** (Supabase, EU): player id, game sessions and actions, results, profile (display name for co-op,
  plan, analytics opt-out), daily question quota, rate-limit counters (`supabase/migrations/`).
- **Typed text**: free questions to suspects (sent to the API; to an AI provider only if `AI_PROVIDER` is set, quoted,
  without the player id, `server/ai/gateway.ts`) and the co-op display name (`PUT /me`).
- **Purchases**: RevenueCat SDK with our player id as app user id; the server re-checks with RevenueCat.
- **Analytics**: server-side Mixpanel (EU), events never carry typed text (`server/analytics.ts`); player can turn it
  off in Settings ("Share anonymous usage data", on by default).
- **Not present**: ads, ad SDKs, IDFA/AD_ID (blocked in `app.json`), ATT prompt, location, camera, microphone (blocked),
  contacts, photos, crash-reporting SDK, push notifications (reminders are local only, `src/notify/`).
- **Deletion**: in-app, Settings → "Delete my account and data" (`app/settings.tsx` → `DELETE /me`: sessions,
  profile, quotas, Mixpanel, auth user).

## App Store Connect → App Privacy ("nutrition label")

Data used to track you: **No.** Data linked to you: the four types below. Data not linked to you: none.

| Data type (Apple's name) | Collected | Linked to user | Tracking | Purposes |
|---|---|---|---|---|
| Identifiers → User ID | Yes | Yes | No | App Functionality, Analytics |
| Purchases → Purchase History | Yes | Yes | No | App Functionality |
| Usage Data → Product Interaction | Yes | Yes | No | App Functionality, Analytics |
| User Content → Other User Content (typed questions, co-op display name) | Yes | Yes | No | App Functionality |
| Contact Info → Email Address (W32-S, only if the player seals the file with Apple / Google) | Yes | Yes | No | App Functionality |

Everything else (other Contact Info, Health, Financial Info, Location, Sensitive Info, Contacts, Browsing/Search History,
Diagnostics, Device ID, Photos, Audio, Gameplay Content as a separate type, Advertising Data, Other Data): **Not
collected.**

- The co-op display name is a free-text game nickname shown only to invited friends; it is declared as Other User
  Content, not as "Name". If a later build asks for a real name, add Contact Info → Name.
- If the production function runs without `MIXPANEL_TOKEN`, Analytics is not a purpose for User ID / Product
  Interaction; leave it declared anyway if Mixpanel may be switched on later (declaring more is allowed, less is not).
- Privacy Policy URL: `https://[[YOUR DOMAIN]]/privacy.html` (the web build serves `public/privacy.html`).

## Google Play → Data safety

| Question | Answer |
|---|---|
| Does your app collect or share any of the required user data types? | Yes |
| Is all of the user data collected by your app encrypted in transit? | Yes (HTTPS only) |
| Do you provide a way for users to request that their data is deleted? | Yes: in the app, and by email (support page) |
| Account deletion URL (asked because the app creates an account) | `https://[[YOUR DOMAIN]]/support.html` (explains in-app deletion and the email route) |

Data types collected (none is **shared**: Supabase, RevenueCat and Mixpanel are service providers acting for us,
which Play does not count as sharing):

| Category → type | Collected | Optional? | Processed ephemerally? | Purposes |
|---|---|---|---|---|
| Personal info → User IDs | Yes | Required | No | App functionality, Analytics, Account management |
| Financial info → Purchase history | Yes | Required (only for players who buy) | No | App functionality |
| App activity → App interactions | Yes | Optional (Settings switch) for analytics; required for saving progress | No | App functionality, Analytics |
| App activity → Other user-generated content | Yes | Required (only if the player types) | No | App functionality |
| Personal info → Email address (W32-S) | Yes | Optional (only when the player seals the file with Google / Apple) | No | App functionality, Account management |

Not collected: location, personal info other than ids and the optional sign-in e-mail (name, address, phone …), messages, photos/videos,
audio, health, contacts, calendar, files, web history, app info and performance (no crash SDK), device or other ids
(AD_ID is blocked).

Also in App content: **Ads: No.** Target audience: **13+** (do not tick under-13 groups, or the Families policy applies).
News app: No. Government app: No. Financial features: None. Health: No. App access: all features reachable without
special access (no login); Plus content needs a purchase, testable with a licence tester.

## Age rating

App Store (questionnaire as of 2025; Apple shows the resulting age at the end):

| Question | Answer |
|---|---|
| Cartoon or fantasy violence | None |
| Realistic violence | Infrequent/Mild (murder investigations: crime scenes and causes of death are described and drawn, no violence is played) |
| Prolonged graphic or sadistic realistic violence | None |
| Profanity or crude humour | None |
| Mature or suggestive themes | Infrequent/Mild (murder, grief, arson) |
| Horror/fear themes | Infrequent/Mild (dark scenes by torchlight) |
| Medical/treatment information | None |
| Alcohol, tobacco or drug use or references | Infrequent/Mild (case text mentions drinking: aquavit, beer, brandy, "drunk"; a cigarette; pills. Counted at W29 with a grep over `server/cases`) |
| Sexual content or nudity | None |
| Simulated gambling / contests / loot boxes | None |
| Unrestricted web access | No |
| User-generated content / messaging | No chat. Co-op shows a chosen nickname to invited friends only: answer No for messaging |
| Parental controls, age assurance | No |

Expected result: **13+**. Play (IARC questionnaire): category Game; violence "implied/references to violence, no
blood shown"; references to alcohol/tobacco **yes** (not glamorised, not used by the player); no sexual content, language, drugs, gambling; users interact
(co-op) **yes, but no free chat**; shares location No; digital purchases **Yes**. Expected: PEGI 12 / ESRB Teen /
USK 12.

## Export compliance (encryption)

The app only uses encryption built into the OS (HTTPS/TLS to Supabase and RevenueCat) and no proprietary or
non-standard cryptography. `ITSAppUsesNonExemptEncryption = false` is in `app.json`, so App Store Connect does not ask
on every build. Play: no declaration needed. No French encryption declaration needed (exempt).

## iPad

`ios.supportsTablet` is **false**. The game is a portrait phone layout (430 pt wide stage) with no iPad layout; with
tablets on, App Store Connect demands 13" iPad screenshots and review tests it on an iPad, where a stretched phone UI
is a common rejection (4.0 Design). With it off the app still installs on iPads and runs in iPhone compatibility mode.
Revisit once there is a real iPad layout. Android tablets: Play does not require tablet screenshots; the phone set is
enough.
