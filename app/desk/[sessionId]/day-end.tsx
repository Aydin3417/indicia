// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../src/components/Crash';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, FadeIn, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { caseArtKey, preload, reportArt } from '../../../src/art';
import { router, useLocalSearchParams } from 'expo-router';
import type { CostTableView, InvestigationView } from '../../../shared/api';
import { Button, Card, Eyebrow, Paper, PaperText, Screen, Section, T, TopBar, tap } from '../../../src/components/ui';
import { useDesk } from '../../../src/state/desk';
import { fmtCost, fmtMinutes, useT, type Translate } from '../../../src/i18n';
import { useAction } from '../../../src/features/desk/useAction';
import { fmtGameTime } from '../../../src/features/desk/format';
import { WaitCard } from '../../../src/features/desk/WaitCard';
import { color, font, material, space } from '../../../src/theme/tokens';
import { ClockFace, FlipDigits, M, Slip, hand, toMinutes, typed } from '../../../src/features/desk/materials';
import { Icon } from '../../../src/components/Icon';
import { haptic } from '../../../src/feel';
import { useReduceMotion } from '../../../src/feel/juice';
import { playSound } from '../../../src/sound';
import { a11yState } from '../../../src/features/a11y/state';

const COST_ROWS: (keyof CostTableView)[] = ['travel', 'closeUp', 'tool', 'startInterview', 'openTopic', 'press', 'present', 'freeQuestion', 'wrongDeduction', 'hint'];

