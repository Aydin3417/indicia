import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { goHq } from '../state/nav';
import { color, font, material, radius, space, touch, type } from '../theme/tokens';
import { Icon, type IconName } from './Icon';
import { haptic } from '../feel';
import { useT } from '../i18n';
import { Textured } from '../art/components';
import type { TextureName } from '../art';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import { NoteTabs } from './paper';
import { useShellT } from '../i18n/shell';
import { Atmosphere } from './Atmosphere';
import { a11yState } from '../features/a11y/state';

/** W28-S: the shell's tap goes through the one haptic vocabulary (src/feel/index.ts): paper is light. */
export const tap = (kind: 'light' | 'medium' = 'light') => haptic(kind);

export function Screen({ children, scroll = true, padded = true, style, footer, noInset, texture }: {
  children: ReactNode; scroll?: boolean; padded?: boolean; style?: StyleProp<ViewStyle>; footer?: ReactNode; noInset?: boolean;
  /** a painted surface under the page (the desk at headquarters, the charcoal board) */
  texture?: TextureName;
}) {
  const safe = useSafeAreaInsets();
  const inset = noInset ? { top: 0 } : safe;
  const inner = [padded && { paddingHorizontal: space.lg }, { paddingBottom: space.xxxl }, style];
  const rootStyle = [s.screen, { paddingTop: inset.top }];
  // W29-T: a scrolling page makes room for the keyboard. Android draws edge-to-edge (app.json), so the window no longer
  // shrinks for it (adjustResize is a no-op) and a field near the foot (HQ's join code, the room's name, the dossier's
  // name) sat under the keys; the padding lifts the scroll view's bottom and the focused field scrolls into view.
  const body = (
      <KeyboardAvoidingView style={s.column} behavior={scroll && Platform.OS !== 'web' ? 'padding' : undefined} enabled={scroll && Platform.OS !== 'web'}>
        {scroll ? (
          <ScrollView contentContainerStyle={inner} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        ) : (
          <View style={[{ flex: 1 }, padded && { paddingHorizontal: space.lg }, style]}>{children}</View>
        )}
        {/* W26-L: a footer bar clears the home indicator (it used to sit on it on a notched iPhone) */}
        {footer ? <View style={{ paddingBottom: safe.bottom, backgroundColor: color.bg }}>{footer}</View> : null}
      </KeyboardAvoidingView>
  );
  // W26-L: a page on the desk gets the room's light: one warm lamp pool and corners falling to charcoal
  return texture ? <Textured name={texture} style={rootStyle}><Atmosphere />{body}</Textured> : <View style={rootStyle}>{body}</View>;
}

export function TopBar({ title, eyebrow, onBack, right }: { title?: string; eyebrow?: string; onBack?: (() => void) | false; right?: ReactNode }) {
  const t = useT();
  return (
    <View style={s.topbar}>
      {onBack !== false ? (
        <Pressable hitSlop={12} onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))} style={({ pressed }) => [s.topbarBack, pressed && s.topbarBackOn]} accessibilityRole="button" accessibilityLabel={t('common.back')}>
          <Icon name="back" size={22} tint={color.textDim} />
        </Pressable>
      ) : <View style={{ width: 4 }} />}
      <View style={{ flex: 1 }}>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        {title ? <Text style={s.topbarTitle} numberOfLines={1}>{title}</Text> : null}
      </View>
      {right}
    </View>
  );
}

export function Eyebrow({ children, style, tint, numberOfLines }: { children: ReactNode; style?: StyleProp<TextStyle>; tint?: string; numberOfLines?: number }) {
  return <Text style={[type.eyebrow, tint ? { color: tint } : null, style]} numberOfLines={numberOfLines}>{children}</Text>;
}

export function T({ v = 'body', children, style, numberOfLines, selectable }: {
  v?: keyof typeof type; children: ReactNode; style?: StyleProp<TextStyle>; numberOfLines?: number; selectable?: boolean;
}) {
  return <Text style={[type[v], style]} numberOfLines={numberOfLines} selectable={selectable}>{children}</Text>;
}

