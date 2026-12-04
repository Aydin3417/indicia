// W27-E / W28-P: the drawn face for the ink-and-wash busts (bust.ts), and the watercolour washes shared by the drawn
// art. W28-P turned the face from light strokes on a black silhouette into a lit face in ink and wash, like the painted
// portraits beside it: skin in the lamp's light with its shadow side, whites of the eyes and a coloured iris, brows in
// the person's hair colour, lips, and the marks that make them who they are (freckles, stubble, laugh lines, a nose
// ring, a hoop, a pencil behind the ear, spectacles of their own kind). Each person's proportions come from their id.
// The four composure stages read on the face and must survive a 56 px circle: composed level and still, eyes on you;
// uneasy, the eyes sliding away, the brows lifting inward, the lips pressed; strained, the brows knit hard, the lids
// narrowed, dark under the eyes, sweat; breaking, the brows up, the eyes wide and wet, the mouth open, a tear, and the
// person's tell (ART_BIBLE §6: one per person) as a hand raised into the frame.
import type { Composure } from '../../../shared/api';
import type { Mark } from './config';
import { hash, n, o2, rng } from './svg';

export type Tell = 'brow' | 'hair' | 'mouth' | 'neck' | 'ear';
export type GlassStyle = 'none' | 'round' | 'rimless' | 'half' | 'up';

export interface FaceGeom { cx: number; hy: number; hw: number; hh: number }

export interface FaceStyle {
  /** the stage's key light */
  light: string;
  skin: string;
  /** brows (the hair's colour; ink when the hair is ink) */
  hair: string;
  eyes: string;
  old: boolean;
  glasses: GlassStyle;
  marks: readonly Mark[];
  /** 0..1, how deep the shadow side is */
  shade: number;
  /** where the key light comes from: -1 the viewer's left, 0 above / below */
  keySide: -1 | 0;
}

export const FACE_INK = '#21170F';

interface Proportions { eye: number; brow: number; browW: number; nose: number; mouth: number; lip: number; tilt: number; narrow: number }

export function proportions(id: string): Proportions {
  const r = rng(hash(`face:${id}`));
  return {
    eye: 0.36 + r() * 0.08, // half the distance between the eyes, as a share of the head's half width
    brow: 1.8 + r() * 1.6, // stroke weight
    browW: 12 + r() * 4,
    nose: 18 + r() * 8,
    mouth: 13 + r() * 7,
    lip: r(),
    tilt: (r() - 0.5) * 3, // the asymmetry: one brow sits higher
    narrow: r(),
  };
}

const STAGE_FACE: Record<Composure, { browIn: number; browOut: number; open: number; lookX: number; lookY: number; mouthOpen: number; corner: number; sweat: number; tear: boolean; crease: number; under: number }> = {
  // browIn / browOut: how far the inner / outer end of each brow sits above its rest line (negative = drawn down)
  composed: { browIn: 0, browOut: 0.5, open: 4.4, lookX: 0, lookY: 0, mouthOpen: 0, corner: -0.6, sweat: 0, tear: false, crease: 0, under: 0 },
  uneasy: { browIn: 3.4, browOut: -1, open: 4.2, lookX: 3.4, lookY: 0.8, mouthOpen: 0, corner: 1.4, sweat: 0, tear: false, crease: 1, under: 0.25 },
  strained: { browIn: -4.6, browOut: 1.6, open: 2.3, lookX: -1.2, lookY: 0, mouthOpen: 0, corner: 2.6, sweat: 2, tear: false, crease: 2, under: 0.55 },
  breaking: { browIn: 6, browOut: -2.6, open: 6, lookX: 2.2, lookY: -1.2, mouthOpen: 7, corner: 3.6, sweat: 3, tear: true, crease: 3, under: 0.7 },
};

/** Mix two #rrggbb colours (t = share of b). */
export function mix(a: string, b: string, t: number): string {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) * (1 - t) + p(b, i) * t).toString(16).padStart(2, '0')).join('');
}

