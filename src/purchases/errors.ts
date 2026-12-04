// W29-M: what went wrong with a store call, in words the paywall can say. Pure (no SDK import), so it is tested
// under Node. The codes are RevenueCat's PURCHASES_ERROR_CODE values (strings "0"…"42", stable across SDK versions).
import type { StoreFailure } from './types';

const BY_CODE: Record<string, StoreFailure> = {
  '1': 'cancelled', // PURCHASE_CANCELLED_ERROR
  '2': 'store', // STORE_PROBLEM_ERROR
  '3': 'not_allowed', // PURCHASE_NOT_ALLOWED_ERROR (parental controls, device restrictions)
  '4': 'store', // PURCHASE_INVALID_ERROR
  '5': 'unavailable', // PRODUCT_NOT_AVAILABLE_FOR_PURCHASE_ERROR
  '6': 'already_owned', // PRODUCT_ALREADY_PURCHASED_ERROR
  '7': 'already_owned', // RECEIPT_ALREADY_IN_USE_ERROR
  '10': 'network', // NETWORK_ERROR
  '13': 'already_owned', // RECEIPT_IN_USE_BY_OTHER_SUBSCRIBER_ERROR
  '15': 'in_progress', // OPERATION_ALREADY_IN_PROGRESS_ERROR
  '20': 'pending', // PAYMENT_PENDING_ERROR (Ask to Buy, slow card, SCA)
  '23': 'unavailable', // CONFIGURATION_ERROR (products not set up / not approved yet)
  '32': 'network', // PRODUCT_REQUEST_TIMED_OUT_ERROR
  '35': 'network', // OFFLINE_CONNECTION_ERROR
  '40': 'already_owned', // PURCHASE_BELONGS_TO_OTHER_USER
};

/** Classifies an error thrown by react-native-purchases (or anything else) into a StoreFailure. */
export function classifyStoreError(e: unknown): StoreFailure {
  const err = (e ?? {}) as { code?: unknown; userCancelled?: unknown };
  if (err.userCancelled === true) return 'cancelled';
  const code = typeof err.code === 'string' || typeof err.code === 'number' ? String(err.code) : '';
  return BY_CODE[code] ?? 'unknown';
}

/** The paywall's string key for a failure (src/purchases/strings.ts). Cancelling says nothing. */
export function failureKey(f: StoreFailure): string | null {
  return f === 'cancelled' ? null : `purchases.fail.${f}`;
}
