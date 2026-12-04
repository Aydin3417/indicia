// Co-op team panel (wave 5): every investigator's own clock and place, what they mean to do next, who is done, and
// your private notes with "Read out". Mounted on the Map tab; renders nothing in solo play.
// W28-X: drawn as the desk's paperwork instead of dark cards: the team is a duty board (a typed sheet with each
// investigator signed on a ruled line, the lead stamped), your own moves are paper buttons on the same sheet, and the
// private notes are a carbon slip you can read out from.
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { InvestigationView, TeamMemberView } from '../../../shared/api';
import { Hint, Section, tap } from '../../components/ui';
import { NoteTabs, PaperButton, PaperSlip, RubberStamp, Typed } from '../../components/paper';
import { useDesk } from '../../state/desk';
import { toast } from '../../state/toasts';
import { fmtMinutes, useT, type Translate } from '../../i18n';
import { color, font, material, space, touch } from '../../theme/tokens';

type Kind = 'go' | 'interview' | 'lab';

/** the inks used on these sheets */
const INK = { blue: '#24324A', green: '#35553A' } as const;

export function TeamPanel({ view }: { view: InvestigationView }) {
  const t = useT();
  const team = view.team;
  if (!team) return null;
  const me = team.members.find((m) => m.isYou);
  const lead = team.members.find((m) => m.isLead);
  const investigating = view.phase === 'investigating';
  return (
    <Section title={t('coop.team.title')}>
      {/* your own day: a late joiner's share can differ from the team's until tomorrow (wave 6) */}
      <Hint style={{ marginBottom: space.md }}>
        {t('coop.team.budget', { time: fmtMinutes(t, view.clock.budget?.perPlayer ?? team.perPlayer) })} {t('coop.team.dayRule')}
      </Hint>
      <PaperSlip tone="paper" fastener="pin" testID="team-board">
        {team.members.map((m, i) => <Member key={m.id} m={m} t={t} investigating={investigating} first={i === 0} />)}
        {investigating && me ? <MyMoves view={view} me={me} t={t} /> : null}
        {lead && !lead.online && me && !me.isLead && view.status === 'active' ? <ClaimLead t={t} /> : null}
      </PaperSlip>
      <PrivateNotes view={view} />
    </Section>
  );
}

function Member({ m, t, investigating, first }: { m: TeamMemberView; t: Translate; investigating: boolean; first: boolean }) {
  const intent = m.intent
    ? m.intent.kind === 'go' ? t('coop.team.heading', { name: m.intent.label })
      : m.intent.kind === 'interview' ? t('coop.team.willQuestion', { name: m.intent.label })
        : t('coop.team.waitingLab', { name: m.intent.label })
    : undefined;
  return (
    <View style={[s.member, !first && s.rule]}>
      <View style={s.row}>
        {/* present: an inked tick; away: a pencil circle */}
        <View style={[s.dot, m.online ? { backgroundColor: INK.green } : s.dotAway]} />
        <Text style={[s.name, m.isYou && { color: INK.blue }]} numberOfLines={1}>{m.name}{m.isYou ? ` ${t('coop.team.you')}` : ''}</Text>
        {m.isLead ? <RubberStamp label={t('coop.team.lead')} tone="red" size="sm" rotate={-4} /> : null}
        {!m.online && !m.isYou ? <Typed size={10} caps dim>{t('coop.team.away')}</Typed> : null}
      </View>
      <Typed size={11} dim style={{ marginTop: 2 }}>
        {t('coop.team.at', { place: m.locationName, clock: m.timeLabel })}
        {investigating ? ` · ${m.done ? (m.remaining > 0 ? t('coop.team.done') : t('coop.team.out')) : t('coop.team.left', { time: fmtMinutes(t, m.remaining) })}` : ''}
      </Typed>
      {m.questioning ? <Text style={[s.note, { color: color.stamp }]}>{t('coop.team.questioning', { name: m.questioning.name })}</Text> : null}
      {intent ? <Text style={[s.note, { color: INK.green }]}>{intent}</Text> : null}
      {m.privateNotes > 0 && !m.isYou ? <Text style={[s.note, { color: material.redPencil }]}>{t('coop.team.notes', { n: m.privateNotes })}</Text> : null}
    </View>
  );
}

