# Art spec — "Nothing Was Stolen" / "Hiçbir Şey Çalınmadı" (`meteorite-gallery`)

For stream A (Google Flow, Nano Banana 2.1, image mode). Nothing below exists yet; every lookup falls back today:
monogram portraits, code-drawn plans (from `server/cases/meteorite/places.ts`), generic document and lab drawings
(`src/art/index.ts` maps every item and lab job of this case to one; three physical items map to the close-up of the
spot they were found at), and typographic day reports. I did **not** touch `assets/art/manifest.json`: add the entries
when the files exist and run `npm run art` (it regenerates `src/art/registry.ts`).

Scaffolds: `docs/ART_BIBLE.md` §6 and §8, verbatim. Append the **STYLE** block at the end of this file to every prompt
(`{STYLE}` below). Portraits = "Portrait (composed)" scaffold, then the expression-edit chain. Plates = the room-plate
scaffold with the colour-block layout guide described per room below. Close-ups, evidence, reports, nights = the
scaffolds in §6 and §8.

Case rules for the art:
* **The body is never shown.** In the dry store there is yellow police tape on the concrete between the cabinets and a
  clipboard; nothing else. No blood anywhere, no face in distress, no gas, no fog.
* Late November, Hallstedt: wet, dark by four, sodium and amber light on a black quay. Inside the museum: dim gallery
  lamps, the cold white of a basement store, green-shaded desk lamps upstairs.
* One amber light per image; at most one burgundy object (suggested ones are named per image).
* The iron meteorites are the heroes of the props: polished slices with a fine silver criss-cross lattice
  (Widmanstätten pattern) on dark steel, sitting on grey foam or black velvet. Draw them as real objects, never glowing.
* The central clue is a small white painted number on the edge of one slice. Close-ups and plates must **not** show a
  readable number (the clue lives in the photo log text). Keep every label, card and screen an illegible scribble.
* No UV traces in this case. The one hidden trace (`z-mt-held`, a palm on the outside of the store door) is found with
  the **powder**, which uses the plain plate: **no `-uv` layers are needed**.

## Keys and sizes

| Kind | Key (registry) | File (under `assets/art/`) | Size |
|---|---|---|---|
| Cover | `meteorite-gallery` | `covers/meteorite.webp` | 900×1200 (3:4) |
| Portrait × 4 stages | `simon`, `nora`, `astrid`, `konrad` | `portraits/<id>/{composed,uneasy,strained,breaking}.webp` | 720×960 |
| Face crops (from the portraits, not generated) | same ids | `faces/<id>/{composed,uneasy,strained,breaking}.webp` | 192×192 |
| Witness portrait | `p-vera`, `p-bjork` | `portraits/<id>/portrait.webp` + `faces/<id>/portrait.webp` | 720×960 / 192² |
| Witness portrait (**reuse**) | `p-nils` | point `witnessPortraits["p-nils"]` at the existing `portraits/nils/composed.webp` (+ `faces/nils/composed.webp`) | — |
| Scene plate | `meteorite/gallery`, `meteorite/store`, `meteorite/office`, `meteorite/quay`, `meteorite/workshop` | `scenes/meteorite/<room>.webp` | 2000×1640 |
| Close-up (by zone id) | 30 zones, listed below | `closeups/meteorite/<zone id>.webp` | 1024² |
| Evidence object | `ev-mt-key`, `ev-mt-slice`, `ev-mt-oldcard`, `ev-mt-vancam` | `evidence/meteorite/<id>.webp` | 768² |
| Day report | `meteorite/1`, `meteorite/2` | `reports/meteorite-day<n>.webp` | 1080×784 |
| Night event | `meteorite/n1-mt-nils`, `meteorite/n1-mt-warrant`, `meteorite/n1-mt-simon`, `meteorite/n-mt-day1` | `nights/meteorite/<night id>.webp` | 1080×784 |

