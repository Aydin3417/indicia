# Indicia — Gameplay and case design review

Reviewer: gameplay and case design (one of five parallel reviewers), 29–30 Nov 2026.
Screens: [`docs/review/screens/gameplay/`](screens/gameplay/) (numbered in play order). No source, case or config file was touched.

## How I played

* My own API on :8821 (`DATA_DIR` in my scratchpad, isolated from everyone) and Expo web on :8831, headless Chrome with
  `--mute-audio --lang=en-US`, held at 375×812 @2x, driven over CDP. Everything I started is stopped. 8787/8140 untouched.
* **First Watch (EN), by hand, as a first launch:** briefing → scene → four close-ups → notebook → Ada (one wrong present,
  one right, one "obviously right" that the game called wrong) → two own-words questions → Nils → deduction (a wrong
  filing prepared, then the right one) → prosecutor → hold to charge → four rounds → confession, 3★ → debrief → HQ.
* **Kessler (EN), by hand:** cover, briefing, map, workshop scene, body close-up, then **a wrong accusation of Jonas at
  08:50 on day 1** → collapse → verdict → full debrief. The rest of Kessler through the HTTP API (see probes below);
  PLAYTEST_V4 covers a full hand-played Kessler.
* **Ash and Glaze (EN), mixed:** locked card → paywall (dev test grant) → briefing → studio → racks close-up → *Where it
  began* filed wrong then right — by hand. Then the rest of day 1 and day 2 replayed over the API **on the same
  session with my browser player's token**, *except* that I deliberately stayed 30 min behind the scripted path (so Dahl
  was missed on day 1, as a newcomer would). The night report and fork, the 7‑card timeline, the forced finale (days
  ran out) and all five rounds were played by hand. Result: confession, Truth + Proof, Clock lost.
* **Probes (in-process HTTP app, scratch scripts, not in the repo):** minute‑0 accusation of every suspect in every case;
  stopping the ideal path after day 1 / day 2 and charging; the finale's suggested shelf for every round; the chip
  space at the moment each deduction is filed; every claim in every case that has no `breaks`; presenting the obvious
  counter-evidence to the culprits' last lies.

## Verdict

**Indicia is a beautifully produced evidence-filing game that does not yet ask the player to deduce.** The art,
portraits, writing, clock economy, night forks and the timeline puzzle are genuinely good — better than most mobile
detective games. But almost every hard step of reasoning is done *for* the player: detail texts state the conclusion,
deduction prompts print the answer and ask only for the citation, hotspots are ringed, documents announce how many lines
matter, presses are labelled "yields a find", and the finale's five rounds are solved by matching a round's name to a
deduction's title. Meanwhile the interrogation sometimes punishes the *right* idea ("You're guessing", −1 patience) —
including in minute six of the tutorial — and a single wrong accusation on day 1 ends the flagship free case and prints
the whole solution. The result: a demanding fan will finish both full cases with three stars and feel they were walked
through, not that they cracked it. That is fixable without throwing away the engine: the systems are sound, the content
layer is too generous and the failure states are too final. The single highest-leverage move is to make the player
supply conclusions (Golden Idol-style), not citations.

---

## Findings

### 1. Deductions are citations, not inferences — the conclusion is printed for you
**What.** The deduction prompts state the conclusion; the player only finds the matching fact. Detail texts and fact
texts pre-conclude, and chips word-match the blanks.
* Prompts: *"The fire did not start in the kiln. It began {where}: {proof}"*; *"Somebody dragged it to the racks
  afterwards and plugged it in where it could never run: {socket}"*; *"Thomas did not fall from the ladder: {proof}"*;
  *"Dahl left the club {how} at {time}…"* (names the culprit in the prompt); Kessler *"The lamp only comes on for someone
  at the back door… only one could have been at that door then: {who}"*.
* Detail text in the racks close-up: *"Whatever burned first, burned here. The kiln is four metres away."* Tutorial
  smear: *"…the same tin as on the conservator's bench."* The notebook files the spectacle case under "Ada Lund" for you.
