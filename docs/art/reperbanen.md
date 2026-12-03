# Art spec — "Return to Sender" / "Göndericiye İade" (`reperbanen-post`)

For stream A (Google Flow, Nano Banana 2.1, image mode). Nothing below exists yet; every lookup falls back today:
monogram/silhouette portraits (busts set in `src/art/procedural/config.ts`), code-drawn plans (from
`server/cases/reperbanen/places.ts`), the generic document and lab drawings, and typographic day reports. I did **not**
touch `assets/art/manifest.json` or `src/art/**` beyond the case's look line and busts: add the entries when the files
exist and run `npm run art` (it regenerates `src/art/registry.ts`).

Scaffolds: `docs/ART_BIBLE.md` §6 and §8, verbatim. Append the **STYLE** block at the end of this file to every prompt
(`{STYLE}` below). Portraits = "Portrait (composed)" scaffold, then the expression-edit chain. Plates = the room-plate
scaffold with the colour-block layout guide described per room below. Close-ups, evidence, reports, nights = the
scaffolds in §6 and §8.

Case rules for the art:
* **The body is never shown.** In the study there is a chalk outline on the boards by the stove and nothing else. No
  blood anywhere, no face in distress.
* Mid-November, Hallstedt: a steep cobbled lane of ochre and white wooden houses above a grey harbour, wet stone, early
  dark. Inside number 14: panelled walls, books to the ceiling, a green-shaded lamp. The post office: brown wood, frosted
  glass, grey sacks. Day images are low grey northern light.
* One amber light per image (the green-shaded chess lamp gives a warm pool: treat that pool as the amber); at most one
  burgundy object (the red post box counts as the burgundy in the lane; suggested ones are named per image).
* **Never draw a readable move, date, time, postmark or number** (cards, envelopes, the game book, the scanner, the
  plate on the post box, the timetable stay illegible). Chess pieces may be drawn; the position on the board must not be
  readable as a real position. The green ink is the only green in the case: keep it as small strokes.
* No UV and no powder layers: this case has no hidden zones.

## Keys and sizes

| Kind | Key (registry) | File (under `assets/art/`) | Size |
|---|---|---|---|
| Cover | `reperbanen-post` | `covers/reperbanen.webp` | 900×1200 (3:4) |
| Portrait × 4 stages | `gunnar`, `sindre`, `ingrid`, `derya` | `portraits/<id>/{composed,uneasy,strained,breaking}.webp` | 720×960 |
| Face crops (from the portraits, not generated) | same ids | `faces/<id>/{composed,uneasy,strained,breaking}.webp` | 192×192 |
| Witness portraits | `p-halvor`, `p-bodil`, `p-jerzy` | `portraits/<id>/portrait.webp` + `faces/<id>/portrait.webp` | 720×960 / 192² |
| Scene plate | `reperbanen/study`, `reperbanen/hall`, `reperbanen/lane`, `reperbanen/post`, `reperbanen/club`, `reperbanen/back` | `scenes/reperbanen/<room>.webp` | 2000×1640 |
| Close-up (by zone id) | 25 zones, listed below | `closeups/reperbanen/<zone id>.webp` | 1024² |
| Evidence object | `ev-rp-fender`, `ev-rp-caddy`, `ev-rp-handheld`, `ev-rp-handset` | `evidence/reperbanen/<id>.webp` | 768² |
| Day report | `reperbanen/1`, `reperbanen/2` | `reports/reperbanen-day<n>.webp` | 1080×784 |
| Night event | `reperbanen/n1-rp-fork`, `reperbanen/n1-rp-jerzy`, `reperbanen/n-rp-day1` | `nights/reperbanen/<night id>.webp` | 1080×784 |

## Cover — `covers/reperbanen.webp` (900×1200)

```
Vertical crime-poster key art for a detective game case cover, 3:4. Dusk on a steep, wet cobbled lane of old wooden houses above a grey harbour. In the foreground, close and low, a red cast-iron post box on a post at the corner, rain on its curved top. Up the lane, one ground-floor window glows with a green-shaded lamp over a small chess table; the high back of an armchair is turned to the window with a brown cardigan hung over it, and nobody can be seen in the room. A single plain postcard lies face down on the wet cobbles at the foot of the post box. One burgundy accent only: the post box. The top 30% of the frame is empty dark sky over the harbour roofs, left clear for a title. Quiet, adult, restrained; no people, no body, no blood, no readable writing. {STYLE}
```

## Portraits — WHO descriptions (reuse verbatim for all four stages)

Scaffold: "Portrait (composed)" from ART_BIBLE §6 with `{WHO}` below, then the edit chain composed → uneasy → strained →
breaking. Breaking gets the tell gesture named here (it matches the case text).

