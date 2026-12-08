// W22: the Case Board screen — the investigation as a corkboard. Pan with a finger (or drag the mouse), pinch or use
// the zoom buttons (wheel on web), tap a card to light its strings and read it, then jump to where it came from.
// A suspect chip lights that person's strings. Nothing on the board costs game time.
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { useBackClose } from '../a11y/back';
import { AccessibilityInfo, Platform, Pressable, ScrollView, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import { router } from 'expo-router';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withDecay, withTiming } from 'react-native-reanimated';
import { GestureDetector, usePanGesture, usePinchGesture, useSimultaneousGestures, useTapGesture } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import type { InvestigationView } from '../../../shared/api';
import { FaceCrop } from '../../art/components';
import { Icon } from '../../components/Icon';
import { tap } from '../../components/ui';
import type { Translate } from '../../i18n';
import { useReduceMotion } from '../../feel/juice';
import { color, font, space } from '../../theme/tokens';
import {
  buildBoard, cardCamera, clampPan, fitCamera, focusSet, G, hitCard, hitSlot, MAX_SCALE, minScale, navHref, neighbourhood, panRange,
  type Board, type BoardCard, type BoardNav,
} from './model';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { CorkLayer, StringsLayer } from './Cork';
import { CardShadow, CardView, PinIn, Timeline, upper } from './Cards';
import { a11yState } from '../a11y/state';

/** Per session, the cards already pinned on this run (new ones pin in) and where the camera was. */
const seenBy = new Map<string, Set<string>>();
/** W27-C: per session, the strings already tied on this run (new ones twang in) */
const seenLinksBy = new Map<string, Set<string>>();
const cameraBy = new Map<string, { s: number; x: number; y: number }>();

const clampOffset = clampPan;
/** the engraved glyph on a brass knob */
const KNOB_INK = '#2E200B';

