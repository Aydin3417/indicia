// W20-A: the small per-case and per-person settings for the code-drawn art. A case that is not listed still gets a
// complete, consistent look: its motif and accent are picked from its id, so a new case ships looking deliberate.
// Painted art (assets/art) always wins; none of this is used for a slot that has a picture.
import { hash } from './svg';

/** The key object drawn on a case's cover. */
export type Motif = 'meteorite' | 'key' | 'phone' | 'flame' | 'glass' | 'letter' | 'clock' | 'lighthouse' | 'notebook'
  // W24-N: objects for evidence cards without a fitting drawing (src/art/procedural/items.ts), and First Snow's pier
  | 'pier' | 'thermometer' | 'printout' | 'hook' | 'keypad' | 'ring' | 'recorder' | 'screen' | 'plotter' | 'sdcard';

export interface CaseLook {
  motif: Motif;
  /** the lamp-light / rim colour that sets the case apart (kept warm and low; the brass stays the brand colour) */
  accent: string;
  /** a second, smaller object laid beside the motif (optional) */
  second?: Motif;
}

/** Hand-set looks. Add a line when a new case is written; leave it out and the id picks one. */
const CASES: Record<string, CaseLook> = {
  // Nothing Was Stolen: the etched iron slice in its brass mount, and the gallery key lost in July (G-3)
  'meteorite-gallery': { motif: 'meteorite', accent: '#9FB4C2', second: 'key' },
  // First Snow (W24-N: was the generic letter): a photograph of the pier under unbroken snow out to the bathhouse with
  // its one amber window, and the gate keypad beside it (docs/art/nordbad.md, cover), under an ice-blue rim
  'nordbad-pier': { motif: 'pier', accent: '#A9C2CF', second: 'keypad' },
  // Night Passage (W24: was the generic magnifier): a photograph of the white lighthouse at night with thrushes in its
  // beam, under a sea-green rim, and Rakel's burgundy oilcloth notebook beside it (docs/art/skarvoy.md, cover)
  'skarvoy-station': { motif: 'lighthouse', accent: '#8FB3A8', second: 'notebook' },
  // Return to Sender: a postcard under a post-box red rim, and the clock of a game by post (spoiler-free on their own)
  'reperbanen-post': { motif: 'letter', accent: '#C27C64', second: 'clock' },
  // The Last Request (W33): the studio clock (the hook is a time: twenty-one past midnight) under an on-air red rim,
  // and the request line's telephone beside it (spoiler-free: both are on the first page of the briefing)
  'kaigata-radio': { motif: 'clock', accent: '#B8594E', second: 'phone' },
  // the painted cases, for completeness (only used if their poster were ever missing)
  'kessler-workshop': { motif: 'key', accent: '#E7B46A', second: 'letter' },
  'first-watch': { motif: 'clock', accent: '#E7B46A' },
  'fennick-yard': { motif: 'flame', accent: '#E08A4E' },
  'skarnes-point': { motif: 'phone', accent: '#8FA7B5' },
};

const GENERIC: Motif[] = ['key', 'glass', 'letter', 'clock', 'phone'];
const ACCENTS = ['#E7B46A', '#D9A066', '#9FB4C2', '#C9A27A', '#B7A3C9'];

export function caseLook(caseId: string): CaseLook {
  const set = CASES[caseId];
  if (set) return set;
  const h = hash(caseId);
  return { motif: GENERIC[h % GENERIC.length], accent: ACCENTS[(h >>> 5) % ACCENTS.length] };
}

