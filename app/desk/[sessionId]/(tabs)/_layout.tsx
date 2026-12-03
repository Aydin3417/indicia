import { useRef, useState, type ComponentRef } from 'react';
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

/** Bottom bar: Map · Notebook · Board · Deductions · People (PLAN §6; Board W22), under the persistent clock strip. */
export default function DeskTabs() {
  const t = useT();
  const view = useDesk((s) => s.view);
  const path = usePathname();
  const barRef = useRef<ComponentRef<typeof View>>(null);
  const [bar, setBar] = useState<Rect | null>(null);
  if (!view) return null;
  const badges = {
    index: view.lab.ready,
    notebook: view.notebook.facts.filter((f) => f.isNew).length + view.notebook.evidence.filter((e) => e.isNew).length,
    board: 0,
    deductions: view.deductions.filter((d) => d.isNew && d.status === 'open').length,
    people: 0,
  };
  const onBoard = /\/board$/.test(path);
  const tab: DeskTab = /\/notebook$/.test(path) ? 'notebook' : /\/deductions$/.test(path) ? 'deductions' : /\/people$/.test(path) ? 'people' : 'index';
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
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: color.bg } }}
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
      {onTabs && !onBoard ? <CoachTip view={view} tab={tab} bar={bar} /> : null}
      {/* a find made on the map / deductions / people tab flies into the Notebook tab (pushed screens fly their own) */}
      <TabFlight view={view} bar={bar} active={onTabs && tab !== 'notebook'} />
    </View>
  );
}