/** The face, drawn in the head's own frame (it turns with the head). */
export function faceSvg(id: string, stage: Composure, g: FaceGeom, f: FaceStyle): string {
  const p = proportions(id);
  const s = STAGE_FACE[stage];
  const { cx, hy, hw } = g;
  const ex = hw * p.eye;
  const ey = hy + 2;
  const ink = FACE_INK;
  const dusk = mix(f.skin, '#2A1E26', 0.55);
  const has = (m: Mark) => f.marks.includes(m);
  const out: string[] = [];
  // the sockets under the brow ridge, deeper the worse it gets, and the bags beneath
  out.push(`<ellipse cx="${n(cx - ex)}" cy="${n(ey - 1)}" rx="11" ry="7.5" fill="${dusk}" opacity="${o2(0.22 + f.shade * 0.25)}"/><ellipse cx="${n(cx + ex)}" cy="${n(ey - 1)}" rx="11" ry="7.5" fill="${dusk}" opacity="${o2(0.22 + f.shade * 0.25)}"/>`);
  if (s.under > 0) out.push(`<path d="M${n(cx - ex - 8)} ${n(ey + 4)}q8 ${n(4 + s.under * 5)} 16 0M${n(cx + ex - 8)} ${n(ey + 4)}q8 ${n(4 + s.under * 5)} 16 0" stroke="${has('redeyes') ? '#9A4E52' : dusk}" stroke-width="${n(2 + s.under * 2.4)}" fill="none" opacity="${o2(0.3 + s.under * 0.4)}"/>`);
  // the shadow side of the face: under the cheekbone and down the jaw
  const sx = f.keySide === -1 ? 1 : 0;
  if (sx) out.push(`<path d="M${n(cx + hw - 4)} ${n(hy - 6)}C${n(cx + hw - 2)} ${n(hy + 30)} ${n(cx + hw * 0.6)} ${n(hy + 52)} ${n(cx + 6)} ${n(hy + 62)}C${n(cx + hw * 0.45)} ${n(hy + 40)} ${n(cx + hw * 0.55)} ${n(hy + 14)} ${n(cx + hw - 4)} ${n(hy - 6)}Z" fill="${dusk}" opacity="${o2(0.28 + f.shade * 0.3)}"/>`);
  const sclera = has('redeyes') || stage === 'breaking' ? '#EFD9CF' : '#EEE7D8';
  for (const side of [-1, 1]) {
    const x = cx + side * ex;
    const h = s.open;
    // the eye: white, iris, pupil, a catchlight (wet and bigger when breaking)
    const almond = `M${n(x - 7.5)} ${n(ey)}Q${n(x)} ${n(ey - h - 1.2)} ${n(x + 7.5)} ${n(ey)}Q${n(x)} ${n(ey + h * 0.75)} ${n(x - 7.5)} ${n(ey)}Z`;
    out.push(`<path d="${almond}" fill="${sclera}"/>`);
    const ir = Math.min(3.4, 1.2 + h * 0.5);
    const ix = x + s.lookX, iy = ey - h * 0.15 + s.lookY;
    out.push(`<circle cx="${n(ix)}" cy="${n(iy)}" r="${n(ir)}" fill="${f.eyes}"/><circle cx="${n(ix)}" cy="${n(iy)}" r="${n(ir * 0.45)}" fill="#0B0807"/>`);
    out.push(`<circle cx="${n(ix - 1)}" cy="${n(iy - 1)}" r="${n(s.tear ? 1.2 : 0.8)}" fill="#FFF9EC" opacity="0.95"/>`);
    // the lids in ink: a heavy upper line with its crease, a light lower one
    out.push(`<path d="M${n(x - 8.5)} ${n(ey + 0.6)}Q${n(x)} ${n(ey - h - 2)} ${n(x + 8.5)} ${n(ey - 0.4)}" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`);
    out.push(`<path d="M${n(x - 6.5)} ${n(ey - h - 3.4)}Q${n(x)} ${n(ey - h - 5.6)} ${n(x + 7)} ${n(ey - h - 2.6)}" stroke="${ink}" stroke-width="0.8" fill="none" opacity="0.5"/>`);
    out.push(`<path d="M${n(x - 6)} ${n(ey + 1.6)}Q${n(x)} ${n(ey + h * 0.75 + 1.4)} ${n(x + 6.5)} ${n(ey + 0.8)}" stroke="${ink}" stroke-width="0.8" fill="none" opacity="0.55"/>`);
    if (s.tear && side === -1) out.push(`<path d="M${n(x - 2)} ${n(ey + 6)}q-1.4 9 0.6 17" stroke="#E8F2F6" stroke-width="1.6" fill="none" opacity="0.85"/><circle cx="${n(x - 1.6)}" cy="${n(ey + 24)}" r="1.8" fill="#E8F2F6" opacity="0.85"/>`);
    // the brow: from inner to outer end, weighted by the person, moved by the stage
    const inner = x - side * p.browW * 0.2;
    const outer = x + side * p.browW * 0.85;
    const by = ey - 11 - side * p.tilt * 0.5;
    const iy2 = by - s.browIn;
    const oy = by - s.browOut;
    out.push(`<path d="M${n(inner)} ${n(iy2)}Q${n((inner + outer) / 2)} ${n(Math.min(iy2, oy) - 2.6)} ${n(outer)} ${n(oy + 1.4)}" stroke="${f.hair}" stroke-width="${n(p.brow + 1)}" stroke-linecap="round" fill="none"/>`);
    out.push(`<path d="M${n(inner)} ${n(iy2)}Q${n((inner + outer) / 2)} ${n(Math.min(iy2, oy) - 2.6)} ${n(outer)} ${n(oy + 1.4)}" stroke="${ink}" stroke-width="0.7" fill="none" opacity="0.6"/>`);
  }
  // a crease between the brows (tension), lines on the forehead (worry)
  if (s.crease >= 2) out.push(`<path d="M${n(cx - 2.5)} ${n(ey - 9)}l1.2 -7M${n(cx + 2.5)} ${n(ey - 9)}l-1.2 -7" stroke="${ink}" stroke-width="1" opacity="0.6"/>`);
  if (s.crease === 1 || s.crease === 3) out.push(`<path d="M${n(cx - 15)} ${n(ey - 24)}q15 -4 30 0M${n(cx - 11)} ${n(ey - 30)}q11 -3 22 0" stroke="${ink}" stroke-width="0.9" fill="none" opacity="0.45"/>`);
  // the nose: its shadow side in ink and wash, the nostrils, the shadow it throws
  const nx = cx + 1.5;
  const ny = ey + p.nose;
  out.push(`<path d="M${n(nx + 3)} ${n(ey + 2)}Q${n(nx + 6)} ${n(ey + p.nose * 0.6)} ${n(nx + 7)} ${n(ny - 2)}Q${n(nx + 3)} ${n(ny + 2)} ${n(nx)} ${n(ny + 1)}Z" fill="${dusk}" opacity="${o2(0.25 + f.shade * 0.2)}"/>`);
  out.push(`<path d="M${n(nx + 2)} ${n(ey + 3)}Q${n(nx + 5.5)} ${n(ey + p.nose * 0.62)} ${n(nx + 6)} ${n(ny - 2)}" stroke="${ink}" stroke-width="1.1" fill="none" opacity="0.6"/>`);
  out.push(`<path d="M${n(nx - 7)} ${n(ny - 1)}q2 3 5 2M${n(nx + 7)} ${n(ny - 1)}q-2 3 -5 2" stroke="${ink}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`);
  out.push(`<ellipse cx="${n(nx)}" cy="${n(ny + 4)}" rx="6" ry="2" fill="${dusk}" opacity="0.4"/>`);
  if (has('nosering')) out.push(`<path d="M${n(nx + 5)} ${n(ny)}a2.4 2.4 0 1 0 2 -2" stroke="#D8DCDE" stroke-width="1.1" fill="none"/>`);
  if (has('freckles')) {
    const r = rng(hash(`fr:${id}`));
    let d = '';
    for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1; d += `M${n(cx + side * (6 + r() * 16))} ${n(ey + 7 + r() * 10)}h0.1`; }
    out.push(`<path d="${d}" stroke="#9A6A48" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>`);
  }
  // cheeks: a little warmth (gone grey when breaking)
  if (stage !== 'breaking') out.push(`<ellipse cx="${n(cx - ex - 2)}" cy="${n(ey + 14)}" rx="8" ry="5" fill="#C46A5A" opacity="${stage === 'composed' ? 0.14 : 0.08}"/><ellipse cx="${n(cx + ex + 2)}" cy="${n(ey + 14)}" rx="8" ry="5" fill="#C46A5A" opacity="${stage === 'composed' ? 0.1 : 0.06}"/>`);
  // the mouth: a line, pressed (uneasy), set and turned down (strained), open (breaking)
  const my = ny + 11 + (p.narrow - 0.5) * 3;
  const mw = p.mouth;
  const lipCol = mix(f.skin, '#8E3E3E', 0.42);
  if (has('moustache')) out.push(`<path d="M${n(cx - 14)} ${n(my - 2)}Q${n(cx - 6)} ${n(ny + 1)} ${n(cx)} ${n(ny + 3)}Q${n(cx + 6)} ${n(ny + 1)} ${n(cx + 14)} ${n(my - 2)}Q${n(cx)} ${n(my - 5)} ${n(cx - 14)} ${n(my - 2)}Z" fill="#E8E4DA" stroke="${ink}" stroke-width="0.8"/>`);
  if (s.mouthOpen > 0) {
    out.push(`<path d="M${n(cx - mw * 0.5)} ${n(my)}Q${n(cx)} ${n(my - 3)} ${n(cx + mw * 0.5)} ${n(my)}Q${n(cx + mw * 0.3)} ${n(my + s.mouthOpen * 1.3)} ${n(cx)} ${n(my + s.mouthOpen * 1.3)}Q${n(cx - mw * 0.3)} ${n(my + s.mouthOpen * 1.3)} ${n(cx - mw * 0.5)} ${n(my)}Z" fill="#2A1010" stroke="${ink}" stroke-width="1.4"/>`);
    out.push(`<path d="M${n(cx - mw * 0.32)} ${n(my - 0.6)}h${n(mw * 0.64)}" stroke="#E6DED0" stroke-width="1.8" opacity="0.8"/>`);
    out.push(`<path d="M${n(cx - mw * 0.35)} ${n(my + s.mouthOpen * 1.3 + 2)}q${n(mw * 0.35)} 3 ${n(mw * 0.7)} 0" stroke="${lipCol}" stroke-width="2.4" fill="none" opacity="0.7"/>`);
  } else {
    const c = s.corner;
    const w = stage === 'uneasy' ? mw * 0.82 : mw;
    out.push(`<path d="M${n(cx - w * 0.42)} ${n(my + 1.5)}q${n(w * 0.42)} 4.5 ${n(w * 0.84)} 0q${n(-w * 0.42)} -1.2 ${n(-w * 0.84)} 0z" fill="${lipCol}" opacity="${stage === 'uneasy' ? 0.4 : 0.7}"/>`);
    out.push(`<path d="M${n(cx - w / 2)} ${n(my + c * 0.6)}Q${n(cx)} ${n(my - 1.4 - c * 0.2 + p.lip)} ${n(cx + w / 2)} ${n(my + c)}" stroke="${ink}" stroke-width="${stage === 'uneasy' ? 2.2 : 1.7}" fill="none" stroke-linecap="round"/>`);
  }
  // a set jaw: the muscle standing out at the hinge
  if (stage === 'strained') out.push(`<path d="M${n(cx - hw + 7)} ${n(my - 8)}q4 6 2 13M${n(cx + hw - 7)} ${n(my - 8)}q-4 6 -2 13" stroke="${ink}" stroke-width="1.1" fill="none" opacity="0.55"/>`);
  // age and laughter: crow's feet and the lines from the nose
  if (f.old || has('laugh')) {
    out.push(`<path d="M${n(cx - ex - 11)} ${n(ey + 1)}l-5 -2.4M${n(cx - ex - 11)} ${n(ey + 3)}l-5 2.4M${n(cx + ex + 11)} ${n(ey + 1)}l5 -2.4M${n(cx + ex + 11)} ${n(ey + 3)}l5 2.4" stroke="${ink}" stroke-width="0.8" opacity="0.5"/>`);
    out.push(`<path d="M${n(cx - 9)} ${n(ny - 2)}q-6 8 -4 15M${n(cx + 11)} ${n(ny - 2)}q6 8 4 15" stroke="${ink}" stroke-width="0.9" fill="none" opacity="0.45"/>`);
  }
  if (has('stubble')) {
    const r = rng(hash(`st:${id}`));
    let d = '';
    for (let i = 0; i < 46; i++) { const a = Math.PI * (0.1 + r() * 0.8); const rr = hw * (0.7 + r() * 0.28); d += `M${n(cx + Math.cos(a) * rr * 0.95)} ${n(hy + 26 + Math.sin(a) * rr * 0.7)}h0.1`; }
    out.push(`<path d="${d}" stroke="#E4E0D6" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>`);
  }
  // sweat: beads at the temple and the brow, each with its light
  const beads: [number, number][] = [[cx - hw + 10, ey - 18], [cx + hw - 12, ey - 24], [cx - 8, ey - 30]];
  for (let i = 0; i < s.sweat; i++) {
    const [bx, by] = beads[i];
    out.push(`<path d="M${n(bx)} ${n(by)}q-3 5 0 7.5q3 -2.5 0 -7.5z" fill="#DDEBF0" stroke="${ink}" stroke-width="0.5" opacity="0.9"/>`);
  }
  if (s.sweat) out.push(`<path d="M${n(cx - 20)} ${n(ey - 34)}q20 -5 34 2" stroke="#FFFFFF" stroke-width="2" fill="none" opacity="0.28"/>`);
  // the person's own things on the face
  if (has('earring')) out.push(`<circle cx="${n(cx + hw + 3)}" cy="${n(hy + 19)}" r="3.4" fill="none" stroke="#D9B45A" stroke-width="1.6"/>`);
  if (has('pencilear')) out.push(`<path d="M${n(cx + hw - 8)} ${n(hy - 14)}L${n(cx + hw + 16)} ${n(hy + 2)}" stroke="#C9A23A" stroke-width="4.4" stroke-linecap="round"/><path d="M${n(cx + hw + 14)} ${n(hy + 1)}l4 2.6" stroke="#3A2A1A" stroke-width="2.4"/>`);
  out.push(glassesSvg(f.glasses, cx, ey, ex, hw, f.light));
  return out.join('');
}

