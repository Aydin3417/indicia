# Indicia — Visual design, UI and UX review

Reviewer: UI/UX (one of five parallel reviewers) · 30 Nov 2026
Build: Expo web dev build (API on 8822 with a fresh `DATA_DIR`, web on 8832), headless Chrome over CDP, muted.
Main viewport 375×812 @2x; also checked at 360×640 and 430×932. Turkish (device default) and English.
Screens: [`docs/review/screens/ui/`](screens/ui/) (91 PNGs, numbered roughly in play order). I did not change any
source, art or config file.

What I played on screen: TR tutorial from first launch to the 3-star confession, debrief and HQ. On screen that
covered the briefing, map, scene, close-up, UV, notebook, document, deduction filled by hand, people, Nils and Ada
interviews (topic, claim, press/present, break), prosecutor, choosing the accused, hold-to-charge, four rounds,
confession, verdict and debrief. I also saw TR HQ, the case list, case detail, dossier, settings, paywall and a co-op
room. For TR Kessler I saw the map, workshop scene, deduction book, timeline puzzle, day ledger, day turn, day report,
night event and night fork. In EN I saw first launch, HQ, briefing, map, interview, notebook, deductions, paywall and
case list, plus the error state. The slow steps between those beats went through the HTTP API with the player's own
token, as earlier agents did.

---

## Verdict

**Strong art direction inside a prototype shell.** The ink-and-watercolour art is real, consistent and
characterful. The token system (charcoal, paper, burgundy, amber, Newsreader / Plex) is coherent, and a few screens
already look like a premium indie store game:

* the interrogation portrait header
* the close-up cards
* the deduction sentence on paper with dashed blanks and face chips
* the case covers

The rest of the game still reads as a well-made *prototype*:

* **No title or brand moment.** The app opens on a white frame and then a dense text briefing. The word "Indicia" is
  never shown as a logo.
* **Heavy desk chrome.** At 375×812 roughly 45 % of the screen is strip, star line, coach card and tab bar. At
  360×640 it is about 55 %.
* **Too many lists.** The core surfaces are lists of dark cards: the "Map" (which is not a map), the notebook, the
  accusation choice and the verdict stars.
* **The best art is often hidden.** The breaking portrait of the finale sits behind the caption panel and ends in a
  hard edge. Scene plates sit in letterbox black.
* **Weak payoff moments.** A breakthrough, a finding, a won round and three stars each get a small banner or stamp,
  not a beat.

My estimate: about **6.5 / 10** against premium narrative mobile games (*Duskwood*, *Shadows of Doubt*,
*Case of the Golden Idol*, *Ace Attorney*). The gap is mostly layout, staging and motion, not art quality, so most of
it can be closed with S–M work. Ten new art pieces would cover the rest.

---

## Findings

Format: **what** · why · evidence · fix · **Impact / Effort**.

### A. First impression and brand

**A1. The first launch has no cold open.** The first frame is white (web), then the text briefing appears within
about 0.7 s. The "onboarding" screen (icon + title + spinner) is never visible. So the first thing a new player sees
is a wall of forms: the reporter, three paragraphs, "how the clock works", four rules and three objectives.

