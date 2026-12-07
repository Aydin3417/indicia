// W20-A / W21-S: the scene plate for a room without a painting. Drawn in the scene's own units (1000 × 820, the canvas
// aspect), from the plan the server sends and the zones' rectangles, so every tappable spot sits exactly where its
// drawn object is. W21-S turned the measured floor plan into an ink plate of the room seen from above: a ground
// (boards, stone, concrete, cobbles, snow), walls with thickness or a fence or a deck over the sea, light pools, and
// a recognisable object for each rectangle (see rooms.ts for which, objects.ts for how). Close-ups of such a room get
// an evidence card: the same plate, enlarged around the spot, framed like a forensic photograph with a scale and a tent.
import type { PlanShape, ZoneShapeView } from '../../../shared/api';
import { FONT, INK, esc, grain, hash, n, rng, svgRoot } from './svg';
import { washes } from './face';
import { AREA_KINDS, classify, roomLook, type Ground, type ObjKind, type RoomLook } from './rooms';
import { C, drawObject, type Side } from './objects';
import { clubTables, rug } from './furniture';

export const PLAN_W = 1000;
export const PLAN_H = 820;

export interface PlanScene {
  locationId: string;
  name?: string;
  plan: PlanShape[];
  zones: { id: string; label?: string; shape: ZoneShapeView; reveal?: string }[];
}

type Rct = { x: number; y: number; w: number; h: number; label?: string; dashed?: boolean; zoneId?: string; zoneLabel?: string };

const X = (v: number) => v * PLAN_W;
const Y = (v: number) => v * PLAN_H;
const near = (a: number, b: number, t: number) => Math.abs(a - b) < t;

/** Rectangles to draw: the plan's own (each matched to the visible zone at the same place), plus visible zone rectangles the plan does not already have. */
function rects(sc: PlanScene): Rct[] {
  const out: Rct[] = sc.plan.filter((p): p is Extract<PlanShape, { t: 'rect' }> => p.t === 'rect').map((p) => ({ ...p }));
  for (const z of sc.zones) {
    if (z.shape.kind !== 'rect' || (z.reveal && z.reveal !== 'visible')) continue;
    const s = z.shape;
    const known = out.find((r) => near(r.x, s.x, 0.012) && near(r.y, s.y, 0.012) && near(r.w, s.w, 0.02) && near(r.h, s.h, 0.02));
    if (known) { known.zoneId = z.id; known.zoneLabel = z.label; } else out.push({ x: s.x, y: s.y, w: s.w, h: s.h, zoneId: z.id, zoneLabel: z.label });
  }
  // big pieces first, so small ones lie on top
  return out.sort((a, b) => b.w * b.h - a.w * a.h);
}

const holds = (a: Rct, b: Rct) => a !== b && b.x >= a.x - 0.005 && b.y >= a.y - 0.005 && b.x + b.w <= a.x + a.w + 0.005 && b.y + b.h <= a.y + a.h + 0.005 && a.w * a.h > b.w * b.h * 1.4;

// ─────────────────────────────────────────────────────────────── grounds

const GROUND_FILL: Record<Ground, string> = {
  boards: '#3E3329', parquet: '#46372A', stone: '#3B3935', concrete: '#3C3B37', tiles: '#3C3A35', lino: '#363731', cobbles: '#35332F', snow: '#7A848B', heath: '#2D3226',
};

function ground(kind: Ground, x: number, y: number, w: number, h: number, r: () => number, idp: string): { defs: string; body: string } {
  const g = groundRaw(kind, x, y, w, h, r, idp);
  return { defs: g.defs + `<clipPath id="${idp}-gc"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/></clipPath>`, body: `<g clip-path="url(#${idp}-gc)">${g.body}</g>` };
}

