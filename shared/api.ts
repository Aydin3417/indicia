// Contracts shared by client and server. MUST NOT contain case truth.

export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type EvidenceKind =
  | 'physical' | 'document' | 'digital' | 'forensic' | 'testimony' | 'financial' | 'footage' | 'photo';
export type Emotion = 'calm' | 'guarded' | 'irritated' | 'anxious' | 'distressed' | 'hostile' | 'resigned' | 'grieving';
export type Composure = 'composed' | 'uneasy' | 'strained' | 'breaking';
/** wave 4: the kind of crime a case is about (default 'murder') */
export type CrimeKind = 'murder' | 'theft';
/**
 * wave 7: the exact kind of offence. `crime` above stays two-valued for older clients (a wording family: 'theft'
 * only for a theft, 'murder' for everything else); new clients should prefer `offence` where it is sent.
 */
export type OffenceKind = 'murder' | 'theft' | 'arson';

export interface CaseSummary {
  id: string;
  title: string;
  caseNumber: string;
  category: string;
  difficulty: Difficulty;
  durationMinutes: [number, number];
  tagline: string;
  synopsis: string;
  setting: string;
  suspectCount: number;
  /** wave 10: who is in the frame (case detail face row) */
  suspects?: { id: string; name: string; initials: string }[];
  tier: 'free' | 'plus';
  locked: boolean;
  /** the teaching case the app opens on first launch */
  tutorial?: boolean;
  /** W33: the player reads German but this case has no German yet: its content comes in English (UI shows a note) */
  englishOnly?: boolean;
  /** what kind of case this is (wave 4): pick case-fitting words ("thief" vs "killer", "the key" vs "the weapon") */
  crime?: CrimeKind;
  /** wave 7: the exact offence ('arson' etc.); prefer it over `crime` */
  offence?: OffenceKind;
  /** player's latest session on this case, if any (stars once a v2 case is closed) */
  /** `updatedAt` (ms): when that session last changed; HQ resumes the most recent open one */
  session?: { id: string; status: SessionStatus; score?: number; stars?: number; updatedAt?: number };
  /** best star count over all closed sessions of this case (0â€“3) */
  bestStars?: number;
}

export type SessionStatus = 'active' | 'closed';

export type PlanShape =
  | { t: 'wall'; x1: number; y1: number; x2: number; y2: number }
  | { t: 'rect'; x: number; y: number; w: number; h: number; label?: string; dashed?: boolean }
  | { t: 'door'; x: number; y: number; r: number; angle: number }
  | { t: 'body'; x: number; y: number; angle: number }
  | { t: 'text'; x: number; y: number; text: string };

export interface BriefingView {
  issuedBy: string;
  date: string;
  location: string;
  victim: PersonView & { summary: string };
  incidentReport: string[];
  preliminaryFindings: string[];
  knownWitnesses: PersonView[];
  objectives: string[];
}

export interface PersonView {
  id: string;
  name: string;
  role: string;
  description: string;
}

export interface RoomPlayer {
  id: string;
  name: string;
  role: 'host' | 'investigator';
  online: boolean;
}

export interface RoomView {
  code: string;
  hostId: string;
  isHost: boolean;
  locked: boolean;
  maxPlayers: number;
  players: RoomPlayer[];
  activity: { at: number; actor: string; text: string }[];
}

export interface Pulse {
  version: number;
  online: string[];
  status: SessionStatus;
}

export interface ScoreLine {
  key: string;
  label: string;
  points: number;
  max: number;
  verdict: 'correct' | 'partial' | 'wrong';
  feedback: string;
}

export interface CaseResult {
  score: number;
  rating: string;
  ratingDetail: string;
  culpritCorrect: boolean;
  lines: ScoreLine[];
  penalties: { label: string; points: number }[];
  debrief: {
    killerName: string;
    narrative: string[];
    /**
     * W31-D: the reconstruction, beat by beat (motive last). `clues[].found`: this session held one of the clue's ids.
     * Absent for a case without structured beats (the client falls back to `narrative`).
     */
    beats?: DebriefBeat[];
    decisiveFound: { id: string; name: string }[];
    decisiveMissed: { id: string; name: string }[];
    liesUncovered: { speaker: string; text: string }[];
    liesMissed: { speaker: string; text: string }[];
    contradictionsProven: number;
    contradictionsTotal: number;
    durationMinutes: number;
  };
}

export interface DebriefBeat {
  time: string;
  text: string;
  place?: { id: string; name: string };
  who: { id: string; name: string }[];
  clues: { label: string; found: boolean }[];
  motive?: boolean;
}

export type SessionMode = 'solo' | 'coop';

