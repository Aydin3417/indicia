// The finale (PLAN §3.6): choose whom to charge (point of no return), confrontation rounds answered with
// chips (2 tries each), wrong-culprit collapse, the verdict with three stars, and the debrief.
// One beat per screen; the action sits at the bottom, in thumb reach.
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ComponentRef, type ReactNode, type RefObject } from 'react';
import { AccessibilityInfo, Image, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { FaceCrop, PortraitPrint } from '../../art/components';
import { altText, coverArt, faceCentre, finaleStage, hasStages, portraitArt, preload, STAGES } from '../../art';
import { DrawnCover } from '../../art/fallback';
import Svg, { Defs, LinearGradient as SvgGradient, Rect as SvgRect, Stop } from 'react-native-svg';
import { FillBar, InkStamp, useBump, usePushIn, useReduceMotion } from '../../feel/juice';
import { api } from '../../api/client';
import Animated, { Easing, SlideInDown, useAnimatedStyle, useSharedValue, withDelay, withTiming, withSequence, withSpring } from 'react-native-reanimated';
import type { ChipView, Composure, FinaleRoundView, InvestigationView, OffenceKind, SuspectV2View, V2Event } from '../../../shared/api';
import { color, font, radius, space } from '../../theme/tokens';
import { Btn, Chip, Eyebrow, LandingStamp, LangRoot, MoreText, Rise, duration, feel, fmt, useShake, type AnyChip } from '../deduction/kit';
import { chipIndex } from '../deduction/chips';
import { failureText, isOk, type Act, type Translate } from '../deduction/types';
import { hydrateSessionMemory, useSessionMemory } from '../../state/session';
import { Notebook } from '../notebook/Notebook';
import { PROSECUTOR_ART, rankInsignia } from '../../theme/keyArt';
import { ConfessionBeat } from './Confession';
import { InkHold } from './InkHold';
import { finaleFloor, missLineOf, onRecordOf } from './memory';
import { Reconstruction, clueTally } from './Reconstruction';
import { Grain, HeightLines, LampPool, M, Ruled, Sheet, TypedRow, WaxSeal } from './material';
import { playSound } from '../../sound';
import { useMusic, verdictMusic } from '../../sound/music';
import { router } from 'expo-router';
import { goHq } from '../../state/nav';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Scrim } from '../../components/Scrim';
import { PaperSlip, RubberStamp, upper } from '../../components/paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RANK_SEEN } from '../../state/rankSeen';
import { useT } from '../../i18n';
import { nestQuotes, quoted } from '../../i18n/plural';
import { useHq } from '../../state/hq';
import { usePrefs } from '../../state/prefs';
import { nextCase } from '../../state/catalog';
import { HqDailyCard, useDaily } from '../daily/HqDailyCard';
import { VerdictShareButton } from '../share/ShareButtons';
import { PerkUnlocked, VerdictMedals } from '../career/Career';
import { Icon } from '../../components/Icon';
import { firstCaseSkills, nextCaseMeta } from '../ftue/ftue';
import { a11yState } from '../a11y/state';

export interface FinaleScreenProps {
  view: InvestigationView;
  act: Act;
  onDone: () => void;
  t: Translate;
  /** optional: every server event, for the shell's own feedback */
  onEvent?: (event: V2Event) => void;
  /** wave 10: back to the open investigation after a charge was thrown out (defaults to onDone) */
  onReopen?: () => void;
}

type Beat =
  | { k: 'intro' }
  | { k: 'choose' }
  | { k: 'confirm'; id: string }
  | { k: 'prelude' }
  | { k: 'round' }
  | { k: 'reaction'; roundId: string }
  /** wave 10: the accused's counter-move was settled (rebutted or it overturned the round) */
  | { k: 'counterReaction' }
  /** wave 10: the prosecutor threw a first wrong charge out; the case stays open */
  | { k: 'thrown'; id: string; name: string; defence?: string; message?: string; cost: number }
  | { k: 'collapseDefence' }
  | { k: 'collapse' }
  | { k: 'confession' }
  | { k: 'verdict' }
  | { k: 'debrief' };

function initialBeat(view: InvestigationView): Beat {
  // W17: a confession the player never read (the app closed on the last reaction) plays again before the verdict
  if (view.phase === 'closed' && view.result?.outcome === 'confession' && view.finale?.confession && view.finale.confessionSeen === false) return { k: 'confession' };
  // W34-P: a reload on the debrief comes back to the debrief (laid out whole), not to the verdict
  if (view.phase === 'closed' && view.result && usePrefs.getState().debriefed.includes(view.sessionId)) return { k: 'debrief' };
  if (view.phase === 'closed' && view.result) return { k: 'verdict' };
  if (view.phase === 'finale' && view.finale) return { k: 'round' };
  return { k: 'intro' };
}

export function FinaleScreen({ view, act, onDone, t, onEvent, onReopen }: FinaleScreenProps) {
  const [beat, setBeat] = useState<Beat>(() => initialBeat(view));
  // the debrief this screen opened on (a reload) was already watched: it starts laid out whole, at the end
  const [resumedDebrief] = useState(() => beat.k === 'debrief');
  // W27-D: the item just put on the table, so the round's stamp lands on that card (not on the face)
  const [played, setPlayed] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // W41-C1 (P1#8, P2#14): a wrong answer lets the accused collect themselves for a beat: the face goes back one stage
  // (a flicker of relief) and then returns. Bumped by Round on a miss.
  const [steady, setSteady] = useState(0);
  useEffect(() => {
    if (!steady) return;
    const h = setTimeout(() => setSteady(0), 1600);
    return () => clearTimeout(h);
  }, [steady]);

  const run: Act = async (path, body) => {
    setBusy(true);
    setError(null);
    const r = await act(path, body);
    setBusy(false);
    if (isOk(r)) onEvent?.(r.event);
    else { const m = failureText(r); if (m) setError(m); }
    return r;
  };

  const suspect = (id?: string) => view.suspects.find((x) => x.id === id);

  const charge = async (accusedId: string) => {
    const r = await run('/finale', { accusedId });
    if (!isOk(r)) return;
    if (r.event.outcome === 'thrown_out') {
      feel('warning');
      playSound('star_dim');
      const name = view.accusable.find((a) => a.id === accusedId)?.name ?? accusedId;
      setBeat({ k: 'thrown', id: accusedId, name, defence: r.event.line?.text, message: r.event.message, cost: r.event.cost });
      return;
    }
    // W18-J: no second thud here, the hold already landed one as the charge was committed
    if (r.event.outcome === 'wrongful') setBeat({ k: 'collapseDefence' });
    else setBeat({ k: 'prelude' });
  };

  // co-op, not the lead: the lead's answers move the rounds on; when the case closes, follow to the verdict
  const follower = view.mode === 'coop' && !view.room?.isHost;
  useEffect(() => {
    if (follower && view.result && beat.k === 'round') setBeat(view.result.outcome === 'confession' && view.finale?.confession ? { k: 'confession' } : { k: 'verdict' });
  }, [follower, view.result, view.finale?.confession, beat.k]);

  // W17: the confession counts as read once the player moves on from it (free; until then a reopen replays it)
  const markSeen = () => {
    if (view.finale?.confessionSeen === false) act('/finale/seen').catch(() => undefined);
  };

  // W37-B (B5, A8): after a weak or wrongful close the file can be reopened once from the morning of the last day
  // played (the server says so with `result.rewind`); that run can no longer earn the Proof star
  const rewind = async () => {
    const r = await run('/rewind', {});
    if (!isOk(r)) return;
    feel('medium');
    playSound('folder');
    (onReopen ?? onDone)();
  };

  const afterRound = () => {
    if (view.result) setBeat(view.result.outcome === 'confession' && view.finale?.confession ? { k: 'confession' } : { k: 'verdict' });
    else setBeat({ k: 'round' });
  };

  let body: ReactNode;
  switch (beat.k) {
    case 'intro':
      body = <Intro view={view} t={t} onNext={() => setBeat({ k: 'choose' })} onLater={view.phase === 'investigating' || (view.phase === 'awaiting_finale' && lateWork(view)) ? onDone : undefined} />;
      break;
    case 'choose':
      body = <Choose view={view} t={t} onPick={(id) => setBeat({ k: 'confirm', id })} onBack={() => setBeat({ k: 'intro' })} />;
      break;
    case 'confirm':
      body = (
        <Confirm
          view={view} t={t} id={beat.id} suspect={suspect(beat.id)} busy={busy} error={error}
          onCharge={() => charge(beat.id)} onBack={() => setBeat({ k: 'choose' })}
        />
      );
      break;
    case 'prelude':
      body = <Prelude view={view} t={t} suspect={suspect(view.finale?.accusedId)} onNext={() => setBeat({ k: 'round' })} />;
      break;
    case 'round':
      body = view.finale ? (
        <Round
          key={`${view.finale.roundIndex}${view.finale.counter?.status === 'current' ? '-counter' : ''}`}
          view={view} t={t} act={run} busy={busy} error={error} suspect={suspect(view.finale.accusedId)}
          onMiss={() => setSteady(Date.now())}
          onDecided={(roundId, label) => { setPlayed(label ?? null); setBeat(roundId === COUNTER ? { k: 'counterReaction' } : { k: 'reaction', roundId }); }}
        />
      ) : null;
      break;
    case 'reaction': {
      const r = view.finale?.rounds.find((x) => x.id === beat.roundId);
      body = r ? <Reaction view={view} t={t} round={r} suspect={suspect(view.finale?.accusedId)} last={!!view.result} onNext={afterRound} played={played} /> : null;
      break;
    }
    case 'counterReaction':
      body = view.finale?.counter ? <CounterReaction view={view} t={t} suspect={suspect(view.finale.accusedId)} last={!!view.result} onNext={afterRound} played={played} /> : null;
      break;
    case 'thrown':
      body = <ThrownOut view={view} t={t} beat={beat} onReopen={onReopen ?? onDone} />;
      break;
    case 'collapseDefence':
      body = (
        <Beat
          eyebrow={t('finale.collapse.eyebrow')}
          action={<Btn label={t('finale.continue')} onPress={() => setBeat({ k: 'collapse' })} />}
        >
          <Portrait s={suspect(view.finale?.accusedId)} name={view.finale?.accusedName} />
          <Quote text={view.finale?.collapse?.defence ?? ''} t={t} />
        </Beat>
      );
      break;
    case 'collapse':
      body = (
        <Beat eyebrow={t('finale.collapse.eyebrow')} action={<Btn label={t('finale.toVerdict')} onPress={() => setBeat({ k: 'verdict' })} />}>
          <View style={{ marginTop: space.xxl }}>
            <LandingStamp label={t('finale.stamp.collapse')} onLanded={() => feel('warning')} />
          </View>
          <Rise delay={400}><Text style={s.big}>{view.finale?.collapse?.text}</Text></Rise>
        </Beat>
      );
      break;
    case 'confession':
      // W27-D: the strongest writing in the game gets the whole screen, typed line by line over the dimmed print
      body = (
        <ConfessionBeat
          text={nestQuotes(view.finale?.confession ?? '', view.locale)} lang={view.locale}
          name={suspect(view.finale?.accusedId)?.name ?? view.finale?.accusedName}
          eyebrow={t('finale.w27.statement')} stamp={t('finale.stamp.statement')} next={t('finale.toVerdict')}
          recordedAt={view.clock.timeLabel}
          onNext={() => { markSeen(); setBeat({ k: 'verdict' }); }}
        />
      );
      break;
    case 'verdict':
      body = view.result ? (
        <Verdict
          view={view} t={t} onNext={() => { usePrefs.getState().markDebriefed(view.sessionId); setBeat({ k: 'debrief' }); }}
          rewind={view.result.rewind && view.mode !== 'coop' ? { day: view.result.rewind.day, busy, error, onPress: rewind } : undefined}
        />
      ) : null;
      break;
    case 'debrief':
      body = view.result ? <Debrief view={view} t={t} onDone={onDone} resumed={resumedDebrief} /> : null;
      break;
  }

  // the accused, full-bleed behind the confrontation, cracking as rounds are won (ART_BIBLE §7, finale)
  const accusedId = beat.k === 'confirm' || beat.k === 'thrown' ? beat.id : view.finale?.accusedId ?? view.result?.accusedId;
  const backdropBeat = ['confirm', 'prelude', 'round', 'reaction', 'counterReaction', 'confession', 'collapseDefence', 'verdict', 'thrown'].includes(beat.k);
  // before a name is given (and in the debrief) the case's own poster sits behind the prosecutor's words
  // (W20-A: a case without its poster gets its drawn cover here too)
  // W27-D: the intro is the prosecutor's office (her print, lamp-lit) and the line-up is its own wall
  const coverBeat = beat.k === 'collapse';
  const officeBeat = beat.k === 'intro';
  const won = view.finale?.rounds.filter((r) => r.status === 'won').length ?? 0;
  const wrongful = !!view.finale?.collapse || view.result?.outcome === 'wrongful';
  const rounds = view.finale?.rounds ?? [];
  const lastRound = rounds.length > 0 && rounds[rounds.length - 1].status !== 'pending';
  const fromRounds = finaleStage(won, rounds.length, beat.k === 'confession' || view.result?.outcome === 'confession');
  // W41-C1 (P1#3): the finale remembers the interview. The accused does not sit down composed again after the
  // interview broke them: the face starts from how far they slipped there (their composure and the claims broken), held
  // one short of "breaking" until the last round so the confession still has somewhere to go.
  // W41-E: the finale view carries the accused's composure as the interviews left it (else the suspect's own)
  const accusedNow = suspect(accusedId);
  const fComposure = (view.finale as { composure?: Composure } | undefined)?.composure;
  const floor = finaleFloor(accusedNow ? { ...accusedNow, composure: fComposure ?? accusedNow.composure } : undefined, lastRound);
  const base: Composure = beat.k === 'confirm' || beat.k === 'thrown' || wrongful ? 'composed'
    : STAGES.indexOf(floor) > STAGES.indexOf(fromRounds) ? floor : fromRounds;
  // a miss: one stage back for the beat (never on the confession or the verdict)
  const stage: Composure = steady && beat.k === 'round' ? STAGES[Math.max(0, STAGES.indexOf(base) - 1)] : base;
  useEffect(() => {
    if (accusedId && hasStages(accusedId)) preload(STAGES.map((st) => portraitArt(accusedId, st)));
  }, [accusedId]);

  // wave 10 (ui.md D1/C5): the print's geometry, so the caption panel starts under the mouth (lower still when the
  // breaking gesture is in the picture) and a won round's stamp lands on the face itself
  const { width: winW, height: winH } = useWindowDimensions();
  const printW = Math.min(winW, 560);
  const printH = Math.min(winH, Math.round(printW * 4 / 3));
  const [, faceY] = faceCentre(accusedId);
  // the breaking gesture is the point of the last reaction and the confession; the verdict needs the room for its stars
  const gesture = stage === 'breaking' && (beat.k === 'reaction' || beat.k === 'confession');
  const panelTop = officeBeat ? Math.round(Math.min(printH * 0.66, winH * 0.5))
    : beat.k === 'verdict' ? Math.round(Math.min(printH * 0.34, winH * 0.3))
    : Math.round(Math.min(printH * (gesture ? 0.8 : faceY + 0.24), winH * 0.62));
  // the face changes after the stamp has landed, not under it (a beat, then the new expression)
  const shownStage = useLaggedStage(stage, beat.k === 'reaction' ? 520 : 0);
  const reacted = beat.k === 'reaction' ? view.finale?.rounds.find((x) => x.id === beat.roundId) : undefined;
  // W27-D: a won round pushes in on the face (the reaction shows there); its stamp lands on the answer card
  const pushKey = reacted?.status === 'won' ? reacted.id : beat.k === 'counterReaction' && view.finale?.counter?.status === 'won' ? 'counter' : undefined;
  const portrait = backdropBeat && !!accusedId && !!portraitArt(accusedId);
  // the confession and the verdict sit over the print at 40 %
  const dim = beat.k === 'confession' || beat.k === 'verdict' ? 0.6 : 0;

  return (
    <LangRoot lang={view.locale} style={s.root}>
      {portrait ? <Backdrop id={accusedId!} stage={shownStage} pushKey={pushKey} dim={dim} /> : null}
      {coverBeat ? <CoverBackdrop caseId={view.case.id} caseNumber={view.case.caseNumber} /> : null}
      {officeBeat ? <OfficeBackdrop alt={altText(PROSECUTOR_ART.alt, view.locale)} /> : null}
      <BackdropContext.Provider value={portrait || officeBeat ? 'portrait' : coverBeat ? 'cover' : null}>
        <PanelTop.Provider value={panelTop}>{body}</PanelTop.Provider>
      </BackdropContext.Provider>
    </LangRoot>
  );
}

