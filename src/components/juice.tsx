// Wave 10 (U1): shared "juice" pieces for payoff moments (ui.md C1–C5). Built on Reanimated, used by the desk screens
// (stream U2). Every component honours the system's reduce-motion setting: with it on, motion collapses to a short
// fade (or nothing), and timing callbacks still fire, so a screen that waits for `onDone` never hangs.
//
// Triggering: components that play "on an event" take a `trigger` value; they play whenever it changes to a new
// truthy value (a counter, an id, a timestamp). They never play on first mount unless `playOnMount` is set.
import { useEffect, useRef, type ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withSpring, withTiming,
} from 'react-native-reanimated';
import { Icon } from './Icon';
import { color, font, motion } from '../theme/tokens';

type Trigger = string | number | boolean | null | undefined;

/** True when motion is allowed (the OS reduce-motion setting is off). */
export function useMotionOK(): boolean {
  return !useReducedMotion();
}

/** Calls `fn` after the trigger changes to a new truthy value (or on mount when `onMount`). */
function useOnTrigger(trigger: Trigger, onMount: boolean, fn: () => void) {
  const first = useRef(true);
  const last = useRef<Trigger>(trigger);
  useEffect(() => {
    const isFirst = first.current;
    first.current = false;
    if (isFirst) {
      if (onMount && trigger) fn();
      return;
    }
    if (trigger && trigger !== last.current) fn();
    last.current = trigger;
    // fn is recreated each render; only the trigger decides
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);
}

/** Schedules `onDone` on the JS thread after `ms` (cleared on unmount). */
function useDone() {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (ms: number, onDone?: () => void) => {
    if (!onDone) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(onDone, ms);
  };
}

// ── StampIn ──────────────────────────────────────────────────────────────────────────────────────────────────────

/**
 * A rubber stamp that lands: drops from 2.2× with a slight over-rotation, settles with a thud, ink at 90 %.
 * Use for "CRACKED / ÇATLADI", "+1 FINDING", "CONFIRMED", the verdict word. Absolutely position it yourself
 * (via `style`) to put it over a portrait or card. Until it has played it is invisible: render it with a falsy
 * `trigger` and it appears the first time the trigger becomes truthy.
 */
export function StampIn({ label, tint = color.stamp, rotate = -8, size = 'md', trigger, playOnMount = true, delay = 0, onDone, style }: {
  label: string; tint?: string; rotate?: number; size?: 'sm' | 'md' | 'lg';
  /** replay when this changes; with `playOnMount` (default) it also plays when first shown */
  trigger?: Trigger; playOnMount?: boolean; delay?: number;
  /** called once the stamp has settled (~delay + 380 ms) */
  onDone?: () => void; style?: StyleProp<ViewStyle>;
}) {
  const ok = useMotionOK();
  const scale = useSharedValue(ok ? 2.2 : 1);
  const opacity = useSharedValue(0);
  const turn = useSharedValue(ok ? rotate - 10 : rotate);
  const done = useDone();
  const play = () => {
    if (!ok) {
      opacity.value = withDelay(delay, withTiming(0.9, { duration: motion.fast }));
      done(delay + motion.fast, onDone);
      return;
    }
    scale.value = 2.2; opacity.value = 0; turn.value = rotate - 10;
    const ease = Easing.out(Easing.cubic);
    opacity.value = withDelay(delay, withTiming(0.92, { duration: motion.stamp * 0.5 }));
    scale.value = withDelay(delay, withSequence(withTiming(0.94, { duration: motion.stamp * 0.7, easing: ease }), withSpring(1, { damping: 9, stiffness: 260 })));
    turn.value = withDelay(delay, withTiming(rotate, { duration: motion.stamp, easing: ease }));
    done(delay + motion.stamp, onDone);
  };
  useOnTrigger(trigger ?? 1, playOnMount, play);
  const st = useAnimatedStyle(() => ({ opacity: opacity.value, transform: [{ scale: scale.value }, { rotate: `${turn.value}deg` }] }));
  const dims = STAMP_SIZE[size];
  return (
    <Animated.View pointerEvents="none" style={[sx.stamp, { borderColor: tint, paddingHorizontal: dims.px, paddingVertical: dims.py, borderWidth: dims.bw }, st, style]}
      accessibilityRole="text" accessibilityLabel={label}>
      <Text style={[sx.stampText, { color: tint, fontSize: dims.fs, letterSpacing: dims.fs * 0.18 }]}>{label}</Text>
    </Animated.View>
  );
}

const STAMP_SIZE = {
  sm: { fs: 12, px: 10, py: 4, bw: 2 },
  md: { fs: 18, px: 14, py: 6, bw: 2.5 },
  lg: { fs: 28, px: 18, py: 8, bw: 3 },
} as const;

// ── Shake ────────────────────────────────────────────────────────────────────────────────────────────────────────

/**
 * Wraps content and shakes it horizontally when `trigger` changes (a hit, a wrong answer, a lie exposed).
 * `intensity` is the first swing in px (4 = the review's "4 px shake of the print"). Reduce motion: no shake.
 */
export function Shake({ trigger, intensity = 4, children, style }: { trigger: Trigger; intensity?: number; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const ok = useMotionOK();
  const x = useSharedValue(0);
  useOnTrigger(trigger, false, () => {
    if (!ok) return;
    const d = 45;
    x.value = withSequence(
      withTiming(intensity, { duration: d }), withTiming(-intensity, { duration: d }), withTiming(intensity * 0.6, { duration: d }),
      withTiming(-intensity * 0.6, { duration: d }), withTiming(intensity * 0.25, { duration: d }), withTiming(0, { duration: d }),
    );
  });
  const st = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  return <Animated.View style={[st, style]}>{children}</Animated.View>;
}

// ── CardSlam ─────────────────────────────────────────────────────────────────────────────────────────────────────

/**
 * Slams content down: from `from`× scale (and a lifted shadow) to 1×, then an optional shake of `shake` px.
 * Use for the presented evidence card landing on a portrait, or a verdict card. With `playOnMount` (default) it
 * plays as it appears; with `trigger` it replays. `onImpact` fires at the moment of contact (play a sound/haptic).
 */
export function CardSlam({ children, trigger, playOnMount = true, from = 1.25, shake = 0, delay = 0, onImpact, style }: {
  children: ReactNode; trigger?: Trigger; playOnMount?: boolean; from?: number; shake?: number; delay?: number;
  onImpact?: () => void; style?: StyleProp<ViewStyle>;
}) {
  const ok = useMotionOK();
  // hidden at first only when it is about to play; otherwise the content is simply there until the next trigger
  const entering = ok && playOnMount && !!(trigger ?? 1);
  const scale = useSharedValue(entering ? from : 1);
  const opacity = useSharedValue(entering ? 0 : 1);
  const x = useSharedValue(0);
  const lift = useSharedValue(0);
  const done = useDone();
  const fall = 200;
  useOnTrigger(trigger ?? 1, playOnMount, () => {
    if (!ok) {
      opacity.value = withTiming(1, { duration: motion.fast });
      done(delay, onImpact);
      return;
    }
    scale.value = from; opacity.value = 0; lift.value = 1;
    opacity.value = withDelay(delay, withTiming(1, { duration: fall * 0.6 }));
    scale.value = withDelay(delay, withSequence(withTiming(0.97, { duration: fall, easing: Easing.in(Easing.quad) }), withSpring(1, { damping: 10, stiffness: 300 })));
    lift.value = withDelay(delay, withTiming(0, { duration: fall }));
    if (shake > 0) {
      const d = 40;
      x.value = withDelay(delay + fall, withSequence(withTiming(shake, { duration: d }), withTiming(-shake, { duration: d }), withTiming(shake * 0.5, { duration: d }), withTiming(0, { duration: d })));
    }
    done(delay + fall, onImpact);
  });
  const st = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: x.value }, { scale: scale.value }],
    shadowOpacity: 0.25 + lift.value * 0.35,
    shadowRadius: 6 + lift.value * 18,
  }));
  return <Animated.View style={[sx.slam, st, style]}>{children}</Animated.View>;
}

