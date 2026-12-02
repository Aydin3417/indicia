# Playtest V11: case 7 *Gece Göçü / Night Passage*, the Case Board and the career, played as a Plus player (2 Dec 2026)

Web at **375×812**, headless Chromium (`--mute-audio`). API from the worktree on :8881 (temp data dir), Metro on :8231
with `--clear` and its own `TMPDIR`/`TEMP`, branch `w23-play`. Method as in [V10](PLAYTEST_V10.md): the moments that
matter were played in the UI, the long stretches of the ideal path over HTTP. Screens in
[`docs/screens/v11/`](screens/v11/) (`44-…`, `50-…`, `63-…` are *before* the fixes; `51-…`, `53/54-…`, `64/65-…` after).

| Run | Lang | How | Result |
|---|---|---|---|
| Cases → case page → briefing → desk → day 1 | TR | **UI**: the hut by mistake first (the "Git" I hit was the hut's), the rules poster and Rule 4, Jorunn on *Kuşları* ("Mats Guguk Kuşu"), the present picker on her key, an accidental second Arne interview. API: the rest of the ideal day | Lost ~65 min; at 16:20 the heath recorder no longer fit, so the recording (time of death) slid to day 2 |
| Night 1 fork | TR | **UI**: chose **break the seal** (the branch the ideal never takes) | 2 h of Friday; no plotter, Arne's statement |
| Clean run, days 2–3 | TR | API: ideal path to day 3 (seal). **UI**: night-2 fork, the notebook, **filing *Guguk Kuşu*** (the twist), all five rounds + the counter-move, confession, verdict, dossier, *Reopen in Detective mode* | Confession, 3★, rank up |
| Board | TR | **UI**: late board (day 3, 136 cards), pan/zoom, whole board, focus, tapping an item | — |
| Opening + finale | EN | **UI**: cases, case page, full briefing, desk; finale with a wrong rebuttal on the counter-move | Confession; "That does not answer what is on the table." |

## Verdict as a player

**Case 7 is the best case in the game and the right flagship.** The setting sells itself in one line, the count sheet
against the rain is a clean, satisfying "aha", and the confession ("Bırak dürüstçe ölsün") lands.

- **The twist lands as "it was there all along".** Every Cuckoo line is in the notebook from the first minute, and the
  confirm text names them back to you (the coffee at 21:40, "yarın Merkez’i arıyorum", July and the eagle owl), ending
  on "Sana onun Mats olduğunu söyleyen de oydu." That last line is the shiver.
- **It is fair, and a sharp player can decode it on day 1:** Monday's boat brought exactly two birds and two people
  (J. Vik, M. Saltvik); the notebook's *Wryneck* "wants the series", which is the scientist; so the Cuckoo is the other
  one. "Asked the Cuckoo about July: an eagle owl" and the register's "R.H., J.V." point the same way. **But acting on
  it was punished:** showing Jorunn the Wryneck line against "Mats is the Cuckoo" was a *wrong* present (−1 of her 3
  patience, 15 min). Fixed (1).
- **Decoding: fun once, then a form.** Testing the rule on Liv (the willow warbler of 3 August) is a lovely teaching
  beat. On day 3 the Wryneck and the Cuckoo are the same four-blank fill twice in a row; the first is a discovery, the
  second is paperwork. Short enough to keep. Day 2 of the ideal run ends with 2 h 55 min unused while the archive is read
  overnight; a human will spend it exploring, which is fine, but the day report calls it "boşa gitti".
- **The moral choice was mechanically real and humanly silent.** Seal = a lab line, cross = 2 h of Friday and Arne's
  account (which clears Mats early). But the game never told you what happened to Eva Rønning, and the crossing (you
  stood in the ward) gave no way to clear Arne short of a 2 h return trip to read the log you had just been next to.
  Fixed (2).
- **63 % for the ideal is not the problem; day 1 and the Clock star are.** Day 1 of the ideal uses 400 of 450 minutes and
  its last step is the recorder on the heath (the overnight audio lab). A human who loses an hour on day 1 (I did: a
  misrouted walk, a second interview) misses it and the time of death slides to day 2. The case is still very
  finishable (~5 h spare on day 3). The Clock star was not: "savcıya en geç 3. gün 12:27" with the ideal at 11:55 is
  32 minutes over a 120-step case. Fixed (3).
- **Turkish:** native and good; a handful of slips fixed (4).

**The Case Board** is genuinely useful for this case: Jorunn's column of crossed-out lies against Mats's, the decoded
birds strung to the archive and the arrival dates, the clock strip with 22:46 / 22:52 next to the sheet's 00:30. Readable
at 375 once zoomed in (the whole-board view is a map, not a page). 136 cards: no long tasks while panning or zooming.
Routing was the friction: an item or a document line said "Defteri aç" and dropped you on the notebook's first tab.

**The career** works and feels good (the medal moment is a real moment), with four bugs that undercut it (5–8).

## Fixed (on `w23-play`)

1. **Being right on day 1 is free.** `c-sv-jorunn-key` now has `refutedBy` (the Wryneck line, the July line, the
   register's chicks, the nest card, the cliff anchors) and a caught line ("Defterini dikkatle okumuşsunuz. Sizi
   severdi. Ama o bir şaka, Komiser; kayıt defteri değil."). It is noted for free; only the archive still breaks it.
2. **The fork has a consequence.** Crossing grants the **ward night log** (you are at the nurses' station), so Arne can
   be cleared without the plotter. Night 2 now opens with Henny Sørli ringing from the ward: Eva died at 05:40; either
   "Arne elini tutuyordu. «Komisere teşekkür ettiğimi söyleyin»" or "Polis teknesi Arne’yi sekize çeyrek kala getirdi".
   Neutral words (asserted). Four night-2 events (`n2-sv-jorunn[-eva]`, `n-sv-day2[-eva]`), Jorunn's call kept.
3. **Clock star 18 % → 15 %:** "3. gün 13:07", 72 minutes of slack (Kessler's margin). Ideal unchanged (63 %, 20 % left).
4. **Turkish:** synopsis "geçeye kadar" → "geçene kadar"; the name **Mats** took front-vowel suffixes everywhere
   (Mats’e/’i/’in/’ti → Mats’a/’ı/’ın/’tı); the rain fact "rüzgâr … fırtınasına çevirdi" → "rüzgâr lodosa dönüp fırtınaya
   dönüştü"; "En ilk defterine" → "Ta ilk defterine"; "Yüksektekileri duymak için" → "Tepeden geçenleri duymak için";
   "Kaybedecek her şey bendeydi" → "Kaybedecek her şeyi olan bendim"; "ilk ağa düşen" → "ağa ilk düşen" (twice).
5. **The first promotion was never stamped.** The verdict compares with the last rank the device showed, which only the
   verdict wrote, so a fresh install (every new player, first case) had nothing to compare with: no TERFİ, no "Masanda
   yeni". HQ now notes the rank it shows when none is noted (`src/state/rankSeen.ts`). Seen: [`53`](screens/v11/53-tr-verdict-promoted.jpg), [`54`](screens/v11/54-tr-verdict-medals.jpg).
6. **"Müdür 8 nişan imzaladı" with 6 on screen**, and the one cut was the case's sealed secret *Temiz Dosya*. The
   secret now leads, and "+2 nişan daha sicilinde ›" links to the dossier.
7. **Dossier:** the default name read "Komiser" over a "KOMİSER YARDIMCISI" chip ("Komiser rütbesine bir yıldız kaldı"):
   two ranks at once. It now uses HQ's rule (the rank is the title). Case-file covers printed **"CASE FILE"** in English
   (no case number passed): fixed. A run left open by *Baştan başla*, then outlived by a closed run, showed as an open
   investigation and turned the closed case's card into "Açık dosyaya dön": hidden in the dossier, and the server's
   `openSessionId` now ignores it (`server/career.ts`).
8. **Missing-star hint for the Clock** said "elinde 3 sa 23 dk dosya süresi kalsın"; it now says what the desk says:
   "savcıya çıkış en geç 3. gün, saat 13:07" (`needs.clockBy`, additive).
9. **Board:** an item, or a line read off a document, now says **"Defterde aç"** and opens that item's reader
   (`/notebook?open=<id>`, consumed at once). Capitals follow the language: "ŞÜPHELİ", "DELİL" (were ŞÜPHELI, DELIL).
10. **Day sheet:** "Bir yere gitmek · 30 dk" matched no button on the map; it now shows the case's range ("10 dk – 1 sa").

Gates: `npm run check` (typecheck, boundary, all cases VALID, **374 tests**), `npm run simulate:budget -- --strict`
(skarvoy ideal 63 %, exhaustive 126 %, newcomer 10:05) and `npx tsx server/content/playthrough.ts` (all seven cases EN +
TR, three-star confessions). `npm run sync:functions` run. New tests: the free day-1 catch, the fork's consequence
(ward log, both night-2 versions, neutral words) in `skarvoy.test.ts`; superseded open runs and `clockBy` in
`career.test.ts`; secret-first medals; board → item routing.

## Not fixed

- **Day 1 is 89 % full in the ideal and ends on the overnight recorder.** Consider moving the recorder earlier (Liv's
  "little machine" on day 1 is the clue; a night-desk nudge "a recorder was seen on the heath" would also do), or let
  the audio lab run from day 2 morning in 2 h.
- **Day 3's twin decode** (Wryneck, Cuckoo) could be one deduction with two answers, or the Wryneck could move to day 2
  once the rule is known.
- **Art:** no case art yet (generic magnifier cover, placeholder busts); on the board **Rakel is a male silhouette**.
- **Board:** a deduction card opens the Deductions tab, not that deduction; the "whole board" fits the width only.
- The finale intro mentions "sanık ve avukatıyla" though the handoff says no lawyer; the lawyer does speak in the means
  round, so it is consistent, just a note.
- Account switching on one device can leave the previous player's rank noted (test artefact; real users rarely switch).

## Top 3 next

1. **Case 7 art** (cover, four suspects, Rakel, the lighthouse plates): it is the Plus flagship and the store's best
   story, and it currently runs on fallbacks.
2. **Day-1 pacing in case 7:** get the heath recorder off the last slot of day 1 (see above), so a human who wanders
   still has the time of death on Friday morning.
3. **Deep links everywhere the board routes** (a deduction card → that deduction; a scene fact → that zone's close-up).
