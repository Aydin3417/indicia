// W30-G: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../src/components/Crash';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { Easing, FadeIn, FadeInDown, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Defs, Ellipse, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Button, Hint } from '../src/components/ui';
import { Wordmark } from '../src/components/Wordmark';
import { Scrim } from '../src/components/Scrim';
import { PaperSlip, RubberStamp, Typed } from '../src/components/paper';
import { LampFlicker, useReduceMotion } from '../src/feel/juice';
import { haptic } from '../src/feel';
import { playSound } from '../src/sound';
import { usePrefs } from '../src/state/prefs';
import { tutorialCase } from '../src/state/hq';
import { returningPlayer } from '../src/state/catalog';
import { api, ApiFailure } from '../src/api/client';
import type { CaseSummary } from '../shared/api';
import { useLocale } from '../src/i18n';
import { useShellT } from '../src/i18n/shell';
import { TITLE_ART } from '../src/theme/keyArt';
import { altText } from '../src/art';
import { color, font, material, space } from '../src/theme/tokens';

/** where the detective's torch is in the title art (fractions of the picture), the centre of the cold open's reveal */
const TORCH = { x: 0.44, y: 0.86 };

/**
 * W27-A: beat one of the cold open. The lane starts black; the torch's cone opens from the figure's hand until the
 * whole picture is lit, then the dark lifts away. A big radial gradient (clear in the middle, black outside) scaled up
 * on the UI thread. Reduce motion: not drawn.
 */
function TorchReveal({ width, height, cx, cy }: { width: number; height: number; cx: number; cy: number }) {
  const reduce = useReduceMotion();
  const id = `torch${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const S = Math.ceil(Math.hypot(width, height) * 2.6);
  const k = useSharedValue(0);
  useEffect(() => {
    if (!reduce) k.value = withTiming(1, { duration: 2300, easing: Easing.inOut(Easing.cubic) });
  }, [reduce, k]);
  const st = useAnimatedStyle(() => ({
    transform: [{ scale: 0.62 + k.value * k.value * 2.6 }],
    opacity: k.value < 0.7 ? 1 : Math.max(0, 1 - (k.value - 0.7) / 0.3),
  }));
  if (reduce) return null;
  return (
    <Animated.View pointerEvents="none" style={[{ position: 'absolute', width: S, height: S, left: cx - S / 2, top: cy - S / 2 }, st]}>
      <Svg width={S} height={S}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#000" stopOpacity={0} />
            <Stop offset="0.07" stopColor="#000" stopOpacity={0} />
            <Stop offset="0.2" stopColor="#060708" stopOpacity={0.94} />
            <Stop offset="0.3" stopColor="#060708" stopOpacity={1} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width={S} height={S} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

/** Harbour fog: two pale washes drifting across the sky at different speeds (UI thread). Reduce motion: they hold still. */
function Fog({ width, height }: { width: number; height: number }) {
  const reduce = useReduceMotion();
  const id = `fog${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const a = useSharedValue(0);
  const b = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    a.value = withDelay(1800, withRepeat(withTiming(1, { duration: 60_000, easing: Easing.linear }), -1));
    b.value = withDelay(1800, withRepeat(withTiming(1, { duration: 95_000, easing: Easing.linear }), -1));
  }, [reduce, a, b]);
  const sa = useAnimatedStyle(() => ({ transform: [{ translateX: -a.value * width }] }));
  const sb = useAnimatedStyle(() => ({ transform: [{ translateX: -width + b.value * width }] }));
  const layer = (top: number, h: number, peak: number) => (
    <Svg width={width * 2} height={h}>
      <Defs>
        <RadialGradient id={`${id}${top}`} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#C9CDC8" stopOpacity={peak} />
          <Stop offset="1" stopColor="#C9CDC8" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      {[0.18, 0.55, 0.86].map((x, i) => <Ellipse key={i} cx={x * width * 2} cy={h / 2 + (i - 1) * 8} rx={width * 0.55} ry={h * 0.42} fill={`url(#${id}${top})`} />)}
    </Svg>
  );
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Animated.View style={[{ position: 'absolute', left: 0, top: height * 0.3 }, sa]}>{layer(1, height * 0.16, 0.07)}</Animated.View>
      <Animated.View style={[{ position: 'absolute', left: 0, top: height * 0.5 }, sb]}>{layer(2, height * 0.14, 0.06)}</Animated.View>
    </View>
  );
}