const BackdropContext = createContext<'portrait' | 'cover' | null>(null);
/** where the caption panel starts over the portrait (window y) */
const PanelTop = createContext<number>(0);

/** `stage`, applied `delay` ms after it changes (0 = at once). */
function useLaggedStage(stage: Composure, delay: number): Composure {
  const [shown, setShown] = useState(stage);
  useEffect(() => {
    if (stage === shown) return;
    if (!delay) { setShown(stage); return; }
    const h = setTimeout(() => setShown(stage), delay);
    return () => clearTimeout(h);
  }, [stage, delay, shown]);
  return shown;
}

/** The case poster behind the prosecutor's office beats, darker than a portrait (it carries no face to read). */
function CoverBackdrop({ caseId, caseNumber }: { caseId: string; caseNumber?: string }) {
  const { width, height } = useWindowDimensions();
  const art = coverArt(caseId);
  const w = Math.min(width, 520);
  const h = w * (art ? art.h / art.w : 4 / 3);
  // the poster sits at the foot, above the action bar; its own empty dark top runs under the words
  const top = Math.max(0, height - h - 150);
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {art ? <Image source={art.src} style={{ position: 'absolute', left: (width - w) / 2, top, width: w, height: h }} resizeMode="cover" />
        : <DrawnCover caseId={caseId} caseNumber={caseNumber} width={w} height={h} clearTop={0.22} clearBottom={0.04} style={{ position: 'absolute', left: (width - w) / 2, top }} />}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(12,13,14,0.5)' }]} />
    </View>
  );
}

/**
 * The accused's portrait across the top of the screen. Wave 10 (ui.md D1): its last 30 % fades into the page instead
 * of ending in a hard edge, it is darkened less (the caption panel carries its own dark ground), and on a breaking
 * face it is framed lower so the tell gesture stays in the picture. `pushKey` pushes the print in (a won round).
 */
function Backdrop({ id, stage, pushKey, dim = 0 }: { id: string; stage: Composure; pushKey?: string; dim?: number }) {
  const { width, height } = useWindowDimensions();
  // the whole head and the lamp, as drawn: the print at the screen's width (capped on wide screens), the words below
  const w = Math.min(width, 560);
  const h = Math.min(height, Math.round(w * 4 / 3));
  const [, fy] = faceCentre(id);
  // W27-D: a won round pushes in on the face and holds there a beat (the reaction is the face, not a stamp on it)
  const push = usePushIn(pushKey, 1.06, { inMs: 450, holdMs: 700, outMs: 800, originY: fy, height: h });
  const veil = useSharedValue(dim);
  useEffect(() => { veil.value = withTiming(dim, { duration: 600, easing: Easing.inOut(Easing.quad) }); }, [dim, veil]);
  const veilSt = useAnimatedStyle(() => ({ opacity: veil.value }));
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none" testID="finale-backdrop">
      <Animated.View style={[{ position: 'absolute', top: 0, left: (width - w) / 2, width: w, height: h }, push]}>
        <PortraitPrint id={id} stage={stage} width={w} height={h} anchorY={stage === 'breaking' ? 0.45 : 0.3} />
        <Svg width={w} height={h} style={StyleSheet.absoluteFill}>
          <Defs>
            <SvgGradient id="finaleFade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color.bg} stopOpacity="0" />
              <Stop offset="0.66" stopColor={color.bg} stopOpacity="0" />
              <Stop offset="0.86" stopColor={color.bg} stopOpacity="0.72" />
              <Stop offset="1" stopColor={color.bg} stopOpacity="1" />
            </SvgGradient>
          </Defs>
          <SvgRect x="0" y="0" width={w} height={h} fill="url(#finaleFade)" />
        </Svg>
      </Animated.View>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(12,13,14,0.22)' }]} />
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: '#0A0B0C' }, veilSt]} />
    </View>
  );
}

/**
 * W27-D: the prosecutor's office. Her print across the top as the accused's is in the confrontation, warmed by her
 * desk lamp (a slow breathing pool of light from the lamp in the picture), fading into the dark desk where her file
 * lies. Reduce motion: the light holds still.
 */
function OfficeBackdrop({ alt }: { alt: string }) {
  const { width, height } = useWindowDimensions();
  const reduce = useReduceMotion();
  const w = Math.min(width, 560);
  const h = Math.min(height, Math.round(w * 4 / 3));
  const glow = useSharedValue(0.85);
  useEffect(() => {
    if (reduce) return;
    let alive = true;
    const step = () => {
      if (!alive) return;
      glow.value = withTiming(0.7 + Math.random() * 0.3, { duration: 1400 + Math.random() * 1400, easing: Easing.inOut(Easing.sin) });
      setTimeout(step, 1800 + Math.random() * 1200);
    };
    step();
    return () => { alive = false; };
  }, [reduce, glow]);
  const glowSt = useAnimatedStyle(() => ({ opacity: glow.value }));
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none" testID="finale-office">
      <View style={{ position: 'absolute', top: 0, left: (width - w) / 2, width: w, height: h }}>
        <Image source={PROSECUTOR_ART.src} style={{ width: w, height: h }} resizeMode="cover" accessibilityLabel={alt} />
        <Animated.View style={[StyleSheet.absoluteFill, glowSt]}><LampPool cx="15%" cy="17%" r="62%" strength={0.3} id="officeLamp" /></Animated.View>
        <Svg width={w} height={h} style={StyleSheet.absoluteFill}>
          <Defs>
            <SvgGradient id="officeFade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color.bg} stopOpacity="0" />
              <Stop offset="0.5" stopColor={color.bg} stopOpacity="0" />
              <Stop offset="0.78" stopColor={color.bg} stopOpacity="0.8" />
              <Stop offset="1" stopColor={color.bg} stopOpacity="1" />
            </SvgGradient>
          </Defs>
          <SvgRect x="0" y="0" width={w} height={h} fill="url(#officeFade)" />
        </Svg>
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────── layout pieces

function Beat({ eyebrow, children, action, scroll = true, scrollRef }: { eyebrow?: string; children: ReactNode; action?: ReactNode; scroll?: boolean; scrollRef?: RefObject<ComponentRef<typeof ScrollView> | null> }) {
  // over the accused's portrait the words start below the face, on a dark caption panel
  const over = useContext(BackdropContext);
  const panelTop = useContext(PanelTop);
  const inner = (
    <>
      {eyebrow ? <Eyebrow tint={over ? color.textDim : undefined}>{eyebrow}</Eyebrow> : null}
      {children}
    </>
  );
  // W27-D: over a print the words sit on a soft fall-off into the page (the table edge), not in a dark box
  const content = over === 'portrait' ? (
    <View style={s.panel}>
      <View style={s.panelFade} pointerEvents="none"><Scrim stops={[[0, 0], [0.22, 0.78], [0.42, 0.94], [1, 0.96]]} /></View>
      {inner}
    </View>
  ) : inner;
  const safe = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      {scroll ? (
        <ScrollView ref={scrollRef} contentContainerStyle={[s.page, over === 'portrait' ? { paddingTop: panelTop } : null, action ? { paddingBottom: 132 + safe.bottom } : null]} showsVerticalScrollIndicator={false}>{content}</ScrollView>
      ) : <View style={[s.page, { flex: 1 }]}>{content}</View>}
      {/* W26-L: the page melts into the action bar (no hard rule), and the bar clears the home indicator */}
      {action ? (
        <View style={[s.action, { paddingBottom: space.lg + safe.bottom }]}>
          <View style={s.actionFade} pointerEvents="none"><Scrim stops={[[0, 0], [1, 1]]} /></View>
          <View style={s.column}>{action}</View>
        </View>
      ) : null}
    </View>
  );
}

function Portrait({ s: sus, name, small, sub }: { s?: SuspectV2View; name?: string; small?: boolean; sub?: boolean }) {
  const size = small ? 46 : 64;
  const over = useContext(BackdropContext);
  const initials = sus?.initials ?? (name ?? '?').split(' ').map((w) => w[0]).join('').slice(0, 2);
  return (
    <View style={[s.portraitRow, small && { marginTop: sub ? 0 : space.md }]}>
      {/* over the full portrait the face is already there; elsewhere (the list of names) a crop stands in */}
      {over === 'portrait' ? null : <FaceCrop id={sus?.id ?? ''} size={size} initials={initials} tone={sus?.portraitTone} />}
      <View style={{ flex: 1 }}>
        <Text style={small ? s.nameSmall : s.name}>{sus?.name ?? name}</Text>
        {sus && (!small || sub) ? <Text style={s.dim}>{sus.relationship}</Text> : null}
      </View>
    </View>
  );
}

function Quote({ text, t, delay = 0, tint }: { text: string; t: Translate; delay?: number; tint?: string }) {
  return (
    <Rise delay={delay} style={s.quoteBox}>
      <Text style={s.quoteMark}>“</Text>
      <MoreText style={[s.quote, tint ? { color: tint } : null]} moreLabel={t('finale.more')} lessLabel={t('finale.less')} lines={8}>{text}</MoreText>
    </Rise>
  );
}

// ─────────────────────────────────────────────────────────── before the charge

/** W30-G: sessions whose prosecutor paragraph was shown folded in the office: the confrontation reads it in full. */
const foldedIntro = new Set<string>();

