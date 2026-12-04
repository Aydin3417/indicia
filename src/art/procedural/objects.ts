// W21-S: the things a drawn room is furnished with. Each drawer gets its rectangle in plan units (1000 × 820) and
// returns an SVG fragment that stays inside it, so a tappable zone always sits on its drawn object. Drawn top-down in
// ink on dark paper with brass and lamp light, like the painted plates; wall-hung things (boards, windows, panels,
// pegs, gates, drawer fronts) are drawn face-on, as the painted plates draw a pegboard. Pure and seeded.
import { INK, n, rng } from './svg';
import type { ObjKind } from './rooms';
import * as F from './furniture';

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

/** An irregular stone (a meteorite specimen, a rock in a stove), centred at cx, cy. */
function rock(r: () => number, cx: number, cy: number, s: number, fill = C.rock, etched = false): string {
  const k = 7 + Math.floor(r() * 3);
  let d = '';
  for (let i = 0; i < k; i++) {
    const a = (i / k) * Math.PI * 2;
    const rr = s * (0.72 + r() * 0.36);
    d += `${i ? 'L' : 'M'}${n(cx + Math.cos(a) * rr)} ${n(cy + Math.sin(a) * rr * 0.86)}`;
  }
  let out = P(d + 'Z', f(fill, C.ink, 1.4));
  out += P(`M${n(cx - s * 0.5)} ${n(cy - s * 0.25)}q${n(s * 0.3)} ${n(-s * 0.35)} ${n(s * 0.7)} ${n(-s * 0.2)}`, st(C.rockHi, Math.max(1, s * 0.12), 0.7));
  if (etched) out += P(`M${n(cx - s * 0.4)} ${n(cy + s * 0.3)}l${n(s * 0.7)} ${n(-s * 0.6)}M${n(cx - s * 0.1)} ${n(cy + s * 0.45)}l${n(s * 0.5)} ${n(-s * 0.5)}M${n(cx - s * 0.5)} ${n(cy - s * 0.1)}l${n(s * 0.8)} ${n(s * 0.35)}`, st(C.metalHi, 0.8, 0.6));
  return out;
}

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

// ─────────────────────────────────────────────────────────────────── furniture

function vitrine(b: B, c: Ctx, detail = 1): string {
  const { x, y, w, h } = b;
  const m = Math.min(6, w / 10, h / 10);
  let out = shadow(x, y, w, h) + R(x, y, w, h, f(C.woodDk, C.ink, 2.2)) + R(x + m, y + m, w - 2 * m, h - 2 * m, f('#1E2428', C.metalHi, 1.3));
  const k = Math.max(1, Math.min(3, Math.round((w * h) / 9000)));
  for (let i = 0; i < k; i++) {
    const cx = x + (w * (i + 0.5)) / k + (c.r() - 0.5) * 6;
    const cy = y + h * 0.5 + (c.r() - 0.5) * h * 0.12;
    const s = Math.min(w / k, h) * 0.24;
    out += R(cx - s * 1.1, cy - s * 0.9, s * 2.2, s * 1.8, `fill="#2C2620" opacity="0.9"${rx(3)}`) + rock(c.r, cx, cy, s * 0.8, C.rock, detail > 0.5);
    out += R(cx - 7, cy + s * 0.95, 14, 6, f(C.paper, C.ink, 0.6));
  }
  out += R(x + m + 2, y + m + 2, w - 2 * m - 4, h - 2 * m - 4, `fill="${C.glass}" opacity="0.13"`);
  out += P(`M${n(x + m + 4)} ${n(y + h * 0.6)}L${n(x + w * 0.45)} ${n(y + m + 4)}M${n(x + m + 4)} ${n(y + h * 0.85)}L${n(x + w * 0.62)} ${n(y + m + 4)}`, st('#EAF2F6', 2, 0.3));
  out += P(`M${n(x + 2)} ${n(y + 12)}V${n(y + 2)}H${n(x + 12)}M${n(x + w - 12)} ${n(y + 2)}H${n(x + w - 2)}V${n(y + 12)}`, st(INK.brassHi, 1.6, 0.8));
  return out;
}

function vitrines(b: B, c: Ctx): string {
  const cols = Math.max(1, Math.round(b.w / 100)), rows = Math.max(1, Math.round(b.h / 120));
  const g = 14;
  const cw = (b.w - g * (cols - 1)) / cols, ch = (b.h - g * (rows - 1)) / rows;
  let out = R(b.x - 4, b.y - 4, b.w + 8, b.h + 8, `fill="#000" opacity="0.18"${rx(4)}`);
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) out += vitrine({ x: b.x + j * (cw + g), y: b.y + i * (ch + g), w: cw, h: ch }, c, 0.3);
  // a runner of carpet between the rows
  return out;
}

function desk(b: B, c: Ctx): string {
  return shadowFor(b, c) + framed(b, c.side, (W, D) => {
    const dd = Math.max(30, D * 0.6);
    let o = R(4, 4, W - 8, dd, f(C.wood, C.ink, 2.2));
    o += P(Array.from({ length: Math.floor(dd / 9) }, (_, k) => `M10 ${n(10 + k * 9)}h${n(W - 20)}`).join(''), st(C.woodHi, 0.8, 0.35));
    o += R(W * 0.3, dd * 0.3, W * 0.36, dd * 0.55, `fill="#2E3A33" opacity="0.85"`);
    o += papers(c.r, W * 0.12, 10, W * 0.7, dd - 16, Math.max(2, Math.round(W / 90)));
    o += O(W * 0.86, dd * 0.3, Math.min(10, dd * 0.16), f(INK.brass, C.ink, 1.4)) + glow(W * 0.86, dd * 0.3, Math.min(5, dd * 0.08), INK.lamp, 0.9);
    o += O(W * 0.15, dd * 0.75, Math.min(7, dd * 0.11), st(C.paper, 2.4, 0.8));
    if (D - dd > 26) o += chair(W * 0.5, dd + Math.min(26, (D - dd) / 2) + 4, Math.min(44, D - dd - 8, W * 0.3));
    return o;
  });
}
const shadowFor = (b: B, c: Ctx) => {
  const fr = c.side === 't' || c.side === 'b' ? { w: b.w, h: Math.max(30, b.h * 0.6) } : { w: Math.max(30, b.w * 0.6), h: b.h };
  const x = c.side === 'r' ? b.x + b.w - fr.w : b.x, y = c.side === 'b' ? b.y + b.h - fr.h : b.y;
  return shadow(x + 4, y + 4, fr.w - 8, fr.h);
};

function pc(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + R(b.x, b.y, b.w, b.h, f(C.wood, C.ink, 2)) + framed(b, c.side, (W, D) =>
    R(W * 0.15, 6, W * 0.7, D * 0.22, f(C.metalDk, C.ink, 1.6)) + R(W * 0.18, 9, W * 0.64, D * 0.14, `fill="${C.screen}" opacity="0.75"`) +
    R(W * 0.18, D * 0.42, W * 0.58, D * 0.24, f('#2A2B2A', C.ink, 1.2)) +
    P(Array.from({ length: 4 }, (_, k) => `M${n(W * 0.2)} ${n(D * 0.46 + k * D * 0.05)}h${n(W * 0.54)}`).join(''), st('#6D706C', 1, 0.7)) +
    R(W * 0.8, D * 0.5, 12, 16, `${f('#3A3B3A', C.ink, 1.2)}${rx(6)}`) + papers(c.r, W * 0.05, D * 0.72, W * 0.5, D * 0.22, 1));
}

