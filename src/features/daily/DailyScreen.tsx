// The daily cold case (wave 11, stream D). One file, one statement, one line that cannot be true; three tries.
// The server judges every pick (POST /v2/daily/answer) and only sends the answer and the explanation once the case is
// closed. Same desk language as the rest: the document on paper, the statement as a quote, ink stamps, burgundy/amber.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { router, useFocusEffect } from 'expo-router';
import type { DailyEvent, DailyView } from '../../../shared/api';
import { api, ApiFailure } from '../../api/client';
import { fmtCountdown, quoted, useLocale, useT, type Translate } from '../../i18n';
import { ErrorState, Eyebrow, Hint, Paper, Screen, T, TopBar } from '../../components/ui';
import { PageSkeleton } from '../../components/Skeleton';
import { InkStamp, StarPop, useReduceMotion } from '../../feel/juice';
import { Btn, LandingStamp, Rise, feel } from '../deduction/kit';
import { toast } from '../../state/toasts';
import { color, font, material, radius, space, type } from '../../theme/tokens';
import { Folder, PaperSlip, Typed } from '../../components/paper';
import { playSound } from '../../sound';
import Svg, { Circle, Path } from 'react-native-svg';
import { shareResult } from './share';
import { DailyShareButton } from '../share/ShareButtons';
import { usePrefs } from '../../state/prefs';
import { useShellT } from '../../i18n/shell';
import { askReminderPermission, reminderSupported, syncDailyReminder } from '../../notify/reminder';
import { DaysOff, WeekStrip } from './WeekStrip';
import { dailyNotice, dailyStake } from './notice';
import { a11yState } from '../a11y/state';

type Item = { id: string; text: string; label?: string };

