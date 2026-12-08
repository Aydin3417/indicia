import { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { useBackClose } from '../a11y/back';
import { AccessibilityInfo, Image, Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { altOf, preload, sceneArt, type Layered } from '../../art';
import { GestureDetector, useHoverGesture, usePanGesture, usePinchGesture, useSimultaneousGestures, useTapGesture } from 'react-native-gesture-handler';
import Animated, {
  Easing, FadeIn, FadeInDown, FadeOut, useAnimatedReaction, useAnimatedStyle, useFrameCallback, useSharedValue, withRepeat,
  withSequence, withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, Line, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import type { DetailView, EvidenceV2View, InvestigationView, Segment, V2Event, ZoneView } from '../../../shared/api';
import { color, font } from '../../theme/tokens';
import { CloseUp } from './CloseUp';
import { makeFeel } from './feel';
import { FlyChip, type Flight } from './FlyChip';
import { InkStamp, TickCount, useReduceMotion } from '../../feel/juice';
import { Textured } from '../../art/components';
import { isDetective } from '../desk/assist';

/** sessions whose first find has had its stamp (once per case on this device run) */
const firstStamped = new Set<string>();
import { CANVAS_H, CANVAS_W, UNITS_H, UNITS_W, clampOffset, flatten, openingFrame, zoneCentre, zoneUnderLight, type FlatZone } from './geometry';
import { PlanPlate } from '../../art/fallback';
import { DustLayer, UvTraces, ZoneMarks } from './SceneLayers';
import { duration, fmt, withFallback, type SceneStringKey } from './strings';
import { Torch, BEAM } from './Torch';
import { ToolRail, toolAccent } from './ToolRail';
import { isFailure, type ActFailure, type ActionResult, type SceneScreenProps, type SceneTool } from './types';
import { playSound } from '../../sound';
import { ToastGuard } from '../../components/Toasts';
import { usePrefs } from '../../state/prefs';
import { railTools, toolCoachKey } from '../polish/logic';

const IDLE_MS = 20_000;
/** W37-B (B4): in Guided a close-up's detail rings wait this long (or for two empty taps) before they show */
const RINGS_IDLE_MS = 10_000;
const RINGS_AFTER_MISSES = 2;
/** before the first close-up of a case the glow comes much earlier (PLAYTEST_V2 §7.8) */
const IDLE_FIRST_MS = 7_000;
const TOUCH_LIFT = 44; // on touch the beam sits above the fingertip so the finger doesn't cover it
const EDGE = 46;
const MAX_ZOOM = 2.6;
const MIN_STROKE = 70; // scene units of brushing before a dust probe is offered

type Pending =
  | { kind: 'inspect'; zoneId: string; label: string; cost: number; sx: number; sy: number }
  | { kind: 'probe'; tool: 'uv' | 'dust'; sx: number; sy: number; miss: number; hit: number; label: string; zone?: { id: string; label: string; cost: number } }
  | { kind: 'detail'; zoneId: string; detailId: string; tool: 'uv' | 'dust' | 'camera'; cost: number; label: string }
  /** wave 10 tap-to-find with a tool in hand: a point on the close-up (a tool tap always costs the tool) */
  | { kind: 'tap'; zoneId: string; x: number; y: number; tool: 'uv' | 'dust' | 'camera'; cost: number; label: string };

type Msg = { text: string; tone: 'info' | 'warn' | 'good'; key: number };
/** W37-B (B4): where a probe came up empty this visit (scene fractions); `near` = close to a hidden trace */
type Chalk = { key: number; x: number; y: number; near: boolean };

interface DustApi {
  add: (x: number, y: number) => void;
  end: () => number[];
}

/** Holds the powder strokes so brushing re-renders only this layer, not the screen. */
const DustCanvas = memo(forwardRef<DustApi, { zones: ZoneView[] }>(function DustCanvas({ zones }, ref) {
  const [strokes, setStrokes] = useState<number[][]>([]);
  const live = useRef<number[]>([]);
  const [, bump] = useState(0);
  useImperativeHandle(ref, () => ({
    add: (x, y) => { live.current.push(x, y); bump((n) => n + 1); },
    end: () => {
      const s = live.current;
      live.current = [];
      if (s.length >= 4) setStrokes((all) => [...all.slice(-24), s]);
      return s;
    },
  }), []);
  return <DustLayer strokes={live.current.length ? [...strokes, live.current] : strokes} zones={zones} />;
}));

function Shimmer({ x, y }: { x: number; y: number }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withRepeat(withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [p]);
  const style = useAnimatedStyle(() => ({ opacity: 0.12 + p.value * 0.4, transform: [{ scale: 0.8 + p.value * 0.35 }] }));
  const S = 90;
  return (
    <Animated.View pointerEvents="none" testID="idle-shimmer" style={[{ position: 'absolute', left: x - S / 2, top: y - S / 2, width: S, height: S }, style]}>
      <Svg width={S} height={S}>
        <Circle cx={S / 2} cy={S / 2} r={S * 0.32} stroke="#E8D9B0" strokeWidth={1.2} fill="none" strokeDasharray="2,6" />
        <Circle cx={S / 2} cy={S / 2} r={3} fill="#F4E8C8" />
      </Svg>
    </Animated.View>
  );
}

/**
 * W37-B (B4, S-2): a probe that found nothing leaves a faint chalk ring on the plate for the rest of the visit, so the
 * room remembers where you already looked. A `near` miss first blooms as a warm halo (something faint, close by), then
 * settles into a warm-tinted ring. Reduce motion: the halo fades in and out, it does not swell.
 */
function ChalkRing({ x, y, near, fresh }: { x: number; y: number; near: boolean; fresh: boolean }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(fresh ? 0 : 1);
  useEffect(() => { if (fresh) p.value = withTiming(1, { duration: near ? 1400 : 360, easing: Easing.out(Easing.cubic) }); }, [p, fresh, near]);
  const S = 64;
  const ring = useAnimatedStyle(() => ({ opacity: Math.min(1, p.value * 2) }));
  const halo = useAnimatedStyle(() => ({
    opacity: near ? Math.sin(Math.min(1, p.value) * Math.PI) * 0.85 : 0,
    transform: [{ scale: reduce ? 1 : 0.6 + p.value * 0.9 }],
  }));
  const H = 150;
  return (
    <>
      {near ? (
        <Animated.View pointerEvents="none" testID="probe-near-halo" style={[{ position: 'absolute', left: x - H / 2, top: y - H / 2, width: H, height: H }, halo]}>
          <Svg width={H} height={H}>
            <Defs>
              <RadialGradient id="nearHalo" cx="0.5" cy="0.5" r="0.5">
                <Stop offset="0" stopColor="#F3C77A" stopOpacity={0.75} />
                <Stop offset="0.55" stopColor="#E0A55A" stopOpacity={0.28} />
                <Stop offset="1" stopColor="#E0A55A" stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Circle cx={H / 2} cy={H / 2} r={H / 2} fill="url(#nearHalo)" />
          </Svg>
        </Animated.View>
      ) : null}
      <Animated.View pointerEvents="none" testID="probe-chalk" style={[{ position: 'absolute', left: x - S / 2, top: y - S / 2, width: S, height: S }, ring]}>
        <Svg width={S} height={S}>
          {/* a hand-drawn ring: two loose passes of chalk that do not quite close */}
          <Path d={`M${S / 2 + 20} ${S / 2 - 6} A 20 19 0 1 0 ${S / 2 + 17} ${S / 2 + 11}`} stroke={near ? 'rgba(243,199,122,0.55)' : 'rgba(236,232,220,0.34)'} strokeWidth={1.6} strokeLinecap="round" fill="none" />
          <Path d={`M${S / 2 - 18} ${S / 2 + 9} A 19 18 0 0 1 ${S / 2 + 10} ${S / 2 - 17}`} stroke={near ? 'rgba(243,199,122,0.35)' : 'rgba(236,232,220,0.2)'} strokeWidth={1} strokeLinecap="round" fill="none" />
        </Svg>
      </Animated.View>
    </>
  );
}

function Reticle({ x, y, tint }: { x: number; y: number; tint: string }) {
  const S = 56;
  return (
    <Animated.View entering={FadeIn.duration(140)} pointerEvents="none" testID="pending-reticle" style={{ position: 'absolute', left: x - S / 2, top: y - S / 2 }}>
      <Svg width={S} height={S}>
        <Circle cx={S / 2} cy={S / 2} r={18} stroke={tint} strokeWidth={1.2} fill="none" />
        <Line x1={S / 2} y1={2} x2={S / 2} y2={14} stroke={tint} strokeWidth={1.2} />
        <Line x1={S / 2} y1={S - 14} x2={S / 2} y2={S - 2} stroke={tint} strokeWidth={1.2} />
        <Line x1={2} y1={S / 2} x2={14} y2={S / 2} stroke={tint} strokeWidth={1.2} />
        <Line x1={S - 14} y1={S / 2} x2={S - 2} y2={S / 2} stroke={tint} strokeWidth={1.2} />
      </Svg>
    </Animated.View>
  );
}

/**
 * The UV lamp over a painted room: a round window that follows the beam and shows the ultraviolet layer through it
 * (or, for a room without one, the plate washed in indigo), aligned pixel for pixel with the canvas under it.
 */
function UvWindow({ plate, zones, tx, ty, ox, oy, sc }: {
  plate: Layered; zones: ZoneView[]; tx: SharedValue<number>; ty: SharedValue<number>; ox: SharedValue<number>; oy: SharedValue<number>; sc: SharedValue<number>;
}) {
  const R = BEAM * 0.92;
  const win = useAnimatedStyle(() => ({ transform: [{ translateX: tx.value - R }, { translateY: ty.value - R }] }));
  const inner = useAnimatedStyle(() => {
    const s = sc.value || 1;
    return {
      transform: [
        { translateX: ox.value - (tx.value - R) - (CANVAS_W / 2) * (1 - s) },
        { translateY: oy.value - (ty.value - R) - (CANVAS_H / 2) * (1 - s) },
        { scale: s },
      ],
    };
  });
  return (
    <Animated.View pointerEvents="none" style={[st.uvWin, { width: R * 2, height: R * 2, borderRadius: R }, win]} testID="uv-window">
      <Animated.View style={[st.canvas, inner]}>
        <Image source={(plate.uv ?? plate.base).src} style={st.plate} resizeMode="stretch" />
        {plate.uv ? null : <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(30,14,86,0.72)' }]} />}
        {/* hidden traces the lamp has already found stay marked */}
        <View style={StyleSheet.absoluteFill}><UvTraces plan={[]} zones={zones} seedKey="none" bare /></View>
      </Animated.View>
    </Animated.View>
  );
}

/** A brass zoom knob (knurled rim, domed face) behind the + / − glyph. */
function Knob() {
  return (
    <Svg width={42} height={42} style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <RadialGradient id="knob" cx="0.38" cy="0.32" r="0.7">
          <Stop offset="0" stopColor="#F1DDAA" />
          <Stop offset="0.5" stopColor="#B8955A" />
          <Stop offset="1" stopColor="#5A421E" />
        </RadialGradient>
        <LinearGradient id="knobRim" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#6A4F25" />
          <Stop offset="1" stopColor="#2A1E0E" />
        </LinearGradient>
      </Defs>
      <Circle cx={21} cy={22} r={19} fill="rgba(0,0,0,0.45)" />
      <Circle cx={21} cy={21} r={19} fill="url(#knobRim)" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return <Line key={i} x1={21 + Math.cos(a) * 16.5} y1={21 + Math.sin(a) * 16.5} x2={21 + Math.cos(a) * 19} y2={21 + Math.sin(a) * 19} stroke="rgba(227,200,142,0.45)" strokeWidth={0.8} />;
      })}
      <Circle cx={21} cy={21} r={15} fill="url(#knob)" />
    </Svg>
  );
}

/** A short warm glint where a find was made (every find after the case's first). Reduce motion: a soft fade. */
function Glint({ at }: { at: { x: number; y: number } }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  useEffect(() => { p.value = withTiming(1, { duration: reduce ? 300 : 620, easing: Easing.out(Easing.cubic) }); }, [p, reduce]);
  const S = 140;
  const st2 = useAnimatedStyle(() => ({ opacity: (1 - p.value) * 0.9, transform: [{ scale: reduce ? 1 : 0.3 + p.value * 1.1 }, { rotate: `${p.value * 40}deg` }] }));
  return (
    <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: at.x - S / 2, top: at.y - S / 2, width: S, height: S }, st2]}>
      <Svg width={S} height={S}>
        <Defs>
          <RadialGradient id="glint" cx="0.5" cy="0.5" r="0.5">
            <Stop offset="0" stopColor="#FFE9C4" stopOpacity={0.9} />
            <Stop offset="1" stopColor="#FFE9C4" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={S / 2} cy={S / 2} r={S * 0.22} fill="url(#glint)" />
        <Path d={`M${S / 2} ${S * 0.12} L${S / 2 + 3} ${S / 2 - 3} L${S * 0.88} ${S / 2} L${S / 2 + 3} ${S / 2 + 3} L${S / 2} ${S * 0.88} L${S / 2 - 3} ${S / 2 + 3} L${S * 0.12} ${S / 2} L${S / 2 - 3} ${S / 2 - 3} Z`} fill="#FFF3DA" opacity={0.85} />
      </Svg>
    </Animated.View>
  );
}

