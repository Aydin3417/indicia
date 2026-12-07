// W27-D: the finale's materials — paper, a manila file, a line-up wall, blotting paper, wax and a notary's press.
// W28-X: manila and the stamp red come from src/theme/tokens.ts; the rest are the finale's own.
import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, G, Line, Path, RadialGradient, Rect, Stop, Text as SvgText } from 'react-native-svg';
import { InkBleed, useReduceMotion } from '../../feel/juice';
import { color, font, material } from '../../theme/tokens';

export const M = {
  paper: color.paper,
  paperShade: '#D6CFBF',
  paperLine: 'rgba(30,29,27,0.16)',
  manila: material.manila,
  manilaEdge: material.manilaEdge,
  manilaShade: '#B39966',
  ink: color.ink,
  inkDim: color.inkDim,
  /** typewriter ribbon red: the stamp red everywhere (W28-X) */
  red: color.stamp,
  wax: '#7E242A',
  waxHi: '#B0525A',
  waxLo: '#4B1317',
  wall: '#1A1D1F',
  wallLine: 'rgba(232,229,222,0.14)',
  wallNum: 'rgba(232,229,222,0.42)',
  lamp: '#F1C27D',
  blotter: '#E7E0CF',
  /** blotting-paper ink: a burgundy-black that dries a touch lighter at the edge */
  soak: '#3A1216',
  soakEdge: '#5B1D23',
} as const;

/** a tiny deterministic random (positions of fibres, wobble of a wax edge) */
export function seeded(seed: number): () => number {
  let s = (seed * 9301 + 49297) % 233280;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}

/** A typed form row: label, dotted leader, value (the prosecutor's file cover, the court sheet). */
export function TypedRow({ k, v, tint = M.ink, style }: { k: string; v: string; tint?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[st.row, style]}>
      <Text style={[st.rowK, { color: tint }]} numberOfLines={1}>{k}</Text>
      <View style={st.leader} />
      <Text style={[st.rowV, { color: tint }]} numberOfLines={1}>{v}</Text>
    </View>
  );
}

/** Ruled paper lines behind children (a sheet's ground), `gap` px apart, starting at `top`. */
export function Ruled({ gap = 26, top = 0, color: c = M.paperLine, margin }: { gap?: number; top?: number; color?: string; margin?: number }) {
  const lines = useMemo(() => Array.from({ length: 40 }, (_, i) => top + gap * (i + 1)), [gap, top]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {lines.map((y) => <View key={y} style={[st.rule, { top: y, backgroundColor: c }]} />)}
      {margin ? <View style={[st.margin, { left: margin }]} /> : null}
    </View>
  );
}

/** A sheet of paper: the paper colour, a hairline edge, a soft drop shadow, a faint fibre grain. */
export function Sheet({ children, style, tilt = 0 }: { children: ReactNode; style?: StyleProp<ViewStyle>; tilt?: number }) {
  return (
    <View style={[st.sheet, tilt ? { transform: [{ rotate: `${tilt}deg` }] } : null, style]}>
      <Grain />
      {children}
    </View>
  );
}

/** faint paper fibres (absolute, behind content) */
export function Grain({ seed = 7, tint = 'rgba(30,29,27,0.05)' }: { seed?: number; tint?: string }) {
  const marks = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: 26 }, () => ({ x: r() * 100, y: r() * 100, w: 6 + r() * 18, a: (r() - 0.5) * 40 }));
  }, [seed]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {marks.map((m, i) => (
        <View key={i} style={{ position: 'absolute', left: `${m.x}%`, top: `${m.y}%`, width: m.w, height: 1, backgroundColor: tint, transform: [{ rotate: `${m.a}deg` }] }} />
      ))}
    </View>
  );
}

