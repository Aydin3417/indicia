# Indicia: polish audit (look and feel)

Audit only: no source was changed. Captured 4 Dec 2026 from the web build (Metro web on :8412, the real API in-process on
:8411, headless Chromium `--mute-audio`, **375×812 @2x**). The states were set up over the API by replaying each case's
ideal path, and the moments were played by hand in the UI. Screens: [`docs/screens/audit/`](screens/audit/) (`NN-<screen>-<lang>.png`,
EN `01–74`, TR spot checks `75–85`). Contact sheet: [`docs/screens/audit/contact-sheet.jpg`](screens/audit/contact-sheet.jpg).
Older passes, for comparison: `docs/screens/w26l/`, `docs/screens/v13/`.
The harness was a scratch script (not committed) built on `scripts/store/cdp.ts` and the request mapping in
`scripts/store/capture.ts`. To redo a shot, follow `capture.ts`: replay the ideal path up to the step you need, seed
localStorage, open the route and click.
Capture artefacts to ignore: `15-scene-pending` caught the close-up opening, `18-scene-uv` is after a drag that panned
the room (see the clamp note), and `83-confession-tr` is the reopened finale showing the confession beat.

The web build has no haptics and the capture browser is muted, so feel was judged from the code (`src/feel/*`,
`src/sound/*`, each screen's animation calls) and from frame sequences taken 250–1500 ms after each big moment.

---

## Top 5: what makes it read as a prototype

1. **Everything sits in the same dark box.** Most screens are built from one container: a `#1B1F22` rounded rectangle
   with a hairline border and a mono-caps eyebrow (`Card` in `src/components/ui.tsx`). Places, people, findings, lab
   slots, the top strip, toasts, finale panels, the verdict and the co-op roster all use it. The materials the art
   bible promises (paper, ink, typewriter, rubber stamps, brass, lamp light) show up only in islands: the briefing
   sheet, the corkboard, the deduction book, the case-page paper. Between those islands the desk reads as a dark-mode
   productivity app. The Notebook (`28`) is the clearest case: 24 identical dark cards, each with a red `NEW` pill.
2. **The paid cases look the least finished.** Three of the five Plus cases (Return to Sender, Night Passage, Nothing
   Was Stolen) and their busts, rooms, covers and close-ups run on procedural fallbacks. The suspects are faceless
   silhouettes with glasses drawn on (`07`, `71`). The rooms are blueprint wireframes with X-crossed boxes labelled
   "ARMCHAIR" and "CHESS TABLE" (`70`). The covers are clean vector drawings in a style the bible itself rejects
   ("no vector-clean outlines"). The meta layer has the same problem at a smaller scale: all 27 commendations share
   one medal image (`65`, `57`), and the verdict pins that same medal on every win.
3. **The big moments are under-staged, and the biggest one is broken.** When a suspect cracks, the portrait swaps to
   the next stage and the print loses its framing. The face and the tell gesture (Leo's hand in his hair) end up cropped
   above the frame, so the player sees a hoodie (`24–26`). In the same beat a generic "LAB RESULT READY" snackbar lands on
   the portrait (`25`), and the payoff line is a flat red box ("Their story cracked", `26`). The verdict (`56`) is a
   dark card with three vector ★ glyphs and the generic medal, laid over the portrait. The round-won stamp is sage green
   across the accused's eyes, followed by a mostly empty panel (`53`).
4. **Navigation cuts instead of moving between places.** Desk tab switches are hard cuts (default `Tabs`, no scene
   animation). The stacks use the stock `slide_from_right` and `fade`. Nothing carries over from where the player came
   from: a case cover does not become the briefing, a place card does not open into the room, a portrait does not lead
   into the interview. Sound covers only the in-case moments. HQ, the case files, the case page, the paywall, the daily
   case, the dossier and settings have no cue at all, not even a paper or page sound.
5. **System-looking controls and flat typography.** Segmented controls (`Findings | Evidence | People`, `Person | Time |
   Source`, language, assist level), rounded filter pills, outlined "Send · free" buttons and a stock tooltip for the coach
   mark (`03`) all look like platform defaults. Mono caps are used for eyebrows, statuses, metadata, costs and hints
   alike, so the hierarchy flattens into one register. Text gets cut off at small sizes ("Interview · 30…", `03`;
   "Miriam Achterb…", `46`). Several screens leave half their height empty: the daily case (`61`), an open
   deduction (`35`), the finale panels (`53`) and the close-up (`16`).

What already works and should be kept: the painted art (title, portraits, Kessler plates, close-ups, report and night
plates), the corkboard (`32`), the deduction book's paper sentences and CONFIRMED stamp (`37–38`), the briefing sheet
(`10`), the stamp, flinch and jolt vocabulary in `src/feel/juice.tsx`, the sound catalogue and its levels (`src/sound/catalog.ts`),
and the haptic dictionary (`src/feel/index.ts`). Most of the work below routes existing pieces into the screens that do
not use them yet. Little new tech is needed.

---

## Per-screen findings

Severity: **P0** makes it look broken or unfinished at first glance · **P1** reads as generic or template · **P2** polish.
File paths are relative to the repo root.

### Title / cold open: `01-title-en`, `75-title-tr`
- **P1:** The top ~40 % is an empty charcoal band, and the only motion is a lamp flicker. The wordmark and its subtitle
  float in that band unrelated to the picture. *Files:* `app/onboarding.tsx`, `src/theme/keyArt.ts`, `src/feel/juice.tsx` (`LampFlicker`).
  *Fix:* run the cold open as a 3-beat sequence. (1) Black, then the torch cone from the figure's lamp slowly reveals the
  lane: the existing `Torch` mask from the scene, reused as a one-shot. (2) INDICIA is typed in a typewriter cadence, one
  key-strike per letter, with the `press` sfx at very low gain and the dot of the i stamped last in burgundy. (3) The
  Hallstedt line and the hook fade in. Push the art up so the crane and the sky fill the band. Add slow drifting fog
  (two translucent wash layers at 0.3 px/frame parallax).
- **P1:** "Begin" is a flat burgundy rectangle laid over painted art. *Fix:* make it a typed duty slip ("NIGHT DESK ·
  REPORT FOR DUTY") on paper with a perforated edge, or a burgundy button with an ink-bleed edge (`InkBleed`) and a
  `land` haptic on press.
- **P2 (TR):** the hook wraps as "Kanıt / söylemez." with an orphaned word. Balance the line, or use `textBreakStrategy="balanced"`
  with a max width.

### FTUE (tutorial briefing and first desk): `02-ftue-briefing-en`, `03-ftue-desk-en`
- **P1:** The coach mark is a stock tooltip (dark box, gold hairline, ✕) that covers the "Settings · language" row.
  *File:* `src/features/desk/Coach.tsx`. *Fix:* make it the desk sergeant's handwritten note: a small paper slip pinned
  at an angle, Newsreader italic in ink, a paper-clip glyph, sliding in with a 2° settle. Point it at the target with a
  hand-drawn pencil arrow (SVG) instead of a box. Never place it over a tappable row; anchor it above the tab bar's
  target tab.
- **P1:** The briefing cover crops the 3:4 cover into a wide band. Its "empty top 30 %" becomes most of the card, so
  First Watch shows a dark ceiling and Kessler shows a black smear. *File:* `src/components/Briefing.tsx`. *Fix:* crop on
  the cover's subject (focal point per cover in `src/art/registry.ts`, the way `faceCentre` already works for
  portraits), or show the cover as a 3:4 print tucked at an angle into the folder, with the title typed on the folder tab.

### Headquarters: `04-hq-en`, `05-hq-scrolled-en`, `77-hq-tr`
- **P1:** The player name is set in the rank ink colour (blue-black), and in flat serif it reads as a link colour.
  *File:* `app/hq/index.tsx` (ink from `src/features/career/ink.ts`). *Fix:* render it as a signature: Newsreader italic
  at −3° on a typed name-plate line ("Insp. ____"), the ink written on with a 600 ms stroke reveal the first time each day.
- **P1:** The daily cold case card is the generic dark card with a chevron. *File:* `src/features/daily/HqDailyCard.tsx`.
  *Fix:* a manila docket slip clipped to the desk: the "#4" as a numbered evidence tag on string, "NEW" as a red
  date-stamp, and a slight lift when pressed.
- **P1:** The stats row (1 CLOSED · 1 CORRECT · 3 STARS) is a dashboard widget. The two accordions ("Join a colleague",
  "Standing orders") are settings rows. *Fix:* fold the stats into a typed duty-roster line under the name. Make the
  accordions two filing-cabinet drawer fronts (brass label holders) that open with a short slide and the `page` sfx.
- **P2:** No music or sound on arrival, although `music.ts` has a `theme` cue meant for HQ. Check that it plays on first
  open per session, and add a quiet room bed (the `quiet` room) under HQ.

### Case files: `06-cases-en`, `78-cases-tr`
- **P1:** It is a standard list of cards with a thumbnail on the left and outlined tag chips (`ADVANCED`, `45–70 MIN`) on
  the right. *Files:* `app/hq/cases.tsx`. *Fix:* treat it as a records-office drawer. Each case is a file folder seen
  from above with a tab, the cover clipped on as a photo, and difficulty and length typed on the tab ("ADV. · 45–70
  MIN.") instead of in boxes. Show IN PROGRESS / CLOSED / NEW as rubber stamps on the folder, in the shared `Stamp`
  component and set at a slight angle. The stars on a closed case should be punched holes or brass studs, not ★ glyphs.
- **P2:** The cards fade in, but nothing happens on press. Open the case by lifting the folder (scale 1.02 plus a shadow),
  then do a shared-element style move of the cover into the case page header (`Animated` layout transitions are
  available in reanimated 4).

### Case page: `07-case-detail-en`, `08-case-detail-bottom-en`, `09-case-locked-en`
- **P0 (Plus cases without art):** The suspects row is four faceless gold-rim silhouettes. *Files:* `src/art/procedural/bust.ts`,
  `src/art/fallback.tsx`. See package E for the fix.
- **P1:** `app/case/[caseId].tsx` has no animation, sound or haptics at all. *Fix:* have the cover settle in (from the
  HQ/case-files transition), stamp UNSOLVED with `StampIn` 300 ms after arrival with a `land` haptic, and play the
  `page` sfx when the synopsis sheet appears.
- **P1:** The SETTING paragraph is grey monospace on paper for 7 lines. It reads like code, not a typewritten document.
  *Fix:* use a darker ink, a 12.5 px typewriter face with very slight per-glyph baseline jitter (an SVG text filter or
  pre-shifted runs), and a left "SETTING:" margin label, as on a police form.
- **P2:** DIFFICULTY / LENGTH / MODE is a key–value list. *Fix:* use a form strip with ruled boxes, typed into.

### Briefing: `10-briefing-en`, `11-briefing-scrolled-en`
- **P2:** This is already one of the best screens. Same cover-crop issue as the FTUE. "Start the investigation" could
  be a rubber stamp on the orders sheet ("RECEIVED · 08:00") that lands, then takes the player to the desk.
  *File:* `src/components/Briefing.tsx`.

### Desk (map / places / around / sergeant): `12-desk-map-en`, `79-desk-map-tr`
- **P1:** The tab is called MAP, but it is a list of place cards. *File:* `app/desk/[sessionId]/(tabs)/index.tsx`
  (`Where`, `Places`, `Around`, `Sergeant`, `Diary`). *Fix (visual, no new mechanic):* a Hallstedt street plan, drawn
  in ink, at the top of the tab, with the case's places as pinned paper tags and the current place under the amber
  lamp. The list stays below it as the index. The procedural `plan.ts` already draws rooms in this style, and a
  city-level sketch per case could use the same pipeline.
- **P1:** "Who can be seen" chips truncate ("Interview · 30…"). The sergeant's "Ask for a pointer" is a generic outlined
  button. *Fix:* use two-line person tiles with a portrait crop and the cost on its own line. The sergeant should be a
  small bust with a speech slip.
- **P2:** No transitions anywhere in this file (0 animation calls). When a place card's "Search" is pressed, push the
  plate thumbnail out to full screen as the scene opens.

### Top strip (clock, star, lab, prosecutor): every desk screen (`12`, `19`, `28`)
- **P1:** Four grey rounded boxes, like a stats widget. *File:* `src/features/desk/TopStrip.tsx`. *Fix:* one brass and
  bakelite desk rail. The clock becomes a small analogue face plus a flip-digit time. The day bar becomes a ruled strip
  of the working day with a pencil tick. The lab becomes a pneumatic-tube canister icon that fills. The gavel becomes the
  prosecutor's door with a brass plate. Keep the hit areas and logic.

### Lab bench: `13-desk-lab-en`
- **P1:** Dashboard slots (a gold-bordered box for "SLOT 1", a dashed box for "SLOT 2"), outlined "Send · free"
  buttons and centred ghost "Wait 30 min" rows. *File:* `app/desk/[sessionId]/(tabs)/index.tsx` (`LabBench`). *Fix:*
  draw two specimen trays or test-tube racks. A running job is a typed lab-request slip clipped to its tray with a
  stopwatch hand that sweeps. An empty tray says "awaiting sample" in faint pencil. "Send" becomes a paper request slip
  you tear off (`press` sfx plus a light haptic). The wait options become a row of clock-face buttons.
- **P1:** A lab result arriving is a snackbar (`src/components/Toasts.tsx`). *Fix:* a lab slip shoots in on a pneumatic
  tube: it drops from the top edge on a short spring, with a perforated paper edge and a typed "RESULT · 10:50". The
  `lab` sfx and haptic already exist. Never draw it over the interview portrait (see Interview).

### Scene (torch, zones, tools): `14-scene-en`, `15-scene-pending-en`, `18-scene-uv-en`
- **P1:** The bottom area (hint line, an empty-looking "Close-up · 20 min" box, the tool rail) is ~25 % of the screen in
  flat UI grey, under a painted room. *Files:* `src/features/scene/SceneScreen.tsx`, `src/features/scene/ToolRail.tsx`.
  *Fix:* lay the tools out as physical objects on a strip of desk (a torch, a UV lamp, a powder brush, a camera, drawn
  in the ink style, with the selected one lit by its own colour). The cost line becomes a typed tag tied to the selected
  tool. The pending action becomes a paper chit that slides up from the rail.
- **P1:** Choosing a spot shows a reticle, then a close-up that replaces the room with a hard switch. *Fix:* zoom into
  the spot (scale the plate around the tap point over 280 ms) and cross-fade into the close-up print, with the `page`
  sfx. Going back reverses it.
- **P2 / verify:** In the UV capture (`18`) a drag panned the plate almost entirely off-screen and left a flat navy void.
  Check that panning is clamped to the plate (`src/features/scene/geometry.ts`) on device.
- **P2:** The scene opens at "cover" zoom, so corners of the room start off screen (known since V13).

### Close-up: `16-closeup-en`, `17-closeup-scrolled-en`
- **P1:** The print is good. Below it, ~200 px of black are left before the bar, and "Looking closer · free" sits in the
  same grey box as everywhere else. *File:* `src/features/scene/CloseUp.tsx`. *Fix:* pin the close-up print on a desk
  texture with a photo corner. Make the caption an evidence tag tied on string ("E-03 · the victim"). Move the details
  found so far into that empty space as small numbered evidence markers (yellow-tent style, but in paper and ink).
- **P1:** A first find is a stamp (`scene-first-find`). The others are a +1 chip flying to the notebook. *Fix:* give
  every find a short beat: the glint becomes a tag that is tied on, and the `fact` sfx and light haptic exist already.
  The first find of the case should get a longer beat: the torch flares, the room dims for 400 ms and the tag swings.

### People: `19-people-en`
- **P1:** It is a list of large dark cards, each with a full-width burgundy "Interview · 30 min" button. Four identical
  calls to action on one screen make the hierarchy flat. *File:* `app/desk/[sessionId]/(tabs)/people.tsx` (0 animation
  calls). *Fix:* a row of suspect file cards (portrait print, name typed on a strip, COMPOSED/UNEASY as a pencilled word),
  with availability shown as a pinned shift-roster strip. Make the whole card the tap target, and put a single
  "interview room" door CTA on the selected one. A tap should carry the print into the interview header (shared element).
- **P2:** The composure pips (●●●●) are in amber vector dots. Use four small thumbprint smudges or tally marks.

### Interview: `20-interview-en`, `21-interview-claim-en`, `22-present-sheet-en`, `23-present-picked-en`, `24–26-break-*`, `27-interview-after-en`, `80-interview-tr`
- **P0:** **The break has no face.** After a present that cracks the claim, the print swaps to the next stage and loses its
  framing: the face moves up out of the frame and only the chin and the hoodie stay visible (`24`, `25`, `26`). The
  painted stages are fine (all 720×960 and aligned). The fault is in the stage cross-fade and cover positioning.
  *Files:* `src/art/components.tsx` (`PortraitPrint`, `coverBox`, the blurred thumb stand-in) and
  `src/features/interview/SuspectHeader.tsx`. Reproduce in the web build, then check on device. *Fix:* keep the same
  `box` for the previous and next stage, and keep the face anchor during the cross-fade. On a break, push in on the face
  1.0 → 1.06 over 500 ms instead of the 1.5 % flinch, so the tell gesture fills the frame.
- **P0:** The "LAB RESULT READY" toast lands on top of the portrait during the break (`25`, `26`). *Files:*
  `src/components/Toasts.tsx`, `src/feel/stage.ts`. *Fix:* while the stage is claimed by a big moment, the toast host
  should hold its queue (the same pattern as `useHoldToasts` in `FeelOverlay`). In the interview, place toasts under the
  header, never over it.
- **P1:** The result line after a break is a flat burgundy box ("Their story cracked · Uneasy → Strained · Lab result
  ready"). *File:* `src/features/interview/InterviewScreen.tsx` (`show('good', …)`). *Fix:* run the crack as a
  transcript event. The cracked claim line gets a red ink strike-through drawn left to right (as on the board cards).
  A small typed margin note follows ("STORY CHANGED · 12:55"), and the composure bar steps down tick by tick with the
  `resist`/`breakthrough` sfx. Drop the banner.
- **P1:** The present sheet (`22`) is a full-screen list of dark cards behind segmented controls and pills, with "Pick
  one" as a disabled grey bar. It replaces the interview, so the suspect is no longer on screen while you choose what to
  show them. *Files:* `src/features/interview/Sheets.tsx`, `src/features/notebook/Notebook.tsx` (pick mode). *Fix:*
  open it as a half-height drawer over the dimmed portrait. Items are index cards you slide onto the table. The chosen
  card lifts and tilts. "Present" stamps the card (`CardSlam` already exists).
- **P1:** The dock (`Raise a topic · 4`, two icon squares, "Ask in your own words · 15 min" in mono) uses the generic
  button set. *Fix:* the two icon squares need labels or a clearer metaphor: a notebook tab, and a pencil for free
  questions. The free-text input should be a typed line on a ruled pad, with a carriage-return key.
- **P2:** The "Next ›" amber outline button next to a mono-caps instruction looks like a pager control.

### Notebook: `28-notebook-en`, `29-notebook-evidence-en`, `30-document-en`, `31-document-2-en`, `81-notebook-tr`
- **P0 (feel):** Findings are 20+ identical dark cards, each with a red `NEW` pill and a mono source line. It looks like
  an inbox. *File:* `src/features/notebook/Notebook.tsx` (`Facts`, `FactRow`, `Pill`). *Fix:* it is a notebook, so draw
  it as one. Use a ruled paper page (the `paper` texture) with the findings as handwritten or typed lines. Person groups
  become tabbed dividers down the right edge (Clara, Jonas…). Times sit in a left margin column. "NEW" becomes a small
  red pencil tick in the margin that fades after it has been seen. The source line becomes a superscript evidence number
  (E-07).
- **P1:** The Findings / Evidence / People segmented control and the Group: Person / Time / Source pills are stock UI.
  *Fix:* use notebook tabs sticking out of the page top, and turn grouping into "sort by" pencil marks.
- **P1:** The evidence grid (`29`) is good art in plain cards. *Fix:* buff evidence envelopes or bags with a printed
  label box ("E-02 · Traffic camera") and a red seal strip. Opening one slides the object out (scale plus translate,
  `page` sfx).
- **P1:** In the document reader (`30`), the object sits on a paper card, then the dark page starts with grey mono
  metadata and a "MORE" link. *Fix:* follow art bible §7: the object at ~60 % width on `paper.webp` with a typed
  index-card label below. The body becomes a typed document (letterhead per document type, already drawn in
  `assets/art/documents/`) with the collectable sentences underlined in pencil, which can be tapped to file.

### Board: `32-board-en`, `33-board-panned-en`, `72-fallback-board-en`
- **P2:** This is the strongest screen in the desk. Minor issues: the zoom buttons are round dark FABs, and the
  "8 strings" counter in orange mono. Make the zoom controls brass knobs, or remove them and rely on pinch. Have the
  thread twang in (spring overshoot) when a new link appears. *Files:* `src/features/board/*`.

### Deductions: `34-deductions-en`, `35-deduction-open-en`, `36-deduction-confirm-en`, `37–38-deduction-stamp-*`, `82-deductions-tr`
- **P1:** The book overview mixes three registers: a mono "★ Proof star: 2 of 11 deductions (of 13 questions)", a
  boxed "A NEW QUESTION OPENED", and dark question cards with `_ _ _` blanks. *File:* `src/features/deduction/DeductionBook.tsx` (`Book`).
  *Fix:* show open questions as paper index cards with blank lines to write on. The proof-star line becomes a small
  brass counter.
- **P1:** The open question (`35`) uses ~45 % of the screen. Below the paper sentence there is empty charcoal until the
  footer. *Fix:* put the candidate chips there as a hand of index cards. The chips exist in the drag kit (`kit.tsx`), so
  this is a layout change only.
- **P2:** The confirm step ("Not yet | File it") is a two-button bar. *Fix:* a press-and-hold stamp. Reuse the
  finale's `HoldButton`, shortened to 500 ms, so filing feels like stamping a form, and save the big ceremony for the finale.
- **P2:** The CONFIRMED stamp lands well (`37`). The "Back to the case" button inside the paper is a black slab. Make it
  a ghost link in ink.

### Day end / day turn / report / night: `39-day-end-en`, `40–41-day-turn-*`, `42–44-report-*`
- **P1:** The day's ledger (`39`) is a big digital clock with a progress bar, a dark confirm box and a long cost table
  on paper. *File:* `app/desk/[sessionId]/day-end.tsx`. *Fix:* make it a punch clock or a duty-book page. The end-of-day
  action is a "clock out" lever or a timecard punch (press, a `heavy` haptic, the `day` sfx). The cost table should be
  folded away behind "What things cost".
- **P1:** The day turn (`40–41`) is a dark veil with a small clock and "Day 2 · morning". It runs over the report
  illustration, but the illustration is barely visible. *File:* `src/feel/FeelOverlay.tsx`. *Fix:* let the night pass
  on the picture. The lamp in the report art goes out, a cold blue wash runs across it, then dawn warms it from the
  window side. The clock hands sweep 8 hours in 1.2 s with a soft tick bed. Show "DAY 2" as a calendar page that tears
  off.
- **P1:** The report's night fork (`42`) is a good paper card. The options below it are smaller paper cards with
  burgundy pill buttons ("Choose this"). *Files:* `app/desk/[sessionId]/report.tsx`, `src/features/night/ForkCard.tsx`.
  *Fix:* two typed telegram slips side by side or stacked, with the choice stamped "AUTHORISED". The footer's "Decide
  tonight's move" ghost button sits disabled under the content and is easy to miss.
- **P2:** The report's lists of facts, evidence and lab items (`44`) are plain rows with thumbnails. *Fix:* a typed
  carbon-copy report with tick boxes.

### Prosecutor / line-up / charge: `45-prosecutor-en`, `46-lineup-en`, `47-charge-confirm-en`, `48-charge-holding-en`
- **P1:** The prosecutor screen has a portrait thumbnail at top left, a headline, a 3-number ledger and a burgundy button
  over a dimmed workshop cover. *File:* `src/features/finale/FinaleScreen.tsx` (`Intro`). *Fix:* stage it as her
  office. Her portrait is lit by a desk lamp on the right, the case file sits closed on the desk, and the numbers are
  typed on the file's cover sheet ("CONFIRMED 11 · FINDINGS 46 · TIME 7 h 10").
- **P1:** The line-up (`46`) is a 2×2 grid of portraits with truncated names ("Miriam Achterb…"). *Fix:* a real
  line-up wall with height lines behind each print and a name board under each one, typed in two lines. Pressing one
  turns the lamp on that print and dims the others. Have the `land` sfx and haptic fire when the pick is confirmed.
- **P2:** Hold to charge (`48`) is the right mechanic. The fill is a flat burgundy bar. *Fix:* fill it with ink
  soaking into blotting paper from the left. Raise a heartbeat haptic (light, medium, heavy) at 33 / 66 / 100 %. Duck the
  room tone during the hold.

### Finale rounds / collapse / confession: `49-prelude-en`, `50-round-1-en`, `51-round-pick-en`, `52-round-last-en`, `53-round-won-300-en`, `54-round-won-1200-en`, `55-finale-beat-0-en`, `83-confession-tr`
- **P1:** The rounds use the same dark panel over the portrait. After a won round the panel holds four lines and
  ~250 px of empty space (`53`, `54`). *File:* `src/features/finale/FinaleScreen.tsx` (`Beat`, `Round`, `Reaction`).
  *Fix:* use an interview-room table. The defence is a quote spoken from the portrait (a caption under the face, not a
  card). Your answer is a card you slam on the table, which exists as `CardSlam`. The result goes into the margin.
  Size the panel to its content.
- **P1:** The "IT HOLDS" stamp is sage green, large, and lands across the accused's eyes (`53`). *Fix:* stamp it on the
  answer card that was just played, in `stamp` red or amber ink, not on the face. The face is where the reaction
  shows: the stage step and a push-in.
- **P1:** The answer picker (`51`) is a full-screen list of dark cards, the same as the present sheet. *Fix:* the same
  index-card drawer as in Interview, with the suggested pieces fanned at the top.
- **P1:** The confession (`55`) has the strongest writing in the game, set as italic text in the dark panel with a
  "MORE" link that hides it. "STATEMENT RECORDED" is a nice touch but is placed at the panel's bottom edge. *Fix:*
  give the confession the full screen. Dim the portrait to 40 %, then reveal the statement line by line like a
  typewriter (`press` sfx at very low gain, never auto-advancing). When the last line is done,
  "STATEMENT RECORDED" stamps onto it with a `land` haptic.

### Verdict / debrief: `56-verdict-en`, `57-verdict-bottom-en`, `58–60-debrief-*`
- **P0 (feel):** The verdict looks like a mobile-game result card: three yellow vector ★, the generic medal pinned on
  the accused's chest, and a "Share the verdict" outlined button. *File:* `src/features/finale/FinaleScreen.tsx`
  (`Verdict`, `StarRow`, `Seal`), with the medal from `src/art/registry.ts`. *Fix:* the verdict is a court document.
  A typed charge sheet slides up over the portrait (left in full and dimmed), with CONFESSION, CHARGED or WRONGFUL as a
  large rubber stamp. The three stars become three wax seals or embossed notary stamps for Truth, Proof and Clock,
  pressed one by one with `StarPop` timing and sound. A missed one shows a blind emboss. The medal belongs on the next
  screen (the commendations list), not on the suspect.
- **P1:** The commendations list (`57`) shows the same medal image eight times, with an outlined "AWARDED" chip on each
  row. *Fix:* see E: one ribbon-and-medal variant per family. Show a new award as a small presentation box opening,
  once.
- **P1:** The debrief (`58–60`) is a wall of grey serif text. Every paragraph is cut at three lines with a "MORE"
  link (five in a row), and "What you missed" / "What you found" are tick lists in the same weight. *File:*
  `FinaleScreen.tsx` (`Debrief`). *Fix:* the case solution as a typed case summary on paper, with the timeline as a
  strip of times in the margin. Show the full text, without MORE links, and put the strongest sentence of each
  paragraph in ink. "What you missed" goes in red pencil and "What you found" as ticked boxes. The NEXT CASE card should
  be the next case's folder sliding in from the side.
- **P2:** The bottom card "DAILY COLD CASE · The 15:20 to Lindby" inside the verdict is a generic HQ card. Present it
  as tomorrow's docket slip.

### Daily cold case: `61-daily-en`, `62-daily-file-en`, `63-daily-file-2-en`
- **P1:** The landing (`61`) is a paper card and a button in the top 55 % of the screen, with the lower half empty.
  *File:* `src/features/daily/DailyScreen.tsx`. *Fix:* show the file as a folder on the desk, with the week strip
  (`WeekStrip.tsx`) as a desk calendar under it and the streak as stamped dates. Opening the folder should be the
  transition into the file view.
- **P1:** In the file view, the empty `□□□` tries (`62`, top left) read as missing glyphs. The timetable is good
  (typewriter on paper). The "ON RECORD" rows are generic dark cards. *Fix:* make the tries three bullet-hole or
  red-pencil strikes that cross out as they are used, and the records typed index cards. The file has no sound at all
  (0 cues). A right answer should get the `confirmed` stamp and sfx, and a wrong one the `wrong` sfx.

### Co-op room: `64-coop-room-en`
- **P1:** The room code sits on a paper card, but the roster and "case log" are generic rows, and "Invite" and "Lock
  room" are a pair of buttons. *File:* `app/desk/[sessionId]/room.tsx`, `src/features/coop/TeamPanel.tsx`. *Fix:* a
  briefing-room blackboard or a sign-in sheet, with investigators signing their names onto ruled lines as they join (an
  ink stroke reveal) and the code chalked or stencilled. Locking turns a key (the `tool` sfx).

### Dossier: `65-dossier-en`
- **P1:** The service record numbers are a 3×2 stat grid. All the commendations use one medal, and the locked ones are
  dashed circles with a padlock glyph. *Files:* `app/hq/dossier.tsx`, `src/features/career/Career.tsx`. *Fix:* a
  personnel file page (paper, a photo-corner slot with the rank badge, typed service record). Commendations go in a
  shadow box, each with its own ribbon colour. A locked one is an empty felt slot with a typed card ("Not yet
  awarded").

### Settings: `66-settings-en`, `84-settings-tr`
- **P2:** The drawn toggles from W26 work, but the screen is still an iOS settings list. *File:* `app/settings.tsx`.
  *Fix:* a requisition form, with a typed field label, a ruled line and the toggles as switch-plate toggles. Language
  becomes a choice of two typewriter balls. This is low priority.

### Premium / paywall: `67-premium-en`, `68-premium-scrolled-en`, `85-premium-tr`
- **P1:** The art header and the PLUS stamp are good. The plan cards are standard subscription UI (a radio circle, a
  "BEST VALUE" outlined tag, price on the right). *File:* `app/premium.tsx`, `src/features/ftue/PlusShelf.tsx`.
  *Fix:* plans as two printed subscription coupons (a perforated edge, typed price), with the selected one torn
  slightly forward. The CTA should stamp PLUS onto the chosen coupon as it is pressed. The Plus shelf below should
  show 3:4 covers as a fanned stack, but only once those cases have real covers (see E).

### Plus cases without art (fallbacks): `69-fallback-desk-en`, `70-fallback-scene-en`, `71-fallback-interview-en`, `72-fallback-board-en`
- **P0:** A paying player of Return to Sender, Night Passage or Nothing Was Stolen gets a wireframe room (X-crossed boxes
  labelled ARMCHAIR / CHESS TABLE / DRAWER, `70`), faceless ink busts (`71`, and on the board `72`), and vector covers.
  This is the single biggest prototype tell for exactly the audience that paid. *Files:* `src/art/procedural/rooms.ts`,
  `plan.ts`, `objects.ts`, `bust.ts`, `cover.ts`, `src/art/fallback.tsx`, `src/art/registry.ts`, `assets/art/**`. See
  package E.

### Credits / error / loading: `73-credits-en`, `74-error-state-en`
- **P2:** The error state is a centred title, a grey sentence and two buttons. *File:* `src/components/ui.tsx`
  (`ErrorState`, `Loading`). *Fix:* use an ink-stained "FILE NOT FOUND" index card, and a loading state of a typewriter
  carriage moving or a rotating desk-fan shadow instead of `ActivityIndicator`. The skeletons in `Skeleton.tsx` should
  be paper-grey blocks on paper, not grey blocks on charcoal.

### Turkish spot check: `75–85`
- The TR strings fit everywhere I looked, and nothing overflowed that is not also cut in EN. The issues are the same as
  in EN. Mono caps with dotted İ (`HALLSTEDT EMNİYETİ`) read fine. The title hook leaves an orphan word (see Title).

---

## Cross-cutting: juice map (where the big moments need more)

| Moment | Today (code) | What it needs |
|---|---|---|
| Finding a clue | glint, then +1 chip to the notebook and `fact` sfx/light haptic. Only the first find stamps | Every find ties a tag on. The first find of each room gets a torch flare and dim (`src/features/scene/*`) |
| Contradiction (caught) | `caught` sting sfx and haptic, a jolt | Red ink strikes through the claim in the transcript, and the portrait flinches. No banner (`src/features/interview/*`) |
| Suspect breaks | stage swap with a 1.5 % flinch, CRACKED stamp, banner. **The face is cropped out (P0)** | Fix the crop, push in on the face, hold the toasts, cut the banner, add a strike-through (`src/art/components.tsx`, interview) |
| Deduction lands | CONFIRMED stamp, `confirmed` sfx at 220 ms, heavy haptic | Good. Add a short pass of the sentence's filled blanks lighting up one by one before the stamp lands (`DeductionBook.tsx`) |
| Day turns | veil, clock and title | The night passes on the report art, the lamp goes out, then dawn (`FeelOverlay.tsx`) |
| Charging the accused | a hold button | Ink soaks in and a heartbeat haptic builds (`FinaleScreen.tsx` `HoldButton`) |
| Round won / lost | sage "IT HOLDS" stamp across the face, `won` sfx | Stamp the card, not the face, and push in on the face (`FinaleScreen.tsx`) |
| Confession | italic text in a panel, hidden behind MORE | Full-screen, revealed line by line, then the STATEMENT stamp |
| Verdict | a card with ★ glyphs | A court sheet with seals pressed in sequence (`FinaleScreen.tsx` `Verdict`) |
| Shell (HQ, files, case, paywall, daily, dossier) | no sound, little motion | Page, drawer and stamp sfx, folder-lift presses, transitions from cover to page |

Navigation: the desk tabs are hard cuts (`app/desk/[sessionId]/(tabs)/_layout.tsx` uses plain `Tabs`). Turn them into
page turns of a binder: a 160 ms cross-fade plus a 6 px slide in the direction of the tab, with the `page` sfx at low gain
and a select haptic.

## What the art pipeline offers today, and where it is weakest

- **Painted (Flow) art** exists for 4 of 8 cases: First Watch, Kessler, Ash and Glaze (`fennick`) and The Voicemail.
  That covers portraits ×4 stages, room plates and UV layers, close-ups, evidence, reports and nights. It is strong and
  consistent with the bible.
- **Procedural fallbacks** (`src/art/procedural/*`, W20-A) cover the rest: an ink silhouette bust (`bust.ts`), a vector
  cover (`cover.ts`), the room as a labelled plan (`plan.ts`, `rooms.ts`), drawn objects (`objects.ts`, `items.ts` with no
  accent for case 8, V13). These fallbacks were built to keep the game playable, not to ship, and they show it: wireframe
  boxes with X fills, text labels inside rooms, faces with no features.
- **Shared/meta art is thin:** one `ranks/medal.webp` for all 27 commendations, rank badges (6), three textures
  (`desk`, `paper`, `charcoal`), and no UI material sheet (no paper-slip edges, stamps, tags, string, brass hardware,
  photo corners). As a result every screen falls back to `View` boxes.
- **Weakest first:** (1) the rooms of the three art-less Plus cases, (2) their busts, (3) their covers, (4) the medals,
  (5) the lack of a small UI material kit.

---

## Work packages (build in parallel, no shared files)

Rules for every package:
- **`src/theme/tokens.ts` and `src/components/ui.tsx` belong to package A only.** Others may read and use them but must
  not edit them. If a package needs a new colour or size, it defines a local constant in its own file, and A can
  promote it later.
- **`src/feel/juice.tsx`, `src/feel/index.ts`, `src/feel/stage.ts`, `src/sound/*` belong to package D only.** Others
  call the existing public API (`playSound`, `playCue`, `haptic`, `InkStamp`, `CardSlam`, `Appear`, `Thump`, …) and add no
  new sound ids.
- **`src/art/**` and `assets/art/**` belong to package E only.** Others consume `PortraitPrint`, `Textured`,
  `DrawnCover`, and so on, unchanged.
- No new game mechanics, server changes or string meaning changes. Labels may be added in each package's own
  `strings.ts` (EN and TR, per `docs/VOICE_GUIDE.md`). The shared `src/i18n/en.ts` / `tr.ts` belong to package A.
- Every package ends with `npm run check` green and before/after screenshots at 375×812 in EN and TR.

### A. Materials, shell chrome and the shell screens
Goal: replace the generic dark card and system controls with a small kit of desk materials, and apply it to every
screen outside a case.
- **Owns:** `src/theme/tokens.ts`, `src/components/*` (ui, TabBar, Toasts, Skeleton, Scrim, Atmosphere, Icon,
  Wordmark, OfflineStrip, Crash, Stars, Briefing), `app/desk/[sessionId]/briefing.tsx`, `src/i18n/*` and the loose string
  files (`src/features/desk10|w15|w17|w18|polish/strings.ts`), `app/_layout.tsx`, `app/index.tsx`, `app/onboarding.tsx`,
  `app/hq/*`, `app/case/[caseId].tsx`, `app/premium.tsx`, `app/settings.tsx`, `app/credits.tsx`, `app/daily/*`,
  `app/join/*`, `src/features/daily/*`, `src/features/career/*`, `src/features/ftue/*`, `src/features/share/*`.
- **Builds:** new primitives in `src/components/` (e.g. `PaperSlip`, `TypedLabel`, `EvidenceTag`, `RubberStamp` wrapping
  `StampIn`, `FolderTab`, `NoteTabs` to replace `Segmented`), a typographic scale with fewer mono-caps uses, and the
  pneumatic lab-slip toast that holds its queue while the stage is claimed (it reads `useStage`). Also: the title cold
  open, HQ signature, daily docket, case files as folders, case-page arrival, dossier shadow box layout (with
  placeholder medals until E delivers), paywall coupons, settings form, error and loading states, and cover → case-page
  transition. Add shell sound calls through the existing `playSound` (`page`, `tool`, `rank`).
- **Ships first or in parallel:** the primitives are additive. Others keep using today's `Card` and `Button` until A
  lands, then adopt the primitives in a follow-up.

### B. The desk: map, lab, scene, people, the day's end
Goal: the investigation desk feels like a place, and moving between places has motion.
- **Owns:** `app/desk/[sessionId]/_layout.tsx`, `app/desk/[sessionId]/(tabs)/_layout.tsx`, `(tabs)/index.tsx`,
  `(tabs)/people.tsx`, `app/desk/[sessionId]/scene/*`, `day-end.tsx`, `report.tsx`, `room.tsx`, `src/features/scene/*`,
  `src/features/desk/*` (TopStrip, Coach, TabFlight, WaitCard, mount…), `src/features/night/*`, `src/features/coop/*`,
  `src/feel/FeelOverlay.tsx` (day turn only).
- **Builds:** binder page-turn tab transitions, the brass desk rail top strip, the sergeant's note coach mark, the street
  plan header on the map tab (from E's sketch or a drawn ink map component in `src/features/desk/`), the
  lab-bench trays, the tool strip and zoom-in into the close-up, close-up evidence markers, a find beat on every find,
  people as file cards, the punch-clock day end, the night-passing day turn, telegram night forks, and the co-op sign-in
  sheet. Verify the scene pan clamp.

### C. Paperwork: notebook, documents, deductions, board
Goal: the notebook, documents and deduction book are drawn as paper, not as dark lists.
- **Owns:** `src/features/notebook/*`, `src/features/deduction/*`, `src/features/board/*`,
  `app/desk/[sessionId]/(tabs)/notebook.tsx`, `(tabs)/deductions.tsx`, `(tabs)/board.tsx`.
- **Builds:** a ruled notebook page with tab dividers and margin ticks instead of NEW pills, evidence bags, the document
  reader to art bible §7 (object on paper plus a typed label, a letterhead per document type, pencil-underlined
  collectables), deduction cards with written blanks, the card hand in the empty half of an open question, a short
  stamp-hold to file, the blanks lighting up before CONFIRMED, and board thread twang. The notebook's pick mode as a
  card drawer (used by Interview and the finale through the existing `Notebook` props, so D needs no change in C's files).

### D. Confrontation: interview, finale, verdict, feel and sound
Goal: the four biggest beats (contradiction, break, round, verdict) land with weight, and nothing covers them.
- **Owns:** `src/features/interview/*`, `src/features/finale/*`, `app/desk/[sessionId]/interview/*`,
  `app/desk/[sessionId]/finale.tsx`, `src/feel/juice.tsx`, `src/feel/index.ts`, `src/feel/stage.ts`, `src/sound/*`,
  `scripts/sound/*`.
- **Builds:** the break as a transcript event (strike-through, margin note, composure ticks, no banner); toasts held
  while the stage is claimed (D marks the claim in `stage.ts`, A's toast reads it); the present sheet as a half-height
  drawer over the portrait; the prosecutor's office, the line-up wall, an ink-soak hold with heartbeat haptics, round
  results stamped on the answer card, a full-screen typewritten confession, the verdict as a court sheet with pressed
  seals, and the medal moved off the suspect. Any new sound needs come from re-mixing existing assets in
  `scripts/sound/` and are measured as `docs/handoff/L.md` describes.
- **Depends on E** for the portrait crop fix (P0). Until E lands it, D can work around it in `SuspectHeader.tsx` by
  passing a stable anchor.

### E. Art: fallbacks, coverage and the material sheet
Goal: no player ever sees a wireframe or a faceless bust, and every screen has real material art to build with.
- **Owns:** `src/art/**` (including `components.tsx` `PortraitPrint`), `assets/art/**`, `src/theme/keyArt.ts`,
  `scripts/gen-art.mjs`, `docs/ART_BIBLE.md`, `docs/art/*`.
- **Builds:**
  1. **P0** Fix the stage cross-fade crop in `PortraitPrint`: the same box and anchor for the previous and next stage,
     plus a `pushIn` prop that D can drive.
  2. **P0** Paint the three art-less Plus cases with the bible's Flow scaffolds: cover, portraits (4 stages each), room
     plates with LUT UV, and the key close-ups. Order: Return to Sender (V13's top request), then the next two by
     release order.
  3. Until those land, make the fallbacks look intended. Drop the X-crossed boxes and in-room text labels from
     `plan.ts`/`rooms.ts`, and draw furniture as ink-hatched shapes on the desk texture. Give `bust.ts` a minimal
     drawn face (brow, eye shadows, mouth line) in the silhouette style. Give `cover.ts` the bible's watercolour feel:
     paper-grain filter, a wash layer, rough ink edges.
  4. A medal set: one ribbon and medal per commendation family (6–8 variants) plus a "locked" felt slot.
  5. A UI material sheet (WebP, very low contrast): paper slip edges (torn, perforated), photo corners, tag and string,
     a brass label holder, ink stamp frames, a folder tab, ruled notebook paper. Expose them through `Textured` names so
     A, B and C can use them without touching `src/art`.
  6. Per-cover focal points in `registry.ts`, so wide crops (briefing, HQ feature card) frame the subject.

Order and overlap: A, B, C and D can start at once on their own files. E's items 1 and 5 unblock the others' best
versions and should be done first in E (about a day each), and items 2 and 3 run in parallel for the rest of the wave.
No two packages edit the same file. The only data passing between them goes through public props (`PortraitPrint`, the
`Textured` names, `useStage`), which already exist.
