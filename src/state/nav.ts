// W33-QA (RC2): back to headquarters without piling up screens. `router.replace('/hq')` from inside a case swapped only
// the desk for a new HQ: the old HQ and the case page stayed mounted underneath. Three cases back to back in one tab
// left three HQs and three case pages in the root stack (DOM 477 → 8 800 nodes, heap 21 → 70 MB). `dismissTo` pops
// back to the HQ already in the stack (and adds one when there is none: a cold start on a deep link).
import { router } from 'expo-router';

export const HQ_HREF = '/hq' as const;

/** Leave a case (or any screen above HQ) for headquarters, dropping everything above it. */
export function goHq() {
  router.dismissTo(HQ_HREF);
}