export interface Profile {
  userId: string;
  displayName: string;
  plan: 'free' | 'plus';
  /** Plus access ends at this time (ms); absent when on the free plan */
  plusUntil?: number;
  analyticsOptOut: boolean;
  billing: {
    /** the server can verify purchases with the store */
    storeVerification: boolean;
    /** development build: no-charge test purchases are allowed */
    devPurchases: boolean;
  };
  /** localised rank name; rank grows with the best stars per case */
  rank: string;
  /** 0 … 5, the rank's place on the ladder (picks the insignia picture) */
  rankIndex: number;
  /** stars still needed for the next rank */
  nextRank?: { name: string; needed: number };
  /** sum of the best star count per case */
  stars: number;
  stats: {
    casesClosed: number;
    correctAccusations: number;
    averageScore: number;
    bestScore: number;
    questionsAsked: number;
  };
  usage: { questionsToday: number; dailyLimit: number; aiPhrasingToday: boolean };
  /** v2: the player's chosen content language; absent = follow the device (Accept-Language) */
  locale?: Locale;
  history: { sessionId: string; caseId: string; title: string; status: SessionStatus; score?: number; stars?: number; rating?: string; at: number }[];
  /** W22-M: the service record (per-case trophies, career totals, commendations). Derived on the server, never stored. */
  career?: Career;
  /** W32-S: how this file is kept (from the caller's token); absent from older servers */
  account?: AccountInfo;
  /**
   * W41-E (P1 #23): where the player stands with the tutorial, from the server (survives a reinstall or a new phone,
   * unlike a local pref). `done` = the tutorial was closed, or any other case was started or closed; `tutorialCaseId` =
   * the tutorial's case id; `openTutorialSessionId` = an open tutorial session to resume (absent once done).
   * A client derives its onboarding gate from `done` (and may keep its local flag as a fallback for older servers).
   */
  onboarding?: { done: boolean; tutorialCaseId?: string; openTutorialSessionId?: string };
}

// ─────────────────────────────────────────────────────────────── W32-S: keeping the file (Sign in with Apple / Google)

export type SignInProvider = 'apple' | 'google';

/** Whether the file is a guest file on this device only, or kept under an Apple ID / Google account. */
export interface AccountInfo {
  /** true = a guest file (anonymous Supabase user): lost with the device unless it is kept */
  anonymous: boolean;
  /** the sign-ins linked to this file */
  providers: SignInProvider[];
}

/** POST /me/merge: what moved from the guest file into the kept one. */
export interface MergeResult {
  /** investigations moved */
  moved: number;
  /** investigations not moved (an open run of a case the kept file also has open) */
  skipped: number;
  /** daily cold-case days moved */
  days: number;
  profile: Profile;
}

// ─────────────────────────────────────────────────────────────── W22-M: career (additive)

export type VerdictOutcome = 'confession' | 'charged' | 'weak' | 'wrongful';
export type StarKey = 'truth' | 'proof' | 'clock';

/** One case in the service record: the best run, and what is still left to earn on it. */
export interface CaseRecordView {
  caseId: string;
  title: string;
  /** times closed (any verdict) */
  closed: number;
  /** best star count over the closed runs */
  bestStars: number;
  /** which stars the best run earned; absent for runs closed before W22-M on a store that kept no detail */
  flags?: Record<StarKey, boolean>;
  /** strongest verdict over the runs (confession > charged > weak > wrongful) */
  outcome?: VerdictOutcome;
  /** fewest case days used on a run that named the right person */
  fewestDays?: number;
  /** days the case allows */
  days: number;
  /** most lies put on record in one run */
  lies?: number;
  /** W37-A0 (A7, D6): clues of the Reconstruction found on the best run, out of the case's total */
  clues?: { found: number; total: number };
  /**
   * W37-A0 (A7, D6): lies put on record on the best run, out of the case's total. The plan called this `lies`, but that
   * name already carries the plain count above (read by the career screen), so the tally lives here.
   */
  liesOf?: { found: number; total: number };
  /** a run with the right name played in Detective assist from start to finish */
  detective?: boolean;
  /** the best run (the verdict screen of it) */
  sessionId: string;
  at: number;
  /** an investigation of this case is open right now (a reopen would replace it) */
  openSessionId?: string;
  /** what each star needs on this case (spoiler-free numbers for the "how to earn it" line) */
  needs: {
    rounds: number; firstTry: number; deductions: number; deductionsTotal: number; clockMinutes: number;
    /** W23: the Clock star's deadline for a solo run ("by day 3, 13:07"), as the desk shows it */
    clockBy?: { day: number; time: string };
  };
}

export type CommendationGroup = 'case' | 'skill' | 'career' | 'cold' | 'secret';

export interface CommendationView {
  id: string;
  /** localised; a sealed secret shows a placeholder name and description */
  name: string;
  desc: string;
  group: CommendationGroup;
  earned: boolean;
  /** secret and not earned yet */
  sealed?: boolean;
  /** when it was earned (ms) */
  at?: number;
  /** the investigation that earned it (verdict screen: "earned in this case") */
  sessionId?: string;
  caseId?: string;
  /** counted ones: how far along */
  progress?: { n: number; of: number };
}

export interface Career {
  totals: {
    casesClosed: number;
    confessions: number;
    liesCaught: number;
    deductionsConfirmed: number;
    coldSolved: number;
    coldBestStreak: number;
    commendations: number;
    commendationsTotal: number;
  };
  cases: CaseRecordView[];
  commendations: CommendationView[];
  /** the rank ladder (localised names, best stars needed), index = Profile.rankIndex; each rank unlocks a cosmetic perk on the client */
  ranks: { name: string; stars: number }[];
}

