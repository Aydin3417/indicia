import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming, Easing } from 'react-native-reanimated';
import type { ClockView, Composure, SuspectV2View } from '../../../shared/api';
import { Icon } from '../../components/Icon';
import { PortraitPrint } from '../../art/components';
import { nextStage, portraitArt, preload } from '../../art';
import { color, font, radius, space } from '../../theme/tokens';
import { duration, type Say } from './useStrings';
import { CardSlam, Flash, InkStamp, TickCount, useJolt, usePushIn, useReduceMotion } from '../../feel/juice';
import { feel } from './feel';
import { FlightTo } from '../../feel/flight';
import { lastHour, pipChange } from '../../feel/kinds';

const STAGES: Composure[] = ['composed', 'uneasy', 'strained', 'breaking'];
export const composureTint: Record<Composure, string> = {
  composed: color.greenBright, uneasy: color.amber, strained: color.burgundyBright, breaking: color.stamp,
};

/**
 * The interview's hero (ART_BIBLE §7): the suspect's portrait as a print pinned above the exchange, switching
 * expression with their composure. Name, composure and patience sit on a charcoal band across its foot; the clock
 * and the way out sit in its top corners. Tap the print to fold it to a strip (more room for the transcript).
 */
export function SuspectHeader({ suspect, clock, notebookCount, say, onLeave, onNotebook, reactKey, costFlash, width, height, compact, onToggle, stage: stageOverride, slam, caught, bristle }: {
  suspect: SuspectV2View; clock: ClockView; notebookCount: number; say: Say; onLeave: () => void;
  /** wave 9: the notebook counter opens the notebook inside the room */
  onNotebook?: () => void;
  /** bump to make the portrait react (a break) */
  reactKey: number;
  costFlash: { n: number; key: number } | null;
  width: number;
  height: number;
  compact: boolean;
  onToggle: () => void;
  /** wave 10: the expression to show (held on the old one for a beat after a break), default the suspect's composure */
  stage?: Composure;
  /** wave 10 (ui.md C1): the item just presented, slammed onto the print on a break */
  slam?: { key: number; label: string; sub?: string } | null;
  /** W18-J: bumps when the suspect is caught in a lie (the print flinches under a brass flash) */
  caught?: number | null;
  /** W41-C1: bumps when a miss cost patience (the print flinches under a burgundy flare) */
  bristle?: number | null;
}) {
  const { interview } = suspect;
  const stage = stageOverride ?? suspect.composure;
  // the print jolts 4 px as the card lands (reduce motion: no jolt)
  const jolt = useJolt(slam?.key, 4, 200);
  // W18-J: caught in a lie is a smaller, sharper flinch than a break, at once (reduce motion: none)
  const flinch = useJolt(Math.max(caught ?? 0, bristle ?? 0), 3, 0);
  // W27-D: on a break the camera pushes in on the face (1 -> 1.06 over 500 ms) and stays there while the expression
  // changes, so the tell fills the frame; it settles back once the beat is over. Reduce motion: none.
  const push = usePushIn(slam?.key, 1.06, { inMs: 500, holdMs: 1100, outMs: 900, delay: 120, originY: 0.4, height });
  // W41-C1 (P1#13, P2#6): one source of truth for how they are holding up: the composure stage drives the face and the
  // meter; the tone of a single answer stays on that answer in the transcript, never as a standing mood under the name
  const sub = suspect.occupation;
  // warm the next expression so a break lands without a blank frame
  useEffect(() => { preload([portraitArt(suspect.id, suspect.composure), portraitArt(suspect.id, nextStage(suspect.composure))]); }, [suspect.id, suspect.composure]);
  const printW = Math.max(0, width - space.md * 2);
  if (compact) {
    // folded: the face as a small print beside the name, the exchange gets the screen
    return (
      <View style={[s.wrap, s.compact, { minHeight: height }]}>
        <Pressable onPress={onLeave} hitSlop={8} style={s.chipBtn} accessibilityRole="button" accessibilityLabel={say('interview.leave')} testID="interview-leave">
          <Icon name="back" size={20} tint={color.text} />
        </Pressable>
        <Pressable onPress={onToggle} accessibilityRole="button" accessibilityLabel={say('interview.portrait.open')} style={s.compactBody} testID="interview-portrait">
          <View>
            <FlightTo id={`face:${suspect.id}`}><PortraitPrint id={suspect.id} stage={stage} width={52} height={66} reactKey={reactKey} initials={suspect.initials} tone={suspect.portraitTone} anchorY={0.45} style={s.mini} /></FlightTo>
            <BreakFlash reactKey={reactKey} />
            <Flash trigger={caught ?? 0} tint={color.amber} peak={0.28} duration={480} />
            <Flash trigger={bristle ?? 0} tint={color.burgundyBright} peak={0.24} duration={520} />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={s.name} numberOfLines={1}>{suspect.name}</Text>
            <View style={[s.bandRow, s.meterRow, { marginTop: 4, gap: space.sm }]}>
              <ComposureMeter value={stage} say={say} />
              <Patience n={interview.patience} max={interview.maxPatience} say={say} bare />
            </View>
            <LastHour on={lastHour(clock.remainingToday, clock.dayOver)}>
              <Text style={[s.clockLeft, lastHour(clock.remainingToday, clock.dayOver) && s.clockLate]} numberOfLines={2} accessibilityLabel={lateA11y(clock, say, `${clock.timeLabel}, ${say('interview.left', { time: duration(say, clock.remainingToday) })}`)}>
                {clock.timeLabel} · {say('interview.left', { time: duration(say, clock.remainingToday) })}
              </Text>
            </LastHour>
          </View>
        </Pressable>
        <View style={{ position: 'absolute', right: space.md, top: 6 }}><CostFlash flash={costFlash} say={say} /></View>
      </View>
    );
  }
  return (
    <View style={[s.wrap, { height }]}>
      <Pressable onPress={onToggle} accessibilityRole="button" accessibilityLabel={say(compact ? 'interview.portrait.open' : 'interview.portrait.fold')} style={StyleSheet.absoluteFill} testID="interview-portrait">
        <Animated.View style={[s.print, jolt]}>
          <Animated.View style={[StyleSheet.absoluteFill, flinch]}>
            <Animated.View style={[StyleSheet.absoluteFill, push]}>
              <FlightTo id={`face:${suspect.id}`} fill>
              <PortraitPrint
                id={suspect.id} stage={stage} width={printW} height={height - space.sm} reactKey={reactKey}
                initials={suspect.initials} tone={suspect.portraitTone} anchorY={compact ? 0.62 : 0.4}
              />
              </FlightTo>
            </Animated.View>
          </Animated.View>
          <BreakFlash reactKey={reactKey} />
          <Flash trigger={caught ?? 0} tint={color.amber} peak={0.22} duration={480} />
          <Flash trigger={bristle ?? 0} tint={color.burgundyBright} peak={0.2} duration={520} />
          {caught ? (
            // W18-J: the contradiction's stamp, smaller and brass (a lie noted, not a break). W27-D: off the face, down
            // on the print's foot just above the name band, where the eye goes next
            <View key={caught} pointerEvents="none" style={[s.caughtAt, { bottom: BAND_H + 12, alignItems: 'flex-end', paddingRight: space.md }]}>
              <InkStamp label={say('interview.log.caught')} tint={color.amber} size={16} rotate={-6} delay={60} style={s.caughtStamp} testID="interview-caught-stamp" />
            </View>
          ) : null}
          {slam ? <BreakBeat key={slam.key} slam={slam} say={say} height={height} /> : null}
        </Animated.View>
      </Pressable>

      <View style={s.topRow} pointerEvents="box-none">
        <Pressable onPress={onLeave} hitSlop={8} style={s.chipBtn} accessibilityRole="button" accessibilityLabel={say('interview.leave')} testID="interview-leave">
          <Icon name="back" size={20} tint={color.text} />
        </Pressable>
        {/* W37-B (B6): in the last hour of the day the chip turns red and its "left" line breathes (reduce motion: still) */}
        <View style={[s.clockChip, lastHour(clock.remainingToday, clock.dayOver) && s.clockChipLate]} pointerEvents="none" testID="interview-clock">
          <Text style={s.clockTime}>{say('interview.day', { d: clock.day, n: clock.days })} · {clock.timeLabel}</Text>
          <LastHour on={lastHour(clock.remainingToday, clock.dayOver)}>
            <Text style={[s.clockLeft, (clock.remainingToday < 60 || lastHour(clock.remainingToday, clock.dayOver)) && s.clockLate]} numberOfLines={1} accessibilityLabel={lateA11y(clock, say, say('interview.left', { time: duration(say, clock.remainingToday) }))}>
              {say('interview.left', { time: duration(say, clock.remainingToday) })}
            </Text>
          </LastHour>
          <CostFlash flash={costFlash} say={say} />
        </View>
      </View>

      <View style={s.band} pointerEvents="box-none">
        <View style={s.bandRow} pointerEvents="box-none">
          <View style={{ flex: 1, minWidth: 0 }} pointerEvents="none">
            <Text style={s.name} numberOfLines={1}>{suspect.name}</Text>
            {!compact ? <Text style={s.sub} numberOfLines={2}>{sub}</Text> : null}
          </View>
          <Pressable onPress={onNotebook} disabled={!onNotebook} hitSlop={{ top: 2, bottom: 2, left: 10, right: 10 }} style={COUNTER_PAD} accessibilityRole="button" accessibilityLabel={say('interview.notebook.open')} testID="interview-notebook-counter">
            <NotebookCounter count={notebookCount} say={say} />
          </Pressable>
        </View>
        <View style={[s.bandRow, s.meterRow, { marginTop: compact ? 4 : space.sm }]} pointerEvents="none">
          <ComposureMeter value={stage} say={say} />
          <Patience n={interview.patience} max={interview.maxPatience} say={say} />
        </View>
      </View>
    </View>
  );
}

