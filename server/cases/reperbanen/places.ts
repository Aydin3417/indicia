// SERVER-ONLY. Return to Sender — locations and plans (the code-drawn fallback until the plates exist).
// Number 14's study and its hall and kitchen, the lane outside with the post box and the bus stop, and the post office
// at the bottom of the hill are all a few minutes apart (10); the chess club is across town (20). The postmaster's back
// room opens only with the search warrant.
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
    id: 'loc-rp-study', name: L('Halvor’s study', 'Halvor’un çalışma odası', 'Halvors Arbeitszimmer'),
    summary: L(
      'A small panelled room at the front of number 14: a cast-iron stove with a brass rail, a chess table under the window with a lamp, an armchair, a rolltop desk with a typewriter, books to the ceiling.',
      '14 numaranın önünde, ahşap kaplamalı küçük bir oda: pirinç korkuluklu dökme demir bir soba, pencerenin önünde lambalı bir satranç masası, bir koltuk, üstünde daktilo duran jaluzi kapaklı bir yazı masası, tavana kadar kitap.',
      'Ein kleiner getäfelter Raum vorn in Nummer 14: ein gusseiserner Ofen mit Messingstange, unter dem Fenster ein Schachtisch mit Lampe, ein Sessel, ein Rollschreibtisch mit Schreibmaschine, Bücher bis zur Decke.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.1, w: 0.22, h: 0.22, label: L('STOVE', 'SOBA', 'OFEN') },
      // the armchair sits between the window and the board, its back to the lane: from number 9 you see its high back
      { t: 'rect', x: 0.62, y: 0.1, w: 0.16, h: 0.12, label: L('ARMCHAIR', 'KOLTUK', 'SESSEL') },
      { t: 'rect', x: 0.6, y: 0.26, w: 0.2, h: 0.16, label: L('CHESS TABLE', 'SATRANÇ MASASI', 'SCHACHTISCH') },
      { t: 'rect', x: 0.08, y: 0.62, w: 0.34, h: 0.18, label: L('DESK', 'YAZI MASASI', 'SCHREIBTISCH') },
      { t: 'rect', x: 0.44, y: 0.66, w: 0.12, h: 0.1, label: L('DRAWER', 'ÇEKMECE', 'SCHUBLADE') },
      { t: 'rect', x: 0.06, y: 0.36, w: 0.36, h: 0.2, dashed: true, label: L('RUG', 'HALI', 'TEPPICH') },
      { t: 'body', x: 0.22, y: 0.4, angle: 200 },
      { t: 'door', x: 0.9, y: 0.88, r: 0.06, angle: 180 },
      { t: 'text', x: 0.62, y: 0.03, text: L('WINDOW ON THE LANE ↑', 'SOKAĞA BAKAN PENCERE ↑', 'FENSTER ZUR GASSE ↑') },
      { t: 'text', x: 0.66, y: 0.97, text: L('HALL →', 'HOL →', 'FLUR →') },
    ],
    hotspots: [
      { id: 'h-rp-stove', label: L('The stove', 'Soba', 'Der Ofen'), x: 0.19, y: 0.21, reveals: ['ev-rp-fender'], description: L('The stove and the brass rail round it.', 'Soba ve çevresindeki pirinç korkuluk.', 'Der Ofen und die Messingstange ringsum.') },
      { id: 'h-rp-board', label: L('Chess table', 'Satranç masası', 'Schachtisch'), x: 0.7, y: 0.34, reveals: ['ev-rp-pad'], description: L('The game in progress, and the notepad beside it.', 'Süren oyun ve yanındaki not defteri.', 'Die laufende Partie und der Notizblock daneben.') },
      { id: 'h-rp-desk', label: L('The desk', 'Yazı masası', 'Der Schreibtisch'), x: 0.25, y: 0.71, reveals: ['ev-rp-gamebook'], description: L('Halvor’s desk, where the game was kept.', 'Halvor’un oyunu kaydettiği masa.', 'Halvors Schreibtisch, an dem er die Partie führte.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-rp-hall', name: L('Number 14: hall and kitchen', '14 numara: hol ve mutfak', 'Nummer 14: Flur und Küche'),
    summary: L(
      'A narrow hall with the letter flap in the front door, a telephone on a half-moon table and coats on hooks; at the back a kitchen with a cooker, a table by the window and a door to the garden path.',
      'Ön kapısında mektup aralığı olan dar bir hol, yarım ay biçimli bir masada telefon, askılarda paltolar; arkada ocağı, pencere kenarında masası ve bahçe yoluna açılan bir kapısı olan bir mutfak.',
      'Ein schmaler Flur mit Briefschlitz in der Haustür, ein Telefon auf einem Halbmondtischchen, Mäntel an Haken; hinten eine Küche mit Herd, einem Tisch am Fenster und einer Tür zum Gartenweg.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.06, y: 0.1, w: 0.36, h: 0.8, dashed: true, label: L('HALL', 'HOL', 'FLUR') },
      { t: 'rect', x: 0.1, y: 0.76, w: 0.18, h: 0.1, label: L('MAT', 'PASPAS', 'FUSSMATTE') },
      { t: 'rect', x: 0.26, y: 0.36, w: 0.14, h: 0.12, label: L('TELEPHONE', 'TELEFON', 'TELEFON') },
      { t: 'rect', x: 0.5, y: 0.1, w: 0.44, h: 0.5, dashed: true, label: L('KITCHEN', 'MUTFAK', 'KÜCHE') },
      { t: 'rect', x: 0.54, y: 0.36, w: 0.22, h: 0.16, label: L('TABLE', 'MASA', 'TISCH') },
      { t: 'rect', x: 0.8, y: 0.12, w: 0.12, h: 0.1, label: L('CADDY', 'ÇAY KUTUSU', 'TEEDOSE') },
      { t: 'rect', x: 0.8, y: 0.66, w: 0.14, h: 0.2, label: L('BACK DOOR', 'ARKA KAPI', 'HINTERTÜR') },
      { t: 'door', x: 0.18, y: 0.94, r: 0.06, angle: 90 },
      { t: 'text', x: 0.06, y: 0.03, text: L('← STUDY', '← ÇALIŞMA ODASI', '← ARBEITSZIMMER') },
      { t: 'text', x: 0.08, y: 0.9, text: L('↓ FRONT DOOR, THE LANE', '↓ ÖN KAPI, SOKAK', '↓ HAUSTÜR, GASSE') },
    ],
    hotspots: [
      { id: 'h-rp-mat', label: L('The doormat', 'Paspas', 'Die Fußmatte'), x: 0.19, y: 0.81, reveals: ['ev-rp-jletter'], description: L('What came through the letter flap.', 'Mektup aralığından düşenler.', 'Was durch den Briefschlitz kam.') },
      { id: 'h-rp-phone', label: L('Telephone', 'Telefon', 'Telefon'), x: 0.33, y: 0.42, reveals: ['ev-rp-handset'], description: L('An old cordless telephone on its base.', 'Yuvasında eski bir telsiz telefon.', 'Ein altes schnurloses Telefon in seiner Station.') },
      { id: 'h-rp-caddy', label: L('Tea caddy', 'Çay kutusu', 'Teedose'), x: 0.86, y: 0.17, reveals: ['ev-rp-caddy'], description: L('A tin on the kitchen shelf.', 'Mutfak rafında teneke bir kutu.', 'Eine Blechdose auf dem Küchenregal.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-rp-street', name: L('Reperbanen', 'Reperbanen', 'Reperbanen'),
    summary: L(
      'The lane itself: cobbles, wooden houses painted ochre and white, number 14’s gate and number 9’s window facing it, a red post box on the corner and a bus shelter below it.',
      'Sokağın kendisi: arnavut kaldırımı, aşı boyası ve beyaz boyalı ahşap evler, 14 numaranın bahçe kapısı ve tam karşısında 9 numaranın penceresi, köşede kırmızı bir posta kutusu ve hemen altında bir otobüs durağı.',
      'Die Gasse selbst: Kopfsteinpflaster, ocker und weiß gestrichene Holzhäuser, das Tor von Nummer 14 und gegenüber das Fenster von Nummer 9, an der Ecke ein roter Briefkasten, darunter ein Wartehäuschen.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.36, y: 0.08, w: 0.2, h: 0.84, dashed: true, label: L('LANE', 'SOKAK', 'GASSE') },
      { t: 'rect', x: 0.08, y: 0.2, w: 0.24, h: 0.2, label: L('No. 14', '14 No.', 'Nr. 14') },
      { t: 'rect', x: 0.6, y: 0.2, w: 0.24, h: 0.2, label: L('No. 9', '9 No.', 'Nr. 9') },
      { t: 'rect', x: 0.26, y: 0.42, w: 0.08, h: 0.08, label: L('GATE', 'KAPI', 'TOR') },
      { t: 'rect', x: 0.6, y: 0.74, w: 0.1, h: 0.1, label: L('POST BOX', 'POSTA KUTUSU', 'BRIEFKASTEN') },
      { t: 'rect', x: 0.74, y: 0.74, w: 0.18, h: 0.12, label: L('BUS STOP', 'DURAK', 'BUSHALTESTELLE') },
      { t: 'text', x: 0.4, y: 0.97, text: L('↓ DOWN TO THE POST OFFICE', '↓ POSTANEYE İNİŞ', '↓ HINUNTER ZUM POSTAMT') },
    ],
    hotspots: [
      { id: 'h-rp-box', label: L('Post box', 'Posta kutusu', 'Briefkasten'), x: 0.65, y: 0.79, description: L('Box R-14 on the corner.', 'Köşedeki R-14 numaralı kutu.', 'Kasten R-14 an der Ecke.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-rp-post', name: L('Reperbanen post office', 'Reperbanen postanesi', 'Postamt Reperbanen'),
    summary: L(
      'One room at the bottom of the hill: a counter behind glass, a sorting table with pigeonholes and grey sacks, a staff board, a framed photograph, and a door to the postmaster’s back room.',
      'Yokuşun dibinde tek bir oda: cam arkasında bir gişe, gözleri ve gri çuvallarıyla bir ayırma masası, bir personel panosu, çerçeveli bir fotoğraf ve postane müdürünün arka odasına açılan bir kapı.',
      'Ein Raum unten am Hang: ein Schalter hinter Glas, ein Sortiertisch mit Fächern und grauen Säcken, eine Dienstplantafel, ein gerahmtes Foto und eine Tür zum Hinterzimmer des Postmeisters.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.1, w: 0.44, h: 0.14, label: L('COUNTER', 'GİŞE', 'SCHALTER') },
      { t: 'rect', x: 0.08, y: 0.42, w: 0.36, h: 0.22, label: L('SORTING TABLE', 'AYIRMA MASASI', 'SORTIERTISCH') },
      { t: 'rect', x: 0.58, y: 0.1, w: 0.18, h: 0.12, label: L('STAFF BOARD', 'PERSONEL PANOSU', 'DIENSTPLAN') },
      { t: 'rect', x: 0.8, y: 0.1, w: 0.12, h: 0.12, label: L('PHOTO', 'FOTOĞRAF', 'FOTO') },
      { t: 'rect', x: 0.4, y: 0.82, w: 0.2, h: 0.1, label: L('DOOR', 'KAPI', 'TÜR') },
      { t: 'rect', x: 0.8, y: 0.5, w: 0.12, h: 0.2, label: L('BACK ROOM', 'ARKA ODA', 'HINTERZIMMER') },
      { t: 'text', x: 0.4, y: 0.97, text: L('↓ THE LANE', '↓ SOKAK', '↓ GASSE') },
    ],
    hotspots: [
      { id: 'h-rp-counter', label: L('The counter', 'Gişe', 'Der Schalter'), x: 0.3, y: 0.17, reveals: ['ev-rp-card'], description: L('An envelope behind the glass with POLICE written on it.', 'Camın arkasında üstüne POLİS yazılmış bir zarf.', 'Hinter dem Glas ein Umschlag mit der Aufschrift POLIZEI.') },
      { id: 'h-rp-sorting', label: L('Sorting table', 'Ayırma masası', 'Sortiertisch'), x: 0.26, y: 0.53, reveals: ['ev-rp-handheld'], description: L('The sorting table and the round’s handheld.', 'Ayırma masası ve dağıtımın el terminali.', 'Der Sortiertisch und der Handscanner der Runde.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-rp-club', name: L('Hallstedt Chess Club', 'Hallstedt Satranç Kulübü', 'Schachklub Hallstedt'),
    summary: L(
      'Two rooms over a bakery on Torget: tables with clocks, a wall of framed scoresheets, a ladder of names on cards, a kettle and a sheet for Thursday’s blitz.',
      'Torget’te bir fırının üstünde iki oda: saatli masalar, çerçeveli oyun kâğıtlarıyla dolu bir duvar, kartlara yazılmış isimlerden bir sıralama merdiveni, bir çaydanlık ve perşembe yıldırım turnuvasının kâğıdı.',
      'Zwei Räume über einer Bäckerei am Torget: Tische mit Uhren, eine Wand voller gerahmter Partieformulare, eine Rangliste aus Namenskarten, ein Wasserkocher und die Liste für den Blitzabend am Donnerstag.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.1, w: 0.4, h: 0.14, label: L('SCORESHEETS', 'OYUN KÂĞITLARI', 'PARTIEFORMULARE') },
      { t: 'rect', x: 0.6, y: 0.1, w: 0.3, h: 0.22, label: L('LADDER', 'SIRALAMA', 'RANGLISTE') },
      { t: 'rect', x: 0.1, y: 0.4, w: 0.5, h: 0.36, dashed: true, label: L('TABLES', 'MASALAR', 'TISCHE') },
      { t: 'rect', x: 0.7, y: 0.6, w: 0.2, h: 0.2, label: L('KETTLE', 'ÇAYDANLIK', 'WASSERKOCHER') },
    ],
    hotspots: [],
    v2: { travel: 20 },
  },
  {
    id: 'loc-rp-back', name: L('The postmaster’s back room', 'Postane müdürünün arka odası', 'Das Hinterzimmer des Postmeisters'),
    summary: L(
      'A narrow room behind the counter: a desk with a lamp, a tray of undeliverable post, a kettle on a shelf, a coat on a hook, a window onto the yard.',
      'Gişenin arkasında dar bir oda: lambalı bir masa, dağıtılamayan postaların konduğu bir tepsi, rafta bir su ısıtıcısı, askıda bir palto, avluya bakan bir pencere.',
      'Ein schmaler Raum hinter dem Schalter: ein Schreibtisch mit Lampe, eine Ablage mit unzustellbarer Post, ein Wasserkocher auf dem Regal, ein Mantel am Haken, ein Fenster zum Hof.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.1, w: 0.36, h: 0.2, label: L('DESK', 'MASA', 'SCHREIBTISCH') },
      { t: 'rect', x: 0.56, y: 0.1, w: 0.3, h: 0.14, label: L('TRAY', 'TEPSİ', 'ABLAGE') },
      { t: 'rect', x: 0.56, y: 0.5, w: 0.3, h: 0.14, label: L('SHELF', 'RAF', 'REGAL') },
      { t: 'door', x: 0.1, y: 0.94, r: 0.06, angle: 90 },
      { t: 'text', x: 0.2, y: 0.9, text: L('← THE COUNTER', '← GİŞE', '← SCHALTER') },
    ],
    hotspots: [
      { id: 'h-rp-tray', label: L('The tray', 'Tepsi', 'Die Ablage'), x: 0.71, y: 0.17, reveals: ['ev-rp-complaint'], description: L('Post that could not be delivered.', 'Dağıtılamayan postalar.', 'Post, die nicht zugestellt werden konnte.') },
    ],
    v2: { locked: true, travel: 10 },
  },
];