When the faces exist, add their measured face centres to `FACE` in `src/art/index.ts` (default 0.55, 0.32).

## Cover — `covers/meteorite.webp` (900×1200)

```
Vertical crime-poster key art for a detective game case cover, 3:4. A long dark museum gallery of glass display cases on iron legs, seen from the far end; every case lid stands open, each case lit by its own small lamp, and inside every case the dark polished slices of iron meteorites are still in their places, untouched. In the foreground, alone on a black velvet stand, one palm-sized slice of etched iron with a fine silver lattice catches the single amber light. On the stone floor beside the stand, a small brass key on a ring with a blank plastic tag. One burgundy accent only: the velvet of the foreground stand. The top 30% of the frame is empty dark gallery ceiling and shadow, left clear for a title. Quiet, adult, lamp-lit, restrained; no people, no body, no blood. {STYLE}
```

## Portraits — WHO descriptions (reuse verbatim for all four stages)

Scaffold: "Portrait (composed)" from ART_BIBLE §6 with `{WHO}` below, then the edit chain composed → uneasy → strained →
breaking. Breaking gets the tell gesture named here (it matches the case text).

* **simon** — "a 46-year-old Scandinavian museum curator, slim, neat, receding light-brown hair cut short, round
  steel-rimmed glasses, clean-shaven, a grey cardigan over a pale blue shirt and a narrow dark tie, a brass hand lens
  hanging on a thin green cord round his neck; gentle, precise, a teacher's patient face". Burgundy: none (keep him grey
  and blue). Tell gesture (*breaking*): **taking the hand lens off over his head, holding it in both hands**.
* **nora** — "a 26-year-old woman photographer, dark hair in a messy bun with a pencil through it, a thin silver nose
  ring, an oversized black denim jacket over a striped top, a camera strap across her chest, a lens cap held between
  her fingers; quick, wry, scared underneath". Burgundy: her knitted scarf. Tell gesture: **the lens cap pressed against
  her lips**.
* **astrid** — "a 33-year-old primary school teacher, Vera's daughter, straight fair hair tucked behind her ears, no
  make-up, red-rimmed eyes, a camel wool coat buttoned to the throat, a child's small mitten sticking out of the pocket;
  warm, brittle, ashamed". Burgundy: none. Tell gesture: **her hand pressed flat over her mouth, the thumbnail dug into
  the other palm**.
* **konrad** — "a 58-year-old meteorite dealer, heavy-set, a trimmed grey beard, a tweed flat cap, a quilted gilet over a
  checked shirt, a jeweller's loupe on a chain at his waistcoat, an unlit thin cigarillo between two fingers; genial,
  shrewd, a salesman's smile". Burgundy: none (the cigarillo band may be a dull red). Tell gesture: **the cigarillo
  snapped in half between his fingers**.
* Witnesses (single neutral portrait, same scaffold):
  * **p-vera** (the victim, as she was; used for her card only) — "a 61-year-old woman scientist, short iron-grey hair, a
    sharp intelligent face with deep laugh lines, half-moon reading glasses pushed up on her head, a dark green cardigan,
    a brass hand lens on a green cord; dry, amused, looking straight at a stone she is holding up to the light".
    Expression: alive, interested. No sadness, no injury.
  * **p-bjork** — "a 63-year-old museum director, tall and stooped, untidy white hair, a crumpled navy suit, a phone in
    one hand and a folded newspaper under his arm; tired, hopeful".
  * **p-nils** — **do not generate**: reuse First Watch's Nils (`portraits/nils/composed.webp`). He is the same man in the
    same job: night guard on Ostkai, the logbook, the thermos.

## Scene plates (top-down; object positions = the zone rectangles in `scenes.ts`, canvas 1000×820)

