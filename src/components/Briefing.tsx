import { useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import type { InvestigationView } from '../../shared/api';
import { CoverCard, FaceCrop } from '../art/components';
import { Button, Hint, Paper, PaperText, Screen, T, TopBar, tap } from './ui';
import { Icon, type IconName } from './Icon';
import { fmtMinutes } from '../i18n';
import { useShellT } from '../i18n/shell';
import { color, font, space } from '../theme/tokens';

/**
 * The staged case briefing (wave 10, ui.md A1 / product.md F1): one screen, short, in three beats —
 * the cover with date and place, then who reported it (or the victim) in one paragraph, then the orders.
 * The rest (incident report, preliminary findings, how the clock works) sits behind one "full report" toggle,
 * so a first-time player acts within seconds while nothing is lost for those who want it.
 * The clock rules are meant to move into first-use coach marks (stream U2's Coach); until then they live here.
 */
export function CaseBriefing({ view, first, onBegin }: { view: InvestigationView; first: boolean; onBegin: () => void }) {
  const t = useShellT();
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

  return (
    <Screen texture="desk" footer={<View style={s.footer}><Button label={first ? t('desk.briefing.begin') : t('common.back')} onPress={onBegin} testID="briefing-begin" /></View>}>
      <TopBar onBack={first ? false : undefined} eyebrow={view.case.caseNumber} />

      <Animated.View entering={first ? FadeIn.duration(500) : undefined} onLayout={(e) => setW(Math.min(e.nativeEvent.layout.width, 520))}>
        <CoverCard caseId={view.case.id} caseNumber={view.case.caseNumber} width={w} height={Math.round(Math.min(w * (short ? 0.5 : 0.72), short ? 180 : 300))} eyebrow={b.issuedBy} title={view.case.title} tagline={`${b.date} · ${b.location}`} />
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
        <View style={s.ordersHead}>
          <T v="heading">{t('shell.briefing.orders')}</T>
          <View style={s.shift}>
            <Icon name="clock" size={15} tint={color.amber} />
            <Hint style={{ color: color.amber }}>{t('shell.briefing.shift', { n: clock.days, start: clock.dayStart, end: clock.dayEnd })}</Hint>
          </View>
        </View>
        <View style={{ gap: space.sm, marginTop: space.md }}>
          {b.objectives.map((o, i) => (
            <View key={i} style={s.row}>
              <T v="mono" style={{ color: color.burgundyBright }}>{String(i + 1).padStart(2, '0')}</T>
              <T v="body" style={{ flex: 1 }}>{o}</T>
            </View>
          ))}
        </View>
      </Animated.View>

      <Animated.View entering={enter(3)}>
        <Pressable onPress={() => { tap(); setMore((m) => !m); }} style={s.toggle} accessibilityRole="button" accessibilityState={{ expanded: more }}>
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
  ordersHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.md, flexWrap: 'wrap' },
  shift: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  row: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  toggle: { flexDirection: 'row', alignItems: 'center', minHeight: 48, marginTop: space.lg, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  rule: { height: 1, backgroundColor: color.paperEdge, marginVertical: space.lg },
});
