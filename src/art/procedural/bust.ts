// W20-A / W28-P: a drawn portrait for someone without a painted one. W20-A drew an ink silhouette; W28-P paints it in
// ink and wash like the portraits beside it: a lit face (face.ts), hair, cloth and the things they wear in their own
// colours (config.ts, after the case's portrait notes), against a wet sage wall under a hanging lamp.
// The four composure stages must tell apart in a 56 px circle as well as at full size, so each changes more than the
// face: the light (composed: the warm lamp from the left; uneasy: the lamp dimmer, the wall greener and the shadow
// deeper; strained: a cold light from straight above, the eyes in shadow, the wall slate; breaking: the lamp out, a low
// red light from below, the wall nearly black), the posture (strained: the shoulders up round the ears and the head
// sunk; breaking: the shoulders dropped and the head bowed and turned), and the cast shadow on the wall behind.
import type { Composure } from '../../../shared/api';
import { bustLook } from './config';
import { FONT, INK, esc, grain, hash, hatch, n, rng } from './svg';
import { FACE_INK, faceSvg, mix, tellFor, tellSvg, washes, type GlassStyle } from './face';

export interface BustOpts {
  tone?: string;
  stage?: Composure;
  /** shown on a small brass name plate at the foot of the full bust */
  initials?: string;
  /** 'face' = the head only, for circular crops */
  crop?: 'full' | 'face';
  /** the box it is shown in (width / height) and where the face should sit (0 top … 1 bottom); default 3:4, centred */
  frame?: { aspect: number; anchorY?: number };
}

type Key = 'left' | 'top' | 'bottom';
interface Stage {
  tilt: number; drop: number; lift: number; key: Key; light: string; wall: string; shade: number;
  /** the lamp's glow centre (0..1 of the drawing) and strength */
  glowX: number; glowY: number; glow: number;
  lamp: 'warm' | 'dim' | 'cold' | 'off';
  /** where the figure's shadow falls on the wall */
  cast: [number, number];
  vig: number;
}

const STAGE: Record<Composure, Stage> = {
  composed: { tilt: 0, drop: 0, lift: 0, key: 'left', light: '#F4C98A', wall: '#7E8670', shade: 0.38, glowX: 0.24, glowY: 0.2, glow: 0.75, lamp: 'warm', cast: [18, 6], vig: 0.5 },
  uneasy: { tilt: -5, drop: 4, lift: 6, key: 'left', light: '#D9A066', wall: '#4E5C48', shade: 0.55, glowX: 0.24, glowY: 0.2, glow: 0.42, lamp: 'dim', cast: [26, 10], vig: 0.62 },
  strained: { tilt: 3, drop: 10, lift: 17, key: 'top', light: '#C9D8E2', wall: '#3E4B56', shade: 0.7, glowX: 0.5, glowY: 0.17, glow: 0.55, lamp: 'cold', cast: [0, 24], vig: 0.72 },
  breaking: { tilt: -11, drop: 19, lift: -9, key: 'bottom', light: '#D9776E', wall: '#2E1E21', shade: 0.78, glowX: 0.5, glowY: 1.05, glow: 0.6, lamp: 'off', cast: [-4, -34], vig: 0.85 },
};

/** Relative lightness 0..1 of a #rrggbb colour ('' = 0). */
function lum(c: string): number {
  if (!/^#[0-9a-f]{6}$/i.test(c)) return 0;
  const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
  return 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2];
}

const HAIR = ['#2B211A', '#4A3626', '#6B5440', '#1E1A18', '#8A6E4C'];

