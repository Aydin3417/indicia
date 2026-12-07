// SERVER-ONLY. Ash and Glaze — evidence (documents carry {{fact|phrase}} marks), lab work, recorded statements,
// contradictions, the v1 answer key and the desk sergeant's hints.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const evidence: CaseDefinition['evidence'] = [
  // ── held from the start
  {
    id: 'ev-ruth', code: 'F-01', name: L('Statement: Ruth Ekdal, night baker', 'İfade: Ruth Ekdal, gece fırıncısı', 'Aussage: Ruth Ekdal, Nachtbäckerin'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Taken at the bakery, 03:20', 'Fırında alındı, 03:20', 'Aufgenommen in der Bäckerei, 03:20'), relatedPeople: ['p-ruth', 'oskar'],
    description: L('What the baker across the yard heard and saw.', 'Avlunun karşısındaki fırıncının duyduğu ve gördüğü.', 'Was die Bäckerin auf der anderen Hofseite gehört und gesehen hat.'),
    body: [
      L('I open the bakery at ten to one. When I came through the gate the studio was dark and the yard was empty.', 'Fırını bire on kala açarım. Kapıdan girdiğimde atölyenin ışıkları sönüktü, avlu bomboştu.', 'Ich schließe die Bäckerei um zehn vor eins auf. Als ich durchs Tor kam, war die Werkstatt dunkel und der Hof leer.'),
      L(
        '{{f-buzz-0136|At 01:36 the gate keypad beeped}} — it’s loud, I looked at the oven clock. I thought it was one of the Vos lot; they come and go at all hours.',
        '{{f-buzz-0136|01:36’da kapının tuş takımı öttü}} — sesi yüksektir, fırının saatine baktım. Vos’lardan biridir dedim; onlar her saatte gelip gider.',
        '{{f-buzz-0136|Um 01:36 Uhr piepte das Tastenfeld am Tor}} – das ist laut, ich habe auf die Ofenuhr gesehen. Ich dachte, das ist einer von den Vos-Leuten; die kommen und gehen zu jeder Stunde.',
      ),
      L(
        'At about a quarter to two {{f-coat-figure|a man in a long dark coat crossed the yard to the gate, not hurrying}}. Under the lamp I saw good shoes, not work boots. I didn’t see his face.',
        'İkiye çeyrek kala gibi {{f-coat-figure|uzun, koyu renk paltolu bir adam acele etmeden avluyu geçip kapıya yürüdü}}. Lambanın altında ayakkabılarını gördüm; iş botu değil, iyi ayakkabı. Yüzünü görmedim.',
        'Gegen Viertel vor zwei {{f-coat-figure|ging ein Mann in einem langen dunklen Mantel über den Hof zum Tor, ohne Eile}}. Unter der Laterne sah ich gute Schuhe, keine Arbeitsstiefel. Sein Gesicht habe ich nicht gesehen.',
      ),
      L('Five minutes later I smelled smoke. I rang 112 at two minutes to two.', 'Beş dakika sonra duman kokusu aldım. İkiye iki kala 112’yi aradım.', 'Fünf Minuten später roch ich Rauch. Um zwei Minuten vor zwei habe ich die 112 gewählt.'),
      L(
        '{{?f-codes-reset|Mr Dahl changes all our gate codes on the first of September and hands each of us a slip}} — for the insurance, he says.',
        '{{?f-codes-reset|Dahl Bey her eylülün birinde bütün kapı şifrelerimizi değiştirir, her birimize bir kâğıt verir}} — sigorta için diyor.',
        '{{?f-codes-reset|Herr Dahl ändert am ersten September alle unsere Torcodes und gibt jedem von uns einen Zettel}} – wegen der Versicherung, sagt er.',
      ),
      L(
        'The yard lanterns burn lamp oil; {{?f-shed-landlord|it’s kept in Mr Dahl’s shed by the gate, and only he has the key}}. We’ve asked for one for years.',
        'Avludaki fenerler gaz yağıyla yanar; {{?f-shed-landlord|yağ kapının yanındaki Dahl Bey’in kulübesinde durur, anahtarı da yalnızca ondadır}}. Yıllardır bir anahtar istiyoruz.',
        'Die Laternen im Hof brennen mit Lampenöl; {{?f-shed-landlord|das steht in Herrn Dahls Schuppen am Tor, und nur er hat den Schlüssel}}. Wir bitten seit Jahren um einen.',
      ),
    ],
  },
  {
    id: 'ev-agnes', code: 'F-02', name: L('Statement: Agnes Vos', 'İfade: Agnes Vos', 'Aussage: Agnes Vos'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Taken at her flat in Vesterlund, 04:10', 'Vesterlund’daki evinde alındı, 04:10', 'Aufgenommen in ihrer Wohnung in Vesterlund, 04:10'), relatedPeople: ['p-agnes', 'selma', 'bram', 'oskar'],
    description: L('The owner, woken at three, on her studio and the people in it.', 'Saat üçte uyandırılan atölye sahibi; atölyesini ve oradaki insanları anlatıyor.', 'Die Inhaberin, um drei geweckt, über ihre Werkstatt und die Menschen darin.'),
    body: [
      L(
        'I locked up with Selma at {{f-agnes-1830|half past six}}. The kiln was cold and empty; I was going to load the last glaze firing on Monday.',
        'Selma’yla birlikte {{f-agnes-1830|altı buçukta}} kapattık. Fırın soğuk ve boştu; son sır pişirimini pazartesi dolduracaktım.',
        'Ich habe mit Selma um {{f-agnes-1830|halb sieben}} abgeschlossen. Der Ofen war kalt und leer; den letzten Glasurbrand wollte ich am Montag einsetzen.',
      ),
      L(
        'The old oil heater lives in the corner by the sink, unplugged. {{f-heater-banned|I banned it from the drying room two winters ago}} — straw and paper everywhere.',
        'Eski yağlı ısıtıcı lavabonun yanındaki köşede durur, fişi çekili. {{f-heater-banned|İki kış önce kurutma odasına sokmayı yasakladım}} — her yer saman, kâğıt.',
        'Der alte Ölradiator steht in der Ecke an der Spüle, ausgesteckt. {{f-heater-banned|Im vorletzten Winter habe ich ihn aus dem Trockenraum verbannt}} – überall Stroh und Papier.',
      ),
      L(
        '{{f-tide-lines|Forty pieces for the Kunsthalle were drying on the racks, packed on straw}}. Eleven months of work.',
        '{{f-tide-lines|Kunsthalle için kırk parça rafların üstünde, saman üzerinde kuruyordu}}. On bir aylık emek.',
        '{{f-tide-lines|Vierzig Stücke für die Kunsthalle trockneten auf den Regalen, auf Stroh gebettet}}. Elf Monate Arbeit.',
      ),
      L(
        'Oskar has wanted me out for a year. {{?f-oskar-offer|In April he offered me forty thousand euros to give up the lease}}. I laughed in his face.',
        'Oskar bir yıldır beni buradan çıkarmak istiyor. {{?f-oskar-offer|Nisanda kiradan çıkmam için kırk bin avro teklif etti}}. Yüzüne güldüm.',
        'Oskar will mich seit einem Jahr loswerden. {{?f-oskar-offer|Im April bot er mir vierzigtausend Euro, wenn ich den Mietvertrag aufgebe}}. Ich habe ihm ins Gesicht gelacht.',
      ),
      L(
        '{{?f-bram-cover|Bram raised the insurance in August because I told him to}} — the Kunsthalle wanted the pieces covered.',
        '{{?f-bram-cover|Bram ağustosta sigortayı benim isteğimle yükseltti}} — Kunsthalle parçaların sigortalı olmasını istiyordu.',
        '{{?f-bram-cover|Bram hat die Versicherung im August erhöht, weil ich es ihm gesagt habe}} – die Kunsthalle wollte die Stücke versichert haben.',
      ),
    ],
  },
  {
    id: 'ev-firereport', code: 'F-03', name: L('Fire service note', 'İtfaiye notu', 'Notiz der Feuerwehr'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Hallstedt Fire & Rescue, Station 2', 'Hallstedt İtfaiyesi, 2. İstasyon', 'Feuerwehr Hallstedt, Wache 2'), relatedPeople: ['p-holm'],
    description: L('The crew’s first note, with the investigator’s line at the bottom.', 'Ekibin ilk notu; altında uzmanın satırı.', 'Die erste Notiz des Löschzugs, unten die Zeile des Brandermittlers.'),
    body: [
      L('Call 01:58. First appliance on scene 02:07; fire out 02:40. Seat of fire: drying room / glaze room, Unit 4.', 'İhbar 01:58. İlk araç olay yerinde 02:07; yangın 02:40’ta söndürüldü. Yangın yeri: 4 numara, kurutma odası / sır odası.', 'Notruf 01:58. Erstes Fahrzeug vor Ort 02:07; Feuer aus 02:40. Brandherd: Trockenraum / Glasurraum, Nr. 4.'),
      L('Large electric kiln hot to the touch on arrival. {{f-kiln-theory|Working theory: kiln fault}}.', 'Büyük elektrikli fırın varışta sıcaktı. {{f-kiln-theory|Çalışma teorisi: fırın arızası}}.', 'Großer Elektrobrennofen bei Eintreffen heiß. {{f-kiln-theory|Arbeitshypothese: Defekt am Brennofen}}.'),
      L('{{f-alarm-silent|The smoke alarm sent nothing to the monitoring company}}.', '{{f-alarm-silent|Duman alarmı izleme şirketine hiçbir sinyal göndermedi}}.', '{{f-alarm-silent|Der Rauchmelder hat nichts an die Überwachungsfirma gemeldet}}.'),
      L('Owner O. Dahl reached by phone 03:05 {{?f-owner-taxi|— says he came home by taxi from the Harbour Club at 01:30}}; on site 03:40.', 'Mal sahibi O. Dahl’a 03:05’te telefonla ulaşıldı {{?f-owner-taxi|— Harbour Club’dan 01:30’da taksiyle eve döndüğünü söylüyor}}; olay yerine 03:40’ta geldi.', 'Eigentümer O. Dahl telefonisch erreicht 03:05 {{?f-owner-taxi|– gibt an, um 01:30 mit dem Taxi vom Harbour Club nach Hause gekommen zu sein}}; vor Ort 03:40.'),
      L('Investigator’s note: I will not sign off a kiln fault until I have read the burn pattern in daylight. — I. Holm', 'Uzman notu: Yanık izlerini gün ışığında okumadan fırın arızası diye imza atmam. — I. Holm', 'Vermerk des Ermittlers: Einen Ofendefekt zeichne ich erst ab, wenn ich das Brandbild bei Tageslicht gelesen habe. — I. Holm'),
    ],
  },
  {
    id: 'ev-camreq', code: 'F-04', name: L('Ostkai camera — data request', 'Ostkai kamerası — kayıt talebi', 'Kamera Ostkai – Datenanfrage'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Desk sergeant’s tray', 'Nöbetçi amirin evrak sepeti', 'Ablage des Wachhabenden'), relatedPeople: [],
    description: L(
      'A request to the traffic authority for Friday night’s pictures from the Ostkai junction. Unsigned: they release data only for a criminal inquiry.',
      'Trafik müdürlüğüne, Ostkai kavşağının cuma gecesi görüntüleri için bir talep formu. İmzasız: kayıtları yalnızca bir suç soruşturması için veriyorlar.',
      'Eine Anfrage an die Verkehrsbehörde nach den Bildern der Kreuzung Ostkai aus der Freitagnacht. Nicht unterschrieben: Daten gibt es nur für ein Ermittlungsverfahren.',
    ),
  },

  // ── the studio
  {
    id: 'ev-burnpattern', code: 'F-05', name: L('Burn pattern behind the racks', 'Rafların arkasındaki yanık izi', 'Brandbild hinter den Regalen'), kind: 'photo', role: 'supporting', reliability: 'confirmed', locationId: 'loc-studio',
    foundAt: L('Drying racks', 'Kurutma rafları', 'Trockenregale'), relatedPeople: [],
    description: L('Soot climbing the wall in a sharp V whose point is at floor level, under the middle rack.', 'Duvarda keskin bir V çizerek yükselen is; V’nin ucu yerde, ortadaki rafın altında.', 'Ruß, der in einem scharfen V die Wand hinaufsteigt; die Spitze liegt auf Bodenhöhe, unter dem mittleren Regal.'),
  },
  {
    id: 'ev-debris', code: 'F-06', name: L('Debris sample from under the racks', 'Rafların altından enkaz örneği', 'Brandschuttprobe unter den Regalen'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-studio',
    foundAt: L('Drying racks', 'Kurutma rafları', 'Trockenregale'), relatedPeople: [],
    description: L('Ash and charred straw from the point of the V, sealed in a can for the lab.', 'V’nin ucundan alınmış kül ve kömürleşmiş saman; laboratuvar için bir kutuya mühürlendi.', 'Asche und verkohltes Stroh aus der Spitze des V, für das Labor in einer Dose versiegelt.'),
  },
  {
    id: 'ev-kilnpots', code: 'F-07', name: L('Six vessels in the kiln', 'Fırındaki altı kap', 'Sechs Gefäße im Ofen'), kind: 'physical', role: 'misleading', reliability: 'confirmed', locationId: 'loc-studio',
    foundAt: L('The big kiln', 'Büyük fırın', 'Der große Ofen'), relatedPeople: ['selma'],
    description: L('Small stoneware vessels in a celadon glaze, each stamped S.A. on the foot. Not on Agnes’s exhibition list.', 'Seladon sırlı küçük taş kaplar; her birinin dibinde S.A. damgası. Agnes’in sergi listesinde yoklar.', 'Kleine Steinzeuggefäße mit Seladonglasur, jedes am Fuß mit S.A. gestempelt. Nicht auf Agnes’ Ausstellungsliste.'),
  },
  {
    id: 'ev-heater', code: 'F-08', name: L('The space heater', 'Isıtıcı', 'Der Radiator'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-studio',
    foundAt: L('Against the drying racks', 'Kurutma raflarının dibinde', 'Dicht an den Trockenregalen'), relatedPeople: [],
    description: L('An old oil-filled heater, scorched on the rack side, its dial at the highest setting.', 'Eski bir yağlı ısıtıcı; raflara bakan yanı kavrulmuş, düğmesi en yüksekte.', 'Ein alter Ölradiator, auf der Regalseite versengt, der Regler auf höchster Stufe.'),
  },
  {
    id: 'ev-notice', code: 'F-09', name: L('Notice to tenants', 'Kiracılara duyuru', 'Mitteilung an die Mieter'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-studio',
    foundAt: L('Taped inside the back door', 'Arka kapının içine yapıştırılmış', 'Innen an die Hintertür geklebt'), relatedPeople: ['oskar'],
    description: L('A typed notice from the landlord.', 'Ev sahibinden daktiloyla yazılmış bir duyuru.', 'Ein getippter Aushang des Vermieters.'),
    body: [
      L('FENNICK YARD — NOTICE TO TENANTS', 'FENNICK AVLUSU — KİRACILARA DUYURU', 'FENNICK YARD — MITTEILUNG AN DIE MIETER'),
      L(
        '{{f-inspection|Landlord’s annual safety inspection: Friday 3 October, 15:00–16:00 — smoke alarms, extinguishers, wiring}}.',
        '{{f-inspection|Ev sahibinin yıllık güvenlik denetimi: 3 Ekim Cuma, 15:00–16:00 — duman alarmları, yangın söndürücüler, elektrik tesisatı}}.',
        '{{f-inspection|Jährliche Sicherheitsbegehung durch den Vermieter: Freitag, 3. Oktober, 15:00–16:00 – Rauchmelder, Feuerlöscher, Elektrik}}.',
      ),
      L('Access by the landlord’s master key. — O. Dahl', 'Giriş, ev sahibinin ana anahtarıyla yapılacaktır. — O. Dahl', 'Zutritt mit dem Generalschlüssel des Vermieters. — O. Dahl'),
    ],
  },
  {
    id: 'ev-alarmlift', code: 'F-10', name: L('Print lift: smoke-alarm cover', 'İz kaldırma: duman alarmı kapağı', 'Abdrucksicherung: Deckel des Rauchmelders'), kind: 'forensic', role: 'supporting', reliability: 'confirmed', locationId: 'loc-studio',
    foundAt: L('Smoke alarm, above the glaze bench', 'Duman alarmı, sır tezgâhının üstünde', 'Rauchmelder über dem Glasurtisch'), relatedPeople: [],
    description: L('One clear set of large prints lifted from the alarm cover’s clip.', 'Alarm kapağının mandalından kaldırılmış, tek ve net bir takım iri parmak izi.', 'Ein einziger klarer Satz großer Fingerabdrücke, gesichert am Clip des Melderdeckels.'),
  },
  {
    id: 'ev-shoeprint', code: 'F-11', name: L('Print lift: shoe in the slip', 'İz kaldırma: çamurdaki ayakkabı', 'Abdrucksicherung: Schuh im Schlicker'), kind: 'forensic', role: 'supporting', reliability: 'confirmed', locationId: 'loc-studio',
    foundAt: L('Dried slip inside the back door', 'Arka kapının içindeki kurumuş çamur', 'Getrockneter Schlicker innen an der Hintertür'), relatedPeople: [],
    description: L('A smooth leather sole, about size 44, with a ring of nails in the heel.', 'Düz bir deri taban, aşağı yukarı 44 numara; topuğunda halka hâlinde çiviler.', 'Eine glatte Ledersohle, etwa Größe 44, mit einem Nagelkranz im Absatz.'),
  },

  // ── the yard
  {
    id: 'ev-gatelog', code: 'F-12', name: L('Gate controller printout', 'Kapı kumandası dökümü', 'Ausdruck der Torsteuerung'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-yard',
    foundAt: L('Gate keypad', 'Kapı tuş takımı', 'Tastenfeld am Tor'), relatedPeople: ['selma', 'bram'],
    description: L('Every opening of the gate on Friday night. Codes are per unit, not per person.', 'Cuma gecesi kapının her açılışı. Şifreler kişiye değil, birime ait.', 'Jede Öffnung des Tors in der Freitagnacht. Die Codes gehören zu Einheiten, nicht zu Personen.'),
    body: [
      L('{{f-gate-2115|21:15  UNIT 4 — OPEN}}', '{{f-gate-2115|21:15  BİRİM 4 — AÇILDI}}', '{{f-gate-2115|21:15 NR. 4 — GEÖFFNET}}'),
      L('{{f-gate-2318|23:18  UNIT 4 — OPEN (vehicle)}}', '{{f-gate-2318|23:18  BİRİM 4 — AÇILDI (araç)}}', '{{f-gate-2318|23:18 NR. 4 — GEÖFFNET (Fahrzeug)}}'),
      L('{{f-gate-2351|23:51  EXIT (vehicle)}}', '{{f-gate-2351|23:51  ÇIKIŞ (araç)}}', '{{f-gate-2351|23:51 AUSGANG (Fahrzeug)}}'),
      L('{{f-gate-0040|00:40  EXIT (on foot)}}', '{{f-gate-0040|00:40  ÇIKIŞ (yaya)}}', '{{f-gate-0040|00:40 AUSGANG (zu Fuß)}}'),
      L('00:50  UNIT 1 — OPEN', '00:50  BİRİM 1 — AÇILDI', '00:50 NR. 1 — GEÖFFNET'),
      L('{{f-gate-0136|01:36  UNIT 4 — OPEN}}', '{{f-gate-0136|01:36  BİRİM 4 — AÇILDI}}', '{{f-gate-0136|01:36 NR. 4 — GEÖFFNET}}'),
      L('{{f-gate-0144|01:44  EXIT (on foot)}}', '{{f-gate-0144|01:44  ÇIKIŞ (yaya)}}', '{{f-gate-0144|01:44 AUSGANG (zu Fuß)}}'),
      L('02:09  EMERGENCY OVERRIDE', '02:09  ACİL DURUM AÇMASI', '02:09 NOTÖFFNUNG'),
    ],
  },
  {
    id: 'ev-battery', code: 'F-13', name: L('A 9-volt battery', '9 voltluk bir pil', 'Eine 9-Volt-Batterie'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-yard',
    foundAt: L('The landlord’s shed', 'Ev sahibinin kulübesi', 'Schuppen des Vermieters'), relatedPeople: ['oskar', 'p-agnes'],
    description: L('A smoke-alarm battery with a strip of tape on it: “SMOKE ALARM — June”, in Agnes’s hand.', 'Üstüne bant yapıştırılmış bir duman alarmı pili: “DUMAN ALARMI — Haziran”, Agnes’in el yazısıyla.', 'Eine Rauchmelderbatterie mit einem Streifen Klebeband: „RAUCHMELDER – Juni“, in Agnes’ Handschrift.'),
  },
  {
    id: 'ev-cap', code: 'F-14', name: L('Melted bottle cap', 'Erimiş şişe kapağı', 'Geschmolzener Flaschenverschluss'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-yard',
    foundAt: L('Gutter outside Unit 4', '4 numaranın önündeki oluk', 'Rinne vor Nr. 4'), relatedPeople: [],
    description: L('The red cap of a one-litre lamp-oil bottle, half melted.', 'Bir litrelik bir gaz yağı şişesinin yarı erimiş kırmızı kapağı.', 'Der rote Verschluss einer Literflasche Lampenöl, halb geschmolzen.'),
  },
  {
    id: 'ev-matchbook', code: 'F-15', name: L('Soaked matchbook', 'Islanmış kibrit kutusu', 'Durchweichtes Streichholzbriefchen'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-yard',
    foundAt: L('Gutter outside Unit 4', '4 numaranın önündeki oluk', 'Rinne vor Nr. 4'), relatedPeople: [],
    description: L('A paper matchbook with an anchor on the cover; three matches torn out.', 'Kapağında çapa olan kâğıt bir kibrit kutusu; üç çöpü koparılmış.', 'Ein Streichholzbriefchen aus Pappe mit einem Anker auf dem Deckel; drei Hölzer herausgerissen.'),
  },

  // ── the yard office
  {
    id: 'ev-dvr', code: 'F-16', name: L('Yard camera recorder', 'Avlu kamerası kayıt cihazı', 'Rekorder der Hofkamera'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-office',
    foundAt: L('Yard office', 'Avlu ofisi', 'Hofbüro'), relatedPeople: ['oskar'],
    description: L('The only recorder for the yard camera. Dahl handed it over himself: “The disk fills up; it stops all the time.”', 'Avlu kamerasının tek kayıt cihazı. Dahl kendi eliyle teslim etti: “Disk doluyor, sürekli duruyor.”', 'Der einzige Rekorder der Hofkamera. Dahl hat ihn selbst übergeben: „Die Platte läuft voll; er bleibt dauernd stehen.“'),
  },
  {
    id: 'ev-contract', code: 'F-17', name: L('Norrhavn sale agreement', 'Norrhavn satış sözleşmesi', 'Kaufvertrag Norrhavn'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-office',
    foundAt: L('Desk drawer, yard office', 'Avlu ofisi, masa çekmecesi', 'Schreibtischschublade, Hofbüro'), relatedPeople: ['oskar', 'p-nyberg'],
    description: L('A conditional sale of the whole yard, signed on 12 September.', 'Bütün avlunun şartlı satışı; 12 Eylül’de imzalanmış.', 'Ein bedingter Verkauf des ganzen Hofs, unterschrieben am 12. September.'),
    body: [
      L('Conditional sale of Fennick Yard (Units 0–5) to Norrhavn Living AB.', 'Fennick Avlusu’nun (0–5 numaralı birimler) Norrhavn Living AB’ye şartlı satışı.', 'Bedingter Verkauf von Fennick Yard (Nr. 0–5) an Norrhavn Living AB.'),
      L(
        '{{f-norrhavn|Price €4,200,000, payable only on vacant possession of every unit by 31 December; otherwise the agreement lapses}}.',
        '{{f-norrhavn|Bedel 4.200.000 avro; yalnızca bütün birimler 31 Aralık’a kadar boş teslim edilirse ödenir, aksi hâlde sözleşme düşer}}.',
        '{{f-norrhavn|Kaufpreis 4.200.000 €, fällig nur bei Übergabe aller Einheiten leer bis zum 31. Dezember; andernfalls erlischt der Vertrag}}.',
      ),
      L('Signed: O. Dahl, K. Nyberg. 12 September.', 'İmza: O. Dahl, K. Nyberg. 12 Eylül.', 'Unterzeichnet: O. Dahl, K. Nyberg. 12. September.'),
    ],
  },
  {
    id: 'ev-codelist', code: 'F-18', name: L('Gate codes (landlord’s copy)', 'Kapı şifreleri (ev sahibinin kopyası)', 'Torcodes (Kopie des Vermieters)'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-office',
    foundAt: L('Desk drawer, yard office', 'Avlu ofisi, masa çekmecesi', 'Schreibtischschublade, Hofbüro'), relatedPeople: ['oskar'],
    description: L('A handwritten list, clipped behind the sale agreement.', 'Satış sözleşmesinin arkasına iliştirilmiş el yazısı bir liste.', 'Eine handschriftliche Liste, hinter den Kaufvertrag geklammert.'),
    body: [
      L('1 September — new gate codes (copy)', '1 Eylül — yeni kapı şifreleri (kopya)', '1. September – neue Torcodes (Kopie)'),
      L('UNIT 1 Ekdal — 2093 · UNIT 2 Brink — 6610 · UNIT 3 Moberg — 1185', 'BİRİM 1 Ekdal — 2093 · BİRİM 2 Brink — 6610 · BİRİM 3 Moberg — 1185', 'NR. 1 Ekdal — 2093 · NR. 2 Brink — 6610 · NR. 3 Moberg — 1185'),
      L('{{f-codes-list|UNIT 4 Vos — 4417}}', '{{f-codes-list|BİRİM 4 Vos — 4417}}', '{{f-codes-list|NR. 4 Vos — 4417}}'),
      L('UNIT 5 — vacant since July', 'BİRİM 5 — temmuzdan beri boş', 'NR. 5 — leer seit Juli'),
    ],
  },
  {
    id: 'ev-lease', code: 'F-19', name: L('Lease of Unit 4', '4 numaranın kira sözleşmesi', 'Mietvertrag Nr. 4'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-office',
    foundAt: L('Lease files, yard office', 'Avlu ofisi, kira dosyaları', 'Mietakten, Hofbüro'), relatedPeople: ['oskar', 'p-agnes'],
    description: L('Agnes Vos’s lease, the landlord’s copy.', 'Agnes Vos’un kira sözleşmesi, ev sahibinin nüshası.', 'Agnes Vos’ Mietvertrag, das Exemplar des Vermieters.'),
    body: [
      L('Lease of Unit 4, Fennick Yard, to Agnes Vos. Term: to 30 June 2033.', 'Fennick Avlusu 4 numaranın Agnes Vos’a kiralanması. Süre: 30 Haziran 2033’e kadar.', 'Mietvertrag über Nr. 4, Fennick Yard, mit Agnes Vos. Laufzeit: bis 30. Juni 2033.'),
      L(
        '{{f-clause14|14.2  If the premises are destroyed or made unfit for use by fire, the Landlord may end this lease on thirty days’ notice}}.',
        '{{f-clause14|14.2  Mülk yangın sonucu yok olur ya da kullanılamaz hâle gelirse Kiraya Veren bu sözleşmeyi otuz gün önceden bildirerek feshedebilir}}.',
        '{{f-clause14|14.2 Werden die Mieträume durch Feuer zerstört oder unbenutzbar, kann der Vermieter diesen Vertrag mit einer Frist von dreißig Tagen kündigen}}.',
      ),
      L('{{?f-margin|In the margin, in pencil: “14.2”, underlined twice}}.', '{{?f-margin|Kenarda kurşun kalemle “14.2”, altı iki kez çizilmiş}}.', '{{?f-margin|Am Rand mit Bleistift: „14.2“, zweimal unterstrichen}}.'),
    ],
  },
  {
    id: 'ev-dvrlog', code: 'F-20', name: L('Recorder event log', 'Kayıt cihazı olay kaydı', 'Ereignisprotokoll des Rekorders'), kind: 'digital', role: 'decisive', reliability: 'confirmed', locationId: 'loc-office',
    foundAt: L('Digital lab', 'Dijital laboratuvar', 'Digitallabor'), relatedPeople: ['oskar'],
    description: L('What the yard recorder wrote about itself on Friday night.', 'Avlu kayıt cihazının cuma gecesi kendisi hakkında tuttuğu kayıt.', 'Was der Hofrekorder in der Freitagnacht über sich selbst notiert hat.'),
    body: [
      L('20:00:00  recording (continuous)', '20:00:00  kayıt (sürekli)', '20:00:00 Aufnahme (durchgehend)'),
      L('{{f-dvr-paused|01:00:12  RECORDING PAUSED — user ‘odahl’, mobile app}}', '{{f-dvr-paused|01:00:12  KAYIT DURAKLATILDI — kullanıcı ‘odahl’, mobil uygulama}}', '{{f-dvr-paused|01:00:12 AUFNAHME ANGEHALTEN — Benutzer ‚odahl‘, Handy-App}}'),
      L('02:31:40  RECORDING RESUMED — user ‘odahl’, mobile app', '02:31:40  KAYIT SÜRDÜRÜLDÜ — kullanıcı ‘odahl’, mobil uygulama', '02:31:40 AUFNAHME FORTGESETZT — Benutzer ‚odahl‘, Handy-App'),
      L('{{?f-disk-free|Disk: 38% used}}', '{{?f-disk-free|Disk: %38 dolu}}', '{{?f-disk-free|Festplatte: 38 % belegt}}'),
    ],
  },

  // ── the Harbour Club
  {
    id: 'ev-cloakbook', code: 'F-21', name: L('Cloakroom book', 'Vestiyer defteri', 'Garderobenbuch'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-club',
    foundAt: L('Cloakroom, the Harbour Club', 'Harbour Club, vestiyer', 'Garderobe, Harbour Club'), relatedPeople: ['oskar', 'p-nyberg'],
    description: L('Who left a coat, and when they took it back.', 'Kimin palto bıraktığı ve ne zaman geri aldığı.', 'Wer einen Mantel abgegeben hat und wann er ihn wieder abholte.'),
    body: [
      L('Shipowners’ Society autumn dinner — cloakroom', 'Armatörler Derneği güz yemeği — vestiyer', 'Reederverein, Herbstessen — Garderobe'),
      L('No. 17  K. Nyberg — out 00:15', '17 no.  K. Nyberg — çıkış 00:15', 'Nr. 17 K. Nyberg — abgeholt 00:15'),
      L('{{f-coat-0108|No. 31  O. Dahl — dark overcoat — out 01:08}}', '{{f-coat-0108|31 no.  O. Dahl — koyu palto — çıkış 01:08}}', '{{f-coat-0108|Nr. 31 O. Dahl — dunkler Mantel — abgeholt 01:08}}'),
      L('No. 32  Mr & Mrs Lindgren — out 00:40', '32 no.  Lindgren çifti — çıkış 00:40', 'Nr. 32 Herr und Frau Lindgren — abgeholt 00:40'),
    ],
  },
  {
    id: 'ev-taxibook', code: 'F-22', name: L('Doorman’s taxi book', 'Kapı görevlisinin taksi defteri', 'Taxibuch des Portiers'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-club',
    foundAt: L('Doorman’s lectern, the Harbour Club', 'Harbour Club, kapı görevlisinin kürsüsü', 'Pult des Portiers, Harbour Club'), relatedPeople: ['p-teo'],
    description: L('Every car the door called last night.', 'Kapının dün gece çağırdığı bütün araçlar.', 'Jeder Wagen, den die Tür gestern Nacht gerufen hat.'),
    body: [
      L('00:15  Nyberg — car to Strandvej', '00:15  Nyberg — Strandvej’e araç', '00:15 Nyberg — Wagen zum Strandvej'),
      L('00:40  Lindgren ×2 — car to Vesterlund', '00:40  Lindgren ×2 — Vesterlund’a araç', '00:40 Lindgren ×2 — Wagen nach Vesterlund'),
      L('{{f-no-taxi|End of shift 01:30. Cars called after 00:40: none}}. — T.V.', '{{f-no-taxi|Vardiya sonu 01:30. 00:40’tan sonra çağrılan araç: yok}}. — T.V.', '{{f-no-taxi|Schichtende 01:30. Nach 00:40 gerufene Wagen: keine}}. — T.V.'),
    ],
  },
  {
    id: 'ev-teo', code: 'F-23', name: L('Statement: Teo Varela, doorman', 'İfade: Teo Varela, kapı görevlisi', 'Aussage: Teo Varela, Portier'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Taken before his flight', 'Uçuşundan önce alındı', 'Aufgenommen vor seinem Flug'), relatedPeople: ['p-teo', 'oskar'],
    description: L('The Harbour Club’s doorman on the last guests of the night.', 'Harbour Club’ın kapı görevlisi, gecenin son misafirlerini anlatıyor.', 'Der Portier des Harbour Club über die letzten Gäste der Nacht.'),
    body: [
      L(
        '{{f-teo-foot|Mr Dahl came out at ten past one. I offered him a car; he said no, the air would do him good, and walked off towards the harbour}}.',
        '{{f-teo-foot|Dahl Bey biri on geçe çıktı. Araba çağırayım dedim; hayır, hava iyi gelir dedi ve limana doğru yürüyüp gitti}}.',
        '{{f-teo-foot|Herr Dahl kam um zehn nach eins heraus. Ich bot ihm einen Wagen an; er sagte nein, die Luft tue ihm gut, und ging zu Fuß Richtung Hafen}}.',
      ),
      L('He had been on his phone in the corridor by the cloakroom for a good while before that.', 'Ondan önce vestiyerin yanındaki koridorda epey bir süre telefonla uğraştı.', 'Davor hatte er eine ganze Weile im Gang bei der Garderobe telefoniert.'),
    ],
  },

  // ── lab and witnesses
  {
    id: 'ev-ostkai', code: 'F-24', name: L('Ostkai junction camera', 'Ostkai kavşak kamerası', 'Kamera Kreuzung Ostkai'), kind: 'footage', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Traffic authority', 'Trafik müdürlüğü', 'Verkehrsbehörde'), relatedPeople: ['bram', 'selma'],
    description: L('Everything that passed into or out of Fennick Lane between 23:00 and 02:10.', 'Fennick Sokağı’na 23:00 ile 02:10 arasında girip çıkan her şey.', 'Alles, was zwischen 23:00 und 02:10 in die Fennick Lane hinein- oder aus ihr herausfuhr.'),
    body: [
      L('{{f-van-in|23:16  white van, VOS CERAMICS on the side, into Fennick Lane}}', '{{f-van-in|23:16  yanında VOS SERAMİK yazan beyaz minibüs, Fennick Sokağı’na giriyor}}', '{{f-van-in|23:16 weißer Transporter, VOS CERAMICS auf der Seite, in die Fennick Lane}}'),
      L('{{f-van-out|23:53  the same van, out towards the city}}', '{{f-van-out|23:53  aynı minibüs, şehre doğru çıkıyor}}', '{{f-van-out|23:53 derselbe Transporter, hinaus Richtung Stadt}}'),
      L('{{f-bike-0044|00:44  a woman pushing a bicycle, out towards the city}}', '{{f-bike-0044|00:44  bisiklet iten bir kadın, şehre doğru çıkıyor}}', '{{f-bike-0044|00:44 Frau, schiebt ein Fahrrad, hinaus Richtung Stadt}}'),
      L('{{f-walker-0131|01:31  a man on foot, long dark coat, into Fennick Lane}}', '{{f-walker-0131|01:31  yürüyen bir adam, uzun koyu palto, Fennick Sokağı’na giriyor}}', '{{f-walker-0131|01:31 Mann zu Fuß, langer dunkler Mantel, in die Fennick Lane}}'),
      L('{{f-walker-0149|01:49  the same man, walking fast, out towards Strandvej}}', '{{f-walker-0149|01:49  aynı adam, hızlı adımlarla, Strandvej’e doğru çıkıyor}}', '{{f-walker-0149|01:49 derselbe Mann, schnellen Schrittes, hinaus Richtung Strandvej}}'),
      L('02:05  fire appliance, into Fennick Lane', '02:05  itfaiye aracı, Fennick Sokağı’na giriyor', '02:05 Löschfahrzeug, in die Fennick Lane'),
    ],
  },
  {
    id: 'ev-kranzcard', code: 'F-25', name: L('Emil Kranz’s card', 'Emil Kranz’ın kartviziti', 'Emil Kranz’ Visitenkarte'), kind: 'document', role: 'misleading', reliability: 'unverified',
    foundAt: L('From Bram Vos’s wallet', 'Bram Vos’un cüzdanından', 'Aus Bram Vos’ Brieftasche'), relatedPeople: ['bram', 'p-kranz'],
    description: L('Kranz Antiques, Ostkai 31. On the back, in pencil: “23 pcs”.', 'Kranz Antika, Ostkai 31. Arkasında kurşun kalemle: “23 parça”.', 'Kranz Antiquitäten, Ostkai 31. Hinten mit Bleistift: „23 Stk.“'),
  },
  {
    id: 'ev-kranz', code: 'F-26', name: L('Statement: Emil Kranz, dealer', 'İfade: antikacı Emil Kranz', 'Aussage: Emil Kranz, Händler'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Kranz Antiques, Ostkai 31', 'Kranz Antika, Ostkai 31', 'Kranz Antiquitäten, Ostkai 31'), relatedPeople: ['p-kranz', 'bram'],
    description: L('The dealer on his late visitor, with his own door camera to back it.', 'Antikacı, gece gelen misafirini anlatıyor; arkasında kendi kapı kamerası var.', 'Der Händler über seinen späten Besuch, gedeckt von seiner eigenen Türkamera.'),
    body: [
      L(
        '{{f-kranz|Bram Vos came to my back door at twenty past twelve with a crate of his mother’s seconds and stayed until five past two}} — we counted, we argued, we had a drink.',
        '{{f-kranz|Bram Vos gece yarısını yirmi geçe annesinin ıskarta işleriyle dolu bir kasayla arka kapıma geldi, ikiyi beş geçeye kadar kaldı}} — saydık, pazarlık ettik, bir kadeh içtik.',
        '{{f-kranz|Bram Vos kam um zwanzig nach zwölf mit einer Kiste Ausschuss seiner Mutter an meine Hintertür und blieb bis fünf nach zwei}} – wir haben gezählt, gestritten, einen getrunken.',
      ),
      L('My door camera has him arriving and leaving. I paid him eleven hundred in cash.', 'Kapı kameram gelişini de gidişini de kaydetti. Ona bin yüz avro nakit verdim.', 'Meine Türkamera zeigt, wie er kommt und geht. Ich habe ihm elfhundert bar gezahlt.'),
    ],
  },
  {
    id: 'ev-warning', code: 'F-32', name: L('Dahl’s letter about the heater', 'Dahl’ın ısıtıcı mektubu', 'Dahls Brief wegen des Radiators'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('From Dahl’s breast pocket', 'Dahl’ın göğüs cebinden', 'Aus Dahls Brusttasche'), relatedPeople: ['oskar', 'p-agnes'],
    description: L('A typed letter from the landlord to Agnes Vos, his copy.', 'Ev sahibinden Agnes Vos’a daktiloyla yazılmış bir mektup; onun nüshası.', 'Ein getippter Brief des Vermieters an Agnes Vos, seine Kopie.'),
    body: [
      L('Dear Agnes — I must warn you once more about the oil heater in your drying room. Should it cause a fire, you will understand that I cannot be responsible.', 'Sevgili Agnes Hanım, kurutma odanızdaki yağlı ısıtıcı konusunda sizi bir kez daha uyarmak zorundayım. Bir yangına sebep olursa sorumluluğun bende olmayacağını takdir edersiniz.', 'Liebe Agnes, ich muss Sie noch einmal wegen des Ölradiators in Ihrem Trockenraum warnen. Sollte er ein Feuer verursachen, werden Sie verstehen, dass ich nicht die Verantwortung tragen kann.'),
      L('Yours, Oskar — {{f-warning-letter|Thursday 2 October}}', 'Saygılarımla, Oskar — {{f-warning-letter|2 Ekim Perşembe}}', 'Ihr Oskar — {{f-warning-letter|Donnerstag, 2. Oktober}}'),
    ],
  },
  {
    // the victim's own voice (narrative review §1.3): a message Agnes left her assistant on Friday evening.
    // It also feeds the son's thread: he kept ringing the insurer about the drying room that week.
    id: 'ev-voicemail', code: 'F-33', name: L('Voicemail: Agnes Vos to Selma', 'Sesli mesaj: Agnes Vos’tan Selma’ya', 'Mailbox: Agnes Vos an Selma'), kind: 'digital', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Selma Aydın’s phone', 'Selma Aydın’ın telefonu', 'Selma Aydıns Handy'), relatedPeople: ['p-agnes', 'selma', 'bram'],
    description: L('Friday, 19:52. Fifty-one seconds.', 'Cuma, 19:52. Elli bir saniye.', 'Freitag, 19:52. Einundfünfzig Sekunden.'),
    body: [
      L('Selma, it’s me. I’ve been looking at the big jars since we locked up, and I hate them.', 'Selma, benim. Kapattığımızdan beri o büyük küplere bakıyorum; hiçbirini sevmiyorum.', 'Selma, ich bin’s. Ich sehe mir seit dem Abschließen die großen Gefäße an, und ich hasse sie.'),
      L(
        '{{f-agnes-doubt|Half of what’s on those racks is tired. The Kunsthalle will hang it anyway, because it says Vos on the bottom}}.',
        '{{f-agnes-doubt|O raflardakilerin yarısı yorgun iş. Kunsthalle yine de asar; altında Vos yazıyor ya}}.',
        '{{f-agnes-doubt|Die Hälfte von dem, was auf diesen Regalen steht, ist müde. Die Kunsthalle hängt es trotzdem auf, weil unten Vos draufsteht}}.',
      ),
      L(
        'And tell my son {{f-bram-insurer|to stop ringing the insurer about the drying room. Three times this week}}! He makes me feel like a parcel.',
        'Oğluma da söyle, {{f-bram-insurer|kurutma odası için sigortacıyı arayıp durmasın. Bu hafta üç kere}}! Sanki ben de sigortalanacak bir koliyim.',
        'Und sag meinem Sohn, {{f-bram-insurer|er soll aufhören, wegen des Trockenraums bei der Versicherung anzurufen. Dreimal diese Woche}}! Ich komme mir vor wie ein Paket.',
      ),
      L('Don’t touch my kiln this weekend. I mean it. Monday, eight o’clock.', 'Hafta sonu fırınıma dokunma. Ciddiyim. Pazartesi sekizde.', 'Fass am Wochenende meinen Ofen nicht an. Ich meine es ernst. Montag, acht Uhr.'),
    ],
  },
  {
    id: 'ev-nyberg', code: 'F-31', name: L('Norrhavn: director’s file note', 'Norrhavn: direktörün dosya notu', 'Norrhavn: Aktennotiz des Geschäftsführers'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Norrhavn Living, through the prosecutor', 'Norrhavn Living, savcılık aracılığıyla', 'Norrhavn Living, über die Staatsanwaltschaft'), relatedPeople: ['p-nyberg', 'oskar'],
    description: L('A note Karl Nyberg dictated on Saturday morning, before he heard about the fire.', 'Karl Nyberg’in cumartesi sabahı, yangını duymadan önce yazdırdığı bir not.', 'Eine Notiz, die Karl Nyberg am Samstagmorgen diktiert hat, bevor er von dem Feuer hörte.'),
    body: [
      L('Dinner, Harbour Club, 3 Oct. Seated with O. Dahl.', 'Yemek, Harbour Club, 3 Ekim. O. Dahl’la aynı masada.', 'Essen, Harbour Club, 3. Okt. Am Tisch mit O. Dahl.'),
      L('{{f-nyberg-monday|Dahl says Unit 4 “won’t be a problem by Monday”}}. Did not ask what he meant.', '{{f-nyberg-monday|Dahl, 4 numaranın “pazartesiye sorun olmaktan çıkacağını” söylüyor}}. Ne demek istediğini sormadım.', '{{f-nyberg-monday|Dahl sagt, Nr. 4 sei „bis Montag kein Problem mehr“}}. Habe nicht gefragt, was er meinte.'),
    ],
  },
  {
    id: 'ev-salvage', code: 'F-27', name: L('Salvage order, Unit 4', 'Enkaz kaldırma talebi, 4 numara', 'Räumungsauftrag, Nr. 4'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('The salvage crew’s foreman', 'Enkaz ekibinin ustabaşısı', 'Vorarbeiter des Räumtrupps'), relatedPeople: ['oskar'],
    description: L('The salvage foreman’s job sheet for Unit 4.', 'Enkaz ekibi ustabaşısının 4 numara için iş emri.', 'Der Arbeitszettel des Vorarbeiters für Nr. 4.'),
    body: [
      L(
        '{{f-salvage-oskar|Booked by O. Dahl (landlord), Saturday 07:55: clear Unit 4 completely, all debris to landfill}}.',
        '{{f-salvage-oskar|Talep eden: O. Dahl (ev sahibi), cumartesi 07:55 — 4 numara tamamen boşaltılacak, bütün enkaz çöplüğe}}.',
        '{{f-salvage-oskar|Bestellt von O. Dahl (Vermieter), Samstag 07:55: Nr. 4 komplett räumen, gesamter Schutt auf die Deponie}}.',
      ),
      L('Start: Monday 16:00.', 'Başlangıç: pazartesi 16:00.', 'Beginn: Montag 16:00.'),
    ],
  },

  {
    // wave 13: the night in order (d-timeline) puts this on the duty judge's desk. The signed warrant (ev-warrant) comes
    // with the Sunday-night call (n2-warrant) — or, for a timeline filed on Monday, from the lab line (a-warrant).
    // Either way the desk, the files and the house are day-3 work for a player who files the timeline on Sunday.
    id: 'ev-warrantreq', code: 'F-34', name: L('Search warrant application: Oskar Dahl', 'Arama kararı talebi: Oskar Dahl', 'Antrag auf Durchsuchungsbeschluss: Oskar Dahl'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('The prosecutor’s office', 'Savcılık', 'Staatsanwaltschaft'), relatedPeople: ['oskar'],
    description: L(
      'The prosecutor’s application to the duty judge: the yard office desk, the lease files and the house on Strandvej. Not signed yet.',
      'Savcılığın nöbetçi hâkime başvurusu: avlu ofisindeki masa, kira dosyaları ve Strandvej’deki ev. Henüz imzalanmadı.',
      'Der Antrag der Staatsanwaltschaft an den Bereitschaftsrichter: der Schreibtisch im Hofbüro, die Mietakten und das Haus am Strandvej. Noch nicht unterschrieben.',
    ),
  },
  {
    id: 'ev-warrant', code: 'F-35', name: L('Search warrant: Oskar Dahl', 'Arama kararı: Oskar Dahl', 'Durchsuchungsbeschluss: Oskar Dahl'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Signed by the duty judge', 'Nöbetçi hâkimin imzasıyla', 'Vom Bereitschaftsrichter unterschrieben'), relatedPeople: ['oskar'],
    description: L(
      'Signed and stamped: the yard office (desk and lease files) and the house on Strandvej.',
      'İmzalı ve mühürlü: avlu ofisi (masa ve kira dosyaları) ile Strandvej’deki ev.',
      'Unterschrieben und gestempelt: das Hofbüro (Schreibtisch und Mietakten) und das Haus am Strandvej.',
    ),
  },

  // ── Dahl’s house (warrant)
  {
    id: 'ev-coat', code: 'F-28', name: L('Dark overcoat', 'Koyu renk palto', 'Dunkler Mantel'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-house',
    foundAt: L('Hall stand, Dahl’s house', 'Dahl’ın evi, portmanto', 'Garderobe, Dahls Haus'), relatedPeople: ['oskar'],
    description: L('A long dark wool overcoat, brushed and hung up.', 'Uzun, koyu renk yün bir palto; fırçalanıp asılmış.', 'Ein langer dunkler Wollmantel, gebürstet und aufgehängt.'),
  },
  {
    id: 'ev-loan', code: 'F-29', name: L('Bridging loan reminder', 'Köprü kredisi ihtarı', 'Mahnung: Überbrückungskredit'), kind: 'financial', role: 'supporting', reliability: 'confirmed', locationId: 'loc-house',
    foundAt: L('Study desk, Dahl’s house', 'Dahl’ın evi, çalışma masası', 'Schreibtisch im Arbeitszimmer, Dahls Haus'), relatedPeople: ['oskar'],
    description: L('A bank’s second reminder, under a brass weight.', 'Bir bankanın ikinci ihtarı; pirinç bir ağırlığın altında.', 'Die zweite Mahnung einer Bank, unter einem Briefbeschwerer aus Messing.'),
    body: [
      L('Havbank — bridging loan secured on Fennick Yard', 'Havbank — Fennick Avlusu teminatlı köprü kredisi', 'Havbank — Überbrückungskredit, besichert mit Fennick Yard'),
      L(
        '{{f-bridging|Outstanding €1,900,000, final repayment due 31 December. In default the bank may enforce its security}}.',
        '{{f-bridging|Kalan borç 1.900.000 avro, son ödeme 31 Aralık. Ödenmezse banka teminatı paraya çevirebilir}}.',
        '{{f-bridging|Offen: 1.900.000 €, Schlussrate fällig am 31. Dezember. Bei Verzug kann die Bank die Sicherheit verwerten}}.',
      ),
      L('Second reminder, 26 September.', 'İkinci ihtar, 26 Eylül.', 'Zweite Mahnung, 26. September.'),
    ],
  },
  {
    id: 'ev-ashes', code: 'F-30', name: L('Ash from the garden incinerator', 'Bahçe yakma sobasından kül', 'Asche aus der Verbrennungstonne'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-house',
    foundAt: L('Garden, Dahl’s house', 'Dahl’ın evi, bahçe', 'Garten, Dahls Haus'), relatedPeople: ['oskar'],
    description: L('Ash, leaves, and what is left of a leather heel.', 'Kül, yaprak ve deri bir topuktan geriye kalanlar.', 'Asche, Laub und was von einem Lederabsatz übrig ist.'),
  },
];

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-ostkai', evidenceId: 'ev-camreq', discipline: 'records', name: L('Ostkai junction camera (traffic authority)', 'Ostkai kavşak kamerası (trafik müdürlüğü)', 'Kamera Kreuzung Ostkai (Verkehrsbehörde)'),
    lockedReason: L(
      'The traffic authority releases camera data only for a criminal inquiry. Show that this fire was no accident.',
      'Trafik müdürlüğü kamera kayıtlarını yalnızca bir suç soruşturması için verir. Bu yangının kaza olmadığını göster.',
      'Die Verkehrsbehörde gibt Kameradaten nur für ein Ermittlungsverfahren heraus. Zeigen Sie, dass dieses Feuer kein Unfall war.',
    ),
    result: [L('Six passages of Fennick Lane between 23:00 and 02:10.', 'Fennick Sokağı’ndan 23:00 ile 02:10 arasında altı geçiş.', 'Sechs Durchfahrten der Fennick Lane zwischen 23:00 und 02:10.')],
    conclusion: L('Three people left the lane before the fire. One man walked in and out around it.', 'Üç kişi yangından önce sokaktan çıkmış. Bir adam da yangın sırasında yürüyerek girip çıkmış.', 'Drei Menschen verließen die Gasse vor dem Feuer. Ein Mann ging um die Brandzeit zu Fuß hinein und wieder hinaus.'),
    reveals: ['ev-ostkai'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-debris', evidenceId: 'ev-debris', discipline: 'trace', name: L('Fire debris (accelerant test)', 'Yangın enkazı (hızlandırıcı testi)', 'Brandschutt (Test auf Brandbeschleuniger)'),
    result: [L('Gas chromatography of the ash under the middle rack: a medium petroleum distillate.', 'Orta raf altındaki külün gaz kromatografisi: orta ağırlıkta bir petrol damıtığı.', 'Gaschromatografie der Asche unter dem mittleren Regal: ein mittleres Erdöldestillat.')],
    conclusion: L('Lamp oil. Nothing in a pottery runs on it.', 'Gaz yağı. Bir seramik atölyesinde gaz yağıyla çalışan hiçbir şey yoktur.', 'Lampenöl. In einer Töpferei läuft nichts damit.'),
    v2: { minutes: 240, facts: ['f-lampoil'] },
  },
  {
    id: 'a-dvr', evidenceId: 'ev-dvr', discipline: 'digital', name: L('Yard recorder (event log)', 'Avlu kayıt cihazı (olay kaydı)', 'Hofrekorder (Ereignisprotokoll)'),
    result: [L('The recorder’s own event log for Friday night.', 'Kayıt cihazının cuma gecesine ait kendi olay kaydı.', 'Das eigene Ereignisprotokoll des Rekorders für die Freitagnacht.')],
    conclusion: L('The recorder did not fail. Someone paused it.', 'Kayıt cihazı arızalanmamış. Biri onu durdurmuş.', 'Der Rekorder ist nicht ausgefallen. Jemand hat ihn angehalten.'),
    reveals: ['ev-dvrlog'],
    v2: { minutes: 180 },
  },
  {
    id: 'a-prints', evidenceId: 'ev-alarmlift', discipline: 'fingerprints', name: L('Smoke-alarm cover (prints)', 'Duman alarmı kapağı (izler)', 'Deckel des Rauchmelders (Abdrücke)'),
    lockedReason: L('There is nobody to compare the prints with yet. The bureau needs a name.', 'İzleri karşılaştıracak kimse yok. Büronun bir isme ihtiyacı var.', 'Noch gibt es niemanden zum Vergleichen. Der Erkennungsdienst braucht einen Namen.'),
    result: [L('Eleven points of agreement with the elimination prints taken on Sunday.', 'Pazar günü alınan karşılaştırma izleriyle on bir noktada uyum.', 'Elf übereinstimmende Merkmale mit den Vergleichsabdrücken vom Sonntag.')],
    conclusion: L('The prints on the alarm cover are Oskar Dahl’s.', 'Alarm kapağındaki izler Oskar Dahl’a ait.', 'Die Abdrücke am Melderdeckel stammen von Oskar Dahl.'),
    v2: { minutes: 180, locked: true, facts: ['f-prints-oskar'] },
  },
  {
    id: 'a-kranz', evidenceId: 'ev-kranzcard', discipline: 'records', name: L('Kranz Antiques (statement and door camera)', 'Kranz Antika (ifade ve kapı kamerası)', 'Kranz Antiquitäten (Aussage und Türkamera)'),
    result: [L('A statement from the dealer and two clips from his door camera.', 'Antikacının ifadesi ve kapı kamerasından iki görüntü.', 'Eine Aussage des Händlers und zwei Clips seiner Türkamera.')],
    conclusion: L('Bram Vos was across town from 00:20 to 02:05.', 'Bram Vos 00:20’den 02:05’e kadar şehrin öbür ucundaydı.', 'Bram Vos war von 00:20 bis 02:05 am anderen Ende der Stadt.'),
    reveals: ['ev-kranz'],
    v2: { minutes: 180 },
  },
  {
    id: 'a-nyberg', evidenceId: 'ev-contract', discipline: 'records', name: L('Norrhavn Living (the deal file)', 'Norrhavn Living (anlaşma dosyası)', 'Norrhavn Living (die Akte zum Geschäft)'),
    lockedReason: L('Norrhavn’s lawyers will open their file only on a prosecutor’s request — and only once the motive is clear.', 'Norrhavn’ın avukatları dosyalarını yalnızca savcılık talebiyle açar — o da saik netleşince.', 'Norrhavns Anwälte öffnen ihre Akte nur auf Ersuchen der Staatsanwaltschaft – und erst, wenn das Motiv klar ist.'),
    result: [L('Norrhavn’s correspondence with Dahl, and a note its director made after Friday’s dinner.', 'Norrhavn’ın Dahl’la yazışmaları ve direktörünün cuma akşamki yemekten sonra aldığı bir not.', 'Norrhavns Schriftverkehr mit Dahl und eine Notiz, die der Geschäftsführer nach dem Essen am Freitag machte.')],
    conclusion: L('Dahl promised the buyer an empty Unit 4 — by Monday.', 'Dahl alıcıya boş bir 4 numara sözü vermiş — pazartesiye kadar.', 'Dahl hat dem Käufer eine leere Nr. 4 versprochen – bis Montag.'),
    reveals: ['ev-nyberg'],
    v2: { minutes: 180, locked: true },
  },
  {
    // a night-fork job only (n1-teo, the written option): the airport police take the doorman's statement
    id: 'a-teo', evidenceId: 'ev-taxibook', discipline: 'records', name: L('Doorman’s statement (airport police)', 'Kapı görevlisinin ifadesi (havalimanı polisi)', 'Aussage des Portiers (Flughafenpolizei)'),
    lockedReason: L('The doorman is on his way to the airport; only the night desk can reach him.', 'Kapı görevlisi havalimanı yolunda; ona yalnızca nöbetçi amir ulaşabilir.', 'Der Portier ist auf dem Weg zum Flughafen; nur die Wache erreicht ihn noch.'),
    result: [L('A statement taken at the gate before the 06:10 flight to Lisbon.', '06:10 Lizbon uçuşundan önce kapıda alınmış bir ifade.', 'Eine Aussage, aufgenommen am Gate vor dem Flug um 06:10 nach Lissabon.')],
    conclusion: L('Dahl left the club on foot at ten past one.', 'Dahl kulüpten biri on geçe yürüyerek çıkmış.', 'Dahl verließ den Club um zehn nach eins zu Fuß.'),
    reveals: ['ev-teo'],
    v2: { minutes: 240, locked: true, facts: ['f-teo-foot'] },
  },
  {
    // a night-fork job only (n2-salvage, the default): the fire service keeps the heater and sends it to the lab
    id: 'a-heater', evidenceId: 'ev-heater', discipline: 'trace', name: L('Space heater (element and fuse)', 'Isıtıcı (rezistans ve sigorta)', 'Radiator (Heizelement und Sicherung)'),
    lockedReason: L('The fire service keeps the heater until the scene is released.', 'İtfaiye, olay yeri serbest bırakılana kadar ısıtıcıyı elinde tutuyor.', 'Die Feuerwehr behält den Radiator, bis der Brandort freigegeben ist.'),
    result: [L('Element intact, no arcing, thermal fuse unblown; the oil inside never reached working temperature.', 'Rezistans sağlam, ark izi yok, termik sigorta atmamış; içindeki yağ hiç çalışma sıcaklığına çıkmamış.', 'Heizelement intakt, keine Lichtbogenspuren, Thermosicherung nicht ausgelöst; das Öl darin hat nie Betriebstemperatur erreicht.')],
    conclusion: L('This heater was never on.', 'Bu ısıtıcı hiç çalışmamış.', 'Dieser Radiator war nie an.'),
    v2: { minutes: 180, locked: true, facts: ['f-heater-cold'] },
  },
  {
    // wave 13: the judge's signature for a timeline filed too late for the Sunday-night call (n2-warrant). Four hours:
    // even the earliest Sunday filing (the recorder's log is back at 12:50 at best) is signed only on Monday
    id: 'a-warrant', evidenceId: 'ev-warrantreq', discipline: 'records', name: L('Search warrant (duty judge)', 'Arama kararı (nöbetçi hâkim)', 'Durchsuchungsbeschluss (Bereitschaftsrichter)'),
    lockedReason: L(
      'No judge signs a warrant for a landlord’s desk on a hunch. Put the night in order first.',
      'Nöbetçi hâkim bir ev sahibinin masasını sırf şüpheyle aratmaz. Önce geceyi sıraya koy.',
      'Kein Richter unterschreibt auf ein Bauchgefühl hin einen Beschluss für den Schreibtisch eines Vermieters. Bringen Sie zuerst die Nacht in eine Reihenfolge.',
    ),
    result: [L('Signed by the duty judge: the yard office (desk and lease files) and the house on Strandvej.', 'Nöbetçi hâkim imzaladı: avlu ofisi (masa ve kira dosyaları) ve Strandvej’deki ev.', 'Vom Bereitschaftsrichter unterschrieben: das Hofbüro (Schreibtisch und Mietakten) und das Haus am Strandvej.')],
    conclusion: L('Dahl’s desk, his files and his house are open to you.', 'Dahl’ın masası, dosyaları ve evi artık sana açık.', 'Dahls Schreibtisch, seine Akten und sein Haus stehen Ihnen offen.'),
    reveals: ['ev-warrant'],
    v2: {
      minutes: 240, locked: true,
      // wave 15: on Sunday, with the timeline filed, the judge signs overnight anyway (n2-warrant) — the job is not offered
      overnightReason: L('No need to send it: the duty judge signs tonight, and the prosecutor will call.', 'Göndermene gerek yok: nöbetçi hâkim bu gece imzalıyor, savcı seni arayacak.', 'Nicht nötig: Der Bereitschaftsrichter unterschreibt heute Nacht, und die Staatsanwaltschaft ruft an.'),
    },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-ruth', speakerId: 'p-ruth', lane: 'ruth', time: '01:36', truthful: true, text: L('Ruth Ekdal: the gate keypad beeped at 01:36; a man in a long coat crossed the yard at about a quarter to two.', 'Ruth Ekdal: kapının tuş takımı 01:36’da öttü; uzun paltolu bir adam ikiye çeyrek kala sularında avluyu geçti.', 'Ruth Ekdal: Das Tastenfeld am Tor piepte um 01:36 Uhr; gegen Viertel vor zwei ging ein Mann im langen Mantel über den Hof.') },
  { id: 's-agnes', speakerId: 'p-agnes', lane: 'agnes', time: '18:30', truthful: true, text: L('Agnes Vos: locked up at 18:30; the kiln was cold and empty, the heater unplugged in its corner.', 'Agnes Vos: 18:30’da kapattı; fırın soğuk ve boştu, ısıtıcı köşesinde, fişi çekiliydi.', 'Agnes Vos: hat um 18:30 Uhr abgeschlossen; der Ofen war kalt und leer, der Radiator ausgesteckt in seiner Ecke.') },

  { id: 's-selma-home', speakerId: 'selma', lane: 'selma', time: '18:30', truthful: false, text: L('Selma: left with Agnes at 18:30 and was home all night.', 'Selma: 18:30’da Agnes’le çıktı, bütün gece evdeydi.', 'Selma: ging um 18:30 Uhr mit Agnes und war die ganze Nacht zu Hause.') },
  { id: 's-selma-back', speakerId: 'selma', lane: 'selma', time: '21:15', truthful: true, text: L('Selma: came back at 21:15 to fire her own pots; left at 00:40.', 'Selma: kendi kaplarını pişirmek için 21:15’te döndü; 00:40’ta çıktı.', 'Selma: kam um 21:15 Uhr zurück, um eigene Stücke zu brennen; ging um 00:40 Uhr.') },
  { id: 's-selma-heater', speakerId: 'selma', lane: 'selma', time: '00:40', truthful: true, text: L('Selma: used the heater by the glaze bench, then unplugged it and put it back in its corner at 00:40.', 'Selma: ısıtıcıyı sır tezgâhının yanında kullandı, 00:40’ta fişini çekip köşesine koydu.', 'Selma: benutzte den Radiator am Glasurtisch, steckte ihn um 00:40 Uhr aus und stellte ihn in seine Ecke zurück.') },
  { id: 's-selma-nobram', speakerId: 'selma', lane: 'selma', truthful: false, text: L('Selma: saw nobody else that night.', 'Selma: o gece başka kimseyi görmedi.', 'Selma: sah in der Nacht sonst niemanden.') },
  { id: 's-selma-ladder', speakerId: 'selma', lane: 'selma', time: '15:00', truthful: true, text: L('Selma: on Friday Dahl spent fifteen minutes on a ladder at the smoke alarm and asked who works at weekends.', 'Selma: cuma günü Dahl on beş dakika merdivende, duman alarmının başında kaldı ve hafta sonu kimin çalıştığını sordu.', 'Selma: Am Freitag stand Dahl eine Viertelstunde auf der Leiter am Rauchmelder und fragte, wer am Wochenende arbeitet.') },

  { id: 's-bram-home', speakerId: 'bram', lane: 'bram', truthful: false, text: L('Bram: at home with his wife all evening.', 'Bram: bütün akşam karısıyla evdeydi.', 'Bram: den ganzen Abend mit seiner Frau zu Hause.') },
  { id: 's-bram-kiln', speakerId: 'bram', lane: 'bram', time: '23:18', truthful: false, text: L('Bram: came by at eleven only to check that the kiln was safe.', 'Bram: saat on bir gibi yalnızca fırın güvende mi diye bakmaya uğradı.', 'Bram: kam um elf nur vorbei, um nachzusehen, ob der Ofen sicher ist.') },
  { id: 's-bram-seconds', speakerId: 'bram', lane: 'bram', time: '23:18', truthful: true, text: L('Bram: took a crate of his mother’s seconds to sell to Kranz; at Kranz’s 00:20–02:05.', 'Bram: annesinin ıskarta işlerinden bir kasayı Kranz’a satmak için aldı; 00:20–02:05 arası Kranz’daydı.', 'Bram: holte eine Kiste Ausschuss seiner Mutter, um sie an Kranz zu verkaufen; von 00:20 bis 02:05 bei Kranz.') },
  { id: 's-bram-noselma', speakerId: 'bram', lane: 'bram', truthful: false, text: L('Bram: the studio was empty when he looked in.', 'Bram: uğradığında atölye bomboştu.', 'Bram: Als er reinsah, war die Werkstatt leer.') },
  { id: 's-bram-fine', speakerId: 'bram', lane: 'bram', truthful: false, text: L('Bram: his money is fine.', 'Bram: parası yerinde.', 'Bram: Mit seinem Geld ist alles in Ordnung.') },
  { id: 's-bram-nocall', speakerId: 'bram', lane: 'bram', truthful: false, text: L('Bram: has not spoken to the insurer since August.', 'Bram: ağustostan beri sigortacıyla konuşmadı.', 'Bram: hat seit August nicht mit der Versicherung gesprochen.') },
  { id: 's-bram-cover', speakerId: 'bram', lane: 'bram', truthful: true, text: L('Bram: raised the insurance in August at his mother’s request; rang the insurer that week to cover the drying room.', 'Bram: sigortayı ağustosta annesinin isteğiyle yükseltti; o hafta kurutma odası da kapsansın diye sigortacıyı aradı.', 'Bram: erhöhte die Versicherung im August auf Wunsch seiner Mutter; rief in dieser Woche an, damit der Trockenraum mitversichert wird.') },
  { id: 's-bram-fee', speakerId: 'bram', lane: 'bram', truthful: true, text: L('Bram: in September Dahl offered him a finder’s fee to get his mother out of the lease.', 'Bram: eylülde Dahl, annesini kiradan çıkarırsa ona bir aracılık payı teklif etti.', 'Bram: Im September bot Dahl ihm eine Vermittlungsprämie, wenn er seine Mutter aus dem Mietvertrag holt.') },

  { id: 's-oskar-taxi', speakerId: 'oskar', lane: 'oskar', time: '01:30', truthful: false, text: L('Dahl: took a taxi home from the Harbour Club at half past one.', 'Dahl: Harbour Club’dan saat bir buçukta taksiyle eve döndü.', 'Dahl: fuhr um halb zwei mit dem Taxi vom Harbour Club nach Hause.') },
  { id: 's-oskar-walked', speakerId: 'oskar', lane: 'oskar', truthful: false, text: L('Dahl: walked straight home along the harbour.', 'Dahl: liman boyunca doğruca eve yürüdü.', 'Dahl: ging am Hafen entlang direkt nach Hause.') },
  { id: 's-oskar-smoke', speakerId: 'oskar', lane: 'oskar', time: '01:40', truthful: false, text: L('Dahl: went into Unit 4 only after smelling smoke, and ran.', 'Dahl: 4 numaraya ancak duman kokusu alınca girdi ve kaçtı.', 'Dahl: ging erst in Nr. 4, als er Rauch roch, und rannte davon.') },
  { id: 's-oskar-notinside', speakerId: 'oskar', lane: 'oskar', truthful: false, text: L('Dahl: has not set foot in Unit 4 for months.', 'Dahl: aylardır 4 numaraya adım atmadı.', 'Dahl: hat Nr. 4 seit Monaten nicht betreten.') },
  { id: 's-oskar-beeped', speakerId: 'oskar', lane: 'oskar', time: '15:00', truthful: false, text: L('Dahl: tested the alarm on Friday and it beeped.', 'Dahl: cuma günü alarmı denedi, öttü.', 'Dahl: testete den Melder am Freitag, und er piepte.') },
  { id: 's-oskar-codes', speakerId: 'oskar', lane: 'oskar', truthful: false, text: L('Dahl: each tenant chooses their own gate code; he does not know them.', 'Dahl: her kiracı kendi kapı şifresini seçer; o bilmez.', 'Dahl: Jeder Mieter wählt seinen Torcode selbst; er kennt sie nicht.') },
  { id: 's-oskar-shed', speakerId: 'oskar', lane: 'oskar', truthful: false, text: L('Dahl: the shed is open to every tenant.', 'Dahl: kulübe bütün kiracılara açık.', 'Dahl: Der Schuppen steht jedem Mieter offen.') },
  { id: 's-oskar-heater', speakerId: 'oskar', lane: 'oskar', truthful: false, text: L('Dahl: Agnes ran that heater in the drying room every night.', 'Dahl: Agnes o ısıtıcıyı her gece kurutma odasında çalıştırırdı.', 'Dahl: Agnes ließ den Radiator jeden Abend im Trockenraum laufen.') },
  { id: 's-oskar-nodeal', speakerId: 'oskar', lane: 'oskar', truthful: false, text: L('Dahl: Fennick Yard is not for sale; there is no developer.', 'Dahl: Fennick Avlusu satılık değil; ortada bir müteahhit yok.', 'Dahl: Fennick Yard ist nicht zu verkaufen; es gibt keinen Investor.') },
  { id: 's-oskar-recorder', speakerId: 'oskar', lane: 'oskar', truthful: false, text: L('Dahl: the recorder stops by itself because its disk is full.', 'Dahl: kayıt cihazı diski dolduğu için kendiliğinden duruyor.', 'Dahl: Der Rekorder hält von selbst an, weil die Platte voll ist.') },
  { id: 's-oskar-confession', speakerId: 'oskar', lane: 'oskar', time: '01:40', truthful: true, text: L('Dahl: set the fire in Unit 4 to end Agnes Vos’s lease before the sale.', 'Dahl: satıştan önce Agnes Vos’un kira sözleşmesini bitirmek için 4 numarayı ateşe verdi.', 'Dahl: legte das Feuer in Nr. 4, um Agnes Vos’ Mietvertrag vor dem Verkauf zu beenden.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-oskar-taxi', statementId: 's-oskar-taxi', evidenceId: 'ev-taxibook', summary: L('Dahl says a taxi took him home at half past one. The club called no car for anyone after 00:40.', 'Dahl bir buçukta taksiyle eve döndüğünü söylüyor. Kulüp 00:40’tan sonra kimseye araç çağırmamış.', 'Dahl sagt, ein Taxi habe ihn um halb zwei nach Hause gebracht. Der Club hat nach 00:40 für niemanden einen Wagen gerufen.') },
  { id: 'c-oskar-inside', statementId: 's-oskar-notinside', evidenceId: 'ev-notice', summary: L('Dahl says he had not been in Unit 4 for months. His own notice puts him there on Friday afternoon.', 'Dahl aylardır 4 numaraya girmediğini söylüyor. Kendi duyurusu onu cuma öğleden sonra orada gösteriyor.', 'Dahl sagt, er sei seit Monaten nicht in Nr. 4 gewesen. Sein eigener Aushang bringt ihn am Freitagnachmittag dorthin.') },
  { id: 'c-oskar-deal', statementId: 's-oskar-nodeal', evidenceId: 'ev-contract', summary: L('Dahl says the yard is not for sale. He signed a €4.2 million sale in September.', 'Dahl avlunun satılık olmadığını söylüyor. Eylülde 4,2 milyon avroluk bir satış imzalamış.', 'Dahl sagt, der Hof sei nicht zu verkaufen. Im September hat er einen Verkauf über 4,2 Millionen Euro unterschrieben.') },
  { id: 'c-oskar-disk', statementId: 's-oskar-recorder', evidenceId: 'ev-dvrlog', summary: L('Dahl says the recorder stops when the disk is full. It was 38% full and paused from his own phone.', 'Dahl kayıt cihazının disk dolunca durduğunu söylüyor. Disk %38 doluydu ve cihaz onun telefonundan durdurulmuştu.', 'Dahl sagt, der Rekorder halte an, wenn die Platte voll ist. Sie war zu 38 % belegt, und angehalten wurde er von seinem eigenen Handy.') },
  { id: 'c-bram-home', statementId: 's-bram-home', evidenceId: 'ev-ostkai', summary: L('Bram says he was home all evening. His van is on the Ostkai camera at 23:16.', 'Bram bütün akşam evde olduğunu söylüyor. Minibüsü 23:16’da Ostkai kamerasında.', 'Bram sagt, er sei den ganzen Abend zu Hause gewesen. Sein Transporter ist um 23:16 auf der Kamera am Ostkai.') },
  { id: 'c-selma-home', statementId: 's-selma-home', evidenceId: 'ev-kilnpots', summary: L('Selma says she went home at 18:30. Her stamped pots were fired in the kiln that night.', 'Selma 18:30’da eve gittiğini söylüyor. O gece fırında onun damgalı kapları pişirilmiş.', 'Selma sagt, sie sei um 18:30 nach Hause gegangen. In dieser Nacht wurden ihre gestempelten Stücke im Ofen gebrannt.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-lease', text: L('To empty Unit 4 for the sale to Norrhavn', 'Norrhavn satışı için 4 numarayı boşaltmak', 'Nr. 4 für den Verkauf an Norrhavn leer bekommen') },
    { id: 'm-insurance', text: L('To collect the insurance on the exhibition', 'Sergi sigortasını almak', 'Die Versicherung auf die Ausstellung kassieren') },
    { id: 'm-grudge', text: L('A grudge against Agnes Vos', 'Agnes Vos’a duyulan kin', 'Groll gegen Agnes Vos') },
  ],
  methods: [
    { id: 'x-oil', text: L('Lamp oil poured under the racks, the heater dragged there as a decoy', 'Rafların altına gaz yağı döküldü, ısıtıcı şaşırtmaca olsun diye oraya çekildi', 'Lampenöl unter die Regale gegossen, der Radiator als Täuschung danebengezogen') },
    { id: 'x-kiln', text: L('Left the kiln to overheat', 'Fırının aşırı ısınmasına göz yumdu', 'Den Ofen überhitzen lassen') },
    { id: 'x-heater', text: L('Left the heater running by the racks', 'Isıtıcıyı rafların yanında çalışır bıraktı', 'Den Radiator an den Regalen laufen lassen') },
  ],
  windows: [
    { id: 'w-0136', text: L('01:36 – 01:44', '01:36 – 01:44', '01:36 – 01:44') },
    { id: 'w-0040', text: L('Before 00:40', '00:40’tan önce', 'Vor 00:40') },
    { id: 'w-2318', text: L('23:18 – 23:51', '23:18 – 23:51', '23:18 – 23:51') },
  ],
  correctWindowId: 'w-0136',
  decisiveEvidence: ['ev-gatelog', 'ev-notice', 'ev-battery', 'ev-cap', 'ev-contract', 'ev-dvrlog'],
  clearing: { bram: ['ev-kranz', 'ev-ostkai'], selma: ['ev-ostkai'], oskar: [] },
  keyContradictions: ['c-oskar-taxi', 'c-oskar-inside', 'c-oskar-deal'],
  weights: { culprit: 30, motive: 15, method: 10, window: 10, evidence: 20, contradictions: 5, alternatives: 10 },
};

export const hints: CaseDefinition['hints'] = [
  {
    id: 'fy-h1', until: { evidence: ['ev-burnpattern'] },
    text: L('Start where the crew stopped looking: the drying racks. Fire climbs — find the point it climbed from.', 'Ekibin bakmayı bıraktığı yerden başla: kurutma rafları. Ateş yukarı tırmanır; nereden tırmanmaya başladığını bul.', 'Fangen Sie dort an, wo die Feuerwehr aufgehört hat zu suchen: an den Trockenregalen. Feuer steigt – finden Sie den Punkt, von dem es aufstieg.'),
  },
  {
    id: 'fy-h2', requires: { deductions: ['d-origin'] }, until: { evidence: ['ev-gatelog'] },
    text: L('Somebody came in. The gate keeps a list.', 'Biri içeri girdi. Kapı bir liste tutar.', 'Jemand ist hereingekommen. Das Tor führt Buch.'),
  },
  {
    id: 'fy-h3', requires: { evidence: ['ev-gatelog'] }, until: { deductions: ['d-oil'] },
    text: L('Switch to the UV lamp between the back door and the racks. Then look in the gutter outside.', 'Arka kapıyla raflar arasında UV lambasını yak. Sonra dışarıdaki oluğa bak.', 'Nehmen Sie zwischen Hintertür und Regalen die UV-Lampe. Dann sehen Sie in die Rinne draußen.'),
  },
  {
    id: 'fy-h4', requires: { facts: ['f-sa-pots'] }, until: { deductions: ['d-selma'] },
    text: L('Agnes left the kiln cold and empty. Who loaded it — and whose stamp is S.A.?', 'Agnes fırını soğuk ve boş bırakmıştı. Onu kim doldurdu? S.A. kimin damgası?', 'Agnes hat den Ofen kalt und leer verlassen. Wer hat ihn beladen – und wessen Stempel ist S.A.?'),
  },
  {
    id: 'fy-h5', requires: { deductions: ['d-gate'] }, until: { deductions: ['d-timeline'] },
    text: L('The landlord says a taxi took him home. The Harbour Club keeps a cloakroom book and a taxi book.', 'Ev sahibi eve taksiyle döndüğünü söylüyor. Harbour Club’ın bir vestiyer defteri, bir de taksi defteri var.', 'Der Vermieter sagt, ein Taxi habe ihn nach Hause gebracht. Der Harbour Club führt ein Garderobenbuch und ein Taxibuch.'),
  },
  {
    // wave 13: the motive is Monday's paperwork now
    id: 'fy-h7', requires: { deductions: ['d-timeline'] }, until: { deductions: ['d-motive'] },
    text: L(
      'The warrant opens his desk and his lease files. Read them before he leaves for the insurer at eleven.',
      'Arama kararı masasını ve kira dosyalarını açıyor. Dahl saat on birde sigortacıya gidiyor; ondan önce oku.',
      'Der Beschluss öffnet seinen Schreibtisch und seine Mietakten. Lesen Sie sie, bevor er um elf zur Versicherung geht.',
    ),
  },
  {
    id: 'fy-h6',
    text: L('Every story about that night can be checked against the gate, the camera or the club.', 'O gece hakkında anlatılan her hikâye kapıyla, kamerayla ya da kulüple sınanabilir.', 'Jede Geschichte über diese Nacht lässt sich am Tor, an der Kamera oder am Club prüfen.'),
  },
];
