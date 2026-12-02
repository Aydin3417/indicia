import { useCallback, useEffect, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Button, Hint } from '../src/components/ui';
import { Wordmark } from '../src/components/Wordmark';
import { Scrim } from '../src/components/Scrim';
import { LampFlicker } from '../src/feel/juice';
import { usePrefs } from '../src/state/prefs';
import { tutorialCase } from '../src/state/hq';
import { api, ApiFailure } from '../src/api/client';
import type { CaseSummary } from '../shared/api';
import { useLocale } from '../src/i18n';
import { useShellT } from '../src/i18n/shell';
import { TITLE_ART } from '../src/theme/keyArt';
import { color, font, space } from '../src/theme/tokens';

/**
 * The cold open (wave 10, ui.md A1 / product.md F1): key art, the wordmark, one hook line and one button.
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
  }, [t]);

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

  // the art is anchored to the bottom and fills at least 70 % of the height; on a tall phone the space above it is
  // the charcoal page the wordmark sits on, and the scrim melts the picture's top edge into it
  const scale = Math.max(width / TITLE_ART.w, (height * 0.7) / TITLE_ART.h);
  const art = { width: TITLE_ART.w * scale, height: TITLE_ART.h * scale, left: (width - TITLE_ART.w * scale) / 2, top: height - TITLE_ART.h * scale };

  const retry = () => { prepare(); };
  const skip = () => { setPrefs({ onboarded: true }); router.replace('/hq'); };

  return (
    // the whole screen is a tap target (a convenience; the Begin button is the accessible control)
    <Pressable style={s.page} onPress={error ? undefined : begin} accessible={false}>
      <Image source={TITLE_ART.src} style={[s.art, art]} resizeMode="cover" accessibilityLabel={locale === 'tr' ? TITLE_ART.alt.tr : TITLE_ART.alt.en} />
      <LampFlicker base={0.06} style={art} />
      <Scrim stops={[[0, 1], [Math.max(0, art.top / height), 0.9], [Math.min(0.9, art.top / height + 0.18), 0.1], [0.62, 0.15], [0.74, 0.6], [1, 0.97]]} />

      <View style={[s.top, { paddingTop: safe.top + space.xxxl }]} pointerEvents="none">
        <Animated.View entering={FadeIn.duration(900)}>
          <Wordmark size={46} />
        </Animated.View>
        <Animated.View entering={FadeIn.delay(450).duration(800)}>
          <Text style={s.eyebrow}>{t('onboarding.eyebrow')}</Text>
        </Animated.View>
      </View>

      <View style={[s.bottom, { paddingBottom: safe.bottom + space.xl }]}>
        <Animated.View entering={FadeIn.delay(700).duration(800)}>
          <Text style={s.hook}>{t('shell.title.hook')}</Text>
        </Animated.View>
        {/* W24-F (PLAYTEST_V12 #1): the slogan said what the game is about, not what is about to happen. The first
            case's own line says that, in the case's words, before the first tap. */}
        {first?.tagline ? (
          <Animated.View entering={FadeIn.delay(1300).duration(700)}>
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
          <Animated.View entering={FadeInDown.delay(1000).duration(600)} style={{ marginTop: space.xl, gap: space.md }}>
            <Button label={waiting ? t('shell.title.preparing') : t('shell.title.begin')} onPress={begin} busy={waiting} testID="title-begin" />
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
  hook: { fontFamily: font.serifItalic, fontSize: 24, lineHeight: 31, color: color.text, textAlign: 'center' },
  pitch: { fontFamily: font.sans, fontSize: 15, lineHeight: 22, color: color.text, opacity: 0.92, textAlign: 'center', marginTop: space.sm, textShadowColor: 'rgba(0,0,0,0.85)', textShadowRadius: 8, textShadowOffset: { width: 0, height: 1 } },
});