/**
 * The breakthrough beat over the print (wave 10, ui.md C1): the presented card slams on (1.25 → 1), the print jolts,
 * and a burgundy CRACKED stamp rotates in over the face; the new expression follows after the stamp (InterviewScreen
 * holds the old one for a beat).
 */
function BreakBeat({ slam, say }: { slam: { key: number; label: string; sub?: string }; say: Say; height: number }) {
  // W27-D: the card slams onto the table edge of the print (its foot, above the name band), never across the face, and
  // the CRACKED stamp lands on the card itself; both lift away together while the face changes behind them
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <CardSlam label={slam.label} sub={slam.sub} hold={900} style={{ bottom: BAND_H + 10, minWidth: 220 }} testID="interview-slam">
        <View style={s.cardStamp}>
          <InkStamp label={say('w10.cracked' as never)} tint={color.stamp} size={17} rotate={-9} delay={300} testID="interview-cracked" />
        </View>
      </CardSlam>
    </View>
  );
}

/** The burgundy edge that flares on a break (with the print's flinch). */
function BreakFlash({ reactKey }: { reactKey: number }) {
  const glow = useSharedValue(0);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    glow.value = withSequence(withTiming(1, { duration: 120 }), withTiming(0, { duration: 900 }));
  }, [reactKey, glow]);
  const st = useAnimatedStyle(() => ({ opacity: glow.value }));
  return <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, s.flash, st]} />;
}

