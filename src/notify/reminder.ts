// Wave 13 (W13-N): the daily cold-case reminder — web (and any other non-native) build. Local notifications do not
// exist here, so every call is a silent no-op and `reminderSupported` is false (Settings hides the switch, the daily
// screen never offers it). The native implementation is reminder.native.ts; Metro picks it on iOS/Android, and both
// files keep the same exports so TypeScript checks them against each other's callers.
import type { DailyView } from '../../shared/api';

export type ReminderPermission = 'granted' | 'undetermined' | 'denied' | 'blocked';

export const reminderSupported = false;

export async function getReminderPermission(): Promise<ReminderPermission> {
  return 'blocked';
}

/** Shows the OS prompt (native); true when notifications are now allowed. */
export async function askReminderPermission(): Promise<boolean> {
  return false;
}

/** Cancel-then-schedule from the current daily view and the player's setting. */
export async function syncDailyReminder(_view: DailyView): Promise<void> {
  return undefined;
}

export async function cancelDailyReminder(): Promise<void> {
  return undefined;
}

/** Mounted once in the root layout: a tapped reminder opens /daily. */
export function ReminderTaps(): null {
  return null;
}
