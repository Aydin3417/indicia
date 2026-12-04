import { useCallback, useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { FadeInDown, FadeInUp, FadeOutDown, FadeOutUp } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { nextSlotId, useToasts, type Toast } from '../state/toasts';
import { useStageFree } from '../feel/stage';
import { color, font, material, space } from '../theme/tokens';

// W27-A: a toast is a slip of paper shot in on the pneumatic tube: it drops from the top edge on a short spring, with a
// perforated top where it was torn off the pad, a typed heading in the ink of its kind and the text in ribbon ink.
const tint = {
  evidence: '#4B6A50', neutral: color.inkDim, alert: color.stamp, proof: color.stamp,
  team: '#7D5F27', lab: '#7D5F27',
} as const;

/**
 * W27-A: while a big moment holds the stage (src/feel/stage.ts: a stamp, a broken claim, the night) the host takes every
 * toast off the screen and keeps it; when the stage is free again the newest two come back with fresh timers, so a
 * "lab result ready" slip never lands on a cracking face. Same pattern as FeelOverlay's day turn.
 */
function useHoldWhileStaged() {
  const free = useStageFree();
  useEffect(() => {
    if (free) return;
    const held: Omit<Toast, 'id'>[] = [];
    const take = (list: Toast[]) => {
      if (!list.length) return;
      for (const x of list) { const { id: _id, ...rest } = x; held.push(rest); }
      useToasts.setState({ toasts: [] });
    };
    take(useToasts.getState().toasts);
    const unsub = useToasts.subscribe((st) => take(st.toasts));
    return () => {
      unsub();
      for (const x of held.slice(-2)) useToasts.getState().push(x);
    };
  }, [free]);
}

function Perforation({ width }: { width: number }) {
  if (!width) return null;
  const n = Math.max(6, Math.floor(width / 10));
  const step = width / n;
  return (
    <Svg width={width} height={4} style={s.perf} pointerEvents="none">
      {Array.from({ length: n }, (_, i) => <Circle key={i} cx={(i + 0.5) * step} cy={0} r={2.4} fill={material.hole} />)}
    </Svg>
  );
}

function Slip({ t, onDone }: { t: Toast; onDone: (id: number) => void }) {
  const [w, setW] = useState(0);
  return (
    <View style={s.toast} accessibilityRole="alert" onLayout={(e) => setW(Math.round(e.nativeEvent.layout.width))}>
      <View style={[s.mark, { backgroundColor: tint[t.tone] }]} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={[s.title, { color: tint[t.tone] }]} numberOfLines={2}>{t.title}</Text>
        {t.text ? <Text style={s.text} numberOfLines={2}>{t.text}</Text> : null}
      </View>
      {t.action ? (
        <Pressable
          onPress={() => { t.action!.onPress(); onDone(t.id); }}
          hitSlop={8}
          style={({ pressed }) => [s.action, { borderColor: tint[t.tone], opacity: pressed ? 0.7 : 1 }]}
          accessibilityRole="button"
          accessibilityLabel={t.action.label}
        >
          <Text style={[s.actionText, { color: tint[t.tone] }]}>{t.action.label}</Text>
        </Pressable>
      ) : null}
      <Perforation width={w} />
    </View>
  );
}

export function Toasts() {
  useHoldWhileStaged();
  const toasts = useToasts((s) => s.toasts);
  const slot = useToasts((s) => s.slots[s.slots.length - 1]);
  const dismiss = useToasts((s) => s.dismiss);
  const inset = useSafeAreaInsets();
  const win = useWindowDimensions();
  if (!toasts.length) return null;
  // the active screen decides where the toasts may sit (see ToastSlot); by default under the status bar.
  // a slot is a window y: the line toasts must stay below (top) or above (bottom)
  const bottom = slot?.edge === 'bottom';
  const place = bottom
    ? { bottom: Math.max(inset.bottom + 8, win.height - slot.offset + 8) }
    : { top: Math.max(inset.top + 8, (slot?.offset ?? 0) + 6) };
  return (
    <View pointerEvents="box-none" style={[s.wrap, place]} testID="toast-host">
      {toasts.map((t, i) => (
        <Animated.View
          key={t.id}
          // from the top it drops out of the tube on a short spring; at the bottom it rises (reduce motion: a fade)
          entering={(bottom ? FadeInUp : FadeInDown).springify().damping(15).stiffness(190)}
          exiting={(bottom ? FadeOutDown : FadeOutUp).duration(180)}
          style={{ width: '100%', maxWidth: 520, transform: [{ rotate: `${[-0.5, 0.4, -0.2][t.id % 3]}deg` }], zIndex: 10 - i }}
          pointerEvents={t.action ? 'auto' : 'none'}
        >
          <Slip t={t} onDone={dismiss} />
        </Animated.View>
      ))}
    </View>
  );
}

/**
 * Wraps the part of a screen toasts must not cover. `edge="top"`: toasts sit below its bottom line (the desk strip
 * and the tutorial coach line). `edge="bottom"`: toasts sit above its top line (a footer under a decision card).
 * Active only while its screen is focused, so a screen pushed on top falls back to its own placement.
 */
export function ToastGuard({ edge, children, style }: { edge: 'top' | 'bottom'; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const id = useRef(nextSlotId()).current;
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [focused, setFocused] = useState(false);
  useFocusEffect(useCallback(() => { setFocused(true); return () => setFocused(false); }, []));
  const setSlot = useToasts((s) => s.setSlot);
  const clearSlot = useToasts((s) => s.clearSlot);
  const measure = useCallback(() => {
    if (!focused) return;
    ref.current?.measureInWindow((_x, y, _w, h) => {
      if (!Number.isFinite(y) || !Number.isFinite(h)) return;
      setSlot({ id, edge, offset: Math.round(edge === 'top' ? y + h : y) });
    });
  }, [focused, edge, id, setSlot]);
  useEffect(() => {
    if (!focused) { clearSlot(id); return; }
    measure();
    // the strip and the coach line animate in: measure again once they have settled
    const late = setTimeout(measure, 400);
    return () => { clearTimeout(late); clearSlot(id); };
  }, [focused, measure, clearSlot, id]);
  return <View ref={ref} style={style} onLayout={measure} collapsable={false}>{children}</View>;
}

const s = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', gap: space.sm, paddingHorizontal: space.lg, zIndex: 50 },
  toast: {
    width: '100%', backgroundColor: color.paper, borderRadius: 2, flexDirection: 'row', alignItems: 'center',
    paddingTop: space.md, paddingBottom: space.sm + 2, paddingLeft: space.md, paddingRight: space.md, gap: space.md,
    borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 8,
  },
  perf: { position: 'absolute', left: 0, top: -1 },
  mark: { width: 3, alignSelf: 'stretch', borderRadius: 1, opacity: 0.85 },
  title: { fontFamily: font.monoMedium, fontSize: 11, lineHeight: 15, letterSpacing: 1.2, textTransform: 'uppercase' },
  text: { fontFamily: font.mono, fontSize: 13, lineHeight: 18, color: material.typed, marginTop: 3 },
  action: { borderWidth: 1.5, borderRadius: 2, paddingHorizontal: space.md, minHeight: 36, justifyContent: 'center', transform: [{ rotate: '-2deg' }] },
  actionText: { fontFamily: font.monoMedium, fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase' },
});
