// The deduction book (PLAN §3.5): open questions with typed blanks, filled from chips; a timeline variant;
// confirmed deductions stay readable as the case's reasoning so far.
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import type { DeductionBlankView, DeductionView, InvestigationView, V2Event } from '../../../shared/api';
import { color, font, radius, space } from '../../theme/tokens';
import { Textured } from '../../art/components';
import { Thump } from '../../feel/juice';
import { Eyebrow, LandingStamp, LangRoot, MoreText, Rise, duration, feel, fmt, useShake, type AnyChip } from './kit';
import { chipIndex, chipsForBlank, flowUnits, labelFor, sentence, tokenize } from './chips';
import { Timeline } from './Timeline';
import { useCoachAnchor, useCollapseOnScroll } from '../desk/chrome';
import { Mark, useScrollToMarked } from '../desk/Marked';
import type { DeepLink } from '../desk/deepLink';
import { draftKey, hydrateSessionMemory, useSessionMemory, type Draft } from '../../state/session';
import { failureText, isOk, type Act, type DeductionBookProps, type Translate } from './types';
import { nothingElseOpen } from '../ftue/ftue';
import { BrassCounter, HandCard, HandTab, InkLink, QuestionCard } from './Paperwork';
import { HoldStamp } from './HoldStamp';
import { MarginTick } from '../notebook/Paper';
import { useReduceMotion } from '../../feel/juice';
import { pinFirst, usePinList, usedItems } from '../../state/notes';

/**
 * W37-A0 (A5, D2): partial confirmation. The contract stub put `holds` / `nextMissCost` on FinaleRoundView instead of
 * DeductionView, so they are read here through this local extension; absent until the engine (package A) sends them.
 */
// W41-C1 (P2#2): `unit: 'card'` = a timeline's partial feedback (engine W41-E): cards in their right place
type Holds = { right: number; of: number; unit?: 'card' };
type DeductionExtra = { holds?: Holds; nextMissCost?: number };
const extra = (d: DeductionView | undefined): DeductionExtra => (d ?? {}) as DeductionExtra;

type ViewRef = ComponentRef<typeof View>;

/** W41-C1: a night world fact (mirrors C2's isWorldFact; switch to it once both are merged) */
const isWorld = (c: { id: string; world?: boolean }) => c.world ?? /^f-w-/.test(c.id);

type Outcome =
  | { kind: 'confirmed'; message?: string; unlocked: NonNullable<V2Event['unlocked']>; newDeductions: string[] }
  | { kind: 'wrong'; message?: string; cost: number; timeline?: boolean; nudge?: string; holds?: Holds; next?: number }
  | { kind: 'error'; message: string };

export function DeductionBook({ view, act, t, initialDeductionId, onEvent, focus }: DeductionBookProps) {
  const [openId, setOpenId] = useState<string | null>(initialDeductionId ?? null);
  // W24: sent here from the board — back to the book, scrolled to that question, which is marked
  const [marked, setMarked] = useState<DeepLink | undefined>(undefined);
  useEffect(() => {
    if (!focus || !view.deductions.some((d) => d.id === focus.id)) return;
    setOpenId(null);
    setMarked(focus);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus]);
  // questions announced by the last action (they also carry isNew in the view)
  const [announced, setAnnounced] = useState<string[]>([]);
  const open = openId ? view.deductions.find((d) => d.id === openId) : undefined;
  // wave 8: a question that is already confirmed is a result page, not a place to come back to — leaving the tab
  // with one open returns to the book, so the next visit (often the next morning) starts at the open questions
  const openConfirmed = useRef(false);
  openConfirmed.current = open?.status === 'confirmed';
  useFocusEffect(useCallback(() => () => { if (openConfirmed.current) setOpenId(null); }, []));

  const run: Act = async (path, body) => {
    const r = await act(path, body);
    if (isOk(r)) {
      onEvent?.(r.event);
      if (r.event.newDeductions?.length) setAnnounced(r.event.newDeductions);
    }
    return r;
  };

  return (
    <LangRoot lang={view.locale}>
      {/* the charcoal board the reasoning is pinned to (ART_BIBLE §7, deduction) */}
      <Textured name="charcoal" style={{ flex: 1 }} opacity={0.9}>
        {open
          ? <Question key={open.id} view={view} d={open} act={run} t={t} onBack={() => setOpenId(null)} onOpen={setOpenId} />
          : <Book view={view} t={t} announced={announced} marked={marked} onOpen={(id) => { setAnnounced([]); setMarked(undefined); setOpenId(id); }} />}
      </Textured>
    </LangRoot>
  );
}

// ─────────────────────────────────────────────────────────── the book

