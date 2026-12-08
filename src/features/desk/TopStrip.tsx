// The strip that sits above every desk tab: day, wall clock, time left today, the Clock star, lab queue, and the way
// to the prosecutor. Tapping the clock opens the day's ledger (costs + end the day).
// Wave 10 (ui.md B1): one row instead of two. The day sits beside the time, the Clock star is a chip that opens its
// sentence on tap, and while a tab scrolls down the row slims to its essentials (useChrome().collapsed).
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Animated, { Easing, cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming, FadeOutUp, FadeIn } from 'react-native-reanimated';
import { useReduceMotion } from '../../feel/juice';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { InvestigationView } from '../../../shared/api';
import { tap } from '../../components/ui';
import { fmtMinutes, fmtMinutesCompact, useT } from '../../i18n';
import { stripFit, type StripFit } from './stripFit';
import { FitText } from '../../components/FitText';
import { haptic, useFeelCue } from '../../feel';
import { playSound } from '../../sound';
import { isStageFree, useStageFree } from '../../feel/stage';
import { lastHour, quarterTicks, STAR_SETTLE_MS } from './clockFeel';
import { useDesk } from '../../state/desk';
import { useChrome } from './chrome';
import { starChipParts } from './starChip';
import { usePrefs } from '../../state/prefs';
import { color, font, radius, space } from '../../theme/tokens';
import Svg, { Circle, Rect } from 'react-native-svg';
import { ClockFace, FlipDigits, M, toMinutes } from './materials';
import { a11yState } from '../a11y/state';

/** Lab countdown in the strip: "3:30" (hours:minutes). */
const countdown = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

