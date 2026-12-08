// W27-C: the deduction book's paperwork. Questions are index cards with blank lines to write on, the proof star is a
// small brass counter, the candidates for a blank are a hand of index cards on the table, and links on paper are
// written in ink rather than drawn as black slabs. Local constants only (shared tokens belong to the materials package).
import { useEffect, type ReactNode } from 'react';
import { Image, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import type { DeductionView, InvestigationView } from '../../../shared/api';
import { evidenceArt, portraitArt } from '../../art';
import { FaceCrop } from '../../art/components';
import { useReduceMotion } from '../../feel/juice';
import { color, font } from '../../theme/tokens';
import { labelFor, tokenize } from './chips';
import { feel, type AnyChip } from './kit';
import { PinMark } from '../notebook/Paper';
import { a11yState } from '../a11y/state';

/** a no-break space: a blank's line never splits from its pencilled hint */
const NB = ' ';

export const card = {
  paper: '#EEE7D6',
  head: 'rgba(168,58,56,0.5)',
  rule: 'rgba(78,104,132,0.24)',
  pencil: '#67645D',
  brassHi: '#E9CF8E',
  brass: '#B48A43',
  brassLo: '#6D4E1C',
} as const;

/** The proof star as a small brass counter screwed to the book: "★ 2 / 11", the meaning beside it. */
export function BrassCounter({ done, need, caption, won, testID }: { done: number; need: number; caption: string; won: boolean; testID?: string }) {
  return (
    <View style={c.counterRow} testID={testID} accessible accessibilityLabel={`★ ${done} / ${need}. ${caption}`}>
      <View style={c.plate}>
        <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="brassPlate" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={card.brassHi} />
              <Stop offset="0.5" stopColor={card.brass} />
              <Stop offset="1" stopColor={card.brassLo} />
            </LinearGradient>
          </Defs>
          <Rect x={0} y={0} width="100%" height="100%" rx={3} fill="url(#brassPlate)" />
        </Svg>
        <View style={[c.screw, { left: 4 }]} /><View style={[c.screw, { right: 4 }]} />
        <Text style={[c.plateText, won && { color: '#3A1810' }]}>★ {done}<Text style={c.plateOf}> / {need}</Text></Text>
      </View>
      <Text style={[c.counterCaption, won && { color: color.amber }]}>{caption}</Text>
    </View>
  );
}

/**
 * An open question as an index card: a red head rule under the title, feint rules below, and the question written
 * out with its blanks as lines to write on (each with a pencilled hint of what goes there).
 */
export function QuestionCard({ view, d, index, typeLabel, title, meta, attempts, notYet, nudge, fresh, freshMark, tilt = 0 }: {
  view: InvestigationView; d: DeductionView; index: Map<string, AnyChip>; typeLabel: (b: NonNullable<DeductionView['blanks']>[number]) => string;
  title: string; meta: string; attempts?: string; notYet?: ReactNode; nudge?: string; fresh?: boolean; freshMark?: ReactNode; tilt?: number;
}) {
  return (
    <View style={[c.card, { transform: [{ rotate: `${tilt}deg` }] }]}>
      <View style={c.cardHead}>
        <Text style={c.cardTitle}>{title}</Text>
        {fresh ? freshMark : null}
      </View>
      <View style={c.headRule} />
      {d.kind === 'timeline' ? (
        <Text style={c.prompt} numberOfLines={4}>{d.prompt}</Text>
      ) : (
        <Text style={c.prompt} numberOfLines={5}>
          {tokenize(d.prompt, d.blanks).map((tk, i) => {
            if (tk.kind === 'text') return <Text key={i}>{tk.text}</Text>;
            const b = d.blanks!.find((x) => x.id === tk.id)!;
            if (b.filled) return <Text key={i} style={c.filledIn}>{labelFor(view, b, b.filled, index)}</Text>;
            // a blank: a line to write on, with what goes there pencilled small on it
            return <Text key={i} style={c.blankLine}>{`${NB}${NB}${typeLabel(b).replace(/ /g, NB)}${NB}${NB}${NB}${NB}`}</Text>;
          })}
        </Text>
      )}
      {notYet}
      <View style={c.cardFoot}>
        <Text style={c.meta}>{meta}</Text>
        {attempts ? <Text style={c.attempts}>{attempts}</Text> : null}
      </View>
      {nudge ? <Text style={c.nudge} numberOfLines={2}>{nudge}</Text> : null}
    </View>
  );
}

/** A plain ink link on paper (instead of a black slab button). */
export function InkLink({ label, onPress, strong, style }: { label: string; onPress: () => void; strong?: boolean; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable onPress={() => { feel('light'); onPress(); }} accessibilityRole="button" accessibilityLabel={label} hitSlop={6} style={({ pressed }) => [c.link, { opacity: pressed ? 0.6 : 1 }, style]}>
      <Text style={[c.linkText, strong && c.linkStrong]}>{label}  ›</Text>
    </Pressable>
  );
}

/**
 * One candidate in the hand: an index card (paper, a red head rule) with the finding or name written on it. `n`
 * fans the hand a little (alternate tilt); `used` greys it (already in a blank); `lifted` is while it is dragged.
 */
export function HandCard({ chip, n, used, compact, lifted, pinned, spent }: { chip: AnyChip; n: number; used?: boolean; compact?: boolean; lifted?: boolean; pinned?: boolean; spent?: string }) {
  const reduce = useReduceMotion();
  const lift = useSharedValue(0);
  useEffect(() => { lift.value = reduce ? (lifted ? 1 : 0) : withSpring(lifted ? 1 : 0, { damping: 14, stiffness: 240 }); }, [lifted, lift, reduce]);
  const rest = compact ? (n % 2 ? 1.2 : -1) : n % 3 === 0 ? -0.6 : n % 3 === 1 ? 0.5 : -0.2;
  const st = useAnimatedStyle(() => ({ transform: [{ rotate: `${rest * (1 - lift.value) - 2.5 * lift.value}deg` }, { scale: 1 + lift.value * 0.04 }] }));
  const face = chip.type === 'person' && portraitArt(chip.id) ? <FaceCrop id={chip.id} size={compact ? 26 : 30} />
    : chip.type === 'evidence' && evidenceArt(chip.id) ? <Image source={evidenceArt(chip.id)!.src} style={c.thumb} resizeMode="cover" />
      : null;
  return (
    // W41-C1 (P1#10): a card that already did its work elsewhere is not faded (it is often the answer here too); it only
    // carries a pencilled "shown"
    <Animated.View style={[c.hand, compact && c.handCompact, used && { opacity: 0.42 }, lifted && c.handLifted, st]}>
      {!compact ? <View style={c.handRule} /> : null}
      {/* W37-D1: the player's pin, and a pencilled "used" on a card that already did its work elsewhere */}
      {pinned ? <View style={c.handPin} pointerEvents="none"><PinMark size={15} /></View> : null}
      {spent ? <Text style={c.handSpent}>{spent}</Text> : null}
      <View style={c.handRow}>
        {face}
        <Text style={[c.handText, compact && c.handTextCompact, chip.type === 'time' && { fontFamily: font.monoMedium, fontSize: 15 }]} numberOfLines={compact ? 1 : 4}>{chip.label}</Text>
      </View>
    </Animated.View>
  );
}

/** A drawer tab for filtering the hand by person (on the dark table under the paper). */
export function HandTab({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={() => { feel('light'); onPress(); }} accessibilityRole="button" {...a11yState({ selected: on })} style={[c.tab, on && c.tabOn]}>
      <Text style={[c.tabText, on && { color: color.ink }]} numberOfLines={1}>{label}</Text>
    </Pressable>
  );
}

const c = StyleSheet.create({
  counterRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  plate: {
    minWidth: 78, height: 30, paddingHorizontal: 14, borderRadius: 3, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  screw: { position: 'absolute', top: 12, width: 5, height: 5, borderRadius: 3, backgroundColor: '#5A3F16', borderWidth: 0.5, borderColor: '#F1DDA6' },
  plateText: { fontFamily: font.monoMedium, fontSize: 14, letterSpacing: 0.6, color: '#2E2210', textShadowColor: 'rgba(255,240,200,0.55)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 0 },
  plateOf: { fontFamily: font.mono, fontSize: 12.5 },
  counterCaption: { flex: 1, fontFamily: font.sans, fontSize: 12.5, lineHeight: 17, color: color.textDim },
  card: {
    backgroundColor: card.paper, borderRadius: 2, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12,
    borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3,
  },
  cardHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, minHeight: 26 },
  cardTitle: { flex: 1, fontFamily: font.serifBold, fontSize: 19, lineHeight: 24, color: color.ink },
  headRule: { height: 1, backgroundColor: card.head, marginTop: 6, marginBottom: 8, marginHorizontal: -16 },
  prompt: { fontFamily: font.serif, fontSize: 16, lineHeight: 27, color: '#2D2B27' },
  filledIn: { fontFamily: font.serifBold, color: color.stamp },
  blankLine: {
    fontFamily: font.serifItalic, fontSize: 12.5, color: card.pencil, textDecorationLine: 'underline',
    textDecorationColor: 'rgba(30,29,27,0.7)', textDecorationStyle: 'solid',
  },
  cardFoot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: card.rule, paddingTop: 6 },
  meta: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 0.8, color: color.inkDim, textTransform: 'uppercase' },
  attempts: { fontFamily: font.serifItalic, fontSize: 13, color: color.stamp },
  nudge: { fontFamily: font.serifItalic, fontSize: 13.5, lineHeight: 18, color: '#7A5A22', marginTop: 6 },
  link: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  linkText: { fontFamily: font.serifItalic, fontSize: 16, color: color.ink, textDecorationLine: 'underline', textDecorationColor: 'rgba(30,29,27,0.45)' },
  linkStrong: { fontFamily: font.serifBold, fontSize: 17 },
  hand: {
    backgroundColor: '#F1EBDD', borderRadius: 2, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 10, minHeight: 44,
    borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  handCompact: { paddingTop: 7, paddingBottom: 7, paddingHorizontal: 10, justifyContent: 'center' },
  handLifted: { shadowOpacity: 0.7, shadowRadius: 12, shadowOffset: { width: 0, height: 10 }, elevation: 9, borderColor: color.amber },
  handRule: { position: 'absolute', left: 0, right: 0, top: 6, height: 1, backgroundColor: card.head, opacity: 0.6 },
  handRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  handPin: { position: 'absolute', right: 4, top: -5, zIndex: 2 },
  handSpent: { fontFamily: font.serifItalic, fontSize: 12, color: card.pencil, marginBottom: 2 },
  handText: { flexShrink: 1, fontFamily: font.serif, fontSize: 15.5, lineHeight: 21, color: color.ink },
  handTextCompact: { fontFamily: font.serifBold, fontSize: 15.5 },
  thumb: { width: 30, height: 30, borderRadius: 2, backgroundColor: color.paper },
  tab: { minHeight: 40, paddingHorizontal: 12, justifyContent: 'center', borderTopLeftRadius: 5, borderTopRightRadius: 5, backgroundColor: '#3A352C', borderWidth: StyleSheet.hairlineWidth, borderColor: '#5A5244' },
  tabOn: { backgroundColor: '#CDB680' },
  tabText: { fontFamily: font.monoMedium, fontSize: 11.5, letterSpacing: 0.8, color: '#D9CFB8', textTransform: 'uppercase' },
});
