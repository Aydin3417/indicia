// Playback for Indicia's sound (wave 4). One app-lifetime engine on top of expo-audio:
//  - interface sounds: preloaded players (one per sound, more created on demand up to `voices`), a global voice
//    limit with priorities, and a duck of the room tone while a cue plays;
//  - room tones: seamless AAC loops (.m4a, sample-exact via the MP4 edit list; scripts/sound/encode.py), loaded on
//    first use, crossfaded when the room changes, faded by a 50 ms ticker;
//  - W23-A: twelve location beds, equal-power crossfades of XFADE_MS (900 ms) on a scene change, a linear duck
//    (DUCK_ATTACK_MS down, DUCK_RELEASE_MS back) under every cue, and a music channel: one-shot motif cues that wait
//    for a moment sting to finish, duck the room under them, step down under later cues, fade out in XFADE_MS and
//    are stopped whenever the interview room comes up (never under dialogue);
//  - silent when the app is in the background (AppState), off-switches in Settings (src/sound/prefs.ts);
//  - iOS: `playsInSilentMode: false`, so the ring/silent switch mutes the game like any other UI sound;
//  - web: browsers refuse audio before the first user gesture, so nothing plays until one (pointer/key/touch)
//    has happened; nothing here ever throws into the caller.
import { AppState, Platform, type AppStateStatus } from 'react-native';
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import {
  BED_TRIM, DUCK, DUCK_ATTACK_MS, DUCK_RELEASE_MS, MAX_VOICES, MUSIC, MUSIC_DUCK, MUSIC_GAIN, MUSIC_UNDER_SFX, PULSE, PULSE_GAIN,
  ROOMS, ROOM_GAIN, SFX, SFX_GAIN, SFX_TAKES, TENSION_DUCK, XFADE_MS, type MusicId, type RoomId, type SfxId,
} from './catalog';
import { useSoundPrefs } from './prefs';

export interface SoundLogEntry {
  /** ms since the engine started */
  t: number;
  kind: 'sfx' | 'room' | 'music' | 'pulse';
  id: string;
  /** what happened: played / or why not */
  result: 'played' | 'set' | 'off' | 'locked' | 'background' | 'not-ready' | 'dropped' | 'error' | 'stop' | 'queued';
}

interface Voice { id: SfxId; player: AudioPlayer; until: number; priority: number }

interface MusicState { id: MusicId; at: number; player?: AudioPlayer; startedAt?: number; stopping?: boolean }

const now = () => Date.now();
const ROOM_IDS = Object.keys(ROOMS) as RoomId[];
/** Interface cues at or above this priority are "moments" (day, night, verdict, …): music waits for them to end. */
const MOMENT = 4;
/** A queued music cue that could not start within this long after its time is dropped (it would come too late). */
const MUSIC_STALE_MS = 12000;

class SoundEngine {
  private started = false;
  private t0 = now();
  private unlocked = Platform.OS !== 'web';
  private suspended = false;
  private pools: Partial<Record<SfxId, AudioPlayer[]>> = {};
  private cursor: Partial<Record<SfxId, number>> = {};
  private voices: Voice[] = [];
  private rooms: Partial<Record<RoomId, AudioPlayer>> = {};
  /** crossfade position per bed, 0..1 (the heard gain is sin(env·π/2): equal power) */
  private env = Object.fromEntries(ROOM_IDS.map((id) => [id, 0])) as Record<RoomId, number>;
  private playing = Object.fromEntries(ROOM_IDS.map((id) => [id, false])) as Record<RoomId, boolean>;
  private wanted: RoomId | null = null;
  private duckUntil = 0;
  /** W27-D: the end of a hold's duck (holdDuck), 0 when none */
  private heldDuck = 0;
  /** the room's duck factor and the music's own step-down under cues, both moved linearly in tick() */
  private duck = 1;
  private musicDuck = 1;
  private lastTick = now();
  /** a moment cue scheduled with later() holds music back until it has sounded */
  private momentUntil = 0;
  private music: MusicState | null = null;
  private musicEnv = 0;
  private musicPlayers: Partial<Record<MusicId, AudioPlayer>> = {};
  private musicOnce = new Set<MusicId>();
  private ticker: ReturnType<typeof setInterval> | null = null;
  /** W37-B: the tension layer (heartbeat + room duck) is wanted / its fade position 0..1 / its player */
  private tension = false;
  private tensionEnv = 0;
  private pulse: AudioPlayer | null = null;
  private pulsePlaying = false;
  private readonly entries: SoundLogEntry[] = [];

