// Every sound the game can play. The files are rendered offline (scripts/sound/render-sfx.ts, modal synthesis) or
// built from free recordings (scripts/sound/build-rooms.py) and measured with `ear` before they land here
// (docs/handoff/L.md). Levels are baked into the files: everyday -24 LUFS, quiet -26, moment -20, lab -18, reward -15;
// room tones -34 LUFS in the file and played at ROOM_GAIN on top.
// W23-A (docs/handoff/W23-A.md): every location bed is -30 LUFS in the file (scripts/sound/loudness.py holds them
// there), the motif cues -24 LUFS; the heard levels are set here (ROOM_GAIN, BED_TRIM, MUSIC_GAIN).
// Wave 7: the app ships AAC .m4a files encoded from the WAV masters in assets/audio/master/ by
// scripts/sound/encode.py, which verifies length, alignment, loudness, true peak and the room-tone loop seams.

export type SfxId =
  | 'fact' | 'press' | 'resist' | 'patience' | 'wrong' | 'retry' | 'star_dim' | 'tool' | 'torch_on' | 'torch_off'
  | 'uv_on' | 'page' | 'lab' | 'day' | 'night' | 'lost' | 'verdict_bad' | 'breakthrough' | 'confirmed' | 'won'
  | 'star' | 'verdict' | 'caught' | 'rank'
  // W28-S: the office (scripts/sound/render-sfx.ts): typewriter, stamps, paper, clock, brass, teleprinter
  | 'key' | 'key2' | 'key3' | 'carriage' | 'stamp' | 'stamp2' | 'stamp3' | 'slide' | 'rustle' | 'folder' | 'tab'
  | 'tick' | 'knob' | 'teleprinter';

export type RoomId =
  | 'workshop' | 'interview' | 'gallery' | 'quiet'
  // W23-A: procedural beds (scripts/sound/build-beds.py)
  | 'harbour' | 'snow' | 'coast' | 'museum' | 'radio' | 'cottage' | 'rain' | 'ward';

/** W23-A: the motif cues (scripts/sound/build-music.py). One-shots, never under an interview or dialogue. */
export type MusicId = 'theme' | 'night' | 'verdict_resolved' | 'verdict_unresolved';

export interface SfxDef {
  source: number;
  /** seconds; used to time the room-tone duck */
  dur: number;
  /** higher wins when the voice limit is reached */
  priority: number;
  /** how many copies may overlap (rapid repeats) */
  voices: number;
}