export function TopStrip({ view }: { view: InvestigationView }) {
  const t = useT();
  const inset = useSafeAreaInsets();
  const { clock, lab, phase } = view;
  const base = `/desk/${view.sessionId}`;
  const scale = useSharedValue(1);
  const [spent, setSpent] = useState<{ cost: number; seq: number } | null>(null);

  useFeelCue('tick', (cue) => {
    scale.value = withSequence(withTiming(1.14, { duration: 140 }), withTiming(1, { duration: 260 }));
    setSpent({ cost: cue.event?.cost ?? 0, seq: cue.seq });
    setTimeout(() => setSpent((s) => (s?.seq === cue.seq ? null : s)), 1400);
    // W37-D4: in the last hour of the day, time spent is heard: one clock tick per quarter hour of a spend over 15 min
    // (the feel layer already ticked once; these are the rest), each with a detent under the thumb
    const extra = quarterTicks(cue.event?.cost ?? 0, view.clock.remainingToday, view.phase === 'investigating');
    for (let i = 0; i < extra; i++) setTimeout(() => { playSound('tick'); haptic('select'); }, 300 + i * 190);
  });
  const timeStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  // the next result to come in (server: lab.nextReady), possibly after tonight
  const nextLab = lab.nextReady;
  const frac = clock.minutesPerDay ? clock.remainingToday / clock.minutesPerDay : 0;
  const waiting = phase === 'awaiting_finale';
  const dayOver = clock.dayOver && phase === 'investigating';
  // co-op (wave 5): only the lead ends the day; everyone else says they are done and the day closes by itself
  const me = view.team?.members.find((m) => m.isYou);
  const follower = view.mode === 'coop' && !view.room?.isHost && !!me;
  const act = useDesk((st) => st.act);
  const [busy, setBusy] = useState(false);
  const overLabel = follower ? (me!.done ? t('coop.team.done') : t('coop.team.doneBtn')) : t('desk.strip.endDay');
  const onClock = async () => {
    tap();
    if (dayOver && follower && !me!.done && !busy) {
      setBusy(true);
      try { await act('done', { done: true }); } finally { setBusy(false); }
      return;
    }
    router.push(`${base}/day-end`);
  };

  const collapsed = useChrome((st) => st.collapsed);
  const [starOpen, setStarOpen] = useState(false);
  // W15-U: the first time a player meets a live Clock star, its sentence and what it needs stay open under the
  // strip until they say "got it" (PLAYTEST_V7: the only star whose rule was never shown before the verdict)
  const prefsReady = usePrefs((p) => p.ready);
  const starTaught = usePrefs((p) => p.coached.includes('clockStar'));
  // W17: in the tutorial the star's rule waited on top of the very first screen, ahead of "start at the scene". It now
  // comes when it matters: once the first deduction is filed and the charge is the next thing to do.
  const starTime = !view.case.tutorial || view.deductions.some((d) => d.status === 'confirmed');
  // W24-P (PLAYTEST_V12 #8): and not while a big moment owns the screen; it used to push the strip down while the
  // DEDUCTION HELD stamp was landing. It comes in once the stamp has settled.
  const stageFree = useStageFree();
  // Once up it stays up until "got it", even if another moment claims the stage meanwhile.
  const [starShown, setStarShown] = useState(false);
  const starDue = prefsReady && !starTaught && starTime && view.clock.clockStar?.state === 'open' && phase === 'investigating';
  // W37-D4 (J-1, [07]): queued on the stage. The confirmed view arrives a moment before the stamp claims the stage, so
  // "free right now" let the banner in on top of CONFIRMED. It now waits until the stage has stayed free for 3 s after
  // the star became due (and after any stamp, break or verdict), then checks once more.
  useEffect(() => {
    if (!starDue || !stageFree || starShown) return;
    const id = setTimeout(() => { if (isStageFree()) setStarShown(true); }, STAR_SETTLE_MS);
    return () => clearTimeout(id);
  }, [starDue, stageFree, starShown]);
  // W41 (P1#4): a slow tutorial player could reach the verdict before the first deduction held, so the rule never came.
  // A tap on the chip before the rule has been learnt opens the full explainer (with "got it"), not the bare line.
  const [asked, setAsked] = useState(false);
  const teachStar = prefsReady && !starTaught && view.clock.clockStar?.state === 'open' && phase !== 'closed' && ((starDue && starShown) || asked);
  const learnStar = () => { tap(); usePrefs.getState().markCoached('clockStar'); setStarOpen(false); setAsked(false); };
  useEffect(() => {
    if (!starOpen) return;
    const h = setTimeout(() => setStarOpen(false), 5000);
    return () => clearTimeout(h);
  }, [starOpen]);
  // the bare time left (the bar under it says "left"; "4 sa 40 dk kaldı" did not fit beside the star chip at 375 pt)
  // W31 (RC1-05): beside a wide chip (co-op "MESAI ★ 2 sa 25", lab "1 ready") the time left had 7–28 pt for "3 sa 45"
  // (38) and showed "4" or "5 …". When the text does not fit, the small clock face gives way (the flip digits still say
  // the time); it comes back once there is room for both. Measured, so it holds for every language and chip.
  const [room, setRoom] = useState(0);
  const [need, setNeed] = useState(0);
  // W33-QA (RC2): then the lab chip's "1 ready" gives way to "1" (./stripFit.ts)
  const [fit, setFit] = useState<StripFit>({ faceOff: false, labShort: false });
  const [labW, setLabW] = useState({ full: 0, now: 0 });
  const FACE = 30 + 7;
  const canShort = lab.ready > 0 && !collapsed;
  useEffect(() => {
    const next = stripFit(fit, { room, need, face: FACE, labDrop: Math.max(0, labW.full - labW.now), canShort });
    if (next.faceOff !== fit.faceOff || next.labShort !== fit.labShort) setFit(next);
  }, [room, need, fit, FACE, labW, canShort]);
  const faceOff = fit.faceOff;
  const labShort = fit.labShort && canShort;
  // W39-A: the folded strip's row is 34 pt; its three chips reach 44 to the finger (5 pt into the strip's own padding)
  // W39-A gave the folded row's chips 5 pt of hit slop up and down; W40-A: as padding (taken back by a negative margin)
  // on a see-through pressable round each chip, so the web, which ignores hitSlop, has the 44 pt target too
  const hit = collapsed ? s.hitFolded : null;
  const leftText = waiting ? t('desk.strip.investigationOver') : dayOver ? overLabel : fmtMinutesCompact(t, clock.remainingToday);

  const nowMin = toMinutes(clock.timeLabel);
  // W37-D4 (C-4): the last hour of a working day reads as pressure, not as a number
  const late = lastHour(clock.remainingToday, phase === 'investigating' && !dayOver);
  const dayMinutes = clock.minutesPerDay || 480;
  return (
    <View style={[s.wrap, { paddingTop: inset.top + (collapsed ? 4 : 6), paddingBottom: collapsed ? 5 : space.sm + 1 }]} testID="desk-strip">
      {/* W27-B: one brass-and-bakelite desk rail instead of four grey boxes; the brass edge runs under it */}
      <View style={s.rail} pointerEvents="none" />
      <View style={[s.row, { height: collapsed ? 34 : 44 }]}>
        <Pressable
          onPress={onClock}
          style={({ pressed }) => [s.clockHit, hit, { opacity: pressed ? 0.8 : 1 }]}
          accessibilityRole="button"
          // W38-S: the red last hour is said as well as shown
          accessibilityLabel={`${late ? `${t('w27b.strip.lastHour')}. ` : ''}${t('desk.strip.a11yClock', { d: clock.day, n: clock.days, time: clock.timeLabel, left: fmtMinutes(t, clock.remainingToday) })}`}
          testID="strip-clock"
        >
          <View style={[s.clock, dayOver && s.clockOver, late && s.clockLate]}>
          {collapsed || faceOff ? null : <ClockFace minutes={nowMin} size={30} arc={{ from: toMinutes(clock.dayStart), to: toMinutes(clock.dayStart) + dayMinutes }} />}
          <View>
            {collapsed ? null : <Text style={s.day} numberOfLines={1}>{t('desk.strip.day', { d: clock.day, n: clock.days })}</Text>}
            <Animated.View style={timeStyle}>
              <FlipDigits text={clock.timeLabel} size={collapsed ? 12 : 14} />
            </Animated.View>
          </View>
          <View style={{ flex: 1, minWidth: 0 }} onLayout={(e) => setRoom(Math.round(e.nativeEvent.layout.width))}>
            {/* W39-A: when even without the face and the long lab chip the time left does not fit (360 pt at 1.35x: "1 h …"),
                it shrinks to fit instead of losing its tail */}
            <FitText style={[s.left, dayOver && { color: color.text }, late && { color: '#F0A49A' }]} align="left" minScale={0.7}>{leftText}</FitText>
            {/* the text's own width, off-flow and unseen: what the row would need to show it whole */}
            <View style={s.measure} pointerEvents="none" aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              <Text style={[s.left, { alignSelf: 'flex-start' }]} numberOfLines={1} onLayout={(e) => setNeed(Math.ceil(e.nativeEvent.layout.width))}>{leftText}</Text>
            </View>
            {collapsed ? null : <DayRule frac={frac} hours={Math.round(dayMinutes / 60)} late={late} />}
          </View>
          {spent && spent.cost > 0 ? (
            <Animated.Text key={spent.seq} entering={FadeIn.duration(120)} exiting={FadeOutUp.duration(400)} style={s.spent}>
              {t('desk.strip.spent', { time: fmtMinutes(t, spent.cost) })}
            </Animated.Text>
          ) : null}
          </View>
        </Pressable>

        {collapsed ? null : <StarChip view={view} open={starOpen || teachStar} onToggle={teachStar ? learnStar : !starTaught && prefsReady && view.clock.clockStar?.state === 'open' ? () => { tap(); setAsked(true); } : () => { tap(); setStarOpen((o) => !o); }} />}

        <Pressable
          onPress={() => { tap(); router.navigate(`${base}?focus=lab&at=${Date.now()}`); }}
          style={({ pressed }) => [hit, { opacity: pressed ? 0.8 : 1 }]}
          accessibilityRole="button"
          accessibilityLabel={t('desk.strip.a11yLab', { running: lab.running, slots: lab.slots, ready: lab.ready })}
          testID="strip-lab"
        >
          <View style={[s.lab, lab.ready > 0 && s.labReady]}>
          <Canister fill={lab.ready > 0 ? 1 : lab.slots ? lab.running / lab.slots : 0} ready={lab.ready > 0} small={collapsed} />
          <Text
            style={[s.labText, lab.ready > 0 && { color: M.brassHi }]}
            numberOfLines={1}
            onLayout={(e) => { const w = Math.ceil(e.nativeEvent.layout.width); setLabW((o) => (labShort ? { ...o, now: w } : { full: w, now: w })); }}
          >
            {lab.ready > 0 ? (collapsed || labShort ? String(lab.ready) : t('desk.strip.labReady', { n: lab.ready }))
              : nextLab ? countdown(nextLab.minutesLeft)
              : `${lab.running}/${lab.slots}`}
          </Text>
          </View>
        </Pressable>

        <Pressable
          onPress={() => { tap(); router.push(`${base}/finale`); }}
          style={({ pressed }) => [hit, { opacity: pressed ? 0.8 : 1 }]}
          accessibilityRole="button"
          accessibilityLabel={t('desk.strip.a11yFinale')}
          testID="strip-finale"
        >
          <View style={[s.gavel, waiting && s.gavelHot]}><Door hot={waiting} small={collapsed} /></View>
        </Pressable>
      </View>
      {/* W30-G: the first-time explainer is part of the strip: it opens the strip's height smoothly and pushes the page
          down, so it no longer lies over the CONFIRMED deduction (W24's leftover) or the map's "go to the prosecutor".
          It waits for the stamp to settle (stageFree) and comes once. The tapped-open line still hangs over the page
          for its five seconds (W24-N: a tap should not shove the book around). */}
      {teachStar && !collapsed ? (
        <Unfold>
          <StarLine view={view} teach onLearn={learnStar} />
        </Unfold>
      ) : null}
      {starOpen && !teachStar && !collapsed ? (
        <View style={s.drop} pointerEvents="box-none">
          <StarLine view={view} />
        </View>
      ) : null}
    </View>
  );
}

