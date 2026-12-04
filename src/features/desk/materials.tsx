// W27-B: the desk's own small kit of physical materials — paper slips with torn or perforated edges, a manila file
// card, a telegram form, brass plates with screws, pins, paper clips, tags on string, pencil marks. Local to the desk
// package (package A owns the shared kit in src/components; these can be promoted there later). Everything is drawn
// with Views and react-native-svg over the existing `paper` / `desk` textures, so nothing new is downloaded.
import { useEffect, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, Line, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Textured } from '../../art/components';
import { useReduceMotion } from '../../feel/juice';
import { color, font } from '../../theme/tokens';

/** Local material colours (promote to tokens.ts through package A). */
export const M = {
  brass: '#B8955A',
  brassHi: '#E3C88E',
  brassLo: '#6A4F25',
  bakelite: '#16110E',
  bakeliteHi: '#2A211B',
  manila: '#D9C79F',
  manilaEdge: '#B9A47A',
  telegram: '#EDE2BF',
  carbon: '#DCD8CE',
  graphite: '#4B4943',
  pencilRed: '#9A3B36',
  ink: color.ink,
  inkBlue: '#24324A',
  tape: '#E9E2C8',
  lamp: 'rgba(255,196,110,0.55)',
  felt: '#1F2A24',
} as const;

export const typed: TextStyle = { fontFamily: font.mono, color: color.ink };
export const hand: TextStyle = { fontFamily: font.serifItalic, color: M.graphite };

type Tone = 'paper' | 'manila' | 'telegram' | 'carbon';
const TONE: Record<Tone, string> = { paper: color.paper, manila: M.manila, telegram: M.telegram, carbon: M.carbon };

/**
 * A slip of paper lying on the desk: texture, a soft drop shadow, a hair of tilt. `edge` draws a torn or perforated
 * top edge (the slip was torn off a pad).
 */
export function Slip({ children, tone = 'paper', tilt = 0, edge, style, inner }: {
  children?: ReactNode; tone?: Tone; tilt?: number; edge?: 'torn' | 'perf' | 'perfLeft'; style?: StyleProp<ViewStyle>; inner?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[sl.shadow, tilt ? { transform: [{ rotate: `${tilt}deg` }] } : null, style]}>
      <Textured name="paper" opacity={tone === 'paper' ? 0.7 : 0.45} tint={TONE[tone]} style={[sl.slip, inner]}>
        {edge === 'perfLeft' ? <PerfEdge vertical /> : null}
        {children}
      </Textured>
      {edge === 'torn' ? <TornEdge fill={TONE[tone]} /> : edge === 'perf' ? <PerfEdge /> : null}
    </View>
  );
}

/** A torn paper edge along the top (a zig-zag of the slip's own colour over the line). */
function TornEdge({ fill }: { fill: string }) {
  const W = 400;
  let d = `M0 6`;
  for (let x = 0; x <= W; x += 8) d += ` L${x} ${(x / 8) % 2 ? 1.5 : 5 + ((x * 7) % 3)}`;
  d += ` L${W} 8 L0 8 Z`;
  return (
    <View pointerEvents="none" style={sl.torn}>
      <Svg width="100%" height={8} viewBox={`0 0 ${W} 8`} preserveAspectRatio="none"><Path d={d} fill={fill} /></Svg>
    </View>
  );
}

/** A line of punched holes (a slip torn off at its perforation). */
export function PerfEdge({ vertical, n = 18, tint = 'rgba(17,19,21,0.85)' }: { vertical?: boolean; n?: number; tint?: string }) {
  return (
    <View pointerEvents="none" style={vertical ? sl.perfV : sl.perfH}>
      {Array.from({ length: n }, (_, i) => <View key={i} style={[sl.hole, { backgroundColor: tint }]} />)}
    </View>
  );
}

/** Ruled lines across a paper surface (absolute, behind its content). `top` is the first line's y. */
export function Ruled({ gap = 26, top = 30, lines = 24, margin }: { gap?: number; top?: number; lines?: number; margin?: number }) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {Array.from({ length: lines }, (_, i) => <View key={i} style={[sl.rule, { top: top + i * gap }]} />)}
      {margin !== undefined ? <View style={[sl.margin, { left: margin }]} /> : null}
    </View>
  );
}