/* eslint-disable @typescript-eslint/no-require-imports */
export const SFX: Record<SfxId, SfxDef> = {
  fact: { source: require('../../assets/audio/sfx/fact.m4a'), dur: 0.38, priority: 2, voices: 2 },
  press: { source: require('../../assets/audio/sfx/press.m4a'), dur: 0.26, priority: 1, voices: 2 },
  resist: { source: require('../../assets/audio/sfx/resist.m4a'), dur: 0.3, priority: 2, voices: 1 },
  patience: { source: require('../../assets/audio/sfx/patience.m4a'), dur: 0.4, priority: 3, voices: 1 },
  wrong: { source: require('../../assets/audio/sfx/wrong.m4a'), dur: 0.4, priority: 3, voices: 1 },
  retry: { source: require('../../assets/audio/sfx/retry.m4a'), dur: 0.28, priority: 2, voices: 1 },
  star_dim: { source: require('../../assets/audio/sfx/star_dim.m4a'), dur: 0.3, priority: 3, voices: 2 },
  tool: { source: require('../../assets/audio/sfx/tool.m4a'), dur: 0.16, priority: 0, voices: 2 },
  torch_on: { source: require('../../assets/audio/sfx/torch_on.m4a'), dur: 0.2, priority: 0, voices: 1 },
  torch_off: { source: require('../../assets/audio/sfx/torch_off.m4a'), dur: 0.2, priority: 0, voices: 1 },
  uv_on: { source: require('../../assets/audio/sfx/uv_on.m4a'), dur: 0.9, priority: 1, voices: 1 },
  page: { source: require('../../assets/audio/sfx/page.m4a'), dur: 0.38, priority: 1, voices: 2 },
  lab: { source: require('../../assets/audio/sfx/lab.m4a'), dur: 0.95, priority: 3, voices: 1 },
  day: { source: require('../../assets/audio/sfx/day.m4a'), dur: 2.4, priority: 4, voices: 1 },
  night: { source: require('../../assets/audio/sfx/night.m4a'), dur: 2.4, priority: 4, voices: 1 },
  lost: { source: require('../../assets/audio/sfx/lost.m4a'), dur: 1.0, priority: 4, voices: 1 },
  verdict_bad: { source: require('../../assets/audio/sfx/verdict_bad.m4a'), dur: 2.4, priority: 5, voices: 1 },
  breakthrough: { source: require('../../assets/audio/sfx/breakthrough.m4a'), dur: 1.4, priority: 4, voices: 1 },
  confirmed: { source: require('../../assets/audio/sfx/confirmed.m4a'), dur: 1.7, priority: 4, voices: 1 },
  won: { source: require('../../assets/audio/sfx/won.m4a'), dur: 1.1, priority: 4, voices: 1 },
  star: { source: require('../../assets/audio/sfx/star.m4a'), dur: 0.85, priority: 4, voices: 3 },
  verdict: { source: require('../../assets/audio/sfx/verdict.m4a'), dur: 2.3, priority: 5, voices: 1 },
  // W18-J: the contradiction sting (everyday tier) and the rank-up roll (moment tier); scripts/sound/render-sfx.ts
  caught: { source: require('../../assets/audio/sfx/caught.m4a'), dur: 0.42, priority: 3, voices: 1 },
  rank: { source: require('../../assets/audio/sfx/rank.m4a'), dur: 1.6, priority: 5, voices: 1 },
  // W28-S: the office set. Quiet tier (-26 LUFS in the file) unless noted; the heard level is set in SFX_GAIN below.
  key: { source: require('../../assets/audio/sfx/key.m4a'), dur: 0.07, priority: 0, voices: 2 },
  key2: { source: require('../../assets/audio/sfx/key2.m4a'), dur: 0.07, priority: 0, voices: 2 },
  key3: { source: require('../../assets/audio/sfx/key3.m4a'), dur: 0.07, priority: 0, voices: 2 },
  carriage: { source: require('../../assets/audio/sfx/carriage.m4a'), dur: 0.62, priority: 1, voices: 1 }, // everyday
  stamp: { source: require('../../assets/audio/sfx/stamp.m4a'), dur: 0.3, priority: 2, voices: 1 }, // everyday
  stamp2: { source: require('../../assets/audio/sfx/stamp2.m4a'), dur: 0.3, priority: 2, voices: 1 }, // everyday
  stamp3: { source: require('../../assets/audio/sfx/stamp3.m4a'), dur: 0.3, priority: 2, voices: 1 }, // everyday
  slide: { source: require('../../assets/audio/sfx/slide.m4a'), dur: 0.36, priority: 1, voices: 1 },
  rustle: { source: require('../../assets/audio/sfx/rustle.m4a'), dur: 0.3, priority: 1, voices: 1 },
  folder: { source: require('../../assets/audio/sfx/folder.m4a'), dur: 0.34, priority: 1, voices: 1 },
  tab: { source: require('../../assets/audio/sfx/tab.m4a'), dur: 0.18, priority: 1, voices: 2 },
  tick: { source: require('../../assets/audio/sfx/tick.m4a'), dur: 0.06, priority: 0, voices: 2 },
  knob: { source: require('../../assets/audio/sfx/knob.m4a'), dur: 0.09, priority: 0, voices: 2 },
  teleprinter: { source: require('../../assets/audio/sfx/teleprinter.m4a'), dur: 1.8, priority: 3, voices: 1 }, // notify
};

/**
 * W28-S: the heard level of each interface sound, in one table (linear player volume on top of the level baked into
 * the file; 1 when absent). A call's own `gain` multiplies this. Measured heard levels (file LUFS + 20·log10 gain):
 *  - page 0.8 → -26 LUFS: the desk's paper was reported as too loud next to the finds (-24);
 *  - tab 0.7 → -29: the desk tab change, which happens all the time (was `page` at full level);
 *  - key 0.55 → -31: a typewriter key repeats every ~95 ms, so it sits well under any single cue;
 *  - carriage 0.6 → -28.5; tick 0.5 → -32 (the clock is felt, not heard); knob 0.8 → -28;
 *  - stamp 0.9 → -25: a stamp is a medium moment, a hair under a find;
 *  - teleprinter 0.85 → -19.4: the lab result, just under the old lab bell (-18) because the chatter is denser.
 */
