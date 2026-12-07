// Wave 10 (ui.md C1–C5): the visual half of the payoff moments. Small, self-contained motion pieces the desk,
// interview, scene and finale screens share — an ink stamp that lands, a card that slams onto a print, a shake,
// a star that pops, a bump. Every one respects the system's reduce-motion setting: with it on, things appear in
// place (a short fade at most), nothing flies, scales or shakes.
//
// This is the one juice module (wave 10 integration): stream U1's src/components/juice.tsx was folded in here —
// StampIn (a sized InkStamp), Shake (useJolt as a wrapper), Bump, Flash, LampFlicker and useMotionOK.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Animated, {
  Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withSpring, withTiming,
} from 'react-native-reanimated';
import { color, font, motion } from '../theme/tokens';

/** true when the player asked the system for less motion (iOS Reduce Motion, Android remove animations, web prefers-reduced-motion). */
export function useReduceMotion(): boolean {
  try { return useReducedMotion(); } catch { return false; }
}

/**
 * An ink stamp (ÇATLADI / CRACKED, TUTTU / HELD, +1 BULGU) that drops from large and tilted onto whatever it sits
 * over, with a small overshoot. `tint` is the ink colour. Reduce motion: fades in at its resting angle.
 */
export function InkStamp({ label, tint = color.stamp, delay = 0, rotate = -9, size = 22, style, onLanded, testID, maxFontSizeMultiplier }: {
  label: string; tint?: string; delay?: number; rotate?: number; size?: number; style?: StyleProp<ViewStyle>;
  onLanded?: () => void; testID?: string;
  /** W34-P: a stamp is a drawn mark of a fixed size, not body text: how far the phone's text size may grow it */
  maxFontSizeMultiplier?: number;
}) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  const landed = useRef(onLanded);
  landed.current = onLanded;
  useEffect(() => {
    p.value = withDelay(delay, reduce
      ? withTiming(1, { duration: 160 })
      : withSequence(withTiming(1.06, { duration: 210, easing: Easing.in(Easing.quad) }), withSpring(1, { damping: 9, stiffness: 260 })));
    const id = setTimeout(() => landed.current?.(), delay + (reduce ? 120 : 210));
    return () => clearTimeout(id);
  }, [delay, reduce, p]);
  const st = useAnimatedStyle(() => {
    const k = Math.min(1, p.value);
    return reduce
      ? { opacity: k, transform: [{ rotate: `${rotate}deg` }] }
      : { opacity: Math.min(1, p.value * 1.6), transform: [{ scale: 1 + (1 - p.value) * 1.6 }, { rotate: `${rotate - (1 - k) * 14}deg` }] };
  });
  return (
    <Animated.View pointerEvents="none" style={[j.stamp, { borderColor: tint, paddingHorizontal: size * 0.6, paddingVertical: size * 0.22, borderWidth: Math.max(2, size / 8) }, st, style]} accessibilityLabel={label} testID={testID}>
      {/* W18-J: the ink takes on the paper as it lands, a faint bleed around the frame */}
      <InkBleed tint={tint} delay={delay + (reduce ? 0 : 200)} radius={Math.max(4, size / 5)} />
      <Text style={[j.stampText, { color: tint, fontSize: size, letterSpacing: size * 0.16 }]} numberOfLines={1} maxFontSizeMultiplier={maxFontSizeMultiplier}>{label}</Text>
    </Animated.View>
  );
}

/**
 * W18-J: the ink of a stamp soaking into the paper: a soft wash of the ink colour that spreads just past the frame
 * the moment the stamp lands, then dries back to a faint stain. Absolute, behind the stamp's text. Reduce motion: the
 * dried stain, faded in.
 */