/** The day's ledger: what is left, what things cost, and ending the day (CONTRACT_V2 §2). */
export default function DayEnd() {
  const t = useT();
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const view = useDesk((s) => s.view)!;
  const { run, pending } = useAction();
  const { clock, lab } = view;
  const investigating = view.phase === 'investigating';
  const lead = view.mode !== 'coop' || !!view.room?.isHost;
  const me = view.team?.members.find((m) => m.isYou);
  const running = lab.jobs.filter((j) => j.status === 'running');
  const openInterviews = view.suspects.filter((s) => s.interview.open);
  // warm tonight's report illustration while the player reads the ledger (one image, fetched not decoded)
  const tonight = reportArt(caseArtKey(view.case.id, view.scenes.map((sc) => sc.art)), clock.day);
  useEffect(() => { preload([tonight]); }, [tonight]);

  const [costsOpen, setCostsOpen] = useState(false);
  const reduce = useReduceMotion();
  // the time card going down into the clock's slot when it is punched
  const punch = useSharedValue(0);
  const cardStyle = useAnimatedStyle(() => ({ transform: [{ translateY: punch.value * 22 }], opacity: 1 - punch.value * 0.15 }));
  const endDay = async () => {
    if (pending) return;
    haptic('land');
    playSound('stamp'); // W28-S: the time card punched (a stamp, not a key)
    punch.value = reduce ? 1 : withSequence(withTiming(1, { duration: 160, easing: Easing.in(Easing.quad) }), withTiming(0.92, { duration: 90 }));
    const r = await run('end', 'end-day');
    if (!r) { punch.value = withTiming(0, { duration: 200 }); return; }
    if (!r) return;
    const day = r.event.report?.day ?? clock.day;
    router.replace(`/desk/${sessionId}/report?day=${day}&fresh=1`);
  };

  return (
    <Screen>
      <TopBar eyebrow={t('desk.strip.day', { d: clock.day, n: clock.days })} title={t('desk.dayEnd.title')} />

      {/* W27-B: the day as a punched time card (in, now, out) under the station clock, not a dashboard counter */}
      <Slip tone="manila" tilt={-0.6} inner={s.card}>
        <View style={s.cardHead}>
          <Text style={s.cardTitle}>{t('w27b.punch.card')}</Text>
          <Text style={s.cardNo}>{view.case.caseNumber} · {t('desk.strip.day', { d: clock.day, n: clock.days })}</Text>
        </View>
        <View style={s.cardBody}>
          <ClockFace minutes={toMinutes(clock.timeLabel)} size={96} rim="ink" arc={{ from: toMinutes(clock.dayStart), to: toMinutes(clock.dayStart) + (clock.minutesPerDay || 480) }} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <FlipDigits text={clock.timeLabel} size={26} />
            <Text style={[s.left, clock.dayOver && { color: color.stamp }]}>
              {clock.dayOver ? t('desk.dayEnd.over') : t('desk.strip.left', { time: fmtMinutes(t, clock.remainingToday) })}
            </Text>
          </View>
        </View>
        <View style={s.punchTable}>
          {[
            { k: t('w27b.punch.in'), v: clock.dayStart, ink: true },
            { k: t('w27b.punch.now'), v: clock.timeLabel, ink: true },
            { k: t('w27b.punch.out'), v: clock.dayEnd, ink: false },
          ].map((row) => (
            <View key={row.k} style={s.punchCell}>
              <Text style={s.punchKey}>{row.k}</Text>
              <Text style={[s.punchVal, !row.ink && { color: material.pencil } /* W29-T: pencilled in, not inked (was 35 % ink, 1.9:1) */]}>{row.v}</Text>
            </View>
          ))}
        </View>
        {/* W15-U: the day sheet says what the Clock star needs (PLAYTEST_V7 change 2) */}
        {clock.clockStar?.state === 'open' && investigating ? (
          <View style={s.star} testID="day-end-star">
            <Text style={s.starLine}>
              {clock.clockStar.work !== undefined
                ? t(clock.clockStar.by.day === clock.day ? 'desk.strip.starWorkToday' : 'desk.strip.starWork', { d: clock.clockStar.by.day, time: fmtMinutes(t, clock.clockStar.work) })
                : t('desk.strip.star', { when: clock.clockStar.by.day === clock.day ? t('desk.strip.starToday', { time: clock.clockStar.by.label }) : t('desk.strip.starDay', { d: clock.clockStar.by.day, time: clock.clockStar.by.label }) })}
            </Text>
            <Text style={s.starExplain}>{t(clock.clockStar.work !== undefined ? 'w15.star.explainWork' : 'w15.star.explain')}</Text>
          </View>
        ) : null}
      </Slip>

      <View style={{ height: space.xl }} />
      <WaitCard view={view} />

      {investigating ? (
        <View style={s.machine}>
          <Text style={s.machineTitle}>{clock.lastDay ? t('desk.dayEnd.lastTitle') : t('desk.dayEnd.confirmTitle', { d: clock.day })}</Text>
          <Text style={s.machineText}>
            {clock.remainingToday > 0 ? t('desk.dayEnd.forfeit', { time: fmtMinutes(t, clock.remainingToday) }) : t('desk.dayEnd.nothingLost')}
          </Text>
          {openInterviews.length ? <Text style={s.machineText}>{t('desk.dayEnd.interviewsClose', { names: openInterviews.map((x) => x.name).join(', ') })}</Text> : null}
          {running.length ? (
            <View style={{ marginTop: space.sm, gap: 2 }}>
              <Text style={s.machineText}>{t('desk.dayEnd.labsOvernight')}</Text>
              {running.map((j) => <Text key={j.analysisId} style={s.machineSmall}>· {j.name} — {fmtGameTime(t, j.readyAt, clock.day)}</Text>)}
            </View>
          ) : null}
          {clock.lastDay ? <Text style={[s.machineText, { color: '#E7A3A0' }]}>{t('desk.dayEnd.lastWarning')}</Text> : null}
          {lead ? (
            // the punch: press it and the card goes down into the clock (heavy haptic, the press), then the day ends
            <View style={s.slotWrap}>
              <View style={s.slot} pointerEvents="none" />
              <Animated.View style={[s.stubWrap, cardStyle]} pointerEvents="none">
                <View style={s.stub}><Text style={s.stubText}>{t('w27b.punch.card')} · {clock.day}</Text></View>
              </Animated.View>
              <Pressable
                onPress={endDay}
                disabled={pending === 'end'}
                accessibilityRole="button"
                accessibilityLabel={clock.lastDay ? t('desk.dayEnd.endLast') : t('desk.dayEnd.end', { d: clock.day })}
                testID="day-end-punch"
                style={({ pressed }) => [s.lever, clock.dayOver && s.leverHot, pressed && { transform: [{ translateY: 2 }] }]}
              >
                <Icon name="moon" size={18} tint="#F4EBDD" />
                <Text style={s.leverText}>{pending === 'end' ? '…' : clock.lastDay ? t('desk.dayEnd.endLast') : t('desk.dayEnd.end', { d: clock.day })}</Text>
                <Text style={s.leverSub}>{t('w27b.punch.hold')}</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <T v="small" style={{ marginTop: space.lg, color: color.amber }}>{me?.done ? t('coop.team.done') : t('desk.dayEnd.leadOnly')}</T>
              {me ? (
                <Button
                  label={me.done ? t('coop.team.resume') : t('coop.team.doneBtn')}
                  kind={me.done ? 'secondary' : 'primary'}
                  icon="moon"
                  busy={pending === 'done'}
                  disabled={me.done && (me.remaining <= 0 || clock.dayOver)}
                  onPress={async () => { const r = await run('done', 'done', { done: !me.done }); if (r && !me.done) router.back(); }}
                  style={{ marginTop: space.sm }}
                />
              ) : null}
            </>
          )}
          <Button label={t('desk.dayEnd.keep')} kind="ghost" onPress={() => router.back()} style={{ marginTop: space.sm }} />
        </View>
      ) : (
        <Slip tone="carbon" edge="torn" inner={{ padding: space.lg }}><Text style={{ ...typed, fontSize: 12.5, lineHeight: 19 }}>{t('desk.dayEnd.closed')}</Text></Slip>
      )}

      {/* the price list stays folded away until asked for */}
      <Pressable
        onPress={() => { tap(); playSound('page'); setCostsOpen((o) => !o); }}
        accessibilityRole="button"
        {...a11yState({ expanded: costsOpen })}
        style={s.fold}
        testID="day-end-costs"
      >
        <Text style={s.foldText}>{costsOpen ? t('w27b.punch.costsHide') : t('w27b.punch.costs')}</Text>
        <View style={{ transform: [{ rotate: costsOpen ? '-90deg' : '90deg' }] }}><Icon name="chevron" size={16} tint={color.textDim} /></View>
      </Pressable>
      {costsOpen ? (
      <Animated.View entering={FadeIn.duration(200)}>
      <Section title={t('desk.costs.title')}>
        {/* the price list, typed on a sheet: what every move costs on the clock */}
        <Paper style={{ paddingVertical: space.md, paddingHorizontal: space.lg }}>
          {COST_ROWS.map((k) => (
            <View key={k} style={s.costRow}>
              <PaperText style={{ flex: 1 }}>{t(`desk.costs.${k}`)}</PaperText>
              <PaperText mono style={s.cost}>{k === 'travel' ? travelCost(t, view, clock.costs.travel) : fmtCost(t, clock.costs[k])}</PaperText>
            </View>
          ))}
          <View style={s.costRow}>
            <PaperText style={{ flex: 1 }}>{t('desk.costs.lab')}</PaperText>
            <PaperText mono style={s.cost}>{t('desk.costs.labValue')}</PaperText>
          </View>
          <View style={[s.costRow, { borderBottomWidth: 0 }]}>
            <PaperText style={{ flex: 1 }}>{t('desk.costs.wait')}</PaperText>
            {/* co-op: waiting moves your own calendar, not the shared budget (PLAYTEST_V4 §2.9) */}
            <PaperText mono style={s.cost}>{t(view.mode === 'coop' ? 'desk.costs.waitValueCoop' : 'desk.costs.waitValue')}</PaperText>
          </View>
        </Paper>
        <T v="small" style={{ marginTop: space.md }}>{t('desk.costs.note')}</T>
      </Section>
      </Animated.View>
      ) : null}

      <Section title={t('desk.budget.title')}>
        <Eyebrow>{t('desk.budget.line', { spent: fmtMinutes(t, clock.spent), total: fmtMinutes(t, clock.totalBudget) })}</Eyebrow>
      </Section>
    </Screen>
  );
}

