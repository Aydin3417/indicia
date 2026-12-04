// W27-E: furniture for the rooms of the art-less cases (Return to Sender, Night Passage), so no rectangle of theirs is
// drawn as a crossed crate any more. Same house style as objects.ts: top-down ink on dark paper, wood and brass, one
// warm lamp; wall-hung things face-on. Each drawer stays inside its rectangle (plan units 1000 × 820) and keeps its
// element count small (a plate has a budget, procedural.test.ts).
import { INK, n } from './svg';
import { C, O, P, R, chair, f, framed, glow, level, papers, rx, shadow, st, type B, type Ctx } from './objects';

const leather = '#3B2F27';
const leatherHi = '#5C4838';

/** A wing armchair, its high back to the wall. */
export function armchair(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h, 8) + framed(b, c.side, (W, D) => {
    const back = D * 0.3, arm = Math.min(W * 0.2, 22);
    let o = R(0, 0, W, D, `${f(leather, C.ink, 2.2)}${rx(10)}`);
    o += R(arm * 0.4, 2, W - arm * 0.8, back, `${f('#2E241D', C.ink, 1.4)}${rx(8)}`);
    o += R(2, back * 0.5, arm, D - back * 0.5 - 4, `${f(leatherHi, C.ink, 1.4)}${rx(8)}`) + R(W - arm - 2, back * 0.5, arm, D - back * 0.5 - 4, `${f(leatherHi, C.ink, 1.4)}${rx(8)}`);
    o += R(arm + 3, back + 2, W - arm * 2 - 6, D - back - 8, `${f('#4A3A2E', C.ink, 1.2)}${rx(6)}`);
    // buttoned back, a lace cover over it, and the lamp catching the arm
    o += P(Array.from({ length: 4 }, (_, k) => `M${n(W * (0.3 + k * 0.13))} ${n(back * 0.5)}h0.1`).join(''), `stroke="#0F0C09" stroke-width="3" stroke-linecap="round"`);
    o += R(W * 0.36, 4, W * 0.28, back * 0.55, `fill="${C.paper}" opacity="0.35"${rx(2)}`);
    return o + P(`M${n(arm * 0.5)} ${n(back)}v${n(D * 0.4)}`, st('#8A6E50', 2, 0.5));
  });
}

/** The chess table under the window: a board mid-game, a green-shaded lamp, an exercise book, two chairs. */
export function chesstable(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const s = Math.min(w, h) * 0.56;
  const bx = x + w * 0.42 - s / 2, by = y + h / 2 - s / 2;
  const q = s / 8;
  let dark = '';
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) dark += `M${n(bx + i * q)} ${n(by + j * q)}h${n(q)}v${n(q)}h${n(-q)}z`;
  let white = '', black = '';
  for (let k = 0; k < 11; k++) {
    const i = Math.floor(c.r() * 8), j = Math.floor(c.r() * 8);
    const piece = `M${n(bx + (i + 0.5) * q - q * 0.3)} ${n(by + (j + 0.5) * q)}a${n(q * 0.3)} ${n(q * 0.3)} 0 1 0 ${n(q * 0.6)} 0a${n(q * 0.3)} ${n(q * 0.3)} 0 1 0 ${n(-q * 0.6)} 0`;
    if (k % 2) white += piece; else black += piece;
  }
  return shadow(x + 4, y + 4, w - 8, h - 8, 4) +
    R(x + 4, y + 4, w - 8, h - 8, `${f(C.wood, C.ink, 2)}${rx(4)}`) +
    R(bx - 3, by - 3, s + 6, s + 6, f('#C9B48A', C.ink, 1.4)) + P(dark, `fill="#4A3524"`) +
    P(white, `fill="#E8DCC0" stroke="${C.ink}" stroke-width="0.8"`) + P(black, `fill="#17120D" stroke="#7A6248" stroke-width="0.8"`) +
    // the exercise book, open, green ink lines
    `<g transform="rotate(-8 ${n(x + w * 0.83)} ${n(y + h * 0.68)})">` + R(x + w * 0.74, y + h * 0.5, w * 0.2, h * 0.34, f(C.paper, C.ink, 0.8)) +
    P(`M${n(x + w * 0.76)} ${n(y + h * 0.58)}h${n(w * 0.14)}M${n(x + w * 0.76)} ${n(y + h * 0.66)}h${n(w * 0.11)}M${n(x + w * 0.76)} ${n(y + h * 0.74)}h${n(w * 0.13)}`, st('#3C6A4A', 1.4, 0.8)) + '</g>' +
    // the lamp, still burning
    O(x + w * 0.85, y + h * 0.24, Math.min(w, h) * 0.12, f('#2F5A3E', C.ink, 1.6)) + glow(x + w * 0.85, y + h * 0.24, Math.min(w, h) * 0.05, INK.lamp, 1.1);
}

/** A plain wooden table with chairs round it (a kitchen, a club). */
export function table(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const m = Math.min(w, h) * 0.18;
  const tx = x + m, ty = y + m * 0.7, tw = w - m * 2, th = h - m * 1.4;
  let o = shadow(tx, ty, tw, th, 4) + R(tx, ty, tw, th, `${f(C.woodHi, C.ink, 2)}${rx(3)}`);
  o += P(Array.from({ length: Math.max(1, Math.floor(th / 14)) }, (_, k) => `M${n(tx + 3)} ${n(ty + 7 + k * 14)}h${n(tw - 6)}`).join(''), st(C.woodDk, 1, 0.5));
  const cs = Math.min(m * 1.4, 30);
  o += chair(x + w * 0.3, y + m * 0.4, cs) + chair(x + w * 0.7, y + h - m * 0.4, cs, false);
  // an oilcloth runner, a cup and its ring, a folded paper
  o += R(tx + tw * 0.35, ty, tw * 0.3, th, `fill="#5E6B5A" opacity="0.35"`);
  o += O(tx + tw * 0.22, ty + th * 0.4, Math.min(8, th * 0.14), f('#D8CFB8', C.ink, 1.2)) + O(tx + tw * 0.22, ty + th * 0.4, Math.min(4, th * 0.07), `fill="#3A2A1C"`);
  return o + papers(c.r, tx + tw * 0.62, ty + 4, tw * 0.3, th - 8, 1);
}

