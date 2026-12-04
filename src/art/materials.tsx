// W27-E: the desk's material kit as React pieces, for the screens to build with instead of dark boxes (POLISH_AUDIT
// package E item 5). All of it is code-drawn (src/art/procedural/material.ts), decorative (hidden from screen readers)
// and very low contrast. The cheapest way in is `Textured`'s props (edges, ruled, corners); the pieces below are for
// everything else. API, all additive:
//
//   <Textured name="paper" edges={{ bottom: 'torn' }} ruled corners>…</Textured>   a torn, ruled slip in photo corners
//   <Textured name="manila">…</Textured>                                            a folder / docket surface
//   <PaperEdge side="bottom" kind="perforated" length={w} color={color.paper} />   one edge strip, placed by the caller
//   <PhotoCorners size={14} />                                                     four mount corners inside a box
//   <RuledLines gap={22} top={30} margin={34} />                                   ruled notebook lines (absoluteFill)
//   <EvidenceTagArt width={96} height={34}>E-03</EvidenceTagArt>                   a manila tag on its string
//   <BrassHolder width={120} height={28}>STANDING ORDERS</BrassHolder>             a brass label holder (drawer front)
//   <FolderTab width={110} height={22}>ADV. · 45–70 MIN</FolderTab>                a folder's tab
//   <StampFrame width={140} height={40} ground={color.paper}>RECEIVED</StampFrame>  an ink stamp's double frame
import { memo, useMemo, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { color, font } from '../theme/tokens';
import { cornerSvg, edgeSvg, folderTabSvg, holderSvg, ruledSvg, stampFrameSvg, tagSvg, type EdgeKind, type EdgeSide } from './procedural/material';

export type { EdgeKind, EdgeSide } from './procedural/material';

const hidden = { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const, pointerEvents: 'none' as const };

/** Surfaces `Textured` knows beyond its three images: flat tints with the paper grain over them. */
export type MaterialSurface = 'manila' | 'kraft' | 'felt' | 'carbon';
export const MATERIAL_TINT: Record<MaterialSurface, string> = {
  manila: '#CDB98E', // a file folder, a docket slip, a shipping tag
  kraft: '#9C8362', // an evidence envelope
  felt: '#1C231F', // the shadow box's lining (medal slots)
  carbon: '#D9D4C8', // a carbon copy: paper gone a little grey
};

/** How deep an edge strip is (px); half of it hangs past the surface's own edge, so leave that much room around. */
export const EDGE_DEPTH = 7;

/** One edge strip, `length` px along the side. Absolutely positioned by the caller (or by `Textured`). */
export const PaperEdge = memo(function PaperEdge({ side, kind, length, color: fill = color.paper, depth = EDGE_DEPTH, seed, style }: {
  side: EdgeSide; kind: EdgeKind; length: number; color?: string; depth?: number; seed?: string; style?: StyleProp<ViewStyle>;
}) {
  const L = Math.round(length);
  const xml = useMemo(() => (L > 0 ? edgeSvg(side, kind, L, depth, fill, seed) : ''), [side, kind, L, depth, fill, seed]);
  if (!xml) return null;
  const horiz = side === 'top' || side === 'bottom';
  return <View style={[{ width: horiz ? L : depth, height: horiz ? depth : L }, style]} {...hidden}><SvgXml xml={xml} width="100%" height="100%" /></View>;
});

/** The four photo-mount corners of a print, inside the parent's box (the parent must not clip them if `inset` < 0). */
export function PhotoCorners({ size = 14, tint = '#1C1A17', inset = 0 }: { size?: number; tint?: string; inset?: number }) {
  const xml = useMemo(() => cornerSvg(size, tint), [size, tint]);
  const one = (pos: ViewStyle, rot: string) => (
    <View style={[{ position: 'absolute', width: size, height: size, transform: [{ rotate: rot }] }, pos]}><SvgXml xml={xml} width="100%" height="100%" /></View>
  );
  return (
    <View style={StyleSheet.absoluteFill} {...hidden}>
      {one({ left: inset, top: inset }, '0deg')}
      {one({ right: inset, top: inset }, '90deg')}
      {one({ right: inset, bottom: inset }, '180deg')}
      {one({ left: inset, bottom: inset }, '270deg')}
    </View>
  );
}

/** Ruled notebook lines over the parent's whole box. Measures itself, so it fits any card. */
export function RuledLines({ gap = 22, top = 30, margin = 34 }: { gap?: number; top?: number; margin?: number }) {
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    const w = Math.round(width), h = Math.round(height);
    if (!box || box.w !== w || box.h !== h) setBox({ w, h });
  };
  const xml = useMemo(() => (box && box.w > 0 && box.h > 0 ? ruledSvg(box.w, box.h, gap, top, margin) : ''), [box, gap, top, margin]);
  return <View style={StyleSheet.absoluteFill} onLayout={onLayout} {...hidden}>{xml ? <SvgXml xml={xml} width="100%" height="100%" /> : null}</View>;
}

/** A manila evidence tag on its string; `children` is typed on it (mono caps). Rotate it with `style`. */
export function EvidenceTagArt({ width = 96, height = 34, tint, string = true, seed, children, textStyle, style }: {
  width?: number; height?: number; tint?: string; string?: boolean; seed?: string; children?: ReactNode;
  textStyle?: StyleProp<TextStyle>; style?: StyleProp<ViewStyle>;
}) {
  const xml = useMemo(() => tagSvg(width, height, { fill: tint, string, seed }), [width, height, tint, string, seed]);
  const pad = string ? Math.min(26, width * 0.3) : 0;
  return (
    <View style={[{ width, height }, style]}>
      <View style={StyleSheet.absoluteFill} {...hidden}><SvgXml xml={xml} width="100%" height="100%" /></View>
      {children !== undefined ? (
        <View style={[s.centre, { left: pad + height * 0.5 + 4 }]} pointerEvents="none">
          <Text style={[s.typed, { fontSize: Math.min(11, height * 0.34) }, textStyle]} numberOfLines={1}>{children}</Text>
        </View>
      ) : null}
    </View>
  );
}

