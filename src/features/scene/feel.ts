import { haptic, type Haptic } from '../../feel';

/** Haptic vocabulary of the scene (PLAN §5): fact = light, tool switch = selection, refusal = warning.
 * W18-J: through the feel layer's one `haptic` (web guard, Settings switch); `enabled` still lets the scene mute it. */
export function makeFeel(enabled: boolean) {
  const run = (k: Haptic) => { if (enabled) { try { haptic(k); } catch { /* unavailable */ } } };
  return {
    select: () => run('select'),
    light: () => run('light'),
    medium: () => run('medium'),
    warning: () => run('warning'),
    success: () => run('success'),
  };
}
export type Feel = ReturnType<typeof makeFeel>;