export function DailyScreen() {
  const t = useT();
  const locale = useLocale();
  const [view, setView] = useState<DailyView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [event, setEvent] = useState<DailyEvent['kind'] | null>(null);
  const [receivedAt, setReceivedAt] = useState(Date.now());
  // W29-F: the proof question and the result open below the records, off screen on a phone: after the deciding tap
  // nothing visible changed. The page now scrolls to what just appeared (instantly with reduce motion).
  const scroller = useRef<ScrollViewInstance>(null);
  const [blockY, setBlockY] = useState<number | null>(null);
  const reduce = useReduceMotion();
  useEffect(() => {
    if (blockY === null || (event !== 'right' && event !== 'proved' && event !== 'disproved' && event !== 'failed')) return;
    const id = setTimeout(() => scroller.current?.scrollTo({ y: Math.max(0, blockY - space.lg), animated: !reduce }), reduce ? 0 : 220);
    return () => clearTimeout(id);
  }, [event, blockY, reduce]);

  const take = (v: DailyView) => { setView(v); setReceivedAt(Date.now()); setError(null); };

  const load = useCallback(async () => {
    try {
      take(await api.daily());
    } catch (e) {
      setError(e instanceof ApiFailure ? e.message : t('common.wentWrong'));
    }
  }, [t]);
  useFocusEffect(useCallback(() => { load(); }, [load]));
  // wave 13: keep the "next cold case" reminder in step with the case (closed → schedule, in progress → cancel)
  useEffect(() => { if (view) syncDailyReminder(view).catch(() => undefined); }, [view]);

  const run = async (fn: () => ReturnType<typeof api.dailyStart>) => {
    setBusy(true);
    try {
      const r = await fn();
      take(r.view);
      setEvent(r.event.kind);
      setSelected(null);
      // W27-A: the cold case has its own sounds now: a wrong pick, a right one, a closed file
      if (r.event.kind === 'wrong') playSound('wrong');
      else if (r.event.kind === 'right' || r.event.kind === 'proved') playSound('confirmed');
      else if (r.event.kind === 'failed' || r.event.kind === 'disproved') playSound('lost');
      else playSound('page');
      if (r.event.kind === 'wrong') {
        feel('warning');
        toast({ title: t('daily.wrong'), text: t('daily.wrong.text'), tone: 'alert' });
      } else if (r.event.kind === 'right' || r.event.kind === 'proved') feel('success');
      else if (r.event.kind === 'failed' || r.event.kind === 'disproved') feel('warning');
    } catch (e) {
      toast({ title: e instanceof ApiFailure ? e.message : t('common.wentWrong'), tone: 'alert' });
      if (e instanceof ApiFailure && e.status === 409) load();
    } finally {
      setBusy(false);
    }
  };

  if (error && !view) return <ErrorState message={error} onRetry={load} />;
  if (!view) return <PageSkeleton label={t('daily.loading')} cover={false} />;

  const { play } = view;
  const status = play.status;
  const picking = status === 'open';
  const closed = status === 'solved' || status === 'failed';
  const back = () => (router.canGoBack() ? router.back() : router.replace('/hq'));

  const confirmBar = picking && selected ? (
    <View style={s.footer}>
      <Hint style={{ textAlign: 'center' }}>{t(play.attemptsLeft === 1 ? 'daily.tries_one' : 'daily.tries', { n: play.attemptsLeft })}</Hint>
      <View style={s.footerRow}>
        <Btn label={t('daily.pick.cancel')} kind="ghost" onPress={() => setSelected(null)} style={{ flex: 1 }} />
        <Btn label={t('daily.pick.confirm')} busy={busy} onPress={() => run(() => api.dailyAnswer({ day: view.day, pickId: selected }))} style={{ flex: 1.4 }} />
      </View>
    </View>
  ) : undefined;

  return (
    <Screen texture="desk" footer={confirmBar} scroll={false} padded={false}>
      <ScrollView ref={scroller} contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <TopBar eyebrow={t('daily.eyebrow', { n: view.number })} title={view.case.title} onBack={back} />

      {status === 'unopened' ? (
        <Intro t={t} view={view} busy={busy} onOpen={() => run(() => api.dailyStart())} />
      ) : (
        <>
          <Trail view={view} />
          <Rise>
            <Eyebrow style={s.eyebrow}>{t('daily.premise')}</Eyebrow>
            <T v="bodyDim">{view.case.premise}</T>
          </Rise>

          <Rise delay={80} style={{ marginTop: space.xl }}>
            <Eyebrow style={s.eyebrow}>{t('daily.claim')}</Eyebrow>
            <View style={s.claim}>
              <Text style={s.claimText}>{quoted(view.case.suspect.claim, locale)}</Text>
              <T v="small" style={{ marginTop: space.sm }}>{view.case.suspect.name} · {view.case.suspect.role}</T>
            </View>
          </Rise>

          {picking ? <Hint style={{ marginTop: space.xl }}>{t('daily.pick.hint')}</Hint> : null}

          <Rise delay={160} style={{ marginTop: space.md }}>
            <Paper style={s.paper}>
              <Text style={s.paperKind}>{view.case.document.kindLabel}</Text>
              <Text style={s.paperTitle}>{view.case.document.title}</Text>
              {view.case.document.lines.map((l) => (
                <Line key={l.id} item={l} view={view} selected={selected === l.id} disabled={!picking || busy} onPress={() => setSelected(selected === l.id ? null : l.id)} paper />
              ))}
            </Paper>
          </Rise>

          <Rise delay={220} style={{ marginTop: space.xl }}>
            <Eyebrow style={s.eyebrow}>{t('daily.records')}</Eyebrow>
            <View style={{ gap: space.sm }}>
              {view.case.records.map((r) => (
                <Line key={r.id} item={r} view={view} selected={selected === r.id} disabled={!picking || busy} onPress={() => setSelected(selected === r.id ? null : r.id)} />
              ))}
            </View>
          </Rise>

          <View onLayout={(e) => setBlockY(e.nativeEvent.layout.y)}>
            {status === 'proving' ? <Proving t={t} view={view} busy={busy} onAnswer={(id) => run(() => api.dailyAnswer({ day: view.day, proofId: id }))} /> : null}
            {closed ? <Closed t={t} view={view} fresh={event !== null} receivedAt={receivedAt} onReload={load} onBack={back} /> : null}
          </View>
        </>
      )}
      </ScrollView>
    </Screen>
  );
}

