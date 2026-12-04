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
  collar?: 'suit' | 'coat' | 'turtleneck' | 'shirt';
  glasses?: boolean;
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

/** Hand-set busts for people of art-less cases (by person id, as the server sends it). */
const PEOPLE: Record<string, BustLook> = {
  // Nothing Was Stolen
  // W24-N, after docs/art/meteorite.md: Simon 46, light-brown hair, steel glasses, a hand lens on a green cord; Nora 26,
  // a messy bun, a camera strap (was a bob); Astrid 33, straight fair hair; Konrad 58, a tweed flat cap and a trimmed
  // grey beard (was a fedora); Vera 61, short iron-grey hair and her hand lens (was a dark bun); Bjørk 63, untidy white
  // hair (was bald). p-nils shows First Watch's painted Nils (src/art/index.ts, PERSON_ALIAS).
  simon: { build: 'slim', hair: 'parted', hat: 'none', collar: 'suit', glasses: true, hairTone: '#5A4A36', extra: 'lens', tell: 'brow' },
  nora: { build: 'slim', hair: 'bun', hat: 'none', collar: 'coat', extra: 'camera', tell: 'hair' },
  astrid: { build: 'slim', hair: 'long', hat: 'none', collar: 'coat', glasses: false, hairTone: '#A8966E', tell: 'mouth' },
  konrad: { build: 'broad', hair: 'cropped', hat: 'cap', collar: 'shirt', beard: 'short', beardTone: '#8A877E', tell: 'neck' },
  'p-vera': { build: 'slim', hair: 'pixie', hat: 'none', collar: 'turtleneck', glasses: true, hairTone: '#8E8C86', extra: 'lens' },
  'p-nils': { build: 'broad', hair: 'short', hat: 'cap', collar: 'coat' },
  'p-bjork': { build: 'slim', hair: 'parted', hat: 'none', collar: 'suit', hairTone: '#CFCBC0' },
  // First Snow
  // W24-N, after docs/art/nordbad.md: Viggo 44, close-cropped fair hair going grey, a short reddish beard; Marit 29, white-
  // blonde hair scraped back into a short ponytail, a down jacket (was long dark hair); Tor 68, the victim, a pilot's
  // cap, white crew-cut and a short white beard
  viggo: { build: 'broad', hair: 'cropped', hat: 'none', collar: 'turtleneck', glasses: false, hairTone: '#8C8372', beard: 'short', beardTone: '#7A5038', tell: 'neck' },
  // W24: 52, short dark hair streaked with grey, a navy wool coat (docs/art/nordbad.md); also Night Passage's night nurse
  henny: { build: 'slim', hair: 'pixie', hat: 'none', collar: 'coat', glasses: false, hairTone: '#4A4842', tell: 'mouth' },
  marit: { build: 'slim', hair: 'ponytail', hat: 'none', collar: 'coat', glasses: false, hairTone: '#CDC3A2', tell: 'hair' },
  'p-tor': { build: 'broad', hair: 'cropped', hat: 'cap', collar: 'coat', glasses: false, hairTone: '#D6D2C6', beard: 'short' },
  // Night Passage (Henny Sørli is First Snow's, above). W24, after docs/art/skarvoy.md: Jorunn 38, strong, a thick
  // dark-blonde plait, waxed jacket; Mats 47, lean, short hair greying, rimless glasses, jacket over a checked shirt;
  // Arne 61, short and broad, knitted watch cap, fisherman's jumper; Liv 20, slight, the station waterproof's hood up;
  // Rakel 63, small and wiry, short white hair she cuts herself, binoculars round her neck (was a cropped, dark,
  // male-reading head: the board's victim card showed a man)
  jorunn: { build: 'medium', hair: 'plait', hat: 'none', collar: 'coat', glasses: false, hairTone: '#3A3224', tell: 'brow' },
  mats: { build: 'slim', hair: 'short', hat: 'none', collar: 'shirt', glasses: true, hairTone: '#2A2A28', tell: 'ear' },
  arne: { build: 'broad', hair: 'short', hat: 'beanie', collar: 'turtleneck', glasses: false, tell: 'neck' },
  liv: { build: 'slim', hair: 'bob', hat: 'hood', collar: 'coat', glasses: false, tell: 'mouth' },
  'p-rakel': { build: 'slim', hair: 'pixie', hat: 'none', collar: 'coat', glasses: false, hairTone: '#A9A598', extra: 'binoculars' },
  // Return to Sender
  gunnar: { build: 'broad', hair: 'short', hat: 'cap', collar: 'coat', glasses: true, hairTone: '#8E8A80', tell: 'neck' },
  sindre: { build: 'slim', hair: 'parted', hat: 'none', collar: 'turtleneck', glasses: false, hairTone: '#6B5440', tell: 'hair' },
  ingrid: { build: 'medium', hair: 'bob', hat: 'none', collar: 'coat', glasses: true, hairTone: '#8A8478', tell: 'mouth' },
  derya: { build: 'slim', hair: 'bun', hat: 'none', collar: 'shirt', glasses: false, hairTone: '#231C18', tell: 'brow' },
  'p-halvor': { build: 'slim', hair: 'bald', hat: 'none', collar: 'turtleneck', glasses: true, hairTone: '#DAD6CC', beard: 'short', beardTone: '#DAD6CC' },
  'p-bodil': { build: 'medium', hair: 'bun', hat: 'none', collar: 'coat', glasses: true, hairTone: '#DAD6CC' },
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
    hairTone: set.hairTone ?? '',
    extra: set.extra ?? 'none',
    beard: set.beard ?? 'none',
    beardTone: set.beardTone ?? '',
    tell: set.tell ?? (['brow', 'hair', 'mouth', 'neck', 'ear'] as const)[(h >>> 19) % 5],
  };
}
