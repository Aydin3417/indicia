// SERVER-ONLY. First Snow — locations and plans (the code-drawn fallback until the plates exist).
// The deck and the club rooms are one building at the end of the pier (10 min between them); the shore end of the pier
// and the car park are a walk back along it (15); the harbourmaster's office is across the harbour (25); the sauna
// master's van is in his yard in town and opens only with a search warrant (40). Zones carry their own evidence.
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
    id: 'loc-nb-deck', name: L('The bathhouse: deck and sauna', 'Sauna evi: güverte ve sauna'),
    summary: L(
      'A wooden bathhouse on stilts at the end of the pier. A cedar sauna with a wood stove, and a deck open to the sea with a gated ladder going down into it. Snow on everything nobody has walked on.',
      'İskelenin ucunda kazıklar üstünde ahşap bir sauna evi. Odun sobalı, sedir kaplı bir sauna ve denize açılan, kapılı bir merdivenle suya inilen bir güverte. Kimsenin basmadığı her yer karla kaplı.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.1, w: 0.36, h: 0.32, label: L('SAUNA', 'SAUNA') },
      { t: 'rect', x: 0.1, y: 0.14, w: 0.22, h: 0.24, label: L('STOVE', 'SOBA') },
      { t: 'rect', x: 0.5, y: 0.08, w: 0.46, h: 0.84, dashed: true, label: L('DECK', 'GÜVERTE') },
      { t: 'rect', x: 0.82, y: 0.44, w: 0.1, h: 0.16, label: L('LADDER', 'MERDİVEN') },
      { t: 'rect', x: 0.62, y: 0.2, w: 0.14, h: 0.08, label: L('BENCH', 'BANK') },
      { t: 'rect', x: 0.62, y: 0.64, w: 0.14, h: 0.08, label: L('PEGS', 'ÇİVİLER') },
      { t: 'rect', x: 0.6, y: 0.82, w: 0.3, h: 0.06, label: L('RAIL', 'KORKULUK') },
      { t: 'door', x: 0.42, y: 0.3, r: 0.06, angle: 0 },
      { t: 'body', x: 0.78, y: 0.52, angle: 90 },
      { t: 'text', x: 0.84, y: 0.03, text: L('SEA →', 'DENİZ →') },
      { t: 'text', x: 0.08, y: 0.8, text: L('← CLUB ROOMS', '← KULÜP ODALARI') },
    ],
    hotspots: [
      { id: 'h-nb-gate', label: L('Ladder gate', 'Merdiven kapısı'), x: 0.87, y: 0.5, reveals: ['ev-nb-gatelog'], description: L('The coded gate at the top of the ladder, and its log.', 'Merdivenin başındaki şifreli kapı ve kaydı.') },
      { id: 'h-nb-hooks', label: L('Boat hook', 'Kanca'), x: 0.69, y: 0.68, reveals: ['ev-nb-hook'], description: L('The long boat hook on its peg.', 'Çivisinde asılı uzun kanca.') },
      { id: 'h-nb-thermo', label: L('Thermometer', 'Termometre'), x: 0.37, y: 0.18, reveals: ['ev-nb-thermo'], description: L('The sauna’s connected thermometer.', 'Saunanın ağa bağlı termometresi.') },
    ],
    v2: { travel: 15 },
  },
  {
    id: 'loc-nb-club', name: L('The club rooms', 'Kulüp odaları'),
    summary: L(
      'The landward half of the bathhouse: a narrow entrance with the members’ book on a shelf, a changing room with numbered pegs, and the chairman’s office with a window on the pier.',
      'Sauna evinin karaya bakan yarısı: üye defterinin bir rafta durduğu dar bir giriş, numaralı askıları olan bir soyunma odası ve penceresi iskeleye bakan başkanın ofisi.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.04, y: 0.06, w: 0.54, h: 0.3, label: L('OFFICE', 'OFİS') },
      { t: 'rect', x: 0.06, y: 0.08, w: 0.3, h: 0.2, label: L('DESK', 'MASA') },
      { t: 'rect', x: 0.4, y: 0.08, w: 0.16, h: 0.2, label: L('CUPBOARD', 'DOLAP') },
      { t: 'rect', x: 0.4, y: 0.5, w: 0.2, h: 0.06, label: L('NOTICES', 'PANO') },
      { t: 'rect', x: 0.66, y: 0.3, w: 0.28, h: 0.4, label: L('CHANGING ROOM', 'SOYUNMA ODASI') },
      { t: 'rect', x: 0.06, y: 0.7, w: 0.2, h: 0.14, label: L('ENTRANCE', 'GİRİŞ') },
      { t: 'door', x: 0.04, y: 0.8, r: 0.06, angle: 0 },
      { t: 'door', x: 0.3, y: 0.36, r: 0.06, angle: 270 },
      { t: 'text', x: 0.7, y: 0.85, text: L('DECK →', 'GÜVERTE →') },
    ],
    hotspots: [
      { id: 'h-nb-book', label: L('Members’ book', 'Üye defteri'), x: 0.16, y: 0.77, reveals: ['ev-nb-book'], description: L('The book every member signs in and out of.', 'Her üyenin giriş çıkışını yazdığı defter.') },
    ],
    v2: { travel: 15 },
  },
  {
    id: 'loc-nb-shore', name: L('The pier gate and the car park', 'İskele kapısı ve otopark'),
    summary: L(
      'The landward end of the north pier: a steel gate with a keypad, a hundred and twenty metres of planks out to the bathhouse, the harbour car park with its barrier, and along the shore a concrete slipway under a lamp.',
      'Kuzey iskelesinin kara ucu: tuş takımlı çelik bir kapı, sauna evine uzanan yüz yirmi metre tahta, bariyerli liman otoparkı ve kıyı boyunca bir lambanın altında beton bir kızak.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.7, y: 0.1, w: 0.12, h: 0.12, label: L('GATE', 'KAPI') },
      { t: 'rect', x: 0.84, y: 0.24, w: 0.1, h: 0.66, dashed: true, label: L('PIER', 'İSKELE') },
      { t: 'rect', x: 0.06, y: 0.1, w: 0.16, h: 0.12, label: L('BARRIER', 'BARİYER') },
      { t: 'rect', x: 0.06, y: 0.26, w: 0.6, h: 0.4, dashed: true, label: L('CAR PARK', 'OTOPARK') },
      { t: 'rect', x: 0.3, y: 0.4, w: 0.14, h: 0.12, label: L('SAAB', 'SAAB') },
      { t: 'rect', x: 0.06, y: 0.72, w: 0.24, h: 0.2, label: L('SLIPWAY', 'KIZAK') },
      { t: 'text', x: 0.82, y: 0.96, text: L('↓ BATHHOUSE', '↓ SAUNA EVİ') },
    ],
    hotspots: [
      { id: 'h-nb-keypad', label: L('Pier gate', 'İskele kapısı'), x: 0.76, y: 0.16, reveals: ['ev-nb-keypad'], description: L('The keypad on the pier gate.', 'İskele kapısındaki tuş takımı.') },
      { id: 'h-nb-barrier', label: L('Car park barrier', 'Otopark bariyeri'), x: 0.14, y: 0.16, reveals: ['ev-nb-barrier'], description: L('The barrier camera and its log.', 'Bariyer kamerası ve kaydı.') },
    ],
    v2: { travel: 20 },
  },
  {
    id: 'loc-nb-harbour', name: L('The harbourmaster’s office', 'Liman başkanlığı ofisi'),
    summary: L(
      'A warm room above the fish quay with a window on the whole harbour: camera screens, a logbook open on the desk, and the weather station’s printer chattering in the corner.',
      'Balık rıhtımının üstünde, bütün limanı gören bir pencereli sıcak bir oda: kamera ekranları, masada açık duran bir seyir defteri ve köşede tıkırdayan meteoroloji istasyonunun yazıcısı.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.1, y: 0.1, w: 0.3, h: 0.24, label: L('CAMERAS', 'KAMERALAR') },
      { t: 'rect', x: 0.5, y: 0.1, w: 0.3, h: 0.2, label: L('LOGBOOK', 'SEYİR DEFTERİ') },
      { t: 'rect', x: 0.1, y: 0.5, w: 0.3, h: 0.3, label: L('WEATHER', 'METEOROLOJİ') },
      { t: 'rect', x: 0.5, y: 0.6, w: 0.4, h: 0.06, label: L('WINDOW', 'PENCERE') },
      { t: 'door', x: 0.96, y: 0.8, r: 0.06, angle: 180 },
    ],
    hotspots: [
      { id: 'h-nb-camera', label: L('Harbour cameras', 'Liman kameraları'), x: 0.25, y: 0.22, reveals: ['ev-nb-camera'], description: L('The night recording of camera 3, the slipway.', '3 numaralı kameranın, kızağın gece kaydı.') },
    ],
    v2: { travel: 40 },
  },
  {
    // opens with the signed search warrant (granted with "The morning sauna")
    id: 'loc-nb-van', name: L('Viggo Strand’s van and yard', 'Viggo Strand’ın minibüsü ve avlusu'),
    summary: L(
      'A plumber’s yard behind a terraced house in town: pipe offcuts, a gas bottle, and a white van with STRAND RØR on the door, still wet where the snow slid off it.',
      'Şehirde sıra evlerden birinin arkasında bir tesisatçı avlusu: boru artıkları, bir gaz tüpü ve kapısında STRAND RØR yazan, karı kayıp gitmiş yerleri hâlâ ıslak beyaz bir minibüs.',
    ),
    requires: { evidence: ['ev-nb-warrant'] },
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.14, w: 0.64, h: 0.4, label: L('VAN', 'MİNİBÜS') },
      { t: 'rect', x: 0.1, y: 0.2, w: 0.3, h: 0.3, label: L('CAB', 'KABİN') },
      { t: 'rect', x: 0.5, y: 0.2, w: 0.16, h: 0.14, label: L('GLOVEBOX', 'TORPİDO') },
      { t: 'rect', x: 0.1, y: 0.6, w: 0.8, h: 0.3, label: L('TOOLS', 'ALETLER') },
    ],
    hotspots: [
      { id: 'h-nb-glove', label: L('Glovebox', 'Torpido'), x: 0.58, y: 0.27, reveals: ['ev-nb-letter'], description: L('The van’s glovebox.', 'Minibüsün torpidosu.') },
    ],
    v2: { travel: 45 },
  },
];
