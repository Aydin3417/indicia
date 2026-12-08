// W27-A: the paper kit. The desk's materials as small components, so a screen is built from slips, folders, tags and
// stamps instead of the one dark `Card`. Everything is drawn in code (react-native-svg + views), works the same on iOS,
// Android and the web, respects reduce motion and keeps every touch target at 44 pt or more.
//
// How to use (all props optional unless marked):
//   <PaperSlip tone="paper|index|carbon|manila" edge="plain|perforated|torn" edgeAt="top|bottom|both" tilt={-1}
//              fastener="clip|pin|tape" onPress={…} sound="page">…</PaperSlip>   a sheet on the desk; presses lift it
//   <Typed size={12.5} dim caps>…</Typed>                     typewriter text in ribbon ink (on paper)
//   <MarginLabel label="SETTING">…</MarginLabel>               a police-form row: red margin label, typed value
//   <FormStrip cells={[{ label, value }]} />                   ruled boxes typed into (difficulty · length · mode)
//   <EvidenceTag label="#4" sub="NEW" tilt={-6} string />      a manila tag on a string, eyelet and all
//   <RubberStamp label="CLOSED" tone="red|amber|green|ink" size="sm|md|lg" rotate={-6} animate delay={300}
//                onLanded={…} />                               static double-rule stamp, or inked in (StampIn)
//   <Folder tab="HCID 13-0314" tone="manila|pressboard|slate" onPress={…}>…</Folder>   a file folder with its tab
//   <NoteTabs value options onChange />                        notebook tabs; drop-in for the old Segmented
//   <Studs count={2} max={3} />                                brass studs / punched holes (the three stars)
//   <DrawerFront label="Standing orders" open onPress />       a filing-cabinet drawer with a brass label holder
//   <PaperClip />, <PushPin />, <Tape />                       fasteners, absolutely placed by the caller
// Colours come from `material` in src/theme/tokens.ts.
import { Children, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { color, font, material, space, touch } from '../theme/tokens';
import { StampIn, useReduceMotion } from '../feel/juice';
import { playSound, type SfxId } from '../sound';
import { haptic } from '../feel';

/** the light tap every control here gives (the haptics switch and the web guard live in src/feel) */
const tap = () => haptic('light');
import { Textured } from '../art/components';
import { FitText } from './FitText';
import { useLocale } from '../i18n';
import { a11yState } from '../features/a11y/state';

/** Capitals the Turkish way in Turkish (i → İ, ı → I): textTransform cannot be trusted with the dotted i everywhere. */
export function upper(text: string, locale: string): string {
  return locale === 'tr' ? text.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase() : text.toUpperCase();
}

// ───────────────────────────────────────────────────────────── paper

export type PaperTone = 'paper' | 'index' | 'carbon' | 'manila';
const TONE_BG: Record<PaperTone, string> = { paper: color.paper, index: material.index, carbon: material.carbon, manila: material.manila };
const TONE_EDGE: Record<PaperTone, string> = { paper: color.paperEdge, index: '#D6D0C2', carbon: '#BDB6A6', manila: material.manilaEdge };

/** a cheap repeatable pseudo-random sequence, so a torn edge looks the same every render */
function rand(seed: number) {
  let x = seed * 9301 + 49297;
  return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
}

/** The cut along one edge of a slip: a row of perforation holes, or a torn line. Drawn in the colour behind the paper. */
function Edge({ kind, side, width, hole, seed = 3 }: { kind: 'perforated' | 'torn'; side: 'top' | 'bottom'; width: number; hole: string; seed?: number }) {
  if (!width) return null;
  const H = 6;
  const pos: ViewStyle = side === 'top' ? { top: -1 } : { bottom: -1 };
  if (kind === 'perforated') {
    const n = Math.max(4, Math.floor(width / 10));
    const step = width / n;
    return (
      <Svg width={width} height={H} style={[s.edge, pos]} pointerEvents="none">
        {Array.from({ length: n }, (_, i) => <Circle key={i} cx={(i + 0.5) * step} cy={side === 'top' ? 0 : H} r={2.6} fill={hole} />)}
      </Svg>
    );
  }
  const r = rand(seed);
  const pts: string[] = [];
  for (let x = 0; x <= width; x += 5) pts.push(`${x},${(side === 'top' ? 1 : H - 1) + (side === 'top' ? 1 : -1) * r() * 3.2}`);
  const d = side === 'top' ? `M0,0 L${pts.join(' L')} L${width},0 Z` : `M0,${H} L${pts.join(' L')} L${width},${H} Z`;
  return <Svg width={width} height={H} style={[s.edge, pos]} pointerEvents="none"><Path d={d} fill={hole} /></Svg>;
}

/**
 * A sheet on the desk. `edge` cuts the top/bottom (perforated like a duty slip, or torn off a pad); `tilt` sets it at
 * a slight angle; `fastener` clips or pins it down. With `onPress` it is a button that lifts under the finger (scale
 * 1.02 and a deeper shadow; reduce motion: no lift) and plays `sound` (default: the paper sound).
 */
export function PaperSlip({ children, tone = 'paper', edge = 'plain', edgeAt = 'top', tilt = 0, fastener, hole = material.hole, onPress, sound = 'page',
  style, padded = true, accessibilityLabel, accessibilityRole, testID, disabled }: {
  children?: ReactNode; tone?: PaperTone; edge?: 'plain' | 'perforated' | 'torn'; edgeAt?: 'top' | 'bottom' | 'both'; tilt?: number;
  fastener?: 'clip' | 'pin' | 'tape'; hole?: string; onPress?: () => void; sound?: SfxId | null; style?: StyleProp<ViewStyle>;
  padded?: boolean; accessibilityLabel?: string; accessibilityRole?: 'button' | 'link' | 'none'; testID?: string; disabled?: boolean;
}) {
  const [w, setW] = useState(0);
  const reduce = useReduceMotion();
  const lift = useSharedValue(0);
  const st = useAnimatedStyle(() => ({
    transform: [{ rotate: `${tilt}deg` }, { translateY: -2 * lift.value }, { scale: 1 + 0.02 * lift.value }],
    shadowOpacity: 0.34 + 0.2 * lift.value,
    shadowRadius: 10 + 8 * lift.value,
  }));
  const press = (on: boolean) => { if (!reduce) lift.value = withTiming(on ? 1 : 0, { duration: on ? 110 : 200, easing: Easing.out(Easing.cubic) }); };
  const sheet = (
    <Animated.View testID={onPress ? undefined : testID} style={[s.slipShadow, st, style]} onLayout={(e: LayoutChangeEvent) => setW(Math.round(e.nativeEvent.layout.width))}>
      <Textured name="paper" opacity={tone === 'manila' ? 0.35 : 0.6} tint={TONE_BG[tone]} style={[s.slip, { borderColor: TONE_EDGE[tone] }, padded && s.slipPad]}>
        {children}
      </Textured>
      {edge !== 'plain' && (edgeAt === 'top' || edgeAt === 'both') ? <Edge kind={edge} side="top" width={w} hole={hole} seed={w} /> : null}
      {edge !== 'plain' && (edgeAt === 'bottom' || edgeAt === 'both') ? <Edge kind={edge} side="bottom" width={w} hole={hole} seed={w + 7} /> : null}
      {fastener === 'clip' ? <PaperClip style={{ position: 'absolute', top: -10, left: 18 }} /> : null}
      {fastener === 'pin' ? <PushPin style={{ position: 'absolute', top: -7, alignSelf: 'center', left: w / 2 - 9 }} /> : null}
      {fastener === 'tape' ? <Tape style={{ position: 'absolute', top: -9, left: w / 2 - 34 }} /> : null}
    </Animated.View>
  );
  if (!onPress) return sheet;
  return (
    <Pressable
      onPress={() => { tap(); if (sound) playSound(sound); onPress(); }}
      onPressIn={() => press(true)}
      onPressOut={() => press(false)}
      disabled={disabled}
      accessibilityRole={accessibilityRole ?? 'button'}
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      style={{ minHeight: touch.min }}
    >
      {sheet}
    </Pressable>
  );
}

// ───────────────────────────────────────────────────────────── type on paper

/** Typewriter text in ribbon ink. `caps` for a form label, `dim` for the faded second line, `red` for the margin ink. */
export function Typed({ children, size = 12.5, dim, caps, red, style, numberOfLines, selectable }: {
  children: ReactNode; size?: number; dim?: boolean; caps?: boolean; red?: boolean; style?: StyleProp<TextStyle>; numberOfLines?: number; selectable?: boolean;
}) {
  const locale = useLocale();
  const body = caps ? Children.map(children, (c) => (typeof c === 'string' ? upper(c, locale) : c)) : children;
  return (
    <Text
      selectable={selectable}
      numberOfLines={numberOfLines}
      style={[{
        fontFamily: font.mono, fontSize: size, lineHeight: Math.round(size * 1.5), color: red ? color.stamp : dim ? color.inkDim : material.typed,
        letterSpacing: caps ? size * 0.12 : 0.1,
      }, style]}
    >
      {body}
    </Text>
  );
}

/** A police-form row: the label in the red margin column, the value typed beside it. */
export function MarginLabel({ label, children, style }: { label: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[s.margin, style]}>
      <View style={s.marginCol}><Typed size={10} caps red numberOfLines={2}>{label}</Typed></View>
      <View style={s.marginRule} />
      <View style={{ flex: 1, minWidth: 0 }}>{typeof children === 'string' ? <Typed selectable>{children}</Typed> : children}</View>
    </View>
  );
}

