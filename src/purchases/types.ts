/** W29-M: why a store call did not complete (src/purchases/errors.ts maps RevenueCat codes to these). */
export type StoreFailure =
  | 'cancelled' // the player closed the sheet: say nothing
  | 'pending' // Ask to Buy / a payment waiting for approval: Plus arrives later, by itself
  | 'network'
  | 'store' // the App Store / Play had a problem
  | 'not_allowed' // purchases are switched off on this device (Screen Time, family rules)
  | 'unavailable' // the product is not on sale here (not configured, not approved yet, wrong storefront)
  | 'already_owned' // this store account already has it: Restore
  | 'in_progress'
  | 'unknown';

/** An introductory offer the player is eligible for (a free trial, or a reduced price for the first periods). */
export interface IntroOffer {
  /** true = a free trial */
  free: boolean;
  /** the store's own formatted price of one intro period (e.g. "₺19,99"); "0" style strings for trials */
  price: string;
  unit: 'day' | 'week' | 'month' | 'year';
  /** units per intro period ("7" days, "1" week) */
  units: number;
  /** how many intro periods (a trial is 1) */
  cycles: number;
}

export interface Plan {
  id: string;
  title: string;
  /** the store's formatted price, in the storefront's currency (₺, €, $ …) — shown as it is, never re-computed */
  price: string;
  period: 'month' | 'year';
  /** the store's own per-month figure for a yearly plan, when the SDK has one */
  perMonth?: string;
  /** shown only when the player is eligible for it */
  intro?: IntroOffer;
  /** a store package handle (native only) */
  handle?: unknown;
}

export type PurchaseOutcome = { ok: true } | { ok: false; failure: StoreFailure };

export interface Store {
  /** 'store' = real App Store / Play billing; 'test' = no-charge development purchases */
  kind: 'store' | 'test';
  /** Idempotent: configures the SDK on the first call, switches identity (logIn) when the id changes. */
  configure(appUserId: string): Promise<void>;
  /**
   * The plans on sale. Throws (a StoreFailure in `failure`) when the offerings could not be loaded — the paywall
   * offers a retry; resolves [] when the store simply has nothing on sale here (never invented prices).
   */
  plans(): Promise<Plan[]>;
  purchase(plan: Plan): Promise<PurchaseOutcome>;
  restore(): Promise<PurchaseOutcome>;
  /**
   * W32-S: after the player's id changed on this device (a kept file opened over a guest one), quietly re-send this
   * store account's receipts so an active subscription follows the new id (RevenueCat restore behaviour "Transfer").
   * No store sheet; never throws.
   */
  sync(): Promise<void>;
  /** Where the player manages or cancels the subscription (the store's own page); null when unknown. */
  manageUrl(): Promise<string | null>;
}

/** A plans() failure. */
export class StoreError extends Error {
  constructor(public failure: StoreFailure) {
    super(`store: ${failure}`);
    this.name = 'StoreError';
  }
}

/** Test prices from the product brief — not validated market prices. Only the test store ever shows them. */
export const TEST_PLANS: Plan[] = [
  { id: 'indicia_plus_annual', title: 'Annual', price: '$44.99', period: 'year' },
  { id: 'indicia_plus_monthly', title: 'Monthly', price: '$6.99', period: 'month' },
];

/** No store: every "purchase" succeeds locally; the server only honours it in development. */
export const testStore: Store = {
  kind: 'test',
  async configure() {},
  async plans() { return TEST_PLANS; },
  async purchase() { return { ok: true }; },
  async restore() { return { ok: true }; },
  async sync() {},
  async manageUrl() { return null; },
};

/** The stores' own subscription pages (fallback when the SDK has no management URL). */
export const MANAGE_URL = {
  ios: 'https://apps.apple.com/account/subscriptions',
  android: 'https://play.google.com/store/account/subscriptions',
} as const;

/** Apple's standard licence agreement (EULA): the Terms of Use while the legal site is still a placeholder. */
export const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
