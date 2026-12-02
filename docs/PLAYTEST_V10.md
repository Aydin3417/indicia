# Playtest V10: case 6, *İlk Kar / First Snow*, played as a free player (2 Dec 2026)

Web at **375×812**, headless Chromium (`--mute-audio`). API from the worktree on :8861 with a temp data dir, web on
:8211 (Metro with `--clear` and its **own temp dir**, see "Environment" below), branch `w21-play`. Method as in
[V9](PLAYTEST_V9.md): each player first finished First Watch and Kessler through the HTTP API, then opened First Snow
from HQ like a real free player. Screens in [`docs/screens/v10/`](screens/v10/). No console errors.

| Run | Lang | How | Result |
|---|---|---|---|
| HQ → case page → briefing → desk → day 1 | TR | **UI**: documents (tapped phrases), the deck plate (pan, zones, close-ups, details), *Merdiven değil* (one wrong filing, then right), *Kardan önce*, Henny broken with the barrier, Viggo on day 1. API: club rooms, cupboard, car park (ideal-path steps) | First win 10:10; day 1 closes with 4 confirmed, two theories alive |
| Night fork → day 2 | TR | **UI**: the fork, chose **the dawn walk with Ilse** (the branch the ideal path never takes). API: harbour camera, Marit broken, labs, Viggo's 2009. **UI**: *Sobayı biri besledi* (via Marit's sparks), *Temiz kar*, *Sabah saunası* | 10/12 confirmed by 16:10 on day 2 |
| Finale → verdict → debrief | TR | **UI**: all five rounds + the counter-move, both pair rounds | Confession, 2★ (Truth + Proof; Clock lost to the walk) |
| Opening + finale | EN | **UI**: HQ, case page, briefing (full report), first officer's note. API: the ideal path. **UI**: the finale with a wrong try on the counter-move | Confession; the counter rejects a wrong item ("That does not answer…"), the 06:58 photo wins |

## Verdict as a player

**A good case, the best-shaped free case so far.** It plays like a winter short story with a real clock in it.

