// Art lookups (docs/ART_BIBLE.md, assets/art/manifest.json). Everything is keyed by ids the server already sends:
// suspect / person id, scene.art, zone id, evidence id, case id. A missing key returns undefined and the caller
// falls back to its code-drawn version, so new cases work before their art exists.
import { Image, Platform } from 'react-native';
import { Asset } from 'expo-asset';
import type { Composure } from '../../shared/api';
import { closeUps, covers, documents, evidence, icon, labs, nights, portraits, reports, scenes, textures, witnessPortraits } from './registry';
import type { ArtImage, Layered } from './types';
import type { Motif } from './procedural/config';

export type { ArtImage, Layered } from './types';
export type TextureName = 'paper' | 'desk' | 'charcoal';

export const STAGES: Composure[] = ['composed', 'uneasy', 'strained', 'breaking'];

/** A suspect's portrait at a composure stage (falls back to composed), or a witness's single portrait. */
export function portraitArt(id: string | undefined, stage: Composure = 'composed'): ArtImage | undefined {
  if (!id) return undefined;
  id = artPerson(id);
  const set = portraits[id];
  if (set) return set[stage] ?? set.composed;
  return witnessPortraits[id];
}

/**
 * W24-N: people who appear in more than one case under a different person id, but are the same painted portrait
 * (docs/art/meteorite.md: Nothing Was Stolen's night guard is First Watch's Nils, same man, same job).
 */
const PERSON_ALIAS: Record<string, string> = { 'p-nils': 'nils' };
export const artPerson = (id: string): string => PERSON_ALIAS[id] ?? id;

export const hasStages = (id: string | undefined) => !!id && !!portraits[artPerson(id)];
export const sceneArt = (key: string | undefined): Layered | undefined => (key ? scenes[key] : undefined);
export const closeUpArt = (zoneId: string | undefined): Layered | undefined => (zoneId ? closeUps[zoneId] : undefined);
export const evidenceArt = (id: string | undefined): ArtImage | undefined => (id ? evidence[id] : undefined);
export const coverArt = (caseId: string | undefined): ArtImage | undefined => (caseId ? covers[caseId] : undefined);
export const textureArt = (name: TextureName): ArtImage | undefined => textures[name];
// wave 6: the in-app emblem is shown at 132 pt — a 17 KB webp instead of the 373 KB store PNG on the first screen
export const iconArt = (): ArtImage | undefined => icon['288'];

// ── wave 4: fallbacks for items without a picture of their own, day reports, night events ─────────────────────────

