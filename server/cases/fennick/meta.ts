// SERVER-ONLY. Case 002 — "Ash and Glaze" / "Kül ve Sır": meta, briefing, truth, people.
// An arson, not a killing: nobody is hurt. All people, places and companies are fictional.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const FENNICK_ID = 'fennick-yard';

export const meta: CaseDefinition['meta'] = {
  title: L('Ash and Glaze', 'Kül ve Sır', 'Asche und Glasur'),
  caseNumber: 'HCID 41-1004',
  category: L('Arson · property', 'Kundaklama · mülk', 'Brandstiftung · Sachschaden'),
  difficulty: 'intermediate',
  durationMinutes: [50, 80],
  tagline: L(
    'Forty pieces were drying for the biggest show of Agnes Vos’s life. By two in the morning they were ash.',
    'Agnes Vos’un hayatının sergisi için kırk parça kuruyordu. Gece ikide hepsi küldü.',
    'Vierzig Stücke trockneten für die größte Ausstellung im Leben von Agnes Vos. Um zwei Uhr nachts waren sie Asche.',
  ),
  synopsis: L(
    'A fire guts the drying room of Agnes Vos’s pottery in Fennick Yard. The crew blames the kiln that was still hot when they arrived; ' +
      'their own investigator will not sign it. Nobody was hurt — but eleven months of work are gone, and three people had a reason to be at the yard that night.',
    'Fennick Avlusu’nda, Agnes Vos’un çömlek atölyesindeki kurutma odası yanıp kül oldu. İtfaiye ekibi, vardıklarında hâlâ sıcak olan fırını suçluyor; ' +
      'kendi yangın uzmanı ise raporu imzalamıyor. Yaralanan yok — ama on bir aylık emek gitti ve o gece avluda olmak için üç kişinin sebebi vardı.',
    'Ein Feuer zerstört den Trockenraum von Agnes Vos’ Töpferei in Fennick Yard. Die Feuerwehr gibt dem Brennofen die Schuld, der bei ihrer Ankunft noch heiß war; ihr eigener Brandermittler unterschreibt das nicht. Verletzt wurde niemand – aber elf Monate Arbeit sind verloren, und drei Menschen hatten in dieser Nacht einen Grund, im Hof zu sein.',
  ),
  // PLAN_V2 §4: the first case and the tutorial are free; new cases come with Detective Plus
  tier: 'plus',
  contentStatus: 'final',
  // verdict and debrief wording: someone set a fire; nobody was killed
  crime: 'arson',
  setting: L(
    'Hallstedt, old harbour. Fennick Yard: six workshops round a cobbled yard.',
    'Hallstedt, eski liman. Fennick Avlusu: arnavutkaldırımlı bir avlunun çevresinde altı atölye.',
    'Hallstedt, alter Hafen. Fennick Yard: sechs Werkstätten um einen gepflasterten Hof.',
  ),
};

