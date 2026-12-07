// SERVER-ONLY. The Last Request — locations and plans (the code-drawn fallback until the plates exist).
// Inside the broadcasting house on Kaigata, Studio 2, its control room, the porter's lodge and the newsroom are a
// corridor apart (10); Peder's flat on Strandgata and the Aamodts' house up on Bakkevei are across town (20). The house
// opens once Lise says where her flask was made; its garage only with the search warrant.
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
    id: 'loc-lr-studio', name: L('Studio 2', '2 numaralı stüdyo'),
    summary: L(
      'A small padded room with a double-glazed window onto the control room: a presenter’s desk with a microphone on an arm and two turntables, a side table, a swivel chair, a rack of records, a wastepaper basket. Above the door, the red ON AIR lamp.',
      'Reji odasına bakan çift camlı bir penceresi olan, duvarları kaplamalı küçük bir oda: kollu mikrofonu ve iki pikabı olan bir sunucu masası, bir yan sehpa, döner bir koltuk, bir plak rafı, bir çöp sepeti. Kapının üstünde kırmızı YAYINDA lambası.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.2, y: 0.08, w: 0.56, h: 0.06, label: L('WINDOW TO THE CONTROL ROOM', 'REJİYE BAKAN CAM') },
      { t: 'rect', x: 0.2, y: 0.3, w: 0.34, h: 0.18, label: L('DESK', 'MASA') },
      { t: 'rect', x: 0.58, y: 0.32, w: 0.12, h: 0.1, label: L('SIDE TABLE', 'YAN SEHPA') },
      { t: 'rect', x: 0.3, y: 0.54, w: 0.14, h: 0.14, label: L('CHAIR', 'KOLTUK') },
      { t: 'rect', x: 0.1, y: 0.58, w: 0.1, h: 0.1, label: L('BASKET', 'SEPET') },
      { t: 'rect', x: 0.74, y: 0.56, w: 0.18, h: 0.32, label: L('RECORDS', 'PLAKLAR') },
      { t: 'body', x: 0.42, y: 0.74, angle: 160 },
      { t: 'door', x: 0.1, y: 0.88, r: 0.06, angle: 90 },
      { t: 'text', x: 0.08, y: 0.97, text: L('← CORRIDOR', '← KORİDOR') },
    ],
    hotspots: [
      { id: 'h-lr-flask', label: L('Side table', 'Yan sehpa'), x: 0.64, y: 0.37, reveals: ['ev-lr-flask'], description: L('A flask by the microphone.', 'Mikrofonun yanında bir termos.') },
      { id: 'h-lr-chair', label: L('The chair', 'Koltuk'), x: 0.37, y: 0.61, description: L('His jacket over the back of the chair.', 'Koltuğun arkalığında ceketi.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-lr-control', name: L('The control room', 'Reji odası'),
    summary: L(
      'The technician’s room behind the glass: a long mixing desk of faders and keys, a programme log on a clipboard, a reel-to-reel logging recorder turning slowly in the corner, and a door to the back corridor.',
      'Camın arkasındaki teknisyen odası: sürgü ve düğmelerle dolu uzun bir miks masası, panoya kıstırılmış bir yayın akışı, köşede yavaş yavaş dönen makaralı bir kayıt cihazı ve arka koridora açılan bir kapı.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.1, y: 0.08, w: 0.6, h: 0.06, label: L('GLASS TO STUDIO 2', '2 NUMARALI STÜDYOYA BAKAN CAM') },
      { t: 'rect', x: 0.1, y: 0.3, w: 0.5, h: 0.18, label: L('MIXING DESK', 'MİKS MASASI') },
      { t: 'rect', x: 0.64, y: 0.32, w: 0.12, h: 0.14, label: L('CLIPBOARD', 'PANO') },
      { t: 'rect', x: 0.78, y: 0.12, w: 0.14, h: 0.22, label: L('RECORDER', 'KAYIT CİHAZI') },
      { t: 'door', x: 0.88, y: 0.88, r: 0.06, angle: 180 },
      { t: 'text', x: 0.62, y: 0.97, text: L('BACK CORRIDOR →', 'ARKA KORİDOR →') },
    ],
    hotspots: [
      { id: 'h-lr-recorder', label: L('Logging recorder', 'Kayıt cihazı'), x: 0.85, y: 0.23, reveals: ['ev-lr-reel'], description: L('The reel that tapes everything that goes out.', 'Yayına çıkan her şeyi kaydeden makara.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-lr-lodge', name: L('The porter’s lodge', 'Kapıcı kulübesi'),
    summary: L(
      'Just inside the front door: the porter’s desk behind a hatch, an old cord switchboard, the duty board on the corridor wall, and a small back room with a bench and a gas ring.',
      'Ön kapının hemen içinde: bir gişe penceresinin arkasında kapıcının masası, eski fişli bir santral, koridor duvarında nöbet panosu ve banklı, ocaklı küçük bir arka oda.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.12, w: 0.3, h: 0.18, label: L('PORTER’S DESK', 'KAPICI MASASI') },
      { t: 'rect', x: 0.42, y: 0.12, w: 0.2, h: 0.16, label: L('SWITCHBOARD', 'SANTRAL') },
      { t: 'rect', x: 0.7, y: 0.12, w: 0.22, h: 0.14, label: L('DUTY BOARD', 'NÖBET PANOSU') },
      { t: 'rect', x: 0.08, y: 0.5, w: 0.3, h: 0.22, label: L('BACK ROOM', 'ARKA ODA') },
      { t: 'rect', x: 0.42, y: 0.82, w: 0.16, h: 0.1, label: L('FRONT DOOR', 'ÖN KAPI') },
      { t: 'text', x: 0.4, y: 0.97, text: L('↓ KAIGATA, THE HARBOUR', '↓ KAIGATA, LİMAN') },
    ],
    hotspots: [
      { id: 'h-lr-pad', label: L('Porter’s desk', 'Kapıcı masası'), x: 0.23, y: 0.21, reveals: ['ev-lr-pad'], description: L('The book, the pad and the porter’s radio.', 'Defter, bloknot ve kapıcının radyosu.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-lr-news', name: L('The newsroom', 'Haber odası'),
    summary: L(
      'Two desks with typewriters under a wall clock, the staff pigeonholes, the door to Studio 1, the canteen hatch with its noticeboard, and at the back the iron fire stairs down to the quay.',
      'Duvar saatinin altında daktilolu iki masa, personel gözleri, 1 numaralı stüdyonun kapısı, panosuyla kantin penceresi ve arkada rıhtıma inen demir yangın merdiveni.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.12, w: 0.34, h: 0.2, label: L('NEWS DESKS', 'HABER MASALARI') },
      { t: 'rect', x: 0.5, y: 0.1, w: 0.2, h: 0.16, label: L('PIGEONHOLES', 'GÖZLER') },
      { t: 'rect', x: 0.74, y: 0.12, w: 0.2, h: 0.3, label: L('STUDIO 1', '1 NUMARALI STÜDYO') },
      { t: 'rect', x: 0.5, y: 0.6, w: 0.2, h: 0.14, label: L('CANTEEN BOARD', 'KANTİN PANOSU') },
      { t: 'rect', x: 0.08, y: 0.66, w: 0.2, h: 0.26, label: L('FIRE STAIRS', 'YANGIN MERDİVENİ') },
    ],
    hotspots: [
      { id: 'h-lr-pigeons', label: L('Pigeonholes', 'Personel gözleri'), x: 0.6, y: 0.18, reveals: ['ev-lr-memo', 'ev-lr-warning'], description: L('The staff pigeonholes, a name under each.', 'Personel gözleri, her birinin altında bir isim.') },
    ],
    v2: { travel: 10 },
  },
  {
    id: 'loc-lr-flat', name: L('Peder’s flat', 'Peder’in dairesi'),
    summary: L(
      'Two rooms over a ship chandler’s on Strandgata: a bathroom cabinet, a bureau under the window, a radiogram, and records in crates along every wall.',
      'Strandgata’da bir gemi malzemecisinin üstünde iki oda: bir banyo dolabı, pencerenin altında çekmeceli bir yazı masası, bir radyolu pikap ve her duvar boyunca kasalar dolusu plak.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.7, y: 0.1, w: 0.18, h: 0.16, label: L('BATHROOM CABINET', 'BANYO DOLABI') },
      { t: 'rect', x: 0.08, y: 0.6, w: 0.3, h: 0.18, label: L('BUREAU', 'YAZI MASASI') },
      { t: 'rect', x: 0.5, y: 0.62, w: 0.22, h: 0.16, label: L('RADIOGRAM', 'RADYOLU PİKAP') },
      { t: 'text', x: 0.08, y: 0.03, text: L('STRANDGATA ↑', 'STRANDGATA ↑') },
    ],
    hotspots: [],
    v2: { travel: 20 },
  },
  {
    id: 'loc-lr-house', name: L('Bakkevei 7', 'Bakkevei 7'),
    summary: L(
      'A white wooden house up the hill: a kitchen with a shelf of jars and a radio on the table, a hall with work jackets on pegs, Lise’s bureau, a wheelie bin by the gate, and a garage at the side.',
      'Yokuşun yukarısında beyaz ahşap bir ev: kavanoz rafı olan, masasında radyo duran bir mutfak, askılarında iş ceketleri olan bir hol, Lise’nin çekmeceli masası, bahçe kapısının yanında tekerlekli bir çöp kovası ve yanda bir garaj.',
    ),
    plan: [
      ...box(0.04, 0.06, 0.96, 0.94),
      { t: 'rect', x: 0.08, y: 0.1, w: 0.26, h: 0.12, label: L('SHELF', 'RAF') },
      { t: 'rect', x: 0.4, y: 0.3, w: 0.26, h: 0.18, label: L('KITCHEN TABLE', 'MUTFAK MASASI') },
      { t: 'rect', x: 0.76, y: 0.12, w: 0.16, h: 0.2, label: L('PEGS', 'ASKILAR') },
      { t: 'rect', x: 0.76, y: 0.5, w: 0.16, h: 0.18, label: L('BUREAU', 'YAZI MASASI') },
      { t: 'rect', x: 0.08, y: 0.78, w: 0.12, h: 0.12, label: L('WHEELIE BIN', 'ÇÖP KOVASI') },
      { t: 'rect', x: 0.4, y: 0.66, w: 0.3, h: 0.26, dashed: true, label: L('GARAGE', 'GARAJ') },
      { t: 'text', x: 0.08, y: 0.97, text: L('↓ THE GATE, BAKKEVEI', '↓ BAHÇE KAPISI, BAKKEVEİ') },
    ],
    hotspots: [
      { id: 'h-lr-shelf', label: L('The shelf', 'Raf'), x: 0.21, y: 0.16, reveals: ['ev-lr-jar'], description: L('The jars on the kitchen shelf.', 'Mutfak rafındaki kavanozlar.') },
      { id: 'h-lr-pegs', label: L('Pegs in the hall', 'Holdeki askılar'), x: 0.84, y: 0.22, reveals: ['ev-lr-receipt'], description: L('Coats and work jackets by the door.', 'Kapının yanında paltolar ve iş ceketleri.') },
      { id: 'h-lr-bin', label: L('Wheelie bin', 'Çöp kovası'), x: 0.14, y: 0.84, reveals: ['ev-lr-oldjar'], description: L('The bin by the gate.', 'Bahçe kapısının yanındaki çöp kovası.') },
      { id: 'h-lr-garage', label: L('The garage', 'Garaj'), x: 0.55, y: 0.79, reveals: ['ev-lr-bottle'], description: L('A side garage, a workbench inside.', 'Yanda bir garaj; içinde bir tezgâh.') },
    ],
    // opens once Lise says where and how her flask was made
    requires: { statements: ['s-lr-lise-gave'] },
    v2: { travel: 20 },
  },
];