export function InkBleed({ tint, delay = 0, radius = 4, rest = 0.1 }: { tint: string; delay?: number; radius?: number; rest?: number }) {
  const reduce = useReduceMotion();
  const o = useSharedValue(0);
  const sc = useSharedValue(reduce ? 1 : 0.86);
  useEffect(() => {
    if (reduce) { o.value = withDelay(delay, withTiming(rest, { duration: 160 })); return; }
    o.value = withDelay(delay, withSequence(withTiming(rest * 2.6, { duration: 70 }), withTiming(rest, { duration: 380, easing: Easing.out(Easing.quad) })));
    sc.value = withDelay(delay, withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) }));
  }, [delay, reduce, rest, o, sc]);
  const st = useAnimatedStyle(() => ({ opacity: o.value, transform: [{ scale: sc.value }] }));
  return <Animated.View pointerEvents="none" style={[j.bleed, { backgroundColor: tint, borderRadius: radius + 3 }, st]} />;
}

/**
 * W18-J: a paper thump. The sheet under a stamp gives a hair (scale 0.985, 2 px down) and springs back, `delay` ms
 * after mount and again whenever `trigger` changes. Reduce motion: nothing moves.
 */
export function Thump({ children, delay = 0, trigger, style }: { children: ReactNode; delay?: number; trigger?: unknown; style?: StyleProp<ViewStyle> }) {
  const reduce = useReduceMotion();
  const k = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    k.value = withDelay(delay, withSequence(withTiming(1, { duration: 70, easing: Easing.out(Easing.quad) }), withSpring(0, { damping: 10, stiffness: 320 })));
  }, [delay, trigger, reduce, k]);
  const st = useAnimatedStyle(() => ({ transform: [{ translateY: k.value * 2 }, { scale: 1 - k.value * 0.015 }] }));
  return <Animated.View style={[st, style]}>{children}</Animated.View>;
}

/**
 * W18-J: a counter that ticks. When `value` goes up, `delay` ms later (when the flying card arrives) the number
 * bumps, flashes brass and settles; `onTick` fires on that beat (the caller's haptic). Reduce motion: the brass flash
 * only, no scale.
 */
export function TickCount({ value, delay = 0, style, flash = color.amber, onTick, testID }: {
  value: number; delay?: number; style?: StyleProp<TextStyle>; flash?: string; onTick?: () => void; testID?: string;
}) {
  const reduce = useReduceMotion();
  const [shown, setShown] = useState(value);
  const prev = useRef(value);
  const sc = useSharedValue(1);
  const glow = useSharedValue(0);
  const cb = useRef(onTick);
  cb.current = onTick;
  useEffect(() => {
    const up = value > prev.current;
    prev.current = value;
    if (!up) { setShown(value); return; }
    const h = setTimeout(() => {
      setShown(value);
      cb.current?.();
      glow.value = withSequence(withTiming(1, { duration: 80 }), withTiming(0, { duration: 420 }));
      if (!reduce) sc.value = withSequence(withTiming(1.38, { duration: 90, easing: Easing.out(Easing.quad) }), withSpring(1, { damping: 7, stiffness: 260 }));
    }, delay);
    return () => { clearTimeout(h); setShown(value); };
  }, [value, delay, reduce, sc, glow]);
  const st = useAnimatedStyle(() => ({ transform: [{ scale: sc.value }] }));
  const glowSt = useAnimatedStyle(() => ({ opacity: glow.value }));
  return (
    <Animated.View style={st} testID={testID}>
      <Text style={style}>{shown}</Text>
      <Animated.Text style={[style, j.fill, { color: flash }, glowSt]} accessibilityElementsHidden importantForAccessibility="no">{shown}</Animated.Text>
    </Animated.View>
  );
}

/**
 * A paper card (the item just presented) that slams onto the print: drops from 1.25× with a deep shadow to rest
 * at 1×, holds, then lifts away. Reduce motion: a plain fade in and out.
 */
