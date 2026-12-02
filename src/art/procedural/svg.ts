// W20-A: small helpers for the procedural (code-drawn) art. Everything here is pure: the same input always gives
// the same SVG string, so a case without painted art looks the same on every device and in every export.

/** FNV-1a, the same hash the scene code uses (src/features/scene/geometry.ts). */
export function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Deterministic PRNG (LCG); `seed` 0 is nudged to 1. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** A number for an SVG attribute: one decimal, no "-0", never NaN. */
export const n = (v: number) => {
  if (!Number.isFinite(v)) return '0';
  const r = Math.round(v * 10) / 10;
  return Object.is(r, -0) ? '0' : String(r);
};

/** An opacity / fraction with two decimals. */
export const o2 = (v: number) => String(Math.round(Math.max(0, Math.min(1, v)) * 100) / 100);

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Fonts: the app's own families first (loaded by expo-font under these names), then print-like fallbacks. */
export const FONT = {
  mono: 'IBMPlexMono_500Medium, IBM Plex Mono, Courier New, monospace',
  serif: 'Newsreader_500Medium, Newsreader, Georgia, serif',
};

/** The painted style's palette (docs/ART_BIBLE.md): dark paper, ink, brass, warm lamp light, a burgundy stamp. */
export const INK = {
  black: '#0B0C0D',
  night: '#101214',
  paperDark: '#17181A',
  ink: '#0E0D0C',
  brass: '#B89A62',
  brassHi: '#D9BE86',
  lamp: '#E7B46A',
  lampDeep: '#5A3F1E',
  bone: '#D9D1BF',
  stamp: '#8C2F33',
};

/** Paper grain: fine light and dark specks plus a few fibres, scattered by the seed. */
export function grain(seed: number, w: number, h: number, count: number, alpha = 1): string {
  const r = rng(seed);
  let light = '';
  let dark = '';
  for (let i = 0; i < count; i++) {
    const x = r() * w;
    const y = r() * h;
    const s = 0.5 + r() * 1.3;
    if (r() < 0.45) light += `M${n(x)} ${n(y)}h${n(s)}`;
    else dark += `M${n(x)} ${n(y)}h${n(s)}`;
  }
  let fibres = '';
  for (let i = 0; i < Math.round(count / 30); i++) {
    const x = r() * w;
    const y = r() * h;
    const a = r() * Math.PI;
    const l = 6 + r() * 18;
    fibres += `M${n(x)} ${n(y)}q${n(Math.cos(a) * l * 0.5 + (r() - 0.5) * 4)} ${n(Math.sin(a) * l * 0.5 + (r() - 0.5) * 4)} ${n(Math.cos(a) * l)} ${n(Math.sin(a) * l)}`;
  }
  return (
    `<path d="${dark}" stroke="#000" stroke-width="1.1" stroke-linecap="round" opacity="${o2(0.35 * alpha)}"/>` +
    `<path d="${light}" stroke="#F3E6C8" stroke-width="0.9" stroke-linecap="round" opacity="${o2(0.1 * alpha)}"/>` +
    `<path d="${fibres}" stroke="#F3E6C8" stroke-width="0.6" fill="none" opacity="${o2(0.06 * alpha)}"/>`
  );
}

/** Diagonal ink hatching inside a rectangle (used for shadows and cut sections). */
export function hatch(x: number, y: number, w: number, h: number, gap: number, angle = 45): string {
  // lines at `angle` degrees covering the rect; the caller clips or keeps it inside a shape
  const rad = (angle * Math.PI) / 180;
  const dx = Math.cos(rad);
  const dy = Math.sin(rad);
  const diag = Math.hypot(w, h);
  const cx = x + w / 2;
  const cy = y + h / 2;
  let d = '';
  for (let o = -diag / 2; o <= diag / 2; o += gap) {
    const px = cx - dy * o;
    const py = cy + dx * o;
    d += `M${n(px - dx * diag / 2)} ${n(py - dy * diag / 2)}L${n(px + dx * diag / 2)} ${n(py + dy * diag / 2)}`;
  }
  return d;
}

/** A ragged rubber-stamp frame + text; the gaps are speckles of the paper colour laid over it. */
export function stamp(seed: number, cx: number, cy: number, text: string, size: number, rot: number, color = INK.stamp, paper = INK.night): string {
  const r = rng(seed);
  const w = text.length * size * 0.66 + size * 1.6;
  const h = size * 2.1;
  let specks = '';
  for (let i = 0; i < 46; i++) {
    const x = -w / 2 + r() * w;
    const y = -h / 2 + r() * h;
    specks += `M${n(x)} ${n(y)}h${n(0.8 + r() * 2.4)}`;
  }
  return (
    `<g transform="translate(${n(cx)} ${n(cy)}) rotate(${n(rot)})" opacity="0.82">` +
    `<rect x="${n(-w / 2)}" y="${n(-h / 2)}" width="${n(w)}" height="${n(h)}" rx="3" fill="none" stroke="${color}" stroke-width="${n(size * 0.16)}"/>` +
    `<rect x="${n(-w / 2 + size * 0.3)}" y="${n(-h / 2 + size * 0.3)}" width="${n(w - size * 0.6)}" height="${n(h - size * 0.6)}" rx="2" fill="none" stroke="${color}" stroke-width="${n(size * 0.06)}"/>` +
    `<text x="0" y="${n(size * 0.36)}" text-anchor="middle" font-family="${FONT.mono}" font-size="${n(size)}" letter-spacing="${n(size * 0.18)}" fill="${color}">${esc(text)}</text>` +
    `<path d="${specks}" stroke="${paper}" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>` +
    `</g>`
  );
}

/** Wrap a body in an <svg> root. */
export function svgRoot(w: number, h: number, body: string, defs = '', aspect = 'xMidYMid slice'): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}" preserveAspectRatio="${aspect}">${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>`;
}

/** An SVG as an image URI (the share card's canvas draws it like any picture). */
export const svgDataUri = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
