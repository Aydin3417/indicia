// SERVER-ONLY. Case 009 — "The Last Request" / "Son İstek": meta, briefing, truth, people.
// All people, places and companies are fictional. The body is never shown.
//
// The killer's plan, in his own head (VOICE_GUIDE §4.4): in September Lise Aamodt, the voice of Radio Hallstedt's
// Night Requests for nineteen years, asked her husband Torbjørn for a divorce. The house on Bakkevei is hers, from her
// parents; if she died in service the station would pay him three years of her salary. His mother Gerd died in August
// and left a bottle of blue heart tablets nobody took back to the chemist. On Tuesday 20 October Torbjørn bought a new
// jar of heather honey, ground sixty of the tablets into it, put the old jar in the wheelie bin and tied a label to the
// new one: "For the voice. — T." Lise has a cold; she stirs two spoons of honey into her flask every night and drinks
// the lot on air. A woman of forty-eight who works nights and dies in her sleep after a show is a heart that gave out.
// Torbjørn never eats honey: he hates it. What he did not plan for was laryngitis. At 22:05 Lise's voice went, the
// newsreader Peder Solum was called back at the door to take her chair, and she gave him her flask. At 22:52 Torbjørn
// stood at the door of Studio 2 and asked for it; Peder laughed, "Not tonight, Torbjørn," and the red light came on.
// Torbjørn drove his wife home and they listened to the show on the kitchen radio. At 00:21 the record ran out and
// nobody spoke.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const KAIGATA_ID = 'kaigata-radio';

export const meta: CaseDefinition['meta'] = {
  title: L('The Last Request', 'Son İstek', 'Der letzte Wunsch'),
  caseNumber: 'HCID 52-1021',
  category: L('Homicide', 'Cinayet', 'Mord'),
  difficulty: 'advanced',
  durationMinutes: [45, 70],
  tagline: L(
    'Two hours of requests, live from the harbour. At twenty-one minutes past midnight the whole town heard the silence.',
    'Limandan canlı yayın, iki saat dinleyici istekleri. Gece yarısını yirmi bir geçe bütün şehir sessizliği duydu.',
    'Zwei Stunden Musikwünsche, live vom Hafen. Um einundzwanzig Minuten nach Mitternacht hörte die ganze Stadt die Stille.',
  ),
  synopsis: L(
    'On Tuesday night the storm closed the harbour road and Radio Hallstedt went on air as always: Night Requests, live until one. ' +
      'Its host Lise Aamodt had lost her voice, so the newsreader Peder Solum took her chair. ' +
      'At 00:21 the record ran out and nobody spoke. The duty doctor calls it his heart. He had a bad one.',
    'Salı gecesi fırtına liman yolunu kapattı ama Radio Hallstedt her zamanki gibi yayına girdi: Gece İstekleri, saat bire kadar canlı. ' +
      'Programın sunucusu Lise Aamodt sesini kaybetmişti; koltuğuna haber spikeri Peder Solum oturdu. ' +
      'Saat 00:21’de plak bitti ve kimse konuşmadı. Nöbetçi hekim kalbi diyor. Zaten hasta bir kalpti.',
    'Am Dienstagabend sperrte der Sturm die Hafenstraße, und Radio Hallstedt ging auf Sendung wie immer: Nachtwünsche, live bis eins. Die Moderatorin Lise Aamodt hatte keine Stimme mehr, also übernahm der Nachrichtensprecher Peder Solum ihren Platz. Um 00:21 Uhr lief die Platte aus, und niemand sprach. Der Bereitschaftsarzt sagt: das Herz. Es war ein krankes Herz.',
  ),
  // the ninth case (wave 33): a two-day Detective Plus case
  tier: 'plus',
  contentStatus: 'final',
  crime: 'murder',
  setting: L(
    'Radio Hallstedt, an old brick broadcasting house on Kaigata, on the harbour front: Studio 2 and its control room behind glass, the newsroom and Studio 1, the fire stairs, the porter’s lodge. Across town, the newsreader’s flat; up the hill, the Aamodts’ house on Bakkevei.',
    'Radio Hallstedt, liman cephesinde, Kaigata’da eski tuğla bir yayın evi: 2 numaralı stüdyo ve camın ardındaki reji odası, haber odası ve 1 numaralı stüdyo, yangın merdiveni, kapıcı kulübesi. Şehrin öbür ucunda haber spikerinin dairesi; yokuşun yukarısında, Bakkevei’de Aamodt’ların evi.',
    'Radio Hallstedt, ein altes Funkhaus aus Backstein an der Kaigata, direkt am Hafen: Studio 2 mit dem Regieraum hinter Glas, die Nachrichtenredaktion und Studio 1, die Feuertreppe, die Pförtnerloge. Am anderen Ende der Stadt die Wohnung des Nachrichtensprechers; oben am Hang das Haus der Aamodts in der Bakkevei.',
  ),
};

