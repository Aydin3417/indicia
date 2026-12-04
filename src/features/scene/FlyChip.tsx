import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { color, font } from '../../theme/tokens';
import { itemArt, itemMotif } from '../../art';
import { DrawnItem } from '../../art/fallback';
import { useReduceMotion } from '../../feel/juice';
import { ArtBox } from '../../art/components';

export interface Flight {
  key: number;
  kind: 'fact' | 'evidence';
  label: string;
  text: string;
  from: { x: number; y: number };
  to: { x: number; y: number };
  delay: number;
  /** wave 10: an evidence find flies as an index card with its drawing */
  evidenceId?: string;
  evidenceKind?: string;
}

/** A found fact/evidence chip: pops where it was found, holds a beat, then flies into the notebook. */
export function FlyChip({ f }: { f: Flight }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(f.delay, withTiming(1, { duration: 1500, easing: Easing.bezier(0.5, 0, 0.3, 1) }));
  }, [f.delay, p]);
  const W = 220;
  const reduce = useReduceMotion();
  const pic = f.evidenceId ? itemArt(f.evidenceId, f.evidenceKind) : undefined;
  const style = useAnimatedStyle(() => {
    // reduce motion: the card shows where it was found and fades, it does not travel
    const fly = reduce ? 0 : interpolate(p.value, [0, 0.55, 1], [0, 0, 1], 'clamp');
    const x = f.from.x + (f.to.x - f.from.x) * fly - W / 2;
    const y = f.from.y + (f.to.y - f.from.y) * fly - 20 - Math.sin(fly * Math.PI) * 40;
    // W27-B: while it waits where it was found it hangs like a tag just tied on, swinging and settling
    const hold = interpolate(p.value, [0.04, 0.55], [0, 1], 'clamp');
    const swing = reduce ? 0 : 12 * Math.sin(hold * Math.PI * 3.2) * (1 - hold) * (1 - fly);
    return {
      opacity: interpolate(p.value, [0, 0.08, 0.85, 1], [0, 1, 1, 0], 'clamp'),
      transform: [{ translateX: x }, { translateY: y }, { scale: interpolate(p.value, [0, 0.08, 0.55, 1], [0.85, 1, 1, 0.25], 'clamp') }, { rotate: `${swing - 2}deg` }],
    };
  });
  return (
    <Animated.View pointerEvents="none" style={[st.chip, { width: W }, style]}>
      <View style={st.eyelet} />
      {pic ? <ArtBox art={pic.art} width={34} height={34} style={st.thumb} /> : f.evidenceId && itemMotif(f.evidenceId) ? <DrawnItem id={f.evidenceId} width={34} height={34} style={st.thumb} /> : <View style={[st.dot, { backgroundColor: f.kind === 'fact' ? color.amber : color.greenBright }]} />}
      <View style={{ flex: 1 }}>
        <Text style={st.label}>{f.label}</Text>
        <Text style={st.text} numberOfLines={2}>{f.text}</Text>
      </View>
    </Animated.View>
  );
}

const st = StyleSheet.create({
  chip: {
    position: 'absolute', left: 0, top: 0, flexDirection: 'row', gap: 8, alignItems: 'flex-start', transformOrigin: 'left center',
    backgroundColor: '#DCCBA3', borderTopLeftRadius: 12, borderBottomLeftRadius: 12, borderTopRightRadius: 2, borderBottomRightRadius: 2,
    paddingVertical: 7, paddingLeft: 8, paddingRight: 10, borderWidth: StyleSheet.hairlineWidth, borderColor: '#9C8A60',
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 6,
  },
  eyelet: { width: 8, height: 8, borderRadius: 4, borderWidth: 1.4, borderColor: '#9C8A60', backgroundColor: '#1B1814', alignSelf: 'center' },
  dot: { width: 7, height: 7, borderRadius: 4, marginTop: 4 },
  thumb: { borderRadius: 2, marginTop: 1 },
  label: { fontFamily: font.mono, fontSize: 9, letterSpacing: 1.2, color: color.inkDim, textTransform: 'uppercase' },
  text: { fontFamily: font.serif, fontSize: 13, lineHeight: 17, color: color.ink },
});
