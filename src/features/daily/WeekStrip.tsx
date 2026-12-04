// W25-D: the week strip — the seven days ending today, oldest first, one ink cell each. Shared by the daily screen
// (with the days-off line under it) and the HQ card (compact). The server decides every status (DailyView.week).
import { StyleSheet, Text, View } from 'react-native';
import type { DailyStreak, DailyWeekDay } from '../../../shared/api';
import { useLocale, useT } from '../../i18n';
import { Eyebrow, T } from '../../components/ui';
import { color, font, radius, space } from '../../theme/tokens';
import { weekStatusKey, weekdayShort } from './notice';

/** `onPaper`: the inks for a manila or paper ground (the HQ docket slip) instead of the dark desk. */
export function WeekStrip({ week, compact, onPaper }: { week: DailyWeekDay[]; compact?: boolean; onPaper?: boolean }) {
  const t = useT();
  const locale = useLocale();
  const size = compact ? 18 : 30;
  const label = week.map((w) => `${weekdayShort(w.day, locale)} ${t(weekStatusKey(w))}`).join(', ');
  return (
    <View style={[s.row, compact && { gap: 5 }]} accessible accessibilityLabel={`${t('daily.week')}: ${label}`} testID="daily-week">
      {week.map((w, i) => {
        const isToday = i === week.length - 1;
        return (
          <View key={w.day} style={{ alignItems: 'center', gap: 4 }}>
            {compact ? null : <Text style={[s.wd, isToday && { color: color.amber }]}>{weekdayShort(w.day, locale)}</Text>}
            <View style={[s.cell, onPaper && s.cellPaper, { width: size, height: size }, onPaper ? paperCell(w) : cellStyle(w), isToday && (onPaper ? s.todayPaper : s.today)]}>
              <Text style={[s.glyph, compact && { fontSize: 10, lineHeight: 12 }, { color: onPaper ? paperGlyph(w) : glyphColor(w) }]}>{glyph(w)}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

/** Days off as two small ledger marks, plus how to earn the next one. */
export function DaysOff({ streak }: { streak: DailyStreak }) {
  const t = useT();
  const next = streak.nextDayOffIn;
  const line = next <= 0 ? t('daily.dayoff.full') : t(next === 1 ? 'daily.dayoff.next_one' : 'daily.dayoff.next', { n: next });
  return (
    <View style={s.off} accessible accessibilityLabel={`${t('daily.dayoff')} ${t('daily.dayoff.have', { n: streak.daysOff, max: streak.daysOffMax })}. ${line} ${t('daily.dayoff.explain')}`}>
      <View style={s.offHead}>
        <Eyebrow>{t('daily.dayoff')}</Eyebrow>
        <View style={{ flexDirection: 'row', gap: 4 }}>
          {Array.from({ length: streak.daysOffMax }, (_, i) => (
            <View key={i} style={[s.pip, i < streak.daysOff && s.pipOn]} />
          ))}
        </View>
        <T v="small" style={{ color: color.text }}>{t('daily.dayoff.have', { n: streak.daysOff, max: streak.daysOffMax })}</T>
      </View>
      <T v="small" style={{ marginTop: 4 }}>{line} {t('daily.dayoff.explain')}</T>
    </View>
  );
}

function glyph(w: DailyWeekDay): string {
  if (w.covered) return '◐';
  if (w.status === 'solved') return '✓';
  if (w.status === 'failed') return '✕';
  if (w.status === 'missed') return '–';
  return '';
}
function glyphColor(w: DailyWeekDay): string {
  if (w.covered) return color.amber;
  if (w.status === 'solved') return color.bg;
  if (w.status === 'failed') return color.text;
  return color.textDecor;
}
function cellStyle(w: DailyWeekDay) {
  if (w.covered) return { borderColor: color.amber, backgroundColor: 'rgba(184,154,98,0.12)' };
  if (w.status === 'solved') return { backgroundColor: color.greenBright, borderColor: color.greenBright };
  if (w.status === 'failed') return { backgroundColor: color.burgundy, borderColor: color.burgundy };
  if (w.status === 'before') return { borderColor: color.borderSoft, borderStyle: 'dashed' as const };
  return null;
}

function paperGlyph(w: DailyWeekDay): string {
  if (w.covered) return '#6E531F';
  if (w.status === 'solved' || w.status === 'failed') return color.paper;
  return color.inkDim;
}
function paperCell(w: DailyWeekDay) {
  if (w.covered) return { borderColor: '#6E531F', backgroundColor: 'rgba(110,83,31,0.12)' };
  if (w.status === 'solved') return { backgroundColor: '#4B6A50', borderColor: '#4B6A50' };
  if (w.status === 'failed') return { backgroundColor: color.stamp, borderColor: color.stamp };
  if (w.status === 'before') return { borderStyle: 'dashed' as const };
  return null;
}

const s = StyleSheet.create({
  cellPaper: { borderColor: 'rgba(43,39,34,0.45)' },
  todayPaper: { borderColor: color.stamp, borderWidth: 1.5 },
  row: { flexDirection: 'row', gap: 8, alignItems: 'flex-end' },
  wd: { fontFamily: font.mono, fontSize: 10.5, color: color.textFaint, letterSpacing: 0.5 },
  cell: { borderRadius: radius.sm, borderWidth: 1, borderColor: color.border, alignItems: 'center', justifyContent: 'center' },
  today: { borderColor: color.amber, borderWidth: 1.5 },
  glyph: { fontFamily: font.monoMedium, fontSize: 14, lineHeight: 16 },
  off: { marginTop: space.md },
  offHead: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  pip: { width: 10, height: 10, borderRadius: 5, borderWidth: 1, borderColor: color.amber },
  pipOn: { backgroundColor: color.amber },
});
