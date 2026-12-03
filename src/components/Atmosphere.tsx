// W26-L: the room around the page. A shell screen on the desk texture gets one warm lamp pool from the upper left
// (ART_BIBLE §2: one warm light source) and a soft vignette that lets the corners fall to charcoal, the way the
// close-ups and the board already do. Pure react-native-svg, so it renders the same on iOS, Android and the web.
// It sits behind the content and never takes a touch.
import { memo, useId } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { color } from '../theme/tokens';

export const Atmosphere = memo(function Atmosphere({ lamp = 0.11, vignette = 0.62, style }: {
  /** peak opacity of the warm pool at the upper left (0 turns it off) */
  lamp?: number;
  /** opacity of the charcoal at the far corners */
  vignette?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, style]} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      <Svg width="100%" height="100%" preserveAspectRatio="none">
        <Defs>
          <RadialGradient id={`lamp${id}`} cx="12%" cy="4%" rx="85%" ry="48%" fx="12%" fy="4%">
            <Stop offset="0" stopColor={color.amber} stopOpacity={lamp} />
            <Stop offset="0.55" stopColor={color.amber} stopOpacity={lamp * 0.28} />
            <Stop offset="1" stopColor={color.amber} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id={`vig${id}`} cx="50%" cy="42%" rx="78%" ry="70%">
            <Stop offset="0.55" stopColor="#050606" stopOpacity={0} />
            <Stop offset="1" stopColor="#050606" stopOpacity={vignette} />
          </RadialGradient>
        </Defs>
        {lamp > 0 ? <Rect x="0" y="0" width="100%" height="100%" fill={`url(#lamp${id})`} /> : null}
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#vig${id})`} />
      </Svg>
    </View>
  );
});
