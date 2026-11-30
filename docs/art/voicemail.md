# Art spec — "The Voicemail" / "Sesli Mesaj" (`skarnes-point`)

For stream A (Google Flow, Nano Banana 2.1, image mode). Nothing below exists yet; every lookup falls back today:
monogram portraits, code-drawn plans (from `server/cases/voicemail/places.ts`), generic document and lab drawings
(`src/art/index.ts` maps every item and lab job of this case to one), and typographic day reports. I did **not** touch
`assets/art/manifest.json`: add the entries when the files exist and run `npm run art` (it regenerates
`src/art/registry.ts`).

Scaffolds: `docs/ART_BIBLE.md` §6, verbatim. Append the **STYLE** block at the end of this file to every prompt
(`{STYLE}` below). Portraits = "Portrait (composed)" scaffold, then the expression-edit chain. Plates = the room-plate
scaffold with a colour-block layout guide made by code from `places.ts` (plan) + `scenes.ts` (zone shapes); the guide
coordinates are the zone rectangles quoted below. Close-ups, evidence, reports, nights = the scaffolds in §6 and §8.

Case rules for the art:
* **The body is never shown.** At the foot of the stairs there is police tape on the flagstones and a chalk ring on a
  step, nothing else. No blood anywhere.
* Weather: Friday night was a gale (storm Hedda). Everything investigated on Saturday is grey, wet, wind-scoured;
  Sunday is still and pale.
* One amber light per image; at most one burgundy object (suggested ones are named per image).
* No UV traces in this case: **no `-uv` layers are needed** (the scenes fall back to the plain plate under the UV
  lamp, which shows nothing; that is correct).