function Intro({ view, t, onNext, onLater }: { view: InvestigationView; t: Translate; onNext: () => void; onLater?: () => void }) {
  const confirmed = view.deductions.filter((d) => d.status === 'confirmed').length;
  const left = view.clock.totalBudget - view.clock.elapsed;
  // the prosecutor's paragraph is read once per case (PLAYTEST_V4 §2.3): coming back to the office later it
  // folds to two lines with "More", and it is marked read as the player leaves this beat
  const read = useSessionMemory((m) => m.introRead.includes(view.sessionId));
  // wave 10: before any deduction is confirmed the prosecutor will not hear a name (free; the button says why)
  const closed = view.prosecutor && !view.prosecutor.open && view.phase !== 'finale' && view.phase !== 'closed';
  const thrown = view.prosecutor?.thrownOut ?? [];
  // W30-G: the tutorial's climax was ~70 words before the first tap. Its paragraph is about the confrontation, so here
  // it folds to two lines ("More" opens it) and is read out in full at the confrontation's opening instead (Prelude),
  // and the "keep digging" line goes once every question is confirmed (there is nothing left to dig for).
  const fold = !!view.case.tutorial && !read;
  if (fold) foldedIntro.add(view.sessionId);
  const allConfirmed = view.deductions.length > 0 && view.deductions.every((d) => d.status === 'confirmed');
  useEffect(() => {
    void hydrateSessionMemory();
    return () => useSessionMemory.getState().markIntroRead(view.sessionId);
  }, [view.sessionId]);
  return (
    <Beat
      eyebrow={t('finale.intro.eyebrow')}
      action={
        <View style={{ gap: space.sm }}>
          <Btn label={t(closed ? 'finale.intro.notYet' : 'finale.intro.choose')} onPress={onNext} disabled={!!closed} />
          {onLater ? <Btn label={t(view.phase === 'awaiting_finale' ? (lateFileable(view) ? 'finale.intro.fileFirst' : 'finale.intro.readFirst') : 'finale.intro.later')} kind={view.phase === 'awaiting_finale' ? 'secondary' : 'ghost'} onPress={onLater} /> : null}
        </View>
      }
    >
      {/* wave 10: the prosecutor has a face (assets/art/key/prosecutor.webp); W27-D: her print is the room itself
          (OfficeBackdrop), and what she says is spoken under her face */}
      <Text style={s.h1}>{t('finale.intro.title')}</Text>
      <Rise delay={120}>
        {read || fold
          ? <MoreText style={[s.lead, s.leadRead]} lines={fold ? 5 : 2} moreLabel={t('finale.more')} lessLabel={t('finale.less')} tint={color.amber}>{view.finaleIntro}</MoreText>
          : <Text style={s.lead}>{view.finaleIntro}</Text>}
      </Rise>
      <Rise delay={260}>
        <CaseFile
          number={view.case.caseNumber} title={view.case.title} t={t}
          rows={[
            [t('finale.intro.deductions'), String(confirmed)],
            [t('finale.intro.facts'), String(view.notebook.facts.length)],
            [t('finale.intro.time'), duration(t, 'finale', left)],
          ]}
        />
      </Rise>
      {view.proofStar && thrown.length ? (
        <Rise delay={320}><Text style={[s.dim, { marginTop: space.lg, color: color.textDim }]} testID="finale-proof-line">{t('finale.intro.proofGone')}</Text></Rise>
      ) : view.proofStar ? (
        <Rise delay={320}>
          <Text style={[s.dim, { marginTop: space.lg, color: color.amber }]} testID="finale-proof-line">
            {fmt(t('finale.intro.proof'), { need: view.proofStar.deductionsNeeded, total: view.proofStar.deductionsTotal, first: view.proofStar.firstTryNeeded, rounds: view.proofStar.roundsTotal, d: view.proofStar.deductionsConfirmed })}
            {/* W41-E (P2#4): the Proof star also allows only so many slips */}
            {(view.proofStar as { slipsAllowed?: number }).slipsAllowed != null
              ? ` ${fmt(t('finale.intro.slips'), { n: (view.proofStar as { slips?: number }).slips ?? 0, allowed: (view.proofStar as { slipsAllowed?: number }).slipsAllowed! })}` : ''}
          </Text>
        </Rise>
      ) : null}
      {closed && view.prosecutor?.reason ? (
        <Rise delay={340} style={s.refusal}><Text style={s.refusalText} testID="prosecutor-refusal">{view.prosecutor.reason}</Text></Rise>
      ) : null}
      {thrown.length ? (
        <Rise delay={360} style={{ marginTop: space.lg }}>
          <Text style={[s.dim, { color: color.burgundyBright }]} testID="prosecutor-thrown">
            {t('finale.thrown.tag')}: {thrown.map((x) => x.name).join(', ')}. {t('finale.thrown.last')}
          </Text>
        </Rise>
      ) : null}
      {view.phase === 'investigating' && !closed && !(view.case.tutorial && allConfirmed) ? <Rise delay={380}><Text style={[s.dim, { marginTop: space.lg }]}>{t('finale.intro.early')}</Text></Rise> : null}
      {view.phase === 'awaiting_finale' && lateWork(view) ? <Rise delay={380}><Text style={[s.dim, { marginTop: space.lg }]}>{lateFileable(view) ? fmt(t('finale.intro.late'), { n: lateFileable(view) }) : t('finale.intro.lateLab')}</Text></Rise> : null}
    </Beat>
  );
}

/**
 * The case's offence (verdict wording): the result's, else the case's. Wave 7 (CONTRACT_V2 §16): `offence` is exact
 * (murder | theft | arson); older servers send only the two-valued `crime`; murder when the server says nothing.
 */
function crimeOf(view: InvestigationView): OffenceKind {
  return view.result?.offence ?? view.case.offence ?? view.result?.crime ?? view.case.crime ?? 'murder';
}
const TRUTH_PART: Record<OffenceKind, string> = {
  murder: 'finale.star.truthPart', theft: 'finale.star.truthPart_theft', arson: 'finale.star.truthPart_arson',
};

/** After the last day: open questions with tries left, or results waiting to be collected. */
/** questions that can still be filed after the last day */
function lateFileable(view: InvestigationView): number {
  return view.deductions.filter((d) => d.status === 'open' && (d.triesLeft ?? 0) > 0).length;
}
/** W31 (RC1-13): with nothing left to file but lab results waiting, say so — not "questions you can still file: 0" */
function lateWork(view: InvestigationView): boolean {
  return lateFileable(view) > 0 || view.lab.ready > 0;
}

/**
 * W27-D: the case file closed on the prosecutor's desk: a manila folder with its tab, and a typed cover sheet clipped
 * to it with what the file holds (confirmed, findings, time left) on dotted leaders.
 */
function CaseFile({ number, title, rows, t }: { number: string; title: string; rows: [string, string][]; t: Translate }) {
  return (
    <View style={s.file} testID="finale-case-file">
      <View style={s.fileTab}><Text style={s.fileTabText} numberOfLines={1}>{fmt(t('finale.w27.file'), { n: number })}</Text></View>
      <View style={s.folder}>
        <Grain seed={5} tint="rgba(60,44,20,0.08)" />
        <Sheet style={s.cover} tilt={-0.8}>
          <Ruled gap={24} top={30} margin={22} />
          <Text style={s.coverFor}>{t('finale.w27.fileFor')}</Text>
          <Text style={s.coverTitle} numberOfLines={2}>{title}</Text>
          <View style={{ gap: 2, marginTop: 6 }}>
            {rows.map(([k, v]) => <TypedRow key={k} k={k} v={v} />)}
          </View>
        </Sheet>
      </View>
    </View>
  );
}

function Ledger({ k, v }: { k: string; v: string }) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={s.ledgerV}>{v}</Text>
      <Text style={s.ledgerK}>{k}</Text>
    </View>
  );
}

/**
 * Choosing the accused (wave 10, ui.md D2): a lineup. The composed portraits as tall cards with name plates, two
 * across (a 2 × 2 grid for four); a tap pushes the card in and goes on to the hold-to-charge screen.
 */
function Choose({ view, t, onPick, onBack }: { view: InvestigationView; t: Translate; onPick: (id: string) => void; onBack: () => void }) {
  const { width } = useWindowDimensions();
  const inner = Math.min(width, 640) - space.lg * 2;
  const n = view.accusable.length;
  // one suspect: a single wide print; otherwise two across; very wide screens fit three or four in a row
  const cols = n <= 1 ? 1 : inner > 560 && n !== 4 ? Math.min(n, 3) : 2;
  const gap = space.sm;
  const cellW = Math.floor((inner - gap * (cols - 1)) / cols);
  const printW = Math.round(cellW * 0.8);
  const printH = Math.round(Math.min(printW * 4 / 3, n <= 1 ? 380 : 230));
  // W27-D: pressing a print turns the lamp on it and dims the others before the charge screen
  const [lit, setLit] = useState<string | null>(null);
  const rows: { id: string; name: string; thrownOut?: boolean }[][] = [];
  view.accusable.forEach((a, i) => { if (i % cols === 0) rows.push([]); rows[rows.length - 1].push(a); });
  return (
    <Beat eyebrow={t('finale.choose.eyebrow')} action={<Btn label={t('finale.back')} kind="ghost" onPress={onBack} />}>
      <Text style={s.h1}>{fmt(t('finale.choose.title'), { victim: view.briefing.victim.name })}</Text>
      <Text style={[s.dim, { marginTop: space.sm }]}>{t('w10.lineup.hint')}</Text>
      <View style={s.wall} testID="finale-lineup">
        {rows.map((row, ri) => (
          <View key={ri} style={[s.wallRow, { height: printH + 64 }]}>
            {/* the height chart runs behind the whole row, visible over the heads and between the prints */}
            <HeightLines width={inner + space.lg * 2} height={printH + 30} step={13} top={8} />
            <View style={[s.wallPrints, { gap }]}>
              {row.map((a, i) => (
                <Rise key={a.id} delay={(ri * cols + i) * 90} style={{ width: cellW, alignItems: 'center' }}>
                  <LineupCard
                    view={view} id={a.id} name={a.name} no={ri * cols + i + 1} t={t} width={printW} height={printH}
                    lit={lit} onLight={setLit} onPick={() => onPick(a.id)} out={a.thrownOut ? t('finale.thrown.tag') : undefined}
                  />
                </Rise>
              ))}
            </View>
          </View>
        ))}
      </View>
    </Beat>
  );
}

function LineupCard({ view, id, name, no, t, width, height, lit, onLight, onPick, out }: {
  view: InvestigationView; id: string; name: string; no: number; t: Translate; width: number; height: number;
  lit: string | null; onLight: (id: string | null) => void; onPick: () => void; out?: string;
}) {
  const reduce = useReduceMotion();
  const sus = view.suspects.find((x) => x.id === id);
  const sc = useSharedValue(1);
  const lamp = useSharedValue(0);
  const shade = useSharedValue(0);
  const st = useAnimatedStyle(() => ({ transform: [{ scale: sc.value }] }));
  const lampSt = useAnimatedStyle(() => ({ opacity: lamp.value }));
  const shadeSt = useAnimatedStyle(() => ({ opacity: shade.value }));
  const [going, setGoing] = useState(false);
  // the others go dark when one is lit
  useEffect(() => {
    shade.value = withTiming(lit && lit !== id ? 0.62 : 0, { duration: 220 });
    lamp.value = withTiming(lit === id ? 1 : 0, { duration: 160 });
  }, [lit, id, shade, lamp]);
  const pick = () => {
    if (going) return;
    feel('medium');
    onLight(id);
    if (reduce) { setTimeout(onPick, 120); return; }
    setGoing(true);
    // the lamp swings onto them, a push in, then on to the charge
    sc.value = withTiming(1.05, { duration: 220, easing: Easing.out(Easing.cubic) });
    setTimeout(onPick, 360);
  };
  const initials = sus?.initials ?? name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  const full = sus?.name ?? name;
  const sp = full.indexOf(' ');
  const [first, last] = sp > 0 ? [full.slice(0, sp), full.slice(sp + 1)] : [full, ''];
  return (
    <Pressable
      onPress={pick}
      disabled={!!out}
      {...a11yState({ disabled: !!out })}
      onPressIn={() => { if (!reduce) sc.value = withTiming(0.97, { duration: 90 }); }}
      onPressOut={() => { if (!reduce && !going) sc.value = withTiming(1, { duration: 140 }); }}
      accessibilityRole="button"
      accessibilityLabel={full}
      testID={`lineup-${id}`}
    >
      <Animated.View style={[{ alignItems: 'center' }, st]}>
        <View style={[s.lineCard, { width, height }]}>
          <PortraitPrint id={id} width={width} height={height} anchorY={0.38} initials={initials} tone={sus?.portraitTone} />
          <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, lampSt]}><LampPool cx="50%" cy="8%" r="80%" strength={0.42} id={`lineupLamp${no}`} /></Animated.View>
          <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#07080A' }, shadeSt]} />
          {/* wave 10: a charge the prosecutor threw out cannot be brought again */}
          {out ? (
            <View style={s.outVeil} testID={`lineup-out-${id}`}>
              <InkStamp label={out} tint={color.burgundyBright} size={14} rotate={-8} />
            </View>
          ) : null}
        </View>
        {/* the name board held at the chest: a letter board, the number on top, the name in two typed lines */}
        <View style={[s.board, { width: Math.min(width + 8, 168) }]}>
          <Text style={s.boardNo}>{fmt(t('finale.w27.lineupNo'), { n: no })}</Text>
          <Text style={s.boardName}>{first.toLocaleUpperCase(view.locale)}</Text>
          {last ? <Text style={s.boardName}>{last.toLocaleUpperCase(view.locale)}</Text> : null}
        </View>
      </Animated.View>
    </Pressable>
  );
}

function Confirm({ view, t, id, suspect, busy, error, onCharge, onBack }: {
  view: InvestigationView; t: Translate; id: string; suspect?: SuspectV2View; busy: boolean; error: string | null; onCharge: () => void; onBack: () => void;
}) {
  const name = suspect?.name ?? view.accusable.find((a) => a.id === id)?.name ?? id;
  return (
    <Beat
      eyebrow={t('finale.confirm.eyebrow')}
      action={
        <View style={{ gap: space.sm }}>
          <InkHold label={fmt(t('finale.confirm.hold'), { name: name.split(' ')[0] })} busy={busy} onDone={onCharge} testID="finale-hold" />
          <Btn label={t('finale.confirm.back')} kind="ghost" onPress={onBack} disabled={busy} />
        </View>
      }
    >
      <Portrait s={suspect} name={name} />
      <Rise delay={100}><Text style={s.h1}>{fmt(t('finale.confirm.title'), { name })}</Text></Rise>
      {/* W28-X: the caution is the prosecutor's typed notice clipped to the charge sheet, its head a red stamp (it was
          the last dark burgundy box in the finale) */}
      <Rise delay={220} style={s.warn}>
        <PaperSlip tone="paper" fastener="clip" tilt={-0.7} testID="finale-caution">
          <RubberStamp label={t((view.prosecutor?.wrongChargesLeft ?? 1) > 1 ? 'finale.confirm.noReturnFirst' : 'finale.confirm.noReturn')} tone="red" size="sm" rotate={-3} style={{ alignSelf: 'flex-end' }} />
          {/* W30-G: the first-charge caution was a 60-word typed paragraph right before the hold; it is the same three
              outcomes as three typed lines, each led by its case, so the eye finds the one that matters */}
          {(view.prosecutor?.wrongChargesLeft ?? 1) > 1 ? (
            <View style={{ gap: 7, marginTop: space.sm }} testID="finale-caution-rows">
              {(['right', 'wrong', 'second'] as const).map((k) => (
                <Text key={k} style={s.warnRow}><Text style={[s.warnKey, k !== 'right' && { color: M.red }]}>{upper(t(`w30.charge.${k}K`), view.locale)}: </Text>{t(`w30.charge.${k}`)}</Text>
              ))}
            </View>
          ) : <Text style={s.warnBody}>{t('finale.confirm.body')}</Text>}
        </PaperSlip>
      </Rise>
      {error ? <Text style={s.error}>{error}</Text> : null}
    </Beat>
  );
}

// ─────────────────────────────────────────────────────────── the confrontation