export function CardSlam({ label, sub, delay = 0, hold = 700, style, children, testID }: {
  label: string; sub?: string; delay?: number; hold?: number; style?: StyleProp<ViewStyle>;
  /** W27-D: drawn on the card and lifted away with it (the CRACKED stamp lands on the card, not on the face) */
  children?: ReactNode; testID?: string;
}) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  const out = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(delay, withTiming(1, { duration: reduce ? 120 : 220, easing: Easing.in(Easing.cubic) }));
    out.value = withDelay(delay + hold, withTiming(1, { duration: 260 }));
  }, [delay, hold, reduce, p, out]);
  const st = useAnimatedStyle(() => ({
    opacity: p.value * (1 - out.value),
    shadowOpacity: 0.6 - p.value * 0.25,
    shadowRadius: 18 - p.value * 10,
    transform: reduce ? [{ rotate: '-4deg' }] : [{ translateY: (1 - p.value) * 60 - out.value * 16 }, { scale: 1.25 - p.value * 0.25 }, { rotate: `${-4 + (1 - p.value) * 6}deg` }],
  }));
  return (
    <Animated.View pointerEvents="none" style={[j.card, st, style]} testID={testID}>
      {sub ? <Text style={j.cardSub} numberOfLines={1}>{sub}</Text> : null}
      <Text style={j.cardText} numberOfLines={3}>{label}</Text>
      {children}
    </Animated.View>
  );
}

/** A horizontal shake of `amp` px, started whenever `trigger` changes (not on mount). Reduce motion: none. */
export function useJolt(trigger: unknown, amp = 4, delay = 0) {
  const reduce = useReduceMotion();
  const x = useSharedValue(0);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reduce || trigger === undefined || trigger === null || trigger === 0) return;
    x.value = withDelay(delay, withSequence(
      withTiming(-amp, { duration: 45 }), withTiming(amp, { duration: 60 }), withTiming(-amp * 0.7, { duration: 55 }),
      withTiming(amp * 0.5, { duration: 50 }), withTiming(0, { duration: 60 }),
    ));
  }, [trigger, amp, delay, reduce, x]);
  return useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
}

/** A short scale bump (badge, counter, notebook tab) whenever `trigger` changes. */
export function useBump(trigger: unknown, to = 1.3, delay = 0) {
  const reduce = useReduceMotion();
  const sc = useSharedValue(1);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reduce || !trigger) return;
    sc.value = withDelay(delay, withSequence(withTiming(to, { duration: 120 }), withSpring(1, { damping: 7 })));
  }, [trigger, to, delay, reduce, sc]);
  return useAnimatedStyle(() => ({ transform: [{ scale: sc.value }] }));
}

/**
 * A push-in of a print (a won round): 1 → `to` → 1 over ~900 ms. W27-D: `opts` shape it: `inMs` to get there, `holdMs`
 * to stay pushed in (a break: 500 ms in, held while the face changes, so the tell gesture fills the frame), `outMs` to
 * settle back, `delay` before it starts, and `originY` (0 top … 1 bottom) for the point that stays put (the face).
 */
export function usePushIn(trigger: unknown, to = 1.04, opts: { inMs?: number; holdMs?: number; outMs?: number; delay?: number; originY?: number; height?: number } = {}) {
  const reduce = useReduceMotion();
  const sc = useSharedValue(1);
  const { inMs = 380, holdMs = 0, outMs = 700, delay = 0, originY = 0.5, height = 0 } = opts;
  useEffect(() => {
    if (reduce || !trigger) return;
    sc.value = withDelay(delay, withSequence(
      withTiming(to, { duration: inMs, easing: Easing.out(Easing.cubic) }),
      withDelay(holdMs, withTiming(1, { duration: outMs, easing: Easing.inOut(Easing.quad) })),
    ));
  }, [trigger, to, reduce, sc, inMs, holdMs, outMs, delay]);
  // scale about originY: shift by the distance the origin would travel from the centre
  const shift = (originY - 0.5) * height;
  return useAnimatedStyle(() => ({ transform: [{ translateY: shift * (1 - sc.value) }, { scale: sc.value }] }));
}

/**
 * One big star of the verdict row: pops in at `delay` with an overshoot (lit) or settles dim (not earned).
 * `onPop` fires as it lands (sound + haptic belong to the caller).
 */