function phone(b: B, c: Ctx): string {
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2, s = Math.min(b.w, b.h) * 0.36;
  return shadow(b.x, b.y, b.w, b.h) + R(b.x, b.y, b.w, b.h, f(C.wood, C.ink, 2)) + papers(c.r, b.x + 6, b.y + 6, b.w * 0.4, b.h - 12, 1) +
    R(cx - s, cy - s * 0.75, s * 2, s * 1.6, `${f('#1F2020', C.ink, 1.6)}${rx(6)}`) +
    R(cx - s * 1.05, cy - s * 0.95, s * 2.1, s * 0.55, `${f('#2D2E2E', C.ink, 1.4)}${rx(s * 0.27)}`) +
    P(Array.from({ length: 9 }, (_, k) => `M${n(cx - s * 0.5 + (k % 3) * s * 0.5)} ${n(cy + (Math.floor(k / 3)) * s * 0.3)}h2`).join(''), st(C.paper, 3, 0.7)) +
    P(`M${n(cx + s)} ${n(cy)}c${n(s * 0.6)} 4 ${n(s * 0.2)} 14 ${n(s * 0.8)} 18s0 14 ${n(s * 0.5)} 16`, st('#1F2020', 2.2));
}

function printer(b: B): string {
  const { x, y, w, h } = b;
  return shadow(x, y, w, h) + R(x, y, w, h, f(C.wood, C.ink, 2)) +
    R(x + w * 0.1, y + h * 0.12, w * 0.8, h * 0.6, `${f('#8D918F', C.ink, 1.8)}${rx(4)}`) +
    R(x + w * 0.18, y + h * 0.18, w * 0.64, h * 0.12, `fill="#3B3E3D"`) +
    R(x + w * 0.24, y + h * 0.6, w * 0.52, h * 0.34, f(C.paper, C.ink, 1)) +
    P(`M${n(x + w * 0.3)} ${n(y + h * 0.7)}h${n(w * 0.36)}M${n(x + w * 0.3)} ${n(y + h * 0.78)}h${n(w * 0.3)}`, st('#3A3229', 1, 0.7)) +
    O(x + w * 0.8, y + h * 0.42, 2.5, `fill="${C.green}"`);
}

function screens(b: B, c: Ctx): string {
  return shadowFor(b, c) + framed(b, c.side, (W, D) => {
    const dd = D * 0.62;
    let o = R(4, 4, W - 8, dd, f(C.woodDk, C.ink, 2.2));
    const cols = Math.max(2, Math.round(W / 90));
    const mw = (W - 24) / cols - 8;
    for (let i = 0; i < cols; i++) for (let j = 0; j < 2; j++) {
      const mx = 14 + i * (mw + 8), my = 8 + j * (dd * 0.34 + 4);
      o += R(mx, my, mw, dd * 0.32, f(C.metalDk, C.ink, 1.4)) + R(mx + 3, my + 3, mw - 6, dd * 0.32 - 6, `fill="${C.screen}" opacity="${n(0.35 + ((i + j) % 3) * 0.15)}"`) +
        P(`M${n(mx + 5)} ${n(my + dd * 0.22)}h${n(mw - 10)}M${n(mx + mw * 0.6)} ${n(my + dd * 0.12)}h3`, st('#0B1614', 1.2, 0.6));
    }
    o += R(W * 0.3, dd * 0.78, W * 0.4, dd * 0.14, f('#2A2B2A', C.ink, 1.2));
    o += chair(W * 0.5, dd + (D - dd) / 2 + 2, Math.min(46, D - dd - 6));
    return o;
  });
}

function logbook(b: B, c: Ctx): string {
  return shadowFor(b, c) + framed(b, c.side, (W, D) => {
    const dd = D * 0.66;
    let o = R(4, 4, W - 8, dd, f(C.wood, C.ink, 2.2));
    const bw = W * 0.46, bh = dd * 0.7, bx = W * 0.24, by = dd * 0.14;
    o += R(bx - 4, by - 3, bw + 8, bh + 6, f('#4A2A22', C.ink, 1.4)) + R(bx, by, bw / 2, bh, f(C.paper, C.ink, 0.8)) + R(bx + bw / 2, by, bw / 2, bh, f('#CFC4A8', C.ink, 0.8));
    o += P(Array.from({ length: Math.floor(bh / 8) - 1 }, (_, k) => `M${n(bx + 5)} ${n(by + 8 + k * 8)}h${n(bw / 2 - 10)}M${n(bx + bw / 2 + 5)} ${n(by + 8 + k * 8)}h${n(bw / 2 - 10)}`).join(''), st('#7D8C99', 0.6, 0.6));
    o += P(Array.from({ length: 5 }, (_, k) => `M${n(bx + 6)} ${n(by + 12 + k * 16)}q6 -4 12 0t12 0t12 0`).join(''), st('#22324A', 1, 0.8));
    o += P(`M${n(bx + bw + 14)} ${n(by + 10)}l18 ${n(bh * 0.5)}`, st('#1A1A1A', 3)) + O(W * 0.88, dd * 0.3, 9, f(INK.brass, C.ink, 1.3)) + glow(W * 0.88, dd * 0.3, 4, INK.lamp);
    o += O(W * 0.12, dd * 0.6, 7, st(C.paper, 2.4, 0.8));
    if (D - dd > 24) o += chair(W * 0.5, dd + (D - dd) / 2 + 2, Math.min(42, D - dd - 6));
    return o;
  });
}

function weather(b: B): string {
  const { x, y, w, h } = b;
  let o = shadow(x, y, w, h) + R(x, y, w, h, `${f(C.metal, C.ink, 2.2)}${rx(3)}`) + R(x + 8, y + 8, w - 16, h * 0.48, f(C.paper, C.ink, 1.2));
  // the chart recorder's paper (a generic trace: what it says is for the close-up to tell)
  const gx = x + 14, gw = w - 28, gy = y + 14, gh = h * 0.48 - 12;
  o += P(Array.from({ length: 6 }, (_, k) => `M${n(gx)} ${n(gy + (gh * k) / 5)}h${n(gw)}`).join('') + Array.from({ length: 9 }, (_, k) => `M${n(gx + (gw * k) / 8)} ${n(gy)}v${n(gh)}`).join(''), st('#8FA6B3', 0.6, 0.7));
  o += P(`M${n(gx)} ${n(gy + gh * 0.6)}` + Array.from({ length: 12 }, (_, k) => `L${n(gx + (gw * (k + 1)) / 12)} ${n(gy + gh * (0.45 + 0.2 * Math.sin(k * 1.7)))}`).join(''), st(C.red, 2));
  for (let i = 0; i < 3; i++) {
    const cx = x + w * (0.22 + i * 0.28), cy = y + h * 0.74, r = Math.min(w, h) * 0.1;
    o += O(cx, cy, r, f('#1E2224', C.metalHi, 1.4)) + P(`M${n(cx)} ${n(cy)}l${n(r * 0.7 * Math.cos(i + 2))} ${n(-r * 0.7 * Math.abs(Math.sin(i + 2)))}`, st(INK.lamp, 1.6));
  }
  o += P(`M${n(x + w * 0.7)} ${n(y + h)}q${n(w * 0.1)} ${n(h * 0.1)} ${n(w * 0.22)} ${n(h * 0.04)}`, st(C.paper, 6, 0.85));
  return o + O(x + w - 12, y + h * 0.58, 3, `fill="${C.green}"`);
}

function entrance(b: B, c: Ctx): string {
  return framed(b, c.side, (W, D) => {
    let o = R(W * 0.06, D * 0.34, W * 0.6, D * 0.56, f('#3D3226', C.ink, 1.4));
    o += P(Array.from({ length: Math.floor((W * 0.6) / 5) }, (_, k) => `M${n(W * 0.06 + 3 + k * 5)} ${n(D * 0.36)}v${n(D * 0.52)}`).join(''), st('#5A4A38', 1.2, 0.6));
    o += R(4, 4, W - 8, D * 0.22, f(C.wood, C.ink, 1.8));
    o += R(W * 0.28, 6, W * 0.3, D * 0.18, f('#4A2A22', C.ink, 1)) + R(W * 0.3, 7, W * 0.13, D * 0.16, `fill="${C.paper}"`) + R(W * 0.44, 7, W * 0.13, D * 0.16, `fill="#CFC4A8"`);
    o += O(W * 0.82, D * 0.6, Math.min(16, D * 0.16), f('#2B2622', C.ink, 1.6)) + P(`M${n(W * 0.82)} ${n(D * 0.6)}l9 -12M${n(W * 0.82)} ${n(D * 0.6)}l-4 -14`, st('#7A3A2A', 2.4));
    return o;
  });
}

