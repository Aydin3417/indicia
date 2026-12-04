// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../../src/components/Crash';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { View } from 'react-native';
import { color } from '../../../../src/theme/tokens';
import { Tabs, usePathname } from 'expo-router';
import { TabBar } from '../../../../src/components/TabBar';
import { ToastGuard } from '../../../../src/components/Toasts';
import { TopStrip } from '../../../../src/features/desk/TopStrip';
import { CoachTip, type DeskTab } from '../../../../src/features/desk/Coach';
import type { Rect } from '../../../../src/features/desk/chrome';
import { TabFlight } from '../../../../src/features/desk/TabFlight';
import { useDesk } from '../../../../src/state/desk';
import { useT } from '../../../../src/i18n';
import { useReduceMotion } from '../../../../src/feel/juice';
import { haptic } from '../../../../src/feel';
import { playSound } from '../../../../src/sound';
import type { BottomTabSceneInterpolationProps } from 'expo-router/build/react-navigation/bottom-tabs/types';

/**
 * W27-B: the desk tabs turn like the pages of a binder instead of cutting: the page in front fades in while sliding
 * a few points from the side of the tab it came from, the one behind fades out the other way, 170 ms. Native-driver
 * opacity and translate only, so it holds 60 fps. Reduce motion: no animation at all.
 */
const PAGE_TURN = {
  transitionSpec: { animation: 'timing' as const, config: { duration: 170 } },
  sceneStyleInterpolator: ({ current }: BottomTabSceneInterpolationProps) => ({
    sceneStyle: {
      opacity: current.progress.interpolate({ inputRange: [-1, -0.4, 0, 0.4, 1], outputRange: [0, 0.2, 1, 0.2, 0] }),
      transform: [
        { translateX: current.progress.interpolate({ inputRange: [-1, 0, 1], outputRange: [-10, 0, 10] }) },
        { scale: current.progress.interpolate({ inputRange: [-1, 0, 1], outputRange: [0.992, 1, 0.992] }) },
      ],
    },
  }),
};

/** Bottom bar: Map · Notebook · Board · Deductions · People (PLAN §6; Board W22), under the persistent clock strip. */
export default function DeskTabs() {
  const t = useT();
  const view = useDesk((s) => s.view);
  const path = usePathname();
  const barRef = useRef<ComponentRef<typeof View>>(null);
  const [bar, setBar] = useState<Rect | null>(null);
  const reduce = useReduceMotion();
  const onBoard = /\/board$/.test(path);
  const tab: DeskTab | 'board' = /\/notebook$/.test(path) ? 'notebook' : /\/deductions$/.test(path) ? 'deductions' : /\/people$/.test(path) ? 'people' : onBoard ? 'board' : 'index';
  // a page turned: the paper sound and a selection tick (not on the first arrival)
  const turned = useRef<string | null>(null);
  useEffect(() => {
    if (turned.current !== null && turned.current !== tab) { playSound('tab'); haptic('select'); }
    turned.current = tab;
  }, [tab]);
  if (!view) return null;
  const badges = {
    index: view.lab.ready,
    notebook: view.notebook.facts.filter((f) => f.isNew).length + view.notebook.evidence.filter((e) => e.isNew).length,
    board: 0,
    deductions: view.deductions.filter((d) => d.isNew && d.status === 'open').length,
    people: 0,
  };
  const onTabs = /\/desk\/[^/]+(?:\/(?:notebook|board|deductions|people))?\/?$/.test(path);
  const measureBar = () => barRef.current?.measureInWindow((x, y, w, h) => { if ([x, y, w, h].every(Number.isFinite) && w > 0) setBar({ x, y, w, h }); });
  return (
    <View style={{ flex: 1, backgroundColor: color.bg }}>
      {/* toasts land under the strip, never over it (PLAYTEST_V4 §7.4). Wave 10: the coach line no longer sits here;
          it is a tip drawn over the tabs that points at its target (CoachTip) */}
      {/* W24-N: above the tabs, so the Clock star's line can hang over the page instead of pushing it down */}
      <View style={{ zIndex: 20, elevation: 20 }}>
        <ToastGuard edge="top">
          <TopStrip view={view} />
        </ToastGuard>
      </View>
      <Tabs
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: color.bg }, ...(reduce ? { animation: 'none' as const } : PAGE_TURN) }}
        tabBar={(p) => (
          <View ref={barRef} onLayout={measureBar} collapsable={false}>
            <TabBar {...p} icons={{ index: 'map', notebook: 'notebook', board: 'board', deductions: 'deduce', people: 'people' }} badges={badges} />
          </View>
        )}
      >
        <Tabs.Screen name="index" options={{ title: t('desk.tab.map') }} />
        <Tabs.Screen name="notebook" options={{ title: t('desk.tab.notebook') }} />
        <Tabs.Screen name="board" options={{ title: t('board.tab') }} />
        <Tabs.Screen name="deductions" options={{ title: t('desk.tab.deductions') }} />
        <Tabs.Screen name="people" options={{ title: t('desk.tab.people') }} />
      </Tabs>
      {/* tutorial only: one tip per step, once per tab */}
      {onTabs && tab !== 'board' ? <CoachTip view={view} tab={tab} bar={bar} /> : null}
      {/* a find made on the map / deductions / people tab flies into the Notebook tab (pushed screens fly their own) */}
      <TabFlight view={view} bar={bar} active={onTabs && tab !== 'notebook'} />
    </View>
  );
}
