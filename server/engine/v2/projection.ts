// SERVER-ONLY. Truth + v2 session state → InvestigationView, in one language.
// Never included: accepted fills, blank solutions, finale answers, break/press tables, hidden zones,
// undiscovered facts or details, killer identity, timeline order.
import type {
  ChipView, ClaimView, DayReportView, DeductionDraftView, DeductionView, EvidenceV2View, FactView, FinaleView, InterviewLineView, InvestigationView,
  LabOptionView, NightForkView, PlaceView, SceneView, Segment, SuspectV2View, TeammateMark, TeamView, ZoneView,
} from '../../../shared/api.ts';
import type { AvailabilityWindow, CaseDefinition, Locale, Text, ZoneDef } from '../types.ts';
import type { SessionState } from '../state.ts';
import { meets } from '../state.ts';
import { composureOf } from '../interrogation.ts';
import { briefingView, hintAvailable, nameOf, planView, roomView } from '../projection.ts';
import { parseMarkup, stripMarkup, sys, tx, txs, type SysKey } from '../i18n.ts';
import {
  absNow, calendarLeft, claimsOf, clockLabel, clockStarNeed, slipsAllowed, slipsOf, costsOf, deductionVisible, elapsedOf, gameTime, hm, indexOf, locationOpen, patienceOf,
  proofNeeds, remainingToday, totalBudget, zoneListed, assistOf, type LogEntry, type V2State,
} from './state.ts';
import { asPlayer, isDone, leftFor, membersOf, notesOf, privateLocation, teamOf } from './coop.ts';
import {
  caughtText, chargeOpen, crimeOf, deflectText, detailToken, dismissText, missLineOf, onRecordOf, RECORD_PREFIX, knownTimes, labMinutes, labStatus, LATE_WRONG_LIMIT, legacyCrime, missCost, nudgeText, overnightNight, owns, piecesNeeded, pressState, resistText, resultView, resumesFree,
  suspectAvailableNow, topicAvailable, WAIT_MAX, WAIT_MIN, waitMinutes, type Ctx,
} from './actions.ts';
import { claimSpans } from './anchors.ts';

export function projectV2(
  def: CaseDefinition,
  st: SessionState,
  sessionId: string,
  viewerId: string = st.hostId,
  online: string[] = [],
  locale: Locale = 'en',
): InvestigationView {
  // co-op: the viewer sees the case from their own clock and place (wave 5)
  return asPlayer(def, st, st.mode === 'coop' ? viewerId : undefined, () => project(def, st, sessionId, viewerId, online, locale));
}

