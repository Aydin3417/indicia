// W22: the cork under the board and the red thread over it. One SVG each: the cork (a seeded speckle pattern, a lamp
// pool and a vignette) and the strings (sagging thread from pin to pin, then brass pins on top of everything).
import { memo, useEffect, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Circle, Defs, G as SvgG, Path, Pattern, RadialGradient, Rect, Stop, Ellipse } from 'react-native-svg';
import Animated, { useAnimatedProps, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';
import { useReduceMotion } from '../../feel/juice';
import type { Board, BoardCard, BoardLink } from './model';
import { hash } from './model';

export const ink = {
  cork: '#2B2119',
  corkDeep: '#1A130E',
  speck: ['#3A2C20', '#21180F', '#46352540', '#4F3B28', '#160F0A'],
  thread: '#B4492E',
  threadAuto: '#A8705A',
  threadShadow: 'rgba(0,0,0,0.45)',
  brassHi: '#F1D9A0',
  brass: '#C69A4E',
  brassLo: '#6E4F1E',
};

/** The cork: a 96-unit tile of specks and fibres, seeded so it never shimmers between renders. */
export const CorkLayer = memo(function CorkLayer({ width, height }: { width: number; height: number }) {
  const specks = useMemo(() => {
    const out: { x: number; y: number; rx: number; ry: number; c: string; r: number }[] = [];
    let h = 0x9e3779b9;
    const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10_000) / 10_000; };
    for (let i = 0; i < 70; i++) {
      out.push({ x: rnd() * 96, y: rnd() * 96, rx: 0.6 + rnd() * 2.2, ry: 0.5 + rnd() * 1.4, c: ink.speck[Math.floor(rnd() * ink.speck.length)], r: rnd() * 180 });
    }
    return out;
  }, []);
  return (
    <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <Pattern id="cork" x={0} y={0} width={96} height={96} patternUnits="userSpaceOnUse">
          <Rect x={0} y={0} width={96} height={96} fill={ink.cork} />
          {specks.map((s, i) => (
            <Ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill={s.c} transform={`rotate(${s.r} ${s.x} ${s.y})`} />
          ))}
        </Pattern>
        <RadialGradient id="lamp" cx="38%" cy="14%" rx="75%" ry="60%">
          <Stop offset="0" stopColor="#E0A55A" stopOpacity={0.16} />
          <Stop offset="0.55" stopColor="#E0A55A" stopOpacity={0.04} />
          <Stop offset="1" stopColor="#000000" stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="vignette" cx="50%" cy="50%" rx="70%" ry="70%">
          <Stop offset="0.6" stopColor="#000000" stopOpacity={0} />
          <Stop offset="1" stopColor="#000000" stopOpacity={0.55} />
        </RadialGradient>
      </Defs>
      <Rect x={0} y={0} width={width} height={height} fill="url(#cork)" />
      <Rect x={0} y={0} width={width} height={height} fill="url(#lamp)" />
      <Rect x={0} y={0} width={width} height={height} fill="url(#vignette)" />
      {/* the frame: a dark wooden edge */}
      <Rect x={3} y={3} width={width - 6} height={height - 6} fill="none" stroke="#120C08" strokeWidth={6} />
      <Rect x={7} y={7} width={width - 14} height={height - 14} fill="none" stroke="#5A4128" strokeOpacity={0.5} strokeWidth={1} />
    </Svg>
  );
});

/** Where a card's pin sits (top centre, nudged a little per card so the pins don't look ruled). */
export function pinOf(c: BoardCard): [number, number] {
  const n = (hash(c.id) % 17) - 8;
  return [c.x + c.w / 2 + n, c.y + 8];
}

/** Thread sags under its own weight: a quadratic curve dropping with the span. `k` scales the sag (1 = at rest). */
function threadPath(a: [number, number], b: [number, number], k = 1): string {
  'worklet';
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const d = Math.hypot(dx, dy);
  const sag = Math.min(90, 10 + d * 0.11) * k;
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2 + sag;
  return `M${a[0].toFixed(1)},${a[1].toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}`;
}

const AnimatedPath = Animated.createAnimatedComponent(Path);

/**
 * W27-C: a string that has just been tied: it goes on taut (straight, pin to pin), is let go and twangs, sagging past
 * its rest, bouncing back and settling. Reduce motion: drawn at rest. Only new links play it, once.
 */