function shelf(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, c.side, (W, D) => {
    let o = R(0, 0, W, D, f(C.wood, C.ink, 2));
    let x = 6;
    while (x < W - 14) { const bw = 8 + c.r() * 10; o += R(x, 4, bw, D - 8, f(['#4A2A22', '#2E3A33', '#3A3A50', C.paperDk][Math.floor(c.r() * 4)], C.ink, 0.8)); x += bw + 2; }
    return o;
  });
}

function cupboard(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, level(b), (W, D) => {
    let o = R(0, 0, W, D, f(C.woodDk, C.ink, 2.4)) + R(5, 5, W / 2 - 7, D - 10, f(C.wood, C.ink, 1.4)) + R(W / 2 + 2, 5, W / 2 - 7, D - 10, f(C.wood, C.ink, 1.4));
    o += R(12, 12, W / 2 - 21, D - 24, st(C.woodHi, 1, 0.5)) + R(W / 2 + 9, 12, W / 2 - 21, D - 24, st(C.woodHi, 1, 0.5));
    o += P(`M${n(W / 2 - 8)} ${n(D * 0.45)}v${n(D * 0.1)}M${n(W / 2 + 8)} ${n(D * 0.45)}v${n(D * 0.1)}`, st(INK.brassHi, 3)) + O(W / 2, D * 0.62, 2.6, `fill="${INK.brass}"`);
    return o;
  });
}

function board(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, level(b), (W, D) => {
    let o = R(0, 0, W, D, f(C.wood, C.ink, 2)) + R(4, 4, W - 8, D - 8, `fill="#7A5C3A"`);
    const k = Math.max(2, Math.floor(W / 30));
    for (let i = 0; i < k; i++) {
      const pw = Math.min(D - 10, 18 + c.r() * 10), ph = Math.min(D - 10, pw * 1.2);
      const px = 8 + (i * (W - 16)) / k + c.r() * 4, py = 5 + c.r() * Math.max(1, D - 10 - ph);
      const black = i === Math.floor(k / 2);
      o += `<g transform="rotate(${n((c.r() - 0.5) * 10)} ${n(px + pw / 2)} ${n(py + ph / 2)})">${R(px, py, pw, ph, f(C.paper, black ? '#111' : C.ink, black ? 2.4 : 0.6))}` +
        P(`M${n(px + 3)} ${n(py + ph * 0.4)}h${n(pw - 6)}M${n(px + 3)} ${n(py + ph * 0.6)}h${n(pw * 0.6)}`, st('#3A3229', 0.8, 0.7)) + '</g>' +
        O(px + pw / 2, py + 3, 1.8, `fill="${i % 2 ? C.red : INK.brassHi}"`);
    }
    return o;
  });
}

function windowObj(b: B, c: Ctx): string {
  return framed(b, level(b), (W, D) => {
    let o = R(0, 0, W, D, f(C.woodDk, C.ink, 2.4)) + R(4, 4, W - 8, D - 8, `fill="#22333D"`);
    o += R(4, 4, W - 8, (D - 8) * 0.45, `fill="${C.glass}" opacity="0.16"`);
    const panes = Math.max(2, Math.round(W / 70));
    o += P(Array.from({ length: panes - 1 }, (_, k) => `M${n(4 + ((W - 8) * (k + 1)) / panes)} 4v${n(D - 8)}`).join('') + `M4 ${n(D / 2)}h${n(W - 8)}`, st(C.woodDk, 3));
    o += P(Array.from({ length: panes }, (_, k) => `M${n(10 + ((W - 8) * k) / panes)} ${n(D - 8)}l${n(Math.min(14, D * 0.4))} ${n(-(D - 14))}`).join(''), st('#EAF2F6', 1.4, 0.35));
    let snowd = '';
    for (let i = 0; i < Math.floor(W / 14); i++) snowd += `M${n(6 + c.r() * (W - 12))} ${n(6 + c.r() * (D - 12))}h1.4`;
    o += P(snowd, `stroke="#E6ECEF" stroke-width="1.6" stroke-linecap="round" opacity="0.6"`);
    // cold light spilling in
    o += P(`M4 ${n(D)}L${n(W - 4)} ${n(D)}L${n(W + 30)} ${n(D + 110)}L${n(-30)} ${n(D + 110)}Z`, `fill="${C.glass}" opacity="0.06"`);
    return o;
  });
}

// ─────────────────────────────────────────────────────────────────── doors and wall boxes

function door(b: B, c: Ctx, kind: 'door' | 'firedoor' | 'shutter'): string {
  return framed(b, c.side, (W, D) => {
    let o = R(0, 0, W, D, `fill="#2A2621" opacity="0.6"`);
    if (kind === 'shutter') {
      o += R(0, 0, W, Math.min(16, D * 0.2), f(C.metal, C.ink, 2));
      o += P(Array.from({ length: Math.floor(W / 7) }, (_, k) => `M${n(3 + k * 7)} 1v${n(Math.min(16, D * 0.2) - 2)}`).join(''), st(C.metalDk, 1.4));
      const hz = Math.min(12, D * 0.12);
      o += R(0, Math.min(16, D * 0.2), W, hz, `fill="#C9A23A" opacity="0.85"`) + P(Array.from({ length: Math.floor(W / 14) }, (_, k) => `M${n(k * 14)} ${n(Math.min(16, D * 0.2) + hz)}l${n(hz)} ${n(-hz)}`).join(''), st('#141414', 5));
      const py = Math.min(16, D * 0.2) + hz + 10;
      if (D - py > 30) o += R(W * 0.2, py, W * 0.6, Math.min(D - py - 6, W * 0.45), f('#7A6248', C.ink, 1.6)) + P(Array.from({ length: 4 }, (_, k) => `M${n(W * 0.2)} ${n(py + 6 + k * 9)}h${n(W * 0.6)}`).join(''), st('#4A3A2A', 1.6));
      return o;
    }
    if (c.plainDoor) {
      // the plan draws the leaf; here the threshold, the worn floor and a mat
      return o + R(W * 0.12, D * 0.2, W * 0.76, D * 0.55, `fill="#2B2520" stroke="${C.ink}" stroke-width="1.2"${rx(3)}`) +
        P(Array.from({ length: Math.floor((W * 0.76) / 6) }, (_, k) => `M${n(W * 0.12 + 3 + k * 6)} ${n(D * 0.22)}v${n(D * 0.51)}`).join(''), st('#4A3E32', 1.2, 0.6));
    }
    const leafL = Math.min(W * 0.92, D * 0.95);
    const metal = kind === 'firedoor';
    o += R(0, 0, W, 8, f('#1A1714', C.ink, 1.4));
    o += P(`M${n(leafL)} 4A${n(leafL)} ${n(leafL)} 0 0 1 4 ${n(leafL)}`, `fill="none" stroke="${C.paper}" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.45"`);
    o += R(0, 4, 7, leafL, f(metal ? '#6B2C2A' : C.wood, C.ink, 1.6));
    if (metal) {
      o += P(`M7 ${n(leafL * 0.35)}h7v${n(leafL * 0.3)}h-7`, st(C.metalHi, 2));
      o += glow(W - 12, 14, 3.5, '#7FD39A', 1) + R(W - 30, 6, 18, 7, `fill="#2D6B45"`);
    } else o += O(9, leafL * 0.6, 2.4, `fill="${INK.brassHi}"`);
    return o;
  });
}