/** Opens to its content's height (measured off-flow first), so whatever is under the strip slides down instead of jumping. */
function Unfold({ children }: { children: ReactNode }) {
  const reduce = useReduceMotion();
  const h = useSharedValue(0);
  const [measured, setMeasured] = useState(false);
  const st = useAnimatedStyle(() => ({ height: h.value }));
  return (
    <Animated.View style={[{ overflow: 'hidden' }, measured ? st : { height: 0 }]}>
      <View
        style={{ position: 'absolute', left: 0, right: 0, top: 0 }}
        onLayout={(e) => {
          const target = e.nativeEvent.layout.height;
          h.value = reduce ? target : withTiming(target, { duration: measured ? 160 : 260, easing: Easing.out(Easing.cubic) });
          setMeasured(true);
        }}
      >
        {children}
      </View>
    </Animated.View>
  );
}

/** The working day as a ruled strip: an hour tick per hour, the spent part shaded in graphite, a pencil tick at now. */
function DayRule({ frac, hours, late }: { frac: number; hours: number; late?: boolean }) {
  const used = 1 - Math.max(0, Math.min(1, frac));
  const low = frac < 0.2;
  // W37-D4: the last hour: a red wash over the rule that breathes (reduced motion: steady red)
  const reduce = useReduceMotion();
  const glow = useSharedValue(0);
  useEffect(() => {
    cancelAnimation(glow);
    if (!late) { glow.value = 0; return; }
    if (reduce) { glow.value = 0.85; return; }
    glow.value = 0.35;
    glow.value = withRepeat(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.sin) }), -1, true);
    return () => cancelAnimation(glow);
  }, [late, reduce, glow]);
  const glowSt = useAnimatedStyle(() => ({ opacity: glow.value }));
  return (
    <View style={s.rule}>
      <View style={[s.ruleUsed, { width: `${used * 100}%` }]} />
      {late ? <Animated.View pointerEvents="none" style={[s.ruleLate, glowSt]} testID="strip-last-hour" /> : null}
      {Array.from({ length: Math.max(1, hours) - 1 }, (_, i) => (
        <View key={i} style={[s.ruleTick, { left: `${((i + 1) / Math.max(1, hours)) * 100}%` }]} />
      ))}
      <View style={[s.pencil, { left: `${used * 100}%` }, low && { backgroundColor: M.pencilRed }]} />
    </View>
  );
}

