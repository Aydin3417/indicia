// W29-M: the Privacy Policy and Terms of Use links (App Store 3.1.2: tappable on the paywall, and in Settings).
// One config value: EXPO_PUBLIC_LEGAL_URL, the public web home that serves public/privacy.html and public/terms.html.
// It falls back to EXPO_PUBLIC_SHARE_URL (the same site in practice, and required for production builds by
// app.config.js), then to the web page's own origin, then to a placeholder. EXPO_PUBLIC_PRIVACY_URL /
// EXPO_PUBLIC_TERMS_URL override a single page (e.g. a hosted policy elsewhere). Pure: env and origin are injectable.

/** Placeholder until the owner sets EXPO_PUBLIC_LEGAL_URL (or EXPO_PUBLIC_SHARE_URL). */
export const LEGAL_PLACEHOLDER = 'https://indicia.example';

export interface LegalEnv {
  legal?: string;
  share?: string;
  privacy?: string;
  terms?: string;
  /** window.location.origin on the web */
  origin?: string | null;
}

// literal process.env reads, so Expo inlines them at build time
const buildEnv = (): LegalEnv => ({
  legal: process.env.EXPO_PUBLIC_LEGAL_URL,
  share: process.env.EXPO_PUBLIC_SHARE_URL,
  privacy: process.env.EXPO_PUBLIC_PRIVACY_URL,
  terms: process.env.EXPO_PUBLIC_TERMS_URL,
  origin: typeof window !== 'undefined' && typeof window.location?.origin === 'string' && /^https?:/.test(window.location.origin) ? window.location.origin : null,
});

const clean = (u: string | undefined | null) => (u && /^https?:\/\//.test(u.trim()) ? u.trim().replace(/\/+$/, '') : null);

/** The site the legal pages live on. */
export function legalBase(env: LegalEnv = buildEnv()): string {
  return clean(env.legal) ?? clean(env.share) ?? clean(env.origin) ?? LEGAL_PLACEHOLDER;
}

export function legalUrls(env: LegalEnv = buildEnv()): { privacy: string; terms: string; placeholder: boolean } {
  const base = legalBase(env);
  return {
    privacy: clean(env.privacy) ?? `${base}/privacy.html`,
    terms: clean(env.terms) ?? `${base}/terms.html`,
    placeholder: base === LEGAL_PLACEHOLDER && !clean(env.privacy),
  };
}