/** Evidence → generic drawing ("doc:<type>", "lab:<discipline>") or the close-up of the spot it was found at ("zone:<id>"). */
const EVIDENCE_FALLBACK: Record<string, string> = {
  // Kessler
  'ev-neighbour': 'doc:statement', 'ev-anchor-claim': 'doc:statement', 'ev-anchor': 'doc:statement',
  'ev-camera': 'lab:anpr', 'ev-cctv': 'lab:anpr', 'ev-phone': 'doc:device', 'ev-consignment': 'doc:contract',
  'ev-diary': 'doc:diary', 'ev-accounts': 'doc:bank-record', 'ev-autopsy': 'lab:autopsy', 'ev-serology': 'lab:serology',
  'ev-calllog': 'doc:phone-records', 'ev-accesslog': 'doc:access-log', 'ev-copyreport': 'lab:instrument',
  'ev-geneva': 'lab:financial', 'ev-pawn': 'doc:pawn-ticket', 'ev-workbook': 'doc:workbook', 'ev-lightbook': 'zone:z-va-window',
  'ev-lawyerletter': 'zone:z-tray',
  'ev-body': 'zone:z-body', 'ev-ladder': 'zone:z-ladder', 'ev-bowcabinet': 'zone:z-bows', 'ev-frontdoor': 'zone:z-frontdoor',
  'ev-accesspanel': 'zone:z-reader', 'ev-tracks': 'zone:z-courtyard',
  // First Watch
  'ev-keyregister': 'doc:ledger', 'ev-email': 'doc:folder',
  // Ash and Glaze (fennick-yard, wave 7, handoff S request 3) — generic drawings until its own art lands
  // W24-N: the recorder's event log showed a phone in an evidence bag; the recorder's own painted spot instead
  'ev-gatelog': 'doc:access-log', 'ev-ostkai': 'lab:anpr', 'ev-dvrlog': 'zone:z-ho-recorder',
  'ev-contract': 'doc:contract', 'ev-lease': 'doc:contract', 'ev-codelist': 'doc:contract',
  'ev-cloakbook': 'doc:ledger', 'ev-taxibook': 'doc:ledger', 'ev-loan': 'doc:bank-record',
  'ev-ruth': 'doc:statement', 'ev-agnes': 'doc:statement', 'ev-teo': 'doc:statement', 'ev-kranz': 'doc:statement',
  'ev-nyberg': 'doc:statement',
  'ev-firereport': 'doc:folder', 'ev-warning': 'doc:folder', 'ev-salvage': 'doc:folder', 'ev-camreq': 'doc:folder',
  // wave 8 (T's request): items with a painted spot of their own show that close-up instead of a generic drawing
  'ev-notice': 'zone:z-fy-backdoor', 'ev-burnpattern': 'zone:z-fy-racks', 'ev-debris': 'zone:z-fy-racks',
  'ev-alarmlift': 'zone:z-fy-alarm', 'ev-shoeprint': 'zone:z-fy-slip', 'ev-dvr': 'zone:z-ho-recorder',
  // The Voicemail (skarnes-point, wave 11 stream F) — generic drawings until its own art lands (docs/art/voicemail.md)
  'ev-vm-sigrid': 'doc:statement', 'ev-vm-sigrid2': 'doc:statement', 'ev-vm-voicemail': 'doc:device', 'ev-vm-prelim': 'doc:folder',
  'ev-vm-notice': 'doc:folder', 'ev-vm-phone': 'doc:device', 'ev-vm-watch': 'doc:device', 'ev-vm-watchlog': 'lab:digital',
  'ev-vm-extract': 'doc:phone-records', 'ev-vm-nightbook': 'doc:ledger', 'ev-vm-autopsy': 'lab:autopsy', 'ev-vm-printreport': 'lab:fingerprints',
  'ev-vm-letter': 'doc:contract', 'ev-vm-loan': 'doc:contract', 'ev-vm-harbourlog': 'doc:ledger', 'ev-vm-minutes': 'doc:folder',
  'ev-vm-barrierlog': 'doc:access-log', 'ev-vm-stills': 'lab:anpr', 'ev-vm-onair': 'doc:ledger', 'ev-vm-receipt': 'doc:bank-record',
  'ev-vm-photo': 'zone:z-vm-photos',
  // Nothing Was Stolen (meteorite-gallery, wave 14) — generic drawings until its own art lands (docs/art/meteorite.md)
  'ev-mt-incident': 'doc:folder', 'ev-mt-nils': 'doc:statement', 'ev-mt-doctor': 'doc:folder', 'ev-mt-insurer': 'doc:contract',
  'ev-mt-pcnote': 'doc:folder', 'ev-mt-alarmlog': 'doc:access-log', 'ev-mt-purgelog': 'doc:access-log', 'ev-mt-oldcard': 'doc:folder',
  'ev-mt-photolog': 'doc:ledger', 'ev-mt-catalogue': 'doc:ledger', 'ev-mt-calls': 'doc:phone-records', 'ev-mt-printlog': 'doc:access-log',
  'ev-mt-keyreg': 'doc:ledger', 'ev-mt-committee': 'doc:folder', 'ev-mt-press': 'doc:folder', 'ev-mt-roundlog': 'doc:ledger',
  'ev-mt-cardlog': 'doc:access-log', 'ev-mt-jobbook': 'doc:workbook', 'ev-mt-autopsy': 'lab:autopsy', 'ev-mt-slicereport': 'lab:document',
  'ev-mt-dashcam': 'lab:anpr', 'ev-mt-wifi': 'lab:digital', 'ev-mt-warrantreq': 'doc:folder', 'ev-mt-warrant': 'doc:folder',
  'ev-mt-taxi': 'doc:bank-record', 'ev-mt-jeweller': 'doc:contract', 'ev-mt-nils2': 'doc:statement',
  // W24-N: these spots have no painting yet either, so the objects are drawn (a phone bag had stood in for the print log)
  'ev-mt-key': 'draw:key', 'ev-mt-slice': 'draw:meteorite', 'ev-mt-vancam': 'draw:sdcard',
  // Kessler: the swabs from Clara's car are a serology report, not a case file
  'ev-volvo': 'lab:serology', 'ev-brandl': 'doc:contract',
  // W24-N — First Snow (nordbad-pier) had no entries: every digital item (the barrier log, the sauna thermometer, the
  // lock company's code log) showed a phone in an evidence bag. Painted generic drawings where one fits the item,
  // else the object drawn in ink ("draw:<motif>", src/art/procedural/items.ts)
  'ev-nb-incident': 'doc:folder', 'ev-nb-doctor': 'doc:folder', 'ev-nb-warrant': 'doc:folder', 'ev-nb-photos': 'doc:folder',
  'ev-nb-ilse': 'doc:statement', 'ev-nb-ilse2': 'doc:statement', 'ev-nb-book': 'doc:ledger', 'ev-nb-autopsy': 'lab:autopsy',
  'ev-nb-gatelog': 'doc:access-log', 'ev-nb-barrier': 'doc:access-log', 'ev-nb-pierlog': 'doc:access-log', 'ev-nb-watch': 'lab:digital',
  'ev-nb-weather': 'draw:printout', 'ev-nb-saunalog': 'draw:printout', 'ev-nb-thermo': 'draw:thermometer', 'ev-nb-hook': 'draw:hook',
  'ev-nb-keypad': 'draw:keypad', 'ev-nb-camera': 'draw:screen', 'ev-nb-letter': 'draw:letter',
  // W24-N — Night Passage (skarvoy-station), the same
  'ev-sv-incident': 'doc:folder', 'ev-sv-doctor': 'doc:folder', 'ev-sv-warrant': 'doc:folder', 'ev-sv-recovery': 'doc:folder',
  'ev-sv-livstmt': 'doc:statement', 'ev-sv-arne2': 'doc:statement', 'ev-sv-liv2': 'doc:statement', 'ev-sv-autopsy': 'lab:autopsy',
  'ev-sv-weather': 'doc:ledger', 'ev-sv-tally': 'doc:ledger', 'ev-sv-staffbook': 'doc:ledger', 'ev-sv-register': 'doc:ledger',
  'ev-sv-boatlog': 'doc:ledger', 'ev-sv-wardlog': 'doc:ledger', 'ev-sv-archive': 'doc:ledger', 'ev-sv-mast': 'doc:phone-records',
  'ev-sv-notebook': 'draw:notebook', 'ev-sv-ring': 'draw:ring', 'ev-sv-complaint': 'draw:letter', 'ev-sv-envelope': 'draw:letter',
  'ev-sv-pc': 'draw:screen', 'ev-sv-pclog': 'draw:screen', 'ev-sv-plotter': 'draw:plotter', 'ev-sv-track': 'draw:plotter',
  'ev-sv-recorder': 'draw:recorder', 'ev-sv-recording': 'draw:recorder',
  // W24 — Return to Sender (reperbanen-post), after docs/art/reperbanen.md "Reuse"
  'ev-rp-incident': 'doc:folder', 'ev-rp-doctor': 'doc:folder', 'ev-rp-warrant': 'doc:folder', 'ev-rp-autopsy': 'lab:autopsy',
  'ev-rp-bodil': 'doc:statement', 'ev-rp-ingrid1': 'doc:statement', 'ev-rp-ride': 'doc:statement',
  'ev-rp-gamebook': 'doc:ledger', 'ev-rp-pad': 'draw:notebook', 'ev-rp-phonelog': 'doc:phone-records', 'ev-rp-scanner': 'doc:access-log',
  'ev-rp-pawn': 'doc:pawn-ticket', 'ev-rp-ticket': 'draw:screen', 'ev-rp-fender': 'lab:serology',
  'ev-rp-jletter': 'draw:letter', 'ev-rp-carbon': 'draw:letter', 'ev-rp-complaint': 'draw:letter', 'ev-rp-appt': 'draw:letter',
  'ev-rp-card': 'draw:letter', 'ev-rp-jerzy': 'draw:letter', 'ev-rp-handset': 'draw:screen', 'ev-rp-handheld': 'draw:screen',
  // W33 — Dead Air (kaigata-radio): papers as the painted generics; the tape and the logs drawn in ink. The flask, the
  // jars, the tablets and the bottle have no drawing of their own yet: they fall back to the lab sheet that reads them
  'ev-lr-incident': 'doc:folder', 'ev-lr-doctor': 'doc:folder', 'ev-lr-warrant': 'doc:folder', 'ev-lr-autopsy': 'lab:autopsy',
  'ev-lr-oda1': 'doc:statement', 'ev-lr-porterbook': 'doc:ledger', 'ev-lr-proglog': 'doc:ledger', 'ev-lr-switchlog': 'doc:phone-records',
  'ev-lr-reel': 'draw:recorder', 'ev-lr-tapelog': 'draw:recorder', 'ev-lr-pad': 'draw:notebook', 'ev-lr-diary': 'doc:diary',
  'ev-lr-memo': 'draw:letter', 'ev-lr-warning': 'draw:letter', 'ev-lr-hrnote': 'draw:letter', 'ev-lr-ent': 'draw:letter',
  'ev-lr-receipt': 'draw:printout', 'ev-lr-pharmacy': 'doc:bank-record', 'ev-lr-bag': 'doc:statement',
  'ev-lr-flask': 'lab:serology', 'ev-lr-flaskreport': 'lab:serology', 'ev-lr-jar': 'lab:instrument', 'ev-lr-oldjar': 'lab:instrument',
  'ev-lr-pills': 'lab:instrument', 'ev-lr-bottle': 'lab:instrument',
};
/** By evidence kind when the id is unknown (a new case before its art). Physical objects get nothing (icon box). */
const KIND_FALLBACK: Record<string, string> = {
  document: 'doc:folder', testimony: 'doc:statement', digital: 'doc:device', forensic: 'doc:folder',
  financial: 'doc:bank-record', footage: 'lab:anpr', photo: 'doc:folder',
};