* **gunnar** — "a 61-year-old Norwegian village postmaster, broad and soft-shouldered, short grey hair under a navy post
  cap, wire reading glasses pushed up on his forehead, a ruddy kind face, a navy post-office jacket with a small
  post-horn badge over a grey cardigan; patient, liked, a little tired". Burgundy: none. Tell gesture (*breaking*):
  **both hands open in front of him at shoulder height, as if holding someone's upper arms**.
* **sindre** — "a 27-year-old Norwegian man, slim, pale, dark fair hair parted and falling over one eye, a black
  turtleneck under a worn grey overcoat, a cheap watch, bitten nails; quick, proud, defensive". Burgundy: a knitted
  scarf. Tell gesture: **three coins lined up on the table in front of him, one finger on the last**.
* **ingrid** — "a 52-year-old school secretary, a neat greying bob, reading glasses on a chain, a beige raincoat over a
  cardigan, a folded paper tissue in her fingers; organised, exhausted, holding herself together". Burgundy: none.
  Tell gesture: **a tissue folded into a tiny square, pressed between both thumbs**.
* **derya** — "a 34-year-old Turkish-Norwegian home-care worker, dark hair in a practical bun, a little gold hoop in one
  ear, a municipal care tunic with a lanyard under an open puffer jacket; brisk, warm, frightened underneath". Burgundy:
  the lanyard. Tell gesture: **a phone held face down flat on the table under her palm**.
* Witnesses (single neutral portrait, same scaffold):
  * **p-halvor** (the victim, as he was; used for his card only) — "an 81-year-old retired schoolmaster, tall and thin,
    bald with a fringe of white hair, half-moon glasses, a brown wool cardigan over a collarless shirt, a fat green
    fountain pen clipped in the cardigan pocket; dry, amused, sharp". Expression: alive, about to say something clever.
  * **p-bodil** — "a 74-year-old widow, round and upright, white hair in a bun, glasses, a quilted dressing gown over a
    jumper, leaning on her front gate; nosy, kind".
  * **p-jerzy** — "an 84-year-old Polish retired harbour engineer, a grey felt hat, a heavy overcoat, a white moustache,
    a chess magazine under his arm, a Gdańsk brick gable behind him; courteous, worried".

## Scene plates (top-down; object positions = the zone rectangles in `scenes.ts`, canvas 1000×820)

Room-plate scaffold, `{ROOM}` as below, from a **colour-block layout guide** (flat 1000×820, mid-grey #808080 floor,
walls as black 8 px lines along the plan's `wall` segments, one flat colour per object kind, rectangles exactly as
listed in fractions of width/height). Colour key: **cyan** #00B7EB furniture, **orange** #F28C28 doors and gates,
**green** #3CB371 the clue spot of the room, **magenta** #D33682 machines and devices, **yellow** #F4D03F paper and
boards, **blue** #2E5CB8 windows, **red** #C0392B the post box.

### `reperbanen/study` — Halvor's study

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Stove with brass rail | magenta | 0.08, 0.10, 0.22, 0.22 | `z-rp-stove` |
| High-backed armchair, back to the window, cardigan over it | cyan | 0.62, 0.10, 0.16, 0.12 | `z-rp-chair` |
| Chess table in front of the armchair, lamp | green | 0.60, 0.26, 0.20, 0.16 | `z-rp-board` |
| Rolltop desk with typewriter | cyan | 0.08, 0.62, 0.34, 0.18 | `z-rp-desk` |
| Locked drawer | yellow | 0.44, 0.66, 0.12, 0.10 | `z-rp-drawer` |
| Red rug before the stove (chalk outline beside it) | — | 0.06, 0.36, 0.36, 0.20 | — |
| Window on the lane | blue | 0.56, 0.06, 0.30, 0.03 | — |
| Door to the hall | orange | 0.86, 0.84, 0.08, 0.08 | — |

`{ROOM}`: "a small panelled study seen from above at dusk: a squat black stove with a knee-high brass rail and a red
rug before it, a chalk outline on the bare boards beside the rug; under the window a high-backed armchair with its
back to the window and a brown cardigan over its back, and in front of it a small chess table with worn boxwood pieces
and a green-shaded lamp throwing a warm pool; a rolltop desk with an old typewriter, a bottle of ink and a box of postcards; books to the
ceiling". Burgundy: the rug. Amber: the chess lamp's pool.