function Prelude({ view, t, suspect, onNext }: { view: InvestigationView; t: Translate; suspect?: SuspectV2View; onNext: () => void }) {
  const f = view.finale;
  // the confrontation's opening is the same paragraph the prosecutor just read out: say it once, not twice
  const read = useSessionMemory((m) => m.introRead.includes(view.sessionId));
  const repeat = read && !foldedIntro.has(view.sessionId) && (f?.intro ?? '').trim() === (view.finaleIntro ?? '').trim();
  return (
    <Beat eyebrow={t('finale.prelude.eyebrow')} action={<Btn label={t('finale.prelude.begin')} onPress={onNext} />}>
      <Portrait s={suspect} name={f?.accusedName} />
      {f?.intro && !repeat ? <Rise delay={150}><Text style={s.lead}>{f.intro}</Text></Rise> : null}
      <Rise delay={300}><Text style={s.dim}>{fmt(t('finale.prelude.rules'), { n: f?.rounds.length ?? 0 })}</Text></Rise>
    </Beat>
  );
}

function Pips({ rounds, pulse }: { rounds: FinaleRoundView[]; pulse?: string }) {
  return (
    <View style={s.pips}>
      {rounds.map((r) => <Pip key={r.id} r={r} pulse={pulse === r.id} />)}
    </View>
  );
}

function Pip({ r, pulse }: { r: FinaleRoundView; pulse: boolean }) {
  const [k, setK] = useState(0);
  useEffect(() => { if (!pulse) return; const h = setTimeout(() => setK(1), 380); return () => clearTimeout(h); }, [pulse]);
  const bump = useBump(k, 1.8);
  return (
    <Animated.View
      style={[s.pip, r.status === 'won' && { backgroundColor: color.greenBright, borderColor: color.greenBright },
        r.status === 'lost' && { backgroundColor: color.burgundy, borderColor: color.burgundy },
        r.status === 'current' && { borderColor: color.text },
        r.overturned && { backgroundColor: 'transparent', borderColor: color.burgundyBright, borderStyle: 'dashed' }, bump]}
    />
  );
}

/** The id `Round` reports when the accused's counter-move (not a round) was settled. */
const COUNTER = '__counter__';

function Round({ view, t, act, busy, error, suspect, onDecided, onMiss }: {
  view: InvestigationView; t: Translate; act: Act; busy: boolean; error: string | null; suspect?: SuspectV2View; onDecided: (roundId: string, label?: string) => void;
  onMiss?: () => void;
}) {
  const win = useWindowDimensions();
  const safe = useSafeAreaInsets();
  const f = view.finale!;
  // wave 10: while the accused's counter-move is on the table no round is current — the counter is the step
  const counter = f.counter?.status === 'current' ? f.counter : undefined;
  const round = f.rounds[f.roundIndex] ?? f.rounds.find((r) => r.status === 'current');
  const [picking, setPicking] = useState(false);
  const [chosen, setChosen] = useState<AnyChip | null>(null);
  const [retry, setRetry] = useState<string | null>(null);
  const [half, setHalf] = useState<{ note: string; line?: string } | null>(null);
  // W37-B (B5, F-1): the item answers another round (or the counter): the accused reacts to what was shown instead of
  // repeating the defence, and a note says it belongs elsewhere. Still a used try.
  const [misplaced, setMisplaced] = useState<string | null>(null);
  // W41-C1 (P1#8): a plain miss is answered in character too (it replaces the defence in place, as a misplaced one does)
  const [missed, setMissed] = useState<string | null>(null);
  const { style: shakeStyle, shake } = useShake();
  const index = useMemo(() => chipIndex(view), [view]);

  if (!round) return null;
  const n = f.rounds.indexOf(round) + 1;
  const defence = counter ? counter.defence : round.defence;
  const triesLeft = counter ? counter.triesLeft : round.triesLeft;
  // wave 10: what to prove is said only after a miss; until then a neutral line
  const prompt = counter ? t('finale.counter.prompt') : round.prompt || t('finale.round.openPrompt');
  const placed = counter ? [] : round.placed ?? [];
  const label = (id: string) => index.get(id)?.label ?? view.chips.deductions.find((d) => d.id === id)?.label ?? id;

  // co-op: only the lead answers; everyone else puts an item forward for the lead (POST finale/suggest)
  const lead = view.mode !== 'coop' || !!view.room?.isHost;
  const mine = f.suggestions?.find((x) => x.by.you);
  // W41-C1 (P1#3): this round's lie was already struck in the interview (engine field; absent = nothing shown)
  const record = !counter ? onRecordOf(round) : null;
  const recordItem: AnyChip | undefined = record && !placed.includes(record.itemId)
    ? index.get(record.itemId) ?? view.chips.deductions.filter((d) => d.id === record.itemId).map((d) => ({ ...d, type: 'deduction' as const }))[0]
    : undefined;
  const present = async (pick?: AnyChip) => {
    const cur = pick ?? chosen;
    if (!cur) return;
    if (!lead) {
      const s2 = await act('/finale/suggest', { itemId: cur.id });
      if (!isOk(s2)) return;
      feel('light');
      setPicking(false);
      setChosen(null);
      return;
    }
    const playedLabel = cur.label;
    const r = await act('/finale/answer', { itemId: cur.id });
    if (!isOk(r)) return;
    const o = r.event.outcome;
    setPicking(false);
    setChosen(null);
    if (o === 'retry') {
      feel('warning');
      shake();
      setHalf(null);
      if (r.event.misplaced) {
        setMissed(null);
        const said = r.event.line?.text || t('finale.round.misplacedLine');
        setMisplaced(said);
        setRetry(t('finale.round.misplaced'));
        // W38-S: the reaction and the note replace the defence in place, with no focus move: say them
        try { AccessibilityInfo.announceForAccessibility(`${said} ${t('finale.round.misplaced')}`); } catch { /* no reader */ }
        return;
      }
      setMisplaced(null);
      // W41-C1: the accused answers the miss (the engine's line, or one from the pool) and the face settles a stage
      const fresh = r.view?.finale?.rounds.find((x) => x.id === round.id) ?? round;
      const left = counter ? (r.view?.finale?.counter?.triesLeft ?? 1) : fresh.triesLeft;
      const said = missLineOf(counter ? null : fresh, defence, r.event.line?.text, t('finale.round.missPool').split('\n').filter(Boolean), n, left, (r.event as { missLine?: string }).missLine);
      setMissed(said || null);
      onMiss?.();
      // W31 (RC1-07): the server's message is "Not good enough. Try again. <what to prove>", and after a miss what to
      // prove stands in the prompt box right above it (round.prompt): say only the first half here
      setRetry(t('finale.round.retry'));
      try { AccessibilityInfo.announceForAccessibility(`${said} ${t('finale.round.retry')}`); } catch { /* no reader */ }
      return;
    }
    if (o === 'half') {
      // the first of two pieces landed: the round stays open for the second
      feel('medium');
      playSound('star');
      setRetry(null);
      setMissed(null);
      setHalf({ note: r.event.message ?? '', line: r.event.line?.text });
      return;
    }
    // W18-J: a light tap as the answer goes in; the weight comes with the stamp landing on the face (FinaleScreen root)
    feel('light');
    onDecided(o === 'counter_won' || o === 'counter_lost' ? COUNTER : round.id, playedLabel);
  };

  if (picking) {
    // wave 12: the counter-move has a shelf too (empty at the Detective assist level)
    const suggested = (counter ? counter.suggested ?? [] : round.suggested).filter((id) => !placed.includes(id)).map((id) => index.get(id)).filter((c): c is AnyChip => !!c);
    const deductions = view.chips.deductions.filter((d) => !suggested.some((c) => c.id === d.id) && !placed.includes(d.id)).map((d) => ({ ...d, type: 'deduction' as const }));
    const back = () => { setPicking(false); setChosen(null); };
    // W27-D: a drawer pulled up over the dimmed accused (they stay in view while you choose), the strongest pieces
    // fanned across its top as index cards
    return (
      <View style={StyleSheet.absoluteFill}>
        <Pressable style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(8,9,10,0.55)' }]} onPress={back} accessibilityRole="button" accessibilityLabel={t('finale.round.backToDefence')} />
        <Animated.View entering={SlideInDown.duration(300).easing(Easing.out(Easing.cubic))} style={[s.pickDrawer, { height: Math.round(Math.min(win.height * 0.8, win.height - safe.top - 120)) }]} testID="finale-pick">
        <View style={s.grip} />
        <View style={s.pickHead}>
          <Pressable onPress={back} hitSlop={10} accessibilityRole="button" style={{ minHeight: 36, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <Text style={s.backText}>‹ {t('finale.round.backToDefence')}</Text>
          </Pressable>
          <Text style={s.pickPrompt} numberOfLines={3}>{counter ? counter.exhibit : round.prompt || defence}</Text>
          {placed.length ? <Text style={s.placedLine} numberOfLines={2}>{t('finale.round.placed')}: {placed.map(label).join(' · ')}</Text> : null}
        </View>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: chosen ? 170 : 40 }}>
          {suggested.length ? (
            <View style={[s.pickBlock, { paddingHorizontal: 0 }]}>
              <Eyebrow tint={color.amber} style={{ paddingHorizontal: space.lg }}>{t('finale.round.suggested')}</Eyebrow>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.fan}>
                {suggested.map((c, i) => <FanCard key={c.id} chip={c} i={i} t={t} selected={chosen?.id === c.id} onPress={() => { feel('light'); setChosen(c); }} />)}
              </ScrollView>
            </View>
          ) : null}
          {deductions.length ? (
            <View style={s.pickBlock}>
              <Eyebrow>{t('finale.round.deductions')}</Eyebrow>
              <View style={{ gap: 6, marginTop: space.sm }}>
                {deductions.map((c) => <Chip key={c.id} chip={c} selected={chosen?.id === c.id} onPress={() => setChosen(c)} lines={2} />)}
              </View>
            </View>
          ) : null}
          <Notebook view={view} act={act} t={t} mode="pick" embedded accept={['fact', 'evidence']} onPick={(c: ChipView) => setChosen(c)} />
        </ScrollView>
        {chosen ? (
          <Rise distance={8} style={[s.action, { paddingBottom: space.lg + safe.bottom }]}>
            <View style={s.chosenCard}>
              <Text style={s.chosenSub}>{t('finale.w27.answer')}</Text>
              <Text style={s.chosenLabel} numberOfLines={2}>{chosen.label}</Text>
            </View>
            <Btn label={t(lead ? 'finale.round.present' : 'finale.round.suggest')} onPress={present} busy={busy} />
          </Rise>
        ) : null}
        </Animated.View>
      </View>
    );
  }

  return (
    <Beat
      action={
        <View style={{ gap: space.sm }}>
          {error ? <Text style={s.error}>{error}</Text> : null}
          <Btn
            label={t(!lead ? 'finale.round.suggestOpen' : counter ? 'finale.counter.answer' : 'finale.round.answer')}
            onPress={() => { setRetry(null); setPicking(true); }} kind={lead ? undefined : 'secondary'}
          />
        </View>
      }
    >
      <View style={s.roundHead}>
        <Eyebrow tint={counter ? color.burgundyBright : undefined}>
          {counter ? t('finale.counter.eyebrow') : `${fmt(t('finale.round.of'), { n, total: f.rounds.length })} · ${t(`finale.kind.${round.kind}`)}`}
        </Eyebrow>
        <Pips rounds={f.rounds} />
      </View>
      <Portrait s={suspect} name={f.accusedName} small />
      {counter ? <ExhibitCard label={t('finale.counter.exhibit')} text={counter.exhibit} /> : null}
      <Animated.View style={shakeStyle}>
        {misplaced
          ? <View testID="finale-misplaced-line"><Quote key={`m-${misplaced}`} text={misplaced} t={t} delay={120} /></View>
          : missed
            ? <View testID="finale-miss-line"><Quote key={`x-${triesLeft}`} text={missed} t={t} delay={120} /></View>
            : <Quote key={counter ? 'counter' : round.id} text={defence} t={t} delay={counter ? 500 : 150} />}
      </Animated.View>
      {recordItem && record && lead && !half ? (
        // W41-C1 (P1#3): the lie was already struck in the interview: it stands on the record with the item that broke
        // it, and one tap puts that item on the table again
        <Rise delay={300} style={s.record}>
          <Text style={s.recordEyebrow}>{t('finale.round.onRecord')}</Text>
          <Text style={s.recordClaim} numberOfLines={3}>{record.claim}</Text>
          <Text style={s.recordItem} numberOfLines={2}>{fmt(t('finale.round.onRecordBy'), { item: record.label ?? recordItem.label })}</Text>
          <Btn label={t('finale.round.onRecordUse')} kind="secondary" small busy={busy} onPress={() => { void present(recordItem); }} />
        </Rise>
      ) : null}
      <Rise delay={450} style={s.promptBox}>
        <Text style={[s.promptText, !counter && !round.prompt && { color: color.textDim }]} testID="finale-prompt">{prompt}</Text>
        {round.pieces && !counter ? (
          <View testID="finale-pieces">
            <Text style={s.piecesText}>{fmt(t('finale.round.pieces'), { n: placed.length })}</Text>
            {placed.map((id) => <Text key={id} style={s.placedItem} numberOfLines={2}>✓ {label(id)}</Text>)}
          </View>
        ) : null}
        <View style={s.tries}>
          {[0, 1].map((i) => <View key={i} style={[s.try, i < triesLeft && s.tryOn]} />)}
          <Text style={s.triesText}>{fmt(t(triesLeft === 1 ? 'finale.round.tryLeft' : 'finale.round.triesLeft'), { n: triesLeft })}</Text>
        </View>
      </Rise>
      {half?.line ? <Quote key={half.line} text={half.line} t={t} tint={color.textDim} /> : null}
      {half ? <Rise style={s.half}><Text style={s.halfText} testID="finale-half">{half.note}</Text></Rise> : null}
      {retry ? <Rise key={retry} style={[s.retry, misplaced ? s.misplaced : null]}><Text style={[s.retryText, misplaced ? s.misplacedText : null]} testID={misplaced ? 'finale-misplaced' : undefined}>{retry}</Text></Rise> : null}
      {!lead ? (
        <Text style={[s.dim, { marginTop: space.md }]} testID="finale-follow">
          {t('finale.round.leadAnswers')}{mine ? ` · ${t('finale.round.yourSuggestion')}: ${mine.label}` : ''}
        </Text>
      ) : null}
    </Beat>
  );
}

