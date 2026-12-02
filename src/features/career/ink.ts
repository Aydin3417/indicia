// W22-M: the pen the detective writes their name with (a rank perk). A device preference, cosmetic only.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { INKS, inkFor, type InkId } from './perks';

const KEY = 'indicia.ink.v1';

interface InkStore {
  chosen: InkId | null;
  ready: boolean;
}

const useInkStore = create<InkStore>(() => ({ chosen: null, ready: false }));

async function hydrate() {
  if (useInkStore.getState().ready) return;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw && raw in INKS) useInkStore.setState({ chosen: raw as InkId });
  } catch {
    // storage unavailable: the best unlocked ink
  }
  useInkStore.setState({ ready: true });
}

export function chooseInk(ink: InkId) {
  useInkStore.setState({ chosen: ink });
  AsyncStorage.setItem(KEY, ink).catch(() => undefined);
}

/** The ink in use at this rank, and its colour. */
export function useInk(rankIndex: number): { id: InkId; color: string; chosen: InkId | null } {
  const chosen = useInkStore((s) => s.chosen);
  if (!useInkStore.getState().ready) void hydrate();
  const id = inkFor(rankIndex, chosen);
  return { id, color: INKS[id].color, chosen };
}
