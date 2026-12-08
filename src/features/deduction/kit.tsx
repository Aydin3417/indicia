// Small building blocks shared by the deduction book, the notebook and the finale.
// Kept inside the feature folders so the three features stay self-contained.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming, Easing } from 'react-native-reanimated';
import { haptic } from '../../feel';
import { InkBleed, useReduceMotion } from '../../feel/juice';
import type { ChipType, ChipView } from '../../../shared/api';
import { color, font, radius, space } from '../../theme/tokens';
import type { Translate } from './types';
import { evidenceArt, portraitArt } from '../../art';
import { FaceCrop } from '../../art/components';
import { a11yState } from '../a11y/state';

// ─────────────────────────────────────────────────────────── feel

export type FeelKind = 'light' | 'medium' | 'heavy' | 'double' | 'warning' | 'success' | 'land' | 'sting';

/** Haptic vocabulary (PLAN §5). W18-J: goes through the feel layer's one `haptic`, so it is a no-op on web and when
 * the player turned haptics off in Settings (this helper used to ignore that switch). */
export function feel(kind: FeelKind) {
  try { haptic(kind); } catch { /* haptics unavailable */ }
}

// ─────────────────────────────────────────────────────────── text helpers

/** Fill {name} placeholders. */
export const fmt = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));

/** "2 h 15 min" / "45 min" using the feature's own unit strings. */
export function duration(t: Translate, ns: string, minutes: number) {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (h && r) return fmt(t(`${ns}.hm`), { h, m: r });
  if (h) return fmt(t(`${ns}.h`), { h });
  return fmt(t(`${ns}.min`), { n: r });
}