/** Spectacles: round steel rims, rimless lenses, half-moons low on the nose, or pushed up off the eyes. */
function glassesSvg(style: GlassStyle, cx: number, ey: number, ex: number, hw: number, light: string): string {
  if (style === 'none') return '';
  const rim = '#5A5E62';
  if (style === 'up') {
    const y = ey - 36;
    return `<g fill="none" stroke="${rim}" stroke-width="1.8"><ellipse cx="${n(cx - ex)}" cy="${n(y)}" rx="10" ry="6"/><ellipse cx="${n(cx + ex)}" cy="${n(y)}" rx="10" ry="6"/><path d="M${n(cx - ex + 10)} ${n(y)}h${n(2 * ex - 20)}M${n(cx - ex - 10)} ${n(y)}L${n(cx - hw)} ${n(y + 4)}M${n(cx + ex + 10)} ${n(y)}L${n(cx + hw)} ${n(y + 4)}"/></g>` +
      `<path d="M${n(cx - ex - 6)} ${n(y - 2)}q4 -3 9 -2" stroke="${light}" stroke-width="1.4" fill="none" opacity="0.8"/>`;
  }
  if (style === 'half') {
    const y = ey + 6;
    const lens = (x: number) => `M${n(x - 10)} ${n(y)}h20q0 9 -10 9q-10 0 -10 -9z`;
    return `<path d="${lens(cx - ex)}${lens(cx + ex)}" fill="${light}" fill-opacity="0.12" stroke="${rim}" stroke-width="1.6"/><path d="M${n(cx - ex + 10)} ${n(y)}q${n(ex - 10)} -4 ${n(2 * ex - 20)} 0M${n(cx - ex - 10)} ${n(y)}L${n(cx - hw)} ${n(y - 4)}M${n(cx + ex + 10)} ${n(y)}L${n(cx + hw)} ${n(y - 4)}" stroke="${rim}" stroke-width="1.4" fill="none"/>`;
  }
  const rimless = style === 'rimless';
  const lens = (x: number) => `<ellipse cx="${n(x)}" cy="${n(ey)}" rx="${rimless ? 12 : 10.5}" ry="${rimless ? 9 : 10.5}"/>`;
  return `<g fill="${light}" fill-opacity="0.1" stroke="${rimless ? '#C9D2D6' : rim}" stroke-width="${rimless ? 0.8 : 1.8}" stroke-opacity="${rimless ? 0.7 : 1}">${lens(cx - ex)}${lens(cx + ex)}</g>` +
    `<path d="M${n(cx - ex + 10)} ${n(ey - 1)}q${n(ex - 10)} -5 ${n(2 * ex - 20)} 0M${n(cx - ex - 11)} ${n(ey - 2)}L${n(cx - hw - 1)} ${n(ey - 4)}M${n(cx + ex + 11)} ${n(ey - 2)}L${n(cx + hw + 1)} ${n(ey - 4)}" stroke="${rim}" stroke-width="1.5" fill="none"/>` +
    `<path d="M${n(cx - ex - 6)} ${n(ey - 5)}q3 -3 7 -3M${n(cx + ex - 6)} ${n(ey - 5)}q3 -3 7 -3" stroke="#FFF7E4" stroke-width="1.5" fill="none" opacity="0.75"/>`;
}

