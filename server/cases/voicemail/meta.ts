// SERVER-ONLY. Case 004 — "The Voicemail" / "Sesli Mesaj": meta, briefing, truth, people.
// All people, places and companies are fictional. The body is never shown.
//
// The killer's plan, in her own head (VOICE_GUIDE §4.4): Maren drove out to the point to hear what Elin had to tell
// her. At the top of the stairs she took her sister's arm and Elin went down the stairs. Sitting on the bottom step
// she worked it out the way she works out a timetable: the causeway closes at 23:20 on a surge night; if Elin is
// alive and home after Maren has gone, and then alone on the point all night, it is an accident. She folded the
// runner at the top to look like a trip, washed her own mug, unlocked Elin's phone (she set its code herself) and
// forwarded the one message she knew was there, the one she held the phone for three weeks ago, to their mother.
// She never thought about what she could hear behind it: on 16 October the 23:00 ferry sailed. On 6 November it
// did not, and the gale was blowing.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const VOICEMAIL_ID = 'skarnes-point';

export const meta: CaseDefinition['meta'] = {
  title: L('The Voicemail', 'Sesli Mesaj'),
  caseNumber: 'HCID 27-1107',
  category: L('Homicide · family', 'Cinayet · aile'),
  difficulty: 'advanced',
  durationMinutes: [45, 70],
  tagline: L(
    'She left a voicemail at 23:14 saying “I’m safe, I’m home.” She died at 22:50.',
    '23:14’te “Eve vardım, iyiyim” diye sesli mesaj bıraktı. 22:50’de ölmüştü.',
  ),
  synopsis: L(
    'Elin Sundby, heiress to the Sundby Line ferries, is found at the foot of the stairs in the old keeper’s cottage on Skarnes Point. ' +
      'The night before, her mother got a message in her voice: she was safe, she was home. Then the causeway closed behind her for the night. ' +
      'It looks like a fall. Four people knew her voice well enough to know better.',
    'Sundby Hattı feribotlarının varisi Elin Sundby, Skarnes Burnu’ndaki eski fener bekçisi evinde merdivenin dibinde ölü bulunuyor. ' +
      'Bir önceki gece annesine onun sesiyle bir mesaj gelmiş: iyiymiş, eve varmış. Sonra geçit yolu sabaha kadar kapanmış. ' +
      'Düşme gibi görünüyor. Sesini yakından tanıyan dört kişi var; hepsi bunun öyle olmadığını bilecek kadar yakın.',
  ),
  // the second Detective Plus case (PLAN_WAVE11 stream F)
  tier: 'plus',
  contentStatus: 'final',
  crime: 'murder',
  setting: L(
    'Hallstedt coast. Skarnes Point: a lighthouse, the old keeper’s cottage and a causeway that floods on a surge.',
    'Hallstedt kıyısı. Skarnes Burnu: bir deniz feneri, eski fener bekçisinin evi ve fırtına kabarmasında su altında kalan bir geçit yolu.',
  ),
};

