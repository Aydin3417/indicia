# W31-QA — release candidate 1 playtest

Branch `w31-qa` (main with W31-D merged in). The bug log, with steps, severity and status, is `docs/qa/RC1.md`;
screenshots are in `docs/screens/w31/qa/`.

## How it was played

Web build at 375×812 @2 in headless, muted Chromium, against `server/dev.ts` (file store, test purchases,
`DEV_DAY_SHIFT=1` for the second daily). Two new scripts drive it:

- `scripts/w31/qa.ts`: one CDP command per call on a long-lived browser (`launch [--lang=tr] [--reduce=1]`, `goto`,
  `click`, `tap`, `hold`, `type`, `shot`, `text`, `buttons`, `leak tr|en` for language mixing, `overflow` for cut text).
  Launch flags set the size and reduced motion: Chrome drops a per-call emulation override when the client detaches.
- `scripts/w31/api.ts`: the ideal path's requests for the same user, to fast-forward to the moment worth looking at.

Covered: all 8 cases (tutorial, Kessler TR, Reperbanen TR, Fennick EN, Voicemail co-op EN+TR, Nothing Was Stolen EN,
First Snow TR, Night Passage EN), wrong present/deduction/charge, running out of time, abandon and resume, reload
mid-interview and mid-confrontation, two days of the daily (streak 1 → 2), co-op in two browsers (join, shared work,
handover), fresh first launch (EN and TR), language switch mid-case, OS reduced motion, sound off, the paywall in
test-store mode, the new Reconstruction debrief.

## Found / fixed / left

17 logged. 16 fixed, 1 left to D (RC1-08, D's string, now reads fine).

- **S1, fixed:** RC1-15. The join link was a dead end for a free player invited to a Plus case, in English on a TR
  screen. The server now tags join refusals (`ErrorReason` gains `plus`, `full`, `edition`; `locked` and `not_open`
  reused). `src/api/joinRefusal.ts` maps them to EN/TR lines, with the paywall as the way through and an automatic
  retry on return. HQ's code box uses the same map.
- **S2, fixed:** RC1-01 (the title wordmark collapsed on web: a reanimated Keyframe bug), RC1-03 (a fresh answer was
  folded behind MORE before its clue), RC1-13 (out of time, the prosecutor offered late filing with nothing to file),
  RC1-14 (a dead Search button after the days ended).
- **S3, fixed:** wording, plurals, the strip's time left (now measured: the clock face gives way when the text does not
  fit), TR co-op log terms (Başkomiser), a cut TR button, the paywall links, the "HALLSTEDT CID" tab on TR covers.
  Also D's case-data mismatches (RC1-12).
- **Left:** see "Left" in `docs/qa/RC1.md`. Locale mismatch after a failed `PUT /me/locale` is a product call. The rest
  is by design or harmless.

Regression tests: `src/api/joinRefusal.test.ts`, `src/i18n/duration.test.ts`, `src/features/desk/starChip.test.ts`,
`server/engine/coop.test.ts`, `server/engine/team.test.ts`.

## Gates

`npm run check` ✓ · `npm run simulate:budget -- --strict` ✓ · `npx tsx server/content/playthrough.ts` ✓ (3★ all 8,
EN+TR) · `npm run sync:functions` run (its output is git-ignored, nothing to commit).

## For the owner

Nothing needs an account. A native pass (iOS/Android) of RC1-01 is not needed: the change is web-only. RC1-05's
measured strip should get one look on a small Android phone, where fonts run wider.