### `reperbanen/hall` — number 14: hall and kitchen

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Doormat under the letter flap | green | 0.10, 0.76, 0.18, 0.10 | `z-rp-mat` |
| Half-moon table with telephone | magenta | 0.26, 0.36, 0.14, 0.12 | `z-rp-phone` |
| Kitchen table by the window | cyan | 0.54, 0.36, 0.22, 0.16 | `z-rp-table` |
| Shelf with the tea caddy | yellow | 0.80, 0.12, 0.12, 0.10 | `z-rp-caddy` |
| Back door to the garden path | orange | 0.80, 0.66, 0.14, 0.20 | `z-rp-backdoor` |
| Front door | orange | 0.12, 0.90, 0.12, 0.04 | — |

`{ROOM}`: "a narrow wooden hall and a small kitchen seen from above: a coir doormat under the letter flap with a
folded newspaper and a pale blue envelope on it, a cordless phone on a half-moon table, coats on hooks; in the kitchen an
oilcloth table by the window with a newspaper and a cup, a porridge pot upside down on the drainer, a dented ship-tin on
a shelf, a half-glazed back door with a brown paper bag on the step outside". Burgundy: none. Amber: the kitchen bulb.

### `reperbanen/lane` — Reperbanen

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| The lane (cobbles) | — | 0.36, 0.08, 0.20, 0.84 | — |
| Number 14, its study window on the lane | cyan | 0.08, 0.20, 0.24, 0.20 | — |
| Number 9, its front window | blue | 0.60, 0.20, 0.24, 0.20 | `z-rp-window9` |
| Number 14's gate | orange | 0.26, 0.42, 0.08, 0.08 | `z-rp-gate14` |
| Red post box on the corner | red | 0.60, 0.74, 0.10, 0.10 | `z-rp-box` |
| Bus shelter | cyan | 0.74, 0.74, 0.18, 0.12 | `z-rp-busstop` |

`{ROOM}`: "a steep wet cobbled lane seen from above at dusk, wooden houses on both sides with small front gardens and
picket fences, one ground-floor window glowing with a green-shaded lamp; across from it a window with a lace curtain and
an armchair; at the bottom corner a red cast-iron post box on a post and a glass bus shelter; the grey harbour beyond
the roofs". Burgundy: the post box. Amber: the study window.

### `reperbanen/post` — Reperbanen post office

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Counter behind glass | green | 0.08, 0.10, 0.44, 0.14 | `z-rp-counter` |
| Sorting table, pigeonholes, scanner cradle | magenta | 0.08, 0.42, 0.36, 0.22 | `z-rp-sorting` |
| Staff board | yellow | 0.58, 0.10, 0.18, 0.12 | `z-rp-staff` |
| Framed class photograph | yellow | 0.80, 0.10, 0.12, 0.12 | `z-rp-photo` |
| Glass front door | orange | 0.40, 0.82, 0.20, 0.10 | `z-rp-doorsign` |
| Door to the back room | orange | 0.80, 0.50, 0.12, 0.20 | — |

`{ROOM}`: "a one-room village post office seen from above: a wooden counter behind glass with a scale and a stamp rack
and a brown envelope propped against the glass; a long sorting table under wooden pigeonholes, grey mail sacks on hooks,
a handheld scanner in a charging cradle; a cork staff board, a framed school photograph, a frosted glass front door with
a bell, a closed door to a back room". Burgundy: a mail sack's tag. Amber: a desk lamp behind the counter.

### `reperbanen/club` — Hallstedt Chess Club

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Wall of framed scoresheets | yellow | 0.08, 0.10, 0.40, 0.14 | `z-rp-scores` |
| Ladder of name cards on hooks | yellow | 0.60, 0.10, 0.30, 0.22 | `z-rp-ladder` |
| Tables with chess clocks | cyan | 0.10, 0.40, 0.50, 0.36 | — |
| Kettle and the blitz clipboard | green | 0.70, 0.60, 0.20, 0.20 | `z-rp-blitz` |

`{ROOM}`: "two plain rooms over a bakery seen from above: rows of tables with chessboards and analogue chess clocks, a
wall of framed handwritten scoresheets, a board of name cards on hooks with the top hook empty, a kettle and a clipboard
by the window". Burgundy: none. Amber: a single bulb over the tables.

### `reperbanen/back` — the postmaster's back room

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Desk with lamp and one drawer | cyan | 0.08, 0.10, 0.36, 0.20 | `z-rp-pmdesk` |
| Wire tray of undeliverables | green | 0.56, 0.10, 0.30, 0.14 | `z-rp-tray` |
| Shelf: tea tins, kettle, shoebox | yellow | 0.56, 0.50, 0.30, 0.14 | `z-rp-shelf` |
| Door to the counter | orange | 0.08, 0.88, 0.08, 0.06 | — |

