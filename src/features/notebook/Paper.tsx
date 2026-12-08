// W27-C: the notebook's paper. A ruled page (feint blue rules, a red margin line, the paper texture), tabs that stick
// out of the page top, person dividers down its right edge, a red pencil tick for anything not yet seen, and the
// evidence bag. Local constants only (the shared tokens belong to the materials package); built from Views and SVG so
// it costs nothing to draw and works the same on web and on a phone.
import { useEffect, useState, type ComponentRef, type ReactNode, type RefObject } from 'react';
import { Image, Pressable, StyleSheet, Text, View, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming, Easing } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { textureArt } from '../../art';
import { useReduceMotion } from '../../feel/juice';
import { color, font } from '../../theme/tokens';
import { a11yState } from '../a11y/state';
import { FitText } from '../../components/FitText';

/** the page's own colours (local, see the file note) */
export const sheet = {
  paper: '#ECE5D4',
  paperLift: '#F3EDE0',
  rule: 'rgba(78,104,132,0.26)',
  margin: 'rgba(168,58,56,0.42)',
  pencil: '#67645D',
  pencilFaint: 'rgba(103,100,93,0.7)',
  tick: '#A63F3B',
  ink: color.ink,
  manila: ['#CDB680', '#BFA56E', '#D7C493', '#C4AC78', '#B89C66'],
  bag: 'rgba(226,232,232,0.14)',
  bagEdge: 'rgba(232,238,238,0.34)',
  seal: color.stamp,
} as const;

/** one ruled line: every text line on the page sits on it */
export const LINE = 26;
/** where the red margin line runs (from the page's left edge) */
export const MARGIN_X = 60;
/** how far the divider tabs stick out of the right edge */
export const TAB_OUT = 26;
/** W39-A: the divider tab's clear hit box reaches this far into the page and past the tab (8 + 26 + 12 = 46 pt) */
const DIVIDER_SLOP_IN = 8;
const DIVIDER_SLOP_OUT = 12;

const paperTex = textureArt('paper');

/**
 * A ruled sheet: paper texture, a rule every LINE (offset by `ruleTop`), a red margin line. The rules are measured
 * from the content's height, so the page grows with what is written on it. Overflow stays visible so dividers can
 * stick out of the right edge; only the paper itself is clipped.
 */
export function RuledPage({ children, style, ruleTop = 0, margin = true, lift }: {
  children: ReactNode; style?: StyleProp<ViewStyle>; ruleTop?: number; margin?: boolean; lift?: boolean;
}) {
  const [h, setH] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => {
    const nh = Math.round(e.nativeEvent.layout.height);
    if (Math.abs(nh - h) > 2) setH(nh);
  };
  const n = Math.max(0, Math.floor((h - ruleTop) / LINE));
  return (
    <View style={[p.page, style]} onLayout={onLayout}>
      <View style={[StyleSheet.absoluteFill, p.sheet, lift && { backgroundColor: sheet.paperLift }]} pointerEvents="none">
        {paperTex ? <Image source={paperTex.src} resizeMode="repeat" style={[StyleSheet.absoluteFill, { opacity: 0.55, width: '100%', height: '100%' }]} /> : null}
        {Array.from({ length: n }, (_, i) => (
          <View key={i} style={[p.rule, { top: ruleTop + (i + 1) * LINE - 5 }]} />
        ))}
        {margin ? <View style={p.marginLine} /> : null}
        {/* a soft lamp falloff at the foot of the page */}
        <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="pgfall" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#FFF6E0" stopOpacity={0.18} />
              <Stop offset="0.6" stopColor="#000" stopOpacity={0} />
              <Stop offset="1" stopColor="#3A2A14" stopOpacity={0.14} />
            </LinearGradient>
          </Defs>
          <Rect x={0} y={0} width="100%" height="100%" fill="url(#pgfall)" />
        </Svg>
      </View>
      {children}
    </View>
  );
}

