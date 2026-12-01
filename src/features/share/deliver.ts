// Wave 19, stream S: turning a card into something on the player's clipboard or in their share sheet.
//   web     → the ops drawn on a <canvas> (same layout as the preview) → PNG; Web Share with files where the browser
//             has it (mobile Safari / Chrome), else a download. Text: Web Share, else the clipboard.
//   iOS     → Svg#toDataURL (react-native-svg, already a dependency) → PNG data URL in the native share sheet, with
//             the text and link alongside.
//   Android → React Native's Share only carries text there without a file module, so the picture is not attached:
//             the text line and the link go out (docs/handoff/W19-S.md lists what it takes to attach the PNG).
// Nothing is tracked.
import { Platform, Share, type ImageSourcePropType } from 'react-native';
import { Asset } from 'expo-asset';
import { CARD_SIZE, type CardFormat, type FontRole, type Op, starPath } from './layout';
import { FAMILY } from './families';

export type Outcome = 'shared' | 'saved' | 'copied' | 'failed' | 'cancelled';

// ─────────────────────────────────────────────────────────── web: canvas

function loadImage(uri: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image'));
    img.src = uri;
  });
}

function coverUri(src: ImageSourcePropType | undefined): string | undefined {
  if (src == null) return undefined;
  if (typeof src === 'number') return Asset.fromModule(src).uri;
  if (typeof src === 'object' && !Array.isArray(src) && 'uri' in src) return src.uri;
  return undefined;
}

function drawText(ctx: CanvasRenderingContext2D, o: Extract<Op, { k: 'text' }>) {
  ctx.font = `${o.size}px "${FAMILY[o.font as FontRole]}"`;
  ctx.fillStyle = o.fill;
  ctx.globalAlpha = o.opacity ?? 1;
  ctx.textBaseline = 'alphabetic';
  const ls = o.ls ?? 0;
  const chars = Array.from(o.text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = ls ? widths.reduce((a, b) => a + b, 0) + ls * (chars.length - 1) : ctx.measureText(o.text).width;
  const start = o.align === 'center' ? -total / 2 : o.align === 'right' ? -total : 0;
  ctx.save();
  ctx.translate(o.x, o.y);
  if (o.rot) ctx.rotate((o.rot * Math.PI) / 180);
  ctx.textAlign = 'left';
  if (!ls) ctx.fillText(o.text, start, 0);
  else {
    let x = start;
    chars.forEach((c, i) => { ctx.fillText(c, x, 0); x += widths[i] + ls; });
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r = 0) {
  ctx.beginPath();
  if (r > 0 && typeof ctx.roundRect === 'function') ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
}

/** Draws the ops at full size and returns a PNG blob (web only). */
export async function renderPng(ops: Op[], format: CardFormat, cover?: ImageSourcePropType): Promise<Blob> {
  const { w, h } = CARD_SIZE[format];
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('canvas');
  // the families the card uses must be loaded before the first fillText, or the canvas falls back to a system face
  const families = new Set(ops.flatMap((o) => (o.k === 'text' ? [FAMILY[o.font]] : [])));
  await Promise.all([...families].map((f) => document.fonts?.load(`40px "${f}"`).catch(() => undefined)));
  const uri = coverUri(cover);
  const img = uri ? await loadImage(uri).catch(() => undefined) : undefined;

  for (const o of ops) {
    switch (o.k) {
      case 'rect': {
        ctx.save();
        ctx.globalAlpha = o.opacity ?? 1;
        if (o.rot) {
          ctx.translate(o.x + o.w / 2, o.y + o.h / 2);
          ctx.rotate((o.rot * Math.PI) / 180);
          ctx.translate(-(o.x + o.w / 2), -(o.y + o.h / 2));
        }
        roundRect(ctx, o.x, o.y, o.w, o.h, o.rx);
        if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); }
        if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.sw ?? 1; ctx.stroke(); }
        ctx.restore();
        break;
      }
      case 'vgrad': {
        const g = ctx.createLinearGradient(0, o.y, 0, o.y + o.h);
        for (const s of o.stops) g.addColorStop(s.o, hexA(s.c, s.a));
        ctx.fillStyle = g;
        ctx.fillRect(o.x, o.y, o.w, o.h);
        break;
      }
      case 'cover': {
        if (!img) break;
        // "slice": scale to cover the box, centred, crop the overflow (same as the SVG preview)
        const k = Math.max(o.w / img.naturalWidth, o.h / img.naturalHeight);
        const sw = o.w / k;
        const sh = o.h / k;
        ctx.globalAlpha = o.opacity ?? 1;
        ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, o.x, o.y, o.w, o.h);
        ctx.globalAlpha = 1;
        break;
      }
      case 'text':
        drawText(ctx, o);
        break;
      case 'star': {
        const p = new Path2D(starPath(o.cx, o.cy, o.r));
        if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(p); }
        if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.sw ?? 2; ctx.lineJoin = 'round'; ctx.stroke(p); }
        break;
      }
      case 'circle':
        ctx.beginPath();
        ctx.arc(o.cx, o.cy, o.r, 0, Math.PI * 2);
        ctx.fillStyle = o.fill;
        ctx.fill();
        break;
      case 'line':
        ctx.save();
        ctx.globalAlpha = o.opacity ?? 1;
        ctx.beginPath();
        ctx.moveTo(o.x1, o.y1);
        ctx.lineTo(o.x2, o.y2);
        ctx.strokeStyle = o.stroke;
        ctx.lineWidth = o.sw;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
        break;
    }
  }
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('blob'))), 'image/png'));
}

