// W20-A: the scene plate for a room without a painting: a measured floor plan on dark drafting paper under a lamp.
// Drawn in the scene's own units (1000 × 820, the canvas aspect), from the plan the server sends and the zones'
// rectangles, so every tappable spot sits exactly where its drawn object is. Close-ups of such a room get an
// evidence card: the same plan, enlarged around the spot, framed like a forensic photograph with a scale and a tent.
import type { PlanShape, ZoneShapeView } from '../../../shared/api';
import { FONT, INK, esc, grain, hash, hatch, n, rng, svgRoot } from './svg';

export const PLAN_W = 1000;
export const PLAN_H = 820;

export interface PlanScene {
  locationId: string;
  name?: string;
  plan: PlanShape[];
  zones: { id: string; label?: string; shape: ZoneShapeView; reveal?: string }[];
}

type Rct = { x: number; y: number; w: number; h: number; label?: string; dashed?: boolean };

const X = (v: number) => v * PLAN_W;
const Y = (v: number) => v * PLAN_H;

/** Rectangles to draw: the plan's own, plus visible zone rectangles the plan does not already have. */
function rects(sc: PlanScene): Rct[] {
  const out: Rct[] = sc.plan.filter((p): p is Extract<PlanShape, { t: 'rect' }> => p.t === 'rect').map((p) => ({ ...p }));
  for (const z of sc.zones) {
    if (z.shape.kind !== 'rect' || (z.reveal && z.reveal !== 'visible')) continue;
    const s = z.shape;
    const known = out.some((r) => Math.abs(r.x - s.x) < 0.012 && Math.abs(r.y - s.y) < 0.012 && Math.abs(r.w - s.w) < 0.02 && Math.abs(r.h - s.h) < 0.02);
    if (!known) out.push({ x: s.x, y: s.y, w: s.w, h: s.h });
  }
  // big pieces first, so small ones lie on top
  return out.sort((a, b) => b.w * b.h - a.w * a.h);
}

function fitLabel(text: string, w: number, max: number): { size: number; inside: boolean } {
  const per = 0.66; // mono advance per em, plus tracking
  let size = max;
  while (size > 9 && text.length * size * per > w - 12) size -= 1;
  return { size, inside: text.length * size * per <= w - 12 };
}

function furniture(r: Rct, i: number, id: string, rnd: () => number): { defs: string; body: string } {
  const x = X(r.x), y = Y(r.y), w = X(r.w), h = Y(r.h);
  if (r.dashed) {
    const lab = r.label ? fitLabel(r.label, w, 15) : null;
    return {
      defs: '',
      body:
        `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="${INK.bone}" stroke-width="1.4" stroke-dasharray="10 7" opacity="0.4"/>` +
        (r.label && lab ? `<text x="${n(x + 10)}" y="${n(y + h - 10)}" font-family="${FONT.mono}" font-size="${lab.size}" letter-spacing="2" fill="${INK.bone}" opacity="0.4">${esc(r.label)}</text>` : ''),
    };
  }
  const cid = `${id}-r${i}`;
  const lab = r.label ? fitLabel(r.label, w, 15) : null;
  const tick = Math.min(12, w / 4, h / 4);
  const ticks = `M${n(x - 3)} ${n(y + tick)}V${n(y - 3)}H${n(x + tick)} M${n(x + w - tick)} ${n(y - 3)}H${n(x + w + 3)}V${n(y + tick)} M${n(x - 3)} ${n(y + h - tick)}V${n(y + h + 3)}H${n(x + tick)} M${n(x + w - tick)} ${n(y + h + 3)}H${n(x + w + 3)}V${n(y + h - tick)}`;
  const angle = rnd() < 0.5 ? 45 : 135;
  let label = '';
  if (r.label && lab) {
    label = lab.inside
      ? `<text x="${n(x + w / 2)}" y="${n(y + h / 2 + lab.size * 0.35)}" text-anchor="middle" font-family="${FONT.mono}" font-size="${lab.size}" letter-spacing="1.6" fill="${INK.bone}" opacity="0.72">${esc(r.label)}</text>`
      : `<text x="${n(x + w / 2)}" y="${n(y > 60 ? y - 9 : y + h + 18)}" text-anchor="middle" font-family="${FONT.mono}" font-size="12" letter-spacing="1.4" fill="${INK.bone}" opacity="0.6">${esc(r.label)}</text>`;
  }
  return {
    defs: `<clipPath id="${cid}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/></clipPath>`,
    body:
      `<rect x="${n(x + 6)}" y="${n(y + 9)}" width="${n(w)}" height="${n(h)}" fill="#000" opacity="0.45"/>` +
      `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#24211D"/>` +
      `<path clip-path="url(#${cid})" d="${hatch(x, y, w, h, 9, angle)}" stroke="${INK.bone}" stroke-width="0.8" opacity="0.1"/>` +
      `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="${INK.bone}" stroke-width="2" opacity="0.55"/>` +
      `<rect x="${n(x + 4)}" y="${n(y + 4)}" width="${n(Math.max(0, w - 8))}" height="${n(Math.max(0, h - 8))}" fill="none" stroke="${INK.bone}" stroke-width="0.7" opacity="0.22"/>` +
      `<path d="${ticks}" fill="none" stroke="${INK.brass}" stroke-width="1.6" opacity="0.75"/>` +
      label,
  };
}