export const briefing: CaseDefinition['briefing'] = {
  issuedBy: L('Hallstedt Criminal Investigation Department — Serious Crime Desk', 'Hallstedt Emniyet Müdürlüğü — Ağır Suçlar Büro Amirliği'),
  date: L('Saturday 7 November', '7 Kasım Cumartesi'),
  location: L('The keeper’s cottage, Skarnes Point, Hallstedt coast', 'Fener bekçisinin evi, Skarnes Burnu, Hallstedt kıyısı'),
  victim: {
    personId: 'p-elin',
    summary: L(
      'Elin Sundby, 31. Holds 60 % of Sundby Line, the family’s ferry company, and has lived alone in the old keeper’s cottage on Skarnes Point for three years.',
      'Elin Sundby, 31 yaşında. Ailenin feribot şirketi Sundby Hattı’nın %60’ı onda; üç yıldır Skarnes Burnu’ndaki eski fener bekçisinin evinde tek başına yaşıyor.',
    ),
  },
  incidentReport: [
    L(
      'At 07:40 on Saturday 7 November Aksel Rindal, Elin’s partner, rang 112 from the keeper’s cottage: he had found her at the foot of the stairs. She had been dead for hours.',
      '7 Kasım Cumartesi saat 07:40’ta Elin’in sevgilisi Aksel Rindal fener bekçisinin evinden 112’yi aradı: Elin’i merdivenin dibinde bulmuştu. Saatlerdir ölüydü.',
    ),
    L(
      'On Friday night Elin had been at her mother’s seventieth birthday dinner in town. She left at a quarter to ten to drive home through storm Hedda.',
      'Elin cuma akşamı şehirde, annesinin yetmişinci yaş günü yemeğindeydi. 21:45’te, Hedda fırtınasının içinden arabayla eve dönmek üzere çıktı.',
    ),
    L(
      'At 23:14 her mother’s phone received a voice message from Elin’s phone: she was safe, she was home. The causeway to the point closed for the surge six minutes later and did not open until 01:50.',
      'Saat 23:14’te annesinin telefonuna Elin’in telefonundan bir sesli mesaj geldi: iyiymiş, eve varmış. Altı dakika sonra fırtına kabarması yüzünden buruna giden geçit yolu kapandı; 01:50’ye kadar açılmadı.',
    ),
  ],
  preliminaryFindings: [
    L(
      'The duty doctor’s view: a fall on a steep stair, late at night, after she got home. The coroner’s officer will sign it as an accident unless you give her a reason not to.',
      'Nöbetçi hekimin görüşü: eve döndükten sonra, gece geç saatte dik bir merdivende düşme. Ona aksini düşündürecek bir sebep göstermezsen adli tıp memuru olayı kaza diye imzalayacak.',
    ),
    L(
      'The message has been copied from her mother’s phone and typed up by the uniformed officer. Her phone and her fitness watch are bagged at the station.',
      'Mesaj annesinin telefonundan kopyalanıp ekip memuru tarafından yazıya geçirildi. Telefonu ve akıllı saati emniyette, torbalanmış hâlde.',
    ),
    L(
      'On Monday at ten Elin was due to sign something with Nordvik Shipping at the Sundby Line office. Nobody in the family will say what.',
      'Elin pazartesi saat onda Sundby Hattı ofisinde Nordvik Denizcilik’le bir şey imzalayacaktı. Aileden kimse ne olduğunu söylemiyor.',
    ),
  ],
  knownWitnesses: ['p-sigrid'],
  objectives: [
    L('Find out how Elin Sundby died.', 'Elin Sundby’nin nasıl öldüğünü bul.'),
    L('If somebody killed her: who, how and why.', 'Biri öldürdüyse: kim, nasıl ve neden?'),
    L('Prove it before the coroner signs the accident on Monday.', 'Pazartesi adli tıp memuru kaza diye imzalamadan önce kanıtla.'),
  ],
  startingEvidence: ['ev-vm-sigrid', 'ev-vm-voicemail', 'ev-vm-prelim', 'ev-vm-notice', 'ev-vm-phone', 'ev-vm-watch'],
  startingStatements: ['s-vm-sigrid'],
  startingFacts: ['f-vm-msg-2314', 'f-vm-closed-2320'],
};

