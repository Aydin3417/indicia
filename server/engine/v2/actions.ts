// SERVER-ONLY. v2 player actions: pure and deterministic. Each mutates the session state and returns
// a V2Event. Time is charged only when an action succeeds; refusals (ActionError) cost nothing.
import type { AskTone, CaseResult, CrimeKind, FinaleRoundKind, OffenceKind, V2Event } from '../../../shared/api.ts';
import type { CaseDefinition, CaseV2, ClaimDef, DeductionDef, Emotion, FinaleRoundDef, Locale, NightEventDef, NightOptionDef, Requirement, SuspectDef, TopicDef, ZoneDef } from '../types.ts';
import { buildDebrief } from '../evaluate.ts';
import type { SessionState } from '../state.ts';
import { clamp, hear, meets } from '../state.ts';
import { ActionError, type ActionErrorCode } from '../actions.ts';
import { hintAvailable, nameOf } from '../projection.ts';
import { durationText, markedFacts, sys, SYS_KEYS, tx, type SysKey } from '../i18n.ts';
import { COMPOSURE_STEPS, composureOf } from '../interrogation.ts';
import type { Classification } from '../matcher.ts';
import {
  absNow, calendarLeft, claimsOf, clockStarNeed, slipsAllowed, slipsOf, costsOf, type FinaleRoundState, deductionVisible, elapsedOf, indexOf, isUnlocked, locationOpen, patienceOf, proofNeeds,
  remainingToday, shapeCenter, shapeContains, takeCheckpoint, totalBudget, zoneOpen, assistOf, type AssistLevel, type FactSource, type LineRef, type LogEntry,
  type DismissPool, type PriorClose, type V2State,
} from './state.ts';
import { careerFacts } from '../../career.ts';
import { breaksWith, refutersOf } from './refute.ts';
import {
  budgetOf, dropFromNotes, ensureNotes, holdsPrivately, membersOf, notesOf, privacyOn, privateEvidence, privateLocation, refreshBudget, syncActive,
} from './coop.ts';

export interface Ctx {
  def: CaseDefinition;
  st: SessionState;
  /** wall-clock ms, used for v1 bookkeeping (evidence order, debrief) */
  now: number;
  locale: Locale;
  actorId?: string;
}

// ───────────────────────────────────────────── plumbing

function fail(ctx: Ctx, key: SysKey, code: ActionErrorCode, reason: string): never {
  throw new ActionError(sys(key, ctx.locale), code, reason);
}

function need(ctx: Ctx): { v2: CaseV2; s: V2State } {
  const v2 = ctx.def.v2;
  const s = ctx.st.v2;
  if (!v2 || !s) throw new ActionError('This case has no v2 investigation.', 'not_found', 'locked');
  return { v2, s };
}

function assertInvestigating(ctx: Ctx, s: V2State, allowAwaiting = false) {
  if (s.phase === 'investigating') {
    // a night fork left unanswered is settled with its default the moment the player does anything else
    if (s.pendingFork !== undefined) settleFork(ctx, s);
    return;
  }
  if (s.phase === 'awaiting_finale' && allowAwaiting) return;
  if (s.phase === 'awaiting_finale') fail(ctx, 'phase_awaiting', 'conflict', 'phase');
  if (s.phase === 'finale') fail(ctx, 'phase_finale', 'conflict', 'phase');
  fail(ctx, 'phase_closed', 'conflict', 'phase');
}

export function assertHost(ctx: Ctx) {
  if (ctx.st.mode === 'coop' && ctx.actorId && ctx.actorId !== ctx.st.hostId) fail(ctx, 'not_host', 'locked', 'not_host');
}

/** Co-op: the item is still only in the actor's private notes → "read it out first" (free refusal). */
export function assertShared(ctx: Ctx, itemId: string) {
  if (holdsPrivately(ctx.st, ctx.actorId, itemId)) fail(ctx, 'private_first', 'conflict', 'private');
}

/** Check first, charge later: refusals must cost nothing. Co-op: the acting player's own budget counts too. */
function affordable(ctx: Ctx, v2: CaseV2, s: V2State, cost: number) {
  if (s.sim || cost <= 0) return;
  if (s.minute + cost > v2.clock.minutesPerDay) fail(ctx, 'no_time', 'conflict', 'no_time');
  if (s.budget !== undefined && (s.used ?? 0) + cost > s.budget) fail(ctx, 'no_time', 'conflict', 'no_time');
}

/** Move the clock and charge the budget (no check). */
function charge(s: V2State, cost: number) {
  s.minute += cost;
  s.spent += cost;
  if (s.budget !== undefined) s.used = (s.used ?? 0) + cost;
}

function spend(ctx: Ctx, v2: CaseV2, s: V2State, cost: number): number {
  affordable(ctx, v2, s, cost);
  charge(s, cost);
  return cost;
}

const req = (ctx: Ctx) => (r: Requirement | undefined) => meets(r, ctx.st);

/**
 * Add facts to the notebook. `priv` (co-op, a private source): they go to the actor's own notes instead, until read
 * out (see coop `share`). A fact the team learns some other way leaves every private note.
 */
export function addFacts(ctx: Ctx, s: V2State, ids: string[] | undefined, src: FactSource, priv = false): string[] {
  const fresh: string[] = [];
  const toNotes = priv && privacyOn(ctx.def, ctx.st, ctx.actorId);
  for (const id of ids ?? []) {
    if (id in s.facts) continue;
    if (toNotes) {
      const n = ensureNotes(ctx.st, ctx.actorId!);
      if (id in n.facts) continue;
      s.seq += 1;
      n.facts[id] = { day: s.day, minute: s.minute, seq: s.seq, src };
      fresh.push(id);
      continue;
    }
    s.seq += 1;
    s.facts[id] = { day: s.day, minute: s.minute, seq: s.seq, src };
    dropFromNotes(ctx.st, id);
    fresh.push(id);
    // wave 10: a fact can put a statement on record (a second route to it)
    const rec = ctx.def.v2?.facts.find((f) => f.id === id)?.records; // (not indexOf: unfrozen test defs rebuild it per call)
    if (rec?.length) hear(ctx.st, rec, ctx.now);
  }
  return fresh;
}

export function addEvidence(ctx: Ctx, s: V2State, ids: string[] | undefined, priv = false): string[] {
  const fresh: string[] = [];
  for (const id of ids ?? []) {
    if (id in ctx.st.evidence) continue;
    if ((priv || privateEvidence(ctx.def, id)) && privacyOn(ctx.def, ctx.st, ctx.actorId)) {
      const n = ensureNotes(ctx.st, ctx.actorId!);
      if (id in n.evidence) continue;
      s.seq += 1;
      n.evidence[id] = { day: s.day, minute: s.minute, seq: s.seq };
      fresh.push(id);
      continue;
    }
    s.seq += 1;
    ctx.st.evidence[id] = ctx.now + s.seq; // strictly increasing: keeps discovery order in v1 views
    s.evidenceFound[id] = { day: s.day, minute: s.minute, seq: s.seq };
    dropFromNotes(ctx.st, id);
    fresh.push(id);
  }
  return fresh;
}

function log(s: V2State, e: Omit<LogEntry, 'seq' | 'day' | 'minute'>) {
  s.seq += 1;
  s.log.push({ ...e, seq: s.seq, day: s.day, minute: s.minute });
  if (s.log.length > 600) s.log.splice(0, s.log.length - 600);
}

const suspectOf = (ctx: Ctx, id: string): SuspectDef => {
  const s = ctx.def.suspects.find((x) => x.id === id);
  if (!s) fail(ctx, 'unknown', 'not_found', 'locked');
  return s;
};

/** fact, evidence, or (finale only) a confirmed deduction */
export function owns(ctx: Ctx, id: string, allowDeductions = false): boolean {
  const s = ctx.st.v2!;
  return id in s.facts || id in ctx.st.evidence || (allowDeductions && !!s.deductions[id]?.confirmed);
}

export function knownTimes(def: CaseDefinition, s: V2State): string[] {
  const out = new Set<string>();
  for (const f of def.v2?.facts ?? []) if (f.time && f.id in s.facts) out.add(f.time);
  return [...out].sort();
}

export function topicAvailable(ctx: Ctx, suspect: SuspectDef, topic: TopicDef): boolean {
  const s = ctx.st.v2!;
  const cfg = topic.v2;
  if (!cfg) return true;
  if (cfg.locked && !isUnlocked(s, `topic:${suspect.id}:${topic.id}`)) return false;
  if (!meets(cfg.requires, ctx.st)) return false;
  if (!cfg.chips?.length) return true;
  const people = new Set([...ctx.def.suspects.map((x) => x.id), ...ctx.def.people.map((p) => p.id)]);
  return cfg.chips.some((c) => people.has(c) || owns(ctx, c));
}

export function suspectAvailableNow(v2: CaseV2, s: V2State, suspectId: string): boolean {
  if (s.sim) return true;
  const windows = v2.clock.availability?.[suspectId];
  if (!windows) return true;
  return windows.some((w) => w.day === s.day && s.minute >= (w.from ?? 0) && s.minute < (w.to ?? v2.clock.minutesPerDay));
}

/** Snapshot of things the client should be told about when they change. */
function snapshot(ctx: Ctx) {
  const { v2, s } = need(ctx);
  const now = absNow(v2, s);
  return {
    ready: new Set(s.lab.filter((j) => !j.collected && j.readyAt <= now).map((j) => j.analysisId)),
    deductions: new Set(v2.deductions.filter((d) => deductionVisible(s, req(ctx), d)).map((d) => d.id)),
  };
}

/** Run an action and add the generic "what changed" fields to its event. */
export function run(ctx: Ctx, fn: () => V2Event): V2Event {
  const before = snapshot(ctx);
  return withDiff(ctx, before, fn());
}

export async function runAsync(ctx: Ctx, fn: () => Promise<V2Event> | V2Event): Promise<V2Event> {
  const before = snapshot(ctx);
  return withDiff(ctx, before, await fn());
}

function withDiff(ctx: Ctx, before: ReturnType<typeof snapshot>, event: V2Event): V2Event {
  const after = snapshot(ctx);
  const labReady = [...after.ready].filter((a) => !before.ready.has(a));
  const newDeductions = [...after.deductions].filter((d) => !before.deductions.has(d));
  if (labReady.length) event.labReady = labReady;
  if (newDeductions.length) event.newDeductions = newDeductions;
  return event;
}

// ───────────────────────────────────────────── map & scene

export function travel(ctx: Ctx, locationId: string): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  if (!ctx.def.locations.some((l) => l.id === locationId)) fail(ctx, 'unknown', 'not_found', 'locked');
  if (!locationOpen(ctx.def, s, req(ctx), locationId)) fail(ctx, 'locked', 'locked', 'locked');
  if (s.location === locationId) fail(ctx, 'already', 'conflict', 'already');
  const loc = ctx.def.locations.find((l) => l.id === locationId)!;
  const cost = spend(ctx, v2, s, loc.v2?.travel ?? costsOf(v2).travel);
  s.location = locationId;
  s.travels = (s.travels ?? 0) + 1;
  clearIntent(ctx, 'go', locationId);
  return { kind: 'travel', ok: true, cost };
}

function openZone(ctx: Ctx, z: ZoneDef) {
  const s = ctx.st.v2!;
  s.zones.push(z.id);
  const priv = privateLocation(ctx.def, indexOf(ctx.def).zones.get(z.id)?.locationId);
  let evidence: string[] = [];
  if (z.hotspotId) {
    const h = ctx.def.locations.flatMap((l) => l.hotspots).find((x) => x.id === z.hotspotId);
    if (h && !ctx.st.hotspots.includes(h.id)) ctx.st.hotspots.push(h.id);
    if (h) evidence = addEvidence(ctx, s, h.reveals, priv);
  }
  evidence = [...evidence, ...addEvidence(ctx, s, z.evidence, priv)];
  const facts = addFacts(ctx, s, z.facts, { type: 'scene', ref: z.id }, priv);
  return { newEvidence: evidence, newFacts: facts };
}

function zoneHere(ctx: Ctx, zoneId: string) {
  const s = ctx.st.v2!;
  const hit = indexOf(ctx.def).zones.get(zoneId);
  if (!hit || !zoneOpen(s, req(ctx), hit.zone)) fail(ctx, 'unknown', 'not_found', 'locked');
  if (s.location !== hit.locationId) fail(ctx, 'not_here', 'conflict', 'not_here');
  return hit.zone;
}

/** Open the close-up card of a visible zone (or re-open any inspected zone for free). */
export function inspect(ctx: Ctx, zoneId: string): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  const z = zoneHere(ctx, zoneId);
  if (s.zones.includes(z.id)) return { kind: 'inspect', ok: true, cost: 0, outcome: 'already', zoneId: z.id };
  if ((z.reveal ?? 'visible') !== 'visible') fail(ctx, 'unknown', 'not_found', 'locked');
  const cost = spend(ctx, v2, s, costsOf(v2).closeUp);
  return { kind: 'inspect', ok: true, cost, zoneId: z.id, ...openZone(ctx, z) };
}

/** W37-A (A4): a probe miss within this distance (0..1 of the plate) of an unfound trace's centre is `near`. */
export const PROBE_NEAR = 0.12;