const PUNCH_INK = '#4B3A6B';

const s = StyleSheet.create({
  card: { padding: space.lg, paddingTop: space.md },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', borderBottomWidth: 1.5, borderBottomColor: 'rgba(30,29,27,0.7)', paddingBottom: 6 },
  cardTitle: { ...typed, fontFamily: font.monoMedium, fontSize: 13, letterSpacing: 2, textTransform: 'uppercase' },
  cardNo: { ...typed, fontSize: 10.5, color: color.inkDim, textTransform: 'uppercase' },
  cardBody: { flexDirection: 'row', alignItems: 'center', gap: space.lg, marginTop: space.md },
  left: { fontFamily: font.sansMedium, fontSize: 14, lineHeight: 19, color: color.ink, marginTop: space.sm },
  punchTable: { flexDirection: 'row', marginTop: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderLeftWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(30,29,27,0.5)' },
  punchCell: { flex: 1, paddingVertical: 6, paddingHorizontal: 8, borderRightWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(30,29,27,0.5)' },
  punchKey: { ...typed, fontSize: 9.5, letterSpacing: 1.2, color: color.inkDim, textTransform: 'uppercase' },
  punchVal: { fontFamily: font.monoMedium, fontSize: 17, color: PUNCH_INK, marginTop: 2, transform: [{ rotate: '-1deg' }] },
  star: { marginTop: space.md, paddingTop: space.sm, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(30,29,27,0.35)' },
  starLine: { ...hand, fontSize: 15, lineHeight: 20, color: M.pencilRed },
  starExplain: { fontFamily: font.sans, fontSize: 12, lineHeight: 17, color: color.inkDim, marginTop: 2 },
  machine: {
    padding: space.lg, borderRadius: 8, backgroundColor: M.bakeliteHi, borderWidth: 1, borderColor: '#3A2E24',
    shadowColor: '#000', shadowOpacity: 0.55, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 4
  },
  machineTitle: { fontFamily: font.serif, fontSize: 20, lineHeight: 25, color: '#EFE6D3' },
  machineText: { fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: '#C9BEAA', marginTop: space.sm },
  machineSmall: { fontFamily: font.mono, fontSize: 11.5, lineHeight: 17, color: '#A99D88' },
  slotWrap: { marginTop: space.xl, alignItems: 'stretch' },
  slot: { alignSelf: 'center', width: '62%', height: 6, borderRadius: 3, backgroundColor: '#050403', borderTopWidth: 1, borderTopColor: '#000', borderBottomWidth: 1, borderBottomColor: M.brassLo },
  stubWrap: { position: 'absolute', alignSelf: 'center', top: -18, width: '54%', height: 22, overflow: 'hidden' },
  stub: { height: 22, backgroundColor: M.manila, borderTopLeftRadius: 2, borderTopRightRadius: 2, alignItems: 'center', justifyContent: 'center' },
  stubText: { ...typed, fontSize: 9.5, letterSpacing: 1.2, color: color.inkDim, textTransform: 'uppercase' },
  lever: {
    marginTop: space.md, minHeight: 60, borderRadius: 6, alignItems: 'center', justifyContent: 'center', paddingVertical: space.sm,
    backgroundColor: '#5A2328', borderWidth: 1, borderColor: '#8C3A40', borderBottomWidth: 4, borderBottomColor: '#2E1114',
  },
  leverHot: { backgroundColor: '#7E3237' },
  leverText: { fontFamily: font.sansBold, fontSize: 16, color: '#F4EBDD', marginTop: 2 },
  leverSub: { fontFamily: font.mono, fontSize: 10, letterSpacing: 1.4, color: 'rgba(244,235,221,0.7)', textTransform: 'uppercase', marginTop: 1 },
  fold: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48, marginTop: space.xl, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  foldText: { fontFamily: font.mono, fontSize: 11.5, letterSpacing: 1.4, color: color.textDim, textTransform: 'uppercase' },
  costRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.paperEdge },
  cost: { fontFamily: font.monoMedium, color: color.stamp },
});

/**
 * W23 (PLAYTEST_V11): travel is priced per place (10 min across the island, an hour across the water); the sheet said
 * a flat 30 min that no button on the map ever showed. It now gives the range the map shows.
 */
function travelCost(t: Translate, view: InvestigationView, fallback: number): string {
  const costs = view.map.places.map((p) => p.travelCost).filter((m) => m > 0);
  if (!costs.length) return fmtCost(t, fallback);
  const lo = Math.min(...costs);
  const hi = Math.max(...costs);
  return lo === hi ? fmtCost(t, lo) : `${fmtCost(t, lo)} – ${fmtCost(t, hi)}`;
}
