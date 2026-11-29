// Wave 10 (U1): the shell's brand pictures, one constant each so new art can be dropped in without touching screens.
// When the lead's key art lands in assets/art/key/, change the require() below — nothing else needs to move.
// Each entry carries its pixel size (for aspect maths) and where its empty, dark area is (the wordmark sits there).
/* eslint-disable @typescript-eslint/no-require-imports */
import type { ImageSourcePropType } from 'react-native';

export interface KeyArt {
  src: ImageSourcePropType;
  w: number;
  h: number;
  /** fraction of the height from the top that is dark and empty (title space) */
  emptyTop: number;
  /** vertical focal point 0..1 used when the picture is cropped to a screen of another aspect */
  focusY: number;
  alt: { en: string; tr: string };
}

/**
 * Title screen / cold open. Placeholder: the Kessler cover (its top 30 % is an empty charcoal wall).
 * Swap for `assets/art/key/title.webp` (wishlist #1, 1290×2796, top 35 % empty) when it exists.
 */
export const TITLE_ART: KeyArt = {
  src: require('../../assets/art/covers/kessler.webp'),
  w: 900,
  h: 1200,
  emptyTop: 0.3,
  focusY: 0.55,
  alt: { en: 'A dark violin workshop at night, a torch beam across a fallen ladder.', tr: 'Gece karanlık bir keman atölyesi; devrik merdivenin üstünden geçen fener ışığı.' },
};

/**
 * Headquarters header ("the desk"). Placeholder: the Kessler day-2 report plate (a detective's desk late at night).
 * Swap for `assets/art/key/desk.webp` (wishlist #3, 1290×1200, top 25 % dark) when it exists.
 */
export const DESK_ART: KeyArt = {
  src: require('../../assets/art/reports/kessler-day2.webp'),
  w: 1080,
  h: 784,
  emptyTop: 0.0,
  focusY: 0.6,
  alt: { en: 'A detective’s desk late at night, a case file open under a green lamp.', tr: 'Gece geç saatte bir komiserin masası; yeşil lambanın altında açık bir dosya.' },
};

/** The paywall's hero falls back to this case's cover when the catalogue has no Plus case to show. */
export const PAYWALL_HERO_CASE = 'fennick-yard';
