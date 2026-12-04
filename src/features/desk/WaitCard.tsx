// Let time pass on purpose (PLAYTEST_V2 §7.3): until the next lab result, until a suspect's hours, or 30/60 minutes.
// Waiting costs exactly the minutes waited (POST /v2/wait); the server lists what can be waited for in clock.waits.
// W27-B: the options are a row of clock faces, each showing the stretch of time it would spend (a wedge on the dial
// from now), instead of a stack of centred ghost buttons.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { InvestigationView } from '../../../shared/api';
import { Section, T } from '../../components/ui';
import { fmtMinutes, useT } from '../../i18n';
import { haptic } from '../../feel';
import { color, font, space } from '../../theme/tokens';
import { useAction } from './useAction';
import { ClockFace, M, toMinutes } from './materials';

export function WaitCard({ view, compact }: { view: InvestigationView; compact?: boolean }) {
  const t = useT();
  const { run, pending } = useAction();
  const w = view.clock.waits;
  const lead = view.mode !== 'coop' || !!view.room?.isHost;
  if (!w || !lead || view.phase !== 'investigating') return null;
  const options: { key: string; label: string; minutes: number; body: { minutes?: number; until?: string } }[] = [];
  if (w.lab !== undefined) options.push({ key: 'lab', label: t('desk.wait.lab'), minutes: w.lab, body: { until: 'lab' } });
  for (const s of w.suspects) {
    const name = view.suspects.find((x) => x.id === s.id)?.name.split(' ')[0] ?? s.id;
    options.push({ key: s.id, label: t('desk.wait.suspect', { name }), minutes: s.minutes, body: { until: s.id } });
  }
  if (compact && options.length === 0) return null;
  for (const m of [30, 60]) if (m <= w.max && m >= w.min) options.push({ key: `m${m}`, label: t('desk.wait.minutes', { time: fmtMinutes(t, m) }), minutes: m, body: { minutes: m } });
  if (!options.length) return null;
  const now = toMinutes(view.clock.timeLabel);
  return (
    <Section title={t('w27b.wait.title')}>
      <View style={s.grid}>
        {options.map((o) => {
          const busy = pending === `wait:${o.key}`;
          const fixed = !!o.body.minutes;
          return (
            <Pressable
              key={o.key}
              onPress={() => { haptic('select'); run(`wait:${o.key}`, 'wait', o.body); }}
              disabled={!!pending}
              accessibilityRole="button"
              accessibilityLabel={fixed ? o.label : `${o.label} · ${fmtMinutes(t, o.minutes)}`}
              style={({ pressed }) => [s.face, pressed && { transform: [{ scale: 0.97 }] }, busy && { opacity: 0.6 }]}
              testID={`wait-${o.key}`}
            >
              <ClockFace minutes={now} size={38} arc={{ from: now, to: now + o.minutes }} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={s.label} numberOfLines={3}>{busy ? '…' : o.label}</Text>
                {fixed ? null : <Text style={s.time} numberOfLines={1}>{fmtMinutes(t, o.minutes)}</Text>}
              </View>
            </Pressable>
          );
        })}
      </View>
      <T v="small" style={{ marginTop: space.sm, marginBottom: space.lg, color: color.textFaint }}>{t('desk.wait.note')}</T>
    </Section>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  face: {
    width: '48.5%', minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 8, paddingVertical: 8,
    borderRadius: 6, backgroundColor: M.bakeliteHi, borderWidth: 1, borderColor: '#3A2E24',
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2
  },
  label: { fontFamily: font.sansMedium, fontSize: 12.5, lineHeight: 16, color: '#E6DCC8' },
  time: { fontFamily: font.monoMedium, fontSize: 11.5, color: M.brassHi, marginTop: 1 },
});
