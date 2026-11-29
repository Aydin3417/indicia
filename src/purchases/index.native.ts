// iOS / Android: RevenueCat. The app never decides it is "Plus" — after a purchase or restore it asks
// the server, which checks with RevenueCat using the secret key. Without a public SDK key (Expo Go,
// early dev builds) this falls back to test purchases.
import { Platform } from 'react-native';
import Purchases, { LOG_LEVEL, type PurchasesPackage } from 'react-native-purchases';
import { TEST_PLANS, testStore, type Plan, type Store } from './types';

export * from './types';

const apiKey = Platform.OS === 'ios' ? process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY : process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY;

/** M10: the SDK is configured once per app run; identity changes go through logIn. */
let configuredAs: string | null = null;
let lastActive: boolean | null = null;
let onChange: (() => void) | null = null;

/** Called (throttled by the SDK) when the store's view of the player's entitlements changes, e.g. a renewal or a
 *  purchase finished on another device: the server is asked to re-check (it trusts RevenueCat, never the app). */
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
    try {
      const offerings = await Purchases.getOfferings();
      const pkgs = offerings.current?.availablePackages ?? [];
      if (!pkgs.length) return TEST_PLANS.map((p) => ({ ...p, handle: undefined }));
      return pkgs.map((pkg: PurchasesPackage): Plan => {
        const year = pkg.packageType === 'ANNUAL';
        const perMonth = year ? pkg.product.price / 12 : undefined;
        return {
          id: pkg.product.identifier,
          title: year ? 'Annual' : 'Monthly',
          price: pkg.product.priceString,
          period: year ? 'year' : 'month',
          note: perMonth ? `≈ ${pkg.product.currencyCode} ${perMonth.toFixed(2)} / month` : undefined,
          handle: pkg,
        };
      });
    } catch {
      return [];
    }
  },
  async purchase(plan) {
    if (!plan.handle) return { ok: false, error: 'This plan is not available in the store yet.' };
    try {
      await Purchases.purchasePackage(plan.handle as PurchasesPackage);
      return { ok: true };
    } catch (e) {
      const err = e as { userCancelled?: boolean; message?: string };
      if (err.userCancelled) return { ok: false, cancelled: true };
      return { ok: false, error: 'The purchase did not go through.' };
    }
  },
  async restore() {
    try {
      await Purchases.restorePurchases();
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not restore purchases.' };
    }
  },
};

export const store: Store = apiKey ? revenueCat : testStore;
