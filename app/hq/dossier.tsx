import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Button, Card, Divider, ErrorState, Eyebrow, KeyValue, Screen, Section, T, Tag } from '../../src/components/ui';
import { Stars } from '../../src/components/Stars';
import { ArtBox } from '../../src/art/components';
import { coverArt } from '../../src/art';
import { DrawnCover } from '../../src/art/fallback';
import { useHq } from '../../src/state/hq';
import { hqHeading } from '../../src/state/catalog';
import { api, ApiFailure } from '../../src/api/client';
import { toast } from '../../src/state/toasts';
import { PageSkeleton } from '../../src/components/Skeleton';
import { useLocale, useT } from '../../src/i18n';
import { CaseFiles, Commendations, InkName, Insignia, RankLadder, ServiceTotals } from '../../src/features/career/Career';
import { color, font, space } from '../../src/theme/tokens';

export default function Dossier() {
  const t = useT();
  const locale = useLocale();
  const { profile, cases, error, refresh } = useHq();
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));
  // the server's default name is English ("Investigator"): start the field empty with a localised placeholder
  useEffect(() => { if (profile) setName(profile.displayName === 'Investigator' ? '' : profile.displayName); }, [profile]);

  if (error && !profile) return <ErrorState message={error} onRetry={refresh} />;
  if (!profile) return <PageSkeleton cover={false} />;

  const save = async () => {
    setSaving(true);
    try {
      await api.rename(name);
      await refresh();
    } catch (e) {
      // W19-R: a dead line used to reject silently (the button just stopped spinning)
      toast({ title: e instanceof ApiFailure ? e.message : t('common.wentWrong'), tone: 'alert' });
    } finally { setSaving(false); }
  };
  const date = (ms: number) => new Date(ms).toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-GB');
  // W22-M: an older server sends no career; the old ledger and history stay as they were
  const career = profile.career;
  // W23: an investigation left open when the player restarted the case, and then closed in the new run, is not
  // "open" any more in any sense a player would mean: hide it once a later run of the same case was closed
  const superseded = (h: (typeof profile.history)[number]) =>
    h.status !== 'closed' && profile.history.some((o) => o.caseId === h.caseId && o.status === 'closed' && o.at > h.at);
  const shown = career ? profile.history.filter((h) => h.status !== 'closed' && !superseded(h)) : profile.history;
  // the drawn covers print the case number (else the stamp falls back to an English "CASE FILE")
  const caseNumbers: Record<string, string> = Object.fromEntries((cases ?? []).map((c) => [c.id, c.caseNumber]));
  // W23: same heading rule as HQ: with the default name the title is the rank (a "Komiser" title over a
  // "Komiser Yardımcısı" chip read as two different ranks), and the rank chip is then not repeated
  const heading = hqHeading(profile.displayName, ['Investigator', t('desk.room.investigator')], t('desk.room.investigator'), profile.rank);
  const old = (
      <Section title={t('dossier.record')}>
        {/* the service record as a ledger line, not a form */}
        <View style={s.ledger}>
          {[
            [t('hq.stat.closed'), String(profile.stats.casesClosed)],
            [t('hq.stat.correct'), String(profile.stats.correctAccusations)],
            [t('hq.stat.stars'), profile.stars ? String(profile.stars) : '—'],
            [t('dossier.questions'), String(profile.stats.questionsAsked)],
          ].map(([k, v]) => (
            <View key={k} style={{ flex: 1, minWidth: 0 }}>
              <T v="title">{v}</T>
              <Eyebrow style={{ marginTop: 2 }} >{k}</Eyebrow>
            </View>
          ))}
        </View>
      </Section>
  );

  return (
    <Screen texture="desk">
      <View style={{ marginTop: space.xl }}>
        {/* the rank, as the patch on the shoulder (assets/art/ranks, one per rank_0 … rank_5) */}
        {/* W22-M: the gold laurel frames it at the top rank (a rank perk) */}
        <View style={{ position: 'absolute', right: 0, top: 0 }}><Insignia rankIndex={profile.rankIndex} label={profile.rank} /></View>
        <Eyebrow>{t('dossier.eyebrow')}</Eyebrow>
        {/* W22-M: the name in the pen the rank allows */}
        <InkName rankIndex={profile.rankIndex} style={{ marginTop: space.sm, marginRight: 100 }} name={heading.title} />
        <View style={{ flexDirection: 'row', gap: space.sm, marginTop: space.md }}>
          {heading.rankLine ? <Tag label={profile.rank} tint={color.text} /> : null}
          {profile.plan === 'plus' ? <Tag label={t('hq.planPlusName')} tint={color.amber} /> : null}
        </View>
        {profile.nextRank ? (
          <T v="small" style={{ marginTop: space.md }}>{t('dossier.nextRank', { n: profile.nextRank.needed, rank: profile.nextRank.name })}</T>
        ) : null}
      </View>

      {career ? (
        <>
          {/* W22-M: the dossier as a trophy case */}
          <Section title={t('career.record')}><ServiceTotals career={career} /></Section>
          <Commendations career={career} />
          <CaseFiles career={career} rankIndex={profile.rankIndex} caseNumbers={caseNumbers} />
        </>
      ) : old}
      {shown.length || !career ? (
      <Section title={career ? t('career.open') : t('dossier.history')}>
        {shown.length === 0 ? <T v="bodyDim">{t('dossier.noCases')}</T> : null}
        <View style={{ gap: space.sm }}>
          {shown.map((h) => (
            <Card key={h.sessionId} onPress={() => router.push(h.status === 'closed' ? `/desk/${h.sessionId}/finale` : `/desk/${h.sessionId}`)}>
              <View style={s.row}>
                {coverArt(h.caseId) ? <ArtBox art={coverArt(h.caseId)} width={36} height={48} style={s.thumb} />
                  : <DrawnCover caseId={h.caseId} caseNumber={caseNumbers[h.caseId]} width={36} height={48} clearTop={0.02} clearBottom={0.02} style={s.thumb} />}
                <View style={{ flex: 1, minWidth: 0 }}>
                  <T v="heading">{h.title}</T>
                  <T v="small" style={{ marginTop: 2 }}>{h.status === 'closed' ? t('dossier.closed') : t('dossier.inProgress')} · {date(h.at)}</T>
                </View>
                {h.status === 'closed' && h.stars !== undefined ? <Stars count={h.stars} />
                  : <Tag label={h.status === 'closed' ? t('dossier.closed') : t('dossier.open')} tint={h.status === 'closed' ? color.greenBright : color.burgundyBright} />}
              </View>
            </Card>
          ))}
        </View>
      </Section>
      ) : null}

      {career ? <RankLadder career={career} rankIndex={profile.rankIndex} /> : null}

      <Section title={t('dossier.plan')}>
        <Card accent={profile.plan === 'plus' ? color.amber : undefined}>
          <T v="heading">{profile.plan === 'plus' ? t('hq.planPlusName') : t('dossier.planFreeName')}</T>
          <T v="small" style={{ marginTop: 2 }}>
            {profile.plan === 'plus' && profile.plusUntil
              ? t('dossier.plusUntil', { date: date(profile.plusUntil), n: profile.usage.dailyLimit })
              : t('dossier.questionsUsed', { n: profile.usage.questionsToday, max: profile.usage.dailyLimit })}
          </T>
          <Button
            label={profile.plan === 'plus' ? t('dossier.manage') : t('dossier.seePlus')}
            kind="secondary"
            compact
            style={{ marginTop: space.md, alignSelf: 'flex-start' }}
            onPress={() => router.push('/premium?source=dossier')}
          />
        </Card>
      </Section>

      <Section title={t('dossier.name')}>
        <View style={{ flexDirection: 'row', gap: space.sm, alignItems: 'center' }}>
          <TextInput value={name} onChangeText={setName} maxLength={40} style={s.input} placeholder={t('desk.room.investigator')} placeholderTextColor={color.textFaint} accessibilityLabel={t('dossier.name')} />
          <Button label={t('common.save')} kind="secondary" compact onPress={save} busy={saving} disabled={!name.trim() || name === profile.displayName} />
        </View>
      </Section>

      <Divider style={{ marginTop: space.xxl }} />
      <Button label={t('settings.title')} kind="ghost" icon="chevron" onPress={() => router.push('/settings')} />
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.md },
  ledger: { flexDirection: 'row', gap: space.sm, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.border, paddingVertical: space.lg },
  thumb: { borderRadius: 2, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge },
  input: { flex: 1, borderBottomWidth: 1, borderColor: color.border, paddingVertical: 8, fontFamily: font.sans, fontSize: 16, color: color.text },
});
