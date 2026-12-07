// SERVER-ONLY. Ash and Glaze — locations, plans (the code-drawn fallback until the plates exist) and v1 hotspots.
// Every hotspot here stands for a v2 zone (zone.hotspotId) and carries the evidence that zone reveals.
import type { CaseDefinition, PlanShape } from '../../engine/types.ts';
import { L } from '../text.ts';

const box = (x1: number, y1: number, x2: number, y2: number): PlanShape[] => [
  { t: 'wall', x1, y1, x2, y2: y1 },
  { t: 'wall', x1: x2, y1, x2, y2 },
  { t: 'wall', x1: x2, y1: y2, x2: x1, y2 },
  { t: 'wall', x1, y1: y2, x2: x1, y2: y1 },
];

export const locations: CaseDefinition['locations'] = [
  {
    id: 'loc-studio', name: L('The studio (Unit 4)', 'Atölye (4 numara)', 'Die Werkstatt (Nr. 4)'),
    summary: L(
      'A long whitewashed workshop, black now from the far end inwards. The big kiln, the glaze bench, the drying racks, a back door onto the yard.',
      'Uzun, badanalı bir atölye; dip taraftan içeriye doğru kapkara. Büyük fırın, sır tezgâhı, kurutma rafları ve avluya açılan bir arka kapı.',
      'Eine lange, weiß gekalkte Werkstatt, vom hinteren Ende her jetzt schwarz. Der große Brennofen, der Glasurtisch, die Trockenregale, eine Hintertür zum Hof.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.1, w: 0.16, h: 0.18, label: L('KILN', 'FIRIN', 'OFEN') },
      { t: 'rect', x: 0.3, y: 0.1, w: 0.3, h: 0.1, label: L('GLAZE BENCH', 'SIR TEZGÂHI', 'GLASURTISCH') },
      { t: 'rect', x: 0.66, y: 0.14, w: 0.26, h: 0.36, label: L('DRYING RACKS', 'KURUTMA RAFLARI', 'TROCKENREGALE') },
      { t: 'rect', x: 0.56, y: 0.4, w: 0.07, h: 0.08, label: L('HEATER', 'ISITICI', 'RADIATOR') },
      { t: 'rect', x: 0.06, y: 0.4, w: 0.1, h: 0.34, label: L('SECONDS', 'ISKARTA', 'AUSSCHUSS') },
      { t: 'rect', x: 0.8, y: 0.7, w: 0.14, h: 0.18, label: L('SINK', 'LAVABO', 'SPÜLE') },
      { t: 'door', x: 0.51, y: 0.94, r: 0.07, angle: 270 },
      { t: 'text', x: 0.44, y: 0.98, text: L('YARD ↓', 'AVLU ↓', 'HOF ↓') },
    ],
    hotspots: [
      {
        id: 'h-fy-racks', label: L('Drying racks', 'Kurutma rafları', 'Trockenregale'), x: 0.79, y: 0.32, reveals: ['ev-burnpattern', 'ev-debris'],
        description: L(
          'Three steel racks, buckled by the heat. On the wall behind them the soot climbs in a sharp V from floor level.',
          'Isıdan eğrilmiş üç çelik raf. Arkalarındaki duvarda is, yer hizasından keskin bir V çizerek yükseliyor.',
          'Drei Stahlregale, von der Hitze verbogen. An der Wand dahinter steigt der Ruß in einem scharfen V von Bodenhöhe auf.',
        ),
      },
      {
        id: 'h-fy-kiln', label: L('The big kiln', 'Büyük fırın', 'Der große Ofen'), x: 0.16, y: 0.19, reveals: ['ev-kilnpots'],
        description: L(
          'A front-loading electric kiln, its door shut. The paint is blistered on one side only — the side facing the racks.',
          'Önden yüklemeli elektrikli bir fırın, kapağı kapalı. Boyası yalnızca bir yanda kabarmış — raflara bakan yanda.',
          'Ein elektrischer Frontlader, die Tür geschlossen. Der Lack ist nur auf einer Seite aufgeworfen – auf der Seite zu den Regalen.',
        ),
      },
      {
        id: 'h-fy-heater', label: L('Space heater', 'Isıtıcı', 'Radiator'), x: 0.6, y: 0.44, reveals: ['ev-heater'],
        description: L('An old oil-filled heater stands right against the racks, its cord running to the wall.', 'Eski bir yağlı ısıtıcı rafların dibinde duruyor; kablosu duvara uzanıyor.', 'Ein alter Ölradiator steht direkt an den Regalen, das Kabel läuft zur Wand.'),
      },
      {
        id: 'h-fy-backdoor', label: L('Back door', 'Arka kapı', 'Hintertür'), x: 0.51, y: 0.87, reveals: ['ev-notice'],
        description: L(
          'A steel door onto the yard. The lock is whole. A typed notice is taped to the inside.',
          'Avluya açılan çelik bir kapı. Kilit sağlam. İç tarafına daktiloyla yazılmış bir duyuru yapıştırılmış.',
          'Eine Stahltür zum Hof. Das Schloss ist unversehrt. Innen klebt ein getippter Aushang.',
        ),
      },
    ],
  },
  {
    id: 'loc-yard', name: L('Fennick Yard', 'Fennick Avlusu', 'Fennick Yard'),
    summary: L(
      'Cobbles still wet from the hoses. The iron gate with its keypad, the bakery’s lit window, the landlord’s brick shed, a gutter running past Unit 4’s back door.',
      'Hortumlardan hâlâ ıslak arnavutkaldırımı. Tuş takımlı demir kapı, fırıncının ışıklı penceresi, ev sahibinin tuğla kulübesi ve 4 numaranın arka kapısının önünden geçen bir oluk.',
      'Pflaster, noch nass von den Schläuchen. Das Eisentor mit dem Tastenfeld, das erleuchtete Fenster der Bäckerei, der Backsteinschuppen des Vermieters, eine Rinne an der Hintertür von Nr. 4 entlang.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.42, w: 0.08, h: 0.14, label: L('GATE', 'KAPI', 'TOR') },
      { t: 'rect', x: 0.2, y: 0.7, w: 0.16, h: 0.18, label: L('SHED', 'KULÜBE', 'SCHUPPEN') },
      { t: 'rect', x: 0.08, y: 0.1, w: 0.24, h: 0.16, label: L('UNIT 1 · BAKERY', '1 · FIRIN', 'NR. 1 · BÄCKEREI') },
      { t: 'rect', x: 0.4, y: 0.1, w: 0.22, h: 0.16, label: L('UNIT 0 · OFFICE', '0 · OFİS', 'NR. 0 · BÜRO') },
      { t: 'rect', x: 0.84, y: 0.3, w: 0.1, h: 0.4, label: L('UNIT 4', '4 NUMARA', 'NR. 4') },
      { t: 'rect', x: 0.66, y: 0.6, w: 0.18, h: 0.05, dashed: true, label: L('GUTTER', 'OLUK', 'RINNE') },
      { t: 'door', x: 0.84, y: 0.5, r: 0.06, angle: 180 },
      { t: 'text', x: 0.02, y: 0.62, text: L('← LANE', '← SOKAK', '← GASSE') },
    ],
    hotspots: [
      {
        id: 'h-fy-gate', label: L('Gate keypad', 'Kapı tuş takımı', 'Tastenfeld am Tor'), x: 0.1, y: 0.49, reveals: ['ev-gatelog'],
        description: L('A keypad on the iron gate. The fire service’s technician has opened its controller; a paper strip hangs out.', 'Demir kapıda bir tuş takımı. İtfaiyenin teknisyeni kumanda kutusunu açmış; dışarı bir kâğıt şerit sarkıyor.', 'Ein Tastenfeld am Eisentor. Der Techniker der Feuerwehr hat die Steuerung geöffnet; ein Papierstreifen hängt heraus.'),
      },
      {
        id: 'h-fy-shed', label: L('The landlord’s shed', 'Ev sahibinin kulübesi', 'Schuppen des Vermieters'), x: 0.28, y: 0.79, reveals: ['ev-battery'],
        description: L('A brick shed, padlocked. Salt, ladders, paint — and the lamp oil for the yard lanterns.', 'Asma kilitli tuğla bir kulübe. Tuz, merdivenler, boya — ve avlu fenerlerinin gaz yağı.', 'Ein Backsteinschuppen mit Vorhängeschloss. Streusalz, Leitern, Farbe – und das Lampenöl für die Hoflaternen.'),
      },
      {
        id: 'h-fy-gutter', label: L('Gutter', 'Oluk', 'Rinne'), x: 0.75, y: 0.62, reveals: ['ev-cap', 'ev-matchbook'],
        description: L('The drain gutter past Unit 4’s back door, full of black water from the hoses.', '4 numaranın arka kapısının önünden geçen oluk; hortumlardan gelen kara suyla dolu.', 'Die Abflussrinne an der Hintertür von Nr. 4, voll schwarzem Wasser aus den Schläuchen.'),
      },
    ],
  },
  {
    id: 'loc-office', name: L('The yard office (Unit 0)', 'Avlu ofisi (0 numara)', 'Das Hofbüro (Nr. 0)'),
    summary: L(
      'Oskar Dahl’s office over the gate: a recorder for the yard camera, a key cabinet, a heavy desk, a wall of lease files.',
      'Oskar Dahl’ın kapının üstündeki ofisi: avlu kamerasının kayıt cihazı, bir anahtar dolabı, ağır bir masa, bir duvar dolusu kira dosyası.',
      'Oskar Dahls Büro über dem Tor: ein Rekorder für die Hofkamera, ein Schlüsselschrank, ein schwerer Schreibtisch, eine Wand voller Mietakten.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.7, y: 0.12, w: 0.2, h: 0.12, label: L('RECORDER', 'KAYIT CİHAZI', 'REKORDER') },
      { t: 'rect', x: 0.08, y: 0.12, w: 0.1, h: 0.2, label: L('KEYS', 'ANAHTARLAR', 'SCHLÜSSEL') },
      { t: 'rect', x: 0.36, y: 0.4, w: 0.3, h: 0.18, label: L('DESK', 'MASA', 'SCHREIBTISCH') },
      { t: 'rect', x: 0.08, y: 0.6, w: 0.16, h: 0.28, label: L('FILES', 'DOSYALAR', 'AKTEN') },
      { t: 'door', x: 0.96, y: 0.7, r: 0.07, angle: 180 },
    ],
    hotspots: [
      {
        id: 'h-ho-recorder', label: L('Camera recorder', 'Kamera kayıt cihazı', 'Kamerarekorder'), x: 0.8, y: 0.18, reveals: ['ev-dvr'],
        description: L('A grey recorder box under the window, one cable running out to the yard camera.', 'Pencerenin altında gri bir kayıt cihazı; tek bir kablo avlu kamerasına gidiyor.', 'Ein grauer Rekorder unter dem Fenster, ein einziges Kabel läuft hinaus zur Hofkamera.'),
      },
      {
        id: 'h-ho-desk', label: L('Desk', 'Masa', 'Schreibtisch'), x: 0.51, y: 0.49, reveals: ['ev-contract', 'ev-codelist'],
        description: L('A heavy desk with a locked drawer. The warrant opens it.', 'Kilitli çekmeceli ağır bir masa. Arama kararıyla açılıyor.', 'Ein schwerer Schreibtisch mit verschlossener Schublade. Der Beschluss öffnet sie.'),
      },
      {
        id: 'h-ho-files', label: L('Lease files', 'Kira dosyaları', 'Mietakten'), x: 0.16, y: 0.74, reveals: ['ev-lease'],
        description: L('One box file per unit. Unit 4’s is the thickest.', 'Her birim için bir dosya kutusu. En kalını 4 numaranınki.', 'Ein Ordner pro Einheit. Der von Nr. 4 ist der dickste.'),
      },
    ],
  },
  {
    id: 'loc-club', name: L('The Harbour Club', 'Harbour Club', 'Der Harbour Club'),
    summary: L(
      'Brass, leather and old ship portraits on Ostkai. Last night the Shipowners’ Society held its autumn dinner here.',
      'Ostkai’de pirinç, deri ve eski gemi portreleri. Dün gece Armatörler Derneği güz yemeğini burada verdi.',
      'Messing, Leder und alte Schiffsporträts am Ostkai. Gestern Abend gab der Reederverein hier sein Herbstessen.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.1, w: 0.2, h: 0.2, label: L('CLOAKROOM', 'VESTİYER', 'GARDEROBE') },
      { t: 'rect', x: 0.4, y: 0.08, w: 0.5, h: 0.12, label: L('BAR', 'BAR', 'BAR') },
      { t: 'rect', x: 0.4, y: 0.4, w: 0.24, h: 0.2, label: L('SEATING PLAN', 'OTURMA PLANI', 'TISCHORDNUNG') },
      { t: 'rect', x: 0.06, y: 0.36, w: 0.2, h: 0.12, dashed: true, label: L('CORRIDOR', 'KORİDOR', 'GANG') },
      { t: 'rect', x: 0.08, y: 0.7, w: 0.16, h: 0.14, label: L('DOOR', 'KAPI', 'TÜR') },
      { t: 'door', x: 0.04, y: 0.77, r: 0.07, angle: 0 },
    ],
    hotspots: [
      {
        id: 'h-hc-cloak', label: L('Cloakroom', 'Vestiyer', 'Garderobe'), x: 0.16, y: 0.2, reveals: ['ev-cloakbook'],
        description: L('Numbered hooks, a cloakroom book open on the counter.', 'Numaralı askılar; tezgâhta açık bir vestiyer defteri.', 'Nummerierte Haken, auf dem Tresen ein aufgeschlagenes Garderobenbuch.'),
      },
      {
        id: 'h-hc-door', label: L('Doorman’s lectern', 'Kapı görevlisinin kürsüsü', 'Pult des Portiers'), x: 0.16, y: 0.77, reveals: ['ev-taxibook'],
        description: L('The doorman’s lectern: an umbrella stand, a radio, the taxi book.', 'Kapı görevlisinin kürsüsü: bir şemsiyelik, bir telsiz, taksi defteri.', 'Das Pult des Portiers: ein Schirmständer, ein Funkgerät, das Taxibuch.'),
      },
    ],
    v2: { travel: 45 },
  },
  {
    // a side road: opens once Bram has named the dealer (instead of waiting for the night or the lab)
    id: 'loc-kranz', name: L('Kranz Antiques, Ostkai', 'Kranz Antika, Ostkai', 'Kranz Antiquitäten, Ostkai'),
    summary: L(
      'A narrow shop crammed to the ceiling with other people’s heirlooms. A back room with a card table and a door camera.',
      'Tavana kadar başkalarının aile yadigârlarıyla dolu dar bir dükkân. Arkada iskambil masalı bir oda ve bir kapı kamerası.',
      'Ein schmaler Laden, bis unter die Decke voll mit den Erbstücken anderer Leute. Hinten ein Raum mit Spieltisch und Türkamera.',
    ),
    requires: { statements: ['s-bram-seconds'] },
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.5, y: 0.5, w: 0.3, h: 0.2, label: L('BACK TABLE', 'ARKA MASA', 'HINTERER TISCH') },
      { t: 'rect', x: 0.1, y: 0.56, w: 0.2, h: 0.16, label: L('CRATE', 'KASA', 'KISTE') },
      { t: 'rect', x: 0.08, y: 0.08, w: 0.84, h: 0.12, label: L('SHELVES', 'RAFLAR', 'REGALE') },
      { t: 'door', x: 0.96, y: 0.6, r: 0.07, angle: 180 },
    ],
    hotspots: [
      {
        id: 'h-kr-table', label: L('Back table', 'Arka masa', 'Hinterer Tisch'), x: 0.65, y: 0.6, reveals: ['ev-kranz'],
        description: L('A card table, two glasses, a receipt book and the screen of the door camera.', 'Bir iskambil masası, iki kadeh, bir makbuz defteri ve kapı kamerasının ekranı.', 'Ein Spieltisch, zwei Gläser, ein Quittungsblock und der Bildschirm der Türkamera.'),
      },
    ],
    v2: { travel: 45 },
  },
  {
    id: 'loc-house', name: L('Dahl’s house, Strandvej', 'Dahl’ın evi, Strandvej', 'Dahls Haus, Strandvej'),
    summary: L(
      'A white villa on the shore road, everything in its place. A hall stand, a study, a garden going down to the water.',
      'Sahil yolunda beyaz bir villa; her şey yerli yerinde. Bir portmanto, bir çalışma odası, denize inen bir bahçe.',
      'Eine weiße Villa an der Uferstraße, alles an seinem Platz. Eine Garderobe in der Diele, ein Arbeitszimmer, ein Garten, der bis ans Wasser reicht.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.4, w: 0.2, h: 0.3, label: L('HALL', 'ANTRE', 'DIELE') },
      { t: 'rect', x: 0.5, y: 0.12, w: 0.28, h: 0.18, label: L('STUDY', 'ÇALIŞMA ODASI', 'ARBEITSZIMMER') },
      { t: 'rect', x: 0.7, y: 0.66, w: 0.16, h: 0.2, dashed: true, label: L('GARDEN', 'BAHÇE', 'GARTEN') },
      { t: 'rect', x: 0.4, y: 0.7, w: 0.2, h: 0.18, label: L('GARAGE', 'GARAJ', 'GARAGE') },
      { t: 'door', x: 0.04, y: 0.55, r: 0.07, angle: 0 },
    ],
    hotspots: [],
    // wave 13: opens with the signed warrant (ev-warrant), not the moment the timeline is filed
    requires: { evidence: ['ev-warrant'] },
    v2: { travel: 45 },
  },
];