/** Sweep a hidden-trace tool over a point of the scene. Needs tool + close-up minutes available. */
export function probe(ctx: Ctx, locationId: string, tool: 'uv' | 'dust', x: number, y: number): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  if (s.location !== locationId) fail(ctx, 'not_here', 'conflict', 'not_here');
  const c = costsOf(v2);
  affordable(ctx, v2, s, c.tool + c.closeUp);
  const scene = v2.scenes.find((sc) => sc.locationId === locationId);
  const z = scene?.zones.find((zz) => zz.reveal === tool && !s.zones.includes(zz.id) && zoneOpen(s, req(ctx), zz) && shapeContains(zz.shape, x, y));
  if (!z) {
    const cost = spend(ctx, v2, s, c.tool);
    // W37-A (A4): a miss close to an unfound trace of this tool says so ("something faint, close by"); same cost
    const near = scene?.zones.some((zz) => zz.reveal === tool && !s.zones.includes(zz.id) && zoneOpen(s, req(ctx), zz)
      && Math.hypot(shapeCenter(zz.shape)[0] - x, shapeCenter(zz.shape)[1] - y) <= PROBE_NEAR);
    if (near) return { kind: 'probe', ok: true, cost, outcome: 'near', message: sys(tool === 'uv' ? 'probe_near_uv' : 'probe_near_dust', ctx.locale) };
    return { kind: 'probe', ok: true, cost, outcome: 'miss', message: sys(tool === 'uv' ? 'probe_miss_uv' : 'probe_miss_dust', ctx.locale) };
  }
  const cost = spend(ctx, v2, s, c.tool + c.closeUp);
  return { kind: 'probe', ok: true, cost, outcome: 'hit', zoneId: z.id, ...openZone(ctx, z) };
}

/** Taps on empty parts of a close-up that are free, per zone; after that each miss costs `costs.tool` (wave 10, M1). */
export const FREE_MISSES = 5;
/** How far (0..1 of the card) outside a detail's radius a tap still counts. */
const TAP_TOLERANCE = 0.03;

/**
 * Wave 10 (code review M1): the id the view gives an unfound detail — opaque and per session, so it names nothing and
 * cannot be guessed for another session. Found details are listed by their real id.
 */
export function detailToken(st: SessionState, zoneId: string, detailId: string): string {
  let h = 0x811c9dc5;
  for (const ch of `${st.startedAt}|${zoneId}|${detailId}`) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return `t${h.toString(36)}`;
}

/**
 * Look at a detail inside an inspected close-up. Either a tap point (`at`, 0..1 of the card — the server hit-tests it)
 * or, in Guided play, a detail id (the real id or the view's token). In Detective play an unfound detail can only be
 * found by a tap: nothing in the view says where it is. A tap that hits nothing is free for the first FREE_MISSES per
 * zone, then costs the tool minutes (a scripted sweep of the card is not free); with a tool it always costs the tool.
 */
export function detail(ctx: Ctx, zoneId: string, detailId: string | undefined, tool?: string, at?: { x: number; y: number }): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  const z = zoneHere(ctx, zoneId);
  if (!s.zones.includes(z.id)) fail(ctx, 'locked', 'conflict', 'locked');
  const c = costsOf(v2);
  let d: ZoneDef['details'][number] | undefined;
  if (detailId) {
    d = z.details.find((x) => x.id === detailId || detailToken(ctx.st, z.id, x.id) === detailId);
    if (!d) fail(ctx, 'unknown', 'not_found', 'locked');
    const found = s.details.includes(`${z.id}/${d.id}`);
    if (!found && assistOf(s, ctx.actorId) === 'detective') fail(ctx, 'unknown', 'not_found', 'locked');
  } else if (at && Number.isFinite(at.x) && Number.isFinite(at.y)) {
    // nearest unfound detail under the tap the tool can show (a tool-only detail stays invisible to a bare tap)
    const hits = z.details
      .filter((x) => !s.details.includes(`${z.id}/${x.id}`) && (!x.tool || x.tool === tool))
      .map((x) => ({ x, dist: Math.hypot(x.x - at.x, x.y - at.y) - (x.r ?? 0.08) }))
      .filter((h) => h.dist <= TAP_TOLERANCE)
      .sort((a, b) => a.dist - b.dist);
    d = hits[0]?.x;
    // a tap on something already found is not a miss (free, "already"; integration playtest)
    if (!d) {
      d = z.details.find((x) => s.details.includes(`${z.id}/${x.id}`) && Math.hypot(x.x - at.x, x.y - at.y) - (x.r ?? 0.08) <= TAP_TOLERANCE);
      if (d) return { kind: 'detail', ok: true, cost: 0, outcome: 'already', zoneId, detailId: d.id };
    }
    if (!d) {
      const misses = (s.misses ??= {});
      const cost = tool || (misses[z.id] ?? 0) >= FREE_MISSES ? spend(ctx, v2, s, c.tool) : 0;
      misses[z.id] = (misses[z.id] ?? 0) + 1;
      return { kind: 'detail', ok: true, cost, outcome: 'miss', zoneId, message: sys('detail_miss', ctx.locale) };
    }
  } else fail(ctx, 'bad_fill', 'bad_request', 'bad_fill');
  const key = `${z.id}/${d.id}`;
  if (s.details.includes(key)) return { kind: 'detail', ok: true, cost: 0, outcome: 'already', zoneId, detailId: d.id };
  if (d.tool && tool !== d.tool) fail(ctx, 'needs_tool', 'bad_request', 'needs_tool');
  const cost = d.tool ? spend(ctx, v2, s, c.tool) : 0;
  s.details.push(key);
  const priv = privateLocation(ctx.def, indexOf(ctx.def).zones.get(z.id)?.locationId);
  const newEvidence = addEvidence(ctx, s, d.evidence, priv);
  const newFacts = addFacts(ctx, s, d.facts, { type: 'scene', ref: key }, priv);
  return { kind: 'detail', ok: true, cost, zoneId, detailId: d.id, newFacts, newEvidence };
}

/** Tap a marked phrase in a document. `key` = "<line>.<n>" (n-th marked phrase of that line). Free. */
export function collect(ctx: Ctx, evidenceId: string, key: string): V2Event {
  const { s } = need(ctx);
  assertInvestigating(ctx, s, true);
  // co-op: a document in your private notes can be read (its phrases stay in your notes too)
  const mine = !(evidenceId in ctx.st.evidence) && !!notesOf(ctx.st, ctx.actorId)?.evidence[evidenceId];
  if (!(evidenceId in ctx.st.evidence) && !mine) fail(ctx, 'not_owned', 'bad_request', 'not_owned');
  const e = ctx.def.evidence.find((x) => x.id === evidenceId);
  const has = (f: string) => f in s.facts || (mine && f in (notesOf(ctx.st, ctx.actorId)?.facts ?? {}));
  // wave 10: "<line>" = a tap anywhere on a line of plain text (any line can be tapped; one with nothing in it says so)
  const whole = /^(\d+)$/.exec(key);
  if (whole) {
    const line = e?.body?.[Number(whole[1])];
    if (line === undefined) fail(ctx, 'unknown', 'not_found', 'locked');
    const ids = markedFacts(tx(line, 'en'));
    if (!ids.length) return { kind: 'collect', ok: true, cost: 0, outcome: 'nothing', message: sys('collect_nothing', ctx.locale) };
    if (ids.every(has)) return { kind: 'collect', ok: true, cost: 0, outcome: 'already' };
    const newFacts = addFacts(ctx, s, ids.filter((f) => !has(f)), { type: 'document', ref: evidenceId }, mine);
    return { kind: 'collect', ok: true, cost: 0, newFacts };
  }
  const m = /^(\d+)\.(\d+)$/.exec(key);
  const line = e?.body?.[Number(m?.[1] ?? -1)];
  const factId = m && line !== undefined ? markedFacts(tx(line, 'en'))[Number(m[2])] : undefined;
  if (!factId) fail(ctx, 'unknown', 'not_found', 'locked');
  if (has(factId)) return { kind: 'collect', ok: true, cost: 0, outcome: 'already' };
  const newFacts = addFacts(ctx, s, [factId], { type: 'document', ref: evidenceId }, mine);
  return { kind: 'collect', ok: true, cost: 0, newFacts };
}

// ───────────────────────────────────────────── lab

export const labMinutes = (a: { v2?: { minutes: number } }) => a.v2?.minutes ?? 180;

export function labStatus(ctx: Ctx, analysisId: string): 'locked' | 'available' | 'running' | 'ready' | 'done' {
  const { v2, s } = need(ctx);
  const a = ctx.def.analyses.find((x) => x.id === analysisId)!;
  if (analysisId in ctx.st.analyses) return 'done';
  const job = s.lab.find((j) => j.analysisId === analysisId);
  if (job) return job.readyAt <= absNow(v2, s) ? 'ready' : 'running';
  if (a.v2?.locked && !isUnlocked(s, `analysis:${a.id}`)) return 'locked';
  if (!meets(a.requires, ctx.st)) return 'locked';
  if (overnightNight(ctx.def, ctx.st, a.id)) return 'locked';
  return 'available';
}

/**
 * Wave 15 (PLAYTEST_V7 friction #2): the story event that will fire TONIGHT as things stand (the first matching story
 * event of this evening, the same rule `endDay` uses) and already grants everything this analysis reveals — e.g. the
 * duty judge's signature (Ash and Glaze `a-warrant` vs `n2-warrant`) — when the job could not finish before that night
 * anyway. While both hold, the lab job is not offered: sending it would only tie up a line for a result the night
 * brings first. A job that would still finish today (Kessler's `a-anchor` on a Sunday morning, ahead of `n2-ruben`) is
 * offered as before, and a job already running is left alone.
 */
export function overnightNight(def: CaseDefinition, st: SessionState, analysisId: string): NightEventDef | undefined {
  const s = st.v2;
  const a = def.analyses.find((x) => x.id === analysisId);
  if (!s || !a?.reveals?.length || s.phase !== 'investigating') return undefined;
  if (s.day >= (def.v2?.clock.days ?? 0)) return undefined; // no night ahead, only the prosecutor
  if (s.sim || labMinutes(a) <= calendarLeft(def.v2!, s)) return undefined; // it would be back before the night
  const tonight = (def.v2?.nightEvents ?? []).find((ev) => !ev.choice && ev.afterDay === s.day && meets(ev.requires, st));
  if (!tonight || !a.reveals.every((id) => tonight.grants?.evidence?.includes(id))) return undefined;
  return tonight;
}

export function labSubmit(ctx: Ctx, analysisId: string): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  const a = ctx.def.analyses.find((x) => x.id === analysisId);
  if (!a) fail(ctx, 'unknown', 'not_found', 'locked');
  assertShared(ctx, a.evidenceId);
  if (!(a.evidenceId in ctx.st.evidence)) fail(ctx, 'not_owned', 'bad_request', 'not_owned');
  const status = labStatus(ctx, a.id);
  if (status === 'locked') {
    if (overnightNight(ctx.def, ctx.st, a.id)) throw new ActionError(a.v2?.overnightReason ? tx(a.v2.overnightReason, ctx.locale) : sys('lab_overnight', ctx.locale), 'locked', 'locked');
    throw new ActionError(a.lockedReason ? tx(a.lockedReason, ctx.locale) : sys('locked', ctx.locale), 'locked', 'locked');
  }
  if (status !== 'available') fail(ctx, 'already', 'conflict', 'already');
  const now = absNow(v2, s);
  const running = s.lab.filter((j) => j.readyAt > now).length;
  if (!s.sim && running >= (v2.clock.labSlots ?? 2)) fail(ctx, 'lab_full', 'conflict', 'lab_full');
  s.lab.push({ analysisId: a.id, submittedAt: now, readyAt: s.sim ? now : now + labMinutes(a), collected: false });
  return { kind: 'lab_submit', ok: true, cost: 0 };
}

/** Take in finished lab results (all, or one). Free. */
export function labCollect(ctx: Ctx, analysisId?: string): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s, true);
  const now = absNow(v2, s);
  const jobs = s.lab.filter((j) => !j.collected && j.readyAt <= now && (!analysisId || j.analysisId === analysisId));
  const newEvidence: string[] = [];
  const newFacts: string[] = [];
  for (const j of jobs) {
    const a = ctx.def.analyses.find((x) => x.id === j.analysisId)!;
    j.collected = true;
    ctx.st.analyses[a.id] = ctx.now;
    newEvidence.push(...addEvidence(ctx, s, a.reveals));
    newFacts.push(...addFacts(ctx, s, a.v2?.facts, { type: 'lab', ref: a.id }));
    clearIntent(ctx, 'lab', a.id);
  }
  return { kind: 'lab_collect', ok: true, cost: 0, outcome: String(jobs.length), newEvidence, newFacts };
}

// ───────────────────────────────────────────── interviews

/**
 * Co-op: an interview is held by the investigator who opened it; the others can follow it (the log is shared) but
 * not ask. A holder who left the room no longer blocks it.
 */
export function heldByOther(ctx: Ctx, suspectId: string): string | undefined {
  if (ctx.st.mode !== 'coop' || !ctx.actorId) return undefined;
  const iv = ctx.st.v2!.interviews[suspectId];
  if (!iv?.open || !iv.by || iv.by === ctx.actorId || !(iv.by in ctx.st.players)) return undefined;
  return iv.by;
}

function assertNotHeld(ctx: Ctx, suspectId: string) {
  const by = heldByOther(ctx, suspectId);
  if (by) throw new ActionError(sys('held', ctx.locale, ctx.st.players[by]?.name ?? '?'), 'conflict', 'held');
}

function interviewOpen(ctx: Ctx, suspectId: string) {
  const s = ctx.st.v2!;
  const iv = s.interviews[suspectId];
  if (!iv?.open) fail(ctx, 'not_open', 'conflict', 'not_open');
  assertNotHeld(ctx, suspectId);
  return iv;
}

const spoken = (_ctx: Ctx, suspect: SuspectDef, text: string, emotion?: Emotion) =>
  ({ speakerId: suspect.id, speakerName: suspect.name, text, emotion });

/** Every broken claim costs the suspect at least this much composure. */
const BREAK_STRESS = 10;

/**
 * Move a topic to `target`, applying the effects of every tier passed and of the tier reached.
 * Composure only ever slips in v2: a tier's stress counts when positive (a v1 "relief" value such as Jonas
 * owning up to the copy would otherwise move the meter back towards composed right after a breakthrough),
 * and a break costs at least BREAK_STRESS.
 */