function Book({ view, t, announced, marked, onOpen }: {
  view: InvestigationView; t: Translate; announced: string[]; marked?: DeepLink; onOpen: (id: string) => void;
}) {
  const index = useMemo(() => chipIndex(view), [view]);
  const openQs = view.deductions.filter((d) => d.status === 'open');
  const done = view.deductions.filter((d) => d.status === 'confirmed');
  const fresh = view.deductions.filter((d) => d.status === 'open' && (d.isNew || announced.includes(d.id)));
  const canFile = view.phase === 'investigating';
  const late = view.phase === 'awaiting_finale';
  // wave 10: scrolling folds the desk strip; the tutorial tip points at the first open question
  const onScroll = useCollapseOnScroll();
  const firstRef = useRef<ComponentRef<typeof View>>(null);
  useCoachAnchor('coach-deduction', firstRef, openQs.length > 0);
  const { scroll, content, register } = useScrollToMarked(marked, true);
  const isMarked = (id: string) => marked?.id === id;

  return (
    <ScrollView ref={scroll} contentContainerStyle={s.page} showsVerticalScrollIndicator={false} onScroll={onScroll} scrollEventThrottle={32}>
    <View ref={content} collapsable={false}>
      <Eyebrow>{t('deduction.eyebrow')}</Eyebrow>
      <Text style={s.h1}>{t('deduction.title')}</Text>
      <Text style={s.sub}>{fmt(t('deduction.counts'), { open: openQs.length, done: done.length, total: view.deductionsTotal })}</Text>
      {view.proofStar ? (
        <BrassCounter
          testID="deduction-proof-line"
          done={view.proofStar.deductionsConfirmed}
          need={view.proofStar.deductionsNeeded}
          won={view.proofStar.deductionsConfirmed >= view.proofStar.deductionsNeeded}
          caption={fmt(t(view.proofStar.deductionsConfirmed >= view.proofStar.deductionsNeeded ? 'deduction.plateWon' : view.proofStar.deductionsTotal === 1 ? 'deduction.plateOne' : 'deduction.plate'), { total: view.proofStar.deductionsTotal })}
        />
      ) : null}

      {fresh.length ? (
        <Rise style={s.announce}>
          {/* the titles are on the question cards right below (ui.md B4: said once, not twice) */}
          {/* W41-C1 (P1#11): a "+", not a tick: a question that opened is not one that is confirmed */}
          <Text style={[s.announceText, { color: color.amber }]}>+</Text>
          <Text style={s.announceText}>{fresh.length === 1 ? t('deduction.newOne') : fmt(t('deduction.newMany'), { n: fresh.length })}</Text>
        </Rise>
      ) : null}

      {late ? <Text style={[s.sub, { marginTop: space.md, color: color.amber }]}>{t('deduction.latePhase')}</Text> : !canFile ? <Text style={[s.sub, { marginTop: space.md }]}>{t('deduction.closedPhase')}</Text> : null}

      <View style={{ marginTop: space.xl, gap: space.sm }}>
        <Eyebrow>{t('deduction.openHeading')}</Eyebrow>
        {openQs.length === 0 ? <Text style={s.empty}>{t('deduction.noneOpen')}</Text> : null}
        {openQs.map((d, i) => (
          <Rise key={d.id} delay={i * 40}>
            <View ref={(r) => { if (i === 0) firstRef.current = r; register(d.id)(r); }} collapsable={false}>
            <Mark on={isMarked(d.id)} n={marked?.n} radius={radius.md + 3}>
            <Pressable
              onPress={() => { feel('light'); onOpen(d.id); }}
              accessibilityRole="button"
              accessibilityLabel={d.title}
              accessibilityHint={sentence(view, d, '…', index)}
              style={({ pressed }) => [{ transform: [{ translateY: pressed ? 1 : 0 }, { scale: pressed ? 0.99 : 1 }] }]}
            >
              <QuestionCard
                view={view}
                d={d}
                index={index}
                tilt={i % 2 ? 0.45 : -0.35}
                typeLabel={(b) => b.label || t(`deduction.type.${b.type}`)}
                title={d.title}
                fresh={d.isNew || announced.includes(d.id)}
                freshMark={<View accessibilityLabel={t('deduction.new')}><MarginTick size={14} /></View>}
                meta={d.kind === 'timeline' ? fmt(t('deduction.cards'), { n: d.cards?.length ?? 0 }) : fmt(t((d.blanks?.length ?? 0) === 1 ? 'deduction.blank1' : 'deduction.blanks'), { n: d.blanks?.length ?? 0 })}
                attempts={d.attempts ? [
                  fmt(t(d.attempts === 1 ? 'deduction.attempt' : 'deduction.attempts'), { n: d.attempts }),
                  // W37-D2: the last filing's partial confirmation, so the card says how close it was
                  ...(extra(d).holds ? [fmt(t(extra(d).holds!.unit === 'card' ? 'deduction.heldLastCards' : 'deduction.heldLast'), extra(d).holds!)] : []),
                ].join(' · ') : undefined}
                // wave 7 (CONTRACT_V2 §16): the notebook cannot complete this yet — a muted "not yet", filing stays open
                notYet={d.notYet ? <Text style={s.notYetPaper} testID={`not-yet-${d.id}`}>{d.notYet}</Text> : null}
                nudge={d.nudge}
              />
            </Pressable>
            </Mark>
            </View>
          </Rise>
        ))}
        <View style={s.locked}>
          <Text style={s.lockGlyph}>⌁</Text>
          <Text style={s.lockText}>{t('deduction.lockedHint')}</Text>
        </View>
      </View>

      {done.length ? (
        <View style={{ marginTop: space.xxl }}>
          <Eyebrow>{t('deduction.reasoning')}</Eyebrow>
          <Textured name="paper" opacity={0.7} style={s.reasoning}>
            {done.map((d, i) => (
              <View key={d.id} ref={register(d.id)} collapsable={false}>
              <Mark on={isMarked(d.id)} n={marked?.n} radius={4}>
              <Pressable onPress={() => onOpen(d.id)} accessibilityRole="button" style={[s.reasonRow, i > 0 && s.reasonRule]}>
                <Text style={s.reasonNum}>{String(i + 1).padStart(2, '0')}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={s.reasonTitle}>{d.title}</Text>
                  <ConfirmedSentence view={view} d={d} index={index} />
                  {d.confirmText ? <Text style={s.reasonNote}>{d.confirmText}</Text> : null}
                </View>
              </Pressable>
              </Mark>
              </View>
            ))}
          </Textured>
        </View>
      ) : null}
    </View>
    </ScrollView>
  );
}

function ConfirmedSentence({ view, d, index }: { view: InvestigationView; d: DeductionView; index: Map<string, AnyChip> }) {
  if (d.kind === 'timeline') return <ProvenTimeline d={d} />;
  // W28-X: a filed finding is a whole sentence ("…no old layers."); before a "." or "," in the prompt its own stop is dropped ("layers.," read wrong)
  const tokens = tokenize(d.prompt, d.blanks);
  const fill = (tk: (typeof tokens)[number]) => {
    if (tk.kind !== 'blank') return '';
    const b = d.blanks!.find((x) => x.id === tk.id)!;
    return b.filled ? labelFor(view, b, b.filled, index) : '—';
  };
  return (
    <Text style={s.paperLine}>
      {tokens.map((tk, i) => {
        if (tk.kind === 'text') return <Text key={i}>{tk.text}</Text>;
        const next = tokens[i + 1];
        const text = next?.kind === 'text' && /^[.,;:]/.test(next.text) ? fill(tk).replace(/\.\s*$/, '') : fill(tk);
        return <Text key={i} style={s.paperFill}>{text}</Text>;
      })}
    </Text>
  );
}