export const briefing: CaseDefinition['briefing'] = {
  issuedBy: L('Hallstedt Criminal Investigation Department — Serious Crime Desk', 'Hallstedt Emniyet Müdürlüğü — Ağır Suçlar Büro Amirliği', 'Kriminalpolizei Hallstedt – Dezernat für schwere Kriminalität'),
  date: L('Wednesday 21 October', '21 Ekim Çarşamba', 'Mittwoch, 21. Oktober'),
  location: L('Radio Hallstedt, Kaigata 4', 'Radio Hallstedt, Kaigata Caddesi No: 4', 'Funkhaus Kaigata 4, Radio Hallstedt'),
  victim: {
    personId: 'p-peder',
    summary: L(
      'Peder Solum, 62. Newsreader at Radio Hallstedt for thirty years; on Tuesday night he stood in for the host of Night Requests. Found on the floor of Studio 2 during the show.',
      'Peder Solum, 62 yaşında. Otuz yıldır Radio Hallstedt’in haber spikeri; salı gecesi Gece İstekleri’nin sunucusunun yerine yayına çıktı. Yayın sırasında 2 numaralı stüdyonun zemininde bulundu.',
      'Peder Solum, 62. Seit dreißig Jahren Nachrichtensprecher bei Radio Hallstedt; am Dienstagabend sprang er für die Moderatorin der Nachtwünsche ein. Während der Sendung auf dem Boden von Studio 2 gefunden.',
    ),
  },
  incidentReport: [
    L(
      'Night Requests goes out live from Studio 2 every weeknight from 23:05 to 01:00: listeners’ cards and calls, records from the station’s library, one voice. For nineteen years the voice has been Lise Aamodt’s.',
      'Gece İstekleri her hafta içi gecesi 23:05’ten 01:00’e kadar 2 numaralı stüdyodan canlı yayınlanır: dinleyici kartları ve telefonları, istasyonun plak arşivinden plaklar, tek bir ses. On dokuz yıldır o ses Lise Aamodt’un.',
      'Die Nachtwünsche laufen jeden Werktag von 23:05 bis 01:00 Uhr live aus Studio 2: Karten und Anrufe der Hörer, Platten aus dem Archiv des Senders, eine Stimme. Seit neunzehn Jahren ist es die Stimme von Lise Aamodt.',
    ),
    L(
      'On Tuesday she had no voice, and Peder Solum went on in her place. At 00:21 the record ended and the town heard four minutes of nothing. At 00:25 the night technician found him on the studio floor.',
      'Salı günü sesi yoktu; onun yerine Peder Solum yayına çıktı. Saat 00:21’de plak bitti ve şehir dört dakika boyunca hiçbir şey duymadı. 00:25’te gece teknisyeni onu stüdyonun zemininde buldu.',
      'Am Dienstag hatte sie keine Stimme, und Peder Solum ging an ihrer Stelle auf Sendung. Um 00:21 Uhr endete die Platte, und die Stadt hörte vier Minuten lang nichts. Um 00:25 Uhr fand ihn die Nachttechnikerin auf dem Studioboden.',
    ),
    L(
      'The storm had closed the harbour road. The porter locks the front door at ten, and his book lists everyone who came and went.',
      'Fırtına liman yolunu kapatmıştı. Kapıcı ön kapıyı saat onda kilitler; defterinde gelen giden herkes yazılıdır.',
      'Der Sturm hatte die Hafenstraße gesperrt. Der Pförtner schließt die Vordertür um zehn ab, und in seinem Buch steht jeder, der kam und ging.',
    ),
  ],
  preliminaryFindings: [
    L(
      'The duty doctor sees a heart patient of sixty-two who died at his work in the small hours. He had been sick; his pulse had dropped. No marks on him.',
      'Nöbetçi hekim, gecenin geç saatinde iş başında ölmüş altmış iki yaşında bir kalp hastası görüyor. Kusmuş; nabzı düşmüş. Üstünde hiçbir iz yok.',
      'Der Bereitschaftsarzt sieht einen herzkranken Mann von zweiundsechzig, der in den frühen Morgenstunden bei der Arbeit gestorben ist. Er hatte sich übergeben; sein Puls war gefallen. Keine Spuren an ihm.',
    ),
    L(
      'The prosecutor will sign it as a natural death on Thursday at half past four unless you give her a reason not to.',
      'Aksini gösterecek bir sebep bulamazsan savcı perşembe saat dört buçukta dosyayı doğal ölüm diye imzalayacak.',
      'Die Staatsanwältin unterschreibt am Donnerstag um halb fünf einen natürlichen Tod, wenn Sie ihr keinen Grund geben, es nicht zu tun.',
    ),
  ],
  knownWitnesses: ['oda', 'p-ivar'],
  objectives: [
    L('Find out what killed Peder Solum in the middle of a live show.', 'Peder Solum’u canlı yayının ortasında neyin öldürdüğünü bul.', 'Finden Sie heraus, was Peder Solum mitten in einer Livesendung getötet hat.'),
    L('Find out how it reached him, and when.', 'Onu öldüren şeyin ona nasıl ve ne zaman ulaştığını bul.', 'Finden Sie heraus, wie es zu ihm gelangt ist und wann.'),
    L('If somebody killed him: who, how and why. Prove it before the prosecutor signs on Thursday.', 'Biri öldürdüyse: kim, nasıl ve neden? Savcı perşembe imzalamadan kanıtla.', 'Wenn ihn jemand getötet hat: wer, wie und warum. Beweisen Sie es, bevor die Staatsanwältin am Donnerstag unterschreibt.'),
  ],
  startingEvidence: ['ev-lr-incident', 'ev-lr-doctor', 'ev-lr-porterbook', 'ev-lr-oda1'],
  startingStatements: ['s-lr-oda-found'],
  startingFacts: ['f-lr-found', 'f-lr-heart-meds'],
};