// ─────────────────────────────────────────────────────────── pieces

function Intro({ t, view, busy, onOpen }: { t: Translate; view: DailyView; busy: boolean; onOpen: () => void }) {
  const st = useShellT();
  // W27-A: today's file is a folder on the desk; the week is a desk calendar under it with the streak stamped on its days
  return (
    <Rise style={{ marginTop: space.lg }}>
      <Folder tab={t('daily.eyebrow', { n: view.number })} tone="manila">
        <PaperSlip tone="paper" padded={false} style={s.introSheet}>
          <View style={{ padding: space.lg }}>
            <Text style={s.paperTitle}>{t('daily.intro.title')}</Text>
            <Text style={s.paperBody}>{view.case.premise}</Text>
            <View style={s.rule} />
            <Typed size={12} dim>{t('daily.intro.rules')}</Typed>
          </View>
        </PaperSlip>
      </Folder>
      <Notice t={t} view={view} />
      <Btn label={t('daily.intro.open')} busy={busy} onPress={onOpen} style={{ marginTop: space.xl }} />
      <Hint style={{ marginTop: space.md, textAlign: 'center' }}>{t('daily.intro.same')}</Hint>
      {/* W25-D: a returning detective sees the week, the streak and the days off before opening the file */}
      {view.streak.played > 0 || view.streak.current > 0 ? <StreakRow t={t} view={view} /> : view.week?.length ? (
        <View style={{ marginTop: space.xl }}>
          <Eyebrow style={{ marginBottom: space.sm }}>{st('shell.daily.calendar')}</Eyebrow>
          <WeekStrip week={view.week} />
        </View>
      ) : null}
    </Rise>
  );
}

/**
 * Three slots, one per try, in the order they were used: a wrong pick is a burgundy mark, the right one green, unused
 * ones empty — the same order as the share line (🔎🟩). The right pick used to be appended as a fourth slot.
 */
function Trail({ view }: { view: DailyView }) {
  const st = useShellT();
  const slots = Array.from({ length: Math.max(view.maxAttempts, view.play.picks.length) }, (_, i) => view.play.picks[i]);
  // W27-A: the tries are three pencilled rings on the file; a wrong pick is struck through in red pencil, the right one ticked
  return (
    <View style={s.trail} accessibilityLabel={`${st('shell.daily.tries')}: ${view.play.attemptsLeft}`}>
      <Typed size={10} caps style={{ color: color.textDim }}>{st('shell.daily.tries')}</Typed>
      {slots.map((pick, i) => (
        <Svg key={i} width={24} height={24} viewBox="0 0 24 24">
          <Circle cx={12} cy={12} r={8.5} stroke={pick ? (pick.ok ? color.greenBright : '#C46A6A') : color.textFaint} strokeWidth={1.4} fill="none" strokeDasharray={pick ? undefined : '2 2.5'} />
          {pick && !pick.ok ? <Path d="M4 20 L20 4 M5 5 L19 19" stroke="#D27272" strokeWidth={2.2} strokeLinecap="round" /> : null}
          {pick && pick.ok ? <Path d="M6.5 12.5 l3.5 3.5 l7.5 -8" stroke={color.greenBright} strokeWidth={2.2} strokeLinecap="round" fill="none" /> : null}
        </Svg>
      ))}
    </View>
  );
}