function panel(b: B, c: Ctx, kind: 'panel' | 'gauge' | 'fuses' | 'keypad'): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, level(b), (W, D) => {
    let o = R(0, 0, W, D, `${f('#3B4144', C.ink, 2)}${rx(3)}`) + R(4, 4, W - 8, D - 8, st(C.metalHi, 1, 0.5) + rx(2));
    if (kind === 'gauge') {
      const r = Math.min(W, D) * 0.3;
      o += O(W * 0.4, D * 0.5, r, f(C.paper, C.ink, 1.6));
      o += P(Array.from({ length: 9 }, (_, k) => { const a = Math.PI * (0.8 + (k / 8) * 1.4); return `M${n(W * 0.4 + Math.cos(a) * r * 0.8)} ${n(D * 0.5 + Math.sin(a) * r * 0.8)}L${n(W * 0.4 + Math.cos(a) * r)} ${n(D * 0.5 + Math.sin(a) * r)}`; }).join(''), st(C.ink, 1));
      o += P(`M${n(W * 0.4)} ${n(D * 0.5)}l${n(r * 0.6)} ${n(-r * 0.5)}`, st(C.red, 1.8));
      o += O(W * 0.8, D * 0.3, Math.min(W, D) * 0.12, st('#8E3A30', 3)) + P(`M${n(W * 0.8)} ${n(D * 0.3)}m-6 0h12m-6 -6v12`, st('#8E3A30', 1.6));
      o += P(`M${n(W * 0.8)} ${n(D)}v${n(-D * 0.3)}`, st(C.metalHi, 5));
    } else if (kind === 'fuses') {
      const rows = 3, cols = Math.max(3, Math.floor(W / 18));
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
        const sx = 8 + j * ((W - 16) / cols), sy = 10 + i * ((D - 20) / rows);
        o += R(sx + 1, sy, (W - 16) / cols - 3, (D - 20) / rows - 5, f(i === 1 && j === 2 ? C.red : '#C9C4B6', C.ink, 0.8));
      }
    } else {
      o += R(W * 0.18, D * 0.14, W * 0.64, D * 0.26, `fill="#1C2A26"`) + P(`M${n(W * 0.24)} ${n(D * 0.24)}h${n(W * 0.4)}M${n(W * 0.24)} ${n(D * 0.32)}h${n(W * 0.25)}`, st('#7FD1A8', 1.4, 0.8));
      o += P(Array.from({ length: 9 }, (_, k) => `M${n(W * 0.3 + (k % 3) * W * 0.2)} ${n(D * 0.52 + Math.floor(k / 3) * D * 0.13)}h2`).join(''), `stroke="${C.paper}" stroke-width="5" stroke-linecap="round" opacity="0.75"`);
      o += glow(W * 0.86, D * 0.2, 2.6, kind === 'keypad' ? '#7FD39A' : '#E0473F', 1);
    }
    return o;
  });
}

function drawers(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, level(b), (W, D) => {
    const cols = Math.max(1, Math.round(W / 56)), rows = Math.max(1, Math.round(D / 40));
    let o = R(0, 0, W, D, f(C.woodDk, C.ink, 2.4));
    const cw = (W - 6) / cols, ch = (D - 6) / rows;
    let k = 1;
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++, k++) {
      const dx = 3 + j * cw, dy = 3 + i * ch;
      o += R(dx + 1.5, dy + 1.5, cw - 3, ch - 3, f(C.wood, C.ink, 1.2)) + P(`M${n(dx + cw / 2 - 8)} ${n(dy + ch * 0.62)}h16`, st(INK.brassHi, 2.6)) +
        R(dx + cw / 2 - 8, dy + ch * 0.18, 16, Math.min(10, ch * 0.28), f(C.paper, C.ink, 0.5)) +
        (ch > 18 ? `<text x="${n(dx + cw / 2)}" y="${n(dy + ch * 0.18 + Math.min(10, ch * 0.28) - 2)}" text-anchor="middle" font-family="IBMPlexMono_500Medium, monospace" font-size="${n(Math.min(8, ch * 0.24))}" fill="${C.ink}">${k}</text>` : '');
    }
    return o;
  });
}

function drawer(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, c.side === 't' ? 'b' : c.side === 'b' ? 't' : c.side, (W, D) => {
    let o = R(0, 0, W, D, f(C.wood, C.ink, 2.4)) + R(6, 6, W - 12, D - 16, `fill="#1E1A16"`);
    const cols = 3, rows = 2, cw = (W - 16) / cols, ch = (D - 22) / rows;
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const cx = 8 + j * cw, cy = 8 + i * ch;
      o += R(cx + 1, cy + 1, cw - 2, ch - 2, f('#2C3330', C.ink, 0.8)) + rock(c.r, cx + cw / 2, cy + ch / 2, Math.min(cw, ch) * 0.28, C.rock, true) + R(cx + 3, cy + ch - 7, 10, 4, `fill="${C.paper}"`);
    }
    return o + R(0, D - 10, W, 10, f(C.woodHi, C.ink, 1.6)) + P(`M${n(W / 2 - 10)} ${n(D - 5)}h20`, st(INK.brassHi, 3));
  });
}

// ─────────────────────────────────────────────────────────────────── the bathhouse

function bench(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const along = w >= h;
  const k = 5;
  let o = shadow(x, y, w, h) + R(x, y, w, h, f(C.woodDk, C.ink, 2));
  let d = '';
  for (let i = 0; i < k; i++) d += along ? `M${n(x + 3)} ${n(y + ((i + 0.5) * h) / k)}h${n(w - 6)}` : `M${n(x + ((i + 0.5) * w) / k)} ${n(y + 3)}v${n(h - 6)}`;
  o += P(d, st(C.woodHi, Math.max(3, (along ? h : w) / k - 3)));
  if (c.snow) {
    o += R(x - 2, y - 2, w + 4, h + 4, `fill="${C.snow}"${rx(Math.min(w, h) * 0.3)}`);
    o += R(x + w * 0.18, y + h * 0.2, w * 0.36, h * 0.52, `fill="#E3E8EB"${rx(8)}`) + O(x + w * 0.68, y + h * 0.45, Math.min(w, h) * 0.13, `fill="#E3E8EB"`) + O(x + w * 0.8, y + h * 0.5, Math.min(w, h) * 0.13, `fill="#E3E8EB"`);
    o += R(x - 2, y - 2, w + 4, h + 4, `fill="none" stroke="${C.snowSh}" stroke-width="2" opacity="0.6"${rx(Math.min(w, h) * 0.3)}`);
  }
  return o;
}

function stove(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = R(x, y, w, h, f('#7A5638', C.ink, 2));
  o += P(Array.from({ length: Math.floor(w / 12) }, (_, k) => `M${n(x + 6 + k * 12)} ${n(y + 2)}v${n(h - 4)}`).join(''), st('#5B3E27', 1.2, 0.7));
  // tiers along the top and the right
  const t = Math.min(w, h) * 0.26;
  o += shadow(x, y, w, t * 0.9) + R(x, y, w, t, f(C.cedar, C.ink, 1.8)) + R(x + w - t, y, t, h, f(C.cedar, C.ink, 1.8));
  o += P(Array.from({ length: 3 }, (_, k) => `M${n(x + 3)} ${n(y + ((k + 0.5) * t) / 3)}h${n(w - t - 3)}M${n(x + w - t + ((k + 0.5) * t) / 3)} ${n(y + 3)}v${n(h - 6)}`).join(''), st('#B08058', 2.2, 0.7));
  // the stove and its stones
  const s = Math.min(w - t, h - t) * 0.55;
  const sx = x + 10, sy = y + h - s - 10;
  o += shadow(sx, sy, s, s) + R(sx, sy, s, s, `${f('#2A2A2A', C.ink, 2.2)}${rx(4)}`);
  for (let i = 0; i < 9; i++) o += O(sx + s * 0.2 + (i % 3) * s * 0.3 + (c.r() - 0.5) * 4, sy + s * 0.2 + Math.floor(i / 3) * s * 0.3 + (c.r() - 0.5) * 4, s * 0.13, f(i % 4 ? '#5E5953' : '#77706A', C.ink, 1));
  o += R(sx + s * 0.25, sy + s - 5, s * 0.5, 8, `fill="#E07A3A" opacity="0.8"`) + O(sx + s * 0.5, sy + s, s * 0.6, `fill="#E07A3A" opacity="0.1"`);
  o += O(x + w - t - 22, y + h - 24, 12, f('#6B4A2E', C.ink, 1.6)) + P(`M${n(x + w - t - 22)} ${n(y + h - 24)}l14 -18`, st('#8E6A44', 3));
  return o;
}