/**
 * The cold open (wave 10, ui.md A1 / product.md F1): key art, the wordmark, one hook line and one button.
 * W27-A: three beats. (1) The lane is black and the torch's cone opens it up. (2) INDICIA is typed, one key strike a
 * letter, and the dot of the i is stamped on last in burgundy. (3) The Hallstedt line, the hook and the duty slip come
 * in. The art now fills the screen (its empty sky is where the wordmark sits) with harbour fog drifting through it.
 * The tutorial case is opened in the background while the title shows, so "Begin" lands on its briefing at once.
 * First launch only; afterwards the app opens on headquarters.
 */
export default function TitleScreen() {
  const t = useShellT();
  const locale = useLocale();
  const safe = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const setPrefs = usePrefs((s) => s.set);
  const [error, setError] = useState<string | null>(null);
  const [waiting, setWaiting] = useState(false);
  // W24-F: the tutorial's own hook line and length, from the catalogue the title already loads
  const [first, setFirst] = useState<CaseSummary | null>(null);
  const session = useRef<Promise<string> | null>(null);
  const left = useRef(false);

  const prepare = useCallback(() => {
    setError(null);
    const p = (async () => {
      const cases = await api.cases();
      // W41 (P1#23): the onboarded flag lives on this device only. A returning player (a reinstall, a cleared browser,
      // a second device on the same file) whose server file already holds a real case or a closed tutorial goes to
      // headquarters: no "Begin", and no fresh tutorial session hiding their next case on HQ.
      if (returningPlayer(cases)) {
        left.current = true;
        setPrefs({ onboarded: true });
        usePrefs.getState().markCoached('readDoc');
        router.replace('/hq');
        return new Promise<string>(() => {});
      }
      const c = tutorialCase(cases);
      if (!c) throw new Error(t('onboarding.noCase'));
      setFirst(c);
      return c.session?.status === 'active' ? c.session.id : (await api.start(c.id)).sessionId;
    })();
    session.current = p;
    p.catch((e) => {
      setWaiting(false);
      setError(e instanceof ApiFailure || e instanceof Error ? e.message : t('common.wentWrong'));
    });
    return p;
  }, [t, setPrefs]);

  useEffect(() => { prepare(); }, [prepare]);

  const begin = async () => {
    if (left.current) return;
    setWaiting(true);
    try {
      const sessionId = await (session.current ?? prepare());
      if (left.current) return;
      left.current = true;
      setPrefs({ onboarded: true });
      api.event('onboarding_completed', { tutorial: true });
      router.replace('/hq');
      router.push(`/desk/${sessionId}`);
    } catch {
      // the error line shows; Retry prepares again
    }
  };

  // W27-A: the art fills the whole screen (cropped at the sides); its empty top third of sky is where the wordmark sits
  const scale = Math.max(width / TITLE_ART.w, height / TITLE_ART.h);
  const art = { width: TITLE_ART.w * scale, height: TITLE_ART.h * scale, left: (width - TITLE_ART.w * scale) / 2, top: height - TITLE_ART.h * scale };
  const torch = { x: art.left + art.width * TORCH.x, y: art.top + art.height * TORCH.y };
  // beat timings (ms): the torch reveal runs 0–2300, the keys strike from 900, then the rest
  const KEYS = 900;
  const AFTER = KEYS + 95 * 7 + 420;
  const key = (i: number) => { if (i === 7) { playSound('stamp', 0.55); haptic('light'); } else playSound('key'); };
  // the hook is two short sentences: one a line, so a narrow phone never leaves an orphan ("Kanıt / söylemez.")
  const hook = t('shell.title.hook').replace(/([.!?…])\s+/g, '$1\n').split('\n');

  const retry = () => { prepare(); };
  const skip = () => { setPrefs({ onboarded: true }); router.replace('/hq'); };

  return (
    // the whole screen is a tap target (a convenience; the duty slip is the accessible control)
    <Pressable style={s.page} onPress={error ? undefined : begin} accessible={false}>
      <Image source={TITLE_ART.src} style={[s.art, art]} resizeMode="cover" accessibilityLabel={altText(TITLE_ART.alt, locale)} />
      <LampFlicker base={0.05} style={art} />
      <Fog width={width} height={height} />
      {/* the sky stays the picture's own; only the very top (status bar) and the foot (the slip) are darkened */}
      <Scrim stops={[[0, 0.78], [0.12, 0.42], [0.3, 0.05], [0.56, 0.08], [0.7, 0.55], [1, 0.95]]} />
      <TorchReveal width={width} height={height} cx={torch.x} cy={torch.y} />

      <View style={[s.top, { paddingTop: safe.top + space.xxl }]} pointerEvents="none">
        <Wordmark size={46} typed={{ delay: KEYS, step: 95, onKey: key }} />
        <Animated.View entering={FadeIn.delay(AFTER).duration(800)}>
          <Text style={s.eyebrow}>{t('onboarding.eyebrow')}</Text>
        </Animated.View>
      </View>

      <View style={[s.bottom, { paddingBottom: safe.bottom + space.lg }]}>
        <Animated.View entering={FadeIn.delay(AFTER + 300).duration(800)}>
          {hook.map((line, i) => <Text key={i} style={s.hook}>{line}</Text>)}
        </Animated.View>
        {/* W24-F (PLAYTEST_V12 #1): the slogan said what the game is about, not what is about to happen. The first
            case's own line says that, in the case's words, before the first tap. */}
        {first?.tagline ? (
          <Animated.View entering={FadeIn.delay(AFTER + 900).duration(700)}>
            <Text style={s.pitch} testID="title-pitch">{first.tagline}</Text>
          </Animated.View>
        ) : null}
        {error ? (
          <View style={{ gap: space.sm, marginTop: space.lg }}>
            <Hint style={{ textAlign: 'center', color: color.textDim }}>{error}</Hint>
            <Button label={t('common.retry')} onPress={retry} />
            <Button label={t('onboarding.skip')} kind="ghost" onPress={skip} />
          </View>
        ) : (
          <Animated.View entering={FadeInDown.delay(AFTER + 600).duration(600)} style={{ marginTop: space.xl, gap: space.md }}>
            {/* W27-A: "Begin" is a duty slip torn off the night desk's pad; it lifts under the finger */}
            <PaperSlip
              tone="carbon" edge="perforated" edgeAt="both" tilt={-1.2} hole="#0A0B0C" sound="press"
              onPress={() => { haptic('land'); begin(); }}
              accessibilityLabel={waiting ? t('shell.title.preparing') : t('shell.title.begin')}
              testID="title-begin"
              disabled={waiting}
            >
              <View style={s.slipRow}>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Typed size={10} caps red numberOfLines={1}>{t('shell.title.slip')}</Typed>
                  <Text style={s.slipMain}>{waiting ? t('shell.title.preparing') : t('shell.title.begin')}</Text>
                  <Typed size={11} dim numberOfLines={2}>{t('shell.title.slipSub')}</Typed>
                </View>
                {waiting ? <ActivityIndicator color={material.typed} /> : <RubberStamp label={t('shell.title.stamp')} tone="red" size="sm" rotate={-9} />}
              </View>
            </PaperSlip>
            <Hint style={{ textAlign: 'center' }}>
              {first?.durationMinutes ? t('w24f.title.meta', { from: first.durationMinutes[0], to: first.durationMinutes[1] }) : t('shell.title.tap')}
            </Hint>
          </Animated.View>
        )}
      </View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: color.bg, overflow: 'hidden' },
  art: { position: 'absolute' },
  top: { alignItems: 'center', gap: space.md, paddingHorizontal: space.xl },
  eyebrow: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.8, color: color.amber, textTransform: 'uppercase', textAlign: 'center' },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: space.xl, maxWidth: 520, alignSelf: 'center', width: '100%' },
  hook: { fontFamily: font.serifItalic, fontSize: 25, lineHeight: 31, color: color.text, textAlign: 'center', textShadowColor: 'rgba(0,0,0,0.9)', textShadowRadius: 10, textShadowOffset: { width: 0, height: 1 } },
  slipRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  slipMain: { fontFamily: font.serifBold, fontSize: 26, lineHeight: 31, color: color.ink, marginTop: 2 },
  pitch: { fontFamily: font.sans, fontSize: 15, lineHeight: 22, color: color.text, opacity: 0.92, textAlign: 'center', marginTop: space.sm, textShadowColor: 'rgba(0,0,0,0.85)', textShadowRadius: 8, textShadowOffset: { width: 0, height: 1 } },
});
