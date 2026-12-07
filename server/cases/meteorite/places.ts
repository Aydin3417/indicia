// SERVER-ONLY. Nothing Was Stolen — locations and plans (the code-drawn fallback until the plates exist).
// The three museum rooms are one building: moving between them is cheap (10 min); the quay is outside (15); the
// dealer's workshop is across town and opens only with a search warrant (45). Zones carry their own evidence, so no
// v1 hotspots are needed.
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
    id: 'loc-mt-gallery', name: L('The meteorite gallery', 'Göktaşı salonu', 'Der Meteoritensaal'),
    summary: L(
      'A long dim room of glass cases on iron legs, each with its own small lamp. A fire door on the quay side, still taped. By the entrance, a new case with a new label.',
      'Demir ayaklı cam vitrinlerden oluşan uzun, loş bir salon; her vitrinin kendi küçük lambası var. Rıhtım tarafında hâlâ şeritle kapatılmış bir yangın kapısı. Girişin yanında yeni bir etiketle yeni bir vitrin.',
      'Ein langer, dämmriger Raum mit Glasvitrinen auf eisernen Beinen, jede mit eigener kleiner Lampe. Zum Kai hin eine Brandschutztür, noch abgeklebt. Am Eingang eine neue Vitrine mit neuem Schild.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.3, y: 0.3, w: 0.4, h: 0.3, label: L('CASES 1–14', 'VİTRİN 1–14', 'VITRINEN 1–14') },
      { t: 'rect', x: 0.72, y: 0.4, w: 0.1, h: 0.14, label: L('CASE 14', 'VİTRİN 14', 'VITRINE 14') },
      { t: 'rect', x: 0.86, y: 0.4, w: 0.08, h: 0.16, label: L('FIRE DOOR', 'YANGIN KAPISI', 'BRANDSCHUTZTÜR') },
      { t: 'rect', x: 0.06, y: 0.08, w: 0.08, h: 0.08, label: L('ALARM', 'ALARM', 'ALARM') },
      { t: 'rect', x: 0.4, y: 0.7, w: 0.2, h: 0.14, label: L('NEW CASE', 'YENİ VİTRİN', 'NEUE VITRINE') },
      { t: 'rect', x: 0.06, y: 0.74, w: 0.18, h: 0.14, label: L('ENTRANCE', 'GİRİŞ', 'EINGANG') },
      { t: 'door', x: 0.04, y: 0.8, r: 0.07, angle: 0 },
      { t: 'text', x: 0.82, y: 0.03, text: L('QUAY →', 'RIHTIM →', 'KAI →') },
    ],
    hotspots: [
      { id: 'h-mt-sensor', label: L('Alarm panel', 'Alarm paneli', 'Alarmpult'), x: 0.1, y: 0.12, reveals: ['ev-mt-alarmlog'], description: L('The gallery’s alarm panel and its printout.', 'Salonun alarm paneli ve çıktısı.', 'Das Alarmpult des Saals und sein Ausdruck.') },
      { id: 'h-mt-brunnsvik', label: L('The new case', 'Yeni vitrin', 'Die neue Vitrine'), x: 0.5, y: 0.77, reveals: ['ev-mt-slice'], description: L('The “found” Brunnsvik slice in its own case.', '“Bulunan” Brunnsvik dilimi, kendi vitrininde.', 'Die „gefundene“ Brunnsvik-Scheibe in ihrer eigenen Vitrine.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-mt-store', name: L('Basement: the iron dry store', 'Bodrum: kuru depo', 'Keller: das Trockenlager'),
    summary: L(
      'A low corridor under the museum. On one side the dry store, where the iron meteorites lie in steel drawers under nitrogen; at the far end the loading bay onto the quay. Tape across the store door.',
      'Müzenin altında alçak tavanlı bir koridor. Bir yanda demir göktaşlarının çelik çekmecelerde azot altında durduğu kuru depo; koridorun ucunda rıhtıma açılan yükleme kapısı. Deponun kapısında şerit.',
      'Ein niedriger Gang unter dem Museum. Auf der einen Seite das Trockenlager, wo die Eisenmeteoriten in Stahlschubladen unter Stickstoff liegen; am Ende die Laderampe zum Kai. Absperrband quer über der Lagertür.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.06, w: 0.6, h: 0.34, label: L('DRY STORE', 'KURU DEPO', 'TROCKENLAGER') },
      { t: 'rect', x: 0.1, y: 0.1, w: 0.14, h: 0.12, label: L('DRAWER 6', 'ÇEKMECE 6', 'SCHUBLADE 6') },
      { t: 'rect', x: 0.3, y: 0.1, w: 0.14, h: 0.12, label: L('DRAWER 9', 'ÇEKMECE 9', 'SCHUBLADE 9') },
      { t: 'rect', x: 0.1, y: 0.26, w: 0.34, h: 0.1, label: L('DRAWERS 1–12', 'ÇEKMECE 1–12', 'SCHUBLADEN 1–12') },
      { t: 'rect', x: 0.06, y: 0.42, w: 0.9, h: 0.18, dashed: true, label: L('CORRIDOR', 'KORİDOR', 'GANG') },
      { t: 'rect', x: 0.44, y: 0.42, w: 0.08, h: 0.08, label: L('PANEL', 'PANEL', 'PULT') },
      { t: 'rect', x: 0.7, y: 0.1, w: 0.1, h: 0.12, label: L('FUSES', 'SİGORTALAR', 'SICHERUNGEN') },
      { t: 'rect', x: 0.82, y: 0.44, w: 0.12, h: 0.18, label: L('LOADING BAY', 'YÜKLEME KAPISI', 'LADERAMPE') },
      { t: 'door', x: 0.36, y: 0.4, r: 0.06, angle: 90 },
      { t: 'body', x: 0.55, y: 0.25, angle: 0 },
      { t: 'text', x: 0.1, y: 0.8, text: L('STAIRS ↑ OFFICES', 'MERDİVEN ↑ OFİSLER', 'TREPPE ↑ BÜROS') },
    ],
    hotspots: [
      { id: 'h-mt-panel', label: L('Purge panel', 'Azot paneli', 'Spülpult'), x: 0.48, y: 0.46, reveals: ['ev-mt-purgelog'], description: L('The purge panel and its log printer.', 'Azot paneli ve kayıt yazıcısı.', 'Das Pult der Stickstoffspülung und sein Protokolldrucker.') },
      { id: 'h-mt-drawer9', label: L('Drawer 9', '9 numaralı çekmece', 'Schublade 9'), x: 0.37, y: 0.16, reveals: ['ev-mt-oldcard'], description: L('The drawer where the Brunnsvik was found, and its old card.', 'Brunnsvik’in bulunduğu çekmece ve eski kartı.', 'Die Schublade, in der die Brunnsvik gefunden wurde, und ihre alte Karte.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-mt-office', name: L('The offices, first floor', 'Ofisler, birinci kat', 'Die Büros, erster Stock'),
    summary: L(
      'The keeper’s office with its window on the quay, the director’s room across the corridor, and the open-plan collections office where the recount was run. The radiators tick.',
      'Penceresi rıhtıma bakan küratör odası, koridorun karşısında müdürün odası ve yeniden sayımın yürütüldüğü açık koleksiyon ofisi. Kaloriferler tıkırdıyor.',
      'Das Zimmer der Kustodin mit Fenster zum Kai, gegenüber das Zimmer des Direktors, dazu das Großraumbüro der Sammlung, in dem die Nachzählung lief. Die Heizkörper ticken.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.04, y: 0.06, w: 0.44, h: 0.4, label: L('KEEPER', 'KÜRATÖR', 'KUSTODIN') },
      { t: 'rect', x: 0.2, y: 0.4, w: 0.16, h: 0.05, label: L('WINDOW', 'PENCERE', 'FENSTER') },
      { t: 'rect', x: 0.54, y: 0.06, w: 0.42, h: 0.34, label: L('DIRECTOR', 'MÜDÜR', 'DIREKTOR') },
      { t: 'rect', x: 0.5, y: 0.48, w: 0.2, h: 0.06, label: L('STAFF BOARD', 'PANO', 'SCHWARZES BRETT') },
      { t: 'rect', x: 0.06, y: 0.6, w: 0.6, h: 0.3, label: L('COLLECTIONS', 'KOLEKSİYON OFİSİ', 'SAMMLUNG') },
      { t: 'door', x: 0.26, y: 0.46, r: 0.06, angle: 270 },
      { t: 'door', x: 0.74, y: 0.4, r: 0.06, angle: 270 },
    ],
    hotspots: [
      { id: 'h-mt-pc', label: L('Her screen', 'Ekranı', 'Ihr Bildschirm'), x: 0.39, y: 0.14, reveals: ['ev-mt-photolog', 'ev-mt-catalogue'], description: L('The recount folder and the catalogue.', 'Sayım klasörü ve katalog.', 'Der Ordner der Nachzählung und der Katalog.') },
      { id: 'h-mt-phone', label: L('Desk phone', 'Masa telefonu', 'Tischtelefon'), x: 0.12, y: 0.33, reveals: ['ev-mt-calls'], description: L('The keeper’s desk phone.', 'Küratörün masa telefonu.', 'Das Tischtelefon der Kustodin.') },
      { id: 'h-mt-printer', label: L('Printer', 'Yazıcı', 'Drucker'), x: 0.38, y: 0.36, reveals: ['ev-mt-printlog'], description: L('The photo printer and its job log.', 'Fotoğraf yazıcısı ve iş kaydı.', 'Der Fotodrucker und sein Auftragsprotokoll.') },
      { id: 'h-mt-staffwall', label: L('Staff board', 'Personel panosu', 'Schwarzes Brett'), x: 0.6, y: 0.51, reveals: ['ev-mt-keyreg'], description: L('The staff board and the key register.', 'Personel panosu ve anahtar defteri.', 'Das schwarze Brett und das Schlüsselbuch.') },
      { id: 'h-mt-director', label: L('Director’s office', 'Müdürün odası', 'Büro des Direktors'), x: 0.74, y: 0.23, reveals: ['ev-mt-committee', 'ev-mt-press'], description: L('The committee report and the press release.', 'Komisyon raporu ve basın bülteni.', 'Der Bericht des Ausschusses und die Pressemitteilung.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-mt-quay', name: L('Ostkai, between the two museums', 'Ostkai, iki müzenin arası', 'Ostkai, zwischen den beiden Museen'),
    summary: L(
      'The quay outside: the Maritime Museum’s door with the night guard’s desk just inside, the Natural History Museum’s shop window, and its loading bay at the end of the building.',
      'Dışarıdaki rıhtım: hemen içinde gece bekçisinin masası olan Denizcilik Müzesi’nin kapısı, Doğa Tarihi Müzesi’nin dükkân vitrini ve binanın ucundaki yükleme kapısı.',
      'Draußen der Kai: die Tür des Schifffahrtsmuseums mit dem Tisch des Nachtwächters gleich dahinter, das Schaufenster des Naturkundemuseums und am Ende des Gebäudes seine Laderampe.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.1, w: 0.24, h: 0.2, label: L('GUARD’S DESK', 'BEKÇİ MASASI', 'WÄCHTERTISCH') },
      { t: 'rect', x: 0.36, y: 0.1, w: 0.2, h: 0.14, label: L('SHOP', 'DÜKKÂN', 'LADEN') },
      { t: 'rect', x: 0.66, y: 0.4, w: 0.26, h: 0.2, label: L('LOADING BAY', 'YÜKLEME KAPISI', 'LADERAMPE') },
      { t: 'rect', x: 0.06, y: 0.66, w: 0.88, h: 0.2, dashed: true, label: L('QUAY', 'RIHTIM', 'KAI') },
      { t: 'text', x: 0.08, y: 0.03, text: L('MARITIME MUSEUM', 'DENİZCİLİK MÜZESİ', 'SCHIFFFAHRTSMUSEUM') },
      { t: 'text', x: 0.5, y: 0.03, text: L('NATURAL HISTORY MUSEUM', 'DOĞA TARİHİ MÜZESİ', 'NATURKUNDEMUSEUM') },
    ],
    hotspots: [
      { id: 'h-mt-guarddesk', label: L('The guard’s desk', 'Bekçi masası', 'Der Wächtertisch'), x: 0.18, y: 0.2, reveals: ['ev-mt-roundlog', 'ev-mt-cardlog'], description: L('Nils’s round book and the staff-door terminal.', 'Nils’in tur defteri ve personel kapısı terminali.', 'Nils’ Rundenbuch und das Terminal an der Personaltür.') },
    ],
    v2: { travel: 15 },
  },
  {
    // opens with the signed search warrant (night event, or the duty judge's lab line)
    id: 'loc-mt-workshop', name: L('Wiik Meteorites, the workshop', 'Wiik Göktaşları, atölye', 'Wiik Meteorites, die Werkstatt'),
    summary: L(
      'A cutting shop behind a shop window of polished irons in the old town. A diamond saw, an etching bench that smells of acid, a desk, and the van in the yard.',
      'Eski şehirde, vitrininde parlatılmış demir göktaşları duran bir dükkânın arkasında bir kesim atölyesi. Bir elmas testere, asit kokan bir dağlama tezgâhı, bir masa ve avluda minibüs.',
      'Eine Schneidewerkstatt hinter einem Schaufenster voller polierter Eisen in der Altstadt. Eine Diamantsäge, ein Ätztisch, der nach Säure riecht, ein Schreibtisch und im Hof der Lieferwagen.',
    ),
    requires: { evidence: ['ev-mt-warrant'] },
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.1, w: 0.3, h: 0.24, label: L('SAW BENCH', 'TESTERE', 'SÄGE') },
      { t: 'rect', x: 0.5, y: 0.1, w: 0.2, h: 0.16, label: L('DESK', 'MASA', 'SCHREIBTISCH') },
      { t: 'rect', x: 0.08, y: 0.42, w: 0.3, h: 0.12, label: L('ETCHING', 'DAĞLAMA', 'ÄTZTISCH') },
      { t: 'rect', x: 0.5, y: 0.56, w: 0.42, h: 0.3, label: L('YARD: VAN', 'AVLU: MİNİBÜS', 'HOF: LIEFERWAGEN') },
    ],
    hotspots: [
      { id: 'h-mt-jobbook', label: L('Desk', 'Masa', 'Schreibtisch'), x: 0.6, y: 0.18, reveals: ['ev-mt-jobbook'], description: L('Konrad Wiik’s job book.', 'Konrad Wiik’in iş defteri.', 'Konrad Wiiks Auftragsbuch.') },
      { id: 'h-mt-van', label: L('The van', 'Minibüs', 'Der Lieferwagen'), x: 0.71, y: 0.71, reveals: ['ev-mt-vancam'], description: L('The van and its dashcam.', 'Minibüs ve araç kamerası.', 'Der Lieferwagen und seine Dashcam.') },
    ],
    v2: { travel: 45 },
  },
];
