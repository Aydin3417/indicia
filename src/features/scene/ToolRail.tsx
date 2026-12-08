import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, Line, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Textured } from '../../art/components';
import { useReduceMotion } from '../../feel/juice';
import { color, font } from '../../theme/tokens';
import type { SceneTool } from './types';
import type { SceneStringKey } from './strings';
import { a11yState } from '../a11y/state';
import { FitText } from '../../components/FitText';

export const TOOLS: SceneTool[] = ['torch', 'uv', 'dust', 'camera'];

const ACCENT: Record<SceneTool, string> = { torch: '#E8C77E', uv: '#A48CFF', dust: '#D8D2C4', camera: '#9AAE9B' };

/** The flat line icon (still used by the close-up hints and other screens). */
export function ToolIcon({ tool, size = 22, tint }: { tool: SceneTool; size?: number; tint: string }) {
  const p = { stroke: tint, strokeWidth: 1.5, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {tool === 'torch' && (<><Rect x={3} y={9.5} width={10} height={5} rx={1} {...p} /><Path d="M13 8.5l4-2v11l-4-2z" {...p} /><Path d="M19.5 9l2-1M19.5 12h2.5M19.5 15l2 1" {...p} /></>)}
      {tool === 'uv' && (<><Path d="M8 3.5h8l-1 6H9z" {...p} /><Line x1={12} y1={9.5} x2={12} y2={13} {...p} /><Path d="M6 20l2.5-5M12 21v-5.5M18 20l-2.5-5" {...p} /></>)}
      {tool === 'dust' && (<><Path d="M14.5 3.5l3 3-6 6-3-3z" {...p} /><Path d="M8.5 9.5l-3.5 3.5c-1 1-1 4 0 5s4 1 5 0l3.5-3.5" {...p} /><Circle cx={17} cy={15} r={0.6} {...p} /><Circle cx={19.5} cy={18} r={0.6} {...p} /><Circle cx={15.5} cy={19.5} r={0.6} {...p} /></>)}
      {tool === 'camera' && (<><Rect x={3} y={7} width={18} height={12} rx={1.5} {...p} /><Path d="M8.5 7l1.5-2.5h4L15.5 7" {...p} /><Circle cx={12} cy={13} r={3.3} {...p} /></>)}
    </Svg>
  );
}

/**
 * W27-B: the tools as objects lying on a strip of desk, drawn in the ink style with a little body to them: a rubber
 * torch, a UV lamp, a powder brush with its jar, a box camera. The one in hand lifts and sits in a pool of its own light.
 */
function ToolObject({ tool, on }: { tool: SceneTool; on: boolean }) {
  const ink = '#14110E';
  const dim = on ? 1 : 0.72;
  return (
    <Svg width={46} height={30} viewBox="0 0 46 30" opacity={dim}>
      <Defs>
        <LinearGradient id={`body-${tool}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={tool === 'uv' ? '#3B3450' : '#3A3430'} />
          <Stop offset="1" stopColor={tool === 'uv' ? '#1A1626' : '#151210'} />
        </LinearGradient>
        <LinearGradient id="brassT" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#E3C88E" />
          <Stop offset="1" stopColor="#6A4F25" />
        </LinearGradient>
      </Defs>
      <Ellipse cx={23} cy={27} rx={19} ry={2.6} fill="rgba(0,0,0,0.45)" />
      {tool === 'torch' ? (
        <>
          <Rect x={5} y={10} width={24} height={10} rx={2} fill={`url(#body-${tool})`} stroke={ink} strokeWidth={0.8} />
          {[9, 13, 17, 21].map((x) => <Line key={x} x1={x} y1={11} x2={x} y2={19} stroke="rgba(255,255,255,0.08)" strokeWidth={1} />)}
          <Path d="M29 9 L37 6 L37 24 L29 21 Z" fill="url(#brassT)" stroke={ink} strokeWidth={0.8} />
          <Ellipse cx={37.5} cy={15} rx={1.8} ry={9} fill={on ? '#FFF1C8' : '#B9AE96'} stroke={ink} strokeWidth={0.6} />
          <Rect x={14} y={7.5} width={5} height={3} rx={0.8} fill="#6A4F25" />
        </>
      ) : null}
      {tool === 'uv' ? (
        <>
          <Path d="M12 6 H34 L31 15 H15 Z" fill={`url(#body-${tool})`} stroke={ink} strokeWidth={0.8} />
          <Rect x={15} y={15} width={16} height={4} rx={1} fill={on ? '#B9A6FF' : '#6C618E'} stroke={ink} strokeWidth={0.6} />
          <Rect x={21} y={19} width={4} height={6} fill="#2A2438" stroke={ink} strokeWidth={0.6} />
          <Rect x={16} y={24} width={14} height={2.5} rx={1} fill="url(#brassT)" />
        </>
      ) : null}
      {tool === 'dust' ? (
        <>
          <Path d="M6 22 L26 9" stroke="#5A3A22" strokeWidth={3.2} strokeLinecap="round" />
          <Path d="M25 9.5 L28 7.5" stroke="url(#brassT)" strokeWidth={3.6} strokeLinecap="butt" />
          <Path d="M27.5 8 C 31 3, 37 4, 36 9 C 35 12, 31 12, 28.5 9.5 Z" fill="#2B2420" stroke={ink} strokeWidth={0.7} />
          <Rect x={34} y={16} width={9} height={10} rx={1.5} fill="#E9E2D0" stroke={ink} strokeWidth={0.7} />
          <Rect x={33.5} y={14.5} width={10} height={2.5} rx={0.8} fill="#2B2420" />
          <Circle cx={30} cy={20} r={0.7} fill="#D8D2C4" /><Circle cx={32} cy={23} r={0.6} fill="#D8D2C4" /><Circle cx={28} cy={24} r={0.5} fill="#D8D2C4" />
        </>
      ) : null}
      {tool === 'camera' ? (
        <>
          <Rect x={9} y={8} width={28} height={17} rx={1.5} fill={`url(#body-${tool})`} stroke={ink} strokeWidth={0.8} />
          <Rect x={9} y={12} width={28} height={2} fill="rgba(255,255,255,0.06)" />
          <Rect x={14} y={5} width={8} height={3.5} rx={0.6} fill="url(#brassT)" />
          <Circle cx={23} cy={17} r={6} fill="#0B0A09" stroke="url(#brassT)" strokeWidth={1.6} />
          <Circle cx={23} cy={17} r={2.6} fill={on ? '#5C7A6B' : '#2B3A33'} />
          <Circle cx={21.8} cy={15.8} r={0.9} fill="rgba(255,255,255,0.5)" />
          <Rect x={31} y={10} width={4} height={2.5} rx={0.5} fill="#9AAE9B" opacity={0.6} />
        </>
      ) : null}
    </Svg>
  );
}

