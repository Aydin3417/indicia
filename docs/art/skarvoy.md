# Art spec — "Night Passage" / "Gece Göçü" (`skarvoy-station`)

For stream A (Google Flow, Nano Banana 2.1, image mode). Nothing below exists yet; every lookup falls back today:
the code-drawn cover (`src/art/procedural/config.ts`: motif `glass` — the lantern lens — with the notebook as the
second object, sea-green rim) and ink busts (hand-set per person), code-drawn plans (from
`server/cases/skarvoy/places.ts`), the generic document and lab drawings, and typographic day reports. I did **not**
touch `assets/art/manifest.json` or `src/art/registry.ts`: add the entries when the files exist and run `npm run art`.

Scaffolds: `docs/ART_BIBLE.md` §6 and §8, verbatim. Append the **STYLE** block at the end of this file to every prompt
(`{STYLE}` below). Portraits = "Portrait (composed)" scaffold, then the expression-edit chain. Plates = the room-plate
scaffold with the colour-block layout guide described per room below. Close-ups, evidence, reports, nights = the
scaffolds in §6 and §8.

Case rules for the art:
* **The body is never shown.** At the foot of the tower there is a square of police tape on pegs and a folded jacket;
  nothing else. No blood, no figure on the rocks, no face in distress, no one falling.
* Early October, Skarvøy: a low island of heather, juniper and bare rock seven kilometres off Hallstedt, an old white
  stone lighthouse with an iron gallery, a tarred ringing hut, grey sea. Night images: wind, rain from the south-west,
  the lighthouse beam. Day images: wet grey-green light after a storm.
* One amber light per image (the lantern room, a hut lamp, a desk lamp); at most one burgundy object (named per image).
* **Birds are the clue, so draw them right or not at all.** Notebooks, registers, count sheets and screens are always
  illegible: no readable bird name, ring number, time or score anywhere. Never draw a cuckoo, a wryneck or a falcon as
  a hint in a picture of a person or room; the one exception is the cover (thrushes in the beam).
* **Jorunn's hands:** she wears no ring in any image. Her little finger has a faint paler band of skin; keep it subtle,
  never a close-up of it.
* No UV and no powder layers: this case has no hidden zones.

## Keys and sizes

| Kind | Key (registry) | File (under `assets/art/`) | Size |
|---|---|---|---|
| Cover | `skarvoy-station` | `covers/skarvoy.webp` | 900×1200 (3:4) |
| Portrait × 4 stages | `jorunn`, `mats`, `arne`, `liv` | `portraits/<id>/{composed,uneasy,strained,breaking}.webp` | 720×960 |
| Face crops (from the portraits, not generated) | same ids | `faces/<id>/{composed,uneasy,strained,breaking}.webp` | 192×192 |
| Victim portrait | `p-rakel` | `portraits/p-rakel/portrait.webp` + `faces/p-rakel/portrait.webp` | 720×960 / 192² |
| Witness portrait (**reuse**) | `henny` | First Snow's Henny Sørli: the person id is the same, so her portrait is picked up with no change | — |
| Scene plate | `skarvoy/tower`, `skarvoy/house`, `skarvoy/hut`, `skarvoy/jetty`, `skarvoy/heath`, `skarvoy/ward` | `scenes/skarvoy/<room>.webp` | 2000×1640 |
| Close-up (by zone id) | 31 zones, listed below | `closeups/skarvoy/<zone id>.webp` | 1024² |
| Evidence object | `ev-sv-ring`, `ev-sv-recorder`, `ev-sv-pc`, `ev-sv-plotter`, `ev-sv-envelope` | `evidence/skarvoy/<id>.webp` | 768² |
| Day report | `skarvoy/1`, `skarvoy/2`, `skarvoy/3` | `reports/skarvoy-day<n>.webp` | 1080×784 |
| Night event | `skarvoy/n1-sv-ward`, `skarvoy/n1-sv-gunn`, `skarvoy/n-sv-day1`, `skarvoy/n2-sv-fork`, `skarvoy/n2-sv-jorunn`, `skarvoy/n-sv-day2` | `nights/skarvoy/<night id>.webp` | 1080×784 |

When the faces exist, add their measured face centres to `FACE` in `src/art/index.ts` (default 0.55, 0.32).

## Cover — `covers/skarvoy.webp` (900×1200)

