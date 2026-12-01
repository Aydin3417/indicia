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
    id: 'loc-mt-gallery', name: L('The meteorite gallery', 'Göktaşı salonu'),
    summary: L(
      'A long dim room of glass cases on iron legs, each with its own small lamp. A fire door on the quay side, still taped. By the entrance, a new case with a new label.',
      'Demir ayaklı cam vitrinlerden oluşan uzun, loş bir salon; her vitrinin kendi küçük lambası var. Rıhtım tarafında hâlâ şeritle kapatılmış bir yangın kapısı. Girişin yanında yeni bir etiketle yeni bir vitrin.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.3, y: 0.3, w: 0.4, h: 0.3, label: L('CASES 1–14', 'VİTRİN 1–14') },
      { t: 'rect', x: 0.72, y: 0.4, w: 0.1, h: 0.14, label: L('CASE 14', 'VİTRİN 14') },
      { t: 'rect', x: 0.86, y: 0.4, w: 0.08, h: 0.16, label: L('FIRE DOOR', 'YANGIN KAPISI') },
      { t: 'rect', x: 0.06, y: 0.08, w: 0.08, h: 0.08, label: L('ALARM', 'ALARM') },
      { t: 'rect', x: 0.4, y: 0.7, w: 0.2, h: 0.14, label: L('NEW CASE', 'YENİ VİTRİN') },
      { t: 'rect', x: 0.06, y: 0.74, w: 0.18, h: 0.14, label: L('ENTRANCE', 'GİRİŞ') },
      { t: 'door', x: 0.04, y: 0.8, r: 0.07, angle: 0 },
      { t: 'text', x: 0.82, y: 0.03, text: L('QUAY →', 'RIHTIM →') },
    ],
    hotspots: [
      { id: 'h-mt-sensor', label: L('Alarm panel', 'Alarm paneli'), x: 0.1, y: 0.12, reveals: ['ev-mt-alarmlog'], description: L('The gallery’s alarm panel and its printout.', 'Salonun alarm paneli ve çıktısı.') },
      { id: 'h-mt-brunnsvik', label: L('The new case', 'Yeni vitrin'), x: 0.5, y: 0.77, reveals: ['ev-mt-slice'], description: L('The “found” Brunnsvik slice in its own case.', '“Bulunan” Brunnsvik dilimi, kendi vitrininde.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-mt-store', name: L('Basement: the iron dry store', 'Bodrum: kuru depo'),
    summary: L(
      'A low corridor under the museum. On one side the dry store, where the iron meteorites lie in steel drawers under nitrogen; at the far end the loading bay onto the quay. Tape across the store door.',
      'Müzenin altında alçak tavanlı bir koridor. Bir yanda demir göktaşlarının çelik çekmecelerde azot altında durduğu kuru depo; koridorun ucunda rıhtıma açılan yükleme kapısı. Deponun kapısında şerit.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.06, w: 0.6, h: 0.34, label: L('DRY STORE', 'KURU DEPO') },
      { t: 'rect', x: 0.1, y: 0.1, w: 0.14, h: 0.12, label: L('DRAWER 6', 'ÇEKMECE 6') },
      { t: 'rect', x: 0.3, y: 0.1, w: 0.14, h: 0.12, label: L('DRAWER 9', 'ÇEKMECE 9') },
      { t: 'rect', x: 0.1, y: 0.26, w: 0.34, h: 0.1, label: L('DRAWERS 1–12', 'ÇEKMECE 1–12') },
      { t: 'rect', x: 0.06, y: 0.42, w: 0.9, h: 0.18, dashed: true, label: L('CORRIDOR', 'KORİDOR') },
      { t: 'rect', x: 0.44, y: 0.42, w: 0.08, h: 0.08, label: L('PANEL', 'PANEL') },
      { t: 'rect', x: 0.7, y: 0.1, w: 0.1, h: 0.12, label: L('FUSES', 'SİGORTALAR') },
      { t: 'rect', x: 0.82, y: 0.44, w: 0.12, h: 0.18, label: L('LOADING BAY', 'YÜKLEME KAPISI') },
      { t: 'door', x: 0.36, y: 0.4, r: 0.06, angle: 90 },
      { t: 'body', x: 0.55, y: 0.25, angle: 0 },
      { t: 'text', x: 0.1, y: 0.8, text: L('STAIRS ↑ OFFICES', 'MERDİVEN ↑ OFİSLER') },
    ],
    hotspots: [
      { id: 'h-mt-panel', label: L('Purge panel', 'Azot paneli'), x: 0.48, y: 0.46, reveals: ['ev-mt-purgelog'], description: L('The purge panel and its log printer.', 'Azot paneli ve kayıt yazıcısı.') },
      { id: 'h-mt-drawer9', label: L('Drawer 9', '9 numaralı çekmece'), x: 0.37, y: 0.16, reveals: ['ev-mt-oldcard'], description: L('The drawer where the Brunnsvik was found, and its old card.', 'Brunnsvik’in bulunduğu çekmece ve eski kartı.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-mt-office', name: L('The offices, first floor', 'Ofisler, birinci kat'),
    summary: L(
      'The keeper’s office with its window on the quay, the director’s room across the corridor, and the open-plan collections office where the recount was run. The radiators tick.',
      'Penceresi rıhtıma bakan küratör odası, koridorun karşısında müdürün odası ve yeniden sayımın yürütüldüğü açık koleksiyon ofisi. Kaloriferler tıkırdıyor.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.04, y: 0.06, w: 0.44, h: 0.4, label: L('KEEPER', 'KÜRATÖR') },
      { t: 'rect', x: 0.2, y: 0.4, w: 0.16, h: 0.05, label: L('WINDOW', 'PENCERE') },
      { t: 'rect', x: 0.54, y: 0.06, w: 0.42, h: 0.34, label: L('DIRECTOR', 'MÜDÜR') },
      { t: 'rect', x: 0.5, y: 0.48, w: 0.2, h: 0.06, label: L('STAFF BOARD', 'PANO') },
      { t: 'rect', x: 0.06, y: 0.6, w: 0.6, h: 0.3, label: L('COLLECTIONS', 'KOLEKSİYON OFİSİ') },
      { t: 'door', x: 0.26, y: 0.46, r: 0.06, angle: 270 },
      { t: 'door', x: 0.74, y: 0.4, r: 0.06, angle: 270 },
    ],
    hotspots: [
      { id: 'h-mt-pc', label: L('Her screen', 'Ekranı'), x: 0.39, y: 0.14, reveals: ['ev-mt-photolog', 'ev-mt-catalogue'], description: L('The recount folder and the catalogue.', 'Sayım klasörü ve katalog.') },
      { id: 'h-mt-phone', label: L('Desk phone', 'Masa telefonu'), x: 0.12, y: 0.33, reveals: ['ev-mt-calls'], description: L('The keeper’s desk phone.', 'Küratörün masa telefonu.') },
      { id: 'h-mt-printer', label: L('Printer', 'Yazıcı'), x: 0.38, y: 0.36, reveals: ['ev-mt-printlog'], description: L('The photo printer and its job log.', 'Fotoğraf yazıcısı ve iş kaydı.') },
      { id: 'h-mt-staffwall', label: L('Staff board', 'Personel panosu'), x: 0.6, y: 0.51, reveals: ['ev-mt-keyreg'], description: L('The staff board and the key register.', 'Personel panosu ve anahtar defteri.') },
      { id: 'h-mt-director', label: L('Director’s office', 'Müdürün odası'), x: 0.74, y: 0.23, reveals: ['ev-mt-committee', 'ev-mt-press'], description: L('The committee report and the press release.', 'Komisyon raporu ve basın bülteni.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-mt-quay', name: L('Ostkai, between the two museums', 'Ostkai, iki müzenin arası'),
    summary: L(
      'The quay outside: the Maritime Museum’s door with the night guard’s desk just inside, the Natural History Museum’s shop window, and its loading bay at the end of the building.',
      'Dışarıdaki rıhtım: hemen içinde gece bekçisinin masası olan Denizcilik Müzesi’nin kapısı, Doğa Tarihi Müzesi’nin dükkân vitrini ve binanın ucundaki yükleme kapısı.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.1, w: 0.24, h: 0.2, label: L('GUARD’S DESK', 'BEKÇİ MASASI') },
      { t: 'rect', x: 0.36, y: 0.1, w: 0.2, h: 0.14, label: L('SHOP', 'DÜKKÂN') },
      { t: 'rect', x: 0.66, y: 0.4, w: 0.26, h: 0.2, label: L('LOADING BAY', 'YÜKLEME KAPISI') },
      { t: 'rect', x: 0.06, y: 0.66, w: 0.88, h: 0.2, dashed: true, label: L('QUAY', 'RIHTIM') },
      { t: 'text', x: 0.08, y: 0.03, text: L('MARITIME MUSEUM', 'DENİZCİLİK MÜZESİ') },
      { t: 'text', x: 0.5, y: 0.03, text: L('NATURAL HISTORY MUSEUM', 'DOĞA TARİHİ MÜZESİ') },
    ],
    hotspots: [
      { id: 'h-mt-guarddesk', label: L('The guard’s desk', 'Bekçi masası'), x: 0.18, y: 0.2, reveals: ['ev-mt-roundlog', 'ev-mt-cardlog'], description: L('Nils’s round book and the staff-door terminal.', 'Nils’in tur defteri ve personel kapısı terminali.') },
    ],
    v2: { travel: 15 },
  },
  {
    // opens with the signed search warrant (night event, or the duty judge's lab line)
    id: 'loc-mt-workshop', name: L('Wiik Meteorites, the workshop', 'Wiik Göktaşları, atölye'),
    summary: L(
      'A cutting shop behind a shop window of polished irons in the old town. A diamond saw, an etching bench that smells of acid, a desk, and the van in the yard.',
      'Eski şehirde, vitrininde parlatılmış demir göktaşları duran bir dükkânın arkasında bir kesim atölyesi. Bir elmas testere, asit kokan bir dağlama tezgâhı, bir masa ve avluda minibüs.',
    ),
    requires: { evidence: ['ev-mt-warrant'] },
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.1, w: 0.3, h: 0.24, label: L('SAW BENCH', 'TESTERE') },
      { t: 'rect', x: 0.5, y: 0.1, w: 0.2, h: 0.16, label: L('DESK', 'MASA') },
      { t: 'rect', x: 0.08, y: 0.42, w: 0.3, h: 0.12, label: L('ETCHING', 'DAĞLAMA') },
      { t: 'rect', x: 0.5, y: 0.56, w: 0.42, h: 0.3, label: L('YARD: VAN', 'AVLU: MİNİBÜS') },
    ],
    hotspots: [
      { id: 'h-mt-jobbook', label: L('Desk', 'Masa'), x: 0.6, y: 0.18, reveals: ['ev-mt-jobbook'], description: L('Konrad Wiik’s job book.', 'Konrad Wiik’in iş defteri.') },
      { id: 'h-mt-van', label: L('The van', 'Minibüs'), x: 0.71, y: 0.71, reveals: ['ev-mt-vancam'], description: L('The van and its dashcam.', 'Minibüs ve araç kamerası.') },
    ],
    v2: { travel: 45 },
  },
];
