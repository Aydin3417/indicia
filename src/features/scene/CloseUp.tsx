import { useEffect } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { altOf, closeUpArt, preload } from '../../art';
import { EvidenceCard } from '../../art/fallback';
import type { PlanScene } from '../../art/procedural';
import { useLocale } from '../../i18n';
import Animated, { Easing, FadeIn, FadeInDown, FadeOut, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { Textured } from '../../art/components';
import { PhotoCorners, Tag } from '../desk/materials';
import Svg, { Circle, Defs, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import type { DetailView, EvidenceV2View, Segment, ZoneView } from '../../../shared/api';
import { color, font } from '../../theme/tokens';
import { CloseUpArt } from './CloseUpArt';
import { useReduceMotion } from '../../feel/juice';
import type { SceneStringKey } from './strings';
import type { SceneTool } from './types';

const MARK: Record<'uv' | 'dust' | 'camera', string> = { uv: '#A48CFF', dust: '#E8E2D6', camera: '#9AAE9B' };

function DetailMark({ d, tool, size, selected, pending, n }: { d: DetailView; tool: SceneTool; size: number; selected: boolean; pending: boolean; n: number }) {
  const c = size / 2;
  if (d.found) {
    // W27-B: a found detail wears a numbered evidence marker, a folded paper tent (selected: lit amber)
    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={26} height={22} viewBox="0 0 26 22">
          <Path d="M3 20 L8 3 H18 L23 20 Z" fill="rgba(0,0,0,0.4)" transform="translate(1 1.5)" />
          <Path d="M3 20 L8 3 H18 L23 20 Z" fill={selected ? '#F2C96B' : '#EFE6CF'} stroke="#1E1D1B" strokeWidth={0.9} />
          <Path d="M8 3 L13 20 L18 3" fill="none" stroke="rgba(30,29,27,0.25)" strokeWidth={0.7} />
        </Svg>
        <Text style={st.markerNum}>{n}</Text>
      </View>
    );
  }
  if (d.tool && d.tool === tool) {
    const k = MARK[d.tool];
    return (
      <Svg width={size} height={size}>
        {d.tool === 'uv' ? <Circle cx={c} cy={c} r={c * 0.55} fill={k} opacity={pending ? 0.5 : 0.3} /> : null}
        {d.tool === 'dust' ? (
          <>
            <Circle cx={c} cy={c} r={c * 0.5} stroke={k} strokeWidth={1} strokeDasharray="1,3" fill="none" opacity={0.9} />
            <Circle cx={c} cy={c} r={c * 0.32} stroke={k} strokeWidth={1} strokeDasharray="1,3" fill="none" opacity={0.8} />
            <Circle cx={c} cy={c} r={c * 0.14} stroke={k} strokeWidth={1} fill="none" opacity={0.7} />
          </>
        ) : null}
        {d.tool === 'camera' ? (
          <Path d={`M${c - 14} ${c - 6} v-8 h8 M${c + 6} ${c - 14} h8 v8 M${c + 14} ${c + 6} v8 h-8 M${c - 6} ${c + 14} h-8 v-8`} stroke={k} strokeWidth={1.6} fill="none" />
        ) : null}
        <Circle cx={c} cy={c} r={2.2} fill={k} />
      </Svg>
    );
  }
  if (d.tool) {
    // something is there, but this light doesn't show what
    return (
      <Svg width={size} height={size}>
        <Circle cx={c} cy={c} r={c * 0.34} stroke="#8E887C" strokeWidth={1} strokeDasharray="2,3" fill="none" opacity={0.85} />
      </Svg>
    );
  }
  return (
    <Svg width={size} height={size}>
      {/* a glint that reads on a painted plate: a dark halo under a warm ring, never a solid blob */}
      <Circle cx={c} cy={c} r={c * 0.34} stroke="rgba(14,15,16,0.55)" strokeWidth={4} fill="none" />
      <Circle cx={c} cy={c} r={c * 0.34} stroke="#FFE2B0" strokeWidth={1.3} fill={pending ? 'rgba(255,226,176,0.35)' : 'rgba(255,226,176,0.08)'} />
      <Circle cx={c} cy={c} r={2.4} fill="#FFE9C4" />
    </Svg>
  );
}

/** A find (wave 10, ui.md C3): a warm ring swells off the spot and fades, once, as the detail is found. */
function FoundBurst({ size }: { size: number }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  useEffect(() => { p.value = withTiming(1, { duration: reduce ? 300 : 700, easing: Easing.out(Easing.cubic) }); }, [p, reduce]);
  const st = useAnimatedStyle(() => ({ opacity: 1 - p.value, transform: [{ scale: reduce ? 1 : 0.5 + p.value * 1.3 }] }));
  return <Animated.View pointerEvents="none" style={[st, { position: 'absolute', width: size, height: size, borderRadius: size / 2, borderWidth: 2, borderColor: '#FFE2B0' }]} />;
}

/**
 * W17 (first ten minutes): a document this spot put in the notebook, readable in the close-up itself. A newcomer used to
 * see the log on the guard's desk, tap it, get "nothing there", and have to find it again under Notebook → Evidence.
 */
function DocInPlace({ doc, tt, busyKey, onCollect }: {
  doc: EvidenceV2View; tt: (k: SceneStringKey) => string; busyKey: string | null; onCollect: (doc: EvidenceV2View, seg: Segment) => void;
}) {
  const open = (doc.body ?? []).some((line) => line.some((x) => x.key && !x.collected && x.mark === 'underline'));
  return (
    <View style={st.doc} testID={`closeup-doc-${doc.id}`}>
      <Text style={st.docName}>{doc.code} · {doc.name}</Text>
      {open ? <Text style={st.docHint}>{tt('scene.closeup.readHint')}</Text> : null}
      {(doc.body ?? []).map((line, i) => {
        // W41-C1 (P1#15): a tap in the gap between two wrapped rows of an underlined phrase hit the line, not the
        // phrase, and did nothing. A line with one phrase still to note takes the tap anywhere on it for that phrase.
        const live = line.filter((x) => x.key && !x.collected);
        const only = live.length === 1 ? live[0] : null;
        return (
        <Text key={i} style={st.docLine} onPress={only ? () => onCollect(doc, only) : undefined} suppressHighlighting>
          {line.map((seg, j) => {
            if (!seg.key) return <Text key={j}>{seg.text}</Text>;
            const style = seg.collected ? st.segDone : seg.mark === 'underline' ? st.segUnder : undefined;
            return (
              <Text
                key={j}
                style={[style, busyKey === seg.key && { opacity: 0.5 }]}
                onPress={seg.collected ? undefined : () => onCollect(doc, seg)}
                accessibilityRole={seg.collected ? undefined : 'link'}
                suppressHighlighting
              >
                {seg.text}
              </Text>
            );
          })}
        </Text>
        );
      })}
    </View>
  );
}

export function CloseUp({
  zone, scene, caseNumber, tool, tt, width, selectedDetail, pendingDetail, onDetail, bare, onTap, tapAt, docs, onCollect, busyKey, enterDelay = 0, misses,
}: {
  /** W37-B (B4): empty taps on this print during the visit (0..1), drawn as faint chalk rings */
  misses?: { x: number; y: number }[];
  /** W27-B: the print fades in this late, while the room's camera pushes into the spot under it */
  enterDelay?: number;
  zone: ZoneView;
  /** W20-A: the room, for the drawn evidence card when the spot has no painting */
  scene?: PlanScene;
  caseNumber?: string;
  tool: SceneTool;
  tt: (k: SceneStringKey) => string;
  width: number;
  selectedDetail: string | null;
  pendingDetail: string | null;
  onDetail: (d: DetailView, at: { x: number; y: number }) => void;
  /** assist level Detective (stream G): no ring on a detail until it is found; the spot is still there to tap */
  bare?: boolean;
  /** wave 10 tap-to-find: a tap anywhere on the print, as 0..1 of the plate (the server hit-tests it) */
  onTap?: (x: number, y: number) => void;
  /** where the pending / last tap is (0..1), drawn as a small reticle */
  tapAt?: { x: number; y: number } | null;
  /** W17: the readable documents found at this spot (already in the notebook), and how to note a line from them */
  docs?: EvidenceV2View[];
  onCollect?: (doc: EvidenceV2View, seg: Segment) => void;
  busyKey?: string | null;
}) {
  // the close-up fills the card's width (a square print with a thin paper border, ART_BIBLE §7)
  // W17: a spot with a document to read keeps a smaller print, so the page itself is on screen without scrolling
  const plate = Math.max(120, Math.min(width - 38, 440, docs?.length && onCollect ? Math.round(width * 0.62) : 440));
  const art = closeUpArt(zone.id);
  const locale = useLocale();
  useEffect(() => { if (tool === 'uv' && art?.uv) preload([art.uv]); }, [tool, art]);
  const pulse = useSharedValue(0.55);
  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 1300, easing: Easing.inOut(Easing.quad) }), -1, true);
  }, [pulse]);
  const glow = useAnimatedStyle(() => ({ opacity: pulse.value }));
  const details = zone.closeUp?.details ?? [];
  const found = details.filter((d) => d.found);
  const artKey = zone.closeUp?.art ?? zone.id;
  /** the evidence marker number of each found detail, in the order the spot lists them */
  const markerOf = (id: string) => found.findIndex((d) => d.id === id) + 1;
  const exhibit = Math.max(1, (scene?.zones ?? []).findIndex((z) => z.id === zone.id) + 1);

  return (
    <Animated.View entering={FadeIn.delay(enterDelay).duration(220)} exiting={FadeOut.duration(200)} style={st.wrap}>
      <Textured name="desk" tint="#120F0D" opacity={0.85} style={StyleSheet.absoluteFill} />
      {/* a soft lamp vignette over the desk, darker at the edges */}
      <Svg pointerEvents="none" style={StyleSheet.absoluteFill} width="100%" height="100%">
        <Defs>
          <RadialGradient id="cuVig" cx="50%" cy="38%" rx="75%" ry="65%">
            <Stop offset="0" stopColor="#000" stopOpacity={0} />
            <Stop offset="0.6" stopColor="#000" stopOpacity={0.15} />
            <Stop offset="1" stopColor="#000" stopOpacity={0.6} />
          </RadialGradient>
        </Defs>
        <Rect x={0} y={0} width="100%" height="100%" fill="url(#cuVig)" />
      </Svg>
      <ScrollView contentContainerStyle={st.content} showsVerticalScrollIndicator={false}>
        <View style={st.head}>
          <Text style={st.eyebrow}>{tt('scene.cost.closeUp')}{caseNumber ? ` · ${caseNumber}` : ''}</Text>
        </View>
        <View style={st.printWrap}>
        <Animated.View entering={FadeInDown.delay(enterDelay).duration(280)} style={[st.plate, { width: plate + 6, height: plate + 6 }]} testID="closeup-plate">
          {art ? (
            <Image source={(tool === 'uv' && art.uv ? art.uv : art.base).src} style={{ width: plate, height: plate }} resizeMode="cover" accessibilityLabel={altOf(tool === 'uv' && art.uv ? art.uv : art.base, locale)} />
          ) : scene ? (
            // W20-A: no painting for this spot: the plan around it as a framed evidence photograph
            <EvidenceCard scene={scene} zoneId={zone.id} size={plate} index={Math.max(1, scene.zones.findIndex((z) => z.id === zone.id) + 1)} caseNumber={caseNumber} />
          ) : <CloseUpArt artKey={artKey} size={plate} />}
          {tool === 'uv' && !art?.uv ? <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(40,20,120,0.35)' }]} /> : null}
          {onTap ? (
            // under the marked spots: a tap that misses every spot is a free-form look (wave 10, server hit-test)
            <Pressable
              testID="closeup-tap"
              accessibilityRole="button"
              accessibilityLabel={tt(bare ? 'scene.hint.closeupTap' : 'scene.hint.closeupTapMarked')}
              onPress={(e) => {
                // native: locationX/Y; web: the DOM event's offsetX/Y (the layer has no children, so it is the target)
                const ne = e.nativeEvent as unknown as { locationX?: number; locationY?: number; offsetX?: number; offsetY?: number };
                const num = (v?: number) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);
                const lx = num(ne.locationX) ?? num(ne.offsetX);
                const ly = num(ne.locationY) ?? num(ne.offsetY);
                if (lx === undefined || ly === undefined) return;
                onTap(Math.min(1, Math.max(0, lx / plate)), Math.min(1, Math.max(0, ly / plate)));
              }}
              style={{ position: 'absolute', left: 0, top: 0, width: plate, height: plate }}
            />
          ) : null}
          {(misses ?? []).map((m, i) => (
            <View key={`${i}-${m.x}-${m.y}`} pointerEvents="none" style={[st.chalk, { left: m.x * plate - 13, top: m.y * plate - 13 }]} testID="closeup-chalk" />
          ))}
          {tapAt ? <View pointerEvents="none" style={[st.tapMark, { left: tapAt.x * plate - 14, top: tapAt.y * plate - 14 }]} testID="closeup-tap-mark" /> : null}
          {details.map((d) => {
            // stream G may stop sending where an unfound detail is: nothing to draw or tap until it is found
            if (typeof d.x !== 'number' || typeof d.y !== 'number') return null;
            const hit = Math.max(48, (d.r ?? 0.05) * plate * 2);
            const hide = bare && !d.found;
            const left = d.x * plate - hit / 2;
            const top = d.y * plate - hit / 2;
            const dim = !d.found && !(d.tool && d.tool === tool);
            return (
              <Pressable
                key={d.id}
                testID={`detail-${d.id}`}
                accessibilityRole="button"
                accessibilityLabel={d.found ? d.label : tt('scene.closeup.something')}
                onPress={() => onDetail(d, { x: d.x * plate, y: d.y * plate })}
                style={[st.detail, { left, top, width: hit, height: hit }]}
              >
                {hide ? null : (
                  // W37-B: in Guided the rings come out after a while; they fade in when they do
                  <Animated.View entering={FadeIn.duration(500)} style={dim ? glow : undefined}>
                    <DetailMark d={d} tool={tool} size={hit} selected={selectedDetail === d.id} pending={pendingDetail === d.id} n={markerOf(d.id)} />
                  </Animated.View>
                )}
                {d.found && selectedDetail === d.id ? <FoundBurst key={d.id} size={hit} /> : null}
              </Pressable>
            );
          })}
          <PhotoCorners size={14} />
        </Animated.View>
        {/* the caption: an evidence tag tied to the print */}
        <View style={st.tagHang}>
          <Tag swing tint="#DCCBA3">
            <Text style={st.tagNo}>{fmtN(tt('w27b.close.tag' as SceneStringKey), exhibit)}</Text>
            <Text style={st.title} numberOfLines={2}>{zone.label}</Text>
          </Tag>
        </View>
        </View>
        {zone.closeUp?.text ? <Text style={st.text}>{zone.closeUp.text}</Text> : null}
        {docs?.length && onCollect ? (
          <View style={st.found}>
            <Text style={st.eyebrow}>{tt('scene.closeup.read')}</Text>
            {docs.map((d) => <DocInPlace key={d.id} doc={d} tt={tt} busyKey={busyKey ?? null} onCollect={onCollect} />)}
          </View>
        ) : null}
        <Text style={st.hint}>{bare ? tt('scene.hint.closeupTap') : found.length === details.length ? tt('scene.closeup.nothingMore') : tt('scene.hint.closeup')}</Text>
        {found.length ? (
          <View style={st.found}>
            <Text style={st.eyebrow}>{tt('scene.closeup.found')}</Text>
            {found.map((d, i) => (
              <View key={d.id} style={[st.item, selectedDetail === d.id && st.itemOn]} testID={`found-${d.id}`}>
                <View style={[st.itemNo, selectedDetail === d.id && { backgroundColor: '#F2C96B' }]}><Text style={st.itemNoText}>{i + 1}</Text></View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={st.itemLabel}>{d.label}</Text>
                  {d.text ? <Text style={st.itemText}>{d.text}</Text> : null}
                </View>
              </View>
            ))}
          </View>
        ) : null}
        {/* the way back is the dock's "Back to the room", always in thumb reach: one button, not two (PLAYTEST_V4 §2.2) */}
      </ScrollView>
    </Animated.View>
  );
}

