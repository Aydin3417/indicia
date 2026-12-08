// W41-D: close-up hotspots must sit on the drawn object (P2 #3, P1 #17).
// A spot without a painting gets the procedural evidence photograph (`detailSvg` in src/art/procedural/plan.ts): the
// plan cropped around the zone, the zone framed by dashed brackets. A detail's {x, y} is a fraction of that 300 × 300
// card. This repeats the card's crop maths and fails a detail that lies more than TOL outside the framed zone, where
// the card draws only floor. Painted close-ups (src/art/registry.ts `closeUps`) have no prop map: their details are
// listed for a by-eye check and only bounds-checked here.
// Run: npx tsx scripts/check-closeups.ts [--list]
import { readFileSync } from 'node:fs';
import { ALL_CASES } from '../server/cases/index.ts';
import type { ZoneShape } from '../server/engine/types.ts';

const PLAN_W = 1000, PLAN_H = 820;
const S = 300, M = 16, P = S - 2 * M, PH = P - 30;
/** how far outside the framed zone a detail may sit, as a fraction of the card */
export const TOL = 0.06;

const registry = readFileSync(new URL('../src/art/registry.ts', import.meta.url), 'utf8');
const block = registry.slice(registry.indexOf('export const closeUps'));
const painted = new Set([...block.slice(0, block.indexOf('\n};')).matchAll(/^ {2}"([^"]+)"/gm)].map((m) => m[1]));

function zoneBox(s: ZoneShape): { x: number; y: number; w: number; h: number } {
  if (s.kind === 'rect') return { x: s.x, y: s.y, w: s.w, h: s.h };
  if (s.kind === 'circle') return { x: s.x - s.r, y: s.y - s.r * (PLAN_W / PLAN_H), w: s.r * 2, h: s.r * 2 * (PLAN_W / PLAN_H) };
  const xs = s.points.map((p) => p[0]);
  const ys = s.points.map((p) => p[1]);
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
}

type Box = { x0: number; y0: number; x1: number; y1: number };

/** the card's crop of the plan around a zone (same maths as drawDetail), as a plan-box → card-fractions map */
function crop(shape: ZoneShape): (b: { x: number; y: number; w: number; h: number }) => Box {
  const b = zoneBox(shape);
  const bx = b.x * PLAN_W, by = b.y * PLAN_H, bw = b.w * PLAN_W, bh = b.h * PLAN_H;
  const side = Math.min(PLAN_H, Math.max(170, Math.max(bw, bh * (P / PH)) * 2.1));
  const cw = side, ch = side * (PH / P);
  const cx0 = Math.min(PLAN_W - cw, Math.max(0, bx + bw / 2 - cw / 2));
  const cy0 = Math.min(PLAN_H - ch, Math.max(0, by + bh / 2 - ch / 2));
  const k = P / cw;
  return (r) => {
    const zx = M + (r.x * PLAN_W - cx0) * k, zy = M + (r.y * PLAN_H - cy0) * k;
    // clipped to the photo
    return { x0: Math.max(M, zx) / S, y0: Math.max(M, zy) / S, x1: Math.min(M + P, zx + r.w * PLAN_W * k) / S, y1: Math.min(M + PH, zy + r.h * PLAN_H * k) / S };
  };
}

/** the framed zone on the evidence card, in card fractions */
export function framedZone(shape: ZoneShape): Box {
  return crop(shape)(zoneBox(shape));
}

const off = (b: Box, x: number, y: number) => Math.hypot(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.y0 - y, 0, y - b.y1));

/** every drawn-card detail off its framed zone (errors), and the details on paintings left to the eye */
export function closeUpReport(): { errors: string[]; ok: string[]; byEye: string[]; checked: number } {
  const errors: string[] = [];
  const ok: string[] = [];
  const byEye: string[] = [];
  let checked = 0;
  for (const def of ALL_CASES) {
    for (const sc of def.v2?.scenes ?? []) {
      for (const z of sc.zones) {
        for (const d of z.details ?? []) {
          if (d.x < 0.04 || d.x > 0.96 || d.y < 0.04 || d.y > 0.96) errors.push(`${def.id} ${z.id}/${d.id}: (${d.x}, ${d.y}) is at the edge of the card`);
          if (painted.has(z.id)) { byEye.push(`${def.id} ${z.id}/${d.id} (${d.x}, ${d.y}) painted`); continue; }
          checked++;
          const f = framedZone(z.shape);
          const line = `${def.id} ${z.id}/${d.id}: (${d.x}, ${d.y}) vs framed zone x ${f.x0.toFixed(2)}–${f.x1.toFixed(2)}, y ${f.y0.toFixed(2)}–${f.y1.toFixed(2)}`;
          if (off(f, d.x, d.y) > TOL) errors.push(`${line} — off the framed object`);
          else ok.push(line);
        }
      }
    }
  }
  return { errors, ok, byEye, checked };
}

if (/check-closeups.ts$/.test(process.argv[1] ?? '')) {
  const r = closeUpReport();
  if (process.argv.includes('--list')) for (const l of [...r.ok.map((x) => `✓ ${x}`), ...r.byEye.map((x) => `· ${x}`)]) console.log(`  ${l}`);
  console.log(`close-ups — ${r.errors.length ? 'INVALID' : 'VALID'} (${r.checked} drawn-card details checked, ${r.byEye.length} on paintings by eye)`);
  for (const e of r.errors) console.log(`  ✗ ${e}`);
  process.exit(r.errors.length ? 1 : 0);
}
