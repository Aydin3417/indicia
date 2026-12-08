// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../../src/components/Crash';
import { frozenWhenAway } from '../../../../src/components/Freeze';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeInDown, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import Svg, { Path, Rect } from 'react-native-svg';
import type { Composure, InvestigationView, SuspectV2View } from '../../../../shared/api';
import { Section, tap } from '../../../../src/components/ui';
import { FaceCrop, PortraitCard, Textured } from '../../../../src/art/components';
import { useDesk } from '../../../../src/state/desk';
import { fmtCost, useT, type Translate } from '../../../../src/i18n';
import { useAction } from '../../../../src/features/desk/useAction';
import { useCollapseOnScroll } from '../../../../src/features/desk/chrome';
import { availabilityLine, fits } from '../../../../src/features/desk/format';
import { color, font, radius, space } from '../../../../src/theme/tokens';
import { TeamMarks } from '../../../../src/features/coop';
import { useDeepLink } from '../../../../src/features/desk/deepLink';
import { Mark, useScrollToMarked } from '../../../../src/features/desk/Marked';
import { Clip, M, PencilLine, Slip, Tally, hand, toMinutes, typed } from '../../../../src/features/desk/materials';
import { useReduceMotion } from '../../../../src/feel/juice';
import { haptic } from '../../../../src/feel';
import { playSound } from '../../../../src/sound';
import { FlightFrom, flyFrom } from '../../../../src/feel/flight';
import { a11yState } from '../../../../src/features/a11y/state';

/** composure as the pencil word on the file: graphite when calm, red pencil once it frays */
const composureInk: Record<Composure, string> = {
  composed: M.graphite, uneasy: '#8A5A22', strained: M.pencilRed, breaking: M.pencilRed,
};

/**
 * People tab: the suspects as file cards on the desk (portrait print clipped on, name typed on a label strip, the
 * mood pencilled in, patience as tally marks, the hours they can be seen as a pinned duty roster). W27-B: the whole
 * card is the tap target; it opens the file, and only the open file carries the one way into the interview room, so
 * four identical red buttons no longer compete on one screen.
 */
function PeopleTab() {
  const t = useT();
  const view = useDesk((s) => s.view)!;
  const onScroll = useCollapseOnScroll();
  // W24: `?focus=<personId>` (from the board) scrolls to that person and marks them
  const focus = useDeepLink('focus');
  const { scroll, content, register } = useScrollToMarked(focus, true);
  const marked = (id: string) => focus?.id === id;
  // the open file: the one the board sent us to, else whoever is in the room, else the first who can be seen now
  const firstNow = view.suspects.find((p) => p.interview.open) ?? view.suspects.find((p) => availabilityLine(t, p, view.clock).now);
  const [openId, setOpenId] = useState<string | null>(focus?.id ?? firstNow?.id ?? null);
  useEffect(() => { if (focus?.id && view.suspects.some((p) => p.id === focus.id)) setOpenId(focus.id); }, [focus?.id, focus?.n]); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (id: string) => {
    if (id === openId) return;
    tap();
    playSound('folder');
    setOpenId(id);
  };
  return (
    <Textured name="desk" style={{ flex: 1 }}>
    <ScrollView ref={scroll} contentContainerStyle={s.page} showsVerticalScrollIndicator={false} testID="desk-people" onScroll={onScroll} scrollEventThrottle={32}>
    <View ref={content} collapsable={false}>
      <Section title={t('desk.people.suspects')} right={<Text style={s.tapHint}>{t('w27b.people.tapHint')}</Text>}>
        <View style={{ gap: space.lg }}>
          {view.suspects.map((p, i) => (
            <View key={p.id} ref={register(p.id)} collapsable={false}>
              <Mark on={marked(p.id)} n={focus?.n} radius={radius.md + 3}>
                <SuspectFile p={p} view={view} t={t} open={openId === p.id} onOpen={() => pick(p.id)} tilt={((i * 37) % 5 - 2) * 0.3} />
              </Mark>
            </View>
          ))}
        </View>
      </Section>
      {view.people.length ? (
        <Section title={t('desk.people.others')}>
          <View style={{ gap: space.md }}>
            {view.people.map((p, i) => (
              <View key={p.id} ref={register(p.id)} collapsable={false}>
              <Mark on={marked(p.id)} n={focus?.n} radius={radius.md + 3}>
              <Slip tilt={i % 2 ? 0.4 : -0.3} inner={s.otherCard}>
                <View style={s.other}>
                  <View style={s.otherPrint}><FaceCrop id={p.id} size={46} initials={p.name.split(' ').map((w) => w[0]).join('').slice(0, 2)} /></View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={s.otherName}>{p.name}</Text>
                    <Text style={s.otherRole}>{p.role}</Text>
                  </View>
                </View>
                <Text style={s.otherText} selectable>{p.description}</Text>
              </Slip>
              </Mark>
              </View>
            ))}
          </View>
        </Section>
      ) : null}
    </View>
    </ScrollView>
    </Textured>
  );
}

