// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../src/components/Crash';
import { useCallback, useEffect, useRef, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ErrorState, Loading } from '../../src/components/ui';
import { api, ApiFailure } from '../../src/api/client';
import { usePrefs } from '../../src/state/prefs';
import { applyAssistDefault } from '../../src/state/assist';
import { useT } from '../../src/i18n';

/** Invitation links land here: indicia://join/ABC234 or https://…/join/ABC234 */
export default function JoinByLink() {
  const t = useT();
  const { code } = useLocalSearchParams<{ code: string }>();
  const setPrefs = usePrefs((s) => s.set);
  const [error, setError] = useState<{ message: string; retry: boolean } | null>(null);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);

  const join = useCallback(async () => {
    setError(null);
    try {
      const { sessionId } = await api.join(code ?? '');
      await applyAssistDefault(sessionId);
      // an invited friend skips the tutorial; it stays in the case library
      setPrefs({ onboarded: true });
      if (alive.current) router.replace(`/desk/${sessionId}/room`);
    } catch (e) {
      // W19-R: a dead line can be retried from here (the link stays good); a wrong or full room cannot
      const transient = e instanceof ApiFailure ? e.code === 'network' || e.status >= 500 : true;
      if (alive.current) setError({ message: e instanceof ApiFailure ? e.message : t('join.failed'), retry: transient });
    }
  }, [code, setPrefs, t]);

  useEffect(() => { join(); }, [join]);

  if (error) return <ErrorState message={error.message} onRetry={error.retry ? join : undefined} />;
  return <Loading label={t('join.joining', { code: code ?? '' })} />;
}