function door(d: Extract<PlanShape, { t: 'door' }>): string {
  const x = X(d.x), y = Y(d.y);
  const r = d.r * PLAN_W;
  const a = (d.angle * Math.PI) / 180;
  const b = a + Math.PI / 2;
  const ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r;
  const bx = x + Math.cos(b) * r, by = y + Math.sin(b) * r;
  return (
    `<path d="M${n(x)} ${n(y)}L${n(ex)} ${n(ey)}" stroke="#141618" stroke-width="14"/>` +
    `<path d="M${n(x)} ${n(y)}L${n(bx)} ${n(by)}" stroke="${INK.bone}" stroke-width="2.4" opacity="0.7"/>` +
    `<path d="M${n(bx)} ${n(by)}A${n(r)} ${n(r)} 0 0 0 ${n(ex)} ${n(ey)}" fill="none" stroke="${INK.bone}" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.5"/>`
  );
}

/** A chalk outline where the body lay. */
function body(b: Extract<PlanShape, { t: 'body' }>): string {
  const d = 'M0 -46 C9 -46 11 -36 8 -30 L22 -24 L40 -6 L36 -1 L18 -14 L14 4 L20 40 L13 42 L3 12 L-3 12 L-13 42 L-20 40 L-14 4 L-18 -14 L-36 -1 L-40 -6 L-22 -24 L-8 -30 C-11 -36 -9 -46 0 -46Z';
  return `<g transform="translate(${n(X(b.x))} ${n(Y(b.y))}) rotate(${n(b.angle + 90)}) scale(1.3)"><path d="${d}" fill="none" stroke="#E8E5DE" stroke-width="2.2" stroke-dasharray="7 3" stroke-linejoin="round" opacity="0.7"/></g>`;
}