* Why: a store game wins or loses the install in the first 10 seconds. A text form reads as a utility app.
* Evidence: `00-first-load-white-flash.jpg`, `00b-first-launch-frame1-white.jpg`, `70b-briefing-first-launch-tr-fresh.jpg`, `01-briefing-tr-top.jpg`, `02-briefing-tr-mid.jpg`.
* Fix:
  1. Set the web document background to `#111315` (`app/+html.tsx` or `app.json` → `web.backgroundColor`).
  2. Add a 3–5 s title beat: key art (wishlist #1) with a slow lamp-flicker light pass, the **wordmark**, one hook line
     ("Every case has one locked truth.") and "Tap to begin". Then go into the case.
  3. Stage the briefing. Cover + date first. Then the victim/reporter card slides in. Then the 3 objectives. Move
     "How the clock works" into the first-use coach marks it duplicates.
  * Files: `app/onboarding.tsx`, `app/desk/[sessionId]/briefing.tsx`.
* **Impact H / Effort M**

**A2. There is no logotype anywhere.** The brand is only the torch/fingerprint icon (shown on the paywall).

* Why: there is no recognisable identity for the store page, the splash, share cards or the HQ.
* Evidence: `43-hq-tr.jpg`, `63-premium-tr.jpg`.
* Fix: a wordmark "INDICIA" set in Newsreader 600 with wide tracking and a small burgundy "fingerprint-dot" on the i.
  Optionally a custom drawn version (wishlist #8). Use it on the title, splash, HQ header and share card.
* **Impact H / Effort S**

**A3. The icon and splash are generic.** The splash is the icon on `#111315`, which is fine technically. But the icon
(torch + burgundy fingerprint) is the genre's most common motif, and at small sizes the burgundy print can read as a
bloody print.

* Evidence: `assets/art/icon/icon-512.png`.
* Fix: test a character-forward variant (wishlist #7) against the current one in store A/B tests.
* **Impact M / Effort S–M**

### B. Information architecture and screen density

**B1. Desk chrome eats the screen.** The pieces are:

* TopStrip, about 68 pt
* the star deadline line, about 24 pt
* the "İLK DOSYA · İPUCU" coach card, 75–80 pt
* the tab bar, about 76 pt

The coach card is sticky on **every** tab, repeats the same sentence until it is dismissed, and content scrolls
under it (`27`). On the deduction question, only about 45 % of the screen is the puzzle.

* Evidence: `03-map-tr-coach.jpg`, `13-deductions-tr.jpg`, `14-deduction-question-tr.jpg`, `27-deduction-confirm-sheet-tr.jpg`, `82-map-en-360x640.jpg`, `84-deductions-en-360x640.jpg`.
* Fix:
  * Turn the coach into an **anchored tooltip** that points at the target (tab / button / blank). It should
    auto-dismiss when the taught action happens and appear once per tab.
  * Fold the star deadline into the strip: a ★ chip that expands on tap.
  * Collapse the strip to one 40 pt row on scroll.
  * Files: `src/features/desk/Coach.tsx`, `app/desk/[sessionId]/(tabs)/_layout.tsx:28`, `src/features/desk/TopStrip.tsx`.
* **Impact H / Effort M**

**B2. The "Map" tab is not a map.** It is a long scroll of text cards: five places, then people, then the lab, then
waiting, then the assistant. Every place has a painted 2000-px plate, but only the current place shows a picture.

* Why: travel is the main decision of a day, and it looks like a settings list. The plates you already paid for are
  hidden.
* Evidence: `49-kessler-map-start-tr.jpg`, `50-kessler-map-start-tr-lower.jpg`, `03-map-tr-coach.jpg`.
* Fix:
  * **Now:** give each place card a 16:9 crop of its plate (half-size thumbnail from the art pipeline), dimmed when it
    is closed, with "unexamined N" as a badge on the image. Move the lab, waiting and assistant into a "Desk" sheet
    or their own segment.
  * **Later:** an illustrated Hallstedt map with pins (wishlist #2).
  * File: `app/desk/[sessionId]/(tabs)/index.tsx`.
* **Impact H / Effort M**

**B3. The night decision is buried.** The fork is the most dramatic choice of the day, but it sits at the bottom of a
long report. The pinned primary CTA "2. gün · sabah" can be tapped without ever scrolling to it, and the default then
applies silently.

* Evidence: `59-day-report-tr.jpg` (CTA visible, fork far below), `62-night-fork-tr.jpg`.
* Fix: after the report header, present the fork as its own full-screen step: the night illustration on top, the
  prompt, two big option cards. Until a choice is made, the footer reads "Decide tonight's move" (or "Let the
  morning team handle it"). File: `app/desk/[sessionId]/report.tsx:140`.
* **Impact H / Effort S–M**

**B4. Information is repeated on several screens.**

* The current place appears as a plate print *and* as a "Buradasın" card right under it (`03`).
* "YENİ BİR SORU AÇILDI / Vitrini kim açtı" sits above the identical question card (`13`).
* The verdict title "İtiraf" sits next to an "İTİRAF" stamp (`40`).
* "BU GECENİN KARARI" appears twice, as the section eyebrow and as the card eyebrow (`61`).
* The "BRİFİNG" stamp is on the Briefing page (`01`).

Fix: remove the second copy in each case. **Impact M / Effort S**

### C. Payoff moments, motion and juice

`src/feel` already maps events to haptics and sound. The visual side of those moments is thin.

**C1. The breakthrough beat is underwhelming.** On the right present you get a strikethrough on the line, a small
burgundy banner "Hikâyesi çatladı · Sakin → Tedirgin" at the bottom, and a 180 ms cross-fade to the next expression.

* Why: this is the game's signature moment, its "Objection!", and it lands like a toast.
* Evidence: `22-interview-break-moment-tr.jpg`, `23-interview-after-break-tr.jpg`.
* Fix: a 700–900 ms beat.
  1. The presented card flies from the sheet and slams onto the portrait (scale 1.25→1 with a drop shadow).
  2. A 4 px horizontal shake of the print.
  3. A burgundy ink stamp "ÇATLADI / CRACKED" rotates in over the print.
  4. The composure meter loses its segment with a red flash.
  5. The new expression cross-fades in *after* the stamp (stage change ~350 ms instead of 180).
  * Files: `src/features/interview/InterviewScreen.tsx`, `SuspectHeader.tsx`, `src/art/components.tsx` (`PortraitPrint`).
* **Impact H / Effort M**

**C2. The present sheet hides the suspect.** Presenting opens a full-screen findings list, so the face you are about
to break is gone.

* Evidence: `21-interview-present-sheet-tr.jpg`.
* Fix: use a ~65 % sheet so the portrait (small) stays visible above it. Show findings as cards with an evidence
  thumbnail, and lift the selected card. File: `src/features/interview/Sheets.tsx`.
* **Impact M / Effort M**

**C3. A finding is nearly silent.** Tapping a close-up detail adds a row under "BURADA BULUNANLAR" and changes the
notebook badge from 1 to 2.

* Evidence: `06-closeup-tr.jpg` → `07-closeup-detail-pending-tr.jpg`.
* Fix: the detail's glint pulses, a small index card with the evidence thumbnail flies to the notebook button, and
  the badge bumps. The first finding of a case gets a "+1 BULGU" ink stamp. File: `src/features/scene/CloseUp.tsx`.
* **Impact M / Effort S–M**

**C4. The verdict is not a reward moment.** The three stars are three list rows with a small ★ icon each.

* Evidence: `40-verdict-tr.jpg`.
* Fix:
  * A large three-star row that pops in one at a time (Truth, Proof, Clock), each with its sound.
  * Under it, a rank-progress bar ("Komiser rütbesine 1 yıldız").
  * A shareable "case closed" card (cover + stars + time).
  * Keep the explanatory rows below, collapsed. File: `src/features/finale/FinaleScreen.tsx` (verdict beat).
* **Impact H / Effort M**

**C5. A won round barely registers.** It is a small green "TUTTU" stamp in the caption panel, and the portrait change
is hidden by the panel (see D1).

* Evidence: `36-finale-reaction-tr.jpg`.
* Fix: the stamp goes over the face, the print does a short push-in, and the round dots fill with a pulse.
* **Impact M / Effort S**

**C6. Day-turn z-order bug, and a plain transition.** During the day-turn overlay, the "LABORATUVAR SONUCU HAZIR"
toast draws *above* the dimmed overlay. The dial itself is a plain line.

* Evidence: `58-day-turn-anim-a-tr.jpg`.
* Fix: hold toasts while the overlay is up, or render the overlay above the toast host
  (`src/feel/FeelOverlay.tsx`, `src/components/Toasts.tsx`). Use the day's report illustration as the overlay
  backdrop, going from dusk tint to dawn tint.
* **Impact M / Effort S**

### D. How the painted art is used

**D1. The finale hides its best art.** This is the strongest use of the four-stage set, and the layout undercuts it:

* The portrait ends in a **hard horizontal edge** at about 500 pt, with no fade.
* The caption panel starts at `min(h·0.36, w·0.62)` ≈ 233 pt, so it covers the **mouth, chin and the "breaking" tell
  gesture**. Ada's palm-out "stop" is behind text in `39`/`40`.
* Below the panel there are about 240 pt of empty charcoal.

* Evidence: `32-finale-confirm-tr.jpg`, `34-finale-round-tr.jpg`, `37-finale-round4-tr.jpg`, `39-finale-confession2-tr.jpg`, `40-verdict-tr.jpg`.
* Fix:
  * Add a bottom fade over the last 30 % of the print (`react-native-svg` `LinearGradient` is already a dependency,
    used in `SceneArt.tsx`).
  * Start the panel below the face: `faceCentre.y + ~0.22·h`, so the mouth stays visible.
  * Let the empty area at the bottom absorb the panel.
  * On `breaking`/confession, anchor lower (`anchorY ≈ 0.45`) so the gesture is in frame.
  * File: `src/features/finale/FinaleScreen.tsx:196–230` (`Backdrop`, `Beat`).
* **Impact H / Effort S**

**D2. Choosing the accused is a settings row.** The "Kim yaptı?" choice is two list rows with 46 px face crops over a
dimmed poster.

* Evidence: `31-finale-choose-tr.jpg`.
* Fix: a **lineup**. Show the composed portraits as tall cards: 2-up for 2–3 suspects, a 2×2 grid for 4, with name
  plates. Tapping a card pushes it in to the existing hold-to-charge screen. File: `FinaleScreen.tsx` (choose beat).
* **Impact H / Effort M**

**D3. Evidence art sits as a lighter square on the index card.** In the document view, the evidence drawing's
off-white background is lighter than the paper texture, so a rectangle is visible.

* Evidence: `11-document-tr.jpg`.
* Fix: inside the index card, put the image on a plain `paper` fill (no texture under it). Or, in the pipeline, key
  the paper background to alpha (`npm run art` step) and keep the texture.
* **Impact M / Effort S**

**D4. Scene plates fight the portrait screen.** At the minimum zoom the 1000:820 plate leaves about 45 % of the canvas
as pure black. At the default zoom you see only part of the room.

* Evidence: `52-kessler-workshop-zoomedout-tr.jpg`, `51-kessler-workshop-scene-tr.jpg`, `04-scene-tr.jpg`.
* Fix:
  * Fill the letterbox with a blurred, darkened copy of the plate or the wall texture (cheap).
  * Open each room framed on its key half.
  * For future cases, commission plates at 1000×1300 (portrait). The layout guide method in ART_BIBLE §6 works at any
    aspect.
* **Impact M / Effort M**

**D5. The notebook looks like a database.** Findings are dark rows with mono metadata. Evidence is a list with 52 px
thumbnails, although every item has a 768² drawing.

* Evidence: `09-notebook-tr.jpg`, `10-notebook-evidence-tr.jpg`, `88-notebook-en-430x932.jpg`.
* Fix:
  * Evidence as a 2-column grid of index cards with large art and a typed code ("T-02").
  * Findings as paper strips (`Paper` with tighter padding) grouped under folder-tab headers. This is ART_BIBLE §7's
    own recommendation, which is not yet applied here.
  * File: `src/features/notebook/Notebook.tsx`.
* **Impact M / Effort M**

**D6. The debrief is a text wall.** "What really happened" is the payoff of the case, but it is three paragraphs with
"DEVAMI" truncations and a checklist.

* Evidence: `41-debrief-tr.jpg`.
* Fix: 2–3 illustrated reconstruction panels per case (wishlist #5), the text under each, and no truncation.
* **Impact M / Effort M (art)**

**D7. The interview portrait loads into a blank box.** For 1–4 s (dev web) the hero box is empty charcoal.

* Evidence: the first `16-interview-tr` capture (see note in the file list); `04-scene-tr` loading state.
* Fix: show the 192 px `faces/` thumbnail scaled and blurred straight away, then cross-fade to the full print. File:
  `src/art/components.tsx` (`PortraitPrint`).
* **Impact M / Effort S**

**D8. The case detail does not show the suspects.** It says "4 ŞÜPHELİ" but shows no faces.

* Evidence: `46-case-detail-tr.jpg`.
* Fix: add a row of the four composed face crops under the cover. The art exists, and faces sell a case.
* **Impact M / Effort S**

### E. Typography, colour, contrast and touch

**E1. `textFaint` fails AA for small text.** `#6F7472` measures **3.92:1 on bg** and **3.49:1 on surface**. It is
used for every 11 pt mono eyebrow, cost hints and the "ÜÇ HAMLE" helper box (which is even dimmer). `burgundyBright`
on bg measures 3.9:1.

* Evidence: `16-interview-tr.jpg`, `13-deductions-tr.jpg`.
* Fix: `textFaint` → about `#8A8F8C` (≥ 4.6:1). Keep the dimmer value only for decoration. File: `src/theme/tokens.ts`.
* **Impact M / Effort S**

**E2. Too much tracked uppercase mono.** Two-line hints such as "MASADA 2 İDDİA · SORGULAMAK İÇİN ALTI ÇİZİLİ BİR SÖZE
DOKUN" (`18`) and "★ Kanıt yıldızı: 1 çıkarımdan 0 tamam (1 soru var)" (`13`) are set in letter-spaced mono caps.
Turkish capitals (İ with its dot, Ş, Ğ) at letterSpacing 1.6 read slowly.

* Fix: keep mono caps for labels of three words or fewer. Set sentences in sentence-case Plex Sans 13.
* **Impact M / Effort S**

**E3. Button and state language is ambiguous.**

* With nothing selected, the scene dock "Yakın plan · 20 dk" looks like a text input (`04`).
* The "STANDART KADRO" chip looks like a disabled button (`43`).
* "1. günü kapat" uses the danger style while every other commit is primary (`56`).
* The disabled "Dosyala" in dark burgundy reads as almost enabled (`14`).
* The interview has two unlabelled icon buttons (notebook / notes) beside the main CTA (`16`).

* Fix: define four states in `src/components/ui.tsx` (`Button` + a new `Chip`): primary, secondary, disabled (grey,
  40 %), and an info chip that has no border box. Label icon buttons, or add a long-press tooltip.
* **Impact M / Effort S**

**E4. Composure labels contradict each other.** The header subline shows the line's tone ("temkinli", "guarded",
"endişeli") right next to the composure meter label ("Sakin", "Composed").

* Evidence: `20-interview-ada-tr.jpg`, `76-interview-ada-en.jpg`, `80-interview-en-360x640.jpg`.
* Fix: drop the tone from the subline. It is already the eyebrow on each line. File:
  `src/features/interview/SuspectHeader.tsx`.
* **Impact M / Effort S**

**E5. Turkish leaks and typos.**

* The TR paywall shows "≈ $3.75 / month" (`63-premium-tr.jpg`).
* The TR dossier name field shows "Investigator" (`63-hq-dossier-tr.jpg`, bottom).
* Reasoning summaries end in a double full stop: "eski katman yok..", "damgasını bulmuş.." (`53-kessler-deductions-tr.jpg`).

* **Impact M / Effort S**

**E6. Small touch targets** (measured from the DOM at 375):

| Control | Size |
|---|---|
| Deduction blank clear "×" | 20×20 |
| Coach "✕" | 16×20 |
| Blank tap areas KİM/SAAT/KANIT | 23–38 × 22 |

* Fix: ≥ 44×44 hit boxes, using hitSlop or padding. Files: `src/features/deduction/kit.tsx`, `Coach.tsx`.
* **Impact M / Effort S**

**E7. Turkish truncation.**

* People availability on the map: "Şu an · 13.00'e kadar atölyede, sonra ev…" and "Öğlene kadar mesl…".
* Place descriptions are clipped at 2 lines everywhere.
* The 360 interview subline: "Conservator, Hallstedt Maritime Mu…".

* Evidence: `50-kessler-map-start-tr-lower.jpg`, `80-interview-en-360x640.jpg`.
* Fix: allow 2–3 lines for availability. On cards, show a short location tag instead of the full description.
* **Impact L / Effort S**

### F. Paywall, HQ and other screens

**F1. The paywall sells nothing visible.** It has no product art: only the icon, a headline and three checkmarks. The
Plus case (*Kül ve Sır*) has a finished cover that is not used. At 360×640 the plans and the CTA are below the fold.

* Evidence: `63-premium-tr.jpg`, `86-paywall-en-360x640.jpg`.
* Fix: make the *Kül ve Sır* cover the hero with a "PLUS" stamp, add a strip of Plus covers (and "coming" silhouettes),
  put the plan cards above the fold, and shorten the copy. File: `app/premium.tsx`.
* **Impact H / Effort S**

**F2. The HQ is clean but generic.**

* The co-op room-code input sits as high as the main case.
* "Daimi emirler" is a block of text.
* The rank exists only as a word, with no insignia or progress.

* Evidence: `43-hq-tr.jpg`, `44-hq-tr-lower.jpg`, `72-hq-en.jpg`.
* Fix:
  * Use the desk illustration (wishlist #3) as the HQ header.
  * Add a rank insignia and a progress bar to the next rank (wishlist #6).
  * Move co-op to a secondary "Investigate with friends" row.
  * Put the standing orders behind a "Rules" link.
* **Impact M / Effort M**

**F3. The case list is fine.** Each cover is a 3:4 thumbnail. The tag row is noisy: five outlined tags on the
tutorial. Locked Plus is only a lock glyph plus a gold tag.

* Evidence: `45-cases-tr.jpg`, `89-cases-en-430x932.jpg`.
* Fix: show at most 3 tags. Give the Plus card a gold hairline and a "PLUS" corner stamp on the cover.
* **Impact L / Effort S**

**F4. Error and loading states are bare.** The error state is a centred title and two buttons, with no art. Loading
is a spinner.

* Evidence: `77-error-state-en.jpg`.
* Fix: a lamp-flicker loader. An error card in-world ("The file is with the archive. Try again.").
* **Impact L / Effort S**

**F5. Co-op room.** Members have no avatars (a green dot only), and "Masaya geç" is cut off at the bottom: it is not
a pinned footer.

* Evidence: `65-coop-room-tr.jpg`.
* Fix: pin the footer, and give members detective badge avatars (wishlist #6 set).
* **Impact L / Effort S**

### What already works (keep it)

* **Interview header.** The portrait as hero, the composure meter, the patience dots and the tap-to-fold behaviour.
  It holds at 360×640 and 430×932 (`80`, `81`).
* **Close-ups.** The full-width painted card with the torch in frame, glints on paint and the UV variant (`06`, `08`).
* **The deduction sentence card.** Paper, dashed blanks, face chips, and the DOĞRULANDI stamp (`14`, `28`).
* **Covers and the case hero.** The title over the empty top 30 % works very well (`46`, `72`).
* **The day report illustration and the paper night card** (`59`, `61`).
* **Consistent tokens and copy tone.** The game never looks like an "AI app".

---

## Art wishlist

Ranked by how much each piece raises perceived quality per image. Every prompt follows ART_BIBLE §6. **Append the
STYLE block below to every prompt.** Generate in Flow with Nano Banana 2.1 (image mode). The usual checks apply:
reject readable words, burgundy "spatter" dots, glossy faces.

```
STYLE: hand-drawn ink and watercolour wash illustration, European graphic novel and vintage crime-poster feeling; confident brush-and-nib ink line with varied weight, loose transparent watercolour washes, visible cold-press paper grain, a thin off-white paper border around the picture. Strictly limited palette: graphite and charcoal greys, off-white paper, restrained burgundy accents, muted sage forensic green, a single warm amber light. Characterful drawn face with real asymmetry and age, not a glossy AI face, not photorealistic, not a 3D render. No text, no letters, no captions, no signature, no watermark.
```

### 1. Title key art: "Hallstedt at night" (title screen, splash backdrop, store feature graphic)

* Sizes: 1290×2796 portrait (title / store screenshot 1). A 16:9 crop gives the feature graphic.
* The top 35 % stays empty for the wordmark.

```
Vertical key art for a detective game title screen, tall portrait frame. A northern harbour town at 2 a.m. seen from a cobbled lane above the docks: wet stones, iron railings, gabled brick warehouses, a crane and a moored ship as dark shapes, thin sea mist. In the lower third a lone detective in a long dark coat stands with their back to us, holding a lit torch whose warm amber beam cuts across the wet cobbles towards a single lit doorway. One burgundy accent only: the detective's scarf. The top 35% of the frame is an empty charcoal night sky with faint mist, left clear for a title. Quiet, adult, lamp-lit, restrained; no blood, no weapon. {STYLE}
```

### 2. Illustrated Hallstedt city map (Map tab)

* Size: 1080×1440, 3:4. A pin layer is drawn in code.
* Make one base map, then keep each case's places as separate vignette crops (or inpaint a building per case).

```
Illustrated overhead city map of a small northern European harbour town for a detective game, drawn like a hand-inked 1950s tourist map seen from above at a slight angle: a curving harbour with docks and moored ships at the bottom, a grid of narrow cobbled streets, a canal, a small park, a police station with a lamp over its door, a maritime museum, a row of craft workshops, a block of flats around a courtyard, a bank, a pawnshop, a pottery yard with kilns. Buildings are small drawn vignettes with roofs and chimneys, streets in pale paper, water in muted sage-grey wash. Night palette, everything quiet, one warm amber window per district. Empty margins at the edges, no compass text, no street names, no labels, no numbers. {STYLE}
```

### 3. The detective's desk (HQ header and backdrop)

* Size: 1290×1200, 4:3-ish. The top 25 % stays dark for the name and rank.

```
Atmospheric illustration of a detective's desk at a police station at night, seen from slightly above. A green-shaded banker's lamp throws a single warm amber pool onto a worn wooden desk: an open manila case folder with clipped photographs (blank, no faces readable), a ring-stained coffee mug, a fountain pen, a magnifying glass, a small brass desk clock, a rubber stamp and a red-burgundy ink pad as the only burgundy object. Around the pool, darkness falls to charcoal; a rain-streaked window with harbour lights at the top edge. The top quarter of the frame is dark and empty. No people, no readable text, no letters, no numbers, no labels. {STYLE}
```

### 4. The prosecutor (a recurring character for the finale intro and the "see the prosecutor" banner)

* Interrogation portrait scaffold, 720×960. Use the Flow edit chain to make one extra *approving* expression for
  verdicts.

```
Single interrogation portrait, tight chest-up framing: the head fills the upper half of the frame and the shoulders are cut by the bottom edge; three-quarter view, the subject looking slightly off-camera, lit by a single warm amber hanging lamp glowing at the top-left corner of the frame, background a dark charcoal and sage-green watercolour wash. The subject: a public prosecutor in her late fifties, grey hair cut short and severe, reading glasses pushed up onto her head, sharp tired eyes with deep crow's feet, thin lips, a dark charcoal suit jacket over a high-collared white blouse, a small burgundy enamel pin on the lapel; impatient, exacting, fair. Expression: composed, sceptical, waiting. {STYLE}
```

### 5. Debrief reconstruction panels (2–3 per case)

* Size: 1080×784 (the day-report size). Example for *First Watch* panel 2.

```
Atmospheric illustration for a detective game's case reconstruction, wide frame, a single moment shown like a panel from a graphic novel. Scene: a dim maritime museum gallery at 1:15 a.m.; a woman conservator in a dark cardigan, seen from behind and in partial silhouette so her face is not shown, lifts a brass ship's chronometer out of an open glass display case with careful gloved hands; a folded canvas bag lies open on the floor at her feet; through the far doorway a guard's desk lamp glows. Lighting: a single warm amber light source from the doorway, everything else falling into charcoal and sage shadow. Quiet, tense, no violence. No readable text, no letters, no numbers, no signs, no labels. {STYLE}
```

The same scaffold covers Kessler (Clara at the back door at 23:04, the ladder moved after the fall) and *Ash and
Glaze*. Keep the rule: the body is never shown.

### 6. Rank insignia set (5) + case-closed medal

* Size: 512² each, on paper. They are used in HQ, the dossier, the verdict and co-op avatars.

```
Evidence object illustration for a detective game notebook: a single object, centred, seen from slightly above, isolated on a plain flat warm off-white paper background with a soft grey shadow beneath, nothing else in frame. Object: an embroidered police rank shoulder patch, shield-shaped, dark charcoal wool with {N} small brass stars stitched in a row above a sage-green laurel, a thin burgundy border thread; slightly worn edges. No readable text, no letters, no numbers, no logos. {STYLE}
```

Make N = 0, 1, 2, 3, plus a version with a brass crown (the top rank). For the medal: "a brass police commendation
medal on a short burgundy ribbon, an engraved lamp motif, no text".

### 7. App icon variant (character-forward, for A/B testing)

* 1024², full-bleed, with the focal point inside a central circle.

```
Square app icon illustration, full-bleed, bold and readable at small sizes: the face of a weathered detective in three-quarter view, only the left half of the face lit by a single warm amber torch beam from below-left, the rest falling into charcoal; one sharp eye looking straight at the viewer, a raised coat collar, a small burgundy reflection in the iris. Simple strong shapes, high value contrast, no background detail. Thick confident ink line. No text, no letters, no border. {STYLE}
```

### 8. Wordmark plate (the *drawn* logo, optional)

Prefer setting the type in code. If you want it hand-inked:

```
A single word logo drawn in ink on off-white paper, the word "INDICIA" in tall, elegant serif capitals with wide spacing, slightly uneven hand-inked edges like a vintage crime-poster title, the dot of the letter I replaced by a small burgundy fingerprint; centred, nothing else in frame, flat paper background, no other text.
```

Nano Banana garbles letters about one time in two. Generate 6 and pick, or trace the best one to SVG.

### 9. UI texture kit (makes the "paper/desk" chrome feel physical)

* Size: 1024², tileable-ish, very low contrast. Make one image per item:
  * a manila folder tab strip
  * a torn paper edge (horizontal)
  * an index card with faint ruled lines (blank)
  * a cork board
  * a red string knot
  * a set of 3 empty rubber-stamp frames (rectangle / round / oval) in burgundy ink

```
Flat texture for a game interface, seen straight on, evenly lit, very low contrast so text can sit on it: {ITEM}. Muted colours, visible paper grain, no shadows at the edges, no text, no letters, no numbers, no logos, no watermark. {STYLE}
```

### 10. Place vignettes for the map cards (cheap alternative to #2 for each case)

* Size: 1080×608 (16:9), one per place, as an exterior/establishing view.

```
Atmospheric illustration for a detective game location card, wide 16:9 frame, quiet and still, no people. Scene: the street front of {PLACE: e.g. "a narrow violin-maker's workshop on a cobbled street, a hanging wooden sign shaped like a violin with no lettering, a tall north-light window, a heavy green door"} at night in a northern harbour town. Lighting: a single warm amber light source, everything else falling into charcoal and sage shadow. No readable text, no letters, no numbers, no signs, no labels. {STYLE}
```

---

## Ranked top 10 actions (impact ÷ effort)

| # | Action | Files | Impact / Effort |
|---|---|---|---|
| 1 | **Fix the finale art:** bottom fade on the portrait, caption panel below the face, show the breaking gesture, no dead band | `src/features/finale/FinaleScreen.tsx` (`Backdrop`, `Beat`) | H / S |
| 2 | **Cold open:** dark web background, title screen with key art (#1) and wordmark, staged briefing (cover → reporter → objectives), clock rules moved into coach marks | `app/+html.tsx` / `app.json`, `app/onboarding.tsx`, `briefing.tsx` | H / M |
| 3 | **Night fork as its own decision step**, with the footer CTA gated until a choice | `app/desk/[sessionId]/report.tsx`, `src/features/night` | H / S |
| 4 | **Desk chrome diet:** anchored, auto-dismissing coach marks; star deadline folded into the strip; strip collapses on scroll | `Coach.tsx`, `(tabs)/_layout.tsx`, `TopStrip.tsx` | H / M |
| 5 | **Paywall with product:** Plus cover hero, plans above the fold at 640 px, TR "/month" fix | `app/premium.tsx`, `src/i18n/tr.ts` | H / S |
| 6 | **Juice pack:** breakthrough (card slam, shake, CRACKED stamp, delayed expression swap), finding fly-to-notebook, sequential 3-star verdict with rank bar, won-round stamp on the face, day-turn toast z-order | `InterviewScreen.tsx`, `SuspectHeader.tsx`, `CloseUp.tsx`, `FinaleScreen.tsx`, `FeelOverlay.tsx`, `Toasts.tsx` | H / M |
| 7 | **Accusation lineup:** big portrait cards instead of list rows | `FinaleScreen.tsx` (choose) | H / M |
| 8 | **Map tab with pictures:** plate thumbnails on place cards now, desk utilities into their own segment; illustrated city map (#2) later | `app/desk/[sessionId]/(tabs)/index.tsx`, art pipeline thumbnails | H / M |
| 9 | **Type, contrast and state pass:** `textFaint` ≥ 4.6:1, mono caps only for short labels, four clear button states, 44 pt hit boxes, composure subline fix, remove duplicates (B4), TR leaks / double periods | `tokens.ts`, `ui.tsx`, `deduction/kit.tsx`, `SuspectHeader.tsx`, i18n, content | M / S |
| 10 | **Notebook and evidence as physical cards:** evidence grid with large art, findings on paper strips, no visible square behind evidence art, blurred face placeholder while portraits load, suspects row on case detail | `Notebook.tsx`, `src/art/components.tsx`, `app/case/[caseId].tsx` | M / M |

Art to commission first, in order: **#1 key art**, **#3 desk**, **#4 prosecutor**, **#6 rank insignia**, **#2 city
map** (or **#10** vignettes), then **#5 debrief panels** per case.

---

### Notes on method and limits

* This was the web dev build, not a device. I could not judge real touch feel, haptics, Reanimated smoothness or
  font rendering on iOS/Android. Route chunks load slowly in dev Metro (tens of seconds), which is not representative
  of production.
* `16-interview-tr.jpg` in the folder is the second capture, with the portrait loaded. The blank-box state (D7) was
  seen on the first capture, which was overwritten. It also shows as a full blank spinner screen when a route chunk
  loads.
* One API request failed with `EPERM rename …sessions/<id>.json.tmp` (Windows file-store race under concurrent
  requests, dev file store only). It produced the error state in `77-error-state-en.jpg`. A reload recovered.
  Flagging it for the engineering reviewer.
* All my processes were stopped at the end: API 8822, web 8832, headless Chrome on CDP 9822 (profile
  `C:\temp\indicia-uirev\chrome`), my driver on 9923. My tools and data live in `C:\temp\indicia-uirev\` (outside
  the repo).