export const briefing: CaseDefinition['briefing'] = {
  issuedBy: L('Hallstedt Criminal Investigation Department — Serious Crime Desk', 'Hallstedt Emniyet Müdürlüğü — Ağır Suçlar Büro Amirliği', 'Kriminalpolizei Hallstedt — Dezernat für schwere Kriminalität'),
  date: L('Saturday 4 October', '4 Ekim Cumartesi', 'Samstag, 4. Oktober'),
  location: L('Vos Ceramics, Unit 4, Fennick Yard, Hallstedt (old harbour)', 'Vos Seramik, 4 numara, Fennick Avlusu, Hallstedt (eski liman)', 'Vos Ceramics, Nr. 4, Fennick Yard, Hallstedt (alter Hafen)'),
  victim: {
    personId: 'p-agnes',
    summary: L(
      'Agnes Vos, 66. Potter, owner of Vos Ceramics since 1991. Her exhibition “Tide Lines” opens at the Hallstedt Kunsthalle on 18 October; forty of its pieces were on the drying racks.',
      'Agnes Vos, 66 yaşında. Seramikçi; 1991’den beri Vos Seramik’in sahibi. “Gelgit Çizgileri” sergisi 18 Ekim’de Hallstedt Kunsthalle’de açılacak; sergideki parçalardan kırkı kurutma raflarındaydı.',
      'Agnes Vos, 66. Töpferin, seit 1991 Inhaberin von Vos Ceramics. Ihre Ausstellung „Gezeitenlinien“ wird am 18. Oktober in der Kunsthalle Hallstedt eröffnet; vierzig der Stücke standen auf den Trockenregalen.',
    ),
  },
  incidentReport: [
    L(
      'At 01:58 on Saturday 4 October, Ruth Ekdal, the night baker at Unit 1, called the fire service: smoke and flame at the back of Unit 4. The first crew arrived at 02:07 and had the fire out by 02:40.',
      '4 Ekim Cumartesi saat 01:58’de, 1 numaradaki ekmek fırınının gece ustası Ruth Ekdal itfaiyeyi aradı: 4 numaranın arkasında duman ve alev. İlk ekip 02:07’de geldi, yangını 02:40’ta söndürdü.',
      'Am Samstag, dem 4. Oktober, um 01:58 Uhr alarmierte Ruth Ekdal, Nachtbäckerin in Nr. 1, die Feuerwehr: Rauch und Flammen an der Rückseite von Nr. 4. Der erste Löschzug traf um 02:07 Uhr ein, um 02:40 Uhr war das Feuer aus.',
    ),
    L(
      'The drying room and the glaze room are burnt out. Nobody was inside and nobody was hurt. The studio’s smoke alarm, which reports to a monitoring company, never went off.',
      'Kurutma odasıyla sır odası tamamen yandı. İçeride kimse yoktu, yaralanan olmadı. Atölyenin bir izleme şirketine bağlı duman alarmı hiç ötmedi.',
      'Trockenraum und Glasurraum sind ausgebrannt. Es war niemand im Raum, niemand wurde verletzt. Der Rauchmelder der Werkstatt, auf eine Überwachungsfirma aufgeschaltet, hat nie ausgelöst.',
    ),
    L('The crew’s first note reads: probable kiln fault.', 'İtfaiye ekibinin ilk notunda “muhtemelen fırın arızası” yazıyor.', 'Die erste Notiz der Feuerwehr lautet: vermutlich Defekt am Brennofen.'),
  ],
  preliminaryFindings: [
    L(
      'Fire investigator Ingvar Holm will not confirm the kiln theory until the burn pattern has been read in daylight. He has asked for detectives.',
      'Yangın inceleme uzmanı Ingvar Holm, yanık izleri gün ışığında okunmadan fırın teorisini onaylamıyor. Emniyetten ekip istedi.',
      'Brandermittler Ingvar Holm bestätigt die Ofen-These erst, wenn er das Brandbild bei Tageslicht gelesen hat. Er hat die Kripo angefordert.',
    ),
    L(
      'Fennick Yard is a ring of six workshops round a cobbled yard. Its only gate opens with a keypad, one code per unit. The lane outside passes the municipal camera at the Ostkai junction.',
      'Fennick Avlusu, arnavutkaldırımlı bir avlunun çevresine dizilmiş altı atölye. Tek kapısı tuş takımıyla açılıyor; her birimin ayrı bir şifresi var. Dışarıdaki sokak Ostkai kavşağındaki belediye kamerasının önünden geçiyor.',
      'Fennick Yard ist ein Ring aus sechs Werkstätten um einen gepflasterten Hof. Das einzige Tor öffnet über ein Tastenfeld, ein Code pro Einheit. Die Gasse davor führt an der städtischen Kamera an der Kreuzung Ostkai vorbei.',
    ),
    L(
      'The insurer’s salvage crew is booked to clear Unit 4 at four on Monday afternoon. After that, what is left of the room is gone.',
      'Sigortacının enkaz ekibi pazartesi öğleden sonra saat dörtte 4 numarayı boşaltmak üzere çağrılmış. Ondan sonra odadan geriye bir şey kalmayacak.',
      'Der Räumtrupp der Versicherung soll Nr. 4 am Montag um vier Uhr nachmittags ausräumen. Danach ist von dem Raum nichts mehr übrig.',
    ),
    L('Statements were taken overnight from the night baker and from Agnes Vos. They are attached.', 'Gece boyunca fırıncıdan ve Agnes Vos’tan ifade alındı. Ekte.', 'Die Aussagen der Nachtbäckerin und von Agnes Vos wurden in der Nacht aufgenommen. Sie liegen bei.'),
  ],
  knownWitnesses: ['p-ruth', 'p-holm'],
  objectives: [
    L('Find out how the fire started.', 'Yangının nasıl başladığını bul.', 'Klären Sie, wie das Feuer entstanden ist.'),
    L('If someone set it: who, how, and why.', 'Biri çıkardıysa: kim, nasıl ve neden?', 'Wenn es jemand gelegt hat: wer, wie und warum.'),
    L('Prove it before Monday afternoon, when the room is cleared and the insurer pays.', 'Pazartesi öğleden sonra oda boşaltılıp sigorta ödenmeden önce kanıtla.', 'Beweisen Sie es bis Montagnachmittag, bevor der Raum geräumt wird und die Versicherung zahlt.'),
  ],
  startingEvidence: ['ev-ruth', 'ev-agnes', 'ev-firereport', 'ev-camreq'],
  startingStatements: ['s-ruth', 's-agnes'],
  startingFacts: ['f-call-0158'],
};

