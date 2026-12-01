# Playtest V8: the W15 changes, Kessler's free throw-out and Nothing Was Stolen (1 Dec 2026)

I played on web at **375×812** in headless Chromium, launched with `--mute-audio`. The API ran from the worktree on
:8797 with its own data dir in a temp folder, and the web app ran on :8150 (branch `w16-play`). Screenshots are in
[`docs/screens/v8/`](screens/v8/). As in V6 and V7, the UI covered the moments that matter. Long stretches of plain
investigation were replayed through the HTTP API from each case's `idealPath`, using the throwaway runner in
`.scratch/` (gitignored). Every "API" step below is one of those.

## What was played

| Run | Language | How | Result |
|---|---|---|---|
| Shell, new player | TR + EN | **UI**: HQ with the default name, the case list, the paywall, then HQ after a rename | See below |
| **Kessler** | TR | **UI**: desk with the first-time Clock-star explanation → *Anladım* → day sheet. API: the first five steps. **UI**: *Düşme mi?* filled and filed (settled editor, confirm, DOĞRULANDI) → Jonas's interview: topic, then a tap on the new claim the moment it appears → **charged Jonas on day 1** | Throw-out free: the clock stayed at 09:20 |
| **Kessler** | EN | **UI**: desk chip and *Got it*, day sheet. API to the first morning of day 2. **UI**: charged Jonas | "1 h lost · Proof star gone · the case stays open" ✓ |
| **Ash and Glaze** | TR + EN | API to Sunday 14:10 (timeline filed). **UI**: the lab bench | The warrant job is locked with the reason ✓ (heading fixed, see below) |
| **Cold case #1** | TR + EN | API: three wrong picks. **UI**: the result | "Sıradaki soğuk dosyaya 10 sa 21 dk kaldı" / "Next cold case in 10 h 21 min" ✓ |
| **Nothing Was Stolen** (`meteorite-gallery`) | TR, Plus | **UI**: case list → case detail → *Dosyayı üstlen* → briefing → desk (star coach). API: the first nine steps. **UI**: *Kaza mı?* (choice + two facts, glued full stop) filed. API to day 2 12:20. **UI**: charge Simon, all five rounds and the counter-move, verdict, debrief, HQ afterwards. A second session repeated the finale with request logging after the first lost the counter-move (see Bug 1) | Confession, 3★ at 12:20 on day 2, rank up to Komiser Yardımcısı |

No console errors in any run.

## W15 changes: what worked

- **Clock-star chip.** Two lines, `3. GÜN / ★ 10:00` and `DAY 3 / ★ 10:00`. It fits at 375 next to the lab chip and the
  gavel. The first-time row reads "★ Saat yıldızı için savcıya en geç: 3. gün 10:00 / Suçlamanı o saatten önce yap (sağ
  üstteki tokmak)…" with *Anladım*. After *Got it* the strip is back to one row. The day sheet carries the same two lines
  under "Bugün 8 sa kaldı".
- **Filing moment.** Once the last blank is filled, the Fill tray and fact list go, the line "Bütün boşluklar dolu. Bir kez
  daha oku, sonra dosyala…" sits under the card, and the file button is the large amber-edged button at the bottom. In
  *Kaza mı?* the full stop after the choice chip is attached to it ("…elle başlatıldı **.**" sits on the chip's edge and
  never wraps alone).
- **First tap on a claim.** The new claim was tapped 60 ms after it appeared in the DOM, and that one tap opened its
  Press / Present panel.
- **Cold-case countdown** reads as a duration in both languages.
- **Paywall:** the hero is The Voicemail (the newest Plus case with a cover). The line "3 Plus dosyası: Hiçbir Şey
  Çalınmadı · Sesli Mesaj · Kül ve Sır" is there. The case list shows **YENİ / NEW** on Nothing Was Stolen.
- **HQ heading:** the default name shows the rank as the heading ("Komiser Adayı" / "Trainee Investigator", with the insignia).
  A named player gets "Elif Kaya" over the rank line. The long rank "Komiser Yardımcısı" fits on one line at 375.
- **Kessler throw-out:** on day 1 the clock does not move, and the screen says only "Kanıt yıldızı yandı · dosya açık".
  The confirm text says "(ilk geceden sonra zaman da kaybettirir)". On day 2 it costs 1 h and the screen says so.
- **Ash and Glaze, Sunday:** "Arama kararı (nöbetçi hâkim) — Göndermene gerek yok: nöbetçi hâkim bu gece imzalıyor,
  savcı seni arayacak." The job is not sendable.
