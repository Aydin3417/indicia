// Wave 10: the player's assist level, "guided" or "detective".
// The engine keeps it per player per session (POST /sessions/:id/v2/assist, view.assistLevel). The device keeps the
// player's default: changing it in Settings applies it to the open investigations, and every new or joined session
// gets it right after it starts (`applyAssistDefault`). It also drives the idle glow (prefs.idleAssist).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { usePrefs } from './prefs';
import { v2 } from '../api/client';
import { useDesk } from './desk';
import { useHq } from './hq';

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
  void applyToOpenSessions(level);
}

/** The open investigations: the one on the desk, and every active one in the case list. */
async function applyToOpenSessions(level: AssistLevel): Promise<void> {
  const desk = useDesk.getState();
  const ids = new Set<string>();
  if (desk.view && desk.view.phase !== 'closed' && desk.view.assistLevel !== level) ids.add(desk.view.sessionId);
  for (const c of useHq.getState().cases ?? []) if (c.session?.status === 'active') ids.add(c.session.id);
  await Promise.all([...ids].map(async (id) => {
    try {
      const r = await v2.assist(id, level);
      // the desk shows the new level at once (no rings / counts in detective)
      if (useDesk.getState().sessionId === id) useDesk.setState({ view: r.view });
    } catch {
      // closed, left or offline: the next session start applies the default
    }
  }));
}

/** Right after a session starts or is joined: give it the player's default (guided is the server's own default). */
export async function applyAssistDefault(sessionId: string): Promise<void> {
  await hydrateAssistLevel();
  if (getAssistLevel() !== 'detective') return;
  await v2.assist(sessionId, 'detective').catch(() => undefined);
}

/** React hook: the current level. */
export const useAssistLevel = (): AssistLevel => useAssist((s) => s.level);