function Line({ item, view, selected, disabled, onPress, paper }: {
  item: Item; view: DailyView; selected: boolean; disabled: boolean; onPress: () => void; paper?: boolean;
}) {
  const pick = view.play.picks.find((p) => p.id === item.id);
  const isAnswer = view.play.answerId === item.id;
  const missed = !!pick && !pick.ok;
  const shake = useSharedValue(0);
  const prevMissed = useRef(missed);
  useEffect(() => {
    if (missed && !prevMissed.current) shake.value = withSequence(withTiming(-6, { duration: 50 }), withTiming(6, { duration: 70 }), withTiming(0, { duration: 60 }));
    prevMissed.current = missed;
  }, [missed, shake]);
  const st = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));
  const ink = material.typed;
  return (
    <Animated.View style={st}>
      <Pressable
        onPress={() => { playSound('press'); onPress(); }}
        disabled={disabled || missed}
        accessibilityRole="button"
        {...a11yState({ selected, disabled: disabled || missed })}
        style={({ pressed }) => [
          paper ? s.line : s.record,
          selected && (paper ? s.lineSelected : s.recordSelected),
          isAnswer && (paper ? s.lineAnswer : s.recordAnswer),
          pressed && !disabled ? { opacity: 0.75 } : null,
        ]}
      >
        {item.label ? <Text style={s.recordLabel}>{item.label}</Text> : null}
        <Text style={[paper ? s.lineText : s.recordText, { color: missed ? color.inkDim : ink }, missed && s.struck]}>{item.text}</Text>
        {missed ? <Text style={s.missMark}>✕</Text> : null}
      </Pressable>
    </Animated.View>
  );
}

function Proving({ t, view, busy, onAnswer }: { t: Translate; view: DailyView; busy: boolean; onAnswer: (id: string) => void }) {
  const proof = view.play.proof;
  if (!proof) return null;
  return (
    <Rise style={s.block}>
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: space.lg }}>
        <LandingStamp label={t('daily.stamp.found')} tint={color.greenBright} size="md" />
      </View>
      <Eyebrow style={s.eyebrow} tint={color.amber}>{t('daily.proof.eyebrow')}</Eyebrow>
      <T v="title" style={{ fontSize: 20, lineHeight: 26 }}>{proof.question}</T>
      <View style={{ gap: space.sm, marginTop: space.lg }}>
        {proof.options.map((o, i) => (
          <Pressable
            key={o.id}
            disabled={busy}
            onPress={() => { feel('light'); onAnswer(o.id); }}
            accessibilityRole="button"
            accessibilityLabel={o.text}
            {...a11yState({ disabled: busy, busy })}
            style={({ pressed }) => [s.option, pressed && { backgroundColor: color.elevated }, busy && { opacity: 0.6 }]}
          >
            <Text style={s.optionKey}>{'ABC'[i]}</Text>
            <Text style={s.optionText}>{o.text}</Text>
          </Pressable>
        ))}
      </View>
    </Rise>
  );
}

function Closed({ t, view, fresh, receivedAt, onReload, onBack }: {
  t: Translate; view: DailyView; fresh: boolean; receivedAt: number; onReload: () => void; onBack: () => void;
}) {
  const { play } = view;
  const solved = play.status === 'solved';
  const reduce = useReduceMotion();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(id);
  }, []);
  const left = view.msToNext - (now - receivedAt);
  useEffect(() => {
    if (left <= 0) {
      const id = setTimeout(onReload, 1500);
      return () => clearTimeout(id);
    }
  }, [left <= 0]); // eslint-disable-line react-hooks/exhaustive-deps

  const share = async () => {
    if (!play.share) return;
    api.event('daily_shared', { number: view.number, solved });
    const out = await shareResult(play.share);
    if (out === 'copied') toast({ title: t('daily.copied'), text: play.share, tone: 'neutral' });
    // nothing could be shared or copied (no permission): show the line so it can be copied by hand from the card
    if (out === 'failed') toast({ title: t('daily.shareFailed'), text: play.share, tone: 'neutral' });
  };

  const chosen = play.proof?.chosen;
  const proofRight = play.proof && chosen !== undefined && chosen === play.proof.correct;
  return (
    <View style={s.block}>
      <View style={s.stampRow}>
        <InkStamp label={t(solved ? 'daily.stamp.solved' : 'daily.stamp.failed')} tint={solved ? color.greenBright : color.stamp} delay={fresh && !reduce ? 150 : 0} size={24} />
      </View>
      <Rise delay={fresh ? 450 : 0}>
        <T v="title">{t(solved ? 'daily.solved.title' : 'daily.failed.title')}</T>
        {!solved ? <Hint style={{ marginTop: space.xs }}>{t('daily.failed.text')}</Hint> : null}
        <Notice t={t} view={view} />
        {play.proof && chosen !== undefined ? (
          <Hint style={{ marginTop: space.xs, color: proofRight ? color.greenBright : color.textFaint }}>{t(proofRight ? 'daily.proof.right' : 'daily.proof.wrong')}</Hint>
        ) : null}
        <Eyebrow style={[s.eyebrow, { marginTop: space.xl }]} tint={color.amber}>{t('daily.why')}</Eyebrow>
        <T v="body">{play.explanation}</T>
        {play.proof?.correct ? (
          <Text style={s.proofLine}>→ {play.proof.options.find((o) => o.id === play.proof!.correct)?.text}</Text>
        ) : null}
      </Rise>

      <Rise delay={fresh ? 700 : 0}>
        <StreakRow t={t} view={view} pop={fresh && solved} />
        {play.share ? (
          <View style={s.shareCard}>
            <Text style={s.shareText} selectable>{play.share}</Text>
          </View>
        ) : null}
        {/* W19-S: the picture (Wordle-style grid + streak) first; the text line stays for chat apps */}
        <DailyShareButton view={view} style={{ marginTop: space.md }} />
        <Btn label={t('daily.share')} kind="secondary" onPress={share} style={{ marginTop: space.sm }} />
        {/* W25-D: tomorrow's file by name — the reason to come back, before the reminder offer */}
        <Tomorrow t={t} view={view} left={left} />
        <ReminderAsk view={view} />
        <Btn label={t('daily.back')} kind="ghost" onPress={onBack} style={{ marginTop: space.sm }} />
      </Rise>
    </View>
  );
}

