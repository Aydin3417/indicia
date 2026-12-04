// Indicia design tokens — an investigative workstation, not an "AI app".
export const color = {
  bg: '#111315',
  surface: '#1B1F22',
  elevated: '#24292D',
  border: '#34393C',
  borderSoft: '#272C2F',
  text: '#E8E5DE',
  textDim: '#A5A7A5',
  /** wave 10: was #6F7472 (3.9:1 on bg). Now 6.0:1 on bg, 5.3:1 on surface, 4.7:1 on elevated — passes AA for small text */
  textFaint: '#8E9390',
  /** the old faint grey: decoration only (hairline glyphs, inactive dots), never for text a player must read */
  textDecor: '#6F7472',
  burgundy: '#873D42',
  /** wave 10: was #B0585E (3.9:1). Now 5.2:1 on bg, 4.6:1 on surface */
  burgundyBright: '#C66E73',
  burgundyDeep: '#3A1E21',
  green: '#748575',
  greenBright: '#9AAE9B',
  amber: '#B89A62',
  paper: '#E6E1D5',
  paperEdge: '#CFC8B8',
  ink: '#1E1D1B',
  /** W29-T: was #5A574F (4.3:1 on the pale manila cards). Now 6.7:1 on paper, 5.2:1 on pale manila: AA for body text */
  inkDim: '#4E4B44',
  stamp: '#8C2F33',
  overlay: 'rgba(8,9,10,0.72)',
} as const;

/**
 * W27-A: the desk's materials (src/components/paper.tsx). Paper and card stock, folder board, brass and the steel of
 * the filing cabinet, and the inks that go on them. Kept apart from `color` so the dark chrome stays as it is.
 */
export const material = {
  /** an index card or a typed form: a shade whiter than the document paper */
  index: '#EEEAE0',
  /** a carbon copy / duty slip: a shade greyer */
  carbon: '#DAD4C6',
  manila: '#C7B48A',
  /** W28-X: a sun-bleached manila for small cards on the desk (who can be seen, the people tab, the daily file) */
  manilaPale: '#D9C79F',
  manilaPaleEdge: '#B9A47A',
  manilaEdge: '#A48F63',
  manilaDark: '#8E7B55',
  /** the burgundy pressboard of a Plus file */
  pressboard: '#5A2E2D',
  pressboardEdge: '#3E1F1F',
  /** the grey-green board of a closed file */
  slate: '#56605A',
  slateEdge: '#3D4540',
  brass: '#B08D57',
  brassHi: '#E0C48D',
  brassLo: '#6A5230',
  steel: '#262B2E',
  steelHi: '#373D41',
  steelLo: '#16191B',
  felt: '#17191A',
  /** the dark showing through a punched hole or a perforation */
  hole: '#0C0D0E',
  /** typewriter ribbon: a little lighter and warmer than the pen ink */
  typed: '#2B2722',
  /** W29-T: was #6A675E (4.3:1 on paper, 3.8:1 on carbon). Now 5.7:1 on paper, 5.0:1 on carbon */
  pencil: '#58554E',
  /** W29-T: was #A13A3A (4.0:1 on pale manila, 4.5:1 on carbon). Now 5.8:1 on paper, 4.5:1 on pale manila */
  redPencil: '#923535',
} as const;

export const font = {
  serif: 'Newsreader_500Medium',
  serifItalic: 'Newsreader_400Regular_Italic',
  serifBold: 'Newsreader_600SemiBold',
  sans: 'IBMPlexSans_400Regular',
  sansMedium: 'IBMPlexSans_500Medium',
  sansBold: 'IBMPlexSans_600SemiBold',
  mono: 'IBMPlexMono_400Regular',
  monoMedium: 'IBMPlexMono_500Medium',
} as const;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 } as const;
export const radius = { sm: 2, md: 4, lg: 6 } as const;

/** Minimum touch target (Apple HIG 44 pt / Material 48 dp). Small glyphs get hitSlop up to this size. */
export const touch = { min: 44 } as const;

/** Motion timings shared by the juice components (src/feel/juice.tsx). */
export const motion = { fast: 140, base: 220, slow: 420, stamp: 380, star: 260 } as const;

/**
 * W27-A: three registers instead of one mono-caps voice.
 * - printed (eyebrow): small sans capitals, the label printed on a form or a drawer
 * - typed (`typed`): IBM Plex Mono, only for what a typewriter would have written (case numbers, forms, slips)
 * - written (`quote`, `signature`): Newsreader italic, a person's hand or voice
 */
export const type = {
  eyebrow: { fontFamily: font.sansMedium, fontSize: 11, letterSpacing: 1.3, color: color.textFaint, textTransform: 'uppercase' as const },
  display: { fontFamily: font.serif, fontSize: 34, lineHeight: 38, color: color.text, letterSpacing: -0.4 },
  title: { fontFamily: font.serif, fontSize: 24, lineHeight: 29, color: color.text },
  heading: { fontFamily: font.sansBold, fontSize: 15, lineHeight: 20, color: color.text, letterSpacing: 0.1 },
  body: { fontFamily: font.sans, fontSize: 15, lineHeight: 22, color: color.text },
  bodyDim: { fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.textDim },
  /** wave 10: a helper sentence (sentence case, sans). Use instead of an eyebrow for anything longer than ~3 words */
  hint: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.textFaint },
  small: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: color.textDim },
  mono: { fontFamily: font.mono, fontSize: 13, lineHeight: 19, color: color.text },
  quote: { fontFamily: font.serifItalic, fontSize: 17, lineHeight: 25, color: color.text },
  /** typewriter on paper */
  typed: { fontFamily: font.mono, fontSize: 12.5, lineHeight: 19, color: material.typed },
  /** a hand-written name or note */
  signature: { fontFamily: font.serifItalic, fontSize: 30, lineHeight: 36, color: color.text },
} as const;

/** Timeline lanes. Suspect lanes fall back to their portrait tone. */
export const laneColor: Record<string, string> = {
  victim: color.textDim,
  scene: color.amber,
};