export const truth: CaseDefinition['truth'] = {
  killerId: 'maren',
  motiveId: 'm-vm-left',
  methodId: 'x-vm-push',
  weaponEvidenceId: 'ev-vm-autopsy',
  timeOfDeath: { from: '22:29', to: '23:18', actual: '22:50' },
  events: [
    { time: '16 Oct 22:30', description: 'Sundby Line board ends at the harbour office. Maren drives Elin home to Skarnes Point.', actors: ['maren', 'p-elin', 'henrik'] },
    { time: '16 Oct 23:02', description: 'At the cottage door Maren holds Elin’s phone and has her record a voice note for Ida: “It’s me. I’m safe, I’m home.” The 23:00 ferry blasts on the second take. Sent to Ida.', actors: ['maren', 'p-elin', 'ida'] },
    { time: '3 Nov', description: 'Elin signs a letter of intent: her 60 % of Sundby Line to Nordvik Shipping, signing Monday 9 November. Nordvik keeps the boats, not the management, and closes the Ølund route. She books a one-way ticket to Lisbon for 14 November.', actors: ['p-elin'] },
    { time: '20:30', description: 'At Sigrid’s seventieth birthday dinner: Henrik leaves for the harbour.', actors: ['henrik'] },
    { time: '21:00', description: 'Elin tells Aksel at the table about Nordvik and Lisbon. They argue.', actors: ['p-elin', 'aksel'] },
    { time: '21:30', description: 'Ida leaves for her night on air at Hallstedt Radio (live 22:00–02:00).', actors: ['ida'] },
    { time: '21:30', description: 'Henrik, drunk, falls asleep in MS Ølund’s mess. His estate SL-2 stays inside the harbour gate all night.', actors: ['henrik'] },
    { time: '21:40', description: 'Maren cancels the 23:00 Ølund sailing by phone from the dinner (storm).', actors: ['maren'] },
    { time: '21:45', description: 'Elin leaves the dinner. Her mother asks her to ring when she is home.', actors: ['p-elin', 'p-sigrid'] },
    { time: '22:05', description: 'Maren leaves, saying she will be at the office half the night.', actors: ['maren'] },
    { time: '22:15', description: 'Aksel leaves for the Skipper bar at the harbour.', actors: ['aksel'] },
    { time: '22:16', description: 'Elin crosses the causeway onto the point.', actors: ['p-elin'] },
    { time: '22:29', description: 'Maren crosses onto the point in company estate SL-1.', actors: ['maren'] },
    { time: '22:33', description: 'Aksel rings Elin from the Skipper; again at 22:47. She does not answer.', actors: ['aksel'] },
    { time: '22:35', description: 'At the harbour MS Skarven’s stern line parts. The port officer rings Henrik three times; no answer.', actors: ['p-rune', 'henrik'] },
    { time: '22:38', description: 'Elin tells Maren: Nordvik on Monday, Lisbon on the 14th. “You never had a life, Maren. That isn’t my fault.”', actors: ['p-elin', 'maren'] },
    { time: '22:48', description: 'Aksel pays at the Skipper and drives off, drunk, at 22:50.', actors: ['aksel'] },
    { time: '22:50', description: 'At the top of the stairs Maren takes Elin by the arm; Elin goes over against the balusters and down the stairs. Her heart stops.', actors: ['maren', 'p-elin'] },
    { time: '23:13', description: 'Maren folds the runner at the top into a trip, washes her mug, unlocks Elin’s phone (she set the code) and at 23:14 forwards the 16 October voice note to “Mum”. She leaves the phone on the third step.', actors: ['maren'] },
    { time: '23:18', description: 'SL-1 crosses back to town. 23:20 the causeway barrier comes down.', actors: ['maren'] },
    { time: '23:31', description: 'Aksel reaches the lowered barrier, sits there and turns back at 23:38.', actors: ['aksel'] },
    { time: '23:52', description: 'SL-1 enters the harbour gate. 23:55 Maren on the quay, wet through; tells the port officer she has been in the office since ten.', actors: ['maren', 'p-rune'] },
    { time: 'Sat 07:36', description: 'The causeway is open. Aksel drives out to say sorry and finds Elin at 07:40.', actors: ['aksel'] },
  ],
  // W31-D: the debrief's reconstruction, beat by beat (the same story as the narrative below)
  beats: [
    {
      time: L('16 October 23:02', '16 Ekim 23:02'), place: 'loc-vm-cottage', who: ['maren', 'p-elin'],
      text: L(
        'After the board Maren drives Elin home. At the cottage door she holds Elin’s phone: “It’s me. I’m safe, I’m home.” On the second take the 23:00 ferry blows. It goes to Ida.',
        'Yönetim kurulundan sonra Maren, Elin’i eve bırakıyor. Evin kapısında Elin’in telefonunu o tutuyor: “Benim. Eve vardım, iyiyim.” İkinci kayıtta 23:00 feribotu düdük çalıyor. Mesaj Ida’ya gidiyor.',
      ),
      clues: [
        { label: L('Maren held the phone, two takes', 'Telefonu Maren tuttu, iki kayıt'), ids: ['f-vm-maren-recorded', 'f-vm-board-drove', 'ev-vm-minutes'] },
        { label: L('That night the 23:00 sailed on time', 'O gece 23:00 seferi vaktinde kalktı'), ids: ['f-vm-sailed-1610'] },
        { label: L('The Ølund’s horn on the message', 'Mesajda Ølund’un düdüğü'), ids: ['f-vm-horn-olund', 'f-vm-horn', 'ev-vm-voicemail'] },
      ],
    },
    {
      time: L('Friday 21:40', 'Cuma 21:40'), place: 'loc-vm-house', who: ['maren', 'p-elin'],
      text: L(
        'At Sigrid’s seventieth Elin has told Aksel: Nordvik on Monday, then Lisbon. At 21:40 Maren cancels the 23:00 sailing by phone, for the storm. Elin leaves at 21:45.',
        'Sigrid’in yetmişinci yaş gününde Elin, Aksel’e söylemiş: pazartesi Nordvik, sonra Lizbon. 21:40’ta Maren 23:00 seferini fırtına yüzünden telefonla iptal ediyor. Elin 21:45’te çıkıyor.',
      ),
      clues: [
        { label: L('The 23:00 cancelled at 21:40', '23:00 seferi 21:40’ta iptal'), ids: ['f-vm-ferry-cancelled', 'ev-vm-harbourlog', 'f-vm-gale'] },
        { label: L('The notice, signed by Maren', 'Maren imzalı iptal duyurusu'), ids: ['f-vm-notice-maren'] },
        { label: L('Her 60 % to Nordvik on Monday', 'Yüzde altmışı pazartesi Nordvik’e'), ids: ['f-vm-nordvik', 'ev-vm-letter', 'f-vm-tell-tonight'] },
      ],
    },
    {
      time: L('Friday 22:29', 'Cuma 22:29'), place: 'loc-vm-causeway', who: ['maren'],
      text: L(
        'Behind Elin, a dark estate with a white ship on its door crosses onto the point. Henrik’s is inside the harbour gate. This one is Maren’s.',
        'Elin’in ardından, kapısında beyaz bir gemi olan koyu renk bir steyşın buruna geçiyor. Henrik’inki liman kapısının içinde. Bu, Maren’in arabası.',
      ),
      clues: [
        { label: L('A second car onto the point at 22:29', '22:29’da buruna ikinci bir araba'), ids: ['f-vm-in-2229', 'ev-vm-barrierlog'] },
        { label: L('A ship emblem on the front door', 'Ön kapıda bir gemi amblemi'), ids: ['f-vm-emblem', 'ev-vm-stills', 'f-vm-two-estates'] },
        { label: L('SL-2 at the harbour from 17:48', 'SL-2 17:48’den beri limanda'), ids: ['f-vm-sl2-1748', 'ev-vm-nightbook'] },
      ],
    },
    {
      time: L('Friday 22:38', 'Cuma 22:38'), place: 'loc-vm-cottage', who: ['p-elin', 'maren'],
      text: L(
        'Two mugs of tea on the kitchen table. Elin tells her: Nordvik on Monday, Lisbon on the 14th. At the top of the stairs: “You never had a life, Maren. That isn’t my fault.”',
        'Mutfak masasında iki kupa çay. Elin anlatıyor: pazartesi Nordvik, ayın 14’ünde Lizbon. Merdivenin başında da: “Senin hiç hayatın olmadı, Maren. Bu benim suçum değil.”',
      ),
      clues: [
        { label: L('Two tea rings, one mug washed', 'İki çay halkası, yıkanmış bir kupa'), ids: ['f-vm-rings', 'f-vm-mug-washed'] },
        { label: L('Her pulse at 118–132, not one step', 'Nabzı 118–132, tek adım yok'), ids: ['f-vm-watch-spike', 'ev-vm-watchlog'] },
      ],
    },
    {
      time: L('Friday 22:50', 'Cuma 22:50'), place: 'loc-vm-cottage', who: ['maren', 'p-elin'],
      text: L(
        'Maren takes her by the arm to make her look at her. Elin goes against the balusters and down the stairs. Her watch records one last pulse.',
        'Maren yüzüne baksın diye onu kolundan tutuyor. Elin tırabzan dikmelerine çarpıp merdivenden aşağı düşüyor. Saati son bir nabız kaydediyor.',
      ),
      clues: [
        { label: L('Four bruises and a thumb on her arm', 'Kolunda dört morluk ve bir başparmak izi'), ids: ['f-vm-grip', 'ev-vm-autopsy'] },
        { label: L('Two balusters cracked outwards', 'Dışa doğru çatlamış iki dikme'), ids: ['f-vm-balusters'] },
        { label: L('Last pulse at 22:50', 'Son nabız 22:50’de'), ids: ['f-vm-watch-2250', 'ev-vm-watchlog'] },
      ],
    },
    {
      time: L('Friday 23:13', 'Cuma 23:13'), place: 'loc-vm-cottage', who: ['maren'],
      text: L(
        'She folds the runner into a trip and washes her mug. She unlocks Elin’s phone with the code she chose for it, and at 23:14 forwards the old voice note to “Mum”.',
        'Yolluğu ayak takılmış gibi katlıyor, kendi kupasını yıkıyor. Şifresini kendisinin seçtiği telefonun kilidini açıyor; 23:14’te eski sesli mesajı “Annem”e iletiyor.',
      ),
      clues: [
        { label: L('The runner folded, its underlay flat', 'Yolluk katlanmış, altlığı yerinde'), ids: ['f-vm-rug'] },
        { label: L('Unlocked 23:13, “Forwarded” 23:14', '23:13’te kilit açıldı, 23:14’te “İletildi”'), ids: ['f-vm-unlock-2313', 'f-vm-forwarded', 'f-vm-original-ida', 'ev-vm-extract'] },
        { label: L('Maren’s thumb, last on the screen', 'Ekrandaki son başparmak izi Maren’in'), ids: ['f-vm-print-maren', 'ev-vm-printreport'] },
      ],
    },
    {
      time: L('Friday 23:18', 'Cuma 23:18'), place: 'loc-vm-harbour', who: ['maren', 'p-rune'],
      text: L(
        'She crosses back two minutes before the barrier comes down. At 23:55 she walks onto the quay wet through and says she has been in the office since ten.',
        'Bariyer inmeden iki dakika önce geri geçiyor. 23:55’te sırılsıklam rıhtıma çıkıyor ve saat ondan beri ofiste olduğunu söylüyor.',
      ),
      clues: [
        { label: L('A car off the point at 23:18', '23:18’de burundan çıkan bir araba'), ids: ['f-vm-out-2318', 'f-vm-closed-2320'] },
        { label: L('The office dark and locked at 23:00', 'Ofis 23:00’te karanlık ve kilitli'), ids: ['f-vm-office-dark'] },
        { label: L('SL-1 through the gate at 23:52', 'SL-1 23:52’de liman kapısında'), ids: ['f-vm-sl1-2352', 'f-vm-wet-2355'] },
      ],
    },
    {
      time: L('Friday night', 'Cuma gecesi'), place: 'loc-vm-causeway', who: ['aksel', 'henrik'],
      text: L(
        'The others hide smaller things. Aksel drove drunk and sat at the lowered barrier. Henrik slept through the storm in the Ølund’s mess. Ida owed Elin eighteen thousand euros.',
        'Ötekiler daha küçük şeyler saklıyor. Aksel sarhoş araba kullanmış, inik bariyerin önünde oturup kalmış. Henrik fırtınayı Ølund’un mürettebat salonunda uyuyarak geçirmiş. Ida, Elin’e on sekiz bin avro borçlu.',
      ),
      clues: [
        { label: L('A pickup at the barrier, 23:31 to 23:38', 'Bariyerde bir kamyonet, 23:31’den 23:38’e'), ids: ['f-vm-pickup-2331', 'f-vm-barrier-2331', 'f-vm-cans'] },
        { label: L('A cap marked H. A. in the mess', 'Salonda içi H. A. yazılı bir kasket'), ids: ['f-vm-mess', 'f-vm-henrik-asleep', 'f-vm-noanswer'] },
        { label: L('€18,000, due back by 1 December', '1 Aralık’a kadar ödenecek 18.000 avro'), ids: ['f-vm-loan', 'ev-vm-loan'] },
      ],
    },
    {
      time: L('Since 2011', '2011’den beri'), place: 'loc-vm-house', who: ['maren'], motive: true,
      text: L(
        'Why: at nineteen Maren gave up the Copenhagen Conservatory and stayed to run Sundby Line. Their father left Elin sixty per cent and her twenty. Nordvik kept the boats, not her.',
        'Neden: Maren on dokuz yaşında Kopenhag Konservatuvarı’ndan vazgeçip Sundby Hattı’nın başında kaldı. Babaları yüzde altmışı Elin’e, yirmisini ona bıraktı. Nordvik gemileri tutuyordu, Maren’i değil.',
      ),
      clues: [
        { label: L('A place at the Conservatory, given up', 'Bırakılan konservatuvar yeri'), ids: ['f-vm-conservatory', 'ev-vm-photo'] },
        { label: L('Sixty per cent to Elin, twenty to Maren', 'Yüzde altmış Elin’e, yirmi Maren’e'), ids: ['f-vm-father-split'] },
        { label: L('Nordvik keeps the boats, not the management', 'Nordvik gemileri tutuyor, yönetimi değil'), ids: ['f-vm-md-out', 'ev-vm-letter'] },
      ],
    },
  ],
  narrative: [
    L(
      'When their father died, Maren Sundby was nineteen and had a place at the Copenhagen Conservatory. She stayed. For fifteen years she ran the office, then the company, then her mother’s pills and her little sister. Their father left Elin sixty per cent of Sundby Line and Maren twenty: Maren would have the company anyway, he said.',
      'Babaları öldüğünde Maren Sundby on dokuz yaşındaydı ve Kopenhag Konservatuvarı’nda bir yeri vardı. Kaldı. On beş yıl boyunca önce ofisi, sonra şirketi, sonra annesinin ilaçlarını ve küçük kardeşini çekip çevirdi. Babaları Sundby Hattı’nın yüzde altmışını Elin’e, yirmisini Maren’e bıraktı: şirket nasılsa Maren’de kalacak, demişti.',
    ),
    L(
      'In November Elin signed a letter of intent: her shares to Nordvik Shipping on Monday, which kept the boats and not the people who ran them, and a one-way ticket to Lisbon. She told Aksel at her mother’s birthday dinner, and asked her sister to come out to the point afterwards.',
      'Kasımda Elin bir niyet mektubu imzaladı: hisseleri pazartesi Nordvik Denizcilik’e geçecekti; Nordvik gemileri tutuyor, onları yönetenleri tutmuyordu. Bir de Lizbon’a tek yön bir bilet. Aksel’e annesinin doğum günü yemeğinde söyledi; ablasından da yemekten sonra buruna gelmesini istedi.',
    ),
    L(
      'Maren drove onto the point at 22:29. Over tea Elin told her, and at the top of the stairs she said: “You never had a life, Maren. That isn’t my fault.” Maren took her by the arm to make her look at her. Elin went against the balusters and down the stairs. Her watch recorded her last pulse at 22:50.',
      'Maren 22:29’da buruna geçti. Çay içerken Elin anlattı; merdivenin başında da şunu söyledi: “Senin hiç hayatın olmadı, Maren. Bu benim suçum değil.” Maren yüzüne baksın diye onu kolundan tuttu. Elin tırabzan dikmelerine çarpıp merdivenden aşağı düştü. Saati son nabzını 22:50’de kaydetti.',
    ),
    L(
      'Maren knew the causeway would close at 23:20; she reads the tide tables every day. If Elin was home and alive after Maren had gone, and then alone on the point all night, it was an accident. She folded the runner at the top into a trip, washed her mug, unlocked Elin’s phone with the code she had chosen for it, and forwarded one message to their mother: the voice note she had held the phone for, at that same door, three weeks before.',
      'Maren geçidin 23:20’de kapanacağını biliyordu; gelgit çizelgelerini her gün okur. Elin, Maren gittikten sonra evde ve sağ olursa, sonra da bütün gece burunda yalnız kalırsa, bu bir kaza olurdu. Üstteki yolluğu ayak takılmış gibi katladı, kendi kupasını yıkadı, Elin’in telefonunu onun için kendi seçtiği şifreyle açtı ve annesine tek bir mesaj iletti: üç hafta önce aynı kapının önünde telefonu kendisinin tuttuğu sesli mesajı.',
    ),
    L(
      'She never listened to what was behind the voice. On 16 October the 23:00 ferry sailed and blew its horn as it passed the point; on 6 November it was cancelled, in her own name, and a gale was blowing. The message is calm and the ship is in it.',
      'Sesin arkasında ne olduğunu hiç dinlemedi. 16 Ekim’de saat 23:00 feribotu kalkmış, burnun önünden geçerken düdüğünü çalmıştı. 6 Kasım’da ise sefer, kendi imzasıyla iptal edilmişti ve dışarıda fırtına uğulduyordu. Mesaj sakin, gemi de içinde.',
    ),
    L(
      'She crossed back at 23:18, two minutes before the barrier, and came onto the quay at 23:55, soaked, saying she had been in the office since ten. Everyone else lied for smaller reasons: Aksel drove drunk and was stuck at the barrier, Henrik slept through the storm in the Ølund’s mess, Ida owed Elin eighteen thousand euros and had the message on her own phone. None of those lies was the murder.',
      'Bariyerden iki dakika önce, 23:18’de geri geçti; 23:55’te sırılsıklam rıhtıma çıktı ve saat ondan beri ofiste olduğunu söyledi. Ötekiler daha küçük sebeplerle yalan söyledi: Aksel sarhoş araba kullanmış ve bariyerde kalmıştı, Henrik fırtınayı Ølund’un mürettebat salonunda uyuyarak geçirmişti, Ida Elin’e on sekiz bin avro borçluydu ve mesaj kendi telefonunda duruyordu. Bu yalanların hiçbiri cinayet değildi.',
    ),
  ],
};