function project(def: CaseDefinition, st: SessionState, sessionId: string, viewerId: string, online: string[], locale: Locale): InvestigationView {
  const v2 = def.v2!;
  const s = st.v2!;
  const L = (t: Text | undefined) => tx(t, locale);
  const ctx: Ctx = { def, st, now: 0, locale, actorId: viewerId };
  const team = teamOf(def, st);
  const notes = notesOf(st, viewerId);
  const others = team ? membersOf(st).filter((id) => id !== viewerId && team.clocks[id]) : [];
  // a member who never chose a name is stored as 'Investigator' (service.ts); show it in the viewer's language
  const shown = (name: string) => (name === 'Investigator' ? sys('default_investigator', locale) : name);
  const nameOfMember = (id: string) => (st.players[id] ? shown(st.players[id]!.name) : sys('former_member', locale));
  const who = (id: string) => ({ id, name: nameOfMember(id), you: id === viewerId });
  const isOnline = (id: string) => id === viewerId || online.includes(id);
  const req = (r: Parameters<typeof meets>[0]) => meets(r, st);
  const seen = s.seen[viewerId] ?? 0;
  const costs = costsOf(v2);
  const at = (day: number, minute: number) => ({ day, minute, label: clockLabel(hm(v2.clock.dayStart) + minute) });
  const abs = absNow(v2, s);
  // wave 10: Detective play points at nothing (no rings, counts, labels, marks)
  const assist = assistOf(s, viewerId);
  const detective = assist === 'detective';

  // ── clock
  const remaining = remainingToday(v2, s);
  const cheapest = Math.min(costs.press, costs.present, costs.closeUp, costs.travel, costs.freeQuestion, costs.startInterview, costs.tool);
  const dayEndMin = hm(v2.clock.dayStart) + v2.clock.minutesPerDay;

  // ── the Clock star, made legible: "go to the prosecutor by day D, HH:MM"
  const clockStarView = () => {
    const share = v2.finale.stars?.clockRemaining ?? 0.25;
    // W41-E: rounded up to a quarter hour, so the deadline reads 13:00, not 13:07 (the same number `finish` uses)
    const need = clockStarNeed(v2, s);
    const latest = totalBudget(v2, s) - need; // the latest elapsed minute that still earns the star
    // co-op: elapsed is counted in one investigator's budget per day
    const perDay = team ? team.budget : v2.clock.minutesPerDay;
    const day = Math.min(v2.clock.days, Math.floor(latest / perDay) + 1);
    const minute = latest - (day - 1) * perDay;
    const decided = s.finale ? s.finale.stars?.clock : undefined;
    return {
      minutesLeftNeeded: need, share, by: at(day, minute), ...(team ? { work: minute } : {}),
      state: decided !== undefined ? (decided ? 'won' as const : 'lost' as const) : elapsedOf(v2, s) <= latest ? 'open' as const : 'lost' as const,
    };
  };

  // ── map & scenes
  const places: PlaceView[] = def.locations
    .filter((l) => locationOpen(def, s, req, l.id))
    .map((l) => {
      const scene = v2.scenes.find((sc) => sc.locationId === l.id);
      return {
        id: l.id, name: L(l.name), summary: L(l.summary), here: s.location === l.id,
        travelCost: s.location === l.id ? 0 : l.v2?.travel ?? costs.travel,
        hasScene: !!scene,
        zonesLeft: scene && !detective ? scene.zones.filter((z) => (z.reveal ?? 'visible') === 'visible' && zoneListed(s, req, z) && !s.zones.includes(z.id)).length : 0,
        ...(team ? {
          team: others.flatMap((id): TeammateMark[] => {
            const it = team.intents[id];
            if (team.clocks[id].location === l.id) return [{ id, name: nameOfMember(id), status: 'here' }];
            if (it?.kind === 'go' && it.target === l.id) return [{ id, name: nameOfMember(id), status: 'heading' }];
            return [];
          }),
          ...(privateLocation(def, l.id) && membersOf(st).length >= 2 ? { private: true } : {}),
        } : {}),
      };
    });

  const scenes: SceneView[] = v2.scenes
    .filter((sc) => locationOpen(def, s, req, sc.locationId))
    .map((sc) => {
      const loc = def.locations.find((l) => l.id === sc.locationId)!;
      const zones: ZoneView[] = sc.zones.filter((z) => zoneListed(s, req, z)).map((z) => {
        const inspected = s.zones.includes(z.id);
        return {
          id: z.id, label: L(z.label), shape: z.shape, reveal: z.reveal ?? 'visible', inspected,
          closeUp: inspected ? {
            text: L(z.closeUp.text), art: z.closeUp.art,
            // W17: the documents this spot put in the notebook, so the close-up can show them to read in place
            ...(zoneDocs(def, z).length ? { documents: zoneDocs(def, z) } : {}),
            // wave 10 (M1): found details by id; unfound ones only in Guided play, under an opaque token (for the ring)
            details: z.details.flatMap((d) => {
              const found = s.details.includes(`${z.id}/${d.id}`);
              if (!found && detective) return [];
              return [{
                id: found ? d.id : detailToken(st, z.id, d.id), x: d.x, y: d.y, r: d.r ?? 0.08, tool: d.tool, found,
                ...(found ? { label: L(d.label), text: d.text === undefined ? undefined : L(d.text), newFacts: d.facts ?? [], newEvidence: d.evidence ?? [] } : {}),
              }];
            }),
          } : undefined,
        };
      });
      return { locationId: sc.locationId, name: L(loc.name), art: sc.art, plan: planView(loc.plan, locale), zones, probeTools: ['uv', 'dust'] as ('uv' | 'dust')[] };
    });

  // ── notebook
  const factLabel = (src: V2State['facts'][string]['src']): string => {
    switch (src.type) {
      case 'document': return L(def.evidence.find((e) => e.id === src.ref)?.name);
      case 'scene': return L(indexOf(def).zones.get(String(src.ref).split('/')[0])?.zone.label);
      case 'claim':
      case 'press': return indexOf(def).claims.get(src.ref ?? '')?.suspect.name ?? '';
      case 'lab': return L(def.analyses.find((a) => a.id === src.ref)?.name);
      case 'deduction': return L(indexOf(def).deductions.get(src.ref ?? '')?.title);
      case 'night': return L(v2.nightEvents?.find((e) => e.id === src.ref)?.title);
      default: return L(def.briefing.issuedBy);
    }
  };
  // co-op: your private notes are in your notebook, marked; the team does not see them
  const facts: FactView[] = [
    ...Object.entries(s.facts).map(([id, f]) => [id, f, false] as const),
    ...Object.entries(notes?.facts ?? {}).filter(([id]) => !(id in s.facts)).map(([id, f]) => [id, f, true] as const),
  ]
    .sort((a, b) => a[1].seq - b[1].seq)
    .map(([id, f, priv]) => {
      const d = v2.facts.find((x) => x.id === id)!;
      return {
        id, text: L(d.text), time: d.time, about: d.about ?? [], ...(d.world ? { world: true as const } : {}), source: { type: f.src.type, ref: f.src.ref, label: factLabel(f.src) }, found: at(f.day, f.minute), isNew: f.seq > seen,
        ...(priv ? { private: true } : {}),
      };
    });

  const analysesOf = (evidenceId: string): LabOptionView[] => def.analyses.filter((a) => a.evidenceId === evidenceId).flatMap((a) => {
    const status = labStatus(ctx, a.id);
    // wave 9 (PLAYTEST_V5 §5.5): a job only a night fork could start, once that night is behind you, is no longer a lead
    if (status === 'locked' && forkRoadClosed(def, s, a.id)) return [];
    const job = s.lab.find((j) => j.analysisId === a.id);
    return [{
      id: a.id, name: L(a.name), discipline: a.discipline, minutes: labMinutes(a), status,
      lockedReason: status !== 'locked' ? undefined
        : overnightNight(def, st, a.id) ? (a.v2?.overnightReason ? L(a.v2.overnightReason) : sys('lab_overnight', locale))
        : a.lockedReason ? L(a.lockedReason) : undefined,
      readyAt: job ? gameTime(v2, job.readyAt) : undefined,
      ...(status === 'done' ? { result: txs(a.result, locale), conclusion: L(a.conclusion) } : {}),
    }];
  });

  /**
   * Wave 10 (M1 + Detective play): plain text — and every phrase the player is not shown as marked (unmarked phrases;
   * in Detective play every uncollected one) — carries only the line's key "<i>": any line can be tapped and the key
   * says nothing about where a finding sits. Guided play keeps "<i>.<n>" on underlined phrases; collected phrases show
   * as collected in both. Neighbouring plain runs are merged so the segmentation itself gives nothing away.
   */
  const segmentsOf = (_evidenceId: string, line: Text, i: number): Segment[] => {
    const out: Segment[] = [];
    for (const seg of parseMarkup(L(line))) {
      const collected = !!seg.factId && (seg.factId in s.facts || !!notes?.facts[seg.factId]);
      if (seg.factId && collected) { out.push({ text: seg.text, key: `${i}.${seg.n}`, mark: 'underline', collected: true, factId: seg.factId }); continue; }
      if (seg.factId && !seg.subtle && !detective) { out.push({ text: seg.text, key: `${i}.${seg.n}`, mark: 'underline', collected: false }); continue; }
      const prev = out[out.length - 1];
      if (prev && prev.key === `${i}` && !prev.collected) prev.text += seg.text;
      else out.push({ text: seg.text, key: `${i}`, mark: 'plain' });
    }
    return out;
  };

  const privEvidence = Object.keys(notes?.evidence ?? {}).filter((id) => !(id in st.evidence));
  const evidence: EvidenceV2View[] = [...Object.keys(st.evidence).sort((a, b) => st.evidence[a] - st.evidence[b]), ...privEvidence]
    .map((id) => {
      const e = def.evidence.find((x) => x.id === id)!;
      const priv = !(id in st.evidence);
      const f = (priv ? notes!.evidence[id] : s.evidenceFound[id]) ?? { day: 1, minute: 0, seq: 0 };
      return {
        ...(priv ? { private: true } : {}),
        id, code: e.code, name: L(e.name), kind: e.kind, description: stripMarkup(L(e.description)),
        body: e.body?.map((line, i) => segmentsOf(id, line, i)),
        foundAt: L(e.foundAt), reliability: e.reliability,
        locationName: e.locationId ? L(def.locations.find((l) => l.id === e.locationId)?.name) : undefined,
        // W22: the id too, so the case board can pin it under its place
        ...(e.locationId ? { locationId: e.locationId } : {}),
        relatedPeople: e.relatedPeople.map((p) => ({ id: p, name: nameOf(def, p) })),
        found: at(f.day, f.minute), isNew: f.seq > seen, analyses: analysesOf(id),
      };
    });

  // ── lab
  const jobs = s.lab.map((j) => {
    const a = def.analyses.find((x) => x.id === j.analysisId)!;
    return {
      analysisId: a.id, evidenceId: a.evidenceId, name: L(a.name),
      status: j.collected ? 'collected' as const : j.readyAt <= abs ? 'ready' as const : 'running' as const,
      submitted: gameTime(v2, j.submittedAt), readyAt: gameTime(v2, j.readyAt), minutesLeft: Math.max(0, j.readyAt - abs),
    };
  });

  // ── suspects
  const lineText = (e: LogEntry): string => {
    const sus = def.suspects.find((x) => x.id === e.suspectId)!;
    const ref = e.ref;
    if (e.from === 'player') {
      if (e.action === 'ask') return e.text ?? '';
      if (e.action === 'topic') return L(sus.topics.find((t) => t.id === e.topicId)?.label);
      if (e.action === 'press' || e.action === 'present') return L(indexOf(def).claims.get(e.claimId ?? '')?.claim.text);
      return '';
    }
    switch (ref.k) {
      case 'opening': return L(sus.opening);
      case 'tier': return L(sus.topics.find((t) => t.id === ref.topic)?.tiers[ref.tier]?.line);
      case 'repeat': {
        const t = sus.topics.find((x) => x.id === ref.topic)?.tiers[ref.tier];
        return t?.variants?.length ? L(t.variants[ref.n % t.variants.length]) : L(t?.line);
      }
      case 'press': return L(indexOf(def).claims.get(ref.claim)?.claim.press?.line);
      case 'resist': return resistText(def, sus, ref, locale);
      case 'caught': return caughtText(def, sus, ref, locale);
      case 'dismiss': return dismissText(sus, ref, locale);
      case 'deflect': return deflectText(sus, ref, locale);
      case 'agrees': { const a = sus.v2?.agrees ?? []; return a.length ? L(a[ref.n % a.length]) : ''; }
      case 'sys': return sys(ref.key, locale);
      case 'slip': return L(indexOf(def).claims.get(ref.claim)?.claim.slip?.line);
      case 'openingIf': return L(sus.v2?.openingIf?.[ref.i]?.line);
      default: return '';
    }
  };
  const emotionOf = (e: LogEntry) => {
    if (e.ref.k === 'tier') {
      const r = e.ref;
      return def.suspects.find((x) => x.id === e.suspectId)?.topics.find((t) => t.id === r.topic)?.tiers[r.tier]?.emotion;
    }
    if (e.ref.k === 'dismiss') return e.ref.pool === 'grave' ? 'guarded' as const : 'irritated' as const;
    if (e.ref.k === 'deflect' && e.ref.tone === 'firm') return 'irritated' as const;
    return undefined;
  };

  const suspects: SuspectV2View[] = def.suspects.map((sus) => {
    const ss = st.suspects[sus.id];
    const iv = s.interviews[sus.id];
    const topics = sus.topics
      .filter((t) => (ss.tiers[t.id] ?? -1) >= 0 || topicAvailable(ctx, sus, t))
      .map((t) => {
        const tier = ss.tiers[t.id] ?? -1;
        const claims: ClaimView[] = [];
        for (let i = 0; i <= tier; i++) {
          for (const c of claimsOf(sus, t, i)) {
            const cs = s.claims[c.id] ?? {};
            const status = cs.broken ? 'broken' : i === tier ? 'active' : 'superseded';
            const real = status === 'active' ? pressState(ctx, sus.id, c.id) : cs.pressed ? 'done' : 'none';
            // wave 10, Detective play: what a press would do is not said beforehand (refusals stay free)
            const press = detective && status === 'active' && real !== 'done' ? 'unknown' as const : real;
            claims.push({
              id: c.id, text: L(c.text), status, pressed: !!cs.pressed,
              canPress: status === 'active' && (press === 'yes' || press === 'free' || press === 'unknown'),
              press, pressCost: press === 'yes' || press === 'unknown' ? costs.press : 0,
              ...(cs.caught && status !== 'broken' ? { caught: true } : {}),
            });
          }
        }
        return { id: t.id, label: L(t.label), state: tier >= 0 ? 'open' as const : 'available' as const, tier, claims };
      });
    const windows = v2.clock.availability?.[sus.id];
    const log: InterviewLineView[] = s.log.filter((e) => e.suspectId === sus.id).map((e) => {
      const text = lineText(e);
      const r = e.ref;
      // an answer carries its claims as spans inside the spoken words (claims that match no words come as `loose`)
      const spans = r.k === 'tier' ? claimSpans(def, sus, r.topic, r.tier, text, locale) : undefined;
      return {
        seq: e.seq, at: at(e.day, e.minute), from: e.from, text, emotion: emotionOf(e),
        action: e.action, claimId: e.claimId, itemId: e.itemId, outcome: e.outcome,
        authorName: e.actorId ? st.players[e.actorId]?.name : undefined,
        ...(spans ? { claims: spans.spans, looseClaims: spans.loose } : {}),
      };
    });
    return {
      id: sus.id, name: sus.name, age: sus.age, occupation: L(sus.occupation), relationship: L(sus.relationship),
      publicProfile: L(sus.publicProfile), initials: sus.initials, portraitTone: sus.portraitTone, composure: composureOf(ss),
      pressure: Math.round(Math.max(0, Math.min(100, ss.stress))),
      availableNow: s.phase === 'investigating' && suspectAvailableNow(v2, s, sus.id) && iv.refusedDay !== s.day,
      availability: (windows ?? Array.from({ length: v2.clock.days }, (_, i): AvailabilityWindow => ({ day: i + 1 }))).map((w) => ({
        day: w.day, from: clockLabel(hm(v2.clock.dayStart) + (w.from ?? 0)), to: clockLabel(hm(v2.clock.dayStart) + (w.to ?? v2.clock.minutesPerDay)),
        note: w.note === undefined ? undefined : L(w.note),
      })),
      interview: {
        open: iv.open,
        patience: iv.patienceDay === s.day ? iv.patience : patienceOf(sus),
        maxPatience: patienceOf(sus),
        refusedToday: iv.refusedDay === s.day,
        ...(resumesFree(v2, s, iv, viewerId) ? { resumeFree: true } : {}),
        ...(iv.gentleDay === s.day ? { gentleUsed: true } : {}),
        ...(team && iv.open && iv.by && iv.by in st.players ? { heldBy: who(iv.by) } : {}),
      },
      ...(team ? {
        team: others.flatMap((id): TeammateMark[] => {
          if (iv.open && iv.by === id) return [{ id, name: nameOfMember(id), status: 'questioning' }];
          const it = team.intents[id];
          return it?.kind === 'interview' && it.target === sus.id ? [{ id, name: nameOfMember(id), status: 'heading' }] : [];
        }),
      } : {}),
      topics,
      log,
    };
  });

  // ── co-op labels: what a chip value is called (fact text, evidence name, person, place, option, time)
  const itemLabel = (id: string): string => {
    const f = v2.facts.find((x) => x.id === id);
    if (f) return L(f.text);
    const e = def.evidence.find((x) => x.id === id);
    if (e) return `${e.code} ${L(e.name)}`;
    const d = indexOf(def).deductions.get(id);
    if (d) return L(s.deductions[id]?.confirmed ? d.conclusion : d.title);
    const p = [...def.suspects, ...def.people].find((x) => x.id === id);
    if (p) return p.name;
    const l = def.locations.find((x) => x.id === id);
    if (l) return L(l.name);
    return id;
  };
  const valueLabel = (deductionId: string, blankId: string, value: string): string => {
    const d = indexOf(def).deductions.get(deductionId);
    if (d?.kind === 'timeline') return L(d.cards?.find((c) => c.id === value)?.text) || value;
    const b = d?.blanks?.find((x) => x.id === blankId);
    if (b?.type === 'choice') return L(b.options?.find((o) => o.id === value)?.text) || value;
    if (b?.type === 'time') return value;
    return itemLabel(value);
  };
  const draftView = (deductionId: string): DeductionDraftView => {
    const dr = team!.drafts[deductionId];
    return {
      fills: Object.entries(dr.fills).map(([blankId, value]) => ({ blankId, value, label: valueLabel(deductionId, blankId, value) })),
      order: dr.order, outlier: dr.outlier, by: who(dr.by),
      suggestions: dr.suggestions.map((x) => ({ by: who(x.by), blankId: x.blank, value: x.value, label: valueLabel(deductionId, x.blank, x.value) })),
    };
  };

  // ── deductions
  // wave 7: can every fact / evidence / time blank be filled from the shared notebook? (persons, places and choices
  // always can.) Only a yes/no reaches the view — never which blank or which item.
  const times = new Set(knownTimes(def, s));
  const fillable = (d: (typeof v2.deductions)[number]) => (d.blanks ?? []).every((b) =>
    b.type === 'fact' ? b.accept.some((a) => a in s.facts)
      : b.type === 'evidence' ? b.accept.some((a) => a in st.evidence)
        : b.type === 'time' ? b.accept.some((a) => times.has(a))
          : true);
  const deductions: DeductionView[] = v2.deductions
    .filter((d) => deductionVisible(s, (r) => meets(r, st), d) || s.deductions[d.id]?.confirmed)
    .map((d) => {
      const rec = s.deductions[d.id];
      const confirmed = !!rec?.confirmed;
      const firstSeen = s.reports.length === 0 || !s.dayStart.visibleDeductions.includes(d.id);
      return {
        id: d.id, kind: d.kind, title: L(d.title), prompt: L(d.prompt), status: confirmed ? 'confirmed' : 'open',
        attempts: rec?.attempts ?? 0,
        blanks: d.blanks?.map((b) => ({
          id: b.id, type: b.type, label: b.label === undefined ? undefined : L(b.label),
          options: b.options?.map((o) => ({ id: o.id, text: L(o.text) })),
          filled: confirmed ? rec?.fills?.[b.id] : undefined,
        })),
        // open: a stable shuffle keyed by case + card id (ids like k1…k6 would give the answer away);
        // confirmed: the order the player proved
        cards: d.cards ? cardOrder(def.id, d.cards, confirmed ? rec?.order : undefined, d.order ?? []).map((c) => ({ id: c.id, text: L(c.text), time: c.time })) : undefined,
        hasOutlier: d.kind === 'timeline' ? d.outlier !== undefined : undefined,
        setAside: confirmed && d.kind === 'timeline' ? d.outlier : undefined,
        confirmText: confirmed ? L(d.confirmText) : undefined,
        conclusion: confirmed ? L(d.conclusion) : undefined,
        isNew: !confirmed && !rec && firstSeen,
        nudge: !confirmed && rec?.nudge ? nudgeText(d, rec.nudge, locale) : undefined,
        // wave 7 (PLAYTEST_V4 §7.6): an open card the notebook cannot complete yet says so, instead of inviting guesses
        notYet: !confirmed && !fillable(d) ? (d.notYet ? L(d.notYet) : sys('deduction_not_yet', locale)) : undefined,
        triesLeft: confirmed ? undefined
          : s.phase === 'awaiting_finale' ? Math.max(0, LATE_WRONG_LIMIT - (rec?.late ?? 0))
            // wave 6: less time left today than a miss costs → misses are capped per question until tomorrow
            : s.phase === 'investigating' && remainingToday(v2, s) < missCost(v2, rec) ? Math.max(0, LATE_WRONG_LIMIT - (rec?.short ?? 0))
              : undefined,
        // W37-A (A5): how many blanks of the last wrong filing held, and what the next miss would cost
        ...(!confirmed && rec?.holds ? { holds: { ...rec.holds } } : {}),
        ...(!confirmed ? { nextMissCost: s.phase === 'investigating' ? (s.sim ? missCost(v2, rec) : Math.min(missCost(v2, rec), remainingToday(v2, s))) : 0 } : {}),
        ...(team && !confirmed && team.drafts[d.id] ? { draft: draftView(d.id) } : {}),
      };
    });

  // ── people on the cast list: everyone, except those kept back until the notebook names them (wave 9)
  const named = new Set<string>([
    ...facts.flatMap((f) => f.about),
    ...evidence.flatMap((e) => e.relatedPeople.map((p) => p.id)),
  ]);
  const cast = def.people.filter((p) => !p.hiddenUntilMet || named.has(p.id));

  // ── chips
  const chips: InvestigationView['chips'] = {
    facts: facts.filter((f) => !f.private).map((f): ChipView => ({ type: 'fact', id: f.id, label: f.text })),
    evidence: evidence.filter((e) => !e.private).map((e): ChipView => ({ type: 'evidence', id: e.id, label: `${e.code} ${e.name}` })),
    people: [...def.suspects.map((x) => ({ type: 'person' as const, id: x.id, label: x.name })), ...cast.map((p) => ({ type: 'person' as const, id: p.id, label: p.name }))],
    times: knownTimes(def, s).map((t) => ({ type: 'time' as const, id: t, label: t })),
    places: places.map((p) => ({ type: 'place' as const, id: p.id, label: p.name })),
    // wave 10 (gameplay review §2e): a confirmed deduction is shown by its conclusion, not its title (titles echo the
    // finale's rounds); it can be presented in interviews and at the confrontation. Wave 12 (PLAYTEST_V6): the short
    // authored `conclusion`, not the stamp's narration (`confirmText`)
    deductions: deductions.filter((d) => d.status === 'confirmed').map((d) => ({ type: 'fact' as const, id: d.id, label: d.conclusion || d.title })),
  };

  // ── night forks (wave 4)
  const forkView = (r: V2State['reports'][number], pending: boolean): NightForkView | undefined => {
    const ev = r.fork ? v2.nightEvents?.find((e) => e.id === r.fork!.id) : undefined;
    if (!ev?.choice || !r.fork) return undefined;
    return {
      id: ev.id, title: L(ev.title), text: L(ev.text), prompt: L(ev.choice.prompt),
      options: ev.choice.options.map((o) => {
        const a = o.lab ? def.analyses.find((x) => x.id === o.lab) : undefined;
        // W41-E (P2 #7, #13): where the morning starts with this option, and what is left for the Clock star from there
        const m = Math.max(0, Math.min(o.minutes ?? 0, s.sim ? (o.minutes ?? 0) : remaining));
        const latest = totalBudget(v2, s) - clockStarNeed(v2, s);
        return {
          id: o.id, label: L(o.label), text: L(o.text), minutes: o.minutes ?? 0,
          ...(o.yields !== undefined ? { yields: L(o.yields) } : {}),
          lab: a ? { analysisId: a.id, name: L(a.name), minutes: labMinutes(a) } : undefined,
          ...(pending ? {
            morning: {
              startsAt: clockLabel(hm(v2.clock.dayStart) + s.minute + m),
              ...(!s.finale ? { clockStarLeft: Math.max(0, latest - (elapsedOf(v2, s) + m)) } : {}),
            },
          } : {}),
        };
      }),
      defaultOption: ev.choice.options[0].id, chosen: r.fork.chosen, pending,
      newFacts: r.fork.facts, newEvidence: r.fork.evidence,
    };
  };

  // ── day reports
  const reports: DayReportView[] = s.reports.map((r, i) => {
    const night = r.night ? v2.nightEvents?.find((e) => e.id === r.night!.id) : undefined;
    return {
      day: r.day,
      facts: r.facts.map((id) => ({ id, text: L(v2.facts.find((f) => f.id === id)?.text) })),
      evidence: r.evidence.map((id) => ({ id, name: L(def.evidence.find((e) => e.id === id)?.name) })),
      deductionsConfirmed: r.deductionsConfirmed.map((id) => ({ id, title: L(indexOf(def).deductions.get(id)?.title) })),
      // a question that opened and was confirmed the same day is reported once, as confirmed (PLAYTEST_V5 §5.7)
      deductionsOpened: r.deductionsOpened.filter((id) => !r.deductionsConfirmed.includes(id))
        .map((id) => ({ id, title: L(indexOf(def).deductions.get(id)?.title) })),
      labsReady: r.labsReady.map((id) => ({ analysisId: id, name: L(def.analyses.find((a) => a.id === id)?.name) })),
      labsRunning: r.labsRunning.map((id) => {
        const job = s.lab.find((j) => j.analysisId === id)!;
        return { analysisId: id, name: L(def.analyses.find((a) => a.id === id)?.name), readyAt: gameTime(v2, job.readyAt) };
      }),
      unusedMinutes: r.unusedMinutes,
      night: night && r.night ? { id: r.night.id, title: L(night.title), text: L(night.text), newFacts: r.night.facts, newEvidence: r.night.evidence } : undefined,
      fork: forkView(r, s.pendingFork === i && !r.fork?.chosen),
    };
  });
  const pendingFork = s.phase === 'investigating' && s.pendingFork !== undefined ? reports[s.pendingFork]?.fork : undefined;
  const needs = proofNeeds(v2);

  // ── finale
  /**
   * The suggested shelf of round `ri` (earned help: it appears once a deduction linked to the round is confirmed).
   * Wave 10 (gameplay review §2): the right piece — one per set a two-piece round still needs — stands among pieces of
   * the SAME KIND that are wrong for a reason: the round's authored `decoys` first, then held items of that kind about
   * the accused, then others of that kind (answers to other rounds among them). The order is fixed per session and
   * round by a hash, so its place says nothing, and deductions are labelled by their conclusion, not their title.
   */
  const confirmedDed = (id: string) => !!s.deductions[id]?.confirmed;
  const heldShared = (id: string) => owns(ctx, id, true) && !notes?.facts[id] && !notes?.evidence[id];
  const shortlist = (ri: number): string[] => {
    const r = v2.finale.rounds[ri];
    const rs = s.finale!.rounds[ri];
    // Detective assist: no shelves at all (the settings promise "no nudges"), the same as the counter-move's
    if (detective) return [];
    const assists = (r.assist ?? []).filter(confirmedDed);
    if (!assists.length) return [];
    const open = piecesNeeded(r, rs);
    const sets = [open.a ? r.accept : [], open.b && r.pair ? r.pair.accept : []].filter((x) => x.length);
    const rights: string[] = [];
    for (const set of sets) {
      const pick = [...set.filter((id) => assists.includes(id)), ...set.filter(heldShared)][0];
      if (pick) rights.push(pick);
    }
    return shelf(r.id, rights, [...r.accept, ...(r.pair?.accept ?? [])], r.decoys);
  };
  /**
   * Wave 12 (PLAYTEST_V6): the shelf under the accused's counter-move — the same kind of help as a round's: one piece
   * that rebuts it (a confirmed deduction first, else a held fact or document) among same-kind pieces that do not. It
   * appears once the player holds a rebuttal (nothing to bring forward otherwise). Detective assist: no shelf.
   */
  const counterShortlist = (): string[] => {
    const c = v2.finale.counter;
    if (!c || detective) return [];
    const pick = [...c.accept.filter(confirmedDed), ...c.accept.filter((id) => !indexOf(def).deductions.has(id) && heldShared(id))][0];
    return pick ? shelf(`counter:${c.afterRound}`, [pick], c.accept) : [];
  };
  /**
   * The right piece(s) among decoys, in an order fixed per session and shelf. W41-E (P2 #1): a decoy must look like the
   * answer, so that only reasoning picks it. "Same kind" alone was not enough: when the answer was the one card naming
   * the accused ("Simon was in the basement 21:31–22:04" beside other people's sign-outs) the shelf gave it away.
   * Kaigata's shelf works because all four are conclusions about the same poison, flask and hour. So each candidate is
   * scored by its likeness to the right piece (see `decoyScore`): same kind first, then the same subject (it names the
   * accused exactly when the answer does), then the same time window (a clock time within 90 minutes of one of the
   * answer's). Authored `decoys` get a bonus but no longer jump the queue when they are of another kind or subject.
   */
  const shelf = (shelfId: string, rights: string[], answers: string[], authored?: string[]): string[] => {
    if (!rights.length) return [];
    const here = new Set(answers);
    const key = (id: string) => hash(`${sessionId}|${shelfId}|${id}`);
    const held = [
      ...Object.keys(s.deductions).filter(confirmedDed),
      ...Object.keys(s.facts),
      ...Object.keys(st.evidence),
      ...(authored ?? []).filter(heldShared),
    ].filter((id) => !here.has(id));
    const authoredSet = new Set(authored ?? []);
    const scored = [...new Set(held)]
      .map((id) => ({ id, score: decoyScore(def, id, rights, s.finale!.accusedId, authoredSet.has(id)) }))
      .sort((a, b) => b.score - a.score || key(a.id) - key(b.id));
    const decoys = scored.slice(0, FINALE_DECOYS).map((x) => x.id);
    return [...rights, ...decoys].sort((a, b) => hash(`${sessionId}|${shelfId}|order|${a}`) - hash(`${sessionId}|${shelfId}|order|${b}`));
  };
  let finale: FinaleView | undefined;
  if (s.finale) {
    const f = s.finale;
    const accused = def.suspects.find((x) => x.id === f.accusedId)!;
    const inn = v2.finale.innocents[f.accusedId];
    finale = {
      accusedId: f.accusedId, accusedName: accused.name, status: f.status, intro: L(v2.finale.intro), roundIndex: f.index,
      rounds: f.culprit ? v2.finale.rounds.map((r, i) => {
        const rs = f.rounds[i];
        const status = rs.result ?? (i === f.index && f.status === 'running' ? 'current' : 'pending');
        return {
          id: r.id, kind: r.kind, defence: i <= f.index ? L(r.defence) : '',
          // wave 10 (gameplay review §2): what to prove is said only after a miss (or once the round is decided)
          prompt: i <= f.index && (rs.result || (rs.misses ?? 0) > 0) ? L(r.prompt) : '',
          status, triesLeft: status === 'current' ? f.tries : rs.result ? 0 : 2, firstTry: rs.result ? rs.firstTry : undefined,
          ...(r.pair ? { pieces: 2, placed: rs.pieces ?? [] } : {}),
          ...(rs.overturned ? { overturned: true } : {}),
          // earned help, for rounds linked to a confirmed deduction: a short list of the file's strongest pieces
          suggested: status === 'current' ? shortlist(i) : [],
          reaction: rs.result === 'won' ? L(r.win) : rs.result === 'lost' ? L(r.lose) : undefined,
          // W41-E (P1 #8): the accused's reaction to the last wrong answer of the current round
          ...(status === 'current' && (rs.misses ?? 0) > 0 ? { missLine: missLineOf(def, i, (rs.misses ?? 1) - 1, locale) } : {}),
          // W41-E (P1 #3): the lie this round rests on was already broken in the interview
          ...(() => {
            const rec = status === 'current' || rs.fromRecord ? onRecordOf(def, st, i) : undefined;
            if (!rec || (rs.result && !rs.fromRecord)) return {};
            const c = indexOf(def).claims.get(rec.claimId)!.claim;
            return {
              onRecord: {
                claimId: rec.claimId, claim: L(c.text), answer: `${RECORD_PREFIX}${rec.claimId}`,
                ...(rec.itemId ? { itemId: rec.itemId, itemLabel: itemLabel(rec.itemId) } : {}),
                ...(rec.caught ? { caught: true as const } : {}), ...(rs.fromRecord ? { used: true as const } : {}),
              },
            };
          })(),
        };
      }) : [],
      collapse: !f.culprit && inn ? { defence: L(inn.defence), text: L(inn.collapse) } : undefined,
      // W41-E (P1 #3): how rattled the accused already is from the interviews (the face never goes back to composed),
      // and how many of the rounds' lies the interviews already broke
      composure: composureOf(st.suspects[f.accusedId]),
      recordedLies: f.culprit ? v2.finale.rounds.filter((_r, i) => !!onRecordOf(def, st, i)).length : 0,
      confession: f.outcome === 'confession' ? L(v2.finale.confession.line) : undefined,
      ...(f.outcome === 'confession' ? { confessionSeen: !!viewerId && (f.confessionSeen ?? []).includes(viewerId) } : {}),
      ...(f.counter && v2.finale.counter ? {
        counter: {
          afterRound: v2.finale.counter.afterRound, defence: L(v2.finale.counter.defence), exhibit: L(v2.finale.counter.exhibit),
          status: f.counter.status, triesLeft: f.counter.status === 'current' ? f.counter.tries : 0,
          suggested: f.counter.status === 'current' && f.status === 'running' ? counterShortlist() : [],
          reaction: f.counter.status === 'won' ? L(v2.finale.counter.win) : f.counter.status === 'lost' ? L(v2.finale.counter.lose) : undefined,
        },
      } : {}),
      ...(team && f.status === 'running' ? {
        suggestions: team.finale.filter((x) => x.round === f.index && x.by in st.players).sort((a, b) => a.seq - b.seq)
          .map((x) => ({ by: who(x.by), itemId: x.item, label: itemLabel(x.item) })),
      } : {}),
    };
  }

  // ── co-op team (wave 5)
  let teamView: TeamView | undefined;
  if (team) {
    teamView = {
      perPlayer: team.budget, teamSize: membersOf(st).length,
      members: membersOf(st).map((id) => {
        const live = id === viewerId;
        const c = team.clocks[id] ?? { minute: 0, used: 0, location: v2.clock.startLocationId, spent: 0 };
        const clock = live ? { ...c, minute: s.minute, used: s.used ?? c.used, location: s.location } : c;
        const it = team.intents[id];
        const held = Object.entries(s.interviews).find(([, iv]) => iv.open && iv.by === id)?.[0];
        const n = team.notes[id];
        return {
          id, name: nameOfMember(id), isLead: id === st.hostId, isYou: live, online: isOnline(id),
          location: clock.location,
          locationName: clock.location ? L(def.locations.find((l) => l.id === clock.location)?.name) : sys('station', locale),
          timeLabel: clockLabel(hm(v2.clock.dayStart) + clock.minute), used: clock.used,
          remaining: s.phase === 'investigating' ? leftFor(v2, team, clock) : 0,
          done: s.phase !== 'investigating' || isDone(v2, s, team, clock),
          ...(it ? { intent: { kind: it.kind, target: it.target, label: it.kind === 'lab' ? L(def.analyses.find((a) => a.id === it.target)?.name) : itemLabel(it.target) } } : {}),
          ...(held ? { questioning: { id: held, name: nameOf(def, held) } } : {}),
          privateNotes: n ? Object.keys(n.facts).length + Object.keys(n.evidence).length : 0,
        };
      }),
    };
  }

  const hintOpen = s.phase === 'investigating' && !!hintAvailable(def, st);
  const next = jobs.filter((j) => j.status === 'running').sort((a, b) => a.minutesLeft - b.minutesLeft)[0];
  const room = roomView(st, viewerId, online);
  return {
    sessionId, status: st.status, version: st.version, mode: st.mode, you: viewerId,
    room: room ? {
      ...room,
      players: room.players.map((p) => ({ ...p, name: shown(p.name) })),
      activity: st.activity.slice(-30).reverse().map((a) => ({
        at: a.at, actor: nameOfMember(a.actorId),
        text: a.key ? sys(a.key as SysKey, locale, ...(a.args ?? []).map((x) => refText(def, x, locale))) : a.text,
      })),
    } : undefined,
    locale, startedAt: st.startedAt, phase: s.phase,
    case: {
      id: def.id, title: L(def.meta.title), caseNumber: def.meta.caseNumber, tagline: L(def.meta.tagline), difficulty: def.meta.difficulty, setting: L(def.meta.setting),
      tutorial: !!def.meta.tutorial, crime: legacyCrime(crimeOf(def)), offence: crimeOf(def),
    },
    fork: pendingFork?.pending ? pendingFork : undefined,
    proofStar: {
      deductionsNeeded: needs.deductions, deductionsConfirmed: Object.values(s.deductions).filter((d) => d.confirmed).length,
      deductionsTotal: v2.deductions.length, firstTryNeeded: needs.firstTry, roundsTotal: v2.finale.rounds.length,
      // W41-E (P2 #4): slips so far (wrong filings, wrong confrontation answers, dismissed presents) and the most allowed
      slips: slipsOf(s), slipsAllowed: slipsAllowed(def),
    },
    briefing: briefingView(def, locale),
    clock: {
      day: s.day, days: v2.clock.days, minute: s.minute, minutesPerDay: v2.clock.minutesPerDay, remainingToday: remaining,
      timeLabel: clockLabel(hm(v2.clock.dayStart) + s.minute), dayStart: v2.clock.dayStart, dayEnd: clockLabel(dayEndMin),
      totalBudget: totalBudget(v2, s), spent: s.spent, elapsed: elapsedOf(v2, s), costs, lastDay: s.day >= v2.clock.days,
      dayOver: s.phase === 'investigating' && remaining < cheapest,
      clockStar: clockStarView(),
      waits: s.phase === 'investigating' ? {
        lab: waitMinutes(ctx, 'lab'),
        suspects: def.suspects.flatMap((x) => { const m = waitMinutes(ctx, x.id); return m === undefined ? [] : [{ id: x.id, minutes: m }]; }),
        min: WAIT_MIN, max: Math.min(WAIT_MAX, calendarLeft(v2, s)),
      } : undefined,
      ...(team ? { budget: { perPlayer: s.budget ?? team.budget, used: s.used ?? 0, teamSize: membersOf(st).length } } : {}),
    },
    map: {
      current: s.location,
      currentName: s.location ? L(def.locations.find((l) => l.id === s.location)?.name) : sys('station', locale),
      places,
    },
    scenes,
    notebook: { facts, evidence },
    lab: {
      slots: v2.clock.labSlots ?? 2, running: jobs.filter((j) => j.status === 'running').length, ready: jobs.filter((j) => j.status === 'ready').length,
      nextReady: next ? { ...next.readyAt, minutesLeft: next.minutesLeft, name: next.name } : undefined,
      jobs,
    },
    people: cast.map((p) => ({ id: p.id, name: p.name, role: L(p.role), description: L(p.description) })),
    suspects,
    deductions,
    deductionsTotal: v2.deductions.length,
    chips,
    hints: { used: st.hintsUsed.map((h) => L(def.hints.find((x) => x.id === h)?.text)), available: hintOpen, cost: costs.hint },
    reports,
    finale,
    accusable: def.suspects.map((x) => ({ id: x.id, name: x.name, ...(s.thrownOut?.some((t) => t.accusedId === x.id) ? { thrownOut: true } : {}) })),
    prosecutor: {
      open: (s.phase === 'investigating' || s.phase === 'awaiting_finale') && chargeOpen(ctx) === 'ok',
      reason: (s.phase === 'investigating' || s.phase === 'awaiting_finale') && chargeOpen(ctx) !== 'ok' ? sys('charge_too_soon', locale) : undefined,
      thrownOut: (s.thrownOut ?? []).map((t) => ({ id: t.accusedId, name: nameOf(def, t.accusedId) })),
      wrongChargesLeft: Math.max(0, 2 - (s.thrownOut?.length ?? 0)),
    },
    assistLevel: assist,
    finaleIntro: L(v2.finale.intro),
    result: s.finale?.status === 'done' ? resultView(ctx, locale) : undefined,
    ...(teamView ? { team: teamView } : {}),
  };
}

