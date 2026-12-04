// W28-S: transitions that carry an object from one place to the next instead of cutting (a shared-element flight).
//
//   source:      <FlightFrom id={`cover:${id}`}>{the photo}</FlightFrom>      and, right before navigating,
//                flyFrom(`cover:${id}`)
//   destination: <FlightTo id={`cover:${id}`}>{the big cover}</FlightTo>
//   once, at the root: <FlightHost />
//
// flyFrom measures the source on screen and arms a flight. When a FlightTo with the same id mounts within FRESH_MS, it
// hides its own children, measures where it sits, and the host draws a clone above every screen that travels from the
// source's rectangle to the destination's (position, size and tilt, lifted on a small arc with a shadow) while the
// source's picture cross-fades into the destination's. On landing the real view is shown and the clone removed.
//
// Why a measured clone and not the native shared-element option: react-native-screens' shared transitions are not
// supported on SDK 58's new architecture on every platform and do nothing on web; a clone in one overlay works the same
// on iOS, Android and web, and runs on the UI thread (reanimated). Interruptible and degrading gracefully:
//  - the clone never takes touches (pointerEvents none); the destination is live underneath from its first frame;
//  - leaving the destination mid-flight (back, a tab) cancels the clone at once; a destination that never arrives or
//    cannot be measured within FRESH_MS simply shows itself (the flight expires);
//  - reduce motion: flyFrom does nothing and FlightTo never hides: the screens' own fades remain.
// The destination keeps its own entrance animation (a settle, a slide): the host re-measures it during the flight and
// once more before landing, so the clone lands where the real view ends up.
import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { create } from 'zustand';
import { useReduceMotion } from './juice';

/** Flight time (ms). Under the 400 ms ceiling; the root stack's fade runs alongside it. */
export const FLIGHT_MS = 360;
/** Development only: `globalThis.__indiciaFlightSlow = 4` plays flights 4× slower (frame captures, scripts/feel). */
function flightMs(): number {
  const k = __DEV__ ? Number((globalThis as { __indiciaFlightSlow?: number }).__indiciaFlightSlow) || 1 : 1;
  return FLIGHT_MS * k;
}
/** An armed flight that finds no destination within this long is dropped. */
const FRESH_MS = 1500;

export interface Rect { x: number; y: number; w: number; h: number }

type ViewRef = ComponentRef<typeof View>;

interface Source { ref: { current: ViewRef | null }; node: ReactNode; rotate: number; reduce: boolean }

/** The sources on screen now (not state: nothing renders from it). */
const sources = new Map<string, Source>();

interface Armed { id: string; at: number; rect: Rect | null; node: ReactNode; rotate: number }

export interface Flight {
  key: number;
  id: string;
  from: Rect;
  to: Rect;
  fromNode: ReactNode;
  toNode: ReactNode;
  rotate: number;
  /** re-measures the destination (it may still be settling) */
  remeasure: () => Promise<Rect | null>;
}

interface FlightStore {
  armed: Armed | null;
  flight: Flight | null;
  /** the id whose destination may show itself (set on landing or cancel) */
  landed: { id: string; key: number } | null;
  arm: (a: Armed) => void;
  start: (f: Flight) => void;
  land: (key: number) => void;
  cancel: (id: string) => void;
}

let seq = 0;

export const useFlight = create<FlightStore>((set, get) => ({
  armed: null,
  flight: null,
  landed: null,
  arm: (a) => set({ armed: a }),
  start: (f) => set({ flight: f, armed: null }),
  land: (key) => {
    const f = get().flight;
    if (!f || f.key !== key) return;
    set({ landed: { id: f.id, key } });
    // one frame with both the real view and the clone up, so the swap never blinks
    requestAnimationFrame(() => { if (get().flight?.key === key) set({ flight: null }); });
  },
  cancel: (id) => {
    const { flight, armed } = get();
    if (flight?.id === id) set({ flight: null, landed: { id, key: flight.key } });
    if (armed?.id === id) set({ armed: null });
  },
}));

// development: the browser checks read the flight state (globalThis.__indiciaFlight.getState())
if (__DEV__) (globalThis as { __indiciaFlight?: unknown }).__indiciaFlight = { store: useFlight, sources, log: [] as string[] };
const trace = (m: string) => {
  if (!__DEV__) return;
  const log = (globalThis as { __indiciaFlight?: { log: string[] } }).__indiciaFlight?.log;
  if (!log) return;
  log.push(`${Date.now() % 100000} ${m}`);
  if (log.length > 60) log.splice(0, log.length - 60);
};

