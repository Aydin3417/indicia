// W20-A: an ink silhouette bust for someone without a painted portrait. Head and shoulders in near-black ink
// against their portrait tone, a lamp rim on the lit side, cut by build / hair / hat / collar (seeded per person,
// overridable in config.ts). The composure stage moves the head and the light, so the interview's expression
// cross-fade still reads: composed upright and warm, breaking bowed under a red, low light.
import type { Composure } from '../../../shared/api';
import { bustLook } from './config';
import { FONT, INK, esc, grain, hash, hatch, n } from './svg';
import { faceSvg, tellFor, tellSvg, washes } from './face';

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

const STAGE: Record<Composure, { tilt: number; drop: number; light: string; lightX: number; lightY: number; glow: number; cold: number }> = {
  composed: { tilt: 0, drop: 0, light: INK.lamp, lightX: 0.28, lightY: 0.22, glow: 0.4, cold: 0 },
  uneasy: { tilt: -3, drop: 2, light: '#D9A066', lightX: 0.26, lightY: 0.3, glow: 0.33, cold: 0.08 },
  strained: { tilt: 4, drop: 6, light: '#C9D2D6', lightX: 0.5, lightY: 0.05, glow: 0.3, cold: 0.18 },
  breaking: { tilt: -8, drop: 16, light: '#C66E73', lightX: 0.5, lightY: 0.95, glow: 0.38, cold: 0.3 },
};

/** Relative lightness 0..1 of a #rrggbb colour ('' = 0). */
function lum(c: string): number {
  if (!/^#[0-9a-f]{6}$/i.test(c)) return 0;
  const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
  return 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2];
}

/** Mix two #rrggbb colours (t = share of b). */
function mix(a: string, b: string, t: number): string {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) * (1 - t) + p(b, i) * t).toString(16).padStart(2, '0')).join('');
}