/**
 * The breaking stage's tell: one hand in ink and wash, raised into the frame (to the brow, into the hair, over the
 * mouth, at the throat, to the ear), lit by the stage's light. Drawn in the head's frame.
 */
export function tellSvg(tell: Tell, g: FaceGeom, light: string, skin: string): string {
  const { cx, hy, hw } = g;
  // a palm and four fingers pointing up, then placed and turned per tell; drawn at the origin, fingertips up
  const hand = 'M-11 30 C-14 18 -15 8 -13 -2 C-12 -9 -9 -10 -8 -3 L-7 -16 C-6 -22 -2 -22 -2 -15 L-1 -20 C0 -26 4 -26 4 -19 L5 -17 C6 -22 10 -22 10 -15 L9 -5 C12 -10 16 -8 14 -2 C11 6 8 14 9 30 Z';
  const place: Record<Tell, { x: number; y: number; r: number; s: number }> = {
    brow: { x: cx - hw * 0.45, y: hy - 18, r: 58, s: 1.25 },
    hair: { x: cx - hw * 0.8, y: hy - 52, r: 18, s: 1.25 },
    mouth: { x: cx - 4, y: hy + 44, r: 82, s: 1.2 },
    neck: { x: cx - 10, y: hy + 82, r: 40, s: 1.25 },
    ear: { x: cx - hw - 4, y: hy + 2, r: 8, s: 1.15 },
  };
  const q = place[tell];
  const t = `translate(${n(q.x)} ${n(q.y)}) rotate(${n(q.r)}) scale(${n(q.s)})`;
  return `<g transform="${t}"><path d="${hand}" fill="${skin}" stroke="${FACE_INK}" stroke-width="1.6" stroke-linejoin="round"/>` +
    `<path d="M-11 30 C-14 18 -15 8 -13 -2" fill="none" stroke="${light}" stroke-width="2" opacity="0.7"/>` +
    `<path d="M-4 -2 L-3 6 M1 -4 L1 5 M6 -3 L5 6" stroke="${FACE_INK}" stroke-width="1" opacity="0.5"/></g>`;
}