/** The accused's exhibit, slammed onto the table as a paper card (wave 10 counter-move). Reduce motion: a fade. */
function ExhibitCard({ label, text }: { label: string; text: string }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(150, withTiming(1, { duration: reduce ? 160 : 260, easing: Easing.in(Easing.cubic) }));
    const id = setTimeout(() => feel('land'), 150 + (reduce ? 120 : 260));
    return () => clearTimeout(id);
  }, [p, reduce]);
  const st = useAnimatedStyle(() => ({
    opacity: Math.min(1, p.value * 1.5),
    transform: reduce ? [{ rotate: '-2deg' }] : [{ translateY: (1 - p.value) * -40 }, { scale: 1.25 - p.value * 0.25 }, { rotate: `${-2 + (1 - p.value) * 6}deg` }],
  }));
  return (
    <Animated.View style={[s.exhibit, st]} testID="finale-exhibit">
      <Text style={s.exhibitSub}>{label}</Text>
      <Text style={s.exhibitText}>{text}</Text>
    </Animated.View>
  );
}

/** W27-D: one of the strongest pieces of the file, as an index card in a fan; the chosen one lifts and straightens. */
function FanCard({ chip, i, t, selected, onPress }: { chip: AnyChip; i: number; t: Translate; selected: boolean; onPress: () => void }) {
  const tilt = [-2.6, 1.8, -1.2, 2.4, -1.8][i % 5];
  const lift = useSharedValue(0);
  useEffect(() => { lift.value = withSpring(selected ? 1 : 0, { damping: 12, stiffness: 220 }); }, [selected, lift]);
  const st = useAnimatedStyle(() => ({ transform: [{ translateY: -10 * lift.value }, { rotate: `${tilt * (1 - lift.value)}deg` }, { scale: 1 + 0.03 * lift.value }] }));
  const kind = chip.type === 'deduction' ? t('finale.round.deductions') : '';
  return (
    <Pressable onPress={onPress} accessibilityRole="button" {...a11yState({ selected })} accessibilityLabel={chip.label} testID={`fan-${chip.id}`}>
      <Animated.View style={[s.fanCard, selected && s.fanCardOn, st]}>
        <View style={s.fanRule} />
        {kind ? <Text style={s.fanKind} numberOfLines={1}>{kind}</Text> : null}
        <Text style={s.fanText} numberOfLines={5}>{chip.label}</Text>
      </Animated.View>
    </Pressable>
  );
}

/**
 * W27-D: the answer just put on the table, slammed down as an index card, and the round's verdict stamped onto that
 * card (red for a defence that falls, a dull grey-brown for one that slips away). The face above is where the
 * reaction shows. Reduce motion: the card and stamp fade in.
 */
function AnswerCard({ label, sub, stamp, won, testID }: { label: string; sub: string; stamp: string; won: boolean; testID?: string }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(0);
  useEffect(() => { p.value = withTiming(1, { duration: reduce ? 140 : 220, easing: Easing.in(Easing.cubic) }); }, [p, reduce]);
  const st = useAnimatedStyle(() => ({
    opacity: Math.min(1, p.value * 1.6),
    transform: reduce ? [{ rotate: '-1.5deg' }] : [{ translateY: (1 - p.value) * -36 }, { scale: 1.2 - p.value * 0.2 }, { rotate: `${-1.5 + (1 - p.value) * 5}deg` }],
  }));
  return (
    <Animated.View style={[s.answerCard, st]} testID={testID}>
      <View style={s.fanRule} />
      <Text style={s.fanKind}>{sub}</Text>
      <Text style={s.answerText} numberOfLines={3}>{label}</Text>
      <View style={s.answerStamp} pointerEvents="none">
        <InkStamp
          label={stamp} tint={won ? color.stamp : M.inkDim} size={stamp.length > 10 ? 15 : 18} rotate={won ? -8 : 6} delay={110}
          onLanded={() => feel(won ? 'land' : 'warning')} testID="finale-round-stamp"
        />
      </View>
    </Animated.View>
  );
}

function CounterReaction({ view, t, suspect, last, onNext, played }: { view: InvestigationView; t: Translate; suspect?: SuspectV2View; last: boolean; onNext: () => void; played?: string | null }) {
  const c = view.finale!.counter!;
  const won = c.status === 'won';
  const over = view.finale!.rounds.find((r) => r.id === c.afterRound);
  return (
    <Beat
      eyebrow={t('finale.counter.eyebrow')}
      action={<Btn label={last ? t(view.result?.outcome === 'confession' ? 'finale.continue' : 'finale.toVerdict') : t('finale.round.next')} onPress={onNext} />}
    >
      <View style={[s.roundHead, { marginTop: space.sm }]} accessibilityLabel={t(won ? 'finale.stamp.rebutted' : 'finale.stamp.overturned')}>
        <Eyebrow>{t(won ? 'finale.stamp.rebutted' : 'finale.stamp.overturned')}</Eyebrow>
        <Pips rounds={view.finale!.rounds} pulse={won ? undefined : over?.id} />
      </View>
      {!won && over ? <Rise delay={200}><Text style={[s.dim, { marginTop: space.sm, color: color.burgundyBright }]}>{t(`finale.kind.${over.kind}`)} · {t('finale.round.overturned')}</Text></Rise> : null}
      <AnswerCard label={played ?? c.exhibit} sub={t('finale.w27.answer')} stamp={t(won ? 'finale.stamp.rebutted' : 'finale.stamp.overturned')} won={won} />
      <Portrait s={suspect} name={view.finale?.accusedName} small />
      {c.reaction ? <Quote text={c.reaction} t={t} delay={300} tint={won ? undefined : color.textDim} /> : null}
    </Beat>
  );
}

/** Wave 10: the first wrong charge, thrown out by the prosecutor. Time lost, the Proof star gone, nothing revealed. */
function ThrownOut({ view, t, beat, onReopen }: { view: InvestigationView; t: Translate; beat: Extract<Beat, { k: 'thrown' }>; onReopen: () => void }) {
  return (
    <Beat eyebrow={t('finale.thrown.eyebrow')} action={<Btn label={t('finale.thrown.reopen')} onPress={onReopen} />}>
      <Portrait s={view.suspects.find((x) => x.id === beat.id)} name={beat.name} small />
      {beat.defence ? <Quote text={beat.defence} t={t} delay={200} /> : null}
      {/* W27-D: the refusal stamped on the page, not across the face */}
      <View style={{ alignItems: 'flex-start', marginTop: space.lg }}>
        <InkStamp label={t('finale.stamp.thrownOut')} tint={color.burgundyBright} size={20} rotate={-6} delay={450} onLanded={() => feel('warning')} testID="finale-thrown-stamp" />
      </View>
      <Rise delay={700}><Text style={s.h1} testID="thrown-title">{fmt(t('finale.thrown.title'), { name: beat.name })}</Text></Rise>
      {/* the engine's sentence repeats the title; the box below has the real cost */}
      <Rise delay={850}><Text style={s.lead}>{t('finale.thrown.last')}</Text></Rise>
      <Rise delay={1000} style={s.refusal}>
        <Text style={s.refusalText}>
          {beat.cost > 0 ? fmt(t('finale.thrown.cost'), { time: duration(t, 'finale', beat.cost) }) : t('finale.thrown.costNone')}
        </Text>
      </Rise>
    </Beat>
  );
}

function Reaction({ view, t, round, suspect, last, onNext, played }: {
  view: InvestigationView; t: Translate; round: FinaleRoundView; suspect?: SuspectV2View; last: boolean; onNext: () => void; played?: string | null;
}) {
  const won = round.status === 'won';
  return (
    <Beat
      eyebrow={t(`finale.kind.${round.kind}`)}
      action={<Btn label={last ? t(view.result?.outcome === 'confession' ? 'finale.continue' : 'finale.toVerdict') : t('finale.round.next')} onPress={onNext} />}
    >
      {/* wave 10 (ui.md C5): the stamp is on the face now (FinaleScreen root); here the round's pip fills with a pulse */}
      <View style={[s.roundHead, { marginTop: space.sm }]} accessibilityLabel={won ? t('finale.stamp.won') : t('finale.stamp.lost')}>
        <Eyebrow>{fmt(t('finale.round.of'), { n: (view.finale?.rounds.indexOf(round) ?? 0) + 1, total: view.finale?.rounds.length ?? 0 })}</Eyebrow>
        {view.finale ? <Pips rounds={view.finale.rounds} pulse={round.id} /> : null}
      </View>
      <AnswerCard
        label={played ?? t(`finale.kind.${round.kind}`)} sub={t('finale.w27.answer')}
        stamp={t(won ? 'finale.stamp.won' : 'finale.stamp.lost')} won={won} testID="finale-answer-card"
      />
      {won && round.firstTry ? <Rise delay={420}><Text style={s.firstTryNote}>{t('finale.round.firstTry')}</Text></Rise> : null}
      <Portrait s={suspect} name={view.finale?.accusedName} small />
      {round.reaction ? <Quote text={round.reaction} t={t} delay={300} tint={won ? undefined : color.textDim} /> : null}
    </Beat>
  );
}

// ─────────────────────────────────────────────────────────── verdict and debrief

function Verdict({ view, t, onNext, rewind }: {
  view: InvestigationView; t: Translate; onNext: () => void;
  /** W37-B (B5): the reopen offer, when the server has one (`result.rewind`) */
  rewind?: { day: number; busy: boolean; error: string | null; onPress: () => void };
}) {
  const r = view.result!;
  const reduce = useReduceMotion();
  const stamp = t(`finale.stamp.${r.outcome}`);
  // W27-D: court ink, not a scoreboard colour: red for a confession, a charge or a wrongful one, a dull brown for weak
  const tint = r.outcome === 'weak' ? '#6E5A3C' : color.stamp;
  const slips = (r as { slips?: { count: number; allowed: number } }).slips;
  const stars: { key: 'truth' | 'proof' | 'clock'; on: boolean; why: string }[] = [
    { key: 'truth', on: r.stars.truth, why: r.stars.truth ? t('finale.star.truthYes') : r.culpritCorrect ? t(TRUTH_PART[crimeOf(view)] ?? 'finale.star.truthPart') : t('finale.star.truthNo') },
    { key: 'proof', on: r.stars.proof, why: !r.culpritCorrect ? t('finale.star.void') : !r.stars.proof && view.prosecutor?.thrownOut?.length ? t('finale.star.proofThrown') : !r.stars.proof && r.rewound ? t('finale.star.proofRewound')
      // W41-E (P2#4): too many slips explains a missing Proof star
      : !r.stars.proof && slips && slips.count > slips.allowed ? fmt(t('finale.star.proofSlips'), { n: slips.count, allowed: slips.allowed }) : r.proofNeeds
      ? fmt(t('finale.star.proofNeed'), { first: r.firstTry, needFirst: r.proofNeeds.firstTry, d: r.deductionsConfirmed, need: r.proofNeeds.deductions, dt: r.deductionsTotal })
      : fmt(t('finale.star.proofWhy'), { first: r.firstTry, rounds: r.roundsTotal, d: r.deductionsConfirmed, dt: r.deductionsTotal }) },
    // the Clock star needs a charge that sticks (engine `finish`): say so instead of "enough time left" next to an empty star
    { key: 'clock', on: r.stars.clock, why: !r.culpritCorrect ? t('finale.star.void') : !r.stars.clock && r.outcome === 'weak' ? t('finale.star.clockWeak') : fmt(t('finale.star.clockWhy'), { left: duration(t, 'finale', r.minutesLeft), need: duration(t, 'finale', view.clock.clockStar?.minutesLeftNeeded ?? 0) }) },
  ];
  // wave 10 (ui.md C4/B4): the title only when it says something the stamp does not ("Confession" + "CONFESSION")
  const sameWords = stamp.toLocaleUpperCase(view.locale).trim() === r.title.toLocaleUpperCase(view.locale).trim();
  const [why, setWhy] = useState(false);
  // the sheet slides up (0-560), the outcome is stamped (700), then the seals are pressed one by one
  const SHEET_MS = reduce ? 0 : 560;
  const STAMP_AT = SHEET_MS + 160;
  const STAR0 = STAMP_AT + 620;
  // W18-J: 560 ms apart, each seal's own beat (press, bleed, tap, glass) fits inside it
  const STEP = 560;
  const after = STAR0 + 3 * STEP;
  // W23-A: the motif closes the case once the seals have sounded — resolved for a confession or a charge, unresolved
  // for a weak case (src/sound/music.ts)
  useMusic(verdictMusic(r.outcome), { delayMs: after + 700 });
  // W22-M: the commendations this case earned are counted by the server; read them from a fresh profile
  const profile = useHq((x) => x.profile);
  useEffect(() => { useHq.getState().refresh(); }, []);
  const rise = useSharedValue(reduce ? 0 : 1);
  useEffect(() => { rise.value = withTiming(0, { duration: SHEET_MS, easing: Easing.out(Easing.cubic) }); }, [rise, SHEET_MS]);
  const sheetSt = useAnimatedStyle(() => ({ opacity: 1 - rise.value * 0.6, transform: [{ translateY: rise.value * 420 }, { rotate: `${-0.6 + rise.value * 2}deg` }] }));
  const accused = view.suspects.find((x) => x.id === r.accusedId)?.name ?? view.finale?.accusedName ?? '';
  return (
    <Beat
      action={
        rewind ? (
          <View style={{ gap: space.sm }}>
            {rewind.error ? <Text style={s.error}>{rewind.error}</Text> : null}
            <Btn label={t('finale.verdict.next')} onPress={onNext} />
            <Pressable onPress={rewind.onPress} disabled={rewind.busy} accessibilityRole="button" {...a11yState({ disabled: rewind.busy, busy: rewind.busy })} style={({ pressed }) => [s.rewind, (pressed || rewind.busy) && { opacity: 0.7 }]} testID="verdict-rewind">
              <Text style={s.rewindText}>{fmt(t('finale.rewind.button'), { d: rewind.day })}</Text>
              <Text style={s.rewindNote}>{t('finale.rewind.note')}</Text>
            </Pressable>
          </View>
        ) : <Btn label={t('finale.verdict.next')} onPress={onNext} />
      }
    >
      {/* the commendations (VerdictMedals, below) are the medal's place now; nothing is pinned on the accused */}
      <Animated.View style={sheetSt} testID="verdict-sheet">
        <Sheet style={s.court}>
          <Ruled gap={26} top={118} />
          <Text style={s.courtName}>{t('finale.w27.court')}</Text>
          <Text style={s.courtRecord}>{fmt(t('finale.w27.record'), { n: view.case.caseNumber })}</Text>
          <View style={s.courtRule} />
          <View style={s.courtRule2} />
          <TypedRow k={t('finale.w27.accused')} v={accused} style={{ marginTop: space.md }} />
          {sameWords ? null : <Text style={s.courtTitle}>{r.title}</Text>}
          <Text style={[s.courtDetail, sameWords && { marginTop: space.md }]}>{r.detail}</Text>
          <View style={s.courtStamp} pointerEvents="none">
            <InkStamp label={stamp} tint={tint} size={stamp.length > 12 ? 20 : stamp.length > 9 ? 22 : 26} maxFontSizeMultiplier={1.2} rotate={-7} delay={STAMP_AT} onLanded={() => feel(r.outcome === 'weak' || r.outcome === 'wrongful' ? 'warning' : 'land')} testID="verdict-stamp" />
          </View>
          <Text style={s.courtSeals}>{t('finale.w27.seals')}</Text>
          {/* the three stars as wax seals pressed in one by one, each with its sound (ui.md C4); a missed one is a
              blind emboss */}
          <View style={s.seals} testID="verdict-stars">
            {stars.map((st, i) => {
              const name = t(`finale.star.${st.key}`);
              return (
                <WaxSeal
                  key={st.key} on={st.on} glyph={name.slice(0, 1).toLocaleUpperCase(view.locale)} label={name} status={t(st.on ? 'finale.star.earned' : 'finale.star.notEarned')} delay={STAR0 + i * STEP} seed={i * 7 + 3}
                  onPress={() => { feel(st.on ? 'medium' : 'light'); playSound(st.on ? 'star' : 'star_dim'); }} testID={`verdict-seal-${st.key}`}
                />
              );
            })}
          </View>
          <Rise delay={after}><Text style={s.starCount}>{fmt(t('finale.verdict.count'), { n: r.starCount })}</Text></Rise>
        </Sheet>
      </Animated.View>
      {/* W19-S: the spoiler-free verdict card (story / square), one tap to the share sheet */}
      <Rise delay={after + 120} style={{ marginTop: space.lg }}><VerdictShareButton view={view} small /></Rise>
      {/* W24-F: the tutorial's payoff — what the player just did, said back to them, before the rank and medals */}
      {view.case.tutorial ? <FirstCaseCard view={view} t={t} delay={after + 160} /> : null}
      <RankBar t={t} delay={after + 200} stamp={(r as { stampPromotion?: boolean }).stampPromotion !== false} />
      <VerdictMedals sessionId={view.sessionId} profile={profile} delay={after + 900} />
      {/* W17: the daily cold case, compact: unsolved → the streak it keeps; settled → tomorrow's countdown */}
      <Rise delay={after + 250}><HqDailyCard compact /></Rise>
      {/* the explanations stay one tap away, folded */}
      <Rise delay={after + 300} style={{ marginTop: space.lg }}>
        <Pressable onPress={() => { feel('light'); setWhy((w) => !w); }} accessibilityRole="button" {...a11yState({ expanded: why })} hitSlop={8} style={s.whyToggle} testID="verdict-why">
          <Text style={s.whyText}>{why ? t('w10.verdict.hide') : t('w10.verdict.details')} {why ? '−' : '+'}</Text>
        </Pressable>
        {why ? (
          <View style={{ marginTop: space.sm, gap: space.sm }}>
            {stars.map((st) => <StarRow key={st.key} label={t(`finale.star.${st.key}`)} why={st.why} on={st.on} delay={0} quiet />)}
          </View>
        ) : null}
      </Rise>
    </Beat>
  );
}