function reachTier(ctx: Ctx, suspect: SuspectDef, topic: TopicDef, target: number, broke = false) {
  const s = ctx.st.v2!;
  const ss = ctx.st.suspects[suspect.id];
  const from = ss.tiers[topic.id] ?? -1;
  let pressure = 0;
  for (let i = Math.max(0, from + 1); i <= target; i++) {
    const t = topic.tiers[i];
    pressure += Math.max(0, t.stress ?? 0);
    if (t.trust) ss.trust = clamp(ss.trust + t.trust);
  }
  let next = ss.stress + (broke ? Math.max(pressure, BREAK_STRESS) : pressure);
  // every breakthrough shows: a break always moves the suspect at least one composure stage (until "breaking")
  if (broke) {
    const step = COMPOSURE_STEPS.find((x) => x > ss.stress);
    if (step !== undefined) next = Math.max(next, step);
  }
  ss.stress = clamp(next);
  ss.tiers[topic.id] = target;
  ss.asked[topic.id] = (ss.asked[topic.id] ?? 0) + 1;
  const tier = topic.tiers[target];
  hear(ctx.st, tier.statements, ctx.now);
  const newEvidence = addEvidence(ctx, s, tier.revealsEvidence);
  const newFacts: string[] = [];
  const newClaims: string[] = [];
  for (const c of claimsOf(suspect, topic, target)) {
    s.claims[c.id] ??= {};
    newClaims.push(c.id);
    newFacts.push(...addFacts(ctx, s, c.facts, { type: 'claim', ref: c.id }));
  }
  log(s, { suspectId: suspect.id, from: 'suspect', ref: { k: 'tier', topic: topic.id, tier: target }, topicId: topic.id });
  return { newEvidence, newFacts, newClaims, line: spoken(ctx, suspect, tx(tier.line, ctx.locale), tier.emotion) };
}

/**
 * Wave 9 (PLAYTEST_V5 §5.2): stepping out of an interview and straight back in is not a new interview. If no game time
 * has passed since you left it (only free moves: reading, collecting, a right filing, the lab bench), the same day,
 * by the same investigator, and the suspect has not shut you out, re-opening it costs nothing.
 */
/** W41-E (P1 #18): how long (game minutes) after leaving an interview, with no trip since, going back in stays free. */
export const RESUME_WINDOW = 60;

export function resumesFree(v2: CaseV2, s: V2State, iv: V2State['interviews'][string], actorId: string | undefined): boolean {
  if (iv.open || !iv.left || iv.refusedDay === s.day || iv.patienceDay !== s.day) return false;
  if (s.team && iv.left.by !== actorId) return false;
  if (iv.left.at === absNow(v2, s)) return true;
  // W41-E (P1 #18): within RESUME_WINDOW minutes, with no trip taken since you left (you never left the building: a
  // look at a close-up, the lab, a deduction), going back in is free too. A trip away or a long gap makes it a new
  // interview (the cap keeps "doing everything" out of reach: exhaustive runs still need ≥ 125 % of the budget).
  return iv.left.travels !== undefined && iv.left.travels === (s.travels ?? 0) && absNow(v2, s) - iv.left.at <= RESUME_WINDOW;
}

export function interviewStart(ctx: Ctx, suspectId: string): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  const suspect = suspectOf(ctx, suspectId);
  const iv = s.interviews[suspectId];
  assertNotHeld(ctx, suspectId);
  const coop = ctx.st.mode === 'coop' && !!ctx.actorId;
  if (iv.open) {
    // co-op: taking over an interview whose holder left the room
    if (coop) iv.by = ctx.actorId;
    return { kind: 'interview_start', ok: true, cost: 0, outcome: 'already', patience: iv.patience };
  }
  if (iv.refusedDay === s.day) fail(ctx, 'refused', 'conflict', 'refused');
  if (!suspectAvailableNow(v2, s, suspectId)) fail(ctx, 'unavailable', 'conflict', 'unavailable');
  const resumed = resumesFree(v2, s, iv, ctx.actorId);
  // straight back in (no game time passed): the duel goes on silently; back later (W41-E, free too): a return line
  const instant = resumed && iv.left?.at === absNow(v2, s);
  const cost = resumed ? 0 : spend(ctx, v2, s, costsOf(v2).startInterview);
  delete iv.left;
  if (coop) {
    // one interview at a time per investigator: starting another leaves the one you held
    for (const [id, other] of Object.entries(s.interviews)) {
      if (id === suspectId || !other.open || other.by !== ctx.actorId) continue;
      other.open = false;
      delete other.by;
      log(s, { suspectId: id, from: 'player', ref: { k: 'player' }, action: 'leave', actorId: ctx.actorId });
    }
    iv.by = ctx.actorId;
    clearIntent(ctx, 'interview', suspectId);
  }
  if (iv.patienceDay !== s.day) {
    iv.patience = patienceOf(suspect);
    iv.patienceDay = s.day;
  }
  iv.open = true;
  log(s, { suspectId, from: 'player', ref: { k: 'player' }, action: 'start', actorId: ctx.actorId });
  // back in the room after a moment at the notebook: no new greeting, the duel goes on where it stood
  if (instant) return { kind: 'interview_start', ok: true, cost: 0, outcome: 'resumed', patience: iv.patience };
  // W37-A (A6): what the suspect has heard (typically a night fork's world fact) changes how they come in: the first
  // `openingIf` whose requirement holds replaces the greeting, once a day, and moves that day's patience (never below 1)
  const oi = iv.openingDay === s.day ? -1 : (suspect.v2?.openingIf ?? []).findIndex((o) => meets(o.requires, ctx.st));
  if (oi >= 0) {
    const o = suspect.v2!.openingIf![oi];
    iv.openingDay = s.day;
    const before = iv.patience;
    if (o.patience) iv.patience = Math.min(patienceOf(suspect), Math.max(1, iv.patience + o.patience));
    log(s, { suspectId, from: 'suspect', ref: { k: 'openingIf', i: oi } });
    return {
      kind: 'interview_start', ok: true, cost, outcome: 'opening_if', patience: iv.patience,
      ...(iv.patience !== before ? { patienceDelta: iv.patience - before } : {}),
      line: spoken(ctx, suspect, tx(o.line, ctx.locale), 'guarded'),
    };
  }
  // W26-F (PLAYTEST_V13): a later visit does not replay the first greeting; a short return line instead
  const visits = s.log.filter((e) => e.suspectId === suspectId && e.from === 'suspect' && (e.ref.k === 'opening' || e.ref.k === 'openingIf' || (e.ref.k === 'sys' && e.ref.key.startsWith('interview_again_')))).length;
  if (visits > 0) {
    const key = `interview_again_${(visits - 1) % 3}` as SysKey;
    log(s, { suspectId, from: 'suspect', ref: { k: 'sys', key } });
    return { kind: 'interview_start', ok: true, cost, patience: iv.patience, line: spoken(ctx, suspect, sys(key, ctx.locale), 'guarded') };
  }
  log(s, { suspectId, from: 'suspect', ref: { k: 'opening' } });
  return { kind: 'interview_start', ok: true, cost, patience: iv.patience, line: spoken(ctx, suspect, tx(suspect.opening, ctx.locale), 'guarded') };
}

export function interviewLeave(ctx: Ctx, suspectId: string): V2Event {
  const { v2, s } = need(ctx);
  suspectOf(ctx, suspectId);
  const iv = s.interviews[suspectId];
  assertNotHeld(ctx, suspectId);
  if (iv.open) {
    iv.open = false;
    delete iv.by;
    iv.left = { at: absNow(v2, s), by: ctx.actorId, travels: s.travels ?? 0 };
    log(s, { suspectId, from: 'player', ref: { k: 'player' }, action: 'leave', actorId: ctx.actorId });
  }
  return { kind: 'interview_leave', ok: true, cost: 0 };
}

export function openTopic(ctx: Ctx, suspectId: string, topicId: string): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  const suspect = suspectOf(ctx, suspectId);
  interviewOpen(ctx, suspectId);
  const topic = suspect.topics.find((t) => t.id === topicId);
  if (!topic || !topicAvailable(ctx, suspect, topic)) fail(ctx, 'locked', 'locked', 'locked');
  const tier = ctx.st.suspects[suspectId].tiers[topic.id] ?? -1;
  if (tier >= 0) fail(ctx, 'already', 'conflict', 'already');
  const cost = spend(ctx, v2, s, costsOf(v2).openTopic);
  log(s, { suspectId, from: 'player', ref: { k: 'player' }, action: 'topic', topicId, actorId: ctx.actorId });
  const r = reachTier(ctx, suspect, topic, 0);
  return { kind: 'topic', ok: true, cost, outcome: 'opened', ...r };
}

function activeClaim(ctx: Ctx, suspectId: string, claimId: string) {
  const ref = indexOf(ctx.def).claims.get(claimId);
  if (!ref || ref.suspect.id !== suspectId) fail(ctx, 'unknown', 'not_found', 'locked');
  const s = ctx.st.v2!;
  const cur = ctx.st.suspects[suspectId].tiers[ref.topic.id] ?? -1;
  if (cur !== ref.tier || s.claims[claimId]?.broken) fail(ctx, 'claim_closed', 'conflict', 'claim_closed');
  return ref;
}

/**
 * What pressing a claim would do right now — shown on the claim before the player spends anything (PLAYTEST_V2 §7.2):
 * yes = it yields a fact, evidence or a new tier (costs `press`) · free = only the suspect's colour, no new facts
 * (costs nothing) · later = something is behind it but the player must know more first (refused, free) ·
 * none = nothing behind it · done = already pressed.
 */
export type PressState = 'yes' | 'free' | 'later' | 'none' | 'done';

/** Composure stages in order (W37-A, A3a): a slip at `at` is reachable once the suspect is at that stage or past it. */
const STAGES = ['composed', 'uneasy', 'strained', 'breaking'] as const;
export const stageReached = (ss: Parameters<typeof composureOf>[0], at: (typeof STAGES)[number]) => STAGES.indexOf(composureOf(ss)) >= STAGES.indexOf(at);

/** W37-A (A3a): the claim's authored slip is waiting and the suspect is rattled enough to let it out. */
export function slipReady(ctx: Ctx, suspectId: string, claimId: string): boolean {
  const slip = indexOf(ctx.def).claims.get(claimId)?.claim.slip;
  const ss = ctx.st.suspects[suspectId];
  return !!slip && !!ss && !ctx.st.v2!.claims[claimId]?.slipped && stageReached(ss, slip.at);
}

export function pressState(ctx: Ctx, suspectId: string, claimId: string): PressState {
  const s = ctx.st.v2!;
  const ref = indexOf(ctx.def).claims.get(claimId);
  if (ref && slipReady(ctx, suspectId, claimId)) return 'yes';
  const p = ref?.claim.press;
  if (!ref || !p) return 'none';
  if (s.claims[claimId]?.pressed) return 'done';
  if (!meets(p.requires, ctx.st)) return 'later';
  const cur = ctx.st.suspects[suspectId]?.tiers[ref.topic.id] ?? -1;
  const yields = (p.facts ?? []).some((f) => !(f in s.facts)) || (p.evidence ?? []).some((e) => !(e in ctx.st.evidence))
    || (p.toTier !== undefined && p.toTier > cur);
  return yields ? 'yes' : 'free';
}

export function press(ctx: Ctx, suspectId: string, claimId: string): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  interviewOpen(ctx, suspectId);
  const { suspect, topic, claim } = activeClaim(ctx, suspectId, claimId);
  // refusals are free: the claim says beforehand that it will not pay
  const state = pressState(ctx, suspectId, claimId);
  if (state === 'none') fail(ctx, 'nothing_to_press', 'conflict', 'nothing_to_press');
  if (state === 'later') fail(ctx, 'press_later', 'conflict', 'press_later');
  if (state === 'done') fail(ctx, 'already', 'conflict', 'already');
  const cost = state === 'yes' ? spend(ctx, v2, s, costsOf(v2).press) : 0;
  log(s, { suspectId, from: 'player', ref: { k: 'player' }, action: 'press', claimId, actorId: ctx.actorId });
  const cs = (s.claims[claimId] ??= {});
  // W37-A (A3a): pressure pays. At the slip's stage, a press yields the authored slip once (the claim's ordinary press,
  // if any, stays available afterwards)
  if (slipReady(ctx, suspectId, claimId)) {
    const slip = claim.slip!;
    cs.slipped = true;
    log(s, { suspectId, from: 'suspect', ref: { k: 'slip', claim: claimId }, claimId, outcome: 'slip' });
    const newFacts = addFacts(ctx, s, slip.facts, { type: 'press', ref: claimId });
    const newEvidence = addEvidence(ctx, s, slip.evidence);
    return { kind: 'press', ok: true, cost, outcome: 'slip', slip: true, claimId, newFacts, newEvidence, line: spoken(ctx, suspect, tx(slip.line, ctx.locale), 'anxious') };
  }
  const p = claim.press!;
  cs.pressed = true;
  if (state === 'free') {
    const tier = topic.tiers[ctx.st.suspects[suspectId].tiers[topic.id]];
    log(s, { suspectId, from: 'suspect', ref: { k: 'press', claim: claimId }, claimId, outcome: 'colour' });
    return { kind: 'press', ok: true, cost: 0, outcome: 'colour', claimId, line: spoken(ctx, suspect, tx(p.line, ctx.locale), tier.emotion) };
  }
  log(s, { suspectId, from: 'suspect', ref: { k: 'press', claim: claimId }, claimId, outcome: p.toTier !== undefined ? 'advance' : 'detail' });
  const newFacts = addFacts(ctx, s, p.facts, { type: 'press', ref: claimId });
  const newEvidence = addEvidence(ctx, s, p.evidence);
  const pressLine = tx(p.line, ctx.locale);
  if (p.toTier !== undefined && p.toTier > (ctx.st.suspects[suspectId].tiers[topic.id] ?? -1)) {
    const r = reachTier(ctx, suspect, topic, p.toTier);
    return {
      kind: 'press', ok: true, cost, outcome: 'advance', claimId,
      newFacts: [...newFacts, ...r.newFacts], newEvidence: [...newEvidence, ...r.newEvidence], newClaims: r.newClaims,
      line: { ...r.line, text: `${pressLine} ${r.line.text}`.trim() },
    };
  }
  const tier = topic.tiers[ctx.st.suspects[suspectId].tiers[topic.id]];
  return { kind: 'press', ok: true, cost, outcome: 'detail', claimId, newFacts, newEvidence, line: spoken(ctx, suspect, pressLine, tier.emotion) };
}