/**
 * A locked analysis that only a night fork's option can start (no deduction, fork or night event unlocks it) whose
 * every fork is settled — answered either way, or its night passed without it — can never run any more.
 */
export function forkRoadClosed(def: CaseDefinition, s: V2State, analysisId: string): boolean {
  const v2 = def.v2!;
  const target = `analysis:${analysisId}`;
  const unlockedElsewhere = v2.deductions.some((d) => d.effects?.some((e) => e.type === 'unlock' && e.target === target))
    || (v2.nightEvents ?? []).some((ev) => ev.unlock?.includes(target) || ev.choice?.options.some((o) => o.unlock?.includes(target)));
  if (unlockedElsewhere) return false;
  const forks = (v2.nightEvents ?? []).filter((ev) => ev.choice?.options.some((o) => o.lab === analysisId));
  if (!forks.length) return false;
  return forks.every((ev) => {
    const rec = s.reports.find((r) => r.fork?.id === ev.id)?.fork;
    if (rec) return !!rec.chosen;
    return s.phase !== 'investigating' || s.day > ev.afterDay;
  });
}

/** How many same-kind decoys stand beside the right piece(s) on a finale round's suggested shelf. */
export const FINALE_DECOYS = 3;

/** W41-E: a decoy's clock time within this many minutes of one of the answer's counts as "the same hour". */
export const DECOY_WINDOW = 90;

