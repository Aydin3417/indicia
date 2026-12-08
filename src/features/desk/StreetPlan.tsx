// W27-B: the Map tab's header — the case's district as a street plan drawn in ink on a sheet pinned to the desk, the
// places as pinned paper tags, and the place you are at under the lamp. Purely visual over the same data as the list
// below it (a tag scrolls the list to its place); the layout is seeded by the case, so a case always draws the same
// streets. No art asset: react-native-svg strokes over the paper texture.
import { useEffect, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Circle, G, Line, Path, Rect } from 'react-native-svg';
import type { InvestigationView } from '../../../shared/api';
import { Textured } from '../../art/components';
import { useReduceMotion } from '../../feel/juice';
import { color, font } from '../../theme/tokens';
import { LampPool, M, Pin } from './materials';
import type { Translate } from '../../i18n';

/** Tiny deterministic PRNG (the same district every time a case is opened). */
function seeded(key: string) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
  let s = h >>> 0 || 1;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}

interface District {
  streets: string[];
  blocks: { x: number; y: number; w: number; h: number; hatch: boolean }[];
  water: string | null;
  cells: { x: number; y: number }[];
}

/** Lays out a district on a COLS × ROWS grid of blocks between streets, with one canal or none. */
function district(key: string, W: number, H: number, cols: number, rows: number): District {
  const r = seeded(key);
  const xs = Array.from({ length: cols + 1 }, (_, i) => (i / cols) * W + (i > 0 && i < cols ? (r() - 0.5) * 18 : 0));
  const ys = Array.from({ length: rows + 1 }, (_, i) => (i / rows) * H + (i > 0 && i < rows ? (r() - 0.5) * 14 : 0));
  const streets: string[] = [];
  for (let i = 1; i < cols; i++) streets.push(`M${xs[i] + (r() - 0.5) * 8} -4 L${xs[i] + (r() - 0.5) * 8} ${H + 4}`);
  for (let j = 1; j < rows; j++) streets.push(`M-4 ${ys[j] + (r() - 0.5) * 6} L${W + 4} ${ys[j] + (r() - 0.5) * 6}`);
  // a diagonal old road through the grid
  const d0 = r() * H * 0.5;
  streets.push(`M-4 ${d0} Q ${W * 0.5} ${d0 + H * 0.35} ${W + 4} ${H * (0.55 + r() * 0.4)}`);
  const blocks: District['blocks'] = [];
  const cells: District['cells'] = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x0 = xs[i] + 7;
      const y0 = ys[j] + 7;
      const w = xs[i + 1] - xs[i] - 14;
      const h = ys[j + 1] - ys[j] - 14;
      // a block split in two now and then, like a real plan
      if (r() < 0.35) {
        const f = 0.4 + r() * 0.2;
        blocks.push({ x: x0, y: y0, w: w * f - 3, h, hatch: r() < 0.5 });
        blocks.push({ x: x0 + w * f + 3, y: y0, w: w * (1 - f) - 3, h, hatch: r() < 0.5 });
      } else blocks.push({ x: x0, y: y0, w, h, hatch: r() < 0.5 });
      cells.push({ x: (xs[i] + xs[i + 1]) / 2, y: (ys[j] + ys[j + 1]) / 2 });
    }
  }
  const water = r() < 0.75 ? `M${W * (0.1 + r() * 0.2)} ${H + 6} C ${W * 0.3} ${H * 0.6}, ${W * 0.05} ${H * 0.35}, ${W * (0.15 + r() * 0.15)} -6` : null;
  return { streets, blocks, water, cells };
}

const COLS = 3;
const ROWS = 3;

