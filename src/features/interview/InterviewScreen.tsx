import { useCallback, useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { AccessibilityInfo, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { Easing, FadeIn, FadeInDown, FadeOut, useAnimatedStyle, useSharedValue, withTiming, interpolate } from 'react-native-reanimated';
import type { AskTone, ClaimView, Composure, InvestigationView, SuspectV2View, TopicV2View, V2Event } from '../../../shared/api';
import { Button, Eyebrow } from '../../components/ui';
import { Icon } from '../../components/Icon';
import { color, font, radius, space } from '../../theme/tokens';
import type { CardFx } from './ClaimCard';
import { CoachMark } from '../desk/Coach';
import { feel } from './feel';
import { NotebookSheet, TopicSheet } from './Sheets';
import { useReduceMotion } from '../../feel/juice';
import { SuspectHeader } from './SuspectHeader';
import { Transcript } from './Transcript';
import { isFailure, type InterviewScreenProps } from './types';
import { ToastGuard } from '../../components/Toasts';
import { useStage } from '../../feel/stage';
import { minutes, useSay, type Say } from './useStrings';
import type { InterviewStringKey } from './strings';
import { quoted } from '../../i18n/plural';
import { setTension } from '../../sound';
import { tensionOn } from '../../feel/kinds';
import type { LineMark } from './Transcript';
import { a11yState } from '../a11y/state';
import { usePrefs } from '../../state/prefs';

/** W41-C1 (P1#21): the prefs key that retires the interview's teaching (the three-moves card, the claim tip) */
export const MOVES_TAUGHT = 'iv-moves';

type Tone = 'good' | 'info' | 'warn' | 'bad';
type Banner = { tone: Tone; text: string; sub?: string; key: number };

/** The interrogation duel (PLAN §3.4). Reads everything from `view`; every action goes through `act`. */
export function InterviewScreen({ view, suspectId, act, onExit, t, startEvent }: InterviewScreenProps) {
  const say = useSay(t, view.locale);
  const suspect = view.suspects.find((x) => x.id === suspectId);
  if (!suspect) {
    return (
      <View style={[s.root, { alignItems: 'center', justifyContent: 'center', padding: space.xl }]}>
        <Button label={say('interview.leave')} kind="secondary" onPress={onExit} />
      </View>
    );
  }
  return <Duel view={view} suspect={suspect} act={act} onExit={onExit} say={say} t={t} startEvent={startEvent} />;
}

function Duel({ view, suspect, act, onExit, say, t, startEvent }: Omit<InterviewScreenProps, 'suspectId'> & { suspect: SuspectV2View; say: Say }) {
  const inset = useSafeAreaInsets();
  const { clock } = view;
  const costs = clock.costs;
  const iv = suspect.interview;
  const investigating = view.phase === 'investigating';

  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  // 'notebook': the notebook inside the room (wave 9) — the picker for "present" when a claim is selected
  const [sheet, setSheet] = useState<'notebook' | 'topic' | null>(null);
  const [askOpen, setAskOpen] = useState(false);
  const [askText, setAskText] = useState('');
  // W37-B (B2): how the next free question is asked; back to a plain question after each one sent
  const [tone, setTone] = useState<AskTone>('neutral');
  // W37-B (B1, B3): transcript lines this visit marked as misaimed (the player's present) or as a slip (the reply);
  // the server's own log outcome marks them too, this covers the moment before the next fetch
  const [marks, setMarks] = useState<ReadonlyMap<number, LineMark>>(new Map());
  const [fx, setFx] = useState<Record<string, CardFx>>({});
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [banner, setBanner] = useState<Banner | null>(null);
  const [reactKey, setReactKey] = useState(0);
  const [costFlash, setCostFlash] = useState<{ n: number; key: number } | null>(null);
  const [fly, setFly] = useState<{ n: number; key: number } | null>(null);
  const [caught, setCaught] = useState<number | null>(null);
  // W41-C1 (P1#13, P2#6): a miss that cost patience (a wrong present, a firm question into nothing) shows on the face:
  // the print flinches under a burgundy flare, the way a break or a lie does; the header carries no mood word of its own
  const [bristle, setBristle] = useState<number | null>(null);
  // wave 10 (ui.md C1): on a break the old expression is held for a beat (the card slams, the stamp lands, then the
  // face changes), and the presented item is the card that slams onto the print
  const [hold, setHold] = useState<Composure | null>(null);
  const [slam, setSlam] = useState<{ key: number; label: string; sub?: string } | null>(null);
  const lastItem = useRef<string | null>(null);
  const [frame, setFrame] = useState({ w: 375, h: 812, header: 110, dock: 140 });
  const seq = useRef(0);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);

  // ── claims on the table, grouped by topic, most recently touched topic last (nearest the thumb)
  const groups = useMemo(() => {
    const last = new Map<string, number>();
    const owner = new Map<string, string>();
    for (const tp of suspect.topics) for (const c of tp.claims) owner.set(c.id, tp.id);
    for (const m of suspect.log) {
      const tid = m.claimId ? owner.get(m.claimId) : m.action === 'topic' ? suspect.topics.find((x) => x.label === m.text)?.id : undefined;
      if (tid) last.set(tid, m.seq);
    }
    return suspect.topics
      .filter((tp) => tp.state === 'open')
      .map((tp) => ({ topic: tp, claims: tp.claims.filter((c) => c.status !== 'superseded'), at: last.get(tp.id) ?? 0 }))
      .filter((g) => g.claims.length > 0)
      .sort((a, b) => a.at - b.at);
  }, [suspect.topics, suspect.log]);

  const allClaims = useMemo(() => groups.flatMap((g) => g.claims), [groups]);
  const activeClaims = useMemo(() => allClaims.filter((c) => c.status === 'active'), [allClaims]);
  const claimMap = useMemo(() => new Map(suspect.topics.flatMap((tp) => tp.claims.map((c) => [c.id, c] as const))), [suspect.topics]);
  const selectedClaim: ClaimView | undefined = allClaims.find((c) => c.id === selected && c.status === 'active');
  const pick = useCallback((id: string) => { feel('light'); setSelected((cur) => (cur === id ? null : id)); }, []);
  const cycle = () => {
    if (!activeClaims.length) return;
    const i = activeClaims.findIndex((c) => c.id === selected);
    pick(activeClaims[(i + 1) % activeClaims.length].id);
  };
  useEffect(() => { if (selected && !selectedClaim) setSelected(null); }, [selected, selectedClaim]);

  const tried = useMemo(() => new Set(suspect.log.filter((m) => m.action === 'present' && m.claimId === selected && m.itemId).map((m) => m.itemId!)), [suspect.log, selected]);
  const notebookCount = view.notebook.facts.length + view.notebook.evidence.length;
  const itemLabel = useCallback((id: string) => {
    const c = view.chips.facts.find((x) => x.id === id) ?? view.chips.evidence.find((x) => x.id === id) ?? view.chips.deductions.find((x) => x.id === id);
    return c?.label ?? id;
  }, [view.chips]);

  // keep the newest exchange in view. W15-U: without the smooth scroll — a tap on a ScrollView still in motion only
  // stops it, so the first tap on a claim of the answer that just arrived did nothing (PLAYTEST_V7 friction 4)
  // W24-N (W24-P's leftover): the banner floats over the foot of the transcript, where the newest answer and its claims
  // land, so after a break the new claim sat under "Their story cracked" for ~2 s. The transcript keeps room for the
  // banner at its foot (measured, kept once seen so nothing jumps when the banner leaves) and scrolls clear of it.
  const [bannerRoom, setBannerRoom] = useState(0);
  useEffect(() => {
    const h = setTimeout(() => scroll.current?.scrollToEnd({ animated: false }), 60);
    return () => clearTimeout(h);
  }, [suspect.log.length, allClaims.length, bannerRoom]);

  useEffect(() => {
    if (!banner) return;
    const h = setTimeout(() => setBanner((b) => (b?.key === banner.key ? null : b)), banner.tone === 'warn' || banner.tone === 'bad' ? 4200 : 2800);
    return () => clearTimeout(h);
  }, [banner]);

  // W38-S: the banner is drawn over the transcript with no focus of its own, so a screen reader is told what it says
  // (a firm miss's "Patience −1", the opening line's braced/ready greeting, a refill) the moment it shows
  const speak = (text: string) => { try { AccessibilityInfo.announceForAccessibility(text); } catch { /* no reader */ } };
  const show = (tone: Tone, text: string, sub?: string) => { setBanner({ tone, text, sub, key: ++seq.current }); speak(sub ? `${text}. ${sub}` : text); };

  // W37-B (B6): at "breaking" the room holds its breath: the room tone steps down and a low heartbeat runs under the
  // interview (src/sound: the Ambience switch decides whether it sounds). Off when they recover or the room is left.
  const tense = tensionOn(suspect.composure, investigating && iv.open);
  useEffect(() => { setTension(tense); }, [tense]);
  useEffect(() => () => setTension(false), []);

  /** the newest line of this suspect's log in `v` that matches `pick` */
  const lastLine = (v: InvestigationView | undefined, pick: (m: SuspectV2View['log'][number]) => boolean) =>
    [...(v?.suspects.find((x) => x.id === suspect.id)?.log ?? [])].reverse().find(pick)?.seq;
  const mark = (seqNo: number | undefined, m: LineMark) => { if (seqNo !== undefined) setMarks((cur) => new Map(cur).set(seqNo, m)); };

  const react = (e: V2Event, claimId?: string, next?: InvestigationView, replay = false) => {
    const k = ++seq.current;
    // W37-B: patience that came back (a break, a gentle question) or went (a firm question that reached nothing)
    const before = suspect.interview.patience;
    const after = next?.suspects.find((x) => x.id === suspect.id)?.interview.patience;
    const delta = e.patienceDelta ?? (after !== undefined ? after - before : 0);
    const up = delta > 0 ? say('interview.fx.patienceUp') : undefined;
    if (e.cost > 0) setCostFlash({ n: e.cost, key: k });
    const gained = (e.newFacts?.length ?? 0) + (e.newEvidence?.length ?? 0);
    if (gained) setFly({ n: gained, key: k });
    if (e.newClaims?.length) setFresh(new Set(e.newClaims));
    const lab = e.labReady?.length ? say('interview.fx.labReady') : undefined;
    const card = (kind: CardFx['kind']) => claimId && setFx((f) => ({ ...f, [claimId]: { kind, key: k } }));
    if (delta < 0 || (e.kind === 'present' && e.outcome === 'wrong')) {
      setBristle(k);
      setTimeout(() => setBristle((x) => (x === k ? null : x)), 900);
    }
    switch (e.kind) {
      case 'present':
        if (e.outcome !== 'break') setHold(null);
        if (e.outcome === 'break') {
          card('crack'); setReactKey(k); feel('break');
          setSlam({ key: k, label: lastItem.current ? itemLabel(lastItem.current) : '', sub: say('w10.presented' as never) });
          setTimeout(() => setHold(null), 680);
          setTimeout(() => setSlam((x) => (x?.key === k ? null : x)), 1700);
          // every breakthrough shows on the composure meter; say how far they slipped
          // W27-D: no banner. The break is the transcript's own event (the claim struck through in red, a margin
          // note) and the meter stepping down; the stage is held for the whole beat so no toast (the lab slip) lands on it
          useStage.getState().claimFor(BREAK_STAGE_MS);
          setBanner(null);
        }
        else if (e.outcome === 'resist') { card('shake'); feel('light'); show('info', say('interview.fx.resist'), lab); }
        // wave 10: right item, no break route — caught in a lie: free, a flinch, the claim is marked for the finale
        else if (e.outcome === 'caught') {
          // W18-J: the contradiction beat: the line flares brass and is ruled, the print flinches under a small stamp
          card('caught'); setReactKey(k); feel('sting');
          setCaught(k);
          setTimeout(() => setCaught((x) => (x === k ? null : x)), 1500);
          // W27-D: the lie is ruled in brass in the transcript with its margin note; no banner over it
          useStage.getState().claimFor(1600);
          setBanner(null);
        }
        else if (e.outcome === 'ended') { card('shake'); feel('warning'); show('bad', e.message ?? say('interview.fx.ended'), say('interview.reason.refused')); }
        // W37-B (B1): the item answers another thing this suspect said: the card shudders like a resist, no patience
        // goes, and the transcript notes under the present line that it was relevant, only not to this claim
        // W41-E (P1#9): the item bears the claim out: free, no patience lost, not a slip: no red, no penalty
        else if ((e.outcome as string) === 'agrees') { card('nudge'); feel('light'); show('info', say('interview.fx.agrees'), lab); }
        else if (e.outcome === 'misaimed') {
          card('shake'); feel('light');
          mark(lastLine(next, (m) => m.from === 'player' && m.action === 'present'), 'misaimed');
          setBanner(null);
          speak(say('interview.misaimed'));
        }
        else { card('shake'); feel('warning'); show('warn', say('interview.fx.wrong'), lab); }
        break;
      case 'press':
        // W37-B (B3): the slip: the reply is marked in the transcript and the contradiction sting rings
        if (e.slip) {
          feel('sting');
          mark(lastLine(next, (m) => m.from === 'suspect'), 'slip');
          useStage.getState().claimFor(1400);
          show('good', say('interview.fx.detail'), lab);
          break;
        }
        if (e.outcome === 'nothing') { card('nudge'); feel('light'); show('info', say('interview.fx.nothing'), lab); }
        else if (e.outcome === 'colour') { feel('light'); show('info', say('interview.fx.colour'), lab); }
        else { feel('light'); show('good', say(e.outcome === 'advance' ? 'interview.fx.advance' : 'interview.fx.detail'), lab); }
        break;
      case 'interview_start':
        // W37-B (A6): they came in changed by something they heard overnight: the greeting is new and the day's
        // patience moved (down: braced, with a lawyer; up: ready to talk). The pips crack or refill on their own.
        if (e.outcome === 'opening_if' && delta !== 0) {
          // W38-S: replayed on arrival, a pip given back already tapped once on the desk (feelEvent's `refill`)
          if (delta < 0) feel('warning'); else if (!replay) feel('light');
          show(delta < 0 ? 'warn' : 'good', say(delta < 0 ? 'interview.fx.openingBraced' : 'interview.fx.openingOpen'), say('interview.fx.patienceN', { n: delta > 0 ? `+${delta}` : `−${-delta}` }));
          break;
        }
        feel('light');
        if (lab) show('info', lab);
        break;
      case 'ask':
        // W37-B (B2): a firm question that went nowhere costs a pip (and at the last pip ends the interview)
        if (delta < 0) {
          feel('warning');
          if (e.outcome === 'ended') show('bad', e.message ?? say('interview.fx.ended'), say('interview.reason.refused'));
          else show('warn', say(e.braced ? 'interview.fx.firmMissBraced' : 'interview.fx.firmMiss'), lab);
          break;
        }
        feel('light');
        show(e.outcome === 'opened' ? 'good' : 'info', say(e.outcome === 'opened' ? 'interview.fx.opened' : e.outcome === 'repeat' ? 'interview.fx.repeat' : 'interview.fx.deflect'), up ?? lab);
        break;
      default:
        feel('light');
        if (lab) show('info', lab);
    }
  };

  // W37-QA: the desk opens the room (POST interview) before coming here, so this screen never saw the greeting's
  // event. When that greeting was an `openingIf` that moved patience, give its feedback once on arrival.
  const replayed = useRef(false);
  useEffect(() => {
    if (replayed.current || !startEvent || startEvent.kind !== 'interview_start' || startEvent.outcome !== 'opening_if') return;
    replayed.current = true;
    const greeting = [...suspect.log].reverse().find((m) => m.from === 'suspect');
    if (!startEvent.line?.text || greeting?.text !== startEvent.line.text) return;
    react(startEvent, undefined, undefined, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const run = async (path: string, body: Record<string, unknown>, claimId?: string) => {
    if (busy) return null;
    setBusy(true);
    try {
      const res = await act(path, { suspectId: suspect.id, ...body });
      if (!res) { setHold(null); feel('warning'); show('warn', say('interview.fx.failed')); return null; }
      if (isFailure(res)) {
        setHold(null);
        feel('warning');
        const r = res.reason;
        const hint = r ? say(`interview.reason.${r}` as InterviewStringKey) : undefined;
        show('warn', res.error, hint && hint !== res.error && !hint.startsWith('interview.') ? hint : undefined);
        if (claimId && r !== 'no_time') setFx((f) => ({ ...f, [claimId]: { kind: 'nudge', key: ++seq.current } }));
        return null;
      }
      react(res.event, claimId, res.view);
      // W37-B (B3): a press or a firm question can wear them down a stage; the face keeps its old expression for a
      // beat (as after a break) while the meter steps down, then changes
      if (path !== 'present') {
        const now = res.view.suspects.find((x) => x.id === suspect.id)?.composure;
        setTimeout(() => setHold(null), now && now !== suspect.composure ? 680 : 0);
      }
      return res;
    } finally {
      setBusy(false);
    }
  };

  const leave = async () => {
    if (busy) return;
    // a follower (a teammate holds it) just walks out; only the holder closes the interview
    const following = !!iv.heldBy && !iv.heldBy.you;
    if (iv.open && investigating && !following) await act('interview/leave', { suspectId: suspect.id }).catch(() => null);
    onExit();
  };

  const raise = (topicId: string) => { setSheet(null); run('topic', { topicId }); };
  const press = () => { if (selectedClaim && !busy) { setHold(suspect.composure); run('press', { claimId: selectedClaim.id }, selectedClaim.id); } };
  const present = (itemId: string) => {
    setSheet(null);
    if (!selectedClaim) return;
    lastItem.current = itemId;
    setHold(suspect.composure);
    run('present', { claimId: selectedClaim.id, itemId }, selectedClaim.id);
  };
  const ask = async () => {
    const text = askText.trim();
    if (!text || busy) return;
    setHold(suspect.composure);
    // W37-B (B2): the tone always goes with the question (left out, the server would take the classifier's reading of
    // the words instead of what the player chose on the pad)
    const res = await run('ask', { text, tone });
    if (res) { setAskText(''); setAskOpen(false); setTone('neutral'); }
  };

  // the portrait is the page's anchor: about 40 % of the height, folded to a strip on short screens, while typing,
  // or when the player taps it
  const [folded, setFolded] = useState<boolean | null>(null);
  const compact = askOpen || (folded ?? frame.h < 640);
  const heroH = compact ? 86 : Math.round(Math.min(380, Math.max(250, (frame.h - inset.top) * 0.4)));

  const openTopics = groups.length;
  // tutorial only: one line on how to break a claim, shown once
  const coach = investigating && iv.open ? <CoachMark view={view} where="interview" /> : null;
  const available: TopicV2View[] = suspect.topics.filter((x) => x.state === 'available');
  // W41-C1 (P1#21): the three-moves card and the claim tip teach the loop; once the player has broken a claim (in any
  // case) they have learnt it, and both retire for good (prefs.coached)
  const taught = usePrefs((p) => p.coached.includes(MOVES_TAUGHT));
  const markCoached = usePrefs((p) => p.markCoached);
  const brokeOne = view.suspects.some((x) => x.log.some((m) => m.outcome === 'break'));
  useEffect(() => { if (brokeOne && !taught) markCoached(MOVES_TAUGHT); }, [brokeOne, taught, markCoached]);
  // W41-C1 (P1#15): the dock keeps the tallest height it has had in an open interview (outside the ask pad), so picking
  // a claim (the move pair is taller than the idle row) no longer shrinks the transcript under the finger
  const [dockMin, setDockMin] = useState(0);

  return (
    // W26-N: Android draws edge-to-edge (app.json), so the window no longer shrinks for the keyboard (adjustResize is a
    // no-op); without padding there the ask box sat under the keyboard. Web needs nothing.
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === 'web' ? undefined : 'padding'}>
      <View
        style={[s.column, { paddingTop: inset.top }]}
        onLayout={(e) => { const { width, height } = e.nativeEvent.layout; setFrame((f) => ({ ...f, w: width, h: height })); }}
      >
        {/* W27-D: toasts (the lab slip) sit under the portrait, never on it */}
        <ToastGuard edge="top">
        <View onLayout={(e) => { const h = e.nativeEvent.layout.height; setFrame((f) => ({ ...f, header: h + inset.top })); }}>
          <SuspectHeader
            suspect={suspect} clock={clock} notebookCount={notebookCount} say={say} onLeave={leave}
            onNotebook={() => { feel('light'); setSheet('notebook'); }}
            reactKey={reactKey} costFlash={costFlash}
            width={frame.w} height={heroH} compact={compact} onToggle={() => { feel('light'); setFolded(!compact); }}
            stage={hold ?? undefined} slam={slam} caught={caught} bristle={bristle}
          />
        </View>
        </ToastGuard>

        <ScrollView ref={scroll} style={{ flex: 1 }} contentContainerStyle={[s.scroll, bannerRoom ? { paddingBottom: bannerRoom + space.sm * 2 } : null]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {/* one answer, its claims underlined inside it (PLAYTEST_V2 §7.9): no repeated claim cards */}
          <Transcript
            log={suspect.log} say={say} itemLabel={itemLabel} coop={view.mode === 'coop'} you={view.you}
            hooks={{ claims: claimMap, selected: selectedClaim?.id ?? null, onSelect: pick, fresh, lang: view.locale, marks }}
          />

          {openTopics === 0 && investigating && !taught ? <Teach say={say} t={t} onRaise={iv.open && available.length ? () => { feel('light'); setSheet('topic'); } : undefined} /> : null}
          {coach ? <View style={{ marginTop: space.sm }}>{coach}</View> : null}
          {busy ? <Text style={s.thinking}>{say('interview.thinking', { name: suspect.name.split(' ')[0] })}</Text> : null}
        </ScrollView>

        {banner ? (
          <Animated.View
            key={banner.key} entering={FadeInDown.duration(200)} exiting={FadeOut.duration(200)} style={[s.banner, { bottom: frame.dock + space.sm }, bannerTone[banner.tone]]} pointerEvents="none"
            onLayout={(e) => { const h = Math.ceil(e.nativeEvent.layout.height); setBannerRoom((r) => (h > r ? h : r)); }}
          >
            <Text style={s.bannerText}>{banner.text}</Text>
            {banner.sub ? <Text style={s.bannerSub}>{banner.sub}</Text> : null}
            <View style={[s.bannerTear, { backgroundColor: bannerEdge[banner.tone] }]} />
          </Animated.View>
        ) : null}

        <View
          style={[s.dock, { paddingBottom: Math.max(inset.bottom, space.md) }, !askOpen && iv.open && dockMin ? { minHeight: dockMin, justifyContent: 'flex-end' } : null]}
          onLayout={(e) => {
            const h = e.nativeEvent.layout.height;
            setFrame((f) => ({ ...f, dock: h }));
            if (!askOpen && iv.open) setDockMin((m) => (h > m ? h : m));
          }}
        >
          <Dock
            view={view} suspect={suspect} say={say} busy={busy} selectedClaim={selectedClaim} hasClaims={activeClaims.length > 0}
            openCount={activeClaims.length} onCycle={cycle}
            availableTopics={available.length} askOpen={askOpen} askText={askText} tone={tone} onTone={(x) => { feel('light'); setTone(x); }}
            onStart={() => run('interview', {})}
            onRaise={() => setSheet('topic')}
            onPress={press}
            onPressBlocked={(c) => {
              // W41-C1 (P1#15): a press that cannot pay still answers the tap: the claim nudges and the reason is said
              feel('light');
              setFx((f) => ({ ...f, [c.id]: { kind: 'nudge', key: ++seq.current } }));
              show('info', pressNote(say, c, minutes(say, c.pressCost || costs.press)));
            }}
            taught={taught}
            onPresent={() => setSheet('notebook')}
            onNotebook={() => { feel('light'); setSheet('notebook'); }}
            onDeselect={() => setSelected(null)}
            onAskToggle={() => setAskOpen((o) => !o)}
            onAskText={setAskText}
            onAsk={ask}
            onExit={leave}
          />
        </View>

        <FlyChip fly={fly} frame={frame} say={say} />
      </View>

      <NotebookSheet
        visible={sheet === 'notebook'} onClose={() => setSheet(null)} claim={iv.open && investigating ? selectedClaim : undefined} view={view} act={act} t={t}
        tried={tried} cost={costs.present} say={say} onPresent={present} suspectName={suspect.name.split(' ')[0]}
      />
      <TopicSheet visible={sheet === 'topic'} onClose={() => setSheet(null)} topics={suspect.topics} cost={costs.openTopic} say={say} onRaise={raise} />
    </KeyboardAvoidingView>
  );
}

/**
 * The empty room's card. W30-G: it said "Three moves" over two sentences; it now lists the three, each under the
 * label of the button that makes it (Raise a topic / Press / Present), numbered like a typed checklist.
 */
function Teach({ say, t, onRaise }: { say: Say; t: (key: string) => string; onRaise?: () => void }) {
  const moves: [InterviewStringKey, string][] = [['interview.raise', 'w30.iv.raise'], ['interview.press', 'w30.iv.press'], ['interview.present', 'w30.iv.present']];
  return (
    <Animated.View entering={FadeIn.duration(300)} style={s.teach} testID="interview-teach">
      <Eyebrow>{say('interview.empty.title')}</Eyebrow>
      {moves.map(([label, line], i) => {
        const link = i === 0 && !!onRaise;
        const row = (
          <>
            <Text style={s.teachNo}>{i + 1}</Text>
            <Text style={s.teachLine}><Text style={[s.teachMove, link && s.teachLink]}>{say(label)}{link ? ' ›' : '.'}</Text> {t(line)}</Text>
          </>
        );
        // W41-C1 (P1#15): the first move's label looked like a button and did nothing; it now is one (it opens the
        // topic list, as the dock's button does). Press and Present need a claim first, so they stay a typed list.
        return link ? (
          <Pressable key={label} onPress={onRaise} style={({ pressed }) => [s.teachRow, s.teachRowTap, pressed && { opacity: 0.7 }]} accessibilityRole="button" accessibilityLabel={`${say(label)}. ${t(line)}`} testID="interview-teach-raise">
            {row}
          </Pressable>
        ) : (
          <View key={label} style={s.teachRow} accessible accessibilityLabel={`${i + 1}. ${say(label)}. ${t(line)}`}>{row}</View>
        );
      })}
    </Animated.View>
  );
}

/** What the press move says under its label: its cost when it pays, otherwise why it is free or closed. */
function pressNote(say: Say, c: ClaimView, cost: string): string {
  switch (c.press) {
    case 'yes': return say('interview.press.yes', { cost });
    case 'free': return say('interview.press.free');
    case 'later': return say('interview.press.later');
    case 'done': return say('interview.press.done');
    case 'none': return say('interview.press.none');
    // Detective assist: the server does not say what pressing yields
    case 'unknown': return say('interview.press.unknown', { cost });
    // assist level (stream G): Detective sends no outcome label, so the move shows only what it costs
    default: return cost;
  }
}

function Dock({
  view, suspect, say, busy, selectedClaim, hasClaims, openCount, availableTopics, askOpen, askText, tone, onTone,
  onStart, onRaise, onPress, onPressBlocked, taught, onPresent, onDeselect, onCycle, onAskToggle, onAskText, onAsk, onExit, onNotebook,
}: {
  view: InterviewScreenProps['view']; suspect: SuspectV2View; say: Say; busy: boolean; selectedClaim?: ClaimView; hasClaims: boolean;
  openCount: number; availableTopics: number; askOpen: boolean; askText: string; tone: AskTone; onTone: (t: AskTone) => void;
  onStart: () => void; onRaise: () => void; onPress: () => void; onPressBlocked: (c: ClaimView) => void; taught: boolean; onPresent: () => void; onDeselect: () => void; onCycle: () => void;
  onAskToggle: () => void; onAskText: (v: string) => void; onAsk: () => void; onExit: () => void; onNotebook: () => void;
}) {
  const { clock } = view;
  const costs = clock.costs;
  const iv = suspect.interview;
  const first = suspect.name.split(' ')[0];

  if (view.phase !== 'investigating') return <Note text={say('interview.closedPhase')} />;

  // co-op: a teammate holds this interview; you follow the log, the moves are theirs (the server says `held`)
  if (iv.heldBy && !iv.heldBy.you) {
    return (
      <View testID="interview-held">
        <Note text={say('interview.heldBy', { name: iv.heldBy.name.split(' ')[0] })} />
        <Button label={say('interview.leave')} kind="secondary" onPress={onExit} style={{ marginTop: space.sm }} />
      </View>
    );
  }

  if (!iv.open) {
    if (iv.refusedToday) return <><Note text={say('interview.refused', { name: first })} tone="bad" /><Button label={say('interview.leave')} kind="secondary" onPress={onExit} /></>;
    if (clock.dayOver) return <><Note text={say(view.mode === 'coop' && !view.room?.isHost ? 'interview.dayOverTeam' : 'interview.dayOver')} tone="warn" /><Button label={say('interview.leave')} kind="secondary" onPress={onExit} /></>;
    if (!suspect.availableNow) {
      const windows = suspect.availability.filter((w) => w.day >= clock.day);
      return (
        <>
          <Note text={say('interview.unavailable')} tone="warn" />
          {windows.map((w) => (
            <Text key={`${w.day}${w.from}`} style={s.window}>
              {say('interview.availability', { d: w.day, from: w.from, to: w.to })}{w.note ? ` · ${w.note}` : ''}
            </Text>
          ))}
          <Button label={say('interview.leave')} kind="secondary" onPress={onExit} style={{ marginTop: space.sm }} />
        </>
      );
    }
    return (
      <>
        {suspect.log.length === 0 ? <Note text={say('interview.start.lead', { name: first })} /> : null}
        {iv.resumeFree ? null : <LowTime say={say} left={clock.remainingToday} need={costs.startInterview} />}
        <Button
          label={iv.resumeFree ? say('interview.start.resume') : `${say('interview.start')} · ${minutes(say, costs.startInterview)}`}
          onPress={onStart} busy={busy} icon="people"
        />
      </>
    );
  }

  if (selectedClaim) {
    return (
      <Animated.View entering={FadeIn.duration(160)} style={{ gap: space.sm }}>
        <View style={s.selRow}>
          <Text style={s.selText} numberOfLines={1}>{quoted(selectedClaim.text, view.locale)}</Text>
          <Pressable hitSlop={12} onPress={onDeselect} accessibilityRole="button" accessibilityLabel={say('interview.deselect')}>
            <Icon name="close" size={16} tint={color.textDim} />
          </Pressable>
        </View>
        <LowTime say={say} left={clock.remainingToday} need={Math.min(costs.press, costs.present)} />
        <View style={s.moves}>
          {/* the press says beforehand whether it pays (PLAYTEST_V2 §7.2) */}
          <Move
            label={say('interview.press')} cost={minutes(say, selectedClaim.pressCost || costs.press)} icon="search" onPress={onPress}
            disabled={busy} blocked={!selectedClaim.canPress} onBlocked={() => onPressBlocked(selectedClaim)}
            note={pressNote(say, selectedClaim, minutes(say, selectedClaim.pressCost || costs.press))}
          />
          <Move label={say('interview.present')} cost={minutes(say, costs.present)} icon="evidence" onPress={onPresent} disabled={busy} primary />
        </View>
      </Animated.View>
    );
  }

  return (
    <View style={{ gap: space.sm }}>
      {hasClaims ? (
        <View style={s.openRow}>
          <Text style={[s.hint, { flex: 1, textAlign: 'left' }]} numberOfLines={4}>
            {openCount === 1 ? say('interview.claim.open1') : say('interview.claim.open', { n: openCount })}{taught ? '' : ` · ${say('interview.claim.hint')}`}
          </Text>
          <Pressable onPress={onCycle} hitSlop={8} style={s.nextBtn} accessibilityRole="button" accessibilityLabel={say('interview.w27.nextClaim')} testID="claim-next">
            <Text style={s.nextText}>{say('interview.claim.next')} ›</Text>
          </Pressable>
        </View>
      ) : null}
      {askOpen ? <ToneRow say={say} tone={tone} onTone={onTone} cost={minutes(say, costs.freeQuestion)} gentleUsed={!!suspect.interview.gentleUsed} /> : null}
      {askOpen ? (
        <View style={s.askRow}>
          <Text style={s.askMargin}>?</Text>
          <TextInput
            value={askText}
            onChangeText={onAskText}
            placeholder={say('interview.ask.placeholder')}
            placeholderTextColor={color.textFaint}
            style={s.input}
            maxLength={600}
            autoFocus
            returnKeyType="send"
            onSubmitEditing={onAsk}
            blurOnSubmit={false}
          />
          {/* the carriage return: send the typed line */}
          <Pressable onPress={onAsk} disabled={busy || !askText.trim()} style={[s.sendBtn, (busy || !askText.trim()) && { opacity: 0.4 }]} accessibilityRole="button" accessibilityLabel={say('interview.ask.send')}>
            <Text style={s.sendKey}>⏎</Text>
          </Pressable>
        </View>
      ) : null}
      <View style={s.moves}>
        <Button
          label={say('interview.raise')} count={availableTopics || undefined}
          onPress={onRaise} icon="bulb" style={{ flex: 1 }} disabled={busy}
          kind={availableTopics ? 'primary' : 'secondary'}
        />
        <Pressable
          onPress={onNotebook}
          style={({ pressed }) => [s.askToggle, pressed && { opacity: 0.8 }]}
          accessibilityRole="button"
          accessibilityLabel={say('interview.notebook.open')}
          testID="interview-notebook-open"
        >
          {/* the notebook inside the room (wave 9); the header's notebook counter opens it too. W27-D: labelled */}
          <Icon name="notebook" size={18} tint={color.text} />
          <Text style={s.tabLabel} numberOfLines={1}>{say('interview.w27.tabNotebook')}</Text>
        </Pressable>
        <Pressable
          onPress={onAskToggle}
          style={({ pressed }) => [s.askToggle, askOpen && s.askToggleOn, pressed && { opacity: 0.8 }]}
          accessibilityRole="button"
          accessibilityLabel={say('interview.ask')}
        >
          <Icon name={askOpen ? 'close' : 'note'} size={17} tint={askOpen ? color.amber : color.text} />
          <Text style={[s.tabLabel, askOpen && { color: color.amber }]} numberOfLines={1}>{say(askOpen ? 'interview.w27.tabClose' : 'interview.w27.tabAsk')}</Text>
        </Pressable>
      </View>
      {!askOpen ? (
        <Pressable onPress={onAskToggle} hitSlop={{ left: 6, right: 6 }} style={s.askLinkBtn} accessibilityRole="button">
          <Text style={s.askLink}>{say('interview.ask')} · {minutes(say, costs.freeQuestion)}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

/**
 * W37-B (DYNAMICS_AUDIT B2, I-1): how the question is asked. Three typed choices on the pad, each with what it costs
 * and what it risks: a plain question, pressing hard (rattles them; if it goes nowhere it costs a patience pip) or
 * going gently (once a day it gives a pip back). Tone never opens a locked topic (the engine's rule).
 */
function ToneRow({ say, tone, onTone, cost, gentleUsed }: { say: Say; tone: AskTone; onTone: (t: AskTone) => void; cost: string; gentleUsed: boolean }) {
  // today's gentle pip already came back (W37-A `interview.gentleUsed`): going gently still calms them, gives none
  const risk = (k: AskTone) => say(k === 'gentle' && gentleUsed ? 'interview.tone.gentle.used' : `interview.tone.${k}.risk`);
  const tones: AskTone[] = ['neutral', 'firm', 'gentle'];
  // W38-F: the true price: a plain or gentle question that reaches nothing is free, a firm one is charged regardless
  const costOf = (k: AskTone) => say(k === 'firm' ? 'interview.tone.cost.always' : 'interview.tone.cost.lands', { m: cost });
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={say('interview.tone.title')} testID="ask-tones">
      <Text style={s.toneTitle}>{say('interview.tone.title')}</Text>
      <View style={s.tones}>
        {tones.map((k) => {
          const on = tone === k;
          return (
            <Pressable
              key={k} onPress={() => onTone(k)} accessibilityRole="radio" {...a11yState({ checked: on })}
              accessibilityLabel={`${say(`interview.tone.${k}`)}. ${costOf(k)}, ${say(`interview.tone.${k}.effect`)}. ${risk(k)}`}
              style={({ pressed }) => [s.tone, on && s.toneOn, k === 'firm' && on && s.toneFirm, pressed && { opacity: 0.85 }]}
              testID={`ask-tone-${k}`}
            >
              <Text style={[s.toneLabel, on && { color: k === 'firm' ? color.burgundyBright : color.amber }]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.75}>{say(`interview.tone.${k}`)}</Text>
              <Text style={s.toneNote} numberOfLines={4}>{costOf(k)} · {say(`interview.tone.${k}.effect`)}</Text>
              <Text style={[s.toneRisk, k === 'firm' && { color: 'rgba(214,92,98,0.9)' }, k === 'gentle' && !gentleUsed && { color: color.amber }]} numberOfLines={4}>{risk(k)}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Move({ label, cost, icon, onPress, disabled, blocked, onBlocked, primary, note }: {
  label: string; cost: string; icon: 'search' | 'evidence'; onPress: () => void; disabled?: boolean; primary?: boolean; note?: string;
  /** W41-C1 (P1#15): the move cannot pay now; it stays dimmed but a tap says why (onBlocked) instead of doing nothing */
  blocked?: boolean; onBlocked?: () => void;
}) {
  return (
    <Pressable
      onPress={blocked ? onBlocked : onPress}
      disabled={disabled}
      accessibilityRole="button"
      {...a11yState({ disabled: !!disabled })}
      accessibilityLabel={`${label}, ${note ?? cost}`}
      style={({ pressed }) => [s.move, primary && s.movePrimary, { opacity: disabled || blocked ? (pressed ? 0.3 : 0.4) : pressed ? 0.85 : 1 }]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icon name={icon} size={17} tint={color.text} />
        <Text style={s.moveLabel}>{label}</Text>
      </View>
      {/* the note's two halves on two lines ("bedava" / "yeni bilgi yok"): the Turkish ones do not fit half a
          375 pt dock on one line and were cut (PLAYTEST_V4 §7.5) */}
      <Text style={s.moveCost} numberOfLines={2}>{(note ?? cost).replace(' · ', '\n')}</Text>
    </Pressable>
  );
}

function Note({ text, tone }: { text: string; tone?: 'warn' | 'bad' }) {
  return <Text style={[s.note, tone === 'warn' && { color: color.amber }, tone === 'bad' && { color: color.burgundyBright }]}>{text}</Text>;
}

function LowTime({ say, left, need }: { say: Say; left: number; need: number }) {
  if (left >= need * 2) return null;
  return <Text style={[s.note, { color: left < need ? color.burgundyBright : color.amber }]}>{say('interview.lowTime', { n: left })}{left < need ? ` ${say('interview.reason.no_time')}` : ''}</Text>;
}

/**
 * A chip that flies from the dock to the notebook counter when facts or evidence are gained. W18-J: it pops up
 * where the answer is (a beat to read it), then arcs into the counter and shrinks as it goes in; the counter ticks
 * on arrival (FLY_MS). Reduce motion: it shows in place and fades, it does not travel.
 */
function FlyChip({ fly, frame, say }: { fly: { n: number; key: number } | null; frame: { w: number; h: number; header: number; dock: number }; say: Say }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  useEffect(() => {
    if (!fly) return;
    p.value = 0;
    p.value = withTiming(1, { duration: FLY_MS + 60, easing: Easing.bezier(0.45, 0, 0.3, 1) });
  }, [fly?.key]); // eslint-disable-line react-hooks/exhaustive-deps
  const from = { x: frame.w / 2 - 50, y: frame.h - frame.dock - 70 };
  const to = { x: frame.w - 110, y: frame.header - 40 };
  const st = useAnimatedStyle(() => {
    const v = p.value;
    const fade = v === 0 || v === 1 ? 0 : interpolate(v, [0, 0.08, 0.86, 1], [0, 1, 1, 0], 'clamp');
    if (reduce) return { opacity: fade, transform: [{ translateX: from.x }, { translateY: from.y }] };
    const t = interpolate(v, [0, 0.22, 1], [0, 0, 1], 'clamp');
    return {
      opacity: fade,
      transform: [
        { translateX: from.x + (to.x - from.x) * t },
        { translateY: from.y + (to.y - from.y) * t - Math.sin(t * Math.PI) * 36 },
        { scale: interpolate(v, [0, 0.08, 0.22, 1], [0.8, 1.06, 1, 0.55], 'clamp') },
        { rotate: `${-2 + t * 6}deg` },
      ],
    };
  });
  if (!fly) return null;
  return (
    <Animated.View pointerEvents="none" style={[s.fly, st]}>
      <Icon name="note" size={14} tint={color.ink} />
      <Text style={s.flyText}>{say('interview.fx.notebook', { n: fly.n })}</Text>
    </Animated.View>
  );
}

/** How long a found item takes to reach the notebook counter (the counter ticks then). */
export const FLY_MS = 640;

/** W27-D: what the room says back is a typed chit of paper slid across the table; its left edge carries the tone */
const bannerEdge: Record<Tone, string> = { good: color.amber, info: color.inkDim, warn: color.stamp, bad: color.stamp };
const bannerTone: Record<Tone, object> = {
  good: { borderLeftColor: color.amber }, info: { borderLeftColor: color.inkDim }, warn: { borderLeftColor: color.stamp }, bad: { borderLeftColor: color.stamp },
};

/** how long the break holds the stage: the card slam, the stroke through the claim, the margin note, a beat to read */
const BREAK_STAGE_MS = 3400;

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bg },
  column: { flex: 1, width: '100%', maxWidth: 760, alignSelf: 'center' },
  scroll: { paddingHorizontal: space.lg, paddingTop: space.lg, paddingBottom: space.xxl, gap: space.lg },
  thinking: { fontFamily: font.serifItalic, fontSize: 14, color: color.textFaint },
  teach: { borderWidth: 1, borderColor: color.border, borderStyle: 'dashed', borderRadius: radius.md, padding: space.md, gap: 6 },
  teachLine: { flex: 1, fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.textDim },
  teachRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space.sm },
  teachNo: { width: 18, fontFamily: font.monoMedium, fontSize: 12, lineHeight: 20, color: color.amber, textAlign: 'right' },
  teachMove: { fontFamily: font.sansMedium, color: color.text },
  teachLink: { color: color.amber, textDecorationLine: 'underline', textDecorationColor: 'rgba(184,154,98,0.5)' },
  teachRowTap: { minHeight: 44, alignItems: 'center' },
  banner: {
    position: 'absolute', left: space.lg + 6, right: space.lg + 6, borderLeftWidth: 3, borderRadius: 2, backgroundColor: color.paper,
    paddingHorizontal: space.md, paddingVertical: 9, transform: [{ rotate: '-0.6deg' }],
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 6,
  },
  bannerText: { fontFamily: font.serif, fontSize: 15.5, lineHeight: 20, color: color.ink },
  bannerSub: { fontFamily: font.mono, fontSize: 11, lineHeight: 15, letterSpacing: 0.3, color: color.inkDim, marginTop: 2 },
  bannerTear: { position: 'absolute', right: 0, top: 0, bottom: 0, width: 3, opacity: 0.25 },
  dock: {
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.border, paddingHorizontal: space.lg, paddingTop: space.md,
    backgroundColor: color.bg, gap: space.sm,
  },
  note: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.textDim, textAlign: 'center' },
  window: { fontFamily: font.mono, fontSize: 12, color: color.textDim, textAlign: 'center' },
  hint: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 1, color: color.textFaint, textAlign: 'center', textTransform: 'uppercase' },
  openRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  // W27-D: a pencilled "next" in the margin, not a pager button (the hit area stays 44 pt)
  nextBtn: { minHeight: 44, minWidth: 56, justifyContent: 'center', alignItems: 'flex-end', paddingLeft: 8 },
  nextText: { fontFamily: font.serifItalic, fontSize: 16, color: color.amber, textDecorationLine: 'underline', textDecorationColor: 'rgba(184,154,98,0.5)' },
  selRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  selText: { flex: 1, fontFamily: font.serifItalic, fontSize: 14, color: color.amber },
  moves: { flexDirection: 'row', gap: space.sm },
  move: {
    flex: 1, minHeight: 58, borderRadius: radius.md, borderWidth: 1, borderColor: color.border, backgroundColor: color.surface,
    alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: space.sm,
  },
  movePrimary: { backgroundColor: color.burgundy, borderColor: color.burgundy },
  moveLabel: { fontFamily: font.sansBold, fontSize: 15, color: color.text },
  moveCost: { fontFamily: font.mono, fontSize: 11, lineHeight: 14, color: 'rgba(232,229,222,0.7)', textAlign: 'center', alignSelf: 'stretch' },
  // W27-D: two labelled tabs (a notebook, a pencil for your own question) instead of bare icon squares
  askToggle: {
    // W39-A: a floor, not a fixed width: at large text "Notebook" / "Schließen" widen the tab instead of being cut
    minWidth: 64, paddingHorizontal: 6, minHeight: 48, borderRadius: radius.md, borderWidth: 1, borderColor: color.border, backgroundColor: color.surface,
    alignItems: 'center', justifyContent: 'center', gap: 2, paddingVertical: 4,
  },
  askToggleOn: { borderColor: color.amber, backgroundColor: 'rgba(184,154,98,0.08)' },
  tabLabel: { fontFamily: font.sansMedium, fontSize: 10.5, color: color.textDim },
  askMargin: { fontFamily: font.serifItalic, fontSize: 20, color: color.burgundyBright, width: 14, textAlign: 'center' },
  sendKey: { fontFamily: font.monoMedium, fontSize: 20, color: color.ink, marginTop: -2 },
  // W39-A: the line is ~19 pt tall; its box grows to 44 (a little up into the 8 pt gap, the rest into the dock's foot)
  askLinkBtn: { alignSelf: 'center', paddingTop: 6, marginTop: -6, paddingBottom: 24, marginBottom: -24 },
  askLink: { fontFamily: font.mono, fontSize: 11, letterSpacing: 0.6, color: color.textFaint },
  askRow: { flexDirection: 'row', gap: space.sm, alignItems: 'center' },
  toneTitle: { fontFamily: font.mono, fontSize: 10, letterSpacing: 1.1, color: color.textFaint, textTransform: 'uppercase', marginBottom: 6 },
  tones: { flexDirection: 'row', gap: 6 },
  tone: {
    flex: 1, minHeight: 64, borderRadius: radius.md, borderWidth: 1, borderColor: color.border, backgroundColor: color.surface,
    paddingHorizontal: 7, paddingVertical: 6, gap: 1,
  },
  toneOn: { borderColor: color.amber, backgroundColor: 'rgba(184,154,98,0.10)' },
  toneFirm: { borderColor: color.burgundyBright, backgroundColor: 'rgba(158,47,53,0.14)' },
  toneLabel: { fontFamily: font.sansBold, fontSize: 13.5, color: color.text },
  toneNote: { fontFamily: font.mono, fontSize: 10, lineHeight: 13, color: 'rgba(232,229,222,0.72)' },
  toneRisk: { fontFamily: font.mono, fontSize: 10, lineHeight: 13, color: color.textFaint },
  // W27-D: a typed line on a ruled pad: no box, a rule under the words
  input: {
    flex: 1, minHeight: 44, borderBottomWidth: 1, borderBottomColor: 'rgba(184,154,98,0.55)',
    paddingHorizontal: 2, fontFamily: font.mono, fontSize: 15, color: color.text,
  },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: color.paper, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: color.paperEdge },
  fly: {
    position: 'absolute', left: 0, top: 0, flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: color.paper, borderRadius: radius.md, paddingHorizontal: 10, paddingVertical: 6,
  },
  flyText: { fontFamily: font.monoMedium, fontSize: 12, color: color.ink },
});
