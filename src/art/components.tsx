// Image components for the ink-and-watercolour art (docs/ART_BIBLE.md §7). Each one falls back to the
// code-drawn version when a case has no image for that slot yet.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from 'react-native-reanimated';
import { useIsFocused } from 'expo-router';
import type { Composure } from '../../shared/api';
import { useLocale } from '../i18n';
import { color, font } from '../theme/tokens';
import { altOf, artPerson, coverArt, coverOffset, faceCentre, portraitArt, STAGES, textureArt, type ArtImage, type TextureName } from './index';
import { useReduceMotion } from '../feel/juice';
import { faces } from './registry';
import { DrawnCover, InkBust } from './fallback';
import { MATERIAL_TINT, RuledLines, SurfaceTrim, type Edges, type MaterialSurface } from './materials';

// W27-E: the material kit and the commendation set, importable from here like the rest of the art components
export { BrassHolder, EDGE_DEPTH, EvidenceTagArt, FolderTab, MATERIAL_TINT, PaperEdge, PhotoCorners, RuledLines, StampFrame } from './materials';
export type { EdgeKind, EdgeSide, Edges, MaterialSurface } from './materials';
export { CommendationMedal } from './medals';

const hidden = { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };

function useFocusedSafe(): boolean {
  // outside a navigator (no focus context) the picture counts as in front
  try { return useIsFocused(); } catch { return true; }
}

/**
 * Lazy art (wave 7, web only): a picture starts downloading once its screen is in front, not while that screen sits
 * under another one. On the first launch the map mounts under the briefing for a moment before the briefing is
 * pushed, and its face crops (full 720×960 portraits, ~140 KB each) used to load on the first screen. The short
 * delay lets that push land before anything is fetched; once a picture has started it stays. Native reads bundled
 * files from disk, so nothing changes there.
 */
export function useArtReady(): boolean {
  const focused = useFocusedSafe();
  const [ready, setReady] = useState(Platform.OS !== 'web');
  useEffect(() => {
    if (ready || !focused) return;
    const h = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(h);
  }, [ready, focused]);
  return ready;
}

/** Cover-crop an image of size (iw, ih) into (w, h), keeping the point (fx, fy) at (ax, ay) of the frame where possible. */
export function coverBox(w: number, h: number, iw: number, ih: number, fx = 0.5, fy = 0.5, ax = 0.5, ay = 0.5) {
  const k = Math.max(w / iw, h / ih);
  const W = iw * k;
  const H = ih * k;
  const left = Math.min(0, Math.max(w - W, w * ax - fx * W));
  const top = Math.min(0, Math.max(h - H, h * ay - fy * H));
  return { width: W, height: H, left, top };
}


/**
 * A portrait print. Switching `stage` cross-fades to the new expression (180 ms) with a 1.5 % "flinch"; bumping
 * `reactKey` flinches without a stage change (a break when they are already breaking).
 */