function TwangStrand({ a, b, delay, stroke, width, opacity }: { a: [number, number]; b: [number, number]; delay: number; stroke: string; width: number; opacity: number }) {
  const reduce = useReduceMotion();
  const k = useSharedValue(reduce ? 1 : 0);
  const o = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    if (reduce) return;
    o.value = withDelay(delay, withTiming(1, { duration: 120 }));
    k.value = withDelay(delay + 90, withSpring(1, { damping: 4.5, stiffness: 170, mass: 0.7 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const ax = a[0]; const ay = a[1]; const bx = b[0]; const by = b[1];
  const line = useAnimatedProps(() => ({ d: threadPath([ax, ay], [bx, by], k.value), opacity: o.value }));
  const shade = useAnimatedProps(() => ({ d: threadPath([ax, ay], [bx, by], k.value), opacity: o.value }));
  return (
    <SvgG opacity={opacity}>
      <AnimatedPath animatedProps={shade} stroke={ink.threadShadow} strokeWidth={width + 0.8} fill="none" transform="translate(1.5,3)" />
      <AnimatedPath animatedProps={line} stroke={stroke} strokeWidth={width} fill="none" strokeLinecap="round" />
    </SvgG>
  );
}

/**
 * The thread. `under` (drawn beneath the cards): every string, so at rest the thread runs behind the paper and never
 * covers a word. `over` (drawn above the cards): only the strings the player is looking at (focus / a tapped card),
 * brought to the front, and every pin.
 */
export const StringsLayer = memo(function StringsLayer({ board, lit, dimmed, layer, twang }: {
  board: Board;
  /** W27-C: links tied since the board was last seen, with when they twang (ms); under layer only */
  twang?: Map<string, number>;
  layer: 'under' | 'over';
  /** links to draw bright (focus / selection); null = everything normal */
  lit: Set<string> | null;
  /** cards whose pins are dimmed */
  dimmed: Set<string> | null;
}) {
  const byId = useMemo(() => new Map(board.cards.map((c) => [c.id, c] as const)), [board]);
  const ordered = useMemo(() => {
    // pale auto thread under the player's own red
    const auto = board.links.filter((l) => l.auto);
    const own = board.links.filter((l) => !l.auto);
    const all = [...auto, ...own];
    return layer === 'under' ? all : lit ? all.filter((l) => lit.has(l.id)) : [];
  }, [board, layer, lit]);
  const strand = (l: BoardLink) => {
    const a = byId.get(l.from);
    const b = byId.get(l.to);
    if (!a || !b) return null;
    const d = threadPath(pinOf(a), pinOf(b));
    const on = !lit || lit.has(l.id);
    const op = layer === 'over' ? (l.auto ? 0.8 : 1) : on ? (l.auto ? 0.7 : 0.95) : 0.12;
    const w = l.auto ? 1.3 : 2;
    const tw = layer === 'under' ? twang?.get(l.id) : undefined;
    if (tw !== undefined) return <TwangStrand key={l.id} a={pinOf(a)} b={pinOf(b)} delay={tw} stroke={l.auto ? ink.threadAuto : ink.thread} width={w} opacity={op} />;
    return (
      <SvgG key={l.id} opacity={op}>
        <Path d={d} stroke={ink.threadShadow} strokeWidth={w + 0.8} fill="none" transform="translate(1.5,3)" />
        <Path d={d} stroke={l.auto ? ink.threadAuto : ink.thread} strokeWidth={layer === 'over' && !l.auto ? w + 0.4 : w} fill="none" strokeLinecap="round" />
      </SvgG>
    );
  };
  return (
    <Svg width={board.width} height={board.height} style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <RadialGradient id="pin" cx="38%" cy="35%" rx="60%" ry="60%">
          <Stop offset="0" stopColor={ink.brassHi} />
          <Stop offset="0.45" stopColor={ink.brass} />
          <Stop offset="1" stopColor={ink.brassLo} />
        </RadialGradient>
      </Defs>
      {ordered.map(strand)}
      {layer === 'under' ? null : board.cards.map((c) => {
        const [x, y] = pinOf(c);
        const dim = dimmed?.has(c.id);
        return (
          <SvgG key={c.id} opacity={dim ? 0.35 : 1}>
            <Ellipse cx={x + 2.5} cy={y + 3.5} rx={5.5} ry={4} fill="rgba(0,0,0,0.5)" />
            <Circle cx={x} cy={y} r={5.6} fill="url(#pin)" stroke="#4A3412" strokeWidth={0.6} />
            <Circle cx={x - 1.6} cy={y - 1.8} r={1.5} fill="#FFF4D6" opacity={0.85} />
          </SvgG>
        );
      })}
    </Svg>
  );
});