export function BoardScreen({ view, t }: { view: InvestigationView; t: Translate }) {
  const board = useMemo(() => buildBoard(view), [view]);
  const reduce = useReduceMotion();
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  // W30-G: the board read as a list (every card by section, what it is strung to, and the way to its source). The
  // pan/pinch canvas has no screen-reader route through it; with a screen reader on, the list is what opens first.
  const [asList, setAsList] = useState(false);
  useEffect(() => {
    // react-native-web answers "on" whatever the browser does; the toggle is there on the web
    if (Platform.OS === 'web') return;
    let live = true;
    AccessibilityInfo.isScreenReaderEnabled().then((on) => { if (live && on) setAsList(true); }).catch(() => undefined);
    return () => { live = false; };
  }, []);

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

  // ── which strings twang in: tied since the board was last on screen (first visit: those touching a new card), each
  // just after the later of its two cards has pinned in
  const twang = useMemo(() => {
    const seen = seenLinksBy.get(view.sessionId);
    const out = new Map<string, number>();
    for (const l of board.links) {
      const fresh = seen ? !seen.has(l.id) : animate.has(l.from) || animate.has(l.to);
      if (fresh) out.set(l.id, Math.max(animate.get(l.from) ?? 0, animate.get(l.to) ?? 0) + 420 + Math.min(out.size, 10) * 40);
    }
    return out;
  }, [board, animate, view.sessionId]);
  useEffect(() => {
    const seen = seenLinksBy.get(view.sessionId) ?? new Set<string>();
    board.links.forEach((l) => seen.add(l.id));
    seenLinksBy.set(view.sessionId, seen);
  }, [board, view.sessionId]);

  // ── camera
  const sc = useSharedValue(1);
  const ox = useSharedValue(0);
  const oy = useSharedValue(0);
  const vw = useSharedValue(375);
  const vh = useSharedValue(600);
  const bw = useSharedValue(board.width);
  const bh = useSharedValue(board.height);
  /** W24: the furthest a pinch zooms out — the whole board both ways, not a fixed floor */
  const lo = useSharedValue(0.22);
  useEffect(() => {
    bw.value = board.width;
    bh.value = board.height;
    if (size) lo.value = minScale(size.w, size.h, board.width, board.height);
  }, [board, size, bw, bh, lo]);
  /** where the camera was before "whole board", so a second press goes back there */
  const beforeFit = useRef<{ s: number; x: number; y: number } | null>(null);
  const [fitted, setFitted] = useState(false);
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
    const k = Math.max(lo.value, Math.min(MAX_SCALE, s));
    const cx = clampOffset(x, vw.value, board.width * k);
    const cy = clampOffset(y, vh.value, board.height * k);
    const cfg = { duration: reduce ? 0 : 360, easing: Easing.out(Easing.cubic) };
    sc.value = withTiming(k, cfg);
    ox.value = withTiming(cx, cfg);
    oy.value = withTiming(cy, cfg);
    cameraBy.set(view.sessionId, { s: k, x: cx, y: cy });
  }, [board, reduce, sc, ox, oy, vw, vh, lo, view.sessionId]);

  const unfit = useCallback(() => { beforeFit.current = null; setFitted(false); }, []);

  const zoomBy = useCallback((f: number, fx?: number, fy?: number) => {
    unfit();
    const s = sc.value;
    const k = Math.max(lo.value, Math.min(MAX_SCALE, s * f));
    const px = fx ?? vw.value / 2;
    const py = fy ?? vh.value / 2;
    moveTo(k, px - ((px - ox.value) * k) / s, py - ((py - oy.value) * k) / s);
  }, [moveTo, unfit, sc, ox, oy, vw, vh, lo]);

  // W24: "whole board" fits both ways and centres it. Pressed again before you move, it goes back to where you were.
  const fit = useCallback(() => {
    if (beforeFit.current) {
      const b = beforeFit.current;
      unfit();
      moveTo(b.s, b.x, b.y);
      return;
    }
    const f = fitCamera(vw.value, vh.value, board.width, board.height);
    beforeFit.current = { s: sc.value, x: ox.value, y: oy.value };
    setFitted(true);
    moveTo(f.s, f.x, f.y);
  }, [board, moveTo, unfit, sc, ox, oy, vw, vh]);

  /** W24: follow a string — the camera runs to the card at the other end and opens it */
  const flyTo = useCallback((id: string) => {
    const c = board.cards.find((x) => x.id === id);
    if (!c) return;
    const cam = cardCamera(c, vw.value, vh.value, sc.value);
    unfit();
    moveTo(cam.s, cam.x, cam.y);
    setFocus(null);
    setSelected(id);
  }, [board, moveTo, unfit, sc, vw, vh]);

  // ── taps (hit-tested here, in board units)
  const onTapBoard = useCallback((bx: number, by: number) => {
    const c = hitCard(board, bx, by);
    if (c) { tap(); setSelected((cur) => (cur === c.id ? null : c.id)); return; }
    const sl = hitSlot(board, bx, by);
    if (sl) { tap(); setSelected(sl.facts[0].card); return; }
    setSelected(null);
  }, [board]);
  // W29-T: Android back puts the open card down before it leaves the board
  useBackClose(!!selected, () => setSelected(null));
  const tapRef = useRef(onTapBoard);
  tapRef.current = onTapBoard;
  const callTap = useCallback((x: number, y: number) => tapRef.current(x, y), []);
  const saveCam = useCallback(() => remember(), [remember]);
  const unfitRN = useCallback(() => unfit(), [unfit]);

  const pan = usePanGesture({
    minDistance: 6,
    maxPointers: 1,
    onBegin: () => {
      'worklet';
      // a finger down catches a sliding board
      cancelAnimation(ox);
      cancelAnimation(oy);
    },
    onUpdate: (e) => {
      'worklet';
      if (pinching.value) return;
      ox.value = clampOffset(ox.value + e.changeX, vw.value, bw.value * sc.value);
      oy.value = clampOffset(oy.value + e.changeY, vh.value, bh.value * sc.value);
    },
    onDeactivate: (e) => {
      'worklet';
      scheduleOnRN(unfitRN);
      if (pinching.value) return;
      // W24: a flick carries on and settles at the edge, like a sheet sliding on cork
      ox.value = withDecay({ velocity: e.velocityX, deceleration: 0.994, clamp: panRange(vw.value, bw.value * sc.value) });
      oy.value = withDecay({ velocity: e.velocityY, deceleration: 0.994, clamp: panRange(vh.value, bh.value * sc.value) });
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
      const s = Math.min(MAX_SCALE, Math.max(lo.value, s0.value * e.scale));
      const k = s / (s0.value || 1);
      ox.value = clampOffset(e.focalX - (f0x.value - ox0.value) * k, vw.value, bw.value * s);
      oy.value = clampOffset(e.focalY - (f0y.value - oy0.value) * k, vh.value, bh.value * s);
      sc.value = s;
    },
    onFinalize: () => {
      'worklet';
      pinching.value = 0;
      scheduleOnRN(saveCam);
      scheduleOnRN(unfitRN);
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
      unfit();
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
          <Text style={s.title} numberOfLines={2}>{t('board.title')}</Text>
          {/* W27-C: the count is a paper tag with a knot of red thread, not an orange readout */}
          <View style={s.headRight}>
            <View style={s.countTag}>
              <View style={s.countKnot} />
              <Text style={s.count} numberOfLines={1}>{t('board.strings', { n: ownStrings })}</Text>
            </View>
            {/* W40-A: the 32 pt pill sits in a 44 pt pressable (6 pt above and below, given back by negative margins):
                hitSlop did that on a phone only, the web ignores it */}
            <Pressable
              onPress={() => { tap(); setSelected(null); setAsList((v) => !v); }}
              style={({ pressed }) => [s.pad6, pressed && { opacity: 0.7 }]}
              accessibilityRole="button" accessibilityLabel={t(asList ? 'w30.board.close' : 'w30.board.list')} {...a11yState({ selected: asList })}
              accessibilityHint={asList ? undefined : t('w30.board.listHint')} testID="board-list-toggle"
            >
              <View style={[s.listBtn, asList && s.chipOn]}>
                <Text style={[s.chipText, asList && s.chipTextOn]}>{t(asList ? 'w30.board.asBoard' : 'w30.board.asList')}</Text>
              </View>
            </Pressable>
          </View>
        </View>
        <Text style={s.assist} numberOfLines={2}>{t(board.detective ? 'board.detective' : 'board.guided')}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
          {/* W33-QA: the 32 pt chips get 6 pt more above and below (44 pt to the finger), inside the row's padding.
              W40-A: as padding on the pressable (negative margins keep the row as it was), so the web has it too */}
          <Pressable onPress={() => focusOn(null)} style={s.pad6} accessibilityRole="button" {...a11yState({ selected: !focus })}>
            <View style={[s.chip, !focus && s.chipOn]}>
              <Text style={[s.chipText, !focus && s.chipTextOn]}>{t('board.focus.all')}</Text>
            </View>
          </Pressable>
          {view.suspects.map((p) => (
            <Pressable
              key={p.id}
              onPress={() => focusOn(p.id)}
              style={s.pad6}
              accessibilityRole="button"
              accessibilityLabel={t('board.focus.a11y', { name: p.name })}
              {...a11yState({ selected: focus === p.id })}
            >
              <View style={[s.chip, focus === p.id && s.chipOn]}>
                <FaceCrop id={p.id} size={22} initials={p.initials} tone={p.portraitTone} stage={p.composure} />
                <Text style={[s.chipText, focus === p.id && s.chipTextOn]} numberOfLines={1}>{p.name.split(' ')[0]}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={s.canvas} onLayout={onLayout} ref={canvasRef} collapsable={false}>
        <View style={StyleSheet.absoluteFill} importantForAccessibility={asList ? 'no-hide-descendants' : 'auto'} accessibilityElementsHidden={asList}>
        {size ? (
          <GestureDetector gesture={gesture}>
            <View style={StyleSheet.absoluteFill} collapsable={false}>
              <Animated.View style={[{ width: board.width, height: board.height, transformOrigin: [0, 0, 0] }, camStyle]}>
                <BoardSurface board={board} view={view} t={t} animate={animate} twang={twang} dimmed={dimmed} lit={lens?.links ?? null} victimLabel={victimLabel} empty={empty} onCard={setSelected} />
              </Animated.View>
            </View>
          </GestureDetector>
        ) : null}
        <View style={s.zoom} pointerEvents="box-none">
          <ZoomButton icon="plus" label={t('board.zoomIn')} onPress={() => zoomBy(1.25)} />
          <ZoomButton icon="minus" label={t('board.zoomOut')} onPress={() => zoomBy(1 / 1.25)} />
          <ZoomButton icon="fit" label={t(fitted ? 'board.fitBack' : 'board.fit')} on={fitted} onPress={fit} />
        </View>
        {card ? <DetailSheet card={card} board={board} view={view} t={t} onClose={() => setSelected(null)} victimLabel={victimLabel} onFollow={flyTo} /> : null}
        </View>
        {asList ? <BoardList board={board} view={view} t={t} focus={focus} victimLabel={victimLabel} /> : null}
      </View>
    </View>
  );
}

/**
 * W30-G: the board as a list, for a screen reader (and anyone who would rather read than pan). The same cards under
 * the board's own section labels in board order, each with its kind, its words, what it is strung to, and a tap to
 * where it came from; then the clock's times. The person filter above applies here too.
 */
function BoardList({ board, view, t, focus, victimLabel }: { board: Board; view: InvestigationView; t: Translate; focus: string | null; victimLabel: string }) {
  const lens = focus ? focusSet(board, focus) : null;
  const byId = new Map(board.cards.map((c) => [c.id, c] as const));
  const secs = [...board.sections].sort((a, b) => a.y - b.y);
  const groups = secs.map((sec, i) => {
    const next = secs[i + 1]?.y ?? Infinity;
    const cards = board.cards
      .filter((c) => c.y >= sec.y - 1 && c.y < next - 1 && (!lens || lens.cards.has(c.id)))
      .sort((a, b) => a.y - b.y || a.x - b.x);
    return { sec, cards };
  });
  const placed = new Set(groups.flatMap((g) => g.cards.map((c) => c.id)));
  const loose = board.cards.filter((c) => !placed.has(c.id) && (!lens || lens.cards.has(c.id)));
  const strung = (c: BoardCard) => board.links
    .filter((l) => l.from === c.id || l.to === c.id)
    .map((l) => byId.get(l.from === c.id ? l.to : l.from)?.title)
    .filter((x): x is string => !!x);
  const row = (c: BoardCard) => {
    const kind = kindLabel(t, c, victimLabel);
    const links = strung(c);
    const linkLine = links.length ? t('w30.board.links', { names: links.join(', ') }) : t('w30.board.noLinks');
    const body = c.kind === 'deduction' && c.status !== 'confirmed' ? undefined : c.kind === 'fact' || c.kind === 'contradiction' ? undefined : c.body;
    return (
      <Pressable
        key={c.id}
        onPress={() => { tap(); go(view, c.nav); }}
        style={({ pressed }) => [s.listRow, pressed && { opacity: 0.75 }]}
        accessibilityRole="button"
        accessibilityLabel={[kind, c.title, body, linkLine].filter(Boolean).join('. ')}
        accessibilityHint={navLabel(t, c.nav, view)}
        testID={`board-list-${c.id}`}
      >
        <Text style={s.sheetKind} numberOfLines={1}>{upper(kind, t)}</Text>
        <Text style={[s.listTitle, c.kind === 'contradiction' && s.sheetLie]}>{c.title}</Text>
        {body ? <Text style={s.sheetBody} numberOfLines={3}>{body}</Text> : null}
        <Text style={s.listLinks} numberOfLines={2}>{linkLine}</Text>
      </Pressable>
    );
  };
  const slots = board.timeline.slots.filter((sl) => !lens || sl.facts.some((f) => lens.cards.has(f.card)));
  return (
    <ScrollView style={s.list} contentContainerStyle={{ padding: space.lg, paddingBottom: space.xxl, gap: space.sm }} testID="board-list">
      {board.cards.length === 0 ? <Text style={s.listEmpty}>{t('w30.board.empty')}</Text> : null}
      {groups.filter((g) => g.cards.length && g.sec.key !== 'timeline').map((g) => (
        <View key={g.sec.key} style={{ gap: space.sm }}>
          <Text style={s.listSection} accessibilityRole="header">{t(`board.section.${g.sec.key}`)}</Text>
          {g.cards.map(row)}
        </View>
      ))}
      {loose.length ? <View style={{ gap: space.sm }}>{loose.map(row)}</View> : null}
      {slots.length ? (
        <View style={{ gap: 4 }}>
          <Text style={s.listSection} accessibilityRole="header">{t('board.section.timeline')}</Text>
          {slots.map((sl) => (
            <Text key={sl.time} style={s.listSlot} accessible accessibilityLabel={`${sl.time}. ${sl.facts.map((f) => f.text).join('. ')}`}>
              <Text style={s.listTime}>{sl.time}  </Text>{sl.facts.map((f) => f.text).join(' · ')}
            </Text>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

/** Everything drawn in board units (moves with the camera). */
function BoardSurface({ board, view, t, animate, twang, dimmed, lit, victimLabel, empty, onCard }: {
  board: Board; view: InvestigationView; t: Translate; animate: Map<string, number>; twang: Map<string, number>; dimmed: Set<string> | null; lit: Set<string> | null;
  victimLabel: string; empty: boolean; onCard: (id: string) => void;
}) {
  const label = (key: string) => t(`board.section.${key}`);
  return (
    <View style={{ width: board.width, height: board.height }}>
      <CorkLayer width={board.width} height={board.height} />
      <StringsLayer board={board} lit={lit} dimmed={dimmed} layer="under" twang={twang} />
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

function ZoomButton({ icon, label, onPress, on }: { icon: 'plus' | 'minus' | 'fit'; label: string; onPress: () => void; on?: boolean }) {
  return (
    <Pressable
      onPress={() => { tap(); onPress(); }}
      style={({ pressed }) => [s.zoomBtn, pressed && { transform: [{ scale: 0.94 }, { rotate: '18deg' }] }]}
      accessibilityRole="button"
      accessibilityLabel={label}
      {...a11yState(on === undefined ? undefined : { selected: on })}
    >
      {/* W27-C: a brass knob on the board's frame (radial brass, a knurled rim, the glyph engraved dark). W40-A: the
          40 pt knob in a 44 pt box (the 4 pt hit slop did nothing on the web); the column moved 2 pt to keep its place */}
      <Svg width={40} height={40} style={s.knob} pointerEvents="none">
        <Defs>
          <RadialGradient id="knob" cx="38%" cy="32%" rx="70%" ry="70%">
            <Stop offset="0" stopColor="#F4DDA2" />
            <Stop offset="0.5" stopColor="#C69A4E" />
            <Stop offset="1" stopColor="#5E4216" />
          </RadialGradient>
        </Defs>
        <Circle cx={20} cy={21.5} r={18.5} fill="rgba(0,0,0,0.45)" />
        <Circle cx={20} cy={20} r={18.5} fill="url(#knob)" stroke={on ? '#B4492E' : '#3E2B0E'} strokeWidth={on ? 1.6 : 0.8} />
        <Circle cx={20} cy={20} r={14.5} fill="none" stroke="rgba(62,43,14,0.45)" strokeWidth={0.8} strokeDasharray="1.2 1.6" />
      </Svg>
      {icon === 'plus' ? <View style={{ width: 13, height: 13, alignItems: 'center', justifyContent: 'center' }}><View style={{ position: 'absolute', width: 13, height: 2, backgroundColor: KNOB_INK }} /><View style={{ position: 'absolute', width: 2, height: 13, backgroundColor: KNOB_INK }} /></View>
        : icon === 'minus' ? <View style={{ width: 13, height: 2, backgroundColor: KNOB_INK }} />
          : <FitGlyph in={!!on} />}
    </Pressable>
  );
}

/** Four corner marks: pointing out (the whole board), or, once fitted, pointing in (back to where you were). */
function FitGlyph({ in: inward }: { in: boolean }) {
  const c = inward ? '#7A2614' : KNOB_INK;
  const w = 1.6;
  return (
    <View style={{ width: 16, height: 16 }}>
      {([[true, true], [true, false], [false, true], [false, false]] as const).map(([top, left], i) => (
        <View
          key={i}
          style={[
            { position: 'absolute', width: 6, height: 6, borderColor: c },
            top ? { top: 0 } : { bottom: 0 },
            left ? { left: 0 } : { right: 0 },
            // outward: the corner's own edges; inward: the edges facing the middle (an "exit full screen" mark)
            (top !== inward) ? { borderTopWidth: w } : { borderBottomWidth: w },
            (left !== inward) ? { borderLeftWidth: w } : { borderRightWidth: w },
          ]}
        />
      ))}
    </View>
  );
}

function navLabel(t: Translate, nav: BoardNav, view: InvestigationView): string {
  switch (nav.to) {
    case 'scene': return nav.zoneId ? t('board.go.closeUp') : t('board.go.scene');
    case 'person': return view.suspects.find((x) => x.id === nav.suspectId)?.interview.open ? t('board.go.interview') : t('board.go.person');
    case 'people': return nav.personId ? t('board.go.person') : t('board.go.people');
    case 'notebook': return nav.evidenceId ? t('board.go.item') : t('board.go.notebook');
    case 'deductions': return nav.deductionId ? t('board.go.deduction') : t('board.go.deductions');
    case 'briefing': return t('board.go.briefing');
    case 'map': return t('board.go.map');
  }
}

function go(view: InvestigationView, nav: BoardNav) {
  // W24: every route deep-links (the close-up, the person, the question); see navHref in model.ts
  const { href, push } = navHref(view, nav);
  if (push) router.push(href as never);
  else router.navigate(href as never);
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
function DetailSheet({ card, board, view, t, onClose, victimLabel, onFollow }: {
  card: BoardCard; board: Board; view: InvestigationView; t: Translate; onClose: () => void; victimLabel: string; onFollow: (id: string) => void;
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
            {/* W24: a string can be followed — the camera runs along it to the card at the other end and opens it */}
            {strung.slice(0, 6).map((c) => (
              <Pressable
                key={c.id}
                onPress={() => { tap(); onFollow(c.id); }}
                style={({ pressed }) => [s.sheetLinkRow, pressed && { opacity: 0.6 }]}
                accessibilityRole="button"
                accessibilityLabel={t('board.follow', { title: c.title })}
              >
                <View style={[s.knot, c.kind === 'deduction' && { backgroundColor: color.ink }]} />
                <Text style={s.sheetLink} numberOfLines={1}>{c.title}</Text>
                <Icon name="chevron" size={13} tint={color.inkDim} />
              </Pressable>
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
  // W40-A: when the title, the thread count and the list toggle do not fit one line (DE "Ermittlungstafel" at large
  // text pushed "Liste" off the screen) the count and the toggle go to the next line, still on the right
  headRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: space.sm, flexWrap: 'wrap' },
  title: { fontFamily: font.serif, fontSize: 21, color: color.text, flexShrink: 1 },
  headRight: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginLeft: 'auto' },
  listBtn: { minHeight: 32, minWidth: 44, paddingHorizontal: 10, borderRadius: 16, borderWidth: 1, borderColor: color.border, alignItems: 'center', justifyContent: 'center' },
  list: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: '#15110D' },
  listSection: { fontFamily: font.serifItalic, fontSize: 19, color: '#EADCBD', marginTop: space.md },
  listRow: { backgroundColor: color.paper, borderRadius: 3, paddingHorizontal: space.md, paddingVertical: 10, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, minHeight: 44 },
  listTitle: { fontFamily: font.serif, fontSize: 16, lineHeight: 21, color: color.ink, marginTop: 4 },
  listLinks: { fontFamily: font.mono, fontSize: 11, lineHeight: 15, color: color.inkDim, marginTop: 6 },
  listSlot: { fontFamily: font.sans, fontSize: 13.5, lineHeight: 19, color: '#D9CDB4' },
  listTime: { fontFamily: font.monoMedium, color: '#EADCBD' },
  listEmpty: { fontFamily: font.serifItalic, fontSize: 16, color: '#EADCBD', opacity: 0.8 },
  countTag: {
    flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: color.paper, paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 2, transform: [{ rotate: '1.5deg' }], borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
  },
  countKnot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#B4492E' },
  count: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 0.6, color: color.ink },
  assist: { fontFamily: font.sans, fontSize: 12, color: color.textFaint, marginTop: 1 },
  chips: { gap: 6, paddingTop: 8, paddingBottom: 6, paddingRight: space.lg },
  pad6: { paddingVertical: 6, marginVertical: -6 },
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
  zoom: { position: 'absolute', right: 10, top: 10, gap: 4 },
  zoomBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  knob: { position: 'absolute', left: 2, top: 2 },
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
  sheetLink: { fontFamily: font.serif, fontSize: 13.5, lineHeight: 18, color: color.ink, flex: 1, minWidth: 0 },
  sheetLinkRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 34,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.paperEdge,
  },
  knot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#B4492E' },
  sheetGo: {
    marginTop: space.md, minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: color.ink, borderRadius: 3,
  },
  sheetGoText: { fontFamily: font.sansBold, fontSize: 14, color: color.paper },
});