function resolve(ref: string | undefined): ArtImage | undefined {
  if (!ref) return undefined;
  const [kind, key] = ref.split(':') as [string, string];
  if (kind === 'doc') return documents[key];
  if (kind === 'lab') return labs[key];
  if (kind === 'zone') return closeUps[key]?.base;
  return undefined;
}

/** A generic drawing for an evidence item that has no picture of its own (document type, lab type or its spot). */
export const docArt = (id: string | undefined, kind?: string): ArtImage | undefined => {
  const ref = id ? EVIDENCE_FALLBACK[id] : undefined;
  // W24-N: an item drawn in ink never falls through to its kind's generic picture
  if (ref?.startsWith('draw:')) return undefined;
  return resolve(ref) ?? resolve(kind ? KIND_FALLBACK[kind] : undefined);
};

/** W24-N: the object to draw for an item with no picture of its own and no painted generic drawing that fits it. */
export function itemMotif(id: string | undefined): Motif | undefined {
  if (!id || evidence[id]) return undefined;
  const ref = EVIDENCE_FALLBACK[id];
  return ref?.startsWith('draw:') ? (ref.slice(5) as Motif) : undefined;
}

/** The item's own picture, else its generic drawing. `generic` tells the caller to frame it as a stand-in. */
export function itemArt(id: string | undefined, kind?: string): { art: ArtImage; generic: boolean } | undefined {
  const own = evidenceArt(id);
  if (own) return { art: own, generic: false };
  const g = docArt(id, kind);
  return g ? { art: g, generic: true } : undefined;
}