/** A tell for someone without a hand-set one, from their id. */
export const tellFor = (id: string): Tell => (['brow', 'hair', 'mouth', 'neck', 'ear'] as const)[hash(`tell:${id}`) % 5];

/**
 * Watercolour washes: a few loose, overlapping pools of colour with the darker rim a drying wash leaves (the "tide
 * line"), seeded. Native-safe: no SVG filters, only translucent shapes. `colors` are picked from in turn.
 */
export function washes(seed: number, w: number, h: number, colors: string[], count = 5, alpha = 1, area?: { x: number; y: number; w: number; h: number }): string {
  const r = rng(seed);
  const a = area ?? { x: 0, y: 0, w, h };
  let out = '';
  for (let i = 0; i < count; i++) {
    const cx = a.x + r() * a.w, cy = a.y + r() * a.h;
    const rad = Math.min(w, h) * (0.18 + r() * 0.3);
    const k = 9 + Math.floor(r() * 4);
    let d = '';
    const pts: [number, number][] = [];
    for (let j = 0; j < k; j++) {
      const ang = (j / k) * Math.PI * 2;
      const rr = rad * (0.62 + r() * 0.5);
      pts.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr * (0.7 + r() * 0.4)]);
    }
    // a smooth closed blob through the points (midpoint quadratic curves)
    for (let j = 0; j < k; j++) {
      const p0 = pts[j], p1 = pts[(j + 1) % k];
      const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
      d += j === 0 ? `M${n(mx)} ${n(my)}` : `Q${n(p0[0])} ${n(p0[1])} ${n(mx)} ${n(my)}`;
    }
    const p0 = pts[0], p1 = pts[1];
    d += `Q${n(p0[0])} ${n(p0[1])} ${n((p0[0] + p1[0]) / 2)} ${n((p0[1] + p1[1]) / 2)}Z`;
    const c = colors[i % colors.length];
    out += `<path d="${d}" fill="${c}" opacity="${o2((0.1 + r() * 0.1) * alpha)}"/>` +
      `<path d="${d}" fill="none" stroke="${c}" stroke-width="${n(1.2 + r() * 1.6)}" opacity="${o2((0.18 + r() * 0.14) * alpha)}"/>`;
  }
  return out;
}

/** A rough, doubled ink line along a path's points (the drawn, not vector-clean, outline). */
export function roughLine(seed: number, pts: [number, number][], color: string, width: number, opacity = 0.8): string {
  const r = rng(seed);
  let a = '', b = '';
  pts.forEach(([x, y], i) => {
    a += `${i ? 'L' : 'M'}${n(x + (r() - 0.5) * 1.6)} ${n(y + (r() - 0.5) * 1.6)}`;
    b += `${i ? 'L' : 'M'}${n(x + (r() - 0.5) * 2.4)} ${n(y + (r() - 0.5) * 2.4)}`;
  });
  return `<path d="${a}" fill="none" stroke="${color}" stroke-width="${n(width)}" stroke-linejoin="round" opacity="${o2(opacity)}"/>` +
    `<path d="${b}" fill="none" stroke="${color}" stroke-width="${n(width * 0.5)}" stroke-linejoin="round" opacity="${o2(opacity * 0.5)}"/>`;
}
