// W37-D5: "Because of last night". The morning after a night fork the player chased (went themselves rather than leaving
// it to the morning team), the desk says what that choice changed and links to whoever it changed. React-free
// (morning.test.ts). Reads only the day reports and the notebook; the world reaction itself (a suspect's opening line,
// a topic) comes from the case data and the engine (W37-C5 / A6), so with no grants there is no card.
import type { InvestigationView } from '../../../shared/api';

export interface MorningAfter {
  /** the night the choice was made on (the day it followed) */
  day: number;
  forkId: string;
  title: string;
  /** the option taken */
  label: string;
  text: string;
  facts: { id: string; text: string }[];
  evidence: { id: string; label: string }[];
  /** the people those findings are about (suspects and witnesses, never the victim), in cast order */
  people: { id: string; name: string }[];
}

type Source = Pick<InvestigationView, 'phase' | 'clock' | 'reports' | 'notebook' | 'chips' | 'briefing'>;

/** The card for this morning, or null (no fork last night, not chased, nothing granted, or the day is under way elsewhere). */
export function morningAfter(view: Source): MorningAfter | null {
  if (view.phase !== 'investigating') return null;
  const report = view.reports.find((r) => r.day === view.clock.day - 1 && r.fork);
  const fork = report?.fork;
  if (!report || !fork || fork.pending || !fork.chosen) return null;
  const option = fork.options.find((o) => o.id === fork.chosen);
  if (!option) return null;
  // chased: the investigator went (it cost the morning), rather than a lab slot for the morning team
  const chased = option.minutes > 0 || !option.lab;
  if (!chased) return null;
  const facts = fork.newFacts
    .map((id) => view.notebook.facts.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => !!f)
    .map((f) => ({ id: f.id, text: f.text, about: f.about }));
  const evidence = fork.newEvidence
    .map((id) => view.notebook.evidence.find((e) => e.id === id))
    .filter((e): e is NonNullable<typeof e> => !!e);
  if (!facts.length && !evidence.length) return null;
  const victim = view.briefing?.victim?.id;
  const touched = new Set<string>([
    ...facts.flatMap((f) => f.about),
    ...evidence.flatMap((e) => (e.relatedPeople ?? []).map((p) => p.id)),
  ]);
  const people = view.chips.people.filter((p) => touched.has(p.id) && p.id !== victim).map((p) => ({ id: p.id, name: p.label }));
  return {
    day: report.day,
    forkId: fork.id,
    title: fork.title,
    label: option.label,
    text: option.text,
    facts: facts.map(({ id, text }) => ({ id, text })),
    evidence: evidence.map((e) => ({ id: e.id, label: `${e.code} ${e.name}` })),
    people,
  };
}