function groundRaw(kind: Ground, x: number, y: number, w: number, h: number, r: () => number, idp: string): { defs: string; body: string } {
  const base = `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${GROUND_FILL[kind]}"/>`;
  let a = '', b = '', c = '';
  const x2 = x + w, y2 = y + h;
  if (kind === 'boards') {
    for (let yy = y + 26; yy < y2; yy += 26) {
      a += `M${n(x)} ${n(yy)}H${n(x2)}`;
      for (let xx = x + r() * 180; xx < x2; xx += 140 + r() * 160) b += `M${n(xx)} ${n(yy - 26)}v26`;
      if (r() < 0.5) c += `M${n(x + r() * w * 0.6)} ${n(yy - 13 + (r() - 0.5) * 8)}h${n(60 + r() * 160)}`;
    }
    return { defs: '', body: base + `<path d="${a}" stroke="#16110C" stroke-width="2" opacity="0.7"/><path d="${b}" stroke="#16110C" stroke-width="1.6" opacity="0.6"/><path d="${c}" stroke="#7A6248" stroke-width="1" opacity="0.25"/>` };
  }
  if (kind === 'parquet') {
    // W28-P: worn oak parquet in a basket weave, cells of three blocks turned each way, a few blocks paler or darker
    const cs = 54;
    let row = 0;
    for (let yy = y; yy < y2; yy += cs, row++) {
      let col = 0;
      for (let xx = x; xx < x2; xx += cs, col++) {
        const across = (row + col) % 2 === 0;
        for (let k = 1; k < 3; k++) a += across ? `M${n(xx)} ${n(yy + (k * cs) / 3)}h${n(cs)}` : `M${n(xx + (k * cs) / 3)} ${n(yy)}v${n(cs)}`;
        const pick = r();
        if (pick < 0.12) b += `M${n(xx)} ${n(yy)}h${cs}v${cs}h-${cs}z`;
        else if (pick > 0.9) c += `M${n(xx)} ${n(yy)}h${cs}v${cs}h-${cs}z`;
      }
    }
    for (let yy = y; yy <= y2; yy += cs) a += `M${n(x)} ${n(yy)}H${n(x2)}`;
    let grid = '';
    for (let xx = x; xx <= x2; xx += cs) grid += `M${n(xx)} ${n(y)}V${n(y2)}`;
    return { defs: '', body: base + `<path d="${b}" fill="#000" opacity="0.14"/><path d="${c}" fill="#C9A27A" opacity="0.07"/><path d="${a}" stroke="#1A130D" stroke-width="1.2" opacity="0.55"/><path d="${grid}" stroke="#140F0A" stroke-width="2" opacity="0.6"/>` };
  }
  if (kind === 'stone' || kind === 'tiles' || kind === 'lino') {
    const sw = kind === 'stone' ? 120 : kind === 'tiles' ? 60 : 50, sh = kind === 'stone' ? 80 : sw;
    let row = 0;
    for (let yy = y; yy < y2; yy += sh, row++) {
      a += `M${n(x)} ${n(yy)}H${n(x2)}`;
      const off = kind === 'stone' && row % 2 ? sw / 2 : 0;
      for (let xx = x + off; xx < x2; xx += sw) {
        a += `M${n(xx)} ${n(yy)}v${n(Math.min(sh, y2 - yy))}`;
        const pick = r();
        const tw = Math.min(sw, x2 - xx), th = Math.min(sh, y2 - yy);
        if (kind === 'lino' ? (Math.round((xx - x) / sw) + row) % 2 === 0 : pick < 0.22) b += `M${n(xx)} ${n(yy)}h${n(tw)}v${n(th)}h${n(-tw)}z`;
        else if (kind === 'stone' && pick > 0.85) c += `M${n(xx)} ${n(yy)}h${n(tw)}v${n(th)}h${n(-tw)}z`;
      }
    }
    return { defs: '', body: base + `<path d="${b}" fill="#000" opacity="${kind === 'lino' ? 0.18 : 0.12}"/><path d="${c}" fill="#E8DCC4" opacity="0.05"/><path d="${a}" stroke="#14110E" stroke-width="${kind === 'stone' ? 2.2 : 1.4}" opacity="0.75"/>` };
  }
  if (kind === 'concrete') {
    for (let xx = x + 200; xx < x2; xx += 200) a += `M${n(xx)} ${n(y)}V${n(y2)}`;
    for (let yy = y + 200; yy < y2; yy += 200) a += `M${n(x)} ${n(yy)}H${n(x2)}`;
    for (let i = 0; i < 10; i++) b += `<ellipse cx="${n(x + r() * w)}" cy="${n(y + r() * h)}" rx="${n(40 + r() * 90)}" ry="${n(30 + r() * 60)}" fill="${r() < 0.5 ? '#000' : '#E8DCC4'}" opacity="0.05"/>`;
    for (let i = 0; i < 4; i++) { let px = x + r() * w, py = y + r() * h; c += `M${n(px)} ${n(py)}`; for (let k = 0; k < 5; k++) { px += (r() - 0.5) * 50; py += 10 + r() * 20; c += `L${n(px)} ${n(py)}`; } }
    return { defs: '', body: base + b + `<path d="${a}" stroke="#191816" stroke-width="2" opacity="0.7"/><path d="${c}" fill="none" stroke="#191816" stroke-width="1" opacity="0.5"/>` };
  }
  if (kind === 'heath') {
    // W27-E: heather and grass in tufts, a few stones, the wind's grain across it
    for (let i = 0; i < Math.round((w * h) / 2200); i++) { const px = x + r() * w, py = y + r() * h; a += `M${n(px)} ${n(py)}l-3 -6M${n(px)} ${n(py)}l0 -7M${n(px)} ${n(py)}l3 -6`; }
    for (let i = 0; i < 14; i++) b += `<ellipse cx="${n(x + r() * w)}" cy="${n(y + r() * h)}" rx="${n(40 + r() * 90)}" ry="${n(20 + r() * 40)}" fill="${r() < 0.5 ? '#4A3A44' : '#3E4A34'}" opacity="0.3"/>`;
    return { defs: '', body: base + b + `<path d="${a}" stroke="#6E7A58" stroke-width="1.2" opacity="0.5"/>` };
  }
  if (kind === 'cobbles') {
    let row = 0;
    for (let yy = y; yy < y2; yy += 17, row++) {
      a += `M${n(x)} ${n(yy)}H${n(x2)}`;
      for (let xx = x + (row % 2) * 9 + r() * 4; xx < x2; xx += 18 + r() * 8) {
        a += `M${n(xx)} ${n(yy)}v17`;
        if (r() < 0.2) b += `M${n(xx + 2)} ${n(yy + 2)}h11v11h-11z`;
      }
    }
    return { defs: '', body: base + `<path d="${b}" fill="#E8DCC4" opacity="0.06"/><path d="${a}" stroke="#151412" stroke-width="1.8" opacity="0.55"/>` };
  }
  // snow: drifts and the blue shadows between them
  const gid = `${idp}-snow`;
  for (let i = 0; i < 10; i++) b += `<ellipse cx="${n(x + r() * w)}" cy="${n(y + r() * h)}" rx="${n(50 + r() * 110)}" ry="${n(14 + r() * 26)}" fill="${r() < 0.5 ? '#C9D1D6' : '#4E5A63'}" opacity="0.12"/>`;
  // wind ripples in the snow
  let a2 = '';
  for (let i = 0; i < Math.round((w * h) / 9000); i++) { const px = x + r() * w, py = y + r() * h, l = 14 + r() * 30; a2 += `M${n(px)} ${n(py)}q${n(l / 2)} ${n(-4 - r() * 3)} ${n(l)} 0`; }
  for (let i = 0; i < 220; i++) c += `M${n(x + r() * w)} ${n(y + r() * h)}h1`;
  b += `<path d="${a2}" fill="none" stroke="#525E67" stroke-width="1.4" opacity="0.35"/>`;
  return {
    defs: `<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#859098"/><stop offset="1" stop-color="#6C767E"/></linearGradient>`,
    body: `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="url(#${gid})"/>` + b + `<path d="${c}" stroke="#F4F7F8" stroke-width="1.6" stroke-linecap="round" opacity="0.55"/>`,
  };
}

