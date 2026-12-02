import { useEffect } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { altOf, closeUpArt, preload } from '../../art';
import { EvidenceCard } from '../../art/fallback';
import type { PlanScene } from '../../art/procedural';
import { useLocale } from '../../i18n';
import Animated, { Easing, FadeIn, FadeInDown, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import type { DetailView, EvidenceV2View, Segment, ZoneView } from '../../../shared/api';
import { color, font } from '../../theme/tokens';
import { CloseUpArt } from './CloseUpArt';
import { useReduceMotion } from '../../feel/juice';
import type { SceneStringKey } from './strings';
import type { SceneTool } from './types';

const MARK: Record<'uv' | 'dust' | 'camera', string> = { uv: '#A48CFF', dust: '#E8E2D6', camera: '#9AAE9B' };

function DetailMark({ d, tool, size, selected, pending }: { d: DetailView; tool: SceneTool; size: number; selected: boolean; pending: boolean }) {
  const c = size / 2;
  if (d.found) {
    return (
      <Svg width={size} height={size}>
        <Circle cx={c} cy={c} r={c * 0.42} stroke={selected ? color.text : color.greenBright} strokeWidth={1.5} fill="rgba(17,19,21,0.45)" />
        <Path d={`M${c - 5} ${c} l3.5 3.5 l6.5 -7`} stroke={selected ? color.text : color.greenBright} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      </Svg>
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
      {(doc.body ?? []).map((line, i) => (
        <Text key={i} style={st.docLine}>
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
      ))}
    </View>
  );
}

export function CloseUp({
  zone, scene, caseNumber, tool, tt, width, selectedDetail, pendingDetail, onDetail, bare, onTap, tapAt, docs, onCollect, busyKey,
}: {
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

  return (
    <Animated.View entering={FadeIn.duration(180)} style={st.wrap}>
      <ScrollView contentContainerStyle={st.content} showsVerticalScrollIndicator={false}>
        <View style={st.head}>
          <Text style={st.eyebrow}>{tt('scene.cost.closeUp')}</Text>
          <Text style={st.title} numberOfLines={2}>{zone.label}</Text>
        </View>
        <Animated.View entering={FadeInDown.duration(260)} style={[st.plate, { width: plate + 6, height: plate + 6 }]} testID="closeup-plate">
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
                  <Animated.View style={dim ? glow : undefined}>
                    <DetailMark d={d} tool={tool} size={hit} selected={selectedDetail === d.id} pending={pendingDetail === d.id} />
                  </Animated.View>
                )}
                {d.found && selectedDetail === d.id ? <FoundBurst key={d.id} size={hit} /> : null}
              </Pressable>
            );
          })}
        </Animated.View>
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
            {found.map((d) => (
              <View key={d.id} style={[st.item, selectedDetail === d.id && st.itemOn]} testID={`found-${d.id}`}>
                <Text style={st.itemLabel}>{d.label}</Text>
                {d.text ? <Text style={st.itemText}>{d.text}</Text> : null}
              </View>
            ))}
          </View>
        ) : null}
        {/* the way back is the dock's "Back to the room", always in thumb reach: one button, not two (PLAYTEST_V4 §2.2) */}
      </ScrollView>
    </Animated.View>
  );
}

const st = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(8,9,10,0.94)' },
  content: { alignItems: 'center', paddingTop: 12, paddingBottom: 24, paddingHorizontal: 16 },
  head: { alignSelf: 'stretch', marginBottom: 10 },
  eyebrow: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.6, color: color.textFaint, textTransform: 'uppercase' },
  title: { fontFamily: font.serif, fontSize: 22, lineHeight: 27, color: color.text, marginTop: 2 },
  plate: { borderRadius: 2, overflow: 'hidden', borderWidth: 3, borderColor: color.paperEdge, backgroundColor: '#000' },
  detail: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  tapMark: { position: 'absolute', width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: 'rgba(240,200,120,0.9)' },
  text: { fontFamily: font.serifItalic, fontSize: 16, lineHeight: 23, color: color.text, alignSelf: 'stretch', marginTop: 12 },
  hint: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: color.textFaint, alignSelf: 'stretch', marginTop: 6 },
  found: { alignSelf: 'stretch', marginTop: 14, gap: 6 },
  item: { borderLeftWidth: 2, borderLeftColor: color.green, paddingLeft: 10, paddingVertical: 4 },
  itemOn: { borderLeftColor: color.amber, backgroundColor: 'rgba(184,154,98,0.08)' },
  itemLabel: { fontFamily: font.sansMedium, fontSize: 14, color: color.text },
  itemText: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.textDim },
  doc: { backgroundColor: '#E6E1D3', borderRadius: 2, paddingHorizontal: 14, paddingVertical: 12, gap: 6 },
  docName: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1, color: '#5C564B', textTransform: 'uppercase' },
  docHint: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: '#7A2E2E' },
  docLine: { fontFamily: font.mono, fontSize: 13.5, lineHeight: 20, color: '#1E1C19' },
  segUnder: { textDecorationLine: 'underline', textDecorationColor: '#8E2F2F', color: '#5A1E1E' },
  segDone: { backgroundColor: 'rgba(110,140,110,0.28)' },
});