/** A brass plate with two screws: the label holder of a drawer, the plate on the prosecutor's door. */
export function BrassPlate({ children, style, inner }: { children?: ReactNode; style?: StyleProp<ViewStyle>; inner?: StyleProp<ViewStyle> }) {
  return (
    <View style={[sl.plate, style]}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="br" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={M.brassHi} />
            <Stop offset="0.45" stopColor={M.brass} />
            <Stop offset="1" stopColor={M.brassLo} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" rx="2" fill="url(#br)" />
      </Svg>
      <Screw style={{ left: 3 }} />
      <Screw style={{ right: 3 }} />
      <View style={[{ paddingHorizontal: 12 }, inner]}>{children}</View>
    </View>
  );
}

function Screw({ style }: { style: ViewStyle }) {
  return (
    <View style={[sl.screw, style]} pointerEvents="none">
      <Svg width={6} height={6}><Circle cx={3} cy={3} r={2.6} fill={M.brassLo} /><Line x1={1.2} y1={3} x2={4.8} y2={3} stroke={M.brassHi} strokeWidth={0.8} /></Svg>
    </View>
  );
}

/** A red map pin, seen from above. */
export function Pin({ size = 14, tint = '#A2373A' }: { size?: number; tint?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 14 14">
      <Defs>
        <RadialGradient id={`pin${tint.replace(/\W/g, '')}`} cx="0.35" cy="0.35" r="0.7">
          <Stop offset="0" stopColor="#F2B1A6" />
          <Stop offset="0.45" stopColor={tint} />
          <Stop offset="1" stopColor="#3B1214" />
        </RadialGradient>
      </Defs>
      <Ellipse cx={8.5} cy={9} rx={4.5} ry={3} fill="rgba(0,0,0,0.35)" />
      <Circle cx={7} cy={7} r={5} fill={`url(#pin${tint.replace(/\W/g, '')})`} />
    </Svg>
  );
}

/** A steel paper clip (drawn standing up, clipped over a top edge). */
export function Clip({ height = 34, tint = '#9EA4A6' }: { height?: number; tint?: string }) {
  const w = height * 0.36;
  return (
    <Svg width={w} height={height} viewBox="0 0 12 34">
      <Path d="M3 30V6a3 3 0 0 1 6 0v22a1.6 1.6 0 0 1-3.2 0V9" stroke="rgba(0,0,0,0.35)" strokeWidth={1.6} fill="none" transform="translate(0.8 0.8)" />
      <Path d="M3 30V6a3 3 0 0 1 6 0v22a1.6 1.6 0 0 1-3.2 0V9" stroke={tint} strokeWidth={1.4} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

/** Four photo corners holding a print (absolute, over the print's frame). */
export function PhotoCorners({ size = 12, tint = '#1A1714' }: { size?: number; tint?: string }) {
  const tri = (rot: number) => (
    <Svg width={size} height={size} viewBox="0 0 12 12" style={{ transform: [{ rotate: `${rot}deg` }] }}>
      <Path d="M0 0H12L0 12Z" fill={tint} />
    </Svg>
  );
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={{ position: 'absolute', left: -2, top: -2 }}>{tri(0)}</View>
      <View style={{ position: 'absolute', right: -2, top: -2 }}>{tri(90)}</View>
      <View style={{ position: 'absolute', right: -2, bottom: -2 }}>{tri(180)}</View>
      <View style={{ position: 'absolute', left: -2, bottom: -2 }}>{tri(270)}</View>
    </View>
  );
}

/** A manila luggage tag with an eyelet and a bit of string: an evidence tag. Optional gentle swing. */
export function Tag({ children, swing, style, tint = M.manila }: { children?: ReactNode; swing?: boolean; style?: StyleProp<ViewStyle>; tint?: string }) {
  const reduce = useReduceMotion();
  const r = useSharedValue(0);
  useEffect(() => {
    if (!swing || reduce) return;
    r.value = withSequence(withTiming(-9, { duration: 120 }), withTiming(6, { duration: 260, easing: Easing.inOut(Easing.quad) }),
      withTiming(-3, { duration: 260, easing: Easing.inOut(Easing.quad) }), withTiming(0, { duration: 300, easing: Easing.out(Easing.quad) }));
  }, [swing, reduce, r]);
  const st = useAnimatedStyle(() => ({ transform: [{ rotate: `${r.value}deg` }] }));
  return (
    <Animated.View style={[{ flexDirection: 'row', alignItems: 'center', transformOrigin: 'left center' } as ViewStyle, st, style]}>
      <Svg width={18} height={10} viewBox="0 0 18 10"><Path d="M0 5 C6 1, 10 9, 18 5" stroke="#CFC2A0" strokeWidth={1.2} fill="none" /></Svg>
      <View style={[sl.tag, { backgroundColor: tint }]}>
        <View style={sl.eyelet} />
        <View style={{ flexShrink: 1 }}>{children}</View>
      </View>
    </Animated.View>
  );
}

/** Pencil tally marks (patience, tries): `n` live strokes of `max`, the spent ones faint, every fifth across. */
export function Tally({ n, max, tint = M.graphite, size = 14 }: { n: number; max: number; tint?: string; size?: number }) {
  const W = max * 6 + 4;
  return (
    <Svg width={W} height={size} viewBox={`0 0 ${W} ${size}`}>
      {Array.from({ length: max }, (_, i) => (
        <Path key={i} d={`M${3 + i * 6} ${size - 1.5} L${4.5 + i * 6} 1.5`} stroke={tint} strokeWidth={1.4} strokeLinecap="round" opacity={i < n ? 0.95 : 0.22} />
      ))}
      {max >= 5 && n >= 5 ? <Path d={`M1 ${size * 0.65} L${5 * 6 + 2} ${size * 0.3}`} stroke={tint} strokeWidth={1.2} strokeLinecap="round" /> : null}
    </Svg>
  );
}

/** A hand-drawn pencil underline under a word. */
export function PencilLine({ width = 60, tint = M.graphite }: { width?: number; tint?: string }) {
  return (
    <Svg width={width} height={5} viewBox={`0 0 ${width} 5`}>
      <Path d={`M1 3.2 C ${width * 0.3} 1.4, ${width * 0.6} 4.2, ${width - 1} 2`} stroke={tint} strokeWidth={1.1} fill="none" strokeLinecap="round" opacity={0.8} />
    </Svg>
  );
}

/**
 * A small analogue clock face. `minutes` is minutes after midnight. `rim` brass (the desk) or ink (paper).
 */
export function ClockFace({ minutes, size = 30, rim = 'brass', arc }: {
  minutes: number; size?: number; rim?: 'brass' | 'ink';
  /** an amber wedge from `arc.from` to `arc.to` minutes (a stretch of time on the dial) */
  arc?: { from: number; to: number };
}) {
  const c = size / 2;
  const r = c - 1.5;
  const h = ((minutes / 60) % 12) * 30;
  const m = (minutes % 60) * 6;
  const hand = (deg: number, len: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return { x2: c + Math.cos(a) * len, y2: c + Math.sin(a) * len };
  };
  const wedge = arc ? (() => {
    const a0 = ((((arc.from / 60) % 12) * 30 - 90) * Math.PI) / 180;
    const span = Math.min(359.9, Math.max(0, ((arc.to - arc.from) / 60) * 30));
    const a1 = a0 + (span * Math.PI) / 180;
    const rr = r - 2;
    return `M${c} ${c} L${c + Math.cos(a0) * rr} ${c + Math.sin(a0) * rr} A${rr} ${rr} 0 ${span > 180 ? 1 : 0} 1 ${c + Math.cos(a1) * rr} ${c + Math.sin(a1) * rr} Z`;
  })() : null;
  const ink = rim === 'ink';
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle cx={c} cy={c} r={r} fill={ink ? 'rgba(255,255,255,0.25)' : '#EFE7D4'} stroke={ink ? color.ink : M.brass} strokeWidth={ink ? 1 : 1.8} />
      {wedge ? <Path d={wedge} fill="rgba(184,154,98,0.45)" /> : null}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const r0 = r - (i % 3 === 0 ? 3.2 : 2);
        return <Line key={i} x1={c + Math.cos(a) * r0} y1={c + Math.sin(a) * r0} x2={c + Math.cos(a) * (r - 0.6)} y2={c + Math.sin(a) * (r - 0.6)} stroke="#3A342C" strokeWidth={i % 3 === 0 ? 1.1 : 0.6} />;
      })}
      <Line x1={c} y1={c} {...hand(h + (minutes % 60) / 2, r * 0.5)} stroke="#1E1B17" strokeWidth={1.8} strokeLinecap="round" />
      <Line x1={c} y1={c} {...hand(m, r * 0.78)} stroke="#1E1B17" strokeWidth={1.1} strokeLinecap="round" />
      <Circle cx={c} cy={c} r={1.4} fill={ink ? color.stamp : M.brassLo} />
    </Svg>
  );
}