function thermometer(b: B): string {
  const { x, y, w, h } = b;
  const r = Math.min(w, h) * 0.34, cx = x + w / 2, cy = y + h * 0.42;
  return shadow(x + w * 0.1, y, w * 0.8, h) + R(x + w * 0.1, y, w * 0.8, h, `${f(C.woodDk, C.ink, 1.6)}${rx(4)}`) +
    O(cx, cy, r + 2, `fill="${INK.brass}"`) + O(cx, cy, r, f(C.paper, C.ink, 1)) +
    P(Array.from({ length: 7 }, (_, k) => { const a = Math.PI * (0.75 + k * 0.25); return `M${n(cx + Math.cos(a) * r * 0.75)} ${n(cy + Math.sin(a) * r * 0.75)}L${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r)}`; }).join(''), st(C.ink, 0.8)) +
    P(`M${n(cx)} ${n(cy)}l${n(r * 0.6)} ${n(-r * 0.35)}`, st(C.red, 1.6)) + R(x + w * 0.25, y + h * 0.78, w * 0.5, h * 0.12, `fill="${C.paper}"`);
}

function ladder(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = R(x, y, w, h, f(C.water, C.ink, 2.4));
  let rip = '';
  for (let i = 0; i < 10; i++) rip += `M${n(x + 6 + c.r() * (w - 20))} ${n(y + 10 + c.r() * (h - 20))}h${n(6 + c.r() * 10)}`;
  o += P(rip, st('#5F7A87', 1.2, 0.5));
  // the steel ladder going down into the water: rungs crowd together as they go deeper
  const l = x + w * 0.28, rr = x + w * 0.72;
  let rungs = '';
  for (let i = 0, yy = y + 14; yy < y + h - 6; i++, yy += Math.max(6, 18 - i * 2.2)) rungs += `M${n(l)} ${n(yy)}H${n(rr)}`;
  o += P(rungs, st(C.metalHi, 3)) + P(`M${n(l)} ${n(y)}V${n(y + h)}M${n(rr)} ${n(y)}V${n(y + h)}`, st(C.metalHi, 4));
  o += P(`M${n(l)} ${n(y + 14)}H${n(rr)}M${n(l)} ${n(y + 32)}H${n(rr)}M${n(l)} ${n(y + 48)}H${n(rr)}`, st('#EAF4F8', 2, 0.8));
  o += R(x, y + h * 0.7, w, h * 0.3, `fill="${C.water}" opacity="0.55"`);
  // hoops and the gate at the top
  o += P(`M${n(l)} ${n(y)}c${n(-w * 0.2)} -18 ${n(-w * 0.2)} -18 0 -22M${n(rr)} ${n(y)}c${n(w * 0.2)} -18 ${n(w * 0.2)} -18 0 -22`, st(C.metalHi, 3.4));
  o += R(x + 2, y - 7, w - 4, 7, f(C.metal, C.ink, 1.4)) + P(Array.from({ length: Math.floor(w / 9) }, (_, k) => `M${n(x + 6 + k * 9)} ${n(y - 6)}v5`).join(''), st(C.metalDk, 1.6));
  o += R(x + w - 14, y - 18, 12, 11, f('#2B3032', C.ink, 1)) + glow(x + w - 8, y - 12, 1.8, '#7FD39A');
  return o;
}

function pegs(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, level(b), (W, D) => {
    let o = R(0, 0, W, D, f(C.wood, C.ink, 2)) + P(`M4 ${n(D * 0.33)}h${n(W - 8)}M4 ${n(D * 0.66)}h${n(W - 8)}`, st(C.woodDk, 1.4));
    const k = 4;
    for (let i = 0; i < k; i++) o += R(6 + (i * (W - 12)) / k + 4, 4, (W - 12) / k - 8, D * 0.16, f(C.paper, C.ink, 0.6)) + O(6 + ((i + 0.5) * (W - 12)) / k, D * 0.36, 3, `fill="${C.metalHi}"`);
    // the boat hook along the plank, a lifebuoy on the last peg
    o += P(`M${n(W * 0.06)} ${n(D * 0.55)}L${n(W * 0.62)} ${n(D * 0.42)}`, st('#A89E8A', 4)) + P(`M${n(W * 0.62)} ${n(D * 0.42)}l8 -2q8 -2 6 8`, st(C.metalHi, 2.6));
    const r = Math.min(D * 0.36, W * 0.14);
    o += O(W * 0.82, D * 0.56, r, `fill="none" stroke="#E8E2D6" stroke-width="${n(r * 0.5)}"`) +
      O(W * 0.82, D * 0.56, r, `fill="none" stroke="${C.red}" stroke-width="${n(r * 0.5)}" stroke-dasharray="${n(r * 0.78)} ${n(r * 0.78)}"`);
    return o;
  });
}

function rail(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const along = w >= h;
  let o = shadow(x, y, w, h) + R(x, y, w, h, f(C.woodDk, C.ink, 2));
  const posts = Math.max(2, Math.round((along ? w : h) / 50));
  let d = '';
  for (let i = 0; i <= posts; i++) { const t = i / posts; d += along ? `M${n(x + 4 + t * (w - 8))} ${n(y + 2)}v${n(h - 4)}` : `M${n(x + 2)} ${n(y + 4 + t * (h - 8))}h${n(w - 4)}`; }
  o += P(d, st(C.woodHi, 6));
  o += along ? R(x + 2, y + h * 0.3, w - 4, h * 0.4, f(C.wood, C.ink, 1.2)) : R(x + w * 0.3, y + 2, w * 0.4, h - 4, f(C.wood, C.ink, 1.2));
  if (c.snow) o += along ? R(x, y + h * 0.28, w, h * 0.2, `fill="${C.snow}"${rx(4)}`) : R(x + w * 0.28, y, w * 0.2, h, `fill="${C.snow}"${rx(4)}`);
  return o;
}

function lockers(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = R(x, y, w, h, f('#3C342B', C.ink, 2));
  o += P(Array.from({ length: Math.floor(w / 10) }, (_, k) => `M${n(x + 5 + k * 10)} ${n(y + 4)}v${n(h - 8)}`).join(''), st('#2A231C', 3, 0.8));
  // the peg rail along the top and the right side, with what hangs on it
  const pegsTop = Math.max(3, Math.floor(w / 40)), pegsSide = Math.max(3, Math.floor(h / 44));
  o += R(x, y, w, 10, f(C.wood, C.ink, 1.4)) + R(x + w - 10, y, 10, h, f(C.wood, C.ink, 1.4));
  for (let i = 0; i < pegsTop; i++) {
    const px = x + 16 + (i * (w - 40)) / Math.max(1, pegsTop - 1);
    o += O(px, y + 5, 2.4, `fill="${C.metalHi}"`);
    if ((i * 7 + 3) % 3) o += P(`M${n(px - 11)} ${n(y + 10)}h22l4 ${n(26 + (i % 2) * 8)}h-30z`, f(['#3A4A5A', '#5A4A3A', '#2E3A33', '#6A6A60'][i % 4], C.ink, 1.2));
  }
  for (let i = 0; i < pegsSide; i++) {
    const py = y + 22 + (i * (h - 44)) / Math.max(1, pegsSide - 1);
    o += O(x + w - 5, py, 2.4, `fill="${C.metalHi}"`);
    if ((i * 5 + 1) % 3 === 0) o += P(`M${n(x + w - 10)} ${n(py - 11)}v22l${n(-28)} 4v-30z`, f(['#3A4A5A', '#B9B2A0', '#5A4A3A'][i % 3], C.ink, 1.2));
  }
  const bw = Math.min(46, w * 0.2);
  o += shadow(x + w * 0.4, y + h * 0.2, bw, h * 0.6) + R(x + w * 0.4, y + h * 0.2, bw, h * 0.6, f(C.wood, C.ink, 1.8)) + P(`M${n(x + w * 0.4 + bw / 3)} ${n(y + h * 0.2 + 3)}v${n(h * 0.6 - 6)}M${n(x + w * 0.4 + (2 * bw) / 3)} ${n(y + h * 0.2 + 3)}v${n(h * 0.6 - 6)}`, st(C.woodDk, 1.4));
  return o;
}