export const truth: CaseDefinition['truth'] = {
  killerId: 'torbjorn',
  motiveId: 'm-lr-house',
  methodId: 'x-lr-honey',
  weaponEvidenceId: 'ev-lr-jar',
  timeOfDeath: { from: '00:10', to: '00:30', actual: '00:18' },
  events: [
    { time: 'Aug', description: 'Gerd Aamodt, Torbjørn’s mother, dies at Bakkevei 7. Her bottle of blue 62.5-microgram digoxin (100 tablets, dispensed 28 July) is never returned to the chemist.', actors: ['torbjorn'] },
    { time: 'Sep', description: 'Lise asks Torbjørn for a divorce. The house is hers, inherited. On 16 September he rings the station’s personnel office to ask what it pays a spouse if an employee dies in service: three years’ salary.', actors: ['lise', 'torbjorn'] },
    { time: '13:40', day: 'Tue 20 Oct', description: 'Torbjørn buys a jar of heather honey at Torget Helsekost with his card. At home he grinds sixty tablets into it, puts the old jar (a third full) in the wheelie bin, ties on a label: “For the voice. — T.”', actors: ['torbjorn'] },
    { time: '15:40', day: 'Tue 20 Oct', description: 'Dr Signe Rud finds acute laryngitis and orders three days’ voice rest. Lise says she will do her show if she has to whisper.', actors: ['lise'] },
    { time: '17:30', day: 'Tue 20 Oct', description: 'Lise makes her flask at home: two spoons from the new jar, lemon, boiling water. Torbjørn watches from the table. 18:50 she signs in at Radio Hallstedt.', actors: ['lise', 'torbjorn'] },
    { time: '21:30', day: 'Tue 20 Oct', description: 'In the canteen Lise tells Peder he will have her show “over my dead body”. Oda and Kristoffer hear it.', actors: ['lise', 'oda', 'kristoffer'] },
    { time: '22:05', day: 'Tue 20 Oct', description: 'Lise’s voice test on the Studio 2 microphone fails. 22:07 Peder signs out; 22:08 the porter calls him back at the door to do the show. 22:10 Lise rings home: “Come and get me.” 22:15 she sets her flask by Peder’s microphone.', actors: ['lise', 'oda'] },
    { time: '22:45', day: 'Tue 20 Oct', description: 'Torbjørn signs in, takes Lise’s note (“coat and bag, office 3”) and goes upstairs. 22:52 at the door of Studio 2 he asks Peder for the flask; Peder laughs, “Not tonight, Torbjørn.” Kristoffer passes. 22:58 the Aamodts sign out.', actors: ['torbjorn', 'kristoffer'] },
    { time: '23:05', day: 'Tue 20 Oct', description: 'Night Requests opens; Peder tells the listeners about Lise’s tea and her husband, and pours. 23:25 the Aamodts are home, listening on the kitchen radio. 23:44 a long record; Peder is sick into the basket. 23:48 Kristoffer goes in about his debt and leaves him.', actors: ['kristoffer'] },
    { time: '00:06', day: 'Wed 21 Oct', description: 'On air Peder says the lights have all gone yellow. 00:09 Oda leaves the desk for the fire stairs; Kristoffer joins her. 00:14 the last request; Peder collapses during the record. 00:21 the record runs out; dead air until 00:25, when Oda comes back and finds him. 00:31 Lise rings the station from home.', actors: ['oda', 'kristoffer', 'lise'] },
  ],
  // W31-D: the debrief's reconstruction, beat by beat (the same story as `narrative`; motive last). Clues are the
  // facts / evidence that proved each beat; nothing here changes the solution or the clue logic.
  beats: [
    {
      time: L('Tuesday 13:40', 'Salı 13:40', 'Dienstag 13:40'), place: 'loc-lr-house', who: ['torbjorn'],
      text: L(
        'Torbjørn buys a jar of heather honey on Torget. At home he grinds his dead mother’s heart tablets into it, bins the old jar and ties on a label: “For the voice.”',
        'Torbjørn, Torget’ten bir kavanoz funda balı alıyor. Evde ölen annesinin kalp haplarını ezip bala karıştırıyor, eski kavanozu çöpe atıyor ve yenisine bir etiket bağlıyor: “Ses için.”',
        'Torbjørn kauft am Torget ein Glas Heidehonig. Zu Hause reibt er die Herztabletten seiner toten Mutter hinein, wirft das alte Glas weg und bindet einen Anhänger daran: „Für die Stimme.“',
      ),
      clues: [
        { label: L('His card bought the jar', 'Kavanozu onun kartı aldı', 'Seine Karte zahlte das Glas'), ids: ['f-lr-receipt', 'ev-lr-receipt'] },
        { label: L('The old jar, binned a third full', 'Üçte biri dolu çöpe atılan eski kavanoz', 'Das alte Glas, zu einem Drittel voll weggeworfen'), ids: ['f-lr-old-jar', 'ev-lr-oldjar'] },
        { label: L('Blue tablets all through the jar', 'Kavanozun her yerinde mavi hap', 'Blaue Tabletten im ganzen Glas'), ids: ['f-lr-jar-dosed', 'ev-lr-jar'] },
      ],
    },
    {
      time: L('Tuesday 17:30', 'Salı 17:30', 'Dienstag 17:30'), place: 'loc-lr-house', who: ['lise', 'torbjorn'],
      text: L(
        'Lise has laryngitis and means to go on air anyway. She stirs two spoons of the new honey into her flask while her husband watches from the table.',
        'Lise’nin gırtlağı iltihaplı ama yine de yayına çıkmaya kararlı. Kocası masadan izlerken yeni baldan iki kaşığı termosuna karıştırıyor.',
        'Lise hat eine Kehlkopfentzündung und will trotzdem auf Sendung. Sie rührt zwei Löffel des neuen Honigs in ihre Thermoskanne, während ihr Mann vom Tisch aus zusieht.',
      ),
      clues: [
        { label: L('“If I have to whisper”', '“Fısıldayarak da olsa”', '„Und wenn ich flüstern muss“'), ids: ['f-lr-whisper', 'f-lr-laryngitis', 'ev-lr-ent'] },
        { label: L('Two spoons, then the water', 'Önce iki kaşık, sonra su', 'Zwei Löffel, dann das Wasser'), ids: ['f-lr-made-1730'] },
      ],
    },
    {
      time: L('Tuesday 22:15', 'Salı 22:15', 'Dienstag 22:15'), place: 'loc-lr-studio', who: ['lise', 'p-peder'],
      text: L(
        'Her voice gives out at five past ten. Peder is called back from the door to take her chair, and Lise sets her tartan flask by his microphone: “Have my tea.”',
        'Sesi onu beş geçe tamamen gidiyor. Peder kapıdan geri çağrılıp onun koltuğuna oturuyor; Lise ekoseli termosunu mikrofonun yanına bırakıyor: “Çayımı sen iç.”',
        'Um fünf nach zehn versagt ihre Stimme. Peder wird an der Tür zurückgerufen, um ihren Platz zu übernehmen, und Lise stellt ihre karierte Thermoskanne neben sein Mikrofon: „Trink meinen Tee.“',
      ),
      clues: [
        { label: L('Called back at 22:08', '22:08’de geri çağrıldı', 'Um 22:08 zurückgerufen'), ids: ['f-lr-called-back', 'f-lr-rota-pencil'] },
        { label: L('The flask by the microphone', 'Mikrofonun yanındaki termos', 'Die Thermoskanne am Mikrofon'), ids: ['f-lr-oda-flask', 'f-lr-gave-flask', 'f-lr-tape-lent', 'ev-lr-flask'] },
      ],
    },
    {
      time: L('Tuesday 22:52', 'Salı 22:52', 'Dienstag 22:52'), place: 'loc-lr-studio', who: ['torbjorn', 'p-peder'],
      text: L(
        'Torbjørn comes up for her coat and goes to the studio door instead. He asks for the flask. Peder laughs, “Not tonight, Torbjørn,” and the red light comes on.',
        'Torbjørn karısının paltosunu almaya çıkıyor ama stüdyonun kapısına gidiyor. Termosu istiyor. Peder gülüyor: “Bu gece olmaz, Torbjørn.” Kırmızı ışık yanıyor.',
        'Torbjørn kommt hoch, um ihren Mantel zu holen, und geht stattdessen zur Studiotür. Er will die Thermoskanne. Peder lacht: „Heute nicht, Torbjørn“, und das Rotlicht geht an.',
      ),
      clues: [
        { label: L('On air: “Not tonight, Torbjørn”', 'Yayında: “Bu gece olmaz, Torbjørn”', 'Auf Sendung: „Heute nicht, Torbjørn“'), ids: ['f-lr-tape-torbjorn', 'f-lr-kris-saw-tor', 'ev-lr-tapelog'] },
        { label: L('Her note said coat and bag', 'Notunda palto ve çanta yazıyordu', 'Ihr Zettel sagte: Mantel und Tasche'), ids: ['f-lr-pad-note', 'ev-lr-pad'] },
      ],
    },
    {
      time: L('Tuesday 23:05', 'Salı 23:05', 'Dienstag 23:05'), place: 'loc-lr-studio', who: ['p-peder'],
      text: L(
        'Peder pours his first cup on air. For an hour he drinks Lise’s tea between records. At six minutes past twelve he tells the town the lights have all gone yellow.',
        'Peder ilk fincanı yayında dolduruyor. Bir saat boyunca plakların arasında Lise’nin çayını içiyor. Gece yarısını altı geçe şehre bütün ışıkların sarardığını söylüyor.',
        'Peder gießt sich auf Sendung die erste Tasse ein. Eine Stunde lang trinkt er zwischen den Platten Lises Tee. Um sechs Minuten nach zwölf sagt er der Stadt, die Lichter seien alle gelb geworden.',
      ),
      clues: [
        { label: L('The poison in the honey', 'Zehir balın içinde', 'Das Gift im Honig'), ids: ['f-lr-sediment', 'f-lr-digoxin', 'ev-lr-flaskreport'] },
        { label: L('Yellow, as the leaflet warns', 'Prospektüsün uyardığı gibi sarı', 'Gelb, wie der Beipackzettel warnt'), ids: ['f-lr-tape-yellow', 'f-lr-leaflet'] },
      ],
    },
    {
      time: L('Wednesday 00:21', 'Çarşamba 00:21', 'Mittwoch 00:21'), place: 'loc-lr-control', who: ['oda', 'kristoffer'],
      text: L(
        'The record runs out and nobody speaks. The technician is on the fire stairs with Kristoffer, who had seen Peder grey and sick at ten to twelve and left him.',
        'Plak bitiyor ve kimse konuşmuyor. Teknisyen yangın merdiveninde Kristoffer’le birlikte; Kristoffer, on ikiye on kala Peder’i kül gibi, kusarken görmüş ve bırakıp gitmişti.',
        'Die Platte läuft aus, und niemand spricht. Die Technikerin steht auf der Feuertreppe, mit Kristoffer, der Peder um zehn vor zwölf grau und erbrechend gesehen und ihn allein gelassen hatte.',
      ),
      clues: [
        { label: L('Four minutes of dead air', 'Dört dakikalık sessizlik', 'Vier Minuten Sendeloch'), ids: ['f-lr-deadair'] },
        { label: L('The fire stairs', 'Yangın merdiveni', 'Die Feuertreppe'), ids: ['f-lr-oda-stairs', 'f-lr-kris-stairs'] },
        { label: L('Kristoffer at ten to twelve', 'Kristoffer on ikiye on kala', 'Kristoffer um zehn vor zwölf'), ids: ['f-lr-kris-saw'] },
      ],
    },
    {
      time: L('Wednesday 00:31', 'Çarşamba 00:31', 'Mittwoch 00:31'), place: 'loc-lr-house', who: ['lise', 'torbjorn'],
      text: L(
        'In the kitchen on Bakkevei, Lise turns the radio up into the silence and then rings the station. Her husband tells her Peder will have gone to the toilet.',
        'Bakkevei’deki mutfakta Lise sessizliğin içine radyonun sesini açıyor, sonra istasyonu arıyor. Kocası ona Peder’in tuvalete gitmiş olacağını söylüyor.',
        'In der Küche in der Bakkevei dreht Lise das Radio in die Stille hinein lauter und ruft dann beim Sender an. Ihr Mann sagt ihr, Peder sei wohl auf der Toilette.',
      ),
      clues: [
        { label: L('A whispered call at 00:31', '00:31’de fısıltılı bir arama', 'Ein geflüsterter Anruf um 00:31'), ids: ['f-lr-call-0031'] },
        { label: L('The tablets were Gerd’s', 'Haplar Gerd’indi', 'Die Tabletten waren Gerds'), ids: ['f-lr-gerd-rx', 'f-lr-gerd-bottle', 'f-lr-blue-dye', 'ev-lr-bottle', 'ev-lr-pharmacy'] },
      ],
    },
    {
      time: L('Since September', 'Eylülden beri', 'Seit September'), place: 'loc-lr-house', who: ['torbjorn'], motive: true,
      text: L(
        'Why: Lise had asked for a divorce. The house was hers, and if she died at work the station would pay her husband three years of her salary. The honey was for her.',
        'Neden: Lise boşanmak istemişti. Ev Lise’nindi; işte ölürse istasyon kocasına onun üç yıllık maaşını ödeyecekti. Bal Lise içindi.',
        'Warum: Lise wollte die Scheidung. Das Haus gehörte ihr, und stürbe sie bei der Arbeit, zahlte der Sender ihrem Mann drei Jahresgehälter. Der Honig war für sie.',
      ),
      clues: [
        { label: L('She asked for a divorce', 'Boşanmak istedi', 'Sie wollte die Scheidung'), ids: ['f-lr-divorce'] },
        { label: L('The house is hers alone', 'Ev yalnızca onun', 'Das Haus gehört ihr allein'), ids: ['f-lr-house-hers'] },
        { label: L('He asked what her death would pay', 'Ölümünün ne kazandıracağını sordu', 'Er fragte, was ihr Tod einbringt'), ids: ['f-lr-hr-enquiry', 'ev-lr-hrnote'] },
      ],
    },
  ],
  narrative: [
    L(
      'For nineteen years Lise Aamodt drank a flask of honey tea on air every night: two spoons of honey, lemon, boiling water. Everybody at Radio Hallstedt knew the tartan flask.',
      'Lise Aamodt on dokuz yıl boyunca her gece yayında bir termos ballı çay içti: iki kaşık bal, limon, kaynar su. Radio Hallstedt’te o ekoseli termosu bilmeyen yoktu.',
      'Neunzehn Jahre lang trank Lise Aamodt jede Nacht auf Sendung eine Thermoskanne Honigtee: zwei Löffel Honig, Zitrone, kochendes Wasser. Jeder bei Radio Hallstedt kannte die karierte Thermoskanne.',
    ),
    L(
      'In September she asked her husband for a divorce. The house was hers; her death in service would pay him three years of her salary. On Tuesday Torbjørn bought her a new jar of honey, ground his dead mother’s heart tablets into it and binned the old jar. He never touches honey.',
      'Eylülde kocasından boşanmak istedi. Ev onundu; iş başında ölürse istasyon kocasına üç yıllık maaşını ödeyecekti. Salı günü Torbjørn ona yeni bir kavanoz bal aldı, ölen annesinin kalp haplarını ezip içine karıştırdı ve eski kavanozu çöpe attı. Kendisi bala elini sürmez.',
      'Im September bat sie ihren Mann um die Scheidung. Das Haus gehörte ihr; starb sie im Dienst, bekam er drei Jahresgehälter. Am Dienstag kaufte Torbjørn ihr ein neues Glas Honig, rieb die Herztabletten seiner toten Mutter hinein und warf das alte Glas weg. Er selbst rührt Honig nie an.',
    ),
    L(
      'That night Lise lost her voice. Peder Solum was called back at the door to take her show, and she gave him her flask. At 22:52 Torbjørn stood at the studio door and asked for it back; Peder laughed and kept it, and the red light came on. Torbjørn drove his wife home, and they listened.',
      'O gece Lise’nin sesi gitti. Peder Solum kapıdan geri çağrılıp onun programına çıktı; Lise de termosunu ona verdi. Saat 22:52’de Torbjørn stüdyonun kapısında durup termosu geri istedi; Peder güldü, vermedi ve kırmızı ışık yandı. Torbjørn karısını eve götürdü ve birlikte dinlediler.',
      'In dieser Nacht verlor Lise ihre Stimme. Peder Solum wurde an der Tür zurückgerufen, um ihre Sendung zu übernehmen, und sie gab ihm ihre Thermoskanne. Um 22:52 Uhr stand Torbjørn an der Studiotür und wollte sie zurück; Peder lachte und behielt sie, und das Rotlicht ging an. Torbjørn fuhr seine Frau nach Hause, und sie hörten zu.',
    ),
    L(
      'The poison was never in the building. It was in the honey, and it was meant for the voice that did not go on air.',
      'Zehir hiçbir zaman binanın içinde değildi. Baldaydı ve o gece yayına çıkamayan sese yazılmıştı.',
      'Das Gift war nie im Gebäude. Es war im Honig, und es galt der Stimme, die nicht auf Sendung ging.',
    ),
    L(
      'The others lied for smaller reasons: Lise said she had left her flask behind because it was her flask; Oda said she never left her desk because leaving it is a sacking offence; Kristoffer said he never went into the studio because he went in about money and left a sick man alone.',
      'Ötekiler daha küçük sebeplerle yalan söyledi: Lise, termos kendisinin olduğu için onu unuttuğunu söyledi; Oda masasını bırakmak işten atılma sebebi olduğu için hiç kalkmadığını söyledi; Kristoffer stüdyoya para için girip hasta bir adamı yalnız bıraktığı için hiç girmediğini söyledi.',
      'Die anderen logen aus kleineren Gründen: Lise sagte, sie habe ihre Thermoskanne vergessen, weil es ihre Thermoskanne war; Oda sagte, sie sei nie vom Pult weg gewesen, weil das ein Kündigungsgrund ist; Kristoffer sagte, er sei nie im Studio gewesen, weil er wegen Geld hineinging und einen kranken Mann allein ließ.',
    ),
  ],
};

