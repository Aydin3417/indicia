// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../src/components/Crash';
import { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { ErrorState, Eyebrow, Screen, T } from '../../src/components/ui';
import { Folder, PaperClip, RubberStamp, Typed } from '../../src/components/paper';
import { ListSkeleton } from '../../src/components/Skeleton';
import { Icon } from '../../src/components/Icon';
import { Stars } from '../../src/components/Stars';
import { ArtBox } from '../../src/art/components';
import { coverArt } from '../../src/art';
import { DrawnCover } from '../../src/art/fallback';
import { useHq, difficultyLabel, caseStars } from '../../src/state/hq';
import { libraryOrder, newCaseId } from '../../src/state/catalog';
import { useShellT } from '../../src/i18n/shell';
import type { CaseSummary } from '../../shared/api';
import { color, font, material, space } from '../../src/theme/tokens';
import { Appear } from '../../src/feel/juice';
import { FlightFrom, flyFrom } from '../../src/feel/flight';

/**
 * The records office. W27-A: every case is a file folder seen from above, its number typed on the tab, the cover
 * clipped on as a photograph, the title on an index label, difficulty and length typed along the foot and the stars
 * as brass studs. Its state is a rubber stamp on the label (NEW, IN PROGRESS, CLOSED, PLUS). Plus files are burgundy
 * pressboard, closed ones grey board, the rest manila. A folder lifts when pressed and opens with a paper sound.
 */
export default function CaseLibrary() {
  const t = useShellT();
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
      <View style={{ gap: space.lg }}>
        {/* W26-L: the files come out of the cabinet one after another (fade + small lift; reduce motion: fade only) */}
        {ordered.map((c, i) => (
          <Appear key={c.id} delay={60 + Math.min(i, 6) * 70}>
            <CaseFolder c={c} fresh={c.id === fresh} />
          </Appear>
        ))}
      </View>
      <T v="small" style={{ marginTop: space.xl, color: color.textFaint }}>{t('cases.more')}</T>
    </Screen>
  );
}

/** the tab row sits on the dark desk, so each stamp takes its on-dark ink */
const ON_DESK = { red: 'bright', green: 'sage', amber: 'amber', ink: 'amber' } as const;

function CaseFolder({ c, fresh }: { c: CaseSummary; fresh: boolean }) {
  const t = useShellT();
  const closed = c.session?.status === 'closed';
  const active = c.session?.status === 'active';
  const tone = c.tier === 'plus' ? 'pressboard' : closed ? 'slate' : 'manila';
  const footInk = tone === 'manila' ? material.typed : color.paper;
  // wave 10 (ui.md F3): one status only
  const stamp = c.locked ? { label: t('shell.premium.plusStamp'), tone: 'amber' as const }
    : active ? { label: t('hq.inProgress'), tone: 'red' as const }
    : fresh ? { label: t('w15.cases.new'), tone: 'red' as const }
    : closed ? { label: t('cases.closed'), tone: 'green' as const }
    : c.tutorial ? { label: t('cases.tutorial'), tone: 'ink' as const } : null;
  const stars = caseStars(c);
  return (
    <Folder
      tab={c.caseNumber}
      tone={tone}
      // W28-X: the state stamp sits on the tab row, clear of the tagline (on the label it inked over its last line)
      tabRight={stamp ? <RubberStamp label={stamp.label} tone={ON_DESK[stamp.tone]} size="sm" rotate={-4} /> : undefined}
      onPress={() => { flyFrom(`cover:${c.id}`); router.push(`/case/${c.id}`); }}
      accessibilityLabel={[c.title, stamp?.label].filter(Boolean).join(', ')}
      testID={`case-folder-${c.id}`}
    >
      <View style={s.top}>
        {/* the cover, clipped on as a photograph with a white print border */}
        <View style={s.photo}>
          <FlightFrom id={`cover:${c.id}`} rotate={-2.2}>
            {coverArt(c.id) ? <ArtBox art={coverArt(c.id)} width={80} height={107} />
              : <DrawnCover caseId={c.id} caseNumber={c.caseNumber} width={80} height={107} clearTop={0.04} clearBottom={0.04} />}
          </FlightFrom>
          <PaperClip style={s.clip} />
        </View>
        <View style={s.label}>
          <Text style={s.title}>{c.title}</Text>
          {/* W40-A: category and meta lines take a second line at large text instead of being cut */}
          <Typed size={10.5} caps dim numberOfLines={2} style={{ marginTop: 2 }}>{c.category}</Typed>
          {/* W33: a German reader, a case not yet in German: it plays in English, and the label says so */}
          {c.englishOnly ? <Typed size={10} caps red numberOfLines={2} style={{ marginTop: 2 }}>{t('w33.englishOnly')}</Typed> : null}
          <Text style={s.tagline} numberOfLines={3}>{c.tagline}</Text>
        </View>
      </View>
      <View style={s.foot}>
        <Typed size={10.5} caps style={{ color: footInk, flex: 1 }} numberOfLines={2}>
          {t('shell.cases.meta', { difficulty: difficultyLabel(c.difficulty), from: c.durationMinutes[0], to: c.durationMinutes[1] })}
        </Typed>
        {c.locked ? <Icon name="lock" size={15} tint={footInk} /> : stars !== undefined ? <Stars count={stars} size={14} /> : null}
      </View>
    </Folder>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  photo: {
    padding: 3, backgroundColor: '#F2EEE4', transform: [{ rotate: '-2.2deg' }], marginTop: 2,
    shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 5, shadowOffset: { width: 1, height: 3 }, elevation: 3,
  },
  clip: { position: 'absolute', top: -12, left: 12, transform: [{ rotate: '4deg' }] },
  label: {
    flex: 1, minWidth: 0, backgroundColor: material.index, paddingHorizontal: space.md, paddingTop: space.sm, paddingBottom: space.md, borderRadius: 2,
    shadowColor: '#000', shadowOpacity: 0.22, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 1,
  },
  title: { fontFamily: font.serifBold, fontSize: 19, lineHeight: 23, color: color.ink, paddingRight: 4 },
  tagline: { fontFamily: font.serifItalic, fontSize: 14, lineHeight: 19, color: color.inkDim, marginTop: space.sm },
  foot: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.md, paddingTop: space.xs },
});
