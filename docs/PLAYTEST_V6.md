# Playtest V6: wave 10 integration (30 Nov 2026)

I played on web at 375×812 in headless Chrome with `--mute-audio`. The API ran on :8861 with its own data dir and
the web app on :8871. Screenshots are in [`docs/screens/wave10/integration/`](screens/wave10/integration/). The
UI did the moments that matter: the scene, documents, interviews, the charge, the finale and the co-op room. Long
stretches of plain investigation were replayed through the HTTP API from each case's `idealPath`, using a throwaway
runner in `.scratch/` (gitignored). Every "API" step below is one of those.

## What was played

| Run | Language | How | Result |
|---|---|---|---|
| **First Watch** | TR | All UI except Nils, the glasses and the key register (API) | Confession, 3★ |
| **Kessler A** | EN | API day 1 to the first confirmed deduction → **charged Jonas in the UI (thrown out)** → reopen → API replay | Abandoned on day 3. The throw-out cost day 1 three hours, Jonas was "not available at this hour", and the plan fell apart (see §3) |
| **Kessler B** | EN | API ideal path to day 3 → **charged Leo in the UI (thrown out)** → reopen → charged Clara → **all five rounds in the UI**: counter-move (one wrong rebuttal, then the copy), pair round (half, then the rungs) | Confession, 1★ (Proof lost to the throw-out, Clock lost to the three hours) |
| **Ash and Glaze ×3** | TR | (1) API whole path incl. finale → 3★. (2) API to the finale → **finale in the UI**: counter rebutted, pair round half → one wrong piece → right piece → confession 3★. (3) API to the counter → **two wrong rebuttals in the UI → OVERTURNED** | All three as expected |
| **Co-op** | TR host + EN guest | Two Chrome profiles: the host opened a Kessler room in the UI, the guest joined by `/join/<code>` | The guest travelled, inspected and found a detail. The host's case log showed each step in TR |
| **Detective** | EN | Guest set Settings → Detective (`POST /v2/assist` fired for the open session) | Scene: no "N spots", no rings, the close-up hint says nothing is marked. A powder tap at the right point → confirm → **found**. Interview press note reads "could be anything". A new session started afterwards came up as `detective` |
| Prosecutor refusal | EN | Fresh Ash session, finale screen | The button reads "The prosecutor will not hear it yet" and is disabled; the engine's reason is shown |

Also checked: the case detail face row now comes from the server (`CaseSummary.suspects`); a caught lie (Ada, polish
on "only the guard has keys") is free, flinches, banners once and is tagged in the transcript; the present sheet lists
confirmed deductions; a document line with nothing in it says so (free); re-charging a thrown-out name is refused
(`409 already`, and the lineup card is veiled).

## What broke and was fixed (all committed)

1. **Tap-to-find sent `NaN` on web.** React Native Web gives no `locationX` on a press event, so the server returned 400
   "Invalid request." (in English, in a TR game). The tap now falls back to `offsetX/Y`.
2. **A tap on an already-found detail counted as a paid miss.** The runner found this: a powder tap on the found rungs cost 10
   minutes. The engine now answers `already` for free. There is a new assertion in `wave10.test.ts`.
3. **"Reopen the case" did nothing** on a deep-linked finale (`router.back()` had nowhere to go). It now goes to the desk
   (`onReopen` prop).
4. **The thrown-out screen repeated itself** (title + an engine sentence that always says "three hours", even when less was
   taken). It now shows the title, "the next wrong name closes the case" and the real cost.
5. **The Proof star line still promised the star** after a throw-out. It now says the star is lost.
6. **The charge warning said "No way back / the case collapses"** while a wrong name would only be thrown out. It now
   says "Be sure" and explains the one throw-out.
7. **The caught banner said the same sentence twice.**
8. **The pair round's half dropped the accused's line.** It is now quoted with the note.
9. **TR: the hint giver was "Komiser yardımcısı".** It is now "Nöbetçi amir" (VOICE_GUIDE). The co-op case log showed
   **"02:55 AM"** in a TR room; it now uses a 24 h clock in the view language. The Ash counter-move line said "taksideydiği"
   (wrong); it now says "takside olduğu".
10. **The Detective press note was cut off** on the 375 pt dock; it is shorter now.
11. **A solo session on `/room` was a dead end** ("Dosyaya ulaşılamıyor"). The route is reachable by a stale link and, in
    dev, after every Metro reload. It now redirects to the desk.

## What remains (not fixed)

- **Deduction chips are labelled with `confirmText`, which is narration rather than a conclusion.** In the finale shelf, d-not-fall reads
  "Not an accident. This is a murder inquiry now: the traffic authority releases its camera data…". d-weapon ends with
  the red herring "Jonas knows that wall better than anyone." The content needs a short `conclusion` per deduction (C/G).
- **A throw-out early in a full case is very punishing.** On Kessler day 1, losing 180 minutes left Jonas outside his hours
  and pushed the vault and Clara to day 2. A day-3 throw-out is affordable. Consider `min(180, 25 % of today)` or making the
  cost scale with the day.
- **The engine's `charge_thrown_out` sentence says "Three hours" whatever the cost.** The UI hides it now, but the engine should use
  the real minutes.
- **The counter-move has no shelf:** the engine sends `suggested` only for current rounds, so the player picks the rebuttal from
  the whole notebook. That is fine for an expert, hard for a newcomer.
- **Kessler counter exhibit "Turin 1786" vs. the Halberd invoice "Turin 1772".** This may be a deliberate tell. Content should
  confirm it.
- **The UI language and the content language can differ** when the profile locale and the device setting disagree: TR chrome around
  EN dialogue after switching identities. Settings changes both, so normal play is unaffected.
- **Not covered:** a real device, reduced motion with the new pieces (exhibit card, overturned pip), a full EN run of First
  Watch, Kessler played in the UI day by day (days 1–3 were API), and co-op finale suggestions.
- **Dev only:** after a Metro reload the desk route lands on `/room`. It now redirects to the desk, but the cause is unknown.

## Verdict

**Every wave 10 engine feature now shows in the UI, and the game plays end to end in both languages.** The new finale
beats work in the app:

- the counter-move, with its exhibit card and REBUTTED / OVERTURNED stamps;
- the two-piece round, with the half placed and a wrong second piece;
- the prompt hidden until a miss;
- the throw-out, which teaches without ending the run.

They read as real decisions, not title matching. The caught lie and the Detective close-up are the other two quiet wins.

The weak spots are content-shaped: chip labels that narrate, and a throw-out cost that can wreck a day-1 plan.
`npm run check` is green (176 tests).
