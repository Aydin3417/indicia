// W20-A: an ink silhouette bust for someone without a painted portrait. Head and shoulders in near-black ink
// against their portrait tone, a lamp rim on the lit side, cut by build / hair / hat / collar (seeded per person,
// overridable in config.ts). The composure stage moves the head and the light, so the interview's expression
// cross-fade still reads: composed upright and warm, breaking bowed under a red, low light.
import type { Composure } from '../../../shared/api';
import { bustLook } from './config';
import { FONT, INK, esc, grain, hash, n } from './svg';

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
      hairBack = `<circle cx="${cx + 8}" cy="${crown - 6}" r="22" fill="${ink}"/>`;
      hairTop = `M${cx - hw - 3} ${hy} C${cx - hw - 6} ${crown - 14} ${cx + hw + 6} ${crown - 14} ${cx + hw + 3} ${hy} C${cx + hw - 6} ${hy - 30} ${cx - hw + 6} ${hy - 30} ${cx - hw - 3} ${hy}Z`;
      break;
    case 'bald':
      break;
  }
  const hairBackEl = hairBack.startsWith('<') ? hairBack : hairBack ? `<path d="${hairBack}" fill="${ink}"/>` : '';
  const hairTopEl = hairTop ? `<path d="${hairTop}" fill="${ink}"/>` : '';

  let hat = '';
  if (look.hat === 'fedora') {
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

  const glasses = look.glasses
    ? `<g fill="none" stroke="${st.light}" stroke-width="1.6" opacity="0.75"><ellipse cx="${cx - 18}" cy="${hy + 4}" rx="13" ry="10"/><ellipse cx="${cx + 18}" cy="${hy + 4}" rx="13" ry="10"/><path d="M${cx - 5} ${hy + 3} q5 -4 10 0"/></g>` +
      `<path d="M${cx - 26} ${hy - 1} q4 -4 9 -4" stroke="#FFF5DC" stroke-width="1.6" opacity="0.6" fill="none"/>`
    : '';

  // the head turns around the neck; everything above the collar moves with it
  const headT = `rotate(${st.tilt} ${cx} 250) translate(0 ${st.drop})`;
  const headGroup = `<g transform="${headT}">${hairBackEl}<path d="${neck}" fill="url(#${uid}-sk)"/>${ears}<path d="${head}" fill="url(#${uid}-sk)"/>${hairTopEl}${hat}${glasses}</g>`;
  const figure = `${headGroup}<path d="${shoulders}" fill="url(#${uid}-cl)"/>${collar}`;

  // the rim: the same silhouette stroked in the stage's light, kept to the lit side by a clip
  const lit = st.lightX < 0.4 ? 'left' : 'top';
  const clip = lit === 'left'
    ? `<clipPath id="${uid}-lit"><rect x="0" y="0" width="${cx - 6}" height="${H}"/></clipPath>`
    : st.lightY > 0.5
      ? `<clipPath id="${uid}-lit"><rect x="0" y="${hy + 10}" width="${W}" height="${H}"/></clipPath>`
      : `<clipPath id="${uid}-lit"><rect x="0" y="0" width="${W}" height="${hy - 8}"/></clipPath>`;
  const rim = `<g clip-path="url(#${uid}-lit)" fill="none" stroke="${st.light}" stroke-width="2.4" opacity="0.7"><g transform="${headT}"><path d="${head}"/>${hairTop ? `<path d="${hairTop}"/>` : ''}</g><path d="${shoulders}"/></g>`;

  const lx = st.lightX < 0.4 ? ['0', '1'] : ['0.5', '0.5'];
  const ly = st.lightX < 0.4 ? ['0.2', '0.4'] : st.lightY > 0.5 ? ['1', '0'] : ['0', '1'];
  const defs =
    `<linearGradient id="${uid}-sk" x1="${lx[0]}" y1="${ly[0]}" x2="${lx[1]}" y2="${ly[1]}"><stop offset="0" stop-color="${mix('#1C1A18', st.light, 0.2)}"/><stop offset="0.4" stop-color="${mix('#151412', st.light, 0.05)}"/><stop offset="0.75" stop-color="${ink}"/></linearGradient>` +
    `<linearGradient id="${uid}-cl" x1="${lx[0]}" y1="${ly[0]}" x2="${lx[1]}" y2="${ly[1]}"><stop offset="0" stop-color="#22201D"/><stop offset="0.45" stop-color="#121211"/><stop offset="1" stop-color="${ink}"/></linearGradient>` +
    `<radialGradient id="${uid}-l" cx="${st.lightX}" cy="${st.lightY}" r="0.85"><stop offset="0" stop-color="${st.light}" stop-opacity="${st.glow}"/><stop offset="0.55" stop-color="${st.light}" stop-opacity="${(st.glow * 0.25).toFixed(2)}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="${uid}-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></linearGradient>` +
    `<radialGradient id="${uid}-v" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.7"/></radialGradient>` +
    clip;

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
    `<rect width="${W}" height="${H}" fill="#000" opacity="${(0.25 + st.cold).toFixed(2)}"/>` +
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