function CostFlash({ flash, say }: { flash: { n: number; key: number } | null; say: Say }) {
  const p = useSharedValue(0);
  useEffect(() => {
    if (!flash) return;
    p.value = 0;
    p.value = withTiming(1, { duration: 1100, easing: Easing.out(Easing.quad) });
  }, [flash?.key, flash, p]);
  const st = useAnimatedStyle(() => ({ opacity: p.value === 0 ? 0 : 1 - p.value, transform: [{ translateY: 10 * p.value }] }));
  if (!flash) return null;
  return <Animated.Text style={[s.costFlash, st]}>−{say('interview.minutes', { n: flash.n })}</Animated.Text>;
}

/**
 * Composure as four bars. W27-D: when it drops, the bars that go step down one by one from the right (a red tick
 * each, 170 ms apart, a light tap on each), instead of all at once.
 */
function ComposureMeter({ value, say }: { value: Composure; say: Say }) {
  const idx = STAGES.indexOf(value);
  const filled = 4 - idx; // composed = 4 bars, breaking = 1
  const prev = useRef(filled);
  const [from, setFrom] = useState(filled);
  useEffect(() => {
    if (prev.current !== filled) { setFrom(prev.current); prev.current = filled; }
  }, [filled]);
  const tint = composureTint[value];
  return (
    <View style={{ flexGrow: 1, flexShrink: 0, flexDirection: 'row', alignItems: 'center', gap: space.sm }} accessibilityLabel={`${say('interview.composure')}: ${say(`interview.composure.${value}` as never)}`}>
      <View style={{ flexDirection: 'row', gap: 3 }}>
        {STAGES.map((_, i) => (
          <Bar key={i} on={i < filled} tint={tint} lostAt={i < from && i >= filled ? (from - 1 - i) * 170 : -1} />
        ))}
      </View>
      <Text style={[s.meterValue, { color: tint }]}>{say(`interview.composure.${value}` as never)}</Text>
    </View>
  );
}

