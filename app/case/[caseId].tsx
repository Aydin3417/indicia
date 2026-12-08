// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../src/components/Crash';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import Animated, { Easing, FadeIn, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Button, Divider, ErrorState, Eyebrow, Hint, Paper, PaperText, Screen, T, TopBar } from '../../src/components/ui';
import { FormStrip, MarginLabel, RubberStamp, Typed } from '../../src/components/paper';
import { useReduceMotion } from '../../src/feel/juice';
import { FlightTo } from '../../src/feel/flight';
import { haptic } from '../../src/feel';
import { playSound } from '../../src/sound';
import { PageSkeleton } from '../../src/components/Skeleton';
import { Stars } from '../../src/components/Stars';
import { CoverCard, FaceCrop } from '../../src/art/components';
import { useShellT } from '../../src/i18n/shell';
import { useHq, difficultyLabel, caseStars } from '../../src/state/hq';
import { toast } from '../../src/state/toasts';
import { applyAssistDefault } from '../../src/state/assist';
import { api, ApiFailure } from '../../src/api/client';
import { useT } from '../../src/i18n';
import { ReplayPull } from '../../src/features/career/Career';
import { color, font, space } from '../../src/theme/tokens';

export default function CaseDetail() {
  const t = useT();
  const st = useShellT();
  const { caseId } = useLocalSearchParams<{ caseId: string }>();
  const { cases, profile, error, refresh } = useHq();
  const [busy, setBusyState] = useState<'open' | 'restart' | 'coop' | null>(null);
  // W29-T: the guard is a ref too, so two taps in the same frame (before the re-render) still open one file
  const busyRef = useRef<typeof busy>(null);
  const setBusy = (b: typeof busy) => { busyRef.current = b; setBusyState(b); };
  const [w, setW] = useState(343);
  const reduce = useReduceMotion();
  // W27-A: the case page arrives: the cover settles onto the desk from a touch larger (reduce motion: it fades in)
  const settle = useSharedValue(0);
  const settled = useAnimatedStyle(() => ({
    opacity: Math.min(1, settle.value * 1.6),
    transform: reduce ? [] : [{ scale: 1.04 - 0.04 * settle.value }, { translateY: 6 - 6 * settle.value }],
  }));
  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));
  // W27-A: the synopsis sheet is laid down with a paper sound once the file is on the desk
  const found = !!cases?.some((x) => x.id === caseId);
  const paged = useRef(false);
  useEffect(() => {
    if (!found || paged.current) return;
    paged.current = true;
    settle.value = withTiming(1, { duration: reduce ? 260 : 380, easing: Easing.out(Easing.cubic) });
    const id = setTimeout(() => playSound('slide'), 420);
    return () => clearTimeout(id);
  }, [found]); // eslint-disable-line react-hooks/exhaustive-deps

  if (error && !cases) return <ErrorState message={error} onRetry={refresh} />;
  const c = cases?.find((x) => x.id === caseId);
  if (!cases) return <PageSkeleton />;
  if (!c) return <ErrorState message={t('case.missing')} />;

  const open = async (restart: boolean) => {
    if (busyRef.current) return; // W19-R: one file opening at a time (a double tap used to start two sessions)
    setBusy(restart ? 'restart' : 'open');
    try {
      if (c.session?.status === 'closed' && !restart) {
        router.push(`/desk/${c.session.id}/finale`);
        return;
      }
      if (c.session?.status === 'active' && !restart) {
        router.push(`/desk/${c.session.id}`);
        return;
      }
      const { sessionId } = await api.start(c.id, restart);
      await applyAssistDefault(sessionId);
      router.push(`/desk/${sessionId}`);
    } catch (e) {
      toast({ title: e instanceof ApiFailure ? e.message : t('case.openFailed'), tone: 'alert' });
    } finally {
      setBusy(null);
    }
  };

  const openRoom = async () => {
    if (busyRef.current) return;
    setBusy('coop');
    try {
      const { sessionId } = await api.start(c.id, false, 'coop');
      await applyAssistDefault(sessionId);
      router.push(`/desk/${sessionId}/room`);
    } catch (e) {
      toast({ title: e instanceof ApiFailure ? e.message : t('case.roomFailed'), tone: 'alert' });
    } finally {
      setBusy(null);
    }
  };

  const active = c.session?.status === 'active';
  const closed = c.session?.status === 'closed';
  const stampLabel = closed ? t('case.stamp.closed') : active ? t('case.stamp.open') : t('case.stamp.unsolved');

  return (
    <Screen texture="desk">
      <TopBar eyebrow={t('cases.eyebrow')} />
      <Animated.View style={settled} onLayout={(e) => setW(Math.min(e.nativeEvent.layout.width, 520))}>
        <FlightTo id={`cover:${c.id}`}>
        <CoverCard
          caseId={c.id}
          width={w}
          height={Math.round(Math.min(w * 0.98, 420))}
          eyebrow={c.caseNumber}
          title={c.title}
          tagline={c.tagline}
          // the file's state is stamped on 300 ms after it lands, with the weight of a stamp
          // W33-QA: a long stamp ("FAİLİ MEÇHUL") is pressed smaller, so the case number beside it is not cut to "HCID 52-…"
          right={<RubberStamp animate delay={300} label={stampLabel} rotate={closed ? -4 : 5} tone={closed ? 'sage' : 'bright'} size={stampLabel.length > 9 ? 'sm' : 'md'} onLanded={() => haptic('land')} />}
        />
        </FlightTo>
      </Animated.View>
      <Suspects suspects={c.suspects} count={c.suspectCount} />
      {/* W27-A: the summary is a typed police form: a form number, the synopsis, the setting in the red margin, and
          difficulty / length / mode typed into ruled boxes */}
      <Animated.View entering={FadeIn.delay(reduce ? 0 : 380).duration(320)}>
        <Paper style={{ marginTop: space.xl, paddingTop: space.md }}>
          <View style={s.formHead}>
            <Typed size={10} caps dim numberOfLines={2} style={{ flex: 1 }}>{st('shell.case.form')}</Typed>
            <Typed size={10} caps red numberOfLines={1}>{c.caseNumber}</Typed>
          </View>
          <View style={s.formRule} />
          {c.englishOnly ? (
            <View style={{ marginBottom: space.sm }} testID="english-only-note">
              <Typed size={10} caps red>{t('w33.englishOnly')}</Typed>
              <Typed size={12} dim style={{ marginTop: 2 }}>{t('w33.englishOnlyNote')}</Typed>
            </View>
          ) : null}
          <Text selectable style={s.synopsis}>{c.synopsis}</Text>
          <MarginLabel label={t('case.setting')} style={{ marginTop: space.lg }}>{c.setting}</MarginLabel>
          <FormStrip
            style={{ marginTop: space.lg }}
            cells={[
              { label: t('case.difficulty'), value: difficultyLabel(c.difficulty) },
              { label: t('case.length'), value: t('case.lengthValue', { from: c.durationMinutes[0], to: c.durationMinutes[1] }), wide: true },
            ]}
          />
          <FormStrip style={{ marginTop: -1 }} cells={[{ label: t('case.mode'), value: t('case.modeValue') }]} />
        </Paper>
      </Animated.View>

      {caseStars(c) !== undefined ? (
        <View style={s.starsRow}>
          <Stars count={caseStars(c)!} size={20} />
          <T v="small">{t('case.bestStars')}</T>
        </View>
      ) : null}
      {/* W22-M: what is still on the table, how to earn it, and the Detective challenge */}
      {(() => {
        const record = !c.locked ? profile?.career?.cases.find((r) => r.caseId === c.id) : undefined;
        return record ? <ReplayPull record={record} detectiveOnly /> : null;
      })()}

      <Divider />
      {c.locked ? (
        // wave 8: a locked Plus file used to end in a sentence with no way forward — the paywall is one tap away
        <View style={{ gap: space.md }}>
          <T v="bodyDim">{t('case.plusOnly')}</T>
          <Button label={t('dossier.seePlus')} icon="lock" onPress={() => router.push(`/premium?source=case&case=${c.id}`)} />
        </View>
      ) : (
        <View style={{ gap: space.sm }}>
          <Button
            label={closed ? t('case.readVerdict') : active ? t('hq.resume') : t('case.take')}
            onPress={() => open(false)}
            busy={busy === 'open'}
          />
          <Button label={t('case.withFriends')} kind="secondary" icon="people" onPress={openRoom} busy={busy === 'coop'} />
          {active || closed ? (
            <Button label={t('case.restart')} kind="ghost" onPress={() => open(true)} busy={busy === 'restart'} />
          ) : null}
        </View>
      )}
      <Hint style={{ marginTop: space.xl, textAlign: 'center' }}>{t('common.fiction')}</Hint>
    </Screen>
  );
}