export function PortraitPrint({ id, stage = 'composed', width, height, reactKey, initials, tone, anchorY = 0.4, pushIn, style, children }: {
  id: string; stage?: Composure; width: number; height: number; reactKey?: number; initials?: string; tone?: string;
  /** where the face should sit vertically in the frame (0 top … 1 bottom) */
  anchorY?: number;
  /**
   * W27-E: push in on the face. A number is the held scale (e.g. 1.06 while a big beat owns the screen; 1 or
   * undefined lets go), `true` = 1.06. Without it a break (the stage stepping toward breaking) pushes in on its own
   * (1 → 1.06 in 500 ms, held, then back), so the tell gesture fills the frame. Reduce motion: no push.
   */
  pushIn?: boolean | number;
  style?: StyleProp<ViewStyle>; children?: ReactNode;
}) {
  const locale = useLocale();
  const reduce = useReduceMotion();
  const art = portraitArt(id, stage);
  const [prev, setPrev] = useState<{ stage: Composure; key: number } | null>(null);
  const shown = useRef(stage);
  const fade = useSharedValue(1);
  const scale = useSharedValue(1);
  const push = useSharedValue(1);
  const first = useRef(true);
  const held = typeof pushIn === 'number' ? pushIn : pushIn ? 1.06 : undefined;

  useEffect(() => {
    if (shown.current === stage) return;
    const worse = STAGES.indexOf(stage) > STAGES.indexOf(shown.current);
    setPrev({ stage: shown.current, key: Date.now() });
    shown.current = stage;
    fade.value = 0;
    fade.value = withTiming(1, { duration: worse ? 260 : 180, easing: Easing.out(Easing.quad) });
    if (reduce) return;
    if (worse && held === undefined) {
      // W27-E (audit P0): a break pushes in on the face instead of the 1.5 % flinch
      push.value = withSequence(
        withTiming(1.06, { duration: 500, easing: Easing.out(Easing.cubic) }),
        withDelay(900, withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad) })),
      );
    } else {
      scale.value = withSequence(withTiming(1.015, { duration: 90 }), withTiming(1, { duration: 520, easing: Easing.out(Easing.cubic) }));
    }
  }, [stage, fade, scale, push, reduce, held]);
  useEffect(() => {
    if (held === undefined) return;
    push.value = withTiming(reduce ? 1 : held, { duration: 500, easing: Easing.out(Easing.cubic) });
  }, [held, reduce, push]);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reactKey === undefined || reduce) return;
    scale.value = withSequence(withTiming(1.015, { duration: 90 }), withTiming(1, { duration: 520, easing: Easing.out(Easing.cubic) }));
  }, [reactKey, scale, reduce]);
  useEffect(() => {
    if (!prev) return;
    const h = setTimeout(() => setPrev(null), 320);
    return () => clearTimeout(h);
  }, [prev]);

  // W27-E: one frame for every stage. The box (and the face point it keeps in place) is worked out once per size from
  // the composed print and shared by the outgoing and incoming stage, so a cross-fade can never re-crop the face.
  const base = portraitArt(id, 'composed') ?? art;
  const [fx, fy] = faceCentre(id);
  const box = base ? coverBox(width, height, base.w, base.h, fx, fy, 0.5, anchorY) : { width, height, left: 0, top: 0 };
  const px = box.left + fx * box.width - width / 2;
  const py = box.top + fy * box.height - height / 2;
  const topStyle = useAnimatedStyle(() => ({ opacity: fade.value }));
  // scale about the face, not the frame's centre: translate by (face − centre)·(1 − s), then scale
  const zoom = useAnimatedStyle(() => {
    const k = scale.value * push.value;
    return { transform: [{ translateX: px * (1 - k) }, { translateY: py * (1 - k) }, { scale: k }] };
  });
  const ready = useArtReady();
  // the outgoing stage stays underneath, as the same element that was on screen, until the new one has faded in
  const layers: Composure[] = prev && prev.stage !== stage ? [prev.stage, stage] : [stage];
  if (!width || !height) return <View style={[{ width, height }, style]} />;
  if (!art) {
    // W20-A: no painted portrait yet: an ink silhouette bust (seeded per person) that still changes with the stage
    return (
      <View style={[{ width, height, overflow: 'hidden', backgroundColor: color.surface }, style]} accessibilityRole="image" accessibilityLabel={initials}>
        <Animated.View style={[StyleSheet.absoluteFill, zoom]}>
          {layers.map((st) => (
            <Animated.View key={`b-${st}`} style={st === stage ? [StyleSheet.absoluteFill, topStyle] : StyleSheet.absoluteFill}>
              <InkBust id={id} stage={st} tone={tone} initials={initials} width={width} height={height} anchorY={anchorY} />
            </Animated.View>
          ))}
        </Animated.View>
        {children}
      </View>
    );
  }
  // wave 10 (ui.md D7): while the full print loads, the 192 px face thumbnail (already on hand, ~8 KB) stands in,
  // blurred, at the face's own place and scale — the frame is never an empty box. The print covers it once decoded.
  const thumbSet = faces[artPerson(id)];
  const thumb = thumbSet ? thumbSet[stage] ?? thumbSet.composed ?? thumbSet.portrait : undefined;
  const side = box.width * 0.46;
  const frame = { position: 'absolute' as const, left: box.left, top: box.top, width: box.width, height: box.height };
  return (
    <View style={[{ width, height, overflow: 'hidden', backgroundColor: color.surface }, style]} accessibilityRole="image" accessibilityLabel={altOf(art, locale)}>
      {thumb && ready ? (
        <Image
          source={thumb.src}
          blurRadius={Math.max(4, Math.round(side / 28))}
          style={[s.abs, { width: side, height: side, left: box.left + fx * box.width - side / 2, top: box.top + fy * box.height - side / 2, opacity: 0.8 }]}
          resizeMode="cover"
          {...hidden}
        />
      ) : null}
      <Animated.View style={[StyleSheet.absoluteFill, zoom]}>
        {/* keyed by stage: the outgoing print is the very element that was on screen (no source swap mid-fade) */}
        {ready ? layers.map((st) => {
          const a = st === stage ? art : portraitArt(id, st);
          return a ? (
            <Animated.View key={`p-${st}`} style={st === stage ? [StyleSheet.absoluteFill, topStyle] : StyleSheet.absoluteFill}>
              <Image source={a.src} style={frame} resizeMode="stretch" {...hidden} />
            </Animated.View>
          ) : null;
        }) : null}
      </Animated.View>
      {children}
    </View>
  );
}

