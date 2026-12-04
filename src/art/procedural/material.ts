// W27-E: the desk's small material kit, drawn in code (paper edges, photo corners, a tag on string, a brass label
// holder, a folder tab, ruled paper, an ink stamp frame). Every builder returns an SVG string for an exact pixel box
// and is pure and seeded, so a slip tears the same way on every render. Very low contrast on purpose: these are
// surfaces for words to sit on. The React wrappers are in ../materials.tsx (and `Textured`'s new props).
import { hash, n, rng } from './svg';

export type EdgeKind = 'torn' | 'perforated' | 'deckle';
export type EdgeSide = 'top' | 'bottom' | 'left' | 'right';

const root = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}" width="${n(w)}" height="${n(h)}">${body}</svg>`;

/**
 * One edge strip of a paper slip, `len` long and `depth` deep, for the given side. The strip is drawn as if the paper
 * lies at the strip's inner side (y = 0 for 'bottom'); the caller places it half over the paper's own edge.
 *  - torn: a ragged tear with pale fibres along it
 *  - perforated: a row of punched holes and the little scallops left by tearing along them
 *  - deckle: the soft, uneven edge of handmade paper
 */
export function edgeSvg(side: EdgeSide, kind: EdgeKind, len: number, depth: number, fill: string, seedKey = ''): string {
  const L = Math.max(1, Math.round(len));
  const D = Math.max(2, depth);
  const r = rng(hash(`edge:${side}:${kind}:${seedKey}:${L}`));
  // build along x (0..L) with the paper above (y from 0 down to the edge), then rotate into place
  let d = `M0 0`;
  let extra = '';
  const half = D / 2;
  if (kind === 'torn') {
    let x = 0;
    let fib = '';
    while (x < L) {
      const y = half + (r() - 0.35) * D * 0.9;
      d += `L${n(x)} ${n(Math.max(1, Math.min(D, y)))}`;
      if (r() < 0.3) fib += `M${n(x)} ${n(Math.max(1, Math.min(D, y)) - 0.6)}l${n(1.5 + r() * 3)} ${n((r() - 0.5) * 1.6)}`;
      x += 1.5 + r() * 3.5;
    }
    d += `L${n(L)} ${n(half)}L${n(L)} 0Z`;
    extra = `<path d="${fib}" stroke="#FFFFFF" stroke-width="0.7" opacity="0.35" fill="none"/>`;
  } else if (kind === 'perforated') {
    const step = 7;
    const k = Math.max(1, Math.round(L / step));
    const s = L / k;
    d += `L0 ${n(half + 1.5)}`;
    let holes = '';
    for (let i = 0; i < k; i++) {
      const x0 = i * s;
      d += `Q${n(x0 + s / 2)} ${n(half + 3.2)} ${n(x0 + s)} ${n(half + 1.5)}`;
      holes += `M${n(x0 + s / 2 - 1.3)} ${n(half - 2.4)}a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0`;
    }
    d += `L${n(L)} 0Z`;
    extra = `<path d="${holes}" fill="#000" opacity="0.16"/>`;
  } else {
    let x = 0;
    while (x < L) {
      d += `L${n(x)} ${n(half + Math.sin(x / 9 + r() * 2) * 1.2 + (r() - 0.5) * 1.2)}`;
      x += 2 + r() * 2;
    }
    d += `L${n(L)} ${n(half)}L${n(L)} 0Z`;
  }
  const body = `<path d="${d}" fill="${fill}"/>${extra}`;
  // into place: the paper is on the strip's inner side
  if (side === 'bottom') return root(L, D, body);
  if (side === 'top') return root(L, D, `<g transform="translate(0 ${n(D)}) scale(1 -1)">${body}</g>`);
  if (side === 'right') return root(D, L, `<g transform="translate(0 0) rotate(90) scale(1 -1)">${body}</g>`);
  return root(D, L, `<g transform="translate(${n(D)} 0) rotate(90)">${body}</g>`);
}