/** Lab analysis → drawing: by analysis id where the discipline is too broad ("records"), else by discipline. */
const ANALYSIS_LAB: Record<string, string> = {
  'a-cctv': 'lab:anpr', 'a-violin': 'lab:instrument', 'a-anchor': 'doc:statement', 'a-pawn': 'doc:pawn-ticket',
  'a-access': 'doc:access-log', 'a-phone': 'lab:digital', 'a-volvo': 'lab:serology', 'a-halberd': 'lab:financial',
  'a-brandl': 'doc:contract',
  // Ash and Glaze (fennick-yard)
  'a-ostkai': 'lab:anpr', 'a-dvr': 'lab:digital', 'a-debris': 'lab:fingerprints', 'a-heater': 'lab:fingerprints',
  'a-kranz': 'doc:statement', 'a-teo': 'doc:statement', 'a-nyberg': 'doc:statement',
  // The Voicemail (skarnes-point)
  'a-vm-watch': 'lab:digital', 'a-vm-phone': 'lab:digital', 'a-vm-audio': 'lab:digital', 'a-vm-autopsy': 'lab:autopsy',
  'a-vm-nightbook': 'doc:ledger', 'a-vm-print': 'lab:fingerprints',
  // Nothing Was Stolen (meteorite-gallery)
  'a-mt-key': 'lab:fingerprints', 'a-mt-autopsy': 'lab:autopsy', 'a-mt-slice': 'lab:document', 'a-mt-card': 'lab:document',
  'a-mt-warrant': 'doc:folder', 'a-mt-dashcam': 'lab:anpr', 'a-mt-wifi': 'lab:digital',
};
const DISCIPLINE_LAB: Record<string, string> = {
  autopsy: 'lab:autopsy', serology: 'lab:serology', fingerprints: 'lab:fingerprints', trace: 'lab:fingerprints',
  digital: 'lab:digital', records: 'doc:folder', document: 'lab:document', financial: 'lab:financial',
};
export const labArt = (analysisId: string | undefined, discipline?: string): ArtImage | undefined =>
  resolve(analysisId ? ANALYSIS_LAB[analysisId] : undefined) ?? resolve(discipline ? DISCIPLINE_LAB[discipline] : undefined);

