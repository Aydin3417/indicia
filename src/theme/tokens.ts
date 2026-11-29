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
  inkDim: '#5A574F',
  stamp: '#8C2F33',
  overlay: 'rgba(8,9,10,0.72)',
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

/** Motion timings shared by the juice components (src/components/juice.tsx). */
export const motion = { fast: 140, base: 220, slow: 420, stamp: 380, star: 260 } as const;

export const type = {
  eyebrow: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.6, color: color.textFaint, textTransform: 'uppercase' as const },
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
} as const;

/** Timeline lanes. Suspect lanes fall back to their portrait tone. */
export const laneColor: Record<string, string> = {
  victim: color.textDim,
  scene: color.amber,
};