```
Vertical crime-poster key art for a detective game case cover, 3:4. Night on a small, low, treeless island: an old white stone lighthouse with an iron gallery stands on dark rock, its beam sweeping out over a black sea; in the beam, dozens of small thrushes fly past like sparks. Far below the gallery, on the rocks, a small square of police tape on pegs catches the light. One small amber glow: the lantern room. One burgundy accent only: a field notebook with an oilcloth cover lying closed on a wet rock in the foreground. The top 30% of the frame is dark sky with the beam and the birds, left clear for a title. Quiet, adult, windy, restrained; no people, no body, no blood. {STYLE}
```

## Portraits — WHO descriptions (reuse verbatim for all four stages)

Scaffold: "Portrait (composed)" from ART_BIBLE §6 with `{WHO}` below, then the edit chain composed → uneasy → strained →
breaking. Breaking gets the tell gesture named here (it matches the case text).

* **jorunn** — "a 38-year-old Norwegian field ornithologist, strong and weathered, dark blonde hair in a thick plait,
  freckles, clear grey eyes, a green waxed jacket over a moss-coloured wool jumper, a pencil behind one ear; warm,
  capable, open-faced". No ring on any finger; the faintest paler band on her left little finger. Burgundy: none.
  Tell gesture (*breaking*): **her thumb pressed over the pale band on her little finger, eyes down**.
* **mats** — "a 47-year-old university ecologist, lean, sharp-featured, short dark hair greying at the temples,
  rimless glasses, a navy technical jacket over a checked shirt, a striped wool scarf; clever, impatient, defensive".
  Burgundy: the scarf's stripe. Tell gesture: **glasses off, held in one hand, the other hand rubbing his eyes**.
* **arne** — "a 61-year-old island boatman, short and broad, a weather-beaten red face, white stubble, a knitted watch
  cap, a yellow oilskin over a grey fisherman's jumper, big scarred hands holding a short length of cord; silent,
  stubborn, kind". Burgundy: none. Tell gesture: **the cord pulled tight between both fists, a half-made knot in it**.
* **liv** — "a 20-year-old volunteer bird ringer, slight, pale, short brown hair under a rain hood, a too-big green
  station waterproof with the hood up, a hood string toggle between her teeth; earnest, frightened, honest". Burgundy:
  none. Tell gesture: **the hood string toggle bitten between her teeth, eyes wet, looking past the viewer**.
* Victim (single neutral portrait, same scaffold):
  * **p-rakel** (as she was; used for her card only) — "a 63-year-old Norwegian bird-observatory warden, small and
    wiry, short white hair cut by herself, deep laughter lines, binoculars round her neck, a faded oilcloth field
    jacket with a notebook in the breast pocket; dry, fierce, amused, looking up at the sky". Expression: alive, wry.
    No sadness, no injury.
  * **henny** — **do not generate**: reuse First Snow's Henny Sørli (`portraits/henny/…`). She is the same woman (the
    night-ward nurse); here she only signs the ward's night log.

## Scene plates (top-down; object positions = the zone rectangles in `scenes.ts`, canvas 1000×820)