/** The art folder of a case ("kessler" for kessler-workshop): taken from its scene art keys, else the case id. */
export function caseArtKey(caseId: string | undefined, sceneArtKeys: (string | undefined)[] = []): string | undefined {
  const fromScene = sceneArtKeys.find(Boolean)?.split('/')[0];
  return fromScene ?? caseId;
}

/** The day report's illustration for that day; undefined for a case or day without one (the screen stays typographic). */
export const reportArt = (caseKey: string | undefined, day: number): ArtImage | undefined =>
  caseKey ? reports[`${caseKey}/${day}`] : undefined;

/**
 * A night event's illustration. Keyed by the night event id; the day report does not send that id yet (request in
 * docs/handoff/M.md), so until it does the id is recovered from what the night carried: the evidence it granted,
 * the day, and whether the apprentice was already explained.
 */
export function nightArt(caseKey: string | undefined, day: number, night: { title: string; newEvidence: string[]; id?: string } | undefined, leoExplained = false): ArtImage | undefined {
  if (!caseKey || !night) return undefined;
  if (night.id && nights[`${caseKey}/${night.id}`]) return nights[`${caseKey}/${night.id}`];
  if (caseKey !== 'kessler') return undefined;
  let id: string;
  if (night.newEvidence.includes('ev-pawn')) id = leoExplained ? 'n1-pawn-known' : 'n1-pawn';
  else if (night.newEvidence.includes('ev-anchor')) id = 'n2-ruben';
  else if (day === 1) id = /clara/i.test(night.title) ? 'n1-lawyer' : 'n-day1';
  else id = 'n-day2';
  return nights[`${caseKey}/${id}`];
}

/**
 * Where the face sits in each portrait (fractions of width / height), measured on the composed images.
 * Used for circular crops; anyone not listed uses the art bible's default (0.55, 0.32).
 */