function hexA(hex: string, a: number): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

const isAbort = (e: unknown) => (e as { name?: string })?.name === 'AbortError';

/** Web: share the PNG with the text where the browser can, else download it. */
async function webImage(blob: Blob, filename: string, text: string): Promise<Outcome> {
  const file = typeof File !== 'undefined' ? new File([blob], filename, { type: 'image/png' }) : undefined;
  const nav = typeof navigator !== 'undefined' ? navigator : undefined;
  try {
    if (file && nav?.canShare?.({ files: [file] }) && typeof nav.share === 'function') {
      await nav.share({ files: [file], text });
      return 'shared';
    }
  } catch (e) {
    if (isAbort(e)) return 'cancelled';
  }
  try {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return 'saved';
  } catch {
    return 'failed';
  }
}

// ─────────────────────────────────────────────────────────── entry points

export interface ImageJob {
  ops: Op[];
  format: CardFormat;
  cover?: ImageSourcePropType;
  filename: string;
  text: string;
  /** native: the preview's Svg, for toDataURL */
  svg?: { toDataURL: (cb: (b64: string) => void, opts?: object) => void } | null;
}

export async function shareImage(job: ImageJob): Promise<Outcome> {
  if (Platform.OS === 'web') {
    try {
      return await webImage(await renderPng(job.ops, job.format, job.cover), job.filename, job.text);
    } catch {
      return 'failed';
    }
  }
  try {
    if (Platform.OS === 'ios' && job.svg) {
      const { w, h } = CARD_SIZE[job.format];
      const b64 = await new Promise<string>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('timeout')), 8000);
        job.svg!.toDataURL((data) => { clearTimeout(timer); resolve(data); }, { width: w, height: h });
      });
      const r = await Share.share({ url: `data:image/png;base64,${b64}`, message: job.text });
      return r.action === Share.dismissedAction ? 'cancelled' : 'shared';
    }
    const r = await Share.share({ message: job.text });
    return r.action === Share.dismissedAction ? 'cancelled' : 'shared';
  } catch {
    return 'failed';
  }
}

/** The text version: native share sheet; on the web Web Share, else the clipboard. */
export async function shareText(text: string): Promise<Outcome> {
  if (Platform.OS === 'web') {
    const nav = typeof navigator !== 'undefined' ? navigator : undefined;
    try {
      await nav?.clipboard?.writeText(text);
      if (nav?.clipboard) return 'copied';
    } catch {
      // no clipboard permission: fall through to the share sheet
    }
    try {
      if (nav && typeof nav.share === 'function') { await nav.share({ text }); return 'shared'; }
    } catch (e) {
      if (isAbort(e)) return 'cancelled';
    }
    return 'failed';
  }
  try {
    const r = await Share.share({ message: text });
    return r.action === Share.dismissedAction ? 'cancelled' : 'shared';
  } catch {
    return 'failed';
  }
}