/**
 * Wave 10: four clear states.
 * - default: primary = burgundy fill, secondary = hairline box, ghost = text only, danger = deep burgundy + border
 * - pressed: a darker fill and a 2 % press-in (never just a faint opacity change)
 * - disabled: neutral grey fill and faint text for every kind, so it can't be mistaken for an enabled burgundy button
 * - loading (`busy`): keeps its colour and label, with a spinner in front; not pressable, announced as busy
 */
export function Button({ label, onPress, kind = 'primary', icon, disabled, busy, style, compact, testID, count }: {
  label: string; onPress: () => void; kind?: 'primary' | 'secondary' | 'ghost' | 'danger'; icon?: IconName;
  disabled?: boolean; busy?: boolean; style?: StyleProp<ViewStyle>; compact?: boolean; testID?: string;
  /** W39-A: a small number on the icon's corner ("4 topics") instead of " · 4" in the label, so a long label
   *  ("Thema ansprechen") keeps both its lines at large text; the screen reader hears it after the label */
  count?: number;
}) {
  const off = !!disabled && !busy;
  const look = off ? BUTTON.disabled : BUTTON[kind];
  return (
    <Pressable
      disabled={disabled || busy}
      onPress={() => { tap(); onPress(); }}
      style={({ pressed }) => [
        s.button, compact && s.buttonCompact,
        { backgroundColor: pressed && !off ? look.pressed : look.bg, borderColor: look.border },
        // W26-L: the filled buttons are lit from above (a lighter top edge) and sit on the desk with a soft shadow
        kind === 'primary' && !off ? (pressed ? s.primaryPressed : s.primaryLift) : null,
        pressed && !off ? s.buttonPressed : null,
        busy ? { opacity: 0.85 } : null,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={count ? `${label} · ${count}` : label}
      {...a11yState({ disabled: !!disabled || !!busy, busy: !!busy })}
      testID={testID}
    >
      {busy ? <ActivityIndicator color={look.fg} size="small" /> : icon ? (
        <View style={count ? { marginRight: 6 } : undefined}>
          <Icon name={icon} size={17} tint={look.fg} />
          {count ? <View style={s.buttonCount} pointerEvents="none"><Text style={s.buttonCountText} maxFontSizeMultiplier={1.15}>{count}</Text></View> : null}
        </View>
      ) : null}
      <Text style={[s.buttonText, { color: look.fg }, compact && { fontSize: 13 }]} numberOfLines={2}>{label}</Text>
    </Pressable>
  );
}

const BUTTON = {
  primary: { bg: color.burgundy, pressed: '#6C2F34', border: color.burgundy, fg: color.text },
  secondary: { bg: 'transparent', pressed: color.elevated, border: color.border, fg: color.text },
  ghost: { bg: 'transparent', pressed: color.surface, border: 'transparent', fg: color.textDim },
  danger: { bg: color.burgundyDeep, pressed: '#2C1618', border: color.burgundy, fg: color.text },
  disabled: { bg: color.surface, pressed: color.surface, border: color.borderSoft, fg: color.textFaint },
} as const;

/** An icon-only control with a 44 pt hit area and a spoken label (e.g. a close "×"). */
export function IconButton({ icon, label, onPress, size = 20, tint = color.textDim, style, disabled }: {
  icon: IconName; label: string; onPress: () => void; size?: number; tint?: string; style?: StyleProp<ViewStyle>; disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={() => { tap(); onPress(); }}
      disabled={disabled}
      style={({ pressed }) => [s.iconBtn, { opacity: disabled ? 0.4 : 1, backgroundColor: pressed ? color.elevated : 'transparent' }, style]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Icon name={icon} size={size} tint={tint} />
    </Pressable>
  );
}

/**
 * An information chip: a short state label with no border box, so it never looks like a button
 * (review E3: "STANDARD ISSUE" read as a disabled button). Optional leading dot in the tint.
 */
export function Chip({ label, tint = color.textDim, dot, style }: { label: string; tint?: string; dot?: boolean; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[s.chip, style]}>
      {dot ? <View style={[s.chipDot, { backgroundColor: tint }]} /> : null}
      <Text style={[s.chipText, { color: tint }]} numberOfLines={1}>{label}</Text>
    </View>
  );
}

/** A helper sentence: sentence case, sans, faint. Use instead of mono caps for anything longer than a short label. */
export function Hint({ children, style, numberOfLines }: { children: ReactNode; style?: StyleProp<TextStyle>; numberOfLines?: number }) {
  return <Text style={[type.hint, style]} numberOfLines={numberOfLines}>{children}</Text>;
}

export function Card({ children, style, onPress, accent }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void; accent?: string }) {
  const body = (
    <View style={[s.card, accent ? { borderLeftColor: accent, borderLeftWidth: 2 } : null, style]}>{children}</View>
  );
  if (!onPress) return body;
  // W26-L: a card presses in (a hair smaller, the edge catching the light) instead of just fading
  return (
    <Pressable onPress={() => { tap(); onPress(); }} style={({ pressed }) => (pressed ? s.cardPressed : null)} accessibilityRole="button">
      {({ pressed }) => <View style={[s.card, accent ? { borderLeftColor: accent, borderLeftWidth: 2 } : null, style, pressed && s.cardOn]}>{children}</View>}
    </Pressable>
  );
}

/**
 * W26-L: an on/off switch drawn in the game's own materials (a dark slot, a paper knob, burgundy when on) instead of
 * the platform Switch, which looked like a system settings screen. Slides in 180 ms; reduce motion: it jumps.
 * Put it in a row that is itself the switch (accessibilityRole="switch"); the knob also takes a direct tap.
 */
/**
 * W39-A: `inRow` when the toggle sits inside a row that is itself the labelled switch (Settings): the knob then stays
 * out of the accessibility tree, so a screen reader meets one "Sound effects, switch, on" instead of that plus a second,
 * unlabelled switch. A finger still flips it.
 */
export function Toggle({ value, onChange, disabled, testID, inRow }: { value: boolean; onChange: (v: boolean) => void; disabled?: boolean; testID?: string; inRow?: boolean }) {
  const reduce = useReducedMotion();
  const k = useSharedValue(value ? 1 : 0);
  useEffect(() => {
    k.value = reduce ? (value ? 1 : 0) : withTiming(value ? 1 : 0, { duration: 180, easing: Easing.out(Easing.cubic) });
  }, [value, reduce, k]);
  const knob = useAnimatedStyle(() => ({ transform: [{ translateX: k.value * 20 }] }));
  const fill = useAnimatedStyle(() => ({ opacity: k.value }));
  return (
    <Pressable
      onPress={() => { if (disabled) return; tap(); onChange(!value); }}
      disabled={disabled}
      hitSlop={8}
      {...(inRow
        ? { accessible: false, focusable: false, importantForAccessibility: 'no-hide-descendants' as const, 'aria-hidden': true }
        : { accessibilityRole: 'switch' as const, ...a11yState({ checked: value, disabled: !!disabled }) })}
      testID={testID}
      style={[s.toggle, disabled && { opacity: 0.45 }]}
    >
      <Animated.View style={[StyleSheet.absoluteFill, s.toggleOn, fill]} />
      <Animated.View style={[s.knob, knob]} />
    </Pressable>
  );
}

export function Tag({ label, tint = color.textDim, filled }: { label: string; tint?: string; filled?: boolean }) {
  return (
    <View style={[s.tag, { borderColor: tint }, filled && { backgroundColor: tint }]}>
      <Text style={[s.tagText, { color: filled ? color.bg : tint }]}>{label}</Text>
    </View>
  );
}

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[s.divider, style]} />;
}