export const SFX_GAIN: Partial<Record<SfxId, number>> = {
  page: 0.8,
  tab: 0.7,
  key: 0.55, key2: 0.55, key3: 0.55,
  carriage: 0.6,
  tick: 0.5,
  knob: 0.8,
  stamp: 0.9, stamp2: 0.9, stamp3: 0.9,
  teleprinter: 0.85,
};

/** W28-S: ids that are one sound with takes: `playSound('key')` plays one of them, never the same take twice running. */
export const SFX_TAKES: Partial<Record<SfxId, SfxId[]>> = {
  key: ['key', 'key2', 'key3'],
  stamp: ['stamp', 'stamp2', 'stamp3'],
};

export const ROOMS: Record<RoomId, number> = {
  workshop: require('../../assets/audio/rooms/workshop.m4a'),
  interview: require('../../assets/audio/rooms/interview.m4a'),
  gallery: require('../../assets/audio/rooms/gallery.m4a'),
  quiet: require('../../assets/audio/rooms/quiet.m4a'),
  harbour: require('../../assets/audio/rooms/harbour.m4a'),
  snow: require('../../assets/audio/rooms/snow.m4a'),
  coast: require('../../assets/audio/rooms/coast.m4a'),
  museum: require('../../assets/audio/rooms/museum.m4a'),
  radio: require('../../assets/audio/rooms/radio.m4a'),
  cottage: require('../../assets/audio/rooms/cottage.m4a'),
  rain: require('../../assets/audio/rooms/rain.m4a'),
  ward: require('../../assets/audio/rooms/ward.m4a'),
};

export interface MusicDef {
  source: number;
  /** seconds (the file's length; the cue ends by itself) */
  dur: number;
}

export const MUSIC: Record<MusicId, MusicDef> = {
  theme: { source: require('../../assets/audio/music/theme.m4a'), dur: 27.0 },
  night: { source: require('../../assets/audio/music/night.m4a'), dur: 15.5 },
  verdict_resolved: { source: require('../../assets/audio/music/verdict_resolved.m4a'), dur: 13.5 },
  verdict_unresolved: { source: require('../../assets/audio/music/verdict_unresolved.m4a'), dur: 13.5 },
};
/* eslint-enable @typescript-eslint/no-require-imports */

/** Player volume for room tones. W23-A: the files are -30 LUFS now (were -34), so 0.62 → 0.39 keeps the heard level at
 * about -38 LUFS (everyday cues sit ~14 LU above). */
export const ROOM_GAIN = 0.39;
/** Per-bed trim on top of ROOM_GAIN (linear). `quiet` keeps its designed 3 LU step under the other beds (wave 6);
 * the open-air beds sit 1.5 dB under a room so wind never reads as noise over the scene. */
export const BED_TRIM: Partial<Record<RoomId, number>> = { quiet: 0.71, coast: 0.84, snow: 0.84, radio: 0.84 };
/** Room tone level while a cue plays (≈ -8 dB). */
export const DUCK = 0.4;
/** Room tone level while a music cue plays (≈ -6 dB): the motif sits on the room, it does not fight it. */
export const MUSIC_DUCK = 0.5;
/** Player volume for music (file -24 LUFS → about -29 LUFS heard: under the everyday cues, over the room). */
export const MUSIC_GAIN = 0.56;
/** Music under an interface cue (≈ -4 dB). */
export const MUSIC_UNDER_SFX = 0.63;
/** Crossfade between room tones and the fade of music in and out (equal-power, ms). The ask was ≥ 600 ms. */
export const XFADE_MS = 900;
/** The duck goes down this fast and comes back this slowly (ms). */
export const DUCK_ATTACK_MS = 90;
export const DUCK_RELEASE_MS = 600;
/** At most this many interface sounds at once; a new one replaces the lowest-priority voice. */
export const MAX_VOICES = 4;

/**
 * Which bed belongs to which scene location (case data: server/cases/*). One table for every case; unknown
 * locations fall back to FALLBACK_ROOM (a still room — no clock, no weather — so a new case never sounds wrong).
 * The interview room and the finale always have `interview` (src/sound/index.ts roomForPath).
 */