export const people: CaseDefinition['people'] = [
  {
    id: 'p-elin', name: 'Elin Sundby', role: L('Victim', 'Maktul'),
    description: L(
      '31. Quick, funny, restless; sixty per cent of a ferry company she never wanted to run. Lived alone in the keeper’s cottage on Skarnes Point and liked to hear the late ferry go by.',
      '31 yaşında. Hazırcevap, komik, yerinde duramayan biri; hiç yönetmek istemediği bir feribot şirketinin yüzde altmışı ondaydı. Skarnes Burnu’ndaki bekçi evinde tek başına yaşıyor, gece feribotunun geçişini dinlemeyi seviyordu.',
    ),
  },
  {
    id: 'p-sigrid', name: 'Sigrid Sundby', role: L('Elin’s mother', 'Elin’in annesi'),
    description: L(
      '70 on Friday. Widowed fifteen years, unwell for longer; chairs the Sundby Line board from her armchair. Got the 23:14 message and went to bed happy.',
      'Cuma günü yetmiş yaşına girdi. On beş yıldır dul, daha uzun zamandır hasta; Sundby Hattı’nın yönetim kurulunu koltuğundan yönetiyor. 23:14 mesajını alıp mutlu mutlu yattı.',
    ),
  },
  {
    // listed once the night book names him: on the cast from the start he pointed at the harbour before the case did
    id: 'p-rune', name: 'Rune Hals', role: L('Night port officer, Hallstedt harbour', 'Gece liman memuru, Hallstedt limanı'), hiddenUntilMet: true,
    description: L('Keeps the harbour gate and the night book. Writes down everything; that is what the book is for.', 'Liman kapısına ve gece defterine o bakar. Her şeyi yazar; defter bunun için var.'),
  },
];
