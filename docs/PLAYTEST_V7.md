# Playtest V7: The Voicemail, the throw-out, Ash day 3 and the cold case (1 Dec 2026)

I played on web at **390×844** in headless Chromium, launched with `--mute-audio`. The API ran on :8961 with its own
data dir in a temp folder, and the web app ran on :8971. Branch `w14-playtest`. Screenshots are in
[`docs/screens/v7/`](screens/v7/). As in V6, the UI covered the moments that matter. Long stretches of plain
investigation were replayed through the HTTP API from each case's `idealPath`, using a throwaway runner in
`.scratch/` (gitignored). Every "API" step below is one of those.

## What was played

| Run | Language | How | Result |
|---|---|---|---|
| **The Voicemail** (`skarnes-point`) | TR, Guided | **UI**: title → paywall (dev test grant) → case detail → briefing → desk → the transcript (tapped the horn line) → travel → cottage plate → *Merdivenin başı* close-up (runner, balusters, powder on the newel post) → **d-vm-fall** filed in the UI → **d-vm-voice** filed wrong once (−30 min), then right → Aksel's interview: topic, two breaks, composure stages → end of day 1 → day report, night fork, Maren's call → day 2 → **the whole finale in the UI**: round 1 → counter-move (one wrong rebuttal, then the right one) → pair round (half, then the second piece) → lie → staging pair → motive → confession → verdict 3★ → debrief → dossier. API: the travel and interview steps in between | Confession, 3★, rank up |
| **The Voicemail** | EN, **Detective** | Settings → Detective, then a new session (it opened as `detective`). API to the finale. **UI**: finale round 1 and the counter-move | **No shelf on any round and none on the counter-move** ✓ |
| **Kessler** | EN, Guided | API day 1 up to "Not a fall" → **charged Jonas in the UI** → reopen → API to the end → last two rounds and the verdict in the UI | Throw-out cost **1 h** (10:20 after 80 min of play), sentence correct. Clara no longer fits into day 1 (see §3). Verdict: right name, weak case, 0★ |
| **Ash and Glaze** | TR | API to the end of day 2 → **UI**: the desk shows *Arama kararı (nöbetçi hâkim)* as a lab job → close day 2 → report with **"Savcı arıyor"** (the warrant night call, +1 evidence) → day 3 → Dahl's office: **desk** (the drawer opens with the warrant) and **lease files** in the UI → API to the finale | Confession 3★ at day 3 10:30 |
| **Cold case #1** | TR (`pt-vm-tr`) | **UI**: HQ card → intro → open → one wrong pick (struck through, "Bu, ifadeyle çelişmiyor") → right pick → *Bir şey daha* → right proof → SOLVED, explanation, streak 1, share line `Indicia #1 🔎🟩⭐ · 1 dk · 🔥1`, share button, countdown → HQ card "Çözüldü · 🔥 1 günlük seri" | ✓ |
| **Cold case #1** | EN (`pt-daily-fail`) | **UI**: three wrong picks | STILL COLD, the answer is marked in the file, streak 0, `Indicia #1 🔎🔎🔎🟥 · 2 min`, countdown ✓ |
| Shell | TR + EN | Title, HQ (both), case list, dossier with rank insignia (both), settings (both), credits, paywall (both), standing orders | See §4 |

**Web reminder check:** there is no reminder card under the share button after a solve, and no Notifications section in
Settings (TR and EN). The stub works as specified.

## What worked

- **The Voicemail plays end to end in the UI, and it is the strongest case so far.** The horn line in the transcript, the
  "not yet" nudge on *Mesaj*, the timetable plus the cancelled-sailing fill and the counter-move all click into place.
  In the counter-move Maren plays the voicemail itself, and the stamp line "(Telefonundan düdük bir kez daha duyulur…)"
  lands. The confession is the best text in the game.