function Bar({ on, tint, lostAt }: { on: boolean; tint: string; lostAt: number }) {
  const reduce = useReduceMotion();
  const k = useSharedValue(0);
  const sc = useSharedValue(1);
  useEffect(() => {
    if (lostAt < 0) return;
    // the bar flares red, jumps and goes out
    k.value = withDelay(lostAt, withSequence(withTiming(1, { duration: 60 }), withTiming(0, { duration: 520 })));
    if (!reduce) sc.value = withDelay(lostAt, withSequence(withTiming(1.9, { duration: 70 }), withSpring(1, { damping: 9 })));
    const h = setTimeout(() => feel('light'), lostAt);
    return () => clearTimeout(h);
  }, [lostAt, reduce, k, sc]);
  const flare = useAnimatedStyle(() => ({ opacity: k.value }));
  const jump = useAnimatedStyle(() => ({ transform: [{ scaleY: sc.value }] }));
  return (
    <Animated.View style={[s.bar, { backgroundColor: on ? tint : 'rgba(232,229,222,0.16)' }, jump]}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: color.burgundyBright, borderRadius: 1 }, flare]} />
    </Animated.View>
  );
}

function Patience({ n, max, say, bare }: { n: number; max: number; say: Say; bare?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }} accessible accessibilityLabel={say('interview.patienceA11y', { n, max })}>
      {bare ? null : <Text style={s.meterLabel}>{say('interview.patience')}</Text>}
      <View style={{ flexDirection: 'row', gap: 4, alignItems: 'center' }}>
        {Array.from({ length: max }, (_, i) => <Pip key={i} on={i < n} />)}
      </View>
    </View>
  );
}

/**
 * One patience pip. W37-B (B6): a pip that is lost cracks (it flares red, jumps, a hairline crack runs across it and
 * the ink drains out; a lost pip keeps its crack), and one given back (a break, a gentle question) refills: the ink
 * wells up from the centre with a warm flash and the crack closes. Reduce motion: the end state at once.
 */