* Chip match (`60-f-origin`, `62-f-origin-ok`): choice "under the drying racks" + proof chip "The burn pattern's low point
  is **under the drying racks**…". Tutorial: prompt "left with a **heavier bag**" + chip "…left with it **heavy** on her
  shoulder".

**Why it matters.** This is the core verb of the genre. In Golden Idol / Obra Dinn the satisfaction is that *you* name the
person, the cause, the order — the game only tells you if you are right. Here the "aha" is pre-chewed; the player's job
is reading comprehension. Every other fix below is secondary to this one.

**Evidence.** All 26 prompts in `server/cases/{kessler,fennick}/deductions.ts` and `first-watch.ts` (I extracted them);
probe D: early chip spaces are tiny (`d-origin` 4×2, tutorial 3×1×4 — one time chip) and the nudge after two misses names
the wrong blank.

**Fix.** (a) Rewrite prompts as *open* sentences where the conclusion is a blank: "The fire began {where}. It was
{accident|set}. The heater {ran|never ran} because {proof}." (b) Neutralise detail/fact texts: describe, don't conclude
("The soot climbs in a V from floor level under the middle rack.") — `scenes.ts` details, `facts.ts`. (c) Add a
**case sheet** deduction kind in `server/engine/types.ts` / `actions.ts deduce()`: 8–12 blanks covering who / how / when
/ why / staging, validated **in batches** (Obra Dinn's "3 correct locks them"; Golden Idol's "2 or fewer wrong" hint)
rather than per-question with instant confirmation. (d) Draw person/choice decoys from the *plausible* set (every
suspect, all four accelerants are fine) and fact decoys from facts *about the same subject*.
**Impact H · Effort M–L** (content rewrite is the cost; the engine change is modest).

### 2. The finale is a formality: round names = deduction titles
**What.** Each round shows a prompt that tells you what to prove ("Show why he needed Unit 4 empty") and a 4-piece
"strongest pieces" shelf whose decoys are, by design, the answers to *other* rounds — i.e. deductions titled "The
motive", "What fed it", "The heater that never ran", "The night at Fennick Yard". Matching is trivial.

**Evidence.** Probe C for all rounds; by hand in Ash and Glaze I answered **5/5 first try by title alone**
(`67-f-r1-shelf`): "Show that he was at Fennick Yard when the gate opened at 01:36" → [The night at Fennick Yard] among
[The motive] [The silent alarm] [What fed it]. Kessler "Show the weapon" → [The weapon] among [The motive] [Who was
inside] [the text message]. Rounds are in a fixed order and identical every play. A *weak* outcome needs only 3/5.

**Why it matters.** The confrontation is meant to be the climax (PLAN_V2 P5). Ace Attorney's climaxes work because the
witness's statement is the puzzle — you must spot *which line* is false *and* what disproves it; nothing tells you
"Show that X".

**Fix.** In `server/engine/v2/projection.ts` (`shortlist`) and the finale content: (a) drop the `prompt` line, or show it
only after a miss; (b) decoys must be the *same kind* as the right answer and wrong for a reason (Bram's €15k offer
against the motive round; the €40k email against "means"); (c) later rounds require a **pair** (a fact and the deduction
that interprets it), validated in `finaleAnswer()`; (d) the accused gets one **counter** per case (presents his own
evidence — e.g. the taxi receipt he forged — that the player must rebut with a specific item); (e) show deduction chips
by their conclusion text, not their title.
**Impact H · Effort M.**

### 3. The interrogation punishes correct contradictions (tutorial included)
**What.** Many lies that the game's own data says are contradicted have no `breaks` and no zero-cost `resist`, so the
right item gets a generic dismissal and costs patience. Confirmed deductions cannot be presented at all.
* **Tutorial, minute ~6 of a first launch:** Ada "I only came back for my glasses" + *"Ada's reading glasses are still on
  her bench"* → "You're guessing.", patience −1 (`22-wrong-present`, `27-after-ask`). `first-watch.ts` lists exactly this
  pair as a contradiction (`c-ada-glasses`, line ~347) and the finale's lie round accepts it — in the finale the same
  item wins ("They're still there? I — must have forgotten them twice.").
