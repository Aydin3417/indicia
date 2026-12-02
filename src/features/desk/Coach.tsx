// Tutorial coach marks (PLAYTEST_V2 §7.5): one line each for the scene → notebook → present → deduction loop,
// only in the tutorial case, each retired for good by ✕ or as soon as the player has done it.
// Wave 10 (ui.md B1): on the desk tabs the line is no longer a sticky card under the strip. It is a small tooltip that
// points at its target (a button a screen registered as an anchor, or the tab it is about), shows once per tab, and
// leaves by itself after a few seconds. The interview keeps its inline line (CoachMark) inside the transcript.
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut } from 'react-native-reanimated';
import type { InvestigationView } from '../../../shared/api';
import { usePrefs } from '../../state/prefs';
import { useT } from '../../i18n';
import { color, font, radius, space } from '../../theme/tokens';
import { useChrome, type Rect } from './chrome';

export type CoachStep = 'scene' | 'notebook' | 'talk' | 'present' | 'deduction';
export type CoachWhere = 'tabs' | 'interview';
export type DeskTab = 'index' | 'notebook' | 'board' | 'deductions' | 'people';

const ORDER: CoachStep[] = ['scene', 'notebook', 'talk', 'present', 'deduction'];

/** Is this step's lesson still ahead of the player? (true = the coach line is useful now) */
export function coachDue(view: InvestigationView, step: CoachStep): boolean {
  if (!view.case.tutorial || view.phase !== 'investigating') return false;
  switch (step) {
    case 'scene':
      return !view.scenes.some((sc) => sc.zones.some((z) => z.inspected));
    case 'notebook': {
      const fromDocs = view.notebook.facts.some((f) => f.source.type === 'document');
      // assist level (stream G): a document may carry no marks at all; any tappable phrase still teaches the step
      const unread = view.notebook.evidence.some((e) => e.body?.some((line) => line.some((seg) => seg.key && seg.mark !== 'plain' && !seg.collected)));
      return !fromDocs && unread;
    }
    // W17: after the first noted line nothing said "now go and ask someone"; the deduction tip pointed at a question
    // that could not be filed yet. This step sends the player to the people the moment there is a name to ask about.
    case 'talk':
      return view.notebook.facts.some((f) => f.source.type === 'document') && view.suspects.every((x) => x.log.length === 0);
    case 'present': {
      const broke = view.suspects.some((x) => x.log.some((l) => l.outcome === 'break'));
      const onTable = view.suspects.some((x) => x.topics.some((t) => t.claims.some((c) => c.status === 'active')));
      return !broke && onTable;
    }
    case 'deduction':
      // only once a question can actually be filed (`notYet` gone): "fill the blanks" over a question that still
      // waits on a fact was a dead end (W17 newcomer run)
      return view.deductions.some((d) => d.status === 'open' && !d.notYet) && !view.deductions.some((d) => d.status === 'confirmed');
  }
}

const AT: Record<CoachStep, CoachWhere> = { scene: 'tabs', notebook: 'tabs', talk: 'tabs', present: 'interview', deduction: 'tabs' };

/** The step due now at `where` (null when nothing is), and the retire bookkeeping ("shown once"). */
function useCoachStep(view: InvestigationView, where: CoachWhere): CoachStep | null {
  const coached = usePrefs((s) => s.coached);
  const ready = usePrefs((s) => s.ready);
  const mark = usePrefs((s) => s.markCoached);
  const step = ORDER.find((x) => AT[x] === where && !coached.includes(x) && coachDue(view, x)) ?? null;
  // a step that was on screen and is now done retires for good
  const shown = useRef<Set<CoachStep>>(new Set());
  useEffect(() => {
    if (step) shown.current.add(step);
    for (const s of shown.current) if (s !== step && !coachDue(view, s)) mark(s);
  }, [step, view, mark]);
  return ready ? step : null;
}

/** Inline coach line (the interview transcript). */
export function CoachMark({ view, where, style }: { view: InvestigationView; where: CoachWhere; style?: StyleProp<ViewStyle> }) {
  const t = useT();
  const mark = usePrefs((s) => s.markCoached);
  const step = useCoachStep(view, where);
  if (!step) return null;
  return (
    <Animated.View key={step} entering={FadeInDown.duration(260)} exiting={FadeOut.duration(160)} style={[st.wrap, style]} testID={`coach-${step}`}>
      <View style={{ flex: 1 }}>
        <Text style={st.eyebrow}>{t('coach.eyebrow')}</Text>
        <Text style={st.line}>{t(`coach.${step}`)}</Text>
      </View>
      <Pressable onPress={() => mark(step)} style={st.xHit} accessibilityRole="button" accessibilityLabel={t('coach.dismiss')} testID="coach-dismiss">
        <Text style={st.x}>✕</Text>
      </Pressable>
    </Animated.View>
  );
}

// ─────────────────────────────────────────────────────────── desk tabs: the anchored tip

/** Where each step points: an anchor registered by a screen when the player is on that step's own tab, else the tab. */
const HOME: Record<Exclude<CoachStep, 'present'>, { tab: DeskTab; anchor: string }> = {
  scene: { tab: 'index', anchor: 'coach-scene' },
  notebook: { tab: 'notebook', anchor: 'coach-notebook' },
  talk: { tab: 'people', anchor: 'coach-talk' },
  deduction: { tab: 'deductions', anchor: 'coach-deduction' },
};
// W22: the Board tab sits between Notebook and Deductions
const TAB_ORDER: DeskTab[] = ['index', 'notebook', 'board', 'deductions', 'people'];
const SHOW_MS = 9000;
/** steps already shown on a tab in this run of the app ("once per tab") */
const seen = new Set<string>();

