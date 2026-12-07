# Indicia store copy (English)

Character counts include spaces (counted by script, W25-S). Store limits: App Store name 30, subtitle 30, promotional
text 170, keywords 100; Play title 30, short description 80, full description 4000.

Checked against the build at `14c1848` (W35, 9 cases in `server/cases/index.ts`): free = First Watch (tutorial), The
Kessler Workshop, First Snow (`tier: 'free'`); Detective Plus = Ash and Glaze, The Voicemail, Nothing Was Stolen,
Night Passage, Return to Sender, The Last Request (`tier: 'plus'`). Every case plays in English, Turkish and German. Daily allowance 80 free / 400 Plus (`DAILY_LIMIT`,
`server/service.ts`). Co-op: up to six investigators in a room (`case.modeValue`: "shared with up to five friends").

## App name (30)

**Indicia: Murder Mystery** (23)

Why: the brand alone ranks for nothing. "Murder Mystery" is the highest-intent phrase in the genre on both stores, and
on iOS the name is the strongest keyword field. Play uses the same title.

## Subtitle (30, App Store only)

**Catch the lie. Prove the case.** (30)

Alternative to A/B in Product Page Optimization: **Noir detective interrogations** (29), which carries more search
words ("noir", "detective", "interrogation") and less voice.

## Promotional text (170, App Store, can change without review)

> Detective, nine cases are on your desk. New in Plus: The Last Request. Two hours of requests, live from the harbour,
> and at 00:21 the whole town heard the silence. (163)

When the next case ships, swap the second sentence for its own catalogue tagline (no review needed for this field).

## Play short description (80)

> Search the dark, catch every lie, make them confess. 9 noir detective cases. (76)

## Description (App Store and Play full description, 3606 of 4000)

The first three lines are what shows before "more". They carry the hook. The case one-liners are the catalogue
taglines (`meta.tagline`), trimmed: spoiler-free by design, the same lines the in-game case list shows.

```
Every suspect lies about something. Your job, Detective, is to prove which lie matters.

Indicia is a noir murder-investigation game: nine cases, one truth each, fixed before you start. No guessing your way to the end. You search, you question, you prove, and then you face the accused.

SEARCH THE DARK
Walk into crime scenes with only a torch. Sweep the beam, switch to the UV lamp, dust for prints, photograph what matters. Close-ups hide the detail that breaks the case.

CATCH THE LIE
Interview suspects face to face. Press a claim, or lay a finding on the table against it. When the story does not hold, you see it crack, and the lie is marked for the end.

PULL EVERY THREAD
The Case Board builds itself as you work: people, places, evidence slips, the lies you caught, red string to every proof. Tap a card to go straight back to the scene, the interview or the question it came from, or follow a string to the card at the other end. Nothing on the board costs time.

NO HUNCHES, ONLY PROOF
File deductions in your notebook by filling them with evidence. The case confirms or refuses them. Order the night into a timeline. Pick the detail that does not belong.

BEAT THE CLOCK
Every action costs game time. Days end, and nights bring news and hard choices.

MAKE THEM CONFESS
The finale is a confrontation over several rounds. Answer every defence with the right proof and you get a confession. Get it wrong and the case collapses. Each case is scored on three stars: Truth, Proof, Clock.

THE CASE FILES
Free:
- First Watch (tutorial, 8–15 min): your first night shift. A clock that has kept time since 1851 is gone.
- The Kessler Workshop (3 days): a violin maker spent forty years listening for flaws. On his last night, he found one.
- First Snow (2 days): for forty years he swam off the end of the pier every night. On the night of the first snow he drowned at the foot of his own ladder.
Detective Plus:
- Ash and Glaze (3 days): forty pieces were drying for the biggest show of a potter's life. By two in the morning they were ash.
- The Voicemail (2 days): at 23:14 she left a voicemail saying "I'm safe, I'm home." She died at 22:50.
- Nothing Was Stolen (2 days): someone broke into a museum, opened every case and took nothing. Three days later the curator is dead.
- Night Passage (3 days): she wrote about everyone on the island as a bird. On the night of the thrushes she fell from her own lighthouse.
- Return to Sender (2 days): for forty-one years he answered every chess move by post the day it came. His last card answers a move he never read.
- The Last Request (2 days): two hours of requests, live from the harbour. At twenty-one minutes past midnight the whole town heard the silence.

ALSO
- A short daily cold case, 3 to 5 minutes, free for everyone
- Investigate with friends: share a case with up to five friends
- A career dossier: ranks, stars, commendations and the history of every case you closed
- Fully playable in English, Turkish and German

FREE AND PLUS
The tutorial, The Kessler Workshop and First Snow are free from start to finish, and so is the daily cold case. No ads, no energy, no waiting.
Detective Plus is an optional subscription. It opens the six Plus cases and the ones released after them, and raises your daily questions in your own words from 80 to 400. Pressing claims, presenting evidence and raising topics never count against that allowance. Plus never buys game time: the clock is never for sale.
Subscriptions renew automatically until cancelled in your App Store or Google Play account settings, at least 24 hours before the period ends.
```