/** A circular crop of someone's face (composed unless a stage is given). */
export function FaceCrop({ id, size, stage, initials, tone, ring }: {
  id: string; size: number; stage?: Composure; initials?: string; tone?: string; ring?: string;
}) {
  const art = portraitArt(id, stage);
  const ready = useArtReady();
  const border = ring ? { borderWidth: 1.5, borderColor: ring } : { borderWidth: StyleSheet.hairlineWidth, borderColor: color.border };
  if (!art) {
    // W20-A: the head of the ink bust instead of initials
    return (
      <View style={[{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: tone ?? color.elevated }, border]} accessibilityLabel={initials}>
        <InkBust id={id} stage={stage} tone={tone} width={size} height={size} crop="face" />
      </View>
    );
  }
  // wave 7 (T): a 192 px face thumbnail (~8 KB) already cropped like the circle below, instead of the 720×960 portrait
  const set = faces[artPerson(id)];
  const thumb = set ? set[stage ?? 'composed'] ?? set.composed ?? set.portrait : undefined;
  if (thumb && size <= 96) {
    return (
      <View style={[{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: color.surface }, border]} {...hidden}>
        {ready ? <Image source={thumb.src} style={{ width: size, height: size }} resizeMode="cover" /> : null}
      </View>
    );
  }
  const [fx, fy] = faceCentre(id);
  // the face is about 40 % of the portrait's width: scale so it fills the circle with a little air
  const W = size / 0.46;
  const H = W * (art.h / art.w);
  const left = size / 2 - fx * W;
  const top = size / 2 - fy * H;
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: color.surface }, border]} {...hidden}>
      {ready ? <Image source={art.src} style={{ position: 'absolute', width: W, height: H, left, top }} resizeMode="cover" /> : null}
    </View>
  );
}

/** A tall card-shaped crop of someone's portrait (people lists): head and shoulders. */
export function PortraitCard({ id, width, height, initials, tone, stage }: { id: string; width: number; height: number; initials?: string; tone?: string; stage?: Composure }) {
  return <PortraitPrint id={id} stage={stage} width={width} height={height} initials={initials} tone={tone} anchorY={0.42} style={s.card} />;
}