/**
 * W24-F (PLAYTEST_V12 #3): the first case closes on a moment of its own. The four moves the tutorial taught are
 * checked off, but only the ones the player actually made (`firstCaseSkills`), so it reads as earned, not as a
 * template. Shown only on the tutorial and only for the right name.
 */
function FirstCaseCard({ view, t, delay }: { view: InvestigationView; t: Translate; delay: number }) {
  const r = view.result!;
  const skills = firstCaseSkills(r);
  if (!skills.length) return null;
  return (
    <Rise delay={delay} style={s.firstCard}>
      <Eyebrow tint={color.amber}>{t('w24f.first.eyebrow')}</Eyebrow>
      <Text style={s.firstTitle}>{t('w24f.first.title')}</Text>
      <View style={{ gap: 6, marginTop: space.sm }}>
        {skills.map((k, i) => (
          <Rise key={k} delay={delay + 140 + i * 120} style={s.firstRow}>
            <View style={s.firstTick}><Icon name="check" size={14} tint={color.greenBright} weight={2.2} /></View>
            <Text style={s.firstText}>{k === 'defence' ? fmt(t('w24f.first.defence'), { n: r.roundsWon, total: r.roundsTotal }) : t(`w24f.first.${k}`)}</Text>
          </Rise>
        ))}
      </View>
      <Text style={[s.dim, { marginTop: space.sm }]}>{t('w24f.first.after')}</Text>
    </Rise>
  );
}

/**
 * Progress to the next rank (the profile counts the best stars per case, so it is read after the case closed).
 * Shows nothing when the profile cannot be fetched.
 *
 * W18-J: the rank-up moment. The last rank this device showed is kept (RANK_SEEN); when the profile comes back a
 * rank higher, the insignia is pressed in like a seal, a brass PROMOTED stamp lands beside the name with the `rank`
 * roll and a weighted tap, and the bar starts again from empty at the new rank. Once per promotion. Reduce motion:
 * the stamp fades in, nothing scales.
 */
function RankBar({ t, delay, stamp = true }: { t: Translate; delay: number; stamp?: boolean }) {
  const [p, setP] = useState<{ rank: string; rankIndex: number; stars: number; next?: { name: string; needed: number }; promoted: boolean } | null>(null);
  useEffect(() => {
    let live = true;
    Promise.all([api.me(), AsyncStorage.getItem(RANK_SEEN).catch(() => null)]).then(([me, seen]) => {
      if (!live) return;
      const before = seen == null ? null : Number(seen);
      const promoted = before != null && Number.isFinite(before) && me.rankIndex > before;
      setP({ rank: me.rank, rankIndex: me.rankIndex, stars: me.stars, next: me.nextRank, promoted });
      if (before == null || me.rankIndex > before) AsyncStorage.setItem(RANK_SEEN, String(me.rankIndex)).catch(() => undefined);
    }).catch(() => undefined);
    return () => { live = false; };
  }, []);
  if (!p) return null;
  const frac = p.next ? p.stars / Math.max(1, p.stars + p.next.needed) : 1;
  const stampAt = delay + 260;
  return (
    <Rise delay={delay} style={s.rank} >
      <View style={s.rankHead}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flexShrink: 0 }}>
          <Seal on={p.promoted && stamp} delay={stampAt}>
            <Image source={rankInsignia(p.rankIndex)} style={s.rankInsignia} accessibilityIgnoresInvertColors />
          </Seal>
          <Text style={s.rankName}>{p.rank}</Text>
          {p.promoted && stamp ? (
            <InkStamp
              label={t('w18.rank.promoted')} tint={color.amber} size={11} rotate={-6} delay={stampAt}
              style={{ marginLeft: space.sm }} testID="verdict-promoted"
              onLanded={() => { feel('land'); playSound('rank'); }}
            />
          ) : null}
        </View>
        {/* W41-E (P2#4, P1#22): a promotion on a 0–1★ close is noted quietly, without the PROMOTED stamp */}
        {p.promoted && !stamp ? <Text style={s.rankNext} testID="verdict-promoted-quiet">{t('finale.rank.quiet')}</Text> : null}
        <Text style={s.rankNext}>{p.next ? fmt(t('w10.verdict.rank'), { n: p.next.needed, rank: p.next.name }) : fmt(t('w10.verdict.rankTop'), { rank: p.rank })}</Text>
      </View>
      <FillBar from={p.promoted ? 0 : Math.max(0, frac - 0.15)} to={frac} delay={p.promoted ? stampAt + 240 : delay + 200} style={{ marginTop: 6 }} />
      {/* W22-M: a promotion puts something on the desk */}
      {p.promoted ? <PerkUnlocked rankIndex={p.rankIndex} delay={stampAt + 400} /> : null}
    </Rise>
  );
}


/** A seal pressed in: from 1.35x and faint to 1x with a small overshoot, `delay` ms in. Off: renders its child as is. */
function Seal({ on, delay, children }: { on: boolean; delay: number; children: ReactNode }) {
  const reduce = useReduceMotion();
  const k = useSharedValue(on ? 0 : 1);
  useEffect(() => {
    if (!on) return;
    k.value = withDelay(delay, reduce ? withTiming(1, { duration: 160 })
      : withSequence(withTiming(1.04, { duration: 200, easing: Easing.in(Easing.quad) }), withSpring(1, { damping: 9, stiffness: 260 })));
  }, [on, delay, reduce, k]);
  const st = useAnimatedStyle(() => (reduce
    ? { opacity: 0.35 + Math.min(1, k.value) * 0.65 }
    : { opacity: 0.35 + Math.min(1, k.value) * 0.65, transform: [{ scale: 1 + (1 - k.value) * 0.35 }] }));
  return <Animated.View style={st}>{children}</Animated.View>;
}

function StarRow({ label, why, on, delay, quiet }: { label: string; why: string; on: boolean; delay: number; quiet?: boolean }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(delay, withTiming(1, { duration: 380, easing: Easing.out(Easing.back(2)) }));
    if (quiet) return;
    const id = setTimeout(() => { feel(on ? 'medium' : 'light'); playSound(on ? 'star' : 'star_dim'); }, delay + 200);
    return () => clearTimeout(id);
  }, [delay, on, p, quiet]);
  const st = useAnimatedStyle(() => ({ opacity: p.value, transform: [{ scale: 0.6 + p.value * 0.4 }] }));
  const row = useAnimatedStyle(() => ({ opacity: 0.25 + p.value * 0.75 }));
  return (
    <Animated.View style={[s.starRow, row]}>
      <Animated.Text style={[s.star, { color: on ? color.amber : color.textFaint }, st]} accessibilityLabel={on ? '★' : '☆'}>{on ? '★' : '☆'}</Animated.Text>
      <View style={{ flex: 1 }}>
        <Text style={[s.starLabel, !on && { color: color.textDim }]}>{label}</Text>
        <Text style={s.dim}>{why}</Text>
      </View>
    </Animated.View>
  );
}

function Debrief({ view, t, onDone, resumed }: { view: InvestigationView; t: Translate; onDone: () => void; resumed?: boolean }) {
  const r = view.result!;
  const d = r.debrief;
  const beats = d.beats ?? [];
  // W17: one strong next action (the best next case for this player, or today's cold case), the file closes either way
  const { next } = useNextAction(view);
  const confession = r.outcome === 'confession' ? view.finale?.confession : undefined;
  // W31-D: the night, beat by beat; a tap lays the next slip down, "Show it all" lays the rest at once
  const [shown, setShown] = useState(resumed ? beats.length : beats.length ? 1 : 0);
  const [quiet, setQuiet] = useState(!!resumed);
  const [report, setReport] = useState(false);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const reduce = useReduceMotion();
  const done = shown >= beats.length;
  const tally = clueTally(beats.slice(0, shown));
  useEffect(() => {
    if (shown <= 1) return;
    const id = setTimeout(() => scroll.current?.scrollToEnd({ animated: !reduce }), 60);
    return () => clearTimeout(id);
  }, [shown, reduce]);
  // the closing part (their words, the lies, the ledger, what next) comes in after the motive has landed, so the scroll
  // to the newest slip ends on the motive, not below it
  const [tail, setTail] = useState(false);
  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => setTail(true), quiet || reduce ? 0 : 1600);
    return () => clearTimeout(id);
  }, [done, quiet, reduce]);
  const advance = () => { setQuiet(false); setShown((n) => Math.min(beats.length, n + 1)); };
  const skip = () => { feel('light'); setQuiet(true); setShown(beats.length); };
  const lies = d.liesMissed.length + d.liesUncovered.length;
  if (!beats.length) return <DebriefText view={view} t={t} onDone={onDone} next={next} confession={confession} />;
  return (
    <Beat
      eyebrow={t('finale.recon.eyebrow')}
      scrollRef={scroll}
      action={done ? (
        <>
          <Btn label={next ? next.button : t('finale.debrief.done')} onPress={next ? next.go : onDone} />
          {next ? <Btn label={t('w17.next.home')} kind="ghost" small onPress={onDone} /> : null}
        </>
      ) : (
        <>
          <Btn label={beats[shown]?.motive ? t('finale.recon.why') : t('finale.recon.next')} onPress={advance} />
          <Btn label={t('finale.recon.all')} kind="ghost" small onPress={skip} />
        </>
      )}
    >
      <Text style={s.h1}>{fmt(t('finale.debrief.killer'), { killer: d.killerName, victim: view.briefing.victim.name })}</Text>
      <Text style={[s.reconTally, { marginTop: space.sm }]} testID="recon-tally">{fmt(t('finale.recon.clues'), { n: tally.found, total: tally.total })}</Text>
      <Reconstruction view={view} beats={beats} shown={shown} quiet={quiet} t={t} />

      {tail ? (
        <Rise>
          {confession ? (
            <View style={s.confQuote} testID="debrief-confession">
              <Eyebrow>{t('w17.confession.quote')}</Eyebrow>
              {/* V9: quotes inside the confession become single quotes, so the outer pair never doubles up */}
              <Text style={s.confText}>{quoted(nestQuotes(confession, view.locale), view.locale)}</Text>
              <Text style={s.confWho}>— {view.finale?.accusedName}</Text>
            </View>
          ) : null}

          {lies ? (
            <>
              <Text style={[s.section, { marginTop: space.lg }]}>{fmt(t('finale.recon.lies'), { n: d.liesUncovered.length, total: lies })}</Text>
              {d.liesUncovered.map((l, i) => <Line key={`lu${i}`} ok text={lieText(l)} />)}
              {d.liesMissed.map((l, i) => <Line key={`lm${i}`} text={lieText(l)} />)}
            </>
          ) : null}

          <View style={[s.ledger, { marginTop: space.xl }]}>
            <Ledger k={t('finale.debrief.rounds')} v={`${r.roundsWon}/${r.roundsTotal}`} />
            <Ledger k={t('finale.debrief.deductions')} v={`${r.deductionsConfirmed}/${r.deductionsTotal}`} />
            <Ledger k={t('finale.debrief.left')} v={duration(t, 'finale', r.minutesLeft)} />
          </View>

          {/* the prose report stays one tap away */}
          <Pressable onPress={() => { feel('light'); setReport((x) => !x); }} accessibilityRole="button" {...a11yState({ expanded: report })} hitSlop={8} style={[s.whyToggle, { marginTop: space.lg }]} testID="recon-report">
            <Text style={s.whyText}>{report ? t('finale.recon.reportHide') : t('finale.recon.report')} {report ? '−' : '+'}</Text>
          </Pressable>
          {report ? (
            <View style={{ gap: space.md, marginTop: space.md }}>
              {d.narrative.map((para, i) => <Text key={i} style={s.narr}>{para}</Text>)}
            </View>
          ) : null}

          {/* W19-S: the card never shows the names above, only how the case went */}
          <VerdictShareButton view={view} kind="ghost" small style={{ marginTop: space.lg }} />
          {next ? <NextCard next={next} /> : null}
          {/* room for the second button in the action bar */}
          {next ? <View style={{ height: 48 }} /> : null}
        </Rise>
      ) : null}
    </Beat>
  );
}