function sea(x: number, y: number, w: number, h: number, r: () => number): string {
  let d = '';
  for (let i = 0; i < Math.round((w * h) / 2600); i++) d += `M${n(x + r() * w)} ${n(y + r() * h)}q6 -3 12 0t12 0`;
  return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${C.water}"/><path d="${d}" fill="none" stroke="#6A8896" stroke-width="1.2" opacity="0.3"/>`;
}

// ─────────────────────────────────────────────────────────────── areas (parts of the floor)

const SUBFLOOR: Record<Ground, Ground> = { boards: 'lino', parquet: 'lino', stone: 'boards', concrete: 'tiles', tiles: 'boards', lino: 'boards', cobbles: 'concrete', snow: 'boards', heath: 'boards' };

function area(kind: ObjKind, b: Rct, look: RoomLook, box: { x: number; y: number; w: number; h: number }, r: () => number, idp: string): { defs: string; body: string } {
  const x = X(b.x), y = Y(b.y), w = X(b.w), h = Y(b.h);
  if (kind === 'room') {
    const sub = look.ground === 'snow' ? 'boards' : SUBFLOOR[look.ground];
    const g = ground(sub, x, y, w, h, r, `${idp}r`);
    // the room's own walls, where they are not the outer wall
    const T = 0.012;
    let d = '';
    if (!near(b.y, box.y, T)) d += `M${n(x)} ${n(y)}H${n(x + w)}`;
    if (!near(b.y + b.h, box.y + box.h, T)) d += `M${n(x)} ${n(y + h)}H${n(x + w)}`;
    if (!near(b.x, box.x, T)) d += `M${n(x)} ${n(y)}V${n(y + h)}`;
    if (!near(b.x + b.w, box.x + box.w, T)) d += `M${n(x + w)} ${n(y)}V${n(y + h)}`;
    const warm = look.ground === 'snow' ? `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#8B5A34" opacity="0.35"/>` : '';
    return { defs: g.defs, body: g.body + warm + wallStroke(d, 12) };
  }
  if (kind === 'deck') {
    let d = '';
    for (let xx = x + 22; xx < x + w; xx += 22) d += `M${n(xx)} ${n(y)}V${n(y + h)}`;
    return { defs: '', body: `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#7B6A57" opacity="0.18"/><path d="${d}" stroke="#2A221A" stroke-width="1.6" opacity="0.22"/>` };
  }
  if (kind === 'corridor') {
    const g = ground('lino', x, y, w, h, r, `${idp}c`);
    const along = w >= h;
    const stripe = along ? `M${n(x + 10)} ${n(y + h - 14)}H${n(x + w - 10)}` : `M${n(x + w - 14)} ${n(y + 10)}V${n(y + h - 10)}`;
    return { defs: g.defs, body: g.body + `<path d="${stripe}" stroke="#C9A23A" stroke-width="5" stroke-dasharray="30 14" opacity="0.45"/>` };
  }
  if (kind === 'carpark') {
    let d = '';
    for (let xx = x + 30; xx < x + w - 20; xx += 70) d += `M${n(xx)} ${n(y + 10)}v${n(h * 0.32)}M${n(xx)} ${n(y + h - 10)}v${n(-h * 0.32)}`;
    const snowy = look.snow;
    return { defs: '', body: `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${snowy ? '#8E979D' : '#2C2D2E'}" opacity="${snowy ? 0.55 : 1}"/><path d="${d}" stroke="${snowy ? '#5E676E' : '#C9C4B6'}" stroke-width="4" opacity="0.5"/><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="#4A4F53" stroke-width="5" opacity="0.6"/>` };
  }
  if (kind === 'quay') {
    let d = '';
    for (let xx = x; xx < x + w; xx += 90) d += `M${n(xx)} ${n(y)}v${n(h)}`;
    d += `M${n(x)} ${n(y + h * 0.5)}H${n(x + w)}`;
    let bol = '';
    for (let xx = x + 60; xx < x + w - 30; xx += 190) bol += `<circle cx="${n(xx + 4)}" cy="${n(y + h - 16)}" r="13" fill="#000" opacity="0.35"/><circle cx="${n(xx)}" cy="${n(y + h - 20)}" r="12" fill="#22201E" stroke="${C.ink}" stroke-width="2"/><circle cx="${n(xx)}" cy="${n(y + h - 20)}" r="6" fill="none" stroke="#5A5650" stroke-width="2"/>`;
    return { defs: '', body: `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#4A4843"/><path d="${d}" stroke="#1E1D1B" stroke-width="2" opacity="0.7"/><rect x="${n(x)}" y="${n(y + h - 8)}" width="${n(w)}" height="10" fill="#6E6B64" stroke="${C.ink}" stroke-width="1.6"/>` + bol };
  }
  if (kind === 'pier') {
    const along = h >= w;
    let d = '', slush = '';
    if (along) { for (let yy = y + 12; yy < y + h; yy += 12) d += `M${n(x)} ${n(yy)}h${n(w)}`; }
    else for (let xx = x + 12; xx < x + w; xx += 12) d += `M${n(xx)} ${n(y)}v${n(h)}`;
    for (let i = 0; i < 18; i++) slush += `<ellipse cx="${n(x + w * (0.2 + r() * 0.6))}" cy="${n(y + r() * h)}" rx="${n(along ? 4 + r() * 6 : 8 + r() * 12)}" ry="${n(along ? 7 + r() * 10 : 4 + r() * 6)}" fill="#3C3A36" opacity="0.3"/>`;
    const tracks = along ? `M${n(x + w * 0.38)} ${n(y)}V${n(y + h)}M${n(x + w * 0.62)} ${n(y)}V${n(y + h)}` : `M${n(x)} ${n(y + h * 0.38)}H${n(x + w)}M${n(x)} ${n(y + h * 0.62)}H${n(x + w)}`;
    const edge = along ? `M${n(x)} ${n(y)}V${n(y + h)}M${n(x + w)} ${n(y)}V${n(y + h)}` : `M${n(x)} ${n(y)}H${n(x + w)}M${n(x)} ${n(y + h)}H${n(x + w)}`;
    return {
      defs: '',
      body: `<rect x="${n(x + 6)}" y="${n(y + 8)}" width="${n(w)}" height="${n(h)}" fill="#000" opacity="0.35"/><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#6D5A45"/><path d="${d}" stroke="#2A221A" stroke-width="2"/>` +
        (look.snow ? `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${C.snow}" opacity="0.55"/>` : '') + slush +
        `<path d="${tracks}" stroke="#2E2C29" stroke-width="3" opacity="0.5"/><path d="${edge}" stroke="#3E2F21" stroke-width="7"/>`,
    };
  }
  // W27-E: a rug on the boards, a hall runner, a lane, rocks, the club's tables
  if (kind === 'rug') return { defs: '', body: rug(x + 6, y + 6, w - 12, h - 12) };
  if (kind === 'hallway') {
    const along = h >= w;
    const body = along ? rug(x + w * 0.3, y + 20, w * 0.4, h - 40) : rug(x + 20, y + h * 0.3, w - 40, h * 0.4);
    return { defs: '', body };
  }
  if (kind === 'lane') {
    let gut = '', sheen = '';
    gut += `M${n(x + 6)} ${n(y)}V${n(y + h)}M${n(x + w - 6)} ${n(y)}V${n(y + h)}`;
    for (let i = 0; i < 8; i++) sheen += `<ellipse cx="${n(x + w * (0.2 + r() * 0.6))}" cy="${n(y + r() * h)}" rx="${n(8 + r() * 18)}" ry="${n(20 + r() * 40)}" fill="#8FA3AE" opacity="0.07"/>`;
    return { defs: '', body: `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#262626"/>` + sheen + `<path d="${gut}" stroke="#4A4843" stroke-width="10"/><path d="${gut}" stroke="#151412" stroke-width="2"/>` };
  }
  if (kind === 'rocks') {
    let out = `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${C.water}" opacity="0.6"/>`;
    for (let i = 0; i < 9; i++) out += `<ellipse cx="${n(x + r() * w)}" cy="${n(y + r() * h)}" rx="${n(14 + r() * 26)}" ry="${n(10 + r() * 18)}" fill="#3E3A35" stroke="${C.ink}" stroke-width="1.6"/>`;
    let foam = '';
    for (let i = 0; i < 10; i++) foam += `M${n(x + r() * w)} ${n(y + r() * h)}q5 -2 10 0`;
    return { defs: '', body: out + `<path d="${foam}" stroke="#9FC2CF" stroke-width="1.2" fill="none" opacity="0.4"/>` };
  }
  if (kind === 'clubtables') return { defs: '', body: clubTables(x, y, w, h, r) };
  // a yard: wet concrete with puddles
  let p = '';
  for (let i = 0; i < 5; i++) p += `<ellipse cx="${n(x + r() * w)}" cy="${n(y + r() * h)}" rx="${n(20 + r() * 40)}" ry="${n(10 + r() * 18)}" fill="#1C2328" opacity="0.5"/>`;
  return { defs: '', body: `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#46443F"/>` + p };
}

