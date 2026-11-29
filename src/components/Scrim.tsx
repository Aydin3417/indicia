import { useId } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { color } from '../theme/tokens';

/**
 * A vertical gradient over a picture so type can sit on it and the picture can melt into the page (no hard edge).
 * `stops` are [offset 0..1, opacity 0..1] pairs from top to bottom, in `tint` (the page background by default).
 * Absolutely fills its parent unless `style` says otherwise.
 */
export function Scrim({ stops, tint = color.bg, style }: { stops: [number, number][]; tint?: string; style?: StyleProp<ViewStyle> }) {
  const id = `scrim${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, style]}>
      <Svg width="100%" height="100%" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            {stops.map(([o, a], i) => <Stop key={i} offset={o} stopColor={tint} stopOpacity={a} />)}
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}
