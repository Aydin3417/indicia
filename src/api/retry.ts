// W19-R: the request loop of src/api/client.ts, pure and injectable so it can be tested without a device or a server.
// One attempt = `send(forceToken)`; the loop decides what to retry, when to refresh the token, and turns every way a
// response can go wrong (no network, our own timeout, a 5xx from a proxy with an HTML body, an empty 200) into an
// ApiFailure with a sentence the player can read. The player never sees "HTTP 502" or a raw parser error.
import type { ApiError, ErrorReason } from '../../shared/api';

export class ApiFailure extends Error {
  constructor(
    message: string,
    public code: ApiError['code'] | 'network',
    public status: number,
    /** v2: machine-readable detail (CONTRACT_V2 §1 Errors) */
    public reason?: ErrorReason,
  ) {
    super(message);
  }
}

/** The bits of a fetch Response the loop reads. */
export interface ResponseLike {
  status: number;
  ok: boolean;
  json(): Promise<unknown>;
}

export interface RetryOptions {
  /** one attempt; throws ApiFailure('network') when the request did not get an answer (offline, DNS, timeout) */
  send: (forceToken: boolean) => Promise<ResponseLike>;
  /** retry network failures and 502/503/504 (only safe for idempotent requests) */
  retry: boolean;
  retries: number;
  backoff: (attempt: number) => number;
  sleep: (ms: number) => Promise<void>;
  /** the sentence for a server that answered badly (5xx without a readable error, or an unreadable body) */
  serverMessage: () => string;
}

const RETRY_STATUS = new Set([502, 503, 504]);

export async function sendWithRetry<T>(o: RetryOptions): Promise<T> {
  let refreshed = false;
  let force = false;
  for (let attempt = 0; ; attempt++) {
    let res: ResponseLike;
    try {
      res = await o.send(force);
      force = false;
    } catch (e) {
      if (o.retry && e instanceof ApiFailure && e.code === 'network' && attempt < o.retries) {
        await o.sleep(o.backoff(attempt));
        continue;
      }
      throw e;
    }
    // an expired or rotated token: refresh once and repeat (the request was not executed)
    if (res.status === 401 && !refreshed) {
      refreshed = true;
      force = true;
      attempt -= 1;
      continue;
    }
    if (o.retry && RETRY_STATUS.has(res.status) && attempt < o.retries) {
      await o.sleep(o.backoff(attempt));
      continue;
    }
    const data = await res.json().catch(() => undefined);
    if (!res.ok) {
      const err = data && typeof data === 'object' ? (data as Partial<ApiError>) : null;
      // a 5xx with no game error of its own (a proxy page, a crash) says nothing useful: say it in the player's words
      const readable = typeof err?.error === 'string' && err.error && !(res.status >= 500 && (err.code ?? 'server') === 'server' && !err.reason);
      throw new ApiFailure(readable ? err!.error! : o.serverMessage(), err?.code ?? 'server', res.status, err?.reason);
    }
    // a 2xx whose body is not JSON (a captive portal, a truncated reply) must not reach a screen as `undefined`
    if (data === undefined) throw new ApiFailure(o.serverMessage(), 'server', res.status);
    return data as T;
  }
}
