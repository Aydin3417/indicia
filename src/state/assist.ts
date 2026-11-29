// Wave 10 (U1): the player's assist level, "guided" or "detective".
// The engine flag belongs to stream G; until a server/profile field exists this preference lives on the device,
// behind these three functions only. When G lands the API, change `setAssistLevel` to also call it (and hydrate
// from the profile) — screens read `useAssistLevel()` and do not need to change.
// Today it drives the one client-side assist that exists: the idle glow near an unexamined spot (prefs.idleAssist).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { usePrefs } from './prefs';

export type AssistLevel = 'guided' | 'detective';

const KEY = 'indicia.assist.v1';

interface AssistStore {
  level: AssistLevel;
  ready: boolean;
}

const useAssist = create<AssistStore>(() => ({ level: 'guided', ready: false }));

/** Load the saved level once (safe to call more than once). */
export async function hydrateAssistLevel(): Promise<void> {
  if (useAssist.getState().ready) return;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw === 'guided' || raw === 'detective') useAssist.setState({ level: raw });
  } catch {
    // storage unavailable: guided
  }
  useAssist.setState({ ready: true });
}

/** The current level, outside React (stores, engine calls). */
export const getAssistLevel = (): AssistLevel => useAssist.getState().level;

/** Change the level: saved on the device and mirrored into the client-side assists that exist today. */
export function setAssistLevel(level: AssistLevel): void {
  useAssist.setState({ level });
  AsyncStorage.setItem(KEY, level).catch(() => undefined);
  usePrefs.getState().set({ idleAssist: level === 'guided' });
}

/** React hook: the current level. */
export const useAssistLevel = (): AssistLevel => useAssist((s) => s.level);