export function Section({ title, children, right, style }: { title: string; children: ReactNode; right?: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ marginTop: space.xl }, style]}>
      <View style={s.sectionHead}>
        <Eyebrow>{title}</Eyebrow>
        {right}
      </View>
      {children}
    </View>
  );
}

/** Off-white document sheet: official paperwork inside the dark workstation. */
export function Paper({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <Textured name="paper" opacity={0.7} style={[s.paper, style]}>{children}</Textured>;
}

export function PaperText({ children, mono, dim, style, selectable }: { children: ReactNode; mono?: boolean; dim?: boolean; style?: StyleProp<TextStyle>; selectable?: boolean }) {
  return (
    <Text selectable={selectable} style={[{ fontFamily: mono ? font.mono : font.sans, fontSize: mono ? 12.5 : 14, lineHeight: mono ? 19 : 21, color: dim ? color.inkDim : color.ink }, style]}>
      {children}
    </Text>
  );
}

export function Stamp({ label, tint = color.stamp, rotate = -6, style }: { label: string; tint?: string; rotate?: number; style?: StyleProp<ViewStyle> }) {
  // W27-A: a rubber stamp has a double rule (src/components/paper.tsx RubberStamp is the same look with more options)
  return (
    <View style={[s.stamp, { borderColor: tint, transform: [{ rotate: `${rotate}deg` }] }, style]}>
      <View style={[s.stampInner, { borderColor: tint }]}>
        <Text style={[s.stampText, { color: tint }]}>{label}</Text>
      </View>
    </View>
  );
}

export function Monogram({ initials, tone, size = 56 }: { initials: string; tone: string; size?: number }) {
  return (
    <View style={[s.mono, { width: size, height: size * 1.22, backgroundColor: tone }]}>
      <View style={[s.monoInner, { borderColor: 'rgba(232,229,222,0.16)' }]}>
        <Text style={{ fontFamily: font.serif, fontSize: size * 0.42, color: 'rgba(232,229,222,0.86)', letterSpacing: 1 }}>{initials}</Text>
      </View>
    </View>
  );
}

/** After this long without an answer a loading screen says the line is slow (W19-R), so a spinner never just sits. */
export const SLOW_MS = 6000;

/** true once `ms` have passed since mount (a slow network gets a sentence, not a silent spinner). */
export function useSlow(ms = SLOW_MS) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setSlow(true), ms);
    return () => clearTimeout(id);
  }, [ms]);
  return slow;
}