export function StreetPlan({ view, t, onPick }: { view: InvestigationView; t: Translate; onPick: (placeId: string) => void }) {
  const win = useWindowDimensions();
  const W = Math.min(728, win.width - 32) - 2;
  const places = view.map.places;
  // W30-G: a case with one to three places (the one-room tutorial) gets a single row of blocks, a strip of the
  // district rather than half the first screen; the room's card and the people below come into view at once
  const few = places.length <= 3;
  const rows = few ? 1 : ROWS;
  const H = few ? 112 : Math.round(Math.min(250, Math.max(200, W * 0.6)));
  const key = view.case.id;
  const d = useMemo(() => district(key, W, H, COLS, rows), [key, W, H, rows]);
  // each place gets its own block; the order is seeded too, so a place keeps its corner of town
  const slots = useMemo(() => {
    const r = seeded(`${key}:places`);
    const order = d.cells.map((_, i) => i).sort(() => r() - 0.5);
    return places.map((p, i) => ({ p, c: d.cells[order[i % order.length]!]!, cell: order[i % order.length]! }));
  }, [d, places, key]);
  const here = places.find((p) => p.here);
  const cellW = W / COLS;
  // W30-G: the compass sits in a corner block no tag stands in (Kessler's workshop tag ran under it, top right)
  const taken = new Set(slots.map((x) => x.cell));
  const last = d.cells.length - 1;
  const corner = [COLS - 1, last, 0].find((i) => !taken.has(i)) ?? COLS - 1;
  const cx = corner % COLS === 0 ? 22 : W - 22;
  const cy = corner === 0 || corner === COLS - 1 ? 20 : H - 30;

  return (
    <View style={s.pinned} accessible accessibilityLabel={t('w27b.plan.a11y', { n: places.length, here: here?.name ?? t('w27b.plan.station') })} testID="map-plan">
      <Textured name="paper" opacity={0.7} tint="#E2DBC9" style={[s.sheet, { minHeight: H + 30 }]}>
        <View style={{ height: H }}>
          <Svg width={W} height={H}>
            {d.water ? (
              <G>
                <Path d={d.water} stroke="rgba(88,116,140,0.35)" strokeWidth={22} fill="none" strokeLinecap="round" />
                <Path d={d.water} stroke="rgba(40,60,82,0.55)" strokeWidth={1} fill="none" strokeDasharray="1 4" />
              </G>
            ) : null}
            {d.blocks.map((b, i) => (
              <G key={i}>
                <Rect x={b.x} y={b.y} width={Math.max(4, b.w)} height={Math.max(4, b.h)} fill="rgba(70,62,48,0.06)" stroke="rgba(30,29,27,0.55)" strokeWidth={0.9} />
                {b.hatch ? Array.from({ length: Math.ceil((b.w + b.h) / 9) }, (_, k) => {
                  const o = k * 9;
                  const x1 = b.x + Math.max(0, o - b.h);
                  const y1 = b.y + Math.min(b.h, o);
                  const x2 = b.x + Math.min(b.w, o);
                  const y2 = b.y + Math.max(0, o - b.w);
                  return <Line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(30,29,27,0.16)" strokeWidth={0.6} />;
                }) : null}
              </G>
            ))}
            {d.streets.map((p, i) => <Path key={i} d={p} stroke="rgba(30,29,27,0.18)" strokeWidth={6} fill="none" />)}
            {/* compass */}
            <G x={cx} y={cy}>
              <Circle r={11} fill="none" stroke="rgba(30,29,27,0.5)" strokeWidth={0.8} />
              <Path d="M0 -10 L3 0 L0 -2 L-3 0 Z" fill="rgba(30,29,27,0.8)" />
              <Path d="M0 10 L3 0 L0 2 L-3 0 Z" fill="none" stroke="rgba(30,29,27,0.6)" strokeWidth={0.7} />
            </G>
          </Svg>
          <Text style={[s.north, { left: cx - 4, top: cy + 16 }]}>{t('w27b.plan.north')}</Text>
          {slots.map(({ p, c }) => {
            const left = Math.max(4, Math.min(W - (cellW - 8) - 4, c.x - (cellW - 8) / 2));
            return (
              <View key={p.id} style={[s.slot, { left, top: c.y - 26, width: cellW - 8 }]} pointerEvents="box-none">
                {p.here ? <HereLamp /> : null}
                <Pressable
                  onPress={() => onPick(p.id)}
                  hitSlop={6}
                  accessibilityRole="button"
                  accessibilityLabel={p.here ? `${p.name} · ${t('desk.map.here')}` : p.name}
                  testID={`plan-${p.id}`}
                  style={({ pressed }) => [s.tagWrap, pressed && { transform: [{ scale: 0.97 }] }]}
                >
                  <View style={s.pin}><Pin size={14} tint={p.here ? '#B8402F' : '#7C2D30'} /></View>
                  <View style={[s.tag, p.here && s.tagHere, { transform: [{ rotate: `${((p.id.length * 37) % 7) - 3}deg` }] }]}>
                    {/* W40-A: a label on the plan grows less than body text (it has a block of town, not a column); a name still too
                        long ends in "…" here and is read in full on its card below and in the plan's label */}
                    <Text style={[s.tagText, p.here && { color: color.stamp }]} numberOfLines={3} maxFontSizeMultiplier={1.15}>{p.name}</Text>
                    {typeof p.zonesLeft === 'number' && p.zonesLeft > 0 && p.hasScene ? <Text style={s.tagCount}>{p.zonesLeft}</Text> : null}
                  </View>
                </Pressable>
              </View>
            );
          })}
          {!here ? (
            <View style={[s.station, { left: 10, bottom: 8 }]} pointerEvents="none">
              <Pin size={12} tint="#B8402F" />
              <Text style={s.stationText}>{t('w27b.plan.station')}</Text>
            </View>
          ) : null}
        </View>
        <View style={s.cartouche}>
          <Text style={s.cartoucheText} numberOfLines={1}>{t('w27b.plan.title')} · {view.case.caseNumber}</Text>
          <Text style={s.cartoucheTitle} numberOfLines={1}>{view.case.title}</Text>
        </View>
      </Textured>
      {/* two pins hold the sheet to the desk */}
      <View style={[s.corner, { left: 6 }]}><Pin size={13} tint="#8F3A2C" /></View>
      <View style={[s.corner, { right: 6 }]}><Pin size={13} tint="#8F3A2C" /></View>
    </View>
  );
}