/** How a silhouette bust is cut. Any field left out is picked from the person's id. */
export interface BustLook {
  build?: 'slim' | 'medium' | 'broad';
  /** W24: 'plait' (a thick braid over one shoulder) and 'pixie' (short, a fringe swept across) are set by hand only */
  hair?: 'short' | 'parted' | 'long' | 'bun' | 'cropped' | 'bald' | 'bob' | 'plait' | 'pixie' | 'ponytail';
  /** W24: 'beanie' (a knitted watch cap) and 'hood' (a raised rain hood) are set by hand only */
  hat?: 'none' | 'fedora' | 'cap' | 'beanie' | 'hood';
  /** W28-P: 'cardigan' = a V-necked cardigan over a shirt collar (and a tie when `tie` is set) */
  collar?: 'suit' | 'coat' | 'turtleneck' | 'shirt' | 'cardigan';
  /** spectacles; `glassStyle` says which (W28-P: drawn on the face; 'up' = pushed up on the head, off the eyes) */
  glasses?: boolean;
  glassStyle?: 'round' | 'rimless' | 'half' | 'up';
  /** W28-P: colours in lamp light, from the case's portrait notes (docs/art/*.md); left out = picked from the id */
  skin?: string;
  eyes?: string;
  /** the outer garment (coat, jacket, cardigan, jumper) and what shows at the neck under it */
  coat?: string;
  under?: string;
  tie?: string;
  scarf?: string;
  /** W28-P: the hat's own colour (tweed, navy, felt, wool) */
  hatTone?: string;
  /** W28-P: small things that say who they are */
  marks?: Mark[];
  /** W24: the hair's colour in lamp light (grey, white); left out = ink like the rest of the silhouette */
  hairTone?: string;
  /** W24: something worn on the chest that says who they are (W24-N: a hand lens on a cord, a camera strap) */
  extra?: 'none' | 'binoculars' | 'lens' | 'camera';
  /** W24-N: a beard (and its colour in lamp light; left out = the hair's) */
  beard?: 'none' | 'short' | 'full';
  beardTone?: string;
  /** W27-E: the hand gesture on the breaking stage (ART_BIBLE §6: one tell per person); left out = from the id */
  tell?: 'brow' | 'hair' | 'mouth' | 'neck' | 'ear';
}

/** W28-P: details drawn on a bust (skin, things worn, the cut of the cloth). */
export type Mark = 'freckles' | 'stubble' | 'laugh' | 'nosering' | 'earring' | 'pencil' | 'pencilear' | 'badge' | 'lanyard'
  | 'chain' | 'stripes' | 'check' | 'pen' | 'redeyes' | 'moustache' | 'quilted' | 'untidy' | 'stoop';