/** The lab as a pneumatic-tube canister: glass between brass caps, filling with each job on the bench. */
function Canister({ fill, ready, small }: { fill: number; ready: boolean; small?: boolean }) {
  const H = small ? 16 : 22;
  const W = H * 0.55;
  const inner = H - 8;
  const level = Math.max(0, Math.min(1, fill)) * inner;
  return (
    <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Rect x={1.5} y={3} width={W - 3} height={H - 6} rx={1.5} fill="rgba(200,220,230,0.08)" stroke="rgba(220,230,235,0.45)" strokeWidth={0.8} />
      {level > 0 ? <Rect x={2.5} y={4 + inner - level} width={W - 5} height={level} rx={1} fill={ready ? M.brassHi : 'rgba(184,154,98,0.65)'} /> : null}
      <Rect x={0.5} y={0.5} width={W - 1} height={3.2} rx={1} fill={M.brass} />
      <Rect x={0.5} y={H - 3.7} width={W - 1} height={3.2} rx={1} fill={M.brassLo} />
    </Svg>
  );
}

/** The prosecutor's door: a panelled door with a brass plate; it glows burgundy once the case waits on her. */
function Door({ hot, small }: { hot: boolean; small?: boolean }) {
  const H = small ? 20 : 26;
  const W = H * 0.68;
  const line = hot ? 'rgba(255,200,200,0.35)' : 'rgba(227,200,142,0.25)';
  return (
    <Svg width={W} height={H} viewBox="0 0 17 25">
      <Rect x={1} y={1} width={15} height={23.5} rx={0.8} fill={hot ? '#5A2328' : '#2A211B'} stroke={hot ? '#C66E73' : M.brassLo} strokeWidth={1} />
      <Rect x={3.3} y={9} width={10.4} height={6.5} rx={0.4} fill="none" stroke={line} strokeWidth={0.7} />
      <Rect x={3.3} y={17} width={10.4} height={5.5} rx={0.4} fill="none" stroke={line} strokeWidth={0.7} />
      <Rect x={4.2} y={3.2} width={8.6} height={3.6} rx={0.5} fill={M.brass} />
      <Circle cx={13.2} cy={14.5} r={0.95} fill={M.brassHi} />
    </Svg>
  );
}