/** A post-office counter along the wall: forms, a brass bell, a letter scale, the glass screen. */
export function counter(b: B, c: Ctx): string {
  // a counter runs along its long edge, whichever wall is nearest
  const wide = b.w >= b.h, along = c.side === 't' || c.side === 'b';
  const side = wide === along ? c.side : wide ? 't' : 'l';
  return shadow(b.x, b.y, b.w, b.h) + framed(b, side, (W, D) => {
    const top = D * 0.62;
    let o = R(0, 0, W, top, f('#4A3828', C.ink, 2.2)) + R(0, top - 8, W, 8, f(C.woodHi, C.ink, 1.4));
    o += R(0, top, W, 4, `fill="${C.glass}" opacity="0.35"`);
    o += P(Array.from({ length: Math.max(2, Math.floor(W / 70)) }, (_, k) => `M${n(30 + k * 70)} 6v${n(top - 16)}`).join(''), st('#2A1F15', 1.4, 0.6));
    o += papers(c.r, W * 0.08, 6, W * 0.4, top - 16, Math.max(2, Math.round(W / 120)));
    // the scale and the bell
    const sc = Math.min(top, W * 0.4);
    o += R(W * 0.62, top / 2 - sc * 0.2, sc * 0.5, sc * 0.4, f('#6E6A60', C.ink, 1.2)) + O(W * 0.62 + sc * 0.25, top / 2, sc * 0.16, f(C.metalHi, C.ink, 1));
    o += O(W * 0.84, top * 0.5, Math.min(9, top * 0.16), f(INK.brass, C.ink, 1.2)) + O(W * 0.84, top * 0.5, 2, `fill="${INK.brassHi}"`);
    return o + (D - top > 26 ? R(W * 0.1, top + 10, W * 0.8, 4, `fill="#000" opacity="0.25"`) : '');
  });
}

/** The sorting table: bundles of letters under rubber bands, a canvas mail sack slumped against it. */
export function sorting(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = shadow(x, y, w * 0.82, h, 3) + R(x, y, w * 0.82, h, f(C.wood, C.ink, 2.2));
  // a frame of pigeonholes along the far edge
  const ph = h * 0.22;
  o += R(x + 4, y + 4, w * 0.82 - 8, ph, f(C.woodDk, C.ink, 1.4)) +
    P(Array.from({ length: Math.max(3, Math.floor(w / 34)) }, (_, k) => `M${n(x + 4 + (k + 1) * ((w * 0.82 - 8) / (Math.max(3, Math.floor(w / 34)) + 1)))} ${n(y + 4)}v${n(ph)}`).join(''), st(C.ink, 1.4));
  o += papers(c.r, x + 10, y + ph + 10, w * 0.7, h - ph - 20, Math.max(3, Math.round(w / 70)));
  o += P(`M${n(x + w * 0.2)} ${n(y + ph + 14)}v${n(h * 0.4)}M${n(x + w * 0.46)} ${n(y + ph + 18)}v${n(h * 0.36)}`, st(INK.stamp, 2, 0.6));
  // the sack
  const sx = x + w * 0.91, sy = y + h * 0.6, sr = Math.min(w * 0.09, h * 0.28);
  return o + `<ellipse cx="${n(sx)}" cy="${n(sy)}" rx="${n(sr)}" ry="${n(sr * 1.3)}" ${f('#8A7E62', C.ink, 1.8)}/>` +
    P(`M${n(sx - sr * 0.6)} ${n(sy - sr * 0.9)}q${n(sr * 0.6)} ${n(sr * 0.5)} ${n(sr * 1.2)} 0`, st('#4A4232', 1.4, 0.8));
}

/** A framed photograph on the wall, face-on: a mat, two figures in the print. */
export function frame(b: B): string {
  const fr = level(b);
  return shadow(b.x, b.y, b.w, b.h, 1) + framed(b, fr, (W, D) => {
    let o = R(0, 0, W, D, f('#2A1F15', C.ink, 2)) + R(W * 0.1, D * 0.1, W * 0.8, D * 0.8, f('#CFC5AE', C.ink, 0.8));
    o += R(W * 0.18, D * 0.2, W * 0.64, D * 0.6, f('#4A4740', C.ink, 0.8));
    o += O(W * 0.4, D * 0.4, Math.min(W, D) * 0.07, `fill="#1C1B19"`) + O(W * 0.6, D * 0.42, Math.min(W, D) * 0.07, `fill="#1C1B19"`);
    o += P(`M${n(W * 0.32)} ${n(D * 0.8)}q${n(W * 0.08)} ${n(-D * 0.3)} ${n(W * 0.16)} 0M${n(W * 0.52)} ${n(D * 0.8)}q${n(W * 0.08)} ${n(-D * 0.3)} ${n(W * 0.16)} 0`, `fill="#1C1B19"`);
    return o + P(`M${n(W * 0.2)} ${n(D * 0.22)}l${n(W * 0.2)} ${n(D * 0.2)}`, st('#FFFFFF', 1.2, 0.18));
  });
}

/** A side table with the club kettle, mugs and a biscuit tin. */
export function kettle(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const s = Math.min(w, h);
  let o = shadow(x, y, w, h, 4) + R(x, y, w, h, `${f(C.woodDk, C.ink, 2)}${rx(4)}`);
  o += R(x + w * 0.08, y + h * 0.08, w * 0.84, h * 0.84, `fill="#5E6B5A" opacity="0.25"${rx(3)}`);
  const kx = x + w * 0.35, ky = y + h * 0.38, kr = s * 0.17;
  o += O(kx, ky, kr, f('#8E9294', C.ink, 1.8)) + O(kx, ky, kr * 0.45, f('#5A5E60', C.ink, 1)) +
    P(`M${n(kx + kr)} ${n(ky)}l${n(kr * 0.7)} ${n(-kr * 0.35)}`, st('#8E9294', 4)) + P(`M${n(kx - kr * 0.7)} ${n(ky - kr * 0.7)}q${n(kr * 0.7)} ${n(-kr * 0.6)} ${n(kr * 1.4)} 0`, st(C.ink, 3));
  for (let i = 0; i < 3; i++) {
    const mx = x + w * (0.3 + i * 0.2), my = y + h * 0.75;
    o += O(mx, my, s * 0.07, f(['#D8CFB8', '#7A2E33', '#C9C4B6'][i], C.ink, 1.2)) + O(mx, my, s * 0.04, `fill="#2A1E14"`);
  }
  return o + R(x + w * 0.66, y + h * 0.2, s * 0.22, s * 0.22, `${f('#6A4A2A', C.ink, 1.4)}${rx(3)}`) + O(x + w * 0.66 + s * 0.11, y + h * 0.2 + s * 0.11, s * 0.08, st(INK.brass, 1.2, 0.8));
}

/** Wire letter trays, stacked two high, letters in them. */
export function tray(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = shadow(x, y, w, h, 2) + R(x, y, w, h, f(C.woodDk, C.ink, 2));
  for (let i = 0; i < 2; i++) {
    const tx = x + 8 + i * (w / 2), tw = w / 2 - 16, ty = y + 8, th = h - 16;
    o += R(tx, ty, tw, th, f('#2C2F30', C.metalHi, 1.4)) + P(Array.from({ length: Math.max(2, Math.floor(tw / 10)) }, (_, k) => `M${n(tx + 5 + k * 10)} ${n(ty)}v${n(th)}`).join(''), st(C.metalHi, 0.8, 0.4));
    o += papers(c.r, tx + 4, ty + 4, tw - 8, th - 8, 2);
  }
  return o;
}