/** The debrief as prose: the fallback for a case without structured beats (none today). */
function DebriefText({ view, t, onDone, next, confession }: { view: InvestigationView; t: Translate; onDone: () => void; next: NextAction | null; confession?: string }) {
  const r = view.result!;
  const d = r.debrief;
  const missed = d.decisiveMissed.length + d.liesMissed.length;
  return (
    <Beat
      eyebrow={t('finale.debrief.eyebrow')}
      action={next ? (
        <>
          <Btn label={next.button} onPress={next.go} />
          <Btn label={t('w17.next.home')} kind="ghost" small onPress={onDone} />
        </>
      ) : <Btn label={t('finale.debrief.done')} onPress={onDone} />}
    >
      {confession ? (
        <View style={s.confQuote} testID="debrief-confession">
          <Eyebrow>{t('w17.confession.quote')}</Eyebrow>
          <Text style={s.confText}>{quoted(nestQuotes(confession, view.locale), view.locale)}</Text>
          <Text style={s.confWho}>— {view.finale?.accusedName}</Text>
        </View>
      ) : null}
      <Text style={s.h1}>{fmt(t('finale.debrief.killer'), { killer: d.killerName, victim: view.briefing.victim.name })}</Text>
      <View style={{ gap: space.md, marginTop: space.lg }}>
        {d.narrative.map((p, i) => (
          <Rise key={i} delay={Math.min(i, 4) * 80}>
            <Text style={s.narr}>{p}</Text>
          </Rise>
        ))}
      </View>

      <Text style={[s.section, { marginTop: space.xxl }]}>{missed ? t('finale.debrief.missed') : t('finale.debrief.nothingMissed')}</Text>
      {d.decisiveMissed.map((e) => <Line key={e.id} text={e.name} />)}
      {d.liesMissed.map((l, i) => <Line key={`lm${i}`} text={lieText(l)} />)}

      <Text style={[s.section, { marginTop: space.xl }]}>{t('finale.debrief.found')}</Text>
      {d.decisiveFound.map((e) => <Line key={e.id} ok text={e.name} />)}
      {d.liesUncovered.map((l, i) => <Line key={`lu${i}`} ok text={lieText(l)} />)}

      <View style={[s.ledger, { marginTop: space.xl }]}>
        <Ledger k={t('finale.debrief.rounds')} v={`${r.roundsWon}/${r.roundsTotal}`} />
        <Ledger k={t('finale.debrief.deductions')} v={`${r.deductionsConfirmed}/${r.deductionsTotal}`} />
        <Ledger k={t('finale.debrief.left')} v={duration(t, 'finale', r.minutesLeft)} />
      </View>
      <VerdictShareButton view={view} kind="ghost" small style={{ marginTop: space.lg }} />
      {next ? <NextCard next={next} /> : null}
      {next ? <View style={{ height: 48 }} /> : null}
    </Beat>
  );
}

// ─────────────────────────────────────────────────────────── W17: what next

interface NextAction {
  kind: 'resume' | 'case' | 'teaser' | 'replay' | 'cold';
  eyebrow: string;
  title: string;
  sub?: string;
  /** W24-F: free or Plus, and how long (a player fresh off an 8-minute tutorial meets a real case next) */
  meta?: string;
  caseId?: string;
  /** the drawn cover's stamp (a case without painted art); without it the stamp would read "CASE FILE" */
  caseNumber?: string;
  button: string;
  go: () => void;
}

/**
 * The verdict's one next action: `nextCase` (shared with HQ's "on your desk") over a fresh catalogue, with today's
 * cold case when nothing new is left. null while the catalogue loads, or when there is nothing to offer.
 */
function useNextAction(view: InvestigationView): { next: NextAction | null } {
  const t = useT();
  const { cases, profile } = useHq();
  // the catalogue still says this case is open until it is fetched again (stars and status change on close)
  useEffect(() => { useHq.getState().refresh(); }, []);
  const daily = useDaily();
  if (!cases || !profile) return { next: null };
  const coldOpen = !!daily && daily.view.play.status !== 'solved' && daily.view.play.status !== 'failed';
  const pick = nextCase(cases, { plus: profile.plan === 'plus', after: view.case.id, coldOpen });
  if (!pick) return { next: null };
  const leave = (href: string) => {
    useHq.getState().refresh();
    goHq();
    router.push(href as never);
  };
  if (pick.kind === 'cold') {
    return { next: {
      kind: 'cold', eyebrow: t('w17.next.eyebrow.cold'), title: daily ? `${t('w17.next.cold')} #${daily.view.number}` : t('w17.next.cold'),
      sub: daily?.view.case.title ?? t('w17.next.coldWhy'), button: t('w17.next.cold'), go: () => leave('/daily'),
    } };
  }
  const c = cases.find((x) => x.id === pick.id);
  if (!c) return { next: null };
  const byKind = {
    resume: { eyebrow: 'w17.next.eyebrow.resume', button: 'w17.next.resume', href: c.session ? `/desk/${c.session.id}` : `/case/${c.id}` },
    case: { eyebrow: 'w17.next.eyebrow.case', button: 'w17.next.open', href: `/case/${c.id}` },
    teaser: { eyebrow: 'w17.next.eyebrow.teaser', button: 'w17.next.teaser', href: `/premium?source=next&case=${c.id}` },
    replay: { eyebrow: 'w17.next.eyebrow.replay', button: 'w17.next.replay', href: `/case/${c.id}` },
  }[pick.kind];
  return { next: {
    kind: pick.kind, eyebrow: t(byKind.eyebrow), title: c.title, caseId: c.id, caseNumber: c.caseNumber, button: t(byKind.button), go: () => leave(byKind.href),
    sub: pick.kind === 'replay' ? fmt(t('w17.next.replayWhy'), { n: c.bestStars ?? c.session?.stars ?? 0 }) : c.tagline,
    meta: pick.kind === 'case' || pick.kind === 'teaser' ? metaLine(t, c) : undefined,
  } };
}

function metaLine(t: Translate, c: Parameters<typeof nextCaseMeta>[0]): string | undefined {
  const m = nextCaseMeta(c);
  return m ? fmt(t(`w24f.next.${m.key}`), { from: m.from, to: m.to }) : undefined;
}

function NextCard({ next }: { next: NextAction }) {
  const cover = next.caseId ? coverArt(next.caseId) : undefined;
  return (
    <Pressable onPress={() => { feel('light'); next.go(); }} accessibilityRole="button" accessibilityLabel={`${next.eyebrow}: ${next.title}`} style={({ pressed }) => [s.nextCard, pressed && { opacity: 0.85 }]} testID="debrief-next">
      {cover ? <Image source={cover.src} style={s.nextCover} resizeMode="cover" accessibilityIgnoresInvertColors />
        : next.caseId ? <DrawnCover caseId={next.caseId} caseNumber={next.caseNumber} width={56} height={74} clearTop={0.02} clearBottom={0.02} style={s.nextCover} /> : null}
      <View style={{ flex: 1 }}>
        <Eyebrow tint={color.amber}>{next.eyebrow}</Eyebrow>
        <Text style={s.nextTitle} numberOfLines={2}>{next.title}</Text>
        {next.sub ? <Text style={s.dim} numberOfLines={2}>{next.sub}</Text> : null}
        {next.meta ? <Text style={s.nextMeta} testID="debrief-next-meta">{next.meta}</Text> : null}
      </View>
    </Pressable>
  );
}

/** The debrief's lie lines often already start with the speaker's first or last name ("Clara: …", "Dahl: …"). */
const lieText = (l: { speaker: string; text: string }) =>
  l.speaker.split(' ').some((n) => n && l.text.startsWith(`${n}:`)) ? l.text : `${l.speaker}: ${l.text}`;