/** An image drawn to an exact box (close-ups, evidence, plates), or nothing. */
export function ArtBox({ art, width, height, style, label }: { art?: ArtImage; width: number; height: number; style?: StyleProp<ViewStyle>; label?: string }) {
  const ready = useArtReady();
  if (!art) return null;
  return (
    <View style={[{ width, height, overflow: 'hidden' }, style]} accessibilityRole="image" accessibilityLabel={label}>
      {ready ? <Image source={art.src} style={{ width, height }} resizeMode="cover" /> : null}
    </View>
  );
}

/**
 * A surface with one of the art textures under its content (paper cards, the desk, the charcoal board).
 * The texture is decorative and very low contrast; `tint` is the flat colour under it (the token), so the
 * surface reads the same where the image has not loaded yet.
 */
export function Textured({ name, children, style, opacity = 1, tint, edges, ruled, corners, seed }: {
  /** W27-E: also the material surfaces ('manila', 'kraft', 'felt', 'carbon'): a tint with the paper grain over it */
  name: TextureName | MaterialSurface; children?: ReactNode; style?: StyleProp<ViewStyle>; opacity?: number; tint?: string;
  /** W27-E: torn / perforated / deckle edges on any side; they hang EDGE_DEPTH / 2 px past the box, leave room */
  edges?: Edges;
  /** W27-E: ruled notebook lines (true, or the rule gap / first rule / red margin in px; margin 0 = none) */
  ruled?: boolean | { gap?: number; top?: number; margin?: number };
  /** W27-E: the four photo-mount corners (true, or their colour) */
  corners?: boolean | string;
  /** W27-E: a stable key so the same slip always tears the same way (else the size decides) */
  seed?: string;
}) {
  const material = name in MATERIAL_TINT ? (name as MaterialSurface) : null;
  const art = material ? textureArt(material === 'felt' ? 'charcoal' : 'paper') : textureArt(name as TextureName);
  const bg = tint ?? (material ? MATERIAL_TINT[material] : name === 'paper' ? color.paper : name === 'charcoal' ? '#141618' : color.bg);
  const imgOpacity = material ? opacity * (material === 'felt' ? 0.6 : material === 'carbon' ? 0.7 : 0.28) : opacity;
  const trimmed = !!(edges && Object.keys(edges).length) || !!corners;
  const [box, setBox] = useState({ w: 0, h: 0 });
  const onLayout = trimmed ? (e: LayoutChangeEvent) => {
    const w = Math.round(e.nativeEvent.layout.width), h = Math.round(e.nativeEvent.layout.height);
    if (w !== box.w || h !== box.h) setBox({ w, h });
  } : undefined;
  const ruledLines = ruled ? <RuledLines {...(typeof ruled === 'object' ? ruled : {})} /> : null;
  if (!trimmed) {
    return (
      <View style={[{ backgroundColor: bg, overflow: 'hidden' }, style]}>
        {art ? <Image source={art.src} resizeMode="repeat" style={[StyleSheet.absoluteFill, { opacity: imgOpacity, width: '100%', height: '100%' }]} {...hidden} /> : null}
        {ruledLines}
        {children}
      </View>
    );
  }
  // with edges the box cannot clip (the strips hang past it): the texture gets its own clipped layer instead
  return (
    <View style={[{ backgroundColor: bg }, style, { overflow: 'visible' }]} onLayout={onLayout}>
      {art ? (
        <View style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]} {...hidden}>
          <Image source={art.src} resizeMode="repeat" style={[StyleSheet.absoluteFill, { opacity: imgOpacity, width: '100%', height: '100%' }]} />
        </View>
      ) : null}
      {ruledLines}
      <SurfaceTrim width={box.w} height={box.h} edges={edges} fill={bg} corners={corners} seed={seed} />
      {children}
    </View>
  );
}

/**
 * A case cover: the crime-poster key art with the title set in Newsreader over its dark, empty top (ART_BIBLE §4).
 * `height` crops the poster around its subject (W27-E: coverFocus in index.ts), below the title; `children` sit on a dark strip at the foot.
 */