/** A pillar post box seen from above: the red cap, its rim, the slot facing the lane. */
export function postbox(b: B): string {
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2, r = Math.min(b.w, b.h) * 0.4;
  return O(cx + 5, cy + 7, r, `fill="#000" opacity="0.4"`) + O(cx, cy, r, f(INK.stamp, C.ink, 2.4)) + O(cx, cy, r * 0.72, f('#A8434A', C.ink, 1.2)) +
    O(cx - r * 0.2, cy - r * 0.25, r * 0.25, `fill="#E8B8B0" opacity="0.25"`) + R(cx - r * 0.5, cy + r * 0.82, r, 3, `fill="#0B0907"`);
}

/** A bus shelter from above: a glazed roof on a frame, the bench inside, the stop's sign disc on its pole. */
export function busstop(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = shadow(x, y, w * 0.8, h * 0.7, 2) + R(x, y, w * 0.8, h * 0.7, `fill="${C.glass}" opacity="0.18" stroke="${C.metalHi}" stroke-width="2.4"`);
  o += P(Array.from({ length: 4 }, (_, k) => `M${n(x + (k + 1) * w * 0.16)} ${n(y)}v${n(h * 0.7)}`).join(''), st(C.metalHi, 1.2, 0.6));
  o += R(x + w * 0.08, y + h * 0.12, w * 0.64, h * 0.16, f(C.wood, C.ink, 1.4));
  o += papers(c.r, x + w * 0.1, y + h * 0.35, w * 0.4, h * 0.3, 1);
  const px = x + w * 0.9, py = y + h * 0.8;
  return o + O(px, py, Math.min(w, h) * 0.1, f('#2F5A6E', C.ink, 1.6)) + O(px, py, Math.min(w, h) * 0.04, `fill="#E8DCC0"`);
}

/** A house seen from above: two roof slopes, a ridge, a chimney, a gutter; a lit window if `lit`. */
export function house(b: B, c: Ctx, lit = false): string {
  const { x, y, w, h } = b;
  const along = w >= h;
  let rows = '';
  if (along) for (let yy = y + 8; yy < y + h; yy += 9) rows += `M${n(x + 3)} ${n(yy)}h${n(w - 6)}`;
  else for (let xx = x + 8; xx < x + w; xx += 9) rows += `M${n(xx)} ${n(y + 3)}v${n(h - 6)}`;
  const ridge = along ? `M${n(x)} ${n(y + h / 2)}H${n(x + w)}` : `M${n(x + w / 2)} ${n(y)}V${n(y + h)}`;
  const cx = x + w * (0.25 + c.r() * 0.5), cy = along ? y + h * 0.3 : y + h * 0.4;
  let o = shadow(x, y, w, h, 1) + R(x, y, w, h, f('#4A3A32', C.ink, 2.4));
  o += (along ? R(x, y + h / 2, w, h / 2, `fill="#000" opacity="0.28"`) : R(x + w / 2, y, w / 2, h, `fill="#000" opacity="0.28"`));
  o += P(rows, st('#2A201A', 1, 0.7)) + P(ridge, st('#6E5A4A', 4));
  o += R(cx - 8, cy - 7, 16, 14, f('#5C4A3E', C.ink, 1.4)) + R(cx - 5, cy - 4, 10, 8, `fill="#1A1410"`);
  if (lit) o += R(x + w * 0.3, y + h - 6, w * 0.4, 6, `fill="${INK.lamp}" opacity="0.6"`) + O(x + w * 0.5, y + h + 10, w * 0.22, `fill="${INK.lamp}" opacity="0.08"`);
  return o;
}

/** A kitchen worktop with the tea caddy, a jar and the cooker's rings. */
export function caddy(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, c.side, (W, D) => {
    let o = R(0, 0, W, D, f('#4E4A42', C.ink, 2)) + R(0, D - 6, W, 6, f(C.woodHi, C.ink, 1));
    const s = Math.min(W, D);
    o += R(W * 0.12, D * 0.2, s * 0.36, s * 0.36, `${f('#7A2E33', C.ink, 1.4)}${rx(3)}`) + R(W * 0.12 + s * 0.06, D * 0.2 + s * 0.06, s * 0.24, s * 0.24, st(INK.brass, 1.2, 0.8));
    o += O(W * 0.68, D * 0.45, s * 0.16, f('#9AAE9B', C.ink, 1.2)) + O(W * 0.68, D * 0.45, s * 0.1, `fill="#C9C4B6" opacity="0.6"`);
    return o;
  });
}

/** A coir doormat inside the front door, letters fallen on it from the flap. */
export function mat(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let bristle = '';
  for (let yy = y + 5; yy < y + h - 3; yy += 4) bristle += `M${n(x + 5)} ${n(yy)}h${n(w - 10)}`;
  return R(x + 3, y + 4, w, h, `fill="#000" opacity="0.3"`) + R(x, y, w, h, f('#7A6440', C.ink, 1.8)) + P(bristle, st('#4A3A22', 1, 0.6)) +
    R(x + 4, y + 4, w - 8, h - 8, st('#3A2C18', 2, 0.8)) + papers(c.r, x + 8, y + 6, w - 16, h - 12, 2);
}

/** The lantern room of a lighthouse from above: the glazing ring, the Fresnel lens, its light. */
export function lantern(b: B): string {
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2, r = Math.min(b.w, b.h) * 0.47;
  let oct = '';
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; oct += `${i ? 'L' : 'M'}${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r)}`; }
  let spokes = '';
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; spokes += `M${n(cx)} ${n(cy)}L${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r)}`; }
  return O(cx, cy, r * 1.6, `fill="${INK.lamp}" opacity="0.07"`) + P(oct + 'Z', `fill="#1E2A2C" stroke="${C.metalHi}" stroke-width="3"`) + P(spokes, st(C.metalHi, 1, 0.35)) +
    O(cx, cy, r * 0.62, f('#C9D6D2', C.ink, 1.6)) + O(cx, cy, r * 0.46, st('#8FB3A8', 2, 0.8)) + O(cx, cy, r * 0.3, st('#8FB3A8', 2, 0.8)) + glow(cx, cy, r * 0.14, INK.lamp, 1);
}

/** A clipboard hung on a nail, face-on: board, clip, a ruled sheet. */
export function clipboard(b: B): string {
  return shadow(b.x, b.y, b.w, b.h, 2) + framed(b, level(b), (W, D) =>
    R(0, 0, W, D, `${f('#6A4E32', C.ink, 1.8)}${rx(3)}`) + R(W * 0.1, D * 0.14, W * 0.8, D * 0.8, f(C.paper, C.ink, 0.6)) +
    P(Array.from({ length: Math.max(2, Math.floor(D / 10)) }, (_, k) => `M${n(W * 0.16)} ${n(D * 0.3 + k * 8)}h${n(W * 0.6)}`).join(''), st('#3A3229', 0.9, 0.6)) +
    R(W * 0.35, -2, W * 0.3, D * 0.16, `${f(C.metalHi, C.ink, 1)}${rx(2)}`));
}