Before you paste: confirm "No ads" still holds in the build you ship (true at `29d4d13`: no ad SDK in
`package.json`), and that the free/Plus list matches the live catalogue. The case lengths in days are `v2.days`.

## What's New (version 1.0.0, both stores; Play calls it "Release notes", 500)

> The first edition. Nine cases on the desk, three of them free to the end, and a fresh cold case every day. Bring a
> torch. (121)

Later releases: one line per change a player can see, in the game's voice, never a case's solution. Example for a
new case: "New in Plus: <title>. <catalogue tagline>"

## App Review notes (App Store Connect → App Review Information)

```
No sign-in is needed: the game creates an anonymous player on first launch. Sign in with Apple / Google is optional
("Keep your file", Settings → Your file, and the Dossier tab): it only links the anonymous player so progress survives a
reinstall or a new phone. Sign in with Apple is offered wherever Google sign-in is.
Detective Plus (auto-renewing subscription) opens from any locked case in the case list and from the plan badge on the HQ screen. Prices come
from the App Store. Restore purchases is on the same screen. Use a Sandbox account to test.
Account deletion: Settings → "Delete my account and data".
The game is fully playable in English, Turkish and German (follows the device language; Settings to switch).
Suggested path to see the core loop (about 10 minutes): play "First Watch", the tutorial.
```

Demo account: none needed (leave "Sign-in required" unticked).

## URLs (owner fills the domain; the web build serves these pages from `public/`)

| Field | Value |
|---|---|
| Privacy Policy URL (both stores, required) | `https://[[YOUR DOMAIN]]/privacy.html` |
| Support URL (App Store, required) | `https://[[YOUR DOMAIN]]/support.html` |
| Marketing URL (App Store, optional) | `https://[[YOUR DOMAIN]]/` |
| Terms of Use (EULA) link in the description or the EULA field | Apple's standard EULA is used; `https://[[YOUR DOMAIN]]/terms.html` adds the subscription terms. Apple asks for a Terms of Use link in the description or metadata of apps with subscriptions: add the line below at the end of the description before submitting. |

Description footer to add once the domain is live:

```
Terms of Use: https://[[YOUR DOMAIN]]/terms.html · Privacy Policy: https://[[YOUR DOMAIN]]/privacy.html
```

## Keywords (App Store, 100, comma-separated, no spaces)

```
detective,crime,investigation,noir,clue,whodunit,sleuth,interrogation,evidence,story,cold,puzzle
```

(96)

Unchanged from W23: none of the new content adds a search term worth a slot (the new cases are murders, an arson and
a theft, all covered by the head terms).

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

## What the copy does not claim

- No reviews, ratings, awards, press quotes or download counts (there are none yet).
- Not "painted": cases 5 to 9 use drawn stand-in art (covers, busts, scene plates), so the copy says "crime scenes",
  not "painted crime scenes".
- Not "new case every week" or any release schedule: Plus is sold as "the six Plus cases and the ones released after
  them".
- The daily cold case is described as it plays (3 to 5 minutes, free for everyone).

## Screenshot headlines (in `scripts/store/compose.py`)

| # | Screen | Headline | Line under it |
|---|---|---|---|
| 1 | Interview with a suspect (not the culprit), a lie breaks (CRACKED) | Every lie leaves a **mark.** | Catch them out mid-interrogation |
| 2 | Scene, torch | Search the **dark.** | Torch, UV lamp, powder, camera |
| 3 | Case Board, late on day one | Pull every **thread.** | Your case board builds itself as you work |
| 4 | A how-it-happened deduction, stamped | No hunches. Only **proof.** | File deductions. The case stamps them true |
| 5 | Finale, the line-up before anyone is accused | Name the **killer.** | Accuse one. Prove it, round by round |
| 6 | The Plus case shelf (six Plus cases, covers and hook lines) | Nine cases. **One truth** each. | Three free to the end. Six in Plus |

Play feature graphic: wordmark, "Every lie leaves a **mark.**", and "9 CASES · 3 FREE TO THE END".