function Line({ ok, text }: { ok?: boolean; text: string }) {
  // W27-D: what you found is a ticked box; what you missed is struck in red pencil in the margin
  return (
    <View style={{ flexDirection: 'row', gap: space.md, marginTop: space.sm, alignItems: 'flex-start' }}>
      {ok
        ? <View style={s.tickBox}><Icon name="check" size={12} tint={color.greenBright} weight={2.4} /></View>
        : <View style={s.missMark}><View style={s.missStroke} /></View>}
      <Text style={[s.lineText, !ok && { color: color.text }]}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bg },
  confQuote: { marginTop: space.lg, marginBottom: space.lg, paddingLeft: space.lg, paddingVertical: space.xs, borderLeftWidth: 2, borderLeftColor: color.amber, gap: 8 },
  confText: { fontFamily: font.serif, fontStyle: 'italic', fontSize: 18, lineHeight: 26, color: color.text },
  confWho: { fontFamily: font.mono, fontSize: 12, color: color.textDim },
  nextCard: {
    flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.xxl, padding: space.md, borderRadius: radius.md,
    borderWidth: 1, borderColor: color.amber, backgroundColor: color.surface,
  },
  nextCover: { width: 56, height: 74, borderRadius: radius.sm },
  nextMeta: { fontFamily: font.mono, fontSize: 11, letterSpacing: 0.4, color: color.amber, marginTop: 6 },
  firstCard: {
    marginTop: space.lg, padding: space.md, borderRadius: radius.md, borderWidth: 1, borderColor: 'rgba(184,154,98,0.55)',
    backgroundColor: 'rgba(184,154,98,0.07)',
  },
  firstTitle: { fontFamily: font.serif, fontSize: 21, lineHeight: 27, color: color.text, marginTop: 4 },
  firstRow: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start' },
  firstTick: { width: 16, height: 20, justifyContent: 'center' },
  firstText: { flex: 1, fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.text },
  nextTitle: { fontFamily: font.serif, fontSize: 20, lineHeight: 25, color: color.text, marginTop: 2 },
  page: { padding: space.lg, paddingTop: space.xl, width: '100%', maxWidth: 640, alignSelf: 'center' },
  column: { width: '100%', maxWidth: 608, alignSelf: 'center', gap: space.sm },
  panel: { paddingHorizontal: space.xs, paddingTop: space.sm, paddingBottom: space.lg },
  panelFade: { position: 'absolute', left: -space.lg, right: -space.lg, top: -64, bottom: -400 },
  action: {
    position: 'absolute', left: 0, right: 0, bottom: 0, padding: space.lg, paddingTop: space.md,
    backgroundColor: color.bg, gap: space.sm,
  },
  actionFade: { position: 'absolute', left: 0, right: 0, top: -28, height: 28 },
  h1: { fontFamily: font.serif, fontSize: 26, lineHeight: 32, color: color.text, marginTop: space.md },
  lead: { fontFamily: font.serif, fontSize: 18, lineHeight: 27, color: color.text, marginTop: space.lg },
  leadRead: { color: color.textDim },
  big: { fontFamily: font.serif, fontSize: 22, lineHeight: 31, color: color.text, marginTop: space.xl },
  dim: { fontFamily: font.sans, fontSize: 13.5, lineHeight: 19, color: color.textDim, marginTop: 2 },
  ledger: { flexDirection: 'row', marginTop: space.xl, borderTopWidth: 1, borderTopColor: color.border, paddingTop: space.lg },
  ledgerV: { fontFamily: font.serif, fontSize: 22, color: color.text },
  ledgerK: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 1.1, color: color.textFaint, textTransform: 'uppercase', marginTop: 2 },
  lineup: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: space.xl },
  lineCard: {
    borderRadius: radius.sm, overflow: 'hidden', borderWidth: 1, borderColor: color.paperEdge, backgroundColor: color.surface,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 6,
  },
  namePlate: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 10, paddingVertical: 8, backgroundColor: 'rgba(14,15,16,0.86)', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.paperEdge },
  plateName: { fontFamily: font.serif, fontSize: 18, lineHeight: 22, color: color.text },
  plateSub: { fontFamily: font.sans, fontSize: 11.5, lineHeight: 15, color: color.textDim, marginTop: 1 },
  // W27-D: the prosecutor's file
  file: { marginTop: space.xl },
  fileTab: {
    alignSelf: 'flex-start', marginLeft: space.md, backgroundColor: M.manila, paddingHorizontal: space.md, paddingTop: 5, paddingBottom: 3,
    borderTopLeftRadius: 4, borderTopRightRadius: 4, maxWidth: '70%',
  },
  fileTabText: { fontFamily: font.monoMedium, fontSize: 10.5, letterSpacing: 1.4, color: '#3E3220', textTransform: 'uppercase' },
  folder: {
    backgroundColor: M.manila, borderRadius: 3, padding: space.md, paddingBottom: space.lg, overflow: 'hidden',
    borderBottomWidth: 3, borderBottomColor: M.manilaEdge,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 8,
  },
  cover: { padding: space.lg, paddingLeft: 32, paddingTop: space.md },
  coverFor: { fontFamily: font.mono, fontSize: 10, letterSpacing: 1.6, color: M.red, textTransform: 'uppercase' },
  coverTitle: { fontFamily: font.serif, fontSize: 19, lineHeight: 24, color: M.ink, marginTop: 4 },
  // W27-D: the line-up wall
  wall: { marginTop: space.lg, marginHorizontal: -space.lg, backgroundColor: M.wall, paddingVertical: space.sm, borderTopWidth: 1, borderBottomWidth: 1, borderColor: 'rgba(232,229,222,0.08)' },
  wallRow: { justifyContent: 'flex-end' },
  wallPrints: { flexDirection: 'row', justifyContent: 'center', paddingHorizontal: space.lg },
  board: {
    marginTop: -26, backgroundColor: '#141516', borderRadius: 2, paddingHorizontal: 8, paddingVertical: 5, alignItems: 'center',
    borderWidth: 1, borderColor: '#2E3134', shadowColor: '#000', shadowOpacity: 0.6, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 5,
  },
  boardNo: { fontFamily: font.monoMedium, fontSize: 9.5, letterSpacing: 1.6, color: color.amber },
  boardName: { fontFamily: font.monoMedium, fontSize: 12, lineHeight: 15, letterSpacing: 1.2, color: '#ECE8DF', textAlign: 'center' },
  // W27-D: the picker drawer and its fan of index cards
  pickDrawer: {
    position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: color.bg, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg,
    borderTopWidth: 1, borderColor: color.paperEdge, overflow: 'hidden', width: '100%', maxWidth: 760, alignSelf: 'center',
    shadowColor: '#000', shadowOpacity: 0.6, shadowRadius: 24, shadowOffset: { width: 0, height: -6 }, elevation: 16,
  },
  grip: { alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: color.border, marginTop: space.sm },
  fan: { paddingHorizontal: space.lg, paddingTop: space.lg, paddingBottom: space.md, gap: space.sm },
  fanCard: {
    width: 196, minHeight: 112, backgroundColor: M.paper, borderRadius: 2, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 12,
    borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 8, shadowOffset: { width: 0, height: 5 }, elevation: 6,
  },
  fanCardOn: { borderColor: color.stamp, borderWidth: 1.5, shadowOpacity: 0.7, shadowRadius: 14 },
  fanRule: { position: 'absolute', left: 0, right: 0, top: 26, height: 1, backgroundColor: 'rgba(158,47,53,0.4)' },
  fanKind: { fontFamily: font.mono, fontSize: 9, letterSpacing: 1.3, color: M.inkDim, textTransform: 'uppercase', height: 14 },
  fanText: { fontFamily: font.serif, fontSize: 15, lineHeight: 20, color: M.ink, marginTop: 6 },
  chosenCard: { backgroundColor: M.paper, borderRadius: 2, paddingHorizontal: 12, paddingVertical: 8, transform: [{ rotate: '-1deg' }] },
  chosenSub: { fontFamily: font.mono, fontSize: 9, letterSpacing: 1.3, color: M.inkDim, textTransform: 'uppercase' },
  // W27-D: the answer card the round's stamp lands on
  answerCard: {
    marginTop: space.lg, marginBottom: space.sm, alignSelf: 'stretch', backgroundColor: M.paper, borderRadius: 2, paddingHorizontal: 14, paddingTop: 10, paddingBottom: 16,
    borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
    shadowColor: '#000', shadowOpacity: 0.55, shadowRadius: 12, shadowOffset: { width: 0, height: 7 }, elevation: 8,
  },
  answerText: { fontFamily: font.serif, fontSize: 17, lineHeight: 23, color: M.ink, marginTop: 8, paddingRight: 40 },
  answerStamp: { position: 'absolute', right: 10, bottom: -10 },
  firstTryNote: { fontFamily: font.serifItalic, fontSize: 14, color: color.amber, marginTop: 2 },
  // W27-D: the court sheet
  court: { padding: space.lg, paddingTop: space.lg },
  courtName: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 2, color: M.ink, textAlign: 'center', textTransform: 'uppercase' },
  courtRecord: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 1, color: M.inkDim, textAlign: 'center', marginTop: 3 },
  courtRule: { height: 1.5, backgroundColor: M.ink, marginTop: space.md, opacity: 0.75 },
  courtRule2: { height: 1, backgroundColor: M.ink, marginTop: 2, opacity: 0.4 },
  courtTitle: { fontFamily: font.serifBold, fontSize: 28, lineHeight: 33, color: M.ink, marginTop: space.md, paddingRight: 60 },
  courtDetail: { fontFamily: font.serif, fontSize: 16.5, lineHeight: 24, color: M.ink, marginTop: space.sm },
  // W34-P: tilted -7°, the stamp's left end drops about a tenth of its width below its box (and the right end rises as
  // much): room above and below so it never lands on the detail line or on "Seals of the court"
  courtStamp: { alignSelf: 'flex-end', maxWidth: '100%', marginTop: space.lg + 4, marginRight: 6, marginBottom: space.sm },
  courtSeals: { fontFamily: font.mono, fontSize: 10, letterSpacing: 1.6, color: M.inkDim, textTransform: 'uppercase', marginTop: space.lg, textAlign: 'center' },
  seals: { flexDirection: 'row', justifyContent: 'space-around', marginTop: space.sm },
  tickBox: { width: 16, height: 16, borderWidth: 1.2, borderColor: color.greenBright, borderRadius: 2, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  missMark: { width: 16, height: 18, justifyContent: 'center' },
  missStroke: { height: 2, width: 15, backgroundColor: '#C4474D', borderRadius: 1, transform: [{ rotate: '-12deg' }] },
  portraitRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.lg },
  portrait: { borderRadius: radius.sm, padding: 4 },
  portraitInner: { flex: 1, borderWidth: 1, borderColor: 'rgba(232,229,222,0.16)', alignItems: 'center', justifyContent: 'center' },
  name: { fontFamily: font.serif, fontSize: 22, color: color.text },
  nameSmall: { fontFamily: font.sansMedium, fontSize: 16, color: color.text },
  // W27-D: the accused speaks as a caption under the face: no box, no rule, a hanging quote mark
  quoteBox: { marginTop: space.xl, paddingLeft: space.lg },
  quoteMark: { position: 'absolute', left: -4, top: -14, fontFamily: font.serif, fontSize: 44, color: color.amber, opacity: 0.55 },
  quote: { fontFamily: font.serifItalic, fontSize: 21, lineHeight: 30, color: color.text },
  warn: { marginTop: space.xl },
  warnBody: { fontFamily: font.mono, fontSize: 12.5, lineHeight: 19, color: M.ink, marginTop: space.sm },
  warnRow: { fontFamily: font.mono, fontSize: 12.5, lineHeight: 18, color: M.ink },
  warnKey: { fontFamily: font.monoMedium, color: M.ink, letterSpacing: 0.4 },
  error: { fontFamily: font.sans, fontSize: 13, color: color.burgundyBright, marginTop: space.md, textAlign: 'center' },
  hold: { minHeight: 54, borderRadius: radius.md, borderWidth: 1, borderColor: color.burgundyBright, backgroundColor: color.burgundyDeep, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  holdFill: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: color.burgundy },
  holdEdge: { position: 'absolute', top: 0, bottom: 0, width: 3, backgroundColor: color.amber },
  holdText: { fontFamily: font.sansBold, fontSize: 15, letterSpacing: 0.4, color: color.text },
  roundHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pips: { flexDirection: 'row', gap: 5 },
  pip: { width: 10, height: 10, borderRadius: 5, borderWidth: 1, borderColor: color.border },
  promptBox: { marginTop: space.xl, backgroundColor: color.surface, borderRadius: radius.md, borderWidth: 1, borderColor: color.borderSoft, padding: space.lg, gap: space.md },
  promptText: { fontFamily: font.sansMedium, fontSize: 15, lineHeight: 21, color: color.text },
  tries: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  try: { width: 18, height: 4, borderRadius: 2, backgroundColor: color.border },
  tryOn: { backgroundColor: color.amber },
  triesText: { fontFamily: font.mono, fontSize: 11, color: color.textDim, marginLeft: 4 },
  retry: { marginTop: space.md, borderLeftWidth: 2, borderLeftColor: color.burgundyBright, paddingLeft: space.md },
  // W41-C1 (P1#3): a lie the interview already broke, on the record with the item that broke it
  record: { marginTop: space.md, padding: space.md, gap: 4, borderWidth: 1, borderColor: color.border, borderLeftWidth: 3, borderLeftColor: color.amber, backgroundColor: 'rgba(12,13,14,0.72)', borderRadius: radius.sm },
  recordEyebrow: { fontFamily: font.monoMedium, fontSize: 10.5, letterSpacing: 1.4, color: color.amber, textTransform: 'uppercase' },
  recordClaim: { fontFamily: font.serifItalic, fontSize: 15, lineHeight: 20, color: color.textDim, textDecorationLine: 'line-through', textDecorationColor: color.burgundyBright },
  recordItem: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.text, marginBottom: 4 },
  half: { marginTop: space.md, borderLeftWidth: 2, borderLeftColor: color.amber, paddingLeft: space.md },
  halfText: { fontFamily: font.sansMedium, fontSize: 14, color: color.amber },
  piecesText: { fontFamily: font.mono, fontSize: 11, letterSpacing: 0.8, color: color.amber, textTransform: 'uppercase' },
  placedItem: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.greenBright, marginTop: 4 },
  placedLine: { fontFamily: font.sans, fontSize: 12.5, lineHeight: 17, color: color.greenBright },
  exhibit: {
    marginTop: space.lg, alignSelf: 'center', maxWidth: 320, backgroundColor: color.paper, borderRadius: 3, paddingHorizontal: 16, paddingVertical: 12,
    borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 8,
  },
  exhibitSub: { fontFamily: font.mono, fontSize: 9.5, letterSpacing: 1.2, color: color.inkDim, textTransform: 'uppercase' },
  exhibitText: { fontFamily: font.serif, fontSize: 16, lineHeight: 22, color: color.ink, marginTop: 4 },
  refusal: { marginTop: space.lg, borderWidth: 1, borderColor: color.burgundy, backgroundColor: color.burgundyDeep, borderRadius: radius.md, padding: space.md },
  refusalText: { fontFamily: font.sansMedium, fontSize: 14, lineHeight: 20, color: color.text },
  outVeil: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(12,13,14,0.62)', alignItems: 'center', justifyContent: 'center' },
  misplaced: { borderLeftColor: color.amber },
  misplacedText: { color: color.amber },
  rewind: { minHeight: 48, borderWidth: 1, borderColor: color.border, borderStyle: 'dashed', borderRadius: radius.md, paddingHorizontal: space.md, paddingVertical: space.sm, justifyContent: 'center' },
  rewindText: { fontFamily: font.sansMedium, fontSize: 14.5, color: color.text },
  rewindNote: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: color.textDim, marginTop: 2 },
  retryText: { fontFamily: font.sansMedium, fontSize: 14, color: color.burgundyBright },
  pickHead: { padding: space.lg, paddingBottom: space.sm, borderBottomWidth: 1, borderBottomColor: color.borderSoft, gap: space.sm },
  backText: { fontFamily: font.sansMedium, fontSize: 14, color: color.textDim },
  pickPrompt: { fontFamily: font.serif, fontSize: 18, lineHeight: 24, color: color.text },
  pickBlock: { paddingHorizontal: space.lg, paddingTop: space.lg },
  chosenLabel: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.textDim },
  verdictTitle: { fontFamily: font.serif, fontSize: 34, lineHeight: 40, color: color.text, marginTop: space.md },
  starRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg, backgroundColor: color.surface, borderRadius: radius.md, borderWidth: 1, borderColor: color.borderSoft, padding: space.md },
  star: { fontSize: 34, lineHeight: 40, width: 40, textAlign: 'center' },
  starLabel: { fontFamily: font.sansBold, fontSize: 15, color: color.text },
  starBig: { flexDirection: 'row', justifyContent: 'space-around', marginTop: space.xl, paddingVertical: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  rank: { marginTop: space.lg },
  rankInsignia: { width: 34, height: 34, borderRadius: 5, marginRight: space.sm },
  prosecutor: { alignSelf: 'flex-start', marginBottom: space.md, borderRadius: radius.md, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(233,226,212,0.18)' },
  prosecutorImg: { width: 96, height: 128 },
  medal: { width: 72, height: 72, alignSelf: 'center', marginBottom: space.sm },
  rankHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: space.sm },
  rankName: { fontFamily: font.serif, fontSize: 17, color: color.text },
  rankNext: { fontFamily: font.mono, fontSize: 11, letterSpacing: 0.6, color: color.amber, flexShrink: 1, textAlign: 'right' },
  whyToggle: { alignSelf: 'center', paddingVertical: 6, paddingHorizontal: 12, minHeight: 44, justifyContent: 'center' },
  whyText: { fontFamily: font.monoMedium, fontSize: 12, letterSpacing: 1.2, color: color.textDim, textTransform: 'uppercase' },
  starCount: { fontFamily: font.mono, fontSize: 11.5, letterSpacing: 1.2, color: M.inkDim, textAlign: 'center', marginTop: space.md },
  section: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.6, color: color.textFaint, textTransform: 'uppercase' },
  narr: { fontFamily: font.serif, fontSize: 17, lineHeight: 25, color: color.text },
  reconTally: { fontFamily: font.mono, fontSize: 11.5, letterSpacing: 0.6, color: color.textDim },
  lineText: { flex: 1, fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.textDim },
});