/** A strip of ruled boxes, each with a small printed label and a typed value (a form, not a key–value list). */
export function FormStrip({ cells, style }: { cells: { label: string; value: string; wide?: boolean }[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[s.strip, style]}>
      {cells.map((c, i) => (
        <View key={c.label} style={[s.stripCell, { flex: c.wide ? 1.35 : 1 }, i > 0 && s.stripRule]}>
          {/* W40-A: a long printed label shrinks to its box (DE "SCHWIERIGK…" at large text) */}
          <FitText style={s.stripLabel} align="left" minScale={0.65}>{c.label}</FitText>
          <Typed size={11.5} style={{ marginTop: 3 }}>{c.value}</Typed>
        </View>
      ))}
    </View>
  );
}

// ───────────────────────────────────────────────────────────── tags and stamps

/**
 * A manila evidence tag: a card with clipped corners, a brass-ringed eyelet and (optionally) the string it hangs from.
 * `label` is set large (a number, "#4"); `sub` is a small typed line under it.
 */
export function EvidenceTag({ label, sub, tilt = -5, string = true, tone = 'manila', style }: {
  label: string; sub?: string; tilt?: number; string?: boolean; tone?: 'manila' | 'paper'; style?: StyleProp<ViewStyle>;
}) {
  const [box, setBox] = useState({ w: 0, h: 0 });
  const bg = tone === 'manila' ? material.manila : color.paper;
  const edge = tone === 'manila' ? material.manilaEdge : color.paperEdge;
  const { w, h } = box;
  const c = 9;
  return (
    <View style={[{ transform: [{ rotate: `${tilt}deg` }] }, style]} onLayout={(e) => setBox({ w: Math.round(e.nativeEvent.layout.width), h: Math.round(e.nativeEvent.layout.height) })}>
      {w ? (
        <Svg width={w + 40} height={h + 30} style={{ position: 'absolute', left: -40, top: -30 }} pointerEvents="none">
          {string ? <Path d={`M ${40 + 12} ${30 + h / 2} C ${30} ${30 + h / 2 - 6}, ${18} ${18}, ${2} ${2}`} stroke="#CFC3A6" strokeWidth={1.2} fill="none" opacity={0.85} /> : null}
          <Path d={`M ${40 + c} 30 L ${40 + w} 30 L ${40 + w} ${30 + h} L ${40 + c} ${30 + h} L 40 ${30 + h - c} L 40 ${30 + c} Z`} fill={bg} stroke={edge} strokeWidth={1} />
          <Circle cx={40 + 12} cy={30 + h / 2} r={5} fill={material.brass} />
          <Circle cx={40 + 12} cy={30 + h / 2} r={2.6} fill={material.hole} />
        </Svg>
      ) : null}
      <View style={s.tagBody}>
        <Text style={s.tagLabel}>{label}</Text>
        {sub ? <Typed size={9} caps style={{ marginTop: 1 }} numberOfLines={1}>{sub}</Typed> : null}
      </View>
    </View>
  );
}