/** "Exhibit {n}" → "Exhibit 3" (the scene's tt has no vars) */
const fmtN = (s: string, n: number) => s.replace('{n}', String(n));

const st = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: '#0E0C0A' },
  printWrap: { alignItems: 'center', transform: [{ rotate: '-0.8deg' }] },
  tagHang: { alignSelf: 'flex-start', marginTop: -8, marginLeft: 18, maxWidth: '88%' },
  tagNo: { fontFamily: font.mono, fontSize: 9.5, letterSpacing: 1.2, color: '#6A5E45', textTransform: 'uppercase' },
  markerNum: { position: 'absolute', fontFamily: font.monoMedium, fontSize: 10, color: '#1E1D1B', top: '50%', marginTop: -3 },
  content: { alignItems: 'center', paddingTop: 12, paddingBottom: 24, paddingHorizontal: 16 },
  head: { alignSelf: 'stretch', marginBottom: 10 },
  eyebrow: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.6, color: color.textFaint, textTransform: 'uppercase' },
  title: { fontFamily: font.serif, fontSize: 17, lineHeight: 21, color: color.ink, marginTop: 1 },
  plate: { borderRadius: 1, borderWidth: 3, borderColor: '#F1ECDF', backgroundColor: '#000', shadowColor: '#000', shadowOpacity: 0.7, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 5 },
  detail: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  chalk: { position: 'absolute', width: 26, height: 26, borderRadius: 13, borderWidth: 1.2, borderColor: 'rgba(236,232,220,0.38)', borderStyle: 'dashed' },
  tapMark: { position: 'absolute', width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: 'rgba(240,200,120,0.9)' },
  text: { fontFamily: font.serifItalic, fontSize: 16, lineHeight: 23, color: color.text, alignSelf: 'stretch', marginTop: 12 },
  hint: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: color.textFaint, alignSelf: 'stretch', marginTop: 6 },
  found: { alignSelf: 'stretch', marginTop: 14, gap: 6 },
  item: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 4 },
  itemOn: { backgroundColor: 'rgba(184,154,98,0.1)' },
  itemNo: { width: 22, height: 20, marginTop: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EFE6CF', borderRadius: 2, transform: [{ rotate: '-3deg' }] },
  itemNoText: { fontFamily: font.monoMedium, fontSize: 11, color: '#1E1D1B' },
  itemLabel: { fontFamily: font.sansMedium, fontSize: 14, color: color.text },
  itemText: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.textDim },
  doc: { backgroundColor: '#E6E1D3', borderRadius: 2, paddingHorizontal: 14, paddingVertical: 12, gap: 6 },
  docName: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1, color: '#5C564B', textTransform: 'uppercase' },
  docHint: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: '#7A2E2E' },
  docLine: { fontFamily: font.mono, fontSize: 13.5, lineHeight: 20, color: '#1E1C19' },
  segUnder: { textDecorationLine: 'underline', textDecorationColor: '#8E2F2F', color: '#5A1E1E' },
  segDone: { backgroundColor: 'rgba(110,140,110,0.28)' },
});
