import { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Card, ErrorState, Eyebrow, Screen, T, Tag } from '../../src/components/ui';
import { ListSkeleton } from '../../src/components/Skeleton';
import { Icon } from '../../src/components/Icon';
import { Stars } from '../../src/components/Stars';
import { ArtBox } from '../../src/art/components';
import { coverArt } from '../../src/art';
import { DrawnCover } from '../../src/art/fallback';
import { useHq, difficultyLabel, caseStars } from '../../src/state/hq';
import { libraryOrder, newCaseId } from '../../src/state/catalog';
import { useT } from '../../src/i18n';
import { color, space } from '../../src/theme/tokens';
import { Appear } from '../../src/feel/juice';

export default function CaseLibrary() {
  const t = useT();
  const { cases, error, refresh } = useHq();
  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));
  if (error && !cases) return <ErrorState message={error} onRetry={refresh} />;
  if (!cases) return <ListSkeleton />;
  // W15-U: the newest release wears a "new" badge until the player opens it; V8: and it leads the list
  const fresh = newCaseId(cases);
  const ordered = libraryOrder(cases);

  return (
    <Screen texture="desk">
      <View style={{ marginTop: space.xl, marginBottom: space.lg }}>
        <Eyebrow>{t('cases.eyebrow')}</Eyebrow>
        <T v="display" style={{ marginTop: space.sm }}>{t('cases.title')}</T>
      </View>
      <View style={{ gap: space.md }}>
        {/* W26-L: the files come out of the cabinet one after another (fade + small lift; reduce motion: fade only) */}
        {ordered.map((c, i) => (
          <Appear key={c.id} delay={60 + Math.min(i, 6) * 70}>
          <Card onPress={() => router.push(`/case/${c.id}`)} accent={c.session?.status === 'active' ? color.burgundyBright : undefined} style={[{ padding: space.md }, c.tier === 'plus' && s.plus]}>
            <View style={s.top}>
              {coverArt(c.id) ? <ArtBox art={coverArt(c.id)} width={92} height={124} style={s.thumb} />
                : <DrawnCover caseId={c.id} caseNumber={c.caseNumber} width={92} height={124} clearTop={0.04} clearBottom={0.04} style={s.thumb} />}
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={s.row}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, flexShrink: 1 }}>
                    <Eyebrow style={{ flexShrink: 1 }}>{c.caseNumber}</Eyebrow>
                    {c.id === fresh ? <Tag label={t('w15.cases.new')} tint={color.burgundyBright} /> : null}
                  </View>
                  {c.locked ? <Icon name="lock" size={16} tint={color.textFaint} /> : caseStars(c) !== undefined ? <Stars count={caseStars(c)!} /> : null}
                </View>
                <T v="title" style={{ marginTop: 4, fontSize: 21, lineHeight: 25 }}>{c.title}</T>
                <T v="small" style={{ marginTop: 2, color: color.textFaint }} numberOfLines={1}>{c.category}</T>
                <T v="bodyDim" style={{ marginTop: space.sm, fontSize: 13.5, lineHeight: 19 }} numberOfLines={3}>{c.tagline}</T>
              </View>
            </View>
            <View style={[s.row, { marginTop: space.md, justifyContent: 'flex-start', gap: space.sm, flexWrap: 'wrap' }]}>
              {/* wave 10 (ui.md F3): at most three tags — one status, then difficulty and length */}
              {[
                c.locked ? <Tag key="s" label={t('hq.planPlusName')} tint={color.amber} />
                  : c.session?.status === 'active' ? <Tag key="s" label={t('hq.inProgress')} tint={color.burgundyBright} />
                  : c.session?.status === 'closed' ? <Tag key="s" label={t('cases.closed')} tint={color.greenBright} />
                  : c.tutorial ? <Tag key="s" label={t('cases.tutorial')} tint={color.amber} /> : null,
                <Tag key="d" label={difficultyLabel(c.difficulty)} />,
                <Tag key="m" label={t('cases.minutes', { from: c.durationMinutes[0], to: c.durationMinutes[1] })} />,
              ]}
            </View>
          </Card>
          </Appear>
        ))}
      </View>
      <T v="small" style={{ marginTop: space.xl, color: color.textFaint }}>{t('cases.more')}</T>
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm },
  top: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  plus: { borderColor: 'rgba(184,154,98,0.55)' },
  thumb: { borderRadius: 2, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, backgroundColor: '#0D0E0F' },
});
