# RC2 playtest bug log (W33-QA)

Build: branch `w33-qa` (main after W32-S, "Keep your file"). Web build in headless, muted Chromium against
`server/dev.ts` (file store, test purchases), `EXPO_PUBLIC_SIGNIN_PROVIDERS=apple,google`. Four browsers side by side:
375×812 EN, 375×812 TR with OS reduced motion, 360×740 (a small Android phone) with text at 1.35×, and a 360×740 one for
the sign-in card and the long session.

Tools (new, `scripts/w33/`):
- `qa.ts`: `scripts/w31/qa.ts` plus `--w/--h/--dpr`, `fontscale N` (every font-size and line-height × N, the way
  allowFontScaling grows text on a phone, re-applied as React Native Web adds styles), `targets` (pressables under
  44 px), `heap`, `gc` and `watch FILE` (stays attached: console warnings/errors, exceptions, heap every 30 s).
  Caveat: the web ignores `maxFontSizeMultiplier`, so `fontscale` grows text that the phone caps lower (tab labels,
  inputs) — it overstates, never understates.
- `weak.ts`: a weak run over the API (the first part of the ideal path, then the charge and whatever answers it can),
  printing every Reconstruction clue the server marked found/missed next to what the session's notebook holds.
- `long.ts`: three cases back to back in one tab, never reloaded (app navigation; the investigation itself
  fast-forwarded over the API), heap and DOM size after each case.

Severity: **S1** crash / dead end / lost progress · **S2** wrong or broken behaviour a player notices · **S3** cosmetic,
wording, polish.

