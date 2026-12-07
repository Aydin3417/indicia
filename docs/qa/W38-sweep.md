# W38-S: sweep of the W37 UI (motion, small phone, big type, three languages, sound, haptics) — 7 Dec 2026

Build: branch `w38-s` (main at 80a925a). API `server/dev.ts` on :11500 (file store `.scratch/qa-data`), Metro web on
:11501 (`CI=1 --clear`, explicit root, private TMP; restarted after every batch of edits and the bundle checked to carry
them). Headless muted Chromium through `scripts/w33/qa.ts`: 375×812 at normal type and 360×740 with `fontscale 1.35`,
in EN, TR (`--lang=tr`) and DE (`--lang=de`); a third window with `--reduce=1` for reduced motion. Kessler was driven
over the API (`scripts/w31/api.ts`, one fresh user per language) to day 2 after "Go yourself, tonight"; Nordbad (EN)
to a charge that ends weak on day 2 for the finale pieces. `overflow` and `targets` were run on every screen.

Contact sheet: [`docs/screens/w38/s/contact.jpg`](../screens/w38/s/contact.jpg).

Severity: **S2** wrong or broken for a player who notices · **S3** polish.

## Found and fixed

| id | sev | where | what | fix |
|---|---|---|---|---|
| W38S-01 | S2 | Interview, tone cards at 360 pt / 1.35× (all languages) | The risk line was cut ("goes nowhere: …", "Press ha…", DE "Hart nachfra…"): the one line that says a firm miss costs a pip. | `InterviewScreen.tsx` `ToneRow`: the label may take two lines (and still shrinks to 0.75 on a phone), the cost/effect and risk lines up to four; the cards grow instead of clipping. EN/TR/DE now read in full at 360 / 1.35× (sheet), except DE "Hart nachfra…" on the web build, which has no `adjustsFontSizeToFit`; on a phone the label shrinks to fit (≈ 75 of 91 pt at 0.75). |
| W38S-02 | S2 | Interview, screen reader | The tone radios had `accessibilityState.checked` only, which the web build drops (no `aria-checked`). The banner (firm miss "Patience −1", the opening line's braced / ready greeting, a gentle refill) and the misaimed note were never spoken: they appear with no focus of their own. | `aria-checked` on each tone radio. `show()` announces the banner text and its sub-line; a misaimed present announces "Relevant, but not to this". |
| W38S-03 | S3 | Interview, patience pips + last-hour chip, screen reader | The pip row's "Patience 3 of 4" sat on a plain view (not an accessibility element, so not read on iOS); "Last hour of the day" sat on the breathing wrapper, same problem, and in the folded header the portrait button's label covered it. | `Patience` is `accessible`; the clock line itself carries "25 min left. Last hour of the day" (`lateA11y`). The `LastHour` wrapper lost its unused `say` prop. Seen in the DOM at 15:35. |
| W38S-04 | S3 | Desk clock (TopStrip), screen reader | The red last hour was shown, not said. | Clock label starts "Last hour of the day." / "Günün son saati." / "Letzte Stunde des Tages." (`w27b.strip.lastHour`, desk strings). |
| W38S-05 | S3 | Interview, opening-line replay (haptics) | Arriving from the desk to someone who came in *ready to talk* (+1): the desk's feel layer already tapped `light` (`refill`) on the POST, and the replay on arrival tapped `light` again ~0.5 s later. | The replay plays no haptic for a +1 (the braced −1 keeps its `warning`, which the desk does not play: `interview_start` has no feel kind for a loss). |
| W38S-06 | S3 | Notebook, Show: All · Unused | The filter row sat on one 26 pt rule with 34 pt marks aligned to its foot, so each mark reached 8 pt up into the sort marks above (two targets overlapping, more with the 6 pt hit slop). "All" was 36 pt wide. | Filter row on two rules like the sort row (no overlap, 18 pt apart); `PencilChoice` hit slop also 5 pt left/right (All ≥ 46 pt). |
| W38S-07 | S3 | Notebook pin hint, TR / DE | DE "Halten Sie eine Zeile gedrückt, um sie oben anzupinnen." was cut at 375 pt normal type (and on a phone at 1.35× even after its 0.7 shrink); TR cut at 360 / 1.35×. | DE "Zeile gedrückt halten, um sie anzupinnen.", TR "Üste iğnelemek için satırı basılı tut." EN unchanged. |
| W38S-08 | S3 | Scene message, screen reader | A near miss ("something faint, close by") and every other line under the plate were not spoken. | `say()` in `SceneScreen.tsx` announces the line. |
| W38S-09 | S3 | Finale round, screen reader | The misplaced reaction and "That answers something else. Not this." replace the defence in place, unannounced. The rewind button did not say when it was busy. | Announced together on a misplaced answer; the rewind button has `accessibilityState` disabled/busy. |

## Checked and working (no change)

| Area | Result |
|---|---|
| Reduced motion | Pip crack/refill jump to the end state (code: `reduce` branch sets fill/crack directly). Last-hour strip with `--reduce=1`: opacity steady 0.85 over three samples (without: 0.79 → 0.36 → 0.36, breathing). Interview clock chip with reduce: 1 / 1 / 1. Chalk ring: opacity only; the near halo fades in and out without swelling and ends at 0 with the warm ring at 1. Guided rings: an opacity fade only. Margin notes (slip, misaimed): fade with a fixed −2° tilt. Morning-after card: no entering animation under reduce. Pin press-in: none under reduce. Finale misplaced note: the existing `Rise`/`useShake`, both reduce-aware. |
| 375×812 and 360×740 / 1.35× | Tone cards (after the fix), opening-line banner (TR "Hazırlıklı geldi, yanında konuşacak biriyle. · Sabır −1"), misaimed note, cracked pip, morning-after card (three targets 44–47 pt, roles button/link), notebook used marks, pins hint, Unused filter, verdict with "Why these stars" and the dashed rewind (55 pt), misplaced note, last-hour strip and chip. No W37 element cut or overlapping after the fixes, except as listed under Left. |
| Labels and language | Tone radios EN "Ask. 15 min, a plain question. no risk", TR "Sor / Sıkıştır / Alttan al", DE "Fragen / Hart nachfragen / Behutsam fragen"; morning-after "Noted, put the slip away"; holds row `accessible` with "2 of 3 hold"; pins have the "Pin to the top" / "Unpin" accessibility action; spent cards say "used" first. All in the screen's language. |
| Sound (heartbeat) | Rendered from the shipped `rooms/interview.m4a` and `rooms/pulse.m4a` at the catalogue gains and measured with `ear` (EarForAI): room heard **−38.4 LUFS** / −20.2 dBTP, ducked ×0.6 **−42.8 LUFS**, heartbeat ×0.28 **−41.1 LUFS** / −22.7 dBTP, mix at breaking **−39.5 LUFS / −20.4 dBTP** (catalogue: −38.2 / −42.6 / −41.1 / −39.4, −20.4 dBTP; within 0.2 LU). Heartbeat 67 bpm, centroid 126 Hz, 95 % rolloff 211 Hz (catalogue: 66 bpm, nothing above 330 Hz); loop 14.4 s. On the web (`__indiciaSound.engine`), Leo at Breaking: `tension.on`, level 1, pulse playing at 0.28. Page hidden (visibilitychange): level 0, paused; visible again: back to 0.28. Ambience off: level 0, paused; on: 0.28. Leave (back button): `on` false, paused, room null. |
| Haptics | Every new moment goes through `haptic()` (web guard + Settings switch): tone pick `light` (interview `feel`), firm miss `warning`, gentle refill `light`, slip `sting`, misaimed `light`, near probe `light`, pin `light`, filter `light`, finale misplaced `warning` (the round's own), rewind `medium`, last-hour quarter ticks `select`. Screens that play their own (interview, scene, finale, notebook, deductions) call the act with `haptics: false`, so the feel layer adds none. The only double was W38S-05. |

## Left (not fixed here)

| id | sev | where | what |
|---|---|---|---|
| W38S-L1 | S3 | Web only | `accessibilityState` (checked / selected / disabled) is not mapped to ARIA by this react-native-web; native reads it. Project-wide (settings switches, premium radios, notebook tabs); only the tone radios got `aria-checked` here. |
| W38S-L2 | S3 | Pre-W37, seen in passing | At 360 / 1.35×: dock labels "Notebo…", "Schließ…", "Thema ansprechen…", the composure word and compact clock line in the folded interview header ("Angespa…", "noch 6 Std. 30 …"), tab-bar labels (DE "NOTIZEN / SCHLÜSSE"). Small targets: interview notebook counter 54×28, the clamp's "Less" 44×15, notebook side tabs 26×92, claim lines 42 pt. Not W37 items. |
| W38S-L3 | — | Not replayed by hand | The deduction "x of y hold" panel and the scene chalk ring / near halo were judged from the code and W37-QA's screenshots, not re-filed / re-brushed at 360 / 1.35× (the panel's lines wrap freely, no `numberOfLines`). Tone-card cost text, "the rest doesn't", LESS vs A SLIP spacing, the last-night card after reload and difficulty bands are W38-F's. |

## Gates

`npm run check`, `npm run simulate:budget -- --strict`, `node --import tsx server/content/playthrough.ts` green. No server
code changed.