* Every document is illegible scribble (the case's real documents are generic drawings, see "Reuse" below).

## Keys and sizes

| Kind | Key (registry) | File (under `assets/art/`) | Size |
|---|---|---|---|
| Cover | `skarnes-point` | `covers/voicemail.webp` | 900×1200 (3:4) |
| Portrait × 4 stages | `maren`, `aksel`, `ida`, `henrik` | `portraits/<id>/{composed,uneasy,strained,breaking}.webp` | 720×960 |
| Face crops (from the portraits, not generated) | same ids | `faces/<id>/{composed,uneasy,strained,breaking}.webp` | 192×192 |
| Witness portrait | `p-elin`, `p-sigrid`, `p-rune` | `portraits/<id>/portrait.webp` + `faces/<id>/portrait.webp` | 720×960 / 192² |
| Scene plate | `voicemail/cottage`, `voicemail/causeway`, `voicemail/harbour`, `voicemail/house`, `voicemail/radio` | `scenes/voicemail/<room>.webp` | 2000×1640 |
| Close-up (by zone id) | 21 zones, listed below | `closeups/voicemail/<zone id>.webp` | 1024² |
| Evidence object | `ev-vm-phone`, `ev-vm-watch`, `ev-vm-photo` | `evidence/voicemail/<id>.webp` | 768² |
| Day report | `voicemail/1`, `voicemail/2` | `reports/voicemail-day<n>.webp` | 1080×784 |
| Night event | `voicemail/n1-vm-sigrid`, `voicemail/n1-vm-maren`, `voicemail/n-vm-day1` | `nights/voicemail/<night id>.webp` | 1080×784 |

When the faces exist, add their measured face centres to `FACE` in `src/art/index.ts` (default 0.55, 0.32).

## Cover — `covers/voicemail.webp` (900×1200)

```
Vertical crime-poster key art for a detective game case cover, 3:4. A small whitewashed lighthouse keeper's cottage on a low rocky point at night, seen from the sea, one lit upstairs window; behind it the dark lighthouse tower with its lamp off. Out on black water, far off, the lit shape of a small ferry crossing the frame, a thin trail of white sound-lines drawn from its funnel like a horn blast travelling across the water to the cottage. In the foreground on a wet stone step, a mobile phone lying face up, its screen glowing amber with a simple sound-wave shape (no letters, no numbers). One burgundy accent only: the phone's cork case. The top 30% of the frame is empty dark night sky and sea mist, left clear for a title. Quiet, adult, lamp-lit, restrained; no people, no body, no blood. {STYLE}
```

## Portraits — WHO descriptions (reuse verbatim for all four stages)

Scaffold: "Portrait (composed)" from ART_BIBLE §6 with `{WHO}` below, then the edit chain composed → uneasy → strained →
breaking. Breaking gets the tell gesture named here (it matches the case text).

* **maren** — "a 34-year-old Scandinavian woman, managing director of a family ferry company, dark blonde hair in a
  low practical knot, a few strands loose, pale tired eyes, no make-up, a navy wool coat over a grey roll-neck, a
  plain steel wristwatch worn on the inside of her left wrist; composed, kind, organised, a woman who looks after
  everyone". Burgundy: a thin scarf at her throat. Tell gesture (*breaking*): **unbuckling her wristwatch, eyes wet**.
* **aksel** — "a 36-year-old Norwegian boatbuilder, big shoulders, red-brown beard, hair tied back, sawdust on a
  faded oilskin jacket over a checked work shirt, tar in the lines of his knuckles, red-rimmed eyes from no sleep".
  Burgundy: none (a rust-red beanie is fine as the one warm accent). Tell gesture: **knuckles pressed to his mouth**.
* **ida** — "a 31-year-old woman radio sound engineer, short dark bob, a dent in her hair above one ear from
  headphones, large headphones hanging around her neck, an oversized black jumper with the sleeves pushed up, silver
  rings, quick clever eyes, a forced half-smile". Burgundy: lipstick. Tell gesture: **one hand pressed over her ear**.
* **henrik** — "a 59-year-old ferry captain, weathered face, white stubble, heavy grey eyebrows, a navy captain's
  jacket with tarnished brass buttons, holding a peaked captain's cap by its peak in front of his chest; formal,
  loyal, ashamed". Burgundy: none (keep him charcoal and navy). Tell gesture: **the cap crushed in both hands**.
* Witnesses (single neutral portrait, same scaffold):
  * **p-elin** (the victim, as she was; used for her card only) — "a 31-year-old woman, quick and restless, short
    windswept fair hair, freckles, a big ferry-company fleece zipped to the chin, laughing at something off-camera".
    Expression: alive, amused. No sadness, no injury.
  * **p-sigrid** — "a 70-year-old widow, silver hair set for a birthday, pearl earrings, a cardigan over a good silk
    blouse, a walking stick; red eyes, holding an old phone in both hands".
  * **p-rune** — "a night port officer in his fifties, high-visibility jacket over a fisherman's jumper, reading
    glasses on a cord, a pencil behind his ear, a logbook under his arm".

## Scene plates (top-down; object positions = the zone rectangles in `scenes.ts`, canvas 1000×820)

Room-plate scaffold, `{ROOM}` as below. Name each guide block as the object it is.

* **voicemail/cottage** — "the ground floor of an old whitewashed stone lighthouse keeper's cottage, one room: a
  sea-chest writing desk with a laptop and papers top-left (0.07–0.29, 0.10–0.24); a very steep narrow wooden stair
  like a ship's ladder running up the inner wall at top-centre (0.38–0.50, 0.10–0.64) with a striped runner on the
  top landing and painted balusters; a wide window onto black sea at the top wall right of centre (0.58–0.82,
  0.06–0.12) with a paper timetable pinned to its frame; a stone sink and dish rack on the right wall (0.84–0.94,
  0.14–0.36); a scrubbed pine kitchen table with two chairs and one mug right of centre (0.58–0.82, 0.42–0.60); a hall
  with four iron coat hooks and boots on a mat bottom-left (0.06–0.32, 0.66–0.90); the front door at the bottom wall
  (0.20, 0.94); at the foot of the stair (0.36–0.52, 0.56–0.74) yellow police tape on the flagstones in a rough shape
  and a single felt slipper — no body". Burgundy: the cork phone-case shape inside a chalk ring on the third step.
* **voicemail/causeway** — "a single-lane road across wet tidal flats seen from above, seaweed strewn on the tarmac:
  on the left a small plywood hut with a lit window (0.08–0.24, 0.56–0.72), a red-and-white striped road barrier
  across the lane (0.30–0.34, 0.60–0.70), a grey camera on a pole just above it (0.28, 0.50), the causeway running off
  to the right edge (0.36–0.96, 0.58–0.72) towards a rocky point with a lighthouse tower at the far right; a gravel
  lay-by bottom-left with puddles and churned verge (0.08–0.32, 0.78–0.90)". Burgundy: none.
* **voicemail/harbour** — "a small ferry quay seen from above the morning after a storm: a glass-fronted harbour
  board top-left (0.06–0.22, 0.10–0.22); a small brick ferry-company office with a white ship painted on its door
  left (0.06–0.30, 0.40–0.64); a mid-size white island ferry moored along the top (0.42–0.92, 0.12–0.32); the wet
  quay across the middle (0.36–0.96, 0.36–0.56); a small cargo ferry moored lower right with a coiled old rope on the
  quay beside it (0.42–0.82, 0.62–0.78); a barrier gate with a glass booth bottom-left (0.06–0.26, 0.78–0.88)".
  Burgundy: the ferry's funnel band.
* **voicemail/house** — "a dining room in a fine old town house the morning after a birthday dinner: a long table with
  white cloth, a half-eaten cake with many burnt-down candles and place cards, one chair pushed far back (0.08–0.58,
  0.10–0.50); a sideboard top-right with an old phone on it (0.62–0.92, 0.10–0.20); a wall of framed family
  photographs on the right wall (0.80–0.96, 0.33–0.77; zone moved to match the plate); a hall with a coat stand bottom-left (0.06–0.36, 0.62–0.90)". Burgundy:
  the wine-red table runner.
* **voicemail/radio** — "a small local radio station over a shop: a studio behind glass with a mixing desk, two
  microphones on arms and a dark ON AIR lamp top-right (0.40–0.90, 0.10–0.50); a cluttered desk with an editing
  screen, headphones on a hook and cold coffee cups bottom-left (0.08–0.38, 0.56–0.76); a door on the right wall".
  Burgundy: a burgundy foam windscreen on one microphone.

## Close-ups (`closeups/voicemail/<zone id>.webp`, 1024², Close-up scaffold)

Subjects below; details sit where `scenes.ts` puts them (x, y on the card). Keep the torch from the upper left.

| Zone | Subject |
|---|---|
| `z-vm-stairtop` | "the narrow top landing of a steep wooden stair: a striped runner folded back on itself in a neat ridge at the edge of the top step (centre-left, low), two painted balusters cracked outward with pale splinters (right, middle), the top newel post (upper right), a bedroom door ajar behind" |
| `z-vm-stairfoot` | "the foot of a steep wooden stair on old flagstones: yellow police tape laid in a rough outline on the stones (no body), a chalk circle drawn on the third step (upper right), one felt slipper on its side (lower left)" |
| `z-vm-window` | "a deep cottage window onto black night sea, far out a ferry lane marked by two buoy lights; a paper ferry timetable pinned to the wooden frame with a pencilled note beside one line (centre-right), illegible" |
| `z-vm-desk` | "a sea-chest writing desk: an open laptop, an opened envelope with a two-page letter on heavy paper (centre), a printed airline booking (upper right), a folded sheet of lined paper (lower left), a mug of pens" |
| `z-vm-kitchen` | "a scrubbed pine kitchen table seen close: two faint dried tea rings a hand apart, one mug half full of cold tea, a teapot, two chairs pulled out" |
| `z-vm-sink` | "a stone cottage sink and wooden dish rack: one mug washed and turned upside down on the rack, a tea towel folded neatly in three beside it" |
| `z-vm-hall` | "four iron coat hooks on a whitewashed wall, one dry woman's coat on the first hook, the second hook empty with a dried water tide-line on the floorboards below it, boots on a mat, an old iron door latch" |
| `z-vm-hut` | "inside a plywood coastal-authority hut: a small heater, a printer, a folder of printed camera stills and a log sheet on a desk, rain on the window" |
| `z-vm-layby` | "a gravel lay-by beside a striped road barrier on a wet night-after: deep tyre ruts in churned grass, two crushed beer cans and a tiny spirits bottle beaded with rain by the barrier post" |
| `z-vm-mast` | "a grey traffic camera on a metal pole above a striped barrier, rain dried in streaks on its lens, grey sky" |
| `z-vm-board` | "a harbour master's departures board behind salt-blurred glass, chalked lines (illegible), one line struck through in red chalk" — the red chalk is the burgundy |
| `z-vm-office` | "a small ferry-company office: a key board with two empty hooks and a photograph of two grey estate cars pinned above them (upper left), a printer with a page in its tray (right), a cold kettle, a framed old ship photograph" |
| `z-vm-minutes` | "a shelf of box files labelled by month in a careful hand (illegible), one thin file pulled out, a page of handwritten minutes" |
| `z-vm-ferry` | "the deck and mess door of a small island ferry at its berth: a brass plate by a whistle cord (upper left); through the open mess door a bench with a balled-up blanket, an empty spirits bottle and a captain's cap (lower right)" |
| `z-vm-gate` | "a harbour vehicle gate: a striped barrier arm, an empty glass booth, a painted sign on the booth (illegible)" |
| `z-vm-skarven` | "the stern of a small cargo ferry made fast with fresh pale rope; on the wet quay, an old dark mooring rope coiled where it was dropped, its end frayed" |
| `z-vm-dining` | "the end of a birthday dinner: a cake with seventy burnt-down candle stubs, wine glasses, handwritten place cards, one card turned over with a short pencilled note (illegible)" |
| `z-vm-sideboard` | "an old woman's phone lying on a polished sideboard, its screen showing a single voice message bubble with a play triangle and a sound wave, very large; tiny grey text under it (illegible)" |
| `z-vm-photos` | "a wall of framed family photographs: ship launches, a christening, a girl of nineteen at a grand piano with a letter tucked into the frame (centre-left), a funeral under umbrellas in the rain" |
| `z-vm-studio` | "a small radio studio: mixing desk faders, two microphones on arms, a dark ON AIR lamp, a printed log clipped to the glass" |
| `z-vm-idadesk` | "a sound engineer's desk: an editing screen showing a waveform cut into pieces, headphones on a hook, a cold coffee" |

## Evidence objects (`evidence/voicemail/<id>.webp`, 768², Evidence-object scaffold)

* **ev-vm-phone** — "a smartphone in a cork case, face down, inside a clear police evidence bag (no label text)".
* **ev-vm-watch** — "a plain black fitness watch with a rubber strap, its small screen dark".
* **ev-vm-photo** — "an old framed photograph of a young woman at a grand piano, a folded letter tucked into the corner
  of the frame (illegible)". (Until it exists this item shows the `z-vm-photos` close-up.)

## Day reports (`reports/voicemail-day<n>.webp`, 1080×784, day-report scaffold, no people)

* **day 1** — "dusk on Saturday at a lonely lighthouse keeper's cottage on a rocky point, police tape across the door,
  the causeway road behind it shining wet, the sea still heaving after a storm, one lit window in the cottage".
* **day 2** — "Sunday evening on an empty ferry quay, the island ferry moored and dark, a single lit office window
  with a white ship painted on the door, calm grey water".

## Night events (`nights/voicemail/<night id>.webp`, 1080×784, night-event scaffold)

* **n1-vm-sigrid** (the fork) — "an old woman's kitchen at night: a phone lying on the table between two cups of tea,
  its screen glowing with a single message bubble, a walking stick against the chair; nobody's face shown, only an old
  hand resting beside the phone".
* **n1-vm-maren** — "a police station night desk: a phone receiver off its cradle on a blotter beside a typed note
  (illegible), rain on the window, harbour lights beyond".
* **n-vm-day1** — "a wet harbour at night after a storm: a broken quay lamp hanging from its post, two snapped mooring
  ropes trailing in the water, a night officer's lit booth in the distance".

## Reuse (no new image needed)

* Documents (`documents/*.webp`): statement (`ev-vm-sigrid`, `ev-vm-sigrid2`), device (`ev-vm-voicemail`, and the phone
  and watch until their own objects exist), folder (`ev-vm-prelim`, `ev-vm-notice`, `ev-vm-minutes`), phone-records
  (`ev-vm-extract`), ledger (`ev-vm-nightbook`, `ev-vm-harbourlog`, `ev-vm-onair`), contract (`ev-vm-letter`,
  `ev-vm-loan`), access-log (`ev-vm-barrierlog`), bank-record (`ev-vm-receipt`).
* Labs (`labs/*.webp`): digital (`a-vm-watch`, `a-vm-phone`, `a-vm-audio`, `ev-vm-watchlog`), autopsy (`a-vm-autopsy`,
  `ev-vm-autopsy` — no body, as drawn), fingerprints (`a-vm-print`, `ev-vm-printreport`), anpr (`ev-vm-stills`).
* The mapping is already in `src/art/index.ts` (`EVIDENCE_FALLBACK`, `ANALYSIS_LAB`).

## Priority if time is short

1. Cover, the four suspect portraits (16 images), the cottage plate.
2. Close-ups of the cottage (7) and `z-vm-board`, `z-vm-hut`, `z-vm-sideboard` (the clue spots).
3. The other four plates, the remaining close-ups, witness portraits.
4. Day reports, night events, evidence objects.

## STYLE (append to every prompt — from `docs/review/ui.md`, "Art wishlist")

```
STYLE: hand-drawn ink and watercolour wash illustration, European graphic novel and vintage crime-poster feeling; confident brush-and-nib ink line with varied weight, loose transparent watercolour washes, visible cold-press paper grain, a thin off-white paper border around the picture. Strictly limited palette: graphite and charcoal greys, off-white paper, restrained burgundy accents, muted sage forensic green, a single warm amber light. Characterful drawn face with real asymmetry and age, not a glossy AI face, not photorealistic, not a 3D render. No text, no letters, no captions, no signature, no watermark.
```
