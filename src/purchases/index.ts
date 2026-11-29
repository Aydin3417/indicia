// Web and any build without store keys: test purchases (the server accepts them only in development).
import { testStore, type Store } from './types';

export * from './types';
export const store: Store = testStore;
/** No store events on the web / test store. */
export function onEntitlementChange(_fn: (() => void) | null) {}
