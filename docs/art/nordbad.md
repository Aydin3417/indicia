# Art spec — "First Snow" / "İlk Kar" (`nordbad-pier`)

For stream A (Google Flow, Nano Banana 2.1, image mode). Nothing below exists yet; every lookup falls back today:
monogram portraits, code-drawn plans (from `server/cases/nordbad/places.ts`), the generic document and lab drawings, and
typographic day reports. I did **not** touch `assets/art/manifest.json` or `src/art/**`: add the entries when the files
exist and run `npm run art` (it regenerates `src/art/registry.ts`). The art-less fallback is being improved separately.

Scaffolds: `docs/ART_BIBLE.md` §6 and §8, verbatim. Append the **STYLE** block at the end of this file to every prompt
(`{STYLE}` below). Portraits = "Portrait (composed)" scaffold, then the expression-edit chain. Plates = the room-plate
scaffold with the colour-block layout guide described per room below. Close-ups, evidence, reports, nights = the
scaffolds in §6 and §8.

Case rules for the art:
* **The body is never shown.** On the deck there is trodden snow and a strip of police tape by the ladder; nothing else.
  No blood anywhere, no face in distress, no figure in the water.
* Early December, Hallstedt, the night of the first snow: black sea, four centimetres of clean snow on planks, rails and
  roofs, frost after. Inside: the cedar-orange glow of a sauna, one bare bulb in the club rooms, a green-shaded lamp on
  the chairman's desk. Day images are grey-blue harbour light.
* One amber light per image (the sauna stove's glass door is the natural one); at most one burgundy object (suggested
  ones are named per image).
* **Snow is the clue.** Draw it carefully: smooth and unbroken where nobody walked (the bench, the Saab, the van in the
  photographs), trodden to grey slush down the middle of the pier. Never draw footprints where the case says there are
  none, and never draw a readable time, code or number anywhere (labels, keypads, screens and logs stay illegible).
* No UV and no powder layers: this case has no hidden zones.

## Keys and sizes