export function StarPop({ on, delay, size = 56, label, onPop }: { on: boolean; delay: number; size?: number; label?: string; onPop?: () => void }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  const cb = useRef(onPop);
  cb.current = onPop;
  useEffect(() => {
    p.value = withDelay(delay, reduce ? withTiming(1, { duration: 140 }) : on
      ? withSequence(withTiming(1.35, { duration: 220, easing: Easing.out(Easing.quad) }), withSpring(1, { damping: 6, stiffness: 220 }))
      : withTiming(1, { duration: 300 }));
    const id = setTimeout(() => cb.current?.(), delay + 180);
    return () => clearTimeout(id);
  }, [delay, on, reduce, p]);
  const st = useAnimatedStyle(() => ({ opacity: Math.min(1, p.value), transform: [{ scale: reduce ? 1 : 0.3 + Math.min(p.value, 1.4) * 0.7 }, { rotate: reduce || !on ? '0deg' : `${(1 - Math.min(1, p.value)) * -40}deg` }] }));
  return (
    <View style={{ alignItems: 'center', gap: 6, flex: 1 }}>
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={[j.starGhost, { fontSize: size * 0.9, lineHeight: size }]}>☆</Text>
        {/* W18-J: a lit star strikes a thin brass ring that widens and fades as it lands */}
        {on && !reduce ? <BrassRing size={size} delay={delay + 170} /> : null}
        <Animated.Text style={[j.star, { fontSize: size * 0.9, lineHeight: size, color: on ? color.amber : color.textFaint }, st]} accessibilityLabel={on ? '★' : '☆'}>{on ? '★' : '☆'}</Animated.Text>
      </View>
      {label ? <Text style={[j.starLabel, !on && { color: color.textFaint }]} numberOfLines={1}>{label}</Text> : null}
    </View>
  );
}

/** W18-J: a thin brass ring that widens from the star's heart and fades (about 450 ms). */
function BrassRing({ size, delay }: { size: number; delay: number }) {
  const p = useSharedValue(0);
  useEffect(() => { p.value = withDelay(delay, withTiming(1, { duration: 460, easing: Easing.out(Easing.cubic) })); }, [delay, p]);
  const st = useAnimatedStyle(() => ({ opacity: p.value === 0 ? 0 : 0.55 * (1 - p.value), transform: [{ scale: 0.45 + p.value * 0.95 }] }));
  return <Animated.View pointerEvents="none" style={[j.ring, { width: size * 1.15, height: size * 1.15, borderRadius: size }, st]} />;
}

/** A thin bar that fills from `from` to `to` (0..1) after `delay`. */
export function FillBar({ from, to, delay = 0, tint = color.amber, style }: { from: number; to: number; delay?: number; tint?: string; style?: StyleProp<ViewStyle> }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(reduce ? to : from);
  useEffect(() => { p.value = withDelay(delay, withTiming(to, { duration: reduce ? 0 : 900, easing: Easing.out(Easing.cubic) })); }, [delay, to, reduce, p]);
  const st = useAnimatedStyle(() => ({ width: `${Math.max(0, Math.min(1, p.value)) * 100}%` }));
  return (
    <View style={[j.bar, style]}>
      <Animated.View style={[j.barFill, { backgroundColor: tint }, st]} />
    </View>
  );
}

/** Fades its children in after `delay` (no lift with reduce motion). */
export function Appear({ children, delay = 0, style }: { children: ReactNode; delay?: number; style?: StyleProp<ViewStyle> }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  useEffect(() => { p.value = withDelay(delay, withTiming(1, { duration: 320, easing: Easing.out(Easing.cubic) })); }, [delay, p]);
  const st = useAnimatedStyle(() => ({ opacity: p.value, transform: [{ translateY: reduce ? 0 : (1 - p.value) * 8 }] }));
  return <Animated.View style={[st, style]}>{children}</Animated.View>;
}

/** True when motion is allowed (the OS reduce-motion setting is off). */
export function useMotionOK(): boolean {
  return !useReduceMotion();
}

const STAMP_SIZE = { sm: 12, md: 18, lg: 28 } as const;

/** InkStamp with the shell's three sizes (paywall PLUS stamp); `onDone` fires once it has landed. */
export function StampIn({ label, tint, rotate = -8, size = 'md', delay = 0, onDone, style }: {
  label: string; tint?: string; rotate?: number; size?: keyof typeof STAMP_SIZE; delay?: number; onDone?: () => void; style?: StyleProp<ViewStyle>;
}) {
  return <InkStamp label={label} tint={tint} rotate={rotate} size={STAMP_SIZE[size]} delay={delay} onLanded={onDone} style={style} />;
}