function Pip({ on }: { on: boolean }) {
  const reduce = useReduceMotion();
  const sc = useSharedValue(1);
  const fill = useSharedValue(on ? 1 : 0);
  const crack = useSharedValue(on ? 0 : 1);
  const flash = useSharedValue(0);
  const prev = useRef(on);
  const [tint, setTint] = useState<string>(color.burgundyBright);
  useEffect(() => {
    const change = pipChange(prev.current, on);
    prev.current = on;
    if (!change) return;
    if (reduce) { fill.value = on ? 1 : 0; crack.value = on ? 0 : 1; return; }
    if (change === 'crack') {
      setTint(color.burgundyBright);
      flash.value = withSequence(withTiming(1, { duration: 70 }), withTiming(0, { duration: 520 }));
      sc.value = withSequence(withTiming(1.9, { duration: 120 }), withSpring(1, { damping: 10 }));
      crack.value = withDelay(60, withTiming(1, { duration: 160, easing: Easing.out(Easing.quad) }));
      fill.value = withDelay(140, withTiming(0, { duration: 320, easing: Easing.in(Easing.quad) }));
    } else {
      setTint(color.amber);
      flash.value = withSequence(withTiming(0.9, { duration: 120 }), withTiming(0, { duration: 700 }));
      crack.value = withTiming(0, { duration: 200 });
      fill.value = withTiming(1, { duration: 460, easing: Easing.out(Easing.back(2.4)) });
      sc.value = withSequence(withTiming(1.35, { duration: 220 }), withSpring(1, { damping: 9 }));
    }
  }, [on, reduce, sc, fill, crack, flash]);
  useEffect(() => () => { cancelAnimation(sc); cancelAnimation(fill); cancelAnimation(crack); cancelAnimation(flash); }, [sc, fill, crack, flash]);
  const box = useAnimatedStyle(() => ({ transform: [{ scale: sc.value }] }));
  const ink = useAnimatedStyle(() => ({ opacity: Math.min(1, fill.value * 1.2), transform: [{ scale: Math.max(0, fill.value) }] }));
  const line = useAnimatedStyle(() => ({ opacity: crack.value * 0.9, transform: [{ rotate: '-52deg' }, { scaleX: crack.value }] }));
  const glow = useAnimatedStyle(() => ({ opacity: flash.value }));
  return (
    <Animated.View style={[s.pip, s.pipOff, box]}>
      <Animated.View style={[StyleSheet.absoluteFill, s.pipInk, ink]} />
      <Animated.View style={[s.pipCrack, line]} />
      <Animated.View pointerEvents="none" style={[s.pipGlow, { backgroundColor: tint }, glow]} />
    </Animated.View>
  );
}

/** W38-S: the clock line's spoken form; in the last hour it says so ("45 min left. Last hour of the day"). */
function lateA11y(clock: ClockView, say: Say, text: string): string | undefined {
  return lastHour(clock.remainingToday, clock.dayOver) ? `${text}. ${say('interview.lastHourA11y')}` : undefined;
}

/** W37-B (B6): the last hour's breathing (opacity 1 → 0.5 → 1, 1.6 s). Reduce motion or outside the hour: still. */
function LastHour({ on, children }: { on: boolean; children: ReactNode }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(1);
  useEffect(() => {
    if (on && !reduce) p.value = withRepeat(withSequence(withTiming(0.5, { duration: 800, easing: Easing.inOut(Easing.sin) }), withTiming(1, { duration: 800, easing: Easing.inOut(Easing.sin) })), -1);
    else { cancelAnimation(p); p.value = 1; }
    return () => cancelAnimation(p);
  }, [on, reduce, p]);
  const st = useAnimatedStyle(() => ({ opacity: p.value }));
  // W38-S: a label on this wrapper was never read (a plain view is not an accessibility element, and in the folded
  // header the portrait button's own label covers it); the clock line itself says "last hour" (lateA11y)
  return <Animated.View style={st}>{children}</Animated.View>;
}

/** W18-J: the count ticks (bump + brass flash + a light tap) as the flying chip arrives, not when the reply lands. */
function NotebookCounter({ count, say }: { count: number; say: Say }) {
  return (
    <View style={s.nb} accessibilityLabel={`${say('interview.notebook')}: ${count}`}>
      <Icon name="note" size={15} tint={color.amber} />
      <TickCount value={count} delay={NOTE_LAND_MS} style={s.nbText} onTick={() => feel('light')} testID="interview-notebook-count" />
    </View>
  );
}

