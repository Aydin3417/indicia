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
  // W27-E: the furniture of Return to Sender and Night Passage (furniture.ts)
  | 'armchair' | 'chesstable' | 'table' | 'counter' | 'sorting' | 'frame' | 'kettle' | 'tray' | 'postbox' | 'busstop'
  | 'house' | 'houselit' | 'caddy' | 'mat' | 'lantern' | 'clipboard' | 'drying' | 'lounge' | 'beds' | 'bed' | 'wardbed'
  | 'sink' | 'register' | 'rings' | 'cardindex' | 'shed' | 'boat' | 'lines' | 'signal' | 'recorder' | 'nets' | 'cliff' | 'poster'
  // W28-P: Nothing Was Stolen's furniture and set dressing
  | 'pedestal' | 'museumbench' | 'cylinders' | 'trolley' | 'crates' | 'stairs' | 'filing' | 'radiator' | 'plant' | 'lamppost'
  | 'trays' | 'drums' | 'boiler' | 'pipes' | 'easel'
  | 'room' | 'deck' | 'corridor' | 'carpark' | 'quay' | 'pier' | 'yard'
  // W27-E: areas
  | 'rug' | 'lane' | 'rocks' | 'hallway' | 'clubtables'
  | 'generic';

export type Ground = 'boards' | 'tiles' | 'stone' | 'concrete' | 'cobbles' | 'snow' | 'lino' | 'heath' | 'parquet';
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
  /**
   * W28-P: set dressing on the empty floor (0..1 of the plate, like the plan): never tappable, never on a spot (a test
   * checks it against the case's zones), drawn under the room's own objects. `side` = the wall it stands against.
   */
  decor?: Decor[];
}

export interface Decor { kind: ObjKind; x: number; y: number; w: number; h: number; side?: 't' | 'r' | 'b' | 'l' }

