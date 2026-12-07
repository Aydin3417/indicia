// W34-P: the drawing kit shared by objects.ts and furniture.ts (shapes, palette, frames), in a module of its own so
// the two no longer import each other (a require cycle Metro warns about).
import { n } from './svg';

export interface B { x: number; y: number; w: number; h: number }
export type Side = 't' | 'r' | 'b' | 'l';
export interface Ctx { r: () => number; side: Side; snow: boolean; outdoor: boolean; id: string; /** a door the plan already draws: only its threshold here */ plainDoor?: boolean }

/** The scene palette. */
export const C = {
  ink: '#0F0C09', line: '#1A140E',
  wood: '#6A5238', woodHi: '#8E7250', woodDk: '#3E2F21', cedar: '#8B6040',
  metal: '#555C5E', metalHi: '#9AA3A4', metalDk: '#2B3032',
  glass: '#A9C2CF', paper: '#D9CFB6', paperDk: '#A89B7E',
  rock: '#4A4540', rockHi: '#7A7166',
  red: '#8C2F33', green: '#6FA27A', snow: '#C9D0D4', snowSh: '#8E9AA2', screen: '#9FD0C4',
  cloth: '#46525A', water: '#0D171D',
};

export const R = (x: number, y: number, w: number, h: number, a: string) => `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" ${a}/>`;
export const P = (d: string, a: string) => (d ? `<path d="${d}" ${a}/>` : '');
export const O = (cx: number, cy: number, r: number, a: string) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(Math.max(0, r))}" ${a}/>`;
export const f = (fill: string, stroke: string = C.ink, sw = 2) => `fill="${fill}" stroke="${stroke}" stroke-width="${sw}"`;
export const st = (stroke: string, sw: number, op = 1) => `fill="none" stroke="${stroke}" stroke-width="${sw}"${op < 1 ? ` opacity="${op}"` : ''}`;
export const rx = (v: number) => ` rx="${n(v)}"`;

/** A local frame whose wall is at the top (y = 0) and whose room lies below; W runs along the wall, D away from it. */
function frame(b: B, side: Side): { g: string; W: number; D: number } {
  if (side === 'b') return { g: `<g transform="translate(${n(b.x + b.w)} ${n(b.y + b.h)}) rotate(180)">`, W: b.w, D: b.h };
  if (side === 'l') return { g: `<g transform="translate(${n(b.x)} ${n(b.y + b.h)}) rotate(-90)">`, W: b.h, D: b.w };
  if (side === 'r') return { g: `<g transform="translate(${n(b.x + b.w)} ${n(b.y)}) rotate(90)">`, W: b.h, D: b.w };
  return { g: `<g transform="translate(${n(b.x)} ${n(b.y)})">`, W: b.w, D: b.h };
}
export const framed = (b: B, side: Side, body: (W: number, D: number) => string) => { const fr = frame(b, side); return fr.g + body(fr.W, fr.D) + '</g>'; };
/** Face-on things hang with their long side level. */
export const level = (b: B): Side => (b.w >= b.h ? 't' : 'l');

export const shadow = (x: number, y: number, w: number, h: number, r = 2) =>
  R(x + 5, y + 7, w, h, `fill="#000" opacity="0.28"${rx(r)}`) + R(x + 10, y + 14, w, h, `fill="#000" opacity="0.14"${rx(r + 4)}`);

export const papers = (r: () => number, x: number, y: number, w: number, h: number, count: number) => {
  let out = '';
  for (let i = 0; i < count; i++) {
    const pw = Math.min(w * 0.45, 26 + r() * 22), ph = pw * 1.3;
    const px = x + r() * Math.max(1, w - pw), py = y + r() * Math.max(1, h - ph);
    const a = (r() - 0.5) * 24;
    out += `<g transform="rotate(${n(a)} ${n(px + pw / 2)} ${n(py + ph / 2)})">${R(px, py, pw, ph, f(i % 3 === 2 ? C.paperDk : C.paper, C.ink, 0.8))}` +
      P(Array.from({ length: Math.floor(ph / 7) - 1 }, (_, k) => `M${n(px + 4)} ${n(py + 6 + k * 7)}h${n(pw * (0.5 + ((k * 37) % 40) / 100))}`).join(''), st('#3A3229', 0.9, 0.7)) + '</g>';
  }
  return out;
};

export const glow = (cx: number, cy: number, r: number, color: string, k = 1) =>
  O(cx, cy, r * 2.6, `fill="${color}" opacity="${n(0.08 * k)}"`) + O(cx, cy, r * 1.4, `fill="${color}" opacity="${n(0.18 * k)}"`) + O(cx, cy, r, `fill="${color}" opacity="${n(0.9 * k)}"`);

export const chair = (cx: number, cy: number, s: number, faceUp = true) =>
  R(cx - s / 2 + 4, cy - s / 2 + 6, s, s, `fill="#000" opacity="0.3"${rx(s * 0.2)}`) +
  R(cx - s / 2, cy - s / 2, s, s, `${f('#3A2E24', C.ink, 1.6)}${rx(s * 0.2)}`) +
  P(`M${n(cx - s / 2)} ${n(cy + (faceUp ? s / 2 : -s / 2))}h${n(s)}`, st('#5C4A38', s * 0.22));