function ToolSpot({ k, on, fresh, onPress, label, disabled }: { k: SceneTool; on: boolean; fresh: boolean; onPress: () => void; label: string; disabled?: boolean }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(on ? 1 : 0);
  useEffect(() => { p.value = reduce ? withTiming(on ? 1 : 0, { duration: 100 }) : withSpring(on ? 1 : 0, { damping: 12, stiffness: 220 }); }, [on, reduce, p]);
  const lift = useAnimatedStyle(() => ({ transform: [{ translateY: -4 * p.value }, { rotate: `${(1 - p.value) * (k === 'dust' ? -6 : k === 'camera' ? 4 : -2)}deg` }] }));
  const glow = useAnimatedStyle(() => ({ opacity: p.value, transform: [{ scaleX: 0.6 + 0.4 * p.value }] }));
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="tab"
      {...a11yState({ selected: on })}
      accessibilityLabel={label}
      testID={`tool-${k}`}
      style={({ pressed }) => [st.tool, pressed && { opacity: 0.8 }]}
    >
      {/* the tool's own light pooling on the desk under it */}
      <Animated.View pointerEvents="none" style={[st.glow, glow]}>
        <Svg width={84} height={34}>
          <Defs>
            <RadialGradient id={`g-${k}`} cx="0.5" cy="0.5" r="0.5">
              <Stop offset="0" stopColor={ACCENT[k]} stopOpacity={0.55} />
              <Stop offset="1" stopColor={ACCENT[k]} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Ellipse cx={42} cy={17} rx={42} ry={17} fill={`url(#g-${k})`} />
        </Svg>
      </Animated.View>
      <Animated.View style={lift}><ToolObject tool={k} on={on} /></Animated.View>
      {fresh ? <View style={[st.fresh, { backgroundColor: ACCENT[k] }]} testID={`tool-${k}-new`} /> : null}
      {/* W40-A: shrinks to the tool's width instead of being cut at large text (DE "TASCHENL…") */}
      <FitText style={[st.label, { color: on ? ACCENT[k] : '#A99F8E' }]} minScale={0.6}>{label}</FitText>
    </Pressable>
  );
}

export function ToolRail({ tool, tools, onChange, tt, disabled }: {
  tool: SceneTool; onChange: (t: SceneTool) => void; tt: (k: SceneStringKey) => string; disabled?: boolean;
  /** W24-P: the tools on the rail and which are new to the player (default: all four, none new) */
  tools?: { tool: SceneTool; fresh: boolean }[];
}) {
  const list = tools ?? TOOLS.map((k) => ({ tool: k, fresh: false }));
  return (
    <Textured name="desk" tint="#1A1512" opacity={0.9} style={st.strip}>
      <View style={st.edge} pointerEvents="none" />
      <View style={[st.rail, list.length === 1 && st.railOne]} accessibilityRole="tablist">
        {list.map(({ tool: k, fresh }) => (
          <ToolSpot key={k} k={k} on={k === tool} fresh={fresh} onPress={() => onChange(k)} disabled={disabled} label={tt(`scene.tool.${k}` as SceneStringKey)} />
        ))}
      </View>
    </Textured>
  );
}

export const toolAccent = (t: SceneTool) => ACCENT[t];

const st = StyleSheet.create({
  strip: { marginTop: 8 },
  edge: { position: 'absolute', left: 0, right: 0, top: 0, height: 2, borderTopWidth: 1, borderTopColor: 'rgba(227,200,142,0.35)', backgroundColor: 'rgba(0,0,0,0.5)' },
  rail: { flexDirection: 'row', gap: 4, paddingHorizontal: 10, paddingTop: 8, paddingBottom: 2 },
  railOne: { justifyContent: 'center' },
  fresh: { position: 'absolute', top: 6, right: '22%', width: 7, height: 7, borderRadius: 4, borderWidth: 1, borderColor: '#1A1512' },
  tool: { flex: 1, maxWidth: 120, minHeight: 58, alignItems: 'center', justifyContent: 'flex-end', gap: 1, paddingBottom: 4 },
  glow: { position: 'absolute', bottom: 8, width: 84, height: 34, alignItems: 'center' },
  label: { fontFamily: font.mono, fontSize: 10, letterSpacing: 0.6, textTransform: 'uppercase', color: color.textFaint },
});