/**
 * W27-A: the loading state is a typewriter at work: a slip in the roller, a line of type growing and the carriage
 * running back and forth (UI-thread loop; reduce motion: the slip holds still with its line typed).
 */
export function Loading({ label }: { label?: string }) {
  const t = useT();
  const slow = useSlow();
  return (
    <View style={s.center}>
      <TypewriterSlip />
      <Hint style={{ marginTop: space.lg }}>{label ?? t('common.loading')}</Hint>
      {/* the slow line keeps its place reserved, so nothing jumps when it appears */}
      <Hint style={{ marginTop: space.sm, opacity: slow ? 1 : 0, textAlign: 'center' }}>{t('common.slow')}</Hint>
    </View>
  );
}

export function TypewriterSlip({ width = 132 }: { width?: number }) {
  const reduce = useReducedMotion();
  const k = useSharedValue(reduce ? 1 : 0);
  useEffect(() => {
    if (reduce) { k.value = 1; return; }
    k.value = withRepeat(withSequence(withTiming(1, { duration: 1500, easing: Easing.linear }), withTiming(0, { duration: 260, easing: Easing.out(Easing.cubic) })), -1);
  }, [reduce, k]);
  const line = useAnimatedStyle(() => ({ width: 12 + k.value * (width - 44) }));
  const carriage = useAnimatedStyle(() => ({ transform: [{ translateX: -k.value * (width - 44) }] }));
  return (
    <View style={{ width, alignItems: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={[s.twSlip, { width: width - 24 }]}>
        <View style={s.twRule} />
        <View style={[s.twRule, { marginTop: 9, width: '62%' }]} />
        <Animated.View style={[s.twLine, line]} />
      </View>
      <Animated.View style={[s.twCarriage, { width: width + 24 }, carriage]}>
        <View style={s.twKnob} />
        <View style={s.twBar} />
        <View style={s.twKnob} />
      </Animated.View>
    </View>
  );
}

/**
 * A screen that could not load. `onRetry` may return a promise: the button shows it is working until it settles, so a
 * retry on a dead line never looks like a dead button (W19-R). A network failure gets its own title.
 */
export function ErrorState({ message, onRetry, title, extra, retryLabel, onHome, testID }: {
  message: string; onRetry?: () => unknown; title?: string; extra?: ReactNode;
  /** W29-T: the crash screen says "Open it again" instead of "Try again" */
  retryLabel?: string;
  /** W29-T: what "Back to headquarters" does (the crash boundary also resets itself); default goHq() (src/state/nav.ts) */
  onHome?: () => void;
  testID?: string;
}) {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);
  const retry = async () => {
    if (!onRetry || busy) return;
    setBusy(true);
    try { await onRetry(); } catch { /* the screen shows the new error */ } finally { if (alive.current) setBusy(false); }
  };
  const st = useShellT();
  // W27-A: an index card pulled from the drawer, with an ink blot and a typed NOT ON FILE stamp
  return (
    <View style={s.center} testID={testID}>
      <View style={s.errCard} accessible accessibilityRole="alert" accessibilityLabel={`${title ?? (message === t('common.network') ? t('common.netTitle') : t('common.unavailable'))}. ${message}`}>
        <Svg width={90} height={70} viewBox="0 0 90 70" style={s.errBlot} pointerEvents="none">
          <Path d="M30 12 C44 2 66 8 70 24 C76 40 62 56 44 58 C26 60 10 50 12 34 C13 24 20 18 30 12 Z" fill={material.typed} opacity={0.1} />
          <Circle cx={78} cy={14} r={4} fill={material.typed} opacity={0.1} />
          <Circle cx={8} cy={60} r={2.5} fill={material.typed} opacity={0.12} />
        </Svg>
        <View style={s.errHead}>
          <Text style={s.errMeta}>{st('shell.error.card')}</Text>
          <Stamp label={st('shell.error.stamp')} rotate={-5} />
        </View>
        <View style={s.errRule} />
        <Text style={s.errTitle}>{title ?? (message === t('common.network') ? t('common.netTitle') : t('common.unavailable'))}</Text>
        <Text style={s.errText}>{message}</Text>
      </View>
      {extra}
      {onRetry ? <Button label={retryLabel ?? t('common.retry')} kind="secondary" onPress={retry} busy={busy} style={{ marginTop: space.xl, alignSelf: 'stretch', maxWidth: 320, width: '100%' }} testID="error-retry" /> : null}
      <Button label={t('common.backToHq')} kind="ghost" onPress={onHome ?? goHq} style={{ marginTop: space.sm }} />
    </View>
  );
}

export function KeyValue({ k, v }: { k: string; v: ReactNode }) {
  return (
    <View style={s.kv}>
      <Text style={s.kvKey}>{k}</Text>
      <Text style={s.kvValue}>{v}</Text>
    </View>
  );
}

/** W27-A: the old segmented control is now a row of notebook tabs (src/components/paper.tsx NoteTabs); same props. */
export function Segmented<T extends string>(p: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return <NoteTabs {...p} />;
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  column: { flex: 1, width: '100%', maxWidth: 760, alignSelf: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space.xl, backgroundColor: color.bg },
  topbar: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md, minHeight: 56 },
  topbarBack: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginLeft: -12, marginRight: -6, borderRadius: 22 },
  topbarBackOn: { backgroundColor: color.elevated },
  topbarTitle: { fontFamily: font.serif, fontSize: 19, color: color.text, marginTop: 1 },
  button: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm, minHeight: 48,
    paddingHorizontal: space.lg, borderRadius: radius.md, borderWidth: 1,
  },
  // W40-A: a compact button is still a 44 pt target (was 36: "Search" on the map measured 37 even at large text)
  buttonCompact: { minHeight: 44, paddingHorizontal: space.md },
  buttonText: { fontFamily: font.sansMedium, fontSize: 15, letterSpacing: 0.2, textAlign: 'center', flexShrink: 1 },
  buttonCount: {
    position: 'absolute', top: -7, right: -9, minWidth: 15, height: 15, borderRadius: 8, paddingHorizontal: 3,
    backgroundColor: color.amber, alignItems: 'center', justifyContent: 'center',
  },
  buttonCountText: { fontFamily: font.monoMedium, fontSize: 9.5, lineHeight: 12, color: color.ink },
  buttonPressed: { transform: [{ scale: 0.98 }] },
  primaryLift: {
    borderTopColor: '#A2565C', borderBottomColor: '#6C2F34',
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 3,
  },
  primaryPressed: { borderTopColor: '#5E282C', shadowOpacity: 0, elevation: 0 },
  iconBtn: { minWidth: touch.min, minHeight: touch.min, alignItems: 'center', justifyContent: 'center', borderRadius: touch.min / 2 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 2 },
  chipDot: { width: 6, height: 6, borderRadius: 3 },
  chipText: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase' },
  card: {
    backgroundColor: color.surface, borderColor: color.borderSoft, borderTopColor: '#30363A', borderWidth: 1, borderRadius: radius.md, padding: space.lg,
    shadowColor: '#000', shadowOpacity: 0.32, shadowRadius: 12, shadowOffset: { width: 0, height: 5 }, elevation: 2,
  },
  cardPressed: { transform: [{ scale: 0.985 }] },
  cardOn: { backgroundColor: color.elevated, borderColor: color.border, shadowOpacity: 0.15 },
  toggle: { width: 46, height: 26, borderRadius: 13, backgroundColor: '#0D0F10', borderWidth: 1, borderColor: color.border, justifyContent: 'center', overflow: 'hidden' },
  toggleOn: { backgroundColor: color.burgundy, borderRadius: 13 },
  knob: {
    width: 20, height: 20, borderRadius: 10, marginLeft: 2, backgroundColor: color.paper, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
    shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 2,
  },
  tag: { borderWidth: 1, borderRadius: radius.sm, paddingHorizontal: 6, paddingVertical: 2, alignSelf: 'flex-start' },
  tagText: { fontFamily: font.mono, fontSize: 10, letterSpacing: 1.1, textTransform: 'uppercase' },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: color.border, marginVertical: space.lg },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: space.md },
  paper: {
    backgroundColor: color.paper, borderRadius: radius.sm, padding: space.xl, borderWidth: 1, borderColor: color.paperEdge,
    shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 4,
  },
  stamp: { borderWidth: 2, padding: 2, alignSelf: 'flex-start', borderRadius: 3, opacity: 0.86 },
  stampInner: { borderWidth: 1, borderRadius: 1, paddingHorizontal: 8, paddingVertical: 2 },
  stampText: { fontFamily: font.monoMedium, fontSize: 12, letterSpacing: 2.2 },
  twSlip: { height: 46, backgroundColor: color.paper, borderTopLeftRadius: 2, borderTopRightRadius: 2, paddingTop: 10, paddingHorizontal: 10 },
  twRule: { height: 1, width: '100%', backgroundColor: 'rgba(30,29,27,0.12)' },
  twLine: { position: 'absolute', left: 10, top: 25, height: 3, borderRadius: 1, backgroundColor: material.typed, opacity: 0.7 },
  twCarriage: { flexDirection: 'row', alignItems: 'center', marginTop: -2 },
  twKnob: { width: 12, height: 12, borderRadius: 6, backgroundColor: material.steelHi, borderWidth: 1, borderColor: '#4A5155' },
  twBar: { flex: 1, height: 8, backgroundColor: material.steel, borderTopWidth: 1, borderTopColor: '#4A5155' },
  errCard: {
    width: '100%', maxWidth: 320, backgroundColor: material.index, borderRadius: 2, padding: space.lg, paddingTop: space.md, transform: [{ rotate: '-1.2deg' }],
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 5, overflow: 'hidden',
  },
  errBlot: { position: 'absolute', right: 6, bottom: 4 },
  errHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm },
  errMeta: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 1.2, color: color.inkDim, textTransform: 'uppercase', flexShrink: 1 },
  errRule: { height: 1, backgroundColor: 'rgba(140,47,51,0.4)', marginVertical: space.md },
  errTitle: { fontFamily: font.serifBold, fontSize: 21, lineHeight: 26, color: color.ink },
  errText: { fontFamily: font.mono, fontSize: 12.5, lineHeight: 19, color: material.typed, marginTop: space.sm },
  mono: { borderRadius: radius.sm, padding: 4 },
  monoInner: { flex: 1, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  kv: { flexDirection: 'row', paddingVertical: 6, gap: space.md },
  kvKey: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1, color: color.textFaint, width: 96, textTransform: 'uppercase', paddingTop: 2 },
  kvValue: { flex: 1, fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.text },
  segment: { flexDirection: 'row', borderWidth: 1, borderColor: color.border, borderRadius: radius.md, padding: 3, gap: 3 },
  segmentItem: { flex: 1, minHeight: 40, paddingVertical: 8, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm },
  segmentActive: { backgroundColor: color.elevated },
  segmentText: { fontFamily: font.sansMedium, fontSize: 13, color: color.textFaint },
});