/** InterviewScreen's FlyChip reaches the counter after about this long. */
const NOTE_LAND_MS = 600;

/** W39-A: the counter is 28 pt tall; its pressable box grows to 44 (8 pt each way, given back by the margin) */
const COUNTER_PAD = { paddingVertical: 8, marginVertical: -8 } as const;

const BAND = 'rgba(14,15,16,0.86)';
/** about how tall the name band at the print's foot is (name, occupation, meters) */
const BAND_H = 92;
const s = StyleSheet.create({
  wrap: { backgroundColor: color.bg, overflow: 'hidden' },
  compact: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: space.md, paddingVertical: 4, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.border },
  compactBody: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: space.md, minHeight: 66 },
  mini: { borderRadius: radius.sm, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge },
  print: {
    position: 'absolute', left: space.md, right: space.md, top: space.sm, bottom: 0, borderRadius: radius.sm, overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
  },
  caughtAt: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  // a darker ground under the brass so it reads on a lit painting
  caughtStamp: { backgroundColor: 'rgba(14,15,16,0.62)' },
  cardStamp: { position: 'absolute', right: -14, top: -16 },
  flash: { borderWidth: 2, borderColor: color.burgundyBright, borderRadius: radius.sm },
  topRow: { position: 'absolute', left: space.md + 8, right: space.md + 8, top: space.sm + 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  chipBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: BAND, alignItems: 'center', justifyContent: 'center' },
  clockChip: { backgroundColor: BAND, borderRadius: radius.md, paddingHorizontal: 10, paddingVertical: 6, alignItems: 'flex-end' },
  clockTime: { fontFamily: font.monoMedium, fontSize: 12, color: color.text, letterSpacing: 0.4 },
  clockLeft: { fontFamily: font.mono, fontSize: 11, color: color.textDim, marginTop: 1 },
  costFlash: { position: 'absolute', right: 10, bottom: -18, fontFamily: font.monoMedium, fontSize: 12, color: color.amber },
  band: {
    position: 'absolute', left: space.md, right: space.md, bottom: 0, backgroundColor: BAND, paddingHorizontal: space.md,
    paddingTop: space.sm, paddingBottom: space.sm + 2, borderBottomLeftRadius: radius.sm, borderBottomRightRadius: radius.sm,
  },
  bandRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  // W39-A: at large text the composure word ("Angespannt") and the patience pips no longer share one cut line: the
  // pips drop under the word when both do not fit
  meterRow: { flexWrap: 'wrap', rowGap: 4 },
  name: { fontFamily: font.serif, fontSize: 21, lineHeight: 25, color: color.text },
  sub: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: color.textDim },
  meterLabel: { fontFamily: font.mono, fontSize: 9.5, letterSpacing: 1.2, color: color.textFaint, textTransform: 'uppercase' },
  meterValue: { fontFamily: font.sansMedium, fontSize: 12.5 },
  bar: { width: 16, height: 5, borderRadius: 1 },
  pip: { width: 9, height: 9, borderRadius: 5 },
  pipOn: { backgroundColor: color.text },
  pipOff: { borderWidth: 1, borderColor: 'rgba(232,229,222,0.35)', backgroundColor: 'transparent' },
  pipInk: { borderRadius: 5, backgroundColor: color.text, margin: -1 },
  pipCrack: { position: 'absolute', left: -1, top: 3, width: 9, height: 1.2, borderRadius: 1, backgroundColor: color.burgundyBright },
  pipGlow: { position: 'absolute', left: -4, top: -4, width: 15, height: 15, borderRadius: 8 },
  clockChipLate: { borderWidth: 1, borderColor: 'rgba(214,92,98,0.75)' },
  clockLate: { color: color.burgundyBright },
  nb: { flexDirection: 'row', alignItems: 'center', gap: 5, borderWidth: 1, borderColor: 'rgba(232,229,222,0.2)', borderRadius: radius.md, paddingHorizontal: 8, height: 28 },
  nbText: { fontFamily: font.monoMedium, fontSize: 13, color: color.text },
});
