import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import type { InvestigationView } from '../../shared/api';
import { ArtBox, FaceCrop } from '../art/components';
import { coverArt } from '../art';
import { DrawnCover } from '../art/fallback';
import { Folder, PaperClip, PaperSlip, RubberStamp, Typed } from './paper';
import { haptic } from '../feel';
import { Button, Hint, Paper, PaperText, Screen, T, TopBar, tap } from './ui';
import { Icon, type IconName } from './Icon';
import { fmtMinutes } from '../i18n';
import { useShellT } from '../i18n/shell';
import { useLocale } from '../i18n';
import { color, font, material, space } from '../theme/tokens';
import { a11yState } from '../features/a11y/state';

/**
 * The staged case briefing (wave 10, ui.md A1 / product.md F1): one screen, short, in three beats —
 * the cover with date and place, then who reported it (or the victim) in one paragraph, then the orders.
 * The rest (incident report, preliminary findings, how the clock works) sits behind one "full report" toggle,
 * so a first-time player acts within seconds while nothing is lost for those who want it.
 * The clock rules are meant to move into first-use coach marks (stream U2's Coach); until then they live here.
 */
export function CaseBriefing({ view, first, onBegin }: { view: InvestigationView; first: boolean; onBegin: () => void }) {
  const t = useShellT();
  const locale = useLocale();
  const b = view.briefing;
  const { clock } = view;
  const [w, setW] = useState(343);
  const [more, setMore] = useState(!first);
  // short phones (360×640): a shorter cover so the orders are on the first screen
  const short = useWindowDimensions().height < 700;

  const rules: { icon: IconName; text: string }[] = [
    { icon: 'clock', text: t('desk.briefing.rule1', { n: clock.days, days: clock.days, hours: fmtMinutes(t, clock.minutesPerDay), start: clock.dayStart, end: clock.dayEnd }) },
    { icon: 'search', text: t('desk.briefing.rule2') },
    { icon: 'lab', text: t('desk.briefing.rule3', { n: view.lab.slots }) },
    { icon: 'gavel', text: t('desk.briefing.rule4') },
  ];
  const theft = (view.case.offence ?? view.case.crime) === 'theft';
  const initials = b.victim.name.split(' ').map((x) => x[0]).join('').slice(0, 2);
  // a staged entrance only the first time; reopening from the map shows everything at once
  const enter = (i: number) => (first ? FadeInDown.delay(150 + i * 260).duration(420) : undefined);
  // W27-A: the first time, "Start the investigation" stamps the orders RECEIVED (at the shift's start time), and the
  // desk opens once the stamp has landed. Reopened from the desk, Back just goes back.
  const [received, setReceived] = useState(false);
  const leaving = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (leaving.current) clearTimeout(leaving.current); }, []);
  const begin = () => {
    if (!first) { onBegin(); return; }
    if (received) return;
    setReceived(true);
    leaving.current = setTimeout(onBegin, 700);
  };
  const cover = coverArt(view.case.id);
  const printW = short ? 84 : 104;
  const printH = Math.round(printW * 4 / 3);

  return (
    <Screen texture="desk" footer={<View style={s.footer}><Button label={first ? t('desk.briefing.begin') : t('common.back')} onPress={begin} busy={received} testID="briefing-begin" /></View>}>
      <TopBar onBack={first ? false : undefined} eyebrow={view.case.caseNumber} />

      {/* W27-A: the case folder: its number on the tab, the cover tucked in as a 3:4 print (never cropped to a band),
          the title and where and when typed beside it */}
      <Animated.View entering={first ? FadeIn.duration(500) : undefined} onLayout={(e) => setW(Math.min(e.nativeEvent.layout.width, 520))}>
        <Folder tab={view.case.caseNumber} tone="manila">
          <View style={s.folderRow}>
            <View style={s.print}>
              {cover ? <ArtBox art={cover} width={printW} height={printH} />
                : <DrawnCover caseId={view.case.id} caseNumber={view.case.caseNumber} width={printW} height={printH} clearTop={0.04} clearBottom={0.04} />}
              <PaperClip style={s.clip} />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Typed size={9.5} caps red numberOfLines={3}>{b.issuedBy}</Typed>
              <Text style={[s.caseTitle, w < 340 && { fontSize: 22, lineHeight: 26 }]}>{view.case.title}</Text>
              <View style={s.typedRule} />
              <Typed size={11.5}>{b.date}</Typed>
              <Typed size={11.5} dim>{b.location}</Typed>
              {/* W33: the reader's language has no version of this file yet: it is served in English */}
              {view.locale !== locale ? <Typed size={9.5} caps red style={{ marginTop: 4 }}>{t('w33.englishOnly')}</Typed> : null}
            </View>
          </View>
        </Folder>
      </Animated.View>

      <Animated.View entering={enter(1)}>
        <Paper style={s.paper}>
          <PaperText mono dim>{t(theft ? 'desk.briefing.reporter' : 'desk.briefing.victim')}</PaperText>
          <View style={s.victim}>
            <FaceCrop id={b.victim.id} size={56} initials={initials} ring={color.paperEdge} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <PaperText style={{ fontFamily: font.serifBold, fontSize: 18, lineHeight: 23 }}>{b.victim.name}</PaperText>
              <PaperText dim>{b.victim.role}</PaperText>
            </View>
          </View>
          <PaperText style={{ marginTop: space.md }} selectable>{b.victim.summary}</PaperText>
        </Paper>
      </Animated.View>

      <Animated.View entering={enter(2)} style={{ marginTop: space.xl }}>
        {/* W27-A: the orders are a typed sheet; the RECEIVED stamp lands on it when the investigation starts */}
        <PaperSlip tone="index" edge="perforated" edgeAt="top" tilt={-0.5}>
          <View style={s.ordersHead}>
            <Typed size={10} caps red>{t('shell.briefing.orders')}</Typed>
            <View style={s.shift}>
              <Icon name="clock" size={14} tint={color.inkDim} />
              <Typed size={11} dim>{t('shell.briefing.shift', { n: clock.days, start: clock.dayStart, end: clock.dayEnd })}</Typed>
            </View>
          </View>
          <View style={{ gap: space.sm, marginTop: space.md }}>
            {b.objectives.map((o, i) => (
              <View key={i} style={s.row}>
                <Typed red size={13}>{String(i + 1).padStart(2, '0')}</Typed>
                <Text style={s.order}>{o}</Text>
              </View>
            ))}
          </View>
          {received ? (
            <RubberStamp
              animate label={t('shell.briefing.received', { time: clock.dayStart })} tone="red" size="md" rotate={-7}
              onLanded={() => haptic('land')} /* W28-S: the stamp sounds itself (RubberStamp); the reward bell was too big for a receipt */
              style={s.received}
            />
          ) : null}
        </PaperSlip>
      </Animated.View>

      <Animated.View entering={enter(3)}>
        <Pressable onPress={() => { tap(); setMore((m) => !m); }} style={s.toggle} accessibilityRole="button" {...a11yState({ expanded: more })}>
          <T v="bodyDim" style={{ flex: 1 }}>{more ? t('shell.briefing.less') : t('shell.briefing.more')}</T>
          <View style={{ transform: [{ rotate: more ? '-90deg' : '90deg' }] }}><Icon name="chevron" size={16} tint={color.textDim} /></View>
        </Pressable>
      </Animated.View>

      {more ? (
        <Animated.View entering={FadeIn.duration(240)}>
          <Paper style={{ marginTop: space.sm }}>
            {b.incidentReport.map((p, i) => <PaperText key={i} selectable style={{ marginBottom: space.sm }}>{p}</PaperText>)}
            {b.preliminaryFindings.length ? (
              <>
                <View style={s.rule} />
                <PaperText mono dim>{t('desk.briefing.findings')}</PaperText>
                {b.preliminaryFindings.map((p, i) => <PaperText key={i} style={{ marginTop: 4 }}>— {p}</PaperText>)}
              </>
            ) : null}
          </Paper>
          <T v="heading" style={{ marginTop: space.xl, marginBottom: space.md }}>{t('desk.briefing.clock')}</T>
          <View style={{ gap: space.md }}>
            {rules.map((r, i) => (
              <View key={i} style={s.row}>
                <Icon name={r.icon} size={18} tint={color.amber} />
                <T v="bodyDim" style={{ flex: 1 }}>{r.text}</T>
              </View>
            ))}
          </View>
        </Animated.View>
      ) : null}

      <Hint style={{ textAlign: 'center', marginTop: space.xxl }}>{t('common.fiction')}</Hint>
    </Screen>
  );
}

