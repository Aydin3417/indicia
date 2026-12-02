import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Button, Divider, ErrorState, Eyebrow, Hint, KeyValue, Paper, PaperText, Screen, Stamp, T, TopBar } from '../../src/components/ui';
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
import { color, space } from '../../src/theme/tokens';

export default function CaseDetail() {
  const t = useT();
  const { caseId } = useLocalSearchParams<{ caseId: string }>();
  const { cases, profile, error, refresh } = useHq();
  const [busy, setBusy] = useState<'open' | 'restart' | 'coop' | null>(null);
  const [w, setW] = useState(343);
  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));

  if (error && !cases) return <ErrorState message={error} onRetry={refresh} />;
  const c = cases?.find((x) => x.id === caseId);
  if (!cases) return <PageSkeleton />;
  if (!c) return <ErrorState message={t('case.missing')} />;

  const open = async (restart: boolean) => {
    if (busy) return; // W19-R: one file opening at a time (a double tap used to start two sessions)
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
    if (busy) return;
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

  return (
    <Screen texture="desk">
      <TopBar eyebrow={t('cases.eyebrow')} />
      <View onLayout={(e) => setW(Math.min(e.nativeEvent.layout.width, 520))}>
        <CoverCard
          caseId={c.id}
          width={w}
          height={Math.round(Math.min(w * 0.98, 420))}
          eyebrow={c.caseNumber}
          title={c.title}
          tagline={c.tagline}
          right={<Stamp label={closed ? t('case.stamp.closed') : active ? t('case.stamp.open') : t('case.stamp.unsolved')} rotate={closed ? -4 : 5} tint={closed ? color.greenBright : color.burgundyBright} />}
        />
      </View>
      <Suspects suspects={c.suspects} count={c.suspectCount} />
      <Paper style={{ marginTop: space.xl }}>
        <PaperText selectable style={{ fontSize: 15, lineHeight: 23 }}>{c.synopsis}</PaperText>
        <View style={s.rule} />
        <PaperText mono dim>{t('case.setting')}   {c.setting}</PaperText>
      </Paper>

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

      <View style={{ marginTop: space.xl }}>
        <KeyValue k={t('case.difficulty')} v={difficultyLabel(c.difficulty)} />
        <KeyValue k={t('case.length')} v={t('case.lengthValue', { from: c.durationMinutes[0], to: c.durationMinutes[1] })} />
        <KeyValue k={t('case.mode')} v={t('case.modeValue')} />
      </View>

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
  rule: { height: 1, backgroundColor: color.paperEdge, marginVertical: space.lg },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.lg },
  faces: { flexDirection: 'row', justifyContent: 'flex-start', gap: space.md },
});