function SuspectFile({ p, view, t, open, onOpen, tilt }: { p: SuspectV2View; view: InvestigationView; t: Translate; open: boolean; onOpen: () => void; tilt: number }) {
  const { run, pending } = useAction();
  const reduce = useReduceMotion();
  const a = availabilityLine(t, p, view.clock);
  // wave 9: stepped out a moment ago (no game time since) → back in for free
  const back = p.interview.open || !!p.interview.resumeFree;
  const cost = back ? 0 : view.clock.costs.startInterview;
  const affordable = fits(view.clock, cost);
  const playing = view.phase === 'investigating';
  const canStart = playing && (p.interview.open || (a.now && !p.interview.refusedToday && affordable));
  const go = async () => {
    haptic('medium');
    if (p.interview.open) { flyFrom(`face:${p.id}`); router.push(`/desk/${view.sessionId}/interview/${p.id}`); return; }
    const r = await run(`interview:${p.id}`, 'interview', { suspectId: p.id });
    if (r) { flyFrom(`face:${p.id}`); router.push(`/desk/${view.sessionId}/interview/${p.id}`); }
  };
  const label = back && (p.interview.open || (a.now && !p.interview.refusedToday)) ? t('desk.people.resume')
    : !a.now || p.interview.refusedToday ? t('desk.people.notNow')
    : !affordable ? t('desk.noTime')
    : t('desk.people.interview', { cost: fmtCost(t, cost) });

  // the open file lifts off the desk a little
  const lift = useSharedValue(open ? 1 : 0);
  useEffect(() => { lift.value = reduce ? (open ? 1 : 0) : withSpring(open ? 1 : 0, { damping: 14, stiffness: 180 }); }, [open, reduce, lift]);
  const lifted = useAnimatedStyle(() => ({
    transform: [{ translateY: -3 * lift.value }, { rotate: `${tilt * (1 - lift.value)}deg` }],
    shadowOpacity: 0.35 + 0.3 * lift.value,
    shadowRadius: 5 + 9 * lift.value,
  }));

  return (
    <Animated.View style={[s.fileShadow, lifted]}>
      <Textured name="paper" opacity={0.45} tint={M.manila} style={[s.file, open && s.fileOpen]}>
        {/* the folder itself is the press target; the interview door sits below it, not inside (no button in a button) */}
        <Pressable onPress={onOpen} accessibilityRole="button" {...a11yState({ expanded: open })} accessibilityLabel={`${p.name}. ${t(`composure.${p.composure}`)}. ${a.text}`} testID={`file-${p.id}`}>
          {/* the folder's tab with the case's file word typed on it */}
          <View style={s.fileTab}><Text style={s.fileTabText}>{t('w27b.people.file')} · {p.initials}</Text></View>
          <View style={s.head}>
            <View style={s.printWrap}>
              <View style={s.print}><FlightFrom id={`face:${p.id}`} rotate={-2}><PortraitCard id={p.id} stage={p.composure} width={84} height={110} initials={p.initials} tone={p.portraitTone} /></FlightFrom></View>
              <View style={s.clip}><Clip height={36} /></View>
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              {/* the name typed on a strip of label tape */}
              <View style={s.nameTape}><Text style={s.name} numberOfLines={2}>{p.name}</Text></View>
              {/* W40-A: the file card is where who they are is read: the lines wrap in full (cut at two at large text) */}
              <Text style={s.meta}>{p.age} · {p.occupation}</Text>
              <Text style={s.relation}>{p.relationship}</Text>
              <View style={s.moodRow}>
                <View>
                  <Text style={[s.mood, { color: composureInk[p.composure] }]}>{t(`composure.${p.composure}`).toLowerCase()}</Text>
                  <PencilLine width={64} tint={composureInk[p.composure]} />
                </View>
                <View style={{ alignItems: 'flex-end' }} accessibilityLabel={t('desk.people.patienceA11y', { n: p.interview.patience, max: p.interview.maxPatience })}>
                  <Tally n={p.interview.patience} max={p.interview.maxPatience} tint={M.graphite} size={15} />
                  <Text style={s.tallyLabel}>{t('w27b.people.patience')}</Text>
                </View>
              </View>
            </View>
          </View>
          <Text style={[s.when, a.now && { color: '#35553A' }]}>{a.text}</Text>
          {view.team ? <TeamMarks marks={p.team} heldBy={p.interview.heldBy} kind="person" /> : null}
          {p.availability.length ? <Roster p={p} view={view} t={t} /> : null}
        </Pressable>
          {open ? (
            <Animated.View entering={reduce ? FadeIn.duration(120) : FadeInDown.duration(240)}>
              <Door label={label} enabled={canStart} busy={pending === `interview:${p.id}`} onPress={go} testID={`interview-${p.id}`} />
            </Animated.View>
          ) : null}
      </Textured>
    </Animated.View>
  );
}