const mix2 = (a: string, b: string, t: number) => {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) * (1 - t) + p(b, i) * t).toString(16).padStart(2, '0')).join('');
};

/** W28-P: the inner faces of the outer walls, seen from above (a dolls'-house bevel), lit from the upper left, with the
 *  shadow the walls throw onto the floor along their foot. */
function wallFaces(x: number, y: number, w: number, h: number): string {
  const t = 18;
  const x2 = x + w, y2 = y + h;
  const face = (d: string, c: string) => `<path d="${d}" fill="${c}" stroke="#110E0B" stroke-width="1.2"/>`;
  return face(`M${n(x)} ${n(y)}H${n(x2)}L${n(x2 - t)} ${n(y + t)}H${n(x + t)}Z`, '#4C463D') +
    face(`M${n(x)} ${n(y)}L${n(x + t)} ${n(y + t)}V${n(y2 - t)}L${n(x)} ${n(y2)}Z`, '#403B33') +
    face(`M${n(x2)} ${n(y)}V${n(y2)}L${n(x2 - t)} ${n(y2 - t)}V${n(y + t)}Z`, '#2A2622') +
    face(`M${n(x)} ${n(y2)}H${n(x2)}L${n(x2 - t)} ${n(y2 - t)}H${n(x + t)}Z`, '#221F1B') +
    `<path d="M${n(x + t)} ${n(y + t + 9)}H${n(x2 - t)}M${n(x + t + 9)} ${n(y + t)}V${n(y2 - t)}" stroke="#000" stroke-width="18" opacity="0.2"/>` +
    `<path d="M${n(x + t)} ${n(y + t + 3)}H${n(x2 - t)}M${n(x + t + 3)} ${n(y + t)}V${n(y2 - t)}" stroke="#000" stroke-width="6" opacity="0.25"/>` +
    `<path d="M${n(x + t)} ${n(y + t)}H${n(x2 - t)}" stroke="#8A7E68" stroke-width="1.2" opacity="0.5"/>`;
}