/** A paragraph clamped to three lines, with "more". */
export function MoreText({ children, style, lines = 3, moreLabel, lessLabel, tint }: {
  children: string; style?: StyleProp<TextStyle>; lines?: number; moreLabel: string; lessLabel?: string; tint?: string;
}) {
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);
  // W41-C1 (P2#8): the old web heuristic (length > lines × 46 characters) missed a 190-character line at 21 pt italic,
  // so the counter-move's punchline was cut with no "More". The text is now also laid out unclamped and invisible
  // under the clamped copy, and its height says whether it overflows (web and native alike); the character count is
  // only the guess before that first layout.
  const [full, setFull] = useState<number | null>(null);
  const flat = StyleSheet.flatten(style) ?? {};
  const lineH = flat.lineHeight ?? (flat.fontSize ?? 14) * 1.3;
  const long = full !== null ? full > lineH * lines + 2 : children.length > lines * 46;
  const show = clamped || long;
  return (
    <View>
      <Text
        style={[style, k.measure]} aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
        onLayout={(e) => { const h = Math.round(e.nativeEvent.layout.height); setFull((x) => (x === h ? x : h)); }}
      >
        {children}
      </Text>
      <Text
        style={style}
        numberOfLines={open ? undefined : lines}
        onTextLayout={(e) => { if (!open && e.nativeEvent.lines.length > lines) setClamped(true); }}
      >
        {children}
      </Text>
      {show ? (
        <Pressable hitSlop={8} onPress={() => setOpen((o) => !o)} accessibilityRole="button">
          <Text style={[k.more, tint ? { color: tint } : null]}>{open ? (lessLabel ?? '−') : moreLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

/**
 * Root view that tells the browser which language the text is in, so CSS uppercase is right
 * (English "file" → FILE, not FİLE, when the page itself is marked Turkish). No-op on native.
 */
export function LangRoot({ lang, children, style }: { lang: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const extra = (Platform.OS === 'web' ? { lang } : {}) as object;
  return <View style={[{ flex: 1 }, style]} {...extra}>{children}</View>;
}

// ─────────────────────────────────────────────────────────── buttons

export function Btn({ label, onPress, kind = 'primary', disabled, busy, style, small, icon }: {
  label: string; onPress: () => void; kind?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'paper';
  disabled?: boolean; busy?: boolean; style?: StyleProp<ViewStyle>; small?: boolean; icon?: ReactNode;
}) {
  const bg = kind === 'primary' ? color.burgundy : kind === 'danger' ? color.burgundyDeep : kind === 'paper' ? color.ink : 'transparent';
  const border = kind === 'secondary' ? color.border : kind === 'danger' ? color.burgundy : 'transparent';
  const fg = kind === 'ghost' ? color.textDim : kind === 'paper' ? color.paper : color.text;
  return (
    <Pressable
      disabled={disabled || busy}
      onPress={() => { feel('light'); onPress(); }}
      accessibilityRole="button"
      accessibilityLabel={label}
      {...a11yState({ disabled: !!(disabled || busy), busy: !!busy })}
      style={({ pressed }) => [
        k.btn, small && k.btnSmall,
        { backgroundColor: bg, borderColor: border, opacity: disabled ? 0.4 : busy ? 0.7 : pressed ? 0.82 : 1 },
        style,
      ]}
    >
      {icon}
      <Text style={[k.btnText, { color: fg }, small && { fontSize: 13 }]}>{busy ? '…' : label}</Text>
    </Pressable>
  );
}

export function Eyebrow({ children, tint, style }: { children: ReactNode; tint?: string; style?: StyleProp<TextStyle> }) {
  return <Text style={[k.eyebrow, tint ? { color: tint } : null, style]}>{children}</Text>;
}

export function NewDot({ label }: { label: string }) {
  return (
    <View style={k.newDot} accessibilityLabel={label}>
      <Text style={k.newDotText}>{label}</Text>
    </View>
  );
}

// ─────────────────────────────────────────────────────────── chips

export const chipTint: Record<ChipType | 'deduction', string> = {
  fact: color.paper,
  evidence: color.amber,
  person: color.burgundyBright,
  time: color.greenBright,
  place: color.textDim,
  choice: color.text,
  deduction: color.stamp,
};

const chipGlyph: Record<ChipType | 'deduction', string> = {
  fact: '¶', evidence: '§', person: '●', time: '◷', place: '⌂', choice: '◇', deduction: '✓',
};

export type AnyChip = Omit<ChipView, 'type'> & { type: ChipType | 'deduction' };

/** The one chip used everywhere: facts, evidence, people, times, places, deductions. */
export function Chip({ chip, onPress, selected, dim, lines = 2, style, accessibilityHint }: {
  chip: AnyChip; onPress?: () => void; selected?: boolean; dim?: boolean; lines?: number; style?: StyleProp<ViewStyle>; accessibilityHint?: string;
}) {
  const tint = chipTint[chip.type];
  const body = (
    <View style={[k.chip, { borderColor: selected ? tint : color.border }, selected && { backgroundColor: color.elevated }, dim && { opacity: 0.4 }, style]}>
      {chip.type === 'person' && portraitArt(chip.id) ? <FaceCrop id={chip.id} size={22} />
        : chip.type === 'evidence' && evidenceArt(chip.id) ? <Image source={evidenceArt(chip.id)!.src} style={k.chipThumb} resizeMode="cover" />
        : <Text style={[k.chipGlyph, { color: tint }]}>{chipGlyph[chip.type]}</Text>}
      <Text style={[k.chipText, chip.type === 'time' && { fontFamily: font.monoMedium }]} numberOfLines={lines}>{chip.label}</Text>
    </View>
  );
  if (!onPress) return body;
  return (
    <Pressable
      onPress={() => { feel('light'); onPress(); }}
      accessibilityRole="button"
      accessibilityLabel={chip.label}
      accessibilityHint={accessibilityHint}
      style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}
    >
      {body}
    </Pressable>
  );
}

// ─────────────────────────────────────────────────────────── motion

/**
 * A rubber stamp that lands (W18-J: with weight). It drops from large and tilted in 220 ms, hits a hair past its
 * resting size (the squash of a hand pressing down), springs back and settles, and its ink bleeds into the paper on
 * impact; `onLanded` fires on the impact frame (put the haptic there, not on the server reply). The whole beat is
 * about 480 ms and never blocks a touch. `still` draws it already at rest (a page revisited). Reduce motion: a short
 * fade at the resting angle.
 */
export function LandingStamp({ label, tint = color.stamp, delay = 0, rotate = -7, size = 'lg', onLanded, still }: {
  label: string; tint?: string; delay?: number; rotate?: number; size?: 'md' | 'lg'; onLanded?: () => void; still?: boolean;
}) {
  const reduce = useReduceMotion();
  const at = still ? 1 : 0;
  const p = useSharedValue(at);
  const squash = useSharedValue(0);
  const cb = useRef(onLanded);
  cb.current = onLanded;
  useEffect(() => {
    if (still) return;
    const fall = reduce ? 120 : 220;
    p.value = withDelay(delay, withTiming(1, { duration: fall, easing: reduce ? Easing.out(Easing.quad) : Easing.in(Easing.cubic) }));
    if (!reduce) squash.value = withDelay(delay + fall, withSequence(withTiming(1, { duration: 60 }), withSpring(0, { damping: 8, stiffness: 300 })));
    const id = setTimeout(() => cb.current?.(), delay + fall);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const st = useAnimatedStyle(() => (reduce || still
    ? { opacity: p.value, transform: [{ rotate: `${rotate}deg` }] }
    : {
        opacity: Math.min(1, p.value * 1.4),
        transform: [
          { scale: 1 + (1 - p.value) * 1.5 - squash.value * 0.06 },
          { rotate: `${rotate - (1 - p.value) * 12 + squash.value * 1.2}deg` },
        ],
      }));
  return (
    <Animated.View style={[k.stamp, size === 'md' && k.stampMd, { borderColor: tint }, st]} accessibilityLabel={label}>
      <InkBleed tint={tint} delay={still ? 0 : delay + (reduce ? 0 : 220)} radius={4} rest={still ? 0.08 : 0.1} />
      <Text style={[k.stampText, size === 'md' && { fontSize: 13 }, { color: tint }]}>{label}</Text>
    </Animated.View>
  );
}

/** Returns an animated style and a trigger that shakes the view sideways (a claim / filing that doesn't hold). */
export function useShake() {
  const x = useSharedValue(0);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  const shake = () => {
    x.value = withSequence(
      withTiming(-8, { duration: 50 }), withTiming(8, { duration: 70 }), withTiming(-6, { duration: 60 }),
      withTiming(4, { duration: 50 }), withSpring(0, { damping: 12 }),
    );
  };
  return { style, shake };
}

/** Fades and lifts its children in when mounted (or when `k` changes). */
export function Rise({ children, delay = 0, style, distance = 10 }: { children: ReactNode; delay?: number; style?: StyleProp<ViewStyle>; distance?: number }) {
  const p = useSharedValue(0);
  useEffect(() => { p.value = withDelay(delay, withTiming(1, { duration: 340, easing: Easing.out(Easing.cubic) })); }, [delay, p]);
  const st = useAnimatedStyle(() => ({ opacity: p.value, transform: [{ translateY: (1 - p.value) * distance }] }));
  return <Animated.View style={[st, style]}>{children}</Animated.View>;
}

const k = StyleSheet.create({
  more: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 1.2, color: color.amber, marginTop: 4, textTransform: 'uppercase' },
  measure: { position: 'absolute', left: 0, right: 0, top: 0, opacity: 0, pointerEvents: 'none' },
  btn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm, minHeight: 48,
    paddingHorizontal: space.lg, borderRadius: radius.md, borderWidth: 1,
  },
  btnSmall: { minHeight: 36, paddingHorizontal: space.md },
  btnText: { fontFamily: font.sansMedium, fontSize: 15, letterSpacing: 0.2 },
  eyebrow: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.6, color: color.textFaint, textTransform: 'uppercase' },
  newDot: { backgroundColor: color.burgundy, borderRadius: radius.sm, paddingHorizontal: 5, paddingVertical: 1, alignSelf: 'flex-start' },
  newDotText: { fontFamily: font.monoMedium, fontSize: 9.5, letterSpacing: 1, color: color.text, textTransform: 'uppercase' },
  chip: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 8, borderWidth: 1, borderRadius: radius.md,
    paddingHorizontal: 10, paddingVertical: 8, backgroundColor: color.surface, minHeight: 40,
  },
  chipThumb: { width: 26, height: 26, borderRadius: 2, marginTop: -3, backgroundColor: color.paper },
  chipGlyph: { fontFamily: font.monoMedium, fontSize: 13, lineHeight: 20, width: 12, textAlign: 'center' },
  chipText: { flex: 1, fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.text },
  stamp: { borderWidth: 3, paddingHorizontal: 14, paddingVertical: 6, alignSelf: 'flex-start', borderRadius: 4 },
  stampMd: { borderWidth: 2, paddingHorizontal: 10, paddingVertical: 4 },
  stampText: { fontFamily: font.monoMedium, fontSize: 18, letterSpacing: 3 },
});