/** Your own moves: done for today, and the intent marker. */
function MyMoves({ view, me, t }: { view: InvestigationView; me: TeamMemberView; t: Translate }) {
  const act = useDesk((s) => s.act);
  const [busy, setBusy] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<Kind>('go');
  const run = async (key: string, path: string, body: unknown) => {
    setBusy(key);
    try { return await act(path, body); } finally { setBusy(null); }
  };
  const outOfTime = me.remaining <= 0 || view.clock.dayOver;
  const options: { id: string; label: string }[] = kind === 'go'
    ? view.map.places.filter((p) => !p.here).map((p) => ({ id: p.id, label: p.name }))
    : kind === 'interview'
      ? view.suspects.filter((x) => !x.interview.refusedToday).map((x) => ({ id: x.id, label: x.name }))
      : view.notebook.evidence.flatMap((e) => e.analyses.filter((a) => a.status === 'running' || a.status === 'available').map((a) => ({ id: a.id, label: a.name })));
  return (
    <View style={[s.rule, { paddingTop: space.md, marginTop: space.xs, gap: space.sm }]}>
      {/* out of time already counts as done on the server (the button is disabled then): only ask while it isn't */}
      {outOfTime && !me.done ? <Text style={[s.note, { color: color.stamp }]}>{t('coop.team.outHint')}</Text> : null}
      <View style={s.row}>
        <PaperButton filled={outOfTime && !me.done} style={{ flex: 1 }} busy={busy === 'done'}
          label={me.done && !outOfTime ? t('coop.team.resume') : t('coop.team.doneBtn')}
          disabled={me.done && outOfTime}
          onPress={() => { tap(); run('done', 'done', { done: !(me.done && !outOfTime) }); }} />
        <PaperButton style={{ flex: 1 }} label={t('coop.intent.mark')} onPress={() => { tap(); setOpen((o) => !o); }} />
      </View>
      {me.intent ? (
        <View style={s.row}>
          <Text style={[s.note, { flex: 1, color: INK.green, marginTop: 0 }]}>
            {t('coop.intent.mine', { text: me.intent.kind === 'go' ? t('coop.team.heading', { name: me.intent.label }) : me.intent.kind === 'interview' ? t('coop.team.willQuestion', { name: me.intent.label }) : t('coop.team.waitingLab', { name: me.intent.label }) })}
          </Text>
          <Pressable hitSlop={12} accessibilityRole="button" onPress={() => run('clear', 'intent', { kind: null })}>
            <Typed size={11} caps red>{t('coop.intent.clear')}</Typed>
          </Pressable>
        </View>
      ) : null}
      {open ? (
        <View style={{ gap: space.sm, marginTop: space.xs }}>
          <Typed size={11.5} dim>{t('coop.intent.title')}</Typed>
          <NoteTabs<Kind> value={kind} onChange={setKind}
            options={[{ value: 'go', label: t('coop.intent.go') }, { value: 'interview', label: t('coop.intent.interview') }, { value: 'lab', label: t('coop.intent.lab') }]} />
          <View style={s.wrap}>
            {options.length ? options.map((o) => (
              <Pressable key={o.id} style={({ pressed }) => [s.chip, pressed && { backgroundColor: 'rgba(30,29,27,0.08)' }]} accessibilityRole="button" testID={`intent-${o.id}`}
                onPress={async () => { tap(); const r = await run(`i:${o.id}`, 'intent', { kind, target: o.id }); if (r) setOpen(false); }}>
                <Text style={s.chipText}>{o.label}</Text>
              </Pressable>
            )) : <Typed size={11.5} dim>{t('coop.intent.none')}</Typed>}
          </View>
        </View>
      ) : null}
    </View>
  );
}

function ClaimLead({ t }: { t: Translate }) {
  const act = useDesk((s) => s.act);
  const [busy, setBusy] = useState(false);
  return (
    <PaperButton style={{ marginTop: space.md }} busy={busy} label={t('coop.team.claimLead')}
      onPress={async () => { setBusy(true); try { await act('claim-lead', {}); } finally { setBusy(false); } }} />
  );
}

/** Your private notes (found at a private source) with "Read out" — the only way the team gets them. */
export function PrivateNotes({ view }: { view: InvestigationView }) {
  const t = useT();
  const act = useDesk((s) => s.act);
  const [busy, setBusy] = useState<string | null>(null);
  const facts = view.notebook.facts.filter((f) => f.private);
  const evidence = view.notebook.evidence.filter((e) => e.private);
  if (!facts.length && !evidence.length) return null;
  const read = async (key: string, itemId?: string) => {
    setBusy(key);
    try {
      const r = await act('share', itemId ? { itemId } : {});
      if (r) toast({ title: t('coop.notes.toast'), tone: 'team' });
    } finally { setBusy(null); }
  };
  const items = [
    ...evidence.map((e) => ({ id: e.id, kind: t('coop.notes.evidence'), text: `${e.code} ${e.name}` })),
    ...facts.map((f) => ({ id: f.id, kind: t('coop.notes.fact'), text: f.text })),
  ];
  return (
    <PaperSlip tone="carbon" edge="perforated" edgeAt="top" style={{ marginTop: space.lg }} testID="team-private">
      <Text style={s.notesTitle}>{t('coop.notes.title')}</Text>
      <Typed size={11.5} dim style={{ marginTop: 2 }}>{t('coop.notes.explain')}</Typed>
      {items.map((it) => (
        <View key={it.id} style={[s.noteRow, s.rule]}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Typed size={10} caps red>{it.kind}</Typed>
            <Text style={s.noteText}>{it.text}</Text>
          </View>
          <PaperButton label={t('coop.notes.readOut')} busy={busy === it.id} onPress={() => read(it.id, it.id)} />
        </View>
      ))}
      {items.length > 1 ? <PaperButton filled style={{ marginTop: space.md }} label={t('coop.notes.readAll')} busy={busy === 'all'} onPress={() => read('all')} /> : null}
    </PaperSlip>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  member: { paddingVertical: space.sm },
  rule: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(30,29,27,0.35)' },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotAway: { borderWidth: 1, borderColor: material.pencil },
  name: { flex: 1, fontFamily: font.serifItalic, fontSize: 20, lineHeight: 25, color: color.ink },
  note: { fontFamily: font.serifItalic, fontSize: 14, lineHeight: 19, marginTop: 2 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
  chip: { minHeight: touch.min, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 2, borderWidth: 1, borderColor: 'rgba(30,29,27,0.45)' },
  chipText: { fontFamily: font.sans, fontSize: 13, color: color.ink },
  notesTitle: { fontFamily: font.serifBold, fontSize: 17, lineHeight: 22, color: color.ink },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingTop: space.sm, marginTop: space.sm },
  noteText: { fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.ink, marginTop: 2 },
});
