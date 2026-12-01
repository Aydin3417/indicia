// W19-R: the app-level error boundary. Exported as `ErrorBoundary` from app/_layout.tsx (the whole app) and from the
// desk layout (one investigation), so a render error shows a recover screen instead of a white page. It does not lean
// on any provider (safe area, fonts) because the root boundary renders without the root layout's providers.
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, type ErrorBoundaryProps } from 'expo-router';
import { t } from '../i18n';
import { color, font } from '../theme/tokens';

export function Crash({ error, retry }: ErrorBoundaryProps) {
  const [busy, setBusy] = useState(false);
  useEffect(() => { console.error('[indicia] screen crashed:', error); }, [error]);
  const again = async () => {
    if (busy) return;
    setBusy(true);
    try { await retry(); } finally { setBusy(false); }
  };
  const home = () => {
    try { router.replace('/hq'); } catch { /* the navigator itself may be what broke */ }
    retry().catch(() => undefined);
  };
  return (
    <View style={s.root} accessibilityRole="alert" testID="crash-screen">
      <View style={s.card}>
        <Text style={s.eyebrow}>{t('crash.eyebrow')}</Text>
        <Text style={s.title}>{t('crash.title')}</Text>
        <Text style={s.text}>{t('crash.text')}</Text>
        {__DEV__ ? <Text style={s.dev} numberOfLines={4}>{String(error?.message ?? error)}</Text> : null}
        <Pressable onPress={again} disabled={busy} style={({ pressed }) => [s.primary, pressed && { opacity: 0.85 }]} accessibilityRole="button" testID="crash-retry">
          <Text style={s.primaryText}>{t('crash.retry')}</Text>
        </Pressable>
        <Pressable onPress={home} style={({ pressed }) => [s.ghost, pressed && { opacity: 0.7 }]} accessibilityRole="button">
          <Text style={s.ghostText}>{t('common.backToHq')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bg, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { width: '100%', maxWidth: 360 },
  eyebrow: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: color.burgundyBright },
  title: { fontFamily: font.serif, fontSize: 26, lineHeight: 31, color: color.text, marginTop: 8 },
  text: { fontFamily: font.sans, fontSize: 15, lineHeight: 22, color: color.textDim, marginTop: 12 },
  dev: { fontFamily: font.mono, fontSize: 11, color: color.textFaint, marginTop: 12 },
  primary: { marginTop: 28, minHeight: 48, borderRadius: 4, backgroundColor: color.burgundy, alignItems: 'center', justifyContent: 'center' },
  primaryText: { fontFamily: font.sansMedium, fontSize: 15, color: color.text },
  ghost: { marginTop: 8, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  ghostText: { fontFamily: font.sansMedium, fontSize: 15, color: color.textDim },
});