// ── StarPop ──────────────────────────────────────────────────────────────────────────────────────────────────────

/**
 * The verdict stars, popping in one at a time (Truth, Proof, Clock). Earned stars pop amber with an overshoot;
 * unearned ones fade in as outlines. `onStar(i, earned)` fires as each lands (play its sound there); `onDone`
 * after the last one. Reduce motion: all stars appear at once, callbacks still fire in order without delay.
 */
export function StarPop({ count, max = 3, size = 44, stagger = 320, delay = 200, onStar, onDone, labels, style }: {
  count: number; max?: number; size?: number; stagger?: number; delay?: number;
  onStar?: (index: number, earned: boolean) => void; onDone?: () => void;
  /** optional caption under each star ("Truth", "Proof", "Clock") */
  labels?: string[]; style?: StyleProp<ViewStyle>;
}) {
  const ok = useMotionOK();
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 0; i < max; i++) {
      const at = ok ? delay + i * stagger + motion.star * 0.6 : 0;
      timers.push(setTimeout(() => onStar?.(i, i < count), at));
    }
    timers.push(setTimeout(() => onDone?.(), ok ? delay + max * stagger + motion.star : 0));
    return () => timers.forEach(clearTimeout);
    // plays once per mount / count change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, max, ok]);
  return (
    <View style={[sx.stars, style]} accessibilityRole="text" accessibilityLabel={`${count} / ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <PopStar key={i} earned={i < count} size={size} at={delay + i * stagger} motionOK={ok} label={labels?.[i]} />
      ))}
    </View>
  );
}

function PopStar({ earned, size, at, motionOK, label }: { earned: boolean; size: number; at: number; motionOK: boolean; label?: string }) {
  const scale = useSharedValue(motionOK ? 0 : 1);
  const opacity = useSharedValue(motionOK ? 0 : 1);
  useEffect(() => {
    if (!motionOK) return;
    opacity.value = withDelay(at, withTiming(1, { duration: motion.star * 0.5 }));
    scale.value = earned
      ? withDelay(at, withSequence(withTiming(1.35, { duration: motion.star * 0.6, easing: Easing.out(Easing.back(2)) }), withSpring(1, { damping: 8, stiffness: 220 })))
      : withDelay(at, withTiming(1, { duration: motion.star }));
  }, [at, earned, motionOK, opacity, scale]);
  const st = useAnimatedStyle(() => ({ opacity: opacity.value, transform: [{ scale: scale.value }] }));
  return (
    <View style={{ alignItems: 'center', gap: 4 }}>
      <Animated.View style={st}>
        <Icon name={earned ? 'starFilled' : 'star'} size={size} tint={earned ? color.amber : color.textDecor} weight={1.3} />
      </Animated.View>
      {label ? <Text style={[sx.starLabel, { color: earned ? color.text : color.textFaint }]}>{label}</Text> : null}
    </View>
  );
}

// ── Bump ─────────────────────────────────────────────────────────────────────────────────────────────────────────

/** A quick 1 → 1.18 → 1 bump when `trigger` changes (a badge count going up, a meter losing a segment). */
export function Bump({ trigger, children, to = 1.18, style }: { trigger: Trigger; children: ReactNode; to?: number; style?: StyleProp<ViewStyle> }) {
  const ok = useMotionOK();
  const scale = useSharedValue(1);
  useOnTrigger(trigger, false, () => {
    if (!ok) return;
    scale.value = withSequence(withTiming(to, { duration: 110, easing: Easing.out(Easing.quad) }), withSpring(1, { damping: 7, stiffness: 260 }));
  });
  const st = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return <Animated.View style={[st, style]}>{children}</Animated.View>;
}

// ── Flash ────────────────────────────────────────────────────────────────────────────────────────────────────────

/**
 * A colour flash over its parent (absolute fill) when `trigger` changes: e.g. the red flash as a composure segment
 * is lost. Put it as the last child of a `position: relative` box. Reduce motion: a dimmer, shorter flash.
 */
export function Flash({ trigger, tint = color.burgundyBright, peak = 0.45, duration = 420 }: { trigger: Trigger; tint?: string; peak?: number; duration?: number }) {
  const ok = useMotionOK();
  const o = useSharedValue(0);
  useOnTrigger(trigger, false, () => {
    const p = ok ? peak : peak * 0.5;
    const d = ok ? duration : motion.fast * 2;
    o.value = withSequence(withTiming(p, { duration: d * 0.25 }), withTiming(0, { duration: d * 0.75 }));
  });
  const st = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: tint }, st]} />;
}

// ── LampFlicker ──────────────────────────────────────────────────────────────────────────────────────────────────

/**
 * A slow, irregular lamp flicker over its parent (absolute fill, warm amber at low opacity): the title screen's
 * light pass, a loader. Loops until unmounted. Reduce motion: a steady, faint glow.
 */
export function LampFlicker({ tint = color.amber, base = 0.06, style }: { tint?: string; base?: number; style?: StyleProp<ViewStyle> }) {
  const ok = useMotionOK();
  const o = useSharedValue(base);
  useEffect(() => {
    if (!ok) return;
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
  }, [ok, base, o]);
  const st = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: tint }, st, style]} />;
}

const sx = StyleSheet.create({
  stamp: { alignSelf: 'flex-start', borderRadius: 3, backgroundColor: 'transparent' },
  stampText: { fontFamily: font.monoMedium, textTransform: 'uppercase' },
  slam: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 } },
  stars: { flexDirection: 'row', gap: 18, alignItems: 'flex-end', justifyContent: 'center' },
  starLabel: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase' },
});