* Ada "I never went near Gallery 2" vs the polish smear: no break.
* Dahl's last lie "I may have walked past the yard. I did not go in." vs the 01:36 Unit 4 gate entry: *"That's very
  thorough of you. It means nothing."* −1; two more and the interview is shut (probe, API).
* Clara's "He called me upset about the business and money" (the text says *come now or I call the police*) and "I don't
  remember when I left" (exit 23:38): unbreakable. Totals: Kessler 21/59 claims breakable, Ash and Glaze 16/36,
  tutorial 2/7.
* Presenting a confirmed deduction: 400 "That is not in your notebook."
* Strong evidence gets the rotating generic line: the €40k bribe email to the thief → "That has nothing to do with me."

**Why it matters.** It teaches the newcomer in the first session that logic doesn't work and that the game wants a
*specific* card. That is the "pixel hunt" failure of the genre (classic Ace Attorney complaints) — and here it costs
resources.

**Fix.** (a) Content: a `break` or a `resist` for every lie whose counter-evidence exists; for lies reserved for the finale
a zero-cost resist ("Put that to my solicitor on Monday.") — `server/cases/*/suspects.ts`, `kessler/claims.ts`,
`first-watch.ts`. (b) Validator rule in `server/engine/v2/validate.ts`: any claim in a `lie`/`evasive` tier must have
`breaks` or a `resist` if any item that refutes its statement (via `def.contradictions` or a finale round's
`refutes`/`accept`) is reachable. (c) Allow confirmed deductions as present items in `present()` (`owns(ctx, itemId,
true)`). (d) Per-item reaction lines for headline evidence (flinch, not break) in `SuspectDef`.
**Impact H · Effort S–M.**

