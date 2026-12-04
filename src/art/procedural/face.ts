// W27-E: a minimal drawn face for the ink busts (bust.ts), and the watercolour washes shared by the drawn art. The
// bust stays a silhouette in the lamp's light: the features are where that light catches the brow, the lids, the nose
// and the lip, and the shadows that sink round the eyes. Each person's proportions come from their id (eye spacing,
// brow weight, nose, mouth, a slight asymmetry, age lines when the hair is grey), so four suspects never share a face.
// The four composure stages read on the face itself: composed and level; uneasy, the eyes sliding away and the lips
// pressed; strained, the brows drawn down hard and the jaw set, a bead of sweat; breaking, the brows up, the mouth
// open, wet eyes, and one tell gesture of a hand (ART_BIBLE §6: one per person).
import type { Composure } from '../../../shared/api';
import { hash, n, o2, rng } from './svg';

export type Tell = 'brow' | 'hair' | 'mouth' | 'neck' | 'ear';

export interface FaceGeom { cx: number; hy: number; hw: number; hh: number }

interface Proportions { eye: number; brow: number; browW: number; nose: number; mouth: number; lip: number; tilt: number; old: boolean; narrow: number }

export function proportions(id: string, old: boolean): Proportions {
  const r = rng(hash(`face:${id}`));
  return {
    eye: 0.34 + r() * 0.1, // half the distance between the eyes, as a share of the head's half width
    brow: 1.8 + r() * 1.8, // stroke weight
    browW: 11 + r() * 5,
    nose: 18 + r() * 9,
    mouth: 10 + r() * 8,
    lip: r(),
    tilt: (r() - 0.5) * 3, // the asymmetry: one brow sits higher
    old,
    narrow: r(),
  };
}

const STAGE_FACE: Record<Composure, { browIn: number; browOut: number; lid: number; look: number; mouthOpen: number; corner: number; sweat: boolean; tear: boolean; crease: number }> = {
  // browIn / browOut: how far the inner / outer end of each brow sits above its rest line (negative = drawn down)
  composed: { browIn: 0, browOut: 0, lid: 4.4, look: 1.6, mouthOpen: 0, corner: 0, sweat: false, tear: false, crease: 0 },
  uneasy: { browIn: 2.6, browOut: -0.6, lid: 4, look: 4.2, mouthOpen: 0, corner: 1.6, sweat: false, tear: false, crease: 1 },
  strained: { browIn: -4.2, browOut: 1.4, lid: 2.6, look: 2.4, mouthOpen: 0, corner: 2.6, sweat: true, tear: false, crease: 2 },
  breaking: { browIn: 5.4, browOut: -2.4, lid: 5.6, look: -1, mouthOpen: 7, corner: 3.4, sweat: true, tear: true, crease: 3 },
};

