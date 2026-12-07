// Wave 19, stream S: the share cards as a flat list of drawing operations. Pure: one layout, two renderers
// (CardSvg.tsx for the on-screen preview and the native PNG; render.web.ts draws the same ops on a <canvas>).
// Sizes are in output pixels: story 1080×1920 (9:16), square 1080×1080.
import type { DailyCard, VerdictCard } from './text';

export type CardFormat = 'story' | 'square';
export const CARD_SIZE: Record<CardFormat, { w: number; h: number }> = {
  story: { w: 1080, h: 1920 },
  square: { w: 1080, h: 1080 },
};

/** Font roles; renderers map them to the loaded families (tokens.font). */
export type FontRole = 'serif' | 'serifBold' | 'serifItalic' | 'sans' | 'sansMedium' | 'mono' | 'monoMedium';

export type Op =
  | { k: 'rect'; x: number; y: number; w: number; h: number; fill?: string; stroke?: string; sw?: number; opacity?: number; rx?: number; rot?: number }
  | { k: 'vgrad'; id: string; x: number; y: number; w: number; h: number; stops: { o: number; c: string; a: number }[] }
  | { k: 'cover'; x: number; y: number; w: number; h: number; iw: number; ih: number; opacity?: number }
  | { k: 'text'; x: number; y: number; text: string; font: FontRole; size: number; fill: string; align?: 'left' | 'center' | 'right'; ls?: number; opacity?: number; rot?: number }
  | { k: 'star'; cx: number; cy: number; r: number; fill?: string; stroke?: string; sw?: number }
  | { k: 'circle'; cx: number; cy: number; r: number; fill: string }
  | { k: 'line'; x1: number; y1: number; x2: number; y2: number; stroke: string; sw: number; opacity?: number };

// palette (src/theme/tokens.ts, copied so the layout stays free of React Native imports; text.test.ts checks the copy).
// W30-G: inkDim follows W29-T's darker ink, and the number on the daily card's paper tab is typed (material.typed).
export const C = {
  bg: '#111315', surface: '#1B1F22', border: '#34393C', text: '#E8E5DE', textDim: '#A5A7A5', textFaint: '#8E9390',
  burgundy: '#873D42', burgundyBright: '#C66E73', green: '#748575', greenBright: '#9AAE9B', amber: '#B89A62',
  paper: '#E6E1D5', paperEdge: '#CFC8B8', ink: '#1E1D1B', inkDim: '#4E4B44', stamp: '#8C2F33', typed: '#2B2722',
} as const;
export const CARD_BG = C.bg;

// average advance per character as a share of the font size (Newsreader / Plex), for wrapping without measuring
const ADV: Record<FontRole, number> = { serif: 0.47, serifBold: 0.5, serifItalic: 0.43, sans: 0.53, sansMedium: 0.55, mono: 0.6, monoMedium: 0.6 };
export const estimateWidth = (s: string, font: FontRole, size: number, ls = 0) => s.length * (size * ADV[font] + ls);

/** Greedy word wrap into at most `max` lines; the last line is cut with an ellipsis when it still does not fit. */
export function wrap(text: string, font: FontRole, size: number, width: number, max: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (!cur || estimateWidth(next, font, size) <= width) cur = next;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  if (lines.length <= max) return lines;
  const kept = lines.slice(0, max);
  let last = lines.slice(max - 1).join(' ');
  while (last.length > 1 && estimateWidth(`${last}…`, font, size) > width) last = last.slice(0, -1);
  kept[max - 1] = `${last.trimEnd()}…`;
  return kept;
}

/** The largest size from `sizes` at which the text fits in `max` lines. */
function fit(text: string, font: FontRole, sizes: number[], width: number, max: number): { size: number; lines: string[] } {
  for (const size of sizes) {
    const lines = wrap(text, font, size, width, 99);
    if (lines.length <= max) return { size, lines };
  }
  const size = sizes[sizes.length - 1];
  return { size, lines: wrap(text, font, size, width, max) };
}

