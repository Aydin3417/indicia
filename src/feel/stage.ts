// W24-P: the stage. A big moment (a deduction stamp, a broken claim, the night) claims the screen for a while;
// overlays that can wait (the Clock-star explainer, toasts) ask `useStageFree()` and come in after it, so two
// celebrations never land on top of each other. The durations are in src/features/polish/logic.ts (STAGE_MS).
import { useEffect, useState } from 'react';
import { create } from 'zustand';
import { stageUntil } from '../features/polish/logic';

interface StageStore {
  until: number;
  claim: (kinds: readonly string[]) => void;
}

export const useStage = create<StageStore>((set, get) => ({
  until: 0,
  claim: (kinds) => {
    const until = stageUntil(get().until, Date.now(), kinds);
    if (until !== get().until) set({ until });
  },
}));

/** True when no big moment is playing; re-renders when the current one ends. */
export function useStageFree(): boolean {
  const until = useStage((s) => s.until);
  const [, bump] = useState(0);
  const left = until - Date.now();
  useEffect(() => {
    if (left <= 0) return;
    const id = setTimeout(() => bump((n) => n + 1), left + 16);
    return () => clearTimeout(id);
  }, [until, left > 0]); // eslint-disable-line react-hooks/exhaustive-deps
  return left <= 0;
}