/** Wall lines with thickness: a light outline either side of a dark core (the cut walls of a plan). */
const wallStroke = (d: string, t: number) => (d ? `<path d="${d}" stroke="#A8977A" stroke-width="${t + 3}" stroke-linecap="square" opacity="0.4"/><path d="${d}" stroke="#110E0B" stroke-width="${t}" stroke-linecap="square"/>` : '');

function door(d: Extract<PlanShape, { t: 'door' }>, floor: string): string {
  const x = X(d.x), y = Y(d.y);
  const r = d.r * PLAN_W;
  const a = (d.angle * Math.PI) / 180;
  const b = a + Math.PI / 2;
  const ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r;
  const bx = x + Math.cos(b) * r, by = y + Math.sin(b) * r;
  const lx = Math.cos(b) * 3.5, ly = Math.sin(b) * 3.5;
  return (
    `<path d="M${n(x)} ${n(y)}L${n(ex)} ${n(ey)}" stroke="${floor}" stroke-width="24"/>` +
    `<path d="M${n(x)} ${n(y)}L${n(ex)} ${n(ey)}" stroke="#000" stroke-width="24" opacity="0.2"/>` +
    `<path d="M${n(bx)} ${n(by)}A${n(r)} ${n(r)} 0 0 0 ${n(ex)} ${n(ey)}" fill="none" stroke="${INK.bone}" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.5"/>` +
    `<path d="M${n(x + lx)} ${n(y + ly)}L${n(bx + lx)} ${n(by + ly)}" stroke="#000" stroke-width="7" opacity="0.35"/>` +
    `<path d="M${n(x)} ${n(y)}L${n(bx)} ${n(by)}" stroke="${C.wood}" stroke-width="7"/>` +
    `<circle cx="${n(x)}" cy="${n(y)}" r="4" fill="${INK.brass}"/>`
  );
}

/** A chalk outline where the body lay. */
function body(b: Extract<PlanShape, { t: 'body' }>): string {
  const d = 'M6 -41L20 -38L38 -50L50 -66L57 -60L45 -42L28 -26L24 -4L26 14L34 48L40 80L30 85L22 52L6 20L-4 20L-12 50L-24 76L-33 73L-24 46L-24 14L-22 -4L-28 -24L-44 -6L-50 14L-58 10L-52 -12L-36 -36L-20 -38L-6 -41Z';
  const g = `translate(${n(X(b.x))} ${n(Y(b.y))}) rotate(${n(b.angle + 90)}) scale(0.95)`;
  return `<g transform="${g}"><path d="${d}" fill="none" stroke="#000" stroke-width="6" stroke-linejoin="round" opacity="0.35"/><circle cx="0" cy="-54" r="12" fill="none" stroke="#000" stroke-width="6" opacity="0.35"/>` +
    `<path d="${d}" fill="none" stroke="#F2EFE8" stroke-width="2.6" stroke-linejoin="round" opacity="0.9"/><circle cx="0" cy="-54" r="12" fill="none" stroke="#F2EFE8" stroke-width="2.6" opacity="0.9"/></g>`;
}

function nearestSide(r: Rct, box: { x: number; y: number; w: number; h: number }): Side {
  const d: [Side, number][] = [['t', r.y - box.y], ['b', box.y + box.h - (r.y + r.h)], ['l', r.x - box.x], ['r', box.x + box.w - (r.x + r.w)]];
  return d.sort((a, b) => a[1] - b[1])[0][0];
}