/** The Clock star folded into the strip (wave 10): "★ 06:15", the latest moment to see the prosecutor and keep it. */
function StarChip({ view, open, onToggle }: { view: InvestigationView; open: boolean; onToggle: () => void }) {
  const t = useT();
  const star = view.clock.clockStar;
  if (!star || view.phase === 'closed') return null;
  // "★ G2 13:00" was cryptic (PLAYTEST_V7): a caption for the day over the time, in words
  const { caption, main } = starChipParts(t, star, view.clock.day);
  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [s.starChip, open && { borderColor: M.brassHi }, { opacity: pressed ? 0.8 : star.state === 'lost' ? 0.6 : 1 }]}
      accessibilityRole="button"
      {...a11yState({ expanded: open })}
      accessibilityLabel={[t('w10.star.a11y'), caption, main.replace(/^[★☆]\s*/, '')].filter(Boolean).join(': ')}
      testID="strip-star-chip"
    >
      <View style={{ alignItems: 'center' }}>
        {caption ? <Text style={s.starChipCaption} numberOfLines={1}>{caption}</Text> : null}
        <Text style={[s.starChipText, star.state === 'lost' && { color: color.textFaint }]} numberOfLines={1}>{main}</Text>
      </View>
    </Pressable>
  );
}

/**
 * W41 (P1#4): the Clock star's rule on the prosecutor's screen, for a player who reaches the charge before the strip
 * ever taught it (a slow tutorial). Same card and "got it" as the strip's; nothing once learnt or once the star is gone.
 */