Room-plate scaffold, `{ROOM}` as below. Each plate is generated from a **colour-block layout guide**: a flat 1000×820
image, background mid-grey (#808080) for floor or ground, walls as black 8 px lines along the plan's `wall` segments,
and one flat colour per object kind, the rectangles exactly as listed (fractions of width/height). Colour key used in
every room: **cyan** #00B7EB furniture, **orange** #F28C28 doors and gates, **green** #3CB371 the clue spot of the room,
**magenta** #D33682 machines and panels, **yellow** #F4D03F paper and boards, **blue** #2E5CB8 water or windows,
**brown** #8B5A2B boats and vehicles, **white** #F2F2F2 rock.

### `skarvoy/tower` — the lighthouse (a cut-away: the gallery seen from above, the foot of the tower below)

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Lantern room (lens, stool) | magenta | 0.36, 0.20, 0.22, 0.22 | `z-sv-lantern` |
| Gallery ring (iron boards) | — | 0.30, 0.14, 0.66, 0.34 | — |
| Gallery rail on the sea side | green | 0.62, 0.30, 0.30, 0.12 | `z-sv-gallery` |
| Clipboard by the lantern door | yellow | 0.62, 0.48, 0.14, 0.10 | `z-sv-clip` |
| Rocks at the foot, police tape square | white | 0.06, 0.60, 0.30, 0.30 | `z-sv-foot` |
| Tower door | orange | 0.42, 0.80, 0.16, 0.10 | `z-sv-door` |
| Sea (top right) | blue | 0.80, 0.06, 0.16, 0.08 | — |

`{ROOM}`: "an old white stone lighthouse drawn as a cut-away from above at dawn after a storm: at the top a round
lantern room with a great glass lens and a folding stool, ringed by an iron gallery with a solid chest-high rail, wet
boards, a clipboard on a nail by the lantern door; below, at the foot of the tower, grey lichened rock with a small
square of police tape on pegs and a folded field jacket; a heavy white door with a black iron latch; the sea beyond".
Burgundy: the oilcloth notebook in the jacket pocket. The amber light is the lantern.

### `skarvoy/house` — the station house

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Rakel's desk | cyan | 0.06, 0.08, 0.30, 0.22 | `z-sv-office` |
| Station computer | magenta | 0.38, 0.08, 0.14, 0.14 | `z-sv-pc` |
| Shelf of old notebooks | yellow | 0.06, 0.34, 0.30, 0.08 | `z-sv-shelf` |
| Hall shelf, station book | yellow | 0.56, 0.08, 0.16, 0.12 | `z-sv-staff` |
| Drying room, boots and waterproofs | cyan | 0.76, 0.08, 0.18, 0.20 | `z-sv-drying` |
| Common room, table, stove, cribbage board | green | 0.06, 0.52, 0.40, 0.30 | `z-sv-common` |
| Dormitory, six bunks | cyan | 0.56, 0.50, 0.36, 0.20 | `z-sv-dorm` |
| Jorunn's room (door shut, police seal) | orange | 0.56, 0.74, 0.36, 0.18 | `z-sv-jroom` |

`{ROOM}`: "an old lighthouse keeper's house turned bird station, seen from above with its roof off: top-left a cluttered
warden's desk with binoculars, a bird skull on a saucer and a stack of post, an old grey computer beside it, a shelf of
oilcloth notebooks under the window; a hall with a fat book on a shelf; a steamy drying room of boots and waterproofs; a
common room with a long table, a cold iron stove, two mugs and a cribbage board; a dormitory of six bunks, one made, a
canvas bag at its foot; at the back a small neat room with its door shut; worn pine boards, wet boot marks". Burgundy:
one oilcloth notebook on the shelf. The amber light is the desk lamp.

### `skarvoy/hut` — the ringing hut

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Ring register on the long table | green | 0.06, 0.10, 0.36, 0.20 | `z-sv-register` |
| Board of ring strings | magenta | 0.46, 0.10, 0.16, 0.12 | `z-sv-strings` |
| Laminated rules by the door | yellow | 0.66, 0.10, 0.28, 0.10 | `z-sv-poster` |
| Count binder | yellow | 0.06, 0.40, 0.22, 0.14 | `z-sv-binder` |
| Shoebox of nest cards | yellow | 0.32, 0.40, 0.22, 0.14 | `z-sv-nests` |
| Sink and drying rack | cyan | 0.66, 0.50, 0.26, 0.16 | `z-sv-sink` |
| Door | orange | 0.46, 0.90, 0.08, 0.04 | — |

`{ROOM}`: "the inside of a tarred wooden bird-ringing hut seen from above: a long table under a hanging lamp with an open
ledger, scales, calipers and small cloth bird bags on pegs; a board of hooks with wire strings of tiny aluminium rings;
a curling laminated sheet pinned by the door; a fat ring binder and a shoebox card index; a steel sink with a dripping
tap and a wooden drying rack holding a steel thermos upside down". Burgundy: a cloth bird bag. The amber light is the
table lamp.

### `skarvoy/jetty` — the jetty and the boathouse

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Stone boathouse, log on a shelf | yellow | 0.08, 0.10, 0.20, 0.14 | `z-sv-boatlog` |
| Concrete jetty | — | 0.42, 0.10, 0.52, 0.72 | — |
| Station boat with outboard and plotter | brown | 0.50, 0.36, 0.30, 0.20 | `z-sv-boat` |
| Mooring lines on bollards | green | 0.50, 0.60, 0.30, 0.08 | `z-sv-mooring` |
| End of the jetty, sign on a post | orange | 0.84, 0.10, 0.10, 0.14 | `z-sv-signal` |
| Boatman's cabin | cyan | 0.08, 0.56, 0.30, 0.30 | `z-sv-cabin` |
| Sea | blue | 0.42, 0.86, 0.54, 0.08 | — |

`{ROOM}`: "a concrete jetty in the lee of a rocky island seen from above on a grey wet morning: a small stone boathouse
with a ledger on a shelf; an open aluminium workboat with a big outboard and a small screen on its console, salt dried
white on its seats, tied to two bollards with untidy knots while every other line on the jetty is neat; a tin sign on a
post at the jetty's end beside a lifebuoy; at the root of the jetty a one-room wooden cabin with a stove pipe, an
oilskin hanging by the door". Burgundy: none. The amber light is the cabin window.

### `skarvoy/heath` — the heath and the north cliff

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Sound recorder on a stake | green | 0.12, 0.60, 0.14, 0.14 | `z-sv-recorder` |
| Mist-net lanes through juniper | cyan | 0.36, 0.40, 0.30, 0.12 | `z-sv-nets` |
| North cliff and eyrie ledge | white | 0.70, 0.08, 0.24, 0.20 | `z-sv-cliff` |
| Boardwalk hut → tower | yellow | 0.74, 0.60, 0.20, 0.30 | `z-sv-path` |

`{ROOM}`: "a low island heath seen from above: heather and juniper scrub to the edge, long lanes cut through it with
furled black mist nets on poles, a boardwalk crossing wet ground towards a white lighthouse at the bottom right, a sheer
cliff on the north side with a white-streaked ledge two-thirds down; in the heather, small, a grey sound recorder on a
wooden stake with a furry windshield". Burgundy: none. The amber light is a boardwalk lamp.

### `skarvoy/ward` — the long-stay ward

| Block | Colour | x, y, w, h | Zone |
|---|---|---|---|
| Nurses' station, lamp and night log | green | 0.06, 0.10, 0.30, 0.20 | `z-sv-wardlog` |
| Whiteboard of rooms | yellow | 0.06, 0.50, 0.30, 0.14 | `z-sv-ward-board` |
| Corridor | — | 0.40, 0.10, 0.08, 0.80 | — |
| Room 6: bed by the window, a chair | cyan | 0.50, 0.40, 0.40, 0.40 | `z-sv-ward-room` |
| Window on the harbour | blue | 0.60, 0.84, 0.20, 0.04 | — |

`{ROOM}`: "a quiet hospital long-stay ward at night seen from above: a nurses' station with a lamp, a telephone and a
ledger open, a whiteboard of rooms behind it with postcards pinned round the frame; a dim corridor; at the end a room
with a bed by a window over harbour lights, a woman asleep under a knitted blanket (face turned away), a plastic chair
pulled right up to the bed". Burgundy: the knitted blanket. The amber light is the nurses' lamp.

## Close-ups (`closeups/skarvoy/<zone id>.webp`, 1024², Close-up scaffold)

Subjects below; details sit where `scenes.ts` puts them (x, y on the card). Keep the torch from the upper left.

| Zone | Subject |
|---|---|
| `z-sv-foot` | "grey lichened rock at the foot of a white tower, a small square of police tape on pegs, a folded oilcloth field jacket with buttoned pockets (upper right), a head torch on its strap among the stones (lower left), its switch visible" — burgundy: the notebook's corner in the breast pocket |
| `z-sv-door` | "a heavy white-painted door at the foot of a stone tower, a black iron drop latch on the outside (right centre), weathered paint, wet step" |
| `z-sv-gallery` | "an iron lighthouse gallery seen along its boards: a solid salt-pitted rail at chest height (upper centre), wet grey boards with two pale curved scrapes running to the rail (lower left), a small bright aluminium ring caught between two boards (lower right); far below, rocks and a speck of police tape" |
| `z-sv-clip` | "a clipboard on a nail by a lantern-room door, a printed grid in a plastic sleeve filled with pencilled numbers (illegible), a pencil hanging on a string" |
| `z-sv-lantern` | "inside a lighthouse lantern room: a huge faceted glass lens, a folding stool and a grey blanket, an enamel mug on the floor by the stool (lower left) with a name painted on it (illegible)" |
| `z-sv-office` | "a cluttered warden's desk under a window: binoculars, a small bird skull on a saucer, a stack of post with a typed letter on top (illegible), pencil notes in its margin (upper left), an opened printed envelope under a stapler (lower right, illegible)" |
| `z-sv-pc` | "an old grey computer tower under a desk and a small monitor still awake, a little grey dialog box in its corner (illegible)" |
| `z-sv-shelf` | "a shelf of oilcloth field notebooks, one per year, the oldest soft as cloth; one pulled out and open at its inside cover with a young hand's writing (left, illegible)" — burgundy: the oldest notebook |
| `z-sv-staff` | "a fat cloth-bound book on a hall shelf, a pen on a chain, pages of names and dates (illegible)" |
| `z-sv-common` | "a long scrubbed table, a cold iron stove, two mugs, a wooden cribbage board with its pegs still in, a pencilled score on the back of a bill (centre right, illegible)" |
| `z-sv-dorm` | "six wooden bunks under a sloping ceiling, one made; on its pillow a small sealed box of earplugs (upper left); at its foot a canvas bag spilling a laptop, cables and an external drive with a strip of tape on it (lower right, illegible)" |
| `z-sv-drying` | "a narrow drying room of hot pipes, waterproofs and gloves on hooks, a row of rubber boots; one small pair (lower centre) soaked dark inside with heather seeds caught in the laces" |
| `z-sv-jroom` | "a small neat bedroom: a made bed, a desk under a window, a photograph of a sea cliff pinned over the bed, a cast-iron stove with its door open and a charred corner of printed paper in the ash (left), a desk drawer pulled open with a box of rings and a folded note (right, illegible)" |
| `z-sv-register` | "a big ring register open on a long table under a lamp, columns of tiny handwriting in two different hands (illegible), calipers and a pencil" |
| `z-sv-strings` | "a board of hooks with wire strings of small aluminium bird rings in graded sizes, the largest on the right" |
| `z-sv-poster` | "a laminated sheet with curling corners pinned beside a door, a printed list of rules (illegible)" |
| `z-sv-binder` | "a thick ring binder open on a table, printed grids of night counts filled in pencil (illegible)" |
| `z-sv-nests` | "a shoebox card index with coloured tabs, one card pulled up (left, illegible), a typed list pinned inside the lid (upper right, illegible)" |
| `z-sv-sink` | "a steel sink with a dripping tap and a wooden drying rack above the draining board holding a steel thermos upside down" |
| `z-sv-boat` | "an open aluminium workboat at a jetty: a big outboard, a small console with a plotter screen and an hour meter (illegible), a fresh crust of white salt across the windscreen, spray dried white on the seats" |
| `z-sv-mooring` | "two rope lines thrown round iron bollards in hasty loose hitches, and beyond them along the jetty older lines tied neatly" |
| `z-sv-boatlog` | "a tide-stained ledger on a shelf in a stone boathouse, a pencil pushed into its spine, columns of pencil (illegible)" |
| `z-sv-cabin` | "a one-room cabin: a bunk, a little iron stove, a kettle, a framed photograph of a smiling woman on the wall, a card propped against an old telephone (illegible), a yellow oilskin on a hook with salt dried white on its sleeves" — burgundy: none |
| `z-sv-signal` | "the end of a concrete jetty in wind: an iron bollard, a lifebuoy in a frame, a hand-painted tin sign screwed to a post (illegible)" |
| `z-sv-recorder` | "a small grey sound recorder on a wooden stake in wet heather, a furry windshield beaded with rain over its microphone, a strip of tape on its back (illegible); far across the heath, a small white lighthouse" |
| `z-sv-nets` | "black mist nets furled on tall poles in a lane cut through juniper scrub, a chalk board on a post at the lane's end (illegible)" |
| `z-sv-cliff` | "a sheer sea cliff seen from its edge, a ledge two-thirds down streaked white with old droppings, two bright steel climbing anchors drilled into the rock at the top with a small plastic tag (illegible)" |
| `z-sv-path` | "a wooden boardwalk crossing wet ground from a tarred hut to the white door of a lighthouse, a lamp on a post at each end" |
| `z-sv-wardlog` | "a hospital nurses' station at night: a lamp, a telephone, a ledger open at a page of small exact handwriting (illegible), a fob watch pinned upside down on a uniform at the edge of the frame" |
| `z-sv-ward-room` | "a hospital room at night: a bed by a window over harbour lights, a woman asleep under a knitted blanket with her face turned away, a plastic chair pulled right up to the bed, a dried white ring of salt on the floor under it" — burgundy: the blanket |
| `z-sv-ward-board` | "a hospital whiteboard of rooms and names (illegible) with a few postcards pinned round its frame" |

## Evidence objects (`evidence/skarvoy/<id>.webp`, 768², Evidence-object scaffold)

* **ev-sv-ring** — "a single small aluminium bird ring, falcon size, slightly open at the seam, polished smooth on the
  inside, its stamped number illegible". (Until it exists this item shows the `z-sv-gallery` close-up.)
* **ev-sv-recorder** — "a small grey night-sound recorder on a wooden stake, furry windshield, a strip of tape on its
  back". (Until it exists: `z-sv-recorder`.)
* **ev-sv-pc** — "an old grey computer tower and a small monitor". (Until it exists: `z-sv-pc`.)
* **ev-sv-plotter** — "a small chart plotter screen on a boat console, salt on its bezel". (Until it exists: `z-sv-boat`.)
* **ev-sv-envelope** — "an opened printed envelope, slit along the top, empty". (Until it exists: `z-sv-office`.)

## Day reports (`reports/skarvoy-day<n>.webp`, 1080×784, day-report scaffold, no people)

* **day 1** — "dusk on a low island: a white lighthouse with police tape across its door, the beam just coming on,
  thrushes in it".
* **day 2** — "a wet grey evening, the ringing hut's window lit, rain on the boardwalk to the lighthouse".
* **day 3** — "late afternoon before a storm, a police launch at the island's jetty, the lighthouse dark against a
  bruised sky".

## Night events (`nights/skarvoy/<night id>.webp`, 1080×784, night-event scaffold)

* **n1-sv-ward** (the moral fork) — "a small open workboat at a jetty at night with a strip of police seal tape across
  its console, a yellow oilskin waiting on the bollard, the lights of a town across black water; no faces".
* **n1-sv-gunn** — "a telephone ringing on a desk at night beside a shelf of old oilcloth notebooks".
* **n-sv-day1** — "a night desk, a typed weather warning under a mug, a window with rain".
* **n2-sv-fork** — "two earphones on a common-room table beside a small grey recorder and a cold stove, and on the
  other side of the table a request form waiting for a signature".
* **n2-sv-jorunn** — "a telephone receiver off its cradle at a night desk, a field notebook closed beside it".
* **n-sv-day2** — "the same night desk, a typed form with an empty signature line under a lamp".

## Reuse (no new image needed)

* **Henny Sørli** (`henny`): First Snow's portrait and face crop, picked up automatically by the shared person id.
* Documents and labs fall back to the generic drawings until the fallback work maps them: statement (`ev-sv-livstmt`,
  `ev-sv-arne2`, `ev-sv-liv2`), folder (`ev-sv-incident`, `ev-sv-doctor`, `ev-sv-warrant`), letter (`ev-sv-complaint`,
  `ev-sv-recovery`), ledger (`ev-sv-staffbook`, `ev-sv-register`, `ev-sv-boatlog`, `ev-sv-wardlog`, `ev-sv-archive`),
  notebook (`ev-sv-notebook`), form (`ev-sv-tally`), weather printout (`ev-sv-weather`), device (`ev-sv-pclog`,
  `ev-sv-recording`, `ev-sv-track`, `ev-sv-mast`); labs: autopsy (`a-sv-autopsy`, no body), trace (`a-sv-ring`),
  digital (`a-sv-pclog`, `a-sv-audio`, `a-sv-plotter`), records (`a-sv-centre`, `a-sv-archive`, `a-sv-mast`).

## Priority if time is short

1. Cover, the four suspect portraits (16 images), `p-rakel`, the tower plate.
2. Close-ups of the clue spots: `z-sv-gallery`, `z-sv-clip`, `z-sv-foot`, `z-sv-shelf`, `z-sv-register`,
   `z-sv-recorder`, `z-sv-boat`, `z-sv-jroom`.
3. The other five plates, the remaining close-ups.
4. Day reports, night events, evidence objects.

## STYLE (append to every prompt — from `docs/review/ui.md`, "Art wishlist")

```
STYLE: hand-drawn ink and watercolour wash illustration, European graphic novel and vintage crime-poster feeling; confident brush-and-nib ink line with varied weight, loose transparent watercolour washes, visible cold-press paper grain, a thin off-white paper border around the picture. Strictly limited palette: graphite and charcoal greys, off-white paper, restrained burgundy accents, muted sage forensic green, a single warm amber light. Characterful drawn face with real asymmetry and age, not a glossy AI face, not photorealistic, not a 3D render. No text, no letters, no captions, no signature, no watermark.
```