export function present(ctx: Ctx, suspectId: string, claimId: string, itemId: string): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  const iv = interviewOpen(ctx, suspectId);
  const { suspect, topic, tier, claim } = activeClaim(ctx, suspectId, claimId);
  assertShared(ctx, itemId);
  // wave 10: a confirmed deduction can be put to a suspect too
  if (!owns(ctx, itemId, true)) fail(ctx, 'not_owned', 'bad_request', 'not_owned');
  const bi = (claim.breaks ?? []).findIndex((b) => b.by.includes(itemId));
  const brk = bi >= 0 ? claim.breaks![bi] : undefined;
  const breaking = !!brk && meets(brk.requires, ctx.st);
  // wave 10 (gameplay review §3): being right is never punished. Only a break and a wrong item cost the present
  // minutes; the right item too early (resist) and an item the case says refutes the claim (caught) are free.
  const refutes = !brk && refutersOf(ctx.def, claimId).has(itemId);
  // W37-A (A1): the right lever for ANOTHER thing this suspect has said (heard, not yet broken): time spent, no
  // patience lost, and a reaction that says so without naming which claim
  const misaimed = !brk && !refutes && misaimedAt(ctx, suspectId, claimId, itemId);
  // W41-E (P1 #9): an item that bears the claim out ("Only Ms Lund came in" + the log line with her name) is not a
  // wrong present: "That's what I said", free, no patience lost
  const agrees = !brk && !refutes && !misaimed && supportsClaim(ctx, suspectId, claim, itemId);
  const cost = breaking || (!brk && !refutes && !agrees) ? spend(ctx, v2, s, costsOf(v2).present) : 0;
  const ss = ctx.st.suspects[suspectId];
  if (itemId in ctx.st.evidence && !ss.presented.includes(itemId)) ss.presented.push(itemId);
  log(s, { suspectId, from: 'player', ref: { k: 'player' }, action: 'present', claimId, itemId, actorId: ctx.actorId });
  if (refutes) {
    const cs = (s.claims[claimId] ??= {});
    const first = !cs.caught;
    cs.caught = true;
    cs.caughtBy ??= itemId;
    // a flinch, not a break: the first time it lands, the pressure shows a little
    if (first) ss.stress = clamp(ss.stress + 5);
    const n = s.log.filter((e) => e.suspectId === suspectId && e.ref.k === 'caught').length;
    const ref: LineRef = { k: 'caught', claim: claimId, n };
    log(s, { suspectId, from: 'suspect', ref, claimId, outcome: 'caught' });
    return {
      kind: 'present', ok: true, cost: 0, outcome: 'caught', claimId, patience: iv.patience, message: sys('caught_note', ctx.locale),
      line: spoken(ctx, suspect, caughtText(ctx.def, suspect, ref, ctx.locale), topic.tiers[tier].emotion),
    };
  }
  if (breaking && brk) {
    s.claims[claimId] = { ...(s.claims[claimId] ?? {}), broken: true, brokenBy: itemId };
    const target = brk.toTier ?? tier + 1;
    const from = composureOf(ss);
    const r = reachTier(ctx, suspect, topic, target, true);
    s.log[s.log.length - 1].outcome = 'break';
    // W37-A (A3b): being right buys goodwill: a break gives back one patience pip (never above the day's maximum)
    const before = iv.patience;
    iv.patience = Math.min(patienceOf(suspect), iv.patience + 1);
    return {
      kind: 'present', ok: true, cost, outcome: 'break', claimId, patience: iv.patience, composure: { from, to: composureOf(ss) },
      ...(iv.patience > before ? { patienceDelta: iv.patience - before } : {}), ...r,
    };
  }
  if (agrees) {
    const n = s.log.filter((e) => e.suspectId === suspectId && e.outcome === 'agrees').length;
    const own = suspect.v2?.agrees ?? [];
    const key = `present_agrees_${n % 3}` as SysKey;
    log(s, { suspectId, from: 'suspect', ref: own.length ? { k: 'agrees', n } : { k: 'sys', key }, claimId, outcome: 'agrees' });
    return {
      kind: 'present', ok: true, cost: 0, outcome: 'agrees', claimId, patience: iv.patience,
      line: spoken(ctx, suspect, own.length ? tx(own[n % own.length], ctx.locale) : sys(key, ctx.locale), topic.tiers[tier].emotion ?? 'calm'),
    };
  }
  if (misaimed) {
    const n = s.log.filter((e) => e.suspectId === suspectId && e.outcome === 'misaimed').length;
    const key = `present_misaimed_${n % 3}` as SysKey;
    log(s, { suspectId, from: 'suspect', ref: { k: 'sys', key }, claimId, outcome: 'misaimed' });
    return { kind: 'present', ok: true, cost, outcome: 'misaimed', claimId, patience: iv.patience, line: spoken(ctx, suspect, sys(key, ctx.locale), 'guarded') };
  }
  if (brk) {
    // the claim's own resist line (it often says what is missing); without one, the suspect's own words in turn
    const said = s.log.filter((e) => e.suspectId === suspectId && e.ref.k === 'resist' && e.ref.b < 0).length;
    const ref: LineRef = brk.resist ? { k: 'resist', claim: claimId, b: bi } : { k: 'resist', claim: claimId, b: -1 - said };
    log(s, { suspectId, from: 'suspect', ref, claimId, outcome: 'resist' });
    return { kind: 'present', ok: true, cost, outcome: 'resist', claimId, patience: iv.patience, line: spoken(ctx, suspect, resistText(ctx.def, suspect, ref, ctx.locale), topic.tiers[tier].emotion) };
  }
  iv.patience -= 1;
  ss.trust = clamp(ss.trust - 3);
  s.wrongPresents = (s.wrongPresents ?? 0) + 1;
  // dismissals rotate in order per suspect, so the same line never comes twice in a row. W41-E (P1 #9, P2 #5): the
  // line fits what was shown (the victim's death gets a grave line, a document a line about paper; see dismissPool)
  const n = s.log.filter((e) => e.suspectId === suspectId && e.ref.k === 'dismiss').length;
  const pool = dismissPool(ctx.def, itemId);
  log(s, { suspectId, from: 'suspect', ref: { k: 'dismiss', n, pool }, claimId, outcome: 'wrong' });
  const text = dismissText(suspect, { n, pool }, ctx.locale);
  const mood: Emotion = pool === 'grave' ? 'guarded' : 'irritated';
  if (iv.patience <= 0) {
    iv.patience = 0;
    iv.open = false;
    delete iv.by;
    iv.refusedDay = s.day;
    log(s, { suspectId, from: 'system', ref: { k: 'sys', key: 'patience_out' }, outcome: 'ended' });
    return { kind: 'present', ok: true, cost, outcome: 'ended', claimId, patience: 0, line: spoken(ctx, suspect, text, 'hostile'), message: sys('patience_out', ctx.locale) };
  }
  return { kind: 'present', ok: true, cost, outcome: 'wrong', claimId, patience: iv.patience, line: spoken(ctx, suspect, text, mood) };
}

/**
 * W41-E (P1 #9): the item bears the claim out: the claim's authored `supports`, a fact the claim itself put in the
 * notebook, or something this suspect told you (a fact from one of their own claims, presses or slips).
 */
export function supportsClaim(ctx: Ctx, suspectId: string, claim: ClaimDef, itemId: string): boolean {
  if (claim.supports?.includes(itemId) || claim.facts?.includes(itemId)) return true;
  const src = ctx.st.v2!.facts[itemId]?.src;
  if (!src || (src.type !== 'claim' && src.type !== 'press')) return false;
  return indexOf(ctx.def).claims.get(src.ref ?? '')?.suspect.id === suspectId;
}

/** W41-E: grave in a case with a death: words about the death, or the victim named. */
const DEATH_WORDS = /\b(died|dies|death|dead|post-mortem|autopsy|body|killed|drowned|bruis\w*|pushed|struck|poison\w*|digoxin|went over|went into the sea)\b/i;

/** A whole word (any letters, not part of a longer word) in a text. */
export function hasWord(text: string, word: string): boolean {
  const w = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(String.raw`(^|[^\p{L}])${w}(?![\p{L}])`, 'u').test(text);
}

/**
 * W41-E (P1 #9, P2 #5): which default pool a dismissal of this item comes from. `grave`: in a murder, anything about
 * the victim or the death (never a quip). `document`: a document or record. `finding`: a fact or a deduction.
 * `object`: any other piece of evidence (a suspect's own `dismissals` were written for these).
 */
export function dismissPool(def: CaseDefinition, itemId: string): DismissPool {
  const victim = def.briefing.victim.personId;
  const ix = indexOf(def);
  const d = ix.deductions.get(itemId);
  const f = def.v2?.facts.find((x) => x.id === itemId);
  const e = def.evidence.find((x) => x.id === itemId);
  const words = d ? tx(d.conclusion, 'en') : f ? tx(f.text, 'en') : e ? `${tx(e.name, 'en')} ${tx(e.description, 'en')}` : '';
  if (crimeOf(def) === 'murder') {
    const vName = [...def.people, ...def.suspects].find((p) => p.id === victim)?.name ?? '';
    const named = vName.split(/\s+/).filter((w) => w.length >= 3).some((w) => hasWord(words, w));
    if (DEATH_WORDS.test(words) || named || (f?.about ?? []).includes(victim) || (e?.relatedPeople ?? []).includes(victim)) return 'grave';
  }
  if (e) return e.kind === 'document' || e.kind === 'financial' || e.kind === 'digital' ? 'document' : e.kind === 'testimony' ? 'finding' : 'object';
  return 'finding';
}

/** The words of a dismissal: the case's pool for that kind, else (objects) the suspect's own lines, else the engine's. */
export function dismissText(suspect: SuspectDef, ref: { n: number; pool?: DismissPool }, locale: Locale): string {
  const own = ref.pool ? suspect.v2?.dismissalsBy?.[ref.pool] : undefined;
  if (own?.length) return tx(own[ref.n % own.length], locale);
  if ((!ref.pool || ref.pool === 'object') && suspect.dismissals.length) return tx(suspect.dismissals[ref.n % suspect.dismissals.length], locale);
  if (!ref.pool) return sys('wrong_present', locale);
  return sys(`dismiss_${ref.pool}_${ref.n % 3}` as SysKey, locale);
}

/**
 * W37-A (A1): the item breaks or refutes another claim of this suspect that the player has heard (any status except
 * broken). Only heard claims count, so a misaimed reaction never leaks a claim the player has not met yet.
 */
export function misaimedAt(ctx: Ctx, suspectId: string, claimId: string, itemId: string): boolean {
  const s = ctx.st.v2!;
  for (const [id, cs] of Object.entries(s.claims)) {
    if (id === claimId || cs.broken) continue;
    const ref = indexOf(ctx.def).claims.get(id);
    if (!ref || ref.suspect.id !== suspectId) continue;
    if (breaksWith(ref, itemId) || refutersOf(ctx.def, id).has(itemId)) return true;
  }
  return false;
}

/** The words of a caught lie: the claim's own `caught` line, else the suspect's rotating resist lines. */
export function caughtText(def: CaseDefinition, suspect: SuspectDef, ref: { claim: string; n: number }, locale: Locale): string {
  const c = indexOf(def).claims.get(ref.claim)?.claim.caught;
  if (c) return tx(c, locale);
  return resistText(def, suspect, { claim: ref.claim, b: -1 - ref.n }, locale);
}

/** The words of a resist: the break's own line, or (b < 0) the suspect's rotating resist lines. */
export function resistText(def: CaseDefinition, suspect: SuspectDef, ref: { claim: string; b: number }, locale: Locale): string {
  if (ref.b >= 0) {
    const b = indexOf(def).claims.get(ref.claim)?.claim.breaks?.[ref.b];
    if (b?.resist) return tx(b.resist, locale);
  }
  const pool = suspect.resists?.length
    ? suspect.resists.map((t) => tx(t, locale))
    : [sys('resist_default', locale), sys('resist_2', locale), sys('resist_3', locale)];
  return pool[(ref.b >= 0 ? 0 : -1 - ref.b) % pool.length];
}

/** W37-A (A3c): stress a firm question adds (composure can drop a stage; it never rises). */
export const FIRM_STRESS = 8;

/** The tone a question is taken in: the player's choice, else what the classifier heard. */
export function toneOf(tone: AskTone | undefined, cls: Classification): AskTone {
  if (tone === 'neutral' || tone === 'firm' || tone === 'gentle') return tone;
  return cls.tone === 'aggressive' ? 'firm' : cls.tone === 'empathetic' ? 'gentle' : 'neutral';
}

/**
 * A free-text question, already classified (keywords or AI) into topic ids by the caller. W37-A (A3c): the tone
 * matters. Firm: +FIRM_STRESS, and a firm question that reaches nothing (or only repeats) costs a patience pip, as a
 * wrong present does (the last one ends the interview for the day). Gentle: once a day, a pip back when one is
 * missing; no stress. A tone never opens a locked topic. W38-F: a chosen firm question always costs its minutes (a
 * plain or gentle one that reaches nothing stays free), and the stress of a firm question that gets nothing new counts
 * once per suspect per day (`braced` after that), so pressure is a choice with a price, not a free way to Breaking.
 */
