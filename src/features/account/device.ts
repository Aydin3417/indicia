// W32-S: the web build has no Sign in with Apple sheet and no app redirect to come back to: sealing a file is offered
// in the iPhone and Android app only (the card says so). The native build uses ./device.native.ts.
import type { SignInDevice } from './flow';
import type { Provider } from '../../api/gotrue';

const no = async () => null;

export const device: SignInDevice = {
  apple: no,
  browser: no,
  redirectUri: () => '',
  async nonce() { return { raw: '', hashed: '' }; },
  async pkce() { return { verifier: '', challenge: '' }; },
};

export async function availableProviders(_supabase: boolean): Promise<Provider[]> {
  return [];
}

export const webBuild = true;