/** fact / evidence / deduction */
export function itemKind(def: CaseDefinition, id: string): 'deduction' | 'fact' | 'evidence' {
  const ix = indexOf(def);
  return ix.deductions.has(id) ? 'deduction' : ix.facts.has(id) ? 'fact' : 'evidence';
}

/** The English words of an item as the player sees it (a deduction by its conclusion). */
function itemWords(def: CaseDefinition, id: string): string {
  const ix = indexOf(def);
  const d = ix.deductions.get(id);
  if (d) return tx(d.conclusion, 'en');
  const f = def.v2?.facts.find((x) => x.id === id);
  if (f) return stripMarkup(tx(f.text, 'en'));
  const e = def.evidence.find((x) => x.id === id);
  return e ? `${tx(e.name, 'en')} ${stripMarkup(tx(e.description, 'en'))}` : '';
}

/** W41-E: whether an item is about a person: its `about` / `relatedPeople`, or the person named in its words. */
export function namesPerson(def: CaseDefinition, id: string, personId: string): boolean {
  if ((def.v2?.facts.find((x) => x.id === id)?.about ?? []).includes(personId)) return true;
  if ((def.evidence.find((x) => x.id === id)?.relatedPeople ?? []).includes(personId)) return true;
  const p = [...def.suspects, ...def.people].find((x) => x.id === personId);
  if (!p) return false;
  const words = itemWords(def, id);
  const parts = p.name.split(/\s+/).filter((w) => w.length >= 3);
  return parts.some((w) => new RegExp(`(^|[^\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'u').test(words));
}

/** Clock times an item carries (its `time`, or HH:MM in its words), as minutes after midnight. */
function itemTimes(def: CaseDefinition, id: string): number[] {
  const out: number[] = [];
  const f = def.v2?.facts.find((x) => x.id === id);
  const add = (h: string, m: string) => out.push(Number(h) * 60 + Number(m));
  if (f?.time) { const m = /^(\d{1,2}):(\d{2})$/.exec(f.time); if (m) add(m[1], m[2]); }
  for (const m of itemWords(def, id).matchAll(/\b(\d{1,2}):(\d{2})\b/g)) add(m[1], m[2]);
  return out;
}

/**
 * W41-E (P2 #1): how much a held item looks like the round's right piece(s); higher is a better decoy. Kind (8)
 * dominates, then subject (3: it names the accused exactly when the answer does), the same hour (2) and an authored
 * decoy (2). Ties are broken by the shelf's per-session hash.
 */
export function decoyScore(def: CaseDefinition, id: string, rights: string[], accusedId: string, authored: boolean): number {
  const kinds = new Set(rights.map((r) => itemKind(def, r)));
  const rightNames = rights.some((r) => namesPerson(def, r, accusedId));
  const rightTimes = rights.flatMap((r) => itemTimes(def, r));
  const near = itemTimes(def, id).some((t) => rightTimes.some((r) => { const dd = Math.abs(t - r) % 1440; return Math.min(dd, 1440 - dd) <= DECOY_WINDOW; }));
  return (kinds.has(itemKind(def, id)) ? 8 : 0)
    + (namesPerson(def, id, accusedId) === rightNames ? 3 : 0)
    + (near ? 2 : 0)
    + (authored ? 2 : 0);
}

/** Small stable string hash (FNV-1a), for orders that must look random but never change between requests. */
/** W17: the readable documents a zone yields when it is opened (its hotspot's and its own evidence, with a body). */
function zoneDocs(def: CaseDefinition, z: ZoneDef): string[] {
  const h = z.hotspotId ? def.locations.flatMap((l) => l.hotspots).find((x) => x.id === z.hotspotId) : undefined;
  const ids = [...(h?.reveals ?? []), ...(z.evidence ?? [])];
  return [...new Set(ids)].filter((id) => !!def.evidence.find((e) => e.id === id)?.body?.length);
}

function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

/**
 * Timeline cards: the proven order once confirmed (outlier last); while open, a stable shuffle keyed by case and
 * card id. The shuffle is checked against the solution (server-side, never sent) so the cards never arrive in the
 * solution order or simply reversed — both would hand the puzzle over.
 */
function cardOrder<C extends { id: string }>(caseId: string, cards: C[], proven: string[] | undefined, solution: string[]): C[] {
  if (proven?.length) {
    const rank = (id: string) => { const i = proven.indexOf(id); return i < 0 ? proven.length : i; };
    return [...cards].sort((a, b) => rank(a.id) - rank(b.id));
  }
  const trivial = (list: C[]) => {
    const pos = solution.map((id) => list.findIndex((c) => c.id === id)).filter((i) => i >= 0);
    if (pos.length < 3) return false;
    const up = pos.every((p, i) => i === 0 || p > pos[i - 1]);
    const down = pos.every((p, i) => i === 0 || p < pos[i - 1]);
    // also refuse orders where most neighbours already sit next to each other in the right sense
    const adjacent = pos.filter((p, i) => i > 0 && Math.abs(p - pos[i - 1]) === 1).length;
    return up || down || adjacent > pos.length / 2;
  };
  let best = cards;
  for (let salt = 0; salt < 24; salt++) {
    best = [...cards].sort((a, b) => hash(`${caseId}:${salt}:${a.id}`) - hash(`${caseId}:${salt}:${b.id}`) || a.id.localeCompare(b.id));
    if (!trivial(best)) break;
  }
  return best;
}

/** Activity arguments: "@loc:id", "@zone:id", "@detail:zone/detail", "@analysis:id" are named in the viewer's language. */
export function refText(def: CaseDefinition, arg: string, locale: Locale): string {
  const m = /^@(loc|zone|detail|analysis|item|ded|sus):(.+)$/.exec(arg);
  if (!m) return arg;
  const L = (t: Text | undefined) => tx(t, locale);
  const id = m[2];
  switch (m[1]) {
    case 'loc': return L(def.locations.find((l) => l.id === id)?.name) || id;
    case 'zone': return L(indexOf(def).zones.get(id)?.zone.label) || id;
    case 'detail': {
      const [z, d] = id.split('/');
      return L(indexOf(def).zones.get(z)?.zone.details.find((x) => x.id === d)?.label) || d;
    }
    case 'item': {
      const f = def.v2?.facts.find((x) => x.id === id);
      if (f) return L(f.text);
      const e = def.evidence.find((x) => x.id === id);
      if (e) return L(e.name);
      return L(indexOf(def).deductions.get(id)?.title) || id;
    }
    case 'ded': return L(indexOf(def).deductions.get(id)?.title) || id;
    case 'sus': return [...def.suspects, ...def.people].find((x) => x.id === id)?.name ?? id;
    default: return L(def.analyses.find((a) => a.id === id)?.name) || id;
  }
}