/** Ruled notebook paper for a w × h box: faint blue-grey rules every `gap` px from `top`, a red margin at `margin`. */
export function ruledSvg(w: number, h: number, gap = 22, top = 30, margin = 34, rule = '#7F95A3', red = '#B5585C'): string {
  let d = '';
  for (let y = top; y < h - 4; y += gap) d += `M0 ${n(y)}H${n(w)}`;
  const m = margin > 0 ? `<path d="M${n(margin)} 0V${n(h)}M${n(margin + 3)} 0V${n(h)}" stroke="${red}" stroke-width="0.8" opacity="0.32"/>` : '';
  return root(w, h, `<path d="${d}" stroke="${rule}" stroke-width="0.8" opacity="0.28"/>${m}`);
}

/** One photo-mount corner (the top-left one; rotate for the others), `s` px on its legs. */
export function cornerSvg(s: number, fill = '#1C1A17'): string {
  return root(s, s, `<path d="M0 0H${n(s)}L0 ${n(s)}Z" fill="${fill}"/><path d="M${n(s)} 0L0 ${n(s)}" stroke="#FFFFFF" stroke-width="0.8" opacity="0.12"/><path d="M0 0H${n(s)}L0 ${n(s)}Z" fill="none" stroke="#000" stroke-width="0.6" opacity="0.35"/>`);
}

/** A manila shipping tag pointing left (its eyelet on the left), with the string running off from the eyelet. */
export function tagSvg(w: number, h: number, opts: { fill?: string; string?: boolean; seed?: string } = {}): string {
  const fill = opts.fill ?? '#CDB98E';
  const r = rng(hash(`tag:${opts.seed ?? ''}:${w}x${h}`));
  const pad = opts.string === false ? 0 : Math.min(26, w * 0.3);
  const x0 = pad;
  const tw = w - pad;
  const notch = Math.min(h * 0.32, tw * 0.18);
  const shape = `M${n(x0 + notch)} 1H${n(w - 1)}V${n(h - 1)}H${n(x0 + notch)}L${n(x0 + 1)} ${n(h - 1 - notch)}V${n(1 + notch)}Z`;
  const ex = x0 + notch * 0.95 + 3, ey = h / 2;
  const string = opts.string === false ? '' :
    `<path d="M${n(ex)} ${n(ey)}C${n(ex - 10)} ${n(ey - 6 - r() * 4)} ${n(pad * 0.5)} ${n(ey + 8)} 0 ${n(ey + 2 + r() * 6)}" stroke="#D8CFBC" stroke-width="1.3" fill="none" opacity="0.8"/>` +
    `<path d="M${n(ex)} ${n(ey)}C${n(ex - 10)} ${n(ey - 6)} ${n(pad * 0.5)} ${n(ey + 8)} 0 ${n(ey + 4)}" stroke="#000" stroke-width="0.6" fill="none" opacity="0.2" transform="translate(0.6 0.8)"/>`;
  return root(w, h,
    `<path d="${shape}" fill="#000" opacity="0.25" transform="translate(1 1.5)"/>` +
    `<path d="${shape}" fill="${fill}"/>` +
    `<path d="${shape}" fill="none" stroke="#6B5A3A" stroke-width="0.8" opacity="0.5"/>` +
    // the reinforcing ring round the eyelet
    `<circle cx="${n(ex)}" cy="${n(ey)}" r="${n(Math.min(6, h * 0.17))}" fill="#BCA77A" stroke="#7B6844" stroke-width="0.6" opacity="0.9"/>` +
    `<circle cx="${n(ex)}" cy="${n(ey)}" r="${n(Math.min(2.6, h * 0.08))}" fill="#16140F"/>` +
    string);
}

