# Playtest V13: case 8 *Return to Sender / Göndericiye İade* (`reperbanen-post`), played as a Plus player (3 Dec 2026)

Web at **375×812** (@2x), headless Chrome `--mute-audio`, driven over CDP from one held session. API from the worktree on
:8301 (data dir and `TMPDIR`/`TEMP` under the worktree's `.scratch/`), Metro on :8302, branch `w25-c8play`. Method as in
[V11](PLAYTEST_V11.md): the moments that matter by hand in the UI, long stretches over HTTP. Screens in
[`docs/screens/v13/`](screens/v13/) (`01–34` English, `40–54` Turkish; `09` is the study *before* the plan fix, `30` after).

| Run | Lang | How | Result |
|---|---|---|---|
| Clean | EN | **UI, all of day 1** as a curious first-timer (every close-up in the study and hall, four of five post-office spots, Gunnar, Ingrid, Sindre), fork = stove rail. Day 2: UI for Gdańsk, *Over the counter*, Derya, *Twenty minutes at number 14*, the whole finale; API for the lane, the club, the back room. One real slip: I sent the tea caddy instead of the phone company (the "can be sent" list reorders as jobs unlock) | Confession, **2★** (Clock missed: the slip pushed the round's scans to 14:00); 12/13 deductions |
| Messy | TR | Derya first, club before the body, "halıya takıldı" filed wrong, a wrong present to Gunnar, *Hiçliğe cevap* filed wrong once, fork = walk the round (2 h), **Sindre accused** on day 2, a wrong rebuttal on the counter-move, motive round lost. Mostly API, the mistakes and the finale in the UI | Wrong name thrown out (−1 h, Proof gone); then Gunnar **charged**, 4/5 rounds, **0★**. Derya never broke: see (1) |
| Detective mode | EN | Ideal path over HTTP (details hit by tap coordinates, as Detective requires), the finale by hand with no shortlist: a wrong answer in round 1, d-rp-sender against the counter-move, pairs answered fact-first | Confession, 3★ |
| Re-check after fixes | TR | Ideal path over HTTP, the redial against Derya on day 1 and the finale by hand in Turkish | Redial breaks the log; confession, 3★ |

## Verdict as a player

**A good, compact Plus case with the best single clue in the game.** "The knight goes for a walk, my friend. Mind your
rook" on the mat, "NOT Re1??" in Halvor's own ink on the board, and a card that plays Re1: you get it in one look and it
feels like yours.

- **The twist is fair and it lands** (screens `11`, `13`, `15`). Every piece is on the scene on day 1; the confirm text
  ("copied the top line of the notepad and never opened the envelope") is the shiver. The day-2 turn, *Over the counter*
  (sixty machine-cancelled cards against one round counter stamp at 07:52), is a satisfying second click, and Gunnar
  volunteering "I stamp his Gdańsk cards myself… not the mail centre's wavy lines" on day 1 primes it nicely.
- **The chess is clear to a non-player.** The noted facts are in words ("against knight to f4… never rook to e1, which
  loses the rook"), Jerzy's letter says "knight", Sindre reads the card for you. Added a key on the notepad's inside cover
  (Q queen · R rook · N knight · B bishop) for the raw notation on the card.
- **Day 1 is full, and its labs are the real clock.** A first-timer who looks at everything ends day 1 at 16:20 with
  Derya unseen and the lane and the club unvisited; that is fine because day 2 has room. The danger was elsewhere: day 2
  was a chain of lab gates (Gdańsk 6 h → *Over the counter* → the round's scans 2 h; the phone company 4 h → Derya's
  truth → *Twenty minutes*). A player who sent Gdańsk or the phone list late, or walked the round, could not reach the
  warrant before 16:30. Fixed (1, 2).
- **Easily missed clues:** the bruises (an unmarked line, but "Not yet… what the doctor noticed somewhere else on him"
  points there), the round sheet (unmarked detail; Gunnar's "quarter past eleven" is the second road), and the redial,
  which was the natural thing to show Derya and was *punished* as a wrong present. Fixed (1).
- **The confession and verdict hit.** "I copied the line he'd underlined twice. I thought that meant it was the good one",
  the hands holding two arms that aren't there, the photograph of the fjord: all strong. The confession's middle sentence
  was muddled ("wrote his move, because I have carried his cards…"); tightened (6).
- **Turkish** reads native in the interviews; the system-ish lines (briefing, objectives, a few facts) had translation
  smell. Fixed (7).

## Fixed (on `w25-c8play`, case files only)

1. **The hall phone's redial now breaks Derya's "nine o'clock"** (`c-rp-derya-log` breaks by `f-rp-last-dialled` too). Her
   truth already opens "He was cross; he'd rung my office." Before, only the phone company's list (4 h lab) broke it, so a
   player without that list on day 2 could never get "alive at 11:10", the warrant or the motive (my TR run ended charged
   on 4/5 with the motive round lost). New test.
2. **Gdańsk's shoebox 6 h → 4 h** (`a-rp-jerzy`). Gdańsk + Posten now fit inside one day even when Gdańsk is only sent on
   day 2 at nine. (The round's scans stay 2 h: the validator's floor.) Ideal unchanged: 57 %, 630 min elapsed.
3. **The counter-move accepts *Twenty minutes at number 14*.** Its title says where the bike stood; rejecting it read
   as unfair (`32`, Detective mode). Test extended.
4. **Ingrid's invented call knew the knight** ("He said Jerzy had sent the knight") though the letter was sealed: a false
   clue against her. Now "Jerzy's letter had come". New assertion.
5. **The armchair faced the wrong way.** Close-up said "its back to the room and to the window" (both), the plan put it on
   the room side of the board, yet Bodil sees "the back of Halvor's armchair, never his face". The chair now sits between
   window and board, back to the lane: plan, zones, hotspot and `docs/art/reperbanen.md` plate table updated (`30`).
6. **Text:** pad detail "two lines under the top one" → "the top line underlined twice" (+ the piece key); *A reply to
   nothing* prompt no longer prints "sealed on the mat" (the fact is in the notebook); *Before the post* "dead by the
   time the post came **through the flap**" (the post came *with* him); *Over the counter* "comes back with wavy lines" →
   "is cancelled there"; "an hour before the clerk" → "nearly an hour"; debrief "a move that never came" → "a move Jerzy
   never made"; confession: "…wrote his move. Forty years I carried his cards, and I never once looked at the game.";
   both pair rounds' half-lines now read right whichever piece goes down first (`25`, `33`); the motive round's losing
   line no longer cites the tray letter the player may never have found; Gunnar "brought Halvor's post for forty years"
   (was thirty-one, against his own "forty years" everywhere; background: postman from 1985, postmaster from 1995).
7. **Turkish:** synopsis "Devriye düşme diye yazdı" → "Devriye bunu düşme diye kaydetti"; objective "zeminine nasıl
   düştüğünü" → "neden yerde yattığını"; "her yöne haftada bir hamle" → "iki yönde de"; "Aksi için bir sebep göstermezsen"
   → "Aksini gösterecek bir sebep bulamazsan… dosyayı"; title *Hiçliğe cevap* → *Okunmamış mektuba cevap*; option
   "karşısındaki birinin elinde" → "karşısındaki biri onu tutarken"; facts "Gdańsk’a kartındaki" → "yazdığı karttaki",
   "Jerzy’nin kapalı mektuptaki otuzuncu hamlesi"; Gunnar "Yanlış göz" (reads "wrong eye") → "Yanlış adres"; Sindre
   "terk etmek" → "düpedüz terk"; Jerzy "postadan olduğunu" → "postanın geciktiğini"; Halvor in the confession "Senin
   kutundan" (from your box: wrong sense) → "Şu an senin kutunda"; "bir de… tek adamla" → "bedelini… sonunda da… tek
   adamla"; Derya "kahvaltıya bakıyorum, elden" → "kahvaltıda çalışıyorum, kayıt dışı", "on biri on sekiz otobüsü";
   ride "deste mektubu" → "mektup destesini"; "cenaze levazımatçısı" → "cenaze firması".
8. **Plan labels:** the hall's "FRONT DOOR ↓ THE LANE" and the back room's "↓ THE COUNTER" sat on the plan caption
   (garbled text at the bottom of the plan); moved inside the room.
9. **Art fallbacks:** Derya's bus ticket (an app ticket) `doc:bank-record` → `draw:screen`; Halvor's bust gets a short
   white beard (he read as Bodil's twin), Sindre a hair colour.

Gates: `npm run check` (typecheck, boundary, all cases VALID, **417/417 tests**), `npm run simulate:budget -- --strict`
(exit 0; this case ideal 57 %, exhaustive 143 %, newcomer first win 10:05), `npx tsx server/content/playthrough.ts`
(all cases EN + TR, `reperbanen-post` 3★ confession both languages), `npm run sync:functions` run.

## Not fixed / notes

- **Engine copy:** the *charged* verdict always says "Motive, means and opportunity, each anchored in evidence" (TR "dava
  sağlam… her biri kanıta bağlı"), even when the motive round was lost (`51`). Shared string in `server/engine/i18n.ts`.
- **Lab list order:** "Can be sent" inserts a newly unlocked job among the others; I sent the caddy instead of the phone
  list by position. A newly opened job could lead the list or wear a "new" tag.
- **Re-opening an interview** replays the opening line ("I have Mrs Olsen at twelve" at 13:40).
- **`src/art/procedural/items.ts` has no `rp` accent**, so case 8's drawn evidence uses the lamp colour; not my file.
- The scene opens at "cover" zoom, so on a phone the hall's caddy and back door start off screen until you press "−"
  (all cases; the tutorial opens zoomed out).
- The fork's "walk the round" costs 2 h of a two-day case for one counter-move answer; with fixes 1–2 it no longer
  sinks the run, but it remains the costly choice. Intended.
- Busts and scenes still run on the procedural fallbacks (no case art).

## Top 3 next

1. Case 8 art (cover, four busts, the study and the post office plates): the card-and-pad close-ups deserve real pictures.
2. Lab list: surface the job a confirmation just opened (fixes the one slip that cost my clean run its Clock star).
3. The *charged* verdict line should follow which rounds were won.
