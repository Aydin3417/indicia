// Feel layer: one place that maps server events (CONTRACT_V2 §7, PLAN §5) to haptics, small motion cues and,
// later, sound. Screens call `feelEvent(event)` (the desk store does it for every action); motion components
// subscribe with `useFeelCue(kind, fn)` or read the latest cue from `useFeel`.
//
// ── W28-S: the haptic vocabulary (the one table; every helper — features' `feel()`, ui.tsx `tap()` — ends in `haptic`)
// The office is made of paper, ink and brass, and the hand should feel which one it touched:
//   select   a detent: a tab turned, a knob clicked, a counter ticking over, a choice in a list
//   light    paper: a slip, a folder, a page, a bag lifted, a fact written down, a pressed line, a document line taken
//   medium   ink and doors: a rubber stamp (`land` = medium + a soft settle), the interview door, a hold that charges,
//            an exhibit card slapped down, a verdict seal lit
//   double   a claim cracking (two mediums 120 ms apart): the interview's breakthrough
//   sting    caught in a lie (rigid + a light echo)
//   warning  something went against you: patience lost, a deduction refused, a round lost, a cold case failed
//   success  the scene's tool confirming a find
//   heavy    ONLY the four biggest moments of a case, so it still means something:
//              1. a deduction confirmed (HAPTIC.confirmed)       2. the final round won (HAPTIC.won)
//              3. the verdict (HAPTIC.verdict)                    4. the first promotion (Career's rank stamp)
// Everything else that used to be heavy (the day-end punch, each verdict star, the exhibit slam, every stamp via the
// old heavy `land`) is medium now. Haptics never play on web, nor when the player turned them off in Settings.
import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { create } from 'zustand';
import type { V2Event } from '../../shared/api';
import { usePrefs } from '../state/prefs';
import { playSound, sound } from '../sound';
import { HAPTIC, SOUND, feelsFor, soundsFor, verdictSound, type FeelKind, type Haptic } from './kinds';
import { useStage } from './stage';

export { HAPTIC, LAST_HOUR_MIN, SOUND, feelsFor, lastHour, pipChange, soundsFor, tensionOn, verdictSound } from './kinds';
export type { FeelKind, Haptic } from './kinds';

/** True when a haptic may play: not on web (no engine there) and the player has not turned haptics off. */
export function hapticsOn(): boolean {
  if (Platform.OS === 'web') return false;
  try { return usePrefs.getState().haptics !== false; } catch { return true; }
}

/**
 * The one haptic vocabulary (W18-J: every feature's own helper now ends here, so the Settings switch and the web
 * guard hold everywhere). `sting` is the contradiction beat (a sharp medium, then a light echo); `land` is a stamp
 * or card landing with weight (W28-S: medium, then a soft settle; it was heavy, which wore heavy out).
 */
export function haptic(kind: Haptic) {
  if (!hapticsOn()) return;
  const impact = (s: Haptics.ImpactFeedbackStyle) => { try { Haptics.impactAsync(s).catch(() => undefined); } catch { /* unavailable */ } };
  const notify = (t: Haptics.NotificationFeedbackType) => { try { Haptics.notificationAsync(t).catch(() => undefined); } catch { /* unavailable */ } };
  switch (kind) {
    case 'select': try { Haptics.selectionAsync().catch(() => undefined); } catch { /* unavailable */ } break;
    case 'success': notify(Haptics.NotificationFeedbackType.Success); break;
    case 'sting':
      impact(Haptics.ImpactFeedbackStyle.Rigid);
      setTimeout(() => impact(Haptics.ImpactFeedbackStyle.Light), 70);
      break;
    case 'land':
      impact(Haptics.ImpactFeedbackStyle.Medium);
      setTimeout(() => impact(Haptics.ImpactFeedbackStyle.Soft), 110);
      break;
    case 'light': impact(Haptics.ImpactFeedbackStyle.Light); break;
    case 'medium': impact(Haptics.ImpactFeedbackStyle.Medium); break;
    case 'heavy': impact(Haptics.ImpactFeedbackStyle.Heavy); break;
    case 'double':
      impact(Haptics.ImpactFeedbackStyle.Medium);
      setTimeout(() => impact(Haptics.ImpactFeedbackStyle.Medium), 120);
      break;
    case 'warning': notify(Haptics.NotificationFeedbackType.Warning); break;
  }
}

export interface Cue { kind: FeelKind; seq: number; event?: V2Event }

interface FeelStore {
  seq: number;
  /** latest cue per kind */
  last: Partial<Record<FeelKind, Cue>>;
  emit: (kind: FeelKind, event?: V2Event) => void;
}

export const useFeel = create<FeelStore>((set, get) => ({
  seq: 0,
  last: {},
  emit: (kind, event) => {
    const seq = get().seq + 1;
    set({ seq, last: { ...get().last, [kind]: { kind, seq, event } } });
  },
}));

/** Sound cue for one moment (screens that want a cue without a server event). */
export function playCue(kind: FeelKind, e?: V2Event): void {
  const id = kind === 'verdict' ? verdictSound(e) : SOUND[kind];
  if (id) playSound(id);
}
/** Hook form of playCue. */
export function useAudioCue(): (kind: FeelKind) => void {
  return playCue;
}

export interface FeelOptions {
  /** false when the screen that caused the event plays its own haptics (interview, scene) */
  haptics?: boolean;
}

/** Feeds one server event through the feel layer: haptic for the strongest moment, cues for every moment. */
export function feelEvent(e: V2Event, opts: FeelOptions = {}): FeelKind[] {
  const kinds = feelsFor(e);
  if (opts.haptics !== false) {
    const strongest = kinds.find((k) => HAPTIC[k]);
    if (strongest) haptic(HAPTIC[strongest]!);
  }
  // W24-P: a big moment claims the stage first, so overlays that react to the cues below already see it busy
  useStage.getState().claim(kinds);
  const { emit } = useFeel.getState();
  for (const k of kinds) emit(k, e);
  for (const s of soundsFor(kinds, e)) {
    if (s.delay) sound.later(s.id, s.delay);
    else playSound(s.id);
  }
  return kinds;
}

/** Runs `fn` whenever a cue of `kind` is emitted after mount. */
export function useFeelCue(kind: FeelKind, fn: (cue: Cue) => void) {
  const cue = useFeel((s) => s.last[kind]);
  const first = useRef(cue?.seq ?? 0);
  const cb = useRef(fn);
  cb.current = fn;
  useEffect(() => {
    if (cue && cue.seq > first.current) cb.current(cue);
  }, [cue]);
}
