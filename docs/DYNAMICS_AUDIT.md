# Indicia: game dynamics audit and W37 plan (W36-A, 7 Dec 2026)

Scope: how Indicia plays from moment to moment. Art is out of scope (a partner is making it). The question was what
it would take for every action to carry weight, give feedback and have a consequence. Reference points: *Return of
the Obra Dinn* (fair deduction from observation, partial confirmation), *Her Story* (reading is the game, the skill is
in the query), *Disco Elysium* (choices change the world, failure is content), *Phoenix Wright* (pressing and
presenting have a rhythm, and a wrong piece gets a reaction), *The Case of the Golden Idol* (fill-in-the-blank
reasoning, "≤ 2 wrong" partial feedback, no fail state).

## How I played

Web build at 375×812 @2x in headless muted Chromium. API on :10700 (`server/dev.ts`, file store under `.scratch/`),
Metro on :10701 (`CI=1 --clear`, explicit project root, private TMP). Tools: `scripts/w31/qa.ts`, `scripts/w31/api.ts`,
a small API caller. The moments that matter were played by hand in the UI; long stretches went over HTTP with the
ideal path. Screens are in [`docs/screens/w36/a/`](screens/w36/a/), referenced below as **[01]…[12]**.

| Run | Case | How | Result |
|---|---|---|---|
| Free, 1 day | *First Watch* (tutorial) | UI: briefing, desk, scene, close-up details; a **wrong deduction** filed and then fixed; **Nils charged first** (wrong name); the confrontation with a wrong first answer. API for the interviews | Thrown out → reopened → confession, 2★ (Proof gone) |
| Free, multi-day | *The Kessler Workshop* (3 days) | UI: travel, workshop scene, a **blind UV probe**, Jonas by hand (topic, **wrong present**, right present, story changed), day end, the night fork (chose "go tonight", −1 h), notebook and deduction book on day 2, the charge. API: the ideal path, plus 3 free-text questions (shouted / gentle / off-topic). Lost 40 min on day 1, so two of Clara's presents no longer fit (`no_time`) | Confession, 2★ (Proof: 2 first-try misses) |
| Plus | *The Last Request* (2 days) | UI: briefing, statement K-04 (collecting lines), Lise by hand (topic → present → *I gave it him*). API for the rest and the finale (counter-move and pair rounds) | Confession, 3★ |
| Sloppy | *First Snow* (free, 2 days) | API, deliberately bad: wandering travel, **4 guessed deductions**, wrong presents until the day ran out, **Henny charged on day 1**, the 2-hour fork, a 2-hour idle wait, then a thin charge against Viggo with wrong and early answers. Verdict, "why these stars" and the Reconstruction in the UI | Right name, **weak case, 0★**, 1/5 rounds, 5/12 deductions, lies 1/7 |
| Daily | Cold case #7 *Dry sand to Kolholm* | UI: one wrong pick, then the right one, then the proof step | Solved on the second try, streak 1 |

Also read: ARCHITECTURE, CONTRACT_V2 (§1–21), PLAN_V2, PLAYTEST_V12–V14, RC1, RC2, `server/engine/v2/*`,
`interrogation.ts`, `matcher.ts`, `evaluate.ts`, `server/cold/*`, `src/feel`, the interview / deduction / finale /
night / daily features, and `npm run simulate:budget` for all 9 cases.

## Verdict in one paragraph

The skeleton is right, and several beats are already excellent: the **present → "STORY CHANGED"** break (the claim
struck through, the portrait sweating, the composure meter falling; Jonas, Lise), the **confrontation** (defences,
counter-move, pair rounds, the confession line), the **thrown-out charge** (it has weight and does not end the game) and
the **Reconstruction** debrief (found and missed clues on a timeline make failure readable). What is missing is
**consequence and texture between those beats**. Several systems look like mechanics but are only a display
(composure, trust, tone). Wrong moves get the same generic answer whatever they were. The world never reacts to what
the player chose (night forks are pure time or lab trades). The case data **gives the culprit away** in ways a habit
reader will learn (cast order, patience pips, a "questionable" stamp). All 9 cases share one flat economy, so nothing
gets harder. Fix those and Indicia moves from a well-made document game to a game where you *play* the detective.

---

## 1. Findings by system

Legend: **[D]** case data · **[E]** engine (server) · **[C]** client. Impact H/M/L, cost H/M/L.

### 1.1 Meta-tells: the case gives the answer away (cross-cutting, the most urgent)

