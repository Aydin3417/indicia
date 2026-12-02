// W23-A: where Indicia's motif plays. Music is sparse on purpose: three places, each a one-shot —
//   headquarters (the theme, a few seconds after the desk settles, once per launch),
//   the night report (the night motif, when the report opens fresh after a day ends),
//   the verdict (resolved for a confession or a charge, unresolved for a weak / wrongful / thrown-out case).
// Never under an interview or a dialogue: the engine stops music when the interview room comes up, and the verdict
// cue is requested from the verdict beat itself (after the confession has been read).
import { useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import { sound } from './engine';
import type { MusicId } from './catalog';

export interface MusicOptions {
  /** ms after the screen gains focus (the cue also waits for any moment sting to finish) */
  delayMs?: number;
  /** at most once per app launch */
  once?: boolean;
}

/** Plays `id` while the calling screen is focused (null: nothing); fades it out when the screen loses focus. */
export function useMusic(id: MusicId | null, opts: MusicOptions = {}): void {
  const { delayMs = 0, once = false } = opts;
  useFocusEffect(
    useCallback(() => {
      if (!id) return undefined;
      try { sound.playMusic(id, delayMs, once); } catch { /* never break a screen over a sound */ }
      return () => { try { sound.stopMusic(id); } catch { /* gone */ } };
    }, [id, delayMs, once]),
  );
}

/** The verdict cue for a case outcome. */
export function verdictMusic(outcome: string | undefined): MusicId {
  return outcome === 'confession' || outcome === 'charged' ? 'verdict_resolved' : 'verdict_unresolved';
}
