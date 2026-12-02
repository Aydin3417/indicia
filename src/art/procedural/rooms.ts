// W21-S: what each drawn room is made of. A room without a painting is drawn as a top-down ink plate: a ground (boards,
// tiles, concrete, cobbles, snow, …), a shell (walls, a fence, a deck edge over the sea, or nothing), light pools, and an
// object for every rectangle the plan or the zones give. Which object a rectangle becomes is decided here: a per-room
// hint by zone id (or by the rectangle's position, `@x,y`), else a keyword in its label (English or Turkish), else a
// tasteful generic object. A room that is not listed still gets a complete look, picked from its labels.
import { hash } from './svg';

/** Everything a rectangle can be drawn as. */
export type ObjKind =
  | 'vitrine' | 'vitrines' | 'desk' | 'pc' | 'phone' | 'printer' | 'screens' | 'logbook' | 'weather'
  | 'door' | 'firedoor' | 'shutter' | 'panel' | 'gauge' | 'fuses' | 'keypad'
  | 'drawers' | 'drawer' | 'cupboard' | 'board' | 'window' | 'entrance' | 'shelf'
  | 'bench' | 'stove' | 'thermometer' | 'ladder' | 'pegs' | 'rail' | 'lockers'
  | 'gate' | 'barrier' | 'car' | 'van' | 'vanopen' | 'cab' | 'glovebox' | 'tools' | 'slipway' | 'shop'
  | 'saw' | 'etch' | 'floor'
  | 'room' | 'deck' | 'corridor' | 'carpark' | 'quay' | 'pier' | 'yard'
  | 'generic';

export type Ground = 'boards' | 'tiles' | 'stone' | 'concrete' | 'cobbles' | 'snow' | 'lino';
export type Shell = 'walls' | 'fence' | 'deck' | 'none';

export interface Lamp { x: number; y: number; r: number; warm?: boolean; k?: number }

export interface RoomLook {
  ground: Ground;
  shell: Shell;
  outdoor?: boolean;
  /** snow lies on outdoor things (bench tops, rails, car roofs) */
  snow?: boolean;
  /** the sea beyond the shell: which sides, and (for 'bottom'/'right') from where, in 0..1 */
  sea?: { side: 'bottom' | 'right' | 'around'; from?: number };
  /** a building front along the top edge (outdoor scenes between buildings) */
  facade?: boolean;
  lamps?: Lamp[];
  /** rect → object, by zone id or `@x,y` (the rect's top-left, two decimals) */
  objects?: Record<string, ObjKind>;
}

