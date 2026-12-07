// Public surface of the sound layer. Screens normally get sound for free through the feel layer (src/feel:
// every server event goes through `feelEvent`). Moments that are not server events (torch, tool switch, a document
// opening, a verdict star appearing) call `playSound` directly.
import { sound } from './engine';
import { FALLBACK_ROOM, LOCATION_ROOM, type RoomId, type SfxId } from './catalog';

export { sound } from './engine';
export type { SoundLogEntry } from './engine';
export { useSoundPrefs } from './prefs';
export type { MusicId, RoomId, SfxId } from './catalog';

/**
 * Plays one interface sound; never throws, silent when the player turned sound effects off. W27-D: `gain` (0..1) plays
 * it under its baked level (the confession's typed lines ring `press` at 0.3).
 */
export function playSound(id: SfxId, gain?: number): void {
  try { sound.play(id, gain); } catch { /* never break a screen over a sound */ }
}

/**
 * W37-B: the interview's tension layer (heartbeat + the room stepping down) on or off. Never throws; silent when the
 * Ambience switch is off or the room is not the interview.
 */
export function setTension(on: boolean): void {
  try { sound.setTension(on); } catch { /* never break a screen over a sound */ }
}

/** Room tone for a route inside a case (`/desk/<session>/…`); null = no room tone. */
export function roomForPath(path: string): RoomId | null {
  const m = /\/desk\/[^/]+\/(scene|interview|finale)(?:\/([^/?#]+))?/.exec(path);
  if (!m) return null;
  if (m[1] === 'scene') return LOCATION_ROOM[decodeURIComponent(m[2] ?? '')] ?? FALLBACK_ROOM;
  return 'interview';
}
