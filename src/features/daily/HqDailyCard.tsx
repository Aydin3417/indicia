// The daily cold case on the headquarters desk: today's number, solved / unsolved, the streak. Reads GET /v2/daily
// (no writes) every time HQ comes into focus; quietly renders nothing if the request fails.
// W17: also the hook on the verdict (`compact`): unsolved → the streak it keeps alive; settled → the countdown to
// tomorrow's case next to the streak.
import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import type { DailyView } from '../../../shared/api';
import { api } from '../../api/client';
import { fmtCountdown, useT } from '../../i18n';
import { dailyHook } from '../../state/dailyHook';
import { Eyebrow, T, tap } from '../../components/ui';
import { Icon } from '../../components/Icon';
import { color, font, radius, space } from '../../theme/tokens';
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
  const label = st === 'solved' ? t('daily.hq.solved') : st === 'failed' ? t('daily.hq.failed')
    : st === 'unopened' ? t('daily.hq.unopened') : t('daily.hq.open');
  const tint = st === 'solved' ? color.greenBright : st === 'failed' ? color.burgundyBright : color.amber;
  const n = view.streak.current;
  const hook = dailyHook(st, n, view.msToNext, got.fetchedAt, Date.now());
  const streakText = n > 0 ? `🔥 ${t(n === 1 ? 'daily.hq.streak_one' : 'daily.hq.streak', { n })}` : '';
  const extra = hook.done
    ? [t('w17.daily.nextIn', { time: fmtCountdown(t, hook.msLeft) }), streakText].filter(Boolean)
    : hook.keep > 0 ? [`🔥 ${t('w17.daily.keep', { n: hook.keep })}`] : [];

  return (
    <Pressable
      onPress={() => { tap(); router.push('/daily'); }}
      accessibilityRole="button"
      accessibilityLabel={[`${t('daily.hq.title')} #${view.number}. ${label}`, ...extra].join(' · ')}
      style={({ pressed }) => [s.card, compact && { marginTop: space.md }, first && { marginTop: 0, marginBottom: space.xl }, pressed && { backgroundColor: color.elevated }]}
      testID="daily-hook"
    >
      <View style={s.num}>
        <Text style={s.hash}>#</Text>
        <Text style={s.numText}>{view.number}</Text>
        {/* W25-D: what is new on the desk today, pinned to the file number like a tab */}
        {st === 'unopened' && !compact ? <Text style={s.new} numberOfLines={1}>{t('daily.hq.new')}</Text> : null}
      </View>
      <View style={{ flex: 1 }}>
        <Eyebrow>{t('daily.hq.title')}</Eyebrow>
        <T v="heading" numberOfLines={1} style={{ marginTop: 2 }}>{view.case.title}</T>
        <View style={s.meta}>
          <View style={[s.dot, { backgroundColor: tint }]} />
          <T v="small" style={{ color: tint }}>{label}</T>
        </View>
        {/* V9: the hook on its own line, so a wrap never starts a line with "·"; a streak to keep reads in amber */}
        {extra.length > 0 && (
          <T v="small" style={{ marginTop: 2, color: hook.done ? color.textDim : color.amber }}>{extra.join(' · ')}</T>
        )}
        {/* W25-D: the week strip, once there is a week to show */}
        {!compact && view.week && view.streak.played > 0 ? <View style={{ marginTop: space.sm }}><WeekStrip week={view.week} compact /></View> : null}
      </View>
      <Icon name="chevron" size={16} tint={color.textDim} />
    </Pressable>
  );
}

const s = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.xl, padding: space.md,
    borderWidth: 1, borderColor: color.border, borderLeftWidth: 2, borderLeftColor: color.burgundy, borderRadius: radius.md,
    backgroundColor: color.surface,
  },
  num: { width: 52, height: 52, borderRadius: radius.sm, backgroundColor: color.paper, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  hash: { fontFamily: font.mono, fontSize: 12, color: color.stamp, marginTop: 4 },
  numText: { fontFamily: font.serifBold, fontSize: 22, color: color.ink },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4, flexWrap: 'wrap' },
  dot: { width: 6, height: 6, borderRadius: 3 },
  new: {
    position: 'absolute', top: -8, left: -6, right: -6, textAlign: 'center', fontFamily: font.monoMedium, fontSize: 9, letterSpacing: 1.2,
    textTransform: 'uppercase', color: color.bg, backgroundColor: color.amber, paddingVertical: 1, borderRadius: radius.sm, overflow: 'hidden',
  },
});