/** The drying room: oilskins on a rail, boots in pairs beneath. */
export function drying(b: B, c: Ctx): string {
  return R(b.x, b.y, b.w, b.h, `fill="#1C2420" opacity="0.4"`) + framed(b, c.side, (W, D) => {
    let o = P(`M4 ${n(D * 0.18)}H${n(W - 4)}`, st(C.metalHi, 3));
    const k = Math.max(3, Math.floor(W / 26));
    for (let i = 0; i < k; i++) {
      const cx = (i + 0.5) * (W / k), cw = W / k * 0.8;
      o += P(`M${n(cx - cw * 0.3)} ${n(D * 0.18)}L${n(cx - cw / 2)} ${n(D * 0.62)}H${n(cx + cw / 2)}L${n(cx + cw * 0.3)} ${n(D * 0.18)}Z`, f(i % 2 ? '#8A7A3A' : '#5A6A4A', C.ink, 1.2));
      o += R(cx - cw * 0.35, D * 0.72, cw * 0.28, D * 0.2, `${f('#1E1F1D', C.ink, 1)}${rx(3)}`) + R(cx + cw * 0.05, D * 0.72, cw * 0.28, D * 0.2, `${f('#1E1F1D', C.ink, 1)}${rx(3)}`);
    }
    return o;
  });
}

/** A common room: a rug, a sofa against the wall, a low table with cups, an armchair. */
export function lounge(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = R(x + w * 0.1, y + h * 0.25, w * 0.6, h * 0.6, `fill="#6E3A34" opacity="0.45"${rx(4)}`) + R(x + w * 0.13, y + h * 0.29, w * 0.54, h * 0.52, st('#C9A27A', 1.4, 0.35));
  o += armchair({ x: x + w * 0.1, y: y + 4, w: w * 0.58, h: h * 0.22 }, { ...c, side: 't' });
  o += table({ x: x + w * 0.22, y: y + h * 0.38, w: w * 0.36, h: h * 0.32 }, c);
  o += armchair({ x: x + w * 0.74, y: y + h * 0.3, w: w * 0.22, h: h * 0.36 }, { ...c, side: 'r' });
  return o;
}

/** Beds in a row (a dormitory), or one bed with a chair beside it (a room); `ward` adds rails and a drip stand. */
export function beds(b: B, c: Ctx, count = 0, ward = false): string {
  const { x, y, w, h } = b;
  const along = w >= h;
  const k = count || Math.max(2, Math.min(4, Math.floor((along ? w : h) / 70)));
  let o = '';
  for (let i = 0; i < k; i++) {
    const bw = along ? (w / k) * 0.7 : w * 0.78, bh = along ? h * 0.86 : (h / k) * 0.7;
    const bx = along ? x + (i + 0.15) * (w / k) : x + 4, by = along ? y + 4 : y + (i + 0.15) * (h / k);
    o += shadow(bx, by, bw, bh, 3) + R(bx, by, bw, bh, `${f('#3A3226', C.ink, 1.8)}${rx(3)}`);
    o += along ? R(bx + 4, by + 4, bw - 8, bh * 0.18, `${f('#D8D0BC', C.ink, 1)}${rx(4)}`) + R(bx + 3, by + bh * 0.32, bw - 6, bh * 0.64, f(i % 2 ? '#4E5F50' : '#5A5248', C.ink, 1.2)) + P(`M${n(bx + 3)} ${n(by + bh * 0.4)}h${n(bw - 6)}`, st('#D8D0BC', 2, 0.6))
      : R(bx + 4, by + 4, bw * 0.18, bh - 8, `${f('#D8D0BC', C.ink, 1)}${rx(4)}`) + R(bx + bw * 0.32, by + 3, bw * 0.64, bh - 6, f(i % 2 ? '#4E5F50' : '#5A5248', C.ink, 1.2)) + P(`M${n(bx + bw * 0.4)} ${n(by + 3)}v${n(bh - 6)}`, st('#D8D0BC', 2, 0.6));
    if (ward) o += along ? P(`M${n(bx - 3)} ${n(by + bh * 0.3)}v${n(bh * 0.6)}M${n(bx + bw + 3)} ${n(by + bh * 0.3)}v${n(bh * 0.6)}`, st(C.metalHi, 2.4)) : P(`M${n(bx + bw * 0.3)} ${n(by - 3)}h${n(bw * 0.6)}M${n(bx + bw * 0.3)} ${n(by + bh + 3)}h${n(bw * 0.6)}`, st(C.metalHi, 2.4));
  }
  if (k === 1) {
    o += chair(x + w * 0.88, y + h * 0.75, Math.min(28, w * 0.14));
    if (ward) o += O(x + w * 0.9, y + h * 0.2, 6, f(C.metalHi, C.ink, 1)) + R(x + w * 0.9 - 9, y + h * 0.2 - 16, 18, 10, `fill="${C.glass}" opacity="0.6"${rx(3)}`);
    else o += R(x + w * 0.84, y + h * 0.1, w * 0.12, h * 0.2, f(C.woodDk, C.ink, 1.4)) + glow(x + w * 0.9, y + h * 0.2, 4, INK.lamp, 0.8);
  }
  return o;
}

/** A sink unit: worktop, an enamel basin with its drain, a tap, a draining board. */
export function sink(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, c.side, (W, D) => {
    let o = R(0, 0, W, D, f('#4E4A42', C.ink, 2));
    o += R(W * 0.08, D * 0.16, W * 0.4, D * 0.68, `${f('#C9C6BC', C.ink, 1.6)}${rx(8)}`) + O(W * 0.28, D * 0.55, 3, `fill="#2A2A28"`);
    o += R(W * 0.26, 2, 8, D * 0.2, `fill="${C.metalHi}"${rx(3)}`);
    return o + P(Array.from({ length: 6 }, (_, k) => `M${n(W * 0.56 + k * W * 0.06)} ${n(D * 0.2)}v${n(D * 0.6)}`).join(''), st('#8E8A80', 1.2, 0.6));
  });
}