export function bustSvg(id: string, opts: BustOpts = {}): string {
  const look = bustLook(id);
  const st = STAGE[opts.stage ?? 'composed'];
  const seed = hash(`bust:${id}`);
  const uid = `b${(seed % 99991).toString(36)}${(opts.stage ?? 'composed')[0]}${opts.crop === 'face' ? 'f' : ''}`;
  const tone = /^#[0-9a-f]{6}$/i.test(opts.tone ?? '') ? opts.tone! : '#3A3E42';
  const ink = '#0A0A0B';
  const W = 300;
  const H = 400;
  const cx = 150;
  const sw = look.build === 'slim' ? 98 : look.build === 'broad' ? 132 : 114; // half shoulder width
  const hw = look.build === 'broad' ? 50 : look.build === 'slim' ? 43 : 46; // half head width
  const hy = 172; // head centre
  const hh = 60; // half head height

  // shoulders and chest
  const shoulders = `M${cx - sw - 30} ${H} C${cx - sw - 24} ${H - 70} ${cx - sw + 4} 300 ${cx - sw + 36} 290 C${cx - 60} 278 ${cx - 30} 268 ${cx - 22} 252 L${cx + 22} 252 C${cx + 30} 268 ${cx + 60} 278 ${cx + sw - 36} 290 C${cx + sw - 4} 300 ${cx + sw + 24} ${H - 70} ${cx + sw + 30} ${H}Z`;
  const neck = `M${cx - 21} 200 L${cx - 22} 262 Q${cx} 274 ${cx + 22} 262 L${cx + 21} 200Z`;
  // the head: a skull ellipse with a jaw that narrows to the chin
  const head = `M${cx - hw} ${hy - 6} C${cx - hw} ${hy - hh - 6} ${cx + hw} ${hy - hh - 6} ${cx + hw} ${hy - 6} C${cx + hw} ${hy + 24} ${cx + hw * 0.7} ${hy + hh - 4} ${cx} ${hy + hh + 4} C${cx - hw * 0.7} ${hy + hh - 4} ${cx - hw} ${hy + 24} ${cx - hw} ${hy - 6}Z`;
  const ears = `<ellipse cx="${cx - hw - 2}" cy="${hy + 4}" rx="7" ry="13" fill="${ink}"/><ellipse cx="${cx + hw + 2}" cy="${hy + 4}" rx="7" ry="13" fill="${ink}"/>`;

  let hairBack = '';
  let hairTop = '';
  let front = ''; // W24: drawn over the shoulders and collar (a plait, hood strings, binoculars)
  const hairFill = look.hairTone || ink;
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
      hairBack = `<circle cx="${cx + 8}" cy="${crown - 6}" r="22" fill="${hairFill}"/>`;
      hairTop = `M${cx - hw - 3} ${hy} C${cx - hw - 6} ${crown - 14} ${cx + hw + 6} ${crown - 14} ${cx + hw + 3} ${hy} C${cx + hw - 6} ${hy - 30} ${cx - hw + 6} ${hy - 30} ${cx - hw - 3} ${hy}Z`;
      break;
    case 'pixie':
      // W24: short hair with a soft fringe swept across the brow and the sides to the ear (an older woman's own cut)
      hairTop = `M${cx - hw - 6} ${hy + 18} C${cx - hw - 12} ${crown - 20} ${cx + hw + 12} ${crown - 20} ${cx + hw + 6} ${hy + 18} L${cx + hw - 3} ${hy + 16} C${cx + hw - 3} ${hy - 6} ${cx + hw - 10} ${hy - 22} ${cx + 18} ${hy - 26} C${cx} ${hy - 14} ${cx - 24} ${hy - 10} ${cx - hw + 3} ${hy - 4} L${cx - hw + 3} ${hy + 16}Z`;
      break;
    case 'plait': {
      // W24: hair drawn back close to the head, and one thick braid brought forward over the right shoulder
      hairTop = `M${cx - hw - 4} ${hy + 4} C${cx - hw - 8} ${crown - 18} ${cx + hw + 8} ${crown - 18} ${cx + hw + 4} ${hy + 4} C${cx + hw - 4} ${hy - 32} ${cx - hw + 4} ${hy - 32} ${cx - hw - 4} ${hy + 4}Z`;
      let braid = '';
      for (let i = 0; i < 7; i++) {
        const t = i / 6;
        const bx = cx + hw + 4 + Math.sin(t * 2.2) * 14;
        const by = hy + 34 + t * 118;
        const r = 11 - t * 3.5;
        braid += `<ellipse cx="${n(bx + (i % 2 ? 3 : -3))}" cy="${n(by)}" rx="${n(r)}" ry="${n(r * 1.25)}" fill="${hairFill}" stroke="${ink}" stroke-width="1.2"/>`;
      }
      front += braid + `<path d="M${n(cx + hw + 16)} ${n(hy + 158)} l3 12 l-6 0z" fill="${hairFill}"/>`;
      break;
    }
    case 'ponytail': {
      // W24-N: hair scraped back flat (no fringe, the brow bare) into a short tail that shows past the right ear
      hairTop = `M${cx - hw - 3} ${hy - 2} C${cx - hw - 6} ${crown - 14} ${cx + hw + 6} ${crown - 14} ${cx + hw + 3} ${hy - 2} C${cx + hw - 2} ${hy - 26} ${cx + 14} ${hy - 40} ${cx} ${hy - 40} C${cx - 14} ${hy - 40} ${cx - hw + 2} ${hy - 26} ${cx - hw - 3} ${hy - 2}Z`;
      hairBack = `M${cx + hw - 6} ${hy - 30} C${cx + hw + 26} ${hy - 34} ${cx + hw + 30} ${hy + 6} ${cx + hw + 22} ${hy + 44} C${cx + hw + 18} ${hy + 20} ${cx + hw + 8} ${hy - 4} ${cx + hw - 10} ${hy - 12}Z`;
      break;
    }
    case 'bald':
      break;
  }
  const hairBackEl = hairBack.startsWith('<') ? hairBack : hairBack ? `<path d="${hairBack}" fill="${hairFill}"/>` : '';
  const hairTopEl = hairTop ? `<path d="${hairTop}" fill="${hairFill}"/>` : '';

  let hat = '';
  let hoodBack = '';
  if (look.hat === 'beanie') {
    // W24: a knitted watch cap pulled down to the ears, with a turned-up cuff
    hat =
      `<path d="M${cx - hw - 5} ${hy - 14} C${cx - hw - 9} ${crown - 30} ${cx + hw + 9} ${crown - 30} ${cx + hw + 5} ${hy - 14}Z" fill="#161718"/>` +
      `<path d="M${cx - hw - 7} ${hy - 30} Q${cx} ${hy - 40} ${cx + hw + 7} ${hy - 30} L${cx + hw + 6} ${hy - 12} Q${cx} ${hy - 20} ${cx - hw - 6} ${hy - 12}Z" fill="#1E1F20" stroke="#2B2A28" stroke-width="1.5"/>` +
      Array.from({ length: 9 }, (_, i) => `<path d="M${n(cx - hw + 2 + i * hw * 0.24)} ${n(hy - 34 + Math.abs(i - 4) * 0.8)} v16" stroke="#2B2A28" stroke-width="1" opacity="0.8"/>`).join('');
  } else if (look.hat === 'hood') {
    // W24: a raised rain hood framing the face, the toggle strings hanging in front
    hoodBack = `<path d="M${cx - hw - 20} 262 C${cx - hw - 30} ${hy + 30} ${cx - hw - 30} ${crown - 34} ${cx} ${crown - 34} C${cx + hw + 30} ${crown - 34} ${cx + hw + 30} ${hy + 30} ${cx + hw + 20} 262Z" fill="#1A201C"/>`;
    hat = `<path d="M${cx - hw - 6} ${hy + 46} C${cx - hw - 16} ${hy - 20} ${cx - hw + 2} ${crown - 20} ${cx} ${crown - 20} C${cx + hw - 2} ${crown - 20} ${cx + hw + 16} ${hy - 20} ${cx + hw + 6} ${hy + 46}" fill="none" stroke="#222A24" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M${cx - hw - 6} ${hy + 46} C${cx - hw - 16} ${hy - 20} ${cx - hw + 2} ${crown - 20} ${cx} ${crown - 20}" fill="none" stroke="${st.light}" stroke-width="1.4" opacity="0.35"/>`;
    front += `<path d="M${cx - 16} 252 L${cx - 20} 318 M${cx + 16} 252 L${cx + 14} 312" stroke="#8C877C" stroke-width="1.8" opacity="0.8"/>` +
      `<rect x="${cx - 24}" y="316" width="8" height="12" rx="3" fill="#2A2B2C"/><rect x="${cx + 10}" y="310" width="8" height="12" rx="3" fill="#2A2B2C"/>`;
  } else if (look.hat === 'fedora') {
    hat =
      `<ellipse cx="${cx}" cy="${crown + 26}" rx="${hw + 44}" ry="13" fill="${ink}"/>` +
      `<path d="M${cx - hw - 4} ${crown + 26} C${cx - hw} ${crown - 34} ${cx - 12} ${crown - 30} ${cx} ${crown - 22} C${cx + 12} ${crown - 30} ${cx + hw} ${crown - 34} ${cx + hw + 4} ${crown + 26}Z" fill="${ink}"/>` +
      `<path d="M${cx - hw - 3} ${crown + 14} Q${cx} ${crown + 20} ${cx + hw + 3} ${crown + 14}" stroke="#2A2620" stroke-width="7" fill="none"/>`;
  } else if (look.hat === 'cap') {
    hat =
      `<path d="M${cx - hw - 6} ${crown + 24} C${cx - hw - 8} ${crown - 18} ${cx + hw + 14} ${crown - 20} ${cx + hw + 8} ${crown + 22}Z" fill="${ink}"/>` +
      `<path d="M${cx - hw - 12} ${crown + 24} Q${cx - 30} ${crown + 40} ${cx + 4} ${crown + 26}Z" fill="${ink}"/>`;
  }

  let collar = '';
  const lap = '#2B2A28';
  if (look.collar === 'suit') {
    collar =
      `<path d="M${cx - 24} 256 L${cx} 330 L${cx + 24} 256 Q${cx} 268 ${cx - 24} 256Z" fill="#6E685C" opacity="0.55"/>` +
      `<path d="M${cx - 5} 272 L${cx + 5} 272 L${cx + 8} 340 L${cx} 352 L${cx - 8} 340Z" fill="${ink}"/>` +
      `<path d="M${cx - 26} 254 L${cx - 52} 300 L${cx - 2} 360 M${cx + 26} 254 L${cx + 52} 300 L${cx + 2} 360" stroke="${lap}" stroke-width="3" fill="none"/>`;
  } else if (look.collar === 'coat') {
    collar =
      `<path d="M${cx - 30} 246 L${cx - 62} 292 L${cx - 18} 330 L${cx - 6} 270Z M${cx + 30} 246 L${cx + 62} 292 L${cx + 18} 330 L${cx + 6} 270Z" fill="#141416" stroke="${lap}" stroke-width="2.5"/>`;
  } else if (look.collar === 'turtleneck') {
    collar = `<path d="M${cx - 27} 236 Q${cx} 246 ${cx + 27} 236 L${cx + 29} 270 Q${cx} 282 ${cx - 29} 270Z" fill="#121213" stroke="${lap}" stroke-width="2"/>` +
      `<path d="M${cx - 26} 248 Q${cx} 258 ${cx + 26} 248 M${cx - 27} 258 Q${cx} 268 ${cx + 27} 258" stroke="${lap}" stroke-width="1.5" fill="none"/>`;
  } else {
    collar = `<path d="M${cx - 23} 254 L${cx - 30} 280 L${cx - 4} 266Z M${cx + 23} 254 L${cx + 30} 280 L${cx + 4} 266Z" fill="#6E685C" opacity="0.6"/>`;
  }

  if (look.extra === 'binoculars') {
    // W24: field binoculars on their strap, resting on the chest
    front +=
      `<path d="M${cx - 26} 254 L${cx - 30} 300 M${cx + 26} 254 L${cx + 30} 300" stroke="#2B2A28" stroke-width="3" fill="none"/>` +
      `<rect x="${cx - 36}" y="298" width="28" height="40" rx="7" fill="#1C1D1E" stroke="${st.light}" stroke-opacity="0.45" stroke-width="1.6"/>` +
      `<rect x="${cx + 8}" y="298" width="28" height="40" rx="7" fill="#1C1D1E" stroke="${st.light}" stroke-opacity="0.45" stroke-width="1.6"/>` +
      `<rect x="${cx - 9}" y="306" width="18" height="10" rx="2" fill="#101112"/>` +
      `<ellipse cx="${cx - 22}" cy="336" rx="11" ry="3.5" fill="${st.light}" opacity="0.18"/><ellipse cx="${cx + 22}" cy="336" rx="11" ry="3.5" fill="${st.light}" opacity="0.18"/>` +
      `<path d="M${cx - 33} 304 v28 M${cx + 11} 304 v28" stroke="${st.light}" stroke-width="1.4" opacity="0.4"/>`;
  }

  if (look.extra === 'lens') {
    // W24-N: a brass hand lens hanging on a thin green cord
    front +=
      `<path d="M${cx - 22} 252 Q${cx - 10} 300 ${cx + 2} 318 M${cx + 22} 252 Q${cx + 14} 296 ${cx + 6} 318" stroke="#4E6A52" stroke-width="1.8" fill="none" opacity="0.9"/>` +
      `<circle cx="${cx + 4}" cy="330" r="12" fill="#151617" stroke="${INK.brass}" stroke-width="3"/>` +
      `<path d="M${cx - 2} 324 a8 8 0 0 1 8 -3" stroke="${st.light}" stroke-width="1.4" fill="none" opacity="0.6"/>`;
  } else if (look.extra === 'camera') {
    // W24-N: a camera strap across the chest, the camera's top just in the frame at the foot
    front +=
      `<path d="M${cx - sw + 30} 286 L${cx + sw - 54} ${H}" stroke="#1E1F20" stroke-width="9" fill="none"/>` +
      `<path d="M${cx - sw + 30} 282 L${cx + sw - 54} ${H - 4}" stroke="${st.light}" stroke-width="1" opacity="0.35" fill="none"/>`;
  }

  // W24-N: a beard over the jaw (with a moustache), in its own colour when set
  const beardFill = look.beardTone || look.hairTone || '#1A1918';
  const beard = look.beard === 'none' ? '' :
    // the jaw from below the cheekbones to the chin, open round the mouth; a moustache over it
    `<path d="M${cx - hw + 2} ${hy + 18} C${cx - hw + 2} ${hy + 36} ${cx - hw * 0.7} ${hy + hh} ${cx} ${hy + hh + (look.beard === 'full' ? 14 : 6)} C${cx + hw * 0.7} ${hy + hh} ${cx + hw - 2} ${hy + 36} ${cx + hw - 2} ${hy + 18} L${cx + hw - 9} ${hy + 24} C${cx + hw - 14} ${hy + 40} ${cx + 18} ${hy + 46} ${cx} ${hy + 47} C${cx - 18} ${hy + 46} ${cx - hw + 14} ${hy + 40} ${cx - hw + 9} ${hy + 24}Z" fill="${beardFill}" opacity="0.62"/>` +
    `<path d="M${cx - 15} ${hy + 37} Q${cx} ${hy + 29} ${cx + 15} ${hy + 37} Q${cx} ${hy + 34} ${cx - 15} ${hy + 37}Z" fill="${beardFill}" opacity="0.7"/>` +
    `<path d="M${cx - hw + 4} ${hy + 28} C${cx - hw + 6} ${hy + 46} ${cx - 24} ${hy + hh} ${cx - 6} ${hy + hh + 4}" stroke="${st.light}" stroke-width="1.2" fill="none" opacity="0.35"/>`;

  const glasses = look.glasses
    ? `<g fill="none" stroke="${st.light}" stroke-width="1.6" opacity="0.75"><ellipse cx="${cx - 18}" cy="${hy + 4}" rx="13" ry="10"/><ellipse cx="${cx + 18}" cy="${hy + 4}" rx="13" ry="10"/><path d="M${cx - 5} ${hy + 3} q5 -4 10 0"/></g>` +
      `<path d="M${cx - 26} ${hy - 1} q4 -4 9 -4" stroke="#FFF5DC" stroke-width="1.6" opacity="0.6" fill="none"/>`
    : '';

  // the head turns around the neck; everything above the collar moves with it
  const headT = `rotate(${st.tilt} ${cx} 250) translate(0 ${st.drop})`;
  // W27-E: a minimal drawn face (brows, lids, nose, mouth in the lamp's light) that changes with the stage, and on
  // breaking the person's tell gesture: one hand raised into the frame
  const stage = opts.stage ?? 'composed';
  const old = look.hair === 'bald' || lum(look.hairTone) > 0.55;
  const geom = { cx, hy, hw, hh };
  const face = faceSvg(id, stage, geom, st.light, old, look.glasses);
  const tell = stage === 'breaking' && opts.crop !== 'face' ? tellSvg(look.tell || tellFor(id), geom, st.light, mix('#2A221B', st.light, 0.12)) : '';
  const headGroup = `<g transform="${headT}">${hoodBack}${hairBackEl}<path d="${neck}" fill="url(#${uid}-sk)"/>${ears}<path d="${head}" fill="url(#${uid}-sk)"/>${hairTopEl}${beard}${face}${hat}${glasses}</g>`;
  // the shadow side of the coat hatched in ink, like the painted portraits' dry-brush shadows
  const hatchSide = `<g clip-path="url(#${uid}-sh)"><path d="${hatch(cx, 250, W - cx, H - 250, 7, 120)}" stroke="#000" stroke-width="1.1" opacity="0.45"/></g>`;
  const figure = `${headGroup}<path d="${shoulders}" fill="url(#${uid}-cl)"/>${hatchSide}${collar}${front}<g transform="${headT}">${tell}</g>`;

  // the rim: the same silhouette stroked in the stage's light, kept to the lit side by a clip
  const lit = st.lightX < 0.4 ? 'left' : 'top';
  const clip = lit === 'left'
    ? `<clipPath id="${uid}-lit"><rect x="0" y="0" width="${cx - 6}" height="${H}"/></clipPath>`
    : st.lightY > 0.5
      ? `<clipPath id="${uid}-lit"><rect x="0" y="${hy + 10}" width="${W}" height="${H}"/></clipPath>`
      : `<clipPath id="${uid}-lit"><rect x="0" y="0" width="${W}" height="${hy - 8}"/></clipPath>`;
  // W24-N: lit from above, the head's own outline under the hair drew a second arc (read as headphones); the hair's only
  const rimPaths = `<g transform="${headT}">${lit === 'top' && hairTop ? '' : `<path d="${head}"/>`}${hairTop ? `<path d="${hairTop}"/>` : ''}</g><path d="${shoulders}"/>`;
  const rim = `<g clip-path="url(#${uid}-lit)" fill="none" stroke="${st.light}" stroke-linejoin="round"><g stroke-width="2.4" opacity="0.62">${rimPaths}</g>` +
    `<g stroke-width="1" opacity="0.4" transform="translate(-1.6 0.9)">${rimPaths}</g></g>`;

  const lx = st.lightX < 0.4 ? ['0', '1'] : ['0.5', '0.5'];
  const ly = st.lightX < 0.4 ? ['0.2', '0.4'] : st.lightY > 0.5 ? ['1', '0'] : ['0', '1'];
  const defs =
    `<linearGradient id="${uid}-sk" x1="${lx[0]}" y1="${ly[0]}" x2="${lx[1]}" y2="${ly[1]}"><stop offset="0" stop-color="${mix('#3A3027', st.light, 0.26)}"/><stop offset="0.45" stop-color="${mix('#221D18', st.light, 0.07)}"/><stop offset="0.85" stop-color="${ink}"/></linearGradient>` +
    `<linearGradient id="${uid}-cl" x1="${lx[0]}" y1="${ly[0]}" x2="${lx[1]}" y2="${ly[1]}"><stop offset="0" stop-color="#22201D"/><stop offset="0.45" stop-color="#121211"/><stop offset="1" stop-color="${ink}"/></linearGradient>` +
    `<radialGradient id="${uid}-l" cx="${st.lightX}" cy="${st.lightY}" r="0.85"><stop offset="0" stop-color="${st.light}" stop-opacity="${st.glow}"/><stop offset="0.55" stop-color="${st.light}" stop-opacity="${(st.glow * 0.25).toFixed(2)}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="${uid}-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></linearGradient>` +
    `<radialGradient id="${uid}-v" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.7"/></radialGradient>` +
    clip +
    `<clipPath id="${uid}-sh"><path d="${shoulders}"/></clipPath>`;

  // the visible window of the 300 × 400 drawing for the caller's box (the face kept at anchorY)
  let vx = 0, vy = 0, vw = W, vh = H;
  const aspect = opts.frame?.aspect ?? W / H;
  if (aspect > W / H) {
    vh = W / aspect;
    vy = Math.max(0, Math.min(H - vh, hy - (opts.frame?.anchorY ?? 0.45) * vh));
  } else if (aspect < W / H) {
    vw = H * aspect;
    vx = cx - vw / 2;
  }
  const plateY = vy + vh - 44;
  const plate = opts.crop !== 'face' && opts.initials && vh > 300
    ? `<g><rect x="${cx - 40}" y="${n(plateY)}" width="80" height="24" rx="2" fill="#2A2014" stroke="${INK.brass}" stroke-width="1.4"/>` +
      `<rect x="${cx - 36}" y="${n(plateY + 4)}" width="72" height="16" fill="none" stroke="${INK.brass}" stroke-width="0.6" opacity="0.6"/>` +
      `<text x="${cx}" y="${n(plateY + 17)}" text-anchor="middle" font-family="${FONT.mono}" font-size="12" letter-spacing="3" fill="${INK.brassHi}">${esc(opts.initials.slice(0, 3).toUpperCase())}</text></g>`
    : '';

  const body =
    `<rect width="${W}" height="${H}" fill="${tone}"/>` +
    washes(seed ^ 0x2f1, W, H, ['#6E8270', '#1E2124', mix(tone, '#C9B48A', 0.25), '#4E5F50'], 6, 1) +
    `<rect width="${W}" height="${H}" fill="#000" opacity="${(0.22 + st.cold).toFixed(2)}"/>` +
    `<rect width="${W}" height="${H}" fill="url(#${uid}-l)"/>` +
    figure +
    rim +
    `<rect width="${W}" height="${H}" fill="url(#${uid}-d)"/>` +
    grain(seed, W, H, 160, 0.9) +
    `<rect width="${W}" height="${H}" fill="url(#${uid}-v)"/>` +
    plate;
  if (opts.crop === 'face') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n(cx - 98)} ${n(hy - 104)} 196 196" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n(vx)} ${n(vy)} ${n(vw)} ${n(vh)}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
}