- **Nothing Was Stolen** plays end to end. In TR the briefing, the interview lines, the confession and the debrief read
  as Turkish, not as translation. "Kendi personel kapımız, Komiser.", "Ona yirmi beş kala biri yükleme kapısından
  girdi, şemsiyesi açıktı." and "Taşlar konusunda yalan söylemeyiz, Simon." are good lines. The counter-move with the card
  log and the folded printout lands.

## Bugs and friction fixed (committed on `w16-play`)

1. **Nothing Was Stolen's counter-move refused Konrad's own statement.** The counter-move is Simon's staff-door card log
   ("nobody walks through a card reader"). The player hears from Konrad on day 1 that a man went in at the loading bay
   while he sat in his van. That is fact `f-mt-wiik-saw`, which you get by pressing "I never got out of the van". It is
   the most natural rebuttal on the shelf, and the game took it as wrong ("Bu, masadakine cevap değil"). I played it
   twice and the round was overturned. Nils's sighting of the same man (`f-mt-someone-bay`) was accepted. `f-mt-wiik-saw`
   is now in `counter.accept`. Test in `server/engine/meteorite.test.ts`.
2. **The Sunday warrant job sat under "Arama kararı ya da bir ipucu gerekiyor / Needs a warrant or a lead".** The
   heading said the warrant needs a warrant. Locked jobs that carry their own reason (the judge signs tonight, the fire
   service keeps the heater) are now under **"Şimdilik gönderilemez / Can’t be sent yet"**. Jobs with no reason
   (Kessler) keep the old hint (`app/desk/[sessionId]/(tabs)/index.tsx`, `desk.lab.lockedWhy`).
3. **The YENİ badge was below the fold.** The newest case is last in catalogue order, so at 375 the badge was on the
   fifth card, two screens down. The badged case now leads the library until the player opens it. The rest keep
   catalogue order (`libraryOrder` in `src/state/catalog.ts`, tested).
4. **The paywall's Plus list broke a title in two** ("… · Kül ve / Sır"). Titles in that line no longer break inside
   themselves (`keepTogether`, tested).
5. **TR lawyer line in the means round:** "Bu bir sonuç, Komiser; bir şey değil. Bize o şeyi gösterin." is a literal
   rendering of "not a thing. Show us the thing." It now reads "Bu bir sonuç, Komiser; kanıt değil. Elle tutulur bir şey
   gösterin."

Gates: `npm run check` passes (typecheck, boundary, all cases VALID, **278 tests**), and `npm run simulate:budget --
--strict` exits 0. The content edits change Nothing Was Stolen's case hash. Stored editions keep running sessions
playable.

## Not fixed

- **The confession is lost if the app closes on the last reaction.** `FinaleScreen.initialBeat` opens a closed case on the
  verdict, so after a reload the confession never plays, and the debrief does not quote it. This needs a "confession
  seen" flag (prefs or session) before it is replayed. That is a small design call, so I left it.
- **Cold-case TR vocative:** "Hiçbir şey planlamadım Komiser." (cold case #1) still has no comma. W15-G left
  `server/cold/**` alone because of the daily editions. The same applies here.
- **Nothing Was Stolen has no art yet:** no cover, no location thumbnails, and initials instead of portraits on the
  case detail, desk and finale. So the paywall hero stays The Voicemail, which is correct by W15-U's rule.
- The deductions tab header "★ Kanıt yıldızı: 11 çıkarımdan 0 tamam (13 soru var)" uses two numbers. It is correct but
  takes a second read.

## Top friction (after the fixes)

1. Nothing Was Stolen looks unfinished next to the other cases. There are only text cards and initials, and it is now the
   first card in the library.
2. Reopening a solved case skips straight to the verdict, and the confession is the best moment (see above).
3. A Plus player who has just solved the newest case gets **Kessler** under "MASANDA" on HQ, a free case. A newer
   unplayed Plus case would be the better offer.
4. TR uses a word for one and digits for more in the rank line ("bir yıldız kaldı" / "2 yıldız kaldı"). The verdict
   says "1★". It is minor, but the three surfaces disagree.

## The 5 changes that would most improve the game

1. **Art for Nothing Was Stolen** (cover, plates, four portraits with composure stages). Without it the newest case,
   which the library now leads with, is the plainest.
2. **Keep the confession reachable:** replay it once if it was never seen, and quote it at the top of the debrief.
3. **Audit every counter-move and two-piece round for "the other witness to the same thing".** Bug 1 was a fact that
   says the same thing as an accepted one, from a different mouth. A validator rule that flags facts sharing
   `about`/time with an accepted answer would catch these.
4. **HQ "on your desk" for a returning Plus player** should suggest the newest unplayed case, not the first free one.
5. **The English title decision** (Komiser / Detective) is still open with the owner. It is the first word an English
   player hears in Nothing Was Stolen too.