export function ask(ctx: Ctx, suspectId: string, text: string, cls: Classification, asked?: AskTone): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  const suspect = suspectOf(ctx, suspectId);
  const iv = interviewOpen(ctx, suspectId);
  // wave 10 (gameplay review §8): a question that reaches no topic costs nothing — offline the keyword matcher often
  // misses an on-topic question, and the player must not pay for the engine's deafness. Check first, charge later.
  const ss = ctx.st.suspects[suspectId];
  // what the question will reach, in the order the loop below walks it: a new topic, a repeat, or nothing
  const reach = ((): 'open' | 'repeat' | 'none' => {
    for (const id of cls.topicIds) {
      const topic = suspect.topics.find((t) => t.id === id);
      if (!topic) continue;
      if ((ss.tiers[topic.id] ?? -1) >= 0) return 'repeat';
      if (topicAvailable(ctx, suspect, topic)) return 'open';
    }
    return 'none';
  })();
  // W38-F: pressing hard is a deliberate act, so a firm tone the player chose costs the question's minutes even when
  // it reaches nothing (before, a firm miss was free and a suspect could be pushed to Breaking for pips alone)
  const cost = reach !== 'none' || asked === 'firm' ? spend(ctx, v2, s, costsOf(v2).freeQuestion) : 0;
  const tone = toneOf(asked, cls);
  log(s, { suspectId, from: 'player', ref: { k: 'player' }, action: 'ask', text, actorId: ctx.actorId });
  let patienceDelta = 0;
  // W38-F: a firm question that gets nothing new (no topic reached, or only a repeat) rattles a suspect once a day;
  // after that they have braced for it. A firm question that opens a topic always counts.
  let braced = false;
  if (tone === 'firm') {
    if (reach === 'open') ss.stress = clamp(ss.stress + FIRM_STRESS);
    else if (iv.firmMissDay !== s.day) { ss.stress = clamp(ss.stress + FIRM_STRESS); iv.firmMissDay = s.day; }
    else braced = true;
  }
  if (tone === 'gentle' && iv.patience < patienceOf(suspect) && iv.gentleDay !== s.day) {
    iv.patience += 1;
    iv.gentleDay = s.day;
    patienceDelta = 1;
  }
  const extra = (): Partial<V2Event> => ({ tone, patience: iv.patience, ...(patienceDelta ? { patienceDelta } : {}), ...(braced ? { braced: true as const } : {}) });
  /** a firm question that got nowhere: one pip; the last one shuts the door for today */
  // W37-QA: only a firm tone the player chose ("Press hard", with its risk spelled out) costs a pip. A client that sends
  // no tone (an older build) never offered that choice, so a shouty question it sends adds stress but no pip loss.
  const firmMiss = (ev: V2Event): V2Event => {
    if (tone !== 'firm' || asked !== 'firm') return { ...ev, ...extra() };
    iv.patience -= 1;
    patienceDelta = -1;
    if (iv.patience <= 0) {
      iv.patience = 0;
      iv.open = false;
      delete iv.by;
      iv.refusedDay = s.day;
      log(s, { suspectId, from: 'system', ref: { k: 'sys', key: 'patience_out' }, outcome: 'ended' });
      return { ...ev, ...extra(), outcome: 'ended', message: sys('patience_out', ctx.locale), line: ev.line ? { ...ev.line, emotion: 'hostile' } : ev.line };
    }
    return { ...ev, ...extra() };
  };
  for (const id of cls.topicIds) {
    const topic = suspect.topics.find((t) => t.id === id);
    if (!topic) continue;
    const tier = ss.tiers[topic.id] ?? -1;
    if (tier >= 0) {
      const n = s.log.length;
      const t = topic.tiers[tier];
      log(s, { suspectId, from: 'suspect', ref: { k: 'repeat', topic: topic.id, tier, n }, topicId: topic.id, outcome: 'repeat' });
      const line = t.variants?.length ? tx(t.variants[n % t.variants.length], ctx.locale) : tx(t.line, ctx.locale);
      return firmMiss({ kind: 'ask', ok: true, cost, outcome: 'repeat', line: spoken(ctx, suspect, line, t.emotion) });
    }
    if (topicAvailable(ctx, suspect, topic)) {
      const r = reachTier(ctx, suspect, topic, 0);
      return { kind: 'ask', ok: true, cost, outcome: 'opened', ...r, ...extra() };
    }
  }
  const n = s.log.length;
  // W41-E (P1 #14, P2 #20): a firm question into nothing gets bristling, a gentle one softening, before the deflection
  const lead = tone === 'firm' || tone === 'gentle' ? tone : undefined;
  log(s, { suspectId, from: 'suspect', ref: { k: 'deflect', n, ...(lead ? { tone: lead } : {}) }, outcome: 'deflect' });
  return firmMiss({
    kind: 'ask', ok: true, cost, outcome: 'deflect', message: sys(cost > 0 ? 'ask_firm_miss' : 'ask_free', ctx.locale),
    line: spoken(ctx, suspect, deflectText(suspect, { n, tone: lead }, ctx.locale), lead === 'firm' ? 'irritated' : 'guarded'),
  });
}

/** The words of a deflection: a tone lead-in (firm: `bristles`, gentle: `softens`, engine defaults) and the deflection. */
export function deflectText(suspect: SuspectDef, ref: { n: number; tone?: 'firm' | 'gentle' }, locale: Locale): string {
  const base = suspect.deflections.length ? tx(suspect.deflections[ref.n % suspect.deflections.length], locale) : '';
  if (!ref.tone) return base;
  const own = ref.tone === 'firm' ? suspect.v2?.bristles : suspect.v2?.softens;
  const lead = own?.length ? tx(own[ref.n % own.length], locale) : sys(`ask_${ref.tone}_lead_${ref.n % 3}` as SysKey, locale);
  return `${lead} ${base}`.trim();
}

// ───────────────────────────────────────────── deductions

export interface DeductionFiling {
  fills?: Record<string, string>;
  order?: string[];
  outlier?: string;
}

export function ownsChip(ctx: Ctx, type: string, value: string, d: DeductionDef, blankId: string): boolean {
  const s = ctx.st.v2!;
  switch (type) {
    case 'fact': return value in s.facts;
    case 'evidence': return value in ctx.st.evidence;
    case 'person': return ctx.def.suspects.some((x) => x.id === value) || ctx.def.people.some((p) => p.id === value);
    case 'time': return knownTimes(ctx.def, s).includes(value);
    case 'place': return locationOpen(ctx.def, s, req(ctx), value);
    case 'choice': return !!d.blanks?.find((b) => b.id === blankId)?.options?.some((o) => o.id === value);
    default: return false;
  }
}

export function solved(d: DeductionDef, f: DeductionFiling): boolean {
  if (d.kind === 'timeline') {
    return JSON.stringify(f.order ?? []) === JSON.stringify(d.order ?? []) && (d.outlier === undefined || f.outlier === d.outlier);
  }
  return (d.blanks ?? []).every((b) => b.accept.includes(f.fills?.[b.id] ?? '\u0000'));
}

export function applyEffects(ctx: Ctx, effects: { type: string; target?: string; facts?: string[]; evidence?: string[] }[] | undefined, src: FactSource) {
  const s = ctx.st.v2!;
  const unlocked: string[] = [];
  const newFacts: string[] = [];
  const newEvidence: string[] = [];
  for (const e of effects ?? []) {
    if (e.type === 'unlock' && e.target && !s.unlocked.includes(e.target)) {
      s.unlocked.push(e.target);
      unlocked.push(e.target);
    }
    if (e.type === 'grant') {
      newFacts.push(...addFacts(ctx, s, e.facts, src));
      newEvidence.push(...addEvidence(ctx, s, e.evidence));
    }
  }
  return { unlocked, newFacts, newEvidence };
}

/** How many wrong filings per question are allowed after the last day ended (no time is left to charge them). */
export const LATE_WRONG_LIMIT = 2;

/** W37-A (A5): the blanks a `fill` question needs before a wrong filing says how many of them hold. */
export const HOLDS_MIN_BLANKS = 3;
/** W37-A (A5): the first wrong filing of a question costs this when the case sets no `wrongDeductionFirst`. */
export const WRONG_FIRST_DEFAULT = 15;

/** What the next wrong filing of this question costs (before the cut to what is left of today). */
export function missCost(v2: CaseV2, rec: { wrong?: number } | undefined): number {
  const c = costsOf(v2);
  return (rec?.wrong ?? 0) === 0 ? Math.min(c.wrongDeduction, c.wrongDeductionFirst ?? WRONG_FIRST_DEFAULT) : c.wrongDeduction;
}

/**
 * How many parts of a wrong filing hold. `fill` (sentences with ≥ HOLDS_MIN_BLANKS blanks only): blanks that hold.
 * W41-E (P2 #2): `timeline`: cards of the order in their right slot (the set-aside card is judged by the nudge, not
 * counted here), with `unit: 'card'` so the client says "5 of 8 cards in place", not "blanks".
 */
export function holdsOf(d: DeductionDef, f: DeductionFiling): { right: number; of: number; unit?: 'card' } | undefined {
  if (d.kind === 'timeline') {
    const order = d.order ?? [];
    if (order.length < HOLDS_MIN_BLANKS) return undefined;
    return { right: order.filter((id, i) => f.order?.[i] === id).length, of: order.length, unit: 'card' };
  }
  const blanks = d.blanks ?? [];
  if (blanks.length < HOLDS_MIN_BLANKS) return undefined;
  return { right: blanks.filter((b) => b.accept.includes(f.fills?.[b.id] ?? ' ')).length, of: blanks.length };
}

/** Which part of a wrong filing to look at again — a direction, never the answer. */
function nudgeOf(d: DeductionDef, f: DeductionFiling): NonNullable<V2State['deductions'][string]['nudge']> | undefined {
  if (d.kind === 'timeline') {
    if (d.outlier !== undefined && f.outlier !== d.outlier) return { kind: 'outlier' };
    return { kind: 'order' };
  }
  const wrong = (d.blanks ?? []).filter((b) => !b.accept.includes(f.fills?.[b.id] ?? '\u0000'));
  if (!wrong.length) return undefined;
  return { kind: 'blank', blank: wrong[0].id, single: wrong.length === 1 };
}

export function nudgeText(d: DeductionDef, n: NonNullable<V2State['deductions'][string]['nudge']>, locale: Locale): string {
  if (n.kind === 'outlier') return sys('nudge_outlier', locale);
  if (n.kind === 'order') return sys('nudge_order', locale);
  const b = d.blanks?.find((x) => x.id === n.blank);
  const label = b?.label !== undefined ? tx(b.label, locale) : sys('blank_generic', locale);
  return sys(n.single ? 'nudge_one' : 'nudge_many', locale, label);
}

export function deduce(ctx: Ctx, deductionId: string, filing: DeductionFiling): V2Event {
  const { v2, s } = need(ctx);
  // deductions can be filed right up to the prosecutor: also after the last day has ended
  assertInvestigating(ctx, s, true);
  const d = indexOf(ctx.def).deductions.get(deductionId);
  if (!d || !deductionVisible(s, req(ctx), d)) fail(ctx, 'locked', 'locked', 'locked');
  const rec = (s.deductions[d.id] ??= { confirmed: false, attempts: 0 });
  if (rec.confirmed) fail(ctx, 'already', 'conflict', 'already');
  const late = s.phase === 'awaiting_finale';
  if (late && (rec.late ?? 0) >= LATE_WRONG_LIMIT) fail(ctx, 'late_limit', 'conflict', 'late_limit');
  // wave 6: with less time left today than a wrong filing costs, a question takes only LATE_WRONG_LIMIT cheap misses
  // (refused before the filing is judged, so the refusal says nothing about the answer)
  const short = !late && !s.sim && remainingToday(v2, s) < missCost(v2, rec);
  if (short && (rec.short ?? 0) >= LATE_WRONG_LIMIT) fail(ctx, 'no_time', 'conflict', 'no_time');
  if (d.kind === 'timeline') {
    const ids = new Set((d.cards ?? []).map((c) => c.id));
    const order = filing.order ?? [];
    const expected = ids.size - (d.outlier !== undefined ? 1 : 0);
    const used = new Set([...order, ...(filing.outlier ? [filing.outlier] : [])]);
    if (order.length !== expected || used.size !== ids.size || [...used].some((x) => !ids.has(x))) fail(ctx, 'bad_fill', 'bad_request', 'bad_fill');
  } else {
    for (const b of d.blanks ?? []) {
      const v = filing.fills?.[b.id];
      if (!v) fail(ctx, 'bad_fill', 'bad_request', 'bad_fill');
      assertShared(ctx, v);
      if (!ownsChip(ctx, b.type, v, d, b.id)) fail(ctx, 'not_owned', 'bad_request', 'not_owned');
    }
  }
  rec.attempts += 1;
  if (!solved(d, filing)) {
    // W37-A (A5): the first miss on a question is cheaper (`wrongDeductionFirst`, 15 by default), later ones the full price
    const c = missCost(v2, rec);
    const cost = late ? 0 : spend(ctx, v2, s, s.sim ? c : Math.min(c, remainingToday(v2, s)));
    if (late) rec.late = (rec.late ?? 0) + 1;
    else if (short) rec.short = (rec.short ?? 0) + 1;
    rec.wrong = (rec.wrong ?? 0) + 1;
    // from the second wrong filing of the same question: a free nudge (which blank, never the answer). W17: in the
    // tutorial from the first, so a newcomer's first miss says which blank is off instead of "look at them all again"
    // W41-E (P2 #2): a timeline from the first miss too (with 8! orders, whether the set-aside card is right matters most)
    if (rec.wrong >= (ctx.def.meta.tutorial || d.kind === 'timeline' ? 1 : 2)) rec.nudge = nudgeOf(d, filing);
    // W37-A (A5): Golden Idol's partial confirmation: on a sentence with three or more blanks, how many of them hold
    const holds = holdsOf(d, filing);
    if (holds) rec.holds = holds;
    else delete rec.holds;
    const nudge = rec.nudge ? ` ${nudgeText(d, rec.nudge, ctx.locale)}` : '';
    // (a nudge that already says "the rest holds" is not repeated with a count)
    const single = rec.nudge?.kind === 'blank' && rec.nudge.single;
    const holdsKey: SysKey = holds?.unit === 'card'
      ? (holds.right === 1 ? 'deduction_holds_order_one' : 'deduction_holds_order')
      : holds?.right === 1 ? 'deduction_holds_one' : 'deduction_holds';
    const held = holds && !single ? ` ${sys(holdsKey, ctx.locale, holds.right, holds.of)}` : '';
    return { kind: 'deduce', ok: true, cost, outcome: 'wrong', message: `${sys('deduction_wrong', ctx.locale)}${held}${nudge}`, ...(holds ? { holds } : {}) };
  }
  rec.confirmed = true;
  delete rec.nudge;
  delete rec.holds;
  if (s.team) delete s.team.drafts[d.id];
  rec.day = s.day;
  rec.fills = filing.fills;
  rec.order = filing.order;
  s.seq += 1;
  const fx = applyEffects(ctx, d.effects, { type: 'deduction', ref: d.id });
  return {
    kind: 'deduce', ok: true, cost: 0, outcome: 'confirmed', message: tx(d.confirmText, ctx.locale),
    newFacts: fx.newFacts, newEvidence: fx.newEvidence, unlocked: fx.unlocked.map((k) => unlockView(ctx, k)),
  };
}

