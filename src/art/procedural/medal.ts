// W27-E: the commendation set, drawn in code. Every commendation gets its own medal: the family (case, skill, career,
// cold, secret) sets the ribbon and the medal's shape and metal, the commendation sets the emblem struck into it. A
// secret is a wax seal in its case's accent. Pure: the same id always gives the same SVG string (crisp at any size,
// no download, the same on web, iOS and Android). The React wrapper is CommendationMedal in ../medals.tsx.
import type { CommendationGroup } from '../../../shared/api';
import { caseLook } from './config';
import { hash, n, rng } from './svg';

export type MedalState = 'earned' | 'locked' | 'sealed';

interface Family {
  /** ribbon stripes, left to right, as [colour, share of the width] */
  ribbon: [string, number][];
  shape: 'disc' | 'cross' | 'octagon' | 'star' | 'seal';
  metal: [string, string, string]; // light, mid, dark
}

const BRASS: Family['metal'] = ['#E8CF94', '#B89A62', '#6B5532'];
const SILVER: Family['metal'] = ['#E3E2DC', '#A9AAA4', '#5C5E5A'];
const BRONZE: Family['metal'] = ['#D9A47A', '#9C6A44', '#56361F'];
const PEWTER: Family['metal'] = ['#D3DCE0', '#8E9CA3', '#4A565C'];

const FAMILY: Record<CommendationGroup, Family> = {
  // the case ladder: the service's own burgundy with brass edges, a round brass medal
  case: { ribbon: [['#C7A766', 0.1], ['#7A2E33', 0.8], ['#C7A766', 0.1]], shape: 'disc', metal: BRASS },
  // skill: sage with a thin paper stripe in the middle, a silver cross
  skill: { ribbon: [['#4E5F50', 0.38], ['#D8D0BC', 0.08], ['#22201D', 0.08], ['#D8D0BC', 0.08], ['#4E5F50', 0.38]], shape: 'cross', metal: SILVER },
  // career: night navy with brass bars, a bronze octagon
  career: { ribbon: [['#1E2836', 0.3], ['#B89A62', 0.1], ['#1E2836', 0.2], ['#B89A62', 0.1], ['#1E2836', 0.3]], shape: 'octagon', metal: BRONZE },
  // cold cases: ice blue and white, a pewter star
  cold: { ribbon: [['#DCE4E6', 0.16], ['#6F8C9A', 0.22], ['#DCE4E6', 0.24], ['#6F8C9A', 0.22], ['#DCE4E6', 0.16]], shape: 'star', metal: PEWTER },
  // a case's secret: black moiré with a burgundy core, a wax seal
  secret: { ribbon: [['#121314', 0.34], ['#6E2328', 0.32], ['#121314', 0.34]], shape: 'seal', metal: ['#C56A6E', '#8C2F33', '#4A161A'] },
};

/** The family of a commendation id when the group is not known (the server's ids; `secret:<case>` for the secrets). */
export function medalGroup(id: string): CommendationGroup {
  if (id.startsWith('secret:')) return 'secret';
  if (id.startsWith('cold_')) return 'cold';
  if (['lies_25', 'deductions_25', 'cabinet'].includes(id)) return 'career';
  if (['first_close', 'confession', 'three_stars'].includes(id)) return 'case';
  return 'skill';
}