export function CoverCard({ caseId, caseNumber, width, height, eyebrow, title, tagline, right, children, style, onPress }: {
  caseId: string; width: number; height?: number; eyebrow?: string; title: string; tagline?: string;
  /** W20-A: printed on the drawn cover's stamp when the case has no poster yet */
  caseNumber?: string;
  right?: ReactNode; children?: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void;
}) {
  const locale = useLocale();
  const art = coverArt(caseId);
  const ready = useArtReady();
  const H = height ?? Math.round(width * 4 / 3);
  const imgH = width * (art ? art.h / art.w : 4 / 3);
  return (
    <View style={[{ width, height: H, overflow: 'hidden', borderRadius: 3, backgroundColor: '#0D0E0F' }, s.cover, style]} accessibilityLabel={altOf(art, locale)}>
      {art && ready ? <Image source={art.src} style={{ position: 'absolute', left: 0, top: coverOffset(caseId, imgH, H), width, height: Math.max(imgH, H) }} resizeMode="cover" {...hidden} /> : null}
      {!art && width > 0 ? (
        // W20-A: no poster yet: the designed case-file cover, its object kept between the title and the foot strip
        <DrawnCover
          caseId={caseId}
          caseNumber={caseNumber ?? (eyebrow && /^HCID/i.test(eyebrow) ? eyebrow : undefined)}
          width={width}
          height={H}
          clearTop={Math.min(0.5, (width < 320 ? 104 : 124) / H)}
          clearBottom={Math.min(0.45, ((tagline ? 92 : 0) + (children ? 62 : 0) + 8) / H)}
          style={StyleSheet.absoluteFill}
        />
      ) : null}
      {onPress ? <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={title} style={StyleSheet.absoluteFill} /> : null}
      <View style={s.coverHead} pointerEvents="none">
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          {eyebrow ? <Text style={s.coverEyebrow} numberOfLines={2}>{eyebrow}</Text> : <View />}
          {right}
        </View>
        <Text style={[s.coverTitle, { fontSize: width < 220 ? 22 : width < 320 ? 28 : 34, lineHeight: width < 220 ? 26 : width < 320 ? 32 : 38 }]}>{title}</Text>
      </View>
      {/* the tagline sits on the dark strip at the foot: the poster's light would swallow it up top */}
      {tagline || children ? (
        <View style={s.coverFoot}>
          {tagline ? <Text style={[s.coverTag, tagFit(tagline, width)]} numberOfLines={3}>{tagline}</Text> : null}
          {children ? <View style={tagline ? { marginTop: 12 } : undefined}>{children}</View> : null}
        </View>
      ) : null}
    </View>
  );
}

/**
 * W28-P: a long tagline (Turkish runs a third longer) is set a size smaller so it keeps clear of the cover's foot
 * instead of clipping against it; the italic's descenders get their own room below the last line.
 */
function tagFit(tagline: string, width: number) {
  const perLine = Math.max(12, (width - 28) / 7.6);
  return Math.ceil(tagline.length / perLine) > 2 ? { fontSize: 14, lineHeight: 19 } : null;
}

const s = StyleSheet.create({
  cover: { borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge },
  coverHead: { position: 'absolute', left: 0, right: 0, top: 0, padding: 16 },
  coverEyebrow: { fontFamily: font.mono, fontSize: 11, lineHeight: 15, letterSpacing: 1.6, color: color.amber, textTransform: 'uppercase', flexShrink: 1, minWidth: 0 },
  coverTitle: { fontFamily: font.serif, color: color.text, marginTop: 8, letterSpacing: -0.3 },
  coverTag: { fontFamily: font.serifItalic, fontSize: 15, lineHeight: 21, color: color.text, paddingBottom: 2, paddingRight: 2 },
  coverFoot: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 14, paddingTop: 14, paddingBottom: 18, backgroundColor: 'rgba(14,15,16,0.88)' },
  abs: { position: 'absolute' },
  card: { borderRadius: 3, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge },
});