- **Hook (first 3 minutes): strong on the cover, a little quiet in the briefing.** The tagline and synopsis ("Kar,
  kimin nereye yürüdüğünü unutmaz") sell it; the first officer's note then plants *"altıyı çeyrek geçe geldiğini
  söylüyor"* and the notebook opens with that line already filed. The briefing itself never said it, so the player met
  the 06:15 story only by opening S-01. Fixed (below).
- **Snow as a clock: discoverable and satisfying.** The towel under unbroken snow on the bench is day 1's "aha"
  (dated before 23:20, never picked up); *Temiz kar* → *Sabah saunası* on day 2 is the payoff ("Sauna sorumlusu
  iskeleden hiç gelmedi; oradan hiç ayrılmamıştı."). Ilse's 80° at ten to seven + "Sobayı daha yeni yaktığını söyledi"
  lets a sharp player smell it on day 1, which the game used to **punish** (fix 1).
- **Henny, the red herring: convincing and fair, but short-lived.** Strongest motive, a lie, and the best break line
  in the case ("Arabada oturdum. Bir saatten fazla, motor kapalı, penceresine bakarak…"). Her car leaves at 23:08, a
  minute before Tor keys the ladder gate, so an attentive player half-clears her on day 1; day 2 makes it formal. Fair,
  never cheap. Viggo's staging defence brings her back nicely in the finale.
- **Day 2 is not a formality.** Three labs land, the duel, the van, the timeline. On the **walk branch** it is
  genuinely tight: the stove has to be proven through Marit (camera → break → her sparks), the sauna data still takes
  120 min, and I reached the prosecutor at 16:10 without the letter (the empty envelope carried the staging round).
  A real choice with a real cost.
- **Finale lands.** The counter-move (the trampled-pier note) is the best beat: you answer it with the 06:58 photo or
  Ilse's clean snow. The confession is short and earned.
- **Turkish:** native almost everywhere (Henny and Marit especially). A handful of translated or wrong-register lines
  fixed (below).
- **Drawn stand-in art does not break interaction.** Every zone I tapped opened, close-up rings found their details,
  panning by holding the torch at the edge works, read-in-place works on the gate log. Art notes are under "Not fixed".

## Fixed (on `w21-play`)

1. **Being right on day 1 cost patience.** Showing Viggo Ilse's *80° at 06:50* (or the stove's brass plate, *an hour
   from cold*) against "I came at a quarter past six to light the stove" got a dismissal ("Bu soğuk kül") and −1
   patience ([`35-tr-viggo-day1-80`](screens/v10/35-tr-viggo-day1-80.png), before the fix). Both now **catch** the lie
   for free, noted for the confrontation (`refutedBy` on `c-nb-viggo-0615`); the caught line now covers the stove and
   the keypad ("A hot stove, a keypad, a bit of snow…"). New test in `nordbad.test.ts`.
2. **Hook:** the briefing's incident report now carries Viggo's own story: "…helped her pull him onto the deck; he
   says he had come at a quarter past six to light the morning sauna." (EN + TR, `meta.ts`).
3. **Timeline confirm text was wrong:** it said Tor's were the only footsteps *on the pier*, but Tor never walked the
   pier that night. Now: nobody walked the pier in either direction; the last steps on the deck were Tor's, down the
   ladder.
4. **Motive round win line was unclear** ("They'd have learned whose it was"): now "whose ladder it was" / "O gece
   merdivende kimin olduğunu öğreneceklerdi."
5. **Turkish:** *Kardan önce* prompt "Karın banktaki örttüğü" → "Bankta karın altında kalan"; *Temiz kar* option "o
   geldiğinde" → "ilk yüzücü geldiğinde" (EN "when the first swimmer came"); stove close-up "elinizi" → "elini"
   (the narrator is *sen*); van cab "bir sedir" (clashed with *sedir* = cedar) → "arkada bir oturak"; ladder box
   "yazdırma yapan" → "her açılışı kâğıda basan"; Ilse "Doktorumun sözüyle" → "Doktorum öyle istediği için"; Viggo
   "Sizinkiler için" → "Ekibiniz için"; confession and means round "üstünden deniz akarak" → "üstünden sular
   süzülerek"; "bedelini beni koruyan tek adamla ödedim" → "bedelini, beni koruyan tek adama ödettim".
6. **The debrief's "next case" card printed `CASE FILE`** in English on the drawn cover's stamp (the card did not pass
   the case number). `FinaleScreen.tsx` now passes `caseNumber` (seen on the Plus teaser for *Nothing Was Stolen*).

Gates: `npm run check` (typecheck, boundary, all cases VALID, **326 tests**), `npm run simulate:budget -- --strict`
(nordbad ideal 59 %, exhaustive 128 %, newcomer 10:35) and `npx tsx server/content/playthrough.ts` (nordbad EN + TR
three-star confession) all pass. Ideal path and budget unchanged.

## Not fixed

- **Art (for the `src/art/procedural` stream; not touched here):**
  - The plan title block upper-cases without the locale: **"PLAN · SAUNA EVI"** (should be EVİ), `plan.ts:165`.
    Evidence cards print **"ITEM 03"** in Turkish (`plan.ts:229`).
  - All three suspects **and Tor** come out with round glasses; Tor reads as a woman with a bob. Nordbad has no
    `PEOPLE` entries in `config.ts` (Viggo: cap, work jacket; Henny: coat; Marit: wet hair, no glasses; Tor: cap).
  - The cover motif is a **pocket watch**; a lifebuoy, a boat hook or snow would say this case. No `CASES` entry.
  - At the briefing's short aspect the HCID stamp overlaps the folder's "HALLSTEDT CID" tab
    ([`03-tr-briefing`](screens/v10/03-tr-briefing.png)).
  - The plates show **no snow at all**, the one thing this case is about. A light snow wash on the unwalked parts of
    the deck and shore plans would sell the mechanic.
  - At 375 the deck plate opens cropped to the left: the **ladder and the body are off-screen** until you hold the
    torch at the right edge. It works, but the key zone should start in view.
- The last day's ledger shows "Son gün kapansın mı? / Soruşturmayı bitir" right under the clock, one tap from ending
  the case. Generic, not this case; left for the game-feel stream.
- The fact "Havlusu ve terlikleri banktaydı… Kar başlamadan önce oraya konmuşlar" already states the conclusion of
  *Kardan önce*. Fine for an early beat; left.

## Environment note

Metro shares its transform cache (`%TEMP%\metro-cache`) across worktrees. With another agent's Metro running on
`Indicia-w21-scene`, my bundle carried **1,040 paths from that worktree** and lazy feature chunks 404'd
(`/Indicia-w21-scene/src/features/notebook/index.bundle`), so the Notebook tab showed "Yapım aşamasında". Starting
Metro with its own `TEMP`/`TMP`/`TMPDIR` fixed it. Concurrent playtests should always do this.

## Top 3 next

1. **Art pass for Nordbad's people and cover** (`config.ts` entries, snow on the plates, locale upper-casing): the
   case is free and second in line, so it is many players' second impression.
2. **Start scene plates with the key zone in view** at phone width (here: the ladder).
3. **Move "end the investigation" off the top of the last day's ledger**, or put it behind a second step.