/** The whole plan's drawing (no root), in plan units. `id` keeps gradient ids unique when nested. */
function planBody(sc: PlanScene, id: string, seed: number): { defs: string; body: string } {
  const rnd = rng(seed);
  const walls = sc.plan.filter((p): p is Extract<PlanShape, { t: 'wall' }> => p.t === 'wall');
  const wallD = walls.map((w) => `M${n(X(w.x1))} ${n(Y(w.y1))}L${n(X(w.x2))} ${n(Y(w.y2))}`).join('');
  // the floor inside the walls (their bounding box), with faint boards
  let floor = '';
  if (walls.length) {
    const xs = walls.flatMap((w) => [w.x1, w.x2]);
    const ys = walls.flatMap((w) => [w.y1, w.y2]);
    const fx = X(Math.min(...xs)), fy = Y(Math.min(...ys)), fw = X(Math.max(...xs)) - fx, fh = Y(Math.max(...ys)) - fy;
    let boards = '';
    for (let yy = fy + 22; yy < fy + fh; yy += 22) boards += `M${n(fx)} ${n(yy)}H${n(fx + fw)}`;
    floor = `<rect x="${n(fx)}" y="${n(fy)}" width="${n(fw)}" height="${n(fh)}" fill="#1B1C1D"/><path d="${boards}" stroke="#000" stroke-width="1" opacity="0.25"/>`;
  }
  let grid = '';
  let major = '';
  for (let gx = 0; gx <= PLAN_W; gx += 25) (gx % 100 ? (grid += `M${gx} 0V${PLAN_H}`) : (major += `M${gx} 0V${PLAN_H}`));
  for (let gy = 0; gy <= PLAN_H; gy += 25) (gy % 100 ? (grid += `M0 ${gy}H${PLAN_W}`) : (major += `M0 ${gy}H${PLAN_W}`));

  let defs = '';
  let pieces = '';
  rects(sc).forEach((r, i) => {
    const f = furniture(r, i, id, rnd);
    defs += f.defs;
    pieces += f.body;
  });
  const extras = sc.plan.map((p) => {
    if (p.t === 'door') return door(p);
    if (p.t === 'body') return body(p);
    if (p.t === 'text') return `<text x="${n(X(p.x))}" y="${n(Y(p.y) + 6)}" font-family="${FONT.mono}" font-size="15" letter-spacing="2" fill="${INK.brass}" opacity="0.75">${esc(p.text)}</text>`;
    return '';
  }).join('');
  const ringX = 120 + rnd() * 760;
  const ringY = 120 + rnd() * 580;
  const ring = `<circle cx="${n(ringX)}" cy="${n(ringY)}" r="44" fill="none" stroke="#7A5530" stroke-width="4" opacity="0.13" stroke-dasharray="90 8 40 6"/>`;
  return {
    defs,
    body:
      `<rect width="${PLAN_W}" height="${PLAN_H}" fill="#121315"/>` +
      `<path d="${grid}" stroke="${INK.brass}" stroke-width="0.6" opacity="0.06"/>` +
      `<path d="${major}" stroke="${INK.brass}" stroke-width="1" opacity="0.1"/>` +
      floor +
      `<path d="${grid}" stroke="${INK.brass}" stroke-width="0.6" opacity="0.035"/>` +
      ring +
      pieces +
      `<path d="${wallD}" stroke="#050506" stroke-width="16" stroke-linecap="square"/>` +
      `<path d="${wallD}" stroke="${INK.bone}" stroke-width="16" stroke-linecap="square" opacity="0.07"/>` +
      `<path d="${wallD}" stroke="${INK.bone}" stroke-width="1.6" stroke-linecap="square" opacity="0.6"/>` +
      extras,
  };
}

export interface PlanOpts {
  /** a stable key for the seeded details (the location id) */
  seedKey?: string;
  /** the room's name for the title block; left out = no title block */
  title?: string;
}

