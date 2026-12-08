// W27-D: hold to charge, as ink soaking into blotting paper. The finger is the nib: press and the ink runs in from the
// left with a feathered, breathing edge; the label turns from ink on paper to paper on ink as the stain passes it.
// The hold builds like a pulse (light at a third, medium at two thirds, a weighted land at the end), the room tone
// ducks while the finger is down, and letting go early lets the ink run back. A screen reader's activate commits at once.
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, cancelAnimation, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';
import { useReduceMotion } from '../../feel/juice';
import { sound } from '../../sound';
import { font } from '../../theme/tokens';
import { feel } from '../deduction/kit';
import { Grain, M } from './material';
import { t } from '../../i18n';
import { a11yState } from '../a11y/state';

const HOLD_HINT = () => t('a11y.hold.hint');

/** the feathered front of the stain: blobs of ink at the leading edge, each its own size and lag */
const BLOBS = [
  { y: 0.08, r: 9, lag: 4 }, { y: 0.26, r: 13, lag: -2 }, { y: 0.46, r: 10, lag: 6 },
  { y: 0.64, r: 14, lag: -4 }, { y: 0.84, r: 10, lag: 3 }, { y: 1.0, r: 8, lag: 0 },
];

export function InkHold({ label, onDone, busy, ms = 1300, testID }: { label: string; onDone: () => void; busy?: boolean; ms?: number; testID?: string }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  const beat = useSharedValue(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [box, setBox] = useState({ w: 0, h: 58 });
  const clear = () => { for (const h of timers.current) clearTimeout(h); timers.current = []; };
  const pulse = (k: number) => {
    if (reduce) return;
    beat.value = withSequence(withTiming(k, { duration: 70, easing: Easing.out(Easing.quad) }), withSpring(0, { damping: 8, stiffness: 300 }));
  };
  const start = () => {
    if (busy) return;
    clear();
    feel('light');
    sound.holdDuck(ms + 300);
    cancelAnimation(p);
    p.value = withTiming(1, { duration: ms, easing: Easing.bezier(0.3, 0.05, 0.6, 1) });
    // a pulse that quickens: light, medium, then the land
    timers.current.push(setTimeout(() => { feel('light'); pulse(0.6); }, ms / 3));
    timers.current.push(setTimeout(() => { feel('medium'); pulse(1); }, (ms * 2) / 3));
    timers.current.push(setTimeout(() => {
      timers.current = [];
      feel('land');
      pulse(1.6);
      sound.releaseDuck();
      onDone();
    }, ms));
  };
  const stop = () => {
    const done = timers.current.length === 0;
    clear();
    if (done) return;
    sound.releaseDuck();
    cancelAnimation(p);
    p.value = withTiming(0, { duration: 260, easing: Easing.out(Easing.quad) });
  };
  useEffect(() => () => { clear(); sound.releaseDuck(); }, []);

  const W = box.w;
  const stain = useAnimatedStyle(() => ({ width: p.value * W }));
  const press = useAnimatedStyle(() => ({ transform: [{ scale: 1 - p.value * 0.025 + beat.value * 0.012 }] }));
  return (
    <Pressable
      onPressIn={start}
      onPressOut={stop}
      disabled={busy}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={HOLD_HINT()}
      {...a11yState({ disabled: !!busy, busy: !!busy })}
      accessibilityActions={[{ name: 'activate' }]}
      // W29-T: a screen reader's double tap commits once (not while the charge is already on its way)
      onAccessibilityAction={(e) => { if (e.nativeEvent.actionName === 'activate' && !busy && timers.current.length === 0) onDone(); }}
      onLayout={(e) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
      style={busy ? { opacity: 0.6 } : null}
      testID={testID}
    >
      <Animated.View style={[s.blotter, press]}>
        <Grain seed={11} tint="rgba(30,29,27,0.06)" />
        {/* the label, ink on paper */}
        <Text style={[s.label, { color: M.ink }]} numberOfLines={1}>{busy ? '…' : label}</Text>
        {/* the stain, and the same label in paper colour inside it */}
        <Animated.View style={[s.stain, stain]} pointerEvents="none">
          <View style={[s.labelBox, { width: W }]}>
            <Text style={[s.label, { color: M.paper }]} numberOfLines={1}>{busy ? '…' : label}</Text>
          </View>
        </Animated.View>
        {BLOBS.map((b, i) => <Blob key={i} p={p} W={W} H={box.h} {...b} i={i} />)}
      </Animated.View>
    </Pressable>
  );
}

function Blob({ p, W, H, y, r, lag, i }: { p: SharedValue<number>; W: number; H: number; y: number; r: number; lag: number; i: number }) {
  const st = useAnimatedStyle(() => {
    const v = p.value;
    const on = v > 0.003 && v < 0.999;
    // the edge breathes as it runs: each blob swells and shrinks on its own phase
    const k = 0.75 + 0.35 * Math.sin(v * 14 + i * 1.7);
    return {
      opacity: on ? 1 : 0,
      transform: [{ translateX: v * W - r + lag }, { translateY: y * H - r }, { scale: k }],
    };
  });
  return <Animated.View pointerEvents="none" style={[s.blob, { width: r * 2, height: r * 2, borderRadius: r }, st]} />;
}

const s = StyleSheet.create({
  blotter: {
    minHeight: 58, borderRadius: 3, backgroundColor: M.blotter, overflow: 'hidden', justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: '#BDB4A0',
  },
  stain: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: M.soak, overflow: 'hidden' },
  labelBox: { position: 'absolute', left: 0, top: 0, bottom: 0, justifyContent: 'center', alignItems: 'center' },
  label: { fontFamily: font.sansBold, fontSize: 15, letterSpacing: 0.4, paddingHorizontal: 14 },
  blob: { position: 'absolute', left: 0, top: 0, backgroundColor: M.soak },
});
