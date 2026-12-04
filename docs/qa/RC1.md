# RC1 playtest bug log (W31-QA)

Build: branch `w31-qa` (main + W31-D merged), web build at 375×812 @2, headless muted Chromium, dev API with the
file store and test purchases. Driven step by step with `scripts/w31/qa.ts` (one command per tap/read/screenshot on a
long-lived browser) and fast-forwarded where only the moment after mattered with `scripts/w31/api.ts` (the ideal
path's requests on the same user). Screenshots of the bugs: `docs/screens/w31/qa/`.

Severity: **S1** crash / dead end / lost progress · **S2** wrong or broken behaviour a player notices · **S3** cosmetic,
wording, polish.

| id | sev | where | what (steps) | status |
|---|---|---|---|---|
| RC1-01 | S2 | Title (first launch), web | The typed INDICIA wordmark ends up on top of the "HALLSTEDT CID · NIGHT DESK" eyebrow, letters jammed together and the first I cut off (`01-title.jpg`). Reanimated web pins an element that ran a custom `Keyframe` entering animation at `position:absolute` with a stale snapshot once (delay+duration)×5 has passed, so the row collapses to 0×0. Fresh profile → title, wait 6 s. | fixed: `Wordmark` strikes with the built-in `FadeIn` on web (same timing); native keeps the Keyframe drop |
| RC1-02 | S3 | Tutorial, interview tip | First-case tip says "Tap an underlined claim in what **she** says" while you question Nils (a man). | fixed: "what they say" (TR has no gender) |
| RC1-03 | S2 | Interview, any press/topic | The answer you just got is folded to three lines behind MORE; in the tutorial the cut falls before the clue ("…it was on her …", `16-press-folded.jpg`). Press Nils on "Only Ms Lund came in". | fixed: `Clamp initiallyOpen` for lines that arrive during the visit; older lines still fold (LESS/KISALT to fold) |
| RC1-04 | S3 | Deduction book (tutorial) | "1 questions in the case". | fixed: `deduction.plateOne` (EN + TR) when the case has one question |
| RC1-05 | S3 | Desk top strip | Time left cut to "2 h 35 …" / "7 sa 10 …" whenever hours and minutes are both shown (`20-strip-cut.jpg`). In co-op it was worse: the work-time chip ("★ 2 h 25 min") left 7 pt and the strip said only "4". | fixed: `fmtMinutesCompact` ("2 h 35", "2 sa 05") for the time left and the co-op work-time chip; the small clock face gives way when the text does not fit (the flip digits still show the time). Tests in `duration.test.ts`, `starChip.test.ts`. Measured at 375: EN 35/35 pt, TR 65/38 pt. Then the same cut beside the lab's "1 ready" in a solo case ("5 …"), so the face now drops whenever the measured text does not fit, in any language or chip (`rc05-strip-after.jpg`) |
| RC1-06 | S3 | Clock-star explainer, day ledger | "Make your accusation (**the gavel**, top right)" but the top-right control is a door. | fixed: "the door" / "sağ üstteki kapı" |
| RC1-07 | S3 | Confrontation, after a wrong answer | "Show that she was in the building." twice: in the prompt box and again after "Not good enough. Try again." (`31-retry-twice.jpg`). | fixed: the retry line says only "Not good enough. Try again." (`finale.round.retry`) |
| RC1-08 | S3 | Prosecutor (tutorial) | `finale.intro.proof`: "1 of 1 questions confirmed". | D's file. After D's merge it reads "★ Proof star: 1/1 questions confirmed (you have 1)": fine, left to D |
| RC1-09 | S3 | Interview header, TR | "sakin · Gece bekçisi" over a composure meter that also reads "Sakin". | fixed: composure "Composed" is "Rahat" in TR |
| RC1-10 | S3 | Case files, case page, paywall (TR) | Procedural covers (Return to Sender, Night Passage, Nothing Was Stolen) print "HALLSTEDT CID" on the folder tab in Turkish too (`53-paywall.jpg`). | fixed: the tab says "HCID" (the case-number prefix both languages use) |
| RC1-11 | S3 | Paywall (TR) | Restore · Terms · Privacy wrap so a separator dot hangs at a line end. | fixed: restore on its own row, Terms · Privacy below |
| RC1-12 | S3 | Case data (found by D) | Nothing Was Stolen synopsis + `f-mt-cases-open` said "Tuesday night" (the break-in is Monday night / early Tuesday); also the alarm-log name and the hint. Night Passage truth 21:38 vs 21:40 coffee; Liv "twenty-five to eleven" vs 22:36. Kessler `f-leo-uv` "around 22:15" vs 22:19/22:20. Ash and Glaze `f-coat-figure` "about 01:45" vs 01:44. | fixed: Monday night / "early hours of Tuesday" (EN+TR); truth 21:40; Liv "at about twenty-five to eleven"; f-leo-uv 22:20 (time + text); coat figure "about a quarter to two" (spoken, as Ruth says it). Jorunn's "came down at ten" vs 22:02 left as speech rounding (±2, the check allows it) |
| RC1-13 | S2 | Prosecutor, out of time | Out of time with nothing left to file, the prosecutor still said "you may still file late" and offered a late-filing button that led to an empty book. | fixed: `lateFileable(view)`; with nothing fileable the line is `finale.intro.lateLab` and the button "First, read the results" / "Önce sonuçları oku" |
| RC1-14 | S2 | Desk map, day over | With the day over, the map still offered "Search" on the scene; tapping it did nothing (`61-timeup-search.jpg`). | fixed: a disabled "No time left" (`desk.noTime`) in its place |
| RC1-15 | S1 | Join link, free player, Plus case (TR) | A free player opening a friend's invite to a Plus case got the server's English "This case requires Detective Plus." on a Turkish screen, and the only way out was HQ: a dead end (`rc15-join-before.jpg`; after: `rc15-join.jpg`). Same for a locked, full, closed or old-edition room (and the HQ code box). | fixed: the server tags each join refusal (`plus`, `locked`, `full`, `not_open`, `edition`); `joinRefusal()` turns it into an EN/TR line; a Plus refusal offers "See Detective Plus", and coming back from the paywall tries the invitation again. Test `src/api/joinRefusal.test.ts`. Played: TR free player → paywall → test-store purchase → back → in the room |
| RC1-16 | S3 | Co-op case log (TR) | "Komiser artık baş müfettiş" while the room calls the lead "Başkomiser"; "Komiser Fener bekçisinin evi, Skarnes Burnu yolunu tuttu" (a place name with a comma reads as two subjects). | fixed: every server TR line says Başkomiser/komiser; travel is "gitti: {place}", heading-to is "yola çıktı: {place}" (same pattern as "inceledi: …"). Tests in `coop.test.ts`, `team.test.ts` |
| RC1-17 | S3 | Co-op desk (TR) | "SIRADAKİ HAMLEMİ …": the intent button cut off. | fixed: "Hamlemi bildir" |

## Played, no bug

- Tutorial (EN), start to verdict and debrief, with a wrong present, a wrong deduction, a wrong charge and reopening, a miss in the confrontation. Again with OS reduced motion (fresh profile): title, briefing, hold-to-charge, confession, verdict all still and readable.
- Reload mid-interview (state kept), reload mid-confrontation (resumes the round).
- Kessler (TR): language switched EN→TR mid-case in settings, sound effects off, day end with the night fork, verdict.
- Reperbanen (TR): bought Plus in the test store from the paywall, abandoned to HQ and resumed ("Masaya dön"), confession, the new Reconstruction debrief.
- Fennick (EN): ran out of time into the prosecutor, two wrong charges, the case collapsed; verdict and debrief.
- Daily cold case two days running (EN): #4 with one wrong pick then solved, API restarted with `DEV_DAY_SHIFT=1`, #5 solved: streak 1 → 2, week row ✓✓, days-off count, share line.
- Co-op (Voicemail): host EN + partner TR in two browsers; partner joined after buying Plus, worked the path; the host saw the partner's deduction in English; lead handed over, both views show the badge and the log.
- First launch on a fresh TR profile.
- Nothing Was Stolen (EN) and First Snow (TR): played in thirds over the API with every screen kind opened at each
  third (map, notebook, deductions, people, interview, report, prosecutor): no language leak, no crash, no spinner
  left; the only cuts are the deliberate two-line ellipses on place and person cards. Night Passage (EN): the first
  day with the lab, the strip with "1 ready", the day running out.

## Left (not fixed, why)

- **Locale mismatch (S3).** The server prefers the profile's language to the request's. If `PUT /me/locale` fails (offline at the moment of switching), the UI is EN and case text TR until the next successful switch. Only reachable through a failed request; fixing it means choosing which side wins, a product call.
- **"Make lead" hands over at once (S3).** No confirmation; the new lead can hand it back, so nothing is lost. Left as designed.
- **Two players both called "Detective"/"Komiser" (S3).** The log then reads "Detective is now the lead investigator" with no way to tell who. The room asks for a name; left as designed.
- **Long place names are cut in the desk heading** ("Fener bekçisinin evi, Skarne…", EN too). One-line heading by design; the full name is on the map pin's sheet.
- **Settings segmented control** does not re-fire for the already selected value (harmless).
- **Briefing shows "HCID 03-0211" twice** (tab and eyebrow) — W27 art direction, left.
