// SERVER-ONLY. Nothing Was Stolen — evidence (documents carry {{fact|phrase}} marks; {{?fact|phrase}} is an unmarked
// phrase that can still be tapped), lab work, recorded statements, contradictions, the v1 answer key and the night
// desk's hints.
//
// The central clue is a duplicated catalogue number seen in two photographs from different days: two plain (unmarked)
// phrases in Nora's photo log, `f-mt-edge-wed` and `f-mt-edge-thu`. Nothing on the page points at them.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const evidence: CaseDefinition['evidence'] = [
  // ── held from the start
  {
    id: 'ev-mt-incident', code: 'N-01', name: L('Incident report: Tuesday’s break-in', 'Olay tutanağı: salı sabaha karşı'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Station file', 'Emniyet dosyası'), relatedPeople: ['p-nils'],
    description: L('The uniform’s report of the night nothing was taken.', 'Hiçbir şeyin alınmadığı gecenin ekip memuru tutanağı.'),
    body: [
      L('HALLSTEDT POLICE · incident · Tuesday 24 November, 02:31 · Natural History Museum, Ostkai 6', 'HALLSTEDT EMNİYETİ · olay tutanağı · 24 Kasım Salı, 02:31 · Doğa Tarihi Müzesi, Ostkai 6'),
      L('{{f-mt-alarm-0210|Fire door alarm, meteorite gallery, 02:10}}. Guard N. Brekke on scene 02:24 from the Maritime Museum.', '{{f-mt-alarm-0210|Yangın kapısı alarmı, göktaşı salonu, 02:10}}. Bekçi N. Brekke Denizcilik Müzesi’nden gelip 02:24’te olay yerinde.'),
      L('{{f-mt-cases-open|All 14 cases open. No case forced. Display list checked: nothing missing}}.', '{{f-mt-cases-open|14 vitrinin 14’ü de açık. Zorlanmış vitrin yok. Sergi listesi kontrol edildi: eksik yok}}.'),
      L('{{f-mt-key-g3|Case key, tag G-3, found in the lock of case 14}}. Bagged.', '{{f-mt-key-g3|G-3 etiketli vitrin anahtarı 14 numaralı vitrinin kilidinde bulundu}}. Torbalandı.'),
      L('Recorded as attempted burglary. No suspect. — PC T. Haug', 'Hırsızlık girişimi olarak kaydedildi. Şüpheli yok. — Polis Memuru T. Haug'),
    ],
  },
  {
    id: 'ev-mt-nils', code: 'N-02', name: L('Statement: Nils Brekke, night guard', 'İfade: Nils Brekke, gece bekçisi'), kind: 'testimony', role: 'supporting', reliability: 'reliable',
    foundAt: L('Taken at the guard’s desk, 06:30', 'Bekçi masasında alındı, 06:30'), relatedPeople: ['p-nils', 'p-vera'],
    description: L('The guard who found her, in his own slow words.', 'Onu bulan bekçi, kendi ağır sözleriyle.'),
    body: [
      L('Since the summer I walk both museums, one round an hour. I write every round in my book. It’s on my desk across the quay.', 'Yazdan beri iki müzeyi birden geziyorum, saatte bir tur. Her turu defterime yazarım. Defter rıhtımın karşısında, masamda.'),
      L('{{?f-mt-fans|At about ten to ten, crossing the quay, I heard the store’s fans going. I thought: early tonight}}.', '{{?f-mt-fans|Ona on kala gibi rıhtımdan geçerken deponun fanlarını duydum. Bu gece erken başladı, dedim}}.'),
      L('{{f-mt-found-0540|At twenty to six the store lamp was on. I went down. Dr Lindahl was on the floor between the cabinets}}.', '{{f-mt-found-0540|Altıya yirmi kala deponun lambası yanıyordu. Aşağı indim. Dr. Lindahl dolapların arasında yerdeydi}}.'),
      L('Second time this year, Detective. In February it was a clock. I wrote that down too.', 'Bu yıl ikinci kez oluyor, Komiser. Şubatta bir saatti. Onu da yazmıştım.'),
    ],
  },
  {
    id: 'ev-mt-doctor', code: 'N-03', name: L('Duty doctor’s note', 'Nöbetçi hekimin notu'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Iron dry store, 06:10', 'Kuru depo, 06:10'), relatedPeople: ['p-vera'],
    description: L('The first look at her, before any post-mortem.', 'Otopsiden önce yapılan ilk inceleme.'),
    body: [
      L('Duty doctor · V. Lindahl · Saturday 06:10 · iron dry store, basement', 'Nöbetçi hekim · V. Lindahl · Cumartesi 06:10 · kuru depo, bodrum'),
      L('{{f-mt-asphyxia|No injuries. Signs of asphyxia, as in a room without oxygen}}.', '{{f-mt-asphyxia|Yara yok. Oksijensiz bir odadaki gibi boğulma belirtileri}}.'),
      L('{{f-mt-purge-nightly|The room is flushed with nitrogen every night to keep the irons dry}}. Oxygen alarm off, per the notice on the door.', '{{f-mt-purge-nightly|Odaya demirler kuru kalsın diye her gece azot basılıyor}}. Kapıdaki nota göre oksijen alarmı kapalı.'),
      L('{{f-mt-window|Time of death between 21:00 and midnight}}. Post-mortem only if the death is suspicious. — Dr K. Moe', '{{f-mt-window|Ölüm saati 21:00 ile gece yarısı arası}}. Otopsi ancak ölüm şüpheliyse. — Dr. K. Moe'),
    ],
  },
  {
    id: 'ev-mt-insurer', code: 'N-04', name: L('Insurer’s letter', 'Sigorta şirketinin mektubu'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Director’s copy, sent to the station', 'Müdürün nüshası, emniyete gönderildi'), relatedPeople: ['p-bjork', 'p-vera'],
    description: L('What the insurer asked for the morning after the break-in.', 'Hırsızlık girişiminin ertesi sabahı sigorta şirketinin istedikleri.'),
    body: [
      L('NORDHAV INSURANCE · to the Director, Hallstedt Natural History Museum · Tuesday 24 November', 'NORDHAV SİGORTA · Hallstedt Doğa Tarihi Müzesi Müdürlüğüne · 24 Kasım Salı'),
      L(
        '{{f-mt-insurer-count|Following last night’s incident, renewal on 1 December is conditional on a full count of the meteorite collection, signed by the Keeper}}.',
        '{{f-mt-insurer-count|Dün geceki olay nedeniyle poliçenin 1 Aralık’ta yenilenmesi, göktaşı koleksiyonunun küratör imzalı eksiksiz bir sayımına bağlıdır}}.',
      ),
      L('Schedule, note 7: {{?f-mt-lost-1974|M-0412, Brunnsvik slice: lost in the basement flood of 1974; written off, not insured}}.', 'Poliçe eki, not 7: {{?f-mt-lost-1974|M-0412, Brunnsvik dilimi: 1974 bodrum selinde kayıp; kayıtlardan düşüldü, sigortasız}}.'),
      L('Should it ever be recovered, please send the Keeper’s certificate for revaluation.', 'Bir gün bulunursa yeniden değerleme için küratörün tasdik belgesini gönderiniz.'),
    ],
  },
  {
    id: 'ev-mt-pcnote', code: 'N-05', name: L('First officer’s note', 'İlk gelen polisin notu'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Station file', 'Emniyet dosyası'), relatedPeople: ['simon', 'p-bjork'],
    description: L('Who was called this morning, and what they said at the door.', 'Bu sabah kimin arandığı ve kapıda ne dedikleri.'),
    body: [
      L('First officer’s note · Saturday 06:35 · key holders', 'İlk gelen polisin notu · Cumartesi 06:35 · anahtar sahipleri'),
      L(
        'S. Ekdahl, deputy keeper, rung by the guard 05:46, here 06:20. {{?f-mt-simon-said-home|Says he was at home from a quarter past six on Friday evening}}.',
        'S. Ekdahl, küratör yardımcısı; bekçi 05:46’da aradı, 06:20’de geldi. {{?f-mt-simon-said-home|Cuma akşamı altıyı çeyrek geçeden beri evde olduğunu söylüyor}}.',
      ),
      L('L. Bjørk, director, informed 06:40. Asks that Monday’s press conference not be cancelled.', 'Müdür L. Bjørk’e 06:40’ta haber verildi. Pazartesi basın toplantısının iptal edilmemesini rica ediyor.'),
    ],
  },
  {
    id: 'ev-mt-key', code: 'N-06', name: L('Case key G-3', 'G-3 vitrin anahtarı'), kind: 'physical', role: 'misleading', reliability: 'confirmed',
    foundAt: L('Lock of gallery case 14, Tuesday', 'Salonun 14 numaralı vitrininin kilidi, salı'), relatedPeople: [],
    description: L('A small brass case key on a ring with a plastic tag: G-3.', 'Plastik etiketli bir halkaya takılı küçük pirinç vitrin anahtarı: G-3.'),
  },

  // ── the gallery
  {
    id: 'ev-mt-alarmlog', code: 'N-07', name: L('Gallery alarm log, Monday night', 'Salon alarm kaydı, pazartesi gecesi'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-gallery',
    foundAt: L('Alarm panel, meteorite gallery', 'Alarm paneli, göktaşı salonu'), relatedPeople: [],
    description: L('The panel’s own printout, torn off for the police.', 'Panelin kendi çıktısı; polis için koparılmış.'),
    body: [
      L('ALARM PANEL · meteorite gallery · Monday 23 / Tuesday 24 November', 'ALARM PANELİ · göktaşı salonu · 23 Kasım Pazartesi / 24 Kasım Salı'),
      L('18:40 SET (guard). Night mode: doors arm the siren; interior sensors log only.', '18:40 KURULDU (bekçi). Gece modu: kapılar sireni çalıştırır; iç sensörler yalnızca kayıt tutar.'),
      L('{{f-mt-motion-0152|01:52 MOTION, sensor M2 (gallery)}}', '{{f-mt-motion-0152|01:52 HAREKET, sensör M2 (salon)}}'),
      L('{{f-mt-alarm-0210|02:10 FIRE DOOR G-E OPEN · SIREN}}', '{{f-mt-alarm-0210|02:10 YANGIN KAPISI G-E AÇIK · SİREN}}'),
      L('02:24 RESET (N. Brekke)', '02:24 SIFIRLANDI (N. Brekke)'),
    ],
  },
  {
    id: 'ev-mt-slice', code: 'N-08', name: L('The “Brunnsvik” slice', '“Brunnsvik” dilimi'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-gallery',
    foundAt: L('The new case by the gallery entrance', 'Salon girişindeki yeni vitrin'), relatedPeople: [],
    description: L('A slice of etched iron, 212 g, taken out of its brass mount for the lab.', 'Dağlanmış bir demir dilimi, 212 gram; laboratuvar için pirinç tutucusundan çıkarıldı.'),
  },

  // ── the basement
  {
    id: 'ev-mt-purgelog', code: 'N-09', name: L('Dry store: climate and purge log', 'Kuru depo: iklim ve azot kaydı'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-store',
    foundAt: L('Purge panel, basement corridor', 'Azot paneli, bodrum koridoru'), relatedPeople: [],
    description: L('The panel prints every door event and every cycle.', 'Panel kapının her açılıp kapanışını ve her döngüyü yazdırır.'),
    body: [
      L('DRY STORE · climate and purge log · Friday 27 November', 'KURU DEPO · iklim ve azot kaydı · 27 Kasım Cuma'),
      L('{{?f-mt-door-2138|21:38 DOOR OPEN}}', '{{?f-mt-door-2138|21:38 KAPI AÇIK}}'),
      L('{{f-mt-door-2146|21:46 DOOR CLOSED}}', '{{f-mt-door-2146|21:46 KAPI KAPALI}}'),
      L('{{f-mt-manual|21:47 PURGE — MANUAL START (outside panel)}}', '{{f-mt-manual|21:47 AZOT — MANUEL BAŞLATMA (dış panel)}}'),
      L('{{f-mt-o2-2150|21:50 O2 4.1 % · LOW}} (alarm: no fuse)', '{{f-mt-o2-2150|21:50 O2 %4,1 · DÜŞÜK}} (alarm: sigorta yok)'),
      L('22:07 PURGE END · 23:00 TIMER: skipped, O2 low · 05:40 DOOR OPEN', '22:07 AZOT BİTTİ · 23:00 ZAMANLAYICI: atlandı, O2 düşük · 05:40 KAPI AÇIK'),
    ],
  },
  {
    id: 'ev-mt-oldcard', code: 'N-10', name: L('Catalogue card: No. 412, Brunnsvik', 'Katalog kartı: No. 412, Brunnsvik'), kind: 'document', role: 'supporting', reliability: 'questionable', locationId: 'loc-mt-store',
    foundAt: L('Drawer 9, iron dry store', '9 numaralı çekmece, kuru depo'), relatedPeople: [],
    description: L('The card that lay beside the slice when it was found. Brown ink, a copperplate hand.', 'Dilim bulunduğunda yanında duran kart. Kahverengi mürekkep, eğik ve süslü bir el yazısı.'),
    body: [
      L('No. 412. Brunnsvik. Fell 14 August 1879; seen from Hallstedt quay.', 'No. 412. Brunnsvik. Düşüş 14 Ağustos 1879; Hallstedt rıhtımından görüldü.'),
      L('Slice, 212 grammes. Presented by Consul Aagaard, 1881.', 'Dilim, 212 gram. Konsolos Aagaard’ın bağışı, 1881.'),
    ],
  },

  // ── the offices
  {
    id: 'ev-mt-photolog', code: 'N-11', name: L('Recount: photo log', 'Yeniden sayım: fotoğraf kaydı'), kind: 'photo', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Vera Lindahl’s computer', 'Vera Lindahl’ın bilgisayarı'), relatedPeople: ['nora', 'simon'],
    description: L('One frame per tray, with what each frame shows. The number painted on a specimen’s edge is noted for every one.', 'Her tabla için bir kare ve karede ne göründüğü. Her numunenin kenarına boyanmış numara tek tek not edilmiş.'),
    body: [
      L('RECOUNT · photo log · N. Falk · 25–26 November · raking flash, one frame per tray', 'YENİDEN SAYIM · fotoğraf kaydı · N. Falk · 25–26 Kasım · yandan flaş, her tabla için tek kare'),
      // wave 15 (W14-C5 open issue): the deputy lays out trays every day of the recount, so "S.E." on Thursday's drawer
      // is routine on its face; what matters is that he did it alone, before the photographer came in
      L('Wed 09:40 · drawers 5–8 · trays laid out by S.E. and N.F.', 'Çar 09:40 · çekmece 5–8 · tablaları S.E. ile N.F. hazırladı'),
      L('IMG_4469 · Wed 10:10 · drawer 6 · M-0388 Gibeon, slice · edge: 388', 'IMG_4469 · Çar 10:10 · çekmece 6 · M-0388 Gibeon, dilim · kenar: 388'),
      L('IMG_4471 · Wed 10:12 · drawer 6 · M-0390 Muonionalusta, slice · {{?f-mt-edge-wed|edge: 390}}', 'IMG_4471 · Çar 10:12 · çekmece 6 · M-0390 Muonionalusta, dilim · {{?f-mt-edge-wed|kenar: 390}}'),
      L('IMG_4472 · Wed 10:13 · drawer 6 · M-0391 Gibeon, end piece · edge: 391', 'IMG_4472 · Çar 10:13 · çekmece 6 · M-0391 Gibeon, uç parça · kenar: 391'),
      L('IMG_4630 · Thu 08:05 · drawer 9 · M-0412 Brunnsvik, slice · FOUND · {{?f-mt-tray9-se|tray laid out by S.E., 07:40}}', 'IMG_4630 · Per 08:05 · çekmece 9 · M-0412 Brunnsvik, dilim · BULUNDU · {{?f-mt-tray9-se|tablayı S.E. hazırladı, 07:40}}'),
      L('IMG_4630 · Thu 08:05 · {{?f-mt-edge-thu|edge: black lacquer; under the flash, faint white numerals: 390}}', 'IMG_4630 · Per 08:05 · {{?f-mt-edge-thu|kenar: siyah lak; flaşta, lakın altında soluk beyaz rakamlar: 390}}'),
    ],
  },
  {
    id: 'ev-mt-catalogue', code: 'N-12', name: L('Catalogue database: recount export', 'Katalog veritabanı: sayım dökümü'), kind: 'digital', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Vera Lindahl’s computer', 'Vera Lindahl’ın bilgisayarı'), relatedPeople: ['simon', 'nora'],
    description: L('What the recount wrote into the register, entry by entry.', 'Sayımda envantere geçilenler, kayıt kayıt.'),
    body: [
      L('CATALOGUE · meteorites · recount export · Thursday 26 November, 17:02', 'KATALOG · göktaşları · sayım dökümü · 26 Kasım Perşembe, 17:02'),
      L('M-0390 · Muonionalusta · drawer 6 · counted Wed 10:12 · S.E./N.F.', 'M-0390 · Muonionalusta · çekmece 6 · sayıldı Çar 10:12 · S.E./N.F.'),
      L('M-0412 · Brunnsvik · drawer 9 · counted Thu 08:05 · S.E. · {{?f-mt-lost-1974|status changed: LOST 1974 → PRESENT}}', 'M-0412 · Brunnsvik · çekmece 9 · sayıldı Per 08:05 · S.E. · {{?f-mt-lost-1974|durum değişti: KAYIP 1974 → MEVCUT}}'),
      L('{{f-mt-count-214|Total: 214 of 214 entries counted. Register complete}}.', '{{f-mt-count-214|Toplam: 214 kaydın 214’ü sayıldı. Envanter eksiksiz}}.'),
    ],
  },
  {
    id: 'ev-mt-calls', code: 'N-13', name: L('Keeper’s desk phone: outgoing calls', 'Küratörün masa telefonu: giden aramalar'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Keeper’s office', 'Küratör odası'), relatedPeople: ['p-vera', 'konrad'],
    description: L('The phone’s own list of the numbers she dialled on Friday.', 'Cuma günü çevirdiği numaralar, telefonun kendi listesinden.'),
    body: [
      L('Desk phone · keeper’s office · outgoing · Friday 27 November', 'Masa telefonu · küratör odası · giden aramalar · 27 Kasım Cuma'),
      L('16:12 Nordhav Insurance · 6:40', '16:12 Nordhav Sigorta · 6:40'),
      L('{{f-mt-call-wiik|20:50 WIIK METEORITES · 4:02}}', '{{f-mt-call-wiik|20:50 WIIK GÖKTAŞLARI · 4:02}}'),
      L('{{f-mt-call-2124|21:24 0417 22 39 (mobile) · 3:05}}', '{{f-mt-call-2124|21:24 0417 22 39 (cep) · 3:05}}'),
    ],
  },
  {
    id: 'ev-mt-printlog', code: 'N-14', name: L('Photo printer: job log', 'Fotoğraf yazıcısı: iş kaydı'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Keeper’s office', 'Küratör odası'), relatedPeople: ['p-vera'],
    description: L('What the printer printed on Friday evening.', 'Yazıcının cuma akşamı bastıkları.'),
    body: [
      L('Photo printer · job log · Friday', 'Fotoğraf yazıcısı · iş kaydı · cuma'),
      L('{{f-mt-printed-2041|20:41 V.LINDAHL · IMG_4471.tif, IMG_4630.tif · 2 prints, A4}}', '{{f-mt-printed-2041|20:41 V.LINDAHL · IMG_4471.tif, IMG_4630.tif · 2 baskı, A4}}'),
      L('Output tray: 0 sheets.', 'Çıkış tablası: 0 sayfa.'),
    ],
  },
  {
    id: 'ev-mt-keyreg', code: 'N-15', name: L('Key register: gallery case keys', 'Anahtar defteri: salon vitrin anahtarları'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Staff board, first floor', 'Personel panosu, birinci kat'), relatedPeople: ['nora', 'simon', 'p-vera'],
    description: L('Who holds which of the four case keys.', 'Dört vitrin anahtarından hangisinin kimde olduğu.'),
    body: [
      L('KEY REGISTER · gallery case keys', 'ANAHTAR DEFTERİ · salon vitrin anahtarları'),
      L('G-1 V. Lindahl · G-2 S. Ekdahl · G-4 guard’s cabinet', 'G-1 V. Lindahl · G-2 S. Ekdahl · G-4 bekçi dolabı'),
      L('{{f-mt-g3-nora|G-3 · issued N. Falk, 3 June · returned: —}}', '{{f-mt-g3-nora|G-3 · verildi: N. Falk, 3 Haziran · iade: —}}'),
    ],
  },
  {
    id: 'ev-mt-committee', code: 'N-16', name: L('Culture committee report', 'Kültür komisyonu raporu'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Director’s office', 'Müdürün odası'), relatedPeople: ['p-bjork'],
    description: L('The city’s case for closing the gallery, flagged with yellow notes.', 'Belediyenin salonu kapatma gerekçesi; sarı notlarla işaretlenmiş.'),
    body: [
      L('HALLSTEDT CITY · culture committee · report on the Natural History Museum · September', 'HALLSTEDT BELEDİYESİ · kültür komisyonu · Doğa Tarihi Müzesi raporu · eylül'),
      L('The roof needs €900,000. The meteorite gallery draws eleven visitors a day.', 'Çatı için 900.000 avro gerekiyor. Göktaşı salonuna günde on bir ziyaretçi geliyor.'),
      L('{{f-mt-nosignificance|The collection holds no object of national significance}}.', '{{f-mt-nosignificance|Koleksiyonda ulusal önemi olan tek bir parça bile yoktur}}.'),
      L('{{f-mt-vote|Proposal: close the gallery and sell the collection. Vote: Thursday 3 December}}.', '{{f-mt-vote|Öneri: salon kapatılsın, koleksiyon satılsın. Oylama: 3 Aralık Perşembe}}.'),
    ],
  },
  {
    id: 'ev-mt-press', code: 'N-17', name: L('Draft press release', 'Basın bülteni taslağı'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Director’s cork board', 'Müdürün mantar panosu'), relatedPeople: ['p-bjork'],
    description: L('Monday’s good news, ready to go.', 'Pazartesinin müjdesi, gönderilmeye hazır.'),
    body: [
      L('PRESS RELEASE — draft, not for issue before Monday 10:00', 'BASIN BÜLTENİ — taslak, pazartesi 10:00’dan önce yayımlanmaz'),
      L('{{f-mt-press|Lost meteorite found after break-in}}', '{{f-mt-press|Hırsızlık girişiminin ardından kayıp göktaşı bulundu}}'),
      L(
        '{{?f-mt-firstfall|The Brunnsvik slice, from the first meteorite ever seen to fall on our coast (1879), was lost in 1974}}. It was found on Thursday in the recount.',
        '{{?f-mt-firstfall|Kıyımızda düştüğü görülen ilk göktaşından (1879) kesilen Brunnsvik dilimi 1974’te kaybolmuştu}}. Perşembe günü sayımda bulundu.',
      ),
      L('“A national treasure has come home.” — L. Bjørk, Director', '“Ulusal bir hazine evine döndü.” — L. Bjørk, Müdür'),
    ],
  },

  // ── Ostkai: the guard's desk
  {
    id: 'ev-mt-roundlog', code: 'N-18', name: L('Nils Brekke’s round book, Friday', 'Nils Brekke’nin tur defteri, cuma'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-quay',
    foundAt: L('The guard’s desk, Maritime Museum', 'Bekçi masası, Denizcilik Müzesi'), relatedPeople: ['p-nils', 'astrid', 'konrad', 'p-vera'],
    description: L('Every round and every visitor, in a careful hand.', 'Her tur ve her ziyaretçi, özenli bir el yazısıyla.'),
    body: [
      L('N. BREKKE · rounds, Ostkai museums · Friday 27 November', 'N. BREKKE · turlar, Ostkai müzeleri · 27 Kasım Cuma'),
      L(
        '{{f-mt-astrid-in|19:05 Visitor for Dr Lindahl: A. Lindahl (daughter), signed in}} · {{f-mt-astrid-out|19:40 out}}',
        '{{f-mt-astrid-in|19:05 Dr. Lindahl’a ziyaretçi: A. Lindahl (kızı), giriş yazıldı}} · {{f-mt-astrid-out|19:40 çıkış}}',
      ),
      L('20:30 Round, Nat. Hist.: keeper’s lamp on; studio lamp on. All in order.', '20:30 Tur, Doğa Tarihi: küratörün lambası yanıyor; stüdyonun lambası yanıyor. Her şey yolunda.'),
      L(
        '21:35 Quay: {{?f-mt-van-2135|van, WIIK METEORITES, at the Nat. Hist. loading bay, engine running, driver inside}}. {{?f-mt-someone-bay|Someone going in at the bay, umbrella up}}.',
        '21:35 Rıhtım: {{?f-mt-van-2135|minibüs, WIIK GÖKTAŞLARI, Doğa Tarihi’nin yükleme kapısında; motor çalışıyor, sürücü içinde}}. {{?f-mt-someone-bay|Biri şemsiyesi açık, yükleme kapısından giriyor}}.',
      ),
      L('{{f-mt-bay-2240|22:40 Nat. Hist. loading bay UNLOCKED. Locked it}}. Nobody about.', '{{f-mt-bay-2240|22:40 Doğa Tarihi yükleme kapısı AÇIK. Kilitledim}}. Ortalıkta kimse yok.'),
      L('{{f-mt-found-0540|05:40 Store lamp on. Went down. Found Dr Lindahl}}. Rang 112, then Mr Ekdahl.', '{{f-mt-found-0540|05:40 Deponun lambası yanıyor. İndim. Dr. Lindahl’ı buldum}}. 112’yi, sonra Ekdahl Bey’i aradım.'),
    ],
  },
  {
    id: 'ev-mt-cardlog', code: 'N-19', name: L('Staff door: card log', 'Personel kapısı: kart kaydı'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-quay',
    foundAt: L('Terminal at the guard’s desk', 'Bekçi masasındaki terminal'), relatedPeople: ['simon', 'nora', 'p-vera'],
    description: L('The Natural History Museum’s staff door. The loading bay has no reader.', 'Doğa Tarihi Müzesi’nin personel kapısı. Yükleme kapısında okuyucu yok.'),
    body: [
      L('STAFF DOOR · Natural History Museum · card log', 'PERSONEL KAPISI · Doğa Tarihi Müzesi · kart kaydı'),
      L('Mon 23 → Tue 24: {{?f-mt-no-cards-tue|no card used between 18:40 and 07:31}}', '23 Pzt → 24 Salı: {{?f-mt-no-cards-tue|18:40 ile 07:31 arasında kart kullanılmadı}}'),
      L('Fri 27: 08:12 IN V. Lindahl (no OUT) · {{f-mt-simon-out|18:05 OUT S. Ekdahl}}', '27 Cuma: 08:12 GİRİŞ V. Lindahl (ÇIKIŞ yok) · {{f-mt-simon-out|18:05 ÇIKIŞ S. Ekdahl}}'),
      L('{{f-mt-nora-in|20:28 IN N. Falk}} · {{f-mt-nora-out|21:22 OUT N. Falk}}', '{{f-mt-nora-in|20:28 GİRİŞ N. Falk}} · {{f-mt-nora-out|21:22 ÇIKIŞ N. Falk}}'),
      L('No further entries until Sat 06:20 IN S. Ekdahl.', 'Cumartesi 06:20 GİRİŞ S. Ekdahl’a kadar başka kayıt yok.'),
    ],
  },

  // ── the workshop (search warrant)
  {
    id: 'ev-mt-jobbook', code: 'N-20', name: L('Wiik Meteorites: job book', 'Wiik Göktaşları: iş defteri'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-workshop',
    foundAt: L('Konrad Wiik’s desk', 'Konrad Wiik’in masası'), relatedPeople: ['konrad', 'simon'],
    description: L('Every cut and every etch, with the customer’s name.', 'Her kesim ve her dağlama, müşterinin adıyla.'),
    body: [
      L('WIIK METEORITES · job book · October', 'WIIK GÖKTAŞLARI · iş defteri · ekim'),
      L('02/10 Oslo collector: three Gibeon slices polished, invoiced.', '02/10 Oslolu koleksiyoncu: üç Gibeon dilimi parlatıldı, fatura kesildi.'),
      L(
        '{{f-mt-job-simon|14/10 S. Ekdahl (private): Muonionalusta slice, trim to 212 g, etch “old style”, coarse. Cash €300. No invoice}}.',
        '{{f-mt-job-simon|14/10 S. Ekdahl (özel): Muonionalusta dilimi, 212 grama kesilecek, “eski usul” kaba dağlama. Nakit 300 avro. Fatura yok}}.',
      ),
      L('21/10 S.E. collected.', '21/10 S.E. teslim aldı.'),
    ],
  },
  {
    id: 'ev-mt-vancam', code: 'N-21', name: L('Dashcam card, Wiik’s van', 'Araç kamerası kartı, Wiik’in minibüsü'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-workshop',
    foundAt: L('Windscreen of the van, Wiik’s yard', 'Minibüsün ön camı, Wiik’in avlusu'), relatedPeople: ['konrad'],
    description: L('A memory card that loops the last two weeks.', 'Son iki haftayı döngüyle kaydeden bir hafıza kartı.'),
  },

  // ── from the lab
  {
    id: 'ev-mt-autopsy', code: 'N-22', name: L('Post-mortem report', 'Otopsi raporu'), kind: 'forensic', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Hallstedt mortuary', 'Hallstedt morgu'), relatedPeople: ['p-vera'],
    description: L('The full examination, Saturday afternoon.', 'Cumartesi öğleden sonra yapılan tam inceleme.'),
    body: [
      L('Post-mortem · V. Lindahl · Saturday 28 November', 'Otopsi · V. Lindahl · 28 Kasım Cumartesi'),
      L('{{f-mt-hypoxia|Cause of death: hypoxia in a nitrogen atmosphere. Death around 21:50}}.', '{{f-mt-hypoxia|Ölüm sebebi: azotlu ortamda oksijensizlik. Ölüm 21:50 sularında}}.'),
      L(
        '{{f-mt-knuckles|Right hand: fresh bruising over the knuckles, one nail torn; consistent with striking a hard flat surface}}.',
        '{{f-mt-knuckles|Sağ el: parmak eklemlerinde taze morluk, bir tırnak kopmuş; sert ve düz bir yüzeye vurmayla uyumlu}}.',
      ),
      L('No alcohol. No other injury.', 'Alkol yok. Başka yara yok.'),
    ],
  },
  {
    id: 'ev-mt-slicereport', code: 'N-23', name: L('Metallurgy: the “Brunnsvik” slice', 'Metalurji: “Brunnsvik” dilimi'), kind: 'forensic', role: 'decisive', reliability: 'confirmed',
    foundAt: L('University metallurgy lab', 'Üniversite metalurji laboratuvarı'), relatedPeople: [],
    description: L('What the iron is, and when it was cut.', 'Demirin ne olduğu ve ne zaman kesildiği.'),
    body: [
      L('Metallurgy · the “M-0412 Brunnsvik” slice · university lab', 'Metalurji · “M-0412 Brunnsvik” dilimi · üniversite laboratuvarı'),
      L(
        '{{f-mt-muonio|Nickel 8.4 %; band width and trace elements match Muonionalusta (Sweden). Not consistent with Brunnsvik}}.',
        '{{f-mt-muonio|Nikel %8,4; bant genişliği ve iz elementler Muonionalusta (İsveç) ile uyumlu. Brunnsvik’le uyuşmuyor}}.',
      ),
      L(
        '{{f-mt-new-etch|Faces sawn and etched with a trade ferric etchant within the last two months}}.',
        '{{f-mt-new-etch|Yüzeyler son iki ay içinde testereyle kesilmiş ve piyasada satılan demir klorürle dağlanmış}}.',
      ),
      L('Edge: white enamel numerals under black lacquer.', 'Kenar: siyah lakın altında beyaz emaye rakamlar.'),
    ],
  },
  {
    id: 'ev-mt-dashcam', code: 'N-24', name: L('Dashcam: Friday on Ostkai', 'Araç kamerası: cuma gecesi Ostkai'), kind: 'footage', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Digital lab', 'Dijital laboratuvar'), relatedPeople: ['konrad'],
    description: L('Forty minutes of the loading bay, seen through a wet windscreen.', 'Islak bir ön camın ardından kırk dakikalık yükleme kapısı görüntüsü.'),
    body: [
      L('Dashcam · WIIK van · Friday 27 November · forward view, Ostkai', 'Araç kamerası · WIIK minibüsü · 27 Kasım Cuma · ön görüş, Ostkai'),
      L('21:19 parks facing the loading bay, engine running.', '21:19 yükleme kapısına dönük park ediyor, motor çalışıyor.'),
      L(
        '{{f-mt-man-2133|21:33 a man on foot from the town end, a striped umbrella up, opens the bay door and goes in}}. Face hidden by the umbrella.',
        '{{f-mt-man-2133|21:33 şehir tarafından yürüyerek gelen, çizgili şemsiyesi açık bir adam yükleme kapısını açıp içeri giriyor}}. Yüzü şemsiyenin arkasında.',
      ),
      L('21:50 the driver makes a phone call (cabin audio, one ring tone, no answer).', '21:50 sürücü bir telefon açıyor (kabin sesi, çalıyor, açan yok).'),
      L('{{f-mt-driver-stayed|Driver’s door not opened from 21:19 to 21:58; 21:58 drives off}}.', '{{f-mt-driver-stayed|Sürücü kapısı 21:19’dan 21:58’e kadar açılmıyor; 21:58’de hareket ediyor}}.'),
    ],
  },
  {
    id: 'ev-mt-wifi', code: 'N-25', name: L('Museum IT: staff Wi-Fi log', 'Müze bilgi işlem: personel ağı kaydı'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Museum IT contractor', 'Müzenin bilgi işlem firması'), relatedPeople: ['simon', 'nora', 'p-vera'],
    description: L('Which staff phones the building’s network saw on Friday night.', 'Binanın ağının cuma gecesi hangi personel telefonlarını gördüğü.'),
    body: [
      L('MUSEUM IT · staff Wi-Fi · device log · Friday 27 November', 'MÜZE BİLGİ İŞLEM · personel kablosuz ağı · cihaz kaydı · 27 Kasım Cuma'),
      L('VLINDAHL-PHONE joined 08:12 · NFALK-PHONE 20:28–21:23', 'VLINDAHL-TELEFON bağlandı 08:12 · NFALK-TELEFON 20:28–21:23'),
      L(
        '{{f-mt-wifi-2131|SEKDAHL-PHONE joined 21:31 (access point: basement / bay) · left 22:04}}',
        '{{f-mt-wifi-2131|SEKDAHL-TELEFON 21:31’de bağlandı (erişim noktası: bodrum / yükleme) · 22:04’te ayrıldı}}',
      ),
    ],
  },
  {
    // granted when "The van at the bay" is confirmed: the prosecutor's application, waiting for the duty judge
    id: 'ev-mt-warrantreq', code: 'N-26', name: L('Search warrant application: Wiik Meteorites', 'Arama kararı talebi: Wiik Göktaşları'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Prosecutor’s office', 'Savcılık'), relatedPeople: ['konrad'],
    description: L('Sent to the duty judge. Not signed yet.', 'Nöbetçi hâkime gönderildi. Henüz imzalanmadı.'),
    body: [
      L('To the duty judge: search of the workshop of K. Wiik, Gamla Torg 3, and of his van.', 'Nöbetçi hâkimliğe: K. Wiik’in Gamla Torg 3’teki atölyesinde ve minibüsünde arama yapılması.'),
      L('Grounds: his van at the museum’s loading bay at 21:35; the keeper rang him at 20:50.', 'Gerekçe: minibüsü 21:35’te müzenin yükleme kapısında; küratör onu 20:50’de aramış.'),
      L('Signature: —', 'İmza: —'),
    ],
  },
  {
    id: 'ev-mt-warrant', code: 'N-27', name: L('Search warrant: Wiik Meteorites', 'Arama kararı: Wiik Göktaşları'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Duty judge', 'Nöbetçi hâkim'), relatedPeople: ['konrad'],
    description: L('Signed. The workshop and the van are open to you.', 'İmzalandı. Atölye de minibüs de artık sana açık.'),
    body: [
      L('Granted: search of the workshop and van of K. Wiik, Gamla Torg 3.', 'Kabul edildi: K. Wiik’in Gamla Torg 3’teki atölyesinde ve minibüsünde arama.'),
      L('— Duty judge, Hallstedt District Court', '— Nöbetçi hâkim, Hallstedt Asliye Ceza Mahkemesi'),
    ],
  },

  // ── what people hand over
  {
    id: 'ev-mt-taxi', code: 'N-28', name: L('Taxi receipt: Astrid Lindahl', 'Taksi fişi: Astrid Lindahl'), kind: 'financial', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Astrid Lindahl’s coat pocket', 'Astrid Lindahl’ın palto cebi'), relatedPeople: ['astrid'],
    description: L('Friday evening, Ostkai to Vesterlund.', 'Cuma akşamı, Ostkai’den Vesterlund’a.'),
    body: [
      L('HALLSTEDT TAXI · receipt', 'HALLSTEDT TAKSİ · fiş'),
      L('Pick-up Ostkai 6, 19:42 · {{f-mt-taxi-2006|drop Vesterlund, Bergvei 14, 20:06}}', 'Alış Ostkai 6, 19:42 · {{f-mt-taxi-2006|bırakış Vesterlund, Bergvei 14, 20:06}}'),
      L('€23.40 · card · A. LINDAHL', '23,40 avro · kart · A. LINDAHL'),
    ],
  },
  {
    id: 'ev-mt-jeweller', code: 'N-29', name: L('Delivery note: Holt, jeweller', 'Teslim notu: Kuyumcu Holt'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Nora Falk’s camera bag', 'Nora Falk’ın fotoğraf makinesi çantası'), relatedPeople: ['nora'],
    description: L('Signed for on Friday night, two kilometres from the museum.', 'Cuma gecesi, müzeden iki kilometre ötede imzalanmış.'),
    body: [
      L('HOLT GOLDSMITHS · Storgata 21 · delivery note', 'KUYUMCU HOLT · Storgata 21 · teslim notu'),
      L('Catalogue prints, 24 sheets, from N. Falk. {{f-mt-jeweller-2140|Received 21:40, Friday}}. — E. Holt', 'Katalog baskıları, 24 yaprak, N. Falk’tan. {{f-mt-jeweller-2140|Teslim alındı: 21:40, cuma}}. — E. Holt'),
    ],
  },
  {
    // the night fork's long option: walking Nils's 21:35 round with him
    id: 'ev-mt-nils2', code: 'N-30', name: L('Nils Brekke, on the quay at night', 'Nils Brekke, gece rıhtımda'), kind: 'testimony', role: 'supporting', reliability: 'reliable',
    foundAt: L('Ostkai, Saturday night, on his round', 'Ostkai, cumartesi gecesi, turunda'), relatedPeople: ['p-nils', 'konrad'],
    description: L('What he remembered standing where he stood at 21:35.', '21:35’te durduğu yerde yeniden durunca hatırladıkları.'),
    body: [
      L('I write the round after I’ve walked it, Detective. So twenty-five to ten is when I wrote it, not when I saw it.', 'Turu yürüdükten sonra yazarım, Komiser. Yani ona yirmi beş kala yazdığım saat; gördüğüm saat değil.'),
      L(
        '{{f-mt-nils-foot|He came on foot from the town end of the quay. The van’s door never opened; the driver sat there smoking}}.',
        '{{f-mt-nils-foot|Adam rıhtımın şehir tarafından yürüyerek geldi. Minibüsün kapısı hiç açılmadı; sürücü oturmuş, sigara içiyordu}}.',
      ),
      L('{{f-mt-umbrella-striped|The umbrella was green and white, striped, like the ones in the shop}}.', '{{f-mt-umbrella-striped|Şemsiye yeşil beyaz çizgiliydi; dükkânda satılanlardan}}.'),
      L('(He turns his book round so you can read it.) I didn’t write that part down. I should have.', '(Defterini sana doğru çevirir.) O kısmı yazmadım. Yazmalıydım.'),
    ],
  },
];

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-mt-key', evidenceId: 'ev-mt-key', discipline: 'fingerprints', name: L('Key G-3 (prints)', 'G-3 anahtarı (izler)'),
    result: [L('Powder and light source on the key, the ring and the tag.', 'Anahtara, halkaya ve etikete toz ve ışık uygulandı.')],
    conclusion: L('Someone wiped the key before leaving it in the lock.', 'Biri anahtarı kilitte bırakmadan önce silmiş.'),
    v2: { minutes: 120, facts: ['f-mt-key-wiped'] },
  },
  {
    id: 'a-mt-autopsy', evidenceId: 'ev-mt-doctor', discipline: 'autopsy', name: L('Full post-mortem', 'Tam otopsi'),
    lockedReason: L('The coroner orders a full post-mortem only for a suspicious death.', 'Adli tıp tam otopsiyi yalnızca şüpheli bir ölümde ister.'),
    result: [L('The full examination, done on Saturday afternoon.', 'Cumartesi öğleden sonra yapılan tam inceleme.')],
    conclusion: L('She died for lack of oxygen, and she fought the door.', 'Oksijensizlikten öldü; kapıyla boğuşmuş.'),
    reveals: ['ev-mt-autopsy'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-mt-slice', evidenceId: 'ev-mt-slice', discipline: 'trace', name: L('The slice (metallurgy)', 'Dilim (metalurji)'),
    lockedReason: L('The director will not let the museum’s new treasure out of its case without a reason.', 'Müdür, müzenin yeni hazinesini bir sebep olmadan vitrininden çıkartmaz.'),
    result: [L('Nickel content, band width, trace elements and the cut faces under the microscope.', 'Nikel oranı, bant genişliği, iz elementler ve mikroskop altında kesit yüzeyleri.')],
    conclusion: L('The slice is a common Swedish iron, cut and etched this autumn.', 'Dilim sıradan bir İsveç demiri; bu sonbahar kesilip dağlanmış.'),
    reveals: ['ev-mt-slicereport'],
    v2: { minutes: 300, locked: true },
  },
  {
    // side question: makes the lie round easier
    id: 'a-mt-card', evidenceId: 'ev-mt-oldcard', discipline: 'document', name: L('The 1881 card (ink)', '1881 kartı (mürekkep)'),
    lockedReason: L('The document lab wants a reason to doubt a card that looks a hundred and forty years old.', 'Belge laboratuvarı yüz kırk yıllık görünen bir karttan şüphelenmek için bir sebep istiyor.'),
    result: [L('Iron-gall ink, tested for how far it has oxidised into the paper.', 'Demir-mazı mürekkebi; kâğıda ne kadar işleyip oksitlendiği ölçüldü.')],
    conclusion: L('The writing on the card is weeks old.', 'Karttaki yazı birkaç haftalık.'),
    v2: { minutes: 240, locked: true, facts: ['f-mt-ink-fresh'] },
  },
  {
    // the duty judge's lab line: for a player who files "The van at the bay" too late for the night
    id: 'a-mt-warrant', evidenceId: 'ev-mt-warrantreq', discipline: 'records', name: L('Search warrant (duty judge)', 'Arama kararı (nöbetçi hâkim)'),
    lockedReason: L('The judge needs a reason to search a dealer’s workshop.', 'Hâkim bir satıcının atölyesini aratmak için bir sebep ister.'),
    result: [L('The duty judge reads the application.', 'Nöbetçi hâkim talebi okuyor.')],
    conclusion: L('The warrant is signed.', 'Arama kararı imzalandı.'),
    reveals: ['ev-mt-warrant'],
    v2: {
      minutes: 360, locked: true,
      // wave 15: with the van filed on day 1 the judge signs that evening anyway (n1-mt-warrant) — the job is not offered
      overnightReason: L('No need to send it: the duty judge signs this evening.', 'Göndermene gerek yok: nöbetçi hâkim bu akşam imzalıyor.'),
    },
  },
  {
    id: 'a-mt-dashcam', evidenceId: 'ev-mt-vancam', discipline: 'digital', name: L('The van’s dashcam', 'Minibüsün araç kamerası'),
    result: [L('The loop for Friday evening, frame by frame.', 'Cuma akşamının kaydı, kare kare.')],
    conclusion: L('The van’s driver never got out; someone else went in at the bay.', 'Minibüsün sürücüsü hiç inmemiş; yükleme kapısından başka biri girmiş.'),
    reveals: ['ev-mt-dashcam'],
    v2: { minutes: 180 },
  },
  {
    // the night fork's default option starts it; "The driver stayed" unlocks it for everyone else
    id: 'a-mt-wifi', evidenceId: 'ev-mt-cardlog', discipline: 'digital', name: L('Staff Wi-Fi log (museum IT)', 'Personel ağı kaydı (müze bilgi işlem)'),
    lockedReason: L('The IT contractor pulls the network log only once the police know who they are looking for.', 'Bilgi işlem firması ağ kaydını ancak polis kimi aradığını bildiğinde çıkarır.'),
    result: [L('Every staff phone the building’s access points saw on Friday night.', 'Binanın erişim noktalarının cuma gecesi gördüğü bütün personel telefonları.')],
    conclusion: L('A staff phone was in the basement when she died.', 'Öldüğü sırada bodrumda bir personel telefonu vardı.'),
    reveals: ['ev-mt-wifi'],
    v2: { minutes: 120, locked: true },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-mt-nils', speakerId: 'p-nils', lane: 'nils', time: '05:40', truthful: true, text: L('Nils Brekke: found Dr Lindahl in the dry store at 05:40.', 'Nils Brekke: Dr. Lindahl’ı 05:40’ta kuru depoda buldu.') },

  { id: 's-mt-simon-home', speakerId: 'simon', lane: 'simon', time: '18:15', truthful: false, text: L('Simon: at home from 18:15 on Friday; Vera rang at 21:24 about the press conference.', 'Simon: cuma 18:15’ten beri evdeydi; Vera 21:24’te basın toplantısı için aradı.') },
  { id: 's-mt-simon-bay', speakerId: 'simon', lane: 'simon', time: '21:30', truthful: false, text: L('Simon: came to the bay when Vera rang, found nobody, went home; never went down to the store.', 'Simon: Vera arayınca yükleme kapısına geldi, kimseyi bulamadı, eve döndü; depoya hiç inmedi.') },
  { id: 's-mt-simon-found', speakerId: 'simon', lane: 'simon', time: '07:40', truthful: false, text: L('Simon: found the Brunnsvik in drawer 9 on Thursday, where it had lain since 1974.', 'Simon: Brunnsvik’i perşembe günü, 1974’ten beri durduğu 9 numaralı çekmecede buldu.') },
  { id: 's-mt-simon-nora', speakerId: 'simon', lane: 'simon', truthful: false, text: L('Simon: Nora laid out the recount trays.', 'Simon: sayım tablalarını Nora hazırladı.') },
  { id: 's-mt-simon-nowiik', speakerId: 'simon', lane: 'simon', truthful: false, text: L('Simon: has never done business with Konrad Wiik.', 'Simon: Konrad Wiik’le hiç iş yapmadı.') },
  { id: 's-mt-simon-fine', speakerId: 'simon', lane: 'simon', truthful: false, text: L('Simon: the gallery was never really in danger.', 'Simon: salon hiçbir zaman gerçekten tehlikede değildi.') },
  { id: 's-mt-simon-confession', speakerId: 'simon', lane: 'simon', time: '21:47', truthful: true, text: L('Simon: shut Vera in the dry store and started the purge, to save the gallery and his Brunnsvik.', 'Simon: salonu ve Brunnsvik’ini kurtarmak için Vera’yı kuru depoya kapatıp azotu başlattı.') },

  { id: 's-mt-nora-home', speakerId: 'nora', lane: 'nora', truthful: false, text: L('Nora: at home all Friday evening.', 'Nora: cuma akşamı boyunca evdeydi.') },
  { id: 's-mt-nora-studio', speakerId: 'nora', lane: 'nora', time: '20:28', truthful: true, text: L('Nora: used the studio for a private job from 20:28 to 21:22.', 'Nora: 20:28’den 21:22’ye kadar stüdyoyu özel bir iş için kullandı.') },
  { id: 's-mt-nora-nokey', speakerId: 'nora', lane: 'nora', truthful: false, text: L('Nora: has never had a gallery key.', 'Nora: hiç salon anahtarı olmadı.') },
  { id: 's-mt-nora-lost', speakerId: 'nora', lane: 'nora', truthful: true, text: L('Nora: lost key G-3 in July and never reported it.', 'Nora: G-3 anahtarını temmuzda kaybetti, hiç bildirmedi.') },

  { id: 's-mt-astrid-month', speakerId: 'astrid', lane: 'astrid', truthful: false, text: L('Astrid: had not seen her mother for a month.', 'Astrid: annesini bir aydır görmemişti.') },
  { id: 's-mt-astrid-row', speakerId: 'astrid', lane: 'astrid', time: '19:05', truthful: true, text: L('Astrid: visited her mother on Friday 19:05–19:40; they quarrelled about Toronto.', 'Astrid: cuma 19:05–19:40 arası annesini ziyaret etti; Toronto yüzünden tartıştılar.') },

  { id: 's-mt-wiik-oslo', speakerId: 'konrad', lane: 'konrad', truthful: false, text: L('Konrad: in Oslo on Friday night.', 'Konrad: cuma gecesi Oslo’daydı.') },
  { id: 's-mt-wiik-van', speakerId: 'konrad', lane: 'konrad', time: '21:19', truthful: true, text: L('Konrad: waited in his van at the bay from 21:19 to 21:58 and never got out.', 'Konrad: 21:19’dan 21:58’e kadar yükleme kapısında minibüsünde bekledi, hiç inmedi.') },
  { id: 's-mt-wiik-etched', speakerId: 'konrad', lane: 'konrad', truthful: true, text: L('Konrad: trimmed and etched a Muonionalusta slice for Simon Ekdahl in October.', 'Konrad: ekimde Simon Ekdahl için bir Muonionalusta dilimini kesip dağladı.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-mt-home', statementId: 's-mt-simon-home', evidenceId: 'ev-mt-wifi', summary: L('Simon says he was at home from 18:15. His phone joined the museum’s network at 21:31, in the basement.', 'Simon 18:15’ten beri evde olduğunu söylüyor. Telefonu 21:31’de bodrumda, müzenin ağına bağlanmış.') },
  { id: 'c-mt-found', statementId: 's-mt-simon-found', evidenceId: 'ev-mt-photolog', summary: L('Simon says the Brunnsvik lay in drawer 9 since 1974. Under its lacquer is the number of the slice counted in drawer 6 the day before.', 'Simon, Brunnsvik’in 1974’ten beri 9 numaralı çekmecede durduğunu söylüyor. Lakın altında, bir gün önce 6 numaralı çekmecede sayılan dilimin numarası var.') },
  { id: 'c-mt-fine', statementId: 's-mt-simon-fine', evidenceId: 'ev-mt-committee', summary: L('Simon says the gallery was never in danger. The committee votes on closing it on Thursday.', 'Simon salonun hiç tehlikede olmadığını söylüyor. Komisyon perşembe günü kapatılmasını oylayacak.') },
  { id: 'c-mt-nora', statementId: 's-mt-nora-home', evidenceId: 'ev-mt-cardlog', summary: L('Nora says she was at home on Friday evening. Her card was in the building from 20:28 to 21:22.', 'Nora cuma akşamı evde olduğunu söylüyor. Kartı 20:28 ile 21:22 arasında binadaymış.') },
  { id: 'c-mt-nokey', statementId: 's-mt-nora-nokey', evidenceId: 'ev-mt-keyreg', summary: L('Nora says she never had a gallery key. G-3 was issued to her in June.', 'Nora hiç salon anahtarı olmadığını söylüyor. G-3 haziranda ona verilmiş.') },
  { id: 'c-mt-month', statementId: 's-mt-astrid-month', evidenceId: 'ev-mt-roundlog', summary: L('Astrid says she had not seen her mother for a month. The guard signed her in on Friday at 19:05.', 'Astrid annesini bir aydır görmediğini söylüyor. Bekçi onu cuma günü 19:05’te deftere yazmış.') },
  { id: 'c-mt-oslo', statementId: 's-mt-wiik-oslo', evidenceId: 'ev-mt-roundlog', summary: L('Konrad says he was in Oslo. His van stood at the museum’s loading bay at 21:35.', 'Konrad Oslo’da olduğunu söylüyor. Minibüsü 21:35’te müzenin yükleme kapısındaymış.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-mt-gallery', text: L('To keep his fake Brunnsvik, and with it the gallery he built, from being exposed before the vote', 'Sahte Brunnsvik’in, onunla birlikte de kurduğu salonun, oylamadan önce açığa çıkmasını önlemek') },
    { id: 'm-mt-money', text: L('Money: the dealer’s fake and its price', 'Para: satıcının sahtesi ve fiyatı') },
    { id: 'm-mt-family', text: L('A family quarrel and an inheritance', 'Bir aile kavgası ve bir miras') },
  ],
  methods: [
    { id: 'x-mt-purge', text: L('Shut in the dry store while the purge was started by hand from outside', 'Kuru depoya kapatıldı, azot dışarıdan elle başlatıldı') },
    { id: 'x-mt-accident', text: L('Went in during the night purge by mistake', 'Gece azot basılırken yanlışlıkla içeri girdi') },
    { id: 'x-mt-struck', text: L('Struck and left in the store', 'Vurulup depoda bırakıldı') },
  ],
  windows: [
    { id: 'w-mt-2146', text: L('21:46 – 21:50', '21:46 – 21:50') },
    { id: 'w-mt-2028', text: L('20:28 – 21:22', '20:28 – 21:22') },
    { id: 'w-mt-2300', text: L('At the 23:00 timer purge', '23:00 zamanlayıcı döngüsünde') },
  ],
  correctWindowId: 'w-mt-2146',
  decisiveEvidence: ['ev-mt-purgelog', 'ev-mt-photolog', 'ev-mt-catalogue', 'ev-mt-roundlog', 'ev-mt-wifi', 'ev-mt-slice', 'ev-mt-slicereport', 'ev-mt-alarmlog'],
  clearing: { nora: ['ev-mt-jeweller', 'ev-mt-wifi'], astrid: ['ev-mt-taxi', 'ev-mt-roundlog'], konrad: ['ev-mt-roundlog', 'ev-mt-dashcam'], simon: [] },
  keyContradictions: ['c-mt-home', 'c-mt-found'],
  weights: { culprit: 30, motive: 15, method: 10, window: 10, evidence: 20, contradictions: 5, alternatives: 10 },
};

export const hints: CaseDefinition['hints'] = [
  {
    id: 'mt-h1', until: { deductions: ['d-mt-purge'] },
    text: L('Go down to the store. A timer and a hand leave different marks on a panel; a door shows which side someone was on.', 'Depoya in. Bir zamanlayıcıyla bir el, panelde farklı izler bırakır; bir kapı da birinin hangi tarafta olduğunu gösterir.'),
  },
  {
    id: 'mt-h2', requires: { deductions: ['d-mt-purge'] }, until: { deductions: ['d-mt-twice'] },
    text: L('She was looking at photographs of the recount. Read the photo log line by line, especially the edges.', 'Yeniden sayımın fotoğraflarına bakıyordu. Fotoğraf kaydını satır satır oku; özellikle kenarları.'),
  },
  {
    id: 'mt-h3', requires: { deductions: ['d-mt-twice'] }, until: { deductions: ['d-mt-staged'] },
    text: L('Nothing was stolen on Tuesday. Ask the gallery’s own alarm in what order things happened, and which way the fire door gave.', 'Pazartesi gecesi hiçbir şey çalınmadı. Salonun kendi alarmına olayların sırasını sor; yangın kapısının da hangi yöne doğru zorlandığına bak.'),
  },
  {
    id: 'mt-h4', requires: { facts: ['f-mt-call-wiik'] }, until: { deductions: ['d-mt-van'] },
    text: L('She rang a dealer that evening. The guard across the quay writes down everything he sees.', 'O akşam bir satıcıyı aradı. Rıhtımın karşısındaki bekçi gördüğü her şeyi yazar.'),
  },
  {
    id: 'mt-h5', requires: { deductions: ['d-mt-van'] }, until: { deductions: ['d-mt-inside'] },
    text: L('Someone went in at the bay, where there is no card reader. A phone does not need a card to be remembered.', 'Biri kart okuyucusu olmayan yükleme kapısından girdi. Bir telefonun hatırlanması için kart gerekmez.'),
  },
  {
    id: 'mt-h6',
    text: L('Every story about Friday night can be checked against a log: the store’s panel, the guard’s book, the staff door, her desk phone.', 'Cuma gecesine dair her hikâye bir kayıtla sınanabilir: deponun paneli, bekçinin defteri, personel kapısı, masasındaki telefon.'),
  },
];