/**
 * The case's first find (W27-B, audit juice map): the room dims for a breath while the torch flares at the spot,
 * then the stamp and the tag follow. ~500 ms. Reduce motion: only a short soft flash, no dim, no scale.
 */
function FirstFlare({ at }: { at: { x: number; y: number } }) {
  const reduce = useReduceMotion();
  const dim = useSharedValue(0);
  const flare = useSharedValue(0);
  useEffect(() => {
    if (!reduce) dim.value = withSequence(withTiming(0.55, { duration: 140 }), withTiming(0.55, { duration: 260 }), withTiming(0, { duration: 420 }));
    flare.value = withTiming(1, { duration: reduce ? 300 : 820, easing: Easing.out(Easing.cubic) });
  }, [dim, flare, reduce]);
  const dimSt = useAnimatedStyle(() => ({ opacity: dim.value }));
  const S = 300;
  const flareSt = useAnimatedStyle(() => ({
    opacity: flare.value < 0.25 ? flare.value * 4 : (1 - flare.value) * 1.33,
    transform: [{ scale: reduce ? 1 : 0.4 + flare.value * 0.9 }],
  }));
  return (
    <>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#000' }, dimSt]} />
      <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: at.x - S / 2, top: at.y - S / 2, width: S, height: S }, flareSt]}>
        <Svg width={S} height={S}>
          <Defs>
            <RadialGradient id="flare" cx="0.5" cy="0.5" r="0.5">
              <Stop offset="0" stopColor="#FFF1CF" stopOpacity={0.95} />
              <Stop offset="0.35" stopColor="#F0C878" stopOpacity={0.45} />
              <Stop offset="1" stopColor="#F0C878" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={S / 2} cy={S / 2} r={S / 2} fill="url(#flare)" />
        </Svg>
      </Animated.View>
    </>
  );
}

function ExitIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path d="M15 5l-7 7 7 7" stroke={color.textDim} strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** W37-B: a key that changes whenever a detail of the open zone is found (restarts the Guided rings' idle timer). */
function lastFindKey(view: InvestigationView, zoneId: string | null): string {
  if (!zoneId) return '';
  for (const sc of view.scenes) {
    const z = sc.zones.find((x) => x.id === zoneId);
    if (z) return String((z.closeUp?.details ?? []).filter((d) => d.found).length);
  }
  return '';
}

export function SceneScreen(props: SceneScreenProps) {
  const { view: propView, locationId, act, onExit, t, idleAssist = true, haptics = true, openZone: linkZone } = props;
  const tt = useMemo(() => withFallback(t), [t]);
  const feel = useMemo(() => makeFeel(haptics), [haptics]);
  const insets = useSafeAreaInsets();

  // The server's newest view: the parent's, unless an action here already returned a newer one.
  const [local, setLocal] = useState<InvestigationView | null>(null);
  const view = local && local.version > propView.version ? local : propView;
  const scene = view.scenes.find((s) => s.locationId === locationId);
  const plate = sceneArt(scene?.art);
  const zones = useMemo(() => scene?.zones ?? [], [scene]);
  const clock = view.clock;
  const costs = clock.costs;
  const here = view.map.current === locationId;
  /** visible spots in this room not yet examined (hidden traces are never counted) */
  const spotsLeft = zones.filter((z) => z.reveal === 'visible' && !z.inspected).length;
  const canAct = view.phase === 'investigating' && here;

  const [tool, setTool] = useState<SceneTool>('torch');
  // the torch clicks on as you step into the dark room and off as you leave it
  useEffect(() => { playSound('torch_on'); return () => playSound('torch_off'); }, [locationId]);
  // the ultraviolet layer is fetched only when the lamp is first picked (a full plate is a lot of pixels)
  useEffect(() => { if (tool === 'uv' && plate?.uv) preload([plate.uv]); }, [tool, plate]);
  const [litId, setLitId] = useState<string | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [tapAt, setTapAt] = useState<{ x: number; y: number } | null>(null);
  const [openZoneId, setOpenZoneId] = useState<string | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg | null>(null);
  const [spent, setSpent] = useState<{ m: number; key: number } | null>(null);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [firstFind, setFirstFind] = useState<{ key: number; at: { x: number; y: number } } | null>(null);
  const [glint, setGlint] = useState<{ key: number; at: { x: number; y: number } } | null>(null);
  // W37-B (B4): the empty probes of this visit (the room) and the empty taps on each close-up print
  const [chalk, setChalk] = useState<Chalk[]>([]);
  const [cuMisses, setCuMisses] = useState<Record<string, { x: number; y: number }[]>>({});
  // W37-B (B4): Guided close-ups whose detail rings are showing (after RINGS_IDLE_MS or RINGS_AFTER_MISSES empty taps)
  const [ringsFor, setRingsFor] = useState<ReadonlySet<string>>(new Set());
  // assist level (stream G): Detective draws no rings and no "N spots left" count
  const detective = isDetective(view);
  const [idleZone, setIdleZone] = useState<string | null>(null);
  const [rootSize, setRootSize] = useState({ w: 0, h: 0 });
  const [area, setArea] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const seq = useRef(0);
  const lastProgress = useRef(Date.now());
  const dust = useRef<DustApi>(null);

  // ── camera + light, all on the UI thread
  const tx = useSharedValue(0); // beam centre, area coordinates
  const ty = useSharedValue(0);
  const fx = useSharedValue(0); // finger
  const fy = useSharedValue(0);
  const ox = useSharedValue(0); // canvas offset
  const oy = useSharedValue(0);
  const sc = useSharedValue(0); // canvas scale (0 = not laid out yet)
  const vw = useSharedValue(0);
  const vh = useSharedValue(0);
  const minSc = useSharedValue(1);
  const maxSc = useSharedValue(3);
  const down = useSharedValue(0);
  const pinching = useSharedValue(0);
  const s0 = useSharedValue(1);
  const ox0 = useSharedValue(0);
  const oy0 = useSharedValue(0);
  const f0x = useSharedValue(0);
  const f0y = useSharedValue(0);
  const brushing = useSharedValue(0);
  const lastBx = useSharedValue(0);
  const lastBy = useSharedValue(0);
  const flat = useSharedValue<FlatZone[]>([]);

  const zonesRef = useRef(zones);
  zonesRef.current = zones;
  const reduce = useReduceMotion();
  /** W27-B: where the camera was before it pushed into a spot, so "back to the room" pulls back out to it */
  const camBack = useRef<{ s: number; x: number; y: number } | null>(null);
  const ZOOM_MS = 280;
  /** push the camera into a spot (280 ms) while its close-up print fades in over it */
  const openAt = (zoneId: string) => {
    const z = zonesRef.current.find((x) => x.id === zoneId);
    const s0 = sc.value;
    if (z && s0 && !reduce && vw.value > 0) {
      camBack.current = { s: s0, x: ox.value, y: oy.value };
      const c = zoneCentre(z.shape);
      const ns = Math.min(maxSc.value, s0 * 1.9);
      const nx = clampOffset(vw.value / 2 - c.x * CANVAS_W * ns, vw.value, CANVAS_W * ns);
      const ny = clampOffset(vh.value / 2 - c.y * CANVAS_H * ns, vh.value, CANVAS_H * ns);
      const ease = { duration: ZOOM_MS, easing: Easing.bezier(0.4, 0, 0.2, 1) };
      sc.value = withTiming(ns, ease);
      ox.value = withTiming(nx, ease);
      oy.value = withTiming(ny, ease);
    } else camBack.current = null;
    playSound('page');
    setSelectedDetail(null);
    setOpenZoneId(zoneId);
  };
  /** and back out to where the player stood */
  const closeZone = () => {
    const b = camBack.current;
    camBack.current = null;
    if (b && !reduce) {
      const ease = { duration: ZOOM_MS, easing: Easing.bezier(0.4, 0, 0.2, 1) };
      sc.value = withTiming(b.s, ease);
      ox.value = withTiming(b.x, ease);
      oy.value = withTiming(b.y, ease);
    }
    setOpenZoneId(null);
    setPending(null);
    setSelectedDetail(null);
  };
  // W29-T: Android back closes the close-up (or drops the pending cost card) before it leaves the room
  useBackClose(!!openZoneId || !!pending, () => { if (openZoneId) closeZone(); else setPending(null); });
  useEffect(() => { flat.value = zones.map((z) => flatten(z.id, z.shape)); }, [zones, flat]);
  useEffect(() => { brushing.value = tool === 'dust' && !openZoneId ? 1 : 0; }, [tool, openZoneId, brushing]);
  useEffect(() => { lastProgress.current = Date.now(); setIdleZone(null); setPending(null); setOpenZoneId(null); setChalk([]); setCuMisses({}); setRingsFor(new Set()); }, [locationId]);
  // W41-C1 (P1#16): a room entered while the canvas is already laid out (another room before it) is framed on its
  // own spots too, not left at the last room's camera
  const framedFor = useRef<string | null>(null);
  useEffect(() => {
    if (!vw.value || !sc.value || framedFor.current === locationId || !zones.length) return;
    const cover = Math.max(vw.value / CANVAS_W, vh.value / CANVAS_H);
    const f = openingFrame(view.case.tutorial ? [] : zones.map((z) => z.shape), { w: vw.value, h: vh.value }, minSc.value, cover);
    sc.value = f.s; ox.value = f.ox; oy.value = f.oy;
    framedFor.current = locationId;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationId, zones]);
  // W24: arriving from the board on a spot already examined opens its close-up straight away (it costs nothing).
  // Declared after the room reset above, which also runs on mount.
  useEffect(() => {
    if (!linkZone) return;
    const z = (scene?.zones ?? []).find((x) => x.id === linkZone.id);
    if (!z?.inspected) return;
    setSelectedDetail(null);
    setOpenZoneId(z.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkZone]);

  const onArea = (e: LayoutChangeEvent) => {
    const { x, y, width, height } = e.nativeEvent.layout;
    setArea({ x, y, w: width, h: height });
    vw.value = width;
    vh.value = height;
    const cover = Math.max(width / CANVAS_W, height / CANVAS_H);
    // zoomed all the way out the whole painted room fits — both edges, never further (PLAYTEST_V4 §2.8): on a
    // phone that is the width, on a wide window the height (the old width-only floor cropped the room there)
    minSc.value = Math.min(width / CANVAS_W, height / CANVAS_H);
    maxSc.value = cover * MAX_ZOOM;
    if (sc.value === 0) {
      // W17: the tutorial opens on the whole room, so the guard's desk and the bench are on screen without a pinch.
      // W41-C1 (P1#16): every room now opens framed on its spots (openingFrame), never with one off-screen
      const f = openingFrame(view.case.tutorial ? [] : zonesRef.current.map((z) => z.shape), { w: width, h: height }, minSc.value, cover);
      sc.value = f.s;
      ox.value = f.ox;
      oy.value = f.oy;
      tx.value = width / 2;
      ty.value = height / 2;
      framedFor.current = locationId;
    } else {
      sc.value = Math.min(maxSc.value, Math.max(sc.value, minSc.value));
      ox.value = clampOffset(ox.value, width, CANVAS_W * sc.value);
      oy.value = clampOffset(oy.value, height, CANVAS_H * sc.value);
    }
  };

  const canvasStyle = useAnimatedStyle(() => {
    const s = sc.value || 1;
    return {
      transform: [
        { translateX: ox.value - (CANVAS_W / 2) * (1 - s) },
        { translateY: oy.value - (CANVAS_H / 2) * (1 - s) },
        { scale: s },
      ],
    };
  });

  // Which zone the beam is on — computed on the UI thread, crosses to JS only when it changes.
  const setLitIndex = useCallback((i: number) => setLitId(i >= 0 ? zonesRef.current[i]?.id ?? null : null), []);
  useAnimatedReaction(
    () => {
      const s = sc.value;
      if (!s) return -1;
      const px = (tx.value - ox.value) / s / CANVAS_W;
      const py = (ty.value - oy.value) / s / CANVAS_H;
      return zoneUnderLight(flat.value, px, py, (BEAM * 0.45) / (s * CANVAS_W));
    },
    (i, prev) => { if (i !== prev) scheduleOnRN(setLitIndex, i); },
  );

  // Push the canvas when the finger nears an edge (works with a mouse too).
  // memoised: a new function each render would make Reanimated re-register the frame callback on every render
  const edgePush = useCallback(() => {
    'worklet';
    if (!down.value || pinching.value || !sc.value) return;
    let dx = 0;
    let dy = 0;
    if (fx.value < EDGE) dx = ((EDGE - fx.value) / EDGE) * 7;
    else if (fx.value > vw.value - EDGE) dx = -((fx.value - (vw.value - EDGE)) / EDGE) * 7;
    if (fy.value < EDGE) dy = ((EDGE - fy.value) / EDGE) * 7;
    else if (fy.value > vh.value - EDGE) dy = -((fy.value - (vh.value - EDGE)) / EDGE) * 7;
    if (dx) ox.value = clampOffset(ox.value + dx, vw.value, CANVAS_W * sc.value);
    if (dy) oy.value = clampOffset(oy.value + dy, vh.value, CANVAS_H * sc.value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useFrameCallback(edgePush);

  // ── JS-side handlers reached from worklets through stable trampolines
  const handlers = useRef({ tap: (_x: number, _y: number) => {}, brush: (_x: number, _y: number) => {}, brushEnd: () => {} });
  const callTap = useCallback((x: number, y: number) => handlers.current.tap(x, y), []);
  const callBrush = useCallback((x: number, y: number) => handlers.current.brush(x, y), []);
  const callBrushEnd = useCallback(() => handlers.current.brushEnd(), []);

  const pan = usePanGesture({
    minDistance: 0,
    maxPointers: 1,
    onBegin: (e) => {
      'worklet';
      const lift = e.pointerType === 0 ? TOUCH_LIFT : 0;
      down.value = 1;
      fx.value = e.x;
      fy.value = e.y;
      tx.value = e.x;
      ty.value = e.y - lift;
      lastBx.value = e.x;
      lastBy.value = e.y;
    },
    onUpdate: (e) => {
      'worklet';
      if (pinching.value) return;
      const lift = e.pointerType === 0 ? TOUCH_LIFT : 0;
      fx.value = e.x;
      fy.value = e.y;
      tx.value = e.x;
      ty.value = e.y - lift;
      if (brushing.value) {
        const dx = e.x - lastBx.value;
        const dy = e.y - lastBy.value;
        if (dx * dx + dy * dy > 64) {
          lastBx.value = e.x;
          lastBy.value = e.y;
          const s = sc.value || 1;
          scheduleOnRN(callBrush, ((tx.value - ox.value) / s / CANVAS_W) * UNITS_W, ((ty.value - oy.value) / s / CANVAS_H) * UNITS_H);
        }
      }
    },
    onFinalize: () => {
      'worklet';
      down.value = 0;
      if (brushing.value) scheduleOnRN(callBrushEnd);
    },
  });

  const pinch = usePinchGesture({
    onActivate: (e) => {
      'worklet';
      pinching.value = 1;
      s0.value = sc.value;
      ox0.value = ox.value;
      oy0.value = oy.value;
      f0x.value = e.focalX;
      f0y.value = e.focalY;
    },
    onUpdate: (e) => {
      'worklet';
      const s = Math.min(maxSc.value, Math.max(minSc.value, s0.value * e.scale));
      const k = s / (s0.value || 1);
      ox.value = clampOffset(e.focalX - (f0x.value - ox0.value) * k, vw.value, CANVAS_W * s);
      oy.value = clampOffset(e.focalY - (f0y.value - oy0.value) * k, vh.value, CANVAS_H * s);
      sc.value = s;
    },
    onFinalize: () => {
      'worklet';
      pinching.value = 0;
    },
  });

  const tap = useTapGesture({
    maxDistance: 14,
    onActivate: (e) => {
      'worklet';
      const lift = e.pointerType === 0 ? TOUCH_LIFT : 0;
      tx.value = e.x;
      ty.value = e.y - lift;
      scheduleOnRN(callTap, e.x, e.y - lift);
    },
  });

  const hover = useHoverGesture({
    onUpdate: (e) => {
      'worklet';
      if (down.value) return;
      tx.value = e.x;
      ty.value = e.y;
    },
  });

  const gesture = useSimultaneousGestures(pan, pinch, tap, hover);

  // ── helpers
  const toScene = (x: number, y: number) => {
    const s = sc.value || 1;
    return { x: (x - ox.value) / s / CANVAS_W, y: (y - oy.value) / s / CANVAS_H };
  };
  const toArea = (sx: number, sy: number) => ({ x: ox.value + sx * CANVAS_W * (sc.value || 1), y: oy.value + sy * CANVAS_H * (sc.value || 1) });
  // W38-S: the line under the plate is also spoken (a near miss, a probe that found nothing): it has no focus of its own
  const say = (text: string, tone: Msg['tone'] = 'info') => {
    setMsg({ text, tone, key: ++seq.current });
    try { AccessibilityInfo.announceForAccessibility(text); } catch { /* no reader */ }
  };
  const affordable = (m: number) => m <= clock.remainingToday;
  const notebookAt = { x: rootSize.w - 34, y: insets.top + 24 };

  useEffect(() => {
    if (!msg) return;
    const id = setTimeout(() => setMsg((m) => (m?.key === msg.key ? null : m)), msg.tone === 'warn' ? 3600 : 2800);
    return () => clearTimeout(id);
  }, [msg]);
  useEffect(() => {
    if (!spent) return;
    const id = setTimeout(() => setSpent(null), 1600);
    return () => clearTimeout(id);
  }, [spent]);

  const errorText = (r: ActFailure | null, fallback: SceneStringKey): string => {
    if (r?.error) return r.error;
    if (r?.reason) {
      const k = `scene.err.${r.reason}` as SceneStringKey;
      const v = tt(k);
      if (v && v !== k) return v;
    }
    return tt(fallback);
  };

  const applyEvent = (res: ActionResult, from: { x: number; y: number }, at?: { x: number; y: number }) => {
    const ev: V2Event = res.event;
    if (ev.cost > 0) setSpent({ m: ev.cost, key: ++seq.current });
    const nv = res.view;
    const fl: Flight[] = [];
    (ev.newFacts ?? []).forEach((id) => {
      const f = nv.notebook.facts.find((x) => x.id === id);
      fl.push({ key: ++seq.current, kind: 'fact', label: tt('scene.msg.newFact'), text: f?.text ?? id, from, to: notebookAt, delay: fl.length * 260 });
    });
    (ev.newEvidence ?? []).forEach((id) => {
      const e = nv.notebook.evidence.find((x) => x.id === id);
      fl.push({ key: ++seq.current, kind: 'evidence', label: e?.code ?? tt('scene.msg.newEvidence'), text: e?.name ?? id, from, to: notebookAt, delay: fl.length * 260, evidenceId: id, evidenceKind: e?.kind });
    });
    if (fl.length) {
      feel.light();
      // the case's very first find gets an ink stamp where it was found (wave 10, ui.md C3)
      if (!view.notebook.facts.some((f) => f.source.type === 'scene') && !firstStamped.has(view.sessionId)) {
        firstStamped.add(view.sessionId);
        setFirstFind({ key: ++seq.current, at: from });
        setTimeout(() => setFirstFind(null), 1600);
      } else {
        // W27-B: every other find gets its own short beat: a glint flares where it was found as the tag is tied on
        setGlint({ key: ++seq.current, at: from });
        setTimeout(() => setGlint(null), 700);
      }
      setFlights((all) => [...all, ...fl]);
      const keys = new Set(fl.map((f) => f.key));
      setTimeout(() => setFlights((all) => all.filter((f) => !keys.has(f.key))), 1800 + fl.length * 260);
    }
    const discovered = fl.length > 0 || (ev.kind === 'inspect' && ev.outcome !== 'already') || (ev.kind === 'probe' && ev.outcome === 'hit');
    if (discovered) { lastProgress.current = Date.now(); setIdleZone(null); }
    if (ev.kind === 'inspect' && ev.zoneId) openAt(ev.zoneId);
    if (ev.kind === 'probe') {
      if (ev.outcome === 'hit' && ev.zoneId) {
        say(tt('scene.msg.hit'), 'good');
        feel.medium();
        const z = ev.zoneId;
        setTimeout(() => openAt(z), 700);
      } else {
        // W37-B (B4): a miss leaves its chalk ring; a near miss says so and blooms warm where it was tried
        const near = ev.outcome === 'near';
        say(ev.message ?? tt(near ? 'scene.msg.near' : 'scene.msg.nothing'), near ? 'good' : 'info');
        if (near) feel.light();
        if (at) setChalk((all) => [...all.slice(-23), { key: ++seq.current, x: at.x, y: at.y, near }]);
      }
    }
    // W17: a line read in the close-up that holds nothing says so (free)
    if (ev.kind === 'collect' && !fl.length && ev.message) say(ev.message);
    if (ev.kind === 'detail') {
      setSelectedDetail(ev.detailId ?? null);
      if (ev.outcome === 'already') say(tt('scene.msg.alreadyFound'));
      // wave 10: a tap that hit nothing (free for the first few per spot, then it costs the tool's minutes)
      if (ev.outcome === 'miss') {
        feel.light(); say(ev.message ?? tt('scene.msg.miss'));
        // W37-B (B4): the empty tap stays chalked on the print; two of them bring the Guided rings out
        const z = ev.zoneId ?? openZoneId;
        if (z && at) setCuMisses((m) => ({ ...m, [z]: [...(m[z] ?? []).slice(-11), at] }));
        if (z && (cuMisses[z]?.length ?? 0) + 1 >= RINGS_AFTER_MISSES) setRingsFor((cur) => (cur.has(z) ? cur : new Set(cur).add(z)));
      }
      else setTapAt(null);
    }
  };

  const run = async (path: string, body: unknown, from: { x: number; y: number }, fallback: SceneStringKey = 'scene.err.generic', at?: { x: number; y: number }) => {
    if (busy) return;
    setBusy(true);
    let res: ActionResult | ActFailure | null = null;
    try { res = await act(path, body); } catch { res = null; }
    setBusy(false);
    if (isFailure(res)) {
      feel.warning();
      say(errorText(res, fallback), 'warn');
      return;
    }
    setLocal(res.view);
    applyEvent(res, from, at);
  };

  const rootPoint = (p: { x: number; y: number }) => ({ x: area.x + p.x, y: area.y + p.y });

  // ── main-scene taps
  handlers.current.tap = (x, y) => {
    if (busy || openZoneId) return;
    const p = toScene(x, y);
    const i = zoneUnderLight(flat.value, p.x, p.y, (BEAM * 0.45) / ((sc.value || 1) * CANVAS_W));
    const z = i >= 0 ? zonesRef.current[i] : undefined;
    // a second tap on what is already waiting commits it
    if (pending && pending.kind === 'inspect' && z && pending.zoneId === z.id) { commit('primary'); return; }
    if (z?.inspected) { setPending(null); openAt(z.id); feel.select(); return; }
    if (!canAct) { say(errorText(null, here ? 'scene.err.phase' : 'scene.err.not_here'), 'warn'); return; }
    const zoneOffer = z ? { id: z.id, label: z.label, cost: costs.closeUp } : undefined;
    if (tool === 'uv') {
      setPending({ kind: 'probe', tool: 'uv', sx: p.x, sy: p.y, miss: costs.tool, hit: costs.tool + costs.closeUp, label: z?.label ?? tt('scene.target.here'), zone: zoneOffer });
      feel.select();
      return;
    }
    if (z) {
      setPending({ kind: 'inspect', zoneId: z.id, label: z.label, cost: costs.closeUp, sx: p.x, sy: p.y });
      feel.select();
      return;
    }
    setPending(null);
    say(tt(tool === 'camera' ? 'scene.msg.cameraMain' : tool === 'dust' ? 'scene.hint.dust' : 'scene.msg.nothing'));
  };

  handlers.current.brush = (x, y) => dust.current?.add(x, y);
  handlers.current.brushEnd = () => {
    const s = dust.current?.end() ?? [];
    if (s.length < 4 || openZoneId) return;
    let len = 0;
    let cx = 0;
    let cy = 0;
    for (let k = 0; k < s.length; k += 2) {
      cx += s[k];
      cy += s[k + 1];
      if (k >= 2) len += Math.hypot(s[k] - s[k - 2], s[k + 1] - s[k - 1]);
    }
    const n = s.length / 2;
    if (len < MIN_STROKE) { say(tt('scene.msg.brushMore')); return; }
    if (!canAct) { say(errorText(null, here ? 'scene.err.phase' : 'scene.err.not_here'), 'warn'); return; }
    setPending({ kind: 'probe', tool: 'dust', sx: cx / n / UNITS_W, sy: cy / n / UNITS_H, miss: costs.tool, hit: costs.tool + costs.closeUp, label: tt('scene.target.powder') });
    feel.select();
  };

  const commit = (which: 'primary' | 'secondary') => {
    const p = pending;
    if (!p || busy) return;
    if (p.kind === 'inspect') {
      if (!affordable(p.cost)) { feel.warning(); say(tt('scene.msg.noTime'), 'warn'); return; }
      setPending(null);
      void run('/inspect', { zoneId: p.zoneId }, rootPoint(toArea(p.sx, p.sy)));
      return;
    }
    if (p.kind === 'probe') {
      if (which === 'secondary' && p.zone) {
        if (!affordable(p.zone.cost)) { feel.warning(); say(tt('scene.msg.noTime'), 'warn'); return; }
        setPending(null);
        void run('/inspect', { zoneId: p.zone.id }, rootPoint(toArea(p.sx, p.sy)));
        return;
      }
      if (!affordable(p.hit)) { feel.warning(); say(tt('scene.msg.noTime'), 'warn'); return; }
      setPending(null);
      const x = Math.min(1, Math.max(0, p.sx));
      const y = Math.min(1, Math.max(0, p.sy));
      void run('/probe', { locationId, tool: p.tool, x, y }, rootPoint(toArea(p.sx, p.sy)), undefined, { x, y });
      return;
    }
    if (!affordable(p.cost)) { feel.warning(); say(tt('scene.msg.noTime'), 'warn'); return; }
    setPending(null);
    if (p.kind === 'tap') { void run('/detail', { zoneId: p.zoneId, x: p.x, y: p.y, tool: p.tool }, { x: rootSize.w / 2, y: area.y + area.h * 0.4 }, undefined, { x: p.x, y: p.y }); return; }
    void run('/detail', { zoneId: p.zoneId, detailId: p.detailId, tool: p.tool }, { x: rootSize.w / 2, y: area.y + area.h * 0.4 });
  };

  // ── tap-to-find (wave 10): a tap anywhere on the close-up; the server hit-tests it
  useEffect(() => { setTapAt(null); }, [openZoneId]);
  const onTap = (x: number, y: number) => {
    if (!openZone || busy) return;
    if (!canAct) { say(errorText(null, here ? 'scene.err.phase' : 'scene.err.not_here'), 'warn'); return; }
    setTapAt({ x, y });
    if (tool === 'uv' || tool === 'dust' || tool === 'camera') {
      // a tool tap always costs the tool: confirm it first, like any priced move
      setPending({ kind: 'tap', zoneId: openZone.id, x, y, tool, cost: costs.tool, label: tt('scene.closeup.tapHere') });
      feel.select();
      return;
    }
    setPending(null);
    void run('/detail', { zoneId: openZone.id, x, y }, { x: rootSize.w / 2, y: area.y + area.h * 0.4 }, undefined, { x, y });
  };

  // W37-B (B4, S-1): in Guided the close-up opens bare, like a photograph; its detail rings come out after a while
  // without a find (the idle-glow setting) or after two empty taps. Once out they stay out for this visit.
  const ringsOut = !!openZoneId && ringsFor.has(openZoneId);
  useEffect(() => {
    if (!openZoneId || detective || ringsOut || !idleAssist) return;
    const z = openZoneId;
    const h = setTimeout(() => setRingsFor((cur) => (cur.has(z) ? cur : new Set(cur).add(z))), RINGS_IDLE_MS);
    return () => clearTimeout(h);
  }, [openZoneId, detective, ringsOut, idleAssist, lastFindKey(view, openZoneId)]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── close-up details
  const openZone = openZoneId ? zones.find((z) => z.id === openZoneId) : undefined;
  // W17: documents found at the open spot, readable (and notable) right in the close-up
  const openDocs = (openZone?.closeUp?.documents ?? [])
    .map((id) => view.notebook.evidence.find((e) => e.id === id))
    .filter((e): e is EvidenceV2View => !!e && !!e.body?.length && !e.private);
  const [docKey, setDocKey] = useState<string | null>(null);
  const onCollect = async (doc: EvidenceV2View, seg: Segment) => {
    if (!seg.key || seg.collected || busy) return;
    setDocKey(seg.key);
    await run('/collect', { evidenceId: doc.id, key: seg.key }, { x: rootSize.w / 2, y: rootSize.h * 0.6 });
    setDocKey(null);
  };
  const onDetail = (d: DetailView) => {
    if (!openZone || busy) return;
    const from = { x: rootSize.w / 2, y: area.y + area.h * 0.4 };
    if (d.found) { setSelectedDetail(d.id); setPending(null); return; }
    if (!canAct) { say(errorText(null, here ? 'scene.err.phase' : 'scene.err.not_here'), 'warn'); return; }
    if (!d.tool) { setPending(null); void run('/detail', { zoneId: openZone.id, detailId: d.id, tool }, from); return; }
    if (d.tool === tool) {
      if (pending?.kind === 'detail' && pending.detailId === d.id) { commit('primary'); return; }
      setPending({ kind: 'detail', zoneId: openZone.id, detailId: d.id, tool: d.tool, cost: costs.tool, label: tt('scene.closeup.something') });
      feel.select();
      return;
    }
    // wrong tool: nothing is spent; say which tool would show it (a newcomer should not have to guess)
    setPending(null);
    say(tt(d.tool === 'dust' ? 'scene.err.needs_dust' : d.tool === 'uv' ? 'scene.err.needs_uv' : 'scene.err.needs_tool'), 'warn');
    feel.warning();
  };

  // W24-P (PLAYTEST_V12 #4): the tutorial's rail is the torch alone; in a real case a tool never picked up wears a
  // "new" mark until it is, so UV, powder and the camera are met one at a time
  const coached = usePrefs((p) => p.coached);
  const rail = useMemo(() => railTools(!!view.case.tutorial, coached), [view.case.tutorial, coached]);
  const chooseTool = (k: SceneTool) => {
    if (k === tool) return;
    if (k !== 'torch') usePrefs.getState().markCoached(toolCoachKey(k));
    feel.select();
    // the lamp warming up, the torch clicking back on, or a plain tool picked up (handoff L)
    playSound(k === 'uv' ? 'uv_on' : k === 'torch' ? 'torch_on' : 'tool');
    setTool(k);
    setPending(null);
  };

  const zoomBy = (f: number) => {
    const s = sc.value;
    if (!s) return; // not laid out yet
    const ns = Math.min(maxSc.value, Math.max(minSc.value, s * f));
    const cx = vw.value / 2;
    const cy = vh.value / 2;
    const k = ns / s;
    const nox = clampOffset(cx - (cx - ox.value) * k, vw.value, CANVAS_W * ns);
    const noy = clampOffset(cy - (cy - oy.value) * k, vh.value, CANVAS_H * ns);
    // set directly: the three values must stay in step for the clamp, and the step itself reads as a lens change
    sc.value = ns;
    ox.value = nox;
    oy.value = noy;
  };

  // ── idle assist: a faint shimmer near the closest unexamined zone — sooner in the case's very first scene
  const sceneRef = useRef(scene);
  sceneRef.current = scene;
  const firstScene = !view.scenes.some((sc) => sc.zones.some((z) => z.inspected));
  const idleMs = useRef(IDLE_MS);
  idleMs.current = firstScene ? IDLE_FIRST_MS : IDLE_MS;
  useEffect(() => {
    if (!idleAssist) { setIdleZone(null); return; }
    const id = setInterval(() => {
      if (Date.now() - lastProgress.current < idleMs.current) return;
      const left = (sceneRef.current?.zones ?? []).filter((z) => z.reveal === 'visible' && !z.inspected);
      if (!left.length) { setIdleZone(null); return; }
      const p = toScene(tx.value, ty.value);
      let best = left[0];
      let bd = Infinity;
      for (const z of left) {
        const c = zoneCentre(z.shape);
        const d = Math.hypot(c.x - p.x, (c.y - p.y) * (UNITS_H / UNITS_W));
        if (d < bd) { bd = d; best = z; }
      }
      setIdleZone((cur) => cur ?? best.id);
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idleAssist]);
  const idle = idleZone ? zones.find((z) => z.id === idleZone && !z.inspected) : undefined;

  // ── the cost line: always says what the next action costs
  const costLine = (() => {
    const tool10 = duration(tt, costs.tool);
    if (pending) {
      if (pending.kind === 'inspect') return `${tt('scene.cost.closeUp')} · ${duration(tt, pending.cost)}`;
      if (pending.kind === 'probe') return fmt(tt('scene.cost.probe'), { a: duration(tt, pending.miss), b: duration(tt, pending.hit) });
      return `${tt('scene.cost.tool')} · ${duration(tt, pending.cost)}`;
    }
    if (openZone) return tool === 'torch' ? tt('scene.cost.look') : `${tt('scene.cost.tool')} · ${tool10}`;
    if (tool === 'uv' || tool === 'dust') return fmt(tt('scene.cost.probe'), { a: tool10, b: duration(tt, costs.tool + costs.closeUp) });
    const lit = zones.find((z) => z.id === litId);
    if (lit?.inspected) return tt('scene.cost.reopen');
    return `${tt('scene.cost.closeUp')} · ${duration(tt, costs.closeUp)}`;
  })();
  // two possible moves (search under UV / just examine): words on one line, both buttons on the next
  const twoMoves = pending?.kind === 'probe' && !!pending.zone;
  const pendingCost = pending ? (pending.kind === 'probe' ? pending.hit : pending.cost) : 0;
  const short = pending ? !affordable(pendingCost) : false;
  const hint = openZone ? null : tt(`scene.hint.${tool}` as SceneStringKey);
  const accent = toolAccent(tool);
  const markId = pending?.kind === 'inspect' ? pending.zoneId : pending?.kind === 'probe' && pending.zone ? pending.zone.id : litId;
  const torchSize = 2 * Math.ceil(Math.hypot(area.w, area.h)) + 8;

  const primaryLabel = !pending ? '' : pending.kind === 'inspect' ? tt('scene.do.examine') : pending.kind === 'probe'
    ? tt(pending.tool === 'uv' ? 'scene.do.uv' : 'scene.do.dust')
    : pending.tool === 'camera' ? tt('scene.do.photo') : fmt(tt('scene.do.detailTool'), { tool: tt(`scene.toolIn.${pending.tool}` as SceneStringKey) });

  if (!scene) {
    return (
      <View style={[st.root, st.center, { paddingTop: insets.top }]}>
        <Text style={st.empty}>{tt('scene.empty')}</Text>
        <Pressable onPress={onExit} style={st.secondaryBtn} accessibilityRole="button"><Text style={st.secondaryText}>{tt('scene.exit')}</Text></Pressable>
      </View>
    );
  }

  return (
    <View style={st.root} onLayout={(e) => setRootSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })} testID="scene-root">
      {/* top: way out, place, clock, notebook — toasts land under it, over the room (wave 8: they used to cover the
          clock and the notebook count they were talking about) */}
      <ToastGuard edge="top">
      <View style={[st.top, { paddingTop: insets.top + 6 }]}>
        <Pressable onPress={onExit} hitSlop={10} style={st.exit} accessibilityRole="button" accessibilityLabel={tt('scene.exit')} testID="scene-exit">
          <ExitIcon />
          <Text style={st.exitText}>{tt('scene.exitShort')}</Text>
        </Pressable>
        <View style={{ flex: 1, minWidth: 0 }}>
          {/* one line for when, one for where (never truncated by the clock), one for what is left to find */}
          <Text style={st.eyebrow} numberOfLines={1}>{fmt(tt('scene.day'), { d: clock.day, n: clock.days })} · {clock.timeLabel}</Text>
          <Text style={st.place} numberOfLines={2}>{scene.name}</Text>
          <View style={st.subRow}>
            <Text style={[st.eyebrow, { color: spotsLeft ? color.amber : color.textFaint, flexShrink: 1 }]} numberOfLines={1} testID="scene-spots">
              {detective ? '' : spotsLeft === 0 ? tt('scene.spotsDone') : spotsLeft === 1 ? tt('scene.spotsLeft1') : fmt(tt('scene.spotsLeft'), { n: spotsLeft })}
            </Text>
            <Text style={[st.clockLeft, clock.remainingToday < costs.closeUp && { color: color.burgundyBright }]} numberOfLines={1} testID="scene-clock">
              {fmt(tt('scene.leftShort'), { t: duration(tt, clock.remainingToday) })}
            </Text>
          </View>
        </View>
        <View style={st.book} accessibilityLabel={tt('scene.notebook')} testID="scene-notebook">
          <Svg width={18} height={18} viewBox="0 0 24 24">
            <Path d="M5 4h14v11l-5 5H5z" stroke={color.textDim} strokeWidth={1.5} fill="none" />
            <Path d="M14 20v-5h5M8.5 9h7M8.5 12.5h4" stroke={color.textDim} strokeWidth={1.5} fill="none" />
          </Svg>
          {/* W18-J: the count ticks as the found card arrives (FlyChip lands ~1.3 s after the find) */}
          <TickCount value={view.notebook.facts.length} delay={1300} style={st.bookCount} onTick={feel.light} testID="scene-notebook-count" />
        </View>
        {/* W39-A: the minutes just spent hang under the notebook count instead of taking room in the row (at 1.35x they
            pushed the clock and the time left into "0…" / "7 h 25 min l…" while they showed) */}
        {spent ? (
          <Animated.Text key={spent.key} entering={FadeInDown.duration(200)} style={[st.spent, st.spentFloat]} testID="scene-spent">
            {fmt(tt('scene.spent'), { m: spent.m })}
          </Animated.Text>
        ) : null}
      </View>
      </ToastGuard>

      {/* the dark room */}
      <View style={st.area} onLayout={onArea}>
        <GestureDetector gesture={gesture}>
          <View style={StyleSheet.absoluteFill} collapsable={false} testID="scene-canvas">
            <Animated.View style={[st.canvas, canvasStyle]}>
              {plate ? (
                // the painted room (ART_BIBLE §7): drawn to the full canvas, zone x/y are fractions of the image
                <Image source={plate.base.src} style={st.plate} resizeMode="stretch" accessibilityLabel={altOf(plate.base, view.locale)} />
              ) : (
                // W20-A: a room without a painting is drawn as its measured floor plan (zones sit on their objects)
                <View style={st.plate} accessibilityLabel={scene.name}><PlanPlate scene={scene} width={CANVAS_W} height={CANVAS_H} /></View>
              )}
              {tool === 'uv' && !plate ? <View style={StyleSheet.absoluteFill} pointerEvents="none"><UvTraces plan={scene.plan} zones={zones} seedKey={locationId} /></View> : null}
              <View style={StyleSheet.absoluteFill} pointerEvents="none"><DustCanvas ref={dust} zones={zones} /></View>
              <View style={StyleSheet.absoluteFill} pointerEvents="none"><ZoneMarks zones={zones} litId={openZone ? null : markId} tool={tool} /></View>
            </Animated.View>
            {tool === 'uv' && plate && area.w > 0 ? <UvWindow plate={plate} zones={zones} tx={tx} ty={ty} ox={ox} oy={oy} sc={sc} /> : null}
            {area.w > 0 ? <Torch x={tx} y={ty} size={torchSize} tool={tool} ambient drawn={!plate} /> : null}
            <Animated.View style={[st.canvas, canvasStyle]} pointerEvents="none">
              {idle && !openZone ? (() => { const c = zoneCentre(idle.shape); return <Shimmer x={c.x * CANVAS_W} y={c.y * CANVAS_H} />; })() : null}
              {chalk.map((c, i) => <ChalkRing key={c.key} x={c.x * CANVAS_W} y={c.y * CANVAS_H} near={c.near} fresh={i === chalk.length - 1} />)}
              {pending && (pending.kind === 'inspect' || pending.kind === 'probe') && !openZone ? <Reticle x={pending.sx * CANVAS_W} y={pending.sy * CANVAS_H} tint={accent} /> : null}
            </Animated.View>
            {litId && !openZone ? <View testID={`lit-${litId}`} style={st.probe} pointerEvents="none" /> : null}
          </View>
        </GestureDetector>

        {!openZone ? (
          <View style={st.zoom} pointerEvents="box-none">
            <Pressable onPress={() => { playSound('knob'); zoomBy(1.35); }} style={({ pressed }) => [st.zoomBtn, pressed && { transform: [{ rotate: '30deg' }] }]} accessibilityRole="button" accessibilityLabel={tt('scene.zoomIn')} testID="zoom-in"><Knob /><Text style={st.zoomText}>+</Text></Pressable>
            <Pressable onPress={() => { playSound('knob'); zoomBy(1 / 1.35); }} style={({ pressed }) => [st.zoomBtn, pressed && { transform: [{ rotate: '-30deg' }] }]} accessibilityRole="button" accessibilityLabel={tt('scene.zoomOut')} testID="zoom-out"><Knob /><Text style={st.zoomText}>−</Text></Pressable>
          </View>
        ) : null}

        {clock.dayOver || !canAct ? (
          <View style={st.banner} pointerEvents="none" testID="scene-banner">
            <Text style={st.bannerText}>{view.phase !== 'investigating' ? tt('scene.err.phase') : !here ? tt('scene.err.not_here') : tt(view.mode === 'coop' && !view.room?.isHost ? 'scene.msg.dayOverTeam' : 'scene.msg.dayOver')}</Text>
          </View>
        ) : null}

        {openZone ? (
          <CloseUp
            enterDelay={reduce ? 0 : 120}
            zone={openZone}
            scene={scene}
            caseNumber={view.case.caseNumber}
            tool={tool}
            tt={tt}
            width={area.w}
            selectedDetail={selectedDetail}
            pendingDetail={pending?.kind === 'detail' ? pending.detailId : null}
            onDetail={onDetail}
            bare={detective || !ringsOut}
            misses={cuMisses[openZone.id]}
            onTap={onTap}
            tapAt={tapAt}
            docs={openDocs}
            onCollect={canAct ? onCollect : undefined}
            busyKey={docKey}
          />
        ) : null}
      </View>

      {/* bottom: message, next action and its cost, tools */}
      <View style={[st.bottom, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        <View style={st.msgRow}>
          {msg ? (
            <Animated.Text key={msg.key} entering={FadeIn.duration(160)} style={[st.msg, msg.tone === 'warn' && { color: color.burgundyBright }, msg.tone === 'good' && { color: color.greenBright }]} testID="scene-msg">
              {msg.text}
            </Animated.Text>
          ) : hint ? <Text style={st.hint} numberOfLines={2}>{hint}</Text> : null}
        </View>
        {pending ? (
          // the move waiting for a yes: a paper chit slid up from the desk, its cost typed on it
          <Animated.View key={`chit-${pending.kind}-${'zoneId' in pending ? pending.zoneId : ''}`} entering={reduce ? FadeIn.duration(120) : FadeInDown.duration(220)} style={st.chitWrap}>
            <Textured name="paper" opacity={0.6} tint="#E7E0CE" style={[st.chit, twoMoves && st.barStacked]}>
              <View testID="scene-bar" style={twoMoves ? undefined : { flex: 1, minWidth: 0 }}>
                <Text style={st.chitLabel} numberOfLines={2}>{pending.label}</Text>
                <Text style={[st.chitCost, short && { color: color.stamp }]} numberOfLines={3} testID="scene-cost">{costLine}</Text>
              </View>
              <View style={[st.barActions, twoMoves && { justifyContent: 'flex-end' }]}>
                <Pressable onPress={() => setPending(null)} style={st.cancel} accessibilityRole="button" accessibilityLabel={tt('scene.do.cancel')} testID="pending-cancel">
                  <Text style={st.cancelText}>×</Text>
                </Pressable>
                {pending.kind === 'probe' && pending.zone ? (
                  <Pressable onPress={() => commit('secondary')} disabled={busy} style={[st.btn, st.chitGhost]} accessibilityRole="button" testID="pending-secondary">
                    <Text style={st.chitGhostText}>{tt('scene.do.examine')}</Text>
                  </Pressable>
                ) : null}
                <Pressable onPress={() => commit('primary')} disabled={busy} style={[st.btn, st.chitGo, { opacity: busy ? 0.5 : short ? 0.6 : 1 }]} accessibilityRole="button" testID="pending-primary">
                  <Text style={st.chitGoText}>{primaryLabel}</Text>
                </Pressable>
              </View>
            </Textured>
          </Animated.View>
        ) : (
          <View style={st.bar} testID="scene-bar">
            {/* what the next move costs: a tag tied to the tool in hand */}
            <View style={st.tagRow}>
              <Svg width={22} height={14} viewBox="0 0 22 14"><Path d="M0 2 C 8 2, 10 12, 22 7" stroke="#CFC2A0" strokeWidth={1.1} fill="none" /></Svg>
              <View style={st.costTag}>
                <View style={st.eyelet} />
                <Text style={[st.barCost, short && { color: color.stamp }]} numberOfLines={2} testID="scene-cost">{costLine}</Text>
              </View>
            </View>
            {openZone ? (
              // the one way back to the room, in thumb reach (the close-up card no longer repeats it)
              <Pressable onPress={closeZone} style={[st.btn, st.btnGhost]} accessibilityRole="button" testID="bar-back">
                <Text style={st.btnGhostText}>{tt('scene.closeup.back')}</Text>
              </Pressable>
            ) : null}
          </View>
        )}
        <ToolRail tool={tool} tools={rail} onChange={chooseTool} tt={tt} disabled={busy} />
      </View>

      {firstFind ? <FirstFlare key={`flare-${firstFind.key}`} at={firstFind.at} /> : null}
      {glint ? <Glint key={`glint-${glint.key}`} at={glint.at} /> : null}
      {flights.map((f) => <FlyChip key={f.key} f={f} />)}
      {firstFind ? (
        <View pointerEvents="none" style={{ position: 'absolute', left: firstFind.at.x - 90, top: firstFind.at.y - 70, width: 180, alignItems: 'center' }}>
          <InkStamp key={firstFind.key} label={tt('w10.find.first' as SceneStringKey)} tint={color.amber} size={20} rotate={-8} testID="scene-first-find" />
        </View>
      ) : null}
    </View>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#070708', overflow: 'hidden' },
  center: { alignItems: 'center', justifyContent: 'center', gap: 16 },
  empty: { fontFamily: font.serifItalic, fontSize: 17, color: color.textDim },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingBottom: 8, backgroundColor: '#0B0C0D', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.borderSoft, zIndex: 2 },
  exit: { flexDirection: 'row', alignItems: 'center', gap: 2, minHeight: 44, paddingRight: 4 },
  exitText: { fontFamily: font.sansMedium, fontSize: 13, color: color.textDim },
  eyebrow: { fontFamily: font.mono, fontSize: 10, letterSpacing: 1.2, color: color.textFaint, textTransform: 'uppercase' },
  place: { fontFamily: font.serif, fontSize: 17, lineHeight: 21, color: color.text },
  clock: { alignItems: 'flex-end', minWidth: 76 },
  clockLeft: { fontFamily: font.monoMedium, fontSize: 11, color: color.textDim },
  // wraps instead of cutting both halves at 320 pt ("2 YER KALD…" / "3 sa 5 dk kal…")
  subRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 8, marginTop: 1 },
  spent: { fontFamily: font.monoMedium, fontSize: 12, color: color.amber },
  spentFloat: { position: 'absolute', right: 14, bottom: -12 },
  book: { flexDirection: 'row', alignItems: 'center', gap: 3, borderWidth: 1, borderColor: color.border, borderRadius: 4, paddingHorizontal: 8, minHeight: 36 },
  bookCount: { fontFamily: font.monoMedium, fontSize: 12, color: color.text },
  area: { flex: 1, overflow: 'hidden', backgroundColor: '#050506' },
  canvas: { position: 'absolute', left: 0, top: 0, width: CANVAS_W, height: CANVAS_H },
  plate: { position: 'absolute', left: 0, top: 0, width: CANVAS_W, height: CANVAS_H },
  uvWin: { position: 'absolute', left: 0, top: 0, overflow: 'hidden' },
  probe: { position: 'absolute', width: 1, height: 1, opacity: 0 },
  zoom: { position: 'absolute', right: 10, top: 10, gap: 10 },
  zoomBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  zoomText: { fontFamily: font.monoMedium, fontSize: 19, lineHeight: 21, color: '#3A2A12', marginTop: -1 },
  banner: { position: 'absolute', left: 12, right: 56, top: 10, backgroundColor: 'rgba(58,30,33,0.92)', borderLeftWidth: 2, borderLeftColor: color.burgundyBright, paddingHorizontal: 10, paddingVertical: 8 },
  bannerText: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.text },
  bottom: { backgroundColor: '#0E0B09', borderTopWidth: 1, borderTopColor: '#2A2118', paddingTop: 6 },
  msgRow: { minHeight: 34, justifyContent: 'center', paddingHorizontal: 14 },
  msg: { fontFamily: font.serifItalic, fontSize: 15, lineHeight: 19, color: color.text },
  hint: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: color.textFaint },
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginHorizontal: 8, minHeight: 46 },
  tagRow: { flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  costTag: {
    flexDirection: 'row', alignItems: 'center', gap: 7, flexShrink: 1, backgroundColor: '#D9C79F', paddingLeft: 7, paddingRight: 10, paddingVertical: 5,
    borderTopLeftRadius: 9, borderBottomLeftRadius: 9, borderTopRightRadius: 2, borderBottomRightRadius: 2, transform: [{ rotate: '-1.5deg' }],
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }, elevation: 2
  },
  eyelet: { width: 7, height: 7, borderRadius: 4, borderWidth: 1.3, borderColor: '#9C8A60', backgroundColor: '#0B0C0D' },
  barLabel: { fontFamily: font.sansMedium, fontSize: 13, color: color.text },
  barCost: { fontFamily: font.mono, fontSize: 11.5, lineHeight: 15, color: color.ink, flexShrink: 1 },
  chitWrap: { marginHorizontal: 10, shadowColor: '#000', shadowOpacity: 0.55, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, transform: [{ rotate: '-0.4deg' }] },
  chit: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 52, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 2 },
  chitLabel: { fontFamily: font.serifBold, fontSize: 15, lineHeight: 19, color: color.ink },
  chitCost: { fontFamily: font.mono, fontSize: 11.5, lineHeight: 15, color: color.inkDim, marginTop: 1 },
  chitGo: { backgroundColor: '#7E3237', borderColor: '#5A2328' },
  chitGoText: { fontFamily: font.sansBold, fontSize: 13, color: '#F4EBDD' },
  chitGhost: { borderColor: 'rgba(30,29,27,0.6)' },
  chitGhostText: { fontFamily: font.sansMedium, fontSize: 13, color: color.ink },
  barActions: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  barStacked: { flexDirection: 'column', alignItems: 'stretch', gap: 6 },
  // W40-A: 44 wide on the web too (it was 36 + 8 hit slop); the negative margin keeps the × where it was
  cancel: { width: 44, height: 44, marginHorizontal: -4, alignItems: 'center', justifyContent: 'center' },
  cancelText: { fontFamily: font.sans, fontSize: 22, color: color.inkDim },
  btn: { borderWidth: 1, borderRadius: 3, paddingHorizontal: 12, minHeight: 44, justifyContent: 'center' },
  btnText: { fontFamily: font.sansBold, fontSize: 13 },
  btnGhost: { borderColor: color.border },
  btnGhostText: { fontFamily: font.sansMedium, fontSize: 13, color: color.textDim },
  secondaryBtn: { borderWidth: 1, borderColor: color.border, borderRadius: 4, paddingHorizontal: 14, paddingVertical: 9 },
  secondaryText: { fontFamily: font.sansMedium, fontSize: 14, color: color.text },
});