/** A confirmed timeline: the proven order (server sends it once confirmed), the card set aside struck through. */
function ProvenTimeline({ d }: { d: DeductionView }) {
  const cards = d.cards ?? [];
  return (
    <View style={{ gap: 2 }}>
      {cards.map((c, i) => {
        const aside = c.id === d.setAside;
        return (
          <Text key={c.id} style={[s.paperLine, aside && { textDecorationLine: 'line-through', opacity: 0.6 }]}>
            {aside ? '✕ ' : `${i + 1}. `}{c.time ? `${c.time} · ` : ''}{c.text}
          </Text>
        );
      })}
    </View>
  );
}

// ─────────────────────────────────────────────────────────── one question

function Question({ view, d, act, t, onBack, onOpen }: {
  view: InvestigationView; d: DeductionView; act: Act; t: Translate; onBack: () => void; onOpen: (id: string) => void;
}) {
  const index = useMemo(() => chipIndex(view), [view]);
  const blanks = d.blanks ?? [];
  const [fills, setFills] = useState<Record<string, string>>({});
  const [active, setActive] = useState<string | undefined>(blanks[0]?.id);
  // the server sends the cards in a stable shuffle (never the solution order), so they start as given
  const [order, setOrder] = useState<string[]>(() => (d.cards ?? []).map((c) => c.id));
  const [outlier, setOutlier] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  // wave 8: the arrangement the server just refused — filing it again unchanged would only cost another 30 min
  const [refused, setRefused] = useState<string | null>(null);
  const [personFilter, setPersonFilter] = useState<string | null>(null);
  // W15-U: once every blank is filled the editor steps back (no tray, no active blank) until the player taps a
  // blank again to change it
  const [reopened, setReopened] = useState(false);
  const { style: shakeStyle, shake } = useShake();
  const slotRefs = useRef<Record<string, ViewRef | null>>({});
  const [hoverSlot, setHoverSlot] = useState<string | null>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  // an unfiled arrangement survives leaving the question and reloading the page (PLAYTEST_V4 §2.4): kept on the
  // device per session and question, restored once storage answers unless the player already moved something
  const touched = useRef(false);
  const memReady = useSessionMemory((m) => m.ready);
  useEffect(() => { void hydrateSessionMemory(); }, []);
  useEffect(() => {
    if (!memReady || touched.current || d.status === 'confirmed') return;
    const draft = useSessionMemory.getState().drafts[draftKey(view.sessionId, d.id)];
    if (!draft) return;
    if (d.kind === 'timeline') {
      const ids = new Set((d.cards ?? []).map((c) => c.id));
      const out = d.hasOutlier && draft.outlier && ids.has(draft.outlier) ? draft.outlier : null;
      const o = (draft.order ?? []).filter((id) => ids.has(id) && id !== out);
      // only a full, clean arrangement of today's cards is restored; anything else starts as given
      if (new Set(o).size === o.length && o.length + (out ? 1 : 0) === ids.size) { setOrder(o); setOutlier(out); }
    } else if (draft.fills) {
      const known = new Set(blanks.map((b) => b.id));
      const f = Object.fromEntries(Object.entries(draft.fills).filter(([k, v]) => known.has(k) && typeof v === 'string' && v));
      if (Object.keys(f).length) {
        setFills(f);
        setActive(blanks.find((b) => !f[b.id])?.id ?? blanks[0]?.id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memReady, d.id]);
  const remember = (next: Omit<Draft, 'at'>) => {
    touched.current = true;
    useSessionMemory.getState().saveDraft(view.sessionId, d.id, next);
  };
  useEffect(() => {
    if (d.status === 'confirmed') useSessionMemory.getState().clearDraft(view.sessionId, d.id);
  }, [d.status, d.id, view.sessionId]);

  // the verdict sits below the sentence or the cards: bring it into view. W24-P: for every kind, not only the
  // timeline; at 375 pt a fill-in's stamp landed at the fold with its unlocks and "Back to the case" under the tabs
  useEffect(() => {
    if (!outcome || outcome.kind === 'error') return;
    const id = setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 60);
    return () => clearTimeout(id);
  }, [outcome]);

  const confirmed = d.status === 'confirmed';
  // filing stays open after the last day (no time left to charge; the server caps wrong tries per question)
  const late = view.phase === 'awaiting_finale';
  // wave 6: with less time left today than a miss costs, the server caps misses too (d.triesLeft while investigating)
  const short = !late && d.triesLeft !== undefined;
  const canFile = (view.phase === 'investigating' && (!short || (d.triesLeft ?? 0) > 0)) || (late && (d.triesLeft ?? 0) > 0);
  const triesLine = fmt(t(short ? 'deduction.shortTries' : 'deduction.lateTries'), { n: d.triesLeft ?? 0 });
  // W37-D2: the engine says what the next miss of this question costs (the first one is cheaper); else the flat rate
  const wrongCost = late ? 0 : Math.min(extra(d).nextMissCost ?? view.clock.costs.wrongDeduction, view.clock.remainingToday);
  const complete = d.kind === 'timeline'
    ? order.length > 0 && (!d.hasOutlier || !!outlier)
    : blanks.every((b) => !!fills[b.id]);

  const attempt = d.kind === 'timeline'
    ? JSON.stringify({ order, outlier: d.hasOutlier ? outlier : null })
    : JSON.stringify(blanks.map((b) => fills[b.id] ?? null));
  const sameAsRefused = complete && refused === attempt;
  // a fill-in with every blank filled and no blank reopened: the sentence and the file button are all that is left
  const settled = d.kind !== 'timeline' && complete && !reopened;

  const place = (blankId: string, value: string) => {
    setOutcome(null);
    const next = { ...fills, [blankId]: value };
    setFills(next);
    remember({ fills: next });
    feel('light');
    const nextEmpty = blanks.find((b) => !next[b.id]);
    setActive(nextEmpty?.id ?? blankId);
    setReopened(false);
  };
  const clear = (blankId: string) => {
    setOutcome(null);
    const { [blankId]: _drop, ...rest } = fills;
    setFills(rest);
    remember({ fills: rest });
    setActive(blankId);
    setReopened(false);
  };

  // W27-C: the moment the stamp comes down, the filled blanks light up one by one (the reasoning read back once)
  // while the desk answers; on a phone that is the wait for the server, so the verdict lands right after
  const [readBack, setReadBack] = useState(0);
  const file = async () => {
    setBusy(true);
    if (d.kind !== 'timeline') setReadBack(Date.now());
    const body = d.kind === 'timeline'
      ? { deductionId: d.id, order, ...(d.hasOutlier ? { outlier } : {}) }
      : { deductionId: d.id, fills };
    const r = await act('/deduce', body);
    setBusy(false);
    if (!isOk(r)) {
      const msg = failureText(r);
      if (msg) setOutcome({ kind: 'error', message: msg });
      return;
    }
    const e = r.event;
    if (e.outcome === 'confirmed') {
      // W18-J: the heavy haptic belongs to the stamp's impact frame (OutcomePanel), not to the server's reply
      setOutcome({ kind: 'confirmed', message: e.message, unlocked: e.unlocked ?? [], newDeductions: e.newDeductions ?? [] });
    } else {
      feel('warning');
      shake();
      // W17: when the server names the blank (the nudge), say that one thing instead of "look at each blank"
      const after = r.view?.deductions.find((x) => x.id === d.id);
      const nudge = after?.nudge;
      // W37-D2: "2 of 4 hold" (from the event, else the refreshed question) and what the next miss will cost
      const holds = e.holds ?? extra(after).holds;
      const next = view.phase === 'awaiting_finale' ? undefined : extra(after).nextMissCost;
      setOutcome({ kind: 'wrong', message: nudge || holds ? t('deduction.wrong') : e.message, cost: e.cost, timeline: d.kind === 'timeline', nudge, holds, next });
      setRefused(attempt);
    }
  };

  // drag a chip onto a slot: measure slots in window coordinates and hit-test the drop point
  const measureSlots = () => new Promise<Record<string, { x: number; y: number; w: number; h: number }>>((resolve) => {
    const ids = Object.keys(slotRefs.current);
    const out: Record<string, { x: number; y: number; w: number; h: number }> = {};
    let left = ids.length;
    if (!left) resolve(out);
    for (const id of ids) {
      const node = slotRefs.current[id];
      if (!node) { if (--left === 0) resolve(out); continue; }
      node.measureInWindow((x: number, y: number, w: number, h: number) => { out[id] = { x, y, w, h }; if (--left === 0) resolve(out); });
    }
  });
  const rects = useRef<Record<string, { x: number; y: number; w: number; h: number }>>({});
  const hit = (ax: number, ay: number, type: string) => {
    for (const b of blanks) {
      const r = rects.current[b.id];
      if (r && b.type === type && ax >= r.x - 12 && ax <= r.x + r.w + 12 && ay >= r.y - 12 && ay <= r.y + r.h + 12) return b.id;
    }
    return null;
  };

  const activeBlank = blanks.find((b) => b.id === active);
  const people = view.chips.people;
  const aboutOf = useMemo(() => new Map(view.notebook.facts.map((f) => [f.id, f.about] as const)), [view.notebook.facts]);
  let tray: AnyChip[] = activeBlank ? chipsForBlank(view, activeBlank, d.id) : [];
  if (activeBlank?.type === 'fact' && personFilter) tray = tray.filter((c) => aboutOf.get(c.id)?.includes(personFilter));
  const used = new Set(Object.values(fills));
  // W37-D1: the player's pinned findings lead the hand; what already proved a question or broke a claim is marked spent
  const pinList = usePinList(view.sessionId);
  const spent = useMemo(() => usedItems(view), [view]);
  const pinnable = activeBlank?.type === 'fact' || activeBlank?.type === 'evidence';
  // W41-C1: night "world facts" (what the town heard) go to the foot of the hand, after the case's own findings
  // (C2's isWorldFact in notebook/used.ts: a `world` flag, else an id starting "f-w-")
  if (activeBlank?.type === 'fact') tray = [...tray.filter((c) => !isWorld(c)), ...tray.filter(isWorld)];
  if (pinnable) tray = pinFirst(tray, (c) => c.id, pinList);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView ref={scrollRef} contentContainerStyle={[s.page, { paddingBottom: 200 }]} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <Pressable onPress={onBack} hitSlop={10} accessibilityRole="button" style={s.back}>
          <Text style={s.backText}>‹ {t('deduction.backToBook')}</Text>
        </Pressable>
        <Eyebrow>{d.kind === 'timeline' ? t('deduction.kindTimeline') : t('deduction.kindFill')}</Eyebrow>
        <Text style={s.h1}>{d.title}</Text>
        {d.nudge && !confirmed && !outcome ? <Text style={[s.nudge, { marginTop: space.sm }]}>{fmt(t('deduction.nudge'), { text: d.nudge })}</Text> : null}
        {late && !confirmed ? <Text style={[s.nudge, { marginTop: space.sm }]}>{fmt(t('deduction.lateTries'), { n: d.triesLeft ?? 0 })}</Text> : null}

        {d.kind === 'timeline' ? (
          <>
            <Text style={s.instruction}>{d.prompt}</Text>
            {confirmed && !outcome ? (
              <View style={[s.paper, { marginTop: space.lg }]}>
                <LandingStamp label={t('deduction.stampConfirmed')} size="md" still />
                <View style={{ marginTop: space.md }}><ProvenTimeline d={d} /></View>
                {d.confirmText ? <Text style={[s.paperLine, { marginTop: space.md }]}>{d.confirmText}</Text> : null}
              </View>
            ) : (
              <Animated.View style={shakeStyle}>
                <Timeline
                  cards={d.cards ?? []}
                  order={order}
                  outlier={outlier}
                  hasOutlier={!!d.hasOutlier}
                  locked={confirmed || busy}
                  t={t}
                  onChange={(o, out) => { setOutcome(null); setOrder(o); setOutlier(out); remember({ order: o, outlier: out }); }}
                />
              </Animated.View>
            )}
            {outcome ? <OutcomePanel view={view} id={d.id} outcome={outcome} t={t} onOpen={onOpen} onBack={onBack} /> : null}
          </>
        ) : (
          <>
            <Animated.View style={[s.paper, { marginTop: space.lg }, shakeStyle]}>
              <View style={s.flow}>
                {flowUnits(tokenize(d.prompt, blanks)).map((u, i) => {
                  if (u.kind === 'word') return <Text key={`w${i}`} style={s.word}>{u.text}</Text>;
                  const b = blanks.find((x) => x.id === u.id)!;
                  const value = confirmed ? b.filled : fills[b.id];
                  const slot = (
                    <Slot
                      key={b.id}
                      refFn={(n) => { slotRefs.current[b.id] = n; }}
                      blank={b}
                      label={value ? labelFor(view, b, value, index) : undefined}
                      typeLabel={b.label || t(`deduction.type.${b.type}`)}
                      active={!confirmed && !settled && active === b.id}
                      hover={hoverSlot === b.id}
                      locked={confirmed}
                      glow={readBack ? { at: blanks.indexOf(b) * GLOW_STEP, key: readBack } : undefined}
                      onPress={() => { if (confirmed) return; setActive(b.id); setReopened(true); feel('light'); }}
                      onClear={() => clear(b.id)}
                      clearLabel={t('deduction.clear')}
                    />
                  );
                  if (!u.before && !u.after) return slot;
                  // punctuation glued to the chip: one unit, no column gap ("çekti." not "çekti .")
                  return (
                    <View key={b.id} style={s.glued}>
                      {u.before ? <Text style={s.word}>{u.before}</Text> : null}
                      {slot}
                      {u.after ? <Text style={s.word}>{u.after}</Text> : null}
                    </View>
                  );
                })}
              </View>
              {confirmed && !outcome ? (
                <View style={{ marginTop: space.lg }}>
                  <LandingStamp label={t('deduction.stampConfirmed')} size="md" still />
                  {d.confirmText ? <Text style={[s.paperLine, { marginTop: space.md }]}>{d.confirmText}</Text> : null}
                </View>
              ) : null}
            </Animated.View>
            {!confirmed && d.notYet && !outcome ? <Text style={[s.notYet, { marginTop: space.md }]} testID="question-not-yet">{d.notYet}</Text> : null}
            {outcome ? <OutcomePanel view={view} id={d.id} outcome={outcome} t={t} onOpen={onOpen} onBack={onBack} /> : null}

            {!confirmed && settled && !outcome ? (
              // W27-C: every blank is filled: the cards that went in lie on the table under the sheet; tap one to
              // take it back and choose again
              <View style={{ marginTop: space.lg }}>
                <Text style={[s.trayHint, { textAlign: 'center' }]} testID="question-ready">{t('deduction.readyToFile')}</Text>
                <View style={s.table}>
                  {blanks.map((b, i) => {
                    const v = fills[b.id];
                    if (!v) return null;
                    const chip: AnyChip = index.get(v) ?? { type: b.type, id: v, label: labelFor(view, b, v, index) };
                    const what = b.label || t(`deduction.type.${b.type}`);
                    const wide = b.type === 'fact' || b.type === 'evidence';
                    return (
                      <Pressable
                        key={b.id}
                        onPress={() => { setActive(b.id); setReopened(true); feel('light'); }}
                        accessibilityRole="button"
                        accessibilityLabel={`${what}: ${chip.label}`}
                        accessibilityHint={t('deduction.tableHint')}
                        style={wide ? s.tableWide : s.tableSmall}
                      >
                        <Text style={s.tableKey}>{what}</Text>
                        <HandCard chip={chip} n={i} compact={!wide} />
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            ) : null}
            {!confirmed && activeBlank && !settled ? (
              // W27-C: the candidates as a hand of index cards on the table under the sheet
              <View style={{ marginTop: space.xl }}>
                <Text style={s.handHead}>{fmt(t('deduction.trayFor'), { what: activeBlank.label || t(`deduction.type.${activeBlank.type}`) })}</Text>
                <Text style={s.trayHint}>{Platform.OS === 'web' ? t('deduction.trayHintWeb') : t('deduction.trayHint')}</Text>
                {activeBlank.type === 'fact' ? (
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filterRow}>
                    <HandTab label={t('deduction.filterAll')} on={!personFilter} onPress={() => setPersonFilter(null)} />
                    {people.filter((p) => view.notebook.facts.some((f) => f.about.includes(p.id))).map((p) => (
                      <HandTab key={p.id} label={p.label.split(' ')[0]} on={personFilter === p.id} onPress={() => setPersonFilter(personFilter === p.id ? null : p.id)} />
                    ))}
                  </ScrollView>
                ) : null}
                <View style={[s.tray, activeBlank.type === 'time' || activeBlank.type === 'person' || activeBlank.type === 'choice' ? s.trayWrap : null]}>
                  {tray.length === 0 ? <Text style={s.empty}>{t('deduction.trayEmpty')}</Text> : null}
                  {tray.map((c, i) => (
                    <DragChip
                      key={c.id}
                      chip={c}
                      n={i}
                      used={used.has(c.id)}
                      pinned={pinnable && pinList.includes(c.id)}
                      spent={pinnable && spent.has(c.id) ? t('deduction.spent') : undefined}
                      compact={activeBlank.type === 'time' || activeBlank.type === 'person' || activeBlank.type === 'choice'}
                      onTap={() => place(activeBlank.id, c.id)}
                      onStart={async () => { rects.current = await measureSlots(); }}
                      onMove={(x, y) => setHoverSlot(hit(x, y, c.type))}
                      onDrop={async (x, y) => {
                        setHoverSlot(null);
                        rects.current = await measureSlots();
                        const target = hit(x, y, c.type);
                        if (target) place(target, c.id);
                      }}
                    />
                  ))}
                </View>
              </View>
            ) : null}
          </>
        )}

      </ScrollView>

      {!confirmed && canFile ? (
        <View style={s.footer}>
          <Text style={s.costLine}>
            {sameAsRefused ? t('deduction.sameAsRefused') : complete ? (late || short ? triesLine : fmt(t('deduction.confirmCost'), { cost: duration(t, 'deduction', wrongCost), left: duration(t, 'deduction', view.clock.remainingToday) })) : t(d.kind === 'timeline' ? 'deduction.setAsideFirst' : 'deduction.fillAll')}
          </Text>
          {/* W27-C: filing is stamping the form: press and hold for half a second; let go early and nothing is filed */}
          <HoldStamp
            label={t('deduction.file')}
            hint={t('deduction.holdHint')}
            onFiled={file}
            disabled={!complete || busy || sameAsRefused}
            busy={busy}
            testID="deduction-hold"
          />
        </View>
      ) : null}
    </View>
  );
}

/** how far apart the filled blanks light up before the CONFIRMED stamp lands (ms); four blanks fit in the stamp's fall */
const GLOW_STEP = 55;

/**
 * A blank in the sentence, written in on a line (W27-C): empty, it is a dashed line with what goes there pencilled
 * on it; filled, the answer is written in ink on a solid line, with a small × to rub it out. `glow` lights the
 * filled answer for a moment (`at` ms after filing; `key` replays it), so the reasoning reads itself back before the
 * verdict lands.
 */
function Slot({ refFn, blank: _blank, label, typeLabel, active, hover, locked, glow: glowAt, onPress, onClear, clearLabel }: {
  refFn: (n: ViewRef | null) => void; blank: DeductionBlankView; label?: string; typeLabel: string; active: boolean; hover: boolean; locked: boolean;
  glow?: { at: number; key: number }; onPress: () => void; onClear: () => void; clearLabel: string;
}) {
  const reduce = useReduceMotion();
  const g = useSharedValue(0);
  useEffect(() => {
    if (!glowAt) return;
    g.value = withDelay(glowAt.at, withSequence(withTiming(1, { duration: reduce ? 60 : 110 }), withTiming(0, { duration: reduce ? 200 : 620 })));
  }, [glowAt?.key, glowAt?.at, g, reduce]);
  const glow = useAnimatedStyle(() => ({ opacity: g.value }));
  return (
    <View
      ref={refFn}
      collapsable={false}
      style={[{ maxWidth: '100%' }, s.slot, label ? s.slotFilled : null, active && s.slotActive, hover && s.slotHover, locked && s.slotLocked]}
    >
      <Animated.View pointerEvents="none" style={[s.slotGlow, glow]} />
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label ? `${typeLabel}: ${label}` : typeLabel}
        style={s.slotPress}
      >
        {label ? <Text style={s.slotValue}>{label}</Text> : <Text style={[s.slotType, active && { color: color.stamp }]}>{typeLabel}</Text>}
      </Pressable>
      {label && !locked ? (
        <Pressable onPress={onClear} accessibilityRole="button" accessibilityLabel={clearLabel} style={s.slotClearHit}>
          <View style={s.slotClear}><Text style={s.slotClearText}>×</Text></View>
        </Pressable>
      ) : null}
    </View>
  );
}

/** A chip in the tray: tap to place it in the active blank, or drag it onto any blank of its type. */
function DragChip({ chip, n, used, pinned, spent, compact, onTap, onStart, onMove, onDrop }: {
  chip: AnyChip; n: number; used: boolean; pinned?: boolean; spent?: string; compact?: boolean; onTap: () => void; onStart: () => void; onMove: (x: number, y: number) => void; onDrop: (x: number, y: number) => void;
}) {
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const [dragging, setDragging] = useState(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const droppedAt = useRef(0);
  const pan = usePanGesture({
    runOnJS: true,
    minDistance: 8,
    activateAfterLongPress: Platform.OS === 'web' ? 0 : 180,
    onActivate: () => { setDragging(true); feel('light'); onStart(); },
    onUpdate: (e) => { tx.value = e.translationX; ty.value = e.translationY; last.current = { x: e.absoluteX, y: e.absoluteY }; onMove(e.absoluteX, e.absoluteY); },
    onDeactivate: (e) => { last.current = { x: e.absoluteX, y: e.absoluteY }; },
    onFinalize: () => {
      // drop wherever the pointer was last seen (also when the platform cancels the gesture at pointer-up)
      if (last.current) { droppedAt.current = Date.now(); onDrop(last.current.x, last.current.y); }
      last.current = null;
      tx.value = withSpring(0, { damping: 18 });
      ty.value = withSpring(0, { damping: 18 });
      setTimeout(() => setDragging(false), 60);
    },
  });
  const st = useAnimatedStyle(() => ({ transform: [{ translateX: tx.value }, { translateY: ty.value }] }));
  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[st, dragging && s.dragging, compact ? null : { alignSelf: 'stretch' }]}>
        <Pressable
          onPress={() => { if (Date.now() - droppedAt.current > 300) { feel('light'); onTap(); } }}
          accessibilityRole="button"
          accessibilityLabel={spent ? `${spent}. ${chip.label}` : chip.label}
          style={({ pressed }) => ({ transform: [{ translateY: pressed ? -2 : 0 }] })}
        >
          <HandCard chip={chip} n={n} used={used} pinned={pinned} spent={spent} compact={compact} lifted={dragging} />
        </Pressable>
      </Animated.View>
    </GestureDetector>
  );
}

function OutcomePanel({ view, id, outcome, t, onOpen, onBack }: {
  view: InvestigationView; id: string; outcome: Outcome; t: Translate; onOpen: (id: string) => void; onBack: () => void;
}) {
  if (outcome.kind === 'error') {
    return <Rise style={[s.outcome, { borderColor: color.border }]}><Text style={s.outcomeBody}>{outcome.message}</Text></Rise>;
  }
  if (outcome.kind === 'wrong') {
    return (
      <Rise style={[s.outcome, { borderColor: color.burgundy }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={s.wrongTitle}>{outcome.message || t('deduction.wrong')}</Text>
          {outcome.cost ? <Text style={s.penalty}>−{duration(t, 'deduction', outcome.cost)}</Text> : null}
        </View>
        {/* W37-D2: partial confirmation: how many blanks of this filing hold, never which */}
        {outcome.holds ? <HoldsLine holds={outcome.holds} t={t} /> : null}
        {outcome.nudge
          ? <Text style={[s.outcomeBody, { color: color.amber }]}>{outcome.nudge}</Text>
          : <Text style={s.outcomeBody}>{outcome.holds ? holdsBody(outcome.holds, t) : t(outcome.timeline ? 'deduction.wrongBodyTimeline' : 'deduction.wrongBody')}</Text>}
        {outcome.next ? <Text style={s.nextMiss} testID="deduction-next-miss">{fmt(t('deduction.nextMiss'), { cost: duration(t, 'deduction', outcome.next) })}</Text> : null}
        <Text style={s.clockNow}>{fmt(t('deduction.clockNow'), { time: view.clock.timeLabel, left: duration(t, 'deduction', view.clock.remainingToday) })}</Text>
      </Rise>
    );
  }
  const newQs = outcome.newDeductions.map((id) => view.deductions.find((d) => d.id === id)).filter((d): d is DeductionView => !!d);
  return (
    // W18-J: the sheet takes the stamp's weight (a 2 px thump on impact), the haptic lands with it
    <Thump delay={STAMP_FALL} style={[s.outcome, { borderColor: color.stamp, backgroundColor: color.paper }]}>
      <LandingStamp label={t('deduction.stampConfirmed')} onLanded={() => feel('land')} />
      {outcome.message ? <Rise delay={280}><Text style={s.confirmMsg}>{outcome.message}</Text></Rise> : null}
      {outcome.unlocked.length || newQs.length ? (
        <Rise delay={420} style={{ marginTop: space.lg }}>
          <Text style={s.unlockHead}>{t('deduction.unlockedHead')}</Text>
          {outcome.unlocked.map((u) => (
            <View key={`${u.kind}:${u.id}`} style={s.unlockRow}>
              <Text style={s.unlockKind}>{t(`deduction.unlock.${u.kind}`)}</Text>
              <Text style={s.unlockLabel}>{u.label}</Text>
            </View>
          ))}
          {newQs.filter((q) => !outcome.unlocked.some((u) => u.kind === 'deduction' && u.id === q.id)).map((q) => (
            <Pressable key={q.id} onPress={() => onOpen(q.id)} style={s.unlockRow} accessibilityRole="button">
              <Text style={s.unlockKind}>{t('deduction.unlock.deduction')}</Text>
              <Text style={[s.unlockLabel, { textDecorationLine: 'underline' }]}>{q.title}</Text>
            </Pressable>
          ))}
        </Rise>
      ) : null}
      <Rise delay={520} style={{ marginTop: space.lg, gap: space.sm }}>
        {/* W24-F (PLAYTEST_V12 #5): with no other question open the book is empty; the next move is in the case */}
        {!newQs.length && nothingElseOpen(view.deductions, id) && view.phase === 'investigating' ? (
          <>
            <InkLink strong label={t('w24f.deduction.toCase')} onPress={() => router.navigate(`/desk/${view.sessionId}` as never)} />
            <InkLink label={t('deduction.backToBook')} onPress={onBack} />
          </>
        ) : <InkLink strong label={t('deduction.backToBook')} onPress={onBack} />}
      </Rise>
    </Thump>
  );
}

/** W38-F: what the rest of a partly-holding filing means, in the right number (one wrong blank, several, none right). */
function holdsBody(holds: Holds, t: Translate): string {
  const wrong = Math.max(0, holds.of - holds.right);
  const k = holds.unit === 'card' ? 'deduction.holdsCardsBody' : 'deduction.holdsBody';
  if (holds.right <= 0) return t(`${k}.none`);
  return wrong === 1 ? t(`${k}.one`) : fmt(t(k), { n: wrong });
}

/**
 * W37-D2: "2 of 4 hold" with one ink mark per blank, the holding ones filled. The marks are in no particular order (they
 * never say which blank is wrong), so they are drawn filled first.
 */
function HoldsLine({ holds, t }: { holds: Holds; t: Translate }) {
  // W41-C1: a timeline has up to nine cards
  const of = Math.max(1, Math.min(10, holds.of));
  const right = Math.max(0, Math.min(of, holds.right));
  const k = holds.unit === 'card' ? 'deduction.holdsCards' : 'deduction.holds';
  const label = fmt(t(right === 1 ? `${k}.one` : k), { right, of });
  return (
    <View style={s.holdsRow} accessible accessibilityLabel={label} testID="deduction-holds">
      <View style={s.holdsMarks}>
        {Array.from({ length: of }, (_, i) => <View key={i} style={[s.holdsMark, i < right && s.holdsMarkOn]} />)}
      </View>
      <Text style={s.holdsText}>{label}</Text>
    </View>
  );
}

/** LandingStamp's fall (ms): the paper thumps when the stamp hits it. */
const STAMP_FALL = 220;

// re-exported for the finale / interview pickers
export { MoreText };

const s = StyleSheet.create({
  page: { padding: space.lg, paddingBottom: space.xxxl },
  h1: { fontFamily: font.serif, fontSize: 26, lineHeight: 31, color: color.text, marginTop: 4 },
  sub: { fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.textDim, marginTop: 4 },
  empty: { fontFamily: font.sans, fontSize: 14, color: color.textFaint, paddingVertical: space.sm },
  // a new question: a red pencil tick and a pencilled line, not a boxed banner
  announce: { marginTop: space.lg, flexDirection: 'row', alignItems: 'center', gap: 8 },
  announceText: { fontFamily: font.serifItalic, fontSize: 16, color: '#D9B98A' },
  notYetPaper: { fontFamily: font.serifItalic, fontSize: 13.5, lineHeight: 19, color: '#77736A', marginTop: 6 },
  // the next card is not written yet: an empty card outline at the back of the stack
  locked: { flexDirection: 'row', alignItems: 'center', gap: space.md, borderWidth: 1, borderStyle: 'dashed', borderColor: 'rgba(207,200,184,0.28)', borderRadius: 2, padding: space.lg, marginTop: space.sm },
  lockGlyph: { fontFamily: font.mono, fontSize: 18, color: color.textFaint },
  lockText: { flex: 1, fontFamily: font.serifItalic, fontSize: 14.5, lineHeight: 20, color: color.textFaint },
  reasoning: { marginTop: space.md, backgroundColor: color.paper, borderRadius: radius.sm, borderWidth: 1, borderColor: color.paperEdge, paddingHorizontal: space.lg },
  reasonRow: { flexDirection: 'row', gap: space.md, paddingVertical: space.lg },
  reasonRule: { borderTopWidth: 1, borderTopColor: color.paperEdge },
  reasonNum: { fontFamily: font.monoMedium, fontSize: 12, color: color.stamp, paddingTop: 3 },
  reasonTitle: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 1.2, color: color.inkDim, textTransform: 'uppercase', marginBottom: 4 },
  reasonNote: { fontFamily: font.serifItalic, fontSize: 14, lineHeight: 20, color: color.inkDim, marginTop: 6 },
  paper: { backgroundColor: color.paper, borderRadius: radius.sm, borderWidth: 1, borderColor: color.paperEdge, padding: space.lg },
  paperLine: { fontFamily: font.serif, fontSize: 17, lineHeight: 25, color: color.ink },
  paperFill: { fontFamily: font.serifBold, color: color.stamp },
  flow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 5, rowGap: 8 },
  word: { fontFamily: font.serif, fontSize: 18, lineHeight: 26, color: color.ink },
  glued: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%', flexShrink: 1 },
  // W27-C: a blank is a line to write on, not a box
  slot: {
    minWidth: 96, minHeight: 34, borderBottomWidth: 1.5, borderStyle: 'dashed', borderColor: 'rgba(30,29,27,0.55)',
    paddingHorizontal: 6, paddingTop: 2, justifyContent: 'center', flexDirection: 'row', alignItems: 'flex-end', gap: 6,
  },
  slotFilled: { borderStyle: 'solid', borderColor: color.ink },
  slotActive: { borderColor: color.stamp, borderBottomWidth: 2.5, backgroundColor: 'rgba(140,47,51,0.07)' },
  slotHover: { borderColor: color.stamp, borderBottomWidth: 2.5, backgroundColor: 'rgba(140,47,51,0.16)' },
  slotLocked: { borderStyle: 'solid', borderColor: 'rgba(140,47,51,0.35)', borderBottomWidth: 1, backgroundColor: 'transparent', paddingHorizontal: 0 },
  slotGlow: { position: 'absolute', left: -3, right: -3, top: -2, bottom: -2, borderRadius: 3, backgroundColor: 'rgba(214,170,86,0.55)' },
  slotType: { fontFamily: font.serifItalic, fontSize: 14, color: '#77736A', paddingBottom: 3 },
  slotValue: { fontFamily: font.serifBold, fontSize: 17, lineHeight: 23, color: color.stamp, flexShrink: 1 },
  // W40-A: the blank and its × are 44 pt pressables on every platform (they reached 44 through hitSlop, which the web
  // ignores): padding grows the box, the same negative margin keeps the line and the 22 pt × circle where they were
  slotPress: { flexShrink: 1, flexGrow: 1, minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center', paddingVertical: 7, marginVertical: -7 },
  slotClearHit: { padding: 11, margin: -11, marginBottom: 4 - 11 },
  slotClear: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(30,29,27,0.35)' },
  slotClearText: { fontFamily: font.sansBold, fontSize: 13, lineHeight: 16, color: color.inkDim },
  trayHint: { fontFamily: font.sans, fontSize: 12, color: color.textFaint, marginTop: 4 },
  filterRow: { gap: 4, paddingTop: space.md, paddingRight: space.lg },
  handHead: { fontFamily: font.serifItalic, fontSize: 17, color: color.text },
  tray: { gap: 8, marginTop: space.md },
  trayWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  table: { marginTop: space.lg, flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tableWide: { width: '100%', gap: 4 },
  tableSmall: { gap: 4 },
  tableKey: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 1.2, color: color.textFaint, textTransform: 'uppercase' },
  dragging: { zIndex: 50, elevation: 8, shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 10, shadowOffset: { width: 0, height: 6 } },
  // W40-A: 44 pt tall like the notebook's back tab (35, 41 at large text); the margins keep the page where it was
  back: { paddingVertical: space.sm, marginTop: -5, marginBottom: space.sm - 4, alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  backText: { fontFamily: font.sansMedium, fontSize: 14, color: color.textDim },
  instruction: { fontFamily: font.sans, fontSize: 15, lineHeight: 22, color: color.textDim, marginTop: space.sm },
  footer: {
    position: 'absolute', left: 0, right: 0, bottom: 0, padding: space.lg, paddingTop: space.sm,
    backgroundColor: 'rgba(17,19,21,0.96)', borderTopWidth: 1, borderTopColor: color.borderSoft, gap: 4,
  },
  costLine: { fontFamily: font.mono, fontSize: 11.5, letterSpacing: 0.4, color: color.textDim, textAlign: 'center' },
  outcome: { marginTop: space.xl, borderWidth: 1, borderRadius: radius.md, padding: space.lg, backgroundColor: color.surface },
  nudge: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.amber, marginTop: 6 },
  notYet: { fontFamily: font.serifItalic, fontSize: 13.5, lineHeight: 19, color: color.textFaint, marginTop: 6 },
  wrongTitle: { fontFamily: font.serif, fontSize: 21, color: color.burgundyBright, flex: 1 },
  penalty: { fontFamily: font.monoMedium, fontSize: 14, color: color.burgundyBright },
  outcomeBody: { fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.textDim, marginTop: space.sm },
  clockNow: { fontFamily: font.mono, fontSize: 11.5, color: color.textFaint, marginTop: space.sm },
  // W37-D2
  holdsRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.md },
  holdsMarks: { flexDirection: 'row', gap: 5 },
  holdsMark: { width: 12, height: 12, borderRadius: 2, borderWidth: 1.5, borderColor: color.amber, transform: [{ rotate: '-4deg' }] },
  holdsMarkOn: { backgroundColor: color.amber },
  holdsText: { flex: 1, fontFamily: font.serif, fontSize: 18, color: color.amber },
  nextMiss: { fontFamily: font.monoMedium, fontSize: 12, color: color.burgundyBright, marginTop: space.sm },
  confirmMsg: { fontFamily: font.serif, fontSize: 19, lineHeight: 26, color: color.ink, marginTop: space.lg },
  unlockHead: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 1.4, color: color.inkDim, textTransform: 'uppercase', marginBottom: space.sm },
  unlockRow: { flexDirection: 'row', gap: space.md, paddingVertical: 6, borderTopWidth: 1, borderTopColor: color.paperEdge },
  unlockKind: { fontFamily: font.mono, fontSize: 11, color: color.stamp, width: 86, paddingTop: 2, textTransform: 'uppercase' },
  unlockLabel: { flex: 1, fontFamily: font.sansMedium, fontSize: 14, lineHeight: 20, color: color.ink },
});
