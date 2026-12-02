# Playtest V12: the first session and the free → Plus path, played as a brand-new player (2 Dec 2026)

Web at **375×812 @2x**, headless Chrome 146 (`--mute-audio`), one browser profile per language (the TR profile picked
Turkish from the machine's locale on its own, the EN one ran with `--lang=en-US`). API from the worktree on :8271 with
temp data under `.scratch/data`, Metro on :8272 with its own `TMPDIR`/`TEMP`, branch `w24-ftue`. Method as in
[V10](PLAYTEST_V10.md)/[V11](PLAYTEST_V11.md): the moments that matter were played in the UI (title, briefing, desk,
first scene and close-ups, collecting a log line, the first interview and the first caught lie, the deduction, the
charge and all four rounds, verdict, debrief, HQ, case list, a locked case page, the paywall); the stretches between
them over HTTP with the ideal path. Screens in [`docs/screens/w24f/`](screens/w24f/): `before-*` are the build as I
found it, `after-*` the same moments after the fixes (the EN verdict/paywall shots were taken just before two cosmetic
tweaks: the ticks are now the app's check icon instead of a ✓ glyph, and the paywall's "45–70 min" no longer wraps; the
TR shots show the final state).

| Run | Lang | How | Result |
|---|---|---|---|
| Fresh install → First Watch → verdict → debrief → HQ → cases → locked case → paywall | TR | UI for title, briefing, desk, the case close-up, Ada's interview (topic, claim, present the visitor log), the charge and all four rounds, verdict, debrief, HQ, library, *Gece Göçü* page, paywall; API for the rest of the ideal path | Confession, 3★, 7 commendations |
| Fresh install → First Watch → verdict → debrief | EN | UI for title, briefing, desk, scene, both close-ups, collecting the 01:10 log line, the deduction (all three blanks, file, confirm); API for interviews and the finale | Confession, 3★ |
| After the fixes, both languages | EN + TR | UI: title, deduction confirm, verdict, debrief, HQ, paywall | — |

## Verdict as a new player

**The tutorial itself is good and fast.** Title to the first close-up is under a minute; the first caught lie (Ada's
"I was home all night" struck through by Nils's 01:10 line) lands inside three minutes and is the hook. The finale is
the best thing in the first session: four short defences, the confession on her portrait ("It's in my car, under a
blanket… I'm always careful"), and the verdict's medal and stars. The debrief's last line ("That honest line in his
log is what caught her") is exactly the right closing note.

What was weak was the **frame around it**: what the player is told before the first tap, what the game says back
after the first solve, the step from an 8-minute tutorial to a 60–100-minute case, and how Plus is presented.

### Friction log (in play order)

1. **Cold open sells a slogan, not a case.** Title = wordmark, "Everyone lies. Evidence doesn't.", Begin, "Tap anywhere
   to begin". Nothing says what happens next or how long it takes. The tutorial's own hook ("Your first night shift. A
   clock that has kept time since 1851 is gone.") only appears on the case card, which a new player never sees.
2. Briefing: good. "Two people were in the building" (the set-up of the whole case) is folded under *Read the full
   report*; the visible objectives carry it well enough. *(case content, not touched: another stream owns `server/cases`)*
3. Desk on first arrival is dense (clock, ★ deadline, lab 0/2, gavel, 5 tabs, the sergeant); the coach bubble points at
   *Search* and that is enough. Tapping a suspect chip on the desk ("Ada · In the interview room") opens the People
   tab, not the interview: one extra tap. *(not fixed)*
4. Scene: the tutorial shows four tools (torch, UV, powder, camera) though only the torch is used. Noise, not a
   blocker. *(not fixed)*
5. Close-up → document: the underlined log line is clear ("Tap the underlined line to note it"). Good.
6. Interview: the best teaching beat. Topic → underlined claim → *Present evidence* → struck-through lie. Good.
7. **Deduction confirmed, then a dead end.** The stamp says "Before you charge her, search what is left of the room.
   Then the gavel, top right." The only button is **Deduction book**, which opens an empty book. The next move is on
   the map.
8. The Clock-star banner drops over the deduction's confirmation moment. Small. *(not fixed)*
9. Finale: excellent. Hold-to-accuse, four rounds, the confession. Nothing to change.
10. **Verdict: the first solve has no moment of its own.** It is the same verdict every case gets (stars, rank bar,
    seven commendations, the cold case). Nothing says "you just learned the whole game", and nothing names what the
    player actually did. The rank line reads "1★ to Detective" with no fanfare (correct: 3 stars is not a promotion).
11. **Next case pull is one tap deep and under-sold.** The debrief's "Next case: The Kessler Workshop" card is good, but
    a player fresh off an 8-minute case is not told that the next one is free, or that it is a 60–100-minute case played
    in short days. Both answer the two questions a new player has ("do I have to pay?", "how big is this?").
12. **Plus is invisible on the way out.** After the tutorial, HQ shows Kessler, the cold case and the stats. Plus exists
    only as locked rows in the library (where the locked *Night Passage* leads the list with a NEW badge) and on a
    locked case's page. No nagging, which is right, but also no moment where the stories are shown to someone who has
    just felt clever.
13. **The paywall lists titles, not stories.** "4 Plus cases: Night Passage · Nothing Was Stolen · The Voicemail ·
    Ash and Glaze" in one grey line; each case's hook line (the thing that sells it, already written and spoiler-free)
    is not on the page.
14. **The paywall's free promise was out of date.** "The tutorial and the Kessler Workshop stay free for everyone" —
    *First Snow* (Nordbad) is free too. An understatement, but a wrong claim on the sales page.
15. Library: a free player's first row is a locked Plus case (the "new" badge rule). Defensible: it is the newest
    release, and it advertises Plus without a pop-up. *(not changed)*
16. Naming: TR addresses the player as *Komiser* throughout (Ada: "Gecenin bu saatinde, Komiser…"). The subscription is
    **Dedektif Plus** in TR, matching the store copy (`docs/store/copy.tr.md`); left as is: renaming a product is a store
    listing change, not a UI fix.

## Fixed (on `w24-ftue`)

1. **A cold open that says what is about to happen.** The title now shows the first case's own hook line under the
   slogan, and the small print under *Begin* says "Your first case · 8–15 min" / "İlk dosyan · 8–15 dk" (both read from
   the catalogue the title screen already loads, so they follow the case). The scrim under the text is a little darker
   so it reads over the painting. `app/onboarding.tsx`. Before/after: `before-en-01-title`, `after-en-01-title`,
   `after-tr-01-title`.
2. **The first solve gets its own moment.** On the tutorial's verdict, under the stars: **FIRST CASE CLOSED — "That is
   the whole job, Detective."** / **İLK DOSYA KAPANDI — "Bu işin hepsi bu, Komiser."**, then the four moves the
   tutorial teaches, ticked one by one, but only the ones the player actually made (`firstCaseSkills`: the scene, a
   caught lie, a deduction that held, "you broke 4 of 4 defences"), and "The next files are longer, and the people in
   them lie better." It reads as earned, and it sets up the next case. `FirstCaseCard` in
   `src/features/finale/FinaleScreen.tsx`. Screens: `after-en-12b-verdict-first-case`, `after-tr-12b-…`.
3. **The next case says it is free and how big it is.** The debrief's next-case card adds one amber line:
   "Free · 60–100 min, played in short days" / "Ücretsiz · 60–100 dk, kısa günlere bölünür" (an owned Plus case drops
   "Free"; a Plus teaser says "Detective Plus · …"). `nextCaseMeta`. Screens: `after-*-13-debrief-next`.
4. **Deduction confirmed → back to the case.** When the question just confirmed was the last open one (and no new
   question opened), the stamp's panel offers **Back to the case / Soruşturmaya dön** (to the map), with *Deduction
   book* as a quiet second button. `nothingElseOpen` in `src/features/deduction/DeductionBook.tsx`. Screens:
   `before-en-10-deduction-confirmed`, `after-en-10-…`, `after-tr-10-…`.
5. **HQ's Plus shelf, at the right moment.** A free player who has closed at least one case sees, below the stats, a
   card with the Plus covers fanned out, "4 more cases on the shelf" / "Rafta 4 dosya daha var" and the newest case's
   title and hook line; one tap opens the paywall on that case (`source=hq_shelf`). Never in the first session, never
   to a Plus player, never on the same screen as a Plus teaser in "On your desk" (`showPlusShelf`). It is a card on the
   desk, not a pop-up. `src/features/ftue/PlusShelf.tsx`. Screens: `after-*-14-hq-shelf`.
6. **The paywall sells the stories.** A new section after the buttons, **The cases in Plus / Plus'taki dosyalar**: each
   Plus case with its cover, category · difficulty · length, and its own catalogue hook line (the same spoiler-free
   line the library shows; nothing new is revealed). Newest first, so case 8 will lead when it lands. Screens:
   `after-*-16-paywall-shelf`.
7. **The free promise is read from the catalogue.** "First Watch, The Kessler Workshop and First Snow stay free for
   everyone, start to finish." / "İlk Nöbet, Kessler Atölyesi ve İlk Kar herkese baştan sona ücretsiz kalır."
   (`freeCaseTitles` + `joinList`). It can no longer go stale when a free case is added. Screen: `after-en-17-…`.

No prices, products, entitlement checks or purchase code were changed. No server code was changed.

## Not fixed (and why)

- Desk suspect chip → People tab instead of the interview (3). Small, and People shows the "Back to the room" button
  right there; worth a look in a desk pass. **Fixed on `w24-polish`** (W24-P #1).
- Tutorial shows all four scene tools (4). Hiding tools per case is a scene-screen change with knock-on effects on the
  coach and the tool-hint copy; better done with the scene owner. **Fixed on `w24-polish`** (W24-P #2).
- "Two people were in the building" folded in the briefing (2): case content (`server/cases/first-watch.ts`), owned by
  another stream this wave.
- Clock-star banner over the deduction stamp (8): the banner is a once-per-case explainer; moving it is a desk-chrome
  decision. **Fixed on `w24-polish`** (W24-P #3, the stage).
- Library order puts a locked case first for free players (15): intentional (V8), and it is the shelf's job now to
  present Plus.
- "Dedektif Plus" vs "Komiser" (16): product name, matches the store listing; flagged for the owner.

## Top 3 next

1. A short **first-case recap → Kessler bridge**: the first five minutes of Kessler on day 1 are a much bigger desk
   (several places, several suspects, a lab). A one-screen "what is new in a real case" (days, the lab, the map) on the
   first Kessler briefing would carry the tutorial's momentum.
2. **Hide unused scene tools in the tutorial** and introduce UV/powder in Kessler where they first matter.
3. Measure: `paywall_viewed` now carries `source=hq_shelf`; compare it with `next` (teaser) and `case` before deciding
   whether the shelf should also appear on the debrief once the free cases are done.