const ROOMS: Record<string, RoomLook> = {
  // ── Return to Sender (reperbanen-post), W27-E: hand-set so nothing in its rooms is a crossed crate or a label
  'loc-rp-study': {
    ground: 'boards', shell: 'walls',
    lamps: [{ x: 0.75, y: 0.3, r: 0.22, warm: true, k: 1.1 }, { x: 0.19, y: 0.24, r: 0.2, warm: true, k: 0.7 }, { x: 0.3, y: 0.68, r: 0.2, warm: true, k: 0.8 }],
    objects: { 'z-rp-stove': 'stove', 'z-rp-chair': 'armchair', 'z-rp-board': 'chesstable', 'z-rp-desk': 'desk', 'z-rp-drawer': 'drawer', '@0.06,0.36': 'rug' },
  },
  'loc-rp-hall': {
    ground: 'boards', shell: 'walls',
    lamps: [{ x: 0.24, y: 0.4, r: 0.2, warm: true, k: 0.9 }, { x: 0.65, y: 0.42, r: 0.26, warm: true, k: 1 }],
    objects: { '@0.06,0.1': 'hallway', '@0.5,0.1': 'room', 'z-rp-mat': 'mat', 'z-rp-phone': 'phone', 'z-rp-table': 'table', 'z-rp-caddy': 'caddy', 'z-rp-backdoor': 'door' },
  },
  'loc-rp-street': {
    ground: 'cobbles', shell: 'none', outdoor: true,
    lamps: [{ x: 0.46, y: 0.5, r: 0.2, warm: true, k: 1 }, { x: 0.72, y: 0.42, r: 0.16, warm: true, k: 0.9 }, { x: 0.8, y: 0.8, r: 0.14, k: 0.6 }],
    objects: { '@0.36,0.08': 'lane', '@0.08,0.2': 'house', 'z-rp-window9': 'houselit', 'z-rp-gate14': 'gate', 'z-rp-box': 'postbox', 'z-rp-busstop': 'busstop' },
  },
  'loc-rp-post': {
    ground: 'lino', shell: 'walls',
    lamps: [{ x: 0.3, y: 0.2, r: 0.26, warm: true, k: 1 }, { x: 0.26, y: 0.52, r: 0.24, warm: true, k: 0.8 }, { x: 0.8, y: 0.2, r: 0.14, k: 0.5 }],
    objects: { 'z-rp-counter': 'counter', 'z-rp-sorting': 'sorting', 'z-rp-staff': 'board', 'z-rp-photo': 'frame', 'z-rp-doorsign': 'door', '@0.8,0.5': 'door' },
  },
  'loc-rp-club': {
    ground: 'boards', shell: 'walls',
    lamps: [{ x: 0.35, y: 0.58, r: 0.3, warm: true, k: 1 }, { x: 0.8, y: 0.7, r: 0.16, warm: true, k: 0.8 }, { x: 0.28, y: 0.16, r: 0.2, k: 0.5 }],
    objects: { 'z-rp-scores': 'board', 'z-rp-ladder': 'poster', '@0.1,0.4': 'clubtables', 'z-rp-blitz': 'kettle' },
  },
  'loc-rp-back': {
    ground: 'lino', shell: 'walls',
    lamps: [{ x: 0.26, y: 0.2, r: 0.24, warm: true, k: 1 }, { x: 0.7, y: 0.4, r: 0.22, k: 0.5 }],
    objects: { 'z-rp-pmdesk': 'desk', 'z-rp-tray': 'tray', 'z-rp-shelf': 'shelf' },
  },
  // ── Dead Air (kaigata-radio), W33: a radio station at night (a padded studio with the record shelves, the control
  // room behind its glass, the porter's lodge, the newsroom with its fire stairs) and two homes (Peder's flat of
  // records; the Aamodts' kitchen, hall and garage on Bakkevei)
  'loc-lr-studio': {
    ground: 'boards', shell: 'walls',
    lamps: [{ x: 0.37, y: 0.38, r: 0.24, warm: true, k: 1.2 }, { x: 0.64, y: 0.37, r: 0.12, warm: true, k: 0.9 }, { x: 0.83, y: 0.72, r: 0.16, k: 0.5 }],
    objects: { 'z-lr-flask': 'table', 'z-lr-desk': 'desk', 'z-lr-chair': 'armchair', 'z-lr-basket': 'caddy', '@0.2,0.08': 'window', '@0.74,0.56': 'shelf' },
    decor: [
      { kind: 'radiator', x: 0.06, y: 0.2, w: 0.1, h: 0.04, side: 'l' }, { kind: 'poster', x: 0.8, y: 0.2, w: 0.12, h: 0.08 },
      { kind: 'recorder', x: 0.5, y: 0.76, w: 0.14, h: 0.1 },
    ],
  },
  'loc-lr-control': {
    ground: 'lino', shell: 'walls',
    lamps: [{ x: 0.35, y: 0.38, r: 0.26, warm: true, k: 1 }, { x: 0.85, y: 0.24, r: 0.14, warm: true, k: 0.8 }, { x: 0.5, y: 0.72, r: 0.16, k: 0.5 }],
    objects: { 'z-lr-console': 'panel', 'z-lr-log': 'clipboard', 'z-lr-tape': 'recorder', 'z-lr-glass': 'window' },
    decor: [
      { kind: 'filing', x: 0.08, y: 0.6, w: 0.16, h: 0.12 }, { kind: 'plant', x: 0.84, y: 0.8, w: 0.08, h: 0.08 },
      { kind: 'radiator', x: 0.4, y: 0.86, w: 0.16, h: 0.04, side: 'b' },
    ],
  },
  'loc-lr-lodge': {
    ground: 'tiles', shell: 'walls',
    lamps: [{ x: 0.23, y: 0.22, r: 0.22, warm: true, k: 1.1 }, { x: 0.52, y: 0.2, r: 0.14, warm: true, k: 0.8 }, { x: 0.5, y: 0.86, r: 0.14, k: 0.6 }],
    objects: { 'z-lr-lodgedesk': 'desk', 'z-lr-switch': 'panel', 'z-lr-rota': 'board', 'z-lr-backroom': 'room', '@0.42,0.82': 'entrance' },
    decor: [
      { kind: 'pegs', x: 0.7, y: 0.4, w: 0.2, h: 0.06 }, { kind: 'radiator', x: 0.7, y: 0.62, w: 0.16, h: 0.04 },
      { kind: 'kettle', x: 0.2, y: 0.8, w: 0.08, h: 0.06 },
    ],
  },
  'loc-lr-news': {
    ground: 'lino', shell: 'walls',
    lamps: [{ x: 0.25, y: 0.22, r: 0.22, warm: true, k: 1 }, { x: 0.84, y: 0.27, r: 0.16, warm: true, k: 0.9 }, { x: 0.18, y: 0.78, r: 0.14, k: 0.6 }, { x: 0.6, y: 0.67, r: 0.14, warm: true, k: 0.6 }],
    objects: { 'z-lr-krisdesk': 'desk', 'z-lr-pigeons': 'sorting', 'z-lr-studio1': 'room', 'z-lr-stairs': 'stairs', 'z-lr-canteen': 'board' },
    decor: [
      { kind: 'filing', x: 0.3, y: 0.4, w: 0.14, h: 0.1 }, { kind: 'printer', x: 0.5, y: 0.34, w: 0.1, h: 0.08 },
      { kind: 'plant', x: 0.84, y: 0.84, w: 0.08, h: 0.08 },
    ],
  },
  'loc-lr-flat': {
    ground: 'boards', shell: 'walls',
    lamps: [{ x: 0.48, y: 0.38, r: 0.24, warm: true, k: 1 }, { x: 0.79, y: 0.18, r: 0.12, k: 0.6 }, { x: 0.23, y: 0.69, r: 0.18, warm: true, k: 0.8 }],
    objects: { 'z-lr-cabinet': 'cupboard', 'z-lr-bureau': 'drawers', 'z-lr-radiogram': 'recorder' },
    decor: [
      { kind: 'armchair', x: 0.4, y: 0.3, w: 0.16, h: 0.14 }, { kind: 'rug', x: 0.36, y: 0.46, w: 0.3, h: 0.12 },
      { kind: 'shelf', x: 0.08, y: 0.1, w: 0.3, h: 0.06, side: 't' },
    ],
  },
  'loc-lr-house': {
    ground: 'lino', shell: 'walls',
    lamps: [{ x: 0.53, y: 0.38, r: 0.24, warm: true, k: 1.1 }, { x: 0.2, y: 0.16, r: 0.14, warm: true, k: 0.8 }, { x: 0.55, y: 0.8, r: 0.18, k: 0.5 }],
    objects: { 'z-lr-shelf': 'shelf', 'z-lr-ktable': 'table', 'z-lr-pegs': 'pegs', 'z-lr-lbureau': 'drawers', 'z-lr-bin': 'drums', 'z-lr-garage': 'shed' },
    decor: [
      { kind: 'stove', x: 0.08, y: 0.3, w: 0.14, h: 0.12 }, { kind: 'sink', x: 0.4, y: 0.1, w: 0.16, h: 0.1, side: 't' },
      { kind: 'kettle', x: 0.58, y: 0.12, w: 0.08, h: 0.06 }, { kind: 'plant', x: 0.84, y: 0.84, w: 0.08, h: 0.08 },
    ],
  },
  // ── Night Passage (skarvoy-station), W27-E
  'loc-sv-tower': {
    ground: 'stone', shell: 'walls',
    lamps: [{ x: 0.47, y: 0.31, r: 0.3, warm: true, k: 1.1 }, { x: 0.5, y: 0.85, r: 0.14, warm: true, k: 0.6 }],
    objects: { 'z-sv-lantern': 'lantern', '@0.3,0.14': 'deck', 'z-sv-gallery': 'rail', 'z-sv-clip': 'clipboard', 'z-sv-foot': 'rocks', 'z-sv-door': 'door' },
  },
  'loc-sv-house': {
    ground: 'boards', shell: 'walls',
    lamps: [{ x: 0.2, y: 0.18, r: 0.22, warm: true, k: 1 }, { x: 0.26, y: 0.66, r: 0.24, warm: true, k: 0.9 }, { x: 0.74, y: 0.82, r: 0.16, warm: true, k: 0.8 }],
    objects: { 'z-sv-office': 'desk', 'z-sv-pc': 'pc', 'z-sv-shelf': 'shelf', 'z-sv-staff': 'pegs', 'z-sv-drying': 'drying', 'z-sv-common': 'lounge', 'z-sv-dorm': 'beds', 'z-sv-jroom': 'bed' },
  },
  'loc-sv-hut': {
    ground: 'concrete', shell: 'walls',
    lamps: [{ x: 0.24, y: 0.2, r: 0.24, warm: true, k: 1 }, { x: 0.43, y: 0.47, r: 0.22, warm: true, k: 0.8 }, { x: 0.8, y: 0.58, r: 0.16, k: 0.5 }],
    objects: { 'z-sv-register': 'register', 'z-sv-strings': 'rings', 'z-sv-poster': 'poster', 'z-sv-binder': 'register', 'z-sv-nests': 'cardindex', 'z-sv-sink': 'sink' },
  },
  'loc-sv-jetty': {
    ground: 'stone', shell: 'none', outdoor: true, sea: { side: 'right', from: 0.4 },
    lamps: [{ x: 0.89, y: 0.17, r: 0.16, k: 1 }, { x: 0.18, y: 0.17, r: 0.14, warm: true, k: 0.8 }, { x: 0.23, y: 0.7, r: 0.18, warm: true, k: 0.8 }],
    objects: { 'z-sv-boatlog': 'shed', '@0.42,0.1': 'pier', 'z-sv-boat': 'boat', 'z-sv-mooring': 'lines', 'z-sv-signal': 'signal', 'z-sv-cabin': 'shed' },
  },
  'loc-sv-heath': {
    ground: 'heath', shell: 'none', outdoor: true,
    lamps: [{ x: 0.19, y: 0.67, r: 0.16, k: 0.6 }, { x: 0.5, y: 0.46, r: 0.24, k: 0.5 }],
    objects: { 'z-sv-recorder': 'recorder', 'z-sv-nets': 'nets', 'z-sv-cliff': 'cliff', 'z-sv-path': 'pier' },
  },
  'loc-sv-ward': {
    ground: 'lino', shell: 'walls',
    lamps: [{ x: 0.2, y: 0.2, r: 0.22, warm: true, k: 1 }, { x: 0.7, y: 0.6, r: 0.26, k: 0.6 }, { x: 0.44, y: 0.5, r: 0.14, k: 0.5 }],
    objects: { 'z-sv-wardlog': 'desk', 'z-sv-ward-board': 'board', 'z-sv-ward-room': 'wardbed', '@0.4,0.1': 'corridor' },
  },
  // ── Nothing Was Stolen (meteorite-gallery), W28-P: hand-set like the other two, after docs/art/meteorite.md: oak
  // parquet under two rows of lamp-lit cases, plinths and benches; a cold-lit dry store with its nitrogen, plant room,
  // trolley and stairs; offices with filing, plants, radiators and the recount table; a wet quay under street lamps;
  // the dealer's workshop with its shelves of envelopes, acid bottles and the van in a yard
  'loc-mt-gallery': {
    ground: 'parquet', shell: 'walls',
    lamps: [{ x: 0.5, y: 0.45, r: 0.3, warm: true, k: 1.1 }, { x: 0.77, y: 0.47, r: 0.1, warm: true, k: 1 }, { x: 0.5, y: 0.77, r: 0.16, warm: true, k: 1.3 }, { x: 0.19, y: 0.24, r: 0.09, warm: true, k: 0.9 }, { x: 0.79, y: 0.2, r: 0.09, warm: true, k: 0.9 }, { x: 0.15, y: 0.81, r: 0.12, k: 0.6 }],
    objects: { 'z-mt-cases': 'vitrines', 'z-mt-case14': 'vitrine', 'z-mt-firedoor': 'firedoor', 'z-mt-sensor': 'panel', 'z-mt-brunnsvik': 'vitrine', 'z-mt-notice': 'easel' },
    decor: [
      { kind: 'pedestal', x: 0.16, y: 0.2, w: 0.07, h: 0.09 }, { kind: 'pedestal', x: 0.755, y: 0.155, w: 0.07, h: 0.09 }, { kind: 'pedestal', x: 0.66, y: 0.74, w: 0.07, h: 0.09 },
      { kind: 'museumbench', x: 0.1, y: 0.46, w: 0.13, h: 0.05 }, { kind: 'museumbench', x: 0.74, y: 0.66, w: 0.14, h: 0.05 },
    ],
  },
  'loc-mt-store': {
    ground: 'concrete', shell: 'walls',
    lamps: [{ x: 0.36, y: 0.22, r: 0.3, k: 1 }, { x: 0.36, y: 0.45, r: 0.12, warm: true, k: 1.3 }, { x: 0.72, y: 0.5, r: 0.18, warm: true, k: 0.7 }, { x: 0.14, y: 0.72, r: 0.14, warm: true, k: 0.6 }, { x: 0.82, y: 0.2, r: 0.12, warm: true, k: 0.6 }],
    objects: {
      'z-mt-drawer6': 'drawer', 'z-mt-drawer9': 'drawer', 'z-mt-cabinets': 'drawers', 'z-mt-panel': 'gauge', 'z-mt-storedoor': 'door',
      'z-mt-floor': 'floor', 'z-mt-fusebox': 'fuses', 'z-mt-bay': 'shutter', '@0.06,0.06': 'room', '@0.06,0.42': 'corridor',
    },
    decor: [
      { kind: 'room', x: 0.68, y: 0.06, w: 0.28, h: 0.3 }, { kind: 'boiler', x: 0.84, y: 0.1, w: 0.1, h: 0.14 },
      { kind: 'cylinders', x: 0.49, y: 0.075, w: 0.14, h: 0.06, side: 't' },
      { kind: 'trolley', x: 0.64, y: 0.47, w: 0.12, h: 0.08 }, { kind: 'crates', x: 0.81, y: 0.66, w: 0.13, h: 0.14 },
      { kind: 'stairs', x: 0.06, y: 0.63, w: 0.16, h: 0.14 }, { kind: 'shelf', x: 0.32, y: 0.7, w: 0.34, h: 0.06, side: 'b' },
      { kind: 'pipes', x: 0.26, y: 0.88, w: 0.66, h: 0.04, side: 'b' },
    ],
  },
  'loc-mt-office': {
    ground: 'boards', shell: 'walls',
    lamps: [{ x: 0.2, y: 0.18, r: 0.22, warm: true, k: 1.2 }, { x: 0.74, y: 0.22, r: 0.24, warm: true, k: 0.9 }, { x: 0.26, y: 0.72, r: 0.24, warm: true, k: 1 }, { x: 0.52, y: 0.74, r: 0.16, k: 0.7 }, { x: 0.6, y: 0.52, r: 0.14, warm: true, k: 0.6 }],
    objects: {
      'z-mt-veradesk': 'desk', 'z-mt-pc': 'pc', 'z-mt-phone': 'phone', 'z-mt-printer': 'printer', 'z-mt-staffwall': 'board',
      'z-mt-director': 'desk', 'z-mt-window': 'window', 'z-mt-simondesk': 'desk', '@0.04,0.06': 'room', '@0.54,0.06': 'room', '@0.06,0.6': 'room',
    },
    decor: [
      { kind: 'plant', x: 0.21, y: 0.29, w: 0.06, h: 0.07 }, { kind: 'trays', x: 0.44, y: 0.64, w: 0.18, h: 0.2 },
      { kind: 'filing', x: 0.86, y: 0.62, w: 0.08, h: 0.26, side: 'r' }, { kind: 'plant', x: 0.74, y: 0.83, w: 0.06, h: 0.07 },
      { kind: 'radiator', x: 0.8, y: 0.415, w: 0.12, h: 0.03, side: 't' }, { kind: 'museumbench', x: 0.06, y: 0.52, w: 0.1, h: 0.045 },
    ],
  },
  'loc-mt-quay': {
    ground: 'cobbles', shell: 'none', outdoor: true, sea: { side: 'bottom', from: 0.86 }, facade: true,
    lamps: [{ x: 0.18, y: 0.2, r: 0.2, warm: true, k: 1.2 }, { x: 0.36, y: 0.38, r: 0.16, warm: true, k: 1 }, { x: 0.64, y: 0.27, r: 0.14, warm: true, k: 0.9 }, { x: 0.78, y: 0.5, r: 0.2, warm: true, k: 0.8 }, { x: 0.5, y: 0.92, r: 0.3, k: 0.5 }],
    objects: { 'z-mt-guarddesk': 'desk', 'z-mt-shop': 'shop', 'z-mt-baydoor': 'shutter', '@0.06,0.66': 'quay' },
    decor: [
      { kind: 'lamppost', x: 0.31, y: 0.4, w: 0.04, h: 0.05 }, { kind: 'lamppost', x: 0.59, y: 0.29, w: 0.04, h: 0.05 },
      { kind: 'bench', x: 0.36, y: 0.5, w: 0.14, h: 0.05 }, { kind: 'crates', x: 0.83, y: 0.26, w: 0.1, h: 0.1 },
      { kind: 'boat', x: 0.16, y: 0.875, w: 0.24, h: 0.06 },
    ],
  },
  'loc-mt-workshop': {
    ground: 'concrete', shell: 'walls',
    lamps: [{ x: 0.22, y: 0.22, r: 0.24, warm: true, k: 1.1 }, { x: 0.6, y: 0.18, r: 0.16, warm: true, k: 1.2 }, { x: 0.23, y: 0.48, r: 0.14, warm: true, k: 0.7 }, { x: 0.7, y: 0.7, r: 0.3, k: 0.6 }],
    objects: { 'z-mt-saw': 'saw', 'z-mt-etch': 'etch', 'z-mt-jobbook': 'desk', 'z-mt-van': 'van' },
    decor: [
      { kind: 'yard', x: 0.46, y: 0.52, w: 0.5, h: 0.42 },
      { kind: 'shelf', x: 0.74, y: 0.08, w: 0.2, h: 0.07, side: 't' }, { kind: 'drums', x: 0.4, y: 0.42, w: 0.07, h: 0.12 },
      { kind: 'tools', x: 0.08, y: 0.64, w: 0.3, h: 0.1, side: 'l' }, { kind: 'crates', x: 0.78, y: 0.3, w: 0.12, h: 0.12 },
    ],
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
  // W27-E: the newer furniture first (a 'chess table' is not a desk, a 'boardwalk' not a notice board)
  [/boardwalk/i, 'pier'],
  [/chess ?table|satranç/i, 'chesstable'],
  [/armchair|koltuk/i, 'armchair'],
  [/post ?box|posta kutusu/i, 'postbox'],
  [/bus ?stop|durak/i, 'busstop'],
  [/sorting|ayırma/i, 'sorting'],
  [/counter|gişe/i, 'counter'],
  [/photo|fotoğraf/i, 'frame'],
  [/kettle|çaydanlık/i, 'kettle'],
  [/\btray\b|tepsi/i, 'tray'],
  [/\brug\b|halı/i, 'rug'],
  [/\bmat\b|paspas/i, 'mat'],
  [/lantern|fener/i, 'lantern'],
  [/clipboard/i, 'clipboard'],
  [/drying|kurutma/i, 'drying'],
  [/common room|lounge|salon/i, 'lounge'],
  [/dormitor|yatakhane/i, 'beds'],
  [/\bbed\b|yatak/i, 'bed'],
  [/\bsink\b|lavabo|eviye/i, 'sink'],
  [/register|binder|kayıt|klasör/i, 'register'],
  [/nest cards|card index|fiş kutusu/i, 'cardindex'],
  [/boathouse|cabin|\bshed\b|kulübe|baraka/i, 'shed'],
  [/\bboat\b|tekne|sandal/i, 'boat'],
  [/mooring|\blines\b|halat/i, 'lines'],
  [/recorder|kaydedici/i, 'recorder'],
  [/\bnets?\b/i, 'nets'],
  [/cliff|uçurum/i, 'cliff'],
  [/rules|poster|afiş/i, 'poster'],
  [/rocks|kayalık/i, 'rocks'],
  [/\blane\b/i, 'lane'],
  [/\bhouse\b|no\. ?\d/i, 'house'],
  [/\btables?\b/i, 'table'],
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
export const AREA_KINDS = new Set<ObjKind>(['room', 'deck', 'corridor', 'carpark', 'quay', 'pier', 'yard', 'rug', 'lane', 'rocks', 'hallway', 'clubtables']);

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
