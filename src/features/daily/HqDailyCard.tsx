// The daily cold case on the headquarters desk: today's number, solved / unsolved, the streak. Reads GET /v2/daily
// (no writes) every time HQ comes into focus; quietly renders nothing if the request fails.
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import type { DailyView } from '../../../shared/api';
import { api } from '../../api/client';
import { useT } from '../../i18n';
import { Eyebrow, T, tap } from '../../components/ui';
import { Icon } from '../../components/Icon';
import { color, font, radius, space } from '../../theme/tokens';

export function HqDailyCard() {
  const t = useT();
  const [view, setView] = useState<DailyView | null>(null);
  useFocusEffect(useCallback(() => {
    let live = true;
    api.daily().then((v) => { if (live) setView(v); }).catch(() => undefined);
    return () => { live = false; };
  }, []));
  if (!view) return null;

  const st = view.play.status;
  const label = st === 'solved' ? t('daily.hq.solved') : st === 'failed' ? t('daily.hq.failed')
    : st === 'unopened' ? t('daily.hq.unopened') : t('daily.hq.open');
  const tint = st === 'solved' ? color.greenBright : st === 'failed' ? color.burgundyBright : color.amber;
  const n = view.streak.current;

  return (
    <Pressable
      onPress={() => { tap(); router.push('/daily'); }}
      accessibilityRole="button"
      accessibilityLabel={`${t('daily.hq.title')} #${view.number}. ${label}`}
      style={({ pressed }) => [s.card, pressed && { backgroundColor: color.elevated }]}
    >
      <View style={s.num}>
        <Text style={s.hash}>#</Text>
        <Text style={s.numText}>{view.number}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Eyebrow>{t('daily.hq.title')}</Eyebrow>
        <T v="heading" numberOfLines={1} style={{ marginTop: 2 }}>{view.case.title}</T>
        <View style={s.meta}>
          <View style={[s.dot, { backgroundColor: tint }]} />
          <T v="small" style={{ color: tint }}>{label}</T>
          {n > 0 ? <T v="small">· 🔥 {t(n === 1 ? 'daily.hq.streak_one' : 'daily.hq.streak', { n })}</T> : null}
        </View>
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
});
