// W20-A: a designed cover for a case without its painted poster. A case file under a desk lamp: the folder with its
// tab, a typed sheet, the case's key object lit in brass and its accent light, the file-number stamp, grain and
// vignette. The top stays dark and empty (the title is set there, like on the painted posters, ART_BIBLE §4).
// W27-E: laid in watercolour and ink like the painted posters: sage and ochre pools with their tide lines on the
// ground and across the folder, the lamp's light falling in as a soft shaft, the folder's edge redrawn in a rough
// doubled ink line, a few spatters. Native-safe as before (translucent shapes only, no filters).
import { caseLook } from './config';
import { roughLine, washes } from './face';
import { placeMotif } from './motifs';
import { FONT, INK, grain, hash, hatch, n, o2, rng, stamp, svgRoot } from './svg';

export interface CoverOpts {
  /** "HCID 52-1128": printed on the stamp (left out when unknown) */
  caseNumber?: string;
  /** fraction of the height kept clear at the top (title) and at the foot (tagline strip) */
  clearTop?: number;
  clearBottom?: number;
}

/** The cover for `caseId` drawn for a box of w × h (any aspect; the composition follows the free band). */
export function coverSvg(caseId: string, w: number, h: number, opts: CoverOpts = {}): string {
  const W = 600;
  const H = Math.max(300, Math.round((W * h) / Math.max(1, w)));
  const look = caseLook(caseId);
  const seed = hash(caseId);
  const r = rng(seed);
  const id = `c${(seed % 99991).toString(36)}`;
  const top = H * (opts.clearTop ?? 0.3);
  const bottom = H * (1 - (opts.clearBottom ?? 0.08));
  const band = Math.max(120, bottom - top);
  const cy = top + band * 0.52;
  const cx = W * (0.5 + (r() - 0.5) * 0.08);
  const motifSize = Math.min(W * 0.62, band * 1.05);

  const motif = placeMotif(look.motif, { id: `${id}m`, accent: look.accent, seed: seed ^ 0x5bd1 }, cx, cy - band * 0.04, motifSize, (r() - 0.5) * 10);
  const second = look.second
    ? placeMotif(look.second, { id: `${id}s`, accent: look.accent, seed: seed ^ 0x9e37 }, cx + W * 0.27, cy + band * 0.3, motifSize * 0.42, 24 + r() * 10)
    : { defs: '', body: '' };

  const defs =
    `<radialGradient id="${id}-lamp" gradientUnits="userSpaceOnUse" cx="${n(cx)}" cy="${n(cy - band * 0.1)}" r="${n(W * 0.78)}">` +
    `<stop offset="0" stop-color="#FFD9A0" stop-opacity="0.5"/><stop offset="0.3" stop-color="${INK.lamp}" stop-opacity="0.3"/><stop offset="0.6" stop-color="${INK.lampDeep}" stop-opacity="0.2"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="${id}-rim" cx="0.82" cy="0.18" r="0.7"><stop offset="0" stop-color="${look.accent}" stop-opacity="0.16"/><stop offset="1" stop-color="${look.accent}" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="${id}-vig" cx="0.5" cy="0.55" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.82"/></radialGradient>` +
    `<linearGradient id="${id}-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08090A" stop-opacity="0.95"/><stop offset="1" stop-color="#08090A" stop-opacity="0"/></linearGradient>` +
    `<linearGradient id="${id}-folder" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#7A6040"/><stop offset="0.6" stop-color="#4A3A28"/><stop offset="1" stop-color="#241C13"/></linearGradient>` +
    motif.defs +
    second.defs;

  // the folder lies under the lamp, a little askew, its tab up and to the left
  const fw = W * 0.86;
  const fh = Math.min(band * 0.92, W * 0.75);
  const fx = cx - fw / 2;
  const fy = cy - fh * 0.42;
  const tilt = -4 + r() * 3;
  const lines = Array.from({ length: 7 }, (_, i) => {
    const lw = (0.35 + r() * 0.5) * fw * 0.6;
    return `M${n(fx + fw * 0.2)} ${n(fy - fh * 0.06 + 18 + i * 13)}h${n(lw)}`;
  }).join('');
  const folder =
    `<g transform="rotate(${n(tilt)} ${n(cx)} ${n(cy)})">` +
    // shadow, back cover, the typed sheet sliding out, front cover with its tab
    `<rect x="${n(fx + 10)}" y="${n(fy + 14)}" width="${n(fw)}" height="${n(fh)}" rx="4" fill="#000" opacity="0.55"/>` +
    `<rect x="${n(fx)}" y="${n(fy - fh * 0.04)}" width="${n(fw)}" height="${n(fh)}" rx="4" fill="#2A2219"/>` +
    `<g transform="rotate(${n(3 + r() * 2)} ${n(cx)} ${n(fy)})">` +
    `<rect x="${n(fx + fw * 0.14)}" y="${n(fy - fh * 0.12)}" width="${n(fw * 0.7)}" height="${n(fh * 0.6)}" fill="#B9AF98"/>` +
    `<rect x="${n(fx + fw * 0.14)}" y="${n(fy - fh * 0.12)}" width="${n(fw * 0.7)}" height="${n(fh * 0.6)}" fill="#000" opacity="0.35"/>` +
    `<path d="${lines}" stroke="#2B2620" stroke-width="3" opacity="0.55"/>` +
    `</g>` +
    `<path d="M${n(fx)} ${n(fy + 22)} h${n(fw * 0.08)} l10 -22 h${n(fw * 0.26)} l10 22 H${n(fx + fw)} V${n(fy + fh)} H${n(fx)}z" fill="url(#${id}-folder)" stroke="#120E09" stroke-width="2"/>` +
    // the wash over the folder's board, then its edge drawn again by hand
    washes(seed ^ 0x3c7, W, H, ['#8A6A3A', '#5C6B58', '#3A2C1E'], 4, 1.4, { x: fx + fw * 0.1, y: fy + fh * 0.2, w: fw * 0.8, h: fh * 0.6 }) +
    roughLine(seed ^ 0x41, [[fx, fy + 22], [fx + fw * 0.08, fy + 22], [fx + fw * 0.08 + 10, fy], [fx + fw * 0.34 + 10, fy], [fx + fw * 0.34 + 20, fy + 22], [fx + fw, fy + 22], [fx + fw, fy + fh], [fx, fy + fh], [fx, fy + 22]], '#0A0806', 2.6, 0.75) +
    `<text x="${n(fx + fw * 0.11)}" y="${n(fy + 15)}" font-family="${FONT.mono}" font-size="11" letter-spacing="2.4" fill="${INK.brass}" opacity="0.85">HCID</text>` +
    `<path d="M${n(fx + 14)} ${n(fy + 40)} H${n(fx + fw - 14)}" stroke="${INK.brass}" stroke-width="0.8" opacity="0.25"/>` +
    `<path d="${hatch(fx, fy + fh * 0.55, fw, fh * 0.45, 7, 60)}" stroke="#000" stroke-width="1" opacity="0.18"/>` +
    // a paperclip
    `<path d="M${n(fx + fw * 0.78)} ${n(fy - fh * 0.1)} v${n(fh * 0.2)} a7 7 0 0 0 14 0 v${n(-fh * 0.22)} a5 5 0 0 0 -10 0 v${n(fh * 0.17)}" fill="none" stroke="${INK.brass}" stroke-width="2.2" opacity="0.8"/>` +
    `</g>`;

  const stampText = (opts.caseNumber ?? '').toUpperCase() || 'CASE FILE';
  const stampSize = Math.min(20, W * 0.034);
  const stampEl = stamp(seed ^ 0x77, cx - fw * 0.22, Math.min(bottom - 26, cy + fh * 0.44), stampText, stampSize, -7 + r() * 4, INK.stamp, '#2A2219');

  // engraved hatching in the dark corners, a ring left by a cup, the corner ticks of the print
  const corner = `<path d="${hatch(0, top * 0.2, W * 0.24, H * 0.5, 6, 120)}" stroke="${INK.bone}" stroke-width="0.6" opacity="0.035"/>`;
  const ringX = W * (0.15 + r() * 0.2);
  const ringY = cy + band * (0.1 + r() * 0.25);
  const ring = `<circle cx="${n(ringX)}" cy="${n(ringY)}" r="${n(W * 0.085)}" fill="none" stroke="#6B4A2A" stroke-width="3" opacity="0.18" stroke-dasharray="60 6 30 4"/>`;
  // the lamp's light falling in from the upper left, two soft overlapping shafts
  const sx = W * (0.08 + r() * 0.1);
  const shaft = (k: number, o: number) =>
    `<path d="M${n(sx - W * 0.06 * k)} 0 L${n(sx + W * 0.1 * k)} 0 L${n(cx + fw * 0.28 * k)} ${n(bottom)} L${n(cx - fw * 0.36 * k)} ${n(bottom)} Z" fill="${INK.lamp}" opacity="${o}"/>`;
  const light = shaft(1, 0.07) + shaft(0.55, 0.09);
  // ink spatter near the folder, as off a dipped pen
  let spat = '';
  for (let i = 0; i < 9; i++) {
    const a = r() * Math.PI * 2, d = fw * (0.36 + r() * 0.2);
    spat += `<circle cx="${n(cx + Math.cos(a) * d)}" cy="${n(cy + Math.sin(a) * d * 0.5)}" r="${n(0.8 + r() * 2.2)}" fill="#0A0806" opacity="${o2(0.35 + r() * 0.3)}"/>`;
  }
  const t = 14;
  const ticks = `<path d="M${t} ${t + 16}V${t}H${t + 16} M${W - t - 16} ${t}H${W - t}V${t + 16} M${t} ${H - t - 16}V${H - t}H${t + 16} M${W - t - 16} ${H - t}H${W - t}V${H - t - 16}" fill="none" stroke="${INK.brass}" stroke-width="1.2" opacity="0.35"/>`;

  const body =
    `<rect width="${W}" height="${H}" fill="#151210"/>` +
    // W28-P: the desk the file lies on, old boards with their grain, so the cover is a lamp-lit place, not a void
    `<path d="${Array.from({ length: Math.ceil(H / 46) }, (_, i) => `M0 ${n(i * 46 + 23)}H${W}`).join('')}" stroke="#2A2018" stroke-width="44" opacity="0.5"/>` +
    `<path d="${Array.from({ length: Math.ceil(H / 46) }, (_, i) => `M0 ${n(i * 46)}H${W}M${n((i * 137) % W)} ${n(i * 46)}v46`).join('')}" stroke="#070605" stroke-width="2" opacity="0.6"/>` +
    washes(seed ^ 0xa11, W, H, ['#4E5F50', '#8A6A3A', '#6E8270', look.accent, '#2A2D2C'], 8, 1.5, { x: 0, y: top * 0.6, w: W, h: H - top * 0.6 }) +
    `<rect width="${W}" height="${H}" fill="url(#${id}-lamp)"/>` +
    light +
    `<rect width="${W}" height="${H}" fill="url(#${id}-rim)"/>` +
    corner +
    folder +
    ring +
    spat +
    second.body +
    motif.body +
    stampEl +
    `<rect width="${W}" height="${n(top * 1.1)}" fill="url(#${id}-top)"/>` +
    grain(seed, W, H, Math.round((W * H) / 650), 1) +
    `<rect width="${W}" height="${H}" fill="url(#${id}-vig)"/>` +
    ticks;
  return svgRoot(W, H, body, defs);
}

/** The words a screen reader gets for a drawn cover. */
export const coverAlt = (title: string, locale: string) =>
  locale === 'tr' ? `${title}: dosya kapağı, lamba ışığında bir dava klasörü.` : locale === 'de' ? `${title}: Aktendeckel, eine Mappe im Licht der Schreibtischlampe.` : `${title}: case-file cover, a folder under a desk lamp.`;
