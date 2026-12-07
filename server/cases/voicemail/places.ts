// SERVER-ONLY. The Voicemail — locations, plans (the code-drawn fallback until the plates exist) and v1 hotspots.
// A hotspot stands for a v2 zone (zone.hotspotId) and carries the evidence that zone reveals; only the zones that
// reveal a document need one.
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
    id: 'loc-vm-cottage', name: L('The keeper’s cottage, Skarnes Point', 'Fener bekçisinin evi, Skarnes Burnu', 'Das Wärterhaus, Landzunge Skarnes'),
    summary: L(
      'Whitewashed stone, one room downstairs and a stair as steep as a ladder. A sea window on the ferry lane, a desk, a kitchen table, the hall by the door. Tape on the flagstones at the foot of the stairs.',
      'Badanalı taş bir ev: aşağıda tek oda ve el merdiveni kadar dik bir merdiven. Feribot yoluna bakan bir deniz penceresi, bir çalışma masası, mutfak masası, kapının yanında antre. Merdivenin dibindeki taşların üstünde şerit.',
      'Weiß gekalkter Stein, unten ein einziger Raum und eine Treppe, steil wie eine Leiter. Ein Fenster zum Fahrwasser der Fähre, ein Schreibtisch, ein Küchentisch, der Flur an der Tür. Absperrband auf den Steinplatten am Fuß der Treppe.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.07, y: 0.1, w: 0.22, h: 0.14, label: L('DESK', 'MASA', 'SCHREIBTISCH') },
      { t: 'rect', x: 0.38, y: 0.1, w: 0.12, h: 0.54, label: L('STAIRS ↑', 'MERDİVEN ↑', 'TREPPE ↑') },
      { t: 'rect', x: 0.58, y: 0.07, w: 0.24, h: 0.05, label: L('SEA WINDOW', 'DENİZ PENCERESİ', 'SEEFENSTER') },
      { t: 'rect', x: 0.84, y: 0.14, w: 0.1, h: 0.22, label: L('SINK', 'EVİYE', 'SPÜLE') },
      { t: 'rect', x: 0.58, y: 0.42, w: 0.24, h: 0.18, label: L('TABLE', 'MASA', 'TISCH') },
      { t: 'rect', x: 0.06, y: 0.66, w: 0.26, h: 0.24, label: L('HALL', 'ANTRE', 'FLUR') },
      { t: 'body', x: 0.44, y: 0.7, angle: 20 },
      { t: 'door', x: 0.2, y: 0.94, r: 0.07, angle: 270 },
      { t: 'text', x: 0.6, y: 0.03, text: L('FERRY LANE ↑', 'FERİBOT YOLU ↑', 'FAHRWASSER ↑') },
    ],
    hotspots: [
      {
        id: 'h-vm-desk', label: L('Elin’s desk', 'Elin’in masası', 'Elins Schreibtisch'), x: 0.18, y: 0.17, reveals: ['ev-vm-letter', 'ev-vm-loan'],
        description: L('A sea-chest of a desk under the stair: a laptop, a stack of company post, an envelope from Nordvik Shipping.', 'Merdivenin altında sandık gibi bir masa: bir dizüstü bilgisayar, bir yığın şirket postası, Nordvik Denizcilik’ten bir zarf.', 'Eine Seekiste von Schreibtisch unter der Treppe: ein Laptop, ein Stapel Firmenpost, ein Umschlag von Nordvik Shipping.'),
      },
    ],
    v2: { travel: 45 },
  },
  {
    id: 'loc-vm-causeway', name: L('Skarnes causeway', 'Skarnes geçidi', 'Skarnes-Damm'),
    summary: L(
      'A single lane of tarmac across the flats to the point, a striped barrier, the coastal authority’s hut and its camera on a mast. Seaweed on the road where the surge came over.',
      'Düzlüklerin üstünden buruna giden tek şeritlik asfalt, çizgili bir bariyer, kıyı idaresinin kulübesi ve bir direğin tepesinde kamerası. Kabarmanın aştığı yerlerde yolda yosun.',
      'Eine einspurige Asphaltstraße über das Watt zur Landzunge, eine rot-weiße Schranke, das Häuschen der Küstenbehörde und ihre Kamera auf einem Mast. Tang auf der Fahrbahn, wo die Flut darübergegangen ist.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.56, w: 0.16, h: 0.16, label: L('HUT', 'KULÜBE', 'HÄUSCHEN') },
      { t: 'rect', x: 0.3, y: 0.6, w: 0.04, h: 0.1, label: L('BARRIER', 'BARİYER', 'SCHRANKE') },
      { t: 'rect', x: 0.36, y: 0.58, w: 0.6, h: 0.14, dashed: true, label: L('CAUSEWAY', 'GEÇİT YOLU', 'DAMM') },
      { t: 'rect', x: 0.08, y: 0.78, w: 0.24, h: 0.12, label: L('LAY-BY', 'CEP', 'HALTEBUCHT') },
      { t: 'text', x: 0.78, y: 0.5, text: L('SKARNES POINT →', 'SKARNES BURNU →', 'LANDZUNGE SKARNES →') },
      { t: 'text', x: 0.06, y: 0.5, text: L('← TOWN', '← ŞEHİR', '← STADT') },
    ],
    hotspots: [
      {
        id: 'h-vm-hut', label: L('The barrier hut', 'Bariyer kulübesi', 'Das Schrankenhäuschen'), x: 0.16, y: 0.64, reveals: ['ev-vm-barrierlog', 'ev-vm-stills'],
        description: L('The coastal authority’s hut: a printer, the barrier log and the camera stills, waiting for the police.', 'Kıyı idaresinin kulübesi: bir yazıcı, bariyer kaydı ve kamera kareleri; polisi bekliyor.', 'Das Häuschen der Küstenbehörde: ein Drucker, das Schrankenprotokoll und die Kamerabilder, bereitgelegt für die Polizei.'),
      },
    ],
  },
  {
    id: 'loc-vm-harbour', name: L('Hallstedt harbour, Sundby Line quay', 'Hallstedt limanı, Sundby Hattı rıhtımı', 'Hafen Hallstedt, Kai der Reederei Sundby'),
    summary: L(
      'The morning after the storm: the harbour board, the Sundby Line office with its white ship on the door, MS Ølund at her berth and MS Skarven on a new line.',
      'Fırtınanın ertesi sabahı: liman panosu, kapısında beyaz gemi olan Sundby Hattı ofisi, rıhtımında MS Ølund ve yeni bir palamara bağlı MS Skarven.',
      'Der Morgen nach dem Sturm: die Hafentafel, das Büro der Reederei Sundby mit dem weißen Schiff an der Tür, die MS Ølund an ihrem Liegeplatz und die MS Skarven an einer neuen Leine.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.1, w: 0.16, h: 0.12, label: L('HARBOUR BOARD', 'LİMAN PANOSU', 'HAFENTAFEL') },
      { t: 'rect', x: 0.06, y: 0.4, w: 0.24, h: 0.24, label: L('SUNDBY LINE OFFICE', 'SUNDBY HATTI OFİSİ', 'BÜRO REEDEREI SUNDBY') },
      { t: 'rect', x: 0.42, y: 0.12, w: 0.5, h: 0.2, label: L('MS ØLUND', 'MS ØLUND', 'MS ØLUND') },
      { t: 'rect', x: 0.36, y: 0.36, w: 0.6, h: 0.2, dashed: true, label: L('QUAY', 'RIHTIM', 'KAI') },
      { t: 'rect', x: 0.42, y: 0.62, w: 0.4, h: 0.16, label: L('MS SKARVEN', 'MS SKARVEN', 'MS SKARVEN') },
      { t: 'rect', x: 0.06, y: 0.78, w: 0.2, h: 0.1, label: L('HARBOUR GATE', 'LİMAN KAPISI', 'HAFENTOR') },
    ],
    hotspots: [
      {
        id: 'h-vm-board', label: L('Harbour board', 'Liman panosu', 'Hafentafel'), x: 0.14, y: 0.16, reveals: ['ev-vm-harbourlog'],
        description: L('The harbour master’s board under glass: last night’s departures and the wind.', 'Liman başkanının camlı panosu: dün geceki kalkışlar ve rüzgâr.', 'Die Tafel des Hafenmeisters hinter Glas: die Abfahrten der letzten Nacht und der Wind.'),
      },
      {
        id: 'h-vm-minutes', label: L('Board files', 'Yönetim kurulu dosyaları', 'Vorstandsakten'), x: 0.18, y: 0.6, reveals: ['ev-vm-minutes'], requires: { evidence: ['ev-vm-extract'] },
        description: L('Box files of board minutes, one per month, in a careful captain’s hand.', 'Her ay için bir dosya kutusu; yönetim kurulu tutanakları, titiz bir kaptan el yazısıyla.', 'Aktenordner mit Sitzungsprotokollen, einer pro Monat, in der sorgfältigen Handschrift eines Kapitäns.'),
      },
    ],
  },
  {
    id: 'loc-vm-house', name: L('Sundby House', 'Sundby Konağı', 'Haus Sundby'),
    summary: L(
      'The family house in the old town, still dressed for a seventieth birthday: the long dining table, a sideboard, a wall of photographs.',
      'Eski şehirdeki aile evi; hâlâ yetmişinci yaş günü için süslü: uzun yemek masası, bir büfe, fotoğraflarla kaplı bir duvar.',
      'Das Familienhaus in der Altstadt, noch geschmückt für einen siebzigsten Geburtstag: die lange Tafel, eine Anrichte, eine Wand voller Fotos.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.1, w: 0.5, h: 0.4, label: L('DINING TABLE', 'YEMEK MASASI', 'ESSTISCH') },
      { t: 'rect', x: 0.62, y: 0.1, w: 0.3, h: 0.1, label: L('SIDEBOARD', 'BÜFE', 'ANRICHTE') },
      { t: 'rect', x: 0.62, y: 0.3, w: 0.3, h: 0.14, label: L('PHOTOGRAPHS', 'FOTOĞRAFLAR', 'FOTOS') },
      { t: 'rect', x: 0.06, y: 0.62, w: 0.3, h: 0.28, label: L('HALL', 'ANTRE', 'FLUR') },
      { t: 'door', x: 0.04, y: 0.76, r: 0.07, angle: 0 },
    ],
    hotspots: [
      {
        id: 'h-vm-photos', label: L('Family photographs', 'Aile fotoğrafları', 'Familienfotos'), x: 0.77, y: 0.37, reveals: ['ev-vm-photo'],
        description: L('Forty years of Sundbys in frames: ships, christenings, a piano, a funeral.', 'Çerçeveler içinde kırk yıllık Sundby ailesi: gemiler, vaftizler, bir piyano, bir cenaze.', 'Vierzig Jahre Sundbys in Rahmen: Schiffe, Taufen, ein Klavier, eine Beerdigung.'),
      },
    ],
  },
  {
    // opens once the extraction names the friend who first had the message
    id: 'loc-vm-radio', name: L('Hallstedt Radio', 'Hallstedt Radyosu', 'Radio Hallstedt'),
    summary: L(
      'Two studios over a bakery on the harbour front. The night shift left a mess of cups and a log on the desk.',
      'Liman caddesinde bir fırının üstünde iki stüdyo. Gece vardiyası masada bir yığın bardak ve bir kayıt defteri bırakmış.',
      'Zwei Studios über einer Bäckerei an der Hafenpromenade. Die Nachtschicht hat ein Durcheinander aus Tassen und ein Protokoll auf dem Tisch hinterlassen.',
    ),
    requires: { evidence: ['ev-vm-extract'] },
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.4, y: 0.1, w: 0.5, h: 0.4, label: L('STUDIO 2', '2 NUMARALI STÜDYO', 'STUDIO 2') },
      { t: 'rect', x: 0.08, y: 0.56, w: 0.3, h: 0.2, label: L('IDA’S DESK', 'IDA’NIN MASASI', 'IDAS SCHREIBTISCH') },
      { t: 'door', x: 0.96, y: 0.7, r: 0.07, angle: 180 },
    ],
    hotspots: [
      {
        id: 'h-vm-studio', label: L('Studio 2', '2 numaralı stüdyo', 'Studio 2'), x: 0.65, y: 0.3, reveals: ['ev-vm-onair'],
        description: L('A desk of faders, two microphones on arms, the producer’s on-air log clipped to the glass.', 'Bir kaydırıcı masası, kollara takılı iki mikrofon, yapımcının yayın kaydı cama mandalla tutturulmuş.', 'Ein Mischpult voller Regler, zwei Mikrofone an Schwenkarmen, das Sendeprotokoll der Redaktion an die Scheibe geklemmt.'),
      },
    ],
  },
];
