// W20-A: the small per-case and per-person settings for the code-drawn art. A case that is not listed still gets a
// complete, consistent look: its motif and accent are picked from its id, so a new case ships looking deliberate.
// Painted art (assets/art) always wins; none of this is used for a slot that has a picture.
import { hash } from './svg';

/** The key object drawn on a case's cover. */
export type Motif = 'meteorite' | 'key' | 'phone' | 'flame' | 'glass' | 'letter' | 'clock';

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
  // Night Passage: the lighthouse lens under a sea-green rim, and Rakel's notebook beside it (spoiler-free on their own)
  'skarvoy-station': { motif: 'glass', accent: '#8FB3A8', second: 'letter' },
  // Return to Sender: a postcard under a post-box red rim, and the clock of a game by post (spoiler-free on their own)
  'reperbanen-post': { motif: 'letter', accent: '#C27C64', second: 'clock' },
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
  hair?: 'short' | 'parted' | 'long' | 'bun' | 'cropped' | 'bald' | 'bob';
  hat?: 'none' | 'fedora' | 'cap';
  collar?: 'suit' | 'coat' | 'turtleneck' | 'shirt';
  glasses?: boolean;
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
  henny: { build: 'slim', hair: 'bun', hat: 'none', collar: 'coat', glasses: false },
  marit: { build: 'slim', hair: 'long', hat: 'none', collar: 'turtleneck', glasses: false },
  'p-tor': { build: 'medium', hair: 'short', hat: 'cap', collar: 'coat', glasses: false },
  // Night Passage (Henny Sørli is First Snow's, above)
  jorunn: { build: 'medium', hair: 'long', hat: 'none', collar: 'coat', glasses: false },
  mats: { build: 'slim', hair: 'short', hat: 'none', collar: 'shirt', glasses: true },
  arne: { build: 'broad', hair: 'short', hat: 'cap', collar: 'turtleneck', glasses: false },
  liv: { build: 'slim', hair: 'bob', hat: 'none', collar: 'coat', glasses: false },
  'p-rakel': { build: 'slim', hair: 'cropped', hat: 'none', collar: 'coat', glasses: false },
  // Return to Sender
  gunnar: { build: 'broad', hair: 'short', hat: 'cap', collar: 'coat', glasses: true },
  sindre: { build: 'slim', hair: 'parted', hat: 'none', collar: 'turtleneck', glasses: false },
  ingrid: { build: 'medium', hair: 'bob', hat: 'none', collar: 'coat', glasses: true },
  derya: { build: 'slim', hair: 'bun', hat: 'none', collar: 'shirt', glasses: false },
  'p-halvor': { build: 'slim', hair: 'bald', hat: 'none', collar: 'turtleneck', glasses: true },
  'p-bodil': { build: 'medium', hair: 'bun', hat: 'none', collar: 'coat', glasses: true },
  'p-jerzy': { build: 'medium', hair: 'short', hat: 'fedora', collar: 'coat', glasses: false },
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
  };
}
