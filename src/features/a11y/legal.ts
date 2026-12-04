// W29-T: the legal and support pages Settings links to (Apple 3.1.2 / 5.1.1). Temporary local helper: package M adds
// the shared one in src/purchases/; the coordinator unifies them after the merge.
export type LegalPage = 'privacy' | 'terms' | 'support';

const base = () => (process.env.EXPO_PUBLIC_LEGAL_BASE_URL?.trim().replace(/\/+$/, '') || 'https://indicia.app');

export const legalLink = (page: LegalPage) => `${base()}/${page}.html`;
