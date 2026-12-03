// Wave 10 (ui.md C3): a find made while the desk tabs are in front (a lab result collected, a phrase noted, the
// sergeant's hint, a night event) flies as a small index card into the Notebook tab, and the tab bumps.
// Scene and interview screens fly their finds to their own notebook buttons; this covers the tabs.
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import type { InvestigationView } from '../../../shared/api';
import { itemArt, itemMotif } from '../../art';
import { DrawnItem } from '../../art/fallback';
import { ArtBox } from '../../art/components';
import { haptic, useFeelCue } from '../../feel';
import { useReduceMotion } from '../../feel/juice';
import { useT } from '../../i18n';
import { color, font } from '../../theme/tokens';
import type { Rect } from './chrome';

type Card = { key: number; label: string; text: string; evidenceId?: string; kind?: string };

export function TabFlight({ view, bar, active }: { view: InvestigationView; bar: Rect | null; active: boolean }) {
  const t = useT();
  const [card, setCard] = useState<Card | null>(null);
  useFeelCue('fact', (cue) => {
    if (!active || !bar) return;
    const e = cue.event;
    const evId = e?.newEvidence?.[0];
    const ev = evId ? view.notebook.evidence.find((x) => x.id === evId) : undefined;
    const fact = e?.newFacts?.[0] ? view.notebook.facts.find((x) => x.id === e.newFacts![0]) : undefined;
    const n = (e?.newFacts?.length ?? 0) + (e?.newEvidence?.length ?? 0);
    setCard({
      key: cue.seq,
      label: ev ? ev.code : n > 1 ? t('w10.find.many', { n }) : t('w10.find.one'),
      text: ev?.name ?? fact?.text ?? '',
      evidenceId: ev?.id,
      kind: ev?.kind,
    });
  });
  useEffect(() => {
    if (!card) return;
    const h = setTimeout(() => setCard((c) => (c?.key === card.key ? null : c)), 1700);
    return () => clearTimeout(h);
  }, [card]);
  if (!card || !bar) return null;
  return <Flyer key={card.key} card={card} bar={bar} />;
}

function Flyer({ card, bar }: { card: Card; bar: Rect }) {
  const reduce = useReduceMotion();
  const win = useWindowDimensions();
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withTiming(1, { duration: reduce ? 900 : 1300, easing: Easing.bezier(0.5, 0, 0.3, 1) });
    // W18-J: a light tap as the card goes into the tab (the find itself already tapped when it was made)
    if (reduce) return;
    const h = setTimeout(() => haptic('light'), 1150);
    return () => clearTimeout(h);
  }, [p, reduce]);
  const W = 200;
  const w = Math.min(bar.w, 760);
  const tabX = bar.x + (bar.w - w) / 2 + (w / 5) * 1.5; // the Notebook tab's centre (2nd of 5 tabs since W22's Board)
  const from = { x: win.width / 2, y: win.height * 0.45 };
  const to = { x: tabX, y: bar.y + 16 };
  const st = useAnimatedStyle(() => {
    if (reduce) return { opacity: interpolate(p.value, [0, 0.1, 0.8, 1], [0, 1, 1, 0]), transform: [{ translateX: from.x - W / 2 }, { translateY: from.y }] };
    const fly = interpolate(p.value, [0, 0.4, 1], [0, 0, 1], 'clamp');
    return {
      opacity: interpolate(p.value, [0, 0.08, 0.88, 1], [0, 1, 1, 0], 'clamp'),
      transform: [
        { translateX: from.x + (to.x - from.x) * fly - W / 2 },
        { translateY: from.y + (to.y - from.y) * fly - Math.sin(fly * Math.PI) * 50 },
        { scale: interpolate(p.value, [0, 0.08, 0.4, 1], [0.8, 1, 1, 0.2], 'clamp') },
        { rotate: `${-3 + fly * 8}deg` },
      ],
    };
  });
  const pic = card.evidenceId ? itemArt(card.evidenceId, card.kind) : undefined;
  return (
    <>
      <Animated.View pointerEvents="none" style={[f.card, { width: W }, st]} testID="tab-flight">
        {pic ? <ArtBox art={pic.art} width={34} height={34} style={f.thumb} /> : card.evidenceId && itemMotif(card.evidenceId) ? <DrawnItem id={card.evidenceId} width={34} height={34} style={f.thumb} /> : <View style={f.dot} />}
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={f.label} numberOfLines={1}>{card.label}</Text>
          {card.text ? <Text style={f.text} numberOfLines={2}>{card.text}</Text> : null}
        </View>
      </Animated.View>
      <TabPulse x={tabX} y={bar.y + 18} delay={reduce ? 0 : 1150} />
    </>
  );
}

/** A ring that swells over the Notebook tab icon as the card lands. */
function TabPulse({ x, y, delay }: { x: number; y: number; delay: number }) {
  const p = useSharedValue(0);
  useEffect(() => { p.value = withDelay(delay, withSequence(withTiming(1, { duration: 260 }), withSpring(0, { damping: 12 }))); }, [delay, p]);
  const st = useAnimatedStyle(() => ({ opacity: p.value, transform: [{ scale: 0.6 + p.value * 0.8 }] }));
  return <Animated.View pointerEvents="none" style={[f.pulse, { left: x - 22, top: y - 22 }, st]} />;
}

const f = StyleSheet.create({
  card: {
    position: 'absolute', left: 0, top: 0, zIndex: 35, flexDirection: 'row', gap: 8, alignItems: 'center',
    backgroundColor: color.paper, borderRadius: 3, paddingVertical: 7, paddingHorizontal: 9,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 8,
  },
  thumb: { borderRadius: 2 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: color.amber, marginHorizontal: 4 },
  label: { fontFamily: font.monoMedium, fontSize: 9.5, letterSpacing: 1.2, color: color.stamp, textTransform: 'uppercase' },
  text: { fontFamily: font.serif, fontSize: 13, lineHeight: 17, color: color.ink },
  pulse: { position: 'absolute', width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: color.amber, zIndex: 34 },
});