/** A ring-binder or register lying open on a table. */
export function register(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const bx = x + w * 0.18, by = y + h * 0.15, bw = w * 0.64, bh = h * 0.7;
  return shadow(x, y, w, h, 3) + R(x, y, w, h, f(C.wood, C.ink, 2)) +
    R(bx - 4, by - 4, bw + 8, bh + 8, f('#2F4A3E', C.ink, 1.4)) + R(bx, by, bw / 2 - 2, bh, f(C.paper, C.ink, 0.8)) + R(bx + bw / 2 + 2, by, bw / 2 - 2, bh, f(C.paper, C.ink, 0.8)) +
    P(Array.from({ length: Math.max(3, Math.floor(bh / 8)) }, (_, k) => `M${n(bx + 4)} ${n(by + 6 + k * 8)}h${n(bw / 2 - 12)}M${n(bx + bw / 2 + 6)} ${n(by + 6 + k * 8)}h${n(bw / 2 - 14)}`).join(''), st('#3A3229', 0.8, 0.55)) +
    P(`M${n(bx + bw / 2)} ${n(by)}v${n(bh)}`, st(C.metalHi, 2)) + O(x + w * 0.9, y + h * 0.8, Math.min(6, h * 0.1), f(INK.brass, C.ink, 1));
}

/** A wall board of rings on strings / tools on pegs, face-on (ringing hut). */
export function rings(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h, 2) + framed(b, level(b), (W, D) => {
    let o = R(0, 0, W, D, f('#5A4A36', C.ink, 1.8));
    const k = Math.max(3, Math.floor(W / 16));
    for (let i = 0; i < k; i++) {
      const px = (i + 0.5) * (W / k), l = D * (0.4 + c.r() * 0.4);
      o += P(`M${n(px)} ${n(D * 0.12)}v${n(l)}`, st('#D8CFBC', 1, 0.7)) + O(px, D * 0.12 + l, Math.min(4, W / k / 3), st(C.metalHi, 1.6));
    }
    return o + P(`M0 ${n(D * 0.12)}H${n(W)}`, st(C.ink, 2.4));
  });
}

/** A card-index box from above: an open drawer of cards with tab dividers. */
export function cardindex(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = shadow(x, y, w, h, 3) + R(x, y, w, h, f(C.wood, C.ink, 2.2)) + R(x + 6, y + 6, w - 12, h - 12, f('#2A2017', C.ink, 1.2));
  let cards = '', tabs = '';
  for (let yy = y + 10; yy < y + h - 8; yy += 4) cards += `M${n(x + 9)} ${n(yy)}h${n(w - 18)}`;
  for (let i = 0; i < 4; i++) tabs += R(x + 10 + (i * (w - 30)) / 4, y + 12 + i * ((h - 30) / 4), (w - 30) / 4, 6, f(['#C9B48A', '#9AAE9B', '#C9B48A', '#B9A1C2'][i], C.ink, 0.8));
  return o + P(cards, st(C.paper, 1.4, 0.6)) + tabs;
}

/** A shed or boathouse from above: a tarred roof with its ridge, a door gap and a line of rope pegs. */
export function shed(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let planks = '';
  for (let xx = x + 10; xx < x + w; xx += 10) planks += `M${n(xx)} ${n(y + 2)}v${n(h - 4)}`;
  return shadow(x, y, w, h, 1) + R(x, y, w, h, f('#2B2622', C.ink, 2.4)) + R(x, y + h / 2, w, h / 2, `fill="#000" opacity="0.3"`) + P(planks, st('#14110E', 1, 0.7)) +
    P(`M${n(x)} ${n(y + h / 2)}H${n(x + w)}`, st('#5A4E42', 3.4)) + R(x + w * 0.38, y + h - 4, w * 0.24, 4, `fill="${INK.lamp}" opacity="0.35"`);
}

/** A small open boat from above: the hull, thwarts, oars shipped, an outboard at the stern. */
export function boat(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const along = w >= h;
  const L = along ? w : h, Wd = along ? h : w;
  const g = along ? `<g transform="translate(${n(x)} ${n(y)})">` : `<g transform="translate(${n(x + w)} ${n(y)}) rotate(90)">`;
  const hw = Wd * 0.4, cy = Wd / 2;
  const hull = `M${n(L * 0.04)} ${n(cy - hw * 0.8)}Q${n(L * 0.5)} ${n(cy - hw * 1.2)} ${n(L * 0.96)} ${n(cy)}Q${n(L * 0.5)} ${n(cy + hw * 1.2)} ${n(L * 0.04)} ${n(cy + hw * 0.8)}Z`;
  let o = P(hull, `fill="#000" opacity="0.35" transform="translate(5 7)"`) + P(hull, f('#C9C4B6', C.ink, 2.2));
  o += P(hull, `fill="#3E4C52" opacity="0.6" transform="translate(${n(L * 0.04)} ${n(cy * 0.12)}) scale(0.92 0.88)"`);
  o += P(`M${n(L * 0.3)} ${n(cy - hw * 0.85)}v${n(hw * 1.7)}M${n(L * 0.58)} ${n(cy - hw * 0.9)}v${n(hw * 1.8)}`, st(C.wood, 5));
  o += P(`M${n(L * 0.22)} ${n(cy - hw * 0.3)}L${n(L * 0.7)} ${n(cy - hw * 0.2)}M${n(L * 0.22)} ${n(cy + hw * 0.3)}L${n(L * 0.7)} ${n(cy + hw * 0.2)}`, st(C.woodHi, 3));
  o += R(0, cy - hw * 0.25, L * 0.06, hw * 0.5, f('#1E1F1D', C.ink, 1.4));
  return g + o + '</g>';
}

/** Mooring lines: bollards, ropes coiled on the boards and running off to the water. */
export function lines(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = '';
  for (let i = 0; i < 2; i++) {
    const bx = x + w * (0.15 + i * 0.6), by = y + h / 2, r = Math.min(h * 0.32, 12);
    o += O(bx + 3, by + 4, r, `fill="#000" opacity="0.35"`) + O(bx, by, r, f('#22201E', C.ink, 2)) + O(bx, by, r * 0.5, st('#5A5650', 2));
    let coil = '';
    for (let k = 0; k < 3; k++) coil += `M${n(bx + w * 0.16 + r * (0.5 + k * 0.35))} ${n(by)}a${n(r * (0.5 + k * 0.35))} ${n(r * (0.5 + k * 0.35))} 0 1 0 0.1 0`;
    o += P(coil, st('#B9A97E', 2, 0.85)) + P(`M${n(bx)} ${n(by)}q${n(w * 0.1)} ${n(h * 0.4)} ${n(w * 0.2)} ${n(h * 0.5)}`, st('#B9A97E', 2, 0.8));
  }
  return o;
}

