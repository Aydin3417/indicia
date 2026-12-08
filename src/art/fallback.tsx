// W20-A: React wrappers for the code-drawn art (src/art/procedural). Each one is what a screen shows when the
// painted picture for that slot is missing: a designed cover, an ink bust, a floor-plan plate, an evidence card.
// They are drawn with react-native-svg from a deterministic SVG string, so they are crisp at any size, cost no
// download and look the same on web, iOS and Android.
import { memo, useMemo } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { CachedSvgXml } from './svgCache';
import type { Composure } from '../../shared/api';
import { useLocale } from '../i18n';
import { bustSvg, coverSvg, detailSvg, itemSvg, planSvg, type Motif, type PlanScene } from './procedural';
import { itemMotif } from './index';

const hidden = { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };

/** What a plan drawing depends on: the room and which spots are on it (the view object itself is new on every poll). */
const planSig = (sc: PlanScene) => `${sc.locationId}|${sc.name ?? ''}|${sc.plan.length}|${sc.zones.map((z) => `${z.id}:${z.reveal ?? ''}`).join(',')}`;

/** Any procedural SVG string drawn to a box. */
export const DrawnArt = memo(function DrawnArt({ xml, width, height, style, label }: {
  xml: string; width: number | '100%'; height: number | '100%'; style?: StyleProp<ViewStyle>; label?: string;
}) {
  return (
    <View style={[{ width, height, overflow: 'hidden' }, style]} {...(label ? { accessibilityRole: 'image' as const, accessibilityLabel: label } : hidden)}>
      <CachedSvgXml xml={xml} />
    </View>
  );
});

/**
 * The drawn cover of a case without its poster. `clearTop` / `clearBottom` are the fractions of the height that the
 * caller covers with words (title, tagline strip); the drawing keeps its object in the band between them.
 */
export function DrawnCover({ caseId, caseNumber, width, height, clearTop = 0.3, clearBottom = 0.08, style, label }: {
  caseId: string; caseNumber?: string; width: number; height: number; clearTop?: number; clearBottom?: number;
  style?: StyleProp<ViewStyle>; label?: string;
}) {
  // round the box so a few pixels of layout jitter do not rebuild the drawing
  const w = Math.max(1, Math.round(width / 8) * 8);
  const h = Math.max(1, Math.round(height / 8) * 8);
  const xml = useMemo(
    () => coverSvg(caseId, w, h, { caseNumber, clearTop: Math.round(clearTop * 50) / 50, clearBottom: Math.round(clearBottom * 50) / 50 }),
    [caseId, caseNumber, w, h, clearTop, clearBottom],
  );
  return <DrawnArt xml={xml} width={width} height={height} style={style} label={label} />;
}

/** An ink silhouette bust (a portrait stand-in). `crop="face"` draws the head only, for circles. */
export function InkBust({ id, stage = 'composed', tone, initials, width, height, crop = 'full', anchorY }: {
  id: string; stage?: Composure; tone?: string; initials?: string; width: number; height: number; crop?: 'full' | 'face';
  /** where the face sits in a box wider than 3:4 (0 top … 1 bottom) */
  anchorY?: number;
}) {
  const aspect = Math.round((width / Math.max(1, height)) * 100) / 100;
  const xml = useMemo(
    () => bustSvg(id, { stage, tone, initials: height >= 280 ? initials : undefined, crop, frame: { aspect, anchorY } }),
    [id, stage, tone, initials, crop, height, aspect, anchorY],
  );
  return <DrawnArt xml={xml} width={width} height={height} />;
}

/** The floor-plan plate of a room without a painting (the scene canvas stretches it; thumbnails crop it). */
export function PlanPlate({ scene, width, height, title, style }: {
  scene: PlanScene; width: number | '100%'; height: number | '100%'; title?: string; style?: StyleProp<ViewStyle>;
}) {
  const sig = planSig(scene);
  const l = useLocale(); const locale = l === 'tr' || l === 'de' ? l : 'en';
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const xml = useMemo(() => planSvg(scene, { seedKey: scene.locationId, title, locale }), [sig, title, locale]);
  return <DrawnArt xml={xml} width={width} height={height} style={style} />;
}

/** A plan plate cropped to fill a thumbnail box (no title block, centred). */
export function PlanThumb({ scene, width, height }: { scene: PlanScene; width: number | '100%'; height: number | '100%' }) {
  const sig = planSig(scene);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const xml = useMemo(() => planSvg(scene, { seedKey: scene.locationId, title: '' }).replace('preserveAspectRatio="none"', 'preserveAspectRatio="xMidYMid slice"'), [sig]);
  return <DrawnArt xml={xml} width={width} height={height} />;
}

/**
 * W24-N: an evidence item drawn in ink (an item with no picture of its own and no painted generic drawing that fits).
 * Renders nothing for an item that is not drawn, so a caller can try it after `itemArt`.
 */
export function DrawnItem({ id, width, height, style }: { id: string; width: number | '100%'; height: number | '100%'; style?: StyleProp<ViewStyle> }) {
  const motif: Motif | undefined = itemMotif(id);
  const xml = useMemo(() => (motif ? itemSvg(motif, id) : ''), [motif, id]);
  if (!motif) return null;
  return <DrawnArt xml={xml} width={width} height={height} style={style} />;
}

/** The evidence card for a close-up without a painting. */
export function EvidenceCard({ scene, zoneId, size, index, caseNumber }: { scene: PlanScene; zoneId: string; size: number; index?: number; caseNumber?: string }) {
  const sig = planSig(scene);
  const l = useLocale(); const locale = l === 'tr' || l === 'de' ? l : 'en';
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const xml = useMemo(() => detailSvg(scene, zoneId, { seedKey: scene.locationId, index, caseNumber, locale }), [sig, zoneId, index, caseNumber, locale]);
  return <DrawnArt xml={xml} width={size} height={size} />;
}