function measure(ref: { current: ViewRef | null }): Promise<Rect | null> {
  // web: the DOM node answers at once (react-native-web's measureInWindow is deferred, and by then the source screen
  // may already be hidden behind the new route)
  const el = ref.current as unknown as { getBoundingClientRect?: () => { left: number; top: number; width: number; height: number } } | null;
  if (typeof el?.getBoundingClientRect === 'function') {
    const r = el.getBoundingClientRect();
    return Promise.resolve(r.width > 0 && r.height > 0 ? { x: r.left, y: r.top, w: r.width, h: r.height } : null);
  }
  return new Promise((resolve) => {
    const v = ref.current as unknown as { measureInWindow?: (cb: (x: number, y: number, w: number, h: number) => void) => void } | null;
    if (!v?.measureInWindow) { resolve(null); return; }
    let done = false;
    const t = setTimeout(() => { if (!done) { done = true; resolve(null); } }, 400);
    try {
      v.measureInWindow((x, y, w, h) => {
        if (done) return;
        done = true;
        clearTimeout(t);
        resolve(w > 0 && h > 0 && Number.isFinite(x) && Number.isFinite(y) ? { x, y, w, h } : null);
      });
    } catch {
      done = true;
      clearTimeout(t);
      resolve(null);
    }
  });
}

/**
 * Arms a flight from the FlightFrom with this id (call it right before navigating). A no-op when that source is not on
 * screen or the player asked for reduced motion.
 */
export function flyFrom(id: string): void {
  const src = sources.get(id);
  trace(`fly ${id} src=${!!src} reduce=${src?.reduce}`);
  if (!src || src.reduce) return;
  const armed: Armed = { id, at: Date.now(), rect: null, node: src.node, rotate: src.rotate };
  useFlight.getState().arm(armed);
  measure(src.ref).then((rect) => {
    trace(`from ${id} ${JSON.stringify(rect)}`);
    const cur = useFlight.getState().armed;
    if (cur === armed || cur?.id === id) useFlight.getState().arm({ ...(cur ?? armed), rect });
  }).catch(() => undefined);
}

/** True when a fresh flight is armed for `id` (the destination should start hidden). */
function armedFor(id: string): boolean {
  const a = useFlight.getState().armed;
  return !!a && a.id === id && Date.now() - a.at < FRESH_MS;
}

/** The place a flight starts from: registers its children (the picture the clone shows) and where it sits. */
export function FlightFrom({ id, children, style, rotate = 0 }: {
  id: string; children: ReactNode; style?: StyleProp<ViewStyle>;
  /** the source's own tilt in degrees (the clone straightens out on the way) */
  rotate?: number;
}) {
  const ref = useRef<ViewRef>(null);
  const reduce = useReduceMotion();
  const entry = useRef<Source>({ ref, node: children, rotate, reduce });
  entry.current.node = children;
  entry.current.rotate = rotate;
  entry.current.reduce = reduce;
  useEffect(() => {
    const e = entry.current;
    sources.set(id, e);
    return () => { if (sources.get(id) === e) sources.delete(id); };
  }, [id]);
  return <View ref={ref} collapsable={false} style={style}>{children}</View>;
}

/**
 * Where a flight lands. Hidden while a flight armed for `id` is on its way, shown on landing (or at once when there is
 * no flight, it expired, or motion is reduced).
 */
export function FlightTo({ id, children, style, fill }: {
  id: string; children: ReactNode; style?: StyleProp<ViewStyle>;
  /** fill the parent (absolute), for a destination that is itself an absolute layer; 'center' also centres the child */
  fill?: boolean | 'center';
}) {
  const ref = useRef<ViewRef>(null);
  const reduce = useReduceMotion();
  const [waiting] = useState(() => !reduce && armedFor(id));
  if (__DEV__) trace(`target ${id} waiting=${waiting} reduce=${reduce}`);
  const shown = useSharedValue(waiting ? 0 : 1);
  const node = useRef(children);
  node.current = children;
  const key = useRef<number | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!waiting) return;
    const show = () => { shown.value = 1; };
    // the real view comes back on landing or cancel
    const unsub = useFlight.subscribe((s) => { if (s.landed && s.landed.id === id && s.landed.key === key.current) show(); });
    // give up if the flight never gets going (no source rect, no layout)
    const giveUp = setTimeout(() => { if (!started.current) { useFlight.getState().cancel(id); show(); } }, FRESH_MS);
    return () => {
      unsub();
      clearTimeout(giveUp);
      // leaving mid-flight: the clone goes with us
      if (key.current !== null && useFlight.getState().flight?.key === key.current) useFlight.getState().cancel(id);
    };
  }, [waiting, id, shown]);

  const begin = async () => {
    if (!waiting || started.current) return;
    started.current = true;
    // the destination's first layout can come before the source's rect: wait a little for it
    let a = useFlight.getState().armed;
    for (let i = 0; i < 10 && a?.id === id && !a.rect; i++) {
      await new Promise((r) => setTimeout(r, 16));
      a = useFlight.getState().armed;
    }
    const to = await new Promise<Rect | null>((resolve) => requestAnimationFrame(() => { measure(ref).then(resolve); }));
    a = useFlight.getState().armed;
    trace(`to ${id} ${JSON.stringify(to)} armed=${a?.id} rect=${!!a?.rect}`);
    if (!a || a.id !== id || !a.rect || !to || Date.now() - a.at > FRESH_MS) { shown.value = 1; return; }
    const k = ++seq;
    key.current = k;
    useFlight.getState().start({ key: k, id, from: a.rect, to, fromNode: a.node, toNode: node.current, rotate: a.rotate, remeasure: () => measure(ref) });
  };

  const st = useAnimatedStyle(() => ({ opacity: shown.value }));
  return (
    <Animated.View style={[fill && StyleSheet.absoluteFill, style, st]}>
      <View ref={ref} collapsable={false} style={fill === 'center' ? s.fillCenter : fill ? StyleSheet.absoluteFill : undefined} onLayout={waiting ? () => { begin(); } : undefined}>{children}</View>
    </Animated.View>
  );
}