/** Emblems in a 24 × 24 box centred on 0,0 (stroked in the medal's dark tone). */
const EMBLEM: Record<string, string> = {
  // case
  first_close: 'M-7 9 L5 -7 L9 -3 L-3 13 Z M-7 9 L-9 13 L-3 13 M3 -5 L7 -1 M-10 -9 Q-4 -12 2 -9', // a nib and a signature stroke
  confession: 'M-9 -8 H9 V5 H-1 L-6 10 V5 H-9 Z M-5 -3 H5 M-5 1 H2', // a speech slip
  three_stars: 'M-8 -2 l1.6 3.4 3.6 .4 -2.7 2.4 .8 3.6 -3.3 -1.9 -3.3 1.9 .8 -3.6 -2.7 -2.4 3.6 -.4Z M8 -2 l1.6 3.4 3.6 .4 -2.7 2.4 .8 3.6 -3.3 -1.9 -3.3 1.9 .8 -3.6 -2.7 -2.4 3.6 -.4Z M0 -12 l1.6 3.4 3.6 .4 -2.7 2.4 .8 3.6 -3.3 -1.9 -3.3 1.9 .8 -3.6 -2.7 -2.4 3.6 -.4Z',
  // skill
  day_one: 'M-11 5 H11 M-7 5 A7 7 0 0 1 7 5 M0 -9 V-5 M-8 -5 L-5.5 -2.5 M8 -5 L5.5 -2.5 M-6 10 H6', // a sun on the line
  detective_clean: 'M-6 -10 H6 L4 -3 H-4 Z M0 -3 V6 M-5 10 H5 M-3 6 H3 M-9 -10 L-12 -13 M9 -10 L12 -13', // a desk lamp
  five_lies: 'M-8 -8 V8 M-4 -8 V8 M0 -8 V8 M4 -8 V8 M-11 6 L8 -6', // five strokes, gated
  clean_filings: 'M-8 -10 H6 L9 -7 V10 H-8 Z M-4 1 L-1 5 L5 -4', // a sheet ticked
  first_try_finale: 'M0 0 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M0 0 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M0 0 L11 -11 M7 -11 H11 V-7', // a target struck
  comeback: 'M8 -3 A8.5 8.5 0 1 0 6 6 M8 -10 V-3 H1', // a turning arrow
  quiet: 'M-9 0 Q0 -7 9 0 Q0 7 -9 0 Z M-9 0 H9 M0 -11 V-7 M0 7 V11', // closed lips
  partners: 'M-4 0 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M4 0 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0', // two rings
  improved: 'M-9 10 H9 M-9 10 V-2 L-3 2 L3 -6 L9 -10 M4 -10 H9 V-5', // a line that climbs
  // career
  lies_25: 'M0 -7 Q-6 -10 -11 -8 V9 Q-6 7 0 10 Q6 7 11 9 V-8 Q6 -10 0 -7 Z M0 -7 V10 M-8 -3 H-3 M-8 1 H-3 M3 -3 H8 M3 1 H8', // an open ledger
  deductions_25: 'M-10 -6 H4 V10 H-10 Z M-6 -10 H8 V6 M-7 -1 H1 M-7 3 H1 M-7 7 H-2', // a stack of sheets
  cabinet: 'M-8 -11 H8 V11 H-8 Z M-8 -4 H8 M-8 3 H8 M-2 -8 H2 M-2 -1 H2 M-2 6 H2', // a filing cabinet
  // cold
  cold_first: 'M0 -11 V11 M-9.5 -5.5 L9.5 5.5 M-9.5 5.5 L9.5 -5.5 M-3 -9 L0 -6 L3 -9 M-3 9 L0 6 L3 9', // a snowflake
  cold_sharp: 'M-11 0 Q0 -10 11 0 Q0 10 -11 0 Z M0 0 m-3.5 0 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0', // an eye
  cold_week: 'M-9 -4 h0.1 M-3 -4 h0.1 M3 -4 h0.1 M9 -4 h0.1 M-6 4 h0.1 M0 4 h0.1 M6 4 h0.1', // seven days
  cold_14: 'M4 -10 A10 10 0 1 0 6 8 A8 8 0 1 1 4 -10 Z M-6 -2 h0.1 M-2 -7 h0.1', // a moon and stars
};

/** A fallback emblem for an id this file does not know yet: a seeded star of 5–8 points. */
function seededEmblem(id: string): string {
  const r = rng(hash(`medal:${id}`));
  const k = 5 + Math.floor(r() * 4);
  let d = '';
  for (let i = 0; i < k * 2; i++) {
    const a = (i / (k * 2)) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 ? 4.5 : 10;
    d += `${i ? 'L' : 'M'}${n(Math.cos(a) * rr)} ${n(Math.sin(a) * rr)}`;
  }
  return d + 'Z';
}