  /** Idempotent: audio mode, prefs, preloading, lifecycle listeners. Safe to call from render paths. */
  start(): void {
    if (this.started) return;
    this.started = true;
    this.t0 = now();
    try {
      if (Platform.OS !== 'web') {
        setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers', shouldPlayInBackground: false }).catch(() => undefined);
      }
      useSoundPrefs.getState().hydrate().then(() => this.apply()).catch(() => undefined);
      useSoundPrefs.subscribe((s, prev) => {
        if (prev.sfx && !s.sfx) this.stopVoices();
        if (prev.music && !s.music) this.stopMusic();
        if (s.ambience !== prev.ambience || s.ready !== prev.ready) this.apply();
      });
      AppState.addEventListener('change', (st: AppStateStatus) => this.onAppState(st));
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        const unlock = () => {
          if (this.unlocked) return;
          this.unlocked = true;
          for (const ev of ['pointerdown', 'keydown', 'touchend'] as const) window.removeEventListener(ev, unlock, true);
          this.apply();
          this.preload();
        };
        for (const ev of ['pointerdown', 'keydown', 'touchend'] as const) window.addEventListener(ev, unlock, true);
        if (__DEV__) (globalThis as { __indiciaSound?: unknown }).__indiciaSound = { log: this.entries, engine: this, prefs: useSoundPrefs };
      }
      // preload one player per interface sound; the room tones load when first needed (they are larger).
      // Web (wave 6): not before the first gesture — nothing can play until then, and 22 WAVs (≈1.8 MB) used to be
      // fetched on the very first screen, competing with the briefing's art on a phone connection. (Wave 7: the
      // files are AAC now, 276 KB for all 22.)
      if (Platform.OS !== 'web') this.preload();
    } catch {
      // audio unavailable on this device: the game stays silent
    }
  }

  private preloaded = false;
  private preload(): void {
    if (this.preloaded) return;
    this.preloaded = true;
    try {
      for (const id of Object.keys(SFX) as SfxId[]) this.pool(id);
    } catch { /* silent */ }
  }

  /**
   * Plays one interface sound now (if the player allows sound effects and the app is in front). W27-D: `gain` (0..1,
   * default 1) plays the file under its baked level, e.g. the confession's carriage bell is `press` at 0.3 (≈ -10 dB,
   * about -34 LUFS heard: just over the room tone, well under every everyday cue).
   */
  play(asked: SfxId, gain = 1): void {
    this.start();
    // W28-S: a sound with takes (key, stamp) plays one of them, never the same take twice in a row
    const id = this.take(asked);
    const prefs = useSoundPrefs.getState();
    if (!prefs.ready) return this.log('sfx', id, 'not-ready');
    if (!prefs.sfx) return this.log('sfx', id, 'off');
    if (this.suspended) return this.log('sfx', id, 'background');
    if (!this.unlocked) return this.log('sfx', id, 'locked');
    const def = SFX[id];
    try {
      const t = now();
      this.voices = this.voices.filter((v) => v.until > t);
      if (this.voices.length >= MAX_VOICES) {
        const weakest = this.voices.reduce((a, b) => (b.priority < a.priority ? b : a));
        if (weakest.priority > def.priority) return this.log('sfx', id, 'dropped');
        try { weakest.player.pause(); } catch { /* already gone */ }
        this.voices = this.voices.filter((v) => v !== weakest);
      }
      const player = this.voice(id);
      this.voices = this.voices.filter((v) => v.player !== player);
      // W28-S: the per-id level (catalog SFX_GAIN) times the caller's own gain
      player.volume = Math.max(0, Math.min(1, gain * (SFX_GAIN[id] ?? 1)));
      player.seekTo(0).catch(() => undefined);
      player.play();
      this.voices.push({ id, player, until: t + def.dur * 1000, priority: def.priority });
      this.duckUntil = Math.max(this.duckUntil, t + Math.min(def.dur, 1.2) * 1000);
      this.tick();
      this.ensureTicker();
      this.log('sfx', id, 'played');
    } catch {
      this.log('sfx', id, 'error');
    }
  }

  /**
   * W27-D: duck the room tone for `ms` (hold to charge: the room holds its breath while the finger is down). Ends
   * early with releaseDuck(); a cue that is still sounding keeps its own duck.
   */
  holdDuck(ms: number): void {
    this.start();
    this.heldDuck = now() + Math.max(0, ms);
    this.duckUntil = Math.max(this.duckUntil, this.heldDuck);
    this.tick();
    this.ensureTicker();
  }

  releaseDuck(): void {
    if (!this.heldDuck) return;
    const t = now();
    // give back only the part of the duck the hold asked for, not a cue's own
    const cue = this.voices.filter((v) => v.until > t).reduce((m, v) => Math.max(m, v.until), 0);
    if (this.duckUntil === this.heldDuck) this.duckUntil = Math.min(this.duckUntil, Math.max(t, cue));
    this.heldDuck = 0;
    this.ensureTicker();
  }

  /** Plays `id` after `ms` (cue sequences such as day → night). */
  later(id: SfxId, ms: number): void {
    const def = SFX[id];
    if (def.priority >= MOMENT) this.momentUntil = Math.max(this.momentUntil, now() + ms + def.dur * 1000);
    setTimeout(() => this.play(id), ms);
  }

  /**
   * W23-A: plays a motif cue once, `delayMs` from now and not before any moment cue (day, night, verdict sting) has
   * finished. `once`: at most once per app launch (the headquarters theme). Off with the Music switch.
   */
  playMusic(id: MusicId, delayMs = 0, once = false): void {
    this.start();
    const prefs = useSoundPrefs.getState();
    if (prefs.ready && !prefs.music) return this.log('music', id, 'off');
    if (once && this.musicOnce.has(id)) return this.log('music', id, 'dropped');
    // only the verdict may sound in the finale's room, and only on its own beat (after the confession, never under it)
    if (this.wanted === 'interview' && id !== 'verdict_resolved' && id !== 'verdict_unresolved') return this.log('music', id, 'dropped');
    if (this.music && this.music.id === id && !this.music.stopping) return;
    if (this.music) this.stopMusic();
    if (once) this.musicOnce.add(id);
    this.music = { id, at: now() + delayMs };
    this.log('music', id, 'queued');
    this.ensureTicker();
  }

  /** Fades the music out (XFADE_MS); `id` given: only if that cue is the one playing or queued. */
  stopMusic(id?: MusicId): void {
    const m = this.music;
    if (!m || (id && m.id !== id)) return;
    if (!m.player) { this.music = null; return; }
    m.stopping = true;
    this.log('music', m.id, 'stop');
    this.ensureTicker();
  }

  /** The cue sounding now (not fading out), if any. */
  get musicPlaying(): MusicId | null { return this.music?.startedAt && !this.music.stopping ? this.music.id : null; }

  /** The room tone that should be under the current screen; null for none. */
  setRoom(room: RoomId | null): void {
    this.start();
    if (room === this.wanted) return;
    this.wanted = room;
    // never music under an interview: the motif belongs to headquarters, the report and the verdict
    if (room === 'interview') this.stopMusic();
    this.log('room', room ?? 'none', room ? 'set' : 'stop');
    this.apply();
  }

  get room(): RoomId | null { return this.wanted; }

  /**
   * W37-B (DYNAMICS_AUDIT B6): the interview's tension layer at composure "breaking": the room tone steps down to
   * TENSION_DUCK and the heartbeat loops under it, both faded over XFADE_MS. Plays only in the interview room, with the
   * Ambience switch on and the app in front; the interview screen turns it off when it leaves.
   */
  setTension(on: boolean): void {
    this.start();
    if (on === this.tension) return;
    this.tension = on;
    this.log('pulse', 'heartbeat', on ? 'set' : 'stop');
    this.ensureTicker();
  }

  /** The tension layer's state (for the browser check): wanted, and its fade position 0..1. */
  get tensionState(): { on: boolean; level: number } { return { on: this.tension, level: this.tensionEnv }; }

  /** Whether the heartbeat should be sounding now. */
  private pulseOn(): boolean {
    const prefs = useSoundPrefs.getState();
    return this.tension && prefs.ready && prefs.ambience && !this.suspended && this.unlocked && this.wanted === 'interview';
  }

  /** Recent decisions (newest last): for tests and the browser check (`globalThis.__indiciaSound.log` on web dev). */
  history(): readonly SoundLogEntry[] { return this.entries; }

  // ── internals ──────────────────────────────────────────────────────────────

  private lastTake: Partial<Record<SfxId, SfxId>> = {};
  private take(id: SfxId): SfxId {
    const takes = SFX_TAKES[id];
    if (!takes?.length) return id;
    const pool = takes.length > 1 ? takes.filter((x) => x !== this.lastTake[id]) : takes;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    this.lastTake[id] = pick;
    return pick;
  }

  private log(kind: SoundLogEntry['kind'], id: string, result: SoundLogEntry['result']) {
    this.entries.push({ t: now() - this.t0, kind, id, result });
    if (this.entries.length > 80) this.entries.splice(0, this.entries.length - 80);
  }

  private pool(id: SfxId): AudioPlayer[] {
    let p = this.pools[id];
    if (!p) {
      p = [createAudioPlayer(SFX[id].source)];
      this.pools[id] = p;
    }
    return p;
  }

  /** A player for `id` that is not mid-sound if possible; grows the pool up to the sound's `voices`. */
  private voice(id: SfxId): AudioPlayer {
    const pool = this.pool(id);
    const t = now();
    const busy = new Set(this.voices.filter((v) => v.id === id && v.until > t).map((v) => v.player));
    const free = pool.find((p) => !busy.has(p));
    if (free) return free;
    if (pool.length < SFX[id].voices) {
      const p = createAudioPlayer(SFX[id].source);
      pool.push(p);
      return p;
    }
    const i = ((this.cursor[id] ?? 0) + 1) % pool.length;
    this.cursor[id] = i;
    return pool[i];
  }

  private roomPlayer(id: RoomId): AudioPlayer {
    let p = this.rooms[id];
    if (!p) {
      p = createAudioPlayer(ROOMS[id]);
      p.loop = true;
      p.volume = 0;
      this.rooms[id] = p;
    }
    return p;
  }

  /** Whether bed `id` should be sounding now. */
  private on(id: RoomId): boolean {
    const prefs = useSoundPrefs.getState();
    return prefs.ready && prefs.ambience && !this.suspended && this.unlocked && this.wanted === id;
  }

  /** Re-evaluates what should be sounding and starts the fader. */
  private apply(): void {
    try {
      for (const id of ROOM_IDS) {
        if (this.on(id) && !this.playing[id]) {
          const p = this.roomPlayer(id);
          p.play();
          this.playing[id] = true;
        }
      }
      this.ensureTicker();
    } catch {
      // ignore: a room tone failing must never break the screen
    }
  }

  private ensureTicker() {
    if (this.ticker) return;
    this.lastTick = now();
    this.ticker = setInterval(() => this.tick(), 50);
  }

  /** True while a moment cue is sounding or scheduled: music waits. */
  private momentBusy(t: number): boolean {
    return t < this.momentUntil || this.voices.some((v) => v.until > t && v.priority >= MOMENT);
  }

  private musicPlayer(id: MusicId): AudioPlayer {
    let p = this.musicPlayers[id];
    if (!p) {
      p = createAudioPlayer(MUSIC[id].source);
      p.loop = false;
      this.musicPlayers[id] = p;
    }
    return p;
  }

  /** Music, one step: queued → started → ended or faded out. Returns true when there is nothing left to do. */
  private tickMusic(t: number, dt: number): boolean {
    const m = this.music;
    if (!m) return true;
    const prefs = useSoundPrefs.getState();
    try {
      if (!m.player) {
        if (prefs.ready && !prefs.music) { this.music = null; return true; }
        if (t - m.at > MUSIC_STALE_MS) { this.log('music', m.id, 'dropped'); this.music = null; return true; }
        if (t < m.at || !prefs.ready || this.suspended || !this.unlocked || this.momentBusy(t)) return false;
        const p = this.musicPlayer(m.id);
        this.musicEnv = 1; // the cues carry their own entry; only the exit is faded
        this.musicDuck = t < this.duckUntil ? MUSIC_UNDER_SFX : 1;
        p.volume = MUSIC_GAIN * this.musicDuck;
        p.seekTo(0).catch(() => undefined);
        p.play();
        m.player = p;
        m.startedAt = t;
        this.log('music', m.id, 'played');
        return false;
      }
      const ended = t - (m.startedAt ?? t) > MUSIC[m.id].dur * 1000 + 200;
      if (m.stopping) this.musicEnv = Math.max(0, this.musicEnv - dt / XFADE_MS);
      const target = t < this.duckUntil ? MUSIC_UNDER_SFX : 1;
      const span = 1 - MUSIC_UNDER_SFX;
      this.musicDuck = target < this.musicDuck
        ? Math.max(target, this.musicDuck - (span * dt) / DUCK_ATTACK_MS)
        : Math.min(target, this.musicDuck + (span * dt) / DUCK_RELEASE_MS);
      const g = Math.sin((this.musicEnv * Math.PI) / 2);
      m.player.volume = Math.max(0, Math.min(1, MUSIC_GAIN * g * this.musicDuck));
      if (ended || this.musicEnv === 0) {
        m.player.pause();
        this.music = null;
        this.musicEnv = 0;
        return true;
      }
    } catch {
      this.music = null;
      return true;
    }
    return false;
  }

  /**
   * One fader step (50 ms ticker): beds crossfade linearly over XFADE_MS on an equal-power curve; the duck goes down
   * in DUCK_ATTACK_MS under a cue and comes back in DUCK_RELEASE_MS; a playing music cue holds the room at MUSIC_DUCK.
   */
  private tick() {
    const t = now();
    const dt = Math.min(200, Math.max(1, t - this.lastTick));
    this.lastTick = t;
    let settled = this.tickMusic(t, dt);
    const musicOn = !!this.music?.player && !this.music.stopping;
    const target = (t < this.duckUntil ? DUCK : 1) * (musicOn ? MUSIC_DUCK : 1);
    const span = 1 - DUCK * MUSIC_DUCK;
    this.duck = target < this.duck
      ? Math.max(target, this.duck - (span * dt) / DUCK_ATTACK_MS)
      : Math.min(target, this.duck + (span * dt) / DUCK_RELEASE_MS);
    if (this.duck !== target) settled = false;
    // W37-B: the tension layer fades on its own equal-power envelope; the room steps down under it
    const tGoal = this.pulseOn() ? 1 : 0;
    this.tensionEnv = tGoal > this.tensionEnv ? Math.min(1, this.tensionEnv + dt / XFADE_MS) : Math.max(0, this.tensionEnv - dt / XFADE_MS);
    if (this.tensionEnv !== tGoal) settled = false;
    const tg = Math.sin((this.tensionEnv * Math.PI) / 2);
    const roomTension = 1 - (1 - TENSION_DUCK) * tg;
    this.tickPulse(tg);
    for (const id of ROOM_IDS) {
      const p = this.rooms[id];
      if (!p) continue;
      const goal = this.on(id) ? 1 : 0;
      const cur = this.env[id];
      const next = goal > cur ? Math.min(1, cur + dt / XFADE_MS) : Math.max(0, cur - dt / XFADE_MS);
      if (next !== goal) settled = false;
      this.env[id] = next;
      try {
        p.volume = Math.max(0, Math.min(1, ROOM_GAIN * (BED_TRIM[id] ?? 1) * Math.sin((next * Math.PI) / 2) * this.duck * roomTension));
        if (next === 0 && this.playing[id]) { p.pause(); this.playing[id] = false; }
      } catch { /* player released */ }
    }
    if (t < this.duckUntil) settled = false;
    if (settled && this.ticker) { clearInterval(this.ticker); this.ticker = null; }
  }

  /** W37-B: the heartbeat's player follows the tension envelope (`g`, equal-power) and ducks under cues like the room. */
  private tickPulse(g: number) {
    try {
      if (g > 0 && !this.pulsePlaying) {
        if (!this.pulse) {
          this.pulse = createAudioPlayer(PULSE);
          this.pulse.loop = true;
        }
        this.pulse.volume = 0;
        this.pulse.play();
        this.pulsePlaying = true;
        this.log('pulse', 'heartbeat', 'played');
      }
      if (!this.pulse) return;
      this.pulse.volume = Math.max(0, Math.min(1, PULSE_GAIN * g * this.duck));
      if (g === 0 && this.pulsePlaying) { this.pulse.pause(); this.pulsePlaying = false; }
    } catch { /* a heartbeat failing must never break the screen */ }
  }

  private stopVoices() {
    for (const v of this.voices) { try { v.player.pause(); } catch { /* gone */ } }
    this.voices = [];
  }

  private onAppState(st: AppStateStatus) {
    const away = st !== 'active';
    if (away === this.suspended) return;
    this.suspended = away;
    if (away) {
      // cut at once: timers may be throttled in the background, so no fade
      this.stopVoices();
      for (const id of ROOM_IDS) {
        const p = this.rooms[id];
        if (!p) continue;
        try { p.pause(); p.volume = 0; } catch { /* gone */ }
        this.playing[id] = false;
        this.env[id] = 0;
      }
      // a cue cut off in the background is not resumed: coming back into a half-finished motif sounds broken
      if (this.music?.player) { try { this.music.player.pause(); } catch { /* gone */ } }
      if (this.pulse && this.pulsePlaying) { try { this.pulse.pause(); this.pulse.volume = 0; } catch { /* gone */ } }
      this.pulsePlaying = false;
      this.tensionEnv = 0;
      this.music = null;
      this.musicEnv = 0;
      if (this.ticker) { clearInterval(this.ticker); this.ticker = null; }
    } else {
      this.apply();
    }
  }
}

export const sound = new SoundEngine();
