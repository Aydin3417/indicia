# W33-QA — release candidate 2 playtest

Branch `w33-qa` (main after W32-S, "Keep your file"). The bug log, with steps, severity and status, is
`docs/qa/RC2.md`; screenshots are in `docs/screens/w33/qa/` (`sweep/` before, `after/` after the fixes).

## How it was played

Web build in headless, muted Chromium against `server/dev.ts` (file store, test purchases), sign-in providers on.
New scripts in `scripts/w33/`:

- `qa.ts`: `scripts/w31/qa.ts` plus `--w/--h/--dpr`, `fontscale N` (emulates a phone's text size; overstates labels the
  phone caps with `maxFontSizeMultiplier`), `targets` (pressables under 44 px), `heap`, `gc`, `watch FILE`.
- `weak.ts`: a weak run over the API, printing each Reconstruction clue's found/missed mark next to the notebook.
- `long.ts`: N cases back to back in one tab without a reload; heap and DOM after each.

Covered: the Reconstruction debrief on all 8 cases EN+TR (weak runs, marks vs notebook, "Show it all", reduced motion,
scroll); "Keep your file" on the web (HQ prompt timing, Settings/Dossier card, sign-out warning and blank file,
two-files card); every main screen at 360×740 with text at 1.35× EN+TR; three cases back to back; reloads on the desk,
mid-confrontation and on the debrief; the RC1 fixes.

## Found / fixed / left

11 logged, 11 fixed; 6 small items left (product/art calls), 2 text issues for the coordinator.

- **S2, fixed:** RC2-01 — leaving a case did `router.replace('/hq')` from above HQ, so every case left a stale HQ and
  case page mounted (3 cases: DOM 477 → 8 808, heap 21 → 70 MB). New `goHq()` (`src/state/nav.ts`,
  `router.dismissTo('/hq')`) used by the finale, the next-case hop, the desk's HQ link, the co-op room, the error card.
  After: 3 cases end at one HQ + desk + finale, heap flat at ~58 MB. Test `src/state/nav.test.ts`.
- **S2, fixed:** RC2-02 desk strip at 360/1.35 (time left cut to a sliver) — `stripFit()` drops the lab chip to its count
  after the clock face, with hysteresis (test `stripFit.test.ts`); RC2-03 tab bars (labels ran together; one line,
  1.15× ceiling, shrink to fit); RC2-04 notebook tabs off screen; RC2-05 `PaperButton` wider than its row (red sign-out
  button off the card).
- **S3, fixed:** RC2-06 two-files card labels/name; RC2-07 dossier form labels breaking mid-word; RC2-08 "SORT BY";
  RC2-09 TR case stamp hiding the case number; RC2-10 board chips and credit links under 44 pt; RC2-11 HQ kept the
  sealed file's name/rank/Plus after sign-out until it took focus.
- **Played, no bug:** found/missed marks match the notebook in all 16 debriefs; tallies match the server; reduced
  motion and "Show it all" fine; Keep-your-file prompt timing and "No thanks" persistence; reload resumes everywhere;
  RC1 fixes hold; no console errors over a long session.
- **Text, for the coordinator** (strings untouched, package L owns them): `finale.recon.clues` / `finale.recon.lies` TR
  read total-first → "Bulduğun ipucu: {n}/{total}", "Ortaya çıkan yalan: {n}/{total}"; `premium.activeUntil` repeats
  `purchases.manageNote` → EN "Active until {date}." / TR "{date} tarihine kadar geçerli."
- **Left:** `keepFileAsked` survives sign-out (product call); the debrief replays from the verdict after a reload;
  "WEAK CASE" stamp over "SEALS OF THE COURT" and the daily NEW/YENİ stamp over the TR eyebrow (art); WaxSeal label on a
  non-accessible View; dev-only require cycle `objects.ts` ↔ `furniture.ts`.

## Owner-only

- One look on a small Android phone at the largest text size: desk strip, both tab bars, notebook tabs, dossier labels
  (the web cannot apply `maxFontSizeMultiplier`, so it shows them tighter than a phone will).
- No accounts, keys or store steps needed for this branch. No server code changed (no `sync:functions`).