/** The overlay that draws the flying clone. Mount once, last, at the root (it covers every screen, takes no touches). */
export function FlightHost() {
  const flight = useFlight((s) => s.flight);
  if (!flight) return null;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Clone key={flight.key} f={flight} />
    </View>
  );
}

function Clone({ f }: { f: Flight }) {
  const p = useSharedValue(0);
  const to = useSharedValue<Rect>(f.to);
  const from = f.from;
  useEffect(() => {
    const ms = flightMs();
    const land = () => useFlight.getState().land(f.key);
    p.value = withTiming(1, { duration: ms, easing: Easing.bezier(0.3, 0.0, 0.2, 1) }, (finished) => {
      if (finished) scheduleOnRN(land);
    });
    // the destination may still be settling into place: follow it
    const retarget = (r: Rect | null) => { if (r) to.value = r; };
    const mid = setTimeout(() => { f.remeasure().then(retarget).catch(() => undefined); }, ms * 0.55);
    // if the animation callback never comes (a backgrounded tab), land anyway
    const safety = setTimeout(land, ms + 250);
    return () => { clearTimeout(mid); clearTimeout(safety); };
  }, [f, p, to]);

  const box = useAnimatedStyle(() => {
    const e = p.value;
    const t = to.value;
    const w = from.w + (t.w - from.w) * e;
    const h = from.h + (t.h - from.h) * e;
    const lift = Math.sin(Math.PI * e);
    return {
      left: from.x + (t.x - from.x) * e,
      top: from.y + (t.y - from.y) * e - 10 * lift,
      width: w,
      height: h,
      shadowOpacity: 0.45 * lift,
      shadowRadius: 6 + 16 * lift,
      transform: [{ rotate: `${f.rotate * (1 - e)}deg` }],
    };
  });
  return (
    <Animated.View style={[s.box, box]}>
      <Layer node={f.fromNode} size={from} start={from} p={p} to={to} out />
      <Layer node={f.toNode} size={f.to} start={from} p={p} to={to} />
    </Animated.View>
  );
}

/** One picture in the clone, laid out at its own size and scaled to cover the travelling box (no distortion). */
function Layer({ node, size, start, p, to, out }: {
  node: ReactNode; size: Rect; start: Rect; p: SharedValue<number>; to: SharedValue<Rect>; out?: boolean;
}) {
  const st = useAnimatedStyle(() => {
    const k = smooth(0.12, 0.7, p.value);
    return { opacity: out ? 1 - k : k };
  });
  const fit = useAnimatedStyle(() => {
    // the box's current size, from the same progress as the box itself
    const e = p.value;
    const t = to.value;
    const w = start.w + (t.w - start.w) * e;
    const h = start.h + (t.h - start.h) * e;
    const k = Math.max(w / size.w, h / size.h);
    return { left: (w - size.w) / 2, top: (h - size.h) / 2, transform: [{ scale: k }] };
  });
  return (
    <Animated.View style={[StyleSheet.absoluteFill, st]}>
      <Animated.View style={[{ position: 'absolute', width: size.w, height: size.h }, fit]}>{node}</Animated.View>
    </Animated.View>
  );
}

function smooth(a: number, b: number, x: number): number {
  'worklet';
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

const s = StyleSheet.create({
  fillCenter: { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  box: { position: 'absolute', overflow: 'hidden', borderRadius: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, elevation: 12 },
});
