// W24-P: small rules behind the moment-to-moment polish pass (docs/handoff/W24-P.md). Pure, so they are tested
// under node (logic.test.ts) and read the same on every screen that uses them.

// ── the desk's "Who can be seen" chips ───────────────────────────────────────────────────────────────────────────
/**
 * What a tap on a suspect's chip on the map does (PLAYTEST_V12 #3: it always opened People, one tap short of the
 * room). 'enter' = the interview is already open, walk back in; 'start' = they can be seen now and the time is there,
 * start the interview (the chip shows its cost first); 'people' = not now, show them on People (marked).
 */
export type ChipMove = 'enter' | 'start' | 'people';

export function suspectChipMove(o: {
  investigating: boolean; open: boolean; now: boolean; refusedToday: boolean; cost: number; remainingToday: number;
}): ChipMove {
  if (!o.investigating) return 'people';
  if (o.open) return 'enter';
  if (!o.now || o.refusedToday) return 'people';
  return o.cost <= o.remainingToday ? 'start' : 'people';
}

// ── the scene's tool rail ────────────────────────────────────────────────────────────────────────────────────────
export type RailTool = 'torch' | 'uv' | 'dust' | 'camera';
export const ALL_TOOLS: RailTool[] = ['torch', 'uv', 'dust', 'camera'];

/**
 * The tools on the rail (PLAYTEST_V12 #4: the tutorial showed four though only the torch is used). The tutorial
 * shows the torch alone; a real case shows all four. A tool the player has never picked up carries a "new" mark
 * until they do, so UV, powder and the camera are met one at a time in the first real case, not all at once.
 */
export function railTools(tutorial: boolean, tried: readonly string[]): { tool: RailTool; fresh: boolean }[] {
  const tools = tutorial ? (['torch'] as RailTool[]) : ALL_TOOLS;
  return tools.map((tool) => ({ tool, fresh: !tutorial && tool !== 'torch' && !tried.includes(toolCoachKey(tool)) }));
}
/** The prefs.coached key that remembers a tool was picked up once. */
export const toolCoachKey = (tool: RailTool) => `tool:${tool}`;

// ── the stage: one celebratory moment at a time ──────────────────────────────────────────────────────────────────
/**
 * How long each big moment owns the screen (ms from the server's reply). While one plays, overlays that can wait
 * (the Clock-star explainer, toasts) are held and come in after, so nothing lands on top of a stamp
 * (PLAYTEST_V12 #8: the Clock-star banner pushed the strip down while DEDUCTION HELD was landing).
 */
export const STAGE_MS: Partial<Record<string, number>> = {
  confirmed: 2200,    // stamp fall 220 + the sheet's reveal (message 280, unlocks 420, buttons 520) and a beat to read it
  breakthrough: 1600, // claim cracks, composure drops
  caught: 1100,       // the struck-through lie
  day: 2200,          // the night veil (VEIL_MS 1900) and its fade
  verdict: 3000,
  won: 1200,
};

/** The moment the stage is free again after these moments start at `now` (never earlier than it already was). */
export function stageUntil(prev: number, now: number, kinds: readonly string[]): number {
  let ms = 0;
  for (const k of kinds) ms = Math.max(ms, STAGE_MS[k] ?? 0);
  return ms ? Math.max(prev, now + ms) : prev;
}

// ── the day-end report ───────────────────────────────────────────────────────────────────────────────────────────
/**
 * Delays (ms) for the report's sections to come in one after another, so the day reads as a summary being laid down
 * rather than a wall of text. Capped so a long day never makes the player wait: past `cap` everything is in.
 */
export function cascade(count: number, step = 90, start = 120, cap = 900): number[] {
  return Array.from({ length: Math.max(0, count) }, (_, i) => Math.min(cap, start + i * step));
}