export const LOCATION_ROOM: Record<string, RoomId> = {
  // tutorial (first-watch) and kessler
  'loc-gallery': 'gallery',
  'loc-workshop': 'workshop',
  'loc-office': 'workshop', // kessler's front office (also fennick's yard office: same id)
  'loc-vault': 'workshop',
  'loc-back': 'workshop',
  // wave 6: the side trips are closed, carpeted rooms — no pendulum clock (P's request)
  'loc-varga': 'quiet',
  'loc-clara': 'quiet',
  'loc-bank': 'quiet',
  'loc-pawn': 'quiet',
  // fennick — Ash and Glaze: the burnt studio and the yard in the rain, the Harbour Club and Dahl's house indoors
  'loc-studio': 'rain',
  'loc-yard': 'rain',
  'loc-club': 'rain',
  'loc-kranz': 'quiet',
  'loc-house': 'rain',
  // meteorite — Nothing Was Stolen: the hall and the store under it, the offices, the quay outside
  'loc-mt-gallery': 'museum',
  'loc-mt-store': 'museum',
  'loc-mt-office': 'quiet',
  'loc-mt-quay': 'harbour',
  'loc-mt-workshop': 'workshop',
  // nordbad — First Snow: the pier in snow, the harbourmaster on the water
  'loc-nb-deck': 'snow',
  'loc-nb-shore': 'snow',
  'loc-nb-van': 'snow',
  'loc-nb-club': 'quiet',
  'loc-nb-harbour': 'harbour',
  // skarvoy — Night Passage: wind round the lighthouse, gulls, the station house, the ward in town
  'loc-sv-tower': 'coast',
  'loc-sv-heath': 'coast',
  'loc-sv-hut': 'coast',
  'loc-sv-jetty': 'harbour',
  'loc-sv-house': 'cottage',
  'loc-sv-ward': 'ward',
  // reperbanen — Return to Sender: the study and kitchen of a wooden house, the lane above the harbour, the post office,
  // the chess club over a bakery
  'loc-rp-study': 'cottage',
  'loc-rp-hall': 'cottage',
  'loc-rp-street': 'harbour',
  'loc-rp-post': 'quiet',
  'loc-rp-back': 'quiet',
  'loc-rp-club': 'quiet',
  // voicemail — The Voicemail: the keeper's cottage, the causeway, the quay, the big house, the radio station
  'loc-vm-cottage': 'cottage',
  'loc-vm-causeway': 'coast',
  'loc-vm-harbour': 'harbour',
  'loc-vm-house': 'rain',
  'loc-vm-radio': 'radio',
  // kaigata — The Last Request: Radio Hallstedt (studio, control room, newsroom), the porter's lodge, two homes
  'loc-lr-studio': 'radio',
  'loc-lr-control': 'radio',
  'loc-lr-news': 'radio',
  'loc-lr-lodge': 'quiet',
  'loc-lr-flat': 'cottage',
  'loc-lr-house': 'cottage',
};

/**
 * W37-B (DYNAMICS_AUDIT B6): the interview's tension layer. While the suspect is at composure "breaking", the room tone
 * steps down to TENSION_DUCK and a slow procedural heartbeat (scripts/sound/build-beds.py `pulse`, -30 LUFS in the
 * file, 66 bpm, nothing above 330 Hz) loops under it at PULSE_GAIN. Heard levels (`ear`, docs/handoff/W37-B.md): the
 * interview room -38.2 LUFS → -42.6 ducked; the heartbeat -41.1 LUFS, so it is felt just over the hushed room and sits
 * 17 LU under every everyday cue (-24). It fades in and out over XFADE_MS and follows the Ambience switch.
 */
/* eslint-disable @typescript-eslint/no-require-imports */
export const PULSE: number = require('../../assets/audio/rooms/pulse.m4a');
/* eslint-enable @typescript-eslint/no-require-imports */
export const PULSE_GAIN = 0.28;
/** The room tone's level under the heartbeat (≈ -4.4 dB). */
export const TENSION_DUCK = 0.6;

/** The bed for a location nobody mapped yet. */
export const FALLBACK_ROOM: RoomId = 'quiet';