/** The whole plan's drawing (no root), in plan units. `id` keeps gradient ids unique when nested. */
function planBody(sc: PlanScene, id: string, seed: number): { defs: string; body: string } {
  const walls = sc.plan.filter((p): p is Extract<PlanShape, { t: 'wall' }> => p.t === 'wall');
  const wallD = walls.map((w) => `M${n(X(w.x1))} ${n(Y(w.y1))}L${n(X(w.x2))} ${n(Y(w.y2))}`).join('');
  const list = rects(sc);
  const look = roomLook(sc.locationId, list.map((r) => `${r.label ?? ''} ${r.zoneLabel ?? ''}`).concat(sc.name ?? ''));
  const xs = walls.flatMap((w) => [w.x1, w.x2]);
  const ys = walls.flatMap((w) => [w.y1, w.y2]);
  const box = walls.length ? { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) } : { x: 0, y: 0, w: 1, h: 1 };
  const bx = X(box.x), by = Y(box.y), bw = X(box.w), bh = Y(box.h);
  let defs = '';
  let out = `<rect width="${PLAN_W}" height="${PLAN_H}" fill="#0E0D0C"/>`;

  // ground (outside: the whole plate; inside: the walls' box), the sea, a building front
  const rg = rng(seed ^ 0x9e3779b9);
  const whole = look.outdoor && look.shell !== 'deck';
  if (look.sea?.side === 'around') out += sea(0, 0, PLAN_W, PLAN_H, rg);
  const g = whole ? ground(look.ground, 0, 0, PLAN_W, PLAN_H, rg, id) : ground(look.ground, bx, by, bw, bh, rg, id);
  defs += g.defs;
  out += g.body;
  if (look.sea && look.sea.side !== 'around') {
    const at = look.sea.from ?? 0.9;
    if (look.sea.side === 'bottom') {
      const sy = Y(at);
      let rocks = '';
      for (let xx = 0; xx < PLAN_W; xx += 18 + rg() * 20) rocks += `<ellipse cx="${n(xx)}" cy="${n(sy + (rg() - 0.3) * 6)}" rx="${n(10 + rg() * 12)}" ry="${n(5 + rg() * 5)}" fill="#24221F" stroke="${C.ink}" stroke-width="1"/>`;
      out += sea(0, sy, PLAN_W, PLAN_H - sy, rg) + rocks + (look.snow ? `<path d="M0 ${n(sy - 4)}H${PLAN_W}" stroke="${C.snow}" stroke-width="4" opacity="0.6"/>` : '');
    } else {
      const sx = X(at);
      out += sea(sx, 0, PLAN_W - sx, PLAN_H, rg);
    }
  }
  if (look.facade) {
    let win = '';
    for (let xx = 30; xx < PLAN_W - 30; xx += 64) win += `<rect x="${n(xx)}" y="6" width="22" height="${n(by - 16)}" fill="${rg() < 0.35 ? INK.lamp : '#1E2226'}" opacity="${rg() < 0.35 ? 0.55 : 0.9}"/>`;
    out += `<rect width="${PLAN_W}" height="${n(by)}" fill="#1A1917"/>` + win + `<rect x="${n(PLAN_W / 2 - 8)}" y="0" width="16" height="${n(by)}" fill="#0E0D0C"/><path d="M0 ${n(by)}H${PLAN_W}" stroke="#5A564F" stroke-width="5"/>`;
  }

  // the shell
  if (look.shell === 'walls') {
    // walls go on last (after the furniture), the paper beyond them now
    out += `<path d="M0 0H${PLAN_W}V${PLAN_H}H0Z M${n(bx)} ${n(by)}V${n(by + bh)}H${n(bx + bw)}V${n(by)}Z" fill="#0E0D0C" fill-rule="evenodd"/>`;
  }

  // W28-P: the floor laid in watercolour (a few loose pools and their tide lines, so no floor is one flat fill), then
  // the inner faces of the walls seen from above, lit from the upper left, as in the painted plates
  {
    const fill = GROUND_FILL[look.ground];
    const area0 = whole ? { x: 0, y: 0, w: PLAN_W, h: PLAN_H } : { x: bx, y: by, w: bw, h: bh };
    out += washes(seed ^ 0x3c1, PLAN_W, PLAN_H, [mix2(fill, '#C9A27A', 0.4), mix2(fill, '#000000', 0.5), mix2(fill, '#7E8670', 0.4)], 5, 0.9, area0);
  }
  if (look.shell === 'walls') out += wallFaces(bx, by, bw, bh);
  // areas and objects, big first
  const floorColor = GROUND_FILL[look.ground];
  let ticks = '';
  const drawDecor = () => { for (const [i, d] of (look.decor ?? []).entries()) {
    const rr = rng(hash(`${sc.locationId}/decor${i}`));
    const r0 = { x: d.x, y: d.y, w: d.w, h: d.h };
    if (AREA_KINDS.has(d.kind)) {
      const a = area(d.kind, r0, look, box, rr, `${id}-d${i}`);
      defs += a.defs;
      out += a.body;
    } else out += drawObject(d.kind, { x: X(d.x), y: Y(d.y), w: X(d.w), h: Y(d.h) }, { r: rr, side: d.side ?? nearestSide(r0, box), snow: !!look.snow, outdoor: !!look.outdoor, id: `${id}-d${i}` });
  } };
  // W28-P: two passes, so the set dressing stands on a sub-room's floor but under every object of the room
  const kinds = list.map((r) => classify(look, r, [r.label, r.zoneLabel], r.zoneId, list.some((o) => holds(r, o))));
  const order = [...list.keys()].filter((i) => AREA_KINDS.has(kinds[i])).concat(-1, [...list.keys()].filter((i) => !AREA_KINDS.has(kinds[i])));
  order.forEach((i) => {
    if (i < 0) { drawDecor(); return; }
    const r = list[i];
    const kind = kinds[i];
    const x = X(r.x), y = Y(r.y), w = X(r.w), h = Y(r.h);
    const rr = rng(hash(`${sc.locationId}/${r.zoneId ?? `${r.x},${r.y}`}`));
    if (AREA_KINDS.has(kind)) {
      const a = area(kind, r, look, box, rr, `${id}-a${i}`);
      defs += a.defs;
      out += `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#0B0907" opacity="0.1"/>` + a.body;
    } else {
      out += `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#0B0907" opacity="0.14"/>` +
        drawObject(kind, { x, y, w, h }, { r: rr, side: nearestSide(r, box), plainDoor: kind === 'door' && sc.plan.some((q) => q.t === 'door' && q.x >= r.x - 0.01 && q.x <= r.x + r.w + 0.01 && q.y >= r.y - 0.01 && q.y <= r.y + r.h + 0.01), snow: !!look.snow && !insideRoom(r, list, look), outdoor: !!look.outdoor, id: `${id}-o${i}` });
    }
    if (r.zoneId && !AREA_KINDS.has(kind)) {
      const t = Math.min(12, w / 4, h / 4);
      ticks += `M${n(x - 3)} ${n(y + t)}V${n(y - 3)}H${n(x + t)} M${n(x + w - t)} ${n(y - 3)}H${n(x + w + 3)}V${n(y + t)} M${n(x - 3)} ${n(y + h - t)}V${n(y + h + 3)}H${n(x + t)} M${n(x + w - t)} ${n(y + h + 3)}H${n(x + w + 3)}V${n(y + h - t)}`;
    }
  });

  // walls, fence or deck edge over everything on the floor
  const edge = `M${n(bx)} ${n(by)}H${n(bx + bw)}V${n(by + bh)}H${n(bx)}Z`;
  if (look.shell === 'walls') out += wallStroke(wallD, 20);
  else if (look.shell === 'fence' || look.shell === 'deck') {
    let posts = '';
    const step = 46;
    for (let xx = bx; xx <= bx + bw + 1; xx += step) posts += `M${n(xx - 4)} ${n(by - 4)}h8v8h-8zM${n(xx - 4)} ${n(by + bh - 4)}h8v8h-8z`;
    for (let yy = by + step; yy < by + bh; yy += step) posts += `M${n(bx - 4)} ${n(yy - 4)}h8v8h-8zM${n(bx + bw - 4)} ${n(yy - 4)}h8v8h-8z`;
    const deck = look.shell === 'deck';
    out += `<path d="${edge}" fill="none" stroke="#000" stroke-width="${deck ? 16 : 8}" opacity="0.4" transform="translate(4 6)"/>` +
      `<path d="${edge}" fill="none" stroke="${deck ? '#4A3A2A' : '#5A4A38'}" stroke-width="${deck ? 12 : 5}"/>` +
      `<path d="${posts}" fill="#2E241A" stroke="${C.ink}" stroke-width="1"/>` +
      (look.snow ? `<path d="${edge}" fill="none" stroke="${C.snow}" stroke-width="${deck ? 4 : 2}" opacity="0.75" transform="translate(-1 -2)"/>` : '');
  }
  const extras = sc.plan.map((p) => {
    if (p.t === 'door') return door(p, look.shell === 'walls' ? floorColor : '#4A3A2A');
    if (p.t === 'body') return body(p);
    if (p.t === 'text') {
      const tx = X(p.x), ty = Y(p.y) + 6;
      return `<text x="${n(tx)}" y="${n(ty)}" font-family="${FONT.mono}" font-size="15" letter-spacing="2" fill="none" stroke="#0B0907" stroke-width="4" opacity="0.7">${esc(p.text)}</text>` +
        `<text x="${n(tx)}" y="${n(ty)}" font-family="${FONT.mono}" font-size="15" letter-spacing="2" fill="${INK.brassHi}" opacity="0.9">${esc(p.text)}</text>`;
    }
    return '';
  }).join('');

  // light pools
  let lights = '';
  (look.lamps ?? autoLamps(list)).forEach((l, i) => {
    const gid = `${id}-L${i}`;
    const col = l.warm ? '#F2C27C' : '#BFD6E4';
    const k = l.k ?? 1;
    // W28-P: a real pool of lamp light: a hot centre, a soft shoulder, falling off to nothing (the room is darkened
    // first, so the pools carry the scene, like the painted plates' one warm lamp)
    defs += `<radialGradient id="${gid}" cx="${n(X(l.x))}" cy="${n(Y(l.y))}" r="${n(X(l.r))}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${col}" stop-opacity="${n(Math.min(0.62, 0.44 * k))}"/><stop offset="0.3" stop-color="${col}" stop-opacity="${n(0.24 * k)}"/><stop offset="0.65" stop-color="${col}" stop-opacity="${n(0.07 * k)}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`;
    lights += `<circle cx="${n(X(l.x))}" cy="${n(Y(l.y))}" r="${n(X(l.r))}" fill="url(#${gid})"/>`;
  });
  out += look.outdoor ? `<rect width="${PLAN_W}" height="${PLAN_H}" fill="#0A1622" opacity="0.38"/>` : `<rect width="${PLAN_W}" height="${PLAN_H}" fill="#07080A" opacity="0.26"/>`;
  // W27-E: no lettering inside the room: the furniture is drawn as what it is, and the scene names its spots itself
  out += extras + lights + `<path d="${ticks}" fill="none" stroke="${INK.brassHi}" stroke-width="1.6" opacity="0.6"/>`;
  return { defs, body: out };
}

