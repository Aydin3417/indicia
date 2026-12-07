// The daily cold case on the headquarters desk: today's number, solved / unsolved, the streak. Reads GET /v2/daily
// (no writes) every time HQ comes into focus; quietly renders nothing if the request fails.
// W17: also the hook on the verdict (`compact`): unsolved → the streak it keeps alive; settled → the countdown to
// tomorrow's case next to the streak.
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import type { DailyView } from '../../../shared/api';
import { api } from '../../api/client';
import { fmtCountdown, useT } from '../../i18n';
import { dailyHook } from '../../state/dailyHook';
import { EvidenceTag, PaperSlip, RubberStamp, Typed } from '../../components/paper';
import { color, font, material, space } from '../../theme/tokens';
import { syncDailyReminder } from '../../notify/reminder';
import { WeekStrip } from './WeekStrip';

/** Today's cold case (GET /v2/daily), fetched whenever the screen comes into focus; null until it arrives or on failure. */
export function useDaily(enabled = true): { view: DailyView; fetchedAt: number } | null {
  const [state, setState] = useState<{ view: DailyView; fetchedAt: number } | null>(null);
  useFocusEffect(useCallback(() => {
    if (!enabled) return undefined;
    let live = true;
    api.daily().then((v) => {
      if (!live) return;
      setState({ view: v, fetchedAt: Date.now() });
      // W25-D: keep the morning note in step from HQ too (a case closed on another screen, a late finish)
      syncDailyReminder(v).catch(() => undefined);
    }).catch(() => undefined);
    return () => { live = false; };
  }, [enabled]));
  return state;
}

/** Re-renders every 30 s while mounted (the countdown moves on by itself). */
function useMinuteTick() {
  const [, setN] = useState(0);
  useEffect(() => {
    const h = setInterval(() => setN((n) => n + 1), 30_000);
    return () => clearInterval(h);
  }, []);
}

export function HqDailyCard({ compact, first, daily }: { compact?: boolean; first?: boolean; daily?: { view: DailyView; fetchedAt: number } | null } = {}) {
  const t = useT();
  const own = useDaily(daily === undefined);
  useMinuteTick();
  const got = daily === undefined ? own : daily;
  if (!got) return null;
  const view = got.view;

  const st = view.play.status;
  // W25-D: what is new on the desk today, as the date stamp the office put on it
  const stamped = st === 'unopened' && !compact;
  const label = st === 'solved' ? t('daily.hq.solved') : st === 'failed' ? t('daily.hq.failed')
    : st === 'unopened' ? t('daily.hq.unopened') : t('daily.hq.open');
  // inks that read on manila
  const tint = st === 'solved' ? '#3F5E44' : st === 'failed' ? color.stamp : '#6E531F';
  const n = view.streak.current;
  const hook = dailyHook(st, n, view.msToNext, got.fetchedAt, Date.now());
  const streakText = n > 0 ? `🔥 ${t(n === 1 ? 'daily.hq.streak_one' : 'daily.hq.streak', { n })}` : '';
  const extra = hook.done
    ? [t('w17.daily.nextIn', { time: fmtCountdown(t, hook.msLeft) }), streakText].filter(Boolean)
    : hook.keep > 0 ? [`🔥 ${t('w17.daily.keep', { n: hook.keep })}`] : [];

  // W27-A: a manila docket slip clipped to the desk: today's number on an evidence tag, NEW as a red date stamp, and
  // the slip lifts under the finger
  return (
    <PaperSlip
      tone="manila"
      fastener="clip"
      tilt={compact ? 0.5 : -0.7}
      onPress={() => router.push('/daily')}
      accessibilityLabel={[`${t('daily.hq.title')} #${view.number}. ${label}`, ...extra].join(' · ')}
      testID="daily-hook"
      style={[{ marginTop: space.xl, marginHorizontal: space.xs }, compact && { marginTop: space.md }, first && { marginTop: space.xs, marginBottom: space.xl }]}
    >
      <View style={s.row}>
        <EvidenceTag label={`#${view.number}`} tone="paper" tilt={-8} string={!compact} style={{ marginLeft: 2 }} />
        <View style={{ flex: 1, minWidth: 0 }}>
          {/* W34-P: the NEW stamp sits in the eyebrow's row, after it, so a long eyebrow (TR, large text) wraps beside
              the stamp instead of running under it */}
          <View style={s.eyebrowRow}>
            <Typed size={9.5} caps red numberOfLines={stamped ? 2 : 1} style={{ flexShrink: 1 }}>{t('daily.hq.title')}</Typed>
            {stamped ? <RubberStamp label={t('daily.hq.new')} tone="red" size="sm" rotate={9} style={s.new} /> : null}
          </View>
          <Text style={s.title} numberOfLines={2}>{view.case.title}</Text>
          <View style={s.meta}>
            <View style={[s.dot, { backgroundColor: tint }]} />
            <Typed size={11.5} style={{ color: tint, flexShrink: 1 }}>{label}</Typed>
          </View>
          {/* V9: the hook on its own line, so a wrap never starts a line with "·" */}
          {extra.length > 0 && (
            <Typed size={11} style={{ marginTop: 2, color: hook.done ? color.inkDim : '#6E531F' }}>{extra.join(' · ')}</Typed>
          )}
          {/* W25-D: the week strip, once there is a week to show */}
          {!compact && view.week && view.streak.played > 0 ? <View style={{ marginTop: space.sm }}><WeekStrip week={view.week} compact onPaper /></View> : null}
        </View>
      </View>
    </PaperSlip>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingTop: 2 },
  title: { fontFamily: font.serifBold, fontSize: 19, lineHeight: 23, color: material.typed, marginTop: 1 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 3, flexWrap: 'wrap' },
  dot: { width: 6, height: 6, borderRadius: 3 },
  eyebrowRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space.sm },
  new: { marginLeft: 'auto', marginTop: -2, marginRight: 2, flexShrink: 0 },
});
