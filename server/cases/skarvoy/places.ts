// SERVER-ONLY. Night Passage — locations and plans (the code-drawn fallback until the plates exist).
// The lighthouse, the station house and the ringing hut stand within a few hundred metres of each other (10 min between
// them); the jetty and the heath are a longer walk across the island (15); the long-stay ward of Hallstedt hospital is
// across the water by the police launch (60). Zones carry their own evidence; Jorunn's room in the station house opens
// only with the search warrant.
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
    id: 'loc-sv-tower', name: L('The lighthouse', 'Fener', 'Der Leuchtturm'),
    summary: L(
      'A white stone tower on the island’s highest rock, its light automatic since 1987. A spiral stair inside; at the top the lantern room and an iron gallery all round it, twenty metres above the rocks.',
      'Adanın en yüksek kayasının üstünde beyaz taştan bir kule; ışığı 1987’den beri otomatik. İçeride döner bir merdiven; tepede fener odası ve onu çepeçevre saran, kayalıktan yirmi metre yüksekte demir bir balkon.',
      'Ein weißer Steinturm auf dem höchsten Felsen der Insel, das Feuer seit 1987 automatisch. Innen eine Wendeltreppe; oben der Laternenraum und rundherum eine eiserne Galerie, zwanzig Meter über den Felsen.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.36, y: 0.2, w: 0.22, h: 0.22, label: L('LANTERN', 'FENER ODASI', 'LATERNE') },
      { t: 'rect', x: 0.3, y: 0.14, w: 0.66, h: 0.34, dashed: true, label: L('GALLERY', 'BALKON', 'GALERIE') },
      { t: 'rect', x: 0.62, y: 0.3, w: 0.3, h: 0.12, label: L('RAIL', 'KORKULUK', 'GELÄNDER') },
      { t: 'rect', x: 0.62, y: 0.48, w: 0.14, h: 0.1, label: L('CLIPBOARD', 'SAYIM PANOSU', 'KLEMMBRETT') },
      { t: 'rect', x: 0.06, y: 0.6, w: 0.3, h: 0.3, dashed: true, label: L('ROCKS', 'KAYALIK', 'FELSEN') },
      { t: 'rect', x: 0.42, y: 0.8, w: 0.16, h: 0.1, label: L('DOOR', 'KAPI', 'TÜR') },
      { t: 'body', x: 0.2, y: 0.74, angle: 30 },
      { t: 'text', x: 0.7, y: 0.03, text: L('SEA →', 'DENİZ →', 'MEER →') },
      { t: 'text', x: 0.6, y: 0.96, text: L('↓ BOARDWALK TO THE HUT', '↓ KULÜBEYE TAHTA YOL', '↓ BOHLENWEG ZUR HÜTTE') },
    ],
    hotspots: [
      { id: 'h-sv-jacket', label: L('Her jacket', 'Ceketi', 'Ihre Jacke'), x: 0.21, y: 0.75, reveals: ['ev-sv-notebook'], description: L('Rakel’s field jacket, and what is in its pockets.', 'Rakel’in saha ceketi ve ceplerindekiler.', 'Rakels Feldjacke und was in ihren Taschen steckt.') },
      { id: 'h-sv-ring', label: L('The gallery', 'Balkon', 'Die Galerie'), x: 0.77, y: 0.36, reveals: ['ev-sv-ring'], description: L('The iron rail and the boards at its foot.', 'Demir korkuluk ve dibindeki tahtalar.', 'Das eiserne Geländer und die Bohlen davor.') },
      { id: 'h-sv-clip', label: L('Count sheet', 'Sayım kâğıdı', 'Zählbogen'), x: 0.69, y: 0.53, reveals: ['ev-sv-tally'], description: L('The clipboard with the night’s count.', 'Üstünde gecenin sayımı olan pano.', 'Das Klemmbrett mit der Zählung der Nacht.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-sv-house', name: L('The station house', 'İstasyon binası', 'Das Stationshaus'),
    summary: L(
      'The old keeper’s house: the warden’s office with the station computer, a common room with a stove and a long table, a dormitory of bunks, a drying room that smells of wet wool, and at the back the assistant warden’s room.',
      'Eski fener bekçisinin evi: istasyon bilgisayarının durduğu müdür odası, sobalı ve uzun masalı bir ortak salon, ranzalı bir yatakhane, ıslak yün kokan bir kurutma odası ve arkada müdür yardımcısının odası.',
      'Das alte Wärterhaus: das Büro der Leiterin mit dem Stationscomputer, ein Aufenthaltsraum mit Ofen und langem Tisch, ein Schlafsaal mit Stockbetten, ein Trockenraum, der nach nasser Wolle riecht, und hinten das Zimmer der stellvertretenden Leiterin.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.08, w: 0.3, h: 0.22, label: L('DESK', 'MASA', 'SCHREIBTISCH') },
      { t: 'rect', x: 0.38, y: 0.08, w: 0.14, h: 0.14, label: L('COMPUTER', 'BİLGİSAYAR', 'COMPUTER') },
      { t: 'rect', x: 0.06, y: 0.34, w: 0.3, h: 0.08, label: L('SHELF', 'RAF', 'REGAL') },
      { t: 'rect', x: 0.56, y: 0.08, w: 0.16, h: 0.12, label: L('HALL', 'HOL', 'FLUR') },
      { t: 'rect', x: 0.76, y: 0.08, w: 0.18, h: 0.2, label: L('DRYING ROOM', 'KURUTMA ODASI', 'TROCKENRAUM') },
      { t: 'rect', x: 0.06, y: 0.52, w: 0.4, h: 0.3, label: L('COMMON ROOM', 'ORTAK SALON', 'AUFENTHALTSRAUM') },
      { t: 'rect', x: 0.56, y: 0.5, w: 0.36, h: 0.2, label: L('DORMITORY', 'YATAKHANE', 'SCHLAFSAAL') },
      { t: 'rect', x: 0.56, y: 0.74, w: 0.36, h: 0.18, label: L('J. VIK', 'J. VIK', 'J. VIK') },
      { t: 'door', x: 0.5, y: 0.94, r: 0.06, angle: 90 },
      { t: 'text', x: 0.08, y: 0.03, text: L('OFFICE', 'MÜDÜR ODASI', 'BÜRO') },
    ],
    hotspots: [
      { id: 'h-sv-desk', label: L('Rakel’s desk', 'Rakel’in masası', 'Rakels Schreibtisch'), x: 0.21, y: 0.19, reveals: ['ev-sv-complaint'], description: L('The warden’s desk and its papers.', 'Müdürün masası ve kâğıtları.', 'Der Schreibtisch der Leiterin und seine Papiere.') },
      { id: 'h-sv-pc', label: L('Office computer', 'Ofis bilgisayarı', 'Bürocomputer'), x: 0.45, y: 0.15, reveals: ['ev-sv-pc'], description: L('The station’s computer, with thirty-four years of records on it.', 'İçinde otuz dört yıllık kayıt olan istasyon bilgisayarı.', 'Der Computer der Station, mit vierunddreißig Jahren Daten darauf.') },
      { id: 'h-sv-staff', label: L('Station book', 'İstasyon defteri', 'Stationsbuch'), x: 0.64, y: 0.14, reveals: ['ev-sv-staffbook'], description: L('The book everyone who stays on the island signs.', 'Adada kalan herkesin imzaladığı defter.', 'Das Buch, in das sich jeder einträgt, der auf der Insel wohnt.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-sv-hut', name: L('The ringing hut', 'Halkalama kulübesi', 'Beringungshütte'),
    summary: L(
      'A tarred wooden hut by the nets where birds are weighed, measured and ringed: a long table under a lamp, strings of rings on hooks, the register, the binders, a sink and a drying rack.',
      'Ağların yanında, kuşların tartılıp ölçüldüğü ve halkalandığı katranlı ahşap bir kulübe: bir lambanın altında uzun bir masa, çivilere asılı halka dizileri, halka defteri, klasörler, bir lavabo ve bir kurutmalık.',
      'Eine geteerte Holzhütte bei den Netzen, wo Vögel gewogen, vermessen und beringt werden: ein langer Tisch unter einer Lampe, Ringschnüre an Haken, das Beringungsbuch, die Ordner, ein Spülbecken und ein Abtropfgestell.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.1, w: 0.36, h: 0.2, label: L('REGISTER', 'HALKA DEFTERİ', 'REGISTER') },
      { t: 'rect', x: 0.46, y: 0.1, w: 0.16, h: 0.12, label: L('RINGS', 'HALKALAR', 'RINGE') },
      { t: 'rect', x: 0.66, y: 0.1, w: 0.28, h: 0.1, label: L('RULES', 'KURALLAR', 'REGELN') },
      { t: 'rect', x: 0.06, y: 0.4, w: 0.22, h: 0.14, label: L('BINDER', 'KLASÖR', 'ORDNER') },
      { t: 'rect', x: 0.32, y: 0.4, w: 0.22, h: 0.14, label: L('NEST CARDS', 'YUVA KARTLARI', 'NESTKARTEN') },
      { t: 'rect', x: 0.66, y: 0.5, w: 0.26, h: 0.16, label: L('SINK', 'LAVABO', 'SPÜLE') },
      { t: 'door', x: 0.5, y: 0.94, r: 0.06, angle: 90 },
      { t: 'text', x: 0.6, y: 0.86, text: L('↑ BOARDWALK TO THE TOWER', '↑ KULEYE TAHTA YOL', '↑ BOHLENWEG ZUM TURM') },
    ],
    hotspots: [
      { id: 'h-sv-register', label: L('Ring register', 'Halka defteri', 'Beringungsbuch'), x: 0.24, y: 0.2, reveals: ['ev-sv-register'], description: L('The register of every bird ringed on Skarvøy since 2024.', '2024’ten beri Skarvøy’de halkalanan her kuşun defteri.', 'Das Verzeichnis aller Vögel, die seit 2024 auf Skarvøy beringt wurden.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-sv-jetty', name: L('The jetty and the boathouse', 'İskele ve kayıkhane', 'Anleger und Bootshaus'),
    summary: L(
      'A concrete jetty in the lee of the island, a stone boathouse with the boat log on a shelf, the station’s open boat on its lines, and the boatman’s cabin at the root of the jetty.',
      'Adanın rüzgâraltında beton bir iskele, rafında tekne defteri duran taş bir kayıkhane, halatlarına bağlı istasyonun açık teknesi ve iskelenin dibinde teknecinin kulübesi.',
      'Ein Betonanleger im Lee der Insel, ein steinernes Bootshaus mit dem Bootsbuch im Regal, das offene Boot der Station an seinen Leinen und die Hütte des Bootsmanns am Fuß des Anlegers.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.1, w: 0.2, h: 0.14, label: L('BOATHOUSE', 'KAYIKHANE', 'BOOTSHAUS') },
      { t: 'rect', x: 0.42, y: 0.1, w: 0.52, h: 0.72, dashed: true, label: L('JETTY', 'İSKELE', 'ANLEGER') },
      { t: 'rect', x: 0.5, y: 0.36, w: 0.3, h: 0.2, label: L('BOAT', 'TEKNE', 'BOOT') },
      { t: 'rect', x: 0.5, y: 0.6, w: 0.3, h: 0.08, label: L('LINES', 'HALATLAR', 'LEINEN') },
      { t: 'rect', x: 0.84, y: 0.1, w: 0.1, h: 0.14, label: L('END', 'UÇ', 'ENDE') },
      { t: 'rect', x: 0.08, y: 0.56, w: 0.3, h: 0.3, label: L('CABIN', 'KULÜBE', 'HÜTTE') },
      { t: 'text', x: 0.8, y: 0.96, text: L('SEA ↓', 'DENİZ ↓', 'MEER ↓') },
    ],
    hotspots: [
      { id: 'h-sv-plotter', label: L('The boat', 'Tekne', 'Das Boot'), x: 0.65, y: 0.46, reveals: ['ev-sv-plotter'], description: L('The station boat and its plotter.', 'İstasyon teknesi ve rota cihazı.', 'Das Stationsboot und sein Kartenplotter.') },
      { id: 'h-sv-boatlog', label: L('Boat log', 'Tekne defteri', 'Bootsbuch'), x: 0.18, y: 0.17, reveals: ['ev-sv-boatlog'], description: L('Every crossing, in the boatman’s hand.', 'Her geçiş, teknecinin el yazısıyla.', 'Jede Überfahrt, in der Handschrift des Bootsmanns.') },
    ],
    v2: { travel: 15 },
  },
  {
    id: 'loc-sv-heath', name: L('The heath and the north cliff', 'Fundalık ve kuzey yar', 'Die Heide und die Nordklippe'),
    summary: L(
      'Heather and juniper to the island’s edge, the mist-net lanes cut through the scrub, a boardwalk to the tower, and on the north side a cliff where the falcons nest.',
      'Adanın kıyısına kadar funda ve ardıç, çalıların arasından açılmış sis ağı koridorları, kuleye uzanan tahta bir yol ve kuzey yakada doğanların yuva yaptığı bir yar.',
      'Heide und Wacholder bis an den Rand der Insel, die Netzschneisen durchs Gestrüpp, ein Bohlenweg zum Turm und an der Nordseite eine Klippe, an der die Falken brüten.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.12, y: 0.6, w: 0.14, h: 0.14, label: L('RECORDER', 'KAYIT CİHAZI', 'AUFNAHMEGERÄT') },
      { t: 'rect', x: 0.36, y: 0.4, w: 0.3, h: 0.12, label: L('NET LANES', 'AĞ KORİDORLARI', 'NETZSCHNEISEN') },
      { t: 'rect', x: 0.7, y: 0.08, w: 0.24, h: 0.2, label: L('NORTH CLIFF', 'KUZEY YAR', 'NORDKLIPPE') },
      { t: 'rect', x: 0.74, y: 0.6, w: 0.2, h: 0.3, dashed: true, label: L('BOARDWALK', 'TAHTA YOL', 'BOHLENWEG') },
      { t: 'text', x: 0.78, y: 0.96, text: L('↓ TOWER', '↓ KULE', '↓ TURM') },
    ],
    hotspots: [
      { id: 'h-sv-recorder', label: L('A recorder', 'Bir kayıt cihazı', 'Ein Aufnahmegerät'), x: 0.19, y: 0.67, reveals: ['ev-sv-recorder'], description: L('A small sound recorder on a stake in the heather.', 'Fundalıkta bir kazığa takılmış küçük bir ses kayıt cihazı.', 'Ein kleines Tonaufnahmegerät an einem Pfahl im Heidekraut.') },
    ],
    v2: { travel: 15 },
  },
  {
    id: 'loc-sv-ward', name: L('Hallstedt hospital: the long-stay ward', 'Hallstedt hastanesi: uzun süreli bakım servisi', 'Krankenhaus Hallstedt: die Langzeitstation'),
    summary: L(
      'Across the water, on the hospital’s top floor: a quiet corridor, a nurses’ station with a lamp, the night log open on the desk, and room 6 at the end with its window on the harbour.',
      'Suyun öte yakasında, hastanenin en üst katında: sessiz bir koridor, lambalı bir hemşire masası, masada açık duran gece defteri ve koridorun sonunda penceresi limana bakan 6 numaralı oda.',
      'Drüben, jenseits des Wassers, im obersten Stock des Krankenhauses: ein stiller Flur, ein Schwesternzimmer mit einer Lampe, das Nachtprotokoll offen auf dem Tisch, und am Ende Zimmer 6 mit dem Fenster zum Hafen.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.1, w: 0.3, h: 0.2, label: L('NURSES', 'HEMŞİRELER', 'SCHWESTERN') },
      { t: 'rect', x: 0.06, y: 0.5, w: 0.3, h: 0.14, label: L('BOARD', 'PANO', 'TAFEL') },
      { t: 'rect', x: 0.5, y: 0.4, w: 0.4, h: 0.4, label: L('ROOM 6', '6 NUMARA', 'ZIMMER 6') },
      { t: 'rect', x: 0.4, y: 0.1, w: 0.08, h: 0.8, dashed: true, label: L('CORRIDOR', 'KORİDOR', 'FLUR') },
    ],
    hotspots: [
      { id: 'h-sv-wardlog', label: L('Night log', 'Gece defteri', 'Nachtprotokoll'), x: 0.21, y: 0.2, reveals: ['ev-sv-wardlog'], description: L('The ward’s night log for Wednesday.', 'Servisin çarşamba gecesi defteri.', 'Das Nachtprotokoll der Langzeitstation für Mittwoch.') },
    ],
    v2: { travel: 60 },
  },
];
