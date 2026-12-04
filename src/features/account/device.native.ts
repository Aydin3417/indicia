// W32-S: the phone's side of "Keep your file" — the native Sign in with Apple sheet (iOS), an auth browser session for
// Google (Supabase-hosted OAuth with PKCE: no Google SDK or native client ids in the app), and the randomness.
// The web build uses ./device.ts (sealing is not offered in a browser).
import { Platform } from 'react-native';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as WebBrowser from 'expo-web-browser';
import * as Crypto from 'expo-crypto';
import { makeRedirectUri } from 'expo-auth-session';
import type { SignInDevice } from './flow';
import { offeredProviders, parseProviders } from './flow';
import type { Provider } from '../../api/gotrue';

const b64url = (b64: string) => b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const bytesB64url = (bytes: Uint8Array) => {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return b64url(btoa(bin));
};

export const device: SignInDevice = {
  async apple(hashedNonce) {
    try {
      const c = await AppleAuthentication.signInAsync({
        // e-mail only (Apple lets the player hide it behind a relay address); no name — the dossier has its own
        requestedScopes: [AppleAuthentication.AppleAuthenticationScope.EMAIL],
        nonce: hashedNonce,
      });
      if (!c.identityToken) return null;
      return { identityToken: c.identityToken, authorizationCode: c.authorizationCode ?? undefined };
    } catch (e) {
      if ((e as { code?: string }).code === 'ERR_REQUEST_CANCELED') return null;
      throw e;
    }
  },
  async browser(url, redirect) {
    const r = await WebBrowser.openAuthSessionAsync(url, redirect, { preferEphemeralSession: false });
    return r.type === 'success' ? r.url : null;
  },
  // indicia://auth-callback in a store build (exp://…/--/auth-callback in Expo Go); allowed in Supabase → URL configuration
  redirectUri: () => makeRedirectUri({ scheme: 'indicia', path: 'auth-callback' }),
  async nonce() {
    const raw = bytesB64url(Crypto.getRandomBytes(24));
    const hashed = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, raw);
    return { raw, hashed };
  },
  async pkce() {
    const verifier = bytesB64url(Crypto.getRandomBytes(48));
    const challenge = b64url(await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, verifier, { encoding: Crypto.CryptoEncoding.BASE64 }));
    return { verifier, challenge };
  },
};

/** The sign-ins this phone can offer (EXPO_PUBLIC_SIGNIN_PROVIDERS, the platform, Apple's availability). */
export async function availableProviders(supabase: boolean): Promise<Provider[]> {
  if (!supabase) return [];
  const appleAvailable = Platform.OS === 'ios' ? await AppleAuthentication.isAvailableAsync().catch(() => false) : false;
  return offeredProviders({ os: Platform.OS, enabled: parseProviders(process.env.EXPO_PUBLIC_SIGNIN_PROVIDERS), appleAvailable });
}

/** true on the web build only (./device.ts) */
export const webBuild = false;
