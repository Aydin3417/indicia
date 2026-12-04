// W29-T: the procedural art is an SVG string per drawing, and react-native-svg's SvgXml parses its string again in every
// component that mounts it: the same paper edge, photo corner, stamp frame or cover was re-parsed for every card in a
// list and again every time a screen came back. The parsed tree (plain React elements, safe to share) is kept here,
// keyed by the string itself, in a small LRU; a drawing is parsed once per app run while it stays in use.
import { memo, useMemo } from 'react';
import { parse, SvgAst } from 'react-native-svg';

type Ast = ReturnType<typeof parse>;

/** about 2 MB of SVG text at the sizes the app draws (most strings are under 2 KB; covers ~30 KB) */
const MAX_ENTRIES = 240;
const cache = new Map<string, Ast>();

/** parse / hit counters and total parse time, for the perf check (scripts measure them through globalThis) */
export const svgCacheStats = { parsed: 0, hits: 0, parseMs: 0 };
(globalThis as { __indiciaSvg?: typeof svgCacheStats }).__indiciaSvg = svgCacheStats;

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

export function svgAst(xml: string): Ast {
  const hit = cache.get(xml);
  if (hit !== undefined) {
    // refresh its place in the LRU
    cache.delete(xml);
    cache.set(xml, hit);
    svgCacheStats.hits++;
    return hit;
  }
  const t0 = now();
  let ast: Ast = null;
  try { ast = parse(xml); } catch (e) { console.warn('[art] could not parse a drawing:', e); }
  svgCacheStats.parseMs += now() - t0;
  svgCacheStats.parsed++;
  cache.set(xml, ast);
  if (cache.size > MAX_ENTRIES) cache.delete(cache.keys().next().value as string);
  return ast;
}

/** Drop-in for `<SvgXml xml width height />` that reuses the parsed tree. */
export const CachedSvgXml = memo(function CachedSvgXml({ xml, width = '100%', height = '100%' }: {
  xml: string; width?: number | string; height?: number | string;
}) {
  const ast = useMemo(() => svgAst(xml), [xml]);
  return <SvgAst ast={ast} override={{ width, height }} />;
});