### 4. Observation is fully hand-held
**What.** Every hidden thing is pointed at: gold rings on every detail in a close-up (`04`, `06`, `53`, `59`); "4 spots not
examined" on the map; "Document · readable · 1 marked" in the notebook (`10-evidence`); only the relevant log line is
tappable (01:25 OUT is not); presses say "· yields a find" or "· free · nothing new" before you tap (`30`); idle glow;
coach tips. Simulator: of 36 Ash and Glaze presses, 5 pay and the UI labels them.
**Why it matters.** Noticing is half the genre (Golden Idol's clickable words, Obra Dinn's corpses, Her Story's search).
Here the only skill left is diligence. It also flattens the press verb into a free "collect" button.
**Fix.** A *Detective* difficulty (default for non-tutorial cases): no rings (show a ring only after a 20 s idle, as the
glow already does), no "N marked" / "N spots" counts (`src/features/notebook/Notebook.tsx` `notebook.marked`,
`src/i18n/en.ts` `desk.map.zonesLeft`), every sentence of a document tappable with "nothing useful" costing nothing but a
log line, press outcome unlabelled (`src/features/interview/strings.ts` `interview.press.yes/free`). Keep today's
behaviour as *Assisted*.
**Impact H · Effort S–M.**

### 5. A wrong accusation ends the case and prints the solution — even on day 1
**What.** `finaleStart()` accepts any suspect at any time (minute 0 included). A wrong name is an instant collapse; the
debrief then narrates the whole truth (`55`–`57`: Jonas at 08:50 day 1 → "It was Clara Kessler…" with the method,
motive, loan, Geneva sale, timings). HQ marks Kessler CLOSED and moves "On your desk" to the next case.
**Why it matters.** Kessler is the free flagship. One impatient guess burns 60–100 minutes of content forever, and there
is no replay reason left. Obra Dinn and Golden Idol never reveal the solution on failure; Ace Attorney gives penalties and
a retry.
**Fix.** In `server/engine/v2/actions.ts`: (a) **first** wrong charge → the prosecutor throws it out (−3 h, the accused's
alibi becomes a fact, Proof star lost), investigation continues; the second ends the case; (b) the debrief after a
wrongful verdict shows only *what you missed*, with "Reveal the truth" behind a deliberate tap and a "Reopen the case"
button that restarts; (c) gate `finaleStart` behind a minimal **case sheet** (who / how / why filled) so the charge is a
deduction, not a name pick.
**Impact H · Effort M.**

### 6. The Clock star is awarded for a minute-0 guess with zero evidence
**What.** Probe A: charging the right suspect at minute 0 and losing every round → outcome `weak`, stars
`{truth:false, proof:false, clock:true}`. Stars feed rank (`service.ts starsOf`). HQ's standing order 03 says "A right
guess with nothing behind it walks out of court."
**Fix.** `finish()` in `actions.ts`: `clock` only when outcome is `confession` (or at least `charged`). One line.
**Impact M · Effort S.**

### 7. No real doubt: the culprit is legible early, red herrings clear themselves
**What.** Each innocent has a "clearing" deduction whose prompt tells you the innocent story ("A borrowed kiln, not a
fire", "Shabby, not arson"); the culprit is named by prompts before the finale (Ash and Glaze *Who had the code* opens on
day 1 at the gate log; *The walk from the club* names Dahl; 3 of 7 timeline cards name Dahl; Kessler *The late visitor*
names the back-door visitor on day 1). Nothing ever re-contextualises an earlier conclusion; there is no point where two
theories are both alive.
**Why it matters.** Tension in the genre comes from holding two hypotheses (Golden Idol's late-scene reversals; Shadows of
Doubt's false leads that look exactly like real ones). Here the order of discovery *is* the order of truth.
**Fix.** Content rules for cases 4+: no deduction may name the culprit in its prompt or cards; at least one red herring
must survive to day 3 with evidence as strong as the real one until a single late fact splits them; one confirmed
deduction should be **overturned** mid-case by new evidence (engine: an `effects` type `reopen` that un-confirms a
deduction and adds a contradiction note — `applyEffects()` in `actions.ts`).
**Impact H · Effort L** (content).

### 8. "Ask in your own words" is a time trap without AI
**What.** Offline, an on-topic question "Who did you sell the chronometer to?" → "Ask me something about the museum.";
"Why were your glasses still on the bench?" → the same tier line again. Each costs 15 min (`27-after-ask`: 04:20 → 04:50).
The input is offered prominently in every interview, including the tutorial.
**Fix.** In `ask()` (`server/engine/v2/actions.ts`): no match → no charge and a hint to raise a topic; or hide the
input when `ai.provider` is null. Longer term, move free text to where keywords shine: a **Her Story-style records
search** (police database / phone extraction) where the typed word is the puzzle.
**Impact M · Effort S** (refund) / M (search mechanic).

### 9. Day 3 is empty for a good player; availability chains are brittle for a newcomer
**What.** Simulator: ideal per day Kessler 465/440/**0**, Ash and Glaze 415/365/**0** — the third act is a walk to the
prosecutor. Conversely, in my newcomer-ish run (30 min behind after one wrong filing) Dahl was missed on day 1; his taxi
lie could then only be raised on day 3 09:00–11:00, which gates the timeline, which gates the warrants (desk, files,
house) — the whole motive chain collapsed into the last day and the Clock star was gone before I understood why.
**Fix.** Put climax content on day 3 (a house search that only opens then, a second, harder interrogation of the culprit
with his solicitor, a late witness); give every gating statement a second route (a document that records the same lie,
e.g. the taxi claim in the uniform's overnight statement). Check both in `scripts/simulate-budget.ts` (flag "a day with 0
ideal minutes" and "a required statement with one source in one window").
**Impact M · Effort M.**

### 10. Difficulty curve and variety
**What.** Tutorial (a clock theft, one obvious suspect, one deduction) → Kessler (murder, "Intermediate", 13 questions) →
Ash and Glaze (arson, "Intermediate", 12 questions). Both full cases share one template: 3-day clock, fill-in sentences,
one timeline, 5-round finale with the same round kinds in the same order. Only one of three cases is a murder in a game
pitched as a murder investigation, and the first-launch hook is a stolen clock.
**Fix.** Make the tutorial a small death (accident-or-not), or keep the theft but end it on a hook into Kessler. Label
cases honestly (Ash and Glaze plays easier than Kessler). Vary the template per case (see the 4th-case brief below).
**Impact M · Effort M.**

### 11. Replay value and content volume
**What.** Two real cases, 60–100 min each, deterministic: same facts, same rounds, same shelf logic; after a verdict the
debrief tells everything. The planned daily cold case (PLAN_V2 §4) is not built. Plus currently sells one case.
**Fix.** Build the **daily cold case** (3–5 min, one testimony + 3 documents + one contradiction, authored in bulk from a
template; the existing claim/present engine already runs it). It is the cheapest retention loop and the best tutorial for
the real verbs. Add per-case star challenges that change *how* you play (no hints, no UV, ≤ N presses).
**Impact H (retention) · Effort M.**

### 12. Smaller frictions seen while playing
* Patience shuts an interview for the whole day after 3–4 wrong presents; combined with §3 it can lock a suspect for a
  day for being right. (`present()`.)
* The tutorial wastes the wrong-present lesson: the first wrong item I tried was the bribe email, which *should* rattle her.
* "Look closer · free" vs "Close-up · 20 min" and "Press · free · nothing new" vs "Press · 15 min" — the cost model is
  clear but it also tells you which moves are worthless.
* Dev build only: each feature chunk took 40–55 s to compile on first open, leaving a spinner on Notebook, Deductions and
  the finale (`09`, `14`, `35`). Not a shipping issue, but it will distort any playtest done on the dev server.
* First launch followed the device language (my first Chrome profile was Turkish, `01-first-launch.jpg`); correct
  behaviour, worth noting for testers.

### What already works (keep it)
* **Production quality**: the painted scenes, close-ups and portraits (emotion swaps on a break, `25-break`) are
  excellent; the briefing → map → scene start gets a first find inside two minutes.
* **The clock** creates real decisions on day 1–2; the **night forks** (doorman tonight vs. a lab slot; heater kept vs.
  opened at seven) are the best "detective choice" moments in the game.
* **The timeline puzzle** is the one place where the player does the reasoning (no times printed, a nudge that says which
  half is wrong). Build more puzzles like it.
* **Ash and Glaze's physical clues** (the V, the wall switch that was off, six little pots) and the sympathetic liars are
  memorable; the debrief prose is strong.

---

## Compared with the genre

| Reference | What it does | What Indicia lacks |
|---|---|---|
| **Return of the Obra Dinn** | You name identities/fates yourself; confirmation only in batches of 3 so guessing is impractical; nothing is ringed. | Conclusions are printed in prompts; instant per-question confirmation; ringed hotspots. |
| **The Case of the Golden Idol** | Click any word in a scene to collect it; fill a whole-scene story; "2 or fewer wrong" hint; wrong answers are free, so curiosity is never punished. | Only pre-marked lines collect; the story is given and you cite; mistakes cost time *and* sometimes the right idea is punished (§3). |
| **Her Story** | The input *is* the puzzle: typing a word searches an archive; the player builds the theory. | Free text routes to topics and mostly fails offline (§8). A records search would be a natural fit. |
| **Ace Attorney** | Cross-examination: find *which* statement is false, press to reveal hidden contradictions, present the exact item; penalties, then retry. | Claims are pre-underlined; press outcomes labelled; finale prompts say what to prove; a wrong accusation ends everything (§5). |
| **Disco Elysium** | Interrogation as character: tone choices, skill checks, the suspect pushes back, failure is interesting. | Suspects have one dismissal pool; no counter-evidence; no tone/approach choice; failure is a patience dot. |
| **Duck Detective** | Small, warm "deductions" as sentence-building with word slots, but the words come from your own observation, and *who* is never in the prompt. | Same slot UI, but the slots are pre-framed and the culprit appears in prompts. |
| **Shadows of Doubt** | Systemic false leads that look exactly like real ones; you must decide what to trust. | Red herrings each get an exonerating question that tells you they are herrings. |

---

## New mechanics worth adding (in order of value)

1. **Case sheet (theory board)** — a Golden Idol-style final report that must be filled before you can charge: who, how,
   weapon/means, when (timeline), why, what was staged. Checked in batches; replaces "pick a name". Engine: new
   `DeductionDef.kind = 'sheet'` + `finaleStart` gate. This turns the existing facts into real deduction without new art.
2. **Cross-examination mode for the finale** — the accused gives a 4–6 sentence statement per round, nothing underlined;
   the player picks the false sentence *and* the item. Reuses claims/breaks data.
3. **Records search** (Her Story) — typed keywords against documents/phone/ANPR; the offline matcher is enough because the
   search is literal. Gives the own-words input a job.
4. **Overturn** — a late fact that re-opens a confirmed deduction (§7). One per case is enough to create doubt.
5. **Bluff** — present a weaker item "with confidence": breaks a *nervous* suspect (composure ≤ 1) but costs double if
   they are calm. Gives composure a gameplay purpose beyond the gauge.

## What a 4th case should do differently

* **A murder**, ideally the Turkish-set case from PLAN_V2 §8, and **Advanced** difficulty with *Detective* assists off by default.
* **Two live theories until day 3**: a red herring with motive, opportunity and a damning physical clue; one late fact
  (lab or a night fork) splits them. No deduction prompt, timeline card or chip label names the culprit before the finale.
* **One confirmed deduction is overturned** mid-case (the "accident" was staged twice, or the time of death moves).
* **Day 3 matters**: a place or person only available on day 3 (funeral, reading of the will) that carries the decisive
  piece; the simulator's ideal must spend ≥ 25 % of its minutes on day 3.
* **Observation without rings**: at least three decisive details unmarked in their close-ups, and documents where the
  relevant line is not the only tappable one.
* **Finale as cross-examination** (mechanic 2) and a **case sheet** gate (mechanic 1); the accused presents one piece of
  counter-evidence the player must rebut.
* **Different shape**: e.g. an accomplice (two people, one charge per person), or a locked-room with a pure physical
  reconstruction, so it doesn't feel like Kessler with new names.

---

## Ranked top-10 actions

| # | Action | Where | Impact | Effort |
|---|---|---|---|---|
| 1 | Fix contradictions that the game calls guesses: add `breaks`/zero-cost `resist` for every reachable counter (tutorial glasses + polish first, then Dahl's "did not go in", Clara's call/exit), allow deductions as present items, add a validator rule | `first-watch.ts`, `fennick/suspects.ts`, `kessler/claims.ts`, `v2/actions.ts present()`, `v2/validate.ts` | H | S–M |
| 2 | Wrong accusation no longer ends the case on the first try and no longer auto-reveals the truth; "Reopen" instead | `v2/actions.ts finaleStart()/finish()`, finale screen | H | M |
| 3 | Make the finale a choice: drop/delay "Show that…", same-kind decoys, a two-piece round, one counter by the accused | `v2/projection.ts shortlist`, finale content in `*/v2.ts`, `finaleAnswer()` | H | M |
| 4 | Rewrite deduction prompts and detail texts so the player supplies the conclusion (no culprit names, no "did not start in the kiln") | `*/deductions.ts`, `*/scenes.ts`, `*/facts.ts` | H | M–L |
| 5 | *Detective* assist level: no rings, no "N marked"/"N spots", unlabelled presses, any line tappable | `src/features/scene/CloseUp*.tsx`, `notebook/Notebook.tsx`, `interview/strings.ts`, `i18n/en.ts` | H | S–M |
| 6 | Case sheet (theory board) as the gate to the prosecutor, batch-validated | `engine/types.ts`, `v2/actions.ts deduce()/finaleStart()`, deduction feature | H | M |
| 7 | Daily cold case (3–5 min, one contradiction) for retention and as a training ground for the real verbs | new content template + existing claim engine | H | M |
| 8 | Clock star only with a confession/charge; own-words questions free (or hidden) when nothing matches offline | `v2/actions.ts finish()`, `ask()` | M | S |
| 9 | Give day 3 decisive content and second routes for gating statements; add both checks to the simulator | `*/v2.ts` availability + places, `scripts/simulate-budget.ts` | M | M |
| 10 | Author the 4th case to the brief above (murder, two live theories, an overturn, day‑3 payoff, Advanced) | `server/cases/<new>/` | H | L |