/** Is this rectangle inside a room (under a roof), on an outdoor plate? Then no snow lies on it. */
function insideRoom(r: Rct, list: Rct[], look: RoomLook): boolean {
  if (!look.outdoor) return true;
  return list.some((o) => holds(o, r) && classify(look, o, [o.label, o.zoneLabel], o.zoneId, true) === 'room');
}

/** Rooms without hand-set lamps: a warm pool over each of the two biggest objects and a soft one over the middle. */
function autoLamps(list: Rct[]) {
  const big = list.filter((r) => !r.dashed).slice(0, 2);
  return [{ x: 0.5, y: 0.45, r: 0.45, warm: true, k: 0.6 }, ...big.map((r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2, r: Math.max(0.14, Math.max(r.w, r.h) * 0.7), warm: true, k: 0.9 }))];
}

export interface PlanOpts {
  /** a stable key for the seeded details (the location id) */
  seedKey?: string;
  /** the room's name for the title block; left out = no title block */
  title?: string;
  /** the viewer's language (Turkish upper-cases i as İ) */
  locale?: 'tr' | 'en' | 'de';
}

/** Drawn plates by their inputs: a room is drawn once per session, not on every mount (plate, thumbnail, close-up). */
const CACHE = new Map<string, string>();
const CACHE_MAX = 40;
function memo(kind: string, sc: PlanScene, extra: unknown, make: () => string): string {
  const key = JSON.stringify([kind, sc.locationId, sc.name, sc.plan, sc.zones.map((z) => [z.id, z.label, z.reveal, z.shape]), extra]);
  const hit = CACHE.get(key);
  if (hit !== undefined) { CACHE.delete(key); CACHE.set(key, hit); return hit; }
  const svg = make();
  CACHE.set(key, svg);
  if (CACHE.size > CACHE_MAX) CACHE.delete(CACHE.keys().next().value as string);
  return svg;
}

