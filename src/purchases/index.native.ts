// iOS / Android: RevenueCat. The app never decides it is "Plus" — after a purchase or restore it asks
// the server, which checks with RevenueCat using the secret key. Without a public SDK key (Expo Go,
// early dev builds) this falls back to test purchases.
import { Platform } from 'react-native';
import Purchases, { INTRO_ELIGIBILITY_STATUS, LOG_LEVEL, type PurchasesPackage } from 'react-native-purchases';
import { classifyStoreError } from './errors';
import { introFromStore } from './price';
import { MANAGE_URL, StoreError, testStore, type Plan, type Store } from './types';

export * from './types';

const apiKey = Platform.OS === 'ios' ? process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY : process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY;

/** M10: the SDK is configured once per app run; identity changes go through logIn. */
let configuredAs: string | null = null;
let lastActive: boolean | null = null;
let onChange: (() => void) | null = null;

/** Called (throttled by the SDK) when the store's view of the player's entitlements changes, e.g. a renewal, an Ask
 *  to Buy approval, or a purchase finished on another device: the server is asked to re-check (it trusts RevenueCat,
 *  never the app). */
export function onEntitlementChange(fn: (() => void) | null) {
  onChange = fn;
}

const revenueCat: Store = {
  kind: 'store',
  async configure(appUserId) {
    if (configuredAs === appUserId) return;
    if (configuredAs === null) {
      Purchases.setLogLevel(__DEV__ ? LOG_LEVEL.DEBUG : LOG_LEVEL.ERROR);
      // the app user id is our server's user id, so webhooks and checks line up with the account
      Purchases.configure({ apiKey: apiKey!, appUserID: appUserId });
      Purchases.addCustomerInfoUpdateListener((info) => {
        const active = Object.keys(info.entitlements.active ?? {}).length > 0;
        // the first callback only reports the state at launch; react to changes after it
        if (lastActive !== null && active !== lastActive) onChange?.();
        lastActive = active;
      });
    } else {
      // a different player on this device (account deleted / reset): switch identities, never configure twice
      lastActive = null;
      await Purchases.logIn(appUserId);
    }
    configuredAs = appUserId;
  },
  async plans() {
    let offerings;
    try {
      offerings = await Purchases.getOfferings();
    } catch (e) {
      throw new StoreError(classifyStoreError(e));
    }
    const pkgs = (offerings.current?.availablePackages ?? []).filter((p) => p.packageType === 'ANNUAL' || p.packageType === 'MONTHLY');
    // W29-M: nothing on sale here (products not approved yet, wrong storefront): say so — never show made-up prices
    if (!pkgs.length) return [];
    // iOS: an intro offer is shown only to a player Apple says is eligible (Play only returns offers one is eligible for)
    let eligible: Record<string, { status: INTRO_ELIGIBILITY_STATUS }> = {};
    if (Platform.OS === 'ios' && pkgs.some((p) => p.product.introPrice)) {
      eligible = await Purchases.checkTrialOrIntroductoryPriceEligibility(pkgs.map((p) => p.product.identifier)).catch(() => ({}));
    }
    return pkgs.map((pkg: PurchasesPackage): Plan => {
      const year = pkg.packageType === 'ANNUAL';
      const p = pkg.product;
      const offerOk = Platform.OS !== 'ios' || eligible[p.identifier]?.status === INTRO_ELIGIBILITY_STATUS.INTRO_ELIGIBILITY_STATUS_ELIGIBLE;
      const intro = offerOk ? introFromStore(p.introPrice) : undefined;
      return {
        id: p.identifier,
        title: year ? 'Annual' : 'Monthly',
        price: p.priceString,
        period: year ? 'year' : 'month',
        ...(year && p.pricePerMonthString ? { perMonth: p.pricePerMonthString } : {}),
        ...(intro ? { intro } : {}),
        handle: pkg,
      };
    }).sort((a, b) => (a.period === b.period ? 0 : a.period === 'year' ? -1 : 1));
  },
  async purchase(plan) {
    if (!plan.handle) return { ok: false, failure: 'unavailable' };
    try {
      await Purchases.purchasePackage(plan.handle as PurchasesPackage);
      return { ok: true };
    } catch (e) {
      return { ok: false, failure: classifyStoreError(e) };
    }
  },
  async restore() {
    try {
      await Purchases.restorePurchases();
      return { ok: true };
    } catch (e) {
      return { ok: false, failure: classifyStoreError(e) };
    }
  },
  async sync() {
    // W32-S: syncPurchases never shows a sheet; with "Transfer to new App User ID" it moves an active subscription to the
    // id logged in above (the kept file just opened on this device)
    await Purchases.syncPurchases().catch(() => undefined);
  },
  async manageUrl() {
    try {
      const info = await Purchases.getCustomerInfo();
      if (info.managementURL) return info.managementURL;
    } catch {
      // fall through to the store's own page
    }
    return Platform.OS === 'ios' ? MANAGE_URL.ios : MANAGE_URL.android;
  },
};

export const store: Store = apiKey ? revenueCat : testStore;