/** The face, drawn in the head's own frame (it turns with the head). `light` is the stage's lamp colour. */
export function faceSvg(id: string, stage: Composure, g: FaceGeom, light: string, old: boolean, glasses: boolean): string {
  const p = proportions(id, old);
  const s = STAGE_FACE[stage];
  const { cx, hy, hw } = g;
  const ex = hw * p.eye;
  const ey = hy + 2;
  const out: string[] = [];
  // eye sockets: the shadow under the brow ridge
  out.push(`<ellipse cx="${n(cx - ex)}" cy="${n(ey)}" rx="${n(9.5)}" ry="${n(6.5)}" fill="#000" opacity="0.55"/><ellipse cx="${n(cx + ex)}" cy="${n(ey)}" rx="${n(9.5)}" ry="${n(6.5)}" fill="#000" opacity="0.55"/>`);
  // the eyes: an upper lid caught by the light, the iris dark, a catchlight (wet and bigger when breaking)
  for (const side of [-1, 1]) {
    const x = cx + side * ex;
    const lidY = ey - s.lid * 0.5;
    out.push(`<path d="M${n(x - 6.5)} ${n(ey)}Q${n(x)} ${n(lidY - 2.4)} ${n(x + 6.5)} ${n(ey)}" stroke="${light}" stroke-width="1.3" fill="none" opacity="0.7"/>`);
    out.push(`<path d="M${n(x - 5)} ${n(ey + 1)}Q${n(x)} ${n(ey + s.lid * 0.55 + 1)} ${n(x + 5)} ${n(ey + 1)}" stroke="${light}" stroke-width="0.7" fill="none" opacity="0.32"/>`);
    const ix = x + s.look;
    out.push(`<circle cx="${n(ix)}" cy="${n(ey + 0.4)}" r="${n(Math.min(2.6, s.lid * 0.55))}" fill="#050505"/>`);
    out.push(`<circle cx="${n(ix - 0.9)}" cy="${n(ey - 0.6)}" r="${n(s.tear ? 1.1 : 0.7)}" fill="#FFF6E2" opacity="${s.tear ? 0.95 : 0.8}"/>`);
    if (s.tear && side === -1) out.push(`<path d="M${n(x - 2)} ${n(ey + 5)}q-1 8 1 15" stroke="#DCEBF0" stroke-width="1.1" fill="none" opacity="0.55"/>`);
    // the brow: from inner to outer end, weighted by the person, moved by the stage
    const inner = x - side * p.browW * 0.15;
    const outer = x + side * p.browW * 0.85;
    const by = ey - 10 - side * p.tilt * 0.5;
    const iy = by - s.browIn;
    const oy = by - s.browOut;
    out.push(`<path d="M${n(inner)} ${n(iy)}Q${n((inner + outer) / 2)} ${n(Math.min(iy, oy) - 2.2)} ${n(outer)} ${n(oy + 1)}" stroke="${light}" stroke-width="${n(p.brow)}" stroke-linecap="round" fill="none" opacity="0.62"/>`);
  }
  // a crease between the brows (tension), lines on the forehead (worry)
  if (s.crease >= 2) out.push(`<path d="M${n(cx - 2)} ${n(ey - 9)}l1 -6M${n(cx + 2)} ${n(ey - 9)}l-1 -6" stroke="${light}" stroke-width="0.9" opacity="0.45"/>`);
  if (s.crease === 1 || s.crease === 3) out.push(`<path d="M${n(cx - 14)} ${n(ey - 22)}q14 -3 28 0M${n(cx - 10)} ${n(ey - 27)}q10 -2 20 0" stroke="${light}" stroke-width="0.8" fill="none" opacity="0.32"/>`);
  // the nose: its ridge on the lit side, the shadow under it
  const nx = cx + 1.5;
  out.push(`<path d="M${n(nx - 1)} ${n(ey + 2)}Q${n(nx - 5)} ${n(ey + p.nose * 0.7)} ${n(nx - 4)} ${n(ey + p.nose)}" stroke="${light}" stroke-width="1.2" fill="none" opacity="0.5"/>`);
  out.push(`<path d="M${n(nx - 6)} ${n(ey + p.nose + 1)}q6 3 11 -1" stroke="#000" stroke-width="2.2" fill="none" opacity="0.55"/>`);
  // the mouth: a line, pressed (uneasy), set and turned down (strained), open (breaking)
  const my = ey + p.nose + 12 + (p.narrow - 0.5) * 3;
  const mw = p.mouth;
  if (s.mouthOpen > 0) {
    out.push(`<ellipse cx="${n(cx)}" cy="${n(my + s.mouthOpen * 0.4)}" rx="${n(mw * 0.55)}" ry="${n(s.mouthOpen * 0.6)}" fill="#050505"/>`);
    out.push(`<path d="M${n(cx - mw * 0.6)} ${n(my)}Q${n(cx)} ${n(my - 3)} ${n(cx + mw * 0.6)} ${n(my)}" stroke="${light}" stroke-width="1.3" fill="none" opacity="0.6"/>`);
    out.push(`<path d="M${n(cx - mw * 0.45)} ${n(my + s.mouthOpen * 0.9)}Q${n(cx)} ${n(my + s.mouthOpen * 1.15)} ${n(cx + mw * 0.45)} ${n(my + s.mouthOpen * 0.9)}" stroke="${light}" stroke-width="0.9" fill="none" opacity="0.4"/>`);
  } else {
    const c = s.corner;
    const w = stage === 'uneasy' ? mw * 0.8 : mw;
    out.push(`<path d="M${n(cx - w / 2)} ${n(my + c * 0.5)}Q${n(cx)} ${n(my - 1 - c * 0.2)} ${n(cx + w / 2)} ${n(my + c)}" stroke="#000" stroke-width="2" fill="none" opacity="0.7"/>`);
    out.push(`<path d="M${n(cx - w / 2 + 1)} ${n(my - 2 + c * 0.3)}Q${n(cx)} ${n(my - 4.4 + p.lip)} ${n(cx + w / 2 - 1)} ${n(my - 2 + c * 0.6)}" stroke="${light}" stroke-width="1" fill="none" opacity="0.5"/>`);
    out.push(`<path d="M${n(cx - w * 0.3)} ${n(my + 5 + p.lip * 1.5)}q${n(w * 0.3)} 2 ${n(w * 0.6)} 0" stroke="${light}" stroke-width="0.8" fill="none" opacity="0.28"/>`);
  }
  // a set jaw: the muscle standing out at the hinge
  if (stage === 'strained') out.push(`<path d="M${n(cx - hw + 6)} ${n(my - 6)}q4 6 2 12M${n(cx + hw - 6)} ${n(my - 6)}q-4 6 -2 12" stroke="${light}" stroke-width="1" fill="none" opacity="0.4"/>`);
  // age: crow's feet and the lines from the nose
  if (old) {
    out.push(`<path d="M${n(cx - ex - 10)} ${n(ey + 1)}l-5 -2M${n(cx - ex - 10)} ${n(ey + 3)}l-5 2M${n(cx + ex + 10)} ${n(ey + 1)}l5 -2M${n(cx + ex + 10)} ${n(ey + 3)}l5 2" stroke="${light}" stroke-width="0.7" opacity="0.4"/>`);
    out.push(`<path d="M${n(cx - 8)} ${n(ey + p.nose - 2)}q-5 8 -3 14M${n(cx + 10)} ${n(ey + p.nose - 2)}q5 8 3 14" stroke="${light}" stroke-width="0.8" fill="none" opacity="0.35"/>`);
  }
  // sweat: a bead at the temple on the lit side
  if (s.sweat) out.push(`<path d="M${n(cx - hw + 9)} ${n(ey - 16)}q-2.4 4 0 6q2.4 -2 0 -6z" fill="#E6F0F2" opacity="0.7"/>`);
  return out.join('');
}

/**
 * The breaking stage's tell: one hand, inked, raised into the frame on the lit side (to the brow, into the hair,
 * over the mouth, at the throat, to the ear), rimmed by the stage's light. Drawn in the head's frame.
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
  return `<g transform="${t}"><path d="${hand}" fill="${skin}"/><path d="${hand}" fill="none" stroke="${light}" stroke-width="1.5" opacity="0.7"/>` +
    `<path d="M-4 -2 L-3 6 M1 -4 L1 5 M6 -3 L5 6" stroke="#000" stroke-width="1" opacity="0.5"/></g>`;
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
