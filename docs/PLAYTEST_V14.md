# Playtest V14: case 9 *The Last Request / Son İstek* (`kaigata-radio`), played as a Plus player (7 Dec 2026)

Web at **375×812** (@2x), headless Chrome `--mute-audio`, driven over CDP with `scripts/w31/qa.ts` (two browsers: an
English one and a `--lang=tr` one). API `server/dev.ts` from the worktree on :10100 (file store and `TMP`/`TEMP` in a
private scratch folder), Metro on :10101 (`CI=1`, `--clear`, explicit project root; the bundle was fetched and checked
for the case's art entries before every run). Plus came from the dev **test store** on the paywall (no charge, dev
server only). Long stretches over HTTP with `scripts/w31/api.ts`, the moments that matter by hand. Spoiler-free contact
sheet: [`docs/screens/w33/c9/sheet.jpg`](screens/w33/c9/sheet.jpg).

| Run | Lang | How | Result |
|---|---|---|---|
| First look | EN | Records office → case card → paywall (test store) → briefing → desk → Studio 2 by hand; ideal path over HTTP to Lise; Lise by hand (topic, tap the claim, present *lent him her famous honey tea*); HTTP to the end of day 1; punch out, the night report and the fork by hand; HTTP through day 2; **the whole confrontation by hand** (shelf picks, the counter-move, both pair rounds) | Confession, **3★**, 12/13 deductions, 4 h 25 left |
| Turkish | TR | Fresh `--lang=tr` profile: onboarding, paywall, case card, briefing, people; HTTP to day 2; Torbjørn's interview by hand (*Salı akşamı*, *Annesi*); finale over HTTP; verdict and reconstruction by hand; `leak tr` on every screen | Confession, 3★; no English on any Turkish screen |
| Engine | EN+TR | `npx tsx server/content/playthrough.ts` (all 9 cases), `server/engine/kaigata.test.ts` | 3★ confession in both languages |

## Verdict as a player

**The case does what it set out to do: day 1 is a poisoned flask, day 2 is a poisoned jar.** The swap is fair and it
lands, because everything it needs is on the table on day 1. The flask with *L.A.* on the lid has *a thick sediment at
the bottom*. Lise says *two spoons of honey… same as every night*. On air, Peder says *her husband has just tried to
steal it back*. The lab's *nearly all of it is in the honey at the bottom, ground in* then turns all three into one
sentence.

- **Day 1 reads as two theories, as designed.** One theory is Lise: her flask, the row in the canteen, the November
  schedule, the throat she might have faked. The other is the building: Kristoffer in the studio at 23:48, Oda off her
  desk, four minutes of dead air. By the end of day 1 both of the building's absences are explained, and the flask is
  plainly Lise's. *Why would a wife poison her own tea?* is the question the player sleeps on.
- **The interview beats work.** Lise writes on a pad because she has no voice, and Torbjørn winds black tape round his
  knuckle. The present step (*I left it* → *I gave it him*) is the best moment on day 1.
- **The confrontation is clean.** Every right answer was on the shelf. The pair rounds explain themselves (*Half a case,
  Detective*). The counter-move, his own wife's statement laid on the table, is the strongest beat in the finale.

## What was confusing, and what changed

| # | Where | What a player saw | Fix |
|---|---|---|---|
| 1 | Case card, lineup | Torbjørn listed **first** of four, as the culprit is in some older cases. A habit-reader gets the answer for free | Cast reordered: Lise, Oda, Kristoffer, Torbjørn (the station first, the husband last) |
| 2 | People, Lise's file | Her file line said *gave him her flask*, while her first story in the room is *I left it by mistake*. The file broke her lie before the player could | Now *her flask was by his microphone* / *termosu onun mikrofonunun yanındaydı* |
| 3 | Cover | The procedural "recorder" motif draws a modern digital voice recorder with a waveform, which is wrong for a station with reel-to-reel tape | Cover is now the studio **clock** (the hook is 00:21) with the request-line **telephone** beside it |
| 4 | Busts | Lise (48) read as a woman of seventy under silver hair | Ash-brown hair going grey |
| 5 | Night fork | Title *Two offers after dark* and prompt *What do you do with tonight?* were word for word the same as in *Return to Sender* | *The prints or the bin lorry* / *Parmak izi mi, çöp kamyonu mu*; *Where does tonight go?* / *Geceyi hangisine vereceksin?* |
| 6 | TR, briefing | *Ona nasıl ve ne zaman ulaştığını bul* (what reached him?) | *Onu öldüren şeyin ona nasıl ve ne zaman ulaştığını bul* |
| 7 | TR, case card | *Programın sunucusu Lise Aamodt’un sesi kısılmıştı* | *…Lise Aamodt sesini kaybetmişti* |
| 8 | TR, Torbjørn | *Onu on geçe aradı* reads as "she called him at ten past", not "at ten past ten" | *Saat onu on geçe aradı: gel, al beni.* |
| 9 | TR, confession | *mutfakta oturup onun içişini dinledik*: whose drinking? | *…oturup Peder’in o çayı içişini radyodan dinledik* |
| 10 | TR, reconstruction | *Ev onundu… Bal onun içindi*: every *onun* points at someone different | *Ev Lise’nindi… Bal Lise içindi* |

Also found while gating (not visible in play):

- The memo initials *14.10* read as a time to the HH:MM check. They are now *14/10*.
- Every decisive item now proves a reconstruction beat (the flask, the jar, the tape log, the bottle and the pharmacy
  record were missing from the beats' clues).

## Left as is

- The **sediment** in the flask is visible on day 1 in the flask close-up. That is intended: it is the fair clue for the
  day-2 turn.
- Oda can only be seen from 11:00 and Torbjørn from 13:00 on day 1. The people screen and the map say so, and the ideal
  path does not need either of them before then.
- The sound bed for `loc-lr-*` falls back to `quiet`. `src/sound/catalog.ts` has a `radio` room that would suit the
  station. That file is outside this package; see the handoff.