/**
 * Wave 13: the one in-app offer of the morning reminder — after the first closed cold case, never on app start.
 * (W25-D: a failed first case is offered it too; that player is the likeliest not to come back.)
 * Either answer closes it for good; after that the switch lives in Settings only. The OS prompt only follows "Remind me".
 */
function ReminderAsk({ view }: { view: DailyView }) {
  const st = useShellT();
  const asked = usePrefs((p) => p.reminderAsked);
  const on = usePrefs((p) => p.dailyReminder);
  const setPrefs = usePrefs((p) => p.set);
  const [busy, setBusy] = useState(false);
  if (!reminderSupported || asked || on) return null;
  const yes = async () => {
    setBusy(true);
    const ok = await askReminderPermission();
    setBusy(false);
    setPrefs({ reminderAsked: true, dailyReminder: ok });
    api.event('notification_opt_in', { granted: ok, from: 'daily' });
    if (ok) {
      toast({ title: st('shell.notify.on'), tone: 'neutral' });
      syncDailyReminder(view).catch(() => undefined);
    } else {
      toast({ title: st('shell.notify.denied'), text: st('shell.notify.deniedText'), tone: 'neutral' });
    }
  };
  const no = () => {
    setPrefs({ reminderAsked: true });
    api.event('notification_opt_in', { granted: false, from: 'daily', dismissed: true });
  };
  return (
    <Rise style={s.ask}>
      <T v="heading">{st('shell.notify.ask.title')}</T>
      <T v="small" style={{ marginTop: space.xs }}>{st('shell.notify.ask.text')}</T>
      <View style={[s.footerRow, { marginTop: space.md }]}>
        <Btn label={st('shell.notify.ask.no')} kind="ghost" onPress={no} disabled={busy} style={{ flex: 1 }} small />
        <Btn label={st('shell.notify.ask.yes')} kind="secondary" onPress={yes} busy={busy} style={{ flex: 1.4 }} small />
      </View>
    </Rise>
  );
}