| # | Observed | Evidence |
|---|---|---|
| T-1 | **The culprit is listed first in 7 of 9 cases.** `def.suspects` order drives the case page cast, the People tab, the person chips and the **lineup "No. 1"**. Kaigata is the only full case that fixed this (W33); Fennick has the culprit 3rd. | `npx tsx` dump: kessler clara 1/4, first-watch ada 1/2, skarnes maren 1/4, meteorite simon 1/4, nordbad viggo 1/3, skarvoy jorunn 1/4, reperbanen gunnar 1/4. Tutorial lineup: "No. 1 ADA LUND". Kessler case page: "Clara · Jonas · Miriam · Leo" |
| T-2 | **The culprit has the unique lowest patience in 7 of 8 full cases** (3 pips against 4/5), and patience is drawn in every interview header. | fennick 4/5/**3**, skarnes **3**/4/4/4, meteorite **3**/4/4/4, nordbad **3**/4/4, skarvoy **3**/4/4/4, reperbanen **3**/4/4/4, kaigata 4/4/4/**3** (culprit). Only Kessler breaks the pattern |
| T-3 | **Statements are stamped "RELIABILITY: questionable"** when they hold the lie. 7 documents in the catalogue carry it. | Kaigata K-04 (Oda's statement, containing "I never left my desk") **[06]** |

Fix: **[D]** reorder `suspects` so the culprit's position varies across the catalogue and is never first; set patience
without regard to guilt; make every witness statement `unverified`. **[D/E-validator]** rules so this cannot come back.
Impact **H**, cost **L**.

### 1.2 Time and the clock economy

| # | Observed | Evidence |
|---|---|---|
| C-1 | **The world does not move with the clock.** Time is a budget, not a world: apart from suspect availability windows (Jonas "until 13:00", Leo "from 12:00", Miriam "day 2 with her lawyer") and lab timers, nothing happens *at* a time. No evidence spoils, no witness leaves, no suspect hears that you are coming. The windows are the best time pressure in the game (Kessler day 1: the curious player has to choose between the workshop's 7 spots and Jonas before 13:00). | Kessler desk, day 1 |
| C-2 | **One economy for every case.** Ideal path 57–65 % of budget, exhaustive 126–143 %, newcomer's first confirmation 09:50–10:55, wrong deduction 30, present 15, for beginner and expert alike. The `difficulty` label changes nothing in play. | `npm run simulate:budget` (all 9) |
| C-3 | **Slack is thin early and loose late.** In Kessler day 1, 40 minutes of curiosity (one UV miss, one wrong present, one free question) pushed both of Clara's presents past 16:00 (`409 no_time`). Day 3 had more than 7 h left at the prosecutor. The pressure is on the newcomer's first day, the wrong end of the curve. | Kessler run: day 1 15:55 "Nothing more fits today"; day 3 08:50, prosecutor "TIME LEFT 7 h 10 min" |
| C-4 | The low-time state is only a red pencil mark on the strip (`TopStrip` `low = frac < 0.2`). The last hour of a day does not feel different, so the clock reads as a number rather than as pressure. | Kessler 15:55 strip **[10]** |

### 1.3 Investigation and search

| # | Observed | Evidence |
|---|---|---|
| S-1 | **In Guided (the default) every detail in a close-up has a gold ring from the first frame.** Search is "tap the circles"; observation is not a skill until a player finds Detective mode in settings. | First Watch, chronometer case **[01]** |
| S-2 | **UV and powder probes are blind 10-minute guesses with no memory.** A miss leaves no mark, the miss message disappears, and nothing in the room says where to look (the lamp's purple tint is the only cue). The player cannot reason to a hidden trace (Obra Dinn's rule: everything findable is deducible); they pixel-hunt and pay for it. | Kessler workshop, UV miss at 08:40, −10 min, no trace left **[02]** |
| S-3 | Taking a marked line from a document is free, and in Guided the lines are underlined, so "read everything, tap everything" is always right. That is acceptable (Her Story: reading is the game), but it means reading is never a decision. Detective mode turns lines plain, which is the better game. | Kaigata K-04 |
| S-4 | The scene opens at "cover" zoom, so spots start off screen (also V13). | Kessler workshop: the ladder is not visible |

### 1.4 Interrogation, pressure and lies

| # | Observed | Evidence |
|---|---|---|
| I-1 | **Composure, trust and tone are cosmetic.** `composureOf()` feeds only the view. `ss.trust` is changed on a wrong present and in tier effects but nothing in v2 reads it. The free-question `tone` is classified (`matcher.ts`, AI gateway) and then ignored by `ask()`. "Strained" and "Breaking" promise that pressure matters; mechanically they do not. | `grep` in `server/engine`: the only readers of composure are projection and the break event. Jonas: "YOU ARE LYING! Admit you killed him!!!" opened *His whereabouts* for the same 15 min as a neutral question |
| I-2 | **Press is fully pre-labelled** in Guided ("free · nothing new", "15 min · yes"), so pressing carries no uncertainty or risk. That was a deliberate anti-frustration fix (v2.1), but it took the texture out of the verb. Detective mode hides it (`press: 'unknown'`). | Jonas, *The 22:43 phone call* **[03]** |
| I-3 | **A wrong present always gets a generic dismissal** ("I don't know what that is supposed to tell me.") and costs 15 min plus a patience pip, whether the item was nonsense or the right lever for *another* thing that suspect said. No Phoenix-Wright-style reaction tells the player "relevant, wrong target". | Jonas, *bicycle tracks* against *missed call* **[05]** |
| I-4 | **A follow-up in the player's own words is refused when the topic is gated, even right after the suspect raised it.** Jonas says "He asked if I'd made a copy of the Guadagnini, and who for. I told him: Clara." Asking "Why did Clara want a copy?" deflects ("Could you ask that a different way?"), because `t-copy` is chip-gated. | Kessler, Jonas, 12:40 |
| I-5 | The present picker groups facts by person, and a lie about yourself is usually broken by a fact filed under your own name. That is logical, but in a 40-fact notebook it narrows the search to 3 items. | Kessler (Jonas, 3 items under JONAS FELD) **[04]**; Kaigata (Lise) |
| I-6 | Good, keep: the break (struck claim, "STORY CHANGED · 12:25", the portrait's stage changes, "+1 notebook"); resist lines that say what is missing; free re-entry after stepping out. | **[05]** after the right present |

### 1.5 Evidence presentation

See T-1…T-3 and I-3, I-5. Also: once a fact has been used (it broke a claim, or filled a confirmed deduction) it looks
exactly like an unused one in the notebook and in every picker, so the player keeps re-reading what they have
already spent (Kessler day 2: 43 findings, 27 documents, 18 time chips) **[10]**.

### 1.6 Deductions and blanks

| # | Observed | Evidence |
|---|---|---|
| D-1 | **A wrong filing costs 30 min and says nothing on the first miss.** The sloppy run's four guessed filings cost 2 h of a 7 h 30 day 1 (27 %). From the second miss the nudge names a blank ("Start with 'the wound'"). Golden Idol's "≤ 2 wrong" partial confirmation is what turns guessing into reasoning; here a player cannot tell whether one blank or three are off. | Nordbad, `d-nb-blow`, `d-nb-time`, `d-nb-car`: each −30, "It doesn't hold." |
| D-2 | The tutorial's first miss names the blank and "the rest holds" (good). | First Watch **[07]** context |
| D-3 | "Not yet: something this question needs is not in your notebook" works as a solve detector (when it disappears, you have everything) and shows in Detective mode too. Fine for Guided; in Detective it removes the doubt that makes a filing feel earned. | Kessler deduction book, day 2 |
| D-4 | **The Case Board is read-only.** Derived from the view with no player input (no pin, link, theory or strike-out), so the "detective's wall" never holds the player's own reasoning. | `src/features/board/model.ts`, CONTRACT §21 |
| D-5 | Good, keep: fill-in sentences, typed blanks, the timeline with an outlier, confirmations that unlock places, topics and lab jobs. The stamp is a strong moment. | |

### 1.7 Lab

| # | Observed | Evidence |
|---|---|---|
| L-1 | The lab is free, so the only decision is order (two slots). There is no time-against-time trade (a rush, a second opinion, a sample that degrades). | Kessler lab bench |
| L-2 | A job unlocked by a confirmation is inserted among the others in "Can be sent", so it is easy to send the wrong one (V13; it cost that run's Clock star). | V13, not fixed |

### 1.8 Nights and forks

| # | Observed | Evidence |
|---|---|---|
| N-1 | **Forks are purely economic.** "Go yourself tonight (−1 h tomorrow)" or "leave it to the morning team (a lab slot until noon)". Both roads give the same facts, and nobody in the world notices which you chose: Clara does not learn that her car was seized at midnight, and the next morning's interview is the same. The night is a resource trade with good prose on it. | Kessler *Clara's car* **[08]**; Nordbad *walk the pier* (−2 h); Kaigata |
| N-2 | The presentation (two telegrams, the prompt, "if you don't choose, this one happens") is strong; keep it. | **[08]** |

### 1.9 Finale and confrontation

| # | Observed | Evidence |
|---|---|---|
| F-1 | **A wrong answer gets no reaction to *what* was shown**: "Not good enough. Try again." plus the prompt, and the same defence line again. If the item answers a later round (the offer, i.e. the motive, shown against "I wasn't even here"), the accused could react to that, as Phoenix Wright's witnesses do. | First Watch round 1 **[09]**; Kessler: `d-entry` against round 1, `d-copy` against round 2 |
| F-2 | The Guided shelf (4 pieces, one answers) turns a round into a 1-in-4 pick with two tries; it is earned by a confirmed deduction, and Detective has none. Acceptable as designed. | Kessler round 1 |
| F-3 | Good, keep: hold-to-charge, the lineup, the counter-move (an exhibit laid on the table), pair rounds ("Half a case, Detective"), the confession on the portrait. | Kaigata, Kessler |

### 1.10 Failure and retry

| # | Observed | Evidence |
|---|---|---|
| R-1 | **Failure is informative but final.** The weak verdict, "why these stars" (each star's reason) and the Reconstruction (clue by clue, found/missed, "LIES EXPOSED 1 OF 7") are excellent post-mortems. Then the only way forward is a full restart with the truth already told. Disco Elysium makes failure content; Golden Idol has no fail state. Indicia has neither a second hearing nor a checkpoint. | Nordbad sloppy run **[11]** |
| R-2 | A thrown-out charge on day 1 costs 0 min (only the Proof star). A player can test one name for free on day 1. That was deliberate (W15) and it is fine for newcomers, but it removes the fear from the first charge. | First Watch, Nordbad day 1 |

### 1.11 Stars, career and progression

| # | Observed | Evidence |
|---|---|---|
| P-1 | Stars are three binary seals. The Proof star is lost silently by one thrown-out charge and shown only at the verdict. | First Watch: "Proof star gone · the case stays open" (shown once) |
| P-2 | **No replay goal beyond stars.** The Reconstruction already counts clues (e.g. 13/27) and lies exposed (1/7), Obra Dinn's "fates" counter in all but name, but nothing on the case page or dossier invites the player to come back for them. | RC2 tallies; Nordbad debrief |

### 1.12 The daily cold case

| # | Observed | Evidence |
|---|---|---|
| Y-1 | Mechanically thin: one pick among about 10 lines and records, 3 tries, with a confirm sheet ("Not this one / This breaks it") that stops mis-taps but not guessing. The proof step is a 3-way choice that is usually obvious. Tight and shareable, but it does not exercise the main game's verbs (press, present, deduce). | #7 **[12]** |

### 1.13 Difficulty curve across the 9 cases

| # | Observed | Evidence |
|---|---|---|
| K-1 | **The step after the 8-minute tutorial is the biggest case in the catalogue.** For free players `nextCase()` takes catalogue order, so the next case is Kessler: 3 days, 13 deductions, 118 ideal steps, about 27 real minutes on day 1. Nordbad (2 days, 68 steps, about 14 min) is the gentler bridge. For Plus players, `nextCase()` picks the **newest Plus case** (Kaigata, "advanced") right after the tutorial. | `simulate:budget`; `src/state/catalog.ts` |
| K-2 | Every case uses the same verbs at the same prices; difficulty comes only from content (more facts, more deductions). Golden Idol and Phoenix Wright add or twist a mechanic per chapter. | all cases |

### 1.14 Information overload and notebook UX

Kessler, mid day 2: **43 findings, 27 documents, 8 people, 18 time chips, 9 confirmed deductions**. The notebook sorts
(Person / Time / Source) but cannot pin, mark as used, hide what is spent or filter "unused" **[10]**. The present sheet
and the finale's answer sheet list everything. The Board (D-4) does not help because the player cannot write on it.

### 1.15 Moment-to-moment feedback and juice tied to mechanics

Good: the haptic vocabulary (`src/feel/index.ts`), the stamp, break, verdict seals, room tones and the ink strike.
Missing or misplaced:

| # | Observed | Evidence |
|---|---|---|
| J-1 | The Clock-star explainer banner lands **on top of the first deduction's CONFIRMED stamp** (V12 #8 again). | First Watch, 04:40 **[07]** |
| J-2 | Tutorial confirm text says "Then the **gavel**, top right" while the control is a door (RC1-06 fixed only the shell string). | **[07]** |
| J-3 | No escalation tied to state: the room tone is the same at "Composed" and "Breaking"; the last hour of a day sounds and looks like the first; losing a patience pip uses the same warning as any refusal. Music is only theme / night / verdict. | `src/sound/catalog.ts` |
| J-4 | A miss in a scene (UV, dust, empty tap) leaves nothing on the plate (S-2). | **[02]** |

### 1.16 Replayability

There is one truth per case, so a replay is for stars, Detective mode or speed. There is no visible collection goal
(P-2) and no variation (a different fork the second time changes nothing, N-1). The cheapest real replay value is
**forks with consequences** plus **clue and lie completion** shown on the case page.

---

## 2. Improvements, ranked by player impact against cost

| Rank | Improvement | Fixes | Impact | Cost | Where |
|---|---|---|---|---|---|
| 1 | **Remove the meta-tells**: culprit never first in the cast (and its position varies across the catalogue), patience set without regard to guilt, every witness statement `unverified`, with validator rules for all three | T-1, T-2, T-3 | H | L | D + E (validator) |
| 2 | **Pressure becomes a mechanic.** (a) *Slips*: a claim can hold an authored slip that pressing yields only once the suspect is at a given composure stage. (b) A break restores 1 patience ("being right buys goodwill"). (c) Tone in "Ask": *firm* (+stress, −1 patience if it reaches nothing) or *gentle* (once a day +1 patience, no stress) | I-1, I-2 | H | M | E + D + C |
| 3 | **Wrong moves that teach.** Present: an item that breaks or refutes *another* claim this suspect has made gives a new `misaimed` outcome (time spent, no patience lost, "That's not what I said about the call"). Finale: an item that answers *another* round gets a `misplaced` reaction ("You are ahead of yourself, Detective") and still costs the try | I-3, F-1 | H | L–M | E + C |
| 4 | **Night forks with consequences.** Each option grants its own world fact, which changes tomorrow: a suspect's opening line and patience that day (`openingIf`), a topic, a document. Example: Clara knows her car was taken, so she comes with her lawyer, −1 patience but a nervous claim | N-1, replay | H | M (data-heavy) | D + E (small) |
| 5 | **Deduction partial confirmation.** From the first wrong filing on a fill question with ≥ 3 blanks, say how many hold ("2 of 4 hold"); the first miss on a question costs 15, later ones 30 | D-1, C-3 | H | L | E + C |
| 6 | **Search you can reason about.** A probe miss near an unfound trace returns `near` ("something faint, close by"); misses leave a chalk mark for the visit; in Guided, detail rings appear after a short idle or two empty taps instead of from the first frame | S-1, S-2, J-4 | M–H | L–M | E + C |
| 7 | **A failure loop.** After a weak or wrongful verdict: "Reopen the file from this morning" (a checkpoint at the start of the last day played, once per run, Proof star capped). Failure becomes a second attempt instead of a restart with spoilers | R-1 | H | H | E + C (stretch) |
| 8 | **A notebook that keeps up with you.** Facts already used (broke a claim, filled a confirmed deduction) are marked spent, the player can pin facts, an "unused" filter, and pins float to the top of the present and answer sheets | 1.5, 1.14 | M | M | C |
| 9 | **A difficulty curve.** Free path: tutorial → Nordbad → Kessler (catalogue order). `nextCase()` picks ascending difficulty for a player with fewer than 3 closed cases (Plus included). `simulate:budget` reports a target band per difficulty | K-1, C-2 | M–H | L | D + C |
| 10 | **Juice tied to state.** The last hour of a day (strip pulse, a tick per quarter hour spent); composure "Breaking" ducks the room tone and adds a low heartbeat; a lost patience pip visibly cracks and a restored one refills; the Clock-star banner waits for stamps and breaks; a newly unlocked lab job leads with NEW | C-4, J-1, J-3, L-2 | M | L | C |

Next after these (not in W37): timed world events (`clock.deadlines`: a sample spoils, a witness leaves; validator
keeps a second route); the lab "rush" (spend your own 30 min to halve a job); a writable Board (pin, link, strike);
follow-up questions that open the topic just mentioned (I-4, partly data); clue and lie completion on the case page
(in D6 below if A's career fields land); a daily cold case with a press-or-present step; the text fixes J-2 and I-4
(in C).

---

## 3. W37 implementation plan: four packages, strict file ownership

### Order

1. **A0, contract stub** (package A's first commit, merged to `main` before B, C and D start; about 30 min). Optional
   fields and types only, no behaviour, `npm run check` green:
   - `server/engine/types.ts`: `ClaimDef.slip?: { at: 'uneasy' | 'strained' | 'breaking'; line: Text; facts?: string[]; evidence?: string[] }`;
     `SuspectDef.v2.openingIf?: { requires: Requirement; line: Text; patience?: number }[]`;
     `CostTable.wrongDeductionFirst?: number`.
   - `shared/api.ts`: `PresentOutcome` + `'misaimed'`; `ProbeOutcome` + `'near'`; `V2Event.misplaced?: true`;
     `V2Event.holds?: { right: number; of: number }`; `V2Event.patienceDelta?: number`; `V2Event.tone?: AskTone`;
     `AskBody.tone?: AskTone` (`'neutral' | 'firm' | 'gentle'`); `DeductionView.holds?: { right; of }`;
     `DeductionView.nextMissCost?: number`; `CaseRecordView.clues?: { found; total }`, `lies?: { found; total }`;
     `V2Result.rewind?: { day: number }` (present only when available).
   - `package.json` test glob + `src/features/interview/*.test.ts src/features/finale/*.test.ts src/features/scene/*.test.ts src/features/notebook/*.test.ts src/feel/*.test.ts src/features/night/*.test.ts`.
2. A, B, C and D in parallel on their own worktrees and port ranges (A 10800–10849, B 10850–10899, C 10900–10949,
   D 10950–10999).
3. Merge **A → C → B → D**. C, B and D rebase on A before their final gate (C's slip and fork tests need A's
   behaviour; B and D render A's events).
4. W37-QA: replay this document's four runs (First Watch, Kessler, Kaigata, sloppy Nordbad) plus the daily, at
   375×812, EN/TR/DE.

Every package: `npm run check`, `npm run simulate:budget -- --strict` and `npx tsx server/content/playthrough.ts`
green; every new string in EN, TR and DE (TR "Komiser", native; DE "Sie"); reduced motion respected; touch targets
≥ 44 pt; no art changes; handoff `docs/handoff/W37-<X>.md`.

### Package A: engine, "every move talks back" (server only)

**Owns** (no one else edits these): `server/engine/v2/actions.ts`, `server/engine/v2/projection.ts`,
`server/engine/v2/state.ts`, `server/engine/v2/refute.ts`, `server/engine/v2/anchors.ts`, `server/engine/v2/coop.ts`,
`server/engine/v2/team.ts`, `server/engine/v2/teamsim.ts`, `server/engine/interrogation.ts`, `server/engine/matcher.ts`,
`server/engine/types.ts`, `server/engine/i18n.ts`, `server/engine/i18n.de.ts`, `server/engine/evaluate.ts`,
`server/engine/state.ts`, `server/engine/projection.ts`, `server/service.ts`, `server/http/**`, `server/career.ts`,
`server/store/**`, `server/ai/**`, `shared/api.ts`, `scripts/simulate-budget.ts`, `package.json`,
`docs/CONTRACT_V2.md` (new §22), new tests `server/engine/w37a-*.test.ts`, `supabase/functions/_shared` (sync output).

| Id | Spec | Acceptance |
|---|---|---|
| A0 | Contract stub above | check green; merged first |
| A1 | **Misaimed present.** In `present()`: if the item does not break or refute this claim but is in `breaks[].by` or the refuters of **another** claim of the same suspect that the player has heard (any status except broken), the outcome is `misaimed`: it costs `present` minutes, patience is unchanged, and the line comes from a new suspect-neutral sys pool `present_misaimed_0..2` (EN/TR/DE, e.g. "That's not what I told you about that."). Nothing names the other claim | Test on Kessler: Jonas, an item that breaks a heard claim of his on another topic → `misaimed`, patience equal, cost 15. An item for a claim not yet heard → `wrong` (no leak) |
| A2 | **Misplaced finale answer.** In `finaleAnswer()`, a wrong item that is in `accept`/`pair.accept` of another round or of the counter: still `retry`/`lost`, with `misplaced: true` and the line from sys `finale_misplaced_0..2` instead of the repeated defence. `firstTry` and stars are unchanged | Test: First Watch round 1 with `f-offer` → `retry`, `misplaced`, triesLeft 1 |
| A3 | **Pressure mechanics.** (a) `pressState()` returns `yes` for a claim with an unclaimed `slip` once `composureOf(ss)` ≥ `slip.at`; `press()` yields the slip line, facts and evidence once (`cs.slipped`). (b) A `break` restores 1 patience (capped at max) and returns `patienceDelta: 1`. (c) `ask()` accepts `tone` (client choice; falls back to the classifier): `firm`: +8 stress (composure can drop a stage), and if the question reaches no topic or repeats, −1 patience (0 → refused for the day, as a wrong present); `gentle`: if patience < max and not used today, +1 patience, no stress, cost unchanged. Tone never opens a locked topic | Tests for each rule; composure never rises; a firm question at patience 1 that reaches nothing ends the interview; `simulate:budget` numbers unchanged (paths use no tone) |
| A4 | **Probe near.** A miss within 0.12 of the centre of an unfound hidden zone of that tool → outcome `near`, message `probe_near_uv` / `probe_near_dust` (EN/TR/DE). Same cost as a miss | Test on a Kessler hidden zone: offset 0.08 → `near`; 0.3 → `miss` |
| A5 | **Deduction holds.** A wrong `fill` filing with ≥ 3 blanks returns `holds { right, of }` from the first miss (the tutorial keeps its nudge); stored on the record and projected as `DeductionView.holds`. Cost: `costs.wrongDeductionFirst ?? 15` for the first wrong filing of a question, `wrongDeduction` after that; `nextMissCost` in the view. Timelines are unchanged | Tests: first miss 15 and holds 2/4, second miss 30; late phase unchanged; the validator's newcomer checks still pass on all 9 cases |
| A6 | **openingIf.** `interviewStart()` (not a free resume) uses the first `openingIf` whose `requires` is met, instead of the opening or return line, once per day; its `patience` delta applies to that day's patience (minimum 1) | Test with a fixture suspect |
| A7 | **Career totals.** `CaseRecordView.clues/lies` (best run) from the same counters the Reconstruction uses | Test in `server/engine/w37a-career.test.ts` |
| A8 | *Stretch:* **rewind.** Snapshot the session's v2 and truth state at each day start (`s.checkpoints[day]`, the last 2 only); after a `weak`/`wrongful` close, `POST v2/rewind` restores the last day's checkpoint once per run; that run's stars are capped (no Proof), and career keeps the best. `V2Result.rewind` advertises it | If not finished: stub removed or documented, the flag never set. Tests for restore, the once-only rule and the cap |

### Package B: client, the interview, scene and finale feel (consumes A)

**Owns**: `src/features/interview/**`, `src/features/scene/**`, `src/features/finale/**`, `src/feel/**`,
`src/sound/**`, `assets/audio/**` (procedural or CC0 only, measured with `ear` before delivery, nothing percussive for
UI), `scripts/sound/**`, `app/desk/[sessionId]/interview/**`, `app/desk/[sessionId]/scene/**`,
`app/desk/[sessionId]/finale.tsx`.

| Id | Spec | Acceptance |
|---|---|---|
| B1 | Render `misaimed`: the card shudders, no pip is lost, an annotation under the present line ("Relevant, but not to this", EN/TR/DE); `feelsFor` maps it to `resist`-strength feel | Web: Jonas misaimed shows the annotation and the pips unchanged; unit test of `feelsFor` |
| B2 | Ask sheet: three choices, "Ask" / "Press hard" / "Go gently", each with its cost and risk in one line; sends `tone`; the patience pip refills on `patienceDelta > 0` (animated, reduced motion: instant) | Web: a gentle question at 3/4 refills to 4/4 once; the second time no refill; screenshots EN/TR/DE |
| B3 | Slips: when a press yields a slip, the transcript marks it ("A slip") with a `sting`; composure stage changes keep the portrait's held expression | Played on a C slip (after the C merge) |
| B4 | Scene: probe `near` draws a warm halo at the tap point; every miss leaves a faint chalk ring for the visit; Guided detail rings appear after 10 s idle (the existing `idleAssist` pref) or after 2 empty taps, not from the first frame; Detective unchanged | Web: the Kessler workshop UV miss leaves a ring; a `near` halo; the First Watch close-up shows no rings until idle |
| B5 | Finale: `misplaced` shows the accused's new line and an annotation ("That answers something else"), not the repeated defence; a rewind button on the verdict when `result.rewind` is set (A8) | Web: First Watch round 1 with the offer |
| B6 | State-tied sound and motion: at composure `breaking` the room tone ducks (`DUCK`) and a low procedural heartbeat loops under the interview (stopped on leave; respects the sound pref); a lost patience pip cracks, a restored one refills; in the last 60 min of a day the interview's clock chip turns red | `ear` measurement in the handoff; reduced motion: no pulse |
| B7 | Present sheet: in Detective it defaults to "by time" (no person groups); Guided keeps grouping | Unit test of the sort choice |

### Package C: content, fairness and balance (data and validators)

**Owns**: `server/cases/**` (every case, `index.ts`, `overlay.ts`, `text.ts`), `server/engine/validate.ts`,
`server/engine/v2/validate.ts`, `scripts/validate-cases.ts`, `scripts/check-timeline.ts`, `scripts/lint-text.ts`,
`server/content/**`, `server/cold/**`, the per-case and balance tests in `server/engine/` (`fennick*.test.ts`,
`kaigata.test.ts`, `meteorite.test.ts`, `nordbad.test.ts`, `reperbanen.test.ts`, `skarvoy.test.ts`,
`voicemail.test.ts`, `firstwatch-keywords.test.ts`, `w17first.test.ts`, `balance.test.ts`, `fun.test.ts`), new
`server/engine/w37c-*.test.ts`. Every other `server/engine/*.test.ts` (`v2*`, `wave*`, `engine`, `team`, `coop`,
`board`, `career`, `billing`, `share-spoiler`, `playtest7`, `w31debrief`) belongs to **A**. If A's rule changes (for
example the cost of a first wrong filing) break a C-owned test, A lists it in its handoff, and C updates the test
after rebasing on A (A merges first).

| Id | Spec | Acceptance |
|---|---|---|
| C1 | **Cast order.** Reorder `suspects` in every case so the culprit is never first; across the 8 full cases the culprit sits at positions 2, 3 and 4 (no single habit). Tutorial: Nils first. Validator: culprit at index 0 is an error in any case | `validate:cases` rule + test; the lineup "No. 1" is never the culprit; the case hash change is noted in the handoff (stored editions stay playable) |
| C2 | **Patience.** No case has the culprit as the unique lowest patience; spread 3–5 for character reasons (the lawyered one 3, the talker 5). Validator rule | Rule + test; `simulate:budget` newcomer checks still pass (wrong presents in the newcomer paths) |
| C3 | **Statements unverified.** Every `kind: 'statement'` document becomes `unverified`; `questionable` is allowed only for documents with a stated reason in their meta line (none today). Validator rule | 0 questionable statements |
| C4 | **Slips.** Per full case ≥ 2: one on the culprit (`at: 'strained'` or `'breaking'`) and one on an innocent (`at: 'uneasy'`/`'strained'`), each a short revealing line (EN/TR/DE native) plus at most one *optional* fact (a second route, never required by the ideal path). Validator: `at` reachable through that suspect's breaks; slip facts exist | 16+ slips; validator; one test per case (after rebasing on A) that pressing at the stage yields the slip |
| C5 | **Fork consequences.** For every fork (Kessler n1/n2, Fennick n1/n2, Skarnes, Meteorite, Nordbad, Skarvoy n1/n2, Reperbanen, Kaigata): each option grants one distinct "world" fact; the chased option makes the person concerned react next day through `openingIf` (line ± patience) or opens/locks a topic tier. Example, Kessler *Clara's car*: tonight → Clara arrives with her lawyer (−1 patience, a new nervous claim); morning team → Clara does not know, and her opening is unchanged. Validator: a fork's options must differ in at least one grant or unlock beyond minutes and lab | Every fork passes; the ideal path is still ≤ 65 %; playthrough 3★ both ways in tests |
| C6 | **Text and follow-ups.** First Watch confirm text "gavel" → the door (EN/TR/DE); Jonas `t-copy`: once the 22:43 truth is heard (`f-…` held), it is `available` and its keywords ("copy", "kopya", "Kopie") route | Tests; `lint:text` |
| C7 | **Curve.** `ALL_CASES` free order: First Watch, Nordbad, Kessler (Plus after). `simulate:budget` prints a per-difficulty band report (not a failure): intermediate ideal ≤ 60 %, advanced ≤ 63 %, expert ≥ 60 %, with notes on any case outside its band (no rebalancing this wave beyond C2 and C5) | Report in the handoff |

### Package D: client, the desk, notebook, deductions, lab, nights and the meta

**Owns**: `src/features/desk/**`, `src/features/notebook/**`, `src/features/deduction/**`, `src/features/board/**`,
`src/features/night/**`, `src/features/daily/**`, `src/features/career/**`, `src/features/ftue/**`,
`src/features/polish/**`, `src/state/**`, `src/i18n/**`, `src/components/**`,
`app/desk/[sessionId]/(tabs)/**`, `app/desk/[sessionId]/_layout.tsx`, `day-end.tsx`, `report.tsx`, `briefing.tsx`,
`room.tsx`, `app/case/**`, `app/hq/**`, `app/daily/**`.

| Id | Spec | Acceptance |
|---|---|---|
| D1 | **Spent and pinned.** A fact or document that broke or caught a claim (log present lines with outcome `break`/`caught`) or filled a confirmed deduction shows a "used" tick and recedes; the player can pin any fact (long-press, persisted per session in prefs); "Unused" filter; pins first in the notebook and in the deduction chip tray. (B shows pins in the present sheet by reading the same prefs selector exported from `src/state/notes.ts`, which D creates and B only imports) | Unit tests for "used" derivation (`src/features/notebook/used.test.ts`); web: Kessler day 2 |
| D2 | **Deduction feedback.** Wrong-filing panel shows "2 of 4 hold" (`holds`) and the cost of the next miss before the hold ("If it doesn't hold: −15 min") | Web: Nordbad `d-nb-blow` guessed twice |
| D3 | **Lab.** A job unlocked since the last visit leads "Can be sent" with NEW (`labOrder.ts`) | `labOrder.test.ts` extended |
| D4 | **Clock and stage.** The last 60 min of a day: the strip's rule pulses (reduced motion: static red) and each spend over 15 min calls the existing `tick` feel; the Clock-star explainer is queued on the stage and never shown during a stamp, break, verdict or within 3 s of one | Web: First Watch confirm shows the stamp alone, the banner after |
| D5 | **The morning after.** If last night's fork was chased, the morning desk shows a "Because of last night" card (from `report.fork.chosen` + that option's grants) linking to the person or place it changed | Web: Kessler day 2 after "go tonight" (after the C merge) |
| D6 | **Curve and replay goals.** `nextCase()` picks ascending `difficulty` for players with fewer than 3 closed cases (free and Plus), then today's rule; the case page and dossier show "Clues x/y · Lies x/y" of the best run (A7) | `src/state/catalog.test.ts`; web: Plus player after the tutorial is offered an intermediate case |

### Overlap check

- Engine files belong only to **A**; validators and all case data only to **C**; `shared/api.ts` and `package.json` only to **A** (A0).
- Client: **B** = interview, scene, finale, feel and sound. **D** = everything on the desk, its tabs, the meta screens and `src/state/**`.
  The one crossing (pins in B's present sheet) goes through a selector D publishes and B only imports. If D has not
  merged yet, B shows no pins (the import is guarded by an optional default).
- Strings: each package adds keys only in the feature `strings.ts` files it owns (EN/TR/DE in one file). Engine sys
  strings go only through A (`server/engine/i18n*.ts`). `src/i18n/**` (shell) is D's.
- Nobody touches `assets/art/**`, `docs/ART_BIBLE.md` or `src/art/**` (the partner's art).

### Test plan (W37-QA, after all four merge)

1. `npm run check`, `npm run simulate:budget -- --strict`, `npx tsx server/content/playthrough.ts` (9 cases × EN/TR/DE),
   `npm run sync:functions`.
2. Replay this audit's runs at 375×812 and check each finding: T-1…T-3 (lineup, patience pips, K-04), I-1 (firm and
   gentle questions), I-3/F-1 (misaimed and misplaced), N-1 (Kessler fork both ways: day-2 Clara differs), D-1 (sloppy
   Nordbad: count the minutes lost to guessing, expected about 1 h instead of 2 h), S-2 (probe near and chalk marks),
   J-1 (banner after the stamp), K-1 (next case after the tutorial: Nordbad free, an intermediate case for Plus).
3. Reduced motion and TR/DE sweeps on every new string; 360×740 at 1.35× on the new sheets (Ask tones, deduction holds).
4. `ear` on any new audio (heartbeat bed level under the room tone).