// ─────────────────────────────────────────────────────────────────── outdoors

function gate(b: B, c: Ctx): string {
  return framed(b, level(b), (W, D) => {
    let o = R(0, D * 0.55, W, D * 0.45, `fill="#000" opacity="0.25"`);
    o += R(0, 0, 8, D, f(C.metalDk, C.ink, 1.4)) + R(W - 8, 0, 8, D, f(C.metalDk, C.ink, 1.4)) + R(8, 4, W - 16, D - 8, st(C.metalHi, 3));
    o += P(Array.from({ length: Math.floor((W - 16) / 9) }, (_, k) => `M${n(12 + k * 9)} 6v${n(D - 12)}`).join(''), st(C.metal, 2.4));
    o += P(`M8 ${n(D * 0.5)}h${n(W - 16)}`, st(C.metalHi, 2.4));
    o += R(W * 0.62, D * 0.3, W * 0.2, D * 0.3, `${f('#2B3032', C.ink, 1.2)}${rx(2)}`) + glow(W * 0.72, D * 0.38, 2, '#7FD39A') +
      P(Array.from({ length: 6 }, (_, k) => `M${n(W * 0.66 + (k % 3) * W * 0.05)} ${n(D * 0.46 + Math.floor(k / 3) * D * 0.06)}h1`).join(''), `stroke="${C.paper}" stroke-width="2.4" stroke-linecap="round"`);
    if (c.snow) o += P(`M0 ${n(D)}q${n(W * 0.2)} ${n(-D * 0.18)} ${n(W * 0.45)} ${n(-D * 0.06)}t${n(W * 0.55)} ${n(-D * 0.02)}V${n(D)}Z`, `fill="${C.snow}"`) + R(8, 0, W - 16, 5, `fill="${C.snow}"`);
    return o;
  });
}

function barrier(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const bx = x + 8, by = y + h * 0.3;
  let o = shadow(bx, by, w * 0.2, h * 0.4) + R(bx, by, w * 0.2, h * 0.4, `${f('#8E8A3A', C.ink, 1.8)}${rx(3)}`) + P(`M${n(bx)} ${n(by)}l${n(w * 0.2)} ${n(h * 0.4)}`, st('#141414', 3, 0.5));
  o += P(`M${n(bx + w * 0.1)} ${n(by + h * 0.2)}H${n(x + w - 4)}`, st('#E8E2D6', 7)) + P(`M${n(bx + w * 0.1)} ${n(by + h * 0.2)}H${n(x + w - 4)}`, `stroke="${C.red}" stroke-width="7" stroke-dasharray="14 14"`);
  const px = x + w * 0.4, py = y + h * 0.82;
  o += O(px, py, 6, f(C.metalDk, C.ink, 1.4)) + R(px - 4, py - 22, 18, 10, `${f('#2B3032', C.ink, 1.2)}${rx(2)}`) + glow(px + 12, py - 17, 1.6, '#E0473F');
  o += P(`M${n(px + 14)} ${n(py - 17)}L${n(px + 70)} ${n(py - 50)}L${n(px + 80)} ${n(py - 14)}Z`, `fill="${C.glass}" opacity="0.07"`);
  if (c.snow) o += R(bx + 2, by + 2, w * 0.2 - 4, h * 0.12, `fill="${C.snow}"${rx(3)}`);
  return o;
}

function car(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const along = w >= h; // the car lies along the long side
  return shadow(x + 4, y + 4, w - 8, h - 8, Math.min(w, h) * 0.3) + framed({ x, y, w, h }, along ? 'l' : 't', (W, D) => {
    // local: W across the car, D along it (front at D=0)
    const m = 4;
    let o = R(-2, D * 0.16, 7, D * 0.16, `fill="#111"`) + R(W - 5, D * 0.16, 7, D * 0.16, `fill="#111"`) + R(-2, D * 0.68, 7, D * 0.16, `fill="#111"`) + R(W - 5, D * 0.68, 7, D * 0.16, `fill="#111"`);
    o += R(m, m, W - 2 * m, D - 2 * m, `${f('#3F4A45', C.ink, 2.2)}${rx(W * 0.3)}`);
    o += P(`M${n(W * 0.18)} ${n(D * 0.3)}L${n(W * 0.82)} ${n(D * 0.3)}L${n(W * 0.76)} ${n(D * 0.4)}L${n(W * 0.24)} ${n(D * 0.4)}Z`, f('#1C2830', C.ink, 1.2));
    o += P(`M${n(W * 0.24)} ${n(D * 0.78)}L${n(W * 0.76)} ${n(D * 0.78)}L${n(W * 0.8)} ${n(D * 0.86)}L${n(W * 0.2)} ${n(D * 0.86)}Z`, f('#1C2830', C.ink, 1.2));
    if (c.snow) o += R(W * 0.16, D * 0.4, W * 0.68, D * 0.38, `fill="${C.snow}"${rx(W * 0.12)}`) + R(W * 0.14, m + 2, W * 0.72, D * 0.24, `fill="${C.snow}"${rx(W * 0.2)}`) + R(W * 0.2, D * 0.86, W * 0.6, D * 0.08, `fill="${C.snow}"${rx(4)}`);
    else o += R(W * 0.2, D * 0.42, W * 0.6, D * 0.34, f('#4A5650', C.ink, 1));
    return o;
  });
}

function van(b: B, c: Ctx, open = false): string {
  const { x, y, w, h } = b;
  const m = open ? 0 : Math.min(w, h) * 0.12;
  const vb = { x: x + m, y: y + m, w: w - 2 * m, h: h - 2 * m };
  let o = open ? '' : R(x, y, w, h, `fill="#2E2D2A" opacity="0.5"`);
  o += shadow(vb.x, vb.y, vb.w, vb.h, 10);
  o += framed(vb, vb.w >= vb.h ? 'l' : 't', (W, D) => {
    // local: W across, D along, the cab at D=0
    let g = R(-3, D * 0.1, 8, D * 0.12, `fill="#111"`) + R(W - 5, D * 0.1, 8, D * 0.12, `fill="#111"`) + R(-3, D * 0.74, 8, D * 0.12, `fill="#111"`) + R(W - 5, D * 0.74, 8, D * 0.12, `fill="#111"`);
    g += R(0, 0, W, D, `${f('#BDB9AE', C.ink, 2.4)}${rx(Math.min(16, W * 0.12))}`);
    if (open) {
      g += R(10, 10, W - 20, D - 20, f('#3A3128', C.ink, 1.4)) + P(Array.from({ length: Math.floor((W - 20) / 14) }, (_, k) => `M${n(17 + k * 14)} ${n(D * 0.5)}V${n(D - 12)}`).join(''), st('#2A231C', 3, 0.8));
      g += R(10, D * 0.48, W - 20, 6, `fill="#8E8A80"`);
      g += R(4, 0, W - 8, 8, f('#1C2830', C.ink, 1));
      g += R(-W * 0.02, D - 4, W * 0.5, 6, f('#A8A498', C.ink, 1.4)) + R(W * 0.52, D - 4, W * 0.5, 6, f('#A8A498', C.ink, 1.4));
    } else {
      g += P(`M${n(W * 0.08)} ${n(D * 0.06)}H${n(W * 0.92)}L${n(W * 0.86)} ${n(D * 0.16)}H${n(W * 0.14)}Z`, f('#1C2830', C.ink, 1.2));
      g += R(W * 0.1, D * 0.2, W * 0.8, D * 0.74, st('#8E8A80', 1.4)) + P(Array.from({ length: 4 }, (_, k) => `M${n(W * 0.15)} ${n(D * (0.32 + k * 0.16))}H${n(W * 0.85)}`).join(''), st('#6E6A62', 2.4));
      if (c.snow) g += R(W * 0.14, D * 0.5, W * 0.5, D * 0.3, `fill="${C.snow}" opacity="0.7"${rx(10)}`);
    }
    return g;
  });
  return o;
}