/** the wobbly outline of a wax blob (SVG path) of radius `r` around (cx, cy) */
function waxPath(cx: number, cy: number, r: number, seed: number): string {
  const rnd = seeded(seed);
  const n = 22;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = r * (1 + (rnd() - 0.5) * 0.13 + (i % 5 === 0 ? 0.07 : 0));
    return [cx + Math.cos(a) * k, cy + Math.sin(a) * k] as const;
  });
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p = pts[(i + 1) % n];
    const q = pts[i];
    const mx = (q[0] + p[0]) / 2;
    const my = (q[1] + p[1]) / 2;
    d += ` Q ${q[0].toFixed(1)} ${q[1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  return `${d} Z`;
}

/**
 * One of the verdict's three seals (Truth, Proof, Clock). `on`: a burgundy wax seal pressed onto the sheet, with the
 * star's initial embossed in a ring. Off: a blind emboss (the press came down with no wax: a ring in the paper, no
 * colour). Pressed in at `delay` (from large and faint, a small overshoot, the ink bleeds); `onPress` fires on impact
 * (sound and haptic belong to the caller). Reduce motion: fades in at rest.
 */
export function WaxSeal({ on, glyph, label, status, delay, size = 76, seed = 3, onPress, testID }: {
  /** status: the spoken state, "earned" / "not earned" in the UI language (W35; was ★/☆, read as "black star") */
  on: boolean; glyph: string; label: string; status: string; delay: number; size?: number; seed?: number; onPress?: () => void; testID?: string;
}) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  const cb = useRef(onPress);
  cb.current = onPress;
  useEffect(() => {
    p.value = withDelay(delay, reduce ? withTiming(1, { duration: 160 })
      : withSequence(withTiming(1.05, { duration: 200, easing: Easing.in(Easing.quad) }), withSpring(1, { damping: 10, stiffness: 300 })));
    const id = setTimeout(() => cb.current?.(), delay + (reduce ? 100 : 200));
    return () => clearTimeout(id);
  }, [delay, reduce, p]);
  const anim = useAnimatedStyle(() => {
    const k = Math.min(1, p.value);
    return reduce
      ? { opacity: k }
      : { opacity: Math.min(1, p.value * 1.8), transform: [{ scale: 1 + (1 - k) * 0.9 }, { rotate: `${(1 - k) * (on ? -18 : 8)}deg` }] };
  });
  const r = size / 2;
  const d = useMemo(() => waxPath(r, r, r * 0.92, seed), [r, seed]);
  const gid = `wax${seed}`;
  return (
    // W34-P: one element for screen readers (a plain View's label is skipped): the seal and its name read together
    <View style={st.sealCol} testID={testID} accessible accessibilityRole="image" accessibilityLabel={`${label}: ${status}`}>
      <View style={{ width: size, height: size }}>
        {on ? <View style={[StyleSheet.absoluteFill, { borderRadius: r }]}><InkBleed tint={M.wax} delay={delay + (reduce ? 0 : 190)} radius={r} rest={0.12} /></View> : null}
        <Animated.View style={[StyleSheet.absoluteFill, anim]}>
          <Svg width={size} height={size}>
            <Defs>
              <RadialGradient id={gid} cx="42%" cy="38%" r="62%">
                <Stop offset="0" stopColor={M.waxHi} stopOpacity="1" />
                <Stop offset="0.55" stopColor={M.wax} stopOpacity="1" />
                <Stop offset="1" stopColor={M.waxLo} stopOpacity="1" />
              </RadialGradient>
            </Defs>
            {on ? (
              <G>
                <Path d={d} fill={`url(#${gid})`} />
                <Circle cx={r} cy={r} r={r * 0.6} fill="none" stroke={M.waxLo} strokeWidth={2} opacity={0.75} />
                <Circle cx={r - 0.8} cy={r - 0.8} r={r * 0.6} fill="none" stroke={M.waxHi} strokeWidth={1} opacity={0.55} />
                <Circle cx={r} cy={r} r={r * 0.47} fill="none" stroke={M.waxLo} strokeWidth={0.8} strokeDasharray="1.5 2.5" opacity={0.7} />
                <SvgText x={r + 0.8} y={r + size * 0.11 + 0.8} fontSize={size * 0.32} fontFamily={font.serifBold} fill={M.waxLo} textAnchor="middle" opacity={0.9}>{glyph}</SvgText>
                <SvgText x={r} y={r + size * 0.11} fontSize={size * 0.32} fontFamily={font.serifBold} fill={M.waxHi} textAnchor="middle" opacity={0.85}>{glyph}</SvgText>
              </G>
            ) : (
              <G>
                {/* blind emboss: light from the top-left, so a raised ring is lit above and shadowed below */}
                <Circle cx={r} cy={r} r={r * 0.6} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.6} />
                <Circle cx={r + 1} cy={r + 1} r={r * 0.6} fill="none" stroke="rgba(30,29,27,0.18)" strokeWidth={1.6} />
                <Circle cx={r} cy={r} r={r * 0.47} fill="none" stroke="rgba(30,29,27,0.12)" strokeWidth={0.8} strokeDasharray="1.5 2.5" />
                <SvgText x={r + 0.8} y={r + size * 0.11 + 0.8} fontSize={size * 0.32} fontFamily={font.serifBold} fill="rgba(30,29,27,0.14)" textAnchor="middle">{glyph}</SvgText>
                <SvgText x={r} y={r + size * 0.11} fontSize={size * 0.32} fontFamily={font.serifBold} fill="rgba(255,255,255,0.5)" textAnchor="middle">{glyph}</SvgText>
              </G>
            )}
          </Svg>
        </Animated.View>
      </View>
      <Text style={[st.sealLabel, !on && { color: M.inkDim }]} numberOfLines={1}>{label}</Text>
    </View>
  );
}