/** Hand-set busts for people of art-less cases (by person id, as the server sends it). */
const PEOPLE: Record<string, BustLook> = {
  // Nothing Was Stolen
  // W24-N, after docs/art/meteorite.md: Simon 46, light-brown hair, steel glasses, a hand lens on a green cord; Nora 26,
  // a messy bun, a camera strap (was a bob); Astrid 33, straight fair hair; Konrad 58, a tweed flat cap and a trimmed
  // grey beard (was a fedora); Vera 61, short iron-grey hair and her hand lens (was a dark bun); Bjørk 63, untidy white
  // hair (was bald). p-nils shows First Watch's painted Nils (src/art/index.ts, PERSON_ALIAS).
  simon: { build: 'slim', hair: 'parted', hat: 'none', collar: 'cardigan', glasses: true, glassStyle: 'round', hairTone: '#7A6248', extra: 'lens', tell: 'brow', skin: '#E3C7AE', eyes: '#56707E', coat: '#6E6D68', under: '#AFC4D6', tie: '#262A36' },
  nora: { build: 'slim', hair: 'bun', hat: 'none', collar: 'coat', extra: 'camera', tell: 'hair', hairTone: '#2A1F19', skin: '#E6CBB2', eyes: '#4A3A2C', coat: '#2B2F37', under: '#D8D2C4', scarf: '#6E2A30', marks: ['nosering', 'pencil', 'stripes'] },
  astrid: { build: 'slim', hair: 'long', hat: 'none', collar: 'coat', glasses: false, hairTone: '#C9B486', tell: 'mouth', skin: '#ECD3BE', eyes: '#5E7888', coat: '#A47E52', under: '#A47E52', marks: ['redeyes'] },
  konrad: { hatTone: '#6E5E46', build: 'broad', hair: 'cropped', hat: 'cap', collar: 'shirt', beard: 'short', beardTone: '#8A877E', hairTone: '#8A877E', tell: 'neck', skin: '#D6A88A', eyes: '#4E4436', coat: '#3E4636', under: '#8A5A48', marks: ['check', 'quilted', 'chain'] },
  'p-vera': { build: 'slim', hair: 'pixie', hat: 'none', collar: 'cardigan', glasses: true, glassStyle: 'up', hairTone: '#8E8C86', extra: 'lens', skin: '#E0C2A8', eyes: '#56674E', coat: '#34483A', under: '#C9C2B0', marks: ['laugh'] },
  'p-nils': { hatTone: '#2A3040', build: 'broad', hair: 'short', hat: 'cap', collar: 'coat', skin: '#D9B094', coat: '#2A3040', under: '#6E6E68' },
  'p-bjork': { build: 'slim', hair: 'parted', hat: 'none', collar: 'suit', hairTone: '#CFCBC0', skin: '#E2C6B0', coat: '#2A3348', under: '#D8D4CA', tie: '#4A3A3A', marks: ['untidy', 'stoop'] },
  // First Snow
  // W24-N, after docs/art/nordbad.md: Viggo 44, close-cropped fair hair going grey, a short reddish beard; Marit 29, white-
  // blonde hair scraped back into a short ponytail, a down jacket (was long dark hair); Tor 68, the victim, a pilot's
  // cap, white crew-cut and a short white beard
  viggo: { build: 'broad', hair: 'cropped', hat: 'none', collar: 'turtleneck', glasses: false, hairTone: '#8C8372', beard: 'short', beardTone: '#7A5038', tell: 'neck', skin: '#D9B094', coat: '#2E3A44', under: '#2E3A44' },
  // W24: 52, short dark hair streaked with grey, a navy wool coat (docs/art/nordbad.md); also Night Passage's night nurse
  henny: { build: 'slim', hair: 'pixie', hat: 'none', collar: 'coat', glasses: false, hairTone: '#4A4842', tell: 'mouth', skin: '#E2C6AE', coat: '#28324A', under: '#9AA6B0' },
  marit: { build: 'slim', hair: 'ponytail', hat: 'none', collar: 'coat', glasses: false, hairTone: '#CDC3A2', tell: 'hair', skin: '#EAD2BE', coat: '#3A4A5E', under: '#C9C4B8', marks: ['quilted'] },
  'p-tor': { hatTone: '#2A3040', build: 'broad', hair: 'cropped', hat: 'cap', collar: 'coat', glasses: false, hairTone: '#D6D2C6', beard: 'short', skin: '#D6A88A', coat: '#24304A', under: '#6E6E68' },
  // Night Passage (Henny Sørli is First Snow's, above). W24, after docs/art/skarvoy.md: Jorunn 38, strong, a thick
  // dark-blonde plait, waxed jacket; Mats 47, lean, short hair greying, rimless glasses, jacket over a checked shirt;
  // Arne 61, short and broad, knitted watch cap, fisherman's jumper; Liv 20, slight, the station waterproof's hood up;
  // Rakel 63, small and wiry, short white hair she cuts herself, binoculars round her neck (was a cropped, dark,
  // male-reading head: the board's victim card showed a man)
  jorunn: { build: 'medium', hair: 'plait', hat: 'none', collar: 'coat', glasses: false, hairTone: '#8A7248', tell: 'brow', skin: '#DDB898', eyes: '#7A8890', coat: '#3E4A30', under: '#5E6A44', marks: ['freckles', 'pencilear'] },
  mats: { build: 'slim', hair: 'short', hat: 'none', collar: 'coat', glasses: true, glassStyle: 'rimless', hairTone: '#3A3936', tell: 'ear', skin: '#E0C4AC', eyes: '#4E5A66', coat: '#283247', under: '#7A8696', scarf: '#5A2A30', marks: ['check'] },
  arne: { hatTone: '#3A3F46', build: 'broad', hair: 'short', hat: 'beanie', collar: 'turtleneck', glasses: false, tell: 'neck', skin: '#C98A70', eyes: '#56707E', coat: '#B8962E', under: '#6E6E68', marks: ['stubble'] },
  liv: { build: 'slim', hair: 'bob', hat: 'hood', collar: 'coat', glasses: false, tell: 'mouth', hairTone: '#5A4030', skin: '#EED8C6', eyes: '#5A4A36', coat: '#3E5A3A', under: '#3E5A3A' },
  'p-rakel': { build: 'slim', hair: 'pixie', hat: 'none', collar: 'coat', glasses: false, hairTone: '#A9A598', extra: 'binoculars', skin: '#D6AE90', coat: '#6A6A4E', under: '#8A8270', marks: ['laugh'] },
  // Return to Sender
  gunnar: { hatTone: '#222C44', build: 'broad', hair: 'short', hat: 'cap', collar: 'coat', glasses: true, glassStyle: 'up', hairTone: '#8E8A80', tell: 'neck', skin: '#D49C80', eyes: '#56707E', coat: '#26304A', under: '#6E6D68', marks: ['badge'] },
  sindre: { build: 'slim', hair: 'parted', hat: 'none', collar: 'turtleneck', glasses: false, hairTone: '#8A7050', tell: 'hair', skin: '#EBD6C4', eyes: '#5E7888', coat: '#5A5A58', under: '#141416', scarf: '#6E2A30' },
  ingrid: { build: 'medium', hair: 'bob', hat: 'none', collar: 'coat', glasses: true, glassStyle: 'half', hairTone: '#8A8478', tell: 'mouth', skin: '#E4C8B2', eyes: '#56674E', coat: '#B8A47E', under: '#7A6A5A', marks: ['chain'] },
  derya: { build: 'slim', hair: 'bun', hat: 'none', collar: 'coat', glasses: false, hairTone: '#231C18', tell: 'brow', skin: '#C99E7C', eyes: '#3E2E22', coat: '#2E3440', under: '#7FA2A8', marks: ['earring', 'lanyard', 'quilted'] },
  'p-halvor': { build: 'slim', hair: 'bald', hat: 'none', collar: 'cardigan', glasses: true, glassStyle: 'half', hairTone: '#DAD6CC', beard: 'short', beardTone: '#DAD6CC', skin: '#E2C4AC', coat: '#5A4030', under: '#D8D0C0', marks: ['pen', 'laugh'] },
  'p-bodil': { build: 'medium', hair: 'bun', hat: 'none', collar: 'coat', glasses: true, glassStyle: 'round', hairTone: '#DAD6CC', skin: '#E6CAB4', coat: '#7A5A6A', under: '#A8A090', marks: ['quilted', 'laugh'] },
  'p-jerzy': { hatTone: '#5E5E5A', build: 'medium', hair: 'short', hat: 'fedora', collar: 'coat', glasses: false, hairTone: '#D6D2C6', skin: '#DDBBA0', coat: '#3A3A36', under: '#6E6A60', marks: ['moustache', 'laugh'] },
  // Dead Air (W33). Torbjørn 54, marine electrician: broad, cropped greying hair, a work jacket, a roll of black tape
  // round his knuckle (his tell is the neck); Lise 48, the presenter: an ash-brown bob going grey, a wool scarf wound at her lost
  // throat, half-moon glasses; Oda 34, the night technician: dark hair scraped into a ponytail, a pencil behind her ear,
  // a station lanyard, a roll-up; Kristoffer 29, the newsreader: parted fair hair, a shirt and a loosened tie; Peder 62,
  // the victim: bald, a white beard and round glasses, a cardigan; Ivar, the porter: a peaked cap and a navy coat;
  // Gerd 89, his mother: a white bun and a cardigan
  torbjorn: { build: 'broad', hair: 'cropped', hat: 'none', collar: 'coat', glasses: false, hairTone: '#8E8A80', tell: 'neck', skin: '#D3A285', eyes: '#56707E', coat: '#3A4234', under: '#6E6A5E', marks: ['stubble', 'quilted'] },
  lise: { build: 'medium', hair: 'bob', hat: 'none', collar: 'coat', glasses: true, glassStyle: 'half', hairTone: '#8C7A62', tell: 'mouth', skin: '#E6CBB6', eyes: '#5E7888', coat: '#4A3A44', under: '#8A7A70', scarf: '#8A5A3A', marks: ['earring'] },
  oda: { build: 'slim', hair: 'ponytail', hat: 'none', collar: 'turtleneck', glasses: false, hairTone: '#2A2420', tell: 'ear', skin: '#E2C6AE', eyes: '#3E3A34', coat: '#2E3440', under: '#22262C', marks: ['pencilear', 'lanyard'] },
  kristoffer: { build: 'slim', hair: 'parted', hat: 'none', collar: 'shirt', glasses: false, hairTone: '#BFA678', tell: 'hair', skin: '#EBD3BE', eyes: '#56674E', coat: '#5A5E66', under: '#D8D4CA', tie: '#6E2A30', marks: ['laugh'] },
  'p-peder': { build: 'medium', hair: 'bald', hat: 'none', collar: 'cardigan', glasses: true, glassStyle: 'round', hairTone: '#DAD6CC', beard: 'short', beardTone: '#DAD6CC', skin: '#E0BEA4', coat: '#6A5A3E', under: '#D0C8B8', tie: '#2A3348', marks: ['pen'] },
  'p-ivar': { hatTone: '#232A3A', build: 'medium', hair: 'short', hat: 'cap', collar: 'coat', glasses: false, hairTone: '#A8A498', skin: '#D8B498', coat: '#252E44', under: '#6E6E68', marks: ['badge', 'moustache'] },
  'p-gerd': { build: 'slim', hair: 'bun', hat: 'none', collar: 'cardigan', glasses: true, glassStyle: 'round', hairTone: '#E2DED6', skin: '#E8CEBA', coat: '#6A7A8A', under: '#D8D0C0', marks: ['laugh', 'stoop'] },
};