- **Finale chips are short conclusions now** ("Elin itildi; yolluk elle katlandı.", "Maren'in arabası burundan geldi;
  kapıdan 23.52'de girdi."). This fixes the V6 complaint.
- **The counter-move shelf in Guided** shows the right rebuttal among same-kind decoys. **Detective shows no shelf on the
  counter-move or on any round** (W12-L's open item is closed).
- **Pair rounds:** the half is placed, the lawyer's line asks for the second piece, and "Bir parça tutuyor. Bunun için
  ikincisi de lazım." reads well.
- **Throw-out:** 1 h on Kessler day 1, and the screen reads "1 h lost · Proof star gone · the case stays open". The
  warning says "Be sure … time lost", not "three hours".
- **Ash and Glaze day 3:** the night call, the Monday drawer ("Kilitli çekmece arama kararıyla açılıyor…"), the files,
  Dahl before eleven, then 3★ at 10:30.
- **Cold case:** the struck-through wrong picks, the highlighted answer line, the proof step, the stamps, the share line in both
  languages and a countdown that is right to the minute. The share button falls back to the "could not share" toast with the line, as
  W11-D describes (headless Chromium has no clipboard permission).
- **Art:** the case has its cover, the plates, the close-ups, four suspects with composure stages (Aksel's face changes on
  the first break), Maren's "breaking" face on the confession, the rank insignia and the medal. No missing art fell back.
- No console errors in any run.

## Bugs found

### Fixed (committed on `w14-playtest`)

1. **The briefing cover cut its eyebrow mid-word.** The Voicemail's TR department name ended at "…AĞIR SU" at the card
   edge. The single-line eyebrow had no room and never shrank. It now wraps to two lines (`src/art/components.tsx`).
2. **The verdict explained the wrong stars.** After a throw-out and a weak case, the empty Clock star said "7 h 10 min of
   the budget left (the star needs at least 6 h)", which contradicts the empty star. The empty Proof star listed deduction
   counts. The engine gives the Clock star only to a charge that sticks and removes the Proof star after a throw-out. The
   lines now say so in EN and TR: "Only a charge that sticks earns the Clock star." / "Saat yıldızı yalnızca tutan bir
   suçlamaya verilir." and "A charge was thrown out, and the Proof star went with it." / "Bir suçlama reddedildi; Kanıt
   yıldızı da onunla gitti."
3. **HQ resumed the wrong case.** HQ took the first open session in catalogue order, so a tutorial left open on the first
   launch held the "Open investigation" card for good. After a whole Voicemail session, "Back to the desk" still opened
   First Watch. `CaseSummary.session.updatedAt` is new (additive, CONTRACT_V2), and HQ now resumes the most recent open
   session. Test: `server/engine/playtest7.test.ts`.
4. **The cold-case attempt trail had four squares for three tries.** A solve on the second try showed red, empty, empty,
   green, with the right pick added after the unused slots. The trail now fills the slots in pick order (red, green,
   empty), which matches the share line.

`npm run check`: green. All five case sets are VALID and **239 tests** pass (238 + 1 new).

### Not fixed (needs the owner)

- **English address term differs between cases.** In English, the Voicemail (13 lines) and **59 of the 60 cold-case
  statements** call the player **"Komiser"** ("I didn't plan a thing, Komiser."). Kessler and Ash and Glaze say
  **"Detective"** (16 lines each), and so does the EN reminder ("Morning, Detective"). This looks deliberate: the Voicemail
  test bans the word "Detective" anywhere in the case, both languages. Still, the EN game now uses two titles. I tried
  replacing it with "Detective" and reverted. **Decide one EN title.** If it is Detective, apply a mechanical
  replacement to the EN strings and narrow the ban in `voicemail.test.ts` to TR.
- **The medal and the rank insignia are paintings on cream paper (RGB, no alpha).** On the dark verdict card the medal
  sits in a cream square. It looks pasted in. Fix it with an alpha version of `assets/art/ranks/*.webp` or a deliberate
  frame. This is art direction.
- **The paywall only sells Ash and Glaze** (cover and eyebrow "KÜL VE SIR"), now that there are two Plus cases.
- **Kessler throw-out on day 1:** the 1 h cost keeps Jonas reachable, as W12-L intended. On the ideal plan, Clara's
  interview (30 min + presents) no longer fits into day 1, and the replay got "Not enough time left today". This is fine
  for a human, who meets her on day 2. Note that the day-1 ideal path has only 15 min of slack.
- **The finale intro says "on Sunday evening"** ("Savcı pazar akşamı…") even when the player goes to the prosecutor at
  11:30 on Sunday. The fix is to drop the time of day or derive it from the clock.

## UX friction, ranked by impact

1. **The clock-star chip is cryptic.** It reads "★ G2 13:00" (EN "★ D3 10:00"), and only its a11y label says it is the
   Clock star's last hour. A newcomer reads "G2" as nothing. Use "★ Pzr 13:00" or "★ 2. gün 13:00", or add a one-line
   explanation the first time it appears.
2. **Sunday's warrant lab job in Ash and Glaze** ("Arama kararı (nöbetçi hâkim) · Sonuç 4 sa sonra") is offered while
   the judge signs overnight anyway. A player who sends it ties up a lab line for nothing (W13-F). Hide it once
   `n2-warrant` is due, or say "the judge signs tonight".
3. **The deduction editor keeps "DOLDUR: <last blank>"** (with the fact list) after every blank is filled, and a fill chip
   followed by "." renders as "çekti ." with a gap. It looks unfinished at the moment of filing.
4. **The first tap on a claim while the line is still typing does nothing** (it seems to skip the reveal). Twice I had to tap
   again. It is easy to read as "this sentence isn't tappable".
5. **The EN cold-case countdown "Next cold case in 14:50"** reads like a clock time. TR "14:52 kaldı" is clear. Use
   "in 14 h 50 min".
6. **The time format is mixed inside one shelf:** deduction conclusions use "23.52", facts use "23:52". VOICE_GUIDE does
   not settle written times outside speech.
7. **The player's default name and the ranks collide in TR:** the HQ heading "Komiser" sits over the rank "Başkomiser" or
   "Komiser Yardımcısı".
8. Content nits: the confession's "Senin hiç hayatın olmadı Maren." needs a vocative comma ("olmadı, Maren"). The close-up
   a11y label says "Hiçbir yer işaretli değil" while Guided shows the marks.

## Not covered

- A real device: haptics, the native share sheet and the reminder card and permission flow.
- Co-op on the new case, Kessler day by day in the UI, and a full EN Voicemail in Guided.
- The streak over more than one day. The server uses the real Istanbul day, so only day 1 could be seen.

## The 5 changes that would most improve the game

1. **One English voice for the player's title** (Komiser or Detective) across all cases, cold cases and notifications.
   It is the first thing an English player hears in every interview.
2. **Make the Clock star legible:** a readable deadline chip, plus a short line in the day sheet about what the star
   needs. It is the only star whose rule the player never sees until the verdict.
3. **Give the throw-out a real day-1 budget:** either 15 more ideal minutes of slack on Kessler day 1, or a throw-out that
   costs no time before the first night. Day 1 is where newcomers guess.
4. **Paywall and HQ should sell the newest case.** Rotate the paywall cover to the latest Plus case (The Voicemail is
   the best one). With HQ now resuming the latest session, a "new case" badge in the list would also help.
5. **Polish the filing moment:** a finished deduction should drop the "Fill: …" prompt and list, close the chip gaps and
   make the file button the only thing on screen. Filing is the core verb, and right now it ends on leftover editor state.
