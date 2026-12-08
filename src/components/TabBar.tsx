import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/tabs';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { color, font, space } from '../theme/tokens';
import { FitText } from './FitText';
import { Icon, type IconName } from './Icon';
import { tap } from './ui';
import { a11yState } from '../features/a11y/state';

/**
 * The headquarters tab bar. W26-L: the burgundy rule slides to the chosen tab (reduce motion: it jumps), the bar sits
 * a shade above the page with a lit top edge, and a pressed tab dims under the finger.
 */
export function TabBar({ state, descriptors, emitter, navigateToTab, icons, badges }: BottomTabBarProps & { icons: Record<string, IconName>; badges?: Record<string, number> }) {
  const inset = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const [w, setW] = useState(0);
  const n = state.routes.length;
  const x = useSharedValue(state.index);
  useEffect(() => {
    x.value = reduce ? state.index : withTiming(state.index, { duration: 260, easing: Easing.out(Easing.cubic) });
  }, [state.index, reduce, x]);
  const cell = w / Math.max(1, n);
  const rule = useAnimatedStyle(() => ({ transform: [{ translateX: x.value * cell + cell / 2 - 14 }] }));
  return (
    <View style={[s.bar, { paddingBottom: Math.max(inset.bottom, 8) }]}>
      <View style={s.inner} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
        {w > 0 ? <Animated.View style={[s.rule, rule]} pointerEvents="none" /> : null}
        {state.routes.map((route, i) => {
          const focused = state.index === i;
          const label = (descriptors[route.key].options.title ?? route.name) as string;
          const badge = badges?.[route.name] ?? 0;
          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              {...a11yState({ selected: focused })}
              accessibilityLabel={label}
              onPress={() => {
                tap();
                const e = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!focused && !e.defaultPrevented) navigateToTab(route.key);
              }}
              style={({ pressed }) => [s.item, pressed && { opacity: 0.6 }]}
            >
              <View>
                <Icon name={icons[route.name] ?? 'file'} size={21} tint={focused ? color.text : color.textFaint} />
                {badge > 0 ? <View style={s.badge} /> : null}
              </View>
              {/* W33-QA (RC2-xx): a system tab bar keeps its labels small at large text sizes; on a 360 pt Android phone at
                  1.35x "HEADQUARTERS" (and five desk tabs) ran past their cells. One line, a lower ceiling, and it shrinks
                  to fit if a language still runs long. W39-A: FitText, so the web shrinks it too instead of cutting it */}
              <FitText style={[s.label, focused && s.labelOn]} minScale={0.6} maxFontSizeMultiplier={TAB_LABEL_MAX_SCALE}>{label}</FitText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/** tab labels grow less than body text (iOS's own tab bar does not grow them at all) */
export const TAB_LABEL_MAX_SCALE = 1.15;

const s = StyleSheet.create({
  bar: {
    backgroundColor: '#0E1012', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#3A3F42',
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 14, shadowOffset: { width: 0, height: -4 }, elevation: 8,
  },
  inner: { flexDirection: 'row', maxWidth: 760, width: '100%', alignSelf: 'center' },
  item: { flex: 1, minWidth: 0, alignItems: 'center', paddingTop: 11, paddingBottom: 4, gap: 5, paddingHorizontal: space.xs },
  label: { fontFamily: font.sansMedium, fontSize: 10.5, letterSpacing: 0.9, color: color.textFaint, textTransform: 'uppercase' },
  labelOn: { color: color.text },
  rule: { position: 'absolute', top: 0, left: 0, height: 2, width: 28, borderRadius: 1, backgroundColor: color.burgundyBright },
  badge: { position: 'absolute', top: -2, right: -5, width: 7, height: 7, borderRadius: 4, backgroundColor: color.amber },
});
