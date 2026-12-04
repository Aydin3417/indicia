// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../src/components/Crash';
import { useCallback, useEffect, useRef, useState } from 'react';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { ErrorState, Loading } from '../../src/components/ui';
import { api, ApiFailure } from '../../src/api/client';
import { joinRefusal } from '../../src/api/joinRefusal';
import { PaperButton } from '../../src/components/paper';
import { space } from '../../src/theme/tokens';
import { usePrefs } from '../../src/state/prefs';
import { applyAssistDefault } from '../../src/state/assist';
import { useT } from '../../src/i18n';

/** Invitation links land here: indicia://join/ABC234 or https://…/join/ABC234 */
export default function JoinByLink() {
  const t = useT();
  const { code } = useLocalSearchParams<{ code: string }>();
  const setPrefs = usePrefs((s) => s.set);
  const [error, setError] = useState<{ message: string; retry: boolean; paywall?: boolean } | null>(null);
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
      // W31 (RC1-15): the server's refusal is English; say it in the player's language, and a free player invited to a
      // Plus case gets the way through (the paywall) and can try the link again after buying
      const why = joinRefusal(e);
      if (!alive.current) return;
      if (why) setError({ message: t(why.key, why.vars), retry: why.paywall, paywall: why.paywall });
      else setError({ message: e instanceof ApiFailure && e.code === 'network' ? e.message : t('join.failed'), retry: transient });
    }
  }, [code, setPrefs, t]);

  useEffect(() => { join(); }, [join]);
  // back from the paywall: try the invitation again by itself (a purchase is usually why they went)
  const paywalled = useRef(false);
  paywalled.current = !!error?.paywall;
  useFocusEffect(useCallback(() => { if (paywalled.current) join(); }, [join]));

  if (error) {
    const extra = error.paywall
      ? <PaperButton label={t('dossier.seePlus')} filled style={{ marginTop: space.md }} onPress={() => router.push('/premium?source=join')} />
      : null;
    return <ErrorState message={error.message} onRetry={error.retry ? join : undefined} extra={extra} />;
  }
  return <Loading label={t('join.joining', { code: code ?? '' })} />;
}
