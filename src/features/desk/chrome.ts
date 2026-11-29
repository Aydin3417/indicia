// Wave 10 (ui.md B1): shared state of the desk chrome. The strip folds to one slim row while a tab scrolls down, and
// coach tips find the thing they point at through anchors that screens register.
import { useCallback, useEffect, useRef, type ComponentRef, type RefObject } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { create } from 'zustand';

export interface Rect { x: number; y: number; w: number; h: number }

interface Chrome {
  /** the strip is folded to its slim row */
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
  /** window rects of coach-tip targets, by id */
  anchors: Record<string, Rect | undefined>;
  setAnchor: (id: string, r: Rect | undefined) => void;
  /** bumps when a tab scrolls, so anchors re-measure */
  tick: number;
  bump: () => void;
}

export const useChrome = create<Chrome>((set, get) => ({
  collapsed: false,
  setCollapsed: (c) => { if (get().collapsed !== c) set({ collapsed: c }); },
  anchors: {},
  setAnchor: (id, r) => {
    const cur = get().anchors[id];
    if (cur === r || (cur && r && cur.x === r.x && cur.y === r.y && cur.w === r.w && cur.h === r.h)) return;
    set({ anchors: { ...get().anchors, [id]: r } });
  },
  tick: 0,
  bump: () => set({ tick: get().tick + 1 }),
}));

/**
 * onScroll for a desk tab's main ScrollView: folds the strip once the content has moved 56 pt and unfolds it near the
 * top (hysteresis, so a slow drag at the boundary does not flicker). The strip opens again when the tab gains focus.
 */
export function useCollapseOnScroll() {
  const setCollapsed = useChrome((s) => s.setCollapsed);
  const bump = useChrome((s) => s.bump);
  const last = useRef(0);
  useFocusEffectSafe(useCallback(() => { setCollapsed(false); }, [setCollapsed]));
  return useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y;
    if (y > 56) setCollapsed(true);
    else if (y < 12) setCollapsed(false);
    if (Math.abs(y - last.current) > 24) { last.current = y; bump(); }
  }, [setCollapsed, bump]);
}

function useFocusEffectSafe(fn: () => void) {
  try { useFocusEffect(fn); } catch { /* outside a navigator */ }
}

/** Registers `ref`'s window rect as anchor `id` while mounted (re-measured on layout and whenever a tab scrolls). */
export function useCoachAnchor(id: string, ref: RefObject<ComponentRef<typeof View> | null>, active = true) {
  const setAnchor = useChrome((s) => s.setAnchor);
  const tick = useChrome((s) => s.tick);
  const measure = useCallback(() => {
    if (!active) return;
    ref.current?.measureInWindow((x, y, w, h) => {
      if ([x, y, w, h].every(Number.isFinite) && w > 0) setAnchor(id, { x, y, w, h });
    });
  }, [active, id, ref, setAnchor]);
  useEffect(() => {
    if (!active) { setAnchor(id, undefined); return; }
    const h = setTimeout(measure, 60);
    return () => clearTimeout(h);
  }, [measure, tick, active, id, setAnchor]);
  useEffect(() => () => setAnchor(id, undefined), [id, setAnchor]);
  return measure;
}
