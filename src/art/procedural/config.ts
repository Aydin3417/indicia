// W20-A: the small per-case and per-person settings for the code-drawn art. A case that is not listed still gets a
// complete, consistent look: its motif and accent are picked from its id, so a new case ships looking deliberate.
// Painted art (assets/art) always wins; none of this is used for a slot that has a picture.
import { hash } from './svg';

/** The key object drawn on a case's cover. */
export type Motif = 'meteorite' | 'key' | 'phone' | 'flame' | 'glass' | 'letter' | 'clock' | 'lighthouse' | 'notebook';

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
  // First Snow: the cold, ice-blue rim of a winter pier; the club's letter (spoiler-free on its own)
  'nordbad-pier': { motif: 'letter', accent: '#A9C2CF', second: 'key' },
  // Night Passage (W24: was the generic magnifier): a photograph of the white lighthouse at night with thrushes in its
  // beam, under a sea-green rim, and Rakel's burgundy oilcloth notebook beside it (docs/art/skarvoy.md, cover)
  'skarvoy-station': { motif: 'lighthouse', accent: '#8FB3A8', second: 'notebook' },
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
  hair?: 'short' | 'parted' | 'long' | 'bun' | 'cropped' | 'bald' | 'bob' | 'plait' | 'pixie';
  /** W24: 'beanie' (a knitted watch cap) and 'hood' (a raised rain hood) are set by hand only */
  hat?: 'none' | 'fedora' | 'cap' | 'beanie' | 'hood';
  collar?: 'suit' | 'coat' | 'turtleneck' | 'shirt';
  glasses?: boolean;
  /** W24: the hair's colour in lamp light (grey, white); left out = ink like the rest of the silhouette */
  hairTone?: string;
  /** W24: something worn on the chest that says who they are */
  extra?: 'none' | 'binoculars';
}

/** Hand-set busts for people of art-less cases (by person id, as the server sends it). */
const PEOPLE: Record<string, BustLook> = {
  // Nothing Was Stolen
  simon: { build: 'medium', hair: 'parted', hat: 'none', collar: 'suit', glasses: true },
  nora: { build: 'slim', hair: 'bob', hat: 'none', collar: 'turtleneck' },
  astrid: { build: 'slim', hair: 'long', hat: 'none', collar: 'coat' },
  konrad: { build: 'broad', hair: 'cropped', hat: 'fedora', collar: 'coat' },
  'p-vera': { build: 'slim', hair: 'bun', hat: 'none', collar: 'shirt', glasses: true },
  'p-nils': { build: 'broad', hair: 'short', hat: 'cap', collar: 'coat' },
  'p-bjork': { build: 'medium', hair: 'bald', hat: 'none', collar: 'suit' },
  // First Snow
  viggo: { build: 'broad', hair: 'cropped', hat: 'none', collar: 'turtleneck', glasses: false },
  // W24: 52, short dark hair streaked with grey, a navy wool coat (docs/art/nordbad.md); also Night Passage's night nurse
  henny: { build: 'slim', hair: 'pixie', hat: 'none', collar: 'coat', glasses: false, hairTone: '#4A4842' },
  marit: { build: 'slim', hair: 'long', hat: 'none', collar: 'turtleneck', glasses: false },
  'p-tor': { build: 'medium', hair: 'short', hat: 'cap', collar: 'coat', glasses: false },
  // Night Passage (Henny Sørli is First Snow's, above). W24, after docs/art/skarvoy.md: Jorunn 38, strong, a thick
  // dark-blonde plait, waxed jacket; Mats 47, lean, short hair greying, rimless glasses, jacket over a checked shirt;
  // Arne 61, short and broad, knitted watch cap, fisherman's jumper; Liv 20, slight, the station waterproof's hood up;
  // Rakel 63, small and wiry, short white hair she cuts herself, binoculars round her neck (was a cropped, dark,
  // male-reading head: the board's victim card showed a man)
  jorunn: { build: 'medium', hair: 'plait', hat: 'none', collar: 'coat', glasses: false, hairTone: '#3A3224' },
  mats: { build: 'slim', hair: 'short', hat: 'none', collar: 'shirt', glasses: true, hairTone: '#2A2A28' },
  arne: { build: 'broad', hair: 'short', hat: 'beanie', collar: 'turtleneck', glasses: false },
  liv: { build: 'slim', hair: 'bob', hat: 'hood', collar: 'coat', glasses: false },
  'p-rakel': { build: 'slim', hair: 'pixie', hat: 'none', collar: 'coat', glasses: false, hairTone: '#A9A598', extra: 'binoculars' },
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
    collar: set.collar ?? pick(['suit', 'coat', 'turtleneck', 'shirt'] as const, h >>> 11),
    glasses: set.glasses ?? ((h >>> 15) % 5 === 0),
    hairTone: set.hairTone ?? '',
    extra: set.extra ?? 'none',
  };
}