/** Shakes its children horizontally whenever `trigger` changes (a hit, a wrong answer). Reduce motion: none. */
export function Shake({ trigger, intensity = 4, children, style }: { trigger: unknown; intensity?: number; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const st = useJolt(trigger, intensity);
  return <Animated.View style={[st, style]}>{children}</Animated.View>;
}

/** A 1 → `to` → 1 bump of its children whenever `trigger` changes (a badge count going up). */
export function Bump({ trigger, children, to = 1.18, style }: { trigger: unknown; children: ReactNode; to?: number; style?: StyleProp<ViewStyle> }) {
  const st = useBump(trigger, to);
  return <Animated.View style={[st, style]}>{children}</Animated.View>;
}

/**
 * A colour flash over its parent (absolute fill) whenever `trigger` changes, e.g. the red flash as composure is lost.
 * Put it as the last child of a `position: relative` box. Reduce motion: a dimmer, shorter flash.
 */
export function Flash({ trigger, tint = color.burgundyBright, peak = 0.45, duration = 420 }: { trigger: unknown; tint?: string; peak?: number; duration?: number }) {
  const reduce = useReduceMotion();
  const o = useSharedValue(0);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!trigger) return;
    const p = reduce ? peak * 0.5 : peak;
    const d = reduce ? motion.fast * 2 : duration;
    o.value = withSequence(withTiming(p, { duration: d * 0.25 }), withTiming(0, { duration: d * 0.75 }));
  }, [trigger, reduce, peak, duration, o]);
  const st = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: tint }, st]} />;
}

/**
 * A slow, irregular lamp flicker over its parent (absolute fill, warm amber at low opacity): the title screen's light
 * pass, a loader. Loops until unmounted. Reduce motion: a steady, faint glow.
 */
export function LampFlicker({ tint = color.amber, base = 0.06, style }: { tint?: string; base?: number; style?: StyleProp<ViewStyle> }) {
  const reduce = useReduceMotion();
  const o = useSharedValue(base);
  useEffect(() => {
    if (reduce) return;
    let alive = true;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      if (!alive) return;
      const flick = Math.random() < 0.18;
      const target = flick ? base * 0.25 : base * (0.75 + Math.random() * 0.6);
      const dur = flick ? 70 : 900 + Math.random() * 1400;
      o.value = flick ? withSequence(withTiming(target, { duration: dur }), withTiming(base, { duration: 120 })) : withTiming(target, { duration: dur, easing: Easing.inOut(Easing.sin) });
      t = setTimeout(step, dur + (flick ? 140 : 0));
    };
    step();
    return () => { alive = false; clearTimeout(t); };
  }, [reduce, base, o]);
  const st = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: tint }, st, style]} />;
}

const j = StyleSheet.create({
  stamp: { alignSelf: 'center', borderRadius: 4, backgroundColor: 'rgba(14,15,16,0.18)' },
  stampText: { fontFamily: font.monoMedium, textTransform: 'uppercase' },
  bleed: { position: 'absolute', left: -5, right: -5, top: -4, bottom: -4 },
  ring: { position: 'absolute', borderWidth: 1.5, borderColor: color.amber },
  fill: { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 },
  card: {
    position: 'absolute', alignSelf: 'center', maxWidth: 260, backgroundColor: color.paper, borderRadius: 3, paddingHorizontal: 14, paddingVertical: 10,
    borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, elevation: 10,
  },
  cardSub: { fontFamily: font.mono, fontSize: 9.5, letterSpacing: 1.2, color: color.inkDim, textTransform: 'uppercase' },
  cardText: { fontFamily: font.serif, fontSize: 15, lineHeight: 20, color: color.ink, marginTop: 2 },
  star: { position: 'absolute', textAlign: 'center' },
  starGhost: { position: 'absolute', textAlign: 'center', color: 'rgba(232,229,222,0.08)' },
  starLabel: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 1.2, color: color.text, textTransform: 'uppercase' },
  bar: { height: 6, borderRadius: 3, backgroundColor: color.border, overflow: 'hidden' },
  barFill: { height: 6, borderRadius: 3 },
});
