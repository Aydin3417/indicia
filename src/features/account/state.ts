// W32-S: the app's "Keep your file" state — how this file is kept, which sign-ins this phone offers, the sign-in in
// progress and the two-files choice waiting for the player. The logic is ./flow.ts; this wires the real pieces in.
import { create } from 'zustand';
import { auth, supabaseAuth } from '../../api/auth';
import type { Provider } from '../../api/gotrue';
import { api } from '../../api/client';
import { store as purchases } from '../../purchases';
import { useHq } from '../../state/hq';
import { usePrefs } from '../../state/prefs';
import { toast } from '../../state/toasts';
import { t } from '../../i18n';
import { availableProviders, device, webBuild } from './device';
import { keepFile, type ChoiceAnswer, type ConflictChoice, type KeepOutcome } from './flow';

interface AccountState {
  ready: boolean;
  /** null = no identity yet (or dev tokens) */
  account: { anonymous: boolean; providers: Provider[] } | null;
  /** the sign-ins this phone offers (empty on the web and in builds without them) */
  offered: Provider[];
  /** a sealed file this phone lost its sign-in to */
  lost: Provider[] | null;
  busy: Provider | null;
  choice: ConflictChoice | null;
  hydrate: () => Promise<void>;
  keep: (provider: Provider, from: string) => Promise<KeepOutcome>;
  answer: (a: ChoiceAnswer) => void;
  signOut: () => Promise<void>;
}

let resolveChoice: ((a: ChoiceAnswer) => void) | null = null;

export const useAccount = create<AccountState>((set, get) => ({
  ready: false,
  account: null,
  offered: [],
  lost: null,
  busy: null,
  choice: null,
  hydrate: async () => {
    const [account, offered, lost] = await Promise.all([
      auth.account().catch(() => null),
      availableProviders(supabaseAuth).catch(() => [] as Provider[]),
      auth.lostProviders().catch(() => null),
    ]);
    set({ ready: true, account, offered, lost });
  },
  keep: async (provider, from) => {
    if (get().busy) return { kind: 'cancelled' };
    set({ busy: provider });
    try {
      const out = await keepFile(provider, {
        auth,
        device,
        api,
        store: purchases,
        choose: (c) => new Promise<ChoiceAnswer>((ok) => { resolveChoice = ok; set({ choice: c }); }),
        event: (name, props) => api.event(name, props),
      }, from);
      if (out.kind === 'linked') toast({ title: t('w32s.linked'), tone: 'proof' });
      else if (out.kind === 'opened') toast({ title: out.moved ? t('w32s.opened.moved', { n: out.moved }) : t('w32s.opened'), tone: 'proof' });
      else if (out.kind === 'kept_here') toast({ title: t('w32s.kept'), tone: 'neutral' });
      else if (out.kind === 'failed') toast({ title: t(`w32s.fail.${out.reason}`), tone: 'alert' });
      if (out.kind === 'linked' || out.kind === 'opened') await useHq.getState().refresh();
      return out;
    } finally {
      resolveChoice = null;
      set({ busy: null, choice: null });
      await get().hydrate();
    }
  },
  answer: (a) => {
    const r = resolveChoice;
    resolveChoice = null;
    set({ choice: null });
    r?.(a);
  },
  signOut: async () => {
    api.event('keep_file_signed_out', {});
    await auth.signOut();
    // W34-P: the blank file is a new file; its first real case may offer "Keep your file" again
    usePrefs.getState().set({ keepFileAsked: false });
    // W33-QA: the blank file replaces the sealed one everywhere at once: HQ's cached profile (name, rank, Plus) and the
    // store SDK's user (refresh → purchases.configure with the new id) no longer wait for HQ's next focus
    await useHq.getState().refresh();
    await get().hydrate();
  },
}));

// the identity changed underneath (a refresh that lost a sealed file's sign-in, sign out, a link): show it
auth.onChange(() => { useAccount.getState().hydrate().catch(() => undefined); });

// development only: lets the web QA driver (scripts/w32/shots.ts) show states the browser cannot reach by itself
if (__DEV__) (globalThis as { __indiciaAccount?: typeof useAccount }).__indiciaAccount = useAccount;