/** Height lines of a line-up wall (absolute, behind the prints): a rule every `step` px, a number every other one. */
export function HeightLines({ width, height, step = 14, top = 6, from = 200 }: { width: number; height: number; step?: number; top?: number; from?: number }) {
  const rows = Math.max(0, Math.floor((height - top) / step));
  return (
    <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: rows }, (_, i) => {
        const y = top + i * step;
        const major = i % 2 === 0;
        return (
          <G key={i}>
            <Line x1={major ? 0 : 18} y1={y} x2={width} y2={y} stroke={M.wallLine} strokeWidth={major ? 1 : 0.6} />
            {major ? <SvgText x={2} y={y - 2} fontSize={8} fontFamily={font.mono} fill={M.wallNum}>{from - i * 5}</SvgText> : null}
          </G>
        );
      })}
    </Svg>
  );
}

/** A warm lamp pool (radial, absolute fill) centred at (cx, cy) in % of the box. */
export function LampPool({ cx = '18%', cy = '14%', r = '70%', strength = 0.32, id = 'lamp' }: { cx?: string; cy?: string; r?: string; strength?: number; id?: string }) {
  return (
    <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <RadialGradient id={id} cx={cx} cy={cy} r={r}>
          <Stop offset="0" stopColor={M.lamp} stopOpacity={strength} />
          <Stop offset="0.45" stopColor={M.lamp} stopOpacity={strength * 0.35} />
          <Stop offset="1" stopColor={M.lamp} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

const st = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, minHeight: 22 },
  rowK: { fontFamily: font.mono, fontSize: 11.5, letterSpacing: 1.2, textTransform: 'uppercase' },
  rowV: { fontFamily: font.monoMedium, fontSize: 13, letterSpacing: 0.4 },
  leader: { flex: 1, borderBottomWidth: 1, borderStyle: 'dotted', borderColor: 'rgba(30,29,27,0.35)', marginBottom: 4, minWidth: 12 },
  rule: { position: 'absolute', left: 0, right: 0, height: StyleSheet.hairlineWidth },
  margin: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(158,47,53,0.35)' },
  sheet: {
    backgroundColor: M.paper, borderRadius: 2, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.55, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 10,
  },
  sealCol: { alignItems: 'center', gap: 4, flex: 1 },
  sealLabel: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 1.6, color: M.ink, textTransform: 'uppercase' },
});
