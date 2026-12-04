// W27-D: the break as a transcript event. A claim that cracks is struck through in red ink, drawn left to right as
// one pen stroke across its words, and a typed margin note follows ("STORY CHANGED · 12:55"). A lie that is caught
// (no break route) is ruled under in brass instead: noted, not broken.
import { useEffect, useMemo } from 'react';
import { StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming, type SharedValue } from 'react-native-reanimated';
import { useReduceMotion } from '../../feel/juice';
import { color, font } from '../../theme/tokens';

/** red ink a shade warmer than the stamp, readable on the charcoal page */
export const STRIKE_RED = '#C4474D';

/**
 * `text` set word by word, with a pen stroke drawn through (`mode="strike"`) or under (`mode="rule"`) every word in
 * reading order, as one continuous movement of `ms`. `animate=false` draws it finished (scroll-back). Reduce motion:
 * the finished stroke fades in.
 */
export function InkStrike({ text, animate, delay = 0, ms = 620, tint = STRIKE_RED, mode = 'strike', align = 'left', style, textStyle, lineHeight = 20 }: {
  text: string; animate: boolean; delay?: number; ms?: number; tint?: string; mode?: 'strike' | 'rule'; align?: 'left' | 'right';
  style?: StyleProp<ViewStyle>; textStyle?: StyleProp<TextStyle>; lineHeight?: number;
}) {
  const reduce = useReduceMotion();
  const p = useSharedValue(animate && !reduce ? 0 : 1);
  const o = useSharedValue(animate && reduce ? 0 : 1);
  useEffect(() => {
    if (!animate) return;
    if (reduce) { o.value = withDelay(delay, withTiming(1, { duration: 200 })); return; }
    p.value = withDelay(delay, withTiming(1, { duration: ms, easing: Easing.inOut(Easing.quad) }));
  }, [animate, reduce, delay, ms, p, o]);
  const words = useMemo(() => {
    const parts = text.split(/(\s+)/).reduce<string[]>((acc, x) => {
      if (!x) return acc;
      if (/^\s+$/.test(x) && acc.length) acc[acc.length - 1] += ' ';
      else acc.push(x);
      return acc;
    }, []);
    const total = parts.reduce((n, w) => n + w.length, 0) || 1;
    let at = 0;
    return parts.map((w, i) => {
      const start = at / total;
      at += w.length;
      // a hand never draws a ruler line: each word's piece leans a hair differently
      const tilt = ((i * 37) % 7 - 3) * 0.35;
      return { w, start, end: at / total, tilt, last: i === parts.length - 1 };
    });
  }, [text]);
  const fade = useAnimatedStyle(() => ({ opacity: o.value }));
  return (
    <View style={[s.row, align === 'right' && { justifyContent: 'flex-end' }, style]} accessibilityLabel={text}>
      {words.map((x, i) => (
        <Word key={i} p={p} fade={fade} {...x} tint={tint} mode={mode} lineHeight={lineHeight} textStyle={textStyle} />
      ))}
    </View>
  );
}

function Word({ w, start, end, tilt, last, p, fade, tint, mode, lineHeight, textStyle }: {
  w: string; start: number; end: number; tilt: number; last: boolean; p: SharedValue<number>; fade: ReturnType<typeof useAnimatedStyle>;
  tint: string; mode: 'strike' | 'rule'; lineHeight: number; textStyle?: StyleProp<TextStyle>;
}) {
  const st = useAnimatedStyle(() => {
    const k = Math.max(0, Math.min(1, (p.value - start) / Math.max(0.0001, end - start)));
    return { width: `${k * (last ? 100 : 92)}%` };
  });
  const top = mode === 'strike' ? lineHeight * 0.5 : lineHeight - 3;
  return (
    <View style={{ height: lineHeight }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      <Text style={[textStyle, { lineHeight }]}>{w}</Text>
      <Animated.View pointerEvents="none" style={[s.line, { top, backgroundColor: tint, transform: [{ rotate: `${tilt}deg` }] }, mode === 'rule' && s.rule, st, fade]} />
      {mode === 'rule' ? <Animated.View pointerEvents="none" style={[s.line, s.rule, { top: top + 3, backgroundColor: tint, opacity: 0.55 }, st, fade]} /> : null}
    </View>
  );
}

/**
 * The typed note in the margin after a break or a caught lie: small caps in the ink's colour, set at a slight angle,
 * pressed in once the stroke is through (`delay`). Reduce motion: a fade.
 */
export function MarginNote({ label, tint = STRIKE_RED, delay = 0, animate, align = 'right', testID }: {
  label: string; tint?: string; delay?: number; animate: boolean; align?: 'left' | 'right'; testID?: string;
}) {
  const reduce = useReduceMotion();
  const p = useSharedValue(animate ? 0 : 1);
  useEffect(() => {
    if (!animate) return;
    p.value = withDelay(delay, withTiming(1, { duration: reduce ? 180 : 240, easing: Easing.out(Easing.back(2.2)) }));
  }, [animate, delay, reduce, p]);
  const st = useAnimatedStyle(() => ({
    opacity: Math.min(1, p.value * 1.4),
    transform: reduce ? [{ rotate: '-2deg' }] : [{ scale: 1.25 - 0.25 * Math.min(1, p.value) }, { rotate: `${-2 - (1 - Math.min(1, p.value)) * 5}deg` }],
  }));
  return (
    <Animated.View style={[s.note, { borderColor: tint, alignSelf: align === 'right' ? 'flex-end' : 'flex-start' }, st]} testID={testID}>
      <Text style={[s.noteText, { color: tint }]}>{label}</Text>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  line: { position: 'absolute', left: -1, height: 2, borderRadius: 1, opacity: 0.92 },
  rule: { height: 1.5 },
  note: { borderTopWidth: 1, borderBottomWidth: 1, paddingHorizontal: 4, paddingVertical: 1, marginTop: 4 },
  noteText: { fontFamily: font.monoMedium, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase' },
});

export const strikeInk = { red: STRIKE_RED, brass: color.amber };
