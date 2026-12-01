// W19-R: the desk lost its line to headquarters (an action or a refetch failed on the network). A small strip under
// the clock says so and re-reads the view every few seconds until it answers; "Try now" re-reads at once. The view on
// screen stays usable; nothing the server accepted is lost, and a move that did not land shows as not done.
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDesk } from '../state/desk';
import { useT } from '../i18n';
import { color, font, space } from '../theme/tokens';

const RECHECK_MS = 4000;

export function OfflineStrip() {
  const t = useT();
  const safe = useSafeAreaInsets();
  const offline = useDesk((s) => s.offline);
  const refresh = useDesk((s) => s.refresh);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (!offline) return;
    const id = setInterval(() => { refresh(); }, RECHECK_MS);
    return () => clearInterval(id);
  }, [offline, refresh]);

  if (!offline) return null;
  const now = async () => {
    if (checking) return;
    setChecking(true);
    try { await refresh(); } finally { setChecking(false); }
  };
  return (
    <View pointerEvents="box-none" style={[s.wrap, { top: safe.top + 58 }]}>
      <View style={s.strip} accessibilityRole="alert" accessibilityLiveRegion="polite" testID="offline-strip">
        <View style={s.dot} />
        <Text style={s.text} numberOfLines={1}>{t('net.offline')}</Text>
        <Pressable onPress={now} disabled={checking} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('net.retry')} style={{ opacity: checking ? 0.5 : 1 }}>
          <Text style={s.action}>{t('net.retry')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', zIndex: 50 },
  strip: {
    flexDirection: 'row', alignItems: 'center', gap: space.sm, maxWidth: 360, marginHorizontal: space.lg,
    paddingVertical: 8, paddingHorizontal: space.md, borderRadius: 18, borderWidth: 1, borderColor: color.burgundy,
    backgroundColor: 'rgba(17,19,21,0.94)',
  },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: color.burgundyBright },
  text: { flexShrink: 1, fontFamily: font.sansMedium, fontSize: 13, color: color.text },
  action: { fontFamily: font.sansMedium, fontSize: 13, color: color.amber, textDecorationLine: 'underline' },
});