export function unlockView(ctx: Ctx, key: string): NonNullable<V2Event['unlocked']>[number] {
  const [kind, a, b] = key.split(':') as ['analysis' | 'topic' | 'location' | 'zone' | 'deduction', string, string?];
  const L = (t: Parameters<typeof tx>[0]) => tx(t, ctx.locale);
  let label = a;
  if (kind === 'analysis') label = L(ctx.def.analyses.find((x) => x.id === a)?.name);
  if (kind === 'topic') {
    const sus = ctx.def.suspects.find((x) => x.id === a);
    label = `${sus?.name ?? a}: ${L(sus?.topics.find((t) => t.id === b)?.label)}`;
  }
  if (kind === 'location') label = L(ctx.def.locations.find((x) => x.id === a)?.name);
  if (kind === 'zone') label = L(indexOf(ctx.def).zones.get(a)?.zone.label);
  if (kind === 'deduction') label = L(indexOf(ctx.def).deductions.get(a)?.title);
  return { kind, id: kind === 'topic' ? `${a}:${b}` : a, label };
}

// ───────────────────────────────────────────── hint, day end

export function hint(ctx: Ctx): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  const h = hintAvailable(ctx.def, ctx.st);
  if (!h) return { kind: 'hint', ok: false, cost: 0, message: sys('hint_none', ctx.locale) };
  const cost = spend(ctx, v2, s, costsOf(v2).hint);
  ctx.st.hintsUsed.push(h.id);
  return { kind: 'hint', ok: true, cost, message: tx(h.text, ctx.locale) };
}

/** Wave 10: choose how much the desk points at, for the acting player (free, any time). */
export function setAssist(ctx: Ctx, level: AssistLevel): V2Event {
  const { s } = need(ctx);
  if (level !== 'guided' && level !== 'detective') fail(ctx, 'bad_fill', 'bad_request', 'bad_fill');
  const who = ctx.actorId ?? ctx.st.hostId;
  (s.assist ??= {})[who] = level;
  s.seq += 1;
  return { kind: 'assist', ok: true, cost: 0, outcome: level };
}

/**
 * Wave 17 (PLAYTEST_V8): the viewer has read the confession. Until then a reopened case replays it before the verdict
 * (an app closed on the last reaction used to skip it for good). Free, per player, idempotent (`outcome: 'already'`).
 */
export function confessionSeen(ctx: Ctx): V2Event {
  const { s } = need(ctx);
  const f = s.finale;
  if (!f || f.status !== 'done' || f.outcome !== 'confession') fail(ctx, 'phase_closed', 'conflict', 'phase');
  const who = ctx.actorId ?? ctx.st.hostId;
  const seen = (f.confessionSeen ??= []);
  if (seen.includes(who)) return { kind: 'confession_seen', ok: true, cost: 0, outcome: 'already' };
  seen.push(who);
  return { kind: 'confession_seen', ok: true, cost: 0, outcome: 'seen' };
}

/** The shortest and longest deliberate wait (minutes). */
export const WAIT_MIN = 15;
export const WAIT_MAX = 240;

/**
 * How long "wait until …" would take now: the next lab result, or the next window of a suspect today.
 * undefined = nothing to wait for (or it would not happen today).
 */
export function waitMinutes(ctx: Ctx, until: string): number | undefined {
  const { v2, s } = need(ctx);
  const left = Math.max(0, v2.clock.minutesPerDay - s.minute);
  if (until === 'lab') {
    const now = absNow(v2, s);
    const next = s.lab.filter((j) => j.readyAt > now).sort((a, b) => a.readyAt - b.readyAt)[0];
    if (!next) return undefined;
    const m = next.readyAt - now;
    return m <= left ? m : undefined;
  }
  const windows = v2.clock.availability?.[until];
  if (!windows || suspectAvailableNow(v2, s, until)) return undefined;
  const w = windows.filter((x) => x.day === s.day && (x.from ?? 0) > s.minute).sort((a, b) => (a.from ?? 0) - (b.from ?? 0))[0];
  if (!w) return undefined;
  const m = (w.from ?? 0) - s.minute;
  return m <= left ? m : undefined;
}

/** Let time pass on purpose: the lab keeps working, a suspect's hours come round. Costs exactly the minutes waited. */
export function wait(ctx: Ctx, opts: { minutes?: number; until?: string }): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  // co-op (wave 5): waiting moves only your own clock, so anyone may wait, and it costs no budget
  if (s.budget === undefined) assertHost(ctx);
  let m: number;
  if (opts.until) {
    if (opts.until !== 'lab' && !ctx.def.suspects.some((x) => x.id === opts.until)) fail(ctx, 'unknown', 'not_found', 'locked');
    const w = waitMinutes(ctx, opts.until);
    if (w === undefined) fail(ctx, 'wait_nothing', 'conflict', 'wait_nothing');
    m = w;
  } else {
    m = Math.round(opts.minutes ?? 0);
    if (!(m >= WAIT_MIN && m <= WAIT_MAX)) fail(ctx, 'wait_bad', 'bad_request', 'bad_fill');
  }
  if (m <= 0) fail(ctx, 'wait_nothing', 'conflict', 'wait_nothing');
  if (s.budget !== undefined) {
    // co-op: standing by is free of budget; only your calendar moves
    if (!s.sim && s.minute + m > v2.clock.minutesPerDay) fail(ctx, 'no_time', 'conflict', 'no_time');
    s.minute += m;
    return { kind: 'wait', ok: true, cost: 0, outcome: opts.until ?? 'minutes' };
  }
  const cost = spend(ctx, v2, s, m);
  return { kind: 'wait', ok: true, cost, outcome: opts.until ?? 'minutes' };
}

// ───────────────────────────────────────────── night forks (wave 4)

/**
 * Apply one option of a night fork: its morning minutes (counted as spent), grants, unlocks, and a lab job started now
 * (it takes a slot until ready). Shared by the player's choice, the default settlement and the validator.
 */
export function applyForkOption(ctx: Ctx, ev: NightEventDef, opt: NightOptionDef) {
  const { v2, s } = need(ctx);
  const minutes = Math.max(0, opt.minutes ?? 0);
  // the morning is spent before anything else: it always fits (the fork is answered at the start of the day)
  const cost = Math.min(minutes, s.sim ? minutes : remainingToday(v2, s));
  charge(s, cost);
  const fx = applyEffects(ctx, [{ type: 'grant', ...opt.grants }, ...(opt.unlock ?? []).map((target) => ({ type: 'unlock', target }))], { type: 'night', ref: ev.id });
  const newFacts = [...fx.newFacts];
  const newEvidence = [...fx.newEvidence];
  if (opt.lab) {
    const a = ctx.def.analyses.find((x) => x.id === opt.lab);
    if (a && !(a.id in ctx.st.analyses) && !s.lab.some((j) => j.analysisId === a.id)) {
      const now = absNow(v2, s);
      s.lab.push({ analysisId: a.id, submittedAt: now, readyAt: s.sim ? now : now + labMinutes(a), collected: false });
      if (s.sim) {
        const r = labCollect(ctx, a.id);
        newFacts.push(...(r.newFacts ?? []));
        newEvidence.push(...(r.newEvidence ?? []));
      }
    }
  }
  return { cost, newFacts, newEvidence, unlocked: fx.unlocked };
}

/** The fork waiting for an answer (definition + report record), if any. */
export function pendingForkOf(ctx: Ctx): { ev: NightEventDef; rec: NonNullable<V2State['reports'][number]['fork']> } | undefined {
  const s = ctx.st.v2!;
  if (s.pendingFork === undefined) return undefined;
  const rec = s.reports[s.pendingFork]?.fork;
  const ev = rec && ctx.def.v2?.nightEvents?.find((e) => e.id === rec.id);
  if (!rec || !ev?.choice || rec.chosen) {
    delete s.pendingFork;
    return undefined;
  }
  return { ev, rec };
}

function settleFork(ctx: Ctx, s: V2State, optionId?: string) {
  const p = pendingForkOf(ctx);
  if (!p) return undefined;
  const opt = p.ev.choice!.options.find((o) => o.id === (optionId ?? p.ev.choice!.options[0].id));
  if (!opt) fail(ctx, 'unknown', 'not_found', 'locked');
  delete s.pendingFork;
  const r = applyForkOption(ctx, p.ev, opt);
  p.rec.chosen = opt.id;
  p.rec.facts = r.newFacts;
  p.rec.evidence = r.newEvidence;
  s.seq += 1;
  return { opt, ...r };
}

/** Answer the night fork offered after the previous day. */
export function nightChoice(ctx: Ctx, optionId: string): V2Event {
  const { s } = need(ctx);
  if (s.phase !== 'investigating') assertInvestigating(ctx, s);
  assertHost(ctx);
  const p = pendingForkOf(ctx);
  if (!p) fail(ctx, 'no_fork', 'conflict', 'no_fork');
  if (!p.ev.choice!.options.some((o) => o.id === optionId)) fail(ctx, 'unknown', 'not_found', 'locked');
  const r = settleFork(ctx, s, optionId)!;
  return {
    kind: 'night_choice', ok: true, cost: r.cost, outcome: r.opt.id, message: tx(r.opt.text, ctx.locale),
    newFacts: r.newFacts, newEvidence: r.newEvidence, unlocked: r.unlocked.map((k) => unlockView(ctx, k)),
  };
}

export function visibleDeductionIds(ctx: Ctx): string[] {
  const s = ctx.st.v2!;
  return ctx.def.v2!.deductions.filter((d) => deductionVisible(s, req(ctx), d)).map((d) => d.id);
}

export function endDay(ctx: Ctx): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s);
  assertHost(ctx);
  const day = s.day;
  const visible = visibleDeductionIds(ctx);
  const report: V2State['reports'][number] = {
    day,
    facts: Object.entries(s.facts).filter(([, f]) => f.day === day && f.src.type !== 'start').map(([id]) => id),
    evidence: Object.entries(s.evidenceFound).filter(([, f]) => f.day === day && f.seq > 0).map(([id]) => id),
    deductionsConfirmed: Object.entries(s.deductions).filter(([, d]) => d.confirmed && d.day === day).map(([id]) => id),
    deductionsOpened: visible.filter((d) => !s.dayStart.visibleDeductions.includes(d)),
    labsReady: [],
    labsRunning: [],
    unusedMinutes: Math.max(0, v2.clock.minutesPerDay - s.minute),
  };
  const team = s.team;
  if (team) {
    // co-op: what every member left unused today
    syncActive(ctx.st);
    report.unusedMinutes = membersOf(ctx.st).reduce((n, id) => {
      const c = team.clocks[id];
      return n + (c ? Math.max(0, Math.min(budgetOf(team, c) - c.used, v2.clock.minutesPerDay - c.minute)) : team.budget);
    }, 0);
  }
  for (const iv of Object.values(s.interviews)) { iv.open = false; delete iv.by; }
  if (day >= v2.clock.days) {
    // the last day is spent in full (as every ended day is), and the lab finishes overnight: the meeting is next morning.
    // The player can still collect results and file deductions before choosing whom to accuse.
    s.phase = 'awaiting_finale';
    s.minute = v2.clock.minutesPerDay;
    if (team) {
      for (const c of Object.values(team.clocks)) { c.minute = v2.clock.minutesPerDay; c.used = budgetOf(team, c); }
      if (s.budget !== undefined) s.used = s.budget;
      team.intents = {};
    }
    const now = absNow(v2, s);
    for (const j of s.lab) if (j.readyAt > now) j.readyAt = now;
  } else {
    // story events: the first match fires
    for (const ev of v2.nightEvents ?? []) {
      if (ev.choice || ev.afterDay !== day || !meets(ev.requires, ctx.st)) continue;
      const fx = applyEffects(ctx, [{ type: 'grant', ...ev.grants }, ...(ev.unlock ?? []).map((target) => ({ type: 'unlock', target }))], { type: 'night', ref: ev.id });
      report.night = { id: ev.id, facts: fx.newFacts, evidence: fx.newEvidence };
      break;
    }
    // forks (wave 4): the first match is offered, answered next morning
    const fork = (v2.nightEvents ?? []).find((ev) => ev.choice && ev.afterDay === day && meets(ev.requires, ctx.st));
    if (fork) report.fork = { id: fork.id, facts: [], evidence: [] };
    s.day += 1;
    s.minute = 0;
    for (const r of Object.values(s.deductions)) delete r.short;
    if (team) {
      // every investigator starts the morning fresh, where they stood; the budget follows today's team size
      for (const c of Object.values(team.clocks)) { c.minute = 0; c.used = 0; delete c.doneDay; delete c.budget; }
      if (s.budget !== undefined) s.used = 0;
      team.intents = {};
      refreshBudget(ctx.def, ctx.st);
    }
    s.dayStart = { visibleDeductions: visibleDeductionIds(ctx) };
  }
  const now = absNow(v2, s);
  report.labsReady = s.lab.filter((j) => !j.collected && j.readyAt <= now).map((j) => j.analysisId);
  report.labsRunning = s.lab.filter((j) => j.readyAt > now).map((j) => j.analysisId);
  s.reports.push(report);
  if (report.fork) s.pendingFork = s.reports.length - 1;
  s.seq += 1;
  // W37-A (A8): the new morning (before last night's fork is answered) is where a rewind would start
  if (s.phase === 'investigating') takeCheckpoint(ctx.st);
  return { kind: 'end_day', ok: true, cost: 0, outcome: s.phase === 'awaiting_finale' ? 'last_day' : 'next_day' };
}

