// Player identity (wave 10, code review C1; W32-S: keeping the file with Apple / Google).
//
// With EXPO_PUBLIC_SUPABASE_URL + EXPO_PUBLIC_SUPABASE_ANON_KEY set, every player is a Supabase Auth user: the first
// launch signs in anonymously (a guest file), the session is kept in AsyncStorage and refreshed before it expires, and
// the access token goes to our API (which verifies it against the project's JWKS). "Keep your file" links Sign in with
// Apple / Google to that same user, so the id — progress, career, the RevenueCat customer — stays (src/features/account).
// Without those variables — development only — the identity is a random `dev.<uuid>` token, which only a dev server
// accepts. A release build without them refuses to make one up (the API would reject it anyway).
// Plain REST, no supabase-js: the logic is src/api/authCore.ts (tested), the calls src/api/gotrue.ts.
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import { createAuthCore } from './authCore';
import { GoTrue } from './gotrue';

export { AuthError } from './gotrue';
export type { AuthSession, Provider } from './gotrue';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
/** true when this build signs players in with Supabase Auth */
export const supabaseAuth = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

export const auth = createAuthCore({
  gotrue: supabaseAuth ? new GoTrue(SUPABASE_URL!, SUPABASE_ANON_KEY!) : null,
  storage: AsyncStorage,
  dev: __DEV__,
  randomId: () => Crypto.randomUUID(),
  warn: (m) => console.warn(m),
});

/**
 * The bearer token for our API. `force` refreshes even a token that looks valid (after a 401).
 * Throws AuthError when no identity can be had.
 */
export const accessToken = (force = false) => auth.accessToken(force);

/** The signed-in Supabase user id (null with dev tokens or before the first sign-in). */
export const currentUserId = () => auth.currentUserId();

/** Forget this device's identity (after account deletion, Sign out or Settings → Reset). The next request starts a new one. */
export const signOut = () => auth.signOut();
