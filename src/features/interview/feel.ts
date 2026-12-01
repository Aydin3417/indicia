import { haptic } from '../../feel';

export type Feel = 'light' | 'medium' | 'break' | 'warning' | 'sting';

/** Haptic vocabulary of PLAN §5 / CONTRACT §7, through the feel layer (skipped on web and when haptics are off). */
export function feel(kind: Feel) {
  try { haptic(kind === 'break' ? 'double' : kind); } catch { /* haptics unavailable */ }
}