/** The INDICIA logotype: serif capitals, wide tracking, the burgundy "fingerprint dot" over the first I. */
function brand(ops: Op[], x: number, y: number, size: number, align: 'left' | 'center' = 'left', tint: string = C.text) {
  const ls = size * 0.22;
  const w = estimateWidth('INDICIA', 'serifBold', size, ls) - ls;
  const left = align === 'center' ? x - w / 2 : x;
  ops.push({ k: 'text', x: left, y, text: 'INDICIA', font: 'serifBold', size, fill: tint, ls });
  ops.push({ k: 'circle', cx: left + size * 0.17, cy: y - size * 0.86, r: Math.max(4, size * 0.07), fill: C.burgundyBright });
}

function stars(ops: Op[], on: boolean[], x: number, cy: number, r: number, gap: number) {
  on.forEach((lit, i) => {
    const cx = x + r + i * (2 * r + gap);
    ops.push(lit
      ? { k: 'star', cx, cy, r, fill: C.amber }
      : { k: 'star', cx, cy, r, stroke: C.textFaint, sw: Math.max(2, r * 0.07) });
  });
}

const up = (s: string, locale: string) => s.toLocaleUpperCase(locale === 'tr' ? 'tr-TR' : locale === 'de' ? 'de-DE' : 'en-GB');

function stats(ops: Op[], items: { k: string; v: string }[], x: number, y: number, width: number, locale: string, align: 'left' | 'center' = 'left') {
  const col = width / Math.max(1, items.length);
  items.forEach((s, i) => {
    const cx = align === 'center' ? x + col * i + col / 2 : x + col * i;
    const v = fit(s.v, 'sansMedium', [38, 34, 30, 26], col - 24, 1);
    ops.push({ k: 'text', x: cx, y, text: up(s.k, locale), font: 'mono', size: 22, fill: C.textFaint, ls: 3, align });
    ops.push({ k: 'text', x: cx, y: y + 52, text: v.lines[0], font: 'sansMedium', size: v.size, fill: C.text, align });
  });
}

// ─────────────────────────────────────────────────────────── verdict