/**
 * The hours someone can be seen, as a duty roster pinned to the file: a row per day, a bar across the working day for
 * each window, today's row in ink with a red pencil tick at the current time.
 */
function Roster({ p, view, t }: { p: SuspectV2View; view: InvestigationView; t: Translate }) {
  const start = toMinutes(view.clock.dayStart);
  const end = toMinutes(view.clock.dayEnd) || start + 480;
  const span = Math.max(60, end - start);
  const now = toMinutes(view.clock.timeLabel);
  const days = Array.from({ length: view.clock.days }, (_, i) => i + 1);
  const pct = (m: number) => `${Math.max(0, Math.min(1, (m - start) / span)) * 100}%` as const;
  return (
    <View style={s.roster} accessibilityLabel={p.availability.map((w) => t('desk.people.window', { d: w.day, from: w.from, to: w.to })).join(' · ')}>
      <View style={s.rosterHead}>
        <Text style={s.rosterTitle}>{t('w27b.people.roster')}</Text>
        <Text style={s.rosterHours}>{view.clock.dayStart}–{view.clock.dayEnd}</Text>
      </View>
      {days.map((d) => {
        const today = d === view.clock.day;
        const past = d < view.clock.day;
        return (
          <View key={d} style={[s.rosterRow, past && { opacity: 0.45 }]}>
            <Text style={[s.rosterDay, today && { color: color.ink }]}>{t('desk.strip.day', { d, n: view.clock.days })}</Text>
            <View style={s.track}>
              {p.availability.filter((w) => w.day === d).map((w, k) => (
                <View key={k} style={[s.shift, { left: pct(toMinutes(w.from)), width: `${Math.max(2, ((toMinutes(w.to) - toMinutes(w.from)) / span) * 100)}%` }, today && s.shiftToday]} />
              ))}
              {today ? <View style={[s.nowTick, { left: pct(now) }]} /> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

/** The interview-room door: the open file's one way in, drawn as a door with a brass push plate. */
function Door({ label, enabled, busy, onPress, testID }: { label: string; enabled: boolean; busy: boolean; onPress: () => void; testID: string }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!enabled || busy}
      accessibilityRole="button"
      {...a11yState({ disabled: !enabled, busy })}
      accessibilityLabel={label}
      testID={testID}
      style={({ pressed }) => [s.door, !enabled && s.doorShut, pressed && { transform: [{ scale: 0.985 }] }]}
    >
      <Svg width={26} height={34} viewBox="0 0 26 34">
        <Rect x={1} y={1} width={24} height={32} rx={1} fill={enabled ? '#4A1E22' : '#2A2622'} stroke={enabled ? '#C66E73' : '#5A5249'} strokeWidth={1} />
        <Rect x={4} y={5} width={18} height={10} fill="none" stroke="rgba(255,220,200,0.25)" strokeWidth={0.8} />
        <Rect x={4} y={18} width={18} height={11} fill="none" stroke="rgba(255,220,200,0.25)" strokeWidth={0.8} />
        <Path d="M20 17 h3" stroke={M.brassHi} strokeWidth={2} strokeLinecap="round" />
      </Svg>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={[s.doorLabel, !enabled && { color: '#B8AFA2' }]} numberOfLines={1}>{busy ? '…' : label}</Text>
      </View>
      {enabled ? <Text style={s.doorArrow}>›</Text> : null}
    </Pressable>
  );
}

const s = StyleSheet.create({
  page: { paddingHorizontal: space.lg, paddingBottom: space.xxxl, maxWidth: 760, width: '100%', alignSelf: 'center' },
  tapHint: { fontFamily: font.serifItalic, fontSize: 13, color: color.textFaint },
  fileShadow: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, elevation: 5, borderRadius: 3 },
  file: { borderRadius: 3, padding: space.md, paddingTop: space.md + 4, borderWidth: StyleSheet.hairlineWidth, borderColor: M.manilaEdge },
  fileOpen: { borderColor: '#9C8558' },
  fileTab: { position: 'absolute', right: 14, top: 0, paddingHorizontal: 8, paddingVertical: 2, backgroundColor: '#CDB98D', borderBottomLeftRadius: 3, borderBottomRightRadius: 3 },
  fileTabText: { ...typed, fontSize: 9.5, letterSpacing: 1.2, color: color.inkDim, textTransform: 'uppercase' },
  head: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  printWrap: { transform: [{ rotate: '-2deg' }] },
  print: { borderWidth: 3, borderColor: '#F6F2E8', shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 3, shadowOffset: { width: 0, height: 2 } },
  clip: { position: 'absolute', left: 12, top: -14 },
  nameTape: { alignSelf: 'flex-start', marginTop: 14, backgroundColor: M.tape, paddingHorizontal: 6, paddingVertical: 2, borderWidth: StyleSheet.hairlineWidth, borderColor: '#BDB396', transform: [{ rotate: '-0.6deg' }] },
  name: { ...typed, fontFamily: font.monoMedium, fontSize: 15.5, lineHeight: 20, letterSpacing: 0.2 },
  meta: { fontFamily: font.sans, fontSize: 12.5, lineHeight: 17, color: color.inkDim, marginTop: 6 },
  relation: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: '#7A715F' },
  moodRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: space.sm, gap: space.sm },
  mood: { ...hand, fontSize: 17, lineHeight: 20 },
  tallyLabel: { ...typed, fontSize: 9, letterSpacing: 1, color: '#7A715F', textTransform: 'uppercase', marginTop: 1 },
  when: { fontFamily: font.sansMedium, fontSize: 13, lineHeight: 18, color: color.inkDim, marginTop: space.md },
  roster: { marginTop: space.sm, padding: space.sm, backgroundColor: 'rgba(246,242,232,0.75)', borderWidth: StyleSheet.hairlineWidth, borderColor: '#B7AE98', transform: [{ rotate: '0.4deg' }] },
  rosterHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  rosterTitle: { ...typed, fontSize: 9.5, letterSpacing: 1.2, color: color.inkDim, textTransform: 'uppercase' },
  rosterHours: { ...typed, fontSize: 9.5, color: color.inkDim },
  rosterRow: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 15 },
  rosterDay: { ...typed, width: 58, fontSize: 9.5, color: '#7A715F', textTransform: 'uppercase' },
  track: { flex: 1, height: 7, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(30,29,27,0.4)' },
  shift: { position: 'absolute', top: 1, height: 5, backgroundColor: 'rgba(75,73,67,0.45)' },
  shiftToday: { backgroundColor: 'rgba(53,85,58,0.75)' },
  nowTick: { position: 'absolute', top: -3, width: 2, height: 12, marginLeft: -1, backgroundColor: M.pencilRed, transform: [{ rotate: '10deg' }] },
  door: {
    flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.md, minHeight: 52, paddingHorizontal: space.md,
    backgroundColor: '#6E2A30', borderRadius: 3, borderWidth: 1, borderColor: '#4A1E22',
    shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2
  },
  doorShut: { backgroundColor: '#3A3530', borderColor: '#2A2622' },
  doorLabel: { fontFamily: font.sansBold, fontSize: 15, color: '#F4EBDD' },
  doorArrow: { fontFamily: font.serif, fontSize: 26, lineHeight: 28, color: '#F4EBDD' },
  otherCard: { padding: space.md },
  other: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  otherPrint: { borderWidth: 2, borderColor: '#F6F2E8', transform: [{ rotate: '-2deg' }] },
  otherName: { fontFamily: font.serifBold, fontSize: 16, color: color.ink },
  otherRole: { ...typed, fontSize: 10.5, letterSpacing: 1, color: color.inkDim, textTransform: 'uppercase', marginTop: 2 },
  otherText: { fontFamily: font.sans, fontSize: 13, lineHeight: 19, color: color.inkDim, marginTop: space.sm },
});

// W29-T: a tab that is not in front does not re-render on every view change (src/components/Freeze.tsx)
export default frozenWhenAway(PeopleTab);
