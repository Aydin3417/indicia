// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../src/components/Crash';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Button, Divider, ErrorState, Eyebrow, Screen, Section, T } from '../../src/components/ui';
import { ArtBox } from '../../src/art/components';
import { coverArt } from '../../src/art';
import { DrawnCover } from '../../src/art/fallback';
import { useHq } from '../../src/state/hq';
import { hqHeading } from '../../src/state/catalog';
import { api, ApiFailure } from '../../src/api/client';
import { toast } from '../../src/state/toasts';
import { PageSkeleton } from '../../src/components/Skeleton';
import { useLocale, useT } from '../../src/i18n';
import { CaseFiles, Commendations, Insignia, PaperInkName, RankLadder, ServiceTotals } from '../../src/features/career/Career';
import { Folder, MarginLabel, PaperButton, PaperSlip, RubberStamp, Studs, Typed } from '../../src/components/paper';
import { useShellT } from '../../src/i18n/shell';
import { KeepFileCard } from '../../src/features/account/KeepFile';
import { color, font, material, space } from '../../src/theme/tokens';

export default function Dossier() {
  const t = useT();
  const st = useShellT();
  const locale = useLocale();
  const { profile, cases, error, refresh } = useHq();
  const [name, setName] = useState('');
  const [saving, setSavingState] = useState(false);
  // W29-T: one save at a time (a ref sees the second tap of a double tap) and no state update after leaving the tab
  const savingRef = useRef(false);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);
  const setSaving = (b: boolean) => { savingRef.current = b; if (alive.current) setSavingState(b); };
  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));
  // the server's default name is English ("Investigator"): start the field empty with a localised placeholder
  useEffect(() => { if (profile) setName(profile.displayName === 'Investigator' ? '' : profile.displayName); }, [profile]);

  if (error && !profile) return <ErrorState message={error} onRetry={refresh} />;
  if (!profile) return <PageSkeleton cover={false} />;

  const save = async () => {
    if (savingRef.current || !name.trim() || name === profile.displayName) return;
    setSaving(true);
    try {
      await api.rename(name);
      await refresh();
    } catch (e) {
      // W19-R: a dead line used to reject silently (the button just stopped spinning)
      toast({ title: e instanceof ApiFailure ? e.message : t('common.wentWrong'), tone: 'alert' });
    } finally { setSaving(false); }
  };
  const date = (ms: number) => new Date(ms).toLocaleDateString(locale === 'tr' ? 'tr-TR' : locale === 'de' ? 'de-DE' : 'en-GB');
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
      {/* W27-A: the personnel file: a typed sheet clipped together, the rank patch in a photo-corner slot, the name
          in the rank's pen and the service record as a ruled form */}
      <View style={{ marginTop: space.xl }}>
        <Eyebrow>{t('dossier.eyebrow')}</Eyebrow>
        <PaperSlip fastener="clip" style={{ marginTop: space.md }}>
          <View style={s.sheetHead}>
            <Typed size={10} caps dim numberOfLines={2} style={{ flex: 1 }}>{t('hq.eyebrow')}</Typed>
            {profile.plan === 'plus' ? <Typed size={10} caps red numberOfLines={1}>{t('hq.planPlusName')}</Typed> : null}
          </View>
          <View style={s.sheetRule} />
          <View style={{ flexDirection: 'row', gap: space.md, alignItems: 'flex-start' }}>
            {/* the rank, as the patch on the shoulder (assets/art/ranks); W22-M: the gold laurel frames it at the top rank */}
            <View style={s.photoSlot}>
              <Insignia rankIndex={profile.rankIndex} size={72} label={profile.rank} />
              <View style={[s.corner, { top: -3, left: -3, borderTopWidth: 6, borderLeftWidth: 6 }]} />
              <View style={[s.corner, { top: -3, right: -3, borderTopWidth: 6, borderRightWidth: 6 }]} />
              <View style={[s.corner, { bottom: -3, left: -3, borderBottomWidth: 6, borderLeftWidth: 6 }]} />
              <View style={[s.corner, { bottom: -3, right: -3, borderBottomWidth: 6, borderRightWidth: 6 }]} />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Typed size={9.5} caps red>{t('dossier.name')}</Typed>
              {/* W22-M: the name in the pen the rank allows */}
              <PaperInkName rankIndex={profile.rankIndex} name={heading.title} style={{ marginTop: 2 }} />
              <View style={s.nameRule} />
            </View>
          </View>
          {/* W40-A: the rank line runs the sheet's full width under the photo (beside it, a long rank such as
              "Kommissaranwärter" broke inside the word at large text) */}
          <MarginLabel label={st('shell.dossier.photo')} style={{ marginTop: space.md }}>{profile.rank}</MarginLabel>
          {profile.nextRank ? (
            <Typed size={11.5} dim style={{ marginTop: space.md }}>{t('dossier.nextRank', { n: profile.nextRank.needed, rank: profile.nextRank.name })}</Typed>
          ) : null}
          {career ? (
            <View style={{ marginTop: space.md }}>
              <Typed size={9.5} caps red style={{ marginBottom: 4 }}>{t('career.record')}</Typed>
              <ServiceTotals career={career} paper />
            </View>
          ) : null}
        </PaperSlip>
      </View>

      {career ? (
        <>
          {/* W22-M: the dossier as a trophy case */}
          <Commendations career={career} />
          <CaseFiles career={career} rankIndex={profile.rankIndex} caseNumbers={caseNumbers} />
        </>
      ) : old}
      {shown.length || !career ? (
      <Section title={career ? t('career.open') : t('dossier.history')}>
        {shown.length === 0 ? (
          <PaperSlip tone="carbon" edge="torn" edgeAt="bottom" tilt={-0.6}><Typed size={12}>{t('dossier.noCases')}</Typed></PaperSlip>
        ) : null}
        {/* W28-X: an open investigation is a manila file still on the desk, its state stamped on the tab */}
        <View style={{ gap: space.lg }}>
          {shown.map((h) => (
            <Folder
              key={h.sessionId}
              tone={h.status === 'closed' ? 'slate' : 'manila'}
              tab={caseNumbers[h.caseId] ?? h.title}
              tabRight={<RubberStamp label={h.status === 'closed' ? t('dossier.closed') : t('dossier.inProgress')} tone={h.status === 'closed' ? 'sage' : 'bright'} size="sm" rotate={-4} />}
              onPress={() => router.push(h.status === 'closed' ? `/desk/${h.sessionId}/finale` : `/desk/${h.sessionId}`)}
              accessibilityLabel={`${h.title}, ${h.status === 'closed' ? t('dossier.closed') : t('dossier.inProgress')}`}
            >
              <View style={s.row}>
                <View style={s.photo}>
                  {coverArt(h.caseId) ? <ArtBox art={coverArt(h.caseId)} width={40} height={54} />
                    : <DrawnCover caseId={h.caseId} caseNumber={caseNumbers[h.caseId]} width={40} height={54} clearTop={0.02} clearBottom={0.02} />}
                </View>
                <View style={s.label}>
                  <Text style={s.title} numberOfLines={2}>{h.title}</Text>
                  <Typed size={11} dim style={{ marginTop: 2 }}>{date(h.at)}</Typed>
                </View>
                {h.status === 'closed' && h.stars !== undefined ? <Studs count={h.stars} size={14} /> : null}
              </View>
            </Folder>
          ))}
        </View>
      </Section>
      ) : null}

      {career ? <RankLadder career={career} rankIndex={profile.rankIndex} /> : null}

      {/* W28-X: the plan is a carbon of the subscription slip, perforated along the top like the paywall's coupons */}
      <Section title={t('dossier.plan')}>
        <PaperSlip tone="carbon" edge="perforated" edgeAt="top" testID="dossier-plan">
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: space.md }}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={s.title}>{profile.plan === 'plus' ? t('hq.planPlusName') : t('dossier.planFreeName')}</Text>
              <Typed size={11.5} dim style={{ marginTop: 4 }}>
                {profile.plan === 'plus' && profile.plusUntil
                  ? t('dossier.plusUntil', { date: date(profile.plusUntil), n: profile.usage.dailyLimit })
                  : t('dossier.questionsUsed', { n: profile.usage.questionsToday, max: profile.usage.dailyLimit })}
              </Typed>
            </View>
            {profile.plan === 'plus' ? <RubberStamp label={st('shell.premium.plusStamp')} tone="red" size="sm" rotate={6} /> : null}
          </View>
          <PaperButton
            label={profile.plan === 'plus' ? t('dossier.manage') : t('dossier.seePlus')}
            filled={profile.plan !== 'plus'}
            style={{ marginTop: space.md, alignSelf: 'flex-start' }}
            onPress={() => router.push('/premium?source=dossier')}
          />
        </PaperSlip>
      </Section>

      {/* W32-S: the sealed personnel card: keep this file across phones and reinstalls (Apple / Google) */}
      <Section title={t('w32s.card.eyebrow')}>
        <KeepFileCard from="dossier" />
      </Section>

      {/* W28-X: the name is typed onto an index card, on the ruled line, and filed with a paper button */}
      <Section title={t('dossier.name')}>
        <PaperSlip tone="index">
          <View style={{ flexDirection: 'row', gap: space.sm, alignItems: 'flex-end' }}>
            <TextInput value={name} onChangeText={setName} maxLength={40} style={s.input} placeholder={t('desk.room.investigator')} placeholderTextColor={color.inkDim} accessibilityLabel={t('dossier.name')}
              autoCorrect={false} autoComplete="off" returnKeyType="done" maxFontSizeMultiplier={1.3} onSubmitEditing={save} />
            <PaperButton label={t('common.save')} busy={saving} disabled={!name.trim() || name === profile.displayName} onPress={save} />
          </View>
        </PaperSlip>
      </Section>

      <Divider style={{ marginTop: space.xxl }} />
      <Button label={t('settings.title')} kind="ghost" icon="chevron" onPress={() => router.push('/settings')} />
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  photo: { padding: 2, backgroundColor: '#F4F1EA', transform: [{ rotate: '-2deg' }], shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 3, shadowOffset: { width: 1, height: 2 }, elevation: 2 },
  label: { flex: 1, minWidth: 0, backgroundColor: material.index, paddingHorizontal: space.md, paddingVertical: space.sm, borderRadius: 2 },
  title: { fontFamily: font.serifBold, fontSize: 17, lineHeight: 21, color: color.ink },
  ledger: { flexDirection: 'row', gap: space.sm, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.border, paddingVertical: space.lg },
  input: { flex: 1, minHeight: 44, borderBottomWidth: 1, borderColor: 'rgba(30,29,27,0.5)', paddingVertical: 8, fontFamily: font.mono, fontSize: 15, letterSpacing: 0.4, color: material.typed },
  sheetHead: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  sheetRule: { height: 1, backgroundColor: 'rgba(140,47,51,0.4)', marginTop: space.sm, marginBottom: space.md },
  photoSlot: { padding: 4, backgroundColor: '#F4F1EA', borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, transform: [{ rotate: '1.5deg' }] },
  corner: { position: 'absolute', width: 12, height: 12, borderColor: material.typed, opacity: 0.85 },
  nameRule: { height: 1, backgroundColor: 'rgba(30,29,27,0.4)', marginTop: 2 },
});