const s = StyleSheet.create({
  footer: { paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.lg, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.border, backgroundColor: color.bg },
  paper: { marginTop: space.md, padding: space.lg },
  victim: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.md },
  folderRow: { flexDirection: 'row', gap: space.lg, alignItems: 'flex-start' },
  print: {
    padding: 3, backgroundColor: '#F2EEE4', transform: [{ rotate: '-2.5deg' }], marginTop: 4, marginLeft: 2,
    shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 6, shadowOffset: { width: 1, height: 3 }, elevation: 3,
  },
  clip: { position: 'absolute', top: -12, left: 14, transform: [{ rotate: '5deg' }] },
  caseTitle: { fontFamily: font.serifBold, fontSize: 25, lineHeight: 29, color: material.typed, marginTop: 4 },
  typedRule: { height: 1, backgroundColor: 'rgba(43,39,34,0.35)', marginVertical: space.sm },
  order: { flex: 1, fontFamily: font.sans, fontSize: 14.5, lineHeight: 21, color: color.ink },
  received: { position: 'absolute', right: 12, bottom: 10 },
  ordersHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.md, flexWrap: 'wrap' },
  shift: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  row: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  toggle: { flexDirection: 'row', alignItems: 'center', minHeight: 48, marginTop: space.lg, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  rule: { height: 1, backgroundColor: color.paperEdge, marginVertical: space.lg },
});
