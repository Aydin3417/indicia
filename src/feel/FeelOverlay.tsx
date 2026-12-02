// Full-screen moments the shell owns: the day turning (the clock runs on to the next morning), and the case's
// room tone (wave 4).
// Claim cracks and deduction stamps are drawn by the feature screens themselves.
// Wave 10 (ui.md C6): the day turn holds the toast queue while it is up (the "lab result ready" toast used to draw
// above the dimmed overlay, because the toast host sits above every screen), and the night passes over the day's
// own report illustration, from a dusk tint to a dawn tint.
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, useAnimatedStyle, useSharedValue, withDelay, withTiming, Easing } from 'react-native-reanimated';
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
    <Animated.View key={day.seq} entering={FadeIn.duration(250)} exiting={FadeOut.duration(450)} style={s.veil} pointerEvents="none" testID="feel-day">
      {day.art ? <NightPass art={day.art} /> : null}
      <DialHand />
      <Text style={s.eyebrow}>{t('feel.day.end', { d: day.from })}</Text>
      <Text style={s.title}>{day.last ? t('feel.day.last') : t('feel.day.next', { d: day.to })}</Text>
    </Animated.View>
  );
}

/** The day's report picture behind the dial: a cold dusk wash that lifts to a pale dawn as the hand turns. */
function NightPass({ art }: { art: ArtImage }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  useEffect(() => { p.value = withDelay(150, withTiming(1, { duration: reduce ? 0 : 1400, easing: Easing.inOut(Easing.quad) })); }, [p, reduce]);
  const dusk = useAnimatedStyle(() => ({ opacity: 1 - p.value }));
  const dawn = useAnimatedStyle(() => ({ opacity: p.value }));
  return (
    <View style={StyleSheet.absoluteFill}>
      <Image source={art.src} style={[StyleSheet.absoluteFill, { opacity: 0.38 }]} resizeMode="cover" />
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(22,26,52,0.72)' }, dusk]} />
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(58,44,30,0.55)' }, dawn]} />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(8,9,10,0.35)' }]} />
    </View>
  );
}

/** A clock hand sweeping a full turn: the night passing. */
function DialHand() {
  const turn = useSharedValue(0);
  useEffect(() => { turn.value = withDelay(150, withTiming(1, { duration: 1300, easing: Easing.inOut(Easing.cubic) })); }, [turn]);
  const hand = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value * 360}deg` }] }));
  return (
    <View style={s.dial}>
      <Animated.View style={[s.handWrap, hand]}><View style={s.hand} /></Animated.View>
      <View style={s.hub} />
    </View>
  );
}

const s = StyleSheet.create({
  veil: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(8,9,10,0.92)', alignItems: 'center', justifyContent: 'center', zIndex: 40, gap: space.md },
  eyebrow: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.6, color: color.textFaint, textTransform: 'uppercase', marginTop: space.lg },
  title: { fontFamily: font.serif, fontSize: 30, color: color.text },
  dial: { width: 84, height: 84, borderRadius: 42, borderWidth: 1, borderColor: color.border, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(8,9,10,0.4)' },
  handWrap: { position: 'absolute', width: 84, height: 84, alignItems: 'center' },
  hand: { width: 2, height: 34, marginTop: 8, backgroundColor: color.amber, borderRadius: 1 },
  hub: { width: 6, height: 6, borderRadius: 3, backgroundColor: color.amber },
});