function shapePath(shape: Family['shape'], cx: number, cy: number, r: number, seed: number): string {
  switch (shape) {
    case 'disc': return `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;
    case 'octagon': {
      let d = '';
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; d += `${i ? 'L' : 'M'}${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r)}`; }
      return d + 'Z';
    }
    case 'cross': {
      // a cross pattée: four flared arms
      const a = r, w = r * 0.32, f = r * 0.62;
      return `M${n(cx - w)} ${n(cy - w)}L${n(cx - f)} ${n(cy - a)}H${n(cx + f)}L${n(cx + w)} ${n(cy - w)}L${n(cx + a)} ${n(cy - f)}V${n(cy + f)}L${n(cx + w)} ${n(cy + w)}L${n(cx + f)} ${n(cy + a)}H${n(cx - f)}L${n(cx - w)} ${n(cy + w)}L${n(cx - a)} ${n(cy + f)}V${n(cy - f)}Z`;
    }
    case 'star': {
      let d = '';
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; const rr = i % 2 ? r * 0.66 : r; d += `${i ? 'L' : 'M'}${n(cx + Math.cos(a) * rr)} ${n(cy + Math.sin(a) * rr)}`; }
      return d + 'Z';
    }
    case 'seal': {
      // a wax seal: a disc with a pooled, uneven rim
      const g = rng(seed);
      let d = '';
      const k = 22;
      for (let i = 0; i <= k; i++) {
        const a = (i / k) * Math.PI * 2;
        const rr = r * (0.94 + g() * 0.1);
        d += `${i ? 'L' : 'M'}${n(cx + Math.cos(a) * rr)} ${n(cy + Math.sin(a) * rr)}`;
      }
      return d + 'Z';
    }
  }
}

export interface MedalOpts {
  group?: CommendationGroup;
  state?: MedalState;
  /** the case of a secret (its accent tints the seal's ring and its initials are pressed in) */
  caseId?: string;
}

/**
 * One commendation, in a 100 × 100 box: the ribbon drape above, the medal below. `locked` is an empty felt slot with
 * the medal's outline blind-embossed in it; `sealed` (a secret not yet earned) is a blank, dull wax seal.
 */
export function medalSvg(id: string, opts: MedalOpts = {}): string {
  const group = opts.group ?? medalGroup(id);
  const fam = FAMILY[group];
  const state = opts.state ?? 'earned';
  const seed = hash(`medal:${id}`);
  const uid = `md${(seed % 99991).toString(36)}${state[0]}`;
  const cx = 50, cy = 63, r = fam.shape === 'star' ? 33 : fam.shape === 'cross' ? 30 : 31;
  const shape = shapePath(fam.shape, cx, cy, r, seed);

  if (state === 'locked') {
    // the felt slot in the shadow box, the medal's shape pressed into it
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>` +
      `<radialGradient id="${uid}-f" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stop-color="#26302A"/><stop offset="1" stop-color="#151A17"/></radialGradient></defs>` +
      `<rect x="6" y="6" width="88" height="88" rx="8" fill="url(#${uid}-f)"/>` +
      `<rect x="6" y="6" width="88" height="88" rx="8" fill="none" stroke="#000" stroke-width="3" opacity="0.45"/>` +
      `<path d="M8 12 Q50 4 92 12" stroke="#000" stroke-width="4" fill="none" opacity="0.25"/>` +
      `<rect x="36" y="12" width="28" height="30" rx="1.5" fill="none" stroke="#3B463F" stroke-width="1.4" stroke-dasharray="2 2.4"/>` +
      `<path d="${shape}" fill="#000" opacity="0.18" transform="translate(0.8 1.2)"/>` +
      `<path d="${shape}" fill="none" stroke="#3E4A42" stroke-width="1.6"/>` +
      `</svg>`;
  }

  // ribbon: stripes in a drape that narrows into the ring, a fold shadow, a little weave
  let x = 30;
  const rw = 40;
  let stripes = '';
  for (const [c, share] of fam.ribbon) { stripes += `<rect x="${n(x)}" y="4" width="${n(rw * share + 0.3)}" height="36" fill="${c}"/>`; x += rw * share; }
  let weave = '';
  for (let yy = 6; yy < 40; yy += 2.6) weave += `M30 ${n(yy)}h40`;
  const ribbon =
    `<g clip-path="url(#${uid}-r)">${stripes}<path d="${weave}" stroke="#000" stroke-width="0.5" opacity="0.18"/>` +
    `<rect x="30" y="4" width="40" height="36" fill="url(#${uid}-rs)"/></g>` +
    `<path d="M30 4 H70 V36 L56 46 H44 L30 36 Z" fill="none" stroke="#0E0D0C" stroke-width="1.2" opacity="0.7"/>` +
    `<rect x="28" y="2" width="44" height="5" rx="1" fill="${fam.metal[2]}"/><rect x="28" y="2" width="44" height="2" rx="1" fill="${fam.metal[0]}" opacity="0.7"/>`;
  const ring = `<circle cx="${cx}" cy="${n(cy - r - 3)}" r="4" fill="none" stroke="${fam.metal[1]}" stroke-width="2.2"/>`;

  const dull = state === 'sealed';
  const m = dull ? ['#6E4A4C', '#4A2C2F', '#2A1618'] : fam.metal;
  let accent = '';
  let mark = '';
  if (group === 'secret') {
    const look = caseLook(opts.caseId ?? id.replace(/^secret:/, ''));
    accent = look.accent;
    const initials = (opts.caseId ?? id.replace(/^secret:/, '')).split('-').map((w) => w[0]?.toUpperCase() ?? '').join('').slice(0, 2);
    mark = dull
      ? `<text x="${cx}" y="${cy + 7}" text-anchor="middle" font-family="Newsreader_500Medium, Newsreader, Georgia, serif" font-size="22" fill="${m[2]}" opacity="0.9">?</text>`
      : `<circle cx="${cx}" cy="${cy}" r="${n(r * 0.66)}" fill="none" stroke="${accent}" stroke-width="1.6" opacity="0.75"/>` +
        `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="Newsreader_500Medium, Newsreader, Georgia, serif" font-size="17" letter-spacing="1" fill="${m[2]}">${initials}</text>`;
  } else {
    const e = EMBLEM[id] ?? seededEmblem(id);
    mark = `<g transform="translate(${cx} ${cy}) scale(${n(r / 21)})" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
      `<path d="${e}" stroke="${m[0]}" stroke-width="2.4" opacity="0.55" transform="translate(0.6 0.8)"/>` +
      `<path d="${e}" stroke="${m[2]}" stroke-width="2"/></g>`;
  }
  // a laurel on the career octagons, a rope edge on the brass discs
  let edge = '';
  if (fam.shape === 'disc') edge = `<circle cx="${cx}" cy="${cy}" r="${n(r - 4)}" fill="none" stroke="${m[2]}" stroke-width="0.9" stroke-dasharray="1.6 1.4" opacity="0.8"/>`;
  if (fam.shape === 'octagon') {
    let leaves = '';
    for (let i = 0; i < 7; i++) {
      for (const sgn of [-1, 1]) {
        const a = Math.PI / 2 + sgn * (0.5 + i * 0.32);
        const lx = cx + Math.cos(a) * (r - 6), ly = cy + Math.sin(a) * (r - 6);
        leaves += `<ellipse cx="${n(lx)}" cy="${n(ly)}" rx="3.2" ry="1.4" transform="rotate(${n((a * 180) / Math.PI + 90 * sgn)} ${n(lx)} ${n(ly)})"/>`;
      }
    }
    edge = `<g fill="${m[2]}" opacity="0.55">${leaves}</g>`;
  }
  if (fam.shape === 'cross') edge = `<circle cx="${cx}" cy="${cy}" r="${n(r * 0.42)}" fill="${m[1]}" stroke="${m[2]}" stroke-width="1"/>`;

  const g = rng(seed ^ 0x51);
  const tilt = n((g() - 0.5) * 6);
  const defs =
    `<clipPath id="${uid}-r"><path d="M30 4 H70 V36 L56 46 H44 L30 36 Z"/></clipPath>` +
    `<linearGradient id="${uid}-rs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.35"/><stop offset="0.3" stop-color="#fff" stop-opacity="0.08"/><stop offset="0.7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.4"/></linearGradient>` +
    `<radialGradient id="${uid}-m" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="${m[0]}"/><stop offset="0.55" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></radialGradient>`;
  const medal =
    `<g transform="rotate(${tilt} ${cx} ${cy - r})">` +
    ring +
    `<path d="${shape}" fill="#000" opacity="0.45" transform="translate(2 3)"/>` +
    `<path d="${shape}" fill="url(#${uid}-m)" stroke="${m[2]}" stroke-width="1.4"/>` +
    edge +
    `<path d="${shape}" fill="none" stroke="${m[0]}" stroke-width="1" opacity="0.5" transform="translate(-0.6 -0.8)"/>` +
    mark +
    `</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${defs}</defs>${ribbon}${medal}</svg>`;
}
