// W37-D5: the morning after a chased night fork. A telegram slip on the desk: "Because of last night", the call that
// was made, what it put in the notebook, and a way to whoever it changed (People, marked) or the item (its reader).
// The rule is in ./morning.ts; nothing shows when the fork went to the morning team or granted nothing.
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { router } from 'expo-router';
import type { InvestigationView } from '../../../shared/api';
import { tap } from '../../components/ui';
import { useT } from '../../i18n';
import { useReduceMotion } from '../../feel/juice';
import { color, font, space } from '../../theme/tokens';
import { M, Slip, hand, typed } from '../desk/materials';
import { morningAfter } from './morning';
import { hydrateSessionMemory, morningKey, useSessionMemory } from '../../state/session';


export function MorningAfterCard({ view }: { view: InvestigationView }) {
  const t = useT();
  const reduce = useReduceMotion();
  const m = morningAfter(view);
  // W38-F: "Noted" is kept on the device per session and night (session memory), so a reload does not bring it back;
  // nothing shows until the stored memory is read, so a set-aside card never flashes in
  const key = m ? morningKey(view.sessionId, m.day, m.forkId) : '';
  const ready = useSessionMemory((x) => x.ready);
  const noted = useSessionMemory((x) => !!key && !!x.noted?.includes(key));
  useEffect(() => { void hydrateSessionMemory(); }, []);
  if (!m || !ready || noted) return null;
  const base = `/desk/${view.sessionId}`;
  return (
    <Animated.View entering={reduce ? undefined : FadeInDown.duration(320)} style={{ marginTop: space.lg }} testID="morning-after">
      <Slip tone="telegram" tilt={-0.5} edge="perf" inner={s.inner}>
        <View style={s.head}>
          <Text style={s.headText}>{t('night.after.eyebrow')}</Text>
          <Pressable
            onPress={() => { tap(); useSessionMemory.getState().markNoted(key); }}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={t('night.after.notedA11y')}
            style={s.noted}
            testID="morning-after-noted"
          >
            <Text style={s.notedText}>{t('night.after.noted')}</Text>
          </Pressable>
        </View>
        <View style={s.rule} />
        <Text style={s.label}>{m.title} · {m.label}</Text>
        {m.facts.map((f) => <Text key={f.id} style={s.fact}>{f.text}</Text>)}
        {m.evidence.map((e) => (
          <Pressable key={e.id} onPress={() => { tap(); router.navigate(`${base}/notebook?open=${e.id}` as never); }} accessibilityRole="link" style={s.link}>
            <Text style={s.linkText}>{t('night.after.open', { item: e.label })}  ›</Text>
          </Pressable>
        ))}
        {m.people.map((p) => (
          <Pressable key={p.id} onPress={() => { tap(); router.navigate(`${base}/people?focus=${p.id}` as never); }} accessibilityRole="link" style={s.link} testID={`morning-after-person-${p.id}`}>
            <Text style={s.linkText}>{t('night.after.person', { name: p.name })}  ›</Text>
          </Pressable>
        ))}
        <Text style={s.foot}>{t('night.after.foot')}</Text>
      </Slip>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  inner: { padding: space.md, paddingTop: space.md + 2 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm },
  headText: { ...typed, flex: 1, fontSize: 10, letterSpacing: 1.6, color: '#6A5E45', textTransform: 'uppercase' },
  noted: { minHeight: 44, minWidth: 44, justifyContent: 'center', alignItems: 'flex-end' },
  notedText: { ...hand, fontSize: 15, color: M.pencilRed, textDecorationLine: 'underline' },
  rule: { height: 3, borderTopWidth: 1, borderBottomWidth: 1, borderColor: 'rgba(30,29,27,0.55)', marginBottom: space.sm },
  label: { ...typed, fontFamily: font.monoMedium, fontSize: 13.5, lineHeight: 19, color: color.ink },
  fact: { fontFamily: font.serif, fontSize: 16, lineHeight: 22, color: '#2D2B27', marginTop: space.sm },
  link: { minHeight: 44, justifyContent: 'center' },
  linkText: { fontFamily: font.serifBold, fontSize: 15.5, color: color.stamp, textDecorationLine: 'underline', textDecorationColor: 'rgba(140,47,51,0.45)' },
  foot: { ...hand, fontSize: 14, lineHeight: 19, color: '#5E5747', marginTop: 4 },
});