const pick = <T,>(list: readonly T[], v: number) => list[v % list.length];

export function bustLook(id: string): Required<BustLook> {
  const set = PEOPLE[id] ?? {};
  const h = hash(`bust:${id}`);
  return {
    build: set.build ?? pick(['slim', 'medium', 'broad'] as const, h),
    hair: set.hair ?? pick(['short', 'parted', 'long', 'bun', 'cropped', 'bald', 'bob'] as const, h >>> 3),
    // most people go bareheaded; a hat is a strong shape, keep it rare
    hat: set.hat ?? pick(['none', 'none', 'none', 'fedora', 'none', 'cap'] as const, h >>> 7),
    collar: set.collar ?? pick(['suit', 'coat', 'turtleneck', 'shirt', 'cardigan'] as const, h >>> 11),
    glasses: set.glasses ?? ((h >>> 15) % 5 === 0),
    glassStyle: set.glassStyle ?? pick(['round', 'rimless', 'half'] as const, h >>> 17),
    hairTone: set.hairTone ?? '',
    skin: set.skin ?? pick(['#E2C4A8', '#D9B596', '#E8CDB4', '#C99E7E', '#D4A98A'] as const, h >>> 2),
    eyes: set.eyes ?? pick(['#4E6A7A', '#5A4A36', '#56674E', '#3E4E5E'] as const, h >>> 5),
    coat: set.coat ?? pick(['#3E4A52', '#4A3F36', '#2F3A33', '#5A5048', '#3A3A44'] as const, h >>> 9),
    under: set.under ?? pick(['#B9C2C8', '#8A7A68', '#6E6458', '#C9BFA8'] as const, h >>> 13),
    tie: set.tie ?? '',
    scarf: set.scarf ?? '',
    marks: set.marks ?? [],
    hatTone: set.hatTone ?? '',
    extra: set.extra ?? 'none',
    beard: set.beard ?? 'none',
    beardTone: set.beardTone ?? '',
    tell: set.tell ?? (['brow', 'hair', 'mouth', 'neck', 'ear'] as const)[(h >>> 19) % 5],
  };
}