const STAMP_TONE = { red: color.stamp, amber: color.amber, green: '#4F6B52', ink: material.typed, bright: color.burgundyBright, sage: color.greenBright } as const;
const STAMP_SIZE = { sm: 10, md: 13, lg: 18 } as const;

/**
 * A rubber stamp. Static: a double-ruled frame in the ink colour, a little faded and set at an angle. `animate`: it is
 * inked in with StampIn (lands with an overshoot and a bleed; reduce motion: fades in) and `onLanded` fires on contact.
 * Tones: red (the default, the stamp token), amber (on dark), green (closed on paper), ink, bright (red on dark).
 */
export function RubberStamp({ label, tone = 'red', size = 'md', rotate = -6, animate, delay = 0, onLanded, style }: {
  label: string; tone?: keyof typeof STAMP_TONE; size?: keyof typeof STAMP_SIZE; rotate?: number; animate?: boolean; delay?: number;
  onLanded?: () => void; style?: StyleProp<ViewStyle>;
}) {
  const tint = STAMP_TONE[tone];
  const locale = useLocale();
  label = upper(label, locale);
  if (animate) return <StampIn label={label} tint={tint} rotate={rotate} size={size} delay={delay} onDone={() => { playSound('stamp'); onLanded?.(); }} style={style} />;
  const fs = STAMP_SIZE[size];
  return (
    <View style={[s.stamp, { borderColor: tint, transform: [{ rotate: `${rotate}deg` }], padding: 2 }, style]} accessibilityLabel={label}>
      <View style={[s.stampInner, { borderColor: tint, paddingHorizontal: fs * 0.55, paddingVertical: fs * 0.12 }]}>
        <Text style={[s.stampText, { color: tint, fontSize: fs, letterSpacing: fs * 0.16 }]} numberOfLines={1}>{label}</Text>
      </View>
    </View>
  );
}