export function layoutVerdict(card: VerdictCard, format: CardFormat, cover?: { w: number; h: number }): Op[] {
  const { w: W, h: H } = CARD_SIZE[format];
  const M = 80;
  const inner = W - 2 * M;
  const ops: Op[] = [{ k: 'rect', x: 0, y: 0, w: W, h: H, fill: C.bg }];
  const story = format === 'story';
  const artH = story ? 1440 : 1080;
  if (cover) ops.push({ k: 'cover', x: 0, y: 0, w: W, h: artH, iw: cover.w, ih: cover.h, opacity: story ? 1 : 0.9 });
  // the poster fades into the page: dark at the top for the logotype, solid charcoal under the words
  ops.push({ k: 'vgrad', id: 'top', x: 0, y: 0, w: W, h: 300, stops: [{ o: 0, c: C.bg, a: 0.85 }, { o: 1, c: C.bg, a: 0 }] });
  ops.push({
    k: 'vgrad', id: 'foot', x: 0, y: story ? 640 : 220, w: W, h: story ? 800 : 860,
    stops: [{ o: 0, c: C.bg, a: 0 }, { o: 0.55, c: C.bg, a: story ? 0.82 : 0.9 }, { o: 1, c: C.bg, a: 1 }],
  });

  brand(ops, M, story ? 150 : 128, story ? 46 : 40);
  ops.push({ k: 'text', x: W - M, y: story ? 142 : 120, text: card.fileNo, font: 'mono', size: 24, fill: C.textDim, ls: 3, align: 'right' });

  let y = story ? 1080 : 470;
  ops.push({ k: 'text', x: M, y, text: card.eyebrow, font: 'monoMedium', size: story ? 30 : 26, fill: C.amber, ls: 7 });
  const title = fit(card.title, 'serif', story ? [104, 92, 80, 70] : [88, 78, 68, 60], inner, 2);
  y += story ? 40 : 30;
  for (const l of title.lines) {
    y += title.size * 1.02;
    ops.push({ k: 'text', x: M, y, text: l, font: 'serif', size: title.size, fill: C.text });
  }
  const r = story ? 40 : 34;
  y += story ? 52 + r : 40 + r;
  stars(ops, card.starsOn, M, y, r, story ? 22 : 18);
  ops.push({ k: 'text', x: M + 6 * r + 2 * (story ? 22 : 18) + 32, y: y + 10, text: up(card.starsLabel, card.locale), font: 'mono', size: story ? 26 : 22, fill: C.textDim, ls: 3 });
  y += r + (story ? 34 : 24);
  const line = fit(card.line, 'serifItalic', story ? [50, 44, 40] : [42, 38, 34], inner, 2);
  for (const l of line.lines) {
    y += line.size * 1.2;
    ops.push({ k: 'text', x: M, y, text: l, font: 'serifItalic', size: line.size, fill: C.text });
  }

  if (story) {
    const sy = Math.max(y + 70, 1610);
    ops.push({ k: 'line', x1: M, y1: sy - 56, x2: W - M, y2: sy - 56, stroke: C.border, sw: 2 });
    stats(ops, card.stats, M, sy, inner, card.locale);
  }

  // the foot: the invitation and the link, the one thing a friend acts on
  const footY = story ? 1806 : 968;
  ops.push({ k: 'rect', x: M, y: footY - (story ? 78 : 64), w: 6, h: story ? 116 : 98, fill: C.burgundyBright });
  ops.push({ k: 'text', x: M + 30, y: footY - (story ? 28 : 22), text: card.invite, font: 'sansMedium', size: story ? 36 : 32, fill: C.text });
  ops.push({ k: 'text', x: M + 30, y: footY + (story ? 26 : 24), text: card.link, font: 'monoMedium', size: story ? 30 : 26, fill: C.amber });
  if (story) ops.push({ k: 'text', x: W / 2, y: H - 34, text: up(card.noSpoilers, card.locale), font: 'mono', size: 18, fill: C.textFaint, ls: 4, align: 'center', opacity: 0.8 });
  return ops;
}

// ─────────────────────────────────────────────────────────── daily cold case

function cell(ops: Op[], kind: DailyCard['cells'][number], x: number, y: number, s: number) {
  const rx = s * 0.08;
  if (kind === 'hit') ops.push({ k: 'rect', x, y, w: s, h: s, rx, fill: C.green, stroke: C.greenBright, sw: 4 });
  else if (kind === 'miss') ops.push({ k: 'rect', x, y, w: s, h: s, rx, fill: C.burgundy, stroke: C.burgundy, sw: 4 });
  else if (kind === 'fail') {
    ops.push({ k: 'rect', x, y, w: s, h: s, rx, fill: C.stamp, stroke: C.burgundyBright, sw: 4 });
    const p = s * 0.3;
    ops.push({ k: 'line', x1: x + p, y1: y + p, x2: x + s - p, y2: y + s - p, stroke: C.paper, sw: s * 0.07 });
    ops.push({ k: 'line', x1: x + s - p, y1: y + p, x2: x + p, y2: y + s - p, stroke: C.paper, sw: s * 0.07 });
  } else ops.push({ k: 'rect', x, y, w: s, h: s, rx, stroke: C.border, sw: 4 });
}

