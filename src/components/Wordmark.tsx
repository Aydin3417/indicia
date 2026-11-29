import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { color, font } from '../theme/tokens';

/**
 * The "INDICIA" logotype set in code (ui.md A2): Newsreader 600 capitals with wide tracking and a small burgundy
 * "fingerprint dot" over the first I. Scales with `size` (cap height ≈ 0.7 × size). Used on the title screen and the
 * headquarters header; swap for a drawn wordmark image later without changing callers.
 */
export function Wordmark({ size = 44, tint = color.text, dot = color.burgundyBright, style, accessible = true }: {
  size?: number; tint?: string; dot?: string; style?: StyleProp<ViewStyle>; accessible?: boolean;
}) {
  const tracking = size * 0.22;
  const d = Math.max(4, Math.round(size * 0.14));
  return (
    <View style={[s.row, style]} accessible={accessible} accessibilityRole="header" accessibilityLabel="Indicia">
      {'INDICIA'.split('').map((ch, i) => (
        <View key={i} style={{ marginRight: i < 6 ? tracking : 0 }}>
          {i === 0 ? (
            <View style={[s.dot, { width: d, height: d, borderRadius: d / 2, backgroundColor: dot, top: -d * 0.9, marginLeft: -d / 2 }]} />
          ) : null}
          <Text style={{ fontFamily: font.serifBold, fontSize: size, lineHeight: size * 1.05, color: tint }}>{ch}</Text>
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end' },
  dot: { position: 'absolute', left: '50%' },
});
