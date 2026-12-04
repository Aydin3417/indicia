// SERVER-ONLY. Product analytics. Events are sent from the server (one source of truth, nothing the
// client can forge into a funnel) and never contain free text a player typed.

export type Props = Record<string, string | number | boolean | null | undefined>;

export interface Analytics {
  track(distinctId: string, event: string, props?: Props): void;
  flush(): Promise<void>;
  /** H6 (GDPR erasure): drop anything queued for this player and ask the backend to delete what it holds. */
  forget(distinctId: string): Promise<void>;
}

export class NoopAnalytics implements Analytics {
  track() {}
  async flush() {}
  async forget() {}
}

/** Development: one line per event in the server log. */
export class ConsoleAnalytics implements Analytics {
  track(distinctId: string, event: string, props: Props = {}) {
    console.log(`[analytics] ${event} ${distinctId.slice(0, 12)} ${JSON.stringify(props)}`);
  }
  async flush() {}
  async forget(distinctId: string) {
    console.log(`[analytics] forget ${distinctId.slice(0, 12)}`);
  }
}

/** Tests: keep everything in memory. */
export class MemoryAnalytics implements Analytics {
  events: { distinctId: string; event: string; props: Props }[] = [];
  forgotten: string[] = [];
  track(distinctId: string, event: string, props: Props = {}) {
    this.events.push({ distinctId, event, props });
  }
  async flush() {}
  async forget(distinctId: string) {
    this.events = this.events.filter((e) => e.distinctId !== distinctId);
    this.forgotten.push(distinctId);
  }
}

/**
 * Mixpanel ingestion API (EU residency by default). Batches; flushed after each request — in the background where
 * the runtime allows it (server/http/app.ts hands the flush to `waitUntil`).
 */
export class MixpanelAnalytics implements Analytics {
  private queue: Record<string, unknown>[] = [];
  /**
   * @param gdprToken Mixpanel OAuth token for the GDPR data-deletion API (MIXPANEL_GDPR_TOKEN). Without it only the
   *   people profile is deleted; event data then needs a deletion request in the Mixpanel UI.
   */
  constructor(private token: string, private host = 'https://api-eu.mixpanel.com', private gdprToken?: string) {}

  async forget(distinctId: string) {
    this.queue = this.queue.filter((e) => (e.properties as { distinct_id?: string }).distinct_id !== distinctId);
    try {
      // people profile
      await fetch(`${this.host}/engage?ip=0`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'text/plain' },
        body: JSON.stringify([{ $token: this.token, $distinct_id: distinctId, $delete: null, $ignore_alias: true }]),
        signal: AbortSignal.timeout(5000),
      });
      // event data (GDPR API; EU projects use eu.mixpanel.com)
      if (this.gdprToken) {
        const gdprHost = this.host.includes('-eu.') ? 'https://eu.mixpanel.com' : 'https://mixpanel.com';
        const res = await fetch(`${gdprHost}/api/app/data-deletions/v3.0/?token=${encodeURIComponent(this.token)}`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', authorization: `Bearer ${this.gdprToken}` },
          body: JSON.stringify({ distinct_ids: [distinctId], compliance_type: 'GDPR' }),
          signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) console.warn(`[analytics] mixpanel deletion ${res.status}`);
      }
    } catch (e) {
      console.warn('[analytics] mixpanel deletion failed', (e as Error).message);
    }
  }

  track(distinctId: string, event: string, props: Props = {}) {
    this.queue.push({
      event,
      properties: {
        token: this.token,
        distinct_id: distinctId,
        time: Date.now(),
        $insert_id: crypto.randomUUID().replace(/-/g, '').slice(0, 32),
        ...props,
      },
    });
    if (this.queue.length >= 50) void this.flush();
  }

  async flush() {
    if (!this.queue.length) return;
    const batch = this.queue.splice(0, 50);
    try {
      const res = await fetch(`${this.host}/track?ip=0`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'text/plain' },
        body: JSON.stringify(batch),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) console.warn(`[analytics] mixpanel ${res.status}`);
    } catch (e) {
      // analytics must never break gameplay; drop the batch
      console.warn('[analytics] mixpanel unreachable', (e as Error).message);
    }
  }
}

export function analyticsFromEnv(env: Record<string, string | undefined>, dev: boolean): Analytics {
  if (env.MIXPANEL_TOKEN) return new MixpanelAnalytics(env.MIXPANEL_TOKEN, env.MIXPANEL_API_HOST || undefined, env.MIXPANEL_GDPR_TOKEN || undefined);
  return dev ? new ConsoleAnalytics() : new NoopAnalytics();
}

/** Events the app itself may report (things only the client can see). Everything else is server-side. */
export const CLIENT_EVENTS = new Set([
  'paywall_viewed', 'purchase_started', 'purchase_cancelled', 'purchase_pending', 'purchase_failed', 'invite_shared', 'onboarding_completed',
  // wave 11: the daily cold case share card (daily_open / daily_solved / daily_failed are sent by the server)
  'daily_shared',
  // wave 13: the local "next cold case" reminder (product.md analytics 6): opt-in answer and a tapped reminder
  'notification_opt_in', 'notification_opened',
  // W32-S: "Keep your file" (Sign in with Apple / Google). `provider` and `from` props only; never an email or token.
  'keep_file_prompt_shown', 'keep_file_prompt_dismissed', 'keep_file_started', 'keep_file_linked', 'keep_file_cancelled',
  'keep_file_failed', 'keep_file_conflict', 'keep_file_signed_out',
]);