/** "HH:MM" → minutes after midnight (NaN-safe: 0). */
export const toMinutes = (label: string | undefined): number => {
  const m = /(\d{1,2}):(\d{2})/.exec(label ?? '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : 0;
};

/** Flip-clock digits: each character on its own little card with a hinge line. */
export function FlipDigits({ text, size = 16, style }: { text: string; size?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 1.5 }, style]}>
      {text.split('').map((ch, i) => ch === ':' ? (
        <Text key={i} style={[sl.flipColon, { fontSize: size * 0.9, lineHeight: size * 1.2 }]}>:</Text>
      ) : (
        <View key={i} style={[sl.flip, { width: size * 0.78, height: size * 1.32 }]}>
          <Text style={[sl.flipText, { fontSize: size, lineHeight: size * 1.32 }]}>{ch}</Text>
          <View style={sl.hinge} />
        </View>
      ))}
    </View>
  );
}

/** A stopwatch hand that sweeps once a second-ish (a running lab job); still under reduce motion. */
export function Stopwatch({ size = 34, frac = 0 }: { size?: number; frac?: number }) {
  const reduce = useReduceMotion();
  const a = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    a.value = withRepeat(withTiming(360, { duration: 4000, easing: Easing.linear }), -1, false);
  }, [a, reduce]);
  const st = useAnimatedStyle(() => ({ transform: [{ rotate: `${a.value}deg` }] }));
  const c = size / 2;
  const rr = c - 3;
  const end = Math.max(0.001, Math.min(0.999, frac)) * 2 * Math.PI - Math.PI / 2;
  return (
    <View style={{ width: size, height: size + 4 }}>
      <Svg width={size} height={size + 4} viewBox={`0 -4 ${size} ${size + 4}`}>
        <Rect x={c - 3} y={-4} width={6} height={4} rx={1} fill={M.brass} />
        <Circle cx={c} cy={c} r={c - 1} fill="#EFE7D4" stroke={M.brass} strokeWidth={2} />
        {frac > 0 ? <Path d={`M${c} ${c} L${c} ${c - rr} A${rr} ${rr} 0 ${frac > 0.5 ? 1 : 0} 1 ${c + Math.cos(end) * rr} ${c + Math.sin(end) * rr} Z`} fill="rgba(140,47,51,0.22)" /> : null}
        <Circle cx={c} cy={c} r={1.6} fill={color.stamp} />
      </Svg>
      <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: 0, top: 4, width: size, height: size, alignItems: 'center' }, st]}>
        <View style={{ width: 1.2, height: c - 4, marginTop: 4, backgroundColor: color.stamp }} />
      </Animated.View>
    </View>
  );
}

