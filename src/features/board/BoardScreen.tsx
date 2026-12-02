// W22: the Case Board screen — the investigation as a corkboard. Pan with a finger (or drag the mouse), pinch or use
// the zoom buttons (wheel on web), tap a card to light its strings and read it, then jump to where it came from.
// A suspect chip lights that person's strings. Nothing on the board costs game time.
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import { router } from 'expo-router';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { GestureDetector, usePanGesture, usePinchGesture, useSimultaneousGestures, useTapGesture } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import type { InvestigationView } from '../../../shared/api';
import { FaceCrop } from '../../art/components';
import { Icon } from '../../components/Icon';
import { tap } from '../../components/ui';
import type { Translate } from '../../i18n';
import { useReduceMotion } from '../../feel/juice';
import { color, font, space } from '../../theme/tokens';
import { buildBoard, focusSet, G, hitCard, hitSlot, neighbourhood, type Board, type BoardCard, type BoardNav } from './model';
import { CorkLayer, StringsLayer } from './Cork';
import { CardShadow, CardView, PinIn, Timeline, upper } from './Cards';

const MIN_SCALE = 0.22;
const MAX_SCALE = 2.2;

/** Per session, the cards already pinned on this run (new ones pin in) and where the camera was. */
const seenBy = new Map<string, Set<string>>();
const cameraBy = new Map<string, { s: number; x: number; y: number }>();

function clampOffset(o: number, view: number, content: number) {
  'worklet';
  const lo = Math.min(0, view - content) - 60;
  return Math.max(lo, Math.min(60, o));
}