export function ClockStarTeach({ view }: { view: InvestigationView }) {
  const ready = usePrefs((p) => p.ready);
  const taught = usePrefs((p) => p.coached.includes('clockStar'));
  // only at the prosecutor's desk (before the charge); once the confrontation runs the rule can no longer change a thing
  if (!ready || taught || (view.phase !== 'investigating' && view.phase !== 'awaiting_finale') || view.clock.clockStar?.state !== 'open') return null;
  return (
    <View style={{ paddingHorizontal: space.md }} testID="finale-star-teach">
      <StarLine view={view} teach here onLearn={() => { tap(); usePrefs.getState().markCoached('clockStar'); }} />
    </View>
  );
}

/** The Clock star made legible (PLAYTEST_V2 §7.10): the latest moment to reach the prosecutor and still earn it. */
function StarLine({ view, teach, here, onLearn }: { view: InvestigationView; teach?: boolean; here?: boolean; onLearn?: () => void }) {
  const t = useT();
  const star = view.clock.clockStar;
  if (!star || view.phase === 'closed') return null;
  const today = star.by.day === view.clock.day;
  // co-op: the star is counted in work time (each investigator's budget), not on the wall clock
  const open = star.work !== undefined
    ? t(today ? 'desk.strip.starWorkToday' : 'desk.strip.starWork', { d: star.by.day, time: fmtMinutes(t, star.work) })
    : t('desk.strip.star', { when: today ? t('desk.strip.starToday', { time: star.by.label }) : t('desk.strip.starDay', { d: star.by.day, time: star.by.label }) });
  const text = star.state === 'won' ? t('desk.strip.starWon') : star.state === 'lost' ? t('desk.strip.starLost') : open;
  if (teach && star.state === 'open') {
    return (
      <Animated.View entering={FadeIn.duration(160)} style={s.teach} testID="strip-star-teach">
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={[s.star, { marginTop: 0 }]} testID="strip-star">{text}</Text>
          <Text style={s.starExplain}>{t(here ? 'w41.star.explainHere' : star.work !== undefined ? 'w15.star.explainWork' : 'w15.star.explain')}</Text>
        </View>
        <Pressable onPress={onLearn} hitSlop={8} style={({ pressed }) => [s.gotIt, { opacity: pressed ? 0.7 : 1 }]} accessibilityRole="button" accessibilityLabel={t('w15.star.gotItA11y')} testID="strip-star-got-it">
          <Text style={s.gotItText}>{t('w15.star.gotIt')}</Text>
        </Pressable>
      </Animated.View>
    );
  }
  return (
    <Animated.Text entering={FadeIn.duration(160)} style={[s.star, s.starAlone, star.state === 'lost' && { color: color.textFaint }]} numberOfLines={2} testID="strip-star">{text}</Animated.Text>
  );
}

