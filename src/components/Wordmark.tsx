import { useEffect, useRef } from 'react';
import { Platform, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { FadeIn, Keyframe } from 'react-native-reanimated';
import { color, font } from '../theme/tokens';
import { useReduceMotion } from '../feel/juice';

/**
 * The "INDICIA" logotype set in code (ui.md A2): Newsreader 600 capitals with wide tracking and a small burgundy
 * "fingerprint dot" over the first I. Scales with `size` (cap height ≈ 0.7 × size). Used on the title screen and the
 * headquarters header; swap for a drawn wordmark image later without changing callers.
 *
 * W27-A: `typed` sets it like a typewriter: one key strike per letter (`step` ms apart, after `delay`), each letter
 * hitting the paper a hair low and settling, and the dot of the i stamped on last. `onKey(i)` fires as each letter
 * strikes (i = 7 for the dot) so the caller can play the key sound. Reduce motion: the letters fade in together.
 */
export function Wordmark({ size = 44, tint = color.text, dot = color.burgundyBright, style, accessible = true, typed }: {
  size?: number; tint?: string; dot?: string; style?: StyleProp<ViewStyle>; accessible?: boolean;
  typed?: { delay?: number; step?: number; onKey?: (i: number) => void };
}) {
  const tracking = size * 0.22;
  const d = Math.max(4, Math.round(size * 0.14));
  const reduce = useReduceMotion();
  const delay = typed?.delay ?? 0;
  const step = typed?.step ?? 95;
  const dotAt = delay + step * 7 + 160;
  const onKey = useRef(typed?.onKey);
  onKey.current = typed?.onKey;
  useEffect(() => {
    if (!typed || reduce) return;
    const ids = Array.from({ length: 8 }, (_, i) => setTimeout(() => onKey.current?.(i), i < 7 ? delay + i * step : dotAt));
    return () => ids.forEach(clearTimeout);
  }, [!!typed, reduce, delay, step, dotAt]); // eslint-disable-line react-hooks/exhaustive-deps
  // W31 (RC1-01): on web, reanimated's cleanup for a custom Keyframe pins the element `position: absolute` at a stale
  // snapshot once (delay + duration) × 5 has passed, so the letters piled up over the eyebrow. Web strikes with the
  // built-in FadeIn (same timing, no drop), which reanimated cleans up properly.
  const web = Platform.OS === 'web';
  const strike = (i: number) => (!typed ? undefined : web ? FadeIn.delay(reduce ? delay : delay + i * step).duration(reduce ? 500 : 150) : reduce
    ? new Keyframe({ 0: { opacity: 0 }, 100: { opacity: 1 } }).delay(delay).duration(500)
    : new Keyframe({
      0: { opacity: 0, transform: [{ translateY: size * 0.06 }, { scale: 1.08 }] },
      35: { opacity: 1, transform: [{ translateY: size * 0.03 }, { scale: 1.0 }] },
      100: { opacity: 1, transform: [{ translateY: 0 }, { scale: 1 }] },
    }).delay(delay + i * step).duration(150));
  const stampDot = !typed ? undefined : web ? FadeIn.delay(reduce ? delay : dotAt).duration(reduce ? 500 : 260) : reduce
    ? new Keyframe({ 0: { opacity: 0 }, 100: { opacity: 1 } }).delay(delay).duration(500)
    : new Keyframe({
      0: { opacity: 0, transform: [{ scale: 2.6 }] },
      60: { opacity: 1, transform: [{ scale: 0.86 }] },
      100: { opacity: 1, transform: [{ scale: 1 }] },
    }).delay(dotAt).duration(260);
  return (
    <View style={[s.row, style]} accessible={accessible} accessibilityRole="header" accessibilityLabel="Indicia">
      {'INDICIA'.split('').map((ch, i) => (
        <Animated.View key={i} entering={strike(i)} style={{ marginRight: i < 6 ? tracking : 0 }}>
          {i === 0 ? (
            <Animated.View entering={stampDot} style={[s.dot, { width: d, height: d, borderRadius: d / 2, backgroundColor: dot, top: -d * 0.9, marginLeft: -d / 2 }]} />
          ) : null}
          <Text style={{ fontFamily: font.serifBold, fontSize: size, lineHeight: size * 1.05, color: tint }}>{ch}</Text>
        </Animated.View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end' },
  dot: { position: 'absolute', left: '50%' },
});