/** The jetty's end: the signal lamp on its post, a lifebuoy, the ladder down. */
export function signal(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const s = Math.min(w, h);
  const lx = x + w * 0.5, ly = y + h * 0.3;
  return O(lx, ly, s * 0.9, `fill="#8FB3A8" opacity="0.08"`) + O(lx + 3, ly + 4, s * 0.16, `fill="#000" opacity="0.4"`) + O(lx, ly, s * 0.16, f('#2B3032', C.ink, 1.6)) + glow(lx, ly, s * 0.07, '#BFE3D6', 1) +
    O(x + w * 0.5, y + h * 0.72, s * 0.2, `fill="none" stroke="#C9C4B6" stroke-width="${n(s * 0.09)}"`) + O(x + w * 0.5, y + h * 0.72, s * 0.2, `fill="none" stroke="${INK.stamp}" stroke-width="${n(s * 0.09)}" stroke-dasharray="${n(s * 0.16)} ${n(s * 0.16)}"`) +
    P(`M${n(x + 2)} ${n(y + h * 0.45)}v${n(h * 0.5)}M${n(x + 10)} ${n(y + h * 0.45)}v${n(h * 0.5)}` + Array.from({ length: 4 }, (_, k) => `M${n(x + 2)} ${n(y + h * (0.5 + k * 0.12))}h8`).join(''), st(C.metalHi, 1.6, 0.8));
}

/** A weatherproof sound recorder strapped to a post in the heather, its cable running off. */
export function recorder(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const s = Math.min(w, h);
  const cx = x + w / 2, cy = y + h / 2;
  return O(cx, cy, s * 0.42, `fill="#2E3424" opacity="0.6"`) + O(cx - s * 0.18, cy - s * 0.06, s * 0.08, f(C.wood, C.ink, 1.4)) +
    R(cx - s * 0.12, cy - s * 0.2, s * 0.36, s * 0.3, `${f('#4A5A44', C.ink, 1.6)}${rx(3)}`) + O(cx + s * 0.16, cy - s * 0.05, s * 0.06, f('#1A1B1A', C.metalHi, 1)) +
    P(`M${n(cx + s * 0.06)} ${n(cy + s * 0.1)}q${n(s * 0.1)} ${n(s * 0.3)} ${n(s * 0.4)} ${n(s * 0.36)}`, st('#1A1B1A', 1.6)) + glow(cx + s * 0.2, cy - s * 0.16, 2, '#C66E73', 0.9);
}

/** Mist nets for ringing: fine nets strung between poles along their lanes. */
export function nets(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = R(x, y, w, h, `fill="#2E3424" opacity="0.35"`);
  for (let i = 0; i < 2; i++) {
    const ny = y + h * (0.3 + i * 0.4);
    let mesh = '';
    for (let xx = x + 8; xx < x + w - 8; xx += 7) mesh += `M${n(xx)} ${n(ny - 5)}l5 10M${n(xx + 5)} ${n(ny - 5)}l-5 10`;
    o += P(mesh, st('#9A958A', 0.6, 0.45)) + P(`M${n(x + 6)} ${n(ny)}H${n(x + w - 6)}`, st('#C9C4B6', 1, 0.5)) +
      O(x + 6, ny, 4, f(C.wood, C.ink, 1.2)) + O(x + w - 6, ny, 4, f(C.wood, C.ink, 1.2));
  }
  return o;
}

/** The cliff edge: the turf breaking off into rock, the sea far below. */
export function cliff(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let edge = `M${n(x)} ${n(y + h * 0.4)}`;
  for (let xx = x; xx <= x + w; xx += 12) edge += `L${n(xx)} ${n(y + h * (0.35 + c.r() * 0.2))}`;
  const land = `${edge}L${n(x + w)} ${n(y + h)}L${n(x)} ${n(y + h)}Z`;
  let rocks = '';
  for (let i = 0; i < 5; i++) rocks += `<ellipse cx="${n(x + c.r() * w)}" cy="${n(y + h * (0.1 + c.r() * 0.22))}" rx="${n(6 + c.r() * 10)}" ry="${n(4 + c.r() * 6)}" ${f(C.rock, C.ink, 1)}/>`;
  let foam = '';
  for (let i = 0; i < 6; i++) foam += `M${n(x + c.r() * w)} ${n(y + c.r() * h * 0.3)}q5 -2 10 0`;
  return R(x, y, w, h, `fill="${C.water}"`) + P(foam, st('#9FC2CF', 1.2, 0.4)) + rocks + P(land, f('#3A4232', C.ink, 2)) + P(edge, st('#7A7166', 3, 0.8));
}

/** A printed notice or poster pinned to the wall, face-on. */
export function poster(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h, 1) + framed(b, level(b), (W, D) =>
    R(W * 0.04, 0, W * 0.92, D, f('#D3C9B0', C.ink, 1)) + R(W * 0.1, D * 0.12, W * 0.8, D * 0.18, `fill="#2F4A3E" opacity="0.8"`) +
    P(Array.from({ length: Math.max(2, Math.floor(D / 9)) }, (_, k) => `M${n(W * 0.12)} ${n(D * 0.42 + k * 7)}h${n(W * (0.5 + ((k * 29) % 30) / 100))}`).join(''), st('#3A3229', 0.9, 0.6)) +
    O(W * 0.1, 4, 3, `fill="${INK.stamp}"`) + O(W * 0.9, 4, 3, `fill="${INK.stamp}"`));
}

/** A rug on the boards: a fringed oblong with a border. */
export function rug(x: number, y: number, w: number, h: number): string {
  let fringe = '';
  const along = w >= h;
  if (along) for (let yy = y + 4; yy < y + h - 2; yy += 5) fringe += `M${n(x - 6)} ${n(yy)}h6M${n(x + w)} ${n(yy)}h6`;
  else for (let xx = x + 4; xx < x + w - 2; xx += 5) fringe += `M${n(xx)} ${n(y - 6)}v6M${n(xx)} ${n(y + h)}v6`;
  return R(x, y, w, h, `fill="#6A2E2E" opacity="0.75"`) + R(x + 8, y + 8, w - 16, h - 16, st('#C9A27A', 2, 0.45)) + R(x + 18, y + 18, w - 36, h - 36, `fill="#000" opacity="0.15"`) +
    P(fringe, st('#C9B48A', 1.2, 0.6));
}

/** Chess club tables: rows of small tables, each with a board, chairs both sides. */
export function clubTables(x: number, y: number, w: number, h: number, r: () => number): string {
  let o = '';
  const cols = Math.max(2, Math.floor(w / 110)), rows = Math.max(1, Math.floor(h / 100));
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const tx = x + (i + 0.5) * (w / cols), ty = y + (j + 0.5) * (h / rows), s = Math.min(w / cols, h / rows) * 0.42;
    o += R(tx - s / 2 + 4, ty - s / 2 + 5, s, s, `fill="#000" opacity="0.3"`) + R(tx - s / 2, ty - s / 2, s, s, f(C.wood, C.ink, 1.6)) +
      R(tx - s * 0.3, ty - s * 0.3, s * 0.6, s * 0.6, `fill="#C9B48A" stroke="${C.ink}" stroke-width="0.8"`) + R(tx - s * 0.3, ty - s * 0.3, s * 0.3, s * 0.3, `fill="#4A3524"`) + R(tx, ty, s * 0.3, s * 0.3, `fill="#4A3524"`) +
      chair(tx, ty - s * 0.85, s * 0.45, false) + chair(tx, ty + s * 0.85, s * 0.45);
    if (r() < 0.5) o += O(tx + s * 0.62, ty - s * 0.2, s * 0.12, f('#8E9294', C.ink, 1));
  }
  return o;
}