/** The full scene plate, 1000 × 820. */
export function planSvg(sc: PlanScene, opts: PlanOpts = {}): string {
  const seed = hash(opts.seedKey ?? sc.locationId);
  const id = `p${(seed % 99991).toString(36)}`;
  const p = planBody(sc, id, seed);
  const title = opts.title ?? sc.name;
  const block = title
    ? `<g opacity="0.85"><text x="40" y="${PLAN_H - 12}" font-family="${FONT.mono}" font-size="14" letter-spacing="3" fill="${INK.brass}">${esc(`PLAN · ${title}`.toUpperCase().slice(0, 60))}</text>` +
      `<path d="M${PLAN_W - 210} ${PLAN_H - 18}h120" stroke="${INK.bone}" stroke-width="2" opacity="0.6"/>` +
      `<path d="M${PLAN_W - 210} ${PLAN_H - 18}h30M${PLAN_W - 150} ${PLAN_H - 18}h30" stroke="${INK.bone}" stroke-width="6" opacity="0.5"/>` +
      `<text x="${PLAN_W - 82} " y="${PLAN_H - 13}" font-family="${FONT.mono}" font-size="12" fill="${INK.bone}" opacity="0.55">5 m</text>` +
      `<path d="M${PLAN_W - 40} ${PLAN_H - 10} l8 -24 l8 24 l-8 -6z" fill="${INK.brass}"/><text x="${PLAN_W - 32}" y="${PLAN_H - 38}" text-anchor="middle" font-family="${FONT.mono}" font-size="11" fill="${INK.brass}">N</text></g>`
    : '';
  const defs =
    p.defs +
    `<radialGradient id="${id}-lamp" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stop-color="${INK.lamp}" stop-opacity="0.14"/><stop offset="0.6" stop-color="${INK.lampDeep}" stop-opacity="0.06"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="${id}-vig" cx="0.5" cy="0.5" r="0.72"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient>`;
  const body =
    p.body +
    `<rect width="${PLAN_W}" height="${PLAN_H}" fill="url(#${id}-lamp)"/>` +
    grain(seed, PLAN_W, PLAN_H, 700, 0.9) +
    `<rect width="${PLAN_W}" height="${PLAN_H}" fill="url(#${id}-vig)"/>` +
    block;
  // the canvas stretches the plate to its own box (CANVAS_W × CANVAS_H has the same aspect), like a painted plate
  return svgRoot(PLAN_W, PLAN_H, body, defs, 'none');
}

export interface DetailOpts {
  seedKey?: string;
  /** the evidence tent's number (1-based) */
  index?: number;
  caseNumber?: string;
}

function zoneBox(s: ZoneShapeView): { x: number; y: number; w: number; h: number } {
  if (s.kind === 'rect') return { x: s.x, y: s.y, w: s.w, h: s.h };
  if (s.kind === 'circle') return { x: s.x - s.r, y: s.y - s.r * (PLAN_W / PLAN_H), w: s.r * 2, h: s.r * 2 * (PLAN_W / PLAN_H) };
  const xs = s.points.map((p) => p[0]);
  const ys = s.points.map((p) => p[1]);
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
}

