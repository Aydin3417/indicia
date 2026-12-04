// W29-T: a screen that is not in front stops re-rendering. Every desk tab subscribes to the investigation view, and the
// tab navigator keeps visited tabs mounted, so each action (or each co-op partner's action, through the pulse) used to
// re-render all five tab pages plus the one under a pushed scene or interview. expo-router turns the navigators' own
// freezeOnBlur off, so this does the same thing at the route: a Suspense boundary that suspends while the screen is
// away. State, scroll position and mounted art are kept; the next render happens when the screen is in front again.
//
// The freeze waits FREEZE_DELAY_MS after the screen loses focus, so a push or tab-turn animation still shows the page
// underneath; it thaws in the same render that brings the screen back.
import { Suspense, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { useIsFocused } from 'expo-router';

export const FREEZE_DELAY_MS = 450;

function useFocusedSafe(): boolean {
  try { return useIsFocused(); } catch { return true; }
}

type Gate = { promise?: Promise<void>; resolve?: () => void };

function Suspender({ freeze, gate, children }: { freeze: boolean; gate: Gate; children: ReactNode }) {
  if (freeze) {
    if (!gate.promise) gate.promise = new Promise<void>((r) => { gate.resolve = r; });
    throw gate.promise;
  }
  if (gate.promise) { gate.resolve?.(); gate.promise = undefined; gate.resolve = undefined; }
  return <>{children}</>;
}

/** Renders `children` while the route is in front; holds the last render while it is away. */
export function FrozenWhenAway({ children }: { children: ReactNode }) {
  const focused = useFocusedSafe();
  const [frozen, setFrozen] = useState(false);
  const gate = useRef<Gate>({}).current;
  useEffect(() => {
    if (focused) { setFrozen(false); return; }
    const h = setTimeout(() => setFrozen(true), FREEZE_DELAY_MS);
    return () => clearTimeout(h);
  }, [focused]);
  // thaw in the render that brings the screen back, not one effect later
  const freeze = frozen && !focused;
  useEffect(() => () => { gate.resolve?.(); }, [gate]);
  return (
    <Suspense fallback={null}>
      <Suspender freeze={freeze} gate={gate}>{children}</Suspender>
    </Suspense>
  );
}

/** `export default frozenWhenAway(MyTab)` */
export function frozenWhenAway<P extends object>(Screen: ComponentType<P>) {
  function Frozen(props: P) {
    return <FrozenWhenAway><Screen {...props} /></FrozenWhenAway>;
  }
  Frozen.displayName = `Frozen(${Screen.displayName ?? Screen.name ?? 'Screen'})`;
  return Frozen;
}