const ROOMS: Record<string, RoomLook> = {
  // ── Nothing Was Stolen (meteorite-gallery)
  'loc-mt-gallery': {
    ground: 'stone', shell: 'walls',
    lamps: [{ x: 0.5, y: 0.45, r: 0.42, warm: true, k: 1 }, { x: 0.5, y: 0.78, r: 0.2, warm: true, k: 0.8 }, { x: 0.12, y: 0.8, r: 0.16, k: 0.5 }],
    objects: { 'z-mt-cases': 'vitrines', 'z-mt-case14': 'vitrine', 'z-mt-firedoor': 'firedoor', 'z-mt-sensor': 'panel', 'z-mt-brunnsvik': 'vitrine', 'z-mt-notice': 'entrance' },
  },
  'loc-mt-store': {
    ground: 'concrete', shell: 'walls',
    lamps: [{ x: 0.36, y: 0.22, r: 0.3, warm: true, k: 0.9 }, { x: 0.6, y: 0.5, r: 0.22, k: 0.6 }],
    objects: {
      'z-mt-drawer6': 'drawer', 'z-mt-drawer9': 'drawer', 'z-mt-cabinets': 'drawers', 'z-mt-panel': 'gauge', 'z-mt-storedoor': 'door',
      'z-mt-floor': 'floor', 'z-mt-fusebox': 'fuses', 'z-mt-bay': 'shutter', '@0.06,0.06': 'room', '@0.06,0.42': 'corridor',
    },
  },
  'loc-mt-office': {
    ground: 'boards', shell: 'walls',
    lamps: [{ x: 0.2, y: 0.2, r: 0.26, warm: true, k: 1 }, { x: 0.74, y: 0.22, r: 0.24, warm: true, k: 0.8 }, { x: 0.26, y: 0.72, r: 0.26, warm: true, k: 0.8 }],
    objects: {
      'z-mt-veradesk': 'desk', 'z-mt-pc': 'pc', 'z-mt-phone': 'phone', 'z-mt-printer': 'printer', 'z-mt-staffwall': 'board',
      'z-mt-director': 'desk', 'z-mt-window': 'window', 'z-mt-simondesk': 'desk', '@0.04,0.06': 'room', '@0.54,0.06': 'room', '@0.06,0.6': 'room',
    },
  },
  'loc-mt-quay': {
    ground: 'cobbles', shell: 'none', outdoor: true, sea: { side: 'bottom', from: 0.86 }, facade: true,
    lamps: [{ x: 0.18, y: 0.22, r: 0.22, warm: true, k: 1 }, { x: 0.78, y: 0.5, r: 0.24, warm: true, k: 0.9 }, { x: 0.46, y: 0.18, r: 0.14, k: 0.6 }],
    objects: { 'z-mt-guarddesk': 'desk', 'z-mt-shop': 'shop', 'z-mt-baydoor': 'shutter', '@0.06,0.66': 'quay' },
  },
  'loc-mt-workshop': {
    ground: 'concrete', shell: 'walls',
    lamps: [{ x: 0.22, y: 0.24, r: 0.26, warm: true, k: 1 }, { x: 0.6, y: 0.18, r: 0.18, warm: true, k: 0.8 }, { x: 0.7, y: 0.7, r: 0.28, k: 0.6 }],
    objects: { 'z-mt-saw': 'saw', 'z-mt-etch': 'etch', 'z-mt-jobbook': 'desk', 'z-mt-van': 'van' },
  },
  // ── First Snow (nordbad-pier)
  'loc-nb-deck': {
    ground: 'snow', shell: 'deck', outdoor: true, snow: true, sea: { side: 'around' },
    lamps: [{ x: 0.24, y: 0.26, r: 0.24, warm: true, k: 1 }, { x: 0.82, y: 0.48, r: 0.22, warm: true, k: 0.9 }],
    objects: {
      'z-nb-ladder': 'ladder', 'z-nb-bench': 'bench', 'z-nb-hooks': 'pegs', 'z-nb-stove': 'stove', 'z-nb-thermo': 'thermometer',
      'z-nb-rail': 'rail', '@0.06,0.1': 'room', '@0.5,0.08': 'deck',
    },
  },
  'loc-nb-club': {
    ground: 'boards', shell: 'walls',
    lamps: [{ x: 0.2, y: 0.18, r: 0.24, warm: true, k: 1 }, { x: 0.8, y: 0.5, r: 0.26, warm: true, k: 0.8 }, { x: 0.16, y: 0.78, r: 0.18, warm: true, k: 0.8 }],
    objects: {
      'z-nb-book': 'entrance', 'z-nb-desk': 'desk', 'z-nb-notice': 'board', 'z-nb-archive': 'cupboard', 'z-nb-lockers': 'lockers',
      '@0.04,0.06': 'room',
    },
  },
  'loc-nb-shore': {
    ground: 'snow', shell: 'none', outdoor: true, snow: true, sea: { side: 'bottom', from: 0.92 },
    lamps: [{ x: 0.17, y: 0.78, r: 0.2, warm: true, k: 1.1 }, { x: 0.76, y: 0.16, r: 0.16, warm: true, k: 0.8 }, { x: 0.14, y: 0.16, r: 0.14, warm: true, k: 0.7 }],
    objects: { 'z-nb-keypad': 'gate', 'z-nb-pier': 'pier', 'z-nb-barrier': 'barrier', 'z-nb-saab': 'car', 'z-nb-slipway': 'slipway', '@0.06,0.26': 'carpark' },
  },
  'loc-nb-harbour': {
    ground: 'lino', shell: 'walls',
    lamps: [{ x: 0.25, y: 0.22, r: 0.24, k: 0.8 }, { x: 0.65, y: 0.2, r: 0.24, warm: true, k: 1 }, { x: 0.25, y: 0.65, r: 0.22, warm: true, k: 0.7 }],
    objects: { 'z-nb-camera': 'screens', 'z-nb-hmlog': 'logbook', 'z-nb-station': 'weather', '@0.5,0.6': 'window' },
  },
  'loc-nb-van': {
    ground: 'concrete', shell: 'fence', outdoor: true, snow: true,
    lamps: [{ x: 0.4, y: 0.34, r: 0.32, warm: true, k: 1 }, { x: 0.5, y: 0.76, r: 0.3, k: 0.6 }],
    objects: { 'z-nb-glove': 'glovebox', 'z-nb-cab': 'cab', 'z-nb-tools': 'tools', '@0.08,0.14': 'vanopen' },
  },
};