/** The amber lamp over the place you are at: a warm pool that breathes very slowly (still under reduce motion). */
function HereLamp() {
  const reduce = useReduceMotion();
  const p = useSharedValue(0.85);
  useEffect(() => {
    if (reduce) return;
    p.value = withRepeat(withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [p, reduce]);
  const st = useAnimatedStyle(() => ({ opacity: p.value }));
  return (
    <Animated.View pointerEvents="none" style={[s.lamp, st]}>
      <LampPool size={150} tint="rgba(255,190,96,0.7)" />
    </Animated.View>
  );
}

const s = StyleSheet.create({
  pinned: { marginTop: 14, transform: [{ rotate: '-0.5deg' }], shadowColor: '#000', shadowOpacity: 0.55, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 6 },
  sheet: { borderRadius: 2, borderWidth: StyleSheet.hairlineWidth, borderColor: '#B7AE98' },
  corner: { position: 'absolute', top: 4 },
  north: { position: 'absolute', top: 36, width: 8, fontFamily: font.monoMedium, fontSize: 9, color: 'rgba(30,29,27,0.7)', textAlign: 'center' },
  slot: { position: 'absolute', alignItems: 'center' },
  lamp: { position: 'absolute', top: -60, alignSelf: 'center', width: 150, height: 150, alignItems: 'center', justifyContent: 'center' },
  tagWrap: { alignItems: 'center', minHeight: 44, minWidth: 44 },
  pin: { zIndex: 2, marginBottom: -5 },
  tag: {
    flexDirection: 'row', alignItems: 'center', gap: 4, maxWidth: '100%', backgroundColor: '#F3EEDF', paddingHorizontal: 6, paddingVertical: 3,
    borderWidth: StyleSheet.hairlineWidth, borderColor: '#A89F88', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 1
  },
  tagHere: { backgroundColor: '#FFF6DE', borderColor: color.stamp, borderWidth: 1 },
  tagText: { flexShrink: 1, fontFamily: font.mono, fontSize: 10, lineHeight: 12.5, color: color.ink, textAlign: 'center' },
  tagCount: { fontFamily: font.monoMedium, fontSize: 9.5, color: '#F3EEDF', backgroundColor: M.pencilRed, borderRadius: 7, minWidth: 14, textAlign: 'center', paddingHorizontal: 3, overflow: 'hidden' },
  station: { position: 'absolute', flexDirection: 'row', alignItems: 'center', gap: 4 },
  stationText: { fontFamily: font.serifItalic, fontSize: 13, color: '#24324A' },
  // W39-A: when the case number and the title do not fit one line (360 pt at 1.35x: "The Ke…"), the title takes a
  // second line of the foot, right-aligned, and the sheet grows with it; one line as before when they fit
  cartouche: { minHeight: 30, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', columnGap: 10, rowGap: 2, paddingVertical: 4, paddingHorizontal: 10, borderTopWidth: 1, borderTopColor: 'rgba(30,29,27,0.6)' },
  cartoucheText: { fontFamily: font.mono, fontSize: 9.5, letterSpacing: 1.2, color: color.inkDim, textTransform: 'uppercase' },
  cartoucheTitle: { flexGrow: 1, fontFamily: font.serifItalic, fontSize: 13, color: color.ink, textAlign: 'right' },
});