| id | sev | where | what (steps) | status |
|---|---|---|---|---|
| RC2-01 | S2 | Long session, any case → "Back to headquarters" / "Open the next case" | Leaving a case did `router.replace('/hq')` from inside the desk: only the desk was swapped for a **new** HQ, the old HQ and the case page stayed mounted underneath. Three cases back to back in one tab (`long.ts`) left three HQs and three case pages in the root stack: DOM 477 → 8 808 nodes, JS heap 21 → 70 MB, still climbing. | fixed: `goHq()` (`src/state/nav.ts`, `router.dismissTo('/hq')`) in the finale, the debrief's next-case hop, the desk map's HQ link, the co-op room's leave and the shared error card. Regression test `src/state/nav.test.ts` (nothing above HQ may replace itself with a new HQ). Re-run after the fix: see "Long session" below |
| RC2-02 | S2 | Desk top strip, 360 pt at 1.35× (EN and TR) | Beside "DAY 3 ★ 13:07" and "1 ready" the time left showed as a sliver "2" even with the clock face already dropped (RC1-05's measured fallback was not enough on a small Android phone) (`docs/screens/w33/qa/sweep/en_desk.jpg`). | fixed: a second step, `stripFit()` (`src/features/desk/stripFit.ts`): the lab chip says only the count ("1", as the collapsed strip does) when the face is gone and it still does not fit; each step comes back only when it fits again (no flicker). Test `src/features/desk/stripFit.test.ts` |
| RC2-03 | S2 | HQ and desk tab bars, 360 pt at 1.35× | "HEADQUARTERS" ran edge to edge; the desk's five labels ran into each other ("NOTEBOOK BOARDDEDUCTIONSPEOPLE") (`docs/screens/w33/qa/sweep/en_hq.jpg`, `sweep/en_desk.jpg`). | fixed (`src/components/TabBar.tsx`): one line, `maxFontSizeMultiplier` 1.15 (a system tab bar does not grow its labels with body text), shrinks to fit on native, `minWidth: 0` cells |
| RC2-04 | S2 | Notebook tabs, 360 pt at 1.35× | "PEOPLE 6" ran off the right edge of the screen (no way to see the tab's name). | fixed (`src/features/notebook/Paper.tsx`): the three tabs share the row (`flexShrink`), a label that still does not fit loses its tail, the count stays; label ceiling 1.2× |
| RC2-05 | S2 | Settings → Your file (sealed) → Sign out, 360 pt at 1.35× | The red "SIGN OUT AND START A BLANK FILE" ran off the card (`docs/screens/w33/qa/kf-signout-en.jpg`). Any `PaperButton` in a wrapping row did the same with a long label. | fixed (`src/components/paper.tsx`): `PaperButton` is never wider than its row (`maxWidth: '100%'`), so the label takes its second line |
| RC2-06 | S3 | Two-files card (Keep your file), 360 pt at 1.35× | The slip labels were cut ("ON THIS PHO…", "MÜHÜRLÜ DOS…", "BU TELEFOND…") and "Komiser Yardımcısı" ran past its slip, one long word beside the insignia (`docs/screens/w33/qa/kf-choice-en.jpg`, `kf-choice-tr-2.jpg`). | fixed (`src/features/account/KeepFile.tsx`): labels on two lines; the insignia above the name |
| RC2-07 | S3 | Dossier → service record (EN), 360 pt at 1.35× | Labels broke inside the word: "CONFESSION / S", "COMMENDATI / ONS" (`docs/screens/w33/qa/sweep/en_hq_dossier.jpg`). | fixed (`src/features/career/Career.tsx`): the printed form labels have a 1.15× ceiling, shrink to fit on native, tighter tracking |
| RC2-08 | S3 | Notebook "SORT BY", 360 pt at 1.35× | Wrapped to two lines in a one-line row: "SORT" disappeared above the page. | fixed (`src/features/notebook/Notebook.tsx`): one line, shrinks to fit |
| RC2-09 | S3 | Case page cover (TR) | The "FAİLİ MEÇHUL" stamp took the room of the case number: "HCID 52-…" (`docs/screens/w33/qa/sweep/tr_case_reperbanen-post.jpg`). | fixed (`app/case/[caseId].tsx`): a stamp longer than nine letters is pressed in the small size |
| RC2-10 | S3 | Board focus chips; credits links | 32 pt chips with no slop; credit links 25 pt tall, 27 pt apart (37 pt with slop). | fixed: chips get 6 pt slop above and below inside the row's padding (`BoardScreen.tsx`); credit links are 44 pt rows (`app/credits.tsx`) |
| RC2-11 | S3 | Settings → Sign out | After signing out, HQ's cached profile (name, rank, Plus) and the store SDK's user stayed the sealed file's until HQ next took focus. | fixed (`src/features/account/state.ts`): sign out refreshes HQ (which also re-configures purchases with the new id) before onboarding |

Screens: `docs/screens/w33/qa/` (before: `sweep/`, `kf-*`; after the fixes: `after/`; the debrief: `k-*`, `recon-*`).

## Reconstruction debrief, all eight cases, EN and TR

A weak run on every case in both languages (`weak.ts`: a fraction of the ideal path, then the charge, the answers it can
give and filler for the rest), then the debrief in the browser. 16 runs, one fresh user each.

- **Found / missed marks match the notebook in all 16 runs**: no clue marked found that the notebook does not hold, none
  marked missed that it does. The debrief's tally matches the server's (EN: kessler 13/27, fennick 10/24, skarnes 15/26,
  meteorite 10/27, nordbad 10/26, skarvoy 6/27, reperbanen 4/19; TR: kessler 14/27, fennick 11/24, meteorite 11/27,
  nordbad 6/26, skarvoy 11/27, reperbanen 3/19, first-watch 6/9, skarnes 10/26).
- Clues from the briefing count as found from the start; many clues are off the ideal path, so a perfect run is not
  27/27 — by design.
- Beats arrive one by one and the page follows the newest; "Show it all" lays out the rest at once and stops the
  scroll. OS reduced motion: no slide, no fade (transform none, opacity 1 on every beat). No EN text in TR, no TR in EN.

## Keep your file (web, flag on, dev hook)

- HQ prompt: not after the tutorial alone; shown after the first real case closes (Kessler). "No thanks" holds across
  a reload.
- Settings and Dossier card: the web note shows (sign-in is on the phone app); sealed file shows the provider and the
  sign-out row.
- Sign out: the warning names what is left behind; confirming gives a new device file, onboarding, a new tutorial file
  that plays. HQ now refreshes at once (RC2-11).
- Two-files card: copy reads right in EN and TR; layout fixed at 360/1.35 (RC2-06).

## 360×740 at 1.35×, every main screen

Swept every route EN and TR (`overflow` + `targets` per screen): title, onboarding, HQ and its tabs, daily, case
pages, desk (map, notebook, board, deductions, people, interview, scene, report, day end, finale), Plus, settings,
privacy, credits, join. Fixed: RC2-02…RC2-10. Still clipped, by design: map pin names and long place names on the
desk map, decorative eyebrows ("CASE SUMMARY · FORM CID-4", "HALLSTEDT CID · SERIOUS CRIME DESK"), long names on the
HQ signature. On the web the tab labels, notebook tab labels, "SORT BY" and dossier form labels still look tight because
the web ignores `maxFontSizeMultiplier` / `adjustsFontSizeToFit`; on a phone they are capped (worth one look on a small
Android at the largest text, see the handoff).

## Long session (three cases back to back, one tab, no reload)

| | before (RC2-01) | after |
|---|---|---|
| start | heap 21 MB, 477 nodes | 18.5 MB, 281 nodes |
| after case 1 (debrief) | — | 43.6 MB, 3 355 nodes |
| after case 2 (debrief) | — | 48.3 MB, 4 335 nodes |
| after case 3 (debrief) | 70 MB, 8 808 nodes, climbing; 3 HQs + 3 case pages mounted | 57.9 MB, 7 068 nodes; after a GC 58.6 MB, flat over the next minutes |

After the fix the stack at the end is one HQ (with the tabs visited) + one desk + the finale; the growth left is the
tabs that have been opened once and stay mounted. "Back to headquarters" lands on /hq, "Open the next case" opens the
next case page. Console over the whole session: no errors, no exceptions; one dev-only warning (require cycle
`src/art/procedural/objects.ts` ↔ `furniture.ts`). Away and back (visibilitychange) refreshes the desk. Reloads: on the
desk, mid-confrontation (TR Reperbanen) and on the debrief all resume (the debrief from the verdict).

## RC1 fixes, re-checked

Title wordmark; HCID on the TR case tab; the join refusal card (`/join/ABCDEF`); the RC1 strings (what they say, plate
one, the door / kapı, retry, "Rahat", "Hamlemi bildir"); the strip's measured face drop (RC1-05, now with RC2-02 on top);
reload mid-confrontation resumes the round. All hold; their unit tests run in `npm run check`.

## Text issues for the coordinator (strings files not touched)

| id | key | now | proposed |
|---|---|---|---|
| T1 | `finale.recon.clues` (TR) | "Bulduğun ipuçları: {total} ipucundan {n}" (reads backwards, total first) | TR "Bulduğun ipucu: {n}/{total}" (EN unchanged) |
| T1 | `finale.recon.lies` (TR) | "Ortaya çıkan yalanlar: {total} yalandan {n}" | TR "Ortaya çıkan yalan: {n}/{total}" |
| T2 | `premium.activeUntil` (EN, TR) | repeats `purchases.manageNote` on the Plus page (same sentence twice) | EN "Active until {date}." / TR "{date} tarihine kadar geçerli." |

## Left

- S3 `keepFileAsked` survives sign-out: a blank file is never offered "Keep your file" again. Product call.
- S3 Reload on the debrief replays it from the verdict, beat by beat (nothing lost).
- S3 "WEAK CASE" stamp overlaps "SEALS OF THE COURT" on a weak finale; daily NEW / YENİ stamp over the TR eyebrow (art
  direction).
- S3 WaxSeal sets an accessibility label on a View that is not accessible (screen readers skip it).
- S3 dev-only require cycle `objects.ts` ↔ `furniture.ts` (art area).
- Web font-scale emulation overstates capped labels (see above); a phone check is the real test.