// ───────────────────────────────────────────────────────────── folders

const FOLDER: Record<'manila' | 'pressboard' | 'slate', { bg: string; edge: string; tab: string; ink: string }> = {
  manila: { bg: material.manila, edge: material.manilaEdge, tab: '#BBA77C', ink: material.typed },
  pressboard: { bg: material.pressboard, edge: material.pressboardEdge, tab: '#4F2827', ink: color.paper },
  slate: { bg: material.slate, edge: material.slateEdge, tab: '#4C5550', ink: color.paper },
};

/**
 * A file folder seen from above: the back flap's tab sticks up at the left with the typed `tab` text (and `tabRight`
 * at the right end of the tab row, e.g. a stamp). The body holds the children. Presses lift it like PaperSlip.
 */
export function Folder({ tab, tabRight, children, tone = 'manila', onPress, style, accessibilityLabel, testID }: {
  tab: string; tabRight?: ReactNode; children: ReactNode; tone?: 'manila' | 'pressboard' | 'slate'; onPress?: () => void;
  style?: StyleProp<ViewStyle>; accessibilityLabel?: string; testID?: string;
}) {
  const f = FOLDER[tone];
  const reduce = useReduceMotion();
  const lift = useSharedValue(0);
  const st = useAnimatedStyle(() => ({ transform: [{ translateY: -3 * lift.value }, { scale: 1 + 0.02 * lift.value }], shadowOpacity: 0.4 + 0.2 * lift.value }));
  const body = (
    <Animated.View style={[s.folderShadow, st, style]}>
      <View style={s.folderTabRow}>
        <View style={[s.folderTab, { backgroundColor: f.tab, borderColor: f.edge }]}>
          <Typed size={11} caps style={{ color: f.ink }} numberOfLines={1}>{tab}</Typed>
        </View>
        <View style={{ flex: 1 }} />
        {tabRight ? <View style={s.folderTabRight}>{tabRight}</View> : null}
      </View>
      <Textured name="paper" opacity={tone === 'manila' ? 0.28 : 0.1} tint={f.bg} style={[s.folderBody, { borderColor: f.edge }]}>
        {/* the front flap's edge, a few millimetres short of the back */}
        <View style={[s.folderLip, { backgroundColor: f.edge }]} />
        {children}
      </Textured>
    </Animated.View>
  );
  if (!onPress) return body;
  return (
    <Pressable
      onPress={() => { tap(); playSound('folder'); onPress(); }}
      onPressIn={() => { if (!reduce) lift.value = withTiming(1, { duration: 110 }); }}
      onPressOut={() => { lift.value = withTiming(0, { duration: 220 }); }}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
    >
      {body}
    </Pressable>
  );
}

// ───────────────────────────────────────────────────────────── notebook tabs