export const truth: CaseDefinition['truth'] = {
  killerId: 'oskar',
  motiveId: 'm-lease',
  methodId: 'x-oil',
  weaponEvidenceId: 'ev-cap',
  // for an arson: the window in which the fire was set
  timeOfDeath: { from: '01:36', to: '01:52', actual: '01:40' },
  events: [
    { time: 'Apr', description: 'Oskar Dahl offers Agnes Vos €40,000 to give up her lease on Unit 4 (nine years left). She laughs at him.', actors: ['oskar', 'p-agnes'] },
    { time: '01 Sep', description: 'Dahl resets every tenant’s gate code and keeps a copy of the list in his desk.', actors: ['oskar'] },
    { time: '12 Sep', description: 'Dahl signs a conditional sale of Fennick Yard to Norrhavn Living: €4.2M, only with vacant possession of every unit by 31 December. His bridging loan of €1.9M falls due the same day.', actors: ['oskar'] },
    { time: 'Sep', description: 'Dahl offers Bram Vos a €15,000 "finder’s fee" if he can get his mother to sign away the lease. Bram never asks her.', actors: ['oskar', 'bram'] },
    { time: '3 Oct 15:00', description: 'Dahl’s "annual safety inspection": he takes the battery out of Unit 4’s smoke alarm, puts it in his shed, and asks Selma whether anyone works at weekends.', actors: ['oskar', 'selma'] },
    { time: '18:30', description: 'Agnes and Selma lock up. The kiln is cold and empty; the old heater is unplugged in the sink corner.', actors: ['p-agnes', 'selma'] },
    { time: '19:30', description: 'Dahl at the Shipowners’ autumn dinner at the Harbour Club, seated beside Karl Nyberg of Norrhavn. He tells Nyberg that Unit 4 "won’t be a problem by Monday".', actors: ['oskar', 'p-nyberg'] },
    { time: '21:15', description: 'Selma lets herself in with the Unit 4 code, fires six pots for the Nordic Young Ceramics prize in Agnes’s kiln (programme ends 00:55) and dries them with the old heater by the glaze bench.', actors: ['selma'] },
    { time: '23:18', description: 'Bram drives in (van on camera 23:16) and takes a crate of his mother’s seconds to sell. He sees Selma; they agree to say nothing. He drives out at 23:51 and is at Kranz’s back table 00:20–02:05.', actors: ['bram', 'selma'] },
    { time: '00:40', description: 'Selma unplugs the heater, puts it back in its corner and leaves pushing her bicycle (camera 00:44).', actors: ['selma'] },
    { time: '00:50', description: 'Ruth Ekdal opens the bakery at Unit 1.', actors: ['p-ruth'] },
    { time: '01:00', description: 'Dahl pauses the yard recorder from his phone. 01:02 closes his tab; 01:08 takes his coat; 01:10 refuses a car and walks off towards the harbour.', actors: ['oskar'] },
    { time: '01:36', description: 'Dahl opens the gate with the Unit 4 code (camera 01:31 on foot), takes a bottle of lamp oil from his shed and opens Unit 4’s back door with his master key. The kiln is still ticking and Selma’s prize form lies on the bench: he expects the kiln to be blamed.', actors: ['oskar'] },
    { time: '01:40', description: 'The bottle’s cap is cracked: it has dripped oil from the shed shelf across the yard and the studio floor without his noticing. He drags the heater to the racks, plugs it in and sets it to high (the wall switch is off; he does not notice), empties the oil into the straw under the racks and lights it with a Harbour Club match. Cap and matchbook drop into the gutter as he leaves.', actors: ['oskar'] },
    { time: '01:44', description: 'Dahl leaves by the gate; Ruth sees a man in a long coat cross the yard. Camera 01:49 walking fast towards Strandvej.', actors: ['oskar', 'p-ruth'] },
    { time: '01:58', description: 'Ruth calls the fire service. 02:31 Dahl resumes the recorder from his phone.', actors: ['p-ruth', 'oskar'] },
    { time: 'Sat 07:55', description: 'Dahl books the insurer’s salvage crew to clear Unit 4 on Monday at 16:00. On Saturday night he burns his shoes in the garden incinerator.', actors: ['oskar'] },
  ],
  // W31-D: the debrief's reconstruction, beat by beat (the same story as the narrative below)
  beats: [
    {
      time: L('September', 'Eylül', 'September'), place: 'loc-office', who: ['oskar', 'p-agnes'],
      text: L(
        'Dahl signs Fennick Yard away to Norrhavn: €4.2 million, if every unit is empty by 31 December. Agnes has nine years left on her lease. She laughed at his €40,000.',
        'Dahl, Fennick Avlusu için Norrhavn’la anlaşıyor: bütün birimler 31 Aralık’a kadar boşalırsa 4,2 milyon avro. Agnes’in sözleşmesinin bitmesine dokuz yıl var. Dahl’ın 40.000 avroluk teklifine gülüp geçmişti.',
        'Dahl verkauft Fennick Yard an Norrhavn: 4,2 Millionen Euro, wenn bis zum 31. Dezember jede Einheit leer steht. Agnes’ Mietvertrag läuft noch neun Jahre. Über seine 40.000 Euro hat sie gelacht.',
      ),
      clues: [
        { label: L('€4.2 million, only if every unit is empty', '4,2 milyon, ancak bütün birimler boşsa', '4,2 Millionen, nur wenn alles leer steht'), ids: ['f-norrhavn', 'ev-contract'] },
        { label: L('The €40,000 Agnes laughed at', 'Agnes’in gülüp geçtiği 40.000 avro', 'Die 40.000, über die Agnes lachte'), ids: ['f-oskar-offer'] },
      ],
    },
    {
      time: L('Friday 15:00', 'Cuma 15:00', 'Freitag, 15:00'), place: 'loc-studio', who: ['oskar', 'selma'],
      text: L(
        'His “annual safety inspection”: fifteen minutes on a ladder at the smoke alarm, and the battery goes into his shed. Does anyone work here at weekends? Nobody, Selma tells him.',
        '“Yıllık güvenlik denetimi”: duman alarmının önünde merdivende on beş dakika; pil de Dahl’ın kulübesine gidiyor. Hafta sonu burada çalışan var mı? Kimse yok, diyor Selma.',
        'Seine „jährliche Sicherheitsbegehung“: eine Viertelstunde auf der Leiter am Rauchmelder, und die Batterie wandert in seinen Schuppen. Arbeitet hier am Wochenende jemand? Niemand, sagt Selma.',
      ),
      clues: [
        { label: L('Inspection notice: Friday, 15:00–16:00', 'Denetim duyurusu: cuma, 15:00–16:00', 'Aushang: Begehung Freitag, 15:00–16:00'), ids: ['f-inspection', 'ev-notice'] },
        { label: L('Agnes’s battery in Dahl’s shed', 'Agnes’in pili Dahl’ın kulübesinde', 'Agnes’ Batterie in Dahls Schuppen'), ids: ['f-battery-found', 'ev-battery'] },
        { label: L('His prints on the alarm cover', 'Alarm kapağında onun izleri', 'Seine Abdrücke am Deckel des Melders'), ids: ['f-prints-oskar', 'f-selma-ladder'] },
      ],
    },
    {
      time: L('Friday 21:15', 'Cuma 21:15', 'Freitag, 21:15'), place: 'loc-studio', who: ['selma'],
      text: L(
        'Selma lets herself back in with the Unit 4 code. She fires six pots for a prize in Agnes’s kiln and dries them with the banned heater. At 00:40 it goes back in its corner.',
        'Selma 4 numaranın şifresiyle yeniden içeri giriyor. Bir yarışma için altı parçasını Agnes’in fırınında pişiriyor, yasaklı ısıtıcıyla kurutuyor. 00:40’ta ısıtıcı köşesine geri dönüyor.',
        'Selma lässt sich mit dem Code von Nr. 4 wieder herein. Sie brennt sechs Stücke für einen Preis in Agnes’ Ofen und trocknet sie mit dem verbotenen Radiator. Um 00:40 Uhr steht er wieder in seiner Ecke.',
      ),
      clues: [
        { label: L('The Unit 4 code at 21:15', '21:15’te 4 numaranın şifresi', 'Der Code von Nr. 4 um 21:15'), ids: ['f-gate-2115', 'ev-gatelog'] },
        { label: L('Six pots stamped S.A. in the kiln', 'Fırında S.A. damgalı altı parça', 'Sechs Stücke mit Stempel S.A. im Ofen'), ids: ['f-sa-pots', 'ev-kilnpots', 'f-selma-kiln'] },
        { label: L('The heater’s four clean feet by the sink', 'Lavabonun yanında ısıtıcının dört temiz ayak izi', 'Vier saubere Abdrücke des Radiators an der Spüle'), ids: ['f-heater-home', 'f-heater-corner'] },
      ],
    },
    {
      time: L('Friday 23:18', 'Cuma 23:18', 'Freitag, 23:18'), place: 'loc-yard', who: ['bram', 'selma'],
      text: L(
        'Bram drives in for a crate of his mother’s seconds, to sell for cash. He sees Selma at the kiln; they agree to say nothing. At 23:51 he is gone, to Kranz’s back door.',
        'Bram, annesinin ıskarta işlerinden bir kasayı nakde çevirmek için minibüsle giriyor. Selma’yı fırının başında görüyor; ikisi de susmaya karar veriyor. 23:51’de çıkıp Kranz’ın arka kapısına gidiyor.',
        'Bram fährt herein und holt eine Kiste Ausschuss seiner Mutter, um sie bar zu verkaufen. Er sieht Selma am Ofen; sie vereinbaren zu schweigen. Um 23:51 Uhr ist er weg, zu Kranz’ Hintertür.',
      ),
      clues: [
        { label: L('The Vos van in at 23:16, out at 23:53', 'Vos minibüsü 23:16’da giriyor, 23:53’te çıkıyor', 'Der Vos-Transporter: rein 23:16, raus 23:53'), ids: ['f-van-in', 'f-van-out', 'f-gate-2318', 'f-gate-2351'] },
        { label: L('Kranz: Bram at his door 00:20 to 02:05', 'Kranz: Bram 00:20’den 02:05’e kapısında', 'Kranz: Bram von 00:20 bis 02:05 an seiner Tür'), ids: ['f-kranz', 'ev-kranz', 'f-crate-23'] },
      ],
    },
    {
      time: L('Saturday 01:00', 'Cumartesi 01:00', 'Samstag, 01:00'), place: 'loc-club', who: ['oskar', 'p-teo'],
      text: L(
        'At the Harbour Club Dahl pauses the yard’s recorder from his phone. He closes his tab at 01:02, takes his coat at 01:08, waves away a car and walks towards the harbour.',
        'Dahl, Harbour Club’da telefonundan avlunun kayıt cihazını durduruyor. 01:02’de hesabını kapatıyor, 01:08’de paltosunu alıyor, arabayı geri çevirip limana doğru yürüyor.',
        'Im Harbour Club hält Dahl per Handy den Rekorder im Hof an. Um 01:02 Uhr zahlt er, um 01:08 Uhr holt er seinen Mantel, winkt einen Wagen ab und geht zu Fuß Richtung Hafen.',
      ),
      clues: [
        { label: L('Recording paused by ‘odahl’ at 01:00', 'Kayıt 01:00’de ‘odahl’ tarafından durduruldu', 'Aufnahme um 01:00 von ‚odahl‘ angehalten'), ids: ['f-dvr-paused', 'ev-dvrlog'] },
        { label: L('Coat out at 01:08, no car called', '01:08’de palto çıkışı, çağrılan araç yok', 'Mantel um 01:08 abgeholt, kein Wagen gerufen'), ids: ['f-coat-0108', 'ev-cloakbook', 'f-no-taxi', 'ev-taxibook', 'f-teo-foot', 'ev-teo'] },
      ],
    },
    {
      time: L('Saturday 01:36', 'Cumartesi 01:36', 'Samstag, 01:36'), place: 'loc-yard', who: ['oskar'],
      text: L(
        'The gate opens on the Unit 4 code he set himself. He takes a bottle of lamp oil from his own shed and lets himself in with his master key. The kiln is still ticking.',
        'Kapı, Dahl’ın kendi belirlediği 4 numara şifresiyle açılıyor. Kendi kulübesinden bir şişe gaz yağı alıp ana anahtarıyla içeri giriyor. Fırın hâlâ tıkırdıyor.',
        'Das Tor öffnet mit dem Code von Nr. 4, den er selbst vergeben hat. Er holt eine Flasche Lampenöl aus seinem eigenen Schuppen und schließt mit seinem Generalschlüssel auf. Der Ofen tickt noch.',
      ),
      clues: [
        { label: L('The Unit 4 code again at 01:36', '01:36’da yine 4 numaranın şifresi', 'Wieder der Code von Nr. 4, um 01:36'), ids: ['f-gate-0136', 'f-buzz-0136', 'ev-gatelog'] },
        { label: L('Every gate code, in Dahl’s desk', 'Bütün kapı şifreleri Dahl’ın masasında', 'Alle Torcodes in Dahls Schreibtisch'), ids: ['f-codes-list', 'ev-codelist', 'f-oskar-codes'] },
        { label: L('One bottle gone from his shed', 'Kulübesinden bir şişe eksik', 'Eine Flasche fehlt in seinem Schuppen'), ids: ['f-shed-gap', 'f-shed-landlord'] },
      ],
    },
    {
      time: L('Saturday 01:40', 'Cumartesi 01:40', 'Samstag, 01:40'), place: 'loc-studio', who: ['oskar'],
      text: L(
        'He drags the heater to the racks and turns it to high; the wall switch is off. He empties the bottle into the straw and strikes a Harbour Club match. The cap is cracked.',
        'Isıtıcıyı raflara kadar sürükleyip en yükseğe getiriyor; duvardaki anahtar kapalı. Şişeyi samanın üstüne boşaltıp Harbour Club’ın kibritlerinden birini çakıyor. Şişenin kapağı çatlak.',
        'Er zieht den Radiator an die Regale und dreht ihn auf volle Stufe; der Wandschalter ist aus. Er leert die Flasche ins Stroh und reißt ein Streichholz aus dem Harbour Club an. Der Verschluss ist gesprungen.',
      ),
      clues: [
        { label: L('The socket off: the heater never ran', 'Priz kapalı: ısıtıcı hiç çalışmadı', 'Steckdose aus: Der Radiator lief nie'), ids: ['f-socket-off', 'f-heater-cold', 'ev-heater'] },
        { label: L('A cracked lamp-oil cap in the gutter', 'Olukta çatlak bir gaz yağı kapağı', 'Ein gesprungener Ölverschluss in der Rinne'), ids: ['f-cap', 'ev-cap'] },
        { label: L('Drips of oil from his shed to the racks', 'Kulübesinden raflara damla damla yağ', 'Öltropfen vom Schuppen bis zu den Regalen'), ids: ['f-shed-drips', 'f-uv-trail', 'f-lampoil'] },
      ],
    },
    {
      time: L('Saturday 01:44', 'Cumartesi 01:44', 'Samstag, 01:44'), place: 'loc-yard', who: ['oskar', 'p-ruth'],
      text: L(
        'Ruth sees a man in a long coat cross the yard. At 07:55 Dahl books the salvage crew to clear Unit 4. On Saturday night he burns his shoes in the garden.',
        'Ruth uzun paltolu bir adamın avluyu geçtiğini görüyor. Dahl 07:55’te 4 numarayı boşaltması için enkaz ekibini çağırıyor. Cumartesi gecesi de ayakkabılarını bahçede yakıyor.',
        'Ruth sieht einen Mann im langen Mantel über den Hof gehen. Um 07:55 Uhr bestellt Dahl den Räumtrupp für Nr. 4. Am Samstagabend verbrennt er seine Schuhe im Garten.',
      ),
      clues: [
        { label: L('A long dark coat, oil on its cuff', 'Uzun koyu bir palto, kolunda yağ', 'Ein langer dunkler Mantel, Öl am Ärmel'), ids: ['f-coat-oil', 'ev-coat', 'f-walker-0131', 'f-walker-0149'] },
        { label: L('Salvage booked by Dahl at 07:55', 'Enkaz ekibini 07:55’te Dahl çağırdı', 'Räumung um 07:55 von Dahl bestellt'), ids: ['f-salvage-oskar', 'ev-salvage'] },
        { label: L('A nailed heel in the incinerator', 'Yakma sobasında çivili bir ökçe', 'Ein genagelter Absatz in der Verbrennungstonne'), ids: ['f-ash-sole', 'ev-ashes', 'f-shoe-gap'] },
      ],
    },
    {
      time: L('Since September', 'Eylülden beri', 'Seit September'), place: 'loc-office', who: ['oskar'], motive: true,
      text: L(
        'Why: Dahl owes €1.9 million on the yard, due 31 December. Norrhavn pays only if Unit 4 is empty, and Agnes’s lease had one way out: clause 14.2, fire.',
        'Neden: Dahl’ın avlu yüzünden 1,9 milyon avro borcu var, son ödeme 31 Aralık. Norrhavn ancak 4 numara boşalırsa ödüyor; Agnes’in sözleşmesinin de tek çıkış kapısı var: 14.2. madde, yangın.',
        'Warum: Dahl schuldet auf den Hof 1,9 Millionen Euro, fällig am 31. Dezember. Norrhavn zahlt nur, wenn Nr. 4 leer ist, und Agnes’ Mietvertrag hatte einen einzigen Ausweg: Klausel 14.2, Feuer.',
      ),
      clues: [
        { label: L('A €1.9 million loan, due 31 December', '31 Aralık’ta ödenecek 1,9 milyonluk kredi', '1,9 Millionen Kredit, fällig am 31. Dezember'), ids: ['f-bridging', 'ev-loan'] },
        { label: L('“14.2”, underlined twice in pencil', 'Kurşun kalemle iki kez çizilmiş “14.2”', '„14.2“, zweimal mit Bleistift unterstrichen'), ids: ['f-margin', 'f-clause14', 'ev-lease'] },
        { label: L('“Won’t be a problem by Monday”', '“Pazartesiye sorun olmaktan çıkacak”', '„Bis Montag kein Problem mehr“'), ids: ['f-nyberg-monday', 'ev-nyberg'] },
      ],
    },
  ],
  narrative: [
    L(
      'Oskar Dahl had owned Fennick Yard for twenty-two years and had been borrowing against it for ten. In September he signed a conditional sale to Norrhavn Living: €4.2 million, if every unit stood empty by 31 December. Five tenants would go quietly. Agnes Vos had nine years left on her lease and had laughed at his offer to buy her out.',
      'Oskar Dahl yirmi iki yıldır Fennick Avlusu’nun sahibiydi; on yıldır da onu teminat göstererek borçlanıyordu. Eylülde Norrhavn Living’le şartlı bir satış sözleşmesi imzaladı: bütün birimler 31 Aralık’a kadar boşalırsa 4,2 milyon avro. Beş kiracı sessizce giderdi. Agnes Vos’un sözleşmesinin bitmesine dokuz yıl vardı; kirayı bırakması için yaptığı teklife de gülüp geçmişti.',
      'Oskar Dahl besaß Fennick Yard seit zweiundzwanzig Jahren und lieh seit zehn Jahren Geld darauf. Im September unterschrieb er einen bedingten Verkauf an Norrhavn Living: 4,2 Millionen Euro, wenn bis zum 31. Dezember jede Einheit leer stand. Fünf Mieter würden still gehen. Agnes Vos hatte noch neun Jahre Vertrag und über sein Abfindungsangebot gelacht.',
    ),
    L(
      'Her lease had one way out: clause 14.2, if the premises were made unfit for use by fire. On Friday afternoon Dahl held his “annual safety inspection”, took the battery out of her smoke alarm and asked her assistant whether anyone worked at weekends. Nobody does, Selma told him.',
      'Sözleşmenin tek bir çıkış kapısı vardı: mülk yangın yüzünden kullanılamaz hâle gelirse, 14.2. madde. Cuma öğleden sonra Dahl “yıllık güvenlik denetimi”ni yaptı, duman alarmının pilini çıkardı ve Agnes’in asistanına hafta sonları çalışan olup olmadığını sordu. Kimse çalışmaz, dedi Selma.',
      'Ihr Vertrag hatte einen Ausweg: Klausel 14.2, falls die Räume durch Feuer unbenutzbar würden. Am Freitagnachmittag hielt Dahl seine „jährliche Sicherheitsbegehung“ ab, nahm die Batterie aus ihrem Rauchmelder und fragte ihre Assistentin, ob am Wochenende jemand arbeite. Niemand, sagte Selma.',
    ),
    L(
      'But that night Selma came back at 21:15 to fire six pots for a prize in Agnes’s kiln, drying them with the old heater. Bram Vos came at 23:18 for a crate of his mother’s rejects to sell for cash; he saw Selma, and they agreed to say nothing. Bram drove off at 23:51. Selma put the heater back in its corner and left at 00:40.',
      'Ama Selma o gece 21:15’te geri döndü; bir yarışma için altı parçasını eski ısıtıcıyla kurutup Agnes’in fırınında pişirdi. Bram Vos 23:18’de, annesinin ıskartaya ayırdığı işlerden bir kasayı nakde çevirmek için geldi. Selma’yı gördü; ikisi de susmaya karar verdi. Bram 23:51’de çıktı. Selma ısıtıcıyı köşesine koydu ve 00:40’ta gitti.',
      'Doch Selma kam in dieser Nacht um 21:15 Uhr zurück, brannte in Agnes’ Ofen sechs Stücke für einen Preis und trocknete sie mit dem alten Radiator. Bram Vos kam um 23:18 Uhr, um eine Kiste Ausschuss seiner Mutter zu holen und bar zu verkaufen; er sah Selma, und sie vereinbarten zu schweigen. Bram fuhr um 23:51 Uhr weg. Selma stellte den Radiator in seine Ecke zurück und ging um 00:40 Uhr.',
    ),
    L(
      'At the Harbour Club, Dahl paused the yard’s recorder from his phone at 01:00, took his coat at 01:08 and walked out into the night, waving away a car. At 01:36 he opened the gate with the Unit 4 code he had set himself, took a bottle of lamp oil from his own shed and let himself in with his master key.',
      'Dahl, Harbour Club’dayken saat 01:00’de telefonundan avlunun kayıt cihazını durdurdu, 01:08’de paltosunu aldı ve kapıdaki arabayı geri çevirip yürüyerek çıktı. 01:36’da avlu kapısını kendi belirlediği 4 numara şifresiyle açtı, kendi kulübesinden bir şişe gaz yağı aldı ve ana anahtarıyla içeri girdi.',
      'Im Harbour Club hielt Dahl um 01:00 Uhr per Handy den Rekorder im Hof an, holte um 01:08 Uhr seinen Mantel und ging hinaus in die Nacht; einen Wagen winkte er ab. Um 01:36 Uhr öffnete er das Tor mit dem Code von Nr. 4, den er selbst vergeben hatte, holte eine Flasche Lampenöl aus seinem eigenen Schuppen und schloss mit seinem Generalschlüssel auf.',
    ),
    L(
      'The kiln was still ticking and Selma’s prize form lay on the bench. He thought his luck had turned: they would blame the kiln. He dragged the heater to the racks, plugged it in and turned it to high — never noticing that the switch on the wall was off — emptied the bottle into the straw under the racks and struck one of the club’s matches. He was out of the gate at 01:44.',
      'Fırın hâlâ tıkırdıyordu, tezgâhta da Selma’nın yarışma formu duruyordu. Şansının döndüğünü düşündü: suçu fırına atacaklardı. Isıtıcıyı raflara kadar sürükledi, fişe taktı, en yükseğe getirdi — duvardaki anahtarın kapalı olduğunu hiç fark etmedi. Şişeyi rafların altındaki samana boşalttı ve kulübün kibritlerinden birini çaktı. 01:44’te kapıdan çıkmıştı bile.',
      'Der Ofen tickte noch, und auf dem Tisch lag Selmas Anmeldeformular für den Preis. Er glaubte, das Glück habe sich gewendet: Man würde dem Ofen die Schuld geben. Er zog den Radiator an die Regale, steckte ihn ein und drehte ihn auf volle Stufe – ohne zu merken, dass der Schalter an der Wand aus war –, leerte die Flasche ins Stroh unter den Regalen und riss eines der Streichhölzer des Clubs an. Um 01:44 Uhr war er durchs Tor hinaus.',
    ),
    L(
      'He never noticed that the cap was cracked. The bottle had wept oil all the way from his shed, across the cobbles and the studio floor, and the trail glowed under the investigators’ lamp the next day. The cap and the matchbook fell into the gutter as he left. At five to eight he rang the insurer to have Unit 4 cleared by Monday; on Saturday night he burned his shoes in the garden.',
      'Kapağın çatlak olduğunu hiç fark etmedi. Şişe kulübesinden başlayıp arnavutkaldırımı ve atölyenin zemini boyunca damla damla yağ sızdırmıştı; ertesi gün o iz, olay yeri ekibinin lambası altında ışıl ışıl göründü. Çıkarken kapakla kibrit kutusu oluğa düştü. Sabah sekize beş kala sigortacıyı arayıp 4 numaranın pazartesi boşaltılmasını istedi; cumartesi gecesi de ayakkabılarını bahçede yaktı.',
      'Dass der Verschluss gesprungen war, merkte er nie. Die Flasche hatte auf dem ganzen Weg von seinem Schuppen über das Pflaster und den Werkstattboden Öl verloren, und die Spur leuchtete am nächsten Tag unter der Lampe der Ermittler. Verschluss und Streichholzbriefchen fielen beim Gehen in die Rinne. Um fünf vor acht rief er die Versicherung an, damit Nr. 4 bis Montag geräumt würde; am Samstagabend verbrannte er seine Schuhe im Garten.',
    ),
    L(
      'Everyone else lied for smaller reasons. Selma hid a borrowed kiln and a heater she had been told never to use; Bram hid a crate of rejects. Neither lie was the fire.',
      'Ötekiler daha küçük sebeplerle yalan söyledi. Selma izinsiz kullandığı bir fırını ve kullanması yasak bir ısıtıcıyı sakladı; Bram bir kasa ıskartayı. Bu yalanların hiçbiri yangın değildi.',
      'Alle anderen logen aus kleineren Gründen. Selma verbarg einen geborgten Ofen und einen Radiator, den sie nie hätte benutzen dürfen; Bram eine Kiste Ausschuss. Keine der beiden Lügen war das Feuer.',
    ),
  ],
};

