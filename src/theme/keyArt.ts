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
  alt: { en: string; tr: string; de: string };
}

/** Title screen / cold open: "Hallstedt at night" (wishlist #1, Flow / Nano Banana 2.1, 30 Nov 2026; top third is empty sky). */
export const TITLE_ART: KeyArt = {
  src: require('../../assets/art/key/title.webp'),
  w: 696,
  h: 1288,
  emptyTop: 0.33,
  focusY: 0.7,
  alt: { en: 'A detective in a long coat on a wet cobbled lane above the harbour at night, a torch beam across the stones.', tr: 'Gece limanın üstündeki ıslak arnavut kaldırımlı sokakta uzun paltolu bir komiser; fenerinin ışığı taşların üstünde.', de: 'Eine Ermittlerin im langen Mantel auf einer nassen Pflastergasse über dem Hafen bei Nacht, ein Taschenlampenstrahl auf den Steinen.' },
};

/** Headquarters header ("the desk", wishlist #3, Flow 30 Nov 2026): the top quarter is a dark wall and a rainy window. */
export const DESK_ART: KeyArt = {
  src: require('../../assets/art/key/desk.webp'),
  w: 1136,
  h: 828,
  emptyTop: 0.25,
  focusY: 0.6,
  alt: { en: 'A detective’s desk late at night, a case file open under a green lamp.', tr: 'Gece geç saatte bir komiserin masası; yeşil lambanın altında açık bir dosya.', de: 'Ein Ermittlerschreibtisch spät in der Nacht, eine Fallakte offen unter einer grünen Lampe.' },
};

/** The public prosecutor (wishlist #4): the face of the finale's office beats. 720×960 like the suspects' prints. */
export const PROSECUTOR_ART: KeyArt = {
  src: require('../../assets/art/key/prosecutor.webp'),
  w: 720,
  h: 960,
  emptyTop: 0,
  focusY: 0.35,
  alt: { en: 'The public prosecutor, a grey-haired woman with reading glasses pushed up, waiting.', tr: 'Başsavcı: gözlüğünü başına itmiş, kısa gri saçlı bir kadın, bekliyor.', de: 'Die Staatsanwältin, eine grauhaarige Frau mit hochgeschobener Lesebrille, wartet.' },
};

/** Rank insignia (wishlist #6), index = Profile.rankIndex (rank_0 … rank_5): an empty band, 1–3 stars, crown, crown + gold laurel. */
export const RANK_INSIGNIA: ImageSourcePropType[] = [
  require('../../assets/art/ranks/rank-0.webp'),
  require('../../assets/art/ranks/rank-1.webp'),
  require('../../assets/art/ranks/rank-2.webp'),
  require('../../assets/art/ranks/rank-3.webp'),
  require('../../assets/art/ranks/rank-4.webp'),
  require('../../assets/art/ranks/rank-5.webp'),
];
export const rankInsignia = (i: number | undefined) => RANK_INSIGNIA[Math.max(0, Math.min(RANK_INSIGNIA.length - 1, i ?? 0))];

/**
 * The case-closed commendation (a brass lamp medal on a burgundy ribbon), shown on a correct verdict. W27-E: the
 * career cabinet should not reuse this one image for every commendation: `CommendationMedal` (src/art/medals.tsx,
 * re-exported from src/art/components) draws a distinct ribbon and medal per commendation id, earned/locked/sealed.
 */
export const MEDAL_ART: ImageSourcePropType = require('../../assets/art/ranks/medal.webp');

/** The paywall's hero falls back to this case's cover when the catalogue has no Plus case to show. */
export const PAYWALL_HERO_CASE = 'fennick-yard';