/** Label keywords (English and Turkish, upper or lower case) → object. First match wins; order matters. */
const KEYWORDS: [RegExp, ObjKind][] = [
  [/fire ?door|yangın/i, 'firedoor'],
  [/loading|shutter|yükleme/i, 'shutter'],
  [/glove ?box|torpido/i, 'glovebox'],
  [/\bcab\b|kabin/i, 'cab'],
  [/\bvan\b|minibüs/i, 'van'],
  [/saab|\bcar\b|araba|otomobil/i, 'car'],
  [/car park|parking|otopark/i, 'carpark'],
  [/barrier|bariyer/i, 'barrier'],
  [/pier|iskele/i, 'pier'],
  [/quay|rıhtım/i, 'quay'],
  [/slipway|kızak/i, 'slipway'],
  [/deck|güverte/i, 'deck'],
  [/corridor|hall|koridor/i, 'corridor'],
  [/yard|avlu/i, 'yard'],
  [/ladder|merdiven/i, 'ladder'],
  [/gate|kapı(sı)?$/i, 'gate'],
  [/door|kapı/i, 'door'],
  [/window|pencere/i, 'window'],
  [/notice|board|pano/i, 'board'],
  [/new case|case|vitrin|display/i, 'vitrine'],
  [/drawers|çekmeceler/i, 'drawers'],
  [/drawer|çekmece/i, 'drawer'],
  [/cupboard|cabinet|dolap/i, 'cupboard'],
  [/locker|changing|soyunma/i, 'lockers'],
  [/peg|hook|çivi|kanca/i, 'pegs'],
  [/rail|korkuluk/i, 'rail'],
  [/stove|sauna|soba/i, 'stove'],
  [/thermo|termometre/i, 'thermometer'],
  [/bench|bank|tezgâh/i, 'bench'],
  [/saw|testere/i, 'saw'],
  [/etch|dağlama/i, 'etch'],
  [/camera|screen|monitor|kamera|ekran/i, 'screens'],
  [/log ?book|seyir|defter/i, 'logbook'],
  [/weather|meteoroloji/i, 'weather'],
  [/printer|yazıcı/i, 'printer'],
  [/phone|telefon/i, 'phone'],
  [/fuse|sigorta/i, 'fuses'],
  [/keypad|tuş/i, 'keypad'],
  [/panel|alarm|sensor/i, 'panel'],
  [/shop|dükkân|store front/i, 'shop'],
  [/tools|alet/i, 'tools'],
  [/entrance|giriş/i, 'entrance'],
  [/shelf|raf/i, 'shelf'],
  [/desk|masa|office|ofis/i, 'desk'],
  [/floor|zemin/i, 'floor'],
];

/** Turkish dotted / dotless i fold to a plain i on both sides, so 'MERDİVEN' and 'KAPI' match their keywords. */
const fold = (t: string) => t.replace(/[İI]/g, 'i').replace(/ı/g, 'i');
const FOLDED: [RegExp, ObjKind][] = KEYWORDS.map(([re, kind]) => [new RegExp(fold(re.source), 'i'), kind]);

/** Kinds that are a part of the floor (an area, a sub-room) rather than a thing standing on it. */
export const AREA_KINDS = new Set<ObjKind>(['room', 'deck', 'corridor', 'carpark', 'quay', 'pier', 'yard']);

export function classify(look: RoomLook, rect: { x: number; y: number; w: number; h: number; dashed?: boolean }, labels: (string | undefined)[], zoneId?: string, holdsOthers = false): ObjKind {
  const o = look.objects ?? {};
  if (zoneId && o[zoneId]) return o[zoneId];
  const at = `@${+rect.x.toFixed(2)},${+rect.y.toFixed(2)}`;
  if (o[at]) return o[at];
  const text = fold(labels.filter(Boolean).join(' '));
  for (const [re, kind] of FOLDED) if (re.test(text)) {
    // a big rectangle that holds others is the room they stand in, whatever it is called
    if (holdsOthers && !AREA_KINDS.has(kind) && kind !== 'van') return rect.dashed ? 'corridor' : 'room';
    return kind;
  }
  if (rect.dashed) return look.outdoor ? 'yard' : 'corridor';
  if (holdsOthers) return 'room';
  return 'generic';
}

/** The look of a room: hand-set, or guessed from its labels (an outdoor word makes it outdoors). */
export function roomLook(locationId: string, labels: string[]): RoomLook {
  const set = ROOMS[locationId];
  if (set) return set;
  const text = labels.join(' ');
  const h = hash(`room:${locationId}`);
  if (/pier|quay|car park|street|yard|garden|iskele|rıhtım|otopark|sokak|avlu|bahçe/i.test(text)) {
    return { ground: /snow|kar/i.test(text) ? 'snow' : 'cobbles', shell: 'none', outdoor: true };
  }
  const grounds: Ground[] = ['boards', 'tiles', 'boards', 'lino', 'concrete'];
  return { ground: grounds[h % grounds.length], shell: 'walls' };
}
