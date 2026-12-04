// W19-R: the app-level error boundary. Exported as `ErrorBoundary` from app/_layout.tsx (the whole app) and from the
// desk layout (one investigation), so a render error shows a recover screen instead of a white page. It does not lean
// on any provider (safe area, fonts) because the root boundary renders without the root layout's providers.
//
// W29-T: every route group exports it (app/hq, the desk, the desk tabs, a scene, an interview, the stand-alone screens),
// so a crash in one tab or one room keeps the rest of the app on screen. It is drawn as the in-world NOT ON FILE index
// card (ErrorState in ui.tsx) instead of a plain dark page: "Open it again" re-mounts the broken route, "Back to
// headquarters" leaves it. A crash that repeats right after a retry stops offering the retry (it would loop).
import { useEffect, useRef } from 'react';
import { Text, View } from 'react-native';
import { router, type ErrorBoundaryProps } from 'expo-router';
import { t } from '../i18n';
import { color, font } from '../theme/tokens';
import { ErrorState } from './ui';

/** crashes seen in the last few seconds, across boundaries (a retry that crashes again at once is not offered again) */
const recent: number[] = [];
const LOOP_MS = 4000;

export function Crash({ error, retry }: ErrorBoundaryProps) {
  const now = useRef(Date.now()).current;
  useEffect(() => { console.error('[indicia] screen crashed:', error); }, [error]);
  // count this crash once per mount
  const first = useRef(true);
  if (first.current) { first.current = false; recent.push(now); while (recent.length && now - recent[0] > LOOP_MS) recent.shift(); }
  const looping = recent.length >= 3;
  const again = async () => { await retry(); };
  const home = () => {
    try { router.replace('/hq'); } catch { /* the navigator itself may be what broke */ }
    retry().catch(() => undefined);
  };
  return (
    <View style={{ flex: 1, backgroundColor: color.bg }} testID="crash-screen">
      <ErrorState
        title={t('crash.title')}
        message={t('crash.text')}
        retryLabel={t('crash.retry')}
        onRetry={looping ? undefined : again}
        onHome={home}
        extra={__DEV__ ? <Text style={{ fontFamily: font.mono, fontSize: 11, color: color.textFaint, marginTop: 16, maxWidth: 320 }} numberOfLines={4}>{String(error?.message ?? error)}</Text> : null}
      />
    </View>
  );
}