/** A brass label holder with a typed card in it (a cabinet drawer's front). */
export function BrassHolder({ width, height = 28, children, textStyle, style }: {
  width: number; height?: number; children?: ReactNode; textStyle?: StyleProp<TextStyle>; style?: StyleProp<ViewStyle>;
}) {
  const xml = useMemo(() => holderSvg(width, height), [width, height]);
  const lip = Math.max(3, Math.min(6, height * 0.16));
  return (
    <View style={[{ width, height }, style]}>
      <View style={StyleSheet.absoluteFill} {...hidden}><SvgXml xml={xml} width="100%" height="100%" /></View>
      {children !== undefined ? (
        <View style={[s.card, { left: lip + 7, right: lip + 7, top: lip + 1, bottom: lip + 1 }]} pointerEvents="none">
          <Text style={[s.typed, { color: color.ink, fontSize: Math.min(11, height * 0.36) }, textStyle]} numberOfLines={1}>{children}</Text>
        </View>
      ) : null}
    </View>
  );
}

/** A folder's tab with words typed on it; sits on top of a `Textured name="manila"` folder body. */
export function FolderTab({ width, height = 22, tint = MATERIAL_TINT.manila, children, textStyle, style }: {
  width: number; height?: number; tint?: string; children?: ReactNode; textStyle?: StyleProp<TextStyle>; style?: StyleProp<ViewStyle>;
}) {
  const xml = useMemo(() => folderTabSvg(width, height, tint), [width, height, tint]);
  return (
    <View style={[{ width, height }, style]}>
      <View style={StyleSheet.absoluteFill} {...hidden}><SvgXml xml={xml} width="100%" height="100%" /></View>
      {children !== undefined ? (
        <View style={[s.centre, { left: height * 0.8, right: height * 0.8 }]} pointerEvents="none">
          <Text style={[s.typed, { color: color.ink, fontSize: Math.min(10.5, height * 0.48) }, textStyle]} numberOfLines={1}>{children}</Text>
        </View>
      ) : null}
    </View>
  );
}

/** An ink stamp's double frame with its words centred in it; pass the colour it is stamped on (`ground`) for worn ink. */
export function StampFrame({ width, height, tint = color.stamp, ground, seed, children, textStyle, style }: {
  width: number; height: number; tint?: string; ground?: string; seed?: string; children?: ReactNode; textStyle?: StyleProp<TextStyle>; style?: StyleProp<ViewStyle>;
}) {
  const xml = useMemo(() => stampFrameSvg(width, height, tint, seed, ground), [width, height, tint, seed, ground]);
  return (
    <View style={[{ width, height }, style]}>
      <View style={StyleSheet.absoluteFill} {...hidden}><SvgXml xml={xml} width="100%" height="100%" /></View>
      {children !== undefined ? (
        <View style={[s.centre, { left: 8, right: 8, alignItems: 'center' }]} pointerEvents="none">
          <Text style={[s.typed, { color: tint, letterSpacing: 2, fontSize: Math.min(14, height * 0.4) }, textStyle]} numberOfLines={1}>{children}</Text>
        </View>
      ) : null}
    </View>
  );
}

export type Edges = Partial<Record<EdgeSide, EdgeKind>>;

/** The edge strips and corners `Textured` draws round a surface of the measured size. */
export function SurfaceTrim({ width, height, edges, fill, corners, seed }: {
  width: number; height: number; edges?: Edges; fill: string; corners?: boolean | string; seed?: string;
}) {
  if (!width || !height) return null;
  const D = EDGE_DEPTH;
  const out: ReactNode[] = [];
  if (edges?.top) out.push(<PaperEdge key="t" side="top" kind={edges.top} length={width} color={fill} seed={seed} style={{ position: 'absolute', left: 0, top: -D / 2 - 0.5 }} />);
  if (edges?.bottom) out.push(<PaperEdge key="b" side="bottom" kind={edges.bottom} length={width} color={fill} seed={seed} style={{ position: 'absolute', left: 0, bottom: -D / 2 - 0.5 }} />);
  if (edges?.left) out.push(<PaperEdge key="l" side="left" kind={edges.left} length={height} color={fill} seed={seed} style={{ position: 'absolute', top: 0, left: -D / 2 - 0.5 }} />);
  if (edges?.right) out.push(<PaperEdge key="r" side="right" kind={edges.right} length={height} color={fill} seed={seed} style={{ position: 'absolute', top: 0, right: -D / 2 - 0.5 }} />);
  if (corners) out.push(<PhotoCorners key="c" size={Math.max(10, Math.min(18, Math.min(width, height) * 0.08))} tint={typeof corners === 'string' ? corners : undefined} inset={-2} />);
  return <>{out}</>;
}

const s = StyleSheet.create({
  centre: { position: 'absolute', top: 0, bottom: 0, right: 6, justifyContent: 'center' },
  card: { position: 'absolute', backgroundColor: '#E9E3D3', borderRadius: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
  typed: { fontFamily: font.mono, color: '#2A241A', letterSpacing: 1.2, textTransform: 'uppercase' },
});