/** A red pencil tick in the margin: something not seen yet. It draws on, then settles to a fainter mark. */
export function MarginTick({ fresh = true, size = 12, delay = 0 }: { fresh?: boolean; size?: number; delay?: number }) {
  const reduce = useReduceMotion();
  const o = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    if (reduce) { o.value = withDelay(2600, withTiming(fresh ? 0.75 : 0.45, { duration: 600 })); return; }
    o.value = withDelay(delay, withTiming(1, { duration: 260, easing: Easing.out(Easing.quad) }));
    // seen: after a moment on screen it fades to a pencil ghost (the server clears it on the next action)
    o.value = withDelay(delay + 2600, withTiming(fresh ? 0.75 : 0.45, { duration: 700 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const st = useAnimatedStyle(() => ({ opacity: o.value, transform: [{ scale: 0.8 + Math.min(1, o.value) * 0.2 }] }));
  return (
    <Animated.View style={[{ width: size, height: size }, st]} pointerEvents="none">
      <Svg width={size} height={size} viewBox="0 0 12 12">
        <Path d="M1.6 6.6 L4.4 9.6 L10.6 1.8" stroke={sheet.tick} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Svg>
    </Animated.View>
  );
}

/**
 * Notebook tabs: three paper tabs sticking out of the page top. The open one joins the page (same paper, no bottom
 * edge); the others sit behind it, a shade darker. `badge` is the count of unseen items, a small red pencil figure.
 */
export function NoteTabs<T extends string>({ tabs, value, onChange, label, count, badge, anchor }: {
  tabs: T[]; value: T; onChange: (t: T) => void; label: (t: T) => string; count: (t: T) => number; badge: (t: T) => number;
  anchor?: { tab: T; ref: RefObject<ComponentRef<typeof View> | null> };
}) {
  return (
    <View style={p.tabs} accessibilityRole="tablist">
      {tabs.map((tb, i) => {
        const on = tb === value;
        const b = badge(tb);
        return (
          <Pressable
            key={tb}
            ref={anchor?.tab === tb ? anchor.ref : undefined}
            onPress={() => onChange(tb)}
            accessibilityRole="tab"
            {...a11yState({ selected: on })}
            accessibilityLabel={`${label(tb)} ${count(tb)}`}
            testID={`notebook-tab-${tb}`}
            style={[p.tab, on ? p.tabOn : p.tabOff, { zIndex: on ? 3 : 1, marginLeft: i ? -4 : 0, transform: [{ rotate: on ? '0deg' : `${i % 2 ? 0.6 : -0.6}deg` }] }]}
          >
            <View style={p.tabFit}><FitText style={[p.tabText, on && p.tabTextOn]} minScale={0.65} maxFontSizeMultiplier={1.2}>{label(tb)}</FitText></View>
            <Text style={[p.tabCount, b ? { color: sheet.tick } : null]}>{b ? `+${b}` : count(tb)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** A divider tab sticking out of the page's right edge, the person's first name typed on it, vertical. */
export function DividerTab({ name, index, on, onPress, a11y, top = 0 }: {
  name: string; index: number; on: boolean; onPress: () => void; a11y: string; top?: number;
}) {
  const H = 92;
  // W39-A: the tab itself is 26 pt wide; the pressable is a clear box around it that reaches 8 pt into the page and
  // 12 pt past the tab (what the hit slop gave on a phone), so its target is 46 pt on the web too
  return (
    <Pressable
      onPress={onPress}
      hitSlop={{ top: 2, bottom: 2 }}
      accessibilityRole="button"
      accessibilityLabel={a11y}
      {...a11yState({ selected: on })}
      style={[p.dividerHit, { top, height: H }]}
    >
      <View style={[p.divider, { height: H, backgroundColor: sheet.manila[index % sheet.manila.length] }, on && p.dividerOn]}>
        <View pointerEvents="none" style={[p.dividerLabel, { width: H - 12, left: (TAB_OUT - (H - 12)) / 2, top: (H - 16) / 2 }]}>
          <Text style={[p.dividerText, on && { color: color.stamp }]}>{name.length > 9 ? `${name.slice(0, 8)}.` : name}</Text>
        </View>
      </View>
    </Pressable>
  );
}

/**
 * a word written in pencil that can be chosen: the chosen one is ringed in ink. W40-A: the pressable box is 44×44 on
 * every platform (it was 34 tall with hit slop, which the web ignores): 5 pt more above and below and, for a short word
 * ("All"), on the sides, each given back by a negative margin, so the word and its ring stay where they were.
 */
export function PencilChoice({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  const [w, setW] = useState(0);
  const side = w > 0 && w < 44 ? Math.ceil((44 - w) / 2) : 0;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      {...a11yState({ selected: on })}
      style={[p.choice, side ? { paddingHorizontal: 8 + side, marginHorizontal: -side } : null]}
    >
      {on ? <View style={[p.ring, { left: side, right: side }]} pointerEvents="none" /> : null}
      <Text style={[p.choiceText, on && { color: sheet.ink, fontFamily: font.serifBold }]} onLayout={(e) => setW(e.nativeEvent.layout.width + 16)}>{label}</Text>
    </Pressable>
  );
}

/**
 * W37-D1: a map pin pushed into the page: a red bead head over a short steel point, drawn (no art asset). `pop` plays a
 * small press-in when it has just been set (none with reduce motion).
 */
export function PinMark({ size = 14, pop = false }: { size?: number; pop?: boolean }) {
  const reduce = useReduceMotion();
  const k = useSharedValue(pop && !reduce ? 0 : 1);
  useEffect(() => {
    if (pop && !reduce) k.value = withTiming(1, { duration: 220, easing: Easing.out(Easing.back(2.2)) });
  }, [pop, reduce, k]);
  const st = useAnimatedStyle(() => ({ transform: [{ translateY: (1 - k.value) * -5 }, { scale: 0.7 + k.value * 0.3 }], opacity: 0.4 + k.value * 0.6 }));
  return (
    <Animated.View style={[{ width: size, height: size }, st]} pointerEvents="none">
      <Svg width={size} height={size} viewBox="0 0 14 14">
        <Path d="M7 7.2 L9.6 12.8" stroke="#6E6A62" strokeWidth={1.2} strokeLinecap="round" />
        <Circle cx={6.2} cy={5.6} r={4.3} fill="#A8322F" />
        <Circle cx={4.9} cy={4.2} r={1.3} fill="rgba(255,220,210,0.75)" />
      </Svg>
    </Animated.View>
  );
}

/** W37-D1: "spent" in the margin: a pencilled check through a small ring (already used to break a claim or prove a deduction). */
export function UsedMark({ size = 13 }: { size?: number }) {
  return (
    <View style={{ width: size, height: size }} pointerEvents="none">
      <Svg width={size} height={size} viewBox="0 0 13 13">
        <Circle cx={6.5} cy={6.5} r={5.4} stroke={sheet.pencil} strokeWidth={0.9} fill="none" opacity={0.8} />
        <Path d="M3.9 6.7 L5.8 8.6 L9.3 4.4" stroke={sheet.pencil} strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Svg>
    </View>
  );
}

/**
 * The evidence bag: a clear bag with a red seal strip across the top, the object on paper inside it and a printed
 * label box on the bag's foot (number, name, kind). Sheen is one diagonal gradient over the object.
 */
export function EvidenceBag({ code, name, kind, art, fresh, children, picked, sealed }: {
  code: string; name: string; kind: string; art: ReactNode; fresh?: boolean; children?: ReactNode; picked?: boolean; sealed: string;
}) {
  return (
    <View style={[p.bag, picked && p.bagPicked]}>
      <View style={p.seal}>
        <Text style={p.sealText} numberOfLines={1}>{code}</Text>
        <Text style={p.sealWord} numberOfLines={1}>{sealed}</Text>
      </View>
      <View style={p.bagWindow}>
        {art}
        <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" preserveAspectRatio="none" pointerEvents="none">
          <Defs>
            <LinearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor="#FFFFFF" stopOpacity={0.22} />
              <Stop offset="0.28" stopColor="#FFFFFF" stopOpacity={0.04} />
              <Stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0} />
              <Stop offset="0.78" stopColor="#FFFFFF" stopOpacity={0.08} />
              <Stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Rect x={0} y={0} width="100%" height="100%" fill="url(#sheen)" />
        </Svg>
        {fresh ? <View style={p.bagTick}><MarginTick size={14} /></View> : null}
      </View>
      <View style={p.labelBox}>
        <View style={p.labelRow}>
          <Text style={p.labelKey}>№</Text>
          <Text style={p.labelCode}>{code}</Text>
          <Text style={p.labelKind} numberOfLines={1}>{kind}</Text>
        </View>
        <Text style={p.labelName} numberOfLines={2}>{name}</Text>
        {children}
      </View>
    </View>
  );
}

const p = StyleSheet.create({
  page: { position: 'relative' },
  sheet: { backgroundColor: sheet.paper, borderRadius: 2, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge },
  rule: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: sheet.rule },
  marginLine: { position: 'absolute', top: 0, bottom: 0, left: MARGIN_X, width: 1, backgroundColor: sheet.margin },
  // W33-QA: the three tabs share the row (360 pt at 1.35x: "PEOPLE 6" ran off the screen); a label that still does not
  // fit loses its tail, the count stays
  tabs: { flexDirection: 'row', alignItems: 'flex-end', paddingLeft: 10, paddingRight: 4, marginBottom: -1 },
  tab: {
    minHeight: 44, paddingHorizontal: 14, flexShrink: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 6,
    borderTopLeftRadius: 6, borderTopRightRadius: 6, borderWidth: StyleSheet.hairlineWidth, borderBottomWidth: 0,
  },
  tabOn: { backgroundColor: sheet.paper, borderColor: color.paperEdge, paddingBottom: 2 },
  // W39-A: 44 like the open tab (was 40: a 41 pt target); the darker paper and the tilt still set it behind
  tabOff: { backgroundColor: '#B9B09B', borderColor: '#8F8775', minHeight: 44, marginBottom: 1 },
  // W39-A: the label shrinks to fit (FitText) instead of losing its tail; the box gives it the room left beside the count
  tabFit: { flexShrink: 1, minWidth: 0 },
  tabText: { flexShrink: 1, fontFamily: font.monoMedium, fontSize: 12, letterSpacing: 0.6, color: '#4A463E', textTransform: 'uppercase' },
  tabTextOn: { color: sheet.ink },
  tabCount: { fontFamily: font.mono, fontSize: 11, color: '#4A463E' },
  dividerHit: { position: 'absolute', right: -TAB_OUT - DIVIDER_SLOP_OUT, width: DIVIDER_SLOP_IN + TAB_OUT + DIVIDER_SLOP_OUT },
  divider: {
    position: 'absolute', top: 0, left: DIVIDER_SLOP_IN, width: TAB_OUT, borderTopRightRadius: 5, borderBottomRightRadius: 5,
    borderWidth: StyleSheet.hairlineWidth, borderLeftWidth: 0, borderColor: 'rgba(60,46,20,0.5)',
    alignItems: 'center', justifyContent: 'center', overflow: 'visible',
    shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 3, shadowOffset: { width: 2, height: 1 }, elevation: 2,
  },
  dividerOn: { width: TAB_OUT + 4, borderColor: color.stamp, borderWidth: 1, borderLeftWidth: 0 },
  dividerLabel: { position: 'absolute', height: 16, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '90deg' }] },
  dividerText: {
    lineHeight: 16,
    fontFamily: font.monoMedium, fontSize: 10.5, letterSpacing: 0.8, color: '#3B3220', textAlign: 'center', textTransform: 'uppercase',
  },
  choice: { minHeight: 44, marginVertical: -5, paddingHorizontal: 8, justifyContent: 'center' },
  ring: {
    position: 'absolute', left: 0, right: 0, top: 10, bottom: 10, borderWidth: 1.3, borderColor: 'rgba(30,29,27,0.75)',
    borderRadius: 20, transform: [{ rotate: '-3deg' }, { scaleX: 1.04 }],
  },
  choiceText: { fontFamily: font.serifItalic, fontSize: 15, color: sheet.pencil },
  bag: {
    backgroundColor: sheet.bag, borderWidth: 1, borderColor: sheet.bagEdge, borderRadius: 7, padding: 6, paddingTop: 0,
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 6, shadowOffset: { width: 0, height: 4 }, elevation: 3,
  },
  bagPicked: { borderColor: color.amber, borderWidth: 1.5 },
  seal: { height: 18, marginHorizontal: -6, marginBottom: 6, backgroundColor: sheet.seal, borderTopLeftRadius: 6, borderTopRightRadius: 6, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, overflow: 'hidden' },
  sealWord: { fontFamily: font.mono, fontSize: 8, letterSpacing: 2, color: 'rgba(240,226,214,0.7)', textTransform: 'uppercase' },
  sealText: { fontFamily: font.monoMedium, fontSize: 9, letterSpacing: 1.6, color: 'rgba(240,226,214,0.88)' },
  bagWindow: { aspectRatio: 1, borderRadius: 3, overflow: 'hidden', backgroundColor: '#F2ECDF', alignItems: 'center', justifyContent: 'center' },
  bagTick: { position: 'absolute', top: 6, right: 6 },
  labelBox: { marginTop: 6, backgroundColor: '#F4EFE3', borderWidth: 1, borderColor: 'rgba(30,29,27,0.55)', paddingHorizontal: 7, paddingVertical: 5, gap: 2 },
  labelRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(30,29,27,0.4)', paddingBottom: 2 },
  labelKey: { fontFamily: font.mono, fontSize: 9.5, color: color.inkDim },
  labelCode: { fontFamily: font.monoMedium, fontSize: 11.5, letterSpacing: 0.6, color: color.stamp },
  labelKind: { flex: 1, textAlign: 'right', fontFamily: font.mono, fontSize: 9.5, letterSpacing: 0.4, color: color.inkDim, textTransform: 'uppercase' },
  labelName: { fontFamily: font.monoMedium, fontSize: 12, lineHeight: 16, color: color.ink },
});
