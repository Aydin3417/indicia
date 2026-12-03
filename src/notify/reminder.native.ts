// Wave 13 (W13-N): the daily cold-case reminder on iOS/Android — the expo-notifications side of src/notify/plan.ts.
// Local only (no push server, no token): after a cold case is closed, one notification for the next morning.
// Nothing here runs on app start except the tap listener; the permission prompt is only ever shown on request
// (the card after the first solved case, or the Settings switch).
import { useEffect } from 'react';
import { LogBox, Platform } from 'react-native';
import { router } from 'expo-router';
import * as Notifications from 'expo-notifications';

// W26-N: Expo Go warns on import that push is not supported there. We only use local notifications (which Expo Go
// supports), so the yellow banner would only confuse a playtester.
LogBox.ignoreLogs(['`expo-notifications` functionality is not fully supported in Expo Go']);
import type { DailyView } from '../../shared/api';
import { usePrefs } from '../state/prefs';
import { useI18n } from '../i18n';
import { shellTranslate } from '../i18n/shell';
import { api } from '../api/client';
import { REMINDER_ID, REMINDER_ROUTE, applyReminderPlan, planReminder, type ReminderScheduler } from './plan';

export type ReminderPermission = 'granted' | 'undetermined' | 'denied' | 'blocked';

export const reminderSupported = Platform.OS === 'ios' || Platform.OS === 'android';

const CHANNEL = 'daily-cold-case';

function allowed(p: Notifications.NotificationPermissionsStatus): boolean {
  return p.granted || p.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
}

export async function getReminderPermission(): Promise<ReminderPermission> {
  try {
    const p = await Notifications.getPermissionsAsync();
    if (allowed(p)) return 'granted';
    if (p.status === 'undetermined') return 'undetermined';
    return p.canAskAgain ? 'denied' : 'blocked';
  } catch {
    return 'blocked';
  }
}

let channelReady: Promise<void> | null = null;
function ensureChannel(): Promise<void> {
  if (Platform.OS !== 'android') return Promise.resolve();
  // Android 13+: the permission prompt only appears once a channel exists
  channelReady ??= Notifications.setNotificationChannelAsync(CHANNEL, {
    name: shellTranslate(useI18n.getState().locale, 'shell.notify.channel'),
    importance: Notifications.AndroidImportance.DEFAULT,
  }).then(() => undefined, () => { channelReady = null; });
  return channelReady;
}

export async function askReminderPermission(): Promise<boolean> {
  try {
    await ensureChannel();
    const now = await Notifications.getPermissionsAsync();
    if (allowed(now)) return true;
    if (!now.canAskAgain) return false;
    const p = await Notifications.requestPermissionsAsync({ ios: { allowAlert: true, allowSound: true, allowBadge: false } });
    return allowed(p);
  } catch {
    return false;
  }
}

const scheduler: ReminderScheduler = {
  cancel: async (id) => { await Notifications.cancelScheduledNotificationAsync(id).catch(() => undefined); },
  schedule: async (id, at, content) => {
    await ensureChannel();
    await Notifications.scheduleNotificationAsync({
      identifier: id,
      content: { title: content.title, body: content.body, data: content.data, sound: 'default' },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, channelId: CHANNEL },
    });
  },
};

const content = (number: number, streak: number, title?: string) => {
  const locale = useI18n.getState().locale;
  // W25-D: name the waiting file when the view knew it (curiosity beats a bare number)
  const key = title
    ? (streak > 0 ? 'shell.notify.bodyTitledStreak' : 'shell.notify.bodyTitled')
    : (streak > 0 ? 'shell.notify.bodyStreak' : 'shell.notify.body');
  return {
    title: shellTranslate(locale, 'shell.notify.title'),
    body: shellTranslate(locale, key, { n: number, streak, title: title ?? '' }),
  };
};

/** Serialised: two quick syncs (a solve and a refocus) never leave two reminders behind. */
let queue: Promise<void> = Promise.resolve();
const serial = (fn: () => Promise<void>) => (queue = queue.then(fn, fn).catch(() => undefined));

export function syncDailyReminder(view: DailyView): Promise<void> {
  return serial(async () => {
    const on = usePrefs.getState().dailyReminder && (await getReminderPermission()) === 'granted';
    const plan = planReminder(
      { number: view.number, msToNext: view.msToNext, status: view.play.status, streak: view.streak.current, nextTitle: view.tomorrow?.number === view.number + 1 ? view.tomorrow.title : undefined },
      on,
      Date.now(),
    );
    await applyReminderPlan(scheduler, plan, content);
  });
}

export function cancelDailyReminder(): Promise<void> {
  return serial(() => scheduler.cancel(REMINDER_ID));
}

let lastHandled: string | null = null;

/** Mounted once in the root layout: a tapped reminder opens /daily (warm start and cold start). */
export function ReminderTaps(): null {
  const response = Notifications.useLastNotificationResponse();
  useEffect(() => {
    if (!response) return;
    const req = response.notification.request;
    const data = req.content.data as { url?: unknown; kind?: unknown } | undefined;
    if (req.identifier !== REMINDER_ID && data?.kind !== 'cold_case') return;
    if (response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
    const key = `${req.identifier}@${response.notification.date}`;
    if (lastHandled === key) return;
    lastHandled = key;
    api.event('notification_opened', { kind: 'cold_case' });
    // No effect cleanup on purpose: clearing the response below re-runs this effect, which must not cancel the jump.
    // The delay lets the index redirect to /hq run first, so Back from the daily case lands at headquarters.
    if (usePrefs.getState().onboarded) setTimeout(() => router.push(REMINDER_ROUTE), 250);
    // handled: a later cold start must not reopen /daily from the same old tap
    try { Notifications.clearLastNotificationResponse(); } catch { /* older native module: dedupe by key only */ }
  }, [response]);
  return null;
}