const FACE: Record<string, [number, number]> = {
  clara: [0.52, 0.32], jonas: [0.6, 0.34], miriam: [0.6, 0.31], leo: [0.5, 0.31], ada: [0.55, 0.33], nils: [0.62, 0.34],
  'p-thomas': [0.6, 0.35], 'p-varga': [0.58, 0.39], 'p-okafor': [0.55, 0.38], 'p-lind': [0.55, 0.36], 'p-saar': [0.55, 0.37],
  // Ash and Glaze (T's measurements, checked against the composed portraits in wave 8; the face thumbnails use the same)
  selma: [0.6, 0.44], bram: [0.54, 0.38], oskar: [0.52, 0.41],
  'p-agnes': [0.48, 0.39], 'p-ruth': [0.5, 0.39], 'p-holm': [0.58, 0.39], 'p-teo': [0.5, 0.44], 'p-kranz': [0.54, 0.42], 'p-nyberg': [0.58, 0.38],
  // The Voicemail (wave 11, OpenCV face centres on the composed portraits)
  maren: [0.65, 0.33], aksel: [0.65, 0.33], ida: [0.6, 0.36], henrik: [0.63, 0.36],
  'p-elin': [0.42, 0.35], 'p-sigrid': [0.61, 0.35], 'p-rune': [0.64, 0.31],
};
export const faceCentre = (id: string | undefined): [number, number] => (id && FACE[artPerson(id)]) || [0.55, 0.32];

/**
 * W27-E: where the subject of each painted cover sits (fractions of width / height), so a wide crop (the briefing band,
 * the HQ card, the case page) frames it instead of the poster's empty top. Measured on the 900 × 1200 posters.
 * Drawn covers keep their object in the band they are given, so they need no entry; anything unlisted uses (0.5, 0.6).
 */
const COVER: Record<string, [number, number]> = {
  'fennick-yard': [0.55, 0.64], // the rack of glazed pots in the smoke
  'first-watch': [0.6, 0.62], // the empty vitrine in the torch pool, the guard at the door
  'kessler-workshop': [0.62, 0.66], // the bench under the UV lamp, the fallen ladder
  'skarnes-point': [0.66, 0.82], // the phone on the step
};
export const coverFocus = (caseId: string | undefined): [number, number] => (caseId && COVER[caseId]) || [0.5, 0.6];

/**
 * W27-E: the vertical offset (px, ≤ 0) of a cover image `imgH` tall shown in a frame `h` tall: the subject sits at
 * `anchor` of the frame (default 0.62, below the title), clamped so the picture always covers the frame. When the
 * frame is the whole poster or taller, 0.
 */
export function coverOffset(caseId: string | undefined, imgH: number, h: number, anchor = 0.62): number {
  if (imgH <= h) return 0;
  const [, fy] = coverFocus(caseId);
  return Math.min(0, Math.max(h - imgH, h * anchor - fy * imgH));
}

/** The composure the accused shows in the confrontation, by rounds won (ART_BIBLE §7, finale). */
export function finaleStage(won: number, total: number, broken: boolean): Composure {
  if (broken || (total > 0 && won >= total)) return 'breaking';
  if (won >= 2) return 'strained';
  if (won >= 1) return 'uneasy';
  return 'composed';
}

/** The next stage after `c` (for warming the image cache before a break lands). */
export const nextStage = (c: Composure): Composure => STAGES[Math.min(STAGES.length - 1, STAGES.indexOf(c) + 1)];

const warmed = new Set<string>();
/**
 * Fetch images ahead of the screen that needs them, without decoding them all at once: the browser (or the native
 * image cache) gets the bytes, decoding happens when an <Image> actually shows it. Bundled native assets are local
 * files already, so on device this only matters for development builds served over the network.
 */
export function preload(images: (ArtImage | undefined)[]) {
  for (const a of images) {
    if (!a) continue;
    let uri: string | undefined;
    try { uri = Asset.fromModule(a.src as number).uri; } catch { uri = undefined; }
    if (!uri || warmed.has(uri)) continue;
    warmed.add(uri);
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') { const img = new window.Image(); img.decoding = 'async'; img.src = uri; }
    } else if (/^https?:/.test(uri)) {
      Image.prefetch(uri).catch(() => undefined);
    }
  }
}

/** Alt text in the UI language (W35: German too; an empty translation falls back to English). */
export const altText = (alt: { en: string; tr: string; de?: string }, locale: string) =>
  (locale === 'tr' ? alt.tr : locale === 'de' ? alt.de : alt.en) || alt.en;
export const altOf = (a: ArtImage | undefined, locale: string) => (a ? altText(a.alt, locale) : undefined);