// ── W28-P: the furniture of Nothing Was Stolen (meteorite-gallery), and the set dressing (`decor`) that fills the
// empty floor of its rooms: never a tappable spot, always clear of one (procedural.test.ts).

/** A plinth with a specimen under a glass dome and its small brass label. */
export function pedestal(b: B): string {
  const { x, y, w, h } = b;
  const s = Math.min(w, h);
  const cx = x + w / 2, cy = y + h / 2;
  return shadow(cx - s / 2, cy - s / 2, s, s, 3) + R(cx - s / 2, cy - s / 2, s, s, `${f('#3A3530', C.ink, 2)}${rx(3)}`) +
    R(cx - s * 0.36, cy - s * 0.36, s * 0.72, s * 0.72, f('#26211C', C.ink, 1)) +
    O(cx, cy, s * 0.2, f(C.rock, C.ink, 1.2)) + P(`M${n(cx - s * 0.12)} ${n(cy - s * 0.06)}q${n(s * 0.1)} ${n(-s * 0.1)} ${n(s * 0.2)} ${n(-s * 0.04)}`, st(C.rockHi, 1.4, 0.8)) +
    O(cx, cy, s * 0.32, `fill="${C.glass}" opacity="0.12" stroke="#EAF2F6" stroke-width="1" stroke-opacity="0.4"`) +
    R(cx - 6, cy + s * 0.38, 12, 4, `fill="${INK.brass}"`) + glow(cx, cy - s * 0.3, 2.2, INK.lamp, 0.6);
}

/** A gallery bench: a padded top on a dark frame. */
export function museumBench(b: B): string {
  const { x, y, w, h } = b;
  return shadow(x, y, w, h, 4) + R(x, y, w, h, `${f('#24201B', C.ink, 2)}${rx(4)}`) + R(x + 4, y + 4, w - 8, h - 8, `${f('#4A3A30', C.ink, 1)}${rx(3)}`) +
    P(`M${n(x + 8)} ${n(y + 6)}h${n(w - 16)}`, st('#7A6250', 1.6, 0.6)) +
    P(Array.from({ length: Math.max(1, Math.floor(w / 40)) }, (_, k) => `M${n(x + 20 + k * 40)} ${n(y + h / 2)}h0.1`).join(''), `stroke="#1A1410" stroke-width="3" stroke-linecap="round"`);
}

/** Gas cylinders chained to the wall (the dry store's nitrogen). */
export function cylinders(b: B, c: Ctx): string {
  return framed(b, c.side, (W, D) => {
    const k = Math.max(2, Math.floor(W / 34)), r = Math.min(D * 0.42, W / k / 2 - 2);
    let o = P(`M0 ${n(D * 0.5)}H${n(W)}`, st('#6E6A60', 2, 0.7));
    for (let i = 0; i < k; i++) {
      const cx = (i + 0.5) * (W / k), cy = D * 0.5;
      o += O(cx + 3, cy + 4, r, `fill="#000" opacity="0.35"`) + O(cx, cy, r, f('#3E5A4A', C.ink, 1.6)) + O(cx, cy, r * 0.45, f('#2A2A2A', C.ink, 1)) + O(cx - r * 0.35, cy - r * 0.35, r * 0.2, `fill="#C9D2CC" opacity="0.4"`);
    }
    return o;
  });
}

const crateAt = (x: number, y: number, w: number, h: number, r: () => number) =>
  R(x + 4, y + 5, w, h, `fill="#000" opacity="0.3"`) + R(x, y, w, h, f(r() < 0.5 ? '#7A6040' : '#6A5236', C.ink, 1.8)) +
  P(`M${n(x + 4)} ${n(y + h / 3)}h${n(w - 8)}M${n(x + 4)} ${n(y + (2 * h) / 3)}h${n(w - 8)}`, st('#3E2F21', 1.4, 0.8)) + R(x + 4, y + 4, w - 8, h - 8, st('#9A7C58', 1, 0.4));

/** A flatbed trolley with a crate on it. */
export function trolley(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  return shadow(x, y, w, h) + R(x, y, w, h, f('#4A4E50', C.ink, 1.8)) + P(`M${n(x + w)} ${n(y + 4)}h8v${n(h - 8)}h-8`, st('#7A8082', 3)) +
    crateAt(x + w * 0.15, y + h * 0.12, w * 0.55, h * 0.76, c.r);
}

/** Wooden crates stacked against each other. */
export function crates(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const big = Math.min(w, h) * 0.62;
  return crateAt(x, y + h - big, big, big, c.r) + crateAt(x + w - big * 0.8, y, big * 0.8, big * 0.8, c.r) + (w > big * 1.8 ? crateAt(x + big + 4, y + h - big * 0.7, big * 0.7, big * 0.7, c.r) : '');
}

/** A flight of stairs seen from above, darker as it goes down. */
export function stairs(b: B): string {
  const { x, y, w, h } = b;
  const along = h >= w;
  const k = 8;
  let d = '', sh = '';
  for (let i = 1; i < k; i++) {
    if (along) { d += `M${n(x)} ${n(y + (i * h) / k)}h${n(w)}`; sh += R(x, y + (i * h) / k, w, h / k, `fill="#000" opacity="${n(0.04 * i)}"`); }
    else { d += `M${n(x + (i * w) / k)} ${n(y)}v${n(h)}`; sh += R(x + (i * w) / k, y, w / k, h, `fill="#000" opacity="${n(0.04 * i)}"`); }
  }
  return R(x, y, w, h, f('#4A4640', C.ink, 2)) + sh + P(d, st('#1A1714', 1.6)) + P(along ? `M${n(x + w - 6)} ${n(y)}v${n(h)}` : `M${n(x)} ${n(y + h - 6)}h${n(w)}`, st(C.metalHi, 3, 0.6));
}

/** Steel filing cabinets in a row along the wall. */
export function filing(b: B, c: Ctx): string {
  return shadow(b.x, b.y, b.w, b.h) + framed(b, c.side, (W, D) => {
    const k = Math.max(1, Math.round(W / 50));
    let o = '';
    for (let i = 0; i < k; i++) {
      const x0 = (i * W) / k;
      o += R(x0, 0, W / k - 2, D, f('#5A5E58', C.ink, 1.6)) + R(x0 + 4, D - 10, W / k - 10, 5, `fill="${C.metalHi}" opacity="0.6"`);
    }
    return o + papers(c.r, 4, 2, W - 8, D - 14, 1);
  });
}