export function layoutDaily(card: DailyCard, format: CardFormat): Op[] {
  const { w: W, h: H } = CARD_SIZE[format];
  const story = format === 'story';
  const ops: Op[] = [{ k: 'rect', x: 0, y: 0, w: W, h: H, fill: C.bg }];
  // a faint lamp-pool behind the grid
  ops.push({ k: 'vgrad', id: 'pool', x: 0, y: 0, w: W, h: H, stops: [{ o: 0, c: C.surface, a: 0 }, { o: 0.45, c: C.surface, a: 0.9 }, { o: 1, c: C.bg, a: 1 }] });
  brand(ops, W / 2, story ? 190 : 120, story ? 58 : 44, 'center');

  // the file label on a paper tab
  const tabY = story ? 330 : 190;
  const tabW = story ? 560 : 520;
  const tabH = story ? 300 : 170;
  ops.push({ k: 'rect', x: (W - tabW) / 2, y: tabY, w: tabW, h: tabH, rx: 6, fill: C.paper, rot: -1.2 });
  ops.push({ k: 'text', x: W / 2, y: tabY + (story ? 78 : 56), text: card.eyebrow, font: 'monoMedium', size: story ? 32 : 26, fill: C.stamp, ls: 8, align: 'center', rot: -1.2 });
  ops.push({ k: 'text', x: W / 2, y: tabY + (story ? 250 : 146), text: card.number, font: 'serifBold', size: story ? 172 : 92, fill: C.typed, align: 'center', rot: -1.2 });

  // the stamp: SOLVED (green) or UNSOLVED (burgundy), set at an angle like the in-app ink stamps
  const stampY = story ? 760 : 440;
  const stampTint = card.solved ? C.greenBright : C.burgundyBright;
  const stampW = estimateWidth(card.status, 'monoMedium', story ? 40 : 30, 8) + 56;
  ops.push({ k: 'rect', x: (W - stampW) / 2, y: stampY - (story ? 54 : 42), w: stampW, h: story ? 74 : 58, rx: 6, stroke: stampTint, sw: 4, rot: -4 });
  ops.push({ k: 'text', x: W / 2 + 4, y: stampY, text: card.status, font: 'monoMedium', size: story ? 40 : 30, fill: stampTint, ls: 8, align: 'center', rot: -4 });

  // the grid: one cell per try, a fourth for the proof step when the case has one
  const s = story ? 176 : 132;
  const gap = story ? 28 : 22;
  const n = card.cells.length + (card.proof !== undefined ? 1 : 0);
  const gw = n * s + (n - 1) * gap;
  const gx = (W - gw) / 2;
  const gy = story ? 880 : 530;
  card.cells.forEach((c, i) => cell(ops, c, gx + i * (s + gap), gy, s));
  if (card.proof !== undefined) {
    const px = gx + card.cells.length * (s + gap);
    ops.push({ k: 'rect', x: px, y: gy, w: s, h: s, rx: s * 0.08, stroke: card.proof ? C.amber : C.border, sw: 4, fill: card.proof ? 'rgba(184,154,98,0.14)' : undefined });
    ops.push(card.proof
      ? { k: 'star', cx: px + s / 2, cy: gy + s / 2 + 4, r: s * 0.32, fill: C.amber }
      : { k: 'star', cx: px + s / 2, cy: gy + s / 2 + 4, r: s * 0.32, stroke: C.textFaint, sw: 4 });
  }

  const sy = story ? 1240 : 760;
  stats(ops, card.stats, 120, sy, W - 240, card.locale, 'center');

  if (story) {
    ops.push({ k: 'line', x1: 200, y1: 1440, x2: W - 200, y2: 1440, stroke: C.border, sw: 2 });
    ops.push({ k: 'text', x: W / 2, y: 1560, text: card.invite, font: 'serif', size: 52, fill: C.text, align: 'center' });
    ops.push({ k: 'text', x: W / 2, y: 1640, text: card.inviteSub, font: 'sans', size: 32, fill: C.textDim, align: 'center' });
    ops.push({ k: 'text', x: W / 2, y: 1730, text: card.link, font: 'monoMedium', size: 34, fill: C.amber, align: 'center' });
  } else {
    ops.push({ k: 'text', x: W / 2, y: 930, text: card.invite, font: 'serif', size: 42, fill: C.text, align: 'center' });
    ops.push({ k: 'text', x: W / 2, y: 1000, text: card.link, font: 'monoMedium', size: 30, fill: C.amber, align: 'center' });
  }
  return ops;
}

/** Five-point star path around (cx, cy), point up. */
export function starPath(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}

/** Text ops only (tests: nothing printed outside the builders' strings). */
export const printed = (ops: Op[]) => ops.flatMap((o) => (o.k === 'text' ? [o.text] : []));
