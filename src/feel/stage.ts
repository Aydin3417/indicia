// W24-P: the stage. A big moment (a deduction stamp, a broken claim, the night) claims the screen for a while;
// overlays that can wait (the Clock-star explainer, toasts) ask `useStageFree()` and come in after it, so two
// celebrations never land on top of each other. The durations are in src/features/polish/logic.ts (STAGE_MS).
//
// W27-D: two more ways to claim it, for moments longer than a server event: `claimFor(ms)` (the interview's break
// beat, ~2.6 s from the card slam to the margin note) and a held claim (`hold()` / `useStageClaim(active)`) for as long
// as a moment is on screen (the typed confession). The API stays backwards compatible: `until` and `claim(kinds)`
// are as before, and `useStageFree()` / `isStageFree()` are false while any claim is live.
import { useEffect, useState } from 'react';
import { create } from 'zustand';
import { stageUntil } from '../features/polish/logic';

interface StageStore {
  /** the timed claims end here (ms epoch) */
  until: number;
  /** how many held claims are live (each `hold()` until its release) */
  holds: number;
  claim: (kinds: readonly string[]) => void;
  /** W27-D: claim the stage for `ms` from now (never shortens a longer claim) */
  claimFor: (ms: number) => void;
  /** W27-D: claim the stage until the returned release is called (idempotent release) */
  hold: () => () => void;
}

export const useStage = create<StageStore>((set, get) => ({
  until: 0,
  holds: 0,
  claim: (kinds) => {
    const until = stageUntil(get().until, Date.now(), kinds);
    if (until !== get().until) set({ until });
  },
  claimFor: (ms) => {
    const until = Math.max(get().until, Date.now() + Math.max(0, ms));
    if (until !== get().until) set({ until });
  },
  hold: () => {
    set({ holds: get().holds + 1 });
    let released = false;
    return () => {
      if (released) return;
      released = true;
      set({ holds: Math.max(0, get().holds - 1) });
    };
  },
}));

/**
 * True when no big moment is playing (outside React: a toast host deciding whether to show). W37-B: `graceMs` keeps it
 * busy that much longer after the moment's own claim ends (DYNAMICS_AUDIT D4: the Clock-star explainer waits 3 s after a
 * stamp, a break or a verdict, so it never lands while the CONFIRMED stamp is still being read).
 */
export function isStageFree(at = Date.now(), graceMs = 0): boolean {
  const st = useStage.getState();
  return st.holds === 0 && (st.until ? st.until + graceMs : 0) <= at;
}

/** W37-B: the grace an explainer banner leaves after a big moment (D4: "never within 3 s of one"). */
export const STAGE_GRACE_MS = 3000;

/** True when no big moment is playing (and `graceMs` has passed since it ended); re-renders when that changes. */
export function useStageFree(graceMs = 0): boolean {
  const until = useStage((s) => (s.until ? s.until + graceMs : 0));
  const holds = useStage((s) => s.holds);
  const [, bump] = useState(0);
  const left = until - Date.now();
  useEffect(() => {
    if (left <= 0) return;
    const id = setTimeout(() => bump((n) => n + 1), left + 16);
    return () => clearTimeout(id);
  }, [until, left > 0]); // eslint-disable-line react-hooks/exhaustive-deps
  return left <= 0 && holds === 0;
}

/** W27-D: holds the stage while `active` (and while mounted). */
export function useStageClaim(active: boolean) {
  useEffect(() => {
    if (!active) return;
    return useStage.getState().hold();
  }, [active]);
}