/**
 * The desk's coach tip, drawn over the tabs (it takes no layout space). `tab` is the tab in front; `bar` is the tab
 * bar's window rect (to point at a tab).
 */
export function CoachTip({ view, tab, bar }: { view: InvestigationView; tab: DeskTab; bar: Rect | null }) {
  const t = useT();
  const mark = usePrefs((s) => s.markCoached);
  const step = useCoachStep(view, 'tabs') as Exclude<CoachStep, 'present'> | null;
  const anchors = useChrome((s) => s.anchors);
  const collapsed = useChrome((s) => s.collapsed);
  const win = useWindowDimensions();
  const [hidden, setHidden] = useState<string | null>(null);
  const key = step ? `${view.sessionId}:${step}:${tab}` : null;

  // once per tab: the first time a step is due on a tab it shows for a few seconds; tapping it hides it sooner
  const [live, setLive] = useState<string | null>(null);
  useEffect(() => {
    if (!key || seen.has(key)) return;
    seen.add(key);
    setLive(key);
    // W17: a tip that was mounted only for a moment (the desk renders once before the briefing is pushed over it)
    // was never seen; it must not count as shown, or the very first tip of the game never appears
    const at = Date.now();
    return () => { if (Date.now() - at < 1500) seen.delete(key); };
  }, [key]);
  useEffect(() => {
    if (!live) return;
    const h = setTimeout(() => setLive((k) => (k === live ? null : k)), SHOW_MS);
    return () => clearTimeout(h);
  }, [live]);
  if (!step || !key || live !== key || hidden === key) return null;

  const home = HOME[step];
  const onHome = tab === home.tab;
  let target: Rect | undefined;
  if (onHome) {
    const a = anchors[home.anchor];
    // an anchor scrolled out of view (or under the strip) is no target: the tip then sits under the strip
    if (a && a.y > 60 && a.y + a.h < (bar?.y ?? win.height) - 8) target = a;
  } else if (bar) {
    const w = Math.min(bar.w, 760);
    const left = bar.x + (bar.w - w) / 2;
    const i = TAB_ORDER.indexOf(home.tab);
    const n = TAB_ORDER.length;
    target = { x: left + (w / n) * i, y: bar.y, w: w / n, h: bar.h };
  }

  const W = Math.min(300, win.width - 24);
  const cx = target ? target.x + target.w / 2 : win.width / 2;
  const left = Math.max(12, Math.min(win.width - W - 12, cx - W / 2));
  const below = !!target && target.y + target.h / 2 < win.height / 2;
  const arrowX = Math.max(14, Math.min(W - 14, cx - left));
  // no target on screen: just above the tab bar, where it covers the least of what the tab is for
  const pos = !target
    ? (bar ? { bottom: win.height - bar.y + 8 } : { top: collapsed ? 64 : 76 })
    : below ? { top: target.y + target.h + 8 } : { bottom: win.height - target.y + 8 };

  return (
    <Animated.View
      key={key}
      entering={FadeIn.duration(220)}
      exiting={FadeOut.duration(160)}
      style={[st.tip, { width: W, left }, pos]}
      testID={`coach-${step}`}
      accessibilityRole="alert"
    >
      {target ? <View style={[st.arrow, below ? st.arrowUp : st.arrowDown, { left: arrowX - 7 }]} /> : null}
      <Pressable onPress={() => setHidden(key)} style={{ flex: 1 }} accessibilityRole="button" accessibilityHint={t('w10.coach.hide')}>
        <Text style={st.eyebrow}>{t('coach.eyebrow')}</Text>
        <Text style={st.tipLine}>{t(`coach.${step}`)}</Text>
      </Pressable>
      <Pressable onPress={() => mark(step)} style={st.xHit} accessibilityRole="button" accessibilityLabel={t('coach.dismiss')} testID="coach-dismiss">
        <Text style={st.x}>✕</Text>
      </Pressable>
    </Animated.View>
  );
}

const st = StyleSheet.create({
  wrap: {
    flexDirection: 'row', alignItems: 'flex-start', gap: space.sm, backgroundColor: color.elevated, borderLeftWidth: 3,
    borderLeftColor: color.amber, borderRadius: radius.md, paddingLeft: space.md, paddingVertical: space.sm,
  },
  eyebrow: { fontFamily: font.mono, fontSize: 10, letterSpacing: 1.3, color: color.amber, textTransform: 'uppercase' },
  line: { fontFamily: font.sans, fontSize: 14, lineHeight: 19, color: color.text, marginTop: 2 },
  // 44 × 44 hit box (ui.md E6)
  xHit: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginTop: -10, marginBottom: -10 },
  x: { fontFamily: font.sans, fontSize: 15, color: color.textDim },
  tip: {
    position: 'absolute', zIndex: 30, flexDirection: 'row', alignItems: 'flex-start', backgroundColor: color.elevated,
    borderWidth: 1, borderColor: color.amber, borderRadius: radius.lg, paddingLeft: space.md, paddingVertical: space.sm + 2,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 8,
  },
  tipLine: { fontFamily: font.sans, fontSize: 13.5, lineHeight: 18, color: color.text, marginTop: 2 },
  arrow: { position: 'absolute', width: 14, height: 14, backgroundColor: color.elevated, borderColor: color.amber, transform: [{ rotate: '45deg' }] },
  arrowUp: { top: -8, borderLeftWidth: 1, borderTopWidth: 1 },
  arrowDown: { bottom: -8, borderRightWidth: 1, borderBottomWidth: 1 },
});