/** Who is in the frame (ui.md D8: "faces sell a case"): the catalogue's own suspect list (wave 10). */
function Suspects({ suspects, count }: { suspects?: { id: string; name: string; initials: string }[]; count: number }) {
  const t = useShellT();
  if (!suspects?.length) return null;
  const size = suspects.length > 3 ? 62 : 72;
  return (
    <View style={{ marginTop: space.xl }}>
      <Eyebrow style={{ marginBottom: space.md }}>{t('shell.case.suspects')} · {count}</Eyebrow>
      <View style={s.faces}>
        {suspects.map((x) => (
          <View key={x.id} style={{ alignItems: 'center', gap: 6, flex: 1, maxWidth: 96 }}>
            <FaceCrop id={x.id} size={size} initials={x.initials} ring={color.paperEdge} />
            <T v="small" style={{ color: color.text }} numberOfLines={1}>{x.name.split(' ')[0]}</T>
          </View>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  paperHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  formHead: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  formRule: { height: 1, backgroundColor: 'rgba(140,47,51,0.4)', marginTop: space.sm, marginBottom: space.md },
  synopsis: { fontFamily: font.serif, fontSize: 16.5, lineHeight: 25, color: color.ink },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.lg },
  faces: { flexDirection: 'row', justifyContent: 'flex-start', gap: space.md },
});