export function bustSvg(id: string, opts: BustOpts = {}): string {
  const look = bustLook(id);
  const stage = opts.stage ?? 'composed';
  const st = STAGE[stage];
  const seed = hash(`bust:${id}`);
  const uid = `b${(seed % 99991).toString(36)}${stage[0]}${opts.crop === 'face' ? 'f' : ''}`;
  const tone = /^#[0-9a-f]{6}$/i.test(opts.tone ?? '') ? opts.tone! : '#3A3E42';
  const ink = FACE_INK;
  const W = 300;
  const H = 400;
  const cx = 150;
  const sw = look.build === 'slim' ? 98 : look.build === 'broad' ? 132 : 114; // half shoulder width
  const hw = look.build === 'broad' ? 50 : look.build === 'slim' ? 43 : 46; // half head width
  const hy = 172; // head centre
  const hh = 60; // half head height
  const has = (m: string) => (look.marks as readonly string[]).includes(m);
  const skin = look.skin;
  const hairFill = look.hairTone || HAIR[(seed >>> 4) % HAIR.length];
  const coat = look.coat;
  const under = look.under;
  const shadowOf = (c: string, k = st.shade) => mix(c, '#1A1420', k);
  const litOf = (c: string, k = 0.22) => mix(c, st.light, k);

  // posture: the shoulders lift (strained: hunched up round the ears) or drop (breaking); a stooped man leans in
  const lift = st.lift - (has('stoop') ? 4 : 0);
  const sy = 290 - lift;
  const shoulders = `M${cx - sw - 30} ${H} C${cx - sw - 24} ${H - 70} ${cx - sw + 4} ${sy + 10} ${cx - sw + 36} ${sy} C${cx - 60} ${n(sy - 12 + lift * 0.3)} ${cx - 30} ${n(268 - lift * 0.5)} ${cx - 22} 252 L${cx + 22} 252 C${cx + 30} ${n(268 - lift * 0.5)} ${cx + 60} ${n(sy - 12 + lift * 0.3)} ${cx + sw - 36} ${sy} C${cx + sw - 4} ${sy + 10} ${cx + sw + 24} ${H - 70} ${cx + sw + 30} ${H}Z`;
  const neck = `M${cx - 21} 200 L${cx - 22} 262 Q${cx} 274 ${cx + 22} 262 L${cx + 21} 200Z`;
  // the head: a skull ellipse with a jaw that narrows to the chin
  const head = `M${cx - hw} ${hy - 6} C${cx - hw} ${hy - hh - 6} ${cx + hw} ${hy - hh - 6} ${cx + hw} ${hy - 6} C${cx + hw} ${hy + 24} ${cx + hw * 0.7} ${hy + hh - 4} ${cx} ${hy + hh + 4} C${cx - hw * 0.7} ${hy + hh - 4} ${cx - hw} ${hy + 24} ${cx - hw} ${hy - 6}Z`;
  const ears = `<ellipse cx="${cx - hw - 2}" cy="${hy + 4}" rx="7" ry="13" fill="url(#${uid}-sk)" stroke="${ink}" stroke-width="1.6"/><ellipse cx="${cx + hw + 2}" cy="${hy + 4}" rx="7" ry="13" fill="${shadowOf(skin)}" stroke="${ink}" stroke-width="1.6"/>`;

  let hairBack = '';
  let hairTop = '';
  let front = ''; // drawn over the shoulders and collar (a plait, hood strings, binoculars, a scarf)
  const crown = hy - hh - 4;
  switch (look.hair) {
    case 'short':
      hairTop = `M${cx - hw - 3} ${hy - 4} C${cx - hw - 6} ${crown - 16} ${cx + hw + 6} ${crown - 16} ${cx + hw + 3} ${hy - 4} C${cx + hw - 6} ${hy - 30} ${cx - hw + 6} ${hy - 30} ${cx - hw - 3} ${hy - 4}Z`;
      break;
    case 'parted':
      hairTop = `M${cx - hw - 4} ${hy} C${cx - hw - 8} ${crown - 20} ${cx + hw + 10} ${crown - 24} ${cx + hw + 4} ${hy - 2} C${cx + hw - 2} ${hy - 36} ${cx - 6} ${hy - 50} ${cx - 18} ${hy - 44} C${cx - 30} ${hy - 34} ${cx - hw + 4} ${hy - 24} ${cx - hw - 4} ${hy}Z`;
      break;
    case 'cropped':
      hairTop = `M${cx - hw - 1} ${hy - 12} C${cx - hw - 2} ${crown - 8} ${cx + hw + 2} ${crown - 8} ${cx + hw + 1} ${hy - 12} C${cx + hw - 8} ${hy - 34} ${cx - hw + 8} ${hy - 34} ${cx - hw - 1} ${hy - 12}Z`;
      break;
    case 'long':
      hairBack = `M${cx - hw - 12} ${hy - 10} C${cx - hw - 20} ${hy + 60} ${cx - hw - 26} 270 ${cx - hw - 10} 300 L${cx + hw + 10} 300 C${cx + hw + 26} 270 ${cx + hw + 20} ${hy + 60} ${cx + hw + 12} ${hy - 10}Z`;
      hairTop = `M${cx - hw - 10} ${hy + 10} C${cx - hw - 14} ${crown - 22} ${cx + hw + 14} ${crown - 22} ${cx + hw + 10} ${hy + 10} C${cx + hw} ${hy - 30} ${cx + 10} ${hy - 50} ${cx - 4} ${hy - 46} C${cx - 20} ${hy - 40} ${cx - hw} ${hy - 26} ${cx - hw - 10} ${hy + 10}Z`;
      break;
    case 'bob':
      hairTop = `M${cx - hw - 12} ${hy + 40} C${cx - hw - 22} ${crown - 24} ${cx + hw + 22} ${crown - 24} ${cx + hw + 12} ${hy + 40} L${cx + hw - 4} ${hy + 42} C${cx + hw} ${hy - 20} ${cx + 20} ${hy - 44} ${cx - 10} ${hy - 40} C${cx - hw} ${hy - 30} ${cx - hw + 4} ${hy} ${cx - hw + 4} ${hy + 42}Z`;
      break;
    case 'bun':
      hairBack = `<circle cx="${cx + 8}" cy="${crown - 6}" r="22" fill="${hairFill}" stroke="${ink}" stroke-width="1.8"/>` +
        (has('pencil') ? `<path d="M${cx - 22} ${crown + 4}L${cx + 40} ${crown - 20}" stroke="#C9A23A" stroke-width="4.5" stroke-linecap="round"/><path d="M${cx + 38} ${crown - 19}l5 -2" stroke="#3A2A1A" stroke-width="3"/>` : '') +
        (has('untidy') || look.hairTone === '' ? '' : `<path d="M${cx - 6} ${crown - 14}q10 -8 26 2M${cx - 4} ${crown}q12 -6 24 0" stroke="${mix(hairFill, '#FFFFFF', 0.25)}" stroke-width="1.2" fill="none" opacity="0.6"/>`);
      hairTop = `M${cx - hw - 3} ${hy} C${cx - hw - 6} ${crown - 14} ${cx + hw + 6} ${crown - 14} ${cx + hw + 3} ${hy} C${cx + hw - 6} ${hy - 30} ${cx - hw + 6} ${hy - 30} ${cx - hw - 3} ${hy}Z`;
      break;
    case 'pixie':
      hairTop = `M${cx - hw - 6} ${hy + 18} C${cx - hw - 12} ${crown - 20} ${cx + hw + 12} ${crown - 20} ${cx + hw + 6} ${hy + 18} L${cx + hw - 3} ${hy + 16} C${cx + hw - 3} ${hy - 6} ${cx + hw - 10} ${hy - 22} ${cx + 18} ${hy - 26} C${cx} ${hy - 14} ${cx - 24} ${hy - 10} ${cx - hw + 3} ${hy - 4} L${cx - hw + 3} ${hy + 16}Z`;
      break;
    case 'plait': {
      // hair drawn back close to the head, and one thick braid brought forward over the right shoulder
      hairTop = `M${cx - hw - 4} ${hy + 4} C${cx - hw - 8} ${crown - 18} ${cx + hw + 8} ${crown - 18} ${cx + hw + 4} ${hy + 4} C${cx + hw - 4} ${hy - 32} ${cx - hw + 4} ${hy - 32} ${cx - hw - 4} ${hy + 4}Z`;
      let braid = '';
      for (let i = 0; i < 7; i++) {
        const t = i / 6;
        const bx = cx + hw + 4 + Math.sin(t * 2.2) * 14;
        const by = hy + 34 + t * 118;
        const r = 11 - t * 3.5;
        braid += `<ellipse cx="${n(bx + (i % 2 ? 3 : -3))}" cy="${n(by)}" rx="${n(r)}" ry="${n(r * 1.25)}" fill="${hairFill}" stroke="${ink}" stroke-width="1.3"/>`;
      }
      front += braid + `<path d="M${n(cx + hw + 16)} ${n(hy + 158)} l3 12 l-6 0z" fill="${hairFill}" stroke="${ink}" stroke-width="1"/>`;
      break;
    }
    case 'ponytail':
      hairTop = `M${cx - hw - 3} ${hy - 2} C${cx - hw - 6} ${crown - 14} ${cx + hw + 6} ${crown - 14} ${cx + hw + 3} ${hy - 2} C${cx + hw - 2} ${hy - 26} ${cx + 14} ${hy - 40} ${cx} ${hy - 40} C${cx - 14} ${hy - 40} ${cx - hw + 2} ${hy - 26} ${cx - hw - 3} ${hy - 2}Z`;
      hairBack = `M${cx + hw - 6} ${hy - 30} C${cx + hw + 26} ${hy - 34} ${cx + hw + 30} ${hy + 6} ${cx + hw + 22} ${hy + 44} C${cx + hw + 18} ${hy + 20} ${cx + hw + 8} ${hy - 4} ${cx + hw - 10} ${hy - 12}Z`;
      break;
    case 'bald':
      // a fringe of hair round the back of the head, above the ears
      hairBack = `<path d="M${cx - hw - 3} ${hy + 14} C${cx - hw - 6} ${hy - 14} ${cx - hw + 4} ${hy - 26} ${cx - hw + 10} ${hy - 22} L${cx - hw + 6} ${hy + 8}Z M${cx + hw + 3} ${hy + 14} C${cx + hw + 6} ${hy - 14} ${cx + hw - 4} ${hy - 26} ${cx + hw - 10} ${hy - 22} L${cx + hw - 6} ${hy + 8}Z" fill="${hairFill}" stroke="${ink}" stroke-width="1.2"/>`;
      break;
  }
  const hairHi = mix(hairFill, '#FFF6E0', lum(hairFill) > 0.5 ? 0.35 : 0.22);
  const hairBackEl = hairBack.startsWith('<') ? hairBack : hairBack ? `<path d="${hairBack}" fill="${hairFill}" stroke="${ink}" stroke-width="1.8"/>` : '';
  // strands: a few lighter lines combed across, kept inside the hair; an untidy head gets wisps outside it
  const r = rng(seed ^ 0x51ed);
  let strands = '';
  for (let i = 0; i < 6; i++) {
    const x0 = cx - hw + r() * hw * 0.6, x1 = cx + hw * (0.2 + r() * 0.6);
    strands += `M${n(x0)} ${n(hy - 12 - r() * 16)}Q${n((x0 + x1) / 2)} ${n(crown - 6 + r() * 10)} ${n(x1)} ${n(hy - 20 - r() * 14)}`;
  }
  const wisps = has('untidy') ? `<path d="M${cx - 20} ${crown + 2}q-8 -14 -2 -22M${cx + 6} ${crown}q4 -16 14 -18M${cx + hw - 6} ${hy - 30}q14 -6 18 -18" stroke="${hairFill}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : '';
  const hairTopEl = hairTop
    ? `<path d="${hairTop}" fill="${hairFill}" stroke="${ink}" stroke-width="1.8"/><g clip-path="url(#${uid}-hc)"><path d="${strands}" stroke="${hairHi}" stroke-width="1.4" fill="none" opacity="0.55"/><path d="${hairTop}" fill="url(#${uid}-hs)"/></g>${wisps}`
    : '';

  const hatTone = look.hatTone || '#2A2826';
  let hat = '';
  let hoodBack = '';
  if (look.hat === 'beanie') {
    hat =
      `<path d="M${cx - hw - 5} ${hy - 14} C${cx - hw - 9} ${crown - 30} ${cx + hw + 9} ${crown - 30} ${cx + hw + 5} ${hy - 14}Z" fill="${hatTone}" stroke="${ink}" stroke-width="1.8"/>` +
      `<path d="M${cx - hw - 7} ${hy - 30} Q${cx} ${hy - 40} ${cx + hw + 7} ${hy - 30} L${cx + hw + 6} ${hy - 12} Q${cx} ${hy - 20} ${cx - hw - 6} ${hy - 12}Z" fill="${mix(hatTone, '#FFFFFF', 0.08)}" stroke="${ink}" stroke-width="1.6"/>` +
      `<path d="${Array.from({ length: 9 }, (_, i) => `M${n(cx - hw + 2 + i * hw * 0.24)} ${n(hy - 34 + Math.abs(i - 4) * 0.8)}v16`).join('')}" stroke="${mix(hatTone, '#FFFFFF', 0.2)}" stroke-width="1.2" opacity="0.7"/>`;
  } else if (look.hat === 'hood') {
    const hood = coat;
    hoodBack = `<path d="M${cx - hw - 20} 262 C${cx - hw - 30} ${hy + 30} ${cx - hw - 30} ${crown - 34} ${cx} ${crown - 34} C${cx + hw + 30} ${crown - 34} ${cx + hw + 30} ${hy + 30} ${cx + hw + 20} 262Z" fill="${shadowOf(hood, 0.45)}" stroke="${ink}" stroke-width="1.8"/>`;
    hat = `<path d="M${cx - hw - 6} ${hy + 46} C${cx - hw - 16} ${hy - 20} ${cx - hw + 2} ${crown - 20} ${cx} ${crown - 20} C${cx + hw - 2} ${crown - 20} ${cx + hw + 16} ${hy - 20} ${cx + hw + 6} ${hy + 46}" fill="none" stroke="${hood}" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M${cx - hw - 6} ${hy + 46} C${cx - hw - 16} ${hy - 20} ${cx - hw + 2} ${crown - 20} ${cx} ${crown - 20}" fill="none" stroke="${st.light}" stroke-width="1.6" opacity="0.45"/>`;
    front += `<path d="M${cx - 16} 252 L${cx - 20} 318 M${cx + 16} 252 L${cx + 14} 312" stroke="#D8D2C4" stroke-width="1.8" opacity="0.85"/>` +
      `<rect x="${cx - 24}" y="316" width="8" height="12" rx="3" fill="#2A2B2C"/><rect x="${cx + 10}" y="310" width="8" height="12" rx="3" fill="#2A2B2C"/>`;
  } else if (look.hat === 'fedora') {
    hat =
      `<ellipse cx="${cx}" cy="${crown + 26}" rx="${hw + 44}" ry="13" fill="${hatTone}" stroke="${ink}" stroke-width="1.8"/>` +
      `<path d="M${cx - hw - 4} ${crown + 26} C${cx - hw} ${crown - 34} ${cx - 12} ${crown - 30} ${cx} ${crown - 22} C${cx + 12} ${crown - 30} ${cx + hw} ${crown - 34} ${cx + hw + 4} ${crown + 26}Z" fill="${hatTone}" stroke="${ink}" stroke-width="1.8"/>` +
      `<path d="M${cx - hw - 3} ${crown + 14} Q${cx} ${crown + 20} ${cx + hw + 3} ${crown + 14}" stroke="${mix(hatTone, '#000000', 0.5)}" stroke-width="7" fill="none"/>`;
  } else if (look.hat === 'cap') {
    hat =
      `<path d="M${cx - hw - 6} ${crown + 24} C${cx - hw - 8} ${crown - 18} ${cx + hw + 14} ${crown - 20} ${cx + hw + 8} ${crown + 22}Z" fill="${hatTone}" stroke="${ink}" stroke-width="1.8"/>` +
      `<path d="M${cx - hw - 12} ${crown + 24} Q${cx - 30} ${crown + 40} ${cx + 4} ${crown + 26}Z" fill="${mix(hatTone, '#000000', 0.3)}" stroke="${ink}" stroke-width="1.6"/>` +
      `<path d="M${cx - hw + 2} ${crown + 4}q${hw} -14 ${hw * 2} 0" stroke="${mix(hatTone, '#FFFFFF', 0.2)}" stroke-width="1" fill="none" opacity="0.6"/>`;
  }

  // the cloth at the neck: what shows under the coat, the lapels, a tie, a scarf
  const lapel = shadowOf(coat, 0.3);
  const vUnder = (deep: number, wide: number) => `<path d="M${cx - wide} 252 L${cx} ${deep} L${cx + wide} 252 Q${cx} 266 ${cx - wide} 252Z" fill="${under}" stroke="${ink}" stroke-width="1.4"/>`;
  const uClip = (deep: number, wide: number) => `<clipPath id="${uid}-u"><path d="M${cx - wide} 252 L${cx} ${deep} L${cx + wide} 252Z"/></clipPath>`;
  let uDeep = 330, uWide = 24;
  let collar = '';
  const shirtPoints = (c: string) => `<path d="M${cx - 22} 252 L${cx - 30} 282 L${cx - 3} 268Z M${cx + 22} 252 L${cx + 30} 282 L${cx + 3} 268Z" fill="${litOf(c, 0.12)}" stroke="${ink}" stroke-width="1.3"/>`;
  const tieEl = (c: string) => `<path d="M${cx - 5} 268 L${cx + 5} 268 L${cx + 8} 340 L${cx} 352 L${cx - 8} 340Z" fill="${c}" stroke="${ink}" stroke-width="1.2"/>`;
  if (look.collar === 'suit') {
    collar = vUnder(uDeep, uWide) + shirtPoints(under) + tieEl(look.tie || '#1C1E24') +
      `<path d="M${cx - 26} 254 L${cx - 52} 300 L${cx - 2} 362 L${cx - 22} 290Z M${cx + 26} 254 L${cx + 52} 300 L${cx + 2} 362 L${cx + 22} 290Z" fill="${lapel}" stroke="${ink}" stroke-width="1.6"/>`;
  } else if (look.collar === 'cardigan') {
    uDeep = 352; uWide = 32;
    collar = vUnder(uDeep, uWide) + shirtPoints(under) + (look.tie ? tieEl(look.tie) : '') +
      `<path d="M${cx - 32} 252 L${cx} ${uDeep} M${cx + 32} 252 L${cx} ${uDeep}" stroke="${lapel}" stroke-width="7"/>` +
      `<path d="M${cx - 36} 252 L${cx - 2} ${uDeep + 4} M${cx + 36} 252 L${cx + 2} ${uDeep + 4}" stroke="${ink}" stroke-width="1.2" fill="none"/>` +
      `<circle cx="${cx - 6}" cy="${uDeep - 14}" r="2.6" fill="${mix(coat, '#000000', 0.4)}"/><circle cx="${cx - 2}" cy="${uDeep + 14}" r="2.6" fill="${mix(coat, '#000000', 0.4)}"/>`;
  } else if (look.collar === 'coat') {
    const buttoned = under === coat;
    if (buttoned) {
      collar = `<path d="M${cx - 30} 246 L${cx - 54} 290 L${cx} 300 L${cx + 54} 290 L${cx + 30} 246 Q${cx} 262 ${cx - 30} 246Z" fill="${lapel}" stroke="${ink}" stroke-width="1.6"/>` +
        `<path d="M${cx} 300 V${H}" stroke="${ink}" stroke-width="1.2" opacity="0.7"/>` +
        [318, 352, 386].map((y) => `<circle cx="${cx + 8}" cy="${y}" r="3.4" fill="${mix(coat, '#000000', 0.45)}" stroke="${ink}" stroke-width="0.8"/>`).join('');
    } else {
      collar = vUnder(uDeep, uWide) +
        `<path d="M${cx - 30} 246 L${cx - 62} 292 L${cx - 18} 330 L${cx - 6} 270Z M${cx + 30} 246 L${cx + 62} 292 L${cx + 18} 330 L${cx + 6} 270Z" fill="${lapel}" stroke="${ink}" stroke-width="1.8"/>`;
    }
  } else if (look.collar === 'turtleneck') {
    const jumper = under === coat;
    collar = (jumper ? '' : vUnder(360, 40) + `<path d="M${cx - 40} 252 L${cx - 14} 360 M${cx + 40} 252 L${cx + 14} 360" stroke="${lapel}" stroke-width="8"/>`) +
      `<path d="M${cx - 27} 236 Q${cx} 246 ${cx + 27} 236 L${cx + 29} 270 Q${cx} 282 ${cx - 29} 270Z" fill="${under}" stroke="${ink}" stroke-width="1.6"/>` +
      `<path d="M${cx - 26} 248 Q${cx} 258 ${cx + 26} 248 M${cx - 27} 258 Q${cx} 268 ${cx + 27} 258" stroke="${mix(under, '#000000', 0.35)}" stroke-width="1.5" fill="none"/>`;
  } else {
    collar = vUnder(310, 26) + shirtPoints(under);
    uDeep = 310; uWide = 26;
  }
  // patterns on the cloth under the coat (a striped top, a checked shirt), on the coat (quilting)
  let pattern = '';
  if (has('stripes')) pattern += `<g clip-path="url(#${uid}-u)"><path d="${Array.from({ length: 10 }, (_, i) => `M${cx - 40} ${258 + i * 9}h80`).join('')}" stroke="#2A2E3A" stroke-width="3" opacity="0.7"/></g>`;
  if (has('check')) pattern += `<g clip-path="url(#${uid}-u)"><path d="${Array.from({ length: 8 }, (_, i) => `M${cx - 40} ${256 + i * 12}h80M${cx - 36 + i * 11} 250v120`).join('')}" stroke="${mix(under, '#000000', 0.45)}" stroke-width="2" opacity="0.55"/></g>`;
  const quilt = has('quilted') ? `<g clip-path="url(#${uid}-sh)"><path d="${Array.from({ length: 6 }, (_, i) => `M${cx - sw - 40} ${n(sy + 14 + i * 20)}H${cx + sw + 40}`).join('')}" stroke="${mix(coat, '#000000', 0.45)}" stroke-width="1.6" stroke-dasharray="5 3" opacity="0.7"/></g>` : '';

  if (look.scarf) {
    // a knitted scarf wound once round the neck, one end hanging down the chest
    front += `<path d="M${cx - 34} 246 Q${cx} 268 ${cx + 34} 246 L${cx + 36} 266 Q${cx} 290 ${cx - 36} 266Z" fill="${look.scarf}" stroke="${ink}" stroke-width="1.6"/>` +
      `<path d="M${cx - 30} 268 L${cx - 40} 360 L${cx - 16} 362 L${cx - 10} 276Z" fill="${mix(look.scarf, st.light, 0.12)}" stroke="${ink}" stroke-width="1.5"/>` +
      `<path d="M${cx - 37} 318h22M${cx - 38} 330h22" stroke="${mix(look.scarf, '#E8DCC0', 0.5)}" stroke-width="2.4"/>` +
      `<path d="M${cx - 38} 362v8M${cx - 32} 362v8M${cx - 26} 362v8M${cx - 20} 362v8" stroke="${look.scarf}" stroke-width="2"/>`;
  }
  if (has('badge')) front += `<circle cx="${cx + 52}" cy="322" r="6.5" fill="${INK.brass}" stroke="${ink}" stroke-width="1.2"/><path d="M${cx + 48} 322q4 -4 8 0" stroke="#5A4520" stroke-width="1.4" fill="none"/>`;
  if (has('lanyard')) front += `<path d="M${cx - 20} 254 L${cx - 8} 350 M${cx + 20} 254 L${cx + 4} 350" stroke="#7A2A30" stroke-width="4"/><rect x="${cx - 16}" y="348" width="26" height="34" rx="2" fill="#E8E2D4" stroke="${ink}" stroke-width="1.2"/><rect x="${cx - 12}" y="354" width="10" height="12" fill="#8A9AA4"/>`;
  if (has('pen')) front += `<rect x="${cx + 44}" y="306" width="7" height="34" rx="3" fill="#2F5A3E" stroke="${ink}" stroke-width="1.2"/><path d="M${cx + 47} 306v12" stroke="${INK.brass}" stroke-width="1.6"/>`;
  if (has('chain')) front += look.glasses
    ? `<path d="M${cx - hw - 2} ${hy + 14} Q${cx - hw - 6} 250 ${cx - 30} 262 Q${cx} 274 ${cx + 30} 262 Q${cx + hw + 6} 250 ${cx + hw + 2} ${hy + 14}" stroke="${INK.brassHi}" stroke-width="1.1" fill="none" opacity="0.8"/>`
    : `<path d="M${cx + 24} 300 Q${cx + 40} 330 ${cx + 60} 318" stroke="${INK.brassHi}" stroke-width="1.4" fill="none"/><circle cx="${cx + 62}" cy="318" r="5" fill="#2A2A28" stroke="${INK.brass}" stroke-width="1.6"/>`;

  if (look.extra === 'binoculars') {
    front +=
      `<path d="M${cx - 26} 254 L${cx - 30} 300 M${cx + 26} 254 L${cx + 30} 300" stroke="#2B2A28" stroke-width="3" fill="none"/>` +
      `<rect x="${cx - 36}" y="298" width="28" height="40" rx="7" fill="#24262A" stroke="${ink}" stroke-width="1.6"/>` +
      `<rect x="${cx + 8}" y="298" width="28" height="40" rx="7" fill="#24262A" stroke="${ink}" stroke-width="1.6"/>` +
      `<rect x="${cx - 9}" y="306" width="18" height="10" rx="2" fill="#16171A"/>` +
      `<path d="M${cx - 33} 304 v28 M${cx + 11} 304 v28" stroke="${st.light}" stroke-width="1.6" opacity="0.5"/>`;
  }
  if (look.extra === 'lens') {
    front +=
      `<path d="M${cx - 22} 252 Q${cx - 10} 300 ${cx + 2} 318 M${cx + 22} 252 Q${cx + 14} 296 ${cx + 6} 318" stroke="#4E7A56" stroke-width="2" fill="none"/>` +
      `<circle cx="${cx + 4}" cy="330" r="12" fill="${mix('#8FA8B0', st.light, 0.3)}" fill-opacity="0.5" stroke="${INK.brass}" stroke-width="3.2"/>` +
      `<path d="M${cx - 2} 324 a8 8 0 0 1 8 -3" stroke="#FFF7E4" stroke-width="1.6" fill="none" opacity="0.8"/>`;
  } else if (look.extra === 'camera') {
    front +=
      `<path d="M${cx - sw + 30} 286 L${cx + sw - 54} ${H}" stroke="#1E1F20" stroke-width="9" fill="none"/>` +
      `<path d="M${cx - sw + 30} 282 L${cx + sw - 54} ${H - 4}" stroke="${st.light}" stroke-width="1.2" opacity="0.4" fill="none"/>`;
  }

  // a beard over the jaw (with a moustache), in its own colour
  const beardFill = look.beardTone || hairFill;
  const beard = look.beard === 'none' ? '' :
    `<path d="M${cx - hw + 2} ${hy + 18} C${cx - hw + 2} ${hy + 36} ${cx - hw * 0.7} ${hy + hh} ${cx} ${hy + hh + (look.beard === 'full' ? 14 : 6)} C${cx + hw * 0.7} ${hy + hh} ${cx + hw - 2} ${hy + 36} ${cx + hw - 2} ${hy + 18} L${cx + hw - 9} ${hy + 24} C${cx + hw - 14} ${hy + 40} ${cx + 18} ${hy + 46} ${cx} ${hy + 47} C${cx - 18} ${hy + 46} ${cx - hw + 14} ${hy + 40} ${cx - hw + 9} ${hy + 24}Z" fill="${beardFill}" stroke="${ink}" stroke-width="1.2" opacity="0.92"/>` +
    `<path d="M${cx - 15} ${hy + 37} Q${cx} ${hy + 29} ${cx + 15} ${hy + 37} Q${cx} ${hy + 34} ${cx - 15} ${hy + 37}Z" fill="${beardFill}" stroke="${ink}" stroke-width="0.8"/>` +
    `<path d="M${cx - hw + 8} ${hy + 30}l3 6M${cx - 20} ${hy + 50}l2 6M${cx + 18} ${hy + 50}l-2 6M${cx + hw - 8} ${hy + 30}l-3 6" stroke="${ink}" stroke-width="0.8" opacity="0.5"/>`;

  // the head turns around the neck; everything above the collar moves with it
  const headT = `rotate(${st.tilt} ${cx} 250) translate(0 ${st.drop})`;
  // grey or white hair (light and colourless) ages the face; fair hair does not
  const grey = (c: string) => { if (!/^#[0-9a-f]{6}$/i.test(c)) return false; const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return Math.max(...v) - Math.min(...v) < 40; };
  const old = look.hair === 'bald' || (lum(look.hairTone) > 0.45 && grey(look.hairTone));
  const geom = { cx, hy, hw, hh };
  const glasses: GlassStyle = look.glasses ? look.glassStyle : 'none';
  const face = faceSvg(id, stage, geom, {
    light: st.light, skin, hair: lum(hairFill) > 0.55 ? mix(hairFill, '#3A3026', 0.35) : hairFill, eyes: look.eyes, old, glasses, marks: look.marks,
    shade: st.shade, keySide: st.key === 'left' ? -1 : 0,
  });
  const tell = stage === 'breaking' && opts.crop !== 'face' ? tellSvg(look.tell || tellFor(id), geom, st.light, mix(skin, st.light, 0.15)) : '';
  // the shadow side of the face hatched in fine ink, deeper as the light turns against them (the painted ink-and-wash)
  const hx0 = st.key === 'left' ? cx + hw * 0.25 : cx - hw;
  const hy0 = st.key === 'bottom' ? hy - hh - 10 : st.key === 'top' ? hy + 18 : hy - hh;
  const hwid = st.key === 'left' ? hw * 0.8 : hw * 2, hhgt = st.key === 'left' ? hh * 2.2 : hh * 0.9;
  const headHatch = `<g clip-path="url(#${uid}-hd)"><g clip-path="url(#${uid}-hz)"><path d="${hatch(hx0, hy0, hwid, hhgt, 5, 60)}" stroke="${ink}" stroke-width="0.7" opacity="${n(0.08 + st.shade * 0.18)}"/></g></g>`;
  const hatchZone = `<clipPath id="${uid}-hz"><rect x="${n(hx0)}" y="${n(hy0)}" width="${n(hwid)}" height="${n(hhgt)}"/></clipPath>`;
  const headGroup = `<g transform="${headT}">${hoodBack}${hairBackEl}<path d="${neck}" fill="${shadowOf(skin, st.shade * 0.8)}" stroke="${ink}" stroke-width="1.6"/>${ears}<path d="${head}" fill="url(#${uid}-sk)" stroke="${ink}" stroke-width="2"/>${headHatch}${hairTopEl}${beard}${face}${hat}</g>`;
  // the shadow side of the coat hatched in ink, like the painted portraits' dry-brush shadows
  const hatchX = st.key === 'left' ? cx : 0;
  const hatchY = st.key === 'bottom' ? 250 : 300;
  const hatchSide = `<g clip-path="url(#${uid}-sh)"><path d="${hatch(hatchX, hatchY, W - hatchX, H - hatchY, 7, 120)}" stroke="${ink}" stroke-width="1.1" opacity="0.4"/></g>`;
  const figure = `${headGroup}<path d="${shoulders}" fill="url(#${uid}-cl)" stroke="${ink}" stroke-width="2.2"/>${quilt}${hatchSide}${collar}${pattern}${front}<g transform="${headT}">${tell}</g>`;
  // its shadow on the wall behind, thrown away from the light
  const castT = `translate(${st.cast[0]} ${st.cast[1]})`;
  const cast = `<g transform="${castT}" fill="#0E0B0C" opacity="${stage === 'breaking' ? 0.5 : 0.3}"><g transform="${headT}"><path d="${head}"/>${hairTop ? `<path d="${hairTop}"/>` : ''}</g><path d="${shoulders}"/></g>`;

  // the rim: the lit edge of the silhouette in the stage's light, kept to the lit side by a clip
  const clip = st.key === 'left'
    // only the outer band of the lit side, so the rim never crosses the face along the hairline
    ? `<clipPath id="${uid}-lit"><rect x="0" y="0" width="${n(cx - hw * 0.62)}" height="${H}"/><rect x="0" y="250" width="${cx - 6}" height="${H}"/></clipPath>`
    : st.key === 'bottom'
      ? `<clipPath id="${uid}-lit"><rect x="0" y="${hy + 10}" width="${W}" height="${H}"/></clipPath>`
      : `<clipPath id="${uid}-lit"><rect x="0" y="0" width="${W}" height="${crown + 16}"/><rect x="0" y="250" width="${W}" height="60"/></clipPath>`;
  const rimPaths = `<g transform="${headT}">${hairTop ? `<path d="${hairTop}"/>` : `<path d="${head}"/>`}</g><path d="${shoulders}"/>`;
  const rim = `<g clip-path="url(#${uid}-lit)" fill="none" stroke="${st.light}" stroke-linejoin="round" stroke-width="2.4" opacity="0.7">${rimPaths}</g>`;

  // light direction for the gradients
  const [x1, y1, x2, y2] = st.key === 'left' ? ['0', '0.3', '1', '0.5'] : st.key === 'top' ? ['0.5', '0', '0.5', '1'] : ['0.5', '1', '0.5', '0'];
  const grad = (gid: string, base: string, lit: number) =>
    `<linearGradient id="${uid}-${gid}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${litOf(base, lit)}"/><stop offset="0.45" stop-color="${base}"/><stop offset="1" stop-color="${shadowOf(base)}"/></linearGradient>`;
  const wall = mix(st.wall, tone, 0.22);
  const defs =
    grad('sk', skin, st.key === 'bottom' ? 0.16 : 0.2) +
    grad('cl', coat, 0.18) +
    `<linearGradient id="${uid}-hs" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${n(st.shade * 0.5)}"/></linearGradient>` +
    `<radialGradient id="${uid}-l" cx="${st.glowX}" cy="${st.glowY}" r="0.8"><stop offset="0" stop-color="${st.light}" stop-opacity="${st.glow}"/><stop offset="0.5" stop-color="${st.light}" stop-opacity="${n(st.glow * 0.3)}"/><stop offset="1" stop-color="${st.light}" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="${uid}-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.45"/></linearGradient>` +
    `<radialGradient id="${uid}-v" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${st.vig}"/></radialGradient>` +
    clip +
    `<clipPath id="${uid}-sh"><path d="${shoulders}"/></clipPath>` +
    `<clipPath id="${uid}-hd"><path d="${head}"/></clipPath>` + hatchZone +
    (hairTop ? `<clipPath id="${uid}-hc"><path d="${hairTop}"/></clipPath>` : '') +
    uClip(uDeep, uWide);

  // the wall: a wet wash with drips running down it (like the painted portraits' backgrounds), and the lamp
  const rw = rng(seed ^ 0x7a11);
  let drips = '';
  for (let i = 0; i < 9; i++) { const x = rw() * W; drips += `M${n(x)} ${n(rw() * 120)}v${n(120 + rw() * 200)}`; }
  const lampX = st.lamp === 'cold' ? cx : 70;
  const lampCol = st.lamp === 'off' ? '#2A2422' : st.lamp === 'cold' ? '#3A4248' : '#2C2620';
  const bulb = st.lamp === 'off' ? '' : `<ellipse cx="${lampX}" cy="${st.lamp === 'cold' ? 78 : 86}" rx="14" ry="5" fill="${st.lamp === 'cold' ? '#EAF4FA' : '#FFE2A8'}" opacity="${st.lamp === 'dim' ? 0.6 : 0.95}"/>`;
  const lampY = st.lamp === 'cold' ? 76 : 84;
  const lamp = `<path d="M${lampX} 0V${lampY - 22}" stroke="${ink}" stroke-width="1.6"/><path d="M${lampX - 8} ${lampY - 24}h16l18 ${22}h-52z" fill="${lampCol}" stroke="${ink}" stroke-width="1.6"/>${bulb}`;
  const body =
    `<rect width="${W}" height="${H}" fill="${wall}"/>` +
    washes(seed ^ 0x2f1, W, H, [mix(wall, '#9AAA8E', 0.35), mix(wall, '#000000', 0.35), mix(wall, st.light, 0.3), mix(wall, '#4E5F50', 0.5)], 7, 1.2) +
    `<path d="${drips}" stroke="${mix(wall, '#000000', 0.4)}" stroke-width="10" stroke-linecap="round" opacity="0.14"/>` +
    `<rect width="${W}" height="${H}" fill="url(#${uid}-l)"/>` +
    (opts.crop === 'face' ? '' : lamp) +
    cast +
    figure +
    rim +
    `<rect width="${W}" height="${H}" fill="url(#${uid}-d)"/>` +
    grain(seed, W, H, 160, 0.9) +
    `<rect width="${W}" height="${H}" fill="url(#${uid}-v)"/>`;

  // the visible window for the caller's box (the face kept at anchorY). W28-P: the sitter fills the frame like the
  // painted portraits (head and shoulders in a 240 × 320 window of the drawing, not the whole 300 × 400 with a wide
  // margin of wall), so the face reads at card size
  const FX = 30, FY = 54, FW = 240, FH = 320;
  let vx = FX, vy = FY, vw = FW, vh = FH;
  const aspect = opts.frame?.aspect ?? FW / FH;
  if (aspect > FW / FH) {
    vh = FW / aspect;
    vy = Math.max(FY, Math.min(FY + FH - vh, hy - (opts.frame?.anchorY ?? 0.45) * vh));
  } else if (aspect < FW / FH) {
    vw = FH * aspect;
    vx = cx - vw / 2;
  }
  const plateY = vy + vh - 44;
  const plate = opts.crop !== 'face' && opts.initials && vh > 240
    ? `<g><rect x="${cx - 40}" y="${n(plateY)}" width="80" height="24" rx="2" fill="#2A2014" stroke="${INK.brass}" stroke-width="1.4"/>` +
      `<rect x="${cx - 36}" y="${n(plateY + 4)}" width="72" height="16" fill="none" stroke="${INK.brass}" stroke-width="0.6" opacity="0.6"/>` +
      `<text x="${cx}" y="${n(plateY + 17)}" text-anchor="middle" font-family="${FONT.mono}" font-size="12" letter-spacing="3" fill="${INK.brassHi}">${esc(opts.initials.slice(0, 3).toUpperCase())}</text></g>`
    : '';
  if (opts.crop === 'face') {
    // the face crop follows the head down when it sinks, so a bowed head still fills the circle
    const fy = hy - 104 + st.drop * 0.6;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n(cx - 98)} ${n(fy)} 196 196" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n(vx)} ${n(vy)} ${n(vw)} ${n(vh)}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}${plate}</svg>`;
}
