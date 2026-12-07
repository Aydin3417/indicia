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
    id: 'ev-mt-incident', code: 'N-01', name: L('Incident report: Tuesday’s break-in', 'Olay tutanağı: salı sabaha karşı', 'Einsatzbericht: der Einbruch am Dienstag'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Station file', 'Emniyet dosyası', 'Akte der Wache'), relatedPeople: ['p-nils'],
    description: L('The uniform’s report of the night nothing was taken.', 'Hiçbir şeyin alınmadığı gecenin ekip memuru tutanağı.', 'Der Bericht der Streife über die Nacht, in der nichts mitgenommen wurde.'),
    body: [
      L('HALLSTEDT POLICE · incident · Tuesday 24 November, 02:31 · Natural History Museum, Ostkai 6', 'HALLSTEDT EMNİYETİ · olay tutanağı · 24 Kasım Salı, 02:31 · Doğa Tarihi Müzesi, Ostkai 6', 'POLIZEI HALLSTEDT · Einsatz · Dienstag, 24. November, 02:31 · Naturkundemuseum, Ostkai 6'),
      L('{{f-mt-alarm-0210|Fire door alarm, meteorite gallery, 02:10}}. Guard N. Brekke on scene 02:24 from the Maritime Museum.', '{{f-mt-alarm-0210|Yangın kapısı alarmı, göktaşı salonu, 02:10}}. Bekçi N. Brekke Denizcilik Müzesi’nden gelip 02:24’te olay yerinde.', '{{f-mt-alarm-0210|Alarm Brandschutztür, Meteoritensaal, 02:10}}. Wächter N. Brekke um 02:24 vom Schifffahrtsmuseum aus vor Ort.'),
      L('{{f-mt-cases-open|All 14 cases open. No case forced. Display list checked: nothing missing}}.', '{{f-mt-cases-open|14 vitrinin 14’ü de açık. Zorlanmış vitrin yok. Sergi listesi kontrol edildi: eksik yok}}.', '{{f-mt-cases-open|Alle 14 Vitrinen offen. Keine Vitrine aufgebrochen. Ausstellungsliste geprüft: nichts fehlt}}.'),
      L('{{f-mt-key-g3|Case key, tag G-3, found in the lock of case 14}}. Bagged.', '{{f-mt-key-g3|G-3 etiketli vitrin anahtarı 14 numaralı vitrinin kilidinde bulundu}}. Torbalandı.', '{{f-mt-key-g3|Vitrinenschlüssel, Anhänger G-3, im Schloss von Vitrine 14 gefunden}}. Asserviert.'),
      L('Recorded as attempted burglary. No suspect. — PC T. Haug', 'Hırsızlık girişimi olarak kaydedildi. Şüpheli yok. — Polis Memuru T. Haug', 'Aufgenommen als versuchter Einbruch. Kein Tatverdächtiger. — POM T. Haug'),
    ],
  },
  {
    id: 'ev-mt-nils', code: 'N-02', name: L('Statement: Nils Brekke, night guard', 'İfade: Nils Brekke, gece bekçisi', 'Aussage: Nils Brekke, Nachtwächter'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Taken at the guard’s desk, 06:30', 'Bekçi masasında alındı, 06:30', 'Aufgenommen am Wächtertisch, 06:30'), relatedPeople: ['p-nils', 'p-vera'],
    description: L('The guard who found her, in his own slow words.', 'Onu bulan bekçi, kendi ağır sözleriyle.', 'Der Wächter, der sie gefunden hat, in seinen eigenen bedächtigen Worten.'),
    body: [
      L('Since the summer I walk both museums, one round an hour. I write every round in my book. It’s on my desk across the quay.', 'Yazdan beri iki müzeyi birden geziyorum, saatte bir tur. Her turu defterime yazarım. Defter rıhtımın karşısında, masamda.', 'Seit dem Sommer gehe ich beide Museen ab, eine Runde pro Stunde. Jede Runde schreibe ich in mein Buch. Das liegt drüben auf meinem Tisch, auf der anderen Seite vom Kai.'),
      L('{{?f-mt-fans|At about ten to ten, crossing the quay, I heard the store’s fans going. I thought: early tonight}}.', '{{?f-mt-fans|Ona on kala gibi rıhtımdan geçerken deponun fanlarını duydum. Bu gece erken başladı, dedim}}.', '{{?f-mt-fans|Gegen zehn vor zehn, als ich über den Kai ging, hörte ich die Gebläse vom Lager laufen. Ich dachte: heute früh dran}}.'),
      L('{{f-mt-found-0540|At twenty to six the store lamp was on. I went down. Dr Lindahl was on the floor between the cabinets}}.', '{{f-mt-found-0540|Altıya yirmi kala deponun lambası yanıyordu. Aşağı indim. Dr. Lindahl dolapların arasında yerdeydi}}.', '{{f-mt-found-0540|Um zwanzig vor sechs brannte die Lampe im Lager. Ich bin runter. Dr. Lindahl lag zwischen den Schränken auf dem Boden}}.'),
      L('Second time this year, Detective. In February it was a clock. I wrote that down too.', 'Bu yıl ikinci kez oluyor, Komiser. Şubatta bir saatti. Onu da yazmıştım.', 'Das zweite Mal dieses Jahr. Im Februar war es eine Uhr. Das habe ich auch aufgeschrieben.'),
    ],
  },
  {
    id: 'ev-mt-doctor', code: 'N-03', name: L('Duty doctor’s note', 'Nöbetçi hekimin notu', 'Notiz des Bereitschaftsarztes'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Iron dry store, 06:10', 'Kuru depo, 06:10', 'Trockenlager, 06:10'), relatedPeople: ['p-vera'],
    description: L('The first look at her, before any post-mortem.', 'Otopsiden önce yapılan ilk inceleme.', 'Der erste Blick auf sie, vor jeder Obduktion.'),
    body: [
      L('Duty doctor · V. Lindahl · Saturday 06:10 · iron dry store, basement', 'Nöbetçi hekim · V. Lindahl · Cumartesi 06:10 · kuru depo, bodrum', 'Bereitschaftsarzt · V. Lindahl · Samstag 06:10 · Trockenlager, Keller'),
      L('{{f-mt-asphyxia|No injuries. Signs of asphyxia, as in a room without oxygen}}.', '{{f-mt-asphyxia|Yara yok. Oksijensiz bir odadaki gibi boğulma belirtileri}}.', '{{f-mt-asphyxia|Keine Verletzungen. Zeichen einer Erstickung, wie in einem Raum ohne Sauerstoff}}.'),
      L('{{f-mt-purge-nightly|The room is flushed with nitrogen every night to keep the irons dry}}. Oxygen alarm off, per the notice on the door.', '{{f-mt-purge-nightly|Odaya demirler kuru kalsın diye her gece azot basılıyor}}. Kapıdaki nota göre oksijen alarmı kapalı.', '{{f-mt-purge-nightly|Der Raum wird jede Nacht mit Stickstoff gespült, damit die Eisen trocken bleiben}}. Sauerstoffalarm laut Aushang an der Tür aus.'),
      L('{{f-mt-window|Time of death between 21:00 and midnight}}. Post-mortem only if the death is suspicious. — Dr K. Moe', '{{f-mt-window|Ölüm saati 21:00 ile gece yarısı arası}}. Otopsi ancak ölüm şüpheliyse. — Dr. K. Moe', '{{f-mt-window|Todeszeitpunkt zwischen 21:00 Uhr und Mitternacht}}. Obduktion nur bei verdächtigem Tod. — Dr. K. Moe'),
    ],
  },
  {
    id: 'ev-mt-insurer', code: 'N-04', name: L('Insurer’s letter', 'Sigorta şirketinin mektubu', 'Schreiben des Versicherers'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Director’s copy, sent to the station', 'Müdürün nüshası, emniyete gönderildi', 'Kopie des Direktors, an die Wache geschickt'), relatedPeople: ['p-bjork', 'p-vera'],
    description: L('What the insurer asked for the morning after the break-in.', 'Hırsızlık girişiminin ertesi sabahı sigorta şirketinin istedikleri.', 'Was der Versicherer am Morgen nach dem Einbruch verlangte.'),
    body: [
      L('NORDHAV INSURANCE · to the Director, Hallstedt Natural History Museum · Tuesday 24 November', 'NORDHAV SİGORTA · Hallstedt Doğa Tarihi Müzesi Müdürlüğüne · 24 Kasım Salı', 'NORDHAV VERSICHERUNG · an den Direktor des Naturkundemuseums Hallstedt · Dienstag, 24. November'),
      L(
        '{{f-mt-insurer-count|Following last night’s incident, renewal on 1 December is conditional on a full count of the meteorite collection, signed by the Keeper}}.',
        '{{f-mt-insurer-count|Dün geceki olay nedeniyle poliçenin 1 Aralık’ta yenilenmesi, göktaşı koleksiyonunun küratör imzalı eksiksiz bir sayımına bağlıdır}}.',
        '{{f-mt-insurer-count|Nach dem Vorfall der vergangenen Nacht ist die Verlängerung zum 1. Dezember an eine vollständige, von der Kustodin unterzeichnete Zählung der Meteoritensammlung gebunden}}.',
      ),
      L('Schedule, note 7: {{?f-mt-lost-1974|M-0412, Brunnsvik slice: lost in the basement flood of 1974; written off, not insured}}.', 'Poliçe eki, not 7: {{?f-mt-lost-1974|M-0412, Brunnsvik dilimi: 1974 bodrum selinde kayıp; kayıtlardan düşüldü, sigortasız}}.', 'Verzeichnis, Anmerkung 7: {{?f-mt-lost-1974|M-0412, Brunnsvik-Scheibe: im Kellerhochwasser von 1974 verloren; abgeschrieben, nicht versichert}}.'),
      L('Should it ever be recovered, please send the Keeper’s certificate for revaluation.', 'Bir gün bulunursa yeniden değerleme için küratörün tasdik belgesini gönderiniz.', 'Sollte sie je wieder auftauchen, senden Sie bitte das Zertifikat der Kustodin zur Neubewertung.'),
    ],
  },
  {
    id: 'ev-mt-pcnote', code: 'N-05', name: L('First officer’s note', 'İlk gelen polisin notu', 'Notiz des ersten Beamten'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Station file', 'Emniyet dosyası', 'Akte der Wache'), relatedPeople: ['simon', 'p-bjork'],
    description: L('Who was called this morning, and what they said at the door.', 'Bu sabah kimin arandığı ve kapıda ne dedikleri.', 'Wer heute Morgen angerufen wurde und was an der Tür gesagt wurde.'),
    body: [
      L('First officer’s note · Saturday 06:35 · key holders', 'İlk gelen polisin notu · Cumartesi 06:35 · anahtar sahipleri', 'Notiz des ersten Beamten · Samstag 06:35 · Schlüsselinhaber'),
      L(
        'S. Ekdahl, deputy keeper, rung by the guard 05:46, here 06:20. {{?f-mt-simon-said-home|Says he was at home from a quarter past six on Friday evening}}.',
        'S. Ekdahl, küratör yardımcısı; bekçi 05:46’da aradı, 06:20’de geldi. {{?f-mt-simon-said-home|Cuma akşamı altıyı çeyrek geçeden beri evde olduğunu söylüyor}}.',
        'S. Ekdahl, stellv. Kustos, vom Wächter um 05:46 angerufen, um 06:20 vor Ort. {{?f-mt-simon-said-home|Gibt an, am Freitagabend ab Viertel nach sechs zu Hause gewesen zu sein}}.',
      ),
      L('L. Bjørk, director, informed 06:40. Asks that Monday’s press conference not be cancelled.', 'Müdür L. Bjørk’e 06:40’ta haber verildi. Pazartesi basın toplantısının iptal edilmemesini rica ediyor.', 'L. Bjørk, Direktor, um 06:40 verständigt. Bittet, die Pressekonferenz am Montag nicht abzusagen.'),
    ],
  },
  {
    id: 'ev-mt-key', code: 'N-06', name: L('Case key G-3', 'G-3 vitrin anahtarı', 'Vitrinenschlüssel G-3'), kind: 'physical', role: 'misleading', reliability: 'confirmed',
    foundAt: L('Lock of gallery case 14, Tuesday', 'Salonun 14 numaralı vitrininin kilidi, salı', 'Schloss von Vitrine 14 im Saal, Dienstag'), relatedPeople: [],
    description: L('A small brass case key on a ring with a plastic tag: G-3.', 'Plastik etiketli bir halkaya takılı küçük pirinç vitrin anahtarı: G-3.', 'Ein kleiner Vitrinenschlüssel aus Messing an einem Ring mit Plastikanhänger: G-3.'),
  },

  // ── the gallery
  {
    id: 'ev-mt-alarmlog', code: 'N-07', name: L('Gallery alarm log, Monday night', 'Salon alarm kaydı, pazartesi gecesi', 'Alarmprotokoll des Saals, Nacht zum Dienstag'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-gallery',
    foundAt: L('Alarm panel, meteorite gallery', 'Alarm paneli, göktaşı salonu', 'Alarmpult, Meteoritensaal'), relatedPeople: [],
    description: L('The panel’s own printout, torn off for the police.', 'Panelin kendi çıktısı; polis için koparılmış.', 'Der Ausdruck des Pults selbst, für die Polizei abgerissen.'),
    body: [
      L('ALARM PANEL · meteorite gallery · Monday 23 / Tuesday 24 November', 'ALARM PANELİ · göktaşı salonu · 23 Kasım Pazartesi / 24 Kasım Salı', 'ALARMPULT · Meteoritensaal · Montag, 23. / Dienstag, 24. November'),
      L('18:40 SET (guard). Night mode: doors arm the siren; interior sensors log only.', '18:40 KURULDU (bekçi). Gece modu: kapılar sireni çalıştırır; iç sensörler yalnızca kayıt tutar.', '18:40 SCHARF (Wächter). Nachtmodus: Türen lösen die Sirene aus; Innenmelder protokollieren nur.'),
      L('{{f-mt-motion-0152|01:52 MOTION, sensor M2 (gallery)}}', '{{f-mt-motion-0152|01:52 HAREKET, sensör M2 (salon)}}', '{{f-mt-motion-0152|01:52 BEWEGUNG, Melder M2 (Saal)}}'),
      L('{{f-mt-alarm-0210|02:10 FIRE DOOR G-E OPEN · SIREN}}', '{{f-mt-alarm-0210|02:10 YANGIN KAPISI G-E AÇIK · SİREN}}', '{{f-mt-alarm-0210|02:10 BRANDSCHUTZTÜR G-E OFFEN · SIRENE}}'),
      L('02:24 RESET (N. Brekke)', '02:24 SIFIRLANDI (N. Brekke)', '02:24 RÜCKGESETZT (N. Brekke)'),
    ],
  },
  {
    id: 'ev-mt-slice', code: 'N-08', name: L('The “Brunnsvik” slice', '“Brunnsvik” dilimi', 'Die „Brunnsvik“-Scheibe'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-gallery',
    foundAt: L('The new case by the gallery entrance', 'Salon girişindeki yeni vitrin', 'Die neue Vitrine am Eingang des Saals'), relatedPeople: [],
    description: L('A slice of etched iron, 212 g, taken out of its brass mount for the lab.', 'Dağlanmış bir demir dilimi, 212 gram; laboratuvar için pirinç tutucusundan çıkarıldı.', 'Eine Scheibe geätztes Eisen, 212 g, für das Labor aus ihrer Messinghalterung genommen.'),
  },

  // ── the basement
  {
    id: 'ev-mt-purgelog', code: 'N-09', name: L('Dry store: climate and purge log', 'Kuru depo: iklim ve azot kaydı', 'Trockenlager: Klima- und Spülprotokoll'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-store',
    foundAt: L('Purge panel, basement corridor', 'Azot paneli, bodrum koridoru', 'Spülpult, Kellergang'), relatedPeople: [],
    description: L('The panel prints every door event and every cycle.', 'Panel kapının her açılıp kapanışını ve her döngüyü yazdırır.', 'Das Pult druckt jedes Öffnen der Tür und jeden Durchgang.'),
    body: [
      L('DRY STORE · climate and purge log · Friday 27 November', 'KURU DEPO · iklim ve azot kaydı · 27 Kasım Cuma', 'TROCKENLAGER · Klima- und Spülprotokoll · Freitag, 27. November'),
      L('{{?f-mt-door-2138|21:38 DOOR OPEN}}', '{{?f-mt-door-2138|21:38 KAPI AÇIK}}', '{{?f-mt-door-2138|21:38 TÜR AUF}}'),
      L('{{f-mt-door-2146|21:46 DOOR CLOSED}}', '{{f-mt-door-2146|21:46 KAPI KAPALI}}', '{{f-mt-door-2146|21:46 TÜR ZU}}'),
      L('{{f-mt-manual|21:47 PURGE — MANUAL START (outside panel)}}', '{{f-mt-manual|21:47 AZOT — MANUEL BAŞLATMA (dış panel)}}', '{{f-mt-manual|21:47 SPÜLUNG — HANDSTART (Außenpult)}}'),
      L('{{f-mt-o2-2150|21:50 O2 4.1 % · LOW}} (alarm: no fuse)', '{{f-mt-o2-2150|21:50 O2 %4,1 · DÜŞÜK}} (alarm: sigorta yok)', '{{f-mt-o2-2150|21:50 O2 4,1 % · NIEDRIG}} (Alarm: keine Sicherung)'),
      L('22:07 PURGE END · 23:00 TIMER: skipped, O2 low · 05:40 DOOR OPEN', '22:07 AZOT BİTTİ · 23:00 ZAMANLAYICI: atlandı, O2 düşük · 05:40 KAPI AÇIK', '22:07 SPÜLUNG ENDE · 23:00 ZEITSCHALTUNG: übersprungen, O2 niedrig · 05:40 TÜR AUF'),
    ],
  },
  {
    id: 'ev-mt-oldcard', code: 'N-10', name: L('Catalogue card: No. 412, Brunnsvik', 'Katalog kartı: No. 412, Brunnsvik', 'Karteikarte: Nr. 412, Brunnsvik'), kind: 'document', role: 'supporting', reliability: 'unverified', locationId: 'loc-mt-store',
    foundAt: L('Drawer 9, iron dry store', '9 numaralı çekmece, kuru depo', 'Schublade 9, Trockenlager'), relatedPeople: [],
    description: L('The card that lay beside the slice when it was found. Brown ink, a copperplate hand.', 'Dilim bulunduğunda yanında duran kart. Kahverengi mürekkep, eğik ve süslü bir el yazısı.', 'Die Karte, die neben der Scheibe lag, als sie gefunden wurde. Braune Tinte, eine geschwungene Schönschrift.'),
    body: [
      L('No. 412. Brunnsvik. Fell 14 August 1879; seen from Hallstedt quay.', 'No. 412. Brunnsvik. Düşüş 14 Ağustos 1879; Hallstedt rıhtımından görüldü.', 'Nr. 412. Brunnsvik. Gefallen am 14. August 1879; vom Kai in Hallstedt aus gesehen.'),
      L('Slice, 212 grammes. Presented by Consul Aagaard, 1881.', 'Dilim, 212 gram. Konsolos Aagaard’ın bağışı, 1881.', 'Scheibe, 212 Gramm. Geschenk von Konsul Aagaard, 1881.'),
    ],
  },

  // ── the offices
  {
    id: 'ev-mt-photolog', code: 'N-11', name: L('Recount: photo log', 'Yeniden sayım: fotoğraf kaydı', 'Nachzählung: Fotoprotokoll'), kind: 'photo', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Vera Lindahl’s computer', 'Vera Lindahl’ın bilgisayarı', 'Vera Lindahls Computer'), relatedPeople: ['nora', 'simon'],
    description: L('One frame per tray, with what each frame shows. The number painted on a specimen’s edge is noted for every one.', 'Her tabla için bir kare ve karede ne göründüğü. Her numunenin kenarına boyanmış numara tek tek not edilmiş.', 'Eine Aufnahme pro Tablett, mit dem, was jede zeigt. Die auf den Rand eines Belegstücks gemalte Nummer ist bei jedem vermerkt.'),
    body: [
      L('RECOUNT · photo log · N. Falk · 25–26 November · raking flash, one frame per tray', 'YENİDEN SAYIM · fotoğraf kaydı · N. Falk · 25–26 Kasım · yandan flaş, her tabla için tek kare', 'NACHZÄHLUNG · Fotoprotokoll · N. Falk · 25.–26. November · Streiflicht-Blitz, eine Aufnahme pro Tablett'),
      // wave 15 (W14-C5 open issue): the deputy lays out trays every day of the recount, so "S.E." on Thursday's drawer
      // is routine on its face; what matters is that he did it alone, before the photographer came in
      L('Wed 09:40 · drawers 5–8 · trays laid out by S.E. and N.F.', 'Çar 09:40 · çekmece 5–8 · tablaları S.E. ile N.F. hazırladı', 'Mi 09:40 · Schubladen 5–8 · Tabletts ausgelegt von S.E. und N.F.'),
      L('IMG_4469 · Wed 10:10 · drawer 6 · M-0388 Gibeon, slice · edge: 388', 'IMG_4469 · Çar 10:10 · çekmece 6 · M-0388 Gibeon, dilim · kenar: 388', 'IMG_4469 · Mi 10:10 · Schublade 6 · M-0388 Gibeon, Scheibe · Rand: 388'),
      L('IMG_4471 · Wed 10:12 · drawer 6 · M-0390 Muonionalusta, slice · {{?f-mt-edge-wed|edge: 390}}', 'IMG_4471 · Çar 10:12 · çekmece 6 · M-0390 Muonionalusta, dilim · {{?f-mt-edge-wed|kenar: 390}}', 'IMG_4471 · Mi 10:12 · Schublade 6 · M-0390 Muonionalusta, Scheibe · {{?f-mt-edge-wed|Rand: 390}}'),
      L('IMG_4472 · Wed 10:13 · drawer 6 · M-0391 Gibeon, end piece · edge: 391', 'IMG_4472 · Çar 10:13 · çekmece 6 · M-0391 Gibeon, uç parça · kenar: 391', 'IMG_4472 · Mi 10:13 · Schublade 6 · M-0391 Gibeon, Endstück · Rand: 391'),
      L('IMG_4630 · Thu 08:05 · drawer 9 · M-0412 Brunnsvik, slice · FOUND · {{?f-mt-tray9-se|tray laid out by S.E., 07:40}}', 'IMG_4630 · Per 08:05 · çekmece 9 · M-0412 Brunnsvik, dilim · BULUNDU · {{?f-mt-tray9-se|tablayı S.E. hazırladı, 07:40}}', 'IMG_4630 · Do 08:05 · Schublade 9 · M-0412 Brunnsvik, Scheibe · GEFUNDEN · {{?f-mt-tray9-se|Tablett ausgelegt von S.E., 07:40}}'),
      L('IMG_4630 · Thu 08:05 · {{?f-mt-edge-thu|edge: black lacquer; under the flash, faint white numerals: 390}}', 'IMG_4630 · Per 08:05 · {{?f-mt-edge-thu|kenar: siyah lak; flaşta, lakın altında soluk beyaz rakamlar: 390}}', 'IMG_4630 · Do 08:05 · {{?f-mt-edge-thu|Rand: schwarzer Lack; im Blitzlicht schwache weiße Ziffern: 390}}'),
    ],
  },
  {
    id: 'ev-mt-catalogue', code: 'N-12', name: L('Catalogue database: recount export', 'Katalog veritabanı: sayım dökümü', 'Katalogdatenbank: Export der Nachzählung'), kind: 'digital', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Vera Lindahl’s computer', 'Vera Lindahl’ın bilgisayarı', 'Vera Lindahls Computer'), relatedPeople: ['simon', 'nora'],
    description: L('What the recount wrote into the register, entry by entry.', 'Sayımda envantere geçilenler, kayıt kayıt.', 'Was die Nachzählung ins Inventar geschrieben hat, Eintrag für Eintrag.'),
    body: [
      L('CATALOGUE · meteorites · recount export · Thursday 26 November, 17:02', 'KATALOG · göktaşları · sayım dökümü · 26 Kasım Perşembe, 17:02', 'KATALOG · Meteoriten · Export Nachzählung · Donnerstag, 26. November, 17:02'),
      L('M-0390 · Muonionalusta · drawer 6 · counted Wed 10:12 · S.E./N.F.', 'M-0390 · Muonionalusta · çekmece 6 · sayıldı Çar 10:12 · S.E./N.F.', 'M-0390 · Muonionalusta · Schublade 6 · gezählt Mi 10:12 · S.E./N.F.'),
      L('M-0412 · Brunnsvik · drawer 9 · counted Thu 08:05 · S.E. · {{?f-mt-lost-1974|status changed: LOST 1974 → PRESENT}}', 'M-0412 · Brunnsvik · çekmece 9 · sayıldı Per 08:05 · S.E. · {{?f-mt-lost-1974|durum değişti: KAYIP 1974 → MEVCUT}}', 'M-0412 · Brunnsvik · Schublade 9 · gezählt Do 08:05 · S.E. · {{?f-mt-lost-1974|Status geändert: VERLOREN 1974 → VORHANDEN}}'),
      L('{{f-mt-count-214|Total: 214 of 214 entries counted. Register complete}}.', '{{f-mt-count-214|Toplam: 214 kaydın 214’ü sayıldı. Envanter eksiksiz}}.', '{{f-mt-count-214|Gesamt: 214 von 214 Einträgen gezählt. Inventar vollständig}}.'),
    ],
  },
  {
    id: 'ev-mt-calls', code: 'N-13', name: L('Keeper’s desk phone: outgoing calls', 'Küratörün masa telefonu: giden aramalar', 'Tischtelefon der Kustodin: ausgehende Anrufe'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Keeper’s office', 'Küratör odası', 'Büro der Kustodin'), relatedPeople: ['p-vera', 'konrad'],
    description: L('The phone’s own list of the numbers she dialled on Friday.', 'Cuma günü çevirdiği numaralar, telefonun kendi listesinden.', 'Die eigene Liste des Telefons mit den Nummern, die sie am Freitag gewählt hat.'),
    body: [
      L('Desk phone · keeper’s office · outgoing · Friday 27 November', 'Masa telefonu · küratör odası · giden aramalar · 27 Kasım Cuma', 'Tischtelefon · Büro der Kustodin · ausgehend · Freitag, 27. November'),
      L('16:12 Nordhav Insurance · 6:40', '16:12 Nordhav Sigorta · 6:40', '16:12 Nordhav Versicherung · 6:40'),
      L('{{f-mt-call-wiik|20:50 WIIK METEORITES · 4:02}}', '{{f-mt-call-wiik|20:50 WIIK GÖKTAŞLARI · 4:02}}', '{{f-mt-call-wiik|20:50 Wiik Meteorites · 4:02}}'),
      L('{{f-mt-call-2124|21:24 0417 22 39 (mobile) · 3:05}}', '{{f-mt-call-2124|21:24 0417 22 39 (cep) · 3:05}}', '{{f-mt-call-2124|21:24 0417 22 39 (mobil) · 3:05}}'),
    ],
  },
  {
    id: 'ev-mt-printlog', code: 'N-14', name: L('Photo printer: job log', 'Fotoğraf yazıcısı: iş kaydı', 'Fotodrucker: Auftragsprotokoll'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Keeper’s office', 'Küratör odası', 'Büro der Kustodin'), relatedPeople: ['p-vera'],
    description: L('What the printer printed on Friday evening.', 'Yazıcının cuma akşamı bastıkları.', 'Was der Drucker am Freitagabend gedruckt hat.'),
    body: [
      L('Photo printer · job log · Friday', 'Fotoğraf yazıcısı · iş kaydı · cuma', 'Fotodrucker · Auftragsprotokoll · Freitag'),
      L('{{f-mt-printed-2041|20:41 V.LINDAHL · IMG_4471.tif, IMG_4630.tif · 2 prints, A4}}', '{{f-mt-printed-2041|20:41 V.LINDAHL · IMG_4471.tif, IMG_4630.tif · 2 baskı, A4}}', '{{f-mt-printed-2041|20:41 V.LINDAHL · IMG_4471.tif, IMG_4630.tif · 2 Drucke, A4}}'),
      L('Output tray: 0 sheets.', 'Çıkış tablası: 0 sayfa.', 'Ausgabefach: 0 Blatt.'),
    ],
  },
  {
    id: 'ev-mt-keyreg', code: 'N-15', name: L('Key register: gallery case keys', 'Anahtar defteri: salon vitrin anahtarları', 'Schlüsselbuch: Vitrinenschlüssel des Saals'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Staff board, first floor', 'Personel panosu, birinci kat', 'Schwarzes Brett, erster Stock'), relatedPeople: ['nora', 'simon', 'p-vera'],
    description: L('Who holds which of the four case keys.', 'Dört vitrin anahtarından hangisinin kimde olduğu.', 'Wer welchen der vier Vitrinenschlüssel hat.'),
    body: [
      L('KEY REGISTER · gallery case keys', 'ANAHTAR DEFTERİ · salon vitrin anahtarları', 'SCHLÜSSELBUCH · Vitrinenschlüssel Saal'),
      L('G-1 V. Lindahl · G-2 S. Ekdahl · G-4 guard’s cabinet', 'G-1 V. Lindahl · G-2 S. Ekdahl · G-4 bekçi dolabı', 'G-1 V. Lindahl · G-2 S. Ekdahl · G-4 Schrank des Wächters'),
      L('{{f-mt-g3-nora|G-3 · issued N. Falk, 3 June · returned: —}}', '{{f-mt-g3-nora|G-3 · verildi: N. Falk, 3 Haziran · iade: —}}', '{{f-mt-g3-nora|G-3 · ausgegeben an N. Falk, 3. Juni · zurück: —}}'),
    ],
  },
  {
    id: 'ev-mt-committee', code: 'N-16', name: L('Culture committee report', 'Kültür komisyonu raporu', 'Bericht des Kulturausschusses'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Director’s office', 'Müdürün odası', 'Büro des Direktors'), relatedPeople: ['p-bjork'],
    description: L('The city’s case for closing the gallery, flagged with yellow notes.', 'Belediyenin salonu kapatma gerekçesi; sarı notlarla işaretlenmiş.', 'Die Begründung der Stadt für die Schließung des Saals, gespickt mit gelben Zetteln.'),
    body: [
      L('HALLSTEDT CITY · culture committee · report on the Natural History Museum · September', 'HALLSTEDT BELEDİYESİ · kültür komisyonu · Doğa Tarihi Müzesi raporu · eylül', 'STADT HALLSTEDT · Kulturausschuss · Bericht zum Naturkundemuseum · September'),
      L('The roof needs €900,000. The meteorite gallery draws eleven visitors a day.', 'Çatı için 900.000 avro gerekiyor. Göktaşı salonuna günde on bir ziyaretçi geliyor.', 'Das Dach braucht 900.000 €. Der Meteoritensaal hat elf Besucher am Tag.'),
      L('{{f-mt-nosignificance|The collection holds no object of national significance}}.', '{{f-mt-nosignificance|Koleksiyonda ulusal önemi olan tek bir parça bile yoktur}}.', '{{f-mt-nosignificance|Die Sammlung enthält kein Objekt von nationaler Bedeutung}}.'),
      L('{{f-mt-vote|Proposal: close the gallery and sell the collection. Vote: Thursday 3 December}}.', '{{f-mt-vote|Öneri: salon kapatılsın, koleksiyon satılsın. Oylama: 3 Aralık Perşembe}}.', '{{f-mt-vote|Antrag: Schließung des Saals und Verkauf der Sammlung. Abstimmung: Donnerstag, 3. Dezember}}.'),
    ],
  },
  {
    id: 'ev-mt-press', code: 'N-17', name: L('Draft press release', 'Basın bülteni taslağı', 'Entwurf einer Pressemitteilung'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-office',
    foundAt: L('Director’s cork board', 'Müdürün mantar panosu', 'Pinnwand des Direktors'), relatedPeople: ['p-bjork'],
    description: L('Monday’s good news, ready to go.', 'Pazartesinin müjdesi, gönderilmeye hazır.', 'Die gute Nachricht für Montag, fertig zum Versand.'),
    body: [
      L('PRESS RELEASE — draft, not for issue before Monday 10:00', 'BASIN BÜLTENİ — taslak, pazartesi 10:00’dan önce yayımlanmaz', 'PRESSEMITTEILUNG — Entwurf, Sperrfrist Montag 10:00'),
      L('{{f-mt-press|Lost meteorite found after break-in}}', '{{f-mt-press|Hırsızlık girişiminin ardından kayıp göktaşı bulundu}}', '{{f-mt-press|Verschollener Meteorit nach Einbruch wiederentdeckt}}'),
      L(
        '{{?f-mt-firstfall|The Brunnsvik slice, from the first meteorite ever seen to fall on our coast (1879), was lost in 1974}}. It was found on Thursday in the recount.',
        '{{?f-mt-firstfall|Kıyımızda düştüğü görülen ilk göktaşından (1879) kesilen Brunnsvik dilimi 1974’te kaybolmuştu}}. Perşembe günü sayımda bulundu.',
        '{{?f-mt-firstfall|Die Brunnsvik-Scheibe vom ersten Meteoriten, dessen Fall man je an unserer Küste beobachtet hat (1879), ging 1974 verloren}}. Bei der Nachzählung wurde sie am Donnerstag gefunden.',
      ),
      L('“A national treasure has come home.” — L. Bjørk, Director', '“Ulusal bir hazine evine döndü.” — L. Bjørk, Müdür', '„Ein nationaler Schatz ist heimgekehrt.“ — L. Bjørk, Direktor'),
    ],
  },

  // ── Ostkai: the guard's desk
  {
    id: 'ev-mt-roundlog', code: 'N-18', name: L('Nils Brekke’s round book, Friday', 'Nils Brekke’nin tur defteri, cuma', 'Nils Brekkes Rundenbuch, Freitag'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-mt-quay',
    foundAt: L('The guard’s desk, Maritime Museum', 'Bekçi masası, Denizcilik Müzesi', 'Der Wächtertisch, Schifffahrtsmuseum'), relatedPeople: ['p-nils', 'astrid', 'konrad', 'p-vera'],
    description: L('Every round and every visitor, in a careful hand.', 'Her tur ve her ziyaretçi, özenli bir el yazısıyla.', 'Jede Runde und jeder Besucher, in sorgfältiger Handschrift.'),
    body: [
      L('N. BREKKE · rounds, Ostkai museums · Friday 27 November', 'N. BREKKE · turlar, Ostkai müzeleri · 27 Kasım Cuma', 'N. BREKKE · Runden, Museen Ostkai · Freitag, 27. November'),
      L(
        '{{f-mt-astrid-in|19:05 Visitor for Dr Lindahl: A. Lindahl (daughter), signed in}} · {{f-mt-astrid-out|19:40 out}}',
        '{{f-mt-astrid-in|19:05 Dr. Lindahl’a ziyaretçi: A. Lindahl (kızı), giriş yazıldı}} · {{f-mt-astrid-out|19:40 çıkış}}',
        '{{f-mt-astrid-in|19:05 Besuch für Dr. Lindahl: A. Lindahl (Tochter), eingetragen}} · {{f-mt-astrid-out|19:40 hinaus}}',
      ),
      L('20:30 Round, Nat. Hist.: keeper’s lamp on; studio lamp on. All in order.', '20:30 Tur, Doğa Tarihi: küratörün lambası yanıyor; stüdyonun lambası yanıyor. Her şey yolunda.', '20:30 Runde, Naturkunde: Lampe Kustodin an; Lampe Studio an. Alles in Ordnung.'),
      L(
        '21:35 Quay: {{?f-mt-van-2135|van, WIIK METEORITES, at the Nat. Hist. loading bay, engine running, driver inside}}. {{?f-mt-someone-bay|Someone going in at the bay, umbrella up}}.',
        '21:35 Rıhtım: {{?f-mt-van-2135|minibüs, WIIK GÖKTAŞLARI, Doğa Tarihi’nin yükleme kapısında; motor çalışıyor, sürücü içinde}}. {{?f-mt-someone-bay|Biri şemsiyesi açık, yükleme kapısından giriyor}}.',
        '21:35 Kai: {{?f-mt-van-2135|Lieferwagen, WIIK METEORITES, an der Laderampe Naturkunde, Motor läuft, Fahrer drin}}. {{?f-mt-someone-bay|Jemand geht an der Rampe hinein, Schirm aufgespannt}}.',
      ),
      L('{{f-mt-bay-2240|22:40 Nat. Hist. loading bay UNLOCKED. Locked it}}. Nobody about.', '{{f-mt-bay-2240|22:40 Doğa Tarihi yükleme kapısı AÇIK. Kilitledim}}. Ortalıkta kimse yok.', '{{f-mt-bay-2240|22:40 Laderampe Naturkunde NICHT ABGESCHLOSSEN. Abgeschlossen}}. Niemand zu sehen.'),
      L('{{f-mt-found-0540|05:40 Store lamp on. Went down. Found Dr Lindahl}}. Rang 112, then Mr Ekdahl.', '{{f-mt-found-0540|05:40 Deponun lambası yanıyor. İndim. Dr. Lindahl’ı buldum}}. 112’yi, sonra Ekdahl Bey’i aradım.', '{{f-mt-found-0540|05:40 Lampe im Lager an. Runtergegangen. Dr. Lindahl gefunden}}. 112 angerufen, dann Herrn Ekdahl.'),
    ],
  },
  {
    id: 'ev-mt-cardlog', code: 'N-19', name: L('Staff door: card log', 'Personel kapısı: kart kaydı', 'Personaltür: Kartenprotokoll'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-quay',
    foundAt: L('Terminal at the guard’s desk', 'Bekçi masasındaki terminal', 'Terminal am Wächtertisch'), relatedPeople: ['simon', 'nora', 'p-vera'],
    description: L('The Natural History Museum’s staff door. The loading bay has no reader.', 'Doğa Tarihi Müzesi’nin personel kapısı. Yükleme kapısında okuyucu yok.', 'Die Personaltür des Naturkundemuseums. Die Laderampe hat kein Lesegerät.'),
    body: [
      L('STAFF DOOR · Natural History Museum · card log', 'PERSONEL KAPISI · Doğa Tarihi Müzesi · kart kaydı', 'PERSONALTÜR · Naturkundemuseum · Kartenprotokoll'),
      L('Mon 23 → Tue 24: {{?f-mt-no-cards-tue|no card used between 18:40 and 07:31}}', '23 Pzt → 24 Salı: {{?f-mt-no-cards-tue|18:40 ile 07:31 arasında kart kullanılmadı}}', 'Mo 23. → Di 24.: {{?f-mt-no-cards-tue|zwischen 18:40 und 07:31 keine Karte benutzt}}'),
      L('Fri 27: 08:12 IN V. Lindahl (no OUT) · {{f-mt-simon-out|18:05 OUT S. Ekdahl}}', '27 Cuma: 08:12 GİRİŞ V. Lindahl (ÇIKIŞ yok) · {{f-mt-simon-out|18:05 ÇIKIŞ S. Ekdahl}}', 'Fr 27.: 08:12 EIN V. Lindahl (kein AUS) · {{f-mt-simon-out|18:05 AUS S. Ekdahl}}'),
      L('{{f-mt-nora-in|20:28 IN N. Falk}} · {{f-mt-nora-out|21:22 OUT N. Falk}}', '{{f-mt-nora-in|20:28 GİRİŞ N. Falk}} · {{f-mt-nora-out|21:22 ÇIKIŞ N. Falk}}', '{{f-mt-nora-in|20:28 EIN N. Falk}} · {{f-mt-nora-out|21:22 AUS N. Falk}}'),
      L('No further entries until Sat 06:20 IN S. Ekdahl.', 'Cumartesi 06:20 GİRİŞ S. Ekdahl’a kadar başka kayıt yok.', 'Keine weiteren Einträge bis Sa 06:20 EIN S. Ekdahl.'),
    ],
  },

  // ── the workshop (search warrant)
  {
    id: 'ev-mt-jobbook', code: 'N-20', name: L('Wiik Meteorites: job book', 'Wiik Göktaşları: iş defteri', 'Wiik Meteorites: Auftragsbuch'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-workshop',
    foundAt: L('Konrad Wiik’s desk', 'Konrad Wiik’in masası', 'Konrad Wiiks Schreibtisch'), relatedPeople: ['konrad', 'simon'],
    description: L('Every cut and every etch, with the customer’s name.', 'Her kesim ve her dağlama, müşterinin adıyla.', 'Jeder Schnitt und jede Ätzung, mit dem Namen des Kunden.'),
    body: [
      L('WIIK METEORITES · job book · October', 'WIIK GÖKTAŞLARI · iş defteri · ekim', 'WIIK METEORITES · Auftragsbuch · Oktober'),
      L('02/10 Oslo collector: three Gibeon slices polished, invoiced.', '02/10 Oslolu koleksiyoncu: üç Gibeon dilimi parlatıldı, fatura kesildi.', '02/10 Sammler aus Oslo: drei Gibeon-Scheiben poliert, in Rechnung gestellt.'),
      L(
        '{{f-mt-job-simon|14/10 S. Ekdahl (private): Muonionalusta slice, trim to 212 g, etch “old style”, coarse. Cash €300. No invoice}}.',
        '{{f-mt-job-simon|14/10 S. Ekdahl (özel): Muonionalusta dilimi, 212 grama kesilecek, “eski usul” kaba dağlama. Nakit 300 avro. Fatura yok}}.',
        '{{f-mt-job-simon|14/10 S. Ekdahl (privat): Muonionalusta-Scheibe, auf 212 g zuschneiden, Ätzung „auf alt“, grob. Bar 300 €. Keine Rechnung}}.',
      ),
      L('21/10 S.E. collected.', '21/10 S.E. teslim aldı.', '21/10 S.E. abgeholt.'),
    ],
  },
  {
    id: 'ev-mt-vancam', code: 'N-21', name: L('Dashcam card, Wiik’s van', 'Araç kamerası kartı, Wiik’in minibüsü', 'Dashcam-Karte, Wiiks Lieferwagen'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-mt-workshop',
    foundAt: L('Windscreen of the van, Wiik’s yard', 'Minibüsün ön camı, Wiik’in avlusu', 'Windschutzscheibe des Lieferwagens, Wiiks Hof'), relatedPeople: ['konrad'],
    description: L('A memory card that loops the last two weeks.', 'Son iki haftayı döngüyle kaydeden bir hafıza kartı.', 'Eine Speicherkarte, die die letzten zwei Wochen in Schleife aufzeichnet.'),
  },

  // ── from the lab
  {
    id: 'ev-mt-autopsy', code: 'N-22', name: L('Post-mortem report', 'Otopsi raporu', 'Obduktionsbericht'), kind: 'forensic', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Hallstedt mortuary', 'Hallstedt morgu', 'Rechtsmedizin Hallstedt'), relatedPeople: ['p-vera'],
    description: L('The full examination, Saturday afternoon.', 'Cumartesi öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, Samstagnachmittag.'),
    body: [
      L('Post-mortem · V. Lindahl · Saturday 28 November', 'Otopsi · V. Lindahl · 28 Kasım Cumartesi', 'Obduktion · V. Lindahl · Samstag, 28. November'),
      L('{{f-mt-hypoxia|Cause of death: hypoxia in a nitrogen atmosphere. Death around 21:50}}.', '{{f-mt-hypoxia|Ölüm sebebi: azotlu ortamda oksijensizlik. Ölüm 21:50 sularında}}.', '{{f-mt-hypoxia|Todesursache: Hypoxie in Stickstoffatmosphäre. Tod gegen 21:50}}.'),
      L(
        '{{f-mt-knuckles|Right hand: fresh bruising over the knuckles, one nail torn; consistent with striking a hard flat surface}}.',
        '{{f-mt-knuckles|Sağ el: parmak eklemlerinde taze morluk, bir tırnak kopmuş; sert ve düz bir yüzeye vurmayla uyumlu}}.',
        '{{f-mt-knuckles|Rechte Hand: frische Blutergüsse über den Knöcheln, ein Nagel eingerissen; vereinbar mit Schlägen gegen eine harte, glatte Fläche}}.',
      ),
      L('No alcohol. No other injury.', 'Alkol yok. Başka yara yok.', 'Kein Alkohol. Keine weitere Verletzung.'),
    ],
  },
  {
    id: 'ev-mt-slicereport', code: 'N-23', name: L('Metallurgy: the “Brunnsvik” slice', 'Metalurji: “Brunnsvik” dilimi', 'Metallurgie: die „Brunnsvik“-Scheibe'), kind: 'forensic', role: 'decisive', reliability: 'confirmed',
    foundAt: L('University metallurgy lab', 'Üniversite metalurji laboratuvarı', 'Metallurgisches Labor der Universität'), relatedPeople: [],
    description: L('What the iron is, and when it was cut.', 'Demirin ne olduğu ve ne zaman kesildiği.', 'Was für ein Eisen es ist und wann es geschnitten wurde.'),
    body: [
      L('Metallurgy · the “M-0412 Brunnsvik” slice · university lab', 'Metalurji · “M-0412 Brunnsvik” dilimi · üniversite laboratuvarı', 'Metallurgie · die Scheibe „M-0412 Brunnsvik“ · Universitätslabor'),
      L(
        '{{f-mt-muonio|Nickel 8.4 %; band width and trace elements match Muonionalusta (Sweden). Not consistent with Brunnsvik}}.',
        '{{f-mt-muonio|Nikel %8,4; bant genişliği ve iz elementler Muonionalusta (İsveç) ile uyumlu. Brunnsvik’le uyuşmuyor}}.',
        '{{f-mt-muonio|Nickel 8,4 %; Bandbreite und Spurenelemente passen zu Muonionalusta (Schweden). Nicht vereinbar mit Brunnsvik}}.',
      ),
      L(
        '{{f-mt-new-etch|Faces sawn and etched with a trade ferric etchant within the last two months}}.',
        '{{f-mt-new-etch|Yüzeyler son iki ay içinde testereyle kesilmiş ve piyasada satılan demir klorürle dağlanmış}}.',
        '{{f-mt-new-etch|Flächen in den letzten zwei Monaten gesägt und mit handelsüblichem Eisenchlorid geätzt}}.',
      ),
      L('Edge: white enamel numerals under black lacquer.', 'Kenar: siyah lakın altında beyaz emaye rakamlar.', 'Rand: weiße Emailziffern unter schwarzem Lack.'),
    ],
  },
  {
    id: 'ev-mt-dashcam', code: 'N-24', name: L('Dashcam: Friday on Ostkai', 'Araç kamerası: cuma gecesi Ostkai', 'Dashcam: Freitag am Ostkai'), kind: 'footage', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Digital lab', 'Dijital laboratuvar', 'Digitallabor'), relatedPeople: ['konrad'],
    description: L('Forty minutes of the loading bay, seen through a wet windscreen.', 'Islak bir ön camın ardından kırk dakikalık yükleme kapısı görüntüsü.', 'Vierzig Minuten Laderampe, durch eine nasse Windschutzscheibe gesehen.'),
    body: [
      L('Dashcam · WIIK van · Friday 27 November · forward view, Ostkai', 'Araç kamerası · WIIK minibüsü · 27 Kasım Cuma · ön görüş, Ostkai', 'Dashcam · Lieferwagen WIIK · Freitag, 27. November · Frontsicht, Ostkai'),
      L('21:19 parks facing the loading bay, engine running.', '21:19 yükleme kapısına dönük park ediyor, motor çalışıyor.', '21:19 parkt mit Blick auf die Laderampe, Motor läuft.'),
      L(
        '{{f-mt-man-2133|21:33 a man on foot from the town end, a striped umbrella up, opens the bay door and goes in}}. Face hidden by the umbrella.',
        '{{f-mt-man-2133|21:33 şehir tarafından yürüyerek gelen, çizgili şemsiyesi açık bir adam yükleme kapısını açıp içeri giriyor}}. Yüzü şemsiyenin arkasında.',
        '{{f-mt-man-2133|21:33 ein Mann zu Fuß vom Stadtende her, gestreifter Schirm aufgespannt, öffnet das Rampentor und geht hinein}}. Gesicht vom Schirm verdeckt.',
      ),
      L('21:50 the driver makes a phone call (cabin audio, one ring tone, no answer).', '21:50 sürücü bir telefon açıyor (kabin sesi, çalıyor, açan yok).', '21:50 der Fahrer telefoniert (Kabinenton, ein Freizeichen, keine Antwort).'),
      L('{{f-mt-driver-stayed|Driver’s door not opened from 21:19 to 21:58; 21:58 drives off}}.', '{{f-mt-driver-stayed|Sürücü kapısı 21:19’dan 21:58’e kadar açılmıyor; 21:58’de hareket ediyor}}.', '{{f-mt-driver-stayed|Fahrertür von 21:19 bis 21:58 nicht geöffnet; 21:58 fährt ab}}.'),
    ],
  },
  {
    id: 'ev-mt-wifi', code: 'N-25', name: L('Museum IT: staff Wi-Fi log', 'Müze bilgi işlem: personel ağı kaydı', 'Museums-IT: Protokoll Personal-WLAN'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Museum IT contractor', 'Müzenin bilgi işlem firması', 'IT-Dienstleister des Museums'), relatedPeople: ['simon', 'nora', 'p-vera'],
    description: L('Which staff phones the building’s network saw on Friday night.', 'Binanın ağının cuma gecesi hangi personel telefonlarını gördüğü.', 'Welche Diensthandys das Netz des Hauses am Freitagabend gesehen hat.'),
    body: [
      L('MUSEUM IT · staff Wi-Fi · device log · Friday 27 November', 'MÜZE BİLGİ İŞLEM · personel kablosuz ağı · cihaz kaydı · 27 Kasım Cuma', 'MUSEUMS-IT · Personal-WLAN · Geräteprotokoll · Freitag, 27. November'),
      L('VLINDAHL-PHONE joined 08:12 · NFALK-PHONE 20:28–21:23', 'VLINDAHL-TELEFON bağlandı 08:12 · NFALK-TELEFON 20:28–21:23', 'VLINDAHL-PHONE verbunden 08:12 · NFALK-PHONE 20:28–21:23'),
      L(
        '{{f-mt-wifi-2131|SEKDAHL-PHONE joined 21:31 (access point: basement / bay) · left 22:04}}',
        '{{f-mt-wifi-2131|SEKDAHL-TELEFON 21:31’de bağlandı (erişim noktası: bodrum / yükleme) · 22:04’te ayrıldı}}',
        '{{f-mt-wifi-2131|SEKDAHL-PHONE verbunden 21:31 (Zugangspunkt: Keller / Rampe) · getrennt 22:04}}',
      ),
    ],
  },
  {
    // granted when "The van at the bay" is confirmed: the prosecutor's application, waiting for the duty judge
    id: 'ev-mt-warrantreq', code: 'N-26', name: L('Search warrant application: Wiik Meteorites', 'Arama kararı talebi: Wiik Göktaşları', 'Antrag auf Durchsuchungsbeschluss: Wiik Meteorites'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Prosecutor’s office', 'Savcılık', 'Staatsanwaltschaft'), relatedPeople: ['konrad'],
    description: L('Sent to the duty judge. Not signed yet.', 'Nöbetçi hâkime gönderildi. Henüz imzalanmadı.', 'An den Bereitschaftsrichter geschickt. Noch nicht unterschrieben.'),
    body: [
      L('To the duty judge: search of the workshop of K. Wiik, Gamla Torg 3, and of his van.', 'Nöbetçi hâkimliğe: K. Wiik’in Gamla Torg 3’teki atölyesinde ve minibüsünde arama yapılması.', 'An den Bereitschaftsrichter: Durchsuchung der Werkstatt von K. Wiik, Gamla Torg 3, und seines Lieferwagens.'),
      L('Grounds: his van at the museum’s loading bay at 21:35; the keeper rang him at 20:50.', 'Gerekçe: minibüsü 21:35’te müzenin yükleme kapısında; küratör onu 20:50’de aramış.', 'Begründung: sein Lieferwagen um 21:35 an der Laderampe des Museums; die Kustodin rief ihn um 20:50 an.'),
      L('Signature: —', 'İmza: —', 'Unterschrift: —'),
    ],
  },
  {
    id: 'ev-mt-warrant', code: 'N-27', name: L('Search warrant: Wiik Meteorites', 'Arama kararı: Wiik Göktaşları', 'Durchsuchungsbeschluss: Wiik Meteorites'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Duty judge', 'Nöbetçi hâkim', 'Bereitschaftsrichter'), relatedPeople: ['konrad'],
    description: L('Signed. The workshop and the van are open to you.', 'İmzalandı. Atölye de minibüs de artık sana açık.', 'Unterschrieben. Werkstatt und Lieferwagen stehen Ihnen offen.'),
    body: [
      L('Granted: search of the workshop and van of K. Wiik, Gamla Torg 3.', 'Kabul edildi: K. Wiik’in Gamla Torg 3’teki atölyesinde ve minibüsünde arama.', 'Angeordnet: Durchsuchung von Werkstatt und Lieferwagen des K. Wiik, Gamla Torg 3.'),
      L('— Duty judge, Hallstedt District Court', '— Nöbetçi hâkim, Hallstedt Asliye Ceza Mahkemesi', '— Bereitschaftsrichter, Amtsgericht Hallstedt'),
    ],
  },

  // ── what people hand over
  {
    id: 'ev-mt-taxi', code: 'N-28', name: L('Taxi receipt: Astrid Lindahl', 'Taksi fişi: Astrid Lindahl', 'Taxiquittung: Astrid Lindahl'), kind: 'financial', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Astrid Lindahl’s coat pocket', 'Astrid Lindahl’ın palto cebi', 'Manteltasche von Astrid Lindahl'), relatedPeople: ['astrid'],
    description: L('Friday evening, Ostkai to Vesterlund.', 'Cuma akşamı, Ostkai’den Vesterlund’a.', 'Freitagabend, vom Ostkai nach Vesterlund.'),
    body: [
      L('HALLSTEDT TAXI · receipt', 'HALLSTEDT TAKSİ · fiş', 'TAXI HALLSTEDT · Quittung'),
      L('Pick-up Ostkai 6, 19:42 · {{f-mt-taxi-2006|drop Vesterlund, Bergvei 14, 20:06}}', 'Alış Ostkai 6, 19:42 · {{f-mt-taxi-2006|bırakış Vesterlund, Bergvei 14, 20:06}}', 'Abholung Ostkai 6, 19:42 · {{f-mt-taxi-2006|Ziel Vesterlund, Bergvei 14, 20:06}}'),
      L('€23.40 · card · A. LINDAHL', '23,40 avro · kart · A. LINDAHL', '23,40 € · Karte · A. LINDAHL'),
    ],
  },
  {
    id: 'ev-mt-jeweller', code: 'N-29', name: L('Delivery note: Holt, jeweller', 'Teslim notu: Kuyumcu Holt', 'Lieferschein: Juwelier Holt'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Nora Falk’s camera bag', 'Nora Falk’ın fotoğraf makinesi çantası', 'Nora Falks Kameratasche'), relatedPeople: ['nora'],
    description: L('Signed for on Friday night, two kilometres from the museum.', 'Cuma gecesi, müzeden iki kilometre ötede imzalanmış.', 'Am Freitagabend quittiert, zwei Kilometer vom Museum entfernt.'),
    body: [
      L('HOLT GOLDSMITHS · Storgata 21 · delivery note', 'KUYUMCU HOLT · Storgata 21 · teslim notu', 'GOLDSCHMIEDE HOLT · Storgata 21 · Lieferschein'),
      L('Catalogue prints, 24 sheets, from N. Falk. {{f-mt-jeweller-2140|Received 21:40, Friday}}. — E. Holt', 'Katalog baskıları, 24 yaprak, N. Falk’tan. {{f-mt-jeweller-2140|Teslim alındı: 21:40, cuma}}. — E. Holt', 'Katalogabzüge, 24 Blatt, von N. Falk. {{f-mt-jeweller-2140|Erhalten 21:40, Freitag}}. — E. Holt'),
    ],
  },
  {
    // the night fork's long option: walking Nils's 21:35 round with him
    id: 'ev-mt-nils2', code: 'N-30', name: L('Nils Brekke, on the quay at night', 'Nils Brekke, gece rıhtımda', 'Nils Brekke, nachts am Kai'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Ostkai, Saturday night, on his round', 'Ostkai, cumartesi gecesi, turunda', 'Ostkai, Samstagnacht, auf seiner Runde'), relatedPeople: ['p-nils', 'konrad'],
    description: L('What he remembered standing where he stood at 21:35.', '21:35’te durduğu yerde yeniden durunca hatırladıkları.', 'Woran er sich erinnert, als er wieder dort steht, wo er um 21:35 stand.'),
    body: [
      L('I write the round after I’ve walked it, Detective. So twenty-five to ten is when I wrote it, not when I saw it.', 'Turu yürüdükten sonra yazarım, Komiser. Yani ona yirmi beş kala yazdığım saat; gördüğüm saat değil.', 'Ich schreibe die Runde auf, nachdem ich sie gegangen bin. Fünfundzwanzig vor zehn ist also, wann ich es geschrieben habe, nicht wann ich es gesehen habe.'),
      L(
        '{{f-mt-nils-foot|He came on foot from the town end of the quay. The van’s door never opened; the driver sat there smoking}}.',
        '{{f-mt-nils-foot|Adam rıhtımın şehir tarafından yürüyerek geldi. Minibüsün kapısı hiç açılmadı; sürücü oturmuş, sigara içiyordu}}.',
        '{{f-mt-nils-foot|Er kam zu Fuß vom Stadtende des Kais. Die Tür vom Lieferwagen ging nie auf; der Fahrer saß da und rauchte}}.',
      ),
      L('{{f-mt-umbrella-striped|The umbrella was green and white, striped, like the ones in the shop}}.', '{{f-mt-umbrella-striped|Şemsiye yeşil beyaz çizgiliydi; dükkânda satılanlardan}}.', '{{f-mt-umbrella-striped|Der Schirm war grün und weiß gestreift, wie die im Laden}}.'),
      L('(He turns his book round so you can read it.) I didn’t write that part down. I should have.', '(Defterini sana doğru çevirir.) O kısmı yazmadım. Yazmalıydım.', '(Er dreht sein Buch herum, damit man es lesen kann.) Den Teil habe ich nicht aufgeschrieben. Hätte ich tun sollen.'),
    ],
  },
];

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-mt-key', evidenceId: 'ev-mt-key', discipline: 'fingerprints', name: L('Key G-3 (prints)', 'G-3 anahtarı (izler)', 'Schlüssel G-3 (Abdrücke)'),
    result: [L('Powder and light source on the key, the ring and the tag.', 'Anahtara, halkaya ve etikete toz ve ışık uygulandı.', 'Pulver und Lichtquelle auf Schlüssel, Ring und Anhänger.')],
    conclusion: L('Someone wiped the key before leaving it in the lock.', 'Biri anahtarı kilitte bırakmadan önce silmiş.', 'Jemand hat den Schlüssel abgewischt, bevor er ihn im Schloss ließ.'),
    v2: { minutes: 120, facts: ['f-mt-key-wiped'] },
  },
  {
    id: 'a-mt-autopsy', evidenceId: 'ev-mt-doctor', discipline: 'autopsy', name: L('Full post-mortem', 'Tam otopsi', 'Vollständige Obduktion'),
    lockedReason: L('The coroner orders a full post-mortem only for a suspicious death.', 'Adli tıp tam otopsiyi yalnızca şüpheli bir ölümde ister.', 'Eine vollständige Obduktion ordnet die Staatsanwaltschaft nur bei einem verdächtigen Tod an.'),
    result: [L('The full examination, done on Saturday afternoon.', 'Cumartesi öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, am Samstagnachmittag.')],
    conclusion: L('She died for lack of oxygen, and she fought the door.', 'Oksijensizlikten öldü; kapıyla boğuşmuş.', 'Sie starb an Sauerstoffmangel, und sie hat gegen die Tür gekämpft.'),
    reveals: ['ev-mt-autopsy'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-mt-slice', evidenceId: 'ev-mt-slice', discipline: 'trace', name: L('The slice (metallurgy)', 'Dilim (metalurji)', 'Die Scheibe (Metallurgie)'),
    lockedReason: L('The director will not let the museum’s new treasure out of its case without a reason.', 'Müdür, müzenin yeni hazinesini bir sebep olmadan vitrininden çıkartmaz.', 'Ohne Grund lässt der Direktor den neuen Schatz des Museums nicht aus seiner Vitrine.'),
    result: [L('Nickel content, band width, trace elements and the cut faces under the microscope.', 'Nikel oranı, bant genişliği, iz elementler ve mikroskop altında kesit yüzeyleri.', 'Nickelgehalt, Bandbreite, Spurenelemente und die Schnittflächen unter dem Mikroskop.')],
    conclusion: L('The slice is a common Swedish iron, cut and etched this autumn.', 'Dilim sıradan bir İsveç demiri; bu sonbahar kesilip dağlanmış.', 'Die Scheibe ist ein gewöhnliches schwedisches Eisen, in diesem Herbst geschnitten und geätzt.'),
    reveals: ['ev-mt-slicereport'],
    v2: { minutes: 300, locked: true },
  },
  {
    // side question: makes the lie round easier
    id: 'a-mt-card', evidenceId: 'ev-mt-oldcard', discipline: 'document', name: L('The 1881 card (ink)', '1881 kartı (mürekkep)', 'Die Karte von 1881 (Tinte)'),
    lockedReason: L('The document lab wants a reason to doubt a card that looks a hundred and forty years old.', 'Belge laboratuvarı yüz kırk yıllık görünen bir karttan şüphelenmek için bir sebep istiyor.', 'Das Dokumentenlabor will einen Grund, an einer Karte zu zweifeln, die hundertvierzig Jahre alt aussieht.'),
    result: [L('Iron-gall ink, tested for how far it has oxidised into the paper.', 'Demir-mazı mürekkebi; kâğıda ne kadar işleyip oksitlendiği ölçüldü.', 'Eisengallustinte, geprüft darauf, wie weit sie ins Papier oxidiert ist.')],
    conclusion: L('The writing on the card is weeks old.', 'Karttaki yazı birkaç haftalık.', 'Die Schrift auf der Karte ist wenige Wochen alt.'),
    v2: { minutes: 240, locked: true, facts: ['f-mt-ink-fresh'] },
  },
  {
    // the duty judge's lab line: for a player who files "The van at the bay" too late for the night
    id: 'a-mt-warrant', evidenceId: 'ev-mt-warrantreq', discipline: 'records', name: L('Search warrant (duty judge)', 'Arama kararı (nöbetçi hâkim)', 'Durchsuchungsbeschluss (Bereitschaftsrichter)'),
    lockedReason: L('The judge needs a reason to search a dealer’s workshop.', 'Hâkim bir satıcının atölyesini aratmak için bir sebep ister.', 'Für die Durchsuchung einer Händlerwerkstatt braucht der Richter einen Grund.'),
    result: [L('The duty judge reads the application.', 'Nöbetçi hâkim talebi okuyor.', 'Der Bereitschaftsrichter liest den Antrag.')],
    conclusion: L('The warrant is signed.', 'Arama kararı imzalandı.', 'Der Beschluss ist unterschrieben.'),
    reveals: ['ev-mt-warrant'],
    v2: {
      minutes: 360, locked: true,
      // wave 15: with the van filed on day 1 the judge signs that evening anyway (n1-mt-warrant) — the job is not offered
      overnightReason: L('No need to send it: the duty judge signs this evening.', 'Göndermene gerek yok: nöbetçi hâkim bu akşam imzalıyor.', 'Nicht nötig: Der Bereitschaftsrichter unterschreibt heute Abend.'),
    },
  },
  {
    id: 'a-mt-dashcam', evidenceId: 'ev-mt-vancam', discipline: 'digital', name: L('The van’s dashcam', 'Minibüsün araç kamerası', 'Die Dashcam des Lieferwagens'),
    result: [L('The loop for Friday evening, frame by frame.', 'Cuma akşamının kaydı, kare kare.', 'Die Schleife vom Freitagabend, Bild für Bild.')],
    conclusion: L('The van’s driver never got out; someone else went in at the bay.', 'Minibüsün sürücüsü hiç inmemiş; yükleme kapısından başka biri girmiş.', 'Der Fahrer des Lieferwagens ist nie ausgestiegen; jemand anders ging an der Rampe hinein.'),
    reveals: ['ev-mt-dashcam'],
    v2: { minutes: 180 },
  },
  {
    // the night fork's default option starts it; "The driver stayed" unlocks it for everyone else
    id: 'a-mt-wifi', evidenceId: 'ev-mt-cardlog', discipline: 'digital', name: L('Staff Wi-Fi log (museum IT)', 'Personel ağı kaydı (müze bilgi işlem)', 'Personal-WLAN (Museums-IT)'),
    lockedReason: L('The IT contractor pulls the network log only once the police know who they are looking for.', 'Bilgi işlem firması ağ kaydını ancak polis kimi aradığını bildiğinde çıkarır.', 'Der IT-Dienstleister zieht das Netzprotokoll erst, wenn die Polizei weiß, wen sie sucht.'),
    result: [L('Every staff phone the building’s access points saw on Friday night.', 'Binanın erişim noktalarının cuma gecesi gördüğü bütün personel telefonları.', 'Jedes Diensthandy, das die Zugangspunkte des Hauses am Freitagabend gesehen haben.')],
    conclusion: L('A staff phone was in the basement when she died.', 'Öldüğü sırada bodrumda bir personel telefonu vardı.', 'Als sie starb, war ein Diensthandy im Keller.'),
    reveals: ['ev-mt-wifi'],
    v2: { minutes: 120, locked: true },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-mt-nils', speakerId: 'p-nils', lane: 'nils', time: '05:40', truthful: true, text: L('Nils Brekke: found Dr Lindahl in the dry store at 05:40.', 'Nils Brekke: Dr. Lindahl’ı 05:40’ta kuru depoda buldu.', 'Nils Brekke: fand Dr. Lindahl um 05:40 im Trockenlager.') },

  { id: 's-mt-simon-home', speakerId: 'simon', lane: 'simon', time: '18:15', truthful: false, text: L('Simon: at home from 18:15 on Friday; Vera rang at 21:24 about the press conference.', 'Simon: cuma 18:15’ten beri evdeydi; Vera 21:24’te basın toplantısı için aradı.', 'Simon: ab Freitag 18:15 zu Hause; Vera rief um 21:24 wegen der Pressekonferenz an.') },
  { id: 's-mt-simon-bay', speakerId: 'simon', lane: 'simon', time: '21:30', truthful: false, text: L('Simon: came to the bay when Vera rang, found nobody, went home; never went down to the store.', 'Simon: Vera arayınca yükleme kapısına geldi, kimseyi bulamadı, eve döndü; depoya hiç inmedi.', 'Simon: kam auf Veras Anruf zur Rampe, fand niemanden, ging nach Hause; war nie unten im Lager.') },
  { id: 's-mt-simon-found', speakerId: 'simon', lane: 'simon', time: '07:40', truthful: false, text: L('Simon: found the Brunnsvik in drawer 9 on Thursday, where it had lain since 1974.', 'Simon: Brunnsvik’i perşembe günü, 1974’ten beri durduğu 9 numaralı çekmecede buldu.', 'Simon: fand die Brunnsvik am Donnerstag in Schublade 9, wo sie seit 1974 lag.') },
  { id: 's-mt-simon-nora', speakerId: 'simon', lane: 'simon', truthful: false, text: L('Simon: Nora laid out the recount trays.', 'Simon: sayım tablalarını Nora hazırladı.', 'Simon: Nora hat die Tabletts der Nachzählung ausgelegt.') },
  { id: 's-mt-simon-nowiik', speakerId: 'simon', lane: 'simon', truthful: false, text: L('Simon: has never done business with Konrad Wiik.', 'Simon: Konrad Wiik’le hiç iş yapmadı.', 'Simon: hat nie mit Konrad Wiik Geschäfte gemacht.') },
  { id: 's-mt-simon-fine', speakerId: 'simon', lane: 'simon', truthful: false, text: L('Simon: the gallery was never really in danger.', 'Simon: salon hiçbir zaman gerçekten tehlikede değildi.', 'Simon: Der Saal war nie wirklich in Gefahr.') },
  { id: 's-mt-simon-confession', speakerId: 'simon', lane: 'simon', time: '21:47', truthful: true, text: L('Simon: shut Vera in the dry store and started the purge, to save the gallery and his Brunnsvik.', 'Simon: salonu ve Brunnsvik’ini kurtarmak için Vera’yı kuru depoya kapatıp azotu başlattı.', 'Simon: schloss Vera im Trockenlager ein und startete die Spülung, um den Saal und seine Brunnsvik zu retten.') },

  { id: 's-mt-nora-home', speakerId: 'nora', lane: 'nora', truthful: false, text: L('Nora: at home all Friday evening.', 'Nora: cuma akşamı boyunca evdeydi.', 'Nora: den ganzen Freitagabend zu Hause.') },
  { id: 's-mt-nora-studio', speakerId: 'nora', lane: 'nora', time: '20:28', truthful: true, text: L('Nora: used the studio for a private job from 20:28 to 21:22.', 'Nora: 20:28’den 21:22’ye kadar stüdyoyu özel bir iş için kullandı.', 'Nora: nutzte das Studio von 20:28 bis 21:22 für einen privaten Auftrag.') },
  { id: 's-mt-nora-nokey', speakerId: 'nora', lane: 'nora', truthful: false, text: L('Nora: has never had a gallery key.', 'Nora: hiç salon anahtarı olmadı.', 'Nora: hatte nie einen Saalschlüssel.') },
  { id: 's-mt-nora-lost', speakerId: 'nora', lane: 'nora', truthful: true, text: L('Nora: lost key G-3 in July and never reported it.', 'Nora: G-3 anahtarını temmuzda kaybetti, hiç bildirmedi.', 'Nora: verlor den Schlüssel G-3 im Juli und meldete es nie.') },

  { id: 's-mt-astrid-month', speakerId: 'astrid', lane: 'astrid', truthful: false, text: L('Astrid: had not seen her mother for a month.', 'Astrid: annesini bir aydır görmemişti.', 'Astrid: hatte ihre Mutter seit einem Monat nicht gesehen.') },
  { id: 's-mt-astrid-row', speakerId: 'astrid', lane: 'astrid', time: '19:05', truthful: true, text: L('Astrid: visited her mother on Friday 19:05–19:40; they quarrelled about Toronto.', 'Astrid: cuma 19:05–19:40 arası annesini ziyaret etti; Toronto yüzünden tartıştılar.', 'Astrid: besuchte ihre Mutter am Freitag von 19:05 bis 19:40; sie stritten über Toronto.') },

  { id: 's-mt-wiik-oslo', speakerId: 'konrad', lane: 'konrad', truthful: false, text: L('Konrad: in Oslo on Friday night.', 'Konrad: cuma gecesi Oslo’daydı.', 'Konrad: am Freitagabend in Oslo.') },
  { id: 's-mt-wiik-van', speakerId: 'konrad', lane: 'konrad', time: '21:19', truthful: true, text: L('Konrad: waited in his van at the bay from 21:19 to 21:58 and never got out.', 'Konrad: 21:19’dan 21:58’e kadar yükleme kapısında minibüsünde bekledi, hiç inmedi.', 'Konrad: wartete von 21:19 bis 21:58 in seinem Lieferwagen an der Rampe und stieg nie aus.') },
  { id: 's-mt-wiik-etched', speakerId: 'konrad', lane: 'konrad', truthful: true, text: L('Konrad: trimmed and etched a Muonionalusta slice for Simon Ekdahl in October.', 'Konrad: ekimde Simon Ekdahl için bir Muonionalusta dilimini kesip dağladı.', 'Konrad: hat im Oktober für Simon Ekdahl eine Muonionalusta-Scheibe zugeschnitten und geätzt.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-mt-home', statementId: 's-mt-simon-home', evidenceId: 'ev-mt-wifi', summary: L('Simon says he was at home from 18:15. His phone joined the museum’s network at 21:31, in the basement.', 'Simon 18:15’ten beri evde olduğunu söylüyor. Telefonu 21:31’de bodrumda, müzenin ağına bağlanmış.', 'Simon sagt, er sei ab 18:15 zu Hause gewesen. Sein Telefon war um 21:31 im Netz des Museums, im Keller.') },
  { id: 'c-mt-found', statementId: 's-mt-simon-found', evidenceId: 'ev-mt-photolog', summary: L('Simon says the Brunnsvik lay in drawer 9 since 1974. Under its lacquer is the number of the slice counted in drawer 6 the day before.', 'Simon, Brunnsvik’in 1974’ten beri 9 numaralı çekmecede durduğunu söylüyor. Lakın altında, bir gün önce 6 numaralı çekmecede sayılan dilimin numarası var.', 'Simon sagt, die Brunnsvik habe seit 1974 in Schublade 9 gelegen. Unter ihrem Lack steht die Nummer der Scheibe, die am Vortag in Schublade 6 gezählt wurde.') },
  { id: 'c-mt-fine', statementId: 's-mt-simon-fine', evidenceId: 'ev-mt-committee', summary: L('Simon says the gallery was never in danger. The committee votes on closing it on Thursday.', 'Simon salonun hiç tehlikede olmadığını söylüyor. Komisyon perşembe günü kapatılmasını oylayacak.', 'Simon sagt, der Saal sei nie in Gefahr gewesen. Am Donnerstag stimmt der Ausschuss über seine Schließung ab.') },
  { id: 'c-mt-nora', statementId: 's-mt-nora-home', evidenceId: 'ev-mt-cardlog', summary: L('Nora says she was at home on Friday evening. Her card was in the building from 20:28 to 21:22.', 'Nora cuma akşamı evde olduğunu söylüyor. Kartı 20:28 ile 21:22 arasında binadaymış.', 'Nora sagt, sie sei am Freitagabend zu Hause gewesen. Ihre Karte war von 20:28 bis 21:22 im Haus.') },
  { id: 'c-mt-nokey', statementId: 's-mt-nora-nokey', evidenceId: 'ev-mt-keyreg', summary: L('Nora says she never had a gallery key. G-3 was issued to her in June.', 'Nora hiç salon anahtarı olmadığını söylüyor. G-3 haziranda ona verilmiş.', 'Nora sagt, sie habe nie einen Saalschlüssel gehabt. G-3 wurde ihr im Juni ausgegeben.') },
  { id: 'c-mt-month', statementId: 's-mt-astrid-month', evidenceId: 'ev-mt-roundlog', summary: L('Astrid says she had not seen her mother for a month. The guard signed her in on Friday at 19:05.', 'Astrid annesini bir aydır görmediğini söylüyor. Bekçi onu cuma günü 19:05’te deftere yazmış.', 'Astrid sagt, sie habe ihre Mutter seit einem Monat nicht gesehen. Der Wächter trug sie am Freitag um 19:05 ein.') },
  { id: 'c-mt-oslo', statementId: 's-mt-wiik-oslo', evidenceId: 'ev-mt-roundlog', summary: L('Konrad says he was in Oslo. His van stood at the museum’s loading bay at 21:35.', 'Konrad Oslo’da olduğunu söylüyor. Minibüsü 21:35’te müzenin yükleme kapısındaymış.', 'Konrad sagt, er sei in Oslo gewesen. Sein Lieferwagen stand um 21:35 an der Laderampe des Museums.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-mt-gallery', text: L('To keep his fake Brunnsvik, and with it the gallery he built, from being exposed before the vote', 'Sahte Brunnsvik’in, onunla birlikte de kurduğu salonun, oylamadan önce açığa çıkmasını önlemek', 'Damit seine falsche Brunnsvik und mit ihr der Saal, den er gebaut hat, nicht vor der Abstimmung auffliegt') },
    { id: 'm-mt-money', text: L('Money: the dealer’s fake and its price', 'Para: satıcının sahtesi ve fiyatı', 'Geld: die Fälschung des Händlers und ihr Preis') },
    { id: 'm-mt-family', text: L('A family quarrel and an inheritance', 'Bir aile kavgası ve bir miras', 'Ein Familienstreit und ein Erbe') },
  ],
  methods: [
    { id: 'x-mt-purge', text: L('Shut in the dry store while the purge was started by hand from outside', 'Kuru depoya kapatıldı, azot dışarıdan elle başlatıldı', 'Im Trockenlager eingeschlossen, während die Spülung von außen per Hand gestartet wurde') },
    { id: 'x-mt-accident', text: L('Went in during the night purge by mistake', 'Gece azot basılırken yanlışlıkla içeri girdi', 'Ging versehentlich während der nächtlichen Spülung hinein') },
    { id: 'x-mt-struck', text: L('Struck and left in the store', 'Vurulup depoda bırakıldı', 'Niedergeschlagen und im Lager liegen gelassen') },
  ],
  windows: [
    { id: 'w-mt-2146', text: L('21:46 – 21:50', '21:46 – 21:50', '21:46 – 21:50') },
    { id: 'w-mt-2028', text: L('20:28 – 21:22', '20:28 – 21:22', '20:28 – 21:22') },
    { id: 'w-mt-2300', text: L('At the 23:00 timer purge', '23:00 zamanlayıcı döngüsünde', 'Bei der Spülung per Zeitschaltung um 23:00') },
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
    text: L('Go down to the store. A timer and a hand leave different marks on a panel; a door shows which side someone was on.', 'Depoya in. Bir zamanlayıcıyla bir el, panelde farklı izler bırakır; bir kapı da birinin hangi tarafta olduğunu gösterir.', 'Gehen Sie hinunter ins Lager. Eine Zeitschaltung und eine Hand hinterlassen verschiedene Spuren an einem Pult; eine Tür zeigt, auf welcher Seite jemand stand.'),
  },
  {
    id: 'mt-h2', requires: { deductions: ['d-mt-purge'] }, until: { deductions: ['d-mt-twice'] },
    text: L('She was looking at photographs of the recount. Read the photo log line by line, especially the edges.', 'Yeniden sayımın fotoğraflarına bakıyordu. Fotoğraf kaydını satır satır oku; özellikle kenarları.', 'Sie sah sich Fotos der Nachzählung an. Lesen Sie das Fotoprotokoll Zeile für Zeile, vor allem die Ränder.'),
  },
  {
    id: 'mt-h3', requires: { deductions: ['d-mt-twice'] }, until: { deductions: ['d-mt-staged'] },
    text: L('Nothing was stolen on Tuesday. Ask the gallery’s own alarm in what order things happened, and which way the fire door gave.', 'Pazartesi gecesi hiçbir şey çalınmadı. Salonun kendi alarmına olayların sırasını sor; yangın kapısının da hangi yöne doğru zorlandığına bak.', 'In der Nacht zum Dienstag wurde nichts gestohlen. Fragen Sie den Alarm des Saals, in welcher Reihenfolge es geschah und in welche Richtung die Brandschutztür nachgab.'),
  },
  {
    id: 'mt-h4', requires: { facts: ['f-mt-call-wiik'] }, until: { deductions: ['d-mt-van'] },
    text: L('She rang a dealer that evening. The guard across the quay writes down everything he sees.', 'O akşam bir satıcıyı aradı. Rıhtımın karşısındaki bekçi gördüğü her şeyi yazar.', 'Sie hat an dem Abend einen Händler angerufen. Der Wächter auf der anderen Seite des Kais schreibt alles auf, was er sieht.'),
  },
  {
    id: 'mt-h5', requires: { deductions: ['d-mt-van'] }, until: { deductions: ['d-mt-inside'] },
    text: L('Someone went in at the bay, where there is no card reader. A phone does not need a card to be remembered.', 'Biri kart okuyucusu olmayan yükleme kapısından girdi. Bir telefonun hatırlanması için kart gerekmez.', 'Jemand ging an der Rampe hinein, wo es kein Kartenlesegerät gibt. Ein Telefon braucht keine Karte, um im Gedächtnis zu bleiben.'),
  },
  {
    id: 'mt-h6',
    text: L('Every story about Friday night can be checked against a log: the store’s panel, the guard’s book, the staff door, her desk phone.', 'Cuma gecesine dair her hikâye bir kayıtla sınanabilir: deponun paneli, bekçinin defteri, personel kapısı, masasındaki telefon.', 'Jede Geschichte über den Freitagabend lässt sich an einem Protokoll prüfen: dem Pult des Lagers, dem Buch des Wächters, der Personaltür, ihrem Tischtelefon.'),
  },
];