| Kind | Key (registry) | File (under `assets/art/`) | Size |
|---|---|---|---|
| Cover | `nordbad-pier` | `covers/nordbad.webp` | 900×1200 (3:4) |
| Portrait × 4 stages | `viggo`, `henny`, `marit` | `portraits/<id>/{composed,uneasy,strained,breaking}.webp` | 720×960 |
| Face crops (from the portraits, not generated) | same ids | `faces/<id>/{composed,uneasy,strained,breaking}.webp` | 192×192 |
| Witness portrait | `p-tor` | `portraits/p-tor/portrait.webp` + `faces/p-tor/portrait.webp` | 720×960 / 192² |
| Witness portrait (**reuse**) | `p-varga` | already exists (Kessler's Ilse Varga): the person id is the same, so it is picked up with no change | — |
| Scene plate | `nordbad/deck`, `nordbad/club`, `nordbad/shore`, `nordbad/harbour`, `nordbad/van` | `scenes/nordbad/<room>.webp` | 2000×1640 |
| Close-up (by zone id) | 22 zones, listed below | `closeups/nordbad/<zone id>.webp` | 1024² |
| Evidence object | `ev-nb-hook`, `ev-nb-thermo`, `ev-nb-keypad` | `evidence/nordbad/<id>.webp` | 768² |
| Day report | `nordbad/1`, `nordbad/2` | `reports/nordbad-day<n>.webp` | 1080×784 |
| Night event | `nordbad/n1-nb-fork`, `nordbad/n1-nb-viggo`, `nordbad/n-nb-day1` | `nights/nordbad/<night id>.webp` | 1080×784 |

When the faces exist, add their measured face centres to `FACE` in `src/art/index.ts` (default 0.55, 0.32).

## Cover — `covers/nordbad.webp` (900×1200)

```
Vertical crime-poster key art for a detective game case cover, 3:4. Night, the first snow: a long wooden pier runs from the bottom of the frame out to a small dark wooden bathhouse on stilts over a black sea; the snow on the pier planks is smooth, clean and unbroken all the way to the bathhouse door, without a single footprint. One small window of the bathhouse glows amber, and a thin thread of smoke rises from its stovepipe into the falling snow. At the near end of the pier, a tall steel gate with a small keypad, snow on its top bar. One burgundy accent only: a lifebuoy hanging on the bathhouse wall. The top 30% of the frame is empty dark sky with slow snowflakes, left clear for a title. Quiet, adult, cold, restrained; no people, no body, no blood. {STYLE}
```

## Portraits — WHO descriptions (reuse verbatim for all four stages)

Scaffold: "Portrait (composed)" from ART_BIBLE §6 with `{WHO}` below, then the edit chain composed → uneasy → strained →
breaking. Breaking gets the tell gesture named here (it matches the case text).

* **viggo** — "a 44-year-old Scandinavian plumber and sauna keeper, broad and heavy-shouldered, close-cropped fair hair
  going grey, a short reddish beard, pale tired eyes, a grey work jacket over a dark wool jumper, big hands with soot
  ground into the creases of the fingers; quiet, capable, patient". Burgundy: none. Tell gesture (*breaking*): **both
  hands held open in front of him, looking at the soot on his fingers**.
* **henny** — "a 52-year-old night-ward nurse, short dark hair streaked with grey, no make-up, shadows under steady eyes,
  a dark navy wool coat with a small silver nurse's fob watch pinned upside down to the breast; tired, exact, composed".
  Burgundy: a knitted scarf. Tell gesture: **the fob watch held in her fingers, turned up to her face, not looking at
  it**.
* **marit** — "a 29-year-old ice swimmer, lean and strong, white-blonde hair scraped back wet into a short ponytail, wind-
  reddened cheeks, a thick black down jacket over a fish-auction fleece, a red silicone swim cap stuffed in a pocket;
  blunt, driven, guarded". Burgundy: none (the cap is bright red: keep it small). Tell gesture: **cupped hands pressed
  over her mouth, breathing into them**.
* Witnesses (single neutral portrait, same scaffold):
  * **p-tor** (the victim, as he was; used for his card only) — "a 68-year-old retired harbour pilot, weathered and
    square, white crew-cut hair, a white beard trimmed short, deep lines around pale blue eyes, a navy pilot's cap and an
    old pea coat; gruff, amused, looking out to sea". Expression: alive, dry humour. No sadness, no injury.
  * **p-varga** — **do not generate**: reuse Kessler's Ilse Varga (`portraits/p-varga/portrait.webp`). She is the same
    woman (the neighbour who writes down when the courtyard lamp comes on); here she swims at twenty to seven every
    morning. Its alt text says "the neighbour"; if the lead wants, a case-specific alt can be added later.

## Scene plates (top-down; object positions = the zone rectangles in `scenes.ts`, canvas 1000×820)

Room-plate scaffold, `{ROOM}` as below. Each plate is generated from a **colour-block layout guide**: a flat 1000×820
image, background mid-grey (#808080) for floor, walls as black 8 px lines along the plan's `wall` segments, and one flat
colour per object kind, the rectangles exactly as listed (fractions of width/height). The lead turns these rectangles
into the guide image and has Flow redraw it. Colour key used in every room: **cyan** #00B7EB furniture, **orange**
#F28C28 doors and gates, **green** #3CB371 the clue spot of the room, **magenta** #D33682 machines and panels, **yellow**
#F4D03F paper and boards, **blue** #2E5CB8 water or windows, **brown** #8B5A2B vehicles, **white** #F2F2F2 untouched snow.

### `nordbad/deck` — the bathhouse: deck and sauna

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Sauna room (cedar) | — | 0.06, 0.10, 0.36, 0.32 | — |
| Wood stove with glass door | magenta | 0.10, 0.14, 0.22, 0.24 | `z-nb-stove` |
| Thermometer box on the sauna wall | magenta | 0.34, 0.14, 0.06, 0.08 | `z-nb-thermo` |
| Open deck (snow, trodden in the middle) | white | 0.50, 0.08, 0.46, 0.84 | — |
| Ladder and coded gate at the sea edge | green | 0.82, 0.44, 0.10, 0.16 | `z-nb-ladder` |
| Bench against the wall (smooth snow on it) | cyan | 0.62, 0.20, 0.14, 0.08 | `z-nb-bench` |
| Two pegs: boat hook and lifebuoy | green | 0.62, 0.64, 0.14, 0.08 | `z-nb-hooks` |
| Sea rail | cyan | 0.60, 0.82, 0.30, 0.06 | `z-nb-rail` |
| Sea (right edge) | blue | 0.96, 0.06, 0.04, 0.88 | — |
| Sauna door | orange | 0.42, 0.26, 0.04, 0.08 | — |

`{ROOM}`: "a small wooden bathhouse at the end of a pier seen from above at night in fresh snow: on the left a cedar
sauna room with benches, a black iron wood stove with a glowing glass door, a small white box on the wall; on the right
an open plank deck under four centimetres of snow, trodden to grey slush down the middle, clean at the edges; a slatted
bench against the wall with smooth unbroken snow on it; two iron pegs on the wall holding a long boat hook and an orange
lifebuoy; at the right edge, the top of a steel ladder going down into black water behind a waist-high gate with a
keypad; a sea rail along the bottom with a strip of police tape; black sea beyond". Burgundy: the lifebuoy's band. The
amber light is the stove's glass door.

### `nordbad/club` — the club rooms

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Office (walls) | — | 0.04, 0.06, 0.54, 0.30 | — |
| Chairman's desk | cyan | 0.06, 0.08, 0.30, 0.20 | `z-nb-desk` |
| Cupboard of ring binders | yellow | 0.40, 0.08, 0.16, 0.20 | `z-nb-archive` |
| Noticeboard (corridor) | yellow | 0.40, 0.50, 0.20, 0.06 | `z-nb-notice` |
| Changing room: pegs over a bench | cyan | 0.66, 0.30, 0.28, 0.40 | `z-nb-lockers` |
| Entrance shelf with the members' book | green | 0.06, 0.70, 0.20, 0.14 | `z-nb-book` |
| Entrance door (left wall) | orange | 0.02, 0.76, 0.04, 0.08 | — |
| Office window onto the pier | blue | 0.10, 0.06, 0.20, 0.02 | — |

`{ROOM}`: "the landward half of a wooden bathing-club building seen from above: top-left a small office with a pilot's
desk (tide tables under glass, a brass barometer, an open diary, an envelope against a green-shaded lamp) and a tall
cupboard of ring binders; a narrow corridor with a cork noticeboard; on the right a changing room with numbered pegs over
a long bench, a pile of folded clothes under one peg and a grey work jacket on another; bottom-left a narrow entrance
with a long ledger on a shelf and a pencil on a string; scrubbed pine floorboards, wet boot marks by the door". Burgundy:
the cover of one ring binder. The amber light is the desk lamp.

### `nordbad/shore` — the pier gate and the car park

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Steel pier gate with keypad | orange | 0.70, 0.10, 0.12, 0.12 | `z-nb-keypad` |
| The pier (planks, slush down the middle) | white | 0.84, 0.24, 0.10, 0.66 | `z-nb-pier` |
| Car park barrier and camera pole | magenta | 0.06, 0.10, 0.16, 0.12 | `z-nb-barrier` |
| Car park (snow, tyre tracks of police and ambulance) | — | 0.06, 0.26, 0.60, 0.40 | — |
| Old green Saab under smooth snow | brown | 0.30, 0.40, 0.14, 0.12 | `z-nb-saab` |
| Concrete slipway, lamp and bench | green | 0.06, 0.72, 0.24, 0.20 | `z-nb-slipway` |
| Sea (bottom and right) | blue | 0.30, 0.86, 0.66, 0.08 | — |

`{ROOM}`: "the landward end of a harbour pier seen from above on a snowy morning: top-right a tall steel gate with a
keypad at the root of a long plank pier that runs down the right edge, its snow trodden to grey slush down the middle;
top-left a red-and-white car park barrier with a ticket machine and a camera on a pole; a car park under fresh snow with
the wide tracks of a police car and an ambulance; one old green estate car standing under a smooth untouched quilt of
snow; bottom-left a concrete slipway into the sea under a lamp post, with a bench; black water along the bottom".
Burgundy: none (a red barrier arm is enough colour). The amber light is the slipway lamp.

### `nordbad/harbour` — the harbourmaster's office

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Six camera screens | magenta | 0.10, 0.10, 0.30, 0.24 | `z-nb-camera` |
| Logbook on the desk, framed photo above | yellow | 0.50, 0.10, 0.30, 0.20 | `z-nb-hmlog` |
| Weather station printer and paper strip | green | 0.10, 0.50, 0.30, 0.30 | `z-nb-station` |
| Window on the harbour | blue | 0.50, 0.60, 0.40, 0.06 | — |
| Door (right wall) | orange | 0.94, 0.76, 0.04, 0.08 | — |

`{ROOM}`: "a warm harbourmaster's office seen from above: a bank of six small grey camera screens on a desk, a big open
logbook on another desk under a framed photograph of a pilot boat in heavy sea, a weather-station printer in a corner
feeding a long paper strip with a red line onto the floor, a long window over a snowy harbour, a kettle and two mugs".
Burgundy: a mug. The amber light is a desk lamp.

### `nordbad/van` — Viggo Strand's van and yard

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| White van (seen from above, roof cut away) | brown | 0.08, 0.14, 0.64, 0.40 | — |
| Cab: two seats, a towel and gloves | cyan | 0.10, 0.20, 0.30, 0.30 | `z-nb-cab` |
| Glovebox | green | 0.50, 0.20, 0.16, 0.14 | `z-nb-glove` |
| Racks of fittings and tools | cyan | 0.10, 0.60, 0.80, 0.30 | `z-nb-tools` |

`{ROOM}`: "a plumber's white van in a small snowy yard seen from above with its roof cut away like a dolls' house: in
the cab two seats, a thermos in the door, a folded blue towel with sooty leather gloves on the passenger seat, the
glovebox hanging open; behind, racks of copper fittings, a pipe bender and boxes; around the van a cobbled yard with pipe
offcuts and a gas bottle, melting snow sliding off the roof". Burgundy: none. The amber light is the yard lamp.

## Close-ups (`closeups/nordbad/<zone id>.webp`, 1024², Close-up scaffold)

Subjects below; details sit where `scenes.ts` puts them (x, y on the card). Keep the torch from the upper left.

| Zone | Subject |
|---|---|
| `z-nb-ladder` | "the top of a steel sea ladder going down into black water, a waist-high gate with a small keypad on the near side, a plain handle on the far side and a small grey printer box; a thin skin of ice on the top three rungs (lower centre), the lower rungs wet and black" |
| `z-nb-bench` | "a slatted wooden bench against a plank wall under a smooth crust of fresh snow; under the crust the soft shapes of a folded towel and a pair of slippers (centre); one corner of the crust lifted to show a dry blue towel" |
| `z-nb-hooks` | "two iron pegs on a plank wall with a painted word above each (illegible): a long wooden boat hook with an iron head on the left peg, an orange lifebuoy on the right; the hook's shaft grey with dried salt, its iron head clean and bright with a wisp of lint on the point (lower right)" — burgundy: the lifebuoy's band |
| `z-nb-stove` | "inside a small cedar sauna: a black iron wood stove with a glass door glowing amber, a basket of birch logs, a small riveted brass plate on its side (right, illegible), the ash pan pulled out and heaped with grey ash (lower centre)" |
| `z-nb-thermo` | "a small white plastic box on a cedar sauna wall, a metal probe through the wood, a tiny green light, a printed sticker underneath (illegible)" |
| `z-nb-rail` | "the sea rail of a snowy deck at dawn: trodden snow below it, a strip of police tape tied to a post, a half bottle of clear spirit standing on the flat of the rail with its cap screwed on (centre)" |
| `z-nb-book` | "a long ledger lying open on a shelf by a door, pencilled names and times in columns (illegible), a pencil hanging on a string" |
| `z-nb-desk` | "a harbour pilot's desk under a green-shaded lamp: tide tables under glass, a brass barometer, a diary open at the week with square handwriting (centre-left, illegible), an unsealed envelope with a name in ink propped against the lamp (right, illegible)" |
| `z-nb-notice` | "a cork noticeboard: a printed notice with a black border (left, illegible), a yellowed newspaper cutting (centre, illegible), a typed club notice (right, illegible), a handwritten rota (lower right)" |
| `z-nb-archive` | "a tall cupboard of ring binders with year labels on their spines (illegible); one binder pulled out and open on a ladder rota with a small cross in the margin (centre, illegible)" — burgundy: the open binder |
| `z-nb-lockers` | "numbered pegs over a long changing-room bench: a pile of clothes folded square under one peg with a pilot's cap on top and keys and a phone tucked into a shoe (lower left), a grey work jacket on another peg with a bronze coin showing in its breast pocket (upper right)" |
| `z-nb-keypad` | "a tall steel gate at the root of a pier, snow on its top bar, a push bar on the pier side and a keypad with worn pale buttons on the shore side, a small sticker under the keypad (illegible)" |
| `z-nb-pier` | "a long plank pier running away towards a small wooden bathhouse, the fresh snow along its middle trodden to grey slush by many boots and stretcher wheels, clean white snow only along the edges" |
| `z-nb-barrier` | "a red-and-white car park barrier arm, a ticket machine, a small number-plate camera on a pole, fresh snow on all of them" |
| `z-nb-saab` | "an old green Saab estate under a smooth untouched quilt of fresh snow, four centimetres on the roof and bonnet and on the ground round its tyres, not a mark anywhere; a small sticker in the back window (illegible)" |
| `z-nb-slipway` | "a concrete slipway running down into a black sea under a lamp post, a wooden bench facing the water; under the bench, half buried in snow, a snapped short length of red elastic with a plastic buckle (lower centre)" |
| `z-nb-camera` | "six small grey camera screens in a dark office, one showing a lamp on a slipway by the sea at night in falling snow (no people, no readable timestamp)" |
| `z-nb-hmlog` | "a harbourmaster's big logbook lying open on a desk with handwriting in columns (illegible), a fountain pen; above it on the wall a framed photograph of a pilot boat in heavy sea" |
| `z-nb-station` | "a small weather-station printer feeding a long paper strip with a red line: flat, then a steep climb, then flat again (no readable numbers)" |
| `z-nb-glove` | "an open van glovebox: a worn logbook, a torch, a bundle of fuel receipts, and under the logbook a sheet of paper folded twice with square ink capitals showing at its edge (illegible)" |
| `z-nb-cab` | "the cab of a work van: a thermos in the door pocket, a folded blue towel on the passenger seat with a pair of leather work gloves on top, their fingers black with soot" |
| `z-nb-tools` | "racks of copper pipe fittings in the back of a van, a pipe bender, a box of elbows, and a plastic document folder tucked behind a seat with a printed cover (illegible)" |

## Evidence objects (`evidence/nordbad/<id>.webp`, 768², Evidence-object scaffold)

* **ev-nb-hook** — "a long wooden boat hook with a rusted iron head: a hook and a point, the head wiped bright, the ash
  shaft grey with dried salt". (Until it exists this item shows the `z-nb-hooks` close-up.)
* **ev-nb-thermo** — "a small white connected thermometer box with a metal probe and a tiny green light". (Until it
  exists: `z-nb-thermo`.)
* **ev-nb-keypad** — "a steel keypad with worn pale buttons on a gate post, snow on top". (Until it exists:
  `z-nb-keypad`.)

## Day reports (`reports/nordbad-day<n>.webp`, 1080×784, day-report scaffold, no people)

* **day 1** — "dusk on a snowy harbour: a long plank pier with police tape across its gate, the small bathhouse at its
  end dark except for a thin thread of smoke from the stovepipe".
* **day 2** — "a cold clear evening, the same bathhouse from the shore, the stovepipe cold, a wreath of white carnations
  hanging on the pier gate".

## Night events (`nights/nordbad/<night id>.webp`, 1080×784, night-event scaffold)

* **n1-nb-fork** (the fork) — "a police station desk at night by a window on a snowy harbour: a phone receiver lying off
  its cradle, a request form waiting for a signature, and outside the window the faint line of a pier going out to a
  dark bathhouse; no faces".
* **n1-nb-viggo** — "a night desk phone ringing under a lamp, beside it a typed note (illegible); beyond the window the
  pier lit by one lamp, snow on the rail".
* **n-nb-day1** — "the same night desk, the phone on its cradle, a single folded note under a mug".

## Reuse (no new image needed)

* **Ilse Varga** (`p-varga`): Kessler's portrait and face crop, picked up automatically by the shared person id.
* Documents and labs fall back to the generic drawings until the fallback work maps them: statement (`ev-nb-ilse`,
  `ev-nb-ilse2`), folder (`ev-nb-incident`, `ev-nb-doctor`, `ev-nb-warrant`), letter (`ev-nb-letter`), access-log
  (`ev-nb-gatelog`, `ev-nb-pierlog`, `ev-nb-barrier`), ledger (`ev-nb-book`), device (`ev-nb-saunalog`, `ev-nb-watch`),
  weather printout (`ev-nb-weather`), photographs (`ev-nb-photos`), footage (`ev-nb-camera`); labs: autopsy
  (`a-nb-autopsy`, no body), trace (`a-nb-hook`), digital (`a-nb-sauna`, `a-nb-photos`), records (`a-nb-pier`).

## Priority if time is short

1. Cover, the three suspect portraits (12 images), `p-tor`, the deck plate.
2. Close-ups of the clue spots: `z-nb-bench`, `z-nb-hooks`, `z-nb-ladder`, `z-nb-stove`, `z-nb-keypad`, `z-nb-notice`,
   `z-nb-glove`.
3. The other four plates, the remaining close-ups.
4. Day reports, night events, evidence objects.

## STYLE (append to every prompt — from `docs/review/ui.md`, "Art wishlist")

```
STYLE: hand-drawn ink and watercolour wash illustration, European graphic novel and vintage crime-poster feeling; confident brush-and-nib ink line with varied weight, loose transparent watercolour washes, visible cold-press paper grain, a thin off-white paper border around the picture. Strictly limited palette: graphite and charcoal greys, off-white paper, restrained burgundy accents, muted sage forensic green, a single warm amber light. Characterful drawn face with real asymmetry and age, not a glossy AI face, not photorealistic, not a 3D render. No text, no letters, no captions, no signature, no watermark.
```
