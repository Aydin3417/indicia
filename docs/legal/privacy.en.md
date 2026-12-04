# Indicia — Privacy Policy

_Last updated: [DATE OF PUBLICATION]. Controller: [OWNER NAME / COMPANY, ADDRESS]. Contact: [SUPPORT E-MAIL]._

The same text is shown in the app (Settings → Privacy and your data). Host this page and put its URL in App Store
Connect (Privacy Policy URL), Play Console (Privacy policy) and the build variable `EXPO_PUBLIC_PRIVACY_URL`.

## No account details (unless you seal your file)

Indicia asks for no name, e-mail address or password. The first time the app opens, your device receives a random
anonymous identifier (an anonymous Supabase Auth user). Everything below is stored under that identifier.

**Sealing your file (optional).** If you choose "Keep your file" and sign in with Apple or Google, that sign-in is linked
to the same identifier, so your file can be opened on another phone or after a reinstall. Supabase Auth then also keeps
the provider's user id for you and the e-mail address the provider shares (with Apple you can choose a private relay
address). We never receive a password. We ask Apple for your e-mail only, not your name. If, when you sign in on a new
phone, that phone already holds a guest file and you choose to open your sealed file, the guest file's investigations
and cold-case days are moved into it and the guest identifier is deleted.

## What we keep

- The name you sign case files with, and your language.
- Your investigations: where you went, what you found, interview transcripts including the questions you typed,
  deductions, scores and stars.
- Daily cold case answers, and how many free-text questions you asked each day (for the daily allowance).
- Your plan: free or Detective Plus, and when Plus ends. We never receive card or payment details; Apple (App Store) or
  Google (Google Play) take the payment.
- Technical request logs kept by our host for a short time (security and troubleshooting).

## Who handles it (processors)

| Who | What for | Where |
|---|---|---|
| Supabase | hosting the game server and database | EU (Frankfurt) |
| RevenueCat | checking your subscription with the store, under your anonymous identifier | USA (EU Standard Contractual Clauses) |
| Mixpanel | usage events such as "case opened" — never what you typed. You can turn this off in Settings | EU data residency |
| AI model provider (when enabled) | understanding a typed question; the question and case context are sent without your identifier | per provider |
| Apple / Google | payments and subscription management, under their own privacy policies; if you seal your file, signing you in (Sign in with Apple, Google sign-in) | — |

## Why (legal bases, GDPR)

Running the game you asked for (contract): your investigations, plan and allowance. Our legitimate interest in
improving the game: usage analytics, which you can switch off at any time.

## How long

Until you delete it. Uninstalling the app does not erase the data. An unsealed file cannot be reached again without the
app; a sealed file opens again when you sign in with the same Apple ID or Google account; inactive data may be removed after [PERIOD, e.g. 24 months] without activity.

## Your rights

- **Copy (access and portability):** Settings → Privacy and your data → "Get a copy of my data" gives you everything
  stored under your identifier as a JSON file.
- **Erasure:** Settings → "Delete my account and data" erases your investigations, profile, counts, the analytics
  identity, the RevenueCat customer record and the sign-in itself, including a linked Apple or Google sign-in, at once.
  For a file sealed with Apple, Apple asks you to confirm once more so that we can also revoke the app's access to your
  Apple ID (you can also remove it in your Apple ID settings → Sign in with Apple).
- **Signing out:** a sealed file can be signed out on one phone (Settings → Your file); it stays on the server until you
  delete it. A shared co-op room carries on without you.
  Deleting does not cancel a subscription: cancel it in your App Store or Google Play account.
- **Objection:** switch off analytics in Settings.
- You can also complain to your data protection authority.

## Children

Indicia is a crime story game for teenagers and adults and is not directed at children under 13.

## Changes

We will update this page and its date when what we store or who handles it changes.
