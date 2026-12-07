import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

type Persisted = {
  onboarded: boolean;
  haptics: boolean;
  /** faint glow near an unexamined spot after a while (scene) */
  idleAssist: boolean;
  /** sessions whose briefing the player has already seen */
  briefed: string[];
  /** tutorial coach marks already shown and dismissed (scene, notebook, present, deduction) */
  coached: string[];
  /** wave 13: the "next cold case is ready" morning reminder (src/notify). Off until the player says yes. */
  dailyReminder: boolean;
  /** the in-app "want a reminder?" card was answered (either way); after that only Settings offers it */
  reminderAsked: boolean;
  /** W32-S: the one "seal your file" prompt after the first real case was answered (either way); after that only
   *  Settings and the dossier offer it */
  keepFileAsked: boolean;
  /** W34-P: closed sessions whose debrief the player has reached; a reload there resumes the debrief, laid out whole */
  debriefed: string[];
  /** W37-D1: notebook items the player pinned, per session (fact / evidence ids); read through src/state/notes.ts */
  pins: Record<string, string[]>;
};

interface Prefs extends Persisted {
  ready: boolean;
  hydrate: () => Promise<void>;
  set: (p: Partial<Persisted>) => void;
  markBriefed: (sessionId: string) => void;
  markCoached: (step: string) => void;
  markDebriefed: (sessionId: string) => void;
  /** W37-D1: pin or unpin a notebook item in one session */
  togglePin: (sessionId: string, id: string) => void;
}

const KEY = 'indicia.prefs.v1';
const keys: (keyof Persisted)[] = ['onboarded', 'haptics', 'idleAssist', 'briefed', 'coached', 'dailyReminder', 'reminderAsked', 'keepFileAsked', 'debriefed', 'pins'];

export const usePrefs = create<Prefs>((set, get) => {
  const save = () => {
    const s = get();
    const out = Object.fromEntries(keys.map((k) => [k, s[k]]));
    AsyncStorage.setItem(KEY, JSON.stringify(out)).catch(() => undefined);
  };
  return {
    ready: false,
    onboarded: false,
    haptics: true,
    idleAssist: true,
    briefed: [],
    coached: [],
    dailyReminder: false,
    reminderAsked: false,
    keepFileAsked: false,
    debriefed: [],
    pins: {},
    hydrate: async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) {
          const data = JSON.parse(raw) as Partial<Persisted>;
          set(Object.fromEntries(Object.entries(data).filter(([k]) => (keys as string[]).includes(k))));
        }
      } catch {
        // storage unavailable: defaults apply
      }
      set({ ready: true });
    },
    set: (p) => { set(p); save(); },
    markBriefed: (sessionId) => {
      if (get().briefed.includes(sessionId)) return;
      set({ briefed: [...get().briefed.slice(-40), sessionId] });
      save();
    },
    markDebriefed: (sessionId) => {
      if (get().debriefed.includes(sessionId)) return;
      set({ debriefed: [...get().debriefed.slice(-40), sessionId] });
      save();
    },
    togglePin: (sessionId, id) => {
      const all = get().pins ?? {};
      const cur = all[sessionId] ?? [];
      const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
      // the newest sessions only: a long career must not grow the prefs blob forever
      const rest = Object.entries(all).filter(([k]) => k !== sessionId).slice(-30);
      set({ pins: Object.fromEntries([...rest, ...(next.length ? [[sessionId, next] as const] : [])]) });
      save();
    },
    markCoached: (step) => {
      if (get().coached.includes(step)) return;
      set({ coached: [...get().coached, step] });
      save();
    },
  };
});
