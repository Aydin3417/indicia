// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../src/components/Crash';
import { useEffect, useRef, useState } from 'react';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { Platform, Pressable, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { Redirect, router } from 'expo-router';
import { goHq } from '../../../src/state/nav';
import * as Linking from 'expo-linking';
import { Button, ErrorState, Screen, Section, TopBar, tap } from '../../../src/components/ui';
import { useDesk } from '../../../src/state/desk';
import { toast } from '../../../src/state/toasts';
import { api, ApiFailure } from '../../../src/api/client';
import { useT } from '../../../src/i18n';
import { color, font, radius, space } from '../../../src/theme/tokens';
import { M, Pin, Ruled, Slip, hand, typed } from '../../../src/features/desk/materials';
import { useReduceMotion } from '../../../src/feel/juice';
import { PaperButton, PaperSlip, Typed, upper } from '../../../src/components/paper';
import { playSound } from '../../../src/sound';

/** Co-op room for a v2 session: code, invite, players, lock/remove (lead), activity. */
export default function DeskRoom() {
  const t = useT();
  const view = useDesk((s) => s.view)!;
  const online = useDesk((s) => s.online);
  const refresh = useDesk((s) => s.refresh);
  const [busy, setBusyState] = useState<string | null>(null);
  // W29-T: a ref guard (two taps in one frame start one request) and no state update after leaving the room
  const busyRef = useRef<string | null>(null);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);
  const setBusy = (b: string | null) => { busyRef.current = b; if (alive.current) setBusyState(b); };
  const [name, setName] = useState('');
  const room = view.room;
  // a solo investigation has no room (reached by a stale link or a dev reload): back to the desk, not a dead end
  if (!room) return <Redirect href={`/desk/${view.sessionId}`} />;

  const guard = async (key: string, fn: () => Promise<unknown>) => {
    if (busyRef.current) return;
    setBusy(key);
    try { await fn(); await refresh(); } catch (e) {
      toast({ title: e instanceof ApiFailure ? e.message : t('common.wentWrong'), tone: 'alert' });
    } finally { setBusy(null); }
  };

  const link = Linking.createURL(`/join/${room.code}`);
  const share = async () => {
    api.event('invite_shared', { players: room.players.length });
    const message = t('desk.room.inviteText', { title: view.case.title, code: room.code, link });
    if (Platform.OS === 'web') {
      try {
        await navigator.clipboard.writeText(message);
        toast({ title: t('desk.room.copied'), text: room.code, tone: 'neutral' });
      } catch {
        toast({ title: t('desk.room.codeIs', { code: room.code }), tone: 'neutral' });
      }
      return;
    }
    await Share.share({ message });
  };

  const isOnline = (id: string) => id === view.you || online.includes(id);
  const active = view.status === 'active';

  return (
    <Screen texture="desk">
      <TopBar eyebrow={`${view.case.caseNumber} · ${t('desk.room.eyebrow')}`} title={t('desk.room.title')} />
      {/* W27-B: the room code stencilled on a card pinned to the board */}
      <Slip tone="manila" tilt={-0.8} inner={s.codeBox}>
        <View style={s.codePin}><Pin size={14} /></View>
        <Text style={s.codeLabel}>{upper(t('desk.room.code'), view.locale)}</Text>
        <View style={s.stencilRow} accessible accessibilityLabel={room.code}>
          {room.code.split('').map((ch, i) => <Text key={i} style={s.stencil} selectable>{ch}</Text>)}
        </View>
        <Text style={s.codeExplain}>{t('desk.room.explain', { n: room.maxPlayers })}</Text>
        {room.locked ? <Text style={s.lockedNote}>{t('desk.room.locked')}</Text> : null}
      </Slip>
      {/* the actions sit on the desk, under the slip of paper with the code */}
      <View>
        {active ? (
          <View style={{ flexDirection: 'row', gap: space.sm, marginTop: space.lg }}>
            <Button label={t('desk.room.invite')} icon="link" onPress={share} style={{ flex: 1 }} disabled={room.locked} />
            {room.isHost ? (
              // locking turns a key in the door (the tool click)
              <Pressable
                onPress={() => { playSound('knob'); guard('lock', () => api.lockRoom(view.sessionId, !room.locked)); }}
                disabled={busy === 'lock'}
                accessibilityRole="button"
                accessibilityLabel={room.locked ? t('desk.room.reopen') : t('desk.room.lock')}
                style={({ pressed }) => [s.lockBtn, pressed && { opacity: 0.85 }]}
                testID="room-lock"
              >
                <Key turned={room.locked} />
                <Text style={s.lockText} numberOfLines={1}>{busy === 'lock' ? '…' : room.locked ? t('desk.room.reopen') : t('desk.room.lock')}</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}
      </View>

      {/* wave 6: a friend arriving by invite link from first launch has no name yet — every unnamed member would
          read "Investigator" to the others. Ask once, here, where the names matter. */}
      {active && ['Investigator', t('desk.room.investigator')].includes(room.players.find((p) => p.id === view.you)?.name ?? '') ? (
        // W28-X: an index card to sign (it was the room's one dark card)
        <PaperSlip tone="index" fastener="clip" tilt={-0.5} style={{ marginTop: space.lg }}>
          <Text style={s.nameTitle}>{t('desk.room.nameTitle')}</Text>
          <Typed size={11.5} dim style={{ marginTop: 2 }}>{t('desk.room.nameText')}</Typed>
          <View style={[s.row, { marginTop: space.sm, alignItems: 'flex-end' }]}>
            <TextInput value={name} onChangeText={setName} maxLength={40} style={s.input} placeholder={t('desk.room.namePlaceholder')}
              placeholderTextColor={color.inkDim} accessibilityLabel={t('desk.room.nameTitle')} testID="room-name"
              autoCorrect={false} autoComplete="off" returnKeyType="done" maxFontSizeMultiplier={1.3}
              onSubmitEditing={() => { if (name.trim()) guard('name', () => api.rename(name.trim())); }} />
            <PaperButton label={t('common.save')} busy={busy === 'name'} disabled={!name.trim()}
              onPress={() => guard('name', () => api.rename(name.trim()))} />
          </View>
        </PaperSlip>
      ) : null}

      <Section title={t('desk.room.players', { n: room.players.length, max: room.maxPlayers })}>
        {/* the sign-in sheet: each investigator's name signed onto a ruled line as they join */}
        <Slip tilt={0.4} inner={s.sheet}>
          <Ruled top={94} gap={44} lines={Math.max(room.maxPlayers, room.players.length)} margin={30} />
          <Text style={s.sheetTitle}>{upper(t('w27b.room.sheet'), view.locale)} · {view.case.caseNumber}</Text>
          <View style={s.sheetCols}>
            <Text style={[s.sheetCol, { flex: 1 }]}>{upper(t('w27b.room.line'), view.locale)}</Text>
            <Text style={s.sheetCol}>{upper(t('w27b.room.role'), view.locale)}</Text>
          </View>
          {Array.from({ length: Math.max(room.maxPlayers, room.players.length) }, (_, i) => {
            const p = room.players[i];
            if (!p) return <View key={`empty-${i}`} style={s.signLine}><Text style={s.lineNo}>{i + 1}</Text></View>;
            return (
              <View key={p.id} style={s.signLine}>
                <Text style={s.lineNo}>{i + 1}</Text>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Signature name={`${p.name}${p.id === view.you ? ` ${t('desk.room.you')}` : ''}`} delay={i * 220} />
                  <Text style={[s.presence, { color: isOnline(p.id) ? '#35553A' : color.inkDim }]}>{isOnline(p.id) ? `✓ ${t('w27b.room.present')}` : t('w27b.room.away')}</Text>
                </View>
                {/* W31-D: the role never wraps or squeezes ("BAŞKOMİSER" in TR at 375 pt); Turkish is upper-cased by hand */}
                <View style={{ alignItems: 'flex-end', gap: 2, flexShrink: 0, marginLeft: space.sm }}>
                  <Text style={[s.role, p.role === 'host' && { color: color.stamp }]} numberOfLines={1} testID={p.role === 'host' ? 'room-lead-badge' : undefined}>{upper(p.role === 'host' ? t('desk.room.lead') : t('desk.room.investigator'), view.locale)}</Text>
                  {room.isHost && p.id !== view.you && active ? (
                    <View style={{ flexDirection: 'row', gap: space.md }}>
                      <Pressable hitSlop={12} accessibilityRole="button" onPress={() => { tap(); guard(`lead:${p.id}`, () => useDesk.getState().act('handover', { playerId: p.id })); }}>
                        <Text style={s.sheetLink}>{t('coop.room.handTo')}</Text>
                      </Pressable>
                      <Pressable hitSlop={12} accessibilityRole="button" onPress={() => { tap(); guard(`rm:${p.id}`, () => api.removePlayer(view.sessionId, p.id)); }}>
                        <Text style={[s.sheetLink, { color: color.stamp }]}>{t('desk.room.remove')}</Text>
                      </Pressable>
                    </View>
                  ) : null}
                </View>
              </View>
            );
          })}
        </Slip>
      </Section>

      <Section title={t('desk.room.log')}>
        <Slip tone="carbon" inner={s.log}>
          {room.activity.length === 0 ? <Text style={s.logText}>{t('desk.room.nothing')}</Text> : null}
          {room.activity.slice(0, 30).map((a, i) => (
            <View key={`${a.at}-${i}`} style={s.logRow}>
              <Text style={s.logTime}>{new Date(a.at).toLocaleTimeString(view.locale === 'tr' ? 'tr-TR' : view.locale === 'de' ? 'de-DE' : 'en-GB', { hour: '2-digit', minute: '2-digit' })}</Text>
              <Text style={[s.logText, { flex: 1 }]}><Text style={{ fontFamily: font.monoMedium }}>{a.actor}</Text> {a.text}</Text>
            </View>
          ))}
        </Slip>
      </Section>

      <View style={{ gap: space.sm, marginTop: space.xxl }}>
        <Button label={t('desk.room.toDesk')} onPress={() => router.replace(`/desk/${view.sessionId}`)} />
        {(!room.isHost || room.players.length > 1) && active ? (
          <Button label={room.isHost ? t('coop.room.leadLeave') : t('desk.room.leave')} kind="ghost" busy={busy === 'leave'}
            onPress={() => guard('leave', async () => { await api.leave(view.sessionId); goHq(); })} />
        ) : null}
      </View>
    </Screen>
  );
}

/** A name signed onto the sheet: the ink runs left to right once (a stroke reveal). Reduce motion: just there. */
function Signature({ name, delay }: { name: string; delay: number }) {
  const reduce = useReduceMotion();
  const [w, setW] = useState(0);
  const p = useSharedValue(reduce ? 1 : 0);
  useEffect(() => { if (!reduce && w > 0) p.value = withDelay(delay, withTiming(1, { duration: 700, easing: Easing.out(Easing.quad) })); }, [w, delay, reduce, p]);
  const cover = useAnimatedStyle(() => ({ transform: [{ translateX: p.value * (w + 8) }] }));
  return (
    <View style={{ alignSelf: 'flex-start', overflow: 'hidden', maxWidth: '100%' }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      <Text style={s.signature} numberOfLines={1}>{name}</Text>
      {reduce ? null : <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: color.paper }, cover]} />}
    </View>
  );
}

/** A door key; turned a quarter when the room is locked. */
function Key({ turned }: { turned: boolean }) {
  const p = useSharedValue(turned ? 1 : 0);
  useEffect(() => { p.value = withTiming(turned ? 1 : 0, { duration: 260, easing: Easing.out(Easing.back(2)) }); }, [turned, p]);
  const st = useAnimatedStyle(() => ({ transform: [{ rotate: `${p.value * 90}deg` }] }));
  return (
    <Animated.View style={st}>
      <Svg width={26} height={26} viewBox="0 0 26 26">
        <Circle cx={7} cy={13} r={5} fill="none" stroke={M.brassHi} strokeWidth={2.2} />
        <Rect x={11} y={12} width={13} height={2.4} rx={1} fill={M.brassHi} />
        <Path d="M19 14 v4 M22 14 v3" stroke={M.brassHi} strokeWidth={2} />
      </Svg>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  codeBox: { alignItems: 'center', gap: space.sm, paddingVertical: space.lg, paddingHorizontal: space.lg },
  codePin: { position: 'absolute', top: 6, alignSelf: 'center' },
  codeLabel: { ...typed, fontSize: 10.5, letterSpacing: 1.6, color: color.inkDim, marginTop: space.sm },
  stencilRow: { flexDirection: 'row', gap: 6, marginVertical: space.sm },
  stencil: { fontFamily: font.monoMedium, fontSize: 38, lineHeight: 46, color: '#2A2620', paddingHorizontal: 6, borderWidth: 1.5, borderColor: 'rgba(42,38,32,0.5)', borderStyle: 'dashed', borderRadius: 2 },
  codeExplain: { fontFamily: font.sans, fontSize: 13, lineHeight: 19, color: color.inkDim, textAlign: 'center' },
  lockedNote: { ...hand, fontSize: 16, color: color.stamp, marginTop: space.xs },
  lockBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm, minHeight: 48, borderRadius: 4, backgroundColor: M.bakeliteHi, borderWidth: 1, borderColor: M.brassLo },
  lockText: { fontFamily: font.sansMedium, fontSize: 14, color: '#EFE6D3', flexShrink: 1 },
  sheet: { paddingHorizontal: space.md, paddingTop: space.md, paddingBottom: space.lg, paddingLeft: 40 },
  sheetTitle: { ...typed, fontFamily: font.monoMedium, fontSize: 12, letterSpacing: 1.8 },
  sheetCols: { flexDirection: 'row', marginTop: 6, height: 18 },
  sheetCol: { ...typed, fontSize: 9.5, letterSpacing: 1.2, color: color.inkDim },
  signLine: { flexDirection: 'row', alignItems: 'flex-end', gap: space.sm, height: 44, paddingBottom: 3 },
  lineNo: { position: 'absolute', left: -28, bottom: 6, ...typed, fontSize: 10, color: color.inkDim, width: 18, textAlign: 'right' },
  signature: { ...hand, fontSize: 21, lineHeight: 26, color: M.inkBlue },
  presence: { ...typed, fontSize: 9.5, letterSpacing: 0.6, marginTop: -2 },
  role: { ...typed, fontSize: 10.5, letterSpacing: 1 },
  sheetLink: { ...hand, fontSize: 14, color: '#8A5A22' },
  log: { padding: space.md, gap: 2 },
  logText: { fontFamily: font.mono, fontSize: 12, lineHeight: 18, color: '#2A3346' },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  dot: { width: 8, height: 8, borderRadius: 4 },
  input: { flex: 1, minHeight: 44, borderBottomWidth: 1, borderColor: 'rgba(30,29,27,0.5)', paddingVertical: 8, fontFamily: font.serifItalic, fontSize: 19, color: M.inkBlue },
  nameTitle: { fontFamily: font.serifBold, fontSize: 17, lineHeight: 22, color: color.ink },
  logRow: { flexDirection: 'row', gap: space.md, paddingVertical: 4 },
  logTime: { fontFamily: font.monoMedium, fontSize: 11, color: color.inkDim, width: 44, paddingTop: 1 },
});