export const people: CaseDefinition['people'] = [
  {
    id: 'p-agnes', name: 'Agnes Vos', role: L('Studio owner — her work burned', 'Atölye sahibi — işleri yandı', 'Inhaberin der Werkstatt – ihre Arbeit verbrannte'),
    description: L(
      '66. Tall, short white hair, clay under her nails at every hour. Famous, difficult, generous to strangers and hard on everyone close to her. Lives in Vesterlund.',
      '66 yaşında. Uzun boylu, kısa beyaz saçlı; tırnaklarının altında her saat çamur. Ünlü, zor, yabancılara cömert, yakınlarına sert. Vesterlund’da oturuyor.',
      '66. Groß, kurzes weißes Haar, zu jeder Stunde Ton unter den Nägeln. Berühmt, schwierig, großzügig zu Fremden und hart zu allen, die ihr nahestehen. Wohnt in Vesterlund.',
    ),
  },
  {
    id: 'p-ruth', name: 'Ruth Ekdal', role: L('Night baker, Unit 1', 'Gece fırıncısı, 1 numara', 'Nachtbäckerin, Nr. 1'),
    description: L(
      '52. Has baked in Fennick Yard for eleven years and starts before one in the morning. Her back window looks across the yard at Unit 4.',
      '52 yaşında. On bir yıldır Fennick Avlusu’nda ekmek çıkarıyor; işe sabahın birinden önce başlıyor. Arka penceresi avlunun karşısındaki 4 numaraya bakıyor.',
      '52. Backt seit elf Jahren in Fennick Yard und fängt vor ein Uhr nachts an. Ihr Hinterfenster blickt über den Hof auf Nr. 4.',
    ),
  },
  {
    id: 'p-holm', name: 'Ingvar Holm', role: L('Fire investigator, Hallstedt Fire & Rescue', 'Yangın inceleme uzmanı, Hallstedt İtfaiyesi', 'Brandermittler, Feuerwehr Hallstedt'),
    description: L('Thirty years of burnt rooms. Speaks slowly, and only about what he has seen.', 'Otuz yıldır yanmış odalara bakıyor. Yavaş konuşur, yalnızca gördüğünü anlatır.', 'Dreißig Jahre verbrannte Räume. Spricht langsam und nur über das, was er gesehen hat.'),
  },
  {
    id: 'p-teo', name: 'Teo Varela', role: L('Doorman, the Harbour Club', 'Kapı görevlisi, Harbour Club', 'Portier, Harbour Club'),
    description: L('Keeps the door and the taxi book at the Harbour Club on Ostkai. Flies home to Lisbon early on Sunday.', 'Ostkai’deki Harbour Club’ın kapısında durur, taksi defterini tutar. Pazar sabahı erkenden Lizbon’a, memleketine uçuyor.', 'Hütet die Tür und das Taxibuch des Harbour Club am Ostkai. Fliegt am Sonntag früh nach Hause, nach Lissabon.'),
  },
  {
    // listed once Bram names him (or his card / door camera reaches the notebook): on the list from the start he
    // pointed at Bram's crate before the player found the gap (PLAYTEST_V5 §3)
    id: 'p-kranz', name: 'Emil Kranz', role: L('Antiques dealer, Ostkai', 'Antikacı, Ostkai', 'Antiquitätenhändler, Ostkai'), hiddenUntilMet: true,
    description: L('Buys anything with a famous name stamped on the bottom — preferably for cash, preferably late.', 'Altında ünlü bir isim damgası olan her şeyi alır — tercihen nakit, tercihen geç saatte.', 'Kauft alles, unter dem ein berühmter Name eingestempelt ist – am liebsten bar, am liebsten spät.'),
  },
  {
    // listed once the notebook names him (the dinner seating, the cloakroom, the Norrhavn papers): a developer on the
    // cast list from day 1 hinted at a property motive before any clue did (PLAYTEST_V5 §3)
    id: 'p-nyberg', name: 'Karl Nyberg', role: L('Property developer', 'Gayrimenkul geliştiricisi', 'Projektentwickler'), hiddenUntilMet: true,
    description: L('Builds flats along the old harbour. Dined at the Harbour Club on Friday night.', 'Eski liman boyunca konut yapıyor. Cuma akşamı Harbour Club’daki yemekteydi.', 'Baut Wohnungen am alten Hafen. Aß am Freitagabend im Harbour Club.'),
  },
];