export interface ApiError {
  error: string;
  code: 'unauthorized' | 'not_found' | 'bad_request' | 'quota' | 'rate_limited' | 'locked' | 'conflict' | 'server';
  /** v2: a machine-readable detail for the UI (see ErrorReason) */
  reason?: ErrorReason;
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• v2 â€” investigation desk
// Everything below is additive. See docs/CONTRACT_V2.md for endpoint and state-machine details.
// Every string in these views is already in the requested language (en | tr).

export type Locale = 'en' | 'tr' | 'de';
export type Tool = 'torch' | 'uv' | 'dust' | 'camera';
export type ChipType = 'fact' | 'evidence' | 'person' | 'time' | 'place' | 'choice';
export type FinaleRoundKind = 'opportunity' | 'lie' | 'motive' | 'means' | 'staging';

/** Machine-readable error detail (ApiError.reason). */
export type ErrorReason =
  | 'no_time' | 'not_here' | 'unavailable' | 'refused' | 'not_open' | 'lab_full' | 'phase' | 'not_host'
  | 'claim_closed' | 'not_owned' | 'locked' | 'already' | 'needs_tool' | 'bad_fill'
  /** v2.1: pressing would yield nothing / needs more first · nothing to wait for · no more late guesses */
  | 'nothing_to_press' | 'press_later' | 'wait_nothing' | 'late_limit'
  /** wave 4: night-choice with no fork waiting */
  | 'no_fork'
  /** wave 5 (co-op): still only in your private notes (read it out first) · someone else holds that interview */
  | 'private' | 'held'
  /** daily free-question allowance used (HTTP 402): open the paywall */
  | 'quota'
  /** wave 10: the session kept changing under the request (409 after server retries); refetch and try again */
  | 'busy'
  /** W31 (RC1-15): why a room refused a join, so the app can say it in the player's language */
  | 'plus' | 'full' | 'edition';

/** Game minutes per action. Lab work is free but delayed. */
export interface CostTableView {
  travel: number;
  closeUp: number;
  tool: number;
  startInterview: number;
  press: number;
  present: number;
  freeQuestion: number;
  wrongDeduction: number;
  hint: number;
  openTopic: number;
}

export interface GameTime {
  day: number;
  /** minutes after the day started */
  minute: number;
  /** wall clock, "14:30" */
  label: string;
}

export interface ClockView {
  day: number;
  days: number;
  minute: number;
  minutesPerDay: number;
  remainingToday: number;
  /** wall clock now, "14:30" */
  timeLabel: string;
  dayStart: string;
  dayEnd: string;
  /** days Ã— minutesPerDay */
  totalBudget: number;
  /** minutes spent on actions so far */
  spent: number;
  /** (day âˆ’ 1) Ã— minutesPerDay + minute; an ended day counts in full */
  elapsed: number;
  costs: CostTableView;
  lastDay: boolean;
  /** true when nothing costing time fits any more today: suggest ending the day */
  dayOver: boolean;
  /** the Clock star made legible: reach the prosecutor by `by` (= finish with minutesLeftNeeded left) */
  /**
   * `by` is the latest moment that still earns the star. Co-op (wave 6): the star is counted in work time (each
   * investigator's budget), not on the wall clock, so `work` carries the minutes of that day's work by the busiest
   * investigator ("day 3, within 1 h 12 min of work"); `by.label` then is only nominal.
   */
  clockStar: { minutesLeftNeeded: number; share: number; by: GameTime; work?: number; state: 'open' | 'lost' | 'won' };
  /** POST /v2/wait options while investigating: minutes until the next lab result / a suspect's hours today */
  waits?: { lab?: number; suspects: { id: string; minutes: number }[]; min: number; max: number };
  /**
   * wave 5, co-op only: your own budget. `perPlayer` minutes per investigator per day (set by the team size), `used`
   * today. `remainingToday` already counts it. In co-op, `totalBudget`/`elapsed` are counted in one investigator's
   * budget (days × perPlayer; the busiest member today).
   */
  budget?: { perPlayer: number; used: number; teamSize: number };
}

export interface PlaceView {
  id: string;
  name: string;
  summary: string;
  here: boolean;
  /** 0 when already here */
  travelCost: number;
  hasScene: boolean;
  /** visible zones not yet inspected (hidden ones are never counted) */
  zonesLeft: number;
  /** wave 5, co-op: teammates standing here or heading here (never you) */
  team?: TeammateMark[];
  /** wave 5, co-op: what one investigator finds here stays in their own notes until read out */
  private?: boolean;
}

/** wave 5: a teammate shown on a place / person / lab item. */
export interface TeammateMark {
  id: string;
  name: string;
  /** place: here | heading · suspect: questioning | heading · lab: waiting */
  status: 'here' | 'heading' | 'questioning' | 'waiting';
}

export type ZoneShapeView =
  | { kind: 'rect'; x: number; y: number; w: number; h: number }
  | { kind: 'circle'; x: number; y: number; r: number }
  | { kind: 'poly'; points: [number, number][] };

/**
 * Wave 10 (code review M1): only FOUND details carry their real id, label and text. In Guided play the unfound ones
 * are listed with an opaque per-session token as `id` (send it back as `detailId`) and their x/y/r for the ring; in
 * Detective play they are not listed at all — the player taps the card: POST /v2/detail { zoneId, x, y, tool? } and the
 * server hit-tests (outcome 'miss' when nothing is there; the first misses per zone are free).
 */
export interface DetailView {
  id: string;
  /** position in the close-up card, 0..1 */
  x: number;
  y: number;
  r: number;
  /** tool needed (costs clock.costs.tool); absent = free tap */
  tool?: 'uv' | 'dust' | 'camera';
  found: boolean;
  /** only once found */
  label?: string;
  text?: string;
  newFacts?: string[];
  newEvidence?: string[];
}

export interface ZoneView {
  id: string;
  label: string;
  shape: ZoneShapeView;
  /** how the zone was found: 'visible' zones are always listed; 'uv' / 'dust' ones only after a hit */
  reveal: 'visible' | 'uv' | 'dust';
  inspected: boolean;
  /** present once inspected */
  closeUp?: {
    text: string; art?: string; details: DetailView[];
    /** W17 (additive): evidence ids with a readable body that opening this spot put in the notebook (read in place) */
    documents?: string[];
  };
}

export interface SceneView {
  locationId: string;
  name: string;
  art?: string;
  /** v1 architectural sketch, for a fallback drawing */
  plan: PlanShape[];
  zones: ZoneView[];
  /** tools that can find hidden things here (always ['uv', 'dust']; camera is used on details) */
  probeTools: ('uv' | 'dust')[];
}

/**
 * A run of document text. Tappable when `key` is set: POST /v2/collect { evidenceId, key }.
 * Wave 10: "<line>.<n>" = an underlined phrase (Guided); "<line>" = a tap on plain text anywhere in that line (every
 * line, both levels; outcome 'nothing' when the line holds nothing — free). Unmarked phrases no longer carry their own key.
 */
export interface Segment {
  text: string;
  key?: string;
  /** 'underline' = shown as important; 'plain' = tappable but not marked (the player has to notice) */
  mark?: 'underline' | 'plain';
  /** fact id, only once collected */
  factId?: string;
  collected?: boolean;
}

export interface LabOptionView {
  id: string;
  name: string;
  discipline: string;
  /** game minutes from submission to result */
  minutes: number;
  status: 'available' | 'locked' | 'running' | 'ready' | 'done';
  lockedReason?: string;
  readyAt?: GameTime;
  result?: string[];
  conclusion?: string;
}

export interface EvidenceV2View {
  id: string;
  code: string;
  name: string;
  kind: EvidenceKind;
  description: string;
  /** document lines, split into segments (some tappable) */
  body?: Segment[][];
  foundAt: string;
  reliability: string;
  locationName?: string;
  /** W22 (additive): the place it belongs to (the id of `locationName`), for the case board's clusters */
  locationId?: string;
  relatedPeople: { id: string; name: string }[];
  found: GameTime;
  isNew: boolean;
  analyses: LabOptionView[];
  /** wave 5, co-op: only in your own notes — the team cannot see or use it until you read it out (POST /v2/share) */
  private?: boolean;
}

export interface FactView {
  id: string;
  text: string;
  time?: string;
  about: string[];
  source: { type: 'start' | 'document' | 'scene' | 'claim' | 'press' | 'lab' | 'deduction' | 'night'; ref?: string; label: string };
  found: GameTime;
  isNew: boolean;
  /** wave 5, co-op: only in your own notes (see EvidenceV2View.private) */
  private?: boolean;
  /** W41-E: a world fact (night news), not evidence: pickers may leave it out (case data `FactDef.world`) */
  world?: true;
}

export interface LabJobView {
  analysisId: string;
  evidenceId: string;
  name: string;
  status: 'running' | 'ready' | 'collected';
  submitted: GameTime;
  readyAt: GameTime;
  /** game minutes until ready (0 when ready) */
  minutesLeft: number;
}

export interface LabView {
  slots: number;
  running: number;
  ready: number;
  /** the next running job to finish (may be after tonight), for the top strip */
  nextReady?: GameTime & { minutesLeft: number; name: string };
  jobs: LabJobView[];
}

export interface ClaimView {
  id: string;
  text: string;
  /** active: can be pressed / broken now; broken: you broke it; superseded: the suspect moved past it */
  status: 'active' | 'broken' | 'superseded';
  pressed: boolean;
  /** pressing is possible now (press is 'yes' or 'free') */
  canPress: boolean;
  /**
   * what a press would do, known before spending: yes = yields a finding (costs pressCost) · free = only their
   * colour, no finding (costs nothing) · later = something is behind it, know more first · none = nothing · done = pressed
   */
  press: 'yes' | 'free' | 'later' | 'none' | 'done'
    /** wave 10, Detective play: not said beforehand (pressCost is the most it can cost; a press that yields nothing is free) */
    | 'unknown';
  pressCost: number;
  /** wave 10: a refuting item was put to it; it could not break here, the lie is on record (free, no patience lost) */
  caught?: boolean;
}

export interface TopicV2View {
  id: string;
  label: string;
  state: 'available' | 'open';
  tier: number;
  claims: ClaimView[];
}

export interface InterviewLineView {
  seq: number;
  at: GameTime;
  from: 'player' | 'suspect' | 'system';
  text: string;
  emotion?: Emotion;
  /** what the player did */
  action?: 'topic' | 'press' | 'present' | 'ask' | 'start' | 'leave';
  claimId?: string;
  itemId?: string;
  outcome?: string;
  authorName?: string;
  /** a suspect's answer: its claims as spans of `text` ([start, end) offsets) */
  claims?: { claimId: string; start: number; end: number }[];
  /** claims of this answer that are not a span of its words (show them as short quotes under it) */
  looseClaims?: string[];
}

export interface SuspectV2View {
  id: string;
  name: string;
  age: number;
  occupation: string;
  relationship: string;
  publicProfile: string;
  initials: string;
  portraitTone: string;
  composure: Composure;
  /** 0..100: how far the suspect's composure has worn (moves on every breakthrough) */
  pressure: number;
  /** can an interview start right now */
  availableNow: boolean;
  availability: { day: number; from: string; to: string; note?: string }[];
  interview: {
    open: boolean;
    patience: number;
    maxPatience: number;
    /** patience ran out today: no more interviews until tomorrow */
    refusedToday: boolean;
    /** wave 5, co-op: who holds the open interview (only they can ask; the others follow the log) */
    heldBy?: { id: string; name: string; you: boolean };
    /** wave 9: closed, but you only just stepped out (no game time since): re-opening costs nothing (`outcome: 'resumed'`) */
    resumeFree?: boolean;
    /** W37-A (A3c, B2): today's gentle question has already given a pip back (the next gentle one gives none) */
    gentleUsed?: boolean;
  };
  /** wave 5, co-op: teammates questioning or about to question this person (never you) */
  team?: TeammateMark[];
  topics: TopicV2View[];
  log: InterviewLineView[];
}

export interface DeductionBlankView {
  id: string;
  type: ChipType;
  label?: string;
  /** only for type 'choice' */
  options?: { id: string; text: string }[];
  /** only once confirmed: the fill that was accepted */
  filled?: string;
}

export interface DeductionView {
  id: string;
  kind: 'fill' | 'timeline';
  title: string;
  /** fill: sentence with {blankId} tokens; timeline: instruction */
  prompt: string;
  status: 'open' | 'confirmed';
  attempts: number;
  blanks?: DeductionBlankView[];
  /** timeline cards: a stable shuffle (hash of case + card id) while open; the solution order once confirmed */
  cards?: { id: string; text: string; time?: string }[];
  /** confirmed timeline: the card that was set aside as not fitting */
  setAside?: string;
  /** whether the timeline expects one card set aside as not fitting */
  hasOutlier?: boolean;
  confirmText?: string;
  /** wave 12: once confirmed, the short conclusion that labels the deduction's chip (`confirmText` is the stamp's narration) */
  conclusion?: string;
  isNew: boolean;
  /** after two wrong filings: which blank to look at again (never the answer) */
  nudge?: string;
  /**
   * wave 7: while open and not fillable yet (a fact/evidence/time blank has nothing in the notebook that would do):
   * a short line saying the question has to wait ("not yet …"). Absent once every blank could be filled.
   */
  notYet?: string;
  /** after the last day: wrong filings still allowed for this question */
  triesLeft?: number;
  /** W37-A (A5, D2): after a wrong `fill` filing with ≥ 3 blanks, how many of the last filing's blanks hold */
  holds?: { right: number; of: number; unit?: 'card' };
  /**
   * W37-A (A5, D2): while open, the minutes the next wrong filing of this question would cost now (15 for the first
   * miss by default, then the case's `wrongDeduction`; cut to what is left of today; 0 after the last day)
   */
  nextMissCost?: number;
  /** wave 5, co-op: the team's pencilled-in answer (not filed) and teammates' suggestions */
  draft?: DeductionDraftView;
}

/** wave 5: a shared, unfiled deduction draft. Filing stays POST /v2/deduce (anyone may file; a wrong filing costs the filer). */
export interface DeductionDraftView {
  /** blank → value (+ a label to show) */
  fills: { blankId: string; value: string; label: string }[];
  /** timeline: card order and the card set aside */
  order?: string[];
  outlier?: string;
  by: { id: string; name: string; you: boolean };
  suggestions: { by: { id: string; name: string; you: boolean }; blankId: string; value: string; label: string }[];
}

export interface ChipView {
  type: ChipType;
  id: string;
  label: string;
}

export interface DayReportView {
  day: number;
  facts: { id: string; text: string }[];
  evidence: { id: string; name: string }[];
  deductionsConfirmed: { id: string; title: string }[];
  deductionsOpened: { id: string; title: string }[];
  labsReady: { analysisId: string; name: string }[];
  labsRunning: { analysisId: string; name: string; readyAt: GameTime }[];
  unusedMinutes: number;
  /** `id` (wave 5): the night event's id, for art lookups */
  night?: { id?: string; title: string; text: string; newFacts: string[]; newEvidence: string[] };
  /** wave 4: a night fork offered after this day (see InvestigationView.fork while it is still open) */
  fork?: NightForkView;
}

/**
 * Wave 4: a decision the night puts in front of the player (e.g. chase something tonight and start late, or hand it
 * to the lab and lose a slot). Offered after `end-day`; answered with `POST …/v2/night-choice { optionId }` before
 * anything else the next morning. Any other action first settles it with the first option (`defaultOption`).
 */
export interface NightForkView {
  id: string;
  title: string;
  text: string;
  /** the question, e.g. "Seize the car tonight?" */
  prompt: string;
  options: {
    id: string;
    label: string;
    /** what happens if chosen (shown before choosing) */
    text: string;
    /** morning minutes it costs (0 = none) */
    minutes: number;
    /** a lab job it starts at the beginning of the day (takes one of the two slots until ready) */
    lab?: { analysisId: string; name: string; minutes: number };
    /**
     * W41-E (P2 #7, #13): the morning this option leads to — the clock label the day starts at, and the minutes left
     * before the Clock star's deadline from there (0 = the star is out of reach). Only while the fork is
     * pending. E.g. "Day 2 starts 11:00 · 2 h 30 left for ★ 13:30".
     */
    morning?: { startsAt: string; clockStarLeft?: number };
    /** W41-E: what this road yields, in the viewer's language (case data `NightOptionDef.yields`; absent if unauthored) */
    yields?: string;
  }[];
  defaultOption: string;
  /** the option taken, once settled */
  chosen?: string;
  pending: boolean;
  /** what the chosen option gave (facts / evidence ids) */
  newFacts: string[];
  newEvidence: string[];
}

export interface FinaleRoundView {
  id: string;
  kind: FinaleRoundKind;
  defence: string;
  prompt: string;
  status: 'pending' | 'current' | 'won' | 'lost';
  triesLeft: number;
  firstTry?: boolean;
  /** chips brought forward because a linked deduction was confirmed */
  suggested: string[];
  /**
   * Wave 10: a two-piece round (2) — answer it with two POST /v2/finale/answer calls, one piece each; the first right
   * piece returns outcome 'half' and the round stays current. `placed` = the right pieces already on the table.
   */
  pieces?: number;
  placed?: string[];
  /** wave 10: won, then overturned by the accused's counter-move */
  overturned?: boolean;
  /** the accused's reaction once decided */
  reaction?: string;
  /** W41-E (P1 #8): while current, after a wrong answer: the accused's in-character reaction to it (show above "Try again") */
  missLine?: string;
  /**
   * W41-E (P1 #3): the lie this round rests on was already broken (or caught) in an interview. Show the round as
   * "already on the record" (the claim, and the piece that broke it) with a one-tap answer: POST /v2/finale/answer
   * { itemId: answer } wins the round (outcome 'won'; a two-piece round is won whole). `used` once the round was won
   * that way. Only on the current round (and on rounds won from the record).
   */
  onRecord?: { claimId: string; claim: string; answer: string; itemId?: string; itemLabel?: string; caught?: true; used?: true };
}

export interface V2Result {
  outcome: 'confession' | 'charged' | 'weak' | 'wrongful';
  title: string;
  detail: string;
  accusedId: string;
  culpritCorrect: boolean;
  stars: { truth: boolean; proof: boolean; clock: boolean };
  starCount: number;
  roundsWon: number;
  roundsTotal: number;
  firstTry: number;
  deductionsConfirmed: number;
  deductionsTotal: number;
  minutesLeft: number;
  /** wave 4: what the Proof star needed (rounds won at the first try, deductions confirmed) */
  proofNeeds?: { firstTry: number; deductions: number };
  /** wave 4: the case's crime (verdict and debrief wording) */
  crime?: CrimeKind;
  /** wave 7: the exact offence ('arson' etc.); prefer it over `crime` */
  offence?: OffenceKind;
  debrief: CaseResult['debrief'];
  /**
   * W37-A0 (A8, B5): present only when a rewind is available (after a weak/wrongful close, once per run):
   * `POST v2/rewind` restores the start of `day`; that run cannot earn the Proof star.
   */
  rewind?: { day: number };
  /** W37-QA: this run was reopened from a morning (A8), so it could not earn the Proof star */
  rewound?: true;
  /**
   * W41-E (P2 #4): slips this run made (wrong deduction filings + wrong confrontation answers + dismissed presents) and
   * how many the Proof star allows (2; the tutorial 5). count > allowed explains a missing Proof star.
   */
  slips?: { count: number; allowed: number };
  /**
   * W41-E (P2 #4, P1 #22): false on a 0–1★ close: if this close brings a promotion, note it quietly ("promotion entered in
   * your record") instead of the PROMOTED stamp. True from 2★.
   */
  stampPromotion?: boolean;
}

export interface FinaleView {
  accusedId: string;
  accusedName: string;
  status: 'running' | 'done';
  intro: string;
  roundIndex: number;
  rounds: FinaleRoundView[];
  /** wrong accused: their defence, then the collapse */
  collapse?: { defence: string; text: string };
  confession?: string;
  /**
   * W41-E (P1 #3): the accused's composure as the interviews left it. The finale never moves it; a client starts the
   * portrait at this stage (never back to composed) and may only go further towards breaking as rounds fall.
   */
  composure?: Composure;
  /** W41-E (P1 #3): how many of the rounds rest on a lie the interviews already broke (a number only) */
  recordedLies?: number;
  /**
   * Wave 17: false while the viewer has not read the confession yet (POST /v2/finale/seen). A client reopening a closed
   * case plays the confession again before the verdict while this is false. Absent when there is no confession.
   */
  confessionSeen?: boolean;
  /**
   * Wave 10: the accused's counter-move, once it came up (after the round it follows is won). While `status` is
   * 'current' the next POST /v2/finale/answer rebuts it (two tries; outcomes counter_won | counter_lost | retry); a lost
   * counter overturns that round. `roundIndex` still points at the round it followed until it is settled.
   */
  counter?: {
    afterRound: string; defence: string; exhibit: string; status: 'current' | 'won' | 'lost'; triesLeft: number; reaction?: string;
    /**
     * wave 12: while current, a shelf like a round's `suggested` — one piece that rebuts the exhibit among same-kind
     * pieces that do not, once the player holds a rebuttal. Always empty at the Detective assist level.
     */
    suggested: string[];
  };
  /** wave 5, co-op: what teammates suggest for the current round (POST /v2/finale/suggest), newest last */
  suggestions?: { by: { id: string; name: string; you: boolean }; itemId: string; label: string }[];
}

export interface InvestigationView {
  sessionId: string;
  status: SessionStatus;
  version: number;
  mode: SessionMode;
  you: string;
  room?: RoomView;
  locale: Locale;
  startedAt: number;
  /**
   * investigating: normal play Â· awaiting_finale: the last day ended, only POST /v2/finale is allowed Â·
   * finale: the confrontation is running Â· closed: result available
   */
  phase: 'investigating' | 'awaiting_finale' | 'finale' | 'closed';
  case: { id: string; title: string; caseNumber: string; tagline: string; difficulty: Difficulty; setting: string; tutorial?: boolean; crime?: CrimeKind; offence?: OffenceKind };
  /** wave 4: the night fork waiting for an answer (only while pending) */
  fork?: NightForkView;
  /** wave 4: the Proof star made legible — how many deductions and first-try rounds it needs */
  proofStar?: {
    deductionsNeeded: number; deductionsConfirmed: number; deductionsTotal: number; firstTryNeeded: number; roundsTotal: number;
    /** W41-E (P2 #4): slips so far this run and the most the Proof star allows (see V2Result.slips) */
    slips?: number; slipsAllowed?: number;
  };
  briefing: BriefingView;
  clock: ClockView;
  map: { current: string | null; currentName: string; places: PlaceView[] };
  scenes: SceneView[];
  notebook: { facts: FactView[]; evidence: EvidenceV2View[] };
  lab: LabView;
  people: PersonView[];
  suspects: SuspectV2View[];
  deductions: DeductionView[];
  /** how many questions the case has in all (hidden ones included; a number only) */
  deductionsTotal: number;
  /** everything the player can drop into a blank or present, grouped */
  chips: { facts: ChipView[]; evidence: ChipView[]; people: ChipView[]; times: ChipView[]; places: ChipView[]; deductions: ChipView[] };
  hints: { used: string[]; available: boolean; cost: number };
  reports: DayReportView[];
  finale?: FinaleView;
  /** who can be accused (wave 10: `thrownOut` = a charge the prosecutor already threw out; cannot be charged again) */
  accusable: { id: string; name: string; thrownOut?: boolean }[];
  /**
   * Wave 10 (gameplay review §5): the prosecutor's door. `open` false = refused right now (`reason`, free): a charge needs
   * at least one confirmed deduction while days remain. The first wrong charge is thrown out (event outcome
   * 'thrown_out': time lost, Proof star gone, the case stays open, nothing revealed); a second wrong one closes the case.
   */
  prosecutor?: { open: boolean; reason?: string; thrownOut: { id: string; name: string }[]; wrongChargesLeft: number };
  /**
   * Wave 10: the viewer's assist level. guided (default) = today's desk · detective = the UI shows no rings on zones
   * or details, no "N marked" / "N spots" counts, no press labels; unfound details are not listed, document lines are all
   * tappable (Segment.key "<line>"), underline marks only what is collected. Set with POST /v2/assist { level }.
   */
  assistLevel?: 'guided' | 'detective';
  /** the prosecutor's meeting text, shown before choosing whom to accuse */
  finaleIntro: string;
  result?: V2Result;
  /** wave 5: the co-op team (absent in solo) */
  team?: TeamView;
}

/** wave 5: per-player clocks, places, intents and private notes of a shared investigation. */
export interface TeamView {
  /** minutes each investigator has per day (by team size) */
  perPlayer: number;
  teamSize: number;
  /** the day ends when the lead ends it, or by itself once every playing member is done or out of time */
  members: TeamMemberView[];
}

export interface TeamMemberView {
  id: string;
  name: string;
  isLead: boolean;
  isYou: boolean;
  online: boolean;
  location: string | null;
  locationName: string;
  /** their own clock */
  timeLabel: string;
  used: number;
  remaining: number;
  /** pressed "done for today" or out of time */
  done: boolean;
  intent?: { kind: 'go' | 'interview' | 'lab'; target: string; label: string };
  /** the interview they hold, if any */
  questioning?: { id: string; name: string };
  /** how many items they hold privately (never what) */
  privateNotes: number;
}

export type V2EventKind =
  | 'travel' | 'inspect' | 'probe' | 'detail' | 'collect' | 'lab_submit' | 'lab_collect'
  | 'interview_start' | 'interview_leave' | 'topic' | 'press' | 'present' | 'ask'
  | 'deduce' | 'hint' | 'end_day' | 'finale_start' | 'finale_answer' | 'wait' | 'night_choice'
  /** wave 5 (co-op, all free) */
  | 'intent' | 'done' | 'share' | 'draft' | 'suggest' | 'finale_suggest' | 'handover'
  /** wave 10: POST /v2/assist { level } (free) */
  | 'assist'
  /** wave 17: POST /v2/finale/seen (free) — the viewer has read the confession */
  | 'confession_seen'
  /** W37-A (A8): POST /v2/rewind (free) — reopen the file from the start of the last day played (`outcome` = that day) */
  | 'rewind';

export interface SpokenLine {
  speakerId: string;
  speakerName: string;
  text: string;
  emotion?: Emotion;
}

/** W37-A0: outcomes of `present` (`misaimed`: the item answers another heard claim of this suspect; time spent, no patience lost) */
export type PresentOutcome = 'break' | 'caught' | 'resist' | 'wrong' | 'ended' | 'misaimed';
/** W37-A0: outcomes of `probe` (`near`: a miss close to an unfound hidden zone of that tool; costs as a miss) */
export type ProbeOutcome = 'hit' | 'miss' | 'near';
/**
 * W37-A0 (A3, B2): how a free question is asked. `neutral` is the default classifier path; `firm` adds stress and costs
 * 1 patience when it reaches nothing or repeats; `gentle` restores 1 patience once a day, no stress. Never opens a locked topic.
 */
export type AskTone = 'neutral' | 'firm' | 'gentle';

/** W37-A0: body of `POST /sessions/:id/v2/ask` (`tone` optional; absent = the classifier decides as before) */
export interface AskBody {
  suspectId: string;
  text: string;
  tone?: AskTone;
}

export interface V2Event {
  kind: V2EventKind;
  ok: boolean;
  /** game minutes charged */
  cost: number;
  message?: string;
  /**
   * probe: hit | miss Â· press: detail | advance | nothing Â· present: break | resist | wrong | ended Â·
   * present (W41-E): agrees (the item bears the claim out: free, no patience lost);
   * ask: opened | repeat | deflect Â· deduce: confirmed | wrong Â· finale_answer: won | retry | lost Â·
   * finale_start / finale_answer (last): confession | charged | weak | wrongful
   */
  outcome?: string;
  line?: SpokenLine;
  newFacts?: string[];
  newEvidence?: string[];
  newClaims?: string[];
  /** deductions that became visible */
  newDeductions?: string[];
  /** lab jobs that finished during the time this action took */
  labReady?: string[];
  /** human-readable list of what a confirmed deduction / night event opened */
  unlocked?: { kind: 'analysis' | 'topic' | 'location' | 'zone' | 'deduction'; id: string; label: string }[];
  patience?: number;
  /** present → break: composure before and after (a break always shows) */
  composure?: { from: Composure; to: Composure };
  /** press / present: the claim acted on */
  claimId?: string;
  zoneId?: string;
  detailId?: string;
  report?: DayReportView;
  result?: V2Result;
  /** wave 5, co-op: the day ended by itself after this action (everyone done); the report of the day that closed */
  dayEnded?: DayReportView;
  /** W37-A0 (A2, B5): finale_answer: the wrong item answers another round or the counter (still retry/lost) */
  misplaced?: true;
  /**
   * W41-E (P1 #8): finale_answer → retry (not misplaced): the accused's in-character reaction to the wrong answer
   * (engine pool, or the round's authored `miss`). `line` still carries the defence, as before.
   */
  missLine?: string;
  /** W37-A0 (A5, D2): deduce → wrong on a fill with ≥ 3 blanks: how many blanks of this filing hold */
  holds?: { right: number; of: number; unit?: 'card' };
  /** W37-A0 (A3, B2, B6): patience change this action caused, when it is not a plain loss (e.g. +1 on a break or a gentle question) */
  patienceDelta?: number;
  /** W37-A0 (A3, B2): ask: the tone the question was taken in */
  tone?: AskTone;
  /** W37-A0 (A3, B3): press: the press yielded the claim's authored slip (line, facts and evidence as usual) */
  slip?: true;
  /** W38-F: ask: a firm question that got nothing new added no stress, since this suspect already took one today */
  braced?: true;
}

export interface V2Response {
  view: InvestigationView;
  event: V2Event;
}

// ═══════════════════════════════════════════════════════════════ wave 11 — the daily cold case
// GET /v2/daily · POST /v2/daily/start · POST /v2/daily/answer (docs/handoff/W11-D.md). One cold case a day for
// everyone (Europe/Istanbul calendar day). No answer, explanation or proof options before the pick is right; the
// answer and the explanation arrive once the case is closed (solved or out of attempts).
// Errors: 409 `already` (closed, or that item was already tried), 409 `phase` (that day is over), 400 bad id.

export type DailyDocKind = 'log' | 'receipt' | 'statement' | 'timetable' | 'letter' | 'report' | 'ticket' | 'notice';

/** unopened: not started today · open: picking · proving: right pick, second step waiting · solved · failed */
export type DailyStatus = 'unopened' | 'open' | 'proving' | 'solved' | 'failed';

export interface DailyCaseView {
  title: string;
  premise: string;
  document: { kind: DailyDocKind; kindLabel: string; title: string; lines: { id: string; text: string }[] };
  suspect: { name: string; role: string; claim: string };
  records: { id: string; label: string; text: string }[];
  /** whether a second step ("what does it prove?") follows the right pick */
  hasProof: boolean;
}

export interface DailyPlayView {
  status: DailyStatus;
  /** every pick in order; a wrong pick is marked at once */
  picks: { id: string; ok: boolean }[];
  attemptsLeft: number;
  /** proving / solved / failed: the item that breaks the claim */
  answerId?: string;
  /** proving / solved / failed, when the case has a second step */
  proof?: { question: string; options: { id: string; text: string }[]; chosen?: string; correct?: string };
  /** solved / failed only */
  explanation?: string;
  /** solved / failed: seconds from opening to the end */
  seconds?: number;
  /** solved / failed: the spoiler-free share text, already in the request language */
  share?: string;
}

export interface DailyStreak {
  /** solved days in a row up to today (or up to yesterday while today is still open); covered days carry it over */
  current: number;
  best: number;
  solvedTotal: number;
  played: number;
  /** W25-D: days off in the bank. A missed or failed day spends one and the streak carries over. */
  daysOff: number;
  daysOffMax: number;
  /** solved days until the next day off is earned (0 when the bank is full) */
  nextDayOffIn: number;
  /** days a day off covered in the last two weeks, newest first */
  covered: string[];
  /** the last day a solve earned a day off (absent before the first one) */
  earnedOn?: string;
}

/** W25-D: one day of the week strip. `today` = today's case, not opened yet; `before` = before the player's first case. */
export interface DailyWeekDay {
  day: string;
  number: number;
  status: 'solved' | 'failed' | 'missed' | 'open' | 'today' | 'before';
  /** a day off covered this day */
  covered?: boolean;
}

export interface DailyView {
  /** the Istanbul calendar day this case belongs to, YYYY-MM-DD; send it back with every answer */
  day: string;
  /** public number: "Indicia #41" */
  number: number;
  maxAttempts: number;
  /** ms until the next cold case opens, measured when the response was made */
  msToNext: number;
  case: DailyCaseView;
  play: DailyPlayView;
  streak: DailyStreak;
  /** the last few days, newest first */
  history: { day: string; number: number; status: 'solved' | 'failed' | 'open'; attempts: number }[];
  /** W25-D: the seven days ending today, oldest first (the week strip on the daily screen and HQ) */
  week: DailyWeekDay[];
  /** W25-D: tomorrow's file, title and paper only (no case text): the hook on the result */
  tomorrow: { number: number; title: string; kindLabel: string };
}

/** What the last POST did. */
export interface DailyEvent {
  kind: 'started' | 'wrong' | 'right' | 'proved' | 'disproved' | 'failed';
}

export interface DailyResponse {
  view: DailyView;
  event: DailyEvent;
}