/**
 * Index tabs sticking up from the top of a page. The chosen tab is paper and runs into the page edge under the row; the
 * others are card stock a shade behind. A drop-in for the old segmented control (same props). Every tab is ≥ 44 pt.
 */
export function NoteTabs<T extends string>({ value, options, onChange, style }: {
  value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={style} accessibilityRole="tablist">
      <View style={s.tabsRow}>
        {options.map((o) => {
          const on = value === o.value;
          return (
            <Pressable
              key={o.value}
              onPress={() => { if (on) return; tap(); playSound('tab'); onChange(o.value); }}
              accessibilityRole="tab"
              {...a11yState({ selected: on })}
              accessibilityLabel={o.label}
              style={({ pressed }) => [s.tab, on ? s.tabOn : s.tabOff, pressed && !on && { backgroundColor: '#45423B' }]}
            >
              <Text style={[s.tabText, on ? { color: material.typed } : { color: color.textDim }]} numberOfLines={2}>{o.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={s.tabsPage} />
    </View>
  );
}

// ───────────────────────────────────────────────────────────── studs (stars)

/** The three stars as brass studs pressed into the folder; a missing one is the punched hole waiting for it. */
export function Studs({ count, max = 3, size = 13, label }: { count: number; max?: number; size?: number; label?: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: size * 0.4 }} accessibilityLabel={label}>
      {Array.from({ length: max }, (_, i) => <Stud key={i} on={i < count} size={size} />)}
    </View>
  );
}

function Stud({ on, size }: { on: boolean; size: number }) {
  const id = on ? 'studOn' : 'studOff';
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20">
      <Defs>
        <RadialGradient id={id} cx="38%" cy="32%" r="70%">
          <Stop offset="0" stopColor={on ? material.brassHi : '#000'} stopOpacity={on ? 1 : 0.9} />
          <Stop offset="0.6" stopColor={on ? material.brass : '#0A0B0C'} stopOpacity={1} />
          <Stop offset="1" stopColor={on ? material.brassLo : '#1A1C1D'} stopOpacity={1} />
        </RadialGradient>
      </Defs>
      {on ? <Circle cx={10.6} cy={11} r={8.6} fill="#000" opacity={0.35} /> : null}
      <Circle cx={10} cy={10} r={8.4} fill={`url(#${id})`} />
      {/* a punched hole catches light on its lower rim; a stud has a hard highlight */}
      {on ? <Ellipse cx={7.5} cy={6.8} rx={2.6} ry={1.6} fill="#FFF3D6" opacity={0.55} /> : <Path d="M3.5 12.5 A 7 7 0 0 0 16.5 12.5" stroke="#5B5A55" strokeWidth={1} fill="none" opacity={0.7} />}
    </Svg>
  );
}

// ───────────────────────────────────────────────────────────── the filing cabinet

/**
 * A filing-cabinet drawer front: brushed steel, a brass label holder with a typed card, and a cup handle. A disclosure
 * button (accessibilityState.expanded); the caller renders what is inside the drawer under it.
 */
export function DrawerFront({ label, open, onPress, testID }: { label: string; open: boolean; onPress: () => void; testID?: string }) {
  return (
    <Pressable
      onPress={() => { tap(); playSound(open ? 'knob' : 'slide'); onPress(); }}
      accessibilityRole="button"
      {...a11yState({ expanded: open })}
      accessibilityLabel={label}
      testID={testID}
      style={({ pressed }) => [s.drawer, pressed && { transform: [{ translateY: 1 }] }, open && s.drawerOpen]}
    >
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" preserveAspectRatio="none" pointerEvents="none">
        <Defs>
          <LinearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={material.steelHi} />
            <Stop offset="0.5" stopColor={material.steel} />
            <Stop offset="1" stopColor={material.steelLo} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#steel)" />
      </Svg>
      <View style={s.holder}>
        {/* W40-A: a long label takes the card's second line ("BİR MESLEKTAŞINA KATIL" was cut at large text) */}
        <View style={s.holderCard}><Typed size={11.5} caps numberOfLines={2}>{label}</Typed></View>
      </View>
      <View style={{ flex: 1 }} />
      {/* the cup handle; it turns down when the drawer is out */}
      <Svg width={46} height={22} viewBox="0 0 46 22" style={{ transform: [{ scaleY: open ? -1 : 1 }] }}>
        <Path d="M3 6 Q23 24 43 6" stroke={material.brassLo} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Path d="M3 5 Q23 22 43 5" stroke={material.brass} strokeWidth={3} fill="none" strokeLinecap="round" />
        <Circle cx={3} cy={5} r={2.6} fill={material.brassHi} />
        <Circle cx={43} cy={5} r={2.6} fill={material.brassHi} />
      </Svg>
    </Pressable>
  );
}

/** The inside of an open drawer: the papers sit on a dark felt tray, sliding out under the front. */
export function DrawerTray({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[s.tray, style]}>{children}</View>;
}

// ───────────────────────────────────────────────────────────── a button on paper

/**
 * A button drawn on paper: an ink rule box with typed words (a requisition line), or `filled` in burgundy ink. Use it
 * for every action that sits ON a sheet (the dark `Button` is for the desk itself). 44 pt tall at least; a long Turkish
 * label wraps to a second line instead of being cut. `busy` shows an ellipsis; `disabled` fades it like pencil.
 * (W27-B drew it for the desk; W28-X moved it here.)
 */
export function PaperButton({ label, sub, onPress, disabled, busy, filled, style, testID, accessibilityLabel }: {
  label: string; sub?: string; onPress?: () => void; disabled?: boolean; busy?: boolean; filled?: boolean;
  style?: StyleProp<ViewStyle>; testID?: string; accessibilityLabel?: string;
}) {
  const locale = useLocale();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || busy}
      accessibilityRole="button"
      {...a11yState({ disabled: !!disabled, busy: !!busy })}
      accessibilityLabel={accessibilityLabel ?? (sub ? `${label} · ${sub}` : label)}
      testID={testID}
      style={({ pressed }) => [s.pbtn, filled && s.pbtnFilled, pressed && { transform: [{ translateY: 1 }], opacity: 0.85 }, disabled && { opacity: 0.45 }, style]}
    >
      <Text style={[s.pbtnText, filled && { color: '#F4EBDD' }]} numberOfLines={2}>{busy ? '…' : upper(label, locale)}</Text>
      {sub && !busy ? <Text style={[s.pbtnSub, filled && { color: 'rgba(244,235,221,0.8)' }]} numberOfLines={1}>{sub}</Text> : null}
    </Pressable>
  );
}

