# Playtest V9: the come-back loop, read-in-place and one English title (1 Dec 2026)

Web at **375×812**, headless Chromium with `--mute-audio`. API from the worktree on :8871 with a temp data dir, web
on :8171 (Metro started with `--clear`), branch `w18-play`. Method as in [V8](PLAYTEST_V8.md): the moments that
matter in the UI, plain investigation replayed through the HTTP API from each case's `idealPath` (`.scratch/`,
gitignored). Screens in [`docs/screens/v9/`](screens/v9/). No console errors.

## What was played

| Run | Lang | How | Result |
|---|---|---|---|
| Fresh install → First Watch | TR | **UI**: title, briefing, desk. API: the investigation. **UI**: clock-star chip, prosecutor, hold-to-charge, all four rounds. **Reload on the last reaction** → confession → verdict → debrief → *Sıradaki dosyayı aç* → Kessler → Back → HQ → *Dosyayı üstlen* | Confession replays, debrief quotes it, Kessler offered and starts free |
| Fresh install → First Watch | EN | API to the end (confession never seen). **UI**: reopen → confession → verdict → debrief | Same, "Next case: The Kessler Workshop" |
| Plus via the dev paywall → Nothing Was Stolen | EN | **UI**: case list → locked case → paywall → *Start Detective Plus* → HQ shows the Plus case. **UI**: purge-panel close-up, *Read it here*, two lines noted in place. API to the end. **UI**: confession, verdict, debrief | Next case: **The Voicemail** (Plus) ✓ |
| The Voicemail | TR, Plus | API to the desk. **UI**: *Elin'in masası* close-up, *Burada oku* | Letter of intent and loan note readable in place ✓ |
| Daily cold case #1 | TR | **UI**: HQ card → file → pick → proof → result → HQ | "Çözüldü", countdown, 🔥 1 günlük seri ✓ |
| Daily, streak to keep | EN | Two solved days seeded in the data dir. **UI**: HQ + verdict | "🔥 keep your 2-day streak" on both ✓ |

## What worked

- **Hand-off after the tutorial** feels right: the debrief ends on one card (cover, "SIRADAKİ DOSYA / Kessler
  Atölyesi", tagline) and one button; it opens the case page, Back lands on HQ, which also shows Kessler on the desk.
- **Confession replay**: closing on the last reaction and reopening plays the confession, then *Karar*; the debrief
  opens with "KENDİ AĞZINDAN / IN THEIR OWN WORDS" and the quote.
- **Plus picker**: after Nothing Was Stolen a Plus player is offered The Voicemail on the debrief and on HQ; a TR
  player with an open case gets "YARIM KALAN DOSYA / Soruşturmaya dön".
- **Read in place** works in Nothing Was Stolen (purge log) and Sesli Mesaj (two documents under one close-up);
  noting a line highlights it, the notebook count goes up, "A NEW QUESTION IN DEDUCTIONS" appears.
- **Daily hook**: countdown + streak after solving, streak-to-keep before, on HQ and on the verdict.

## Fixed (on `w18-play`)

1. **EN still said "Investigator" in two visible places.** The rank ladder mixed titles (*Trainee Investigator →
   Junior Detective → Detective → Senior Detective → Lead Investigator → Chief Investigator*), so a new English player's
   HQ heading was "Trainee Investigator" and the next rank line "3 more stars to Lead Investigator". Now *Trainee
   Detective … Lead Detective → Chief of Detectives* (`server/engine/i18n.ts`, TR untouched). The unnamed player is shown
   as **Detective** (was "Investigator") in co-op rooms, the team panel and the dossier (`default_investigator`,
   `desk.room.investigator`; stored sentinel unchanged; `wave8.test.ts` updated).
2. **Buying Plus from a locked case left the player on "Back".** The paywall now shows **Open Nothing Was Stolen /
   … dosyasını aç** right under "You are on Detective Plus" when it was opened from a case (`app/premium.tsx`).
3. **Daily card meta line wrapped into a line that began with "·"** ("· 🔥 1 günlük seri") and the streak-to-keep
   hook was small grey text. The hook is now its own line, amber while a streak is at stake, capitalised ("Yenisi
   1 sa 44 dk sonra · 🔥 1 günlük seri") (`HqDailyCard.tsx`, `w17/strings.ts`).
4. **Debrief quote doubled its quotation marks** when the confession quotes someone (“She held … “We don’t lie
   about stones…” …”). Inner quotes are now single (`FinaleScreen.tsx`).

Gates: `npm run check` passes (typecheck, boundary, all cases VALID, **291 tests**); `npm run simulate:budget --
--strict` exits 0.

## Not fixed

- Fix 2 was played before it moved above the fold (it sat under the dev-build box); the move itself was only
  typechecked, not re-screenshotted.
- Nothing Was Stolen still has no art (dark plate, initials) — V8 #1.
- "Komiser rütbesine bir yıldız kaldı" (HQ) vs "Komiser rütbesine 1★" (verdict) — V8 nit, left.
- Close-up hint says "Tap the underlined line" when two or three lines are underlined.
- The verdict's daily card sits below the fold at 375 on a 3★ verdict (it is under the rank bar); the player only
  sees it by scrolling. Left alone: that screen belongs to the game-feel stream.

## Top 3 next

1. **Art for Nothing Was Stolen** — it leads the library and the Plus offer, and it is the plainest case.
2. **Put the daily hook where it is seen on the verdict** (above the fold, or on the debrief next to the next case),
   coordinated with the game-feel stream.
3. **Rank-progress wording in one form** across HQ, verdict and dossier, in both languages.