export function BoardScreen({ view, t }: { view: InvestigationView; t: Translate }) {
  const board = useMemo(() => buildBoard(view), [view]);
  const reduce = useReduceMotion();
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  // ── which cards pin in now: on the first visit this run, the ones the server marks new; after that, any card the
  // board has not shown before
  const animate = useMemo(() => {
    const seen = seenBy.get(view.sessionId);
    const ids = board.cards.filter((c) => (seen ? !seen.has(c.id) : c.isNew)).map((c) => c.id);
    return new Map(ids.map((id, i) => [id, Math.min(i, 14) * 70] as const));
  }, [board, view.sessionId]);
  useEffect(() => {
    const seen = seenBy.get(view.sessionId) ?? new Set<string>();
    board.cards.forEach((c) => seen.add(c.id));
    seenBy.set(view.sessionId, seen);
  }, [board, view.sessionId]);

  // ── camera
  const sc = useSharedValue(1);
  const ox = useSharedValue(0);
  const oy = useSharedValue(0);
  const vw = useSharedValue(375);
  const vh = useSharedValue(600);
  const bw = useSharedValue(board.width);
  const bh = useSharedValue(board.height);
  useEffect(() => { bw.value = board.width; bh.value = board.height; }, [board, bw, bh]);
  const s0 = useSharedValue(1);
  const ox0 = useSharedValue(0);
  const oy0 = useSharedValue(0);
  const f0x = useSharedValue(0);
  const f0y = useSharedValue(0);
  const pinching = useSharedValue(0);
  const placed = useRef(false);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize({ w: width, h: height });
    vw.value = width;
    vh.value = height;
    if (!placed.current) {
      placed.current = true;
      const saved = cameraBy.get(view.sessionId);
      if (saved) { sc.value = saved.s; ox.value = saved.x; oy.value = saved.y; return; }
      // two columns across a phone, a little more on a wide window; start at the top left (victim, first suspect)
      const s = Math.max(0.55, Math.min(1, width / (G.col * 2 + G.margin + 10)));
      sc.value = s;
      ox.value = 0;
      oy.value = 0;
    }
  };
  const remember = useCallback(() => { cameraBy.set(view.sessionId, { s: sc.value, x: ox.value, y: oy.value }); }, [view.sessionId, sc, ox, oy]);
  useEffect(() => remember, [remember]);

  const moveTo = useCallback((s: number, x: number, y: number) => {
    const k = Math.max(MIN_SCALE, Math.min(MAX_SCALE, s));
    const cx = clampOffset(x, vw.value, board.width * k);
    const cy = clampOffset(y, vh.value, board.height * k);
    const cfg = { duration: reduce ? 0 : 320, easing: Easing.out(Easing.cubic) };
    sc.value = withTiming(k, cfg);
    ox.value = withTiming(cx, cfg);
    oy.value = withTiming(cy, cfg);
    cameraBy.set(view.sessionId, { s: k, x: cx, y: cy });
  }, [board, reduce, sc, ox, oy, vw, vh, view.sessionId]);

  const zoomBy = useCallback((f: number, fx?: number, fy?: number) => {
    const s = sc.value;
    const k = Math.max(MIN_SCALE, Math.min(MAX_SCALE, s * f));
    const px = fx ?? vw.value / 2;
    const py = fy ?? vh.value / 2;
    moveTo(k, px - ((px - ox.value) * k) / s, py - ((py - oy.value) * k) / s);
  }, [moveTo, sc, ox, oy, vw, vh]);

  const fit = useCallback(() => {
    const k = Math.max(MIN_SCALE, Math.min(1, vw.value / board.width, vh.value / board.height));
    moveTo(k, (vw.value - board.width * k) / 2, 0);
  }, [board, moveTo, vw, vh]);

  // ── taps (hit-tested here, in board units)
  const onTapBoard = useCallback((bx: number, by: number) => {
    const c = hitCard(board, bx, by);
    if (c) { tap(); setSelected((cur) => (cur === c.id ? null : c.id)); return; }
    const sl = hitSlot(board, bx, by);
    if (sl) { tap(); setSelected(sl.facts[0].card); return; }
    setSelected(null);
  }, [board]);
  const tapRef = useRef(onTapBoard);
  tapRef.current = onTapBoard;
  const callTap = useCallback((x: number, y: number) => tapRef.current(x, y), []);
  const saveCam = useCallback(() => remember(), [remember]);

  const pan = usePanGesture({
    minDistance: 6,
    maxPointers: 1,
    onUpdate: (e) => {
      'worklet';
      if (pinching.value) return;
      ox.value = clampOffset(ox.value + e.changeX, vw.value, bw.value * sc.value);
      oy.value = clampOffset(oy.value + e.changeY, vh.value, bh.value * sc.value);
    },
    onFinalize: () => {
      'worklet';
      scheduleOnRN(saveCam);
    },
  });
  const pinch = usePinchGesture({
    onActivate: (e) => {
      'worklet';
      pinching.value = 1;
      s0.value = sc.value;
      ox0.value = ox.value;
      oy0.value = oy.value;
      f0x.value = e.focalX;
      f0y.value = e.focalY;
    },
    onUpdate: (e) => {
      'worklet';
      const s = Math.min(MAX_SCALE, Math.max(MIN_SCALE, s0.value * e.scale));
      const k = s / (s0.value || 1);
      ox.value = clampOffset(e.focalX - (f0x.value - ox0.value) * k, vw.value, bw.value * s);
      oy.value = clampOffset(e.focalY - (f0y.value - oy0.value) * k, vh.value, bh.value * s);
      sc.value = s;
    },
    onFinalize: () => {
      'worklet';
      pinching.value = 0;
      scheduleOnRN(saveCam);
    },
  });
  const tapG = useTapGesture({
    maxDistance: 10,
    onActivate: (e) => {
      'worklet';
      const s = sc.value || 1;
      scheduleOnRN(callTap, (e.x - ox.value) / s, (e.y - oy.value) / s);
    },
  });
  const gesture = useSimultaneousGestures(pan, pinch, tapG);

  // web: the wheel zooms around the pointer
  const canvasRef = useRef<ComponentRef<typeof View>>(null);
  const zoomRef = useRef(zoomBy);
  zoomRef.current = zoomBy;
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const el = canvasRef.current as unknown as HTMLElement | null;
    if (!el?.addEventListener) return;
    const onWheel = (ev: WheelEvent) => {
      ev.preventDefault();
      const r = el.getBoundingClientRect();
      zoomRef.current(ev.deltaY < 0 ? 1.12 : 1 / 1.12, ev.clientX - r.left, ev.clientY - r.top);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [size]);

  const camStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: ox.value }, { translateY: oy.value }, { scale: sc.value }],
  }));

  // ── focus / selection
  const lens = useMemo(() => {
    if (selected) return neighbourhood(board, selected);
    if (focus) return focusSet(board, focus);
    return null;
  }, [board, focus, selected]);
  const dimmed = useMemo(() => (lens ? new Set(board.cards.filter((c) => !lens.cards.has(c.id)).map((c) => c.id)) : null), [board, lens]);

  const focusOn = (id: string | null) => {
    tap();
    setSelected(null);
    setFocus((cur) => (cur === id ? null : id));
    if (!id || focus === id) return;
    const col = board.columns.find((c) => c.id === id);
    if (col) {
      const s = Math.max(sc.value, 0.7);
      moveTo(s, -(col.x - 16) * s, -(G.top - 30) * s);
    }
  };

  const victimLabel = t('board.victim');
  const card = selected ? board.cards.find((c) => c.id === selected) : undefined;
  const empty = !view.notebook.facts.length && !view.notebook.evidence.length;
  const ownStrings = board.links.filter((l) => !l.auto).length;

  return (
    <View style={s.root} testID="desk-board">
      <View style={s.head}>
        <View style={s.headRow}>
          <Text style={s.title} numberOfLines={1}>{t('board.title')}</Text>
          <Text style={s.count} numberOfLines={1}>{t('board.strings', { n: ownStrings })}</Text>
        </View>
        <Text style={s.assist} numberOfLines={1}>{t(board.detective ? 'board.detective' : 'board.guided')}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
          <Pressable onPress={() => focusOn(null)} style={[s.chip, !focus && s.chipOn]} accessibilityRole="button" accessibilityState={{ selected: !focus }}>
            <Text style={[s.chipText, !focus && s.chipTextOn]}>{t('board.focus.all')}</Text>
          </Pressable>
          {view.suspects.map((p) => (
            <Pressable
              key={p.id}
              onPress={() => focusOn(p.id)}
              style={[s.chip, focus === p.id && s.chipOn]}
              accessibilityRole="button"
              accessibilityLabel={t('board.focus.a11y', { name: p.name })}
              accessibilityState={{ selected: focus === p.id }}
            >
              <FaceCrop id={p.id} size={22} initials={p.initials} tone={p.portraitTone} stage={p.composure} />
              <Text style={[s.chipText, focus === p.id && s.chipTextOn]} numberOfLines={1}>{p.name.split(' ')[0]}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={s.canvas} onLayout={onLayout} ref={canvasRef} collapsable={false}>
        {size ? (
          <GestureDetector gesture={gesture}>
            <View style={StyleSheet.absoluteFill} collapsable={false}>
              <Animated.View style={[{ width: board.width, height: board.height, transformOrigin: [0, 0, 0] }, camStyle]}>
                <BoardSurface board={board} view={view} t={t} animate={animate} dimmed={dimmed} lit={lens?.links ?? null} victimLabel={victimLabel} empty={empty} onCard={setSelected} />
              </Animated.View>
            </View>
          </GestureDetector>
        ) : null}
        <View style={s.zoom} pointerEvents="box-none">
          <ZoomButton icon="plus" label={t('board.zoomIn')} onPress={() => zoomBy(1.25)} />
          <ZoomButton icon="minus" label={t('board.zoomOut')} onPress={() => zoomBy(1 / 1.25)} />
          <ZoomButton icon="fit" label={t('board.fit')} onPress={fit} />
        </View>
        {card ? <DetailSheet card={card} board={board} view={view} t={t} onClose={() => setSelected(null)} victimLabel={victimLabel} /> : null}
      </View>
    </View>
  );
}

/** Everything drawn in board units (moves with the camera). */
function BoardSurface({ board, view, t, animate, dimmed, lit, victimLabel, empty, onCard }: {
  board: Board; view: InvestigationView; t: Translate; animate: Map<string, number>; dimmed: Set<string> | null; lit: Set<string> | null;
  victimLabel: string; empty: boolean; onCard: (id: string) => void;
}) {
  const label = (key: string) => t(`board.section.${key}`);
  return (
    <View style={{ width: board.width, height: board.height }}>
      <CorkLayer width={board.width} height={board.height} />
      <StringsLayer board={board} lit={lit} dimmed={dimmed} layer="under" />
      <Text style={[s.caseNo]} numberOfLines={1}>{view.case.caseNumber} · {view.case.title}</Text>
      {board.sections.map((sec) => (
        <View key={sec.key} style={[s.label, { top: sec.y, left: G.margin - 6 }]} pointerEvents="none">
          <View style={s.tape} />
          <Text style={s.labelText}>{label(sec.key)}</Text>
        </View>
      ))}
      {empty ? <Text style={[s.emptyText, { top: board.sections[1].y + 34, left: G.margin, width: Math.min(420, board.width - G.margin * 2) }]}>{t('board.empty')}</Text> : null}
      {board.cards.map((c) => (
        <View
          key={c.id}
          style={{ position: 'absolute', left: c.x, top: c.y, width: c.w, height: c.h, transform: [{ rotate: `${c.tilt.toFixed(2)}deg` }], opacity: dimmed?.has(c.id) ? 0.3 : 1 }}
          accessible
          accessibilityRole="button"
          accessibilityLabel={c.title}
          onAccessibilityTap={() => onCard(c.id)}
        >
          <PinIn animate={animate.has(c.id)} delay={animate.get(c.id) ?? 0}>
            <CardShadow />
            <CardView card={c} view={view} t={t} victimLabel={victimLabel} />
          </PinIn>
        </View>
      ))}
      <Timeline board={board} t={t} dimmed={dimmed} />
      <StringsLayer board={board} lit={lit} dimmed={dimmed} layer="over" />
    </View>
  );
}

function ZoomButton({ icon, label, onPress }: { icon: 'plus' | 'minus' | 'fit'; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={() => { tap(); onPress(); }} style={s.zoomBtn} accessibilityRole="button" accessibilityLabel={label} hitSlop={4}>
      {icon === 'plus' ? <Icon name="plus" size={18} tint={color.text} />
        : icon === 'minus' ? <View style={{ width: 13, height: 1.6, backgroundColor: color.text }} />
          : <View style={{ width: 14, height: 14, borderWidth: 1.5, borderColor: color.text, borderRadius: 2 }} />}
    </Pressable>
  );
}

function navLabel(t: Translate, nav: BoardNav, view: InvestigationView): string {
  switch (nav.to) {
    case 'scene': return t('board.go.scene');
    case 'person': return view.suspects.find((x) => x.id === nav.suspectId)?.interview.open ? t('board.go.interview') : t('board.go.people');
    case 'people': return t('board.go.people');
    case 'notebook': return nav.evidenceId ? t('board.go.item') : t('board.go.notebook');
    case 'deductions': return t('board.go.deductions');
    case 'briefing': return t('board.go.briefing');
    case 'map': return t('board.go.map');
  }
}

function go(view: InvestigationView, nav: BoardNav) {
  const base = `/desk/${view.sessionId}`;
  switch (nav.to) {
    case 'scene': router.push(`${base}/scene/${nav.locationId}`); return;
    case 'person': {
      // the board never spends time: an open interview is resumed, otherwise the People tab (where the cost is shown)
      if (view.suspects.find((x) => x.id === nav.suspectId)?.interview.open) router.push(`${base}/interview/${nav.suspectId}`);
      else router.navigate(`${base}/people`);
      return;
    }
    case 'people': router.navigate(`${base}/people`); return;
    case 'notebook': router.navigate(nav.evidenceId ? `${base}/notebook?open=${encodeURIComponent(nav.evidenceId)}` : `${base}/notebook`); return;
    case 'deductions': router.navigate(`${base}/deductions`); return;
    case 'briefing': router.push(`${base}/briefing`); return;
    case 'map': router.navigate(base); return;
  }
}

function kindLabel(t: Translate, c: BoardCard, victimLabel: string): string {
  switch (c.kind) {
    case 'victim': return victimLabel;
    case 'suspect': return t('board.suspect');
    case 'person': return t('board.witness');
    case 'place': return t('board.place');
    case 'evidence': return c.tag ? `${t('board.evidence')} · ${c.tag}` : t('board.evidence');
    case 'fact': return `${t(`board.src.${c.source ?? 'start'}`)}${c.meta ? ` · ${c.meta}` : ''}${c.tag ? ` · ${c.tag}` : ''}`;
    case 'deduction': return t(c.status === 'confirmed' ? 'board.stamp.proven' : 'board.stamp.open');
    case 'contradiction': return t(c.status === 'broken' ? 'board.stamp.broken' : 'board.stamp.caught');
  }
}

/** The card, read: its words in full, what is strung to it, and the way to where it came from. */
function DetailSheet({ card, board, view, t, onClose, victimLabel }: {
  card: BoardCard; board: Board; view: InvestigationView; t: Translate; onClose: () => void; victimLabel: string;
}) {
  const strung = board.links
    .filter((l) => l.from === card.id || l.to === card.id)
    .map((l) => board.cards.find((c) => c.id === (l.from === card.id ? l.to : l.from)))
    .filter((c): c is BoardCard => !!c);
  const body = card.kind === 'deduction' && card.status === 'confirmed' ? card.body : card.kind === 'fact' || card.kind === 'contradiction' ? undefined : card.body;
  return (
    <View style={s.sheet} testID="board-sheet">
      <View style={s.sheetHead}>
        <Text style={s.sheetKind} numberOfLines={1}>{upper(kindLabel(t, card, victimLabel), t)}</Text>
        <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('board.close')}>
          <Icon name="close" size={18} tint={color.inkDim} />
        </Pressable>
      </View>
      <ScrollView style={{ maxHeight: 190 }} showsVerticalScrollIndicator={false}>
        <Text style={[s.sheetTitle, card.kind === 'contradiction' && s.sheetLie]} selectable>{card.title}</Text>
        {body ? <Text style={s.sheetBody} selectable>{body}</Text> : null}
        {strung.length ? (
          <View style={{ marginTop: space.sm }}>
            <Text style={s.sheetKind}>{upper(t('board.filed'), t)}</Text>
            {strung.slice(0, 6).map((c) => (
              <Text key={c.id} style={s.sheetLink} numberOfLines={1}>— {c.title}</Text>
            ))}
            {strung.length > 6 ? <Text style={s.sheetLink}>{t('board.more', { n: strung.length - 6 })}</Text> : null}
          </View>
        ) : null}
      </ScrollView>
      <Pressable onPress={() => { tap(); go(view, card.nav); }} style={s.sheetGo} accessibilityRole="button">
        <Text style={s.sheetGoText}>{navLabel(t, card.nav, view)}</Text>
        <Icon name="chevron" size={16} tint={color.paper} />
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#15110D' },
  head: { paddingHorizontal: space.lg, paddingTop: space.sm, paddingBottom: 6, backgroundColor: color.bg, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.border },
  headRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: space.sm },
  title: { fontFamily: font.serif, fontSize: 21, color: color.text, flexShrink: 1 },
  count: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1, color: '#D07A5E' },
  assist: { fontFamily: font.sans, fontSize: 12, color: color.textFaint, marginTop: 1 },
  chips: { gap: 6, paddingTop: 8, paddingRight: space.lg },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, minHeight: 32, borderRadius: 16, borderWidth: 1, borderColor: color.border },
  chipOn: { borderColor: '#B4492E', backgroundColor: '#3A1E1640' },
  chipText: { fontFamily: font.sansMedium, fontSize: 12.5, color: color.textDim },
  chipTextOn: { color: color.text },
  canvas: { flex: 1, overflow: 'hidden', backgroundColor: '#1A130E' },
  caseNo: { position: 'absolute', left: G.margin, top: 12, fontFamily: font.mono, fontSize: 11, letterSpacing: 1.4, color: '#CDB892', opacity: 0.7 },
  label: { position: 'absolute', flexDirection: 'row', alignItems: 'center', transform: [{ rotate: '-1.5deg' }] },
  tape: { position: 'absolute', left: -8, top: -2, width: 38, height: 26, backgroundColor: 'rgba(222,206,160,0.28)', transform: [{ rotate: '-8deg' }] },
  labelText: { fontFamily: font.serifItalic, fontSize: 22, color: '#EADCBD', opacity: 0.9, textShadowColor: 'rgba(0,0,0,0.6)', textShadowRadius: 3, textShadowOffset: { width: 0, height: 1 } },
  emptyText: { position: 'absolute', fontFamily: font.serifItalic, fontSize: 17, lineHeight: 24, color: '#EADCBD', opacity: 0.8 },
  zoom: { position: 'absolute', right: 12, top: 12, gap: 8 },
  zoomBtn: {
    width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(17,19,21,0.82)', borderWidth: 1, borderColor: color.border,
  },
  sheet: {
    position: 'absolute', left: 10, right: 10, bottom: 10, backgroundColor: color.paper, borderRadius: 3, padding: space.md,
    borderWidth: 1, borderColor: color.paperEdge, maxWidth: 560, alignSelf: 'center',
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 8,
  },
  sheetHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: space.sm },
  sheetKind: { fontFamily: font.mono, fontSize: 10, letterSpacing: 1.2, color: color.inkDim, flexShrink: 1 },
  sheetTitle: { fontFamily: font.serif, fontSize: 17, lineHeight: 23, color: color.ink, marginTop: 6 },
  sheetLie: { textDecorationLine: 'line-through', textDecorationColor: color.stamp, fontFamily: font.serifItalic },
  sheetBody: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.inkDim, marginTop: 6 },
  sheetLink: { fontFamily: font.serif, fontSize: 13, lineHeight: 18, color: color.ink, marginTop: 2 },
  sheetGo: {
    marginTop: space.md, minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: color.ink, borderRadius: 3,
  },
  sheetGoText: { fontFamily: font.sansBold, fontSize: 14, color: color.paper },
});