function StreakRow({ t, view, pop }: { t: Translate; view: DailyView; pop?: boolean }) {
  const n = view.streak.current;
  return (
    <View style={s.streakPanel}>
      <View style={s.streak}>
        <View style={{ width: 44, alignItems: 'center' }}>
          {pop ? <StarPop on delay={900} size={36} label={String(n)} /> : <Text style={[s.flame, n === 0 && { opacity: 0.3 }]}>🔥</Text>}
        </View>
        <View style={{ flex: 1 }}>
          <Eyebrow>{t('daily.streak')}</Eyebrow>
          <T v="heading">{t(n === 1 ? 'daily.streak.days_one' : 'daily.streak.days', { n })}</T>
        </View>
        {view.streak.best > 0 ? <T v="small">{t('daily.best', { n: view.streak.best })}</T> : null}
      </View>
      {/* W25-D: the week at a glance and the days off that keep a streak through a bad day */}
      {view.week?.length ? (
        <View style={{ marginTop: space.md }}>
          <Eyebrow style={{ marginBottom: space.sm }}>{t('daily.week')}</Eyebrow>
          <WeekStrip week={view.week} />
        </View>
      ) : null}
      {view.streak.daysOffMax ? <DaysOff streak={view.streak} /> : null}
    </View>
  );
}

/** W25-D: one line about days off covering a bad day, or a streak that ended while the player was away. */
function Notice({ t, view }: { t: Translate; view: DailyView }) {
  const n = view.week ? dailyNotice(view) : null;
  if (!n) return null;
  const covered = n.key !== 'daily.lost';
  return (
    <View style={[s.notice, covered && { borderLeftColor: color.amber }]} testID="daily-notice">
      <Text style={[s.noticeMark, { color: covered ? color.amber : color.textFaint }]}>{covered ? '◐' : '·'}</Text>
      <T v="small" style={{ flex: 1, color: covered ? color.text : color.textDim }}>{t(n.key, 'n' in n ? { n: n.n } : undefined)}</T>
    </View>
  );
}