`{ROOM}`: "a narrow back room behind a post office counter seen from above: a plain desk with a lamp and a framed photo
of a woman at a window over a fjord, a wire tray of envelopes squared neatly, a shelf with tea tins, a small electric
kettle and a shoebox with a rubber band, a coat on a hook, a window onto a wet yard". Burgundy: the coat. Amber: the
desk lamp.

## Close-ups (`closeups/reperbanen/<zone id>.webp`, 1024², Close-up scaffold)

Subjects below; details sit where `scenes.ts` puts them (x, y on the card). Keep the light from the upper left.

| Zone | Subject |
|---|---|
| `z-rp-stove` | "a squat black stove with a cold glass door and one bed of white ash, a knee-high brass rail round its front, a red rug lying perfectly flat before it with a combed fringe (lower left), a bone-handled paper knife half under the rail (lower right), a full log basket; a chalk line on the boards at the edge of the frame" |
| `z-rp-board` | "a small chess table under a window: worn boxwood pieces mid-game (no readable position), a green-shaded lamp lit, a wooden chess box, a school exercise book open with green ink notes and a line underlined twice (right, illegible)" |
| `z-rp-chair` | "the high back of a worn armchair drawn up to a chess table, a brown wool cardigan hung over its top by the shoulders (top centre), a cushion pressed into the shape of a man" |
| `z-rp-desk` | "a rolltop desk: a black game book, an empty wooden pen tray worn into the shape of one fat pen (left), a bottle of green ink, a cardboard box of plain postcards with a gap at the front (centre), an old Olivetti with a sheet of blue carbon paper in the roller (right)" |
| `z-rp-drawer` | "an open desk drawer: a folder of faint blue carbon copies, a bundle of letters with Polish stamps tied with string, and on top a child's birthday card with a paper-clipped note (illegible)" |
| `z-rp-mat` | "a coir doormat under a brass letter flap: a folded newspaper and a sealed pale blue airmail envelope with two foreign stamps (centre right, no readable writing); a second view inset is not needed" |
| `z-rp-phone` | "a beige cordless telephone on its base on a half-moon hall table, a small grey screen glowing (illegible), a list of numbers in green capitals taped to the table (illegible)" |
| `z-rp-table` | "an oilcloth kitchen table by a window: a newspaper folded to a half-done crossword in green ink (left), a cup, a porridge pot upside down on the drainer; on the fridge door a laminated sheet (right, illegible)" |
| `z-rp-caddy` | "a dented tin tea caddy with a three-masted ship on its lid, open, one banknote and a folded slip of paper with green writing inside (illegible)" |
| `z-rp-backdoor` | "a half-glazed back door on a garden path at dusk, a brown paper bag knotted at the top sitting on the step with a printed label (illegible)" |
| `z-rp-box` | "a red cast-iron post box on a post at a cobbled corner, rain on its top, a small enamel plate under the slot (illegible), a brass lock at the back" — burgundy: the box |
| `z-rp-busstop` | "a glass bus shelter at the bottom of a steep lane, a bench, a framed timetable gone green at the corners (illegible)" |
| `z-rp-window9` | "the view from an armchair behind a lace curtain across a narrow lane to a lit window: a green lamp, the edge of a chessboard and the high back of an armchair with something brown over it; no person visible" |
| `z-rp-gate14` | "a low white picket gate on a cobbled lane, the gatepost rubbed to bare grey wood at handlebar height (centre), a gravel path to a front door and a narrower one down the side of the house" |
| `z-rp-counter` | "a wooden post office counter behind glass: a scale, a stamp rack, a round brass counter date-stamp hanging on a hook (right), a brown envelope propped against the glass with a word in capitals (illegible)" |
| `z-rp-sorting` | "a long sorting table under wooden pigeonholes, grey mail sacks on hooks, a grey handheld scanner standing in its charging cradle with a sticker (illegible)" |
| `z-rp-staff` | "a cork board by a door: a typed rota (left, illegible), a handwritten round sheet (right, illegible), a postcard of a fjord" |
| `z-rp-photo` | "a cheap frame on a post office wall: a black-and-white school class photograph on stone steps, a tall teacher holding a chessboard, a strip of typed tape under it (illegible)" |
| `z-rp-doorsign` | "a frosted glass shop door with a brass bell on a spring and a small opening-hours card in the corner (illegible)" |
| `z-rp-scores` | "a wall of framed handwritten chess scoresheets in two rows, some in green ink, a typed card underneath (illegible)" |
| `z-rp-ladder` | "a board of small name cards hanging on hooks in a column, the top hook empty, its card lying face down on the shelf below with a note pinned to it (illegible)" |
| `z-rp-blitz` | "a clipboard by an electric kettle with a handwritten list of names and scores (illegible), a few chess clocks stacked" |
| `z-rp-tray` | "a wire tray of envelopes squared neatly; among them a long white typed envelope with a stamp and no postmark (centre, illegible)" |
| `z-rp-pmdesk` | "a plain desk drawer pulled open: rubber bands, a magnifier, and a fat green fountain pen with initials scratched into the cap (lower centre)" |
| `z-rp-shelf` | "a shelf with tea tins, a small electric kettle with a short length of red rubber tube pushed over its spout and bent into a hook (left), and a shoebox with a rubber band holding a school notebook of small neat figures (right, illegible)" — burgundy: the rubber tube |