function cab(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  // the front is on the near side of the van's long axis (left of the cab here: the cab sits at the van's front end)
  return R(x, y, w, h, f('#2C2620', C.ink, 1.6)) + framed(b, 'l', (W, D) => {
    let o = R(0, 0, W, D * 0.18, f('#1E1E1E', C.ink, 1.6));
    for (let i = 0; i < 2; i++) {
      const sx = W * (0.08 + i * 0.5), sw = W * 0.38;
      o += shadow(sx, D * 0.36, sw, D * 0.5, 6) + R(sx, D * 0.36, sw, D * 0.5, `${f(C.cloth, C.ink, 1.8)}${rx(8)}`) + R(sx + 4, D * 0.72, sw - 8, D * 0.14, `${f('#36424A', C.ink, 1.2)}${rx(5)}`);
    }
    o += O(W * 0.27, D * 0.28, Math.min(W, D) * 0.1, st('#151515', 4)) + P(`M${n(W * 0.27 - Math.min(W, D) * 0.1)} ${n(D * 0.28)}h${n(Math.min(W, D) * 0.2)}`, st('#151515', 2));
    return o;
  });
}

function glovebox(b: B): string {
  const { x, y, w, h } = b;
  return R(x, y, w, h, f('#1E1E1E', C.ink, 2)) + R(x + w * 0.1, y + h * 0.15, w * 0.8, h * 0.45, f('#0E0E0E', C.ink, 1.4)) +
    R(x + w * 0.08, y + h * 0.6, w * 0.84, h * 0.32, f('#33312E', C.ink, 1.6)) + P(`M${n(x + w * 0.4)} ${n(y + h * 0.7)}h${n(w * 0.2)}`, st(C.metalHi, 2.4)) +
    R(x + w * 0.2, y + h * 0.22, w * 0.3, h * 0.12, `fill="#4A3A2A"`) + O(x + w * 0.7, y + h * 0.36, 5, f('#5B6264', C.ink, 1));
}

function tools(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = R(x, y, w, h, `fill="#2E2D2A" opacity="0.45"`);
  // pipe offcuts, in bundles
  for (let k = 0; k < 3; k++) {
    const px = x + 12 + c.r() * w * 0.5, py = y + 12 + k * (h - 24) / 3, len = w * (0.22 + c.r() * 0.18);
    let d = '';
    for (let i = 0; i < 5; i++) { const sh = (c.r() - 0.5) * 30; d += `M${n(px + sh)} ${n(py + i * 6 + (c.r() - 0.5) * 2)}h${n(len * (0.7 + c.r() * 0.3))}`; }
    o += P(d, `stroke="#000" stroke-width="6" opacity="0.3" transform="translate(4 6)"`) + P(d, st(k === 1 ? '#B07A4A' : '#8E9494', 5));
  }
  // a gas bottle, toolboxes, a coil of hose
  const gx = x + w * 0.82, gy = y + h * 0.35, gr = Math.min(h * 0.2, 26);
  o += O(gx + 4, gy + 6, gr, `fill="#000" opacity="0.3"`) + O(gx, gy, gr, f('#9A3A2E', C.ink, 2)) + O(gx, gy, gr * 0.4, f(C.metalHi, C.ink, 1.2));
  o += shadow(x + w * 0.62, y + h * 0.6, 70, 34) + R(x + w * 0.62, y + h * 0.6, 70, 34, `${f('#7A2E26', C.ink, 1.8)}${rx(3)}`) + P(`M${n(x + w * 0.62 + 20)} ${n(y + h * 0.6 + 17)}h30`, st('#1A1A1A', 4));
  o += O(x + w * 0.5, y + h * 0.7, Math.min(h * 0.2, 30), st('#2D2D2D', 6)) + O(x + w * 0.5, y + h * 0.7, Math.min(h * 0.2, 30) * 0.65, st('#2D2D2D', 6));
  return o;
}

function slipway(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = R(x, y, w, h, f('#5B5853', C.ink, 2));
  o += P(Array.from({ length: Math.floor(h / 12) }, (_, k) => `M${n(x + 4)} ${n(y + 8 + k * 12)}h${n(w - 8)}`).join(''), st('#3E3C38', 2, 0.8));
  o += R(x, y + h * 0.72, w, h * 0.28, `fill="${C.water}" opacity="0.6"`);
  if (c.snow) o += R(x, y, w, h * 0.3, `fill="${C.snow}" opacity="0.75"`);
  // the bench, and the lamp post that lights it
  o += shadow(x + w * 0.56, y + h * 0.34, w * 0.36, h * 0.16) + R(x + w * 0.56, y + h * 0.34, w * 0.36, h * 0.16, f(C.wood, C.ink, 1.6)) + P(`M${n(x + w * 0.58)} ${n(y + h * 0.39)}h${n(w * 0.32)}M${n(x + w * 0.58)} ${n(y + h * 0.45)}h${n(w * 0.32)}`, st(C.woodHi, 2.2));
  if (c.snow) o += R(x + w * 0.56, y + h * 0.34, w * 0.36, h * 0.06, `fill="${C.snow}"${rx(3)}`);
  o += O(x + w * 0.14, y + h * 0.18, 6, f(C.metalDk, C.ink, 1.4)) + glow(x + w * 0.14, y + h * 0.18, 4, INK.lamp, 1);
  return o;
}

function shop(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, level(b), (W, D) => {
    let o = R(0, 0, W, D, f('#24201C', C.ink, 2.2));
    o += P(Array.from({ length: Math.ceil(W / 16) }, (_, k) => `M${n(k * 16)} 0h8v${n(D * 0.22)}h-8z`).join(''), `fill="${C.red}" opacity="0.85"`);
    o += R(6, D * 0.3, W * 0.62, D * 0.62, `fill="${INK.lamp}" opacity="0.28"`) + R(6, D * 0.3, W * 0.62, D * 0.62, st(C.woodDk, 3));
    // a model ship in the window, bottles on a shelf
    const sx = W * 0.12, sy = D * 0.7;
    o += P(`M${n(sx)} ${n(sy)}h${n(W * 0.3)}l-10 10h${n(-W * 0.3 + 20)}z`, `fill="${C.ink}"`) + P(`M${n(sx + W * 0.1)} ${n(sy)}v${n(-D * 0.3)}l${n(W * 0.12)} ${n(D * 0.24)}z`, `fill="${C.ink}" opacity="0.8"`);
    o += R(W * 0.74, D * 0.3, W * 0.2, D * 0.66, f(C.woodDk, C.ink, 1.6)) + O(W * 0.78, D * 0.64, 2, `fill="${INK.brassHi}"`);
    return o;
  });
}

function saw(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = shadow(x, y, w, h) + R(x, y, w, h, f(C.metal, C.ink, 2.2)) + R(x + 6, y + 6, w - 12, h - 12, f('#6B6F6E', C.ink, 1));
  const r = Math.min(w, h) * 0.3, cx = x + w * 0.32, cy = y + h * 0.5;
  let teeth = '';
  for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, a2 = ((i + 0.5) / 36) * Math.PI * 2; teeth += `${i ? 'L' : 'M'}${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r)}L${n(cx + Math.cos(a2) * r * 1.07)} ${n(cy + Math.sin(a2) * r * 1.07)}`; }
  o += P(teeth + 'Z', f('#B9BEBD', C.ink, 1)) + O(cx, cy, r * 0.2, f(C.metalDk, C.ink, 1)) + R(cx - r * 1.1, cy - 5, r * 2.2, 10, `fill="#1A1A1A" opacity="0.5"`);
  o += rock(c.r, x + w * 0.72, y + h * 0.48, Math.min(w, h) * 0.2, '#5A5650', true);
  let dust = '';
  for (let i = 0; i < 40; i++) dust += `M${n(cx + (c.r() - 0.5) * r * 3)} ${n(cy + r + c.r() * (h * 0.2))}h1.4`;
  return o + P(dust, `stroke="${C.metalHi}" stroke-width="1.6" stroke-linecap="round" opacity="0.5"`);
}

