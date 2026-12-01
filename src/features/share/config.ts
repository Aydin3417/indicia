// Wave 19, stream S: where a shared card sends a friend. ONE place to change.
//
// OWNER TODO (docs/handoff/W19-S.md): set EXPO_PUBLIC_SHARE_URL to the public web home of the game, e.g.
// `https://play.indicia.app` (no trailing slash), in every EAS profile and for the web export. The web build already
// serves the same routes as the app (expo-router), so `<base>/case/<id>` and `<base>/daily` open the case detail and
// today's cold case. For those links to open the installed app instead of the browser, the same domain needs iOS
// associated domains (`applinks:<domain>` + apple-app-site-association) and Android intent filters (assetlinks.json).
// Inside the app the custom scheme already works: `indicia://case/<id>` and `indicia://daily` (app.json "scheme").
import { Platform } from 'react-native';

/** Placeholder until the owner sets EXPO_PUBLIC_SHARE_URL. Never shown as-is on a release card (see `shareBase`). */
export const SHARE_URL_PLACEHOLDER = 'https://indicia.example';

/** The app's custom URL scheme (must match app.json `expo.scheme`). */
export const APP_SCHEME = 'indicia';

const trim = (u: string) => u.replace(/\/+$/, '');

/**
 * The web base for links on cards: EXPO_PUBLIC_SHARE_URL when set; on the web, the page's own origin (so local and
 * preview builds share working links); otherwise the placeholder.
 */
export function shareBase(): string {
  const env = process.env.EXPO_PUBLIC_SHARE_URL;
  if (env) return trim(env);
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.location?.origin) return trim(window.location.origin);
  return SHARE_URL_PLACEHOLDER;
}

export type ShareTarget = { kind: 'case'; caseId: string } | { kind: 'daily' };

/** `https://<base>/case/<id>` · `https://<base>/daily` */
export function shareLink(target: ShareTarget, base = shareBase()): string {
  return target.kind === 'case' ? `${base}/case/${encodeURIComponent(target.caseId)}` : `${base}/daily`;
}

/** `indicia://case/<id>` · `indicia://daily` — the in-app deep link for the same target. */
export function appLink(target: ShareTarget): string {
  return target.kind === 'case' ? `${APP_SCHEME}://case/${encodeURIComponent(target.caseId)}` : `${APP_SCHEME}://daily`;
}