## Evidence objects (`evidence/reperbanen/<id>.webp`, 768², Evidence-object scaffold)

* **ev-rp-fender** — "a knee-high curved brass stove rail on small iron feet, a slight dent in its top edge". (Until it
  exists: `z-rp-stove`.)
* **ev-rp-caddy** — "a dented tin tea caddy with a three-masted ship on the lid". (Until it exists: `z-rp-caddy`.)
* **ev-rp-handheld** — "a grey post-office handheld scanner on a lanyard". (Until it exists: `z-rp-sorting`.)
* **ev-rp-handset** — "a beige cordless landline telephone with a small grey screen". (Until it exists: `z-rp-phone`.)

## Day reports (`reports/reperbanen-day<n>.webp`, 1080×784, day-report scaffold, no people)

* **day 1** — "dusk on a steep cobbled lane, police tape across a garden gate, a green lamp still glowing in a ground-
  floor window, a red post box at the corner in the rain".
* **day 2** — "a grey Saturday afternoon, a small post office at the bottom of the lane with its blind pulled down and
  a CLOSED card in the door (illegible), a bicycle with a post basket leaning against the wall".

## Night events (`nights/reperbanen/<night id>.webp`, 1080×784, night-event scaffold)

* **n1-rp-fork** (the fork) — "a police station desk at night: a phone receiver off its cradle, a lab request form
  waiting for a signature, a postman's bicycle seen through the rainy window under a street lamp; no faces".
* **n1-rp-jerzy** — "a night desk phone with its line light blinking, a pale blue airmail envelope beside it, a
  chessboard reflected faintly in the dark window".
* **n-rp-day1** — "the same night desk, the phone on its cradle, a single folded note under a mug".

## Reuse (no new image needed)

* Dr K. Moe and PC T. Haug are named only in documents (as in the other Hallstedt cases); no portrait.
* Documents and labs fall back to the generic drawings until the fallback work maps them: statement (`ev-rp-bodil`,
  `ev-rp-ingrid1`, `ev-rp-ride`), folder (`ev-rp-incident`, `ev-rp-doctor`, `ev-rp-warrant`), letter (`ev-rp-jletter`,
  `ev-rp-carbon`, `ev-rp-complaint`, `ev-rp-appt`), card (`ev-rp-card`), ledger (`ev-rp-gamebook`, `ev-rp-pad`),
  access-log (`ev-rp-phonelog`, `ev-rp-scanner`), photographs (`ev-rp-jerzy`), receipt (`ev-rp-pawn`, `ev-rp-ticket`);
  labs: autopsy (`a-rp-autopsy`, no body), records (`a-rp-phone`, `a-rp-jerzy`), digital (`a-rp-scanner`),
  fingerprints (`a-rp-prints`), trace (`a-rp-fender`).

## Priority if time is short

1. Cover, the four suspect portraits (16 images), `p-halvor`, the study plate.
2. Close-ups of the clue spots: `z-rp-mat`, `z-rp-board`, `z-rp-stove`, `z-rp-counter`, `z-rp-tray`, `z-rp-chair`.
3. The other five plates, the remaining close-ups, `p-bodil`, `p-jerzy`.
4. Day reports, night events, evidence objects.

## STYLE (append to every prompt — from `docs/review/ui.md`, "Art wishlist")

```
STYLE: hand-drawn ink and watercolour wash illustration, European graphic novel and vintage crime-poster feeling; confident brush-and-nib ink line with varied weight, loose transparent watercolour washes, visible cold-press paper grain, a thin off-white paper border around the picture. Strictly limited palette: graphite and charcoal greys, off-white paper, restrained burgundy accents, muted sage forensic green, a single warm amber light. Characterful drawn face with real asymmetry and age, not a glossy AI face, not photorealistic, not a 3D render. No text, no letters, no captions, no signature, no watermark.
```
