# Indicia store copy (English)

Character counts include spaces. Store limits: App Store name 30, subtitle 30, promotional text 170, keywords 100;
Play title 30, short description 80, full description 4000.

## App name (30)

**Indicia: Murder Mystery** (23)

Why: the brand alone ranks for nothing. "Murder Mystery" is the highest-intent phrase in the genre on both stores, and
on iOS the name is the strongest keyword field. Play uses the same title.

## Subtitle (30, App Store only)

**Catch the lie. Prove the case.** (30)

Alternative to A/B in Product Page Optimization: **Noir detective interrogations** (30), which carries more search
words ("noir", "detective", "interrogation") and less voice.

## Promotional text (170, App Store, can change without review)

> Every suspect lies about something. Search dark crime scenes with a torch, catch contradictions mid-interview and
> make the guilty confess. Today's cold case is waiting. (168)

## Play short description (80)

> Search the dark, catch every lie, make them confess. A noir detective game. (75)

## Description (App Store and Play full description)

The first three lines are what shows before "more". They carry the hook.

```
Every suspect lies about something. Your job is to prove which lie matters.

Indicia is a noir murder-investigation game. One truth per case, fixed before you start. No guessing your way to the end: you search, you question, you prove, and then you face the accused.

SEARCH THE DARK
Walk into painted crime scenes with only a torch. Sweep the beam, switch to the UV lamp, dust for prints, photograph what matters. Close-ups hide the detail that breaks the case.

CATCH THE LIE
Interview suspects face to face. Press a claim, or lay a finding on the table against it. When the story does not hold, you see it crack, and the lie is marked for the end.

PULL EVERY THREAD
Your case board builds itself as you work: people, places, evidence slips, the lies you caught, red thread to every proof. Nothing on the board costs time.

NO HUNCHES, ONLY PROOF
File deductions in your notebook by filling them with evidence. The case confirms or refuses them. Order the night into a timeline. Pick the detail that does not belong.

BEAT THE CLOCK
Every action costs game time. Days end, and nights bring news and hard choices.

MAKE THEM CONFESS
The finale is a confrontation over several rounds. Answer every defence with the right proof and you get a confession. Get it wrong and the case collapses. Each case is scored on three stars: Truth, Proof, Clock.

ALSO
- A short daily cold case, 3 to 5 minutes, free for everyone
- Investigate with friends: share a case with up to five friends
- A career dossier: ranks, stars and the history of every case you closed
- Fully playable in English and Turkish

FREE AND PLUS
The tutorial and The Kessler Workshop, a full three-day murder case, are free from start to finish, and so is the daily cold case. No ads, no energy, no waiting.
Detective Plus is an optional subscription. It opens the Plus case files as they are released and raises your daily questions in your own words from 80 to 400. Pressing claims, presenting evidence and raising topics never count against that allowance. Plus never buys game time: the clock is never for sale.
Subscriptions renew automatically until cancelled in your App Store or Google Play account settings, at least 24 hours before the period ends.
```

Before you paste: confirm "No ads" still holds in the build you ship (true at commit 080858a: no ad SDK in
`package.json`), and that the Plus case list matches the live catalogue.

## Keywords (App Store, 100, comma-separated, no spaces)

```
detective,crime,investigation,noir,clue,whodunit,sleuth,interrogation,evidence,story,cold,puzzle
```

(96)

Reasoning:

- **Words already in the name or subtitle are not repeated** (Apple indexes them once and combines words across the
  name, subtitle and keyword fields): murder, mystery, lie, case. `cold` here + `case` in the subtitle still ranks
  for "cold case".
- **Singular forms only**; Apple matches plurals and combines words across fields, so `detective` + `mystery` (name)
  ranks for "detective mystery", "mystery detective game" etc.
- **Head terms** of the genre, the ones competitor titles use (Criminal Case, Murder Mystery, Detective games, Hidden
  Crime): `detective`, `crime`, `investigation`, `clue`.
- **Long-tail with low competition and high intent**: `whodunit`, `sleuth`, `noir`, `interrogation`, `evidence`.
- **Genre cross-over**: `story`, `puzzle` (the game is a logic puzzle at heart, and "story puzzle" is a real search).
- Left out on purpose: `game`/`games` (Apple adds category words), `free` (low intent, wasted), `hidden object`
  (Indicia is not a hidden-object game, so ranking for it would bring the wrong players and bad reviews), competitor
  brand names (against the guidelines).

## Play Store

Google has no keyword field: it reads the title, the short description and the full description. The full
description above already repeats the core terms in natural sentences (murder, detective, investigation, noir,
crime scene, evidence, suspect, interrogation, case). Do not stuff more in; Google penalises repetition.

Category: Games > Puzzle (or Adventure). Tags to pick in Play Console: Detective, Mystery, Puzzle, Noir, Story.

## Screenshot headlines (in `scripts/store/compose.py`)

| # | Screen | Headline | Line under it |
|---|---|---|---|
| 1 | Interview with a suspect (not the culprit), a lie breaks (CRACKED) | Every lie leaves a **mark.** | Catch them out mid-interrogation |
| 2 | Painted scene, torch | Search the **dark.** | Torch, UV lamp, powder, camera |
| 3 | Case board, late in a case | Pull every **thread.** | Your case board builds itself as you work |
| 4 | A how-it-happened deduction, stamped | No hunches. Only **proof.** | File deductions. The case stamps them true |
| 5 | Finale, the line-up before anyone is accused | Name the **killer.** | Accuse one. Prove it, round by round |
| 6 | Dossier / career | Earn your **badge.** | (see compose.py) |
