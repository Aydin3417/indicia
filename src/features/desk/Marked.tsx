// W24: "this one" — the mark a deep-linked row gets when the board sends the player to it (a question in the book, a
// person in People). A warm ring that comes up, holds and fades; with reduce motion it simply shows and goes.
import { useEffect, useRef, type ComponentRef, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from 'react-native-reanimated';
import { useReduceMotion } from '../../feel/juice';
import { color } from '../../theme/tokens';
import type { DeepLink } from './deepLink';

type ViewRef = ComponentRef<typeof View>;
type ScrollRef = ComponentRef<typeof ScrollView>;

/** The ring itself. Re-mount it (key on the link's `n`) to play it again. */
export function MarkRing({ radius = 10, inset = -3, style }: { radius?: number; inset?: number; style?: StyleProp<ViewStyle> }) {
  const reduce = useReduceMotion();
  const o = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    o.value = reduce
      ? withDelay(3200, withTiming(0, { duration: 0 }))
      : withSequence(
        withTiming(1, { duration: 220, easing: Easing.out(Easing.quad) }),
        withTiming(0.55, { duration: 420 }),
        withTiming(1, { duration: 420 }),
        withDelay(2000, withTiming(0, { duration: 1000, easing: Easing.in(Easing.quad) })),
      );
  }, [o, reduce]);
  const st = useAnimatedStyle(() => ({ opacity: o.value }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        { top: inset, left: inset, right: inset, bottom: inset, borderRadius: radius, borderWidth: 2, borderColor: color.amber, backgroundColor: 'rgba(214,160,72,0.08)' },
        st,
        style,
      ]}
    />
  );
}

/**
 * Scrolls a ScrollView so that the row registered under `link.id` sits near the top, once the rows have laid out.
 * Rows register with `register(id)` as their ref; positions are measured against `content` (the ScrollView's child).
 */
export function useScrollToMarked(link: DeepLink | undefined, ready: boolean) {
  const scroll = useRef<ScrollRef>(null);
  const content = useRef<ViewRef>(null);
  const rows = useRef(new Map<string, ViewRef | null>());
  const register = (id: string) => (r: ViewRef | null) => { rows.current.set(id, r); };
  useEffect(() => {
    if (!link || !ready) return;
    // after the rows' entrance (Rise) has settled
    const h = setTimeout(() => {
      const row = rows.current.get(link.id);
      const box = content.current;
      if (!row || !box) return;
      row.measureLayout(box as never, (_x: number, y: number) => {
        scroll.current?.scrollTo({ y: Math.max(0, y - 72), animated: true });
      }, () => {});
    }, 260);
    return () => clearTimeout(h);
  }, [link, ready]);
  return { scroll, content, register };
}

export function Mark({ on, n, radius, children }: { on: boolean; n?: number; radius?: number; children: ReactNode }) {
  return (
    <View collapsable={false}>
      {children}
      {on ? <MarkRing key={n} radius={radius} /> : null}
    </View>
  );
}