// ───────────────────────────────────────────────────────────── fasteners

export function PaperClip({ style, size = 34 }: { style?: StyleProp<ViewStyle>; size?: number }) {
  return (
    <Svg width={size * 0.42} height={size} viewBox="0 0 14 34" style={style} pointerEvents="none">
      <Path d="M4 9 V27 a3.5 3.5 0 0 0 7 0 V6 a5 5 0 0 0 -10 0 V25" stroke="#3A3D3F" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.5} transform="translate(0.8 0.8)" />
      <Path d="M4 9 V27 a3.5 3.5 0 0 0 7 0 V6 a5 5 0 0 0 -10 0 V25" stroke="#A9AEB0" strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

export function PushPin({ style, tint = color.burgundy }: { style?: StyleProp<ViewStyle>; tint?: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18" style={style} pointerEvents="none">
      <Circle cx={10} cy={10.5} r={6.5} fill="#000" opacity={0.35} />
      <Circle cx={9} cy={9} r={6.5} fill={tint} />
      <Circle cx={7} cy={7} r={2} fill="#fff" opacity={0.35} />
    </Svg>
  );
}

export function Tape({ style, width = 68 }: { style?: StyleProp<ViewStyle>; width?: number }) {
  return <View pointerEvents="none" style={[{ width, height: 18, backgroundColor: 'rgba(226,214,180,0.55)', transform: [{ rotate: '-3deg' }] }, style]} />;
}

const s = StyleSheet.create({
  edge: { position: 'absolute', left: 0 },
  slipShadow: { shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, elevation: 4, borderRadius: 2 },
  slip: { borderRadius: 2, borderWidth: StyleSheet.hairlineWidth },
  slipPad: { paddingHorizontal: space.lg, paddingVertical: space.md + 2 },
  margin: { flexDirection: 'row', alignItems: 'stretch', gap: space.sm },
  // W40-A: at least 74 wide, wider for a long label word (DE "DIENSTGRAD" broke as "DIENSTG/RAD" at large text)
  marginCol: { minWidth: 74, maxWidth: '45%', flexShrink: 0, paddingTop: 2 },
  marginRule: { width: 1, backgroundColor: 'rgba(140,47,51,0.45)' },
  strip: { flexDirection: 'row', borderWidth: 1, borderColor: 'rgba(30,29,27,0.55)' },
  stripCell: { paddingHorizontal: 8, paddingVertical: 6, minWidth: 0 },
  stripRule: { borderLeftWidth: 1, borderLeftColor: 'rgba(30,29,27,0.55)' },
  stripLabel: { fontFamily: font.sansMedium, fontSize: 9, letterSpacing: 1, color: color.stamp, textTransform: 'uppercase' },
  tagBody: { paddingLeft: 24, paddingRight: 10, paddingVertical: 5, minWidth: 64, justifyContent: 'center' },
  tagLabel: { fontFamily: font.serifBold, fontSize: 22, lineHeight: 25, color: material.typed },
  stamp: { borderWidth: 2, borderRadius: 3, alignSelf: 'flex-start', opacity: 0.86 },
  stampInner: { borderWidth: 1, borderRadius: 1 },
  stampText: { fontFamily: font.monoMedium },
  folderShadow: { shadowColor: '#000', shadowRadius: 14, shadowOffset: { width: 0, height: 7 }, elevation: 5 },
  folderTabRow: { flexDirection: 'row', alignItems: 'flex-end', height: 26 },
  folderTab: {
    marginLeft: 12, paddingHorizontal: 12, height: 26, justifyContent: 'center', borderTopLeftRadius: 6, borderTopRightRadius: 6,
    borderWidth: StyleSheet.hairlineWidth, borderBottomWidth: 0, maxWidth: '70%',
  },
  folderTabRight: { marginRight: 10, marginBottom: 4 },
  folderBody: { borderRadius: 4, borderTopLeftRadius: 4, borderWidth: StyleSheet.hairlineWidth, padding: space.md, paddingTop: space.md + 4 },
  folderLip: { position: 'absolute', left: 0, right: 0, top: 6, height: StyleSheet.hairlineWidth, opacity: 0.8 },
  tabsRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 3 },
  tab: { flex: 1, minHeight: touch.min, paddingHorizontal: 6, paddingVertical: 8, alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: 7, borderTopRightRadius: 7 },
  tabOn: { backgroundColor: color.paper, minHeight: touch.min + 4 },
  tabOff: { backgroundColor: '#35332E', borderWidth: StyleSheet.hairlineWidth, borderBottomWidth: 0, borderColor: '#4A463E' },
  tabText: { fontFamily: font.sansMedium, fontSize: 13, textAlign: 'center' },
  tabsPage: { height: 4, backgroundColor: color.paper, borderBottomLeftRadius: 2, borderBottomRightRadius: 2 },
  drawer: {
    flexDirection: 'row', alignItems: 'center', minHeight: 58, paddingHorizontal: space.md, borderRadius: 3, overflow: 'hidden',
    borderWidth: 1, borderColor: '#0E1011', borderTopColor: '#4A5155',
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3,
  },
  drawerOpen: { borderBottomColor: material.brassLo },
  holder: { padding: 3, borderRadius: 2, backgroundColor: material.brass, borderWidth: 1, borderColor: material.brassLo, maxWidth: '72%' },
  holderCard: { backgroundColor: material.index, paddingHorizontal: 10, paddingVertical: 4 },
  // W33-QA: never wider than its row: in a wrapping row a long label (TR, or EN at 1.35x on a 360 pt phone) ran off the card
  // instead of taking its second line
  pbtn: { minHeight: touch.min, maxWidth: '100%', paddingHorizontal: 14, paddingVertical: 6, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: 'rgba(30,29,27,0.8)', borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.18)' },
  pbtnFilled: { backgroundColor: color.burgundy, borderColor: material.pressboardEdge },
  pbtnText: { fontFamily: font.monoMedium, fontSize: 13, lineHeight: 17, letterSpacing: 0.6, color: color.ink, textAlign: 'center' },
  pbtnSub: { fontFamily: font.mono, fontSize: 10.5, color: color.inkDim, marginTop: 1 },
  tray: { backgroundColor: material.felt, borderWidth: 1, borderTopWidth: 0, borderColor: '#0E1011', marginHorizontal: 6, padding: space.md, borderBottomLeftRadius: 3, borderBottomRightRadius: 3 },
});
