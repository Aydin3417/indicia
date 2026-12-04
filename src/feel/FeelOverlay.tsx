// Full-screen moments the shell owns: the day turning (the clock runs on to the next morning), and the case's
// room tone (wave 4).
// Claim cracks and deduction stamps are drawn by the feature screens themselves.
// Wave 10 (ui.md C6): the day turn holds the toast queue while it is up (the "lab result ready" toast used to draw
// above the dimmed overlay, because the toast host sits above every screen), and the night passes over the day's
// own report illustration, from a dusk tint to a dawn tint.
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeOut, interpolate, useAnimatedStyle, useSharedValue, withDelay, withTiming, Easing } from 'react-native-reanimated';
import Svg, { Circle, Defs, Line, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';
import { usePathname } from 'expo-router';
import { useFeelCue } from './index';
import { useReduceMotion } from './juice';
import { useStageFree } from './stage';
import { caseArtKey, reportArt, type ArtImage } from '../art';
import { useDesk } from '../state/desk';
import { useToasts, type Toast } from '../state/toasts';
import { playSound, roomForPath, sound } from '../sound';
import { useT } from '../i18n';
import { color, font, space } from '../theme/tokens';

const VEIL_MS = 1900;

/** The case's sound host: the room tone follows the route (scene location, interview, finale), the daily report
 * opens with a page turn, and everything stops when the case screens unmount. */
function useCaseSound() {
  const path = usePathname();
  useEffect(() => { sound.start(); return () => sound.setRoom(null); }, []);
  useEffect(() => {
    sound.setRoom(roomForPath(path));
    if (/\/desk\/[^/]+\/report(?:$|[/?#])/.test(path)) playSound('page');
  }, [path]);
}

/**
 * While `on`, every toast that is up or arrives is taken off the screen and kept; when it ends they come back (fresh
 * timers, at most the newest two), so nothing the player should read is lost under the overlay.
 */
export function useHoldToasts(on: boolean) {
  useEffect(() => {
    if (!on) return;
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
  }, [on]);
}

export function FeelOverlay() {
  useCaseSound();
  const t = useT();
  const [day, setDay] = useState<{ from: number; to: number; last: boolean; seq: number; art?: ArtImage } | null>(null);

  useFeelCue('day', (cue) => {
    const report = cue.event?.report;
    const from = report?.day ?? 0;
    const view = useDesk.getState().view;
    const art = view ? reportArt(caseArtKey(view.case.id, view.scenes.map((sc) => sc.art)), from) : undefined;
    setDay({ from, to: from + 1, last: cue.event?.outcome === 'last_day', seq: cue.seq, art });
  });

  useEffect(() => {
    if (!day) return;
    const id = setTimeout(() => setDay(null), VEIL_MS);
    return () => clearTimeout(id);
  }, [day]);
  // W24-P: toasts also wait while a stamp or a broken claim is landing, then come in after it (the stage)
  const stageFree = useStageFree();
  useHoldToasts(!!day || !stageFree);

  if (!day) return null;
  return (
    <Animated.View key={day.seq} entering={FadeIn.duration(220)} exiting={FadeOut.duration(450)} style={s.veil} pointerEvents="none" testID="feel-day">
      <NightPass art={day.art} />
      <View style={s.center}>
        <NightClock />
        <Calendar from={day.from} to={day.to} last={day.last} />
        <Text style={s.eyebrow}>{t('feel.day.end', { d: day.from })}</Text>
        <Text style={s.title}>{day.last ? t('feel.day.last') : t('feel.day.next', { d: day.to })}</Text>
      </View>
    </Animated.View>
  );
}

/**
 * W27-B (day turn only): the night passes on the day's own picture. The lamp goes out (the warm light drains and the
 * room darkens), a cold blue wash runs across it from the right, then dawn warms it from the window side (left). One
 * 1.5 s timeline on the UI thread; reduce motion shows the dawn state at once.
 */
function NightPass({ art }: { art?: ArtImage }) {
  const reduce = useReduceMotion();
  const { width } = useWindowDimensions();
  const p = useSharedValue(reduce ? 1 : 0);
  useEffect(() => { if (!reduce) p.value = withDelay(100, withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.quad) })); }, [p, reduce]);
  const lamp = useAnimatedStyle(() => ({ opacity: interpolate(p.value, [0, 0.22], [1, 0], 'clamp') }));
  const dark = useAnimatedStyle(() => ({ opacity: interpolate(p.value, [0, 0.3, 0.6, 1], [0.25, 0.72, 0.72, 0.38], 'clamp') }));
  const cold = useAnimatedStyle(() => ({
    opacity: interpolate(p.value, [0.12, 0.3, 0.6, 0.85], [0, 0.75, 0.75, 0], 'clamp'),
    transform: [{ translateX: interpolate(p.value, [0.12, 0.5], [width, 0], 'clamp') }],
  }));
  const dawn = useAnimatedStyle(() => ({ opacity: interpolate(p.value, [0.6, 1], [0, 1], 'clamp') }));
  return (
    <View style={StyleSheet.absoluteFill}>
      {art ? <Image source={art.src} style={StyleSheet.absoluteFill} resizeMode="cover" /> : <View style={[StyleSheet.absoluteFill, { backgroundColor: '#15171A' }]} />}
      {/* the lamp's warm light, going out */}
      <Animated.View style={[StyleSheet.absoluteFill, lamp]}><Wash id="lamp" from="rgba(255,176,86,0.38)" to="rgba(255,176,86,0)" cx={0.62} cy={0.32} /></Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: '#07080B' }, dark]} />
      {/* the night itself: a cold wash running across from the right */}
      <Animated.View style={[StyleSheet.absoluteFill, cold]}>
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="cold" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor="#1C2A52" stopOpacity={0.15} />
              <Stop offset="0.35" stopColor="#1C2A52" stopOpacity={0.7} />
              <Stop offset="1" stopColor="#101A38" stopOpacity={0.8} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#cold)" />
        </Svg>
      </Animated.View>
      {/* dawn from the window side */}
      <Animated.View style={[StyleSheet.absoluteFill, dawn]}><Wash id="dawn" from="rgba(255,206,150,0.42)" to="rgba(255,206,150,0)" cx={0} cy={0.35} r={0.95} /></Animated.View>
    </View>
  );
}

