// W24-N: an evidence object drawn in ink for an item that has neither a picture of its own nor a painted generic drawing
// that fits it (a sauna thermometer is not "a phone in an evidence bag"). The object lies on the same cream index-card paper as
// the painted generic drawings beside it in the notebook, the case's accent on its rim. Which item gets which object: src/art/index.ts.
import type { Motif } from './config';
import { placeMotif } from './motifs';
import { INK, grain, hash, svgRoot } from './svg';

/** The case's accent by the evidence id's prefix (ev-nb-…, ev-sv-…); the lamp colour otherwise. */
const ACCENT: Record<string, string> = { nb: '#A9C2CF', sv: '#8FB3A8', mt: '#9FB4C2', vm: '#8FA7B5', rp: '#C27C64', lr: '#B8594E' };

export function itemAccent(evidenceId: string): string {
  const m = /^ev-([a-z]{2})-/.exec(evidenceId);
  return (m && ACCENT[m[1]]) || INK.lamp;
}

/** A 300 × 300 square: the object centred under the lamp. */
export function itemSvg(motif: Motif, evidenceId: string): string {
  const seed = hash(`item:${evidenceId}`);
  const id = `i${(seed % 99991).toString(36)}`;
  const accent = itemAccent(evidenceId);
  const S = 300;
  const m = placeMotif(motif, { id: `${id}m`, accent, seed }, 150, 150, 236, ((seed % 9) - 4) * 0.8);
  const defs =
    m.defs +
    `<radialGradient id="${id}-lamp" cx="0.42" cy="0.36" r="0.8"><stop offset="0" stop-color="#FFF6E2" stop-opacity="0.7"/><stop offset="1" stop-color="${INK.lampDeep}" stop-opacity="0.12"/></radialGradient>` +
    `<radialGradient id="${id}-rim" cx="0.85" cy="0.15" r="0.6"><stop offset="0" stop-color="${accent}" stop-opacity="0.14"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="${id}-vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.65" stop-color="#5A4A30" stop-opacity="0"/><stop offset="1" stop-color="#5A4A30" stop-opacity="0.22"/></radialGradient>`;
  const body =
    `<rect width="${S}" height="${S}" fill="#EDE5D3"/>` +
    `<rect width="${S}" height="${S}" fill="url(#${id}-lamp)"/>` +
    `<rect width="${S}" height="${S}" fill="url(#${id}-rim)"/>` +
    // the contact shadow, made for dark paper, softened for the cream card (its stacked rings would show)
    m.body.replace(/fill="#000" opacity="0.2"/g, 'fill="#4A3C28" opacity="0.08"') +
    grain(seed, S, S, 160, 0.35) +
    `<rect width="${S}" height="${S}" fill="url(#${id}-vig)"/>`;
  return svgRoot(S, S, body, defs);
}