// ───────────────────────────────────────────── finale

/** The most a charge the prosecutor throws out can cost (wave 10): the morning's paperwork and an alibi to check. */
export const THROWN_OUT_MINUTES = 180;
/**
 * Wave 12 (PLAYTEST_V6): the cost grows with the case. Wave 15 (PLAYTEST_V7 "the 5 changes" #3): it is counted per
 * NIGHT the case has run, not per day — an eighth of a day for each night, in 15-minute steps, at most
 * THROWN_OUT_MINUTES. Before the first night a thrown-out charge costs no time (the Proof star still goes, and the
 * interviews close): day 1 is where newcomers guess, and Kessler's ideal day 1 has only 15 minutes of slack, so a 1 h
 * cost pushed Clara's interview to day 2. Kessler and The Voicemail (480-minute days): 0 on day 1, 1 h on day 2, 2 h on
 * day 3; Ash and Glaze (420): 0, 1 h, 1 h 45; the one-day tutorial: 0. Later, where the slack is, it still bites.
 */
export const THROWN_OUT_DAY_SHARE = 1 / 8;

/** What throwing out a charge costs now: the scaled cost, cut to what is left of today (never into tomorrow). */
export function thrownOutCost(v2: CaseV2, s: V2State): number {
  if (s.phase !== 'investigating') return 0;
  const nights = Math.max(0, s.day - 1);
  if (nights === 0) return 0;
  const raw = v2.clock.minutesPerDay * THROWN_OUT_DAY_SHARE * nights;
  const scaled = Math.min(THROWN_OUT_MINUTES, Math.max(15, Math.round(raw / 15) * 15));
  return s.sim ? scaled : Math.min(scaled, remainingToday(v2, s));
}

/** Wave 10: whether the prosecutor will hear a charge now (and why not). */
export function chargeOpen(ctx: Ctx): 'ok' | 'too_soon' {
  const s = ctx.st.v2!;
  // a name with nothing behind it is not a charge: at least one confirmed deduction first. After the last day the
  // meeting happens whatever the file holds (the player cannot be stuck).
  if (s.phase === 'investigating' && !Object.values(s.deductions).some((d) => d.confirmed)) return 'too_soon';
  return 'ok';
}

export function finaleStart(ctx: Ctx, accusedId: string): V2Event {
  const { v2, s } = need(ctx);
  assertInvestigating(ctx, s, true);
  assertHost(ctx);
  const accused = suspectOf(ctx, accusedId);
  if (chargeOpen(ctx) === 'too_soon') fail(ctx, 'charge_too_soon', 'conflict', 'charge_too_soon');
  const culprit = accused.id === ctx.def.truth.killerId;
  const thrown = s.thrownOut ?? [];
  if (thrown.some((t) => t.accusedId === accusedId)) fail(ctx, 'charge_repeat', 'conflict', 'already');
  if (!culprit && !thrown.length) {
    // wave 10 (gameplay review §5): the first wrong name does not end the case and reveals nothing. The prosecutor
    // throws it out: hours lost, the Proof star gone, the investigation goes on. The innocent's collapse text (which can
    // name the culprit) is kept for a final, wrongful verdict.
    const cost = thrownOutCost(v2, s);
    charge(s, cost);
    s.thrownOut = [...thrown, { accusedId, day: s.day, minute: s.minute }];
    for (const iv of Object.values(s.interviews)) { iv.open = false; delete iv.by; }
    s.seq += 1;
    const inn = v2.finale.innocents[accusedId];
    return {
      kind: 'finale_start', ok: true, cost, outcome: 'thrown_out',
      line: inn ? spoken(ctx, accused, tx(inn.defence, ctx.locale), 'hostile') : undefined,
      message: sys(cost > 0 ? 'charge_thrown_out' : 'charge_thrown_out_free', ctx.locale, accused.name, durationText(cost, ctx.locale)),
    };
  }
  for (const iv of Object.values(s.interviews)) iv.open = false;
  s.phase = 'finale';
  if (s.team) s.team.finale = [];
  s.finale = {
    accusedId, culprit, index: 0, tries: 2, status: 'running',
    rounds: culprit ? v2.finale.rounds.map((r) => ({ id: r.id, result: null, attempts: 0, firstTry: false, misses: 0 })) : [],
  };
  s.seq += 1;
  if (!culprit) {
    const r = finish(ctx);
    const inn = v2.finale.innocents[accusedId];
    return {
      kind: 'finale_start', ok: true, cost: 0, outcome: 'wrongful', result: r,
      line: spoken(ctx, accused, inn ? tx(inn.defence, ctx.locale) : '', 'hostile'),
      message: inn ? tx(inn.collapse, ctx.locale) : undefined,
    };
  }
  const first = v2.finale.rounds[0];
  return { kind: 'finale_start', ok: true, cost: 0, message: tx(v2.finale.intro, ctx.locale), line: spoken(ctx, accused, tx(first.defence, ctx.locale), 'guarded') };
}

/** Wave 10: which of a two-piece round's sets still needs a piece ('a' = accept, 'b' = pair.accept). */
export function piecesNeeded(def: FinaleRoundDef, rs: FinaleRoundState): { a: boolean; b: boolean } {
  const placed = rs.pieces ?? [];
  return { a: !placed.some((p) => def.accept.includes(p)), b: !!def.pair && !placed.some((p) => def.pair!.accept.includes(p)) };
}

export function finaleAnswer(ctx: Ctx, itemId: string): V2Event {
  const { v2, s } = need(ctx);
  if (s.phase !== 'finale' || !s.finale || s.finale.status !== 'running') fail(ctx, 'phase_closed', 'conflict', 'phase');
  assertHost(ctx);
  // W41-E (P1 #3): "record:<claimId>" answers a round with a lie the interview already broke (see onRecordOf)
  const record = itemId.startsWith(RECORD_PREFIX) ? itemId.slice(RECORD_PREFIX.length) : undefined;
  if (record !== undefined) {
    if (s.finale.counter?.status === 'current' || onRecordOf(ctx.def, ctx.st, s.finale.index)?.claimId !== record) fail(ctx, 'not_owned', 'bad_request', 'not_owned');
  } else {
    assertShared(ctx, itemId);
    if (!owns(ctx, itemId, true)) fail(ctx, 'not_owned', 'bad_request', 'not_owned');
  }
  const f = s.finale;
  const accused = suspectOf(ctx, f.accusedId);
  s.seq += 1;
  let misplaced = false;
  // ── the accused's counter-move (wave 10)
  const cdef = v2.finale.counter;
  if (cdef && f.counter?.status === 'current') {
    const cs = f.counter;
    cs.attempts += 1;
    let text: string;
    if (cdef.accept.includes(itemId)) {
      cs.status = 'won';
      text = tx(cdef.win, ctx.locale);
    } else if (cs.tries > 1) {
      cs.tries -= 1;
      const mis = misplacedLine(ctx, itemId, -1);
      return {
        kind: 'finale_answer', ok: true, cost: 0, outcome: 'retry', message: sys('finale_counter_wrong', ctx.locale),
        line: spoken(ctx, accused, mis ?? tx(cdef.defence, ctx.locale), 'guarded'), ...(mis ? { misplaced: true as const } : {}),
        ...(mis ? {} : { missLine: missLineOf(ctx.def, -1, cs.attempts - 1, ctx.locale) }),
      };
    } else {
      cs.status = 'lost';
      const mis = misplacedLine(ctx, itemId, -1);
      text = `${mis ? `${mis} ` : ''}${tx(cdef.lose, ctx.locale)}`;
      if (mis) misplaced = true;
      // he made it stick: the round his piece answers is overturned
      const ri = v2.finale.rounds.findIndex((r) => r.id === cdef.afterRound);
      const rs = f.rounds[ri];
      if (rs?.result === 'won') { rs.result = 'lost'; rs.firstTry = false; rs.overturned = true; }
    }
    f.index += 1;
    f.tries = 2;
    return withMisplaced(nextRound(ctx, text, cs.status === 'won' ? 'counter_won' : 'counter_lost'), misplaced);
  }
  const def = v2.finale.rounds[f.index];
  const rs = f.rounds[f.index];
  rs.attempts += 1;
  const open = piecesNeeded(def, rs);
  const right = record !== undefined || (open.a && def.accept.includes(itemId)) || (open.b && !!def.pair?.accept.includes(itemId));
  if (record !== undefined) rs.fromRecord = record;
  if (right && record === undefined && def.pair && open.a && open.b) {
    // the first of two pieces: the round stays open for the second
    rs.pieces = [...(rs.pieces ?? []), itemId];
    return { kind: 'finale_answer', ok: true, cost: 0, outcome: 'half', message: sys('finale_half', ctx.locale), line: spoken(ctx, accused, tx(def.pair.half, ctx.locale), 'anxious') };
  }
  let outcome: string;
  let text: string;
  if (right) {
    if (def.pair && record === undefined) rs.pieces = [...(rs.pieces ?? []), itemId];
    rs.result = 'won';
    rs.firstTry = (rs.misses ?? 0) === 0;
    outcome = 'won';
    text = tx(def.win, ctx.locale);
  } else if (f.tries > 1) {
    f.tries -= 1;
    rs.misses = (rs.misses ?? 0) + 1;
    // W37-A (A2): an item that answers another round (or the counter-move) gets a reaction to what was shown
    const mis = misplacedLine(ctx, itemId, f.index);
    // wave 10 (gameplay review §2): what to prove is only said after a miss
    return {
      kind: 'finale_answer', ok: true, cost: 0, outcome: 'retry',
      message: `${sys('finale_wrong', ctx.locale)} ${tx(def.prompt, ctx.locale)}`.trim(),
      line: spoken(ctx, accused, mis ?? tx(def.defence, ctx.locale), 'guarded'), ...(mis ? { misplaced: true as const } : {}),
      // W41-E (P1 #8): the accused's in-character reaction to the miss (not for a misplaced piece, which has its own)
      ...(mis ? {} : { missLine: missLineOf(ctx.def, f.index, (rs.misses ?? 1) - 1, ctx.locale) }),
    };
  } else {
    rs.misses = (rs.misses ?? 0) + 1;
    rs.result = 'lost';
    outcome = 'lost';
    const mis = misplacedLine(ctx, itemId, f.index);
    if (mis) misplaced = true;
    text = `${mis ? `${mis} ` : ''}${tx(def.lose, ctx.locale)}`;
  }
  // a won round can bring the accused's counter-move
  if (cdef && cdef.afterRound === def.id && rs.result === 'won' && !f.counter) {
    f.counter = { status: 'current', tries: 2, attempts: 0 };
    return {
      kind: 'finale_answer', ok: true, cost: 0, outcome, message: tx(cdef.exhibit, ctx.locale),
      line: spoken(ctx, accused, `${text} ${tx(cdef.defence, ctx.locale)}`.trim(), 'hostile'),
    };
  }
  f.index += 1;
  f.tries = 2;
  return withMisplaced(nextRound(ctx, text, outcome), misplaced);
}

const withMisplaced = (e: V2Event, on: boolean): V2Event => (on ? { ...e, misplaced: true } : e);

/** W41-E (P1 #3): the answer a client sends for a round whose lie is already on the record: `record:<claimId>`. */
export const RECORD_PREFIX = 'record:';

/**
 * W41-E (P1 #3): the finale remembers the interview. A round is "already on the record" when the accused's claim it
 * rests on was broken (or caught) in an interview: a claim of a tier carrying one of the round's `refutes` statements,
 * whose own break / refute items overlap the round's answers (so it is the same lie, not a neighbour on that tier).
 * The client shows it with a one-tap answer `record:<claimId>`, which wins the round.
 */
export function onRecordOf(def: CaseDefinition, st: SessionState, roundIndex: number): { claimId: string; itemId?: string; caught?: true } | undefined {
  const s = st.v2;
  const f = s?.finale;
  const r = def.v2?.finale.rounds[roundIndex];
  if (!s || !f || !r || !f.culprit) return undefined;
  const accused = def.suspects.find((x) => x.id === f.accusedId);
  if (!accused || !r.refutes?.length) return undefined;
  const answers = new Set([...r.accept, ...(r.pair?.accept ?? [])]);
  for (const t of accused.topics) {
    for (let i = 0; i < t.tiers.length; i++) {
      if (!(t.tiers[i].statements ?? []).some((x) => r.refutes!.includes(x))) continue;
      for (const c of claimsOf(accused, t, i)) {
        const cs = s.claims[c.id];
        if (!cs?.broken && !cs?.caught) continue;
        const by = [...(c.breaks ?? []).flatMap((b) => b.by), ...(c.refutedBy ?? [])];
        if (!by.some((x) => answers.has(x))) continue;
        return { claimId: c.id, ...(cs.brokenBy ?? cs.caughtBy ? { itemId: cs.brokenBy ?? cs.caughtBy } : {}), ...(!cs.broken ? { caught: true as const } : {}) };
      }
    }
  }
  return undefined;
}