/** A cast-iron radiator along the wall. */
export function radiator(b: B, c: Ctx): string {
  return framed(b, c.side, (W, D) => {
    let d = '';
    for (let xx = 4; xx < W - 2; xx += 6) d += `M${n(xx)} 2v${n(D - 4)}`;
    return R(1, 2, W, D, `fill="#000" opacity="0.3"`) + R(0, 0, W, D, `${f('#8A8478', C.ink, 1.4)}${rx(2)}`) + P(d, st('#4A463E', 2));
  });
}

/** A potted plant: a clay pot and a crown of leaves. */
export function plant(b: B, c: Ctx): string {
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2, s = Math.min(b.w, b.h) / 2;
  let leaves = '';
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + c.r() * 0.4;
    leaves += `M${n(cx)} ${n(cy)}Q${n(cx + Math.cos(a + 0.4) * s * 0.9)} ${n(cy + Math.sin(a + 0.4) * s * 0.9)} ${n(cx + Math.cos(a) * s * 1.15)} ${n(cy + Math.sin(a) * s * 1.15)}Q${n(cx + Math.cos(a - 0.4) * s * 0.6)} ${n(cy + Math.sin(a - 0.4) * s * 0.6)} ${n(cx)} ${n(cy)}`;
  }
  return O(cx + 4, cy + 5, s * 0.9, `fill="#000" opacity="0.3"`) + O(cx, cy, s * 0.62, f('#8A4E34', C.ink, 1.6)) + P(leaves, f('#46603E', C.ink, 1.1)) + P(leaves, st('#7A9A68', 0.8, 0.4));
}

/** A street lamp seen from above: its post, the arm, the lantern burning. */
export function lamppost(b: B): string {
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2, s = Math.min(b.w, b.h) / 2;
  return O(cx + 3, cy + 4, s * 0.5, `fill="#000" opacity="0.4"`) + O(cx, cy, s * 0.5, f('#26282A', C.ink, 1.6)) + P(`M${n(cx)} ${n(cy)}l${n(s * 1.2)} ${n(-s * 0.6)}`, st('#26282A', 3)) +
    glow(cx + s * 1.2, cy - s * 0.6, s * 0.45, INK.lamp, 1);
}

/** The recount table: grey foam trays laid out in rows, and a camera on its stand. */
export function trays(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = shadow(x, y, w, h, 3) + R(x, y, w, h, f('#4A4A44', C.ink, 2));
  const cols = Math.max(2, Math.floor(w / 46)), rows = Math.max(2, Math.floor(h / 42));
  const tw = (w - 12) / cols, th = (h - 12) / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    if (c.r() < 0.15) continue;
    const tx = x + 6 + i * tw, ty = y + 6 + j * th;
    o += R(tx + 2, ty + 2, tw - 4, th - 4, f('#6E706A', C.ink, 0.8)) + O(tx + tw / 2, ty + th / 2, Math.min(tw, th) * 0.18, f(C.rock, C.ink, 0.8));
  }
  return o + R(x + w - 30, y + h - 26, 22, 18, f('#2A2A2A', C.ink, 1.2)) + O(x + w - 19, y + h - 17, 5, f('#4A5A66', C.ink, 1));
}

/** Plastic drums and brown acid bottles on a drip tray. */
export function drums(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  let o = R(x, y, w, h, f('#2A2E30', C.ink, 1.4));
  const k = Math.max(2, Math.min(9, Math.floor((w * h) / 900)));
  for (let i = 0; i < k; i++) {
    const cx = x + 8 + c.r() * (w - 16), cy = y + 8 + c.r() * (h - 16), r = 5 + c.r() * 4;
    o += O(cx, cy, r, f(i % 3 ? '#5A3A1E' : '#3E5A6A', C.ink, 1)) + O(cx - r * 0.3, cy - r * 0.3, r * 0.25, `fill="#E8D6B0" opacity="0.4"`);
  }
  return o;
}

/** A boiler in the plant room: a round tank, pipes, a gauge. */
export function boiler(b: B): string {
  const { x, y, w, h } = b;
  const r = Math.min(w, h) * 0.4, cx = x + w / 2, cy = y + h / 2;
  return O(cx + 4, cy + 6, r, `fill="#000" opacity="0.35"`) + O(cx, cy, r, f('#5A3E34', C.ink, 2)) + O(cx, cy, r * 0.7, st('#2A1E18', 1.6, 0.8)) +
    P(`M${n(cx - r)} ${n(cy)}H${n(x)}M${n(cx)} ${n(cy - r)}V${n(y)}`, st('#7A7266', 5)) + O(cx + r * 0.4, cy - r * 0.4, r * 0.2, f(C.paper, C.ink, 1));
}

/** Pipes along a wall: two runs with brackets. */
export function pipes(b: B, c: Ctx): string {
  return framed(b, c.side, (W, D) => {
    let br = '';
    for (let xx = 20; xx < W; xx += 70) br += `M${n(xx)} 0v${n(D)}`;
    return P(`M0 ${n(D * 0.3)}H${n(W)}`, st('#000', 7, 0.3)) + P(`M0 ${n(D * 0.25)}H${n(W)}`, st('#6E6A60', 5)) + P(`M0 ${n(D * 0.75)}H${n(W)}`, st('#5A6A70', 4)) + P(br, st('#2A2620', 2));
  });
}

/** An easel with a printed notice on it (the gallery's entrance). */
export function easel(b: B, c: Ctx): string {
  const { x, y, w, h } = b;
  const cx = x + w / 2, cy = y + h / 2, s = Math.min(w, h);
  return P(`M${n(cx - s * 0.4)} ${n(cy + s * 0.45)}L${n(cx)} ${n(cy - s * 0.4)}L${n(cx + s * 0.4)} ${n(cy + s * 0.45)}M${n(cx)} ${n(cy - s * 0.4)}V${n(cy + s * 0.5)}`, st(C.woodDk, 4)) +
    `<g transform="rotate(${n((c.r() - 0.5) * 8)} ${n(cx)} ${n(cy)})">` + R(cx - s * 0.32 + 4, cy - s * 0.3 + 5, s * 0.64, s * 0.5, `fill="#000" opacity="0.3"`) +
    R(cx - s * 0.32, cy - s * 0.3, s * 0.64, s * 0.5, f(C.paper, C.ink, 1.2)) + R(cx - s * 0.26, cy - s * 0.24, s * 0.52, s * 0.1, `fill="#2F4A3E" opacity="0.8"`) +
    P(`M${n(cx - s * 0.24)} ${n(cy - s * 0.04)}h${n(s * 0.46)}M${n(cx - s * 0.24)} ${n(cy + s * 0.06)}h${n(s * 0.36)}`, st('#3A3229', 1.2, 0.6)) + '</g>';
}