/** A close-up for a spot without a painting: the plan around it as a framed evidence photograph, 300 × 300. */
export function detailSvg(sc: PlanScene, zoneId: string, opts: DetailOpts = {}): string {
  const seed = hash(`${opts.seedKey ?? sc.locationId}/${zoneId}`);
  const id = `d${(seed % 99991).toString(36)}`;
  const zone = sc.zones.find((z) => z.id === zoneId);
  const S = 300;
  const M = 16; // the photo's paper border
  const P = S - 2 * M; // photo side
  const PH = P - 30; // photo height (the scale strip sits under it)
  const p = planBody(sc, id, hash(opts.seedKey ?? sc.locationId));
  // the crop: the spot enlarged to fill about half the photo, kept inside the plan
  const b = zone ? zoneBox(zone.shape) : { x: 0.35, y: 0.35, w: 0.3, h: 0.3 };
  const bx = X(b.x), by = Y(b.y), bw = X(b.w), bh = Y(b.h);
  const side = Math.min(PLAN_H, Math.max(170, Math.max(bw, bh * (P / PH)) * 2.1));
  const cw = side;
  const ch = side * (PH / P);
  const cx0 = Math.min(PLAN_W - cw, Math.max(0, bx + bw / 2 - cw / 2));
  const cy0 = Math.min(PLAN_H - ch, Math.max(0, by + bh / 2 - ch / 2));
  const k = P / cw;
  // the spot, in photo coordinates
  const zx = M + (bx - cx0) * k, zy = M + (by - cy0) * k, zw = bw * k, zh = bh * k;
  const br = Math.min(14, zw / 3, zh / 3);
  const brackets = `M${n(zx - 4)} ${n(zy + br)}V${n(zy - 4)}H${n(zx + br)} M${n(zx + zw - br)} ${n(zy - 4)}H${n(zx + zw + 4)}V${n(zy + br)} M${n(zx - 4)} ${n(zy + zh - br)}V${n(zy + zh + 4)}H${n(zx + br)} M${n(zx + zw - br)} ${n(zy + zh + 4)}H${n(zx + zw + 4)}V${n(zy + zh - br)}`;
  const idx = String(Math.max(1, opts.index ?? 1)).padStart(2, '0');
  const tx = Math.min(M + P - 30, Math.max(M + 8, zx + zw + 10));
  const ty = Math.min(M + PH - 8, Math.max(M + 30, zy + 6));
  // the forensic scale under the photo: six alternating centimetres
  let scale = '';
  for (let i = 0; i < 6; i++) scale += `<rect x="${n(M + 6 + i * 11)}" y="${n(M + PH + 10)}" width="11" height="6" fill="${i % 2 ? INK.bone : '#0C0C0D'}" stroke="${INK.bone}" stroke-width="0.6"/>`;
  const caption = `${(opts.caseNumber ?? '').toUpperCase()}${opts.caseNumber ? ' · ' : ''}ITEM ${idx}`;
  const defs =
    p.defs +
    `<clipPath id="${id}-ph"><rect x="${M}" y="${M}" width="${P}" height="${PH}"/></clipPath>` +
    `<radialGradient id="${id}-spot" cx="${n((zx + zw / 2) / S)}" cy="${n((zy + zh / 2) / S)}" r="0.55"><stop offset="0" stop-color="${INK.lamp}" stop-opacity="0.22"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>`;
  const corner = (x: number, y: number, rot: number) => `<path transform="translate(${n(x)} ${n(y)}) rotate(${rot})" d="M0 0h18l-18 18z" fill="#2A2014" stroke="${INK.brass}" stroke-width="1" opacity="0.9"/>`;
  const body =
    `<rect width="${S}" height="${S}" fill="#1B1B1C"/>` +
    `<rect x="4" y="4" width="${S - 8}" height="${S - 8}" fill="#202021" stroke="#000" stroke-width="1"/>` +
    `<g clip-path="url(#${id}-ph)"><g transform="translate(${n(M - cx0 * k)} ${n(M - cy0 * k)}) scale(${k.toFixed(4)})">${p.body}</g>` +
    `<rect x="${M}" y="${M}" width="${P}" height="${PH}" fill="url(#${id}-spot)"/></g>` +
    `<rect x="${n(zx)}" y="${n(zy)}" width="${n(zw)}" height="${n(zh)}" fill="none" stroke="${INK.lamp}" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.8"/>` +
    `<path d="${brackets}" fill="none" stroke="${INK.brassHi}" stroke-width="2.2"/>` +
    // the evidence tent with its number
    `<g transform="translate(${n(tx)} ${n(ty)})"><path d="M0 0 L11 -24 L22 0Z" fill="${INK.brass}" stroke="#1C150C" stroke-width="1.2"/><path d="M11 -24 L22 0 L26 -3 L15 -26Z" fill="#6E5A34"/>` +
    `<text x="11" y="-5" text-anchor="middle" font-family="${FONT.mono}" font-size="9" fill="#120E09">${idx}</text></g>` +
    corner(M - 2, M - 2, 0) + corner(M + P + 2, M - 2, 90) + corner(M + P + 2, M + PH + 2, 180) + corner(M - 2, M + PH + 2, 270) +
    scale +
    `<text x="${M + 76}" y="${n(M + PH + 16)}" font-family="${FONT.mono}" font-size="7" fill="${INK.bone}" opacity="0.7">CM</text>` +
    `<text x="${S - M}" y="${n(M + PH + 17)}" text-anchor="end" font-family="${FONT.mono}" font-size="8" letter-spacing="0.8" fill="${INK.brass}">${esc(caption)}</text>` +
    grain(seed, S, S, 140, 0.8);
  return svgRoot(S, S, body, defs);
}
