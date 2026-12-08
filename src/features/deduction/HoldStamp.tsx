// W27-C: filing a deduction is stamping a form. Press and hold the stamp for half a second: the ink soaks across the
// pad from the left, the stamp presses down, and on the last frame it files. Let go early and the ink draws back, so
// nothing is filed by a stray touch. The big ceremony (the CONFIRMED stamp on the paper) still belongs to the result.
// Screen readers get a plain activate action (holding is not something VoiceOver or TalkBack can do).
import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { useReduceMotion } from '../../feel/juice';
import { playSound } from '../../sound';
import { color, font } from '../../theme/tokens';
import { feel } from './kit';
import { a11yState } from '../a11y/state';

export const HOLD_MS = 500;

export function HoldStamp({ label, hint, onFiled, disabled, busy, testID }: {
  label: string; hint: string; onFiled: () => void; disabled?: boolean; busy?: boolean; testID?: string;
}) {
  const reduce = useReduceMotion();
  const fill = useSharedValue(0);
  const press = useSharedValue(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const done = useRef(false);
  const cb = useRef(onFiled);
  cb.current = onFiled;
  const off = disabled || busy;

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const start = () => {
    if (off) return;
    done.current = false;
    feel('light');
    cancelAnimation(fill);
    fill.value = withTiming(1, { duration: HOLD_MS * (1 - fill.value), easing: Easing.in(Easing.quad) });
    press.value = withTiming(1, { duration: reduce ? 0 : 140 });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      timer.current = null;
      done.current = true;
      // the stamp meets the paper
      feel('medium');
      playSound('stamp');
      if (!reduce) press.value = withSequence(withTiming(1.6, { duration: 60 }), withSpring(0, { damping: 9, stiffness: 260 }));
      else press.value = 0;
      cb.current();
    }, HOLD_MS);
  };
  const end = () => {
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
    if (done.current) { fill.value = withTiming(0, { duration: 420 }); return; }
    cancelAnimation(fill);
    fill.value = withTiming(0, { duration: 180 });
    press.value = withTiming(0, { duration: 120 });
  };

  const inkSt = useAnimatedStyle(() => ({ width: `${Math.round(fill.value * 1000) / 10}%` }));
  const bodySt = useAnimatedStyle(() => (reduce ? {} : { transform: [{ translateY: press.value * 2 }, { scale: 1 - press.value * 0.012 }] }));
  const handleSt = useAnimatedStyle(() => (reduce ? {} : { transform: [{ translateY: press.value * 3 }] }));

  return (
    <Pressable
      onPressIn={start}
      onPressOut={end}
      disabled={off}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      {...a11yState({ disabled: !!off, busy: !!busy })}
      accessibilityActions={[{ name: 'activate' }]}
      onAccessibilityAction={(e) => { if (e.nativeEvent.actionName === 'activate' && !off) cb.current(); }}
      testID={testID}
      style={{ opacity: disabled ? 0.45 : 1 }}
    >
      <Animated.View style={[h.handle, handleSt]} pointerEvents="none">
        <View style={h.knob} />
        <View style={h.neck} />
      </Animated.View>
      <Animated.View style={[h.body, bodySt]}>
        <Animated.View style={[h.ink, inkSt]} pointerEvents="none" />
        <View style={h.frame} pointerEvents="none" />
        <Text style={h.label}>{busy ? '…' : label}</Text>
        <Text style={h.hint}>{hint}</Text>
      </Animated.View>
    </Pressable>
  );
}

const WOOD = '#4A3221';
const h = StyleSheet.create({
  handle: { alignItems: 'center', height: 14, marginBottom: -2, zIndex: 2 },
  knob: { width: 34, height: 9, borderRadius: 5, backgroundColor: WOOD, borderWidth: 1, borderColor: '#2A1C12' },
  neck: { width: 10, height: 6, backgroundColor: '#3A2618' },
  body: {
    minHeight: 58, borderRadius: 5, backgroundColor: color.paper, borderWidth: 1, borderColor: '#2A1C12',
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden', paddingVertical: 8,
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 3,
  },
  ink: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: 'rgba(140,47,51,0.88)' },
  frame: { position: 'absolute', left: 6, right: 6, top: 6, bottom: 6, borderWidth: 1.5, borderColor: 'rgba(140,47,51,0.55)', borderRadius: 3 },
  label: { fontFamily: font.monoMedium, fontSize: 15, letterSpacing: 2.4, color: color.ink, textTransform: 'uppercase' },
  hint: { fontFamily: font.sans, fontSize: 11.5, color: color.inkDim, marginTop: 1 },
});