/** A soft pool of lamp light (absolute), centred on its box. */
export function LampPool({ size = 160, tint = M.lamp, style }: { size?: number; tint?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View pointerEvents="none" style={[{ position: 'absolute', width: size, height: size }, style]}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={`lamp${tint.replace(/\W/g, '')}`} cx="0.5" cy="0.5" r="0.5">
            <Stop offset="0" stopColor={tint} stopOpacity={1} />
            <Stop offset="1" stopColor={tint} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#lamp${tint.replace(/\W/g, '')})`} />
      </Svg>
    </View>
  );
}

const sl = StyleSheet.create({
  shadow: { shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 4, borderRadius: 2 },
  slip: { borderRadius: 1.5 },
  torn: { position: 'absolute', left: 0, right: 0, top: -6, height: 8 },
  perfH: { position: 'absolute', left: 6, right: 6, top: -2.5, flexDirection: 'row', justifyContent: 'space-between' },
  perfV: { position: 'absolute', top: 6, bottom: 6, left: 5, justifyContent: 'space-between' },
  hole: { width: 4, height: 4, borderRadius: 2 },
  rule: { position: 'absolute', left: 0, right: 0, height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(70,96,140,0.28)' },
  margin: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(160,60,60,0.35)' },
  plate: { minHeight: 22, justifyContent: 'center', borderRadius: 2, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 2, shadowOffset: { width: 0, height: 1 } },
  screw: { position: 'absolute', top: '50%', marginTop: -3 },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 6, paddingRight: 9, paddingVertical: 4, borderTopRightRadius: 2, borderBottomRightRadius: 2, borderTopLeftRadius: 7, borderBottomLeftRadius: 7, shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 3, shadowOffset: { width: 0, height: 2 } },
  eyelet: { width: 6, height: 6, borderRadius: 3, borderWidth: 1.2, borderColor: '#9C8A60', backgroundColor: '#1B1814' },
  flip: { backgroundColor: '#1A1613', borderRadius: 2, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: '#3A2F26' },
  flipText: { fontFamily: font.monoMedium, color: '#F1E6CF', textAlign: 'center' },
  flipColon: { fontFamily: font.monoMedium, color: M.brass, marginHorizontal: 0.5 },
  pbtn: { minHeight: 44, paddingHorizontal: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: 'rgba(30,29,27,0.8)', borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.18)' },
  pbtnFilled: { backgroundColor: '#7E3237', borderColor: '#5A2328' },
  pbtnText: { fontFamily: font.monoMedium, fontSize: 13, letterSpacing: 0.6, color: color.ink, textTransform: 'uppercase' },
  pbtnSub: { fontFamily: font.mono, fontSize: 10.5, color: color.inkDim, marginTop: 1 },
  hinge: { position: 'absolute', left: 0, right: 0, top: '50%', height: 1, backgroundColor: 'rgba(0,0,0,0.75)' },
});