export const people: CaseDefinition['people'] = [
  {
    id: 'p-peder', name: 'Peder Solum', role: L('Victim', 'Maktul', 'Opfer'),
    description: L(
      '62. Read the news on Radio Hallstedt for thirty years; famous for never fluffing a name. A heart patient since 2019. Unmarried; a flat on Strandgata full of records.',
      '62 yaşında. Otuz yıl Radio Hallstedt’te haber okudu; bir ismi bile yanlış okumamasıyla ünlüydü. 2019’dan beri kalp hastası. Bekâr; Strandgata’da plaklarla dolu bir dairesi var.',
      '62. Las dreißig Jahre lang die Nachrichten bei Radio Hallstedt; berühmt dafür, sich nie bei einem Namen zu versprechen. Herzkrank seit 2019. Unverheiratet; eine Wohnung in der Strandgata voller Platten.',
    ),
  },
  {
    id: 'p-ivar', name: 'Ivar Sætre', role: L('Night porter (witness)', 'Gece kapıcısı (tanık)', 'Nachtpförtner (Zeuge)'),
    description: L(
      'Night porter at Radio Hallstedt for twenty-two years. Keeps the book, the switchboard and the front door.',
      'Yirmi iki yıldır Radio Hallstedt’in gece kapıcısı. Defter, santral ve ön kapı ondan sorulur.',
      'Seit zweiundzwanzig Jahren Nachtpförtner bei Radio Hallstedt. Zuständig für das Buch, die Vermittlung und die Vordertür.',
    ),
  },
  {
    // left off the cast list until the notebook names her: her name alone would point at the house
    id: 'p-gerd', name: 'Gerd Aamodt', role: L('Torbjørn Aamodt’s mother', 'Torbjørn Aamodt’un annesi', 'Torbjørn Aamodts Mutter'), hiddenUntilMet: true,
    description: L(
      'Lived with her son and daughter-in-law at Bakkevei 7 for her last three years. Died there in August, at eighty-nine.',
      'Son üç yılını oğlu ve geliniyle Bakkevei 7’de geçirdi. Ağustosta orada, seksen dokuz yaşında öldü.',
      'Lebte ihre letzten drei Jahre bei Sohn und Schwiegertochter in Bakkevei 7. Starb dort im August mit neunundachtzig.',
    ),
  },
];