/** A soft radial wash of one colour (lamp light, dawn), as an SVG gradient over the whole screen. */
function Wash({ id, from, to, cx, cy, r = 0.7 }: { id: string; from: string; to: string; cx: number; cy: number; r?: number }) {
  return (
    <Svg width="100%" height="100%" preserveAspectRatio="none">
      <Defs>
        <RadialGradient id={id} cx={cx} cy={cy} r={r} fx={cx} fy={cy}>
          <Stop offset="0" stopColor={from} />
          <Stop offset="1" stopColor={to} />
        </RadialGradient>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

/** The station clock: the hour hand sweeps the eight night hours while the minute hand spins round them, ~1.2 s. */
function NightClock() {
  const reduce = useReduceMotion();
  const turn = useSharedValue(reduce ? 1 : 0);
  useEffect(() => { if (!reduce) turn.value = withDelay(150, withTiming(1, { duration: 1250, easing: Easing.inOut(Easing.cubic) })); }, [turn, reduce]);
  // 16:00 → 08:00 next morning shown as 8 hours on the face: the hour hand from 4 to 12 (240°), the minute hand 8 turns
  const hour = useAnimatedStyle(() => ({ transform: [{ rotate: `${120 + turn.value * 240}deg` }] }));
  const minute = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value * 360 * 8}deg` }] }));
  const D = 112;
  return (
    <View style={[s.dial, { width: D, height: D, borderRadius: D / 2 }]}>
      <Svg width={D} height={D} style={StyleSheet.absoluteFill}>
        <Circle cx={D / 2} cy={D / 2} r={D / 2 - 3} fill="rgba(239,231,212,0.92)" stroke="#B8955A" strokeWidth={3} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          const r0 = D / 2 - (i % 3 === 0 ? 13 : 10);
          return <Line key={i} x1={D / 2 + Math.cos(a) * r0} y1={D / 2 + Math.sin(a) * r0} x2={D / 2 + Math.cos(a) * (D / 2 - 6)} y2={D / 2 + Math.sin(a) * (D / 2 - 6)} stroke="#2A251F" strokeWidth={i % 3 === 0 ? 2 : 1} />;
        })}
      </Svg>
      <Animated.View style={[s.handWrap, { width: D, height: D }, hour]}><View style={[s.hand, { height: D * 0.26, marginTop: D * 0.24, width: 3.5 }]} /></Animated.View>
      <Animated.View style={[s.handWrap, { width: D, height: D }, minute]}><View style={[s.hand, { height: D * 0.38, marginTop: D * 0.12, width: 2 }]} /></Animated.View>
      <View style={s.hub} />
    </View>
  );
}

/** The desk calendar: yesterday's page tears off and falls away, the new day's number is under it. */
function Calendar({ from, to, last }: { from: number; to: number; last: boolean }) {
  const reduce = useReduceMotion();
  const t = useT();
  const p = useSharedValue(reduce ? 1 : 0);
  useEffect(() => { if (!reduce) p.value = withDelay(950, withTiming(1, { duration: 520, easing: Easing.in(Easing.quad) })); }, [p, reduce]);
  const tear = useAnimatedStyle(() => ({
    opacity: 1 - p.value,
    transform: [{ translateY: p.value * 60 }, { translateX: p.value * 24 }, { rotate: `${p.value * 18}deg` }],
  }));
  const label = t('w27b.night.day');
  return (
    <View style={s.cal}>
      <View style={s.calRings}><View style={s.ring} /><View style={s.ring} /></View>
      <View style={s.page}>
        <Text style={s.pageHead}>{label}</Text>
        <Text style={s.pageNum}>{last ? '—' : to}</Text>
      </View>
      <Animated.View style={[s.page, s.pageTop, tear]}>
        <Text style={s.pageHead}>{label}</Text>
        <Text style={s.pageNum}>{from}</Text>
      </Animated.View>
    </View>
  );
}

const s = StyleSheet.create({
  veil: { ...StyleSheet.absoluteFill, backgroundColor: '#07080A', zIndex: 40 },
  center: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', gap: space.md },
  eyebrow: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.6, color: 'rgba(239,231,212,0.75)', textTransform: 'uppercase', marginTop: space.sm },
  title: { fontFamily: font.serif, fontSize: 30, color: '#F4EBDD', textShadowColor: 'rgba(0,0,0,0.8)', textShadowRadius: 8 },
  dial: { alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.7, shadowRadius: 14, shadowOffset: { width: 0, height: 6 } },
  handWrap: { position: 'absolute', alignItems: 'center' },
  hand: { backgroundColor: '#1E1B17', borderRadius: 2 },
  hub: { width: 8, height: 8, borderRadius: 4, backgroundColor: color.stamp },
  cal: { width: 74, height: 78, marginTop: space.sm },
  calRings: { position: 'absolute', top: -4, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-around', zIndex: 3 },
  ring: { width: 6, height: 12, borderRadius: 3, borderWidth: 1.5, borderColor: '#8E8676', backgroundColor: '#2A2622' },
  page: {
    position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: '#F1EBDC', borderRadius: 3, alignItems: 'center', overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 6, shadowOffset: { width: 0, height: 3 },
  },
  pageTop: { zIndex: 2 },
  pageHead: { alignSelf: 'stretch', textAlign: 'center', backgroundColor: color.stamp, color: '#F4EBDD', fontFamily: font.monoMedium, fontSize: 10, letterSpacing: 1.6, paddingVertical: 3, textTransform: 'uppercase' },
  pageNum: { fontFamily: font.serifBold, fontSize: 38, lineHeight: 50, color: color.ink },
});