/** W41-E (P1 #8): the accused's reaction to the n-th wrong answer of a round (`round` -1 = the counter-move). */
export function missLineOf(def: CaseDefinition, round: number, n: number, locale: Locale): string {
  const own = round < 0 ? def.v2?.finale.counter?.miss : def.v2?.finale.rounds[round]?.miss;
  if (own?.length) return tx(own[Math.max(0, n) % own.length], locale);
  return sys(`finale_miss_${(Math.max(0, n) + Math.max(0, round)) % 3}` as SysKey, locale);
}

/**
 * W37-A (A2): the item answers another round of the confrontation, or the counter-move (`round` = the round being
 * answered; -1 while the counter is up): the accused reacts to that ("you are ahead of yourself") instead of repeating
 * the defence. Rotates per run. Undefined when the item answers nothing else.
 */
function misplacedLine(ctx: Ctx, itemId: string, round: number): string | undefined {
  const { v2, s } = need(ctx);
  const elsewhere = v2.finale.rounds.some((r, i) => i !== round && (r.accept.includes(itemId) || !!r.pair?.accept.includes(itemId)))
    || (round >= 0 && !!v2.finale.counter?.accept.includes(itemId));
  if (!elsewhere) return undefined;
  const f = s.finale!;
  const n = f.misplaced ?? 0;
  f.misplaced = n + 1;
  return sys(`finale_misplaced_${n % 3}` as SysKey, ctx.locale);
}

/** Move to the round at `finale.index`, or close the case when there is none. */
function nextRound(ctx: Ctx, text: string, outcome: string): V2Event {
  const { v2, s } = need(ctx);
  const f = s.finale!;
  const accused = suspectOf(ctx, f.accusedId);
  const next = v2.finale.rounds[f.index];
  if (!next) {
    const r = finish(ctx);
    const conf = r.outcome === 'confession' ? ` ${tx(v2.finale.confession.line, ctx.locale)}` : '';
    return { kind: 'finale_answer', ok: true, cost: 0, outcome, result: r, line: spoken(ctx, accused, `${text}${conf}`.trim(), r.outcome === 'confession' ? 'resigned' : 'hostile') };
  }
  return { kind: 'finale_answer', ok: true, cost: 0, outcome, line: spoken(ctx, accused, `${text} ${tx(next.defence, ctx.locale)}`.trim(), 'anxious') };
}

/** Close the case: outcome, stars, and a v1-compatible CaseResult for profiles and history. */
function finish(ctx: Ctx): NonNullable<V2Event['result']> {
  const { v2, s } = need(ctx);
  const f = s.finale!;
  const n = v2.finale.rounds.length;
  const won = f.rounds.filter((r) => r.result === 'won').length;
  const first = f.rounds.filter((r) => r.firstTry).length;
  const confirmed = Object.values(s.deductions).filter((d) => d.confirmed).length;
  const left = totalBudget(v2, s) - elapsedOf(v2, s);
  const needs = proofNeeds(v2);
  const wonKind = (k: string) => v2.finale.rounds.every((r, i) => r.kind !== k || f.rounds[i].result === 'won');
  f.outcome = !f.culprit ? 'wrongful' : won === n ? 'confession' : won >= Math.ceil(n * 0.6) ? 'charged' : 'weak';
  const sticks = f.outcome === 'confession' || f.outcome === 'charged';
  f.stars = {
    truth: f.culprit && wonKind('motive') && wonKind('means'),
    // wave 10: a charge the prosecutor threw out costs the Proof star; W37-A (A8): so does a rewound run
    // W41-E (P2 #4): and at most PROOF_SLIPS slips (wrong filings, wrong confrontation answers, dismissed presents)
    proof: f.culprit && first >= needs.firstTry && confirmed >= needs.deductions && !s.thrownOut?.length && !s.rewound
      && slipsOf(s) <= slipsAllowed(ctx.def),
    // wave 10 (gameplay review §6): the Clock star only for a charge that sticks — a quick guess earns nothing.
    // W41-E: the time to keep is rounded up to a quarter hour (clockStarNeed), the same number the deadline shows
    clock: f.culprit && sticks && left >= clockStarNeed(v2, s),
  };
  if (f.outcome === 'confession' && v2.finale.confession.statementId) hear(ctx.st, [v2.finale.confession.statementId], ctx.now);
  // W37-A (A7): the Reconstruction's tallies, kept for the career (the session summary has no case definition)
  const d = buildDebrief(ctx.def, ctx.st, ctx.now, 'en');
  const clues = (d.beats ?? []).flatMap((b) => b.clues);
  f.tally = {
    clues: { found: clues.filter((c) => c.found).length, total: clues.length },
    lies: { found: d.liesUncovered.length, total: d.liesUncovered.length + d.liesMissed.length },
  };
  // W37-A (A8): a close that sticks (or a run already rewound) can never be rewound: drop the morning copies
  if (sticks || s.rewound) delete s.checkpoints;
  f.status = 'done';
  f.closedAt = ctx.now;
  s.phase = 'closed';
  ctx.st.status = 'closed';
  ctx.st.closedAt = ctx.now;
  ctx.st.accusedBy = ctx.actorId;
  ctx.st.result = legacyResult(ctx);
  return resultView(ctx, ctx.locale);
}

/** The kind of crime a case is about (verdict wording). Wave 7: 'arson' too. */
export const crimeOf = (def: CaseDefinition): OffenceKind => def.meta.crime ?? 'murder';

/**
 * The two-valued `crime` older clients understand (shared CrimeKind): a wording family, 'theft' for a theft and
 * 'murder' for everything else (an arson has a victim, not a reporter). New clients read `offence`.
 */
export const legacyCrime = (o: OffenceKind): CrimeKind => (o === 'theft' ? 'theft' : 'murder');

/** "a, b and c" / "a, b ve c". */
function listJoin(items: string[], locale: Locale): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} ${locale === 'tr' ? 've' : locale === 'de' ? 'und' : 'and'} ${items[items.length - 1]}`;
}

/** The round kinds of a closed finale, in case order, split into held and not held (W26-F). */
export function roundSplit(ctx: Ctx): { held: FinaleRoundKind[]; lost: FinaleRoundKind[] } {
  const { v2, s } = need(ctx);
  const f = s.finale!;
  const held: FinaleRoundKind[] = [];
  const lost: FinaleRoundKind[] = [];
  for (const r of v2.finale.rounds) {
    if (held.includes(r.kind) || lost.includes(r.kind)) continue;
    const all = v2.finale.rounds.every((q, i) => q.kind !== r.kind || f.rounds[i]?.result === 'won');
    (all ? held : lost).push(r.kind);
  }
  return { held, lost };
}

/** The verdict's one-line explanation, worded for the crime (a thief is not a killer, an arsonist neither). */
export function verdictDetail(
  def: CaseDefinition, outcome: 'confession' | 'charged' | 'weak' | 'wrongful', locale: Locale,
  split?: { held: FinaleRoundKind[]; lost: FinaleRoundKind[] },
): string {
  // W26-F (PLAYTEST_V13): a charge with lost rounds says truthfully which held and which did not
  if (outcome === 'charged' && split && split.lost.length && split.held.length) {
    const name = (k: FinaleRoundKind) => sys(`round_kind_${k}` as SysKey, locale);
    const held = listJoin(split.held.map(name), locale);
    const lost = listJoin(split.lost.map(name), locale);
    const line = sys(split.lost.length === 1 ? 'verdict_detail_charged_split_1' : 'verdict_detail_charged_split_n', locale, held, lost);
    return line.charAt(0).toLocaleUpperCase(locale === 'tr' ? 'tr-TR' : locale === 'de' ? 'de-DE' : 'en-US') + line.slice(1);
  }
  const crime = crimeOf(def);
  const key = `verdict_detail_${outcome}_${crime}` as SysKey;
  return sys(key in SYS_KEYS ? key : (`verdict_detail_${outcome}` as SysKey), locale);
}

export function resultView(ctx: Ctx, locale: Locale): NonNullable<V2Event['result']> {
  const { v2, s } = need(ctx);
  const f = s.finale!;
  const n = v2.finale.rounds.length;
  const o = f.outcome!;
  const stars = f.stars!;
  const crime = crimeOf(ctx.def);
  return {
    outcome: o,
    title: sys(`verdict_${o}` as SysKey, locale),
    detail: verdictDetail(ctx.def, o, locale, roundSplit(ctx)),
    crime: legacyCrime(crime),
    offence: crime,
    proofNeeds: proofNeeds(v2),
    accusedId: f.accusedId,
    culpritCorrect: f.culprit,
    stars,
    starCount: Number(stars.truth) + Number(stars.proof) + Number(stars.clock),
    roundsWon: f.rounds.filter((r) => r.result === 'won').length,
    roundsTotal: n,
    firstTry: f.rounds.filter((r) => r.firstTry).length,
    deductionsConfirmed: Object.values(s.deductions).filter((d) => d.confirmed).length,
    deductionsTotal: v2.deductions.length,
    minutesLeft: totalBudget(v2, s) - elapsedOf(v2, s),
    debrief: buildDebrief(ctx.def, ctx.st, f.closedAt ?? ctx.now, locale),
    ...(rewindAvailable(ctx.st) ? { rewind: rewindAvailable(ctx.st)! } : {}),
    // W37-QA: say why the Proof star is off when the numbers alone would have earned it
    ...(s.rewound ? { rewound: true as const } : {}),
    // W41-E (P2 #4): the slips this run made and how many the Proof star allows
    slips: { count: slipsOf(s), allowed: slipsAllowed(ctx.def) },
    // W41-E (P2 #4, P1 #22): a promotion this close brings is stamped only on a case of two stars or more
    stampPromotion: Number(stars.truth) + Number(stars.proof) + Number(stars.clock) >= 2,
  };
}

// ───────────────────────────────────────────── rewind (W37-A, A8)

/**
 * A weak or wrongful close can be rewound once per run (solo only) to the start of the last day played: the file is
 * reopened as it stood that morning (last night's fork still to answer), and the run can no longer earn the Proof star.
 */
export function rewindAvailable(st: SessionState): { day: number } | undefined {
  const s = st.v2;
  const f = s?.finale;
  if (!s || s.phase !== 'closed' || !f || (f.outcome !== 'weak' && f.outcome !== 'wrongful')) return undefined;
  if (s.rewound || st.mode === 'coop' || s.team) return undefined;
  const cp = s.checkpoints?.at(-1);
  return cp ? { day: cp.day } : undefined;
}

export function rewind(ctx: Ctx): V2Event {
  const { s } = need(ctx);
  assertHost(ctx);
  const at = rewindAvailable(ctx.st);
  if (!at) fail(ctx, 'no_rewind', 'conflict', 'phase');
  const f = s.finale!;
  const prior: PriorClose = {
    outcome: f.outcome!, stars: { ...f.stars! }, closedAt: f.closedAt,
    ...(ctx.st.result ? { result: structuredClone(ctx.st.result) } : {}),
    ...((() => { const c = careerFacts(ctx.st); return c ? { career: c } : {}; })()),
  };
  const cp = structuredClone(s.checkpoints!.at(-1)!);
  const next = cp.v2 as V2State;
  // what the player has seen and how they play stay as they are; the sequence never goes back (new marks keep working)
  next.seq = Math.max(next.seq, s.seq) + 1;
  next.seen = { ...s.seen };
  if (s.assist) next.assist = { ...s.assist };
  if (s.assistRun) next.assistRun = { ...s.assistRun };
  next.checkpoints = s.checkpoints!.filter((c) => c.day <= cp.day);
  next.rewound = { day: cp.day, prior };
  const t = cp.truth;
  Object.assign(ctx.st, {
    evidence: t.evidence, hotspots: t.hotspots, analyses: t.analyses, statements: t.statements, contradictions: t.contradictions,
    failedContradictionTests: t.failedContradictionTests, testedPairs: t.testedPairs, hintsUsed: t.hintsUsed,
    suspects: t.suspects as SessionState['suspects'],
  });
  ctx.st.v2 = next;
  ctx.st.status = 'active';
  delete ctx.st.closedAt;
  delete ctx.st.result;
  delete ctx.st.accusedBy;
  return { kind: 'rewind', ok: true, cost: 0, outcome: String(cp.day), message: sys('rewound', ctx.locale) };
}

function legacyResult(ctx: Ctx): CaseResult {
  const { v2, s } = need(ctx);
  const f = s.finale!;
  const n = v2.finale.rounds.length;
  const won = f.rounds.filter((r) => r.result === 'won').length;
  const confirmed = Object.values(s.deductions).filter((d) => d.confirmed).length;
  const total = Math.max(1, v2.deductions.length);
  const score = f.culprit ? Math.round(40 + (40 * won) / Math.max(1, n) + (20 * confirmed) / total) : 0;
  return {
    score,
    rating: sys(`verdict_${f.outcome!}` as SysKey, 'en'),
    ratingDetail: verdictDetail(ctx.def, f.outcome!, 'en', roundSplit(ctx)),
    culpritCorrect: f.culprit,
    lines: v2.finale.rounds.map((r, i) => ({
      key: r.id, label: r.kind, max: Math.round(40 / Math.max(1, n)),
      points: f.rounds[i]?.result === 'won' ? Math.round(40 / Math.max(1, n)) : 0,
      verdict: f.rounds[i]?.result === 'won' ? 'correct' : 'wrong',
      feedback: tx(f.rounds[i]?.result === 'won' ? r.win : r.lose, 'en'),
    })),
    penalties: ctx.st.hintsUsed.length ? [{ label: `Hints used (${ctx.st.hintsUsed.length})`, points: 0 }] : [],
    debrief: buildDebrief(ctx.def, ctx.st, ctx.now, 'en'),
  };
}

export { nameOf };

/** Co-op: drop the actor's intent once it is done (arrived, questioning, result collected). */
function clearIntent(ctx: Ctx, kind: 'go' | 'interview' | 'lab', target: string) {
  const t = ctx.st.v2?.team;
  if (!t || !ctx.actorId) return;
  const it = t.intents[ctx.actorId];
  if (it && it.kind === kind && it.target === target) delete t.intents[ctx.actorId];
}