function etch(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = shadow(x, y, w, h) + R(x, y, w, h, f(C.woodDk, C.ink, 2.2));
  const k = 3;
  for (let i = 0; i < k; i++) {
    const tx = x + 10 + i * (w * 0.6) / k, tw = (w * 0.6) / k - 10;
    o += R(tx, y + h * 0.2, tw, h * 0.6, `${f('#D5D1C4', C.ink, 1.4)}${rx(4)}`) + R(tx + 4, y + h * 0.2 + 4, tw - 8, h * 0.6 - 8, `fill="#5E6B5A" opacity="0.85"${rx(3)}`);
    if (i === 1) o += rock(c.r, tx + tw / 2, y + h * 0.5, Math.min(tw, h) * 0.18, '#7A746A', true);
  }
  for (let i = 0; i < 3; i++) o += O(x + w * (0.72 + i * 0.08), y + h * (0.35 + (i % 2) * 0.3), Math.min(10, h * 0.12), f(['#4A6A7A', '#7A5A2A', '#3A3A3A'][i], C.ink, 1.2));
  return o;
}

function floorSpot(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let d = '';
  for (let i = 0; i < 6; i++) { const yy = y + h * (0.25 + i * 0.09); d += `M${n(x + w * 0.1)} ${n(yy)}q${n(w * 0.4)} ${n((c.r() - 0.5) * 12)} ${n(w * 0.8)} ${n((c.r() - 0.5) * 8)}`; }
  return R(x, y, w, h, `fill="#4A4842" opacity="0.35"`) + P(d, st('#1A1916', 2, 0.45)) +
    O(x + w * 0.7, y + h * 0.8, Math.min(w, h) * 0.1, st('#24231F', 2)) + P(`M${n(x + w * 0.7 - 6)} ${n(y + h * 0.8)}h12M${n(x + w * 0.7)} ${n(y + h * 0.8 - 6)}v12`, st('#24231F', 1.2));
}

function generic(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  if (c.r() < 0.5) {
    // a crate
    let o = shadow(x, y, w, h) + R(x, y, w, h, f(C.wood, C.ink, 2.2));
    o += P(Array.from({ length: Math.floor(h / 16) }, (_, k) => `M${n(x + 2)} ${n(y + 16 + k * 16)}h${n(w - 4)}`).join(''), st(C.woodDk, 1.4));
    // W27-E: a crate with two rope straps (it was crossed out with an X, which read as a placeholder box)
    return o + P(`M${n(x + w * 0.28)} ${n(y)}v${n(h)}M${n(x + w * 0.72)} ${n(y)}v${n(h)}`, st('#B9A97E', 3, 0.75)) + papers(c.r, x + w * 0.36, y + 6, w * 0.3, h - 12, 1);
  }
  // a table under a cloth
  return shadow(x, y, w, h, 6) + R(x, y, w, h, `${f('#5A5248', C.ink, 2)}${rx(6)}`) + P(`M${n(x + 8)} ${n(y + h * 0.3)}q${n(w * 0.3)} ${n(h * 0.2)} ${n(w * 0.6)} 0t${n(w * 0.3)} 6`, st('#7A7266', 2.4, 0.7)) + papers(c.r, x + 8, y + 8, w - 16, h - 16, 1);
}

// ─────────────────────────────────────────────────────────────────── the dispatcher

export function drawObject(kind: ObjKind, b: B, c: Ctx): string {
  switch (kind) {
    case 'vitrine': return vitrine(b, c);
    case 'vitrines': return vitrines(b, c);
    case 'desk': return desk(b, c);
    case 'pc': return pc(b, c);
    case 'phone': return phone(b, c);
    case 'printer': return printer(b);
    case 'screens': return screens(b, c);
    case 'logbook': return logbook(b, c);
    case 'weather': return weather(b);
    case 'door': case 'firedoor': case 'shutter': return door(b, c, kind);
    case 'panel': case 'gauge': case 'fuses': case 'keypad': return panel(b, c, kind);
    case 'drawers': return drawers(b, c);
    case 'drawer': return drawer(b, c);
    case 'cupboard': return cupboard(b, c);
    case 'board': return board(b, c);
    case 'window': return windowObj(b, c);
    case 'entrance': return entrance(b, c);
    case 'shelf': return shelf(b, c);
    case 'bench': return bench(b, c);
    case 'stove': return stove(b, c);
    case 'thermometer': return thermometer(b);
    case 'ladder': return ladder(b, c);
    case 'pegs': return pegs(b, c);
    case 'rail': return rail(b, c);
    case 'lockers': return lockers(b, c);
    case 'gate': return gate(b, c);
    case 'barrier': return barrier(b, c);
    case 'car': return car(b, c);
    case 'van': return van(b, c);
    case 'vanopen': return van(b, c, true);
    case 'cab': return cab(b, c);
    case 'glovebox': return glovebox(b);
    case 'tools': return tools(b, c);
    case 'slipway': return slipway(b, c);
    case 'shop': return shop(b, c);
    case 'saw': return saw(b, c);
    case 'etch': return etch(b, c);
    case 'floor': return floorSpot(b, c);
    // W27-E
    case 'armchair': return F.armchair(b, c);
    case 'chesstable': return F.chesstable(b, c);
    case 'table': return F.table(b, c);
    case 'counter': return F.counter(b, c);
    case 'sorting': return F.sorting(b, c);
    case 'frame': return F.frame(b);
    case 'kettle': return F.kettle(b, c);
    case 'tray': return F.tray(b, c);
    case 'postbox': return F.postbox(b);
    case 'busstop': return F.busstop(b, c);
    case 'house': return F.house(b, c);
    case 'houselit': return F.house(b, c, true);
    case 'caddy': return F.caddy(b, c);
    case 'mat': return F.mat(b, c);
    case 'lantern': return F.lantern(b);
    case 'clipboard': return F.clipboard(b);
    case 'drying': return F.drying(b, c);
    case 'lounge': return F.lounge(b, c);
    case 'beds': return F.beds(b, c);
    case 'bed': return F.beds(b, c, 1);
    case 'wardbed': return F.beds(b, c, 1, true);
    case 'sink': return F.sink(b, c);
    case 'register': return F.register(b, c);
    case 'rings': return F.rings(b, c);
    case 'cardindex': return F.cardindex(b, c);
    case 'shed': return F.shed(b, c);
    case 'boat': return F.boat(b, c);
    case 'lines': return F.lines(b, c);
    case 'signal': return F.signal(b, c);
    case 'recorder': return F.recorder(b, c);
    case 'nets': return F.nets(b, c);
    case 'cliff': return F.cliff(b, c);
    case 'poster': return F.poster(b, c);
    // W28-P
    case 'pedestal': return F.pedestal(b);
    case 'museumbench': return F.museumBench(b);
    case 'cylinders': return F.cylinders(b, c);
    case 'trolley': return F.trolley(b, c);
    case 'crates': return F.crates(b, c);
    case 'stairs': return F.stairs(b);
    case 'filing': return F.filing(b, c);
    case 'radiator': return F.radiator(b, c);
    case 'plant': return F.plant(b, c);
    case 'lamppost': return F.lamppost(b);
    case 'trays': return F.trays(b, c);
    case 'drums': return F.drums(b, c);
    case 'boiler': return F.boiler(b);
    case 'pipes': return F.pipes(b, c);
    case 'easel': return F.easel(b, c);
    default: return generic(b, c);
  }
}

export { rng };