/** W25-D: tomorrow's file — number, title and the kind of paper, with the countdown. Nothing a player could solve. */
function Tomorrow({ t, view, left }: { t: Translate; view: DailyView; left: number }) {
  const next = view.tomorrow;
  const stake = dailyStake(view);
  if (!next) {
    return <Hint style={{ marginTop: space.lg, textAlign: 'center' }}>{left > 0 ? t('daily.next', { time: fmtCountdown(t, left) }) : t('daily.nextSoon')}</Hint>;
  }
  return (
    <View style={s.tomorrow} accessible accessibilityLabel={`${t('daily.tomorrow', { n: next.number })}. ${next.title}. ${left > 0 ? t('daily.next', { time: fmtCountdown(t, left) }) : t('daily.nextSoon')}${stake ? `. ${t(stake.key, 'n' in stake ? { n: stake.n } : undefined)}` : ''}`} testID="daily-tomorrow">
      <View style={s.tomorrowTab}>
        <Text style={s.paperKind}>{t('daily.tomorrow', { n: next.number })}</Text>
        <Text style={[s.paperTitle, { marginBottom: 0, marginTop: 4 }]}>{next.title}</Text>
        <Text style={[s.paperKind, { color: color.inkDim, marginTop: space.sm, letterSpacing: 0.6, textTransform: 'none' }]}>
          {left > 0 ? t('daily.tomorrow.kind', { kind: next.kindLabel, time: fmtCountdown(t, left) }) : t('daily.tomorrow.soon', { kind: next.kindLabel })}
        </Text>
        {stake ? <Text style={s.stake} testID="daily-stake">{t(stake.key, 'n' in stake ? { n: stake.n } : undefined)}</Text> : null}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  scroll: { paddingHorizontal: space.lg, paddingBottom: space.xxxl },
  stake: { fontFamily: font.serifItalic, fontSize: 15, lineHeight: 20, color: color.ink, marginTop: space.sm },
  eyebrow: { marginBottom: space.sm },
  trail: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: space.lg, marginTop: space.xs },
  introSheet: { transform: [{ rotate: '0.6deg' }], marginTop: space.xs },
  claim: { borderLeftWidth: 2, borderLeftColor: color.burgundyBright, paddingLeft: space.md, paddingVertical: space.xs },
  claimText: { ...type.quote },
  paper: { padding: space.lg },
  paperKind: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 1.6, color: color.stamp, textTransform: 'uppercase' },
  paperTitle: { fontFamily: font.serifBold, fontSize: 18, lineHeight: 23, color: color.ink, marginTop: 2, marginBottom: space.md },
  paperBody: { fontFamily: font.sans, fontSize: 14.5, lineHeight: 21, color: color.ink },
  rule: { height: StyleSheet.hairlineWidth, backgroundColor: color.paperEdge, marginVertical: space.md },
  line: { paddingVertical: 7, paddingHorizontal: 8, marginHorizontal: -8, borderRadius: radius.sm, borderWidth: 1, borderColor: 'transparent', flexDirection: 'row', alignItems: 'flex-start', gap: 6 },
  lineSelected: { borderColor: color.amber, backgroundColor: 'rgba(184,154,98,0.16)' },
  lineAnswer: { borderColor: color.green, backgroundColor: 'rgba(116,133,117,0.2)' },
  lineText: { flex: 1, fontFamily: font.mono, fontSize: 12.5, lineHeight: 19 },
  // W27-A: a record is a typed index card (red rule under the label), not a dark row
  record: {
    backgroundColor: material.index, borderWidth: 1.5, borderColor: 'transparent', borderRadius: 2, padding: space.md, paddingRight: space.xl, minHeight: 44,
    shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 2,
  },
  recordSelected: { borderColor: color.amber, backgroundColor: '#F3EBD6', transform: [{ rotate: '-0.6deg' }, { translateY: -2 }] },
  recordAnswer: { borderColor: '#4B6A50' },
  recordLabel: { fontFamily: font.mono, fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase', color: color.stamp, marginBottom: 6, paddingBottom: 4, borderBottomWidth: 1, borderBottomColor: 'rgba(140,47,51,0.35)' },
  recordText: { fontFamily: font.mono, fontSize: 13, lineHeight: 19 },
  struck: { textDecorationLine: 'line-through' },
  missMark: { position: 'absolute', right: 8, top: 6, fontFamily: font.monoMedium, fontSize: 13, color: color.stamp },
  footer: { paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.lg, gap: space.sm, borderTopWidth: StyleSheet.hairlineWidth, borderColor: color.border, backgroundColor: color.bg },
  footerRow: { flexDirection: 'row', gap: space.sm },
  block: { marginTop: space.xxl, paddingTop: space.xl, borderTopWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  stampRow: { alignItems: 'center', marginBottom: space.xl, minHeight: 48, justifyContent: 'center' },
  option: { flexDirection: 'row', alignItems: 'flex-start', gap: space.md, minHeight: 48, padding: space.md, borderWidth: 1, borderColor: color.border, borderRadius: radius.md },
  optionKey: { fontFamily: font.monoMedium, fontSize: 13, lineHeight: 21, color: color.amber },
  optionText: { flex: 1, fontFamily: font.sansMedium, fontSize: 15, lineHeight: 21, color: color.text },
  proofLine: { fontFamily: font.serifItalic, fontSize: 16, lineHeight: 23, color: color.amber, marginTop: space.md },
  streakPanel: { marginTop: space.xl, paddingVertical: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  streak: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  notice: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start', marginTop: space.lg, paddingLeft: space.md, paddingVertical: space.xs, borderLeftWidth: 2, borderLeftColor: color.border },
  noticeMark: { fontFamily: font.monoMedium, fontSize: 14, lineHeight: 20 },
  tomorrow: { marginTop: space.xl, transform: [{ rotate: '-0.6deg' }] },
  tomorrowTab: { backgroundColor: color.paper, borderRadius: radius.sm, padding: space.lg, borderLeftWidth: 3, borderLeftColor: color.stamp, opacity: 0.94 },
  flame: { fontSize: 24 },
  ask: { marginTop: space.xl, padding: space.lg, borderWidth: 1, borderColor: color.border, borderRadius: radius.md, backgroundColor: color.surface },
  shareCard: { marginTop: space.lg, borderWidth: 1, borderStyle: 'dashed', borderColor: color.border, borderRadius: radius.md, padding: space.lg, alignItems: 'center' },
  shareText: { fontFamily: font.monoMedium, fontSize: 15, lineHeight: 22, color: color.text, textAlign: 'center' },
});
