// W19-R: calm placeholders shaped like the screen that is coming, so the first paint never jumps and a slow line
// shows the page's outline instead of a lone spinner. Bones breathe slowly (opacity only); with reduce motion they
// hold still. After SLOW_MS a line says the connection is slow — its space is reserved from the start.
import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Platform, StyleSheet, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useReduceMotion } from '../feel/juice';
import { useT } from '../i18n';
import { color, radius, space } from '../theme/tokens';
import { Hint, useSlow } from './ui';

/** One placeholder block. */
export function Bone({ w, h, r = radius.md, style }: { w?: number | `${number}%`; h: number; r?: number; style?: StyleProp<ViewStyle> }) {
  const reduce = useReduceMotion();
  const pulse = useRef(new Animated.Value(0.55)).current;
  useEffect(() => {
    if (reduce) return;
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: Platform.OS !== 'web' }),
      Animated.timing(pulse, { toValue: 0.55, duration: 900, useNativeDriver: Platform.OS !== 'web' }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [pulse, reduce]);
  return <Animated.View style={[s.bone, { width: w ?? '100%', height: h, borderRadius: r, opacity: pulse }, style]} />;
}

/** The "line is slow" sentence, pinned to the bottom of the placeholder (over nothing that moves) once SLOW_MS pass. */
function SlowLine({ label }: { label?: string }) {
  const t = useT();
  const slow = useSlow();
  return (
    <View style={[s.slow, { opacity: slow ? 1 : 0 }]} pointerEvents="none" accessibilityLiveRegion="polite">
      <Hint style={{ textAlign: 'center' }}>{slow ? t('common.slow') : label ?? t('common.loading')}</Hint>
    </View>
  );
}

function Frame({ children, label, inset = true, testID }: { children: ReactNode; label?: string; inset?: boolean; testID?: string }) {
  const safe = useSafeAreaInsets();
  const t = useT();
  return (
    <View
      style={[s.screen, { paddingTop: inset ? safe.top : 0 }]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label ?? t('common.loading')}
      testID={testID ?? 'skeleton'}
    >
      <View style={s.column}>{children}</View>
      <SlowLine label={label} />
    </View>
  );
}

/** Headquarters: the picture header (same height formula as app/hq/index.tsx), the case on the desk, the daily card. */
export function HqSkeleton({ label }: { label?: string }) {
  const safe = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const w = Math.min(Math.min(width, 760) - space.lg * 2, 520);
  return (
    <Frame label={label} inset={false}>
      <View style={{ height: safe.top + Math.round(Math.min(w * 0.62, 280)), backgroundColor: color.surface, justifyContent: 'flex-end', padding: space.lg }}>
        <Bone w={120} h={10} />
        <Bone w={200} h={28} style={{ marginTop: space.sm }} />
        <Bone w={150} h={8} style={{ marginTop: space.sm }} />
      </View>
      <View style={{ paddingHorizontal: space.lg, marginTop: space.md }}>
        <Bone w={90} h={10} style={{ marginBottom: space.sm }} />
        <Bone h={Math.round(Math.min(w * 1.1, 440))} r={radius.lg} />
        <Bone h={96} r={radius.lg} style={{ marginTop: space.lg }} />
      </View>
    </Frame>
  );
}

/** The case library: heading, then three file cards with their cover thumbnails. */
export function ListSkeleton({ label }: { label?: string }) {
  return (
    <Frame label={label}>
      <View style={{ paddingHorizontal: space.lg }}>
        <View style={{ marginTop: space.xl, marginBottom: space.lg }}>
          <Bone w={110} h={10} />
          <Bone w={220} h={32} style={{ marginTop: space.sm }} />
        </View>
        {[0, 1, 2].map((i) => (
          <View key={i} style={s.card}>
            <Bone w={92} h={124} r={radius.sm} />
            <View style={{ flex: 1, gap: space.sm }}>
              <Bone w={80} h={9} />
              <Bone w="80%" h={20} />
              <Bone w="50%" h={9} />
              <Bone h={9} style={{ marginTop: space.xs }} />
              <Bone w="70%" h={9} />
            </View>
          </View>
        ))}
      </View>
    </Frame>
  );
}

/** A single file (case detail, daily cold case, dossier, paywall): a top bar, a cover or paper, lines of text. */
export function PageSkeleton({ label, cover = true }: { label?: string; cover?: boolean }) {
  const { width } = useWindowDimensions();
  const w = Math.min(Math.min(width, 760) - space.lg * 2, 520);
  return (
    <Frame label={label}>
      <View style={{ paddingHorizontal: space.lg }}>
        <View style={{ minHeight: 56, justifyContent: 'center' }}><Bone w={140} h={10} /></View>
        {cover ? <Bone h={Math.round(Math.min(w * 0.98, 420))} r={radius.lg} /> : <Bone w={240} h={30} style={{ marginTop: space.lg }} />}
        <View style={[s.paper, { marginTop: space.xl }]}>
          <Bone h={10} /><Bone w="92%" h={10} /><Bone w="85%" h={10} /><Bone w="60%" h={10} />
        </View>
      </View>
    </Frame>
  );
}

/** The investigation desk: the clock strip, the board, the tab bar. Also covers a reopened verdict loading. */
export function DeskSkeleton({ label }: { label?: string }) {
  const safe = useSafeAreaInsets();
  return (
    <Frame label={label}>
      <View style={s.strip}>
        <Bone w={64} h={22} r={11} />
        <Bone w={120} h={10} />
        <Bone w={44} h={22} r={11} />
      </View>
      <View style={{ flex: 1, paddingHorizontal: space.lg, paddingTop: space.lg, gap: space.md }}>
        <Bone w={130} h={10} />
        <Bone h={220} r={radius.lg} />
        <Bone h={64} r={radius.lg} />
        <Bone h={64} r={radius.lg} />
      </View>
      <View style={[s.tabs, { paddingBottom: Math.max(safe.bottom, space.sm) }]}>
        {[0, 1, 2, 3].map((i) => <Bone key={i} w={44} h={30} r={radius.md} />)}
      </View>
    </Frame>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  column: { flex: 1, width: '100%', maxWidth: 760, alignSelf: 'center' },
  // W27-A: warm card stock in the dark, not a grey UI block
  bone: { backgroundColor: '#2A2823', borderWidth: StyleSheet.hairlineWidth, borderColor: '#36332C' },
  slow: {
    position: 'absolute', left: space.lg, right: space.lg, bottom: space.xxxl + space.xl, alignSelf: 'center', alignItems: 'center',
    paddingVertical: space.sm, paddingHorizontal: space.md, borderRadius: radius.lg, backgroundColor: 'rgba(17,19,21,0.92)',
  },
  card: { flexDirection: 'row', gap: space.md, padding: space.md, marginBottom: space.md, borderWidth: StyleSheet.hairlineWidth, borderColor: color.border, borderRadius: radius.lg },
  paper: { gap: space.sm, padding: space.lg, borderRadius: radius.md, backgroundColor: color.surface },
  strip: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: space.lg, height: 52, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  tabs: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: space.sm, borderTopWidth: StyleSheet.hairlineWidth, borderColor: color.border },
});