/** The full scene plate, 1000 × 820. */
export function planSvg(sc: PlanScene, opts: PlanOpts = {}): string {
  return memo('plan', sc, opts, () => drawPlan(sc, opts));
}

function drawPlan(sc: PlanScene, opts: PlanOpts): string {
  const seed = hash(opts.seedKey ?? sc.locationId);
  const id = `p${(seed % 99991).toString(36)}`;
  const p = planBody(sc, id, seed);
  const title = opts.title ?? sc.name;
  // a plan note in the bottom-right corner (an exit arrow) takes the place of the scale bar
  const corner = sc.plan.some((q) => q.t === 'text' && q.y > 0.9 && q.x > 0.55);
  const block = title
    ? `<g opacity="0.85"><text x="40" y="${PLAN_H - 12}" font-family="${FONT.mono}" font-size="14" letter-spacing="3" fill="${INK.brass}">${esc(`PLAN · ${title}`.toLocaleUpperCase(opts.locale ?? (/[ğışİöüç]/i.test(title) ? 'tr' : 'en')).slice(0, 60))}</text>` +
      (corner ? '' : `<path d="M${PLAN_W - 210} ${PLAN_H - 18}h120" stroke="${INK.bone}" stroke-width="2" opacity="0.6"/>` +
      `<path d="M${PLAN_W - 210} ${PLAN_H - 18}h30M${PLAN_W - 150} ${PLAN_H - 18}h30" stroke="${INK.bone}" stroke-width="6" opacity="0.5"/>` +
      `<text x="${PLAN_W - 82} " y="${PLAN_H - 13}" font-family="${FONT.mono}" font-size="12" fill="${INK.bone}" opacity="0.55">5 m</text>` +
      `<path d="M${PLAN_W - 40} ${PLAN_H - 10} l8 -24 l8 24 l-8 -6z" fill="${INK.brass}"/><text x="${PLAN_W - 32}" y="${PLAN_H - 38}" text-anchor="middle" font-family="${FONT.mono}" font-size="11" fill="${INK.brass}">N</text>`) + '</g>'
    : '';
  const defs =
    p.defs +
    `<radialGradient id="${id}-lamp" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stop-color="${INK.lamp}" stop-opacity="0.14"/><stop offset="0.6" stop-color="${INK.lampDeep}" stop-opacity="0.06"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="${id}-vig" cx="0.5" cy="0.5" r="0.72"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.72"/></radialGradient>`;
  const body =
    p.body +
    `<rect width="${PLAN_W}" height="${PLAN_H}" fill="url(#${id}-lamp)"/>` +
    grain(seed, PLAN_W, PLAN_H, 900, 1) +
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
  locale?: 'tr' | 'en' | 'de';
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
  return memo('detail', sc, [zoneId, opts], () => drawDetail(sc, zoneId, opts));
}

function drawDetail(sc: PlanScene, zoneId: string, opts: DetailOpts): string {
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
  const caption = `${(opts.caseNumber ?? '').toUpperCase()}${opts.caseNumber ? ' · ' : ''}${opts.locale === 'tr' ? 'DELİL' : opts.locale === 'de' ? 'BEWEIS' : 'ITEM'} ${idx}`;
  const defs =
    p.defs +
    `<clipPath id="${id}-ph"><rect x="${M}" y="${M}" width="${P}" height="${PH}"/></clipPath>` +
    // W28-P: the torch from the upper left (as on the painted close-ups): a hot warm centre just above and left of the spot
    `<radialGradient id="${id}-spot" cx="${n((zx + zw / 2) / S - 0.05)}" cy="${n((zy + zh / 2) / S - 0.05)}" r="0.6"><stop offset="0" stop-color="#FFE0A8" stop-opacity="0.34"/><stop offset="0.35" stop-color="${INK.lamp}" stop-opacity="0.12"/><stop offset="0.7" stop-color="#000" stop-opacity="0.25"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></radialGradient>`;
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