Room-plate scaffold, `{ROOM}` as below. Each plate is generated from a **colour-block layout guide**: a flat 1000×820
image, background mid-grey (#808080) for floor, walls as black 8 px lines along the plan's `wall` segments, and one flat
colour per object kind, the rectangles exactly as listed (fractions of width/height). The lead turns these rectangles
into the guide image and has Flow redraw it. Colour key used in every room: **cyan** #00B7EB furniture and cases,
**orange** #F28C28 doors and gates, **green** #3CB371 the clue spot of the room, **magenta** #D33682 machines and
panels, **yellow** #F4D03F paper and boards, **blue** #2E5CB8 water or windows, **brown** #8B5A2B vehicles.

### `meteorite/gallery` — the meteorite gallery

Layout guide blocks:

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Two rows of seven glass cases | cyan | 0.30, 0.30, 0.40, 0.30 | `z-mt-cases` |
| Case 14 (last case, by the fire door) | green | 0.72, 0.40, 0.10, 0.14 | `z-mt-case14` |
| Fire door (right wall) | orange | 0.86, 0.40, 0.08, 0.16 | `z-mt-firedoor` |
| Alarm panel + ceiling sensor (top-left corner) | magenta | 0.06, 0.08, 0.08, 0.08 | `z-mt-sensor` |
| New single case by the entrance | green | 0.40, 0.70, 0.20, 0.14 | `z-mt-brunnsvik` |
| Entrance with an easel notice | yellow | 0.06, 0.74, 0.18, 0.14 | `z-mt-notice` |
| Entrance door (left wall, at y 0.80) | orange | 0.02, 0.76, 0.04, 0.08 | — |

`{ROOM}`: "a long dim museum gallery of iron meteorites: two rows of seven glass display cases on slender iron legs in the
middle of the room, each case with its own small brass lamp and dark polished iron slices on black velvet inside; one
more case on its own near the right wall; a steel fire door in the right wall with yellow police tape across it; a
small alarm panel in the top-left corner; near the bottom, a single new glass case on a pedestal with a palm-sized
etched iron slice lit from above; at the bottom-left the entrance with an easel holding a printed notice; worn oak
parquet floor". Burgundy: the velvet inside the new case. **Reference image:** attach First Watch's gallery plate
(`scenes/first-watch/gallery.webp`) as a second image for the look of an Ostkai museum interior (same city, same era of
building); the layout comes only from the guide.

### `meteorite/store` — basement: the iron dry store

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Dry store room (walls) | — | 0.06, 0.06, 0.60, 0.34 | — |
| Drawer cabinet 6 | cyan | 0.10, 0.10, 0.14, 0.12 | `z-mt-drawer6` |
| Drawer cabinet 9 | cyan | 0.30, 0.10, 0.14, 0.12 | `z-mt-drawer9` |
| Banks of drawers 1–12 | cyan | 0.10, 0.26, 0.34, 0.10 | `z-mt-cabinets` |
| Floor where she lay (tape) | green | 0.48, 0.16, 0.14, 0.18 | `z-mt-floor` |
| Store door (in the room's bottom wall) | orange | 0.30, 0.36, 0.12, 0.10 | `z-mt-storedoor` |
| Purge panel on the corridor wall | magenta | 0.44, 0.42, 0.08, 0.08 | `z-mt-panel` |
| Fuse board, plant room | magenta | 0.70, 0.10, 0.10, 0.12 | `z-mt-fusebox` |
| Corridor (grey linoleum) | light grey #B0B0B0 | 0.06, 0.42, 0.90, 0.18 | — |
| Loading bay double door (right wall) | orange | 0.82, 0.44, 0.12, 0.18 | `z-mt-bay` |
| Stairs up (bottom-left) | yellow | 0.06, 0.74, 0.14, 0.14 | — |

The hidden powder zone `z-mt-held` (circle at 0.36, 0.49, r 0.035) is the corridor face of the store door: nothing to
draw there, the plain door is enough.

`{ROOM}`: "a low museum basement seen from above: at the top, a cold white-lit store room full of grey steel drawer
cabinets for iron meteorites, two cabinets with a drawer pulled out showing grey foam trays, and between the cabinets on
the concrete floor a rough outline of yellow police tape and a clipboard (no body); a heavy insulated door in the store's
bottom wall, standing open; outside it in the corridor a grey wall panel with a big green button; a small plant room
top-right with a fuse board; a long grey linoleum corridor across the middle leading right to a double loading-bay door
with a trolley and crates; stairs going up at the bottom-left". Burgundy: none (keep it cold); the amber light is the
lamp over the store door.

### `meteorite/office` — the offices, first floor

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Keeper's office (walls) | — | 0.04, 0.06, 0.44, 0.40 | — |
| Vera's oak desk | cyan | 0.06, 0.08, 0.24, 0.16 | `z-mt-veradesk` |
| Her computer screen | magenta | 0.32, 0.08, 0.14, 0.12 | `z-mt-pc` |
| Desk phone on a side table | magenta | 0.06, 0.28, 0.12, 0.10 | `z-mt-phone` |
| Photo printer on a filing cabinet | magenta | 0.32, 0.30, 0.12, 0.12 | `z-mt-printer` |
| Window on the quay | blue | 0.20, 0.40, 0.16, 0.05 | `z-mt-window` |
| Director's office | cyan | 0.56, 0.08, 0.36, 0.30 | `z-mt-director` |
| Staff cork board in the corridor | yellow | 0.50, 0.48, 0.20, 0.06 | `z-mt-staffwall` |
| Open-plan collections office, recount desk | cyan | 0.10, 0.62, 0.30, 0.22 | `z-mt-simondesk` |
| Doors | orange | (0.26, 0.46) and (0.74, 0.40), 0.06 wide | — |

`{ROOM}`: "the first floor of an old museum seen from above: top-left, a keeper's study with a tidy oak desk under a
green-shaded lamp, an open notebook and a hand lens, a computer, a phone on a side table and a photo printer on a filing
cabinet, a tall window along the bottom wall of the study; top-right, a cluttered director's office with papers, a cork
board and a bottle of champagne with a ribbon; a corridor across the middle with a cork notice board; bottom, an
open-plan collections office with a long recount table of grey trays, a scale and a camera stand, and at its end a
desk with an umbrella stand holding one green-and-white striped umbrella". Burgundy: the champagne ribbon.

### `meteorite/quay` — Ostkai, between the two museums

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Maritime Museum door with the guard's desk inside | yellow | 0.06, 0.10, 0.24, 0.20 | `z-mt-guarddesk` |
| Natural History Museum shop window | blue | 0.36, 0.10, 0.20, 0.14 | `z-mt-shop` |
| Loading bay with ramp and gutter | green | 0.66, 0.40, 0.26, 0.20 | `z-mt-baydoor` |
| The quay (wet stone) | grey #6E6E6E | 0.06, 0.66, 0.88, 0.20 | — |
| Harbour water (below the quay) | blue | 0.00, 0.88, 1.00, 0.12 | — |

`{ROOM}`: "a wet stone quay at night seen from above between two old museum buildings: top-left the lit doorway of a
maritime museum with a guard's desk, a thermos and a logbook just inside; top-centre a museum shop window with a pyramid
of rolled striped umbrellas; right, the loading bay of the other museum, a double door at the top of a short gritty ramp
with a drain gutter along the wall; across the bottom the black harbour water with reflections of lamps". Burgundy:
none; the amber light is the guard's lamp. **Reference image:** First Watch's day-1 report
(`reports/first-watch-day1.webp`, the Maritime Museum on the quay) for the building.

### `meteorite/workshop` — Wiik Meteorites

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Diamond saw bench under a hood | magenta | 0.08, 0.10, 0.30, 0.24 | `z-mt-saw` |
| Desk with the job book | yellow | 0.50, 0.10, 0.20, 0.16 | `z-mt-jobbook` |
| Etching bench and sink | cyan | 0.08, 0.42, 0.30, 0.12 | `z-mt-etch` |
| The van in the yard | brown | 0.50, 0.56, 0.42, 0.30 | `z-mt-van` |
| Shop front (top wall) | blue | 0.40, 0.00, 0.56, 0.06 | — |

`{ROOM}`: "a meteorite dealer's cutting workshop seen from above: a diamond saw under a clear hood with a tray of grey
slurry and shelves of envelopes; a cluttered desk under a lamp with a hard-backed ledger and a cigarillo tin; an etching
bench with a sink, a plastic tray and brown bottles; through a wide door at the bottom-right, a cobbled yard with a white
van seen from above". Burgundy: the cigarillo tin.

## Close-ups (`closeups/meteorite/<zone id>.webp`, 1024², Close-up scaffold)

Subjects below; details sit where `scenes.ts` puts them (x, y on the card). Keep the torch from the upper left.

| Zone | Subject |
|---|---|
| `z-mt-cases` | "a row of glass display cases on iron legs, lids closed, each with a small brass lamp; grey fingerprint powder dusted round a small brass lock (centre, low)" |
| `z-mt-case14` | "inside an old glass museum case: dark iron meteorite slices on stands on black velvet, a thin even grey dust on the velvet with a clean unbroken ring around each stand (centre)" |
| `z-mt-firedoor` | "a steel fire door with police tape across it, its push bar bent outwards; splinters of the wooden frame lying outside on wet stones (centre)" |
| `z-mt-sensor` | "a ceiling motion sensor in a corner above a small grey alarm panel, a printout torn off and hanging from its slot" |
| `z-mt-brunnsvik` | "a single museum case on a pedestal lit from above: a palm-sized slice of etched iron with a fine silver criss-cross lattice in a brass mount that hides its edge; a printed card propped at its foot (lower left, illegible)" — burgundy: the velvet |
| `z-mt-notice` | "a museum gallery entrance: a printed notice on a wooden easel (centre-left, illegible) and a small brass plaque on the door frame (upper right, illegible)" |
| `z-mt-panel` | "a grey wall control panel: a small screen (upper left), a large green button (centre, low), a red button, a round timer dial (upper right), a small log printer underneath" |
| `z-mt-storedoor` | "a heavy insulated store door standing open, a typed notice taped at eye level (upper centre, illegible), a push bar on the inside with fresh scuffs and a smear in the paint beside it (lower left)" |
| `z-mt-held` | "the outside face of a pale grey insulated door dusted with dark fingerprint powder, one large palm print at shoulder height with the fingers pointing up" |
| `z-mt-drawer6` | "a steel drawer pulled out of a cabinet: grey foam trays each holding an etched iron slice and a small card; one tray in the middle row empty, a slice-shaped dent in the foam" |
| `z-mt-drawer9` | "a steel drawer pulled out, its single foam tray empty; an old yellowed catalogue card written in brown copperplate ink lying in the tray (centre, illegible), its corners crisp" |
| `z-mt-cabinets` | "two banks of grey steel drawers, each drawer with a small lock and a label holder; a small screwed-on notice at the end of the bank (right, illegible)" |
| `z-mt-floor` | "a concrete floor between steel cabinets: yellow police tape laid in a rough outline (no body), a clipboard face up with a handwritten list (centre, illegible), a pencil against a cabinet foot" |
| `z-mt-fusebox` | "an open grey fuse board, one slot empty with a brown cardboard tag tied through it on string (centre, illegible)" |
| `z-mt-bay` | "the inside of a loading-bay double door with an old mortice lock (upper right), a trolley and crates, a mat, and a trail of small round dried drip marks on grey linoleum leading away (lower centre)" |
| `z-mt-veradesk` | "a tidy oak desk under a green-shaded lamp: an open notebook with small upright handwriting (centre-left, illegible), a certificate on heavy cream paper with an empty signature line and a pencil note (right, illegible), a brass hand lens on a green cord lying face down on a leather blotter (lower centre)" |
| `z-mt-pc` | "an old office computer screen showing a grid of small thumbnails of dark iron slices on grey foam (no readable text)" |
| `z-mt-phone` | "an old office desk phone with a small lit screen showing a list (illegible), on a side table" |
| `z-mt-printer` | "a photo printer on a filing cabinet, its output tray empty, a tiny screen glowing (illegible)" |
| `z-mt-window` | "a tall window looking down at night on a wet quay with a loading-bay ramp directly below and the lit door of another building across; small labelled stones lined up on the sill" |
| `z-mt-staffwall` | "a cork board in a corridor: a typed staff phone list (upper left, illegible), a rota, a small key register book hanging on a string" |
| `z-mt-director` | "a cluttered director's desk: a thick report flagged with yellow sticky notes, a press release pinned to a cork board (illegible), a bottle of champagne with a ribbon" — burgundy: the ribbon |
| `z-mt-simondesk` | "the end of a long recount table of grey trays and a camera stand: a neat desk with a name plate (illegible), an umbrella stand with one furled green-and-white striped umbrella (upper right), a shallow drawer pulled open with yellowed blank cards, a dip pen and a small ink bottle (lower centre)" |
| `z-mt-guarddesk` | "a museum guard's desk just inside a door at night: a thermos, a radio, a small card-reader terminal, a logbook turned round to face the viewer (illegible)" — reuse First Watch's `z-fw-desk` close-up as a reference image |
| `z-mt-shop` | "a museum shop window at night: plush trilobites, postcards, a pyramid of rolled green-and-white striped umbrellas, a small handwritten card (illegible)" |
| `z-mt-baydoor` | "a loading-bay double door seen from a wet quay at night: a short ramp of wet grit with wide tyre marks, a drain gutter along the wall with four cigarillo ends in it (lower left)" |
| `z-mt-saw` | "a diamond saw under a clear hood, its tray full of grey slurry; a shelf of small brown envelopes with pencilled dates, one open with thin crescents of iron spilling out (upper right)" |
| `z-mt-etch` | "an etching bench: a sink, a plastic tray, brown glass bottles, a card pinned to the wall with rows of small etched metal test squares (upper right)" |
| `z-mt-jobbook` | "an untidy dealer's desk under a lamp: invoices on a spike, a cigarillo tin, a hard-backed ledger lying open with a pencil in its spine (illegible)" — burgundy: the tin |
| `z-mt-van` | "the front of a white van in a cobbled yard seen at an angle, a small dashcam stuck to the windscreen behind the mirror" |

## Evidence objects (`evidence/meteorite/<id>.webp`, 768², Evidence-object scaffold)

* **ev-mt-key** — "a small brass display-case key on a split ring with a blank white plastic tag".
* **ev-mt-slice** — "a palm-sized slice of iron meteorite, polished and etched with a fine silver criss-cross lattice on
  dark steel; one thin edge painted black". (Until it exists this item shows the `z-mt-brunnsvik` close-up.)
* **ev-mt-oldcard** — "an old yellowed museum catalogue card written in brown copperplate ink (illegible), crisp corners".
* **ev-mt-vancam** — "a small car dashcam with its memory card half pulled out". (Until it exists: `z-mt-van`.)

## Day reports (`reports/meteorite-day<n>.webp`, 1080×784, day-report scaffold, no people)

* **day 1** — "dusk on a wet quay between two old museum buildings, police tape across a loading-bay door, one window lit
  on the first floor with a green-shaded lamp".
* **day 2** — "Sunday evening inside a dim meteorite gallery, every case closed, one new single case by the door with its
  lamp switched off".

## Night events (`nights/meteorite/<night id>.webp`, 1080×784, night-event scaffold)

* **n1-mt-nils** (the fork) — "a wet quay at night seen from a guard's doorway: a thermos and an open logbook on a desk in
  the foreground, beyond it the rain-shining stones and a closed loading-bay door; no faces".
* **n1-mt-warrant** — "a judge's desk at night: a signed document under a brass lamp (illegible), a fountain pen laid
  across it, rain on a dark window".
* **n1-mt-simon** — "a police station night desk: a phone receiver lying off its cradle beside a typed note (illegible),
  harbour lights beyond a wet window".
* **n-mt-day1** — "the same night desk, the phone back on its cradle, a single folded note under a mug".

## Reuse (no new image needed)

* **Nils Brekke**: First Watch's portrait set (`portraits/nils/*`, `faces/nils/*`) for the witness `p-nils` — one registry
  line: `witnessPortraits["p-nils"] = portraits.nils.composed` (and the matching face crop). His desk close-up
  `closeups/first-watch/z-fw-desk.webp` is the reference for `z-mt-guarddesk` (same desk, same thermos, same logbook).
* **The First Watch gallery plate** (`scenes/first-watch/gallery.webp`) is the style and architecture reference for
  `meteorite/gallery` (Ostkai museums, same city); `reports/first-watch-day1.webp` for the quay.
* Documents (`documents/*.webp`): statement (`ev-mt-nils`, `ev-mt-nils2`), folder (`ev-mt-incident`, `ev-mt-doctor`,
  `ev-mt-pcnote`, `ev-mt-oldcard`, `ev-mt-committee`, `ev-mt-press`, `ev-mt-warrantreq`, `ev-mt-warrant`), contract
  (`ev-mt-insurer`, `ev-mt-jeweller`), access-log (`ev-mt-alarmlog`, `ev-mt-purgelog`, `ev-mt-cardlog`), ledger
  (`ev-mt-photolog`, `ev-mt-catalogue`, `ev-mt-keyreg`, `ev-mt-roundlog`), phone-records (`ev-mt-calls`), device
  (`ev-mt-printlog`), workbook (`ev-mt-jobbook`), bank-record (`ev-mt-taxi`).
* Labs (`labs/*.webp`): fingerprints (`a-mt-key`), autopsy (`a-mt-autopsy`, `ev-mt-autopsy` — no body, as drawn),
  document (`a-mt-slice`, `a-mt-card`, `ev-mt-slicereport`), anpr (`a-mt-dashcam`, `ev-mt-dashcam`), digital (`a-mt-wifi`,
  `ev-mt-wifi`), folder (`a-mt-warrant`).
* The mapping is already in `src/art/index.ts` (`EVIDENCE_FALLBACK`, `ANALYSIS_LAB`).

## Priority if time is short

1. Cover, the four suspect portraits (16 images), the `p-nils` registry line, the store plate.
2. Close-ups of the clue spots: `z-mt-panel`, `z-mt-storedoor`, `z-mt-drawer6`, `z-mt-pc`, `z-mt-guarddesk`,
   `z-mt-brunnsvik`, `z-mt-bay`.
3. The other four plates, the remaining close-ups, `p-vera`, `p-bjork`.
4. Day reports, night events, evidence objects.

## STYLE (append to every prompt — from `docs/review/ui.md`, "Art wishlist")

```
STYLE: hand-drawn ink and watercolour wash illustration, European graphic novel and vintage crime-poster feeling; confident brush-and-nib ink line with varied weight, loose transparent watercolour washes, visible cold-press paper grain, a thin off-white paper border around the picture. Strictly limited palette: graphite and charcoal greys, off-white paper, restrained burgundy accents, muted sage forensic green, a single warm amber light. Characterful drawn face with real asymmetry and age, not a glossy AI face, not photorealistic, not a 3D render. No text, no letters, no captions, no signature, no watermark.
```
