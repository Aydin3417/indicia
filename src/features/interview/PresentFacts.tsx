import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ChipView, FactView, InvestigationView } from '../../../shared/api';
import { color, font, space } from '../../theme/tokens';
import { byTime } from './presentOrder';
import { feel } from './feel';
import type { Say } from './useStrings';
import { a11yState } from '../a11y/state';

/**
 * W37-B (DYNAMICS_AUDIT B7): the present sheet's facts at the Detective assist level, laid out by the clock with no
 * person groups (presentOrder.ts). Pinned facts (package D's `src/state/notes.ts`, passed in as `pins`) come first.
 * Each fact is an index card like the notebook drawer's: the time in pencil, the line in ink.
 */
export function PresentFacts({ view, t, say, picked, onPick, shown, pins }: {
  view: InvestigationView; t: (key: string) => string; say: Say; picked: string | null; onPick: (c: ChipView) => void;
  shown?: ReadonlySet<string>; pins?: readonly string[];
}) {
  const groups = useMemo(() => byTime<FactView>(view.notebook.facts, pins), [view.notebook.facts, pins]);
  const title = (k: 'pinned' | 'timed' | 'untimed') => (k === 'pinned' ? say('interview.present.pinned') : t(k === 'timed' ? 'notebook.group.timed' : 'notebook.group.untimed'));
  if (!groups.length) return <Text style={s.empty}>{t('notebook.noFacts')}</Text>;
  return (
    <View style={{ paddingBottom: space.lg }} testID="present-by-time">
      {groups.map((g) => (
        <View key={g.key} style={{ marginTop: space.md }}>
          <Text style={s.head}>{title(g.key)}</Text>
          <View style={{ gap: 6 }}>
            {g.facts.map((f, i) => {
              const on = picked === f.id;
              const was = shown?.has(f.id);
              return (
                <Pressable
                  key={f.id}
                  onPress={() => { feel('light'); onPick({ type: 'fact', id: f.id, label: f.text }); }}
                  accessibilityRole="button"
                  {...a11yState({ selected: on })}
                  accessibilityLabel={`${f.time ? `${f.time}. ` : ''}${f.text}`}
                  style={[s.card, { transform: [{ rotate: `${i % 3 === 0 ? -0.4 : i % 3 === 1 ? 0.3 : -0.1}deg` }] }, on && s.cardOn]}
                  testID={`present-fact-${f.id}`}
                >
                  <View style={s.rule} />
                  <View style={s.top}>
                    <Text style={s.time}>{f.time ?? '—'}</Text>
                    {was ? <Text style={s.shown}>{t('w30.iv.shown')}</Text> : f.isNew ? <View style={s.newDot} /> : null}
                  </View>
                  <Text style={s.text}>{f.text}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const INK = '#1E1D1B';
const s = StyleSheet.create({
  head: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.4, color: color.textFaint, textTransform: 'uppercase', marginBottom: 6 },
  empty: { fontFamily: font.sans, fontSize: 14, color: color.textFaint, marginTop: space.lg },
  card: {
    backgroundColor: color.paper, borderRadius: 2, paddingHorizontal: 12, paddingTop: 8, paddingBottom: 10, minHeight: 44,
    borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
    shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  cardOn: { borderColor: color.amber, borderWidth: 1.5 },
  rule: { position: 'absolute', left: 0, right: 0, top: 26, height: 1, backgroundColor: 'rgba(158,47,53,0.35)' },
  top: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 16 },
  time: { fontFamily: font.monoMedium, fontSize: 11.5, color: '#6A5E45' },
  shown: { marginLeft: 'auto', fontFamily: font.mono, fontSize: 9.5, letterSpacing: 1, color: color.inkDim, textTransform: 'uppercase' },
  newDot: { marginLeft: 'auto', width: 7, height: 7, borderRadius: 4, backgroundColor: color.stamp },
  text: { fontFamily: font.serif, fontSize: 15.5, lineHeight: 21, color: INK, marginTop: 6 },
});