/**
 * A button drawn on paper: an ink rule box with typed words (a requisition line), or `filled` in burgundy ink.
 * 44 pt tall at least. `busy` shows an ellipsis; `disabled` fades it like pencil.
 */
export function PaperButton({ label, sub, onPress, disabled, busy, filled, style, testID, accessibilityLabel }: {
  label: string; sub?: string; onPress?: () => void; disabled?: boolean; busy?: boolean; filled?: boolean;
  style?: StyleProp<ViewStyle>; testID?: string; accessibilityLabel?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || busy}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled, busy: !!busy }}
      accessibilityLabel={accessibilityLabel ?? (sub ? `${label} · ${sub}` : label)}
      testID={testID}
      style={({ pressed }) => [sl.pbtn, filled && sl.pbtnFilled, pressed && { transform: [{ translateY: 1 }], opacity: 0.85 }, disabled && { opacity: 0.45 }, style]}
    >
      <Text style={[sl.pbtnText, filled && { color: '#F4EBDD' }]} numberOfLines={1}>{busy ? '…' : label}</Text>
      {sub && !busy ? <Text style={[sl.pbtnSub, filled && { color: 'rgba(244,235,221,0.8)' }]} numberOfLines={1}>{sub}</Text> : null}
    </Pressable>
  );
}