const s = StyleSheet.create({
  wrap: { backgroundColor: M.bakelite, paddingHorizontal: space.md, zIndex: 30, elevation: 30, shadowColor: '#000', shadowOpacity: 0.6, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  // the brass edge of the rail: a lit top line over a dark bevel
  rail: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 3, borderTopWidth: 1, borderTopColor: M.brassHi, backgroundColor: M.brassLo, opacity: 0.9 },
  drop: { position: 'absolute', top: '100%', left: space.md, right: space.md, zIndex: 30, elevation: 30 },
  row: { flexDirection: 'row', alignItems: 'stretch', gap: 6, maxWidth: 760, width: '100%', alignSelf: 'center' },
  clockHit: { flex: 1, minWidth: 0 },
  hitFolded: { paddingVertical: 5, marginVertical: -5 },
  clock: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 7,
    borderWidth: 1, borderColor: '#3A2E24', borderRadius: radius.md, backgroundColor: M.bakeliteHi, minWidth: 0,
  },
  clockOver: { borderColor: color.burgundyBright, backgroundColor: color.burgundyDeep },
  day: { fontFamily: font.mono, fontSize: 8.5, letterSpacing: 1, color: M.brass, textTransform: 'uppercase', marginBottom: 1 },
  rule: { height: 6, marginTop: 5, backgroundColor: '#D9D0BA', borderRadius: 1, overflow: 'hidden' },
  ruleUsed: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: 'rgba(75,73,67,0.45)' },
  ruleLate: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(196,72,64,0.7)' },
  clockLate: { borderColor: '#8A3A36' },
  ruleTick: { position: 'absolute', top: 0, width: StyleSheet.hairlineWidth, height: 3, backgroundColor: '#5A5448' },
  pencil: { position: 'absolute', top: -1, width: 2, height: 8, marginLeft: -1, backgroundColor: '#2B2925', transform: [{ rotate: '8deg' }] },
  left: { fontFamily: font.sans, fontSize: 11.5, color: '#CFC3AE' },
  measure: { position: 'absolute', left: 0, top: 0, width: 400, opacity: 0 },
  spent: { position: 'absolute', right: 8, top: 2, fontFamily: font.monoMedium, fontSize: 11, color: M.brassHi },
  starChip: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 7, borderWidth: 1, borderColor: M.brassLo,
    borderRadius: radius.md, backgroundColor: M.bakeliteHi, minWidth: 44, justifyContent: 'center',
  },
  starChipText: { fontFamily: font.monoMedium, fontSize: 11.5, color: M.brassHi },
  starChipCaption: { fontFamily: font.mono, fontSize: 8.5, letterSpacing: 0.8, color: '#A99A80', textTransform: 'uppercase', marginBottom: -1 },
  teach: {
    flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: 6, maxWidth: 760, width: '100%', alignSelf: 'center',
    borderWidth: 1, borderColor: color.amber, borderRadius: radius.md, paddingHorizontal: space.sm, paddingVertical: 6, backgroundColor: color.surface,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 5
  },
  starExplain: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: color.textDim, marginTop: 2 },
  // W39-A: 44 pt tall (it was 35): the card beside it is four lines high, so the box has the room
  gotIt: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.md, borderWidth: 1, borderColor: color.borderSoft },
  gotItText: { fontFamily: font.sansMedium, fontSize: 12, color: color.text },
  lab: {
    flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 7, borderWidth: 1, borderColor: '#3A2E24',
    borderRadius: radius.md, backgroundColor: M.bakeliteHi, minWidth: 48, justifyContent: 'center', flex: 1,
  },
  labReady: { borderColor: M.brassHi, backgroundColor: '#3A2C17' },
  labText: { fontFamily: font.monoMedium, fontSize: 12, color: '#CFC3AE' },
  gavel: { flex: 1, width: 44, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#3A2E24', borderRadius: radius.md, backgroundColor: M.bakeliteHi },
  gavelHot: { backgroundColor: color.burgundyDeep, borderColor: color.burgundyBright },
  star: { fontFamily: font.sans, fontSize: 12.5, lineHeight: 17, color: color.amber, marginTop: 6, maxWidth: 760, width: '100%', alignSelf: 'center' },
  // the tapped-open line on its own: a small card of the strip's colour, so the page under it does not show through
  starAlone: {
    backgroundColor: color.bg, borderWidth: StyleSheet.hairlineWidth, borderColor: color.border, borderRadius: radius.md,
    paddingHorizontal: space.sm, paddingVertical: 6, overflow: 'hidden',
  },
});
