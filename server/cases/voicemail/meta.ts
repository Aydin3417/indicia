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
