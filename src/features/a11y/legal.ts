// W29: the legal and support pages Settings links to (Apple 3.1.2 / 5.1.1). One source of truth for the site:
// src/purchases/legal.ts (EXPO_PUBLIC_LEGAL_URL → EXPO_PUBLIC_SHARE_URL → web origin → placeholder), so the paywall
// and Settings can never point at different places.
import { legalBase, legalUrls } from '../../purchases/legal';

export type LegalPage = 'privacy' | 'terms' | 'support';

export const legalLink = (page: LegalPage): string => {
  if (page === 'support') return `${legalBase()}/support.html`;
  return legalUrls()[page];
};