/** A brass label holder (the frame on a card-index drawer), w × h, with its two rivets. */
export function holderSvg(w: number, h: number): string {
  const lip = Math.max(3, Math.min(6, h * 0.16));
  return root(w, h,
    `<defs><linearGradient id="bh${n(w)}x${n(h)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2C98E"/><stop offset="0.5" stop-color="#A6884F"/><stop offset="1" stop-color="#5F4B2A"/></linearGradient></defs>` +
    `<rect x="0.5" y="0.5" width="${n(w - 1)}" height="${n(h - 1)}" rx="2" fill="url(#bh${n(w)}x${n(h)})" stroke="#3E3019" stroke-width="1"/>` +
    `<rect x="${n(lip + 6)}" y="${n(lip)}" width="${n(w - lip * 2 - 12)}" height="${n(h - lip * 2)}" rx="1" fill="#000" opacity="0.32"/>` +
    `<circle cx="${n(lip + 1.5)}" cy="${n(h / 2)}" r="${n(lip * 0.45)}" fill="#7A6235" stroke="#E9D6A6" stroke-width="0.5"/>` +
    `<circle cx="${n(w - lip - 1.5)}" cy="${n(h / 2)}" r="${n(lip * 0.45)}" fill="#7A6235" stroke="#E9D6A6" stroke-width="0.5"/>` +
    `<path d="M2 1.5H${n(w - 2)}" stroke="#FFF2CC" stroke-width="0.8" opacity="0.6"/>`);
}

/** A folder tab, w × h, sloping shoulders, `fill` the folder's own colour (manila by default). */
export function folderTabSvg(w: number, h: number, fill = '#BFA97A'): string {
  const s = Math.min(h * 0.8, w * 0.2);
  return root(w, h,
    `<path d="M0 ${n(h)}L${n(s)} 2Q${n(s + 1)} 0.5 ${n(s + 4)} 0.5H${n(w - s - 4)}Q${n(w - s - 1)} 0.5 ${n(w - s)} 2L${n(w)} ${n(h)}Z" fill="${fill}"/>` +
    `<path d="M0 ${n(h)}L${n(s)} 2Q${n(s + 1)} 0.5 ${n(s + 4)} 0.5H${n(w - s - 4)}Q${n(w - s - 1)} 0.5 ${n(w - s)} 2L${n(w)} ${n(h)}" fill="none" stroke="#000" stroke-width="0.8" opacity="0.22"/>` +
    `<path d="M${n(s + 3)} 2.2H${n(w - s - 3)}" stroke="#FFFFFF" stroke-width="0.8" opacity="0.25"/>`);
}

/** A rubber-stamp frame (double rule, inked unevenly), w × h, for a stamp's words set on top by the caller. */
export function stampFrameSvg(w: number, h: number, color = '#8C2F33', seedKey = '', ground = ''): string {
  // worn ink: small gaps along the outer frame, painted in the ground's colour (none when the ground is not known,
  // since a light fleck on a dark card reads as noise rather than wear)
  const r = rng(hash(`frame:${seedKey}:${w}x${h}`));
  let gaps = '';
  if (ground) for (let i = 0; i < Math.round((w + h) / 9); i++) {
    const t = r(), side = r();
    const [x, y] = side < 0.5 ? [t * w, side < 0.25 ? 1.5 : h - 1.5] : [side < 0.75 ? 1.5 : w - 1.5, t * h];
    gaps += side < 0.5 ? `M${n(x)} ${n(y)}h${n(0.8 + r() * 2.2)}` : `M${n(x)} ${n(y)}v${n(0.8 + r() * 2.2)}`;
  }
  return root(w, h,
    `<rect x="1.5" y="1.5" width="${n(w - 3)}" height="${n(h - 3)}" rx="3" fill="none" stroke="${color}" stroke-width="2.2"/>` +
    `<rect x="5" y="5" width="${n(w - 10)}" height="${n(h - 10)}" rx="2" fill="none" stroke="${color}" stroke-width="0.8"/>` +
    (gaps ? `<path d="${gaps}" stroke="${ground}" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>` : ''));
}

