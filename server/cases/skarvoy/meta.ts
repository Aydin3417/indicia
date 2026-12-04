// SERVER-ONLY. Case 007 — "Night Passage" / "Gece Göçü": meta, briefing, truth, people.
// All people, places and companies are fictional. The body is never shown.
//
// The killer's plan, in her own head (VOICE_GUIDE §4.4): in June 2025 Jorunn Vik climbed the north cliff with Rakel
// Hovde and ringed three peregrine chicks (4A1132–4A1134). The station was broke; in July she took the chicks and sold
// them to a falconer's buyer for sixty thousand kroner, wrote "nest empty, eagle owl" on the nest card, and paid for the
// boat's new engine as an "anonymous donor". She kept the next ring off the string, 4A1135, on her little finger.
// On Monday 5 October a ring came home: 4A1133, read on a falconer's bird at a vet in Abu Dhabi. On Wednesday night, on
// the lighthouse gallery, Rakel told her she would ring the Ringing Centre and the police in the morning. At 22:38 Jorunn
// went back up; at 22:46 she forced Rakel over the rail. Then she sat on the gallery and wrote the rest of the night's
// count in Rakel's boxes, every ten minutes to half past twelve, so that Rakel would be "alive" while Jorunn sat in the
// common room with the volunteer. She did not know the rain would come at 23:15, and she had told the police, when they
// asked about Rakel's notebook, that Rakel's "Cuckoo" was the visiting scientist. She knew the rule of the notebook;
// nobody else did. The Cuckoo was her.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const SKARVOY_ID = 'skarvoy-station';

export const meta: CaseDefinition['meta'] = {
  title: L('Night Passage', 'Gece Göçü'),
  caseNumber: 'HCID 52-1008',
  category: L('Homicide', 'Cinayet'),
  difficulty: 'expert',
  durationMinutes: [60, 90],
  tagline: L(
    'She wrote about everyone on the island as a bird. On the night of the thrushes she fell from her own lighthouse, and her notebook was the only witness.',
    'Adadaki herkesi defterine bir kuş olarak yazardı. Ardıç kuşlarının geçtiği gece kendi fenerinden düştü; tek tanık defteriydi.',
  ),
  synopsis: L(
    'At ten past six on Thursday a volunteer found Rakel Hovde, warden of the Skarvøy bird observatory for thirty-four years, at the foot of the old lighthouse. ' +
      'She had gone up alone, as every autumn night, to count the thrushes passing in the dark. ' +
      'Her count sheet runs until half past twelve. Her notebook names nobody: only birds.',
    'Perşembe sabahı altıyı on geçe gönüllülerden biri, otuz dört yıldır Skarvøy kuş gözlem istasyonunun başında olan Rakel Hovde’yi eski fenerin dibinde buldu. ' +
      'Her sonbahar gecesi olduğu gibi, karanlıkta geçen ardıç kuşlarını saymak için tek başına yukarı çıkmıştı. ' +
      'Sayım kâğıdı gece yarısını yarım saat geçene kadar dolu. Defterinde hiç insan adı yok; yalnızca kuşlar.',
  ),
  // the seventh case (wave 22): the Detective Plus flagship
  tier: 'plus',
  contentStatus: 'final',
  crime: 'murder',
  setting: L(
    'Skarvøy, a low island of heather and juniper seven kilometres off Hallstedt: the old lighthouse, the keeper’s house that is now the bird station, the ringing hut, the jetty and its boat; across the water, the long-stay ward of Hallstedt hospital.',
    'Skarvøy, Hallstedt’in yedi kilometre açığında fundalık ve ardıçla kaplı alçak bir ada: eski fener, artık kuş istasyonu olan fener bekçisinin evi, halkalama kulübesi, iskele ve teknesi; suyun öte yakasında Hallstedt hastanesinin uzun süreli bakım servisi.',
  ),
};

export const briefing: CaseDefinition['briefing'] = {
  issuedBy: L('Hallstedt Criminal Investigation Department — Serious Crime Desk', 'Hallstedt Emniyet Müdürlüğü — Ağır Suçlar Büro Amirliği'),
  date: L('Thursday 8 October', '8 Ekim Perşembe'),
  location: L('Skarvøy bird observatory, Skarvøy, seven kilometres off Hallstedt', 'Skarvøy kuş gözlem istasyonu, Skarvøy, Hallstedt’in yedi kilometre açığı'),
  victim: {
    personId: 'p-rakel',
    summary: L(
      'Rakel Hovde, 63. Ornithologist; warden of the Skarvøy bird observatory since 1992. Found at the foot of the lighthouse below the gallery.',
      'Rakel Hovde, 63 yaşında. Ornitolog; 1992’den beri Skarvøy kuş gözlem istasyonunun müdürü. Fenerin dibinde, balkonun altında bulundu.',
    ),
  },
  incidentReport: [
    L(
      'In the autumn migration the station counts thrushes passing over the island at night, by ear, from the lighthouse gallery. On Wednesday it was Rakel Hovde’s turn, as it usually was.',
      'Sonbahar göçünde istasyon, adanın üstünden geceleyin geçen ardıç kuşlarını fenerin balkonundan, kulakla sayar. Çarşamba gecesi sıra çoğu zaman olduğu gibi Rakel Hovde’deydi.',
    ),
    L(
      'At 06:10 on Thursday the volunteer Liv Sandberg found her at the foot of the tower. The tower door was shut on its latch; the key was in Rakel’s pocket.',
      'Perşembe sabahı 06:10’da gönüllü Liv Sandberg onu kulenin dibinde buldu. Kule kapısı mandalına oturmuş, kapalıydı; anahtar Rakel’in cebindeydi.',
    ),
    L(
      'Four people slept on the island that night: the assistant warden, a visiting scientist, the boatman and the volunteer. The police launch leaves on Saturday at half past four, before Sunday’s storm closes the crossing.',
      'O gece adada dört kişi kaldı: müdür yardımcısı, misafir bir bilim insanı, istasyonun teknecisi ve gönüllü. Polis teknesi cumartesi dört buçukta kalkıyor; pazar günkü fırtına geçişi kapatmadan önce.',
    ),
  ],
  preliminaryFindings: [
    L(
      'The duty doctor sees a fall from a gallery twenty metres up, at night, in a rising wind. The coroner’s officer will sign it as an accident on Saturday unless you give him a reason not to.',
      'Nöbetçi hekim, gece, artan rüzgârda yirmi metre yükseklikteki bir balkondan düşme görüyor. Aksi için bir sebep göstermezsen adli tıp memuru cumartesi günü bunu kaza diye imzalayacak.',
    ),
    L(
      'Rakel kept a field notebook in which no person is ever named. Everyone on the island is a bird.',
      'Rakel’in bir saha defteri vardı; içinde tek bir insanın adı geçmiyor. Adadaki herkes bir kuş.',
    ),
  ],
  knownWitnesses: ['liv'],
  objectives: [
    L('Find out how Rakel Hovde came off the gallery.', 'Rakel Hovde’nin balkondan nasıl düştüğünü bul.'),
    L('Find out who in her notebook is which bird.', 'Defterinde hangi kuşun kim olduğunu bul.'),
    L('If somebody killed her: who, how and why. Prove it before the launch leaves on Saturday.', 'Biri öldürdüyse: kim, nasıl ve neden? Tekne cumartesi kalkmadan kanıtla.'),
  ],
  startingEvidence: ['ev-sv-incident', 'ev-sv-livstmt', 'ev-sv-doctor', 'ev-sv-weather'],
  startingStatements: ['s-sv-liv-found'],
  startingFacts: ['f-sv-found-0610', 'f-sv-jorunn-said'],
};

export const truth: CaseDefinition['truth'] = {
  killerId: 'jorunn',
  motiveId: 'm-sv-rings',
  methodId: 'x-sv-rail',
  weaponEvidenceId: 'ev-sv-tally',
  timeOfDeath: { from: '22:38', to: '22:52', actual: '22:46' },
  events: [
    { time: '14 May 2014', description: 'Jorunn Vik comes to Skarvøy. The first bird Rakel rings that day is a cuckoo; in Rakel’s notebook Jorunn is “the Cuckoo” from then on, by the rule written inside her first notebook (1992).', actors: ['jorunn'] },
    { time: '12 Jun 2025', description: 'Rakel and Jorunn climb the north cliff and ring three peregrine chicks, 4A1132–4A1134. Jorunn keeps the next ring on the string, 4A1135, and wears it on her little finger.', actors: ['jorunn'] },
    { time: 'Jul 2025', description: 'Jorunn takes the chicks and sells them through a buyer in Bergen for 60 000 kroner; writes “nest empty, eagle owl suspected” on the nest card; the money pays for the station boat’s new engine as an “anonymous donation”.', actors: ['jorunn'] },
    { time: 'Mon 5 Oct', description: 'A letter from the Ringing Centre: ring 4A1133 read on a falconer’s bird in Abu Dhabi. On the morning boat: Jorunn (back from town) and Mats Saltvik (to copy the station’s data for his paper).', actors: ['jorunn', 'mats'] },
    { time: 'Wed 21:40', description: 'Jorunn takes Rakel coffee on the gallery. Rakel: tomorrow she rings the Ringing Centre, then the police. Jorunn comes down at 22:02. Rakel starts the count at 22:00. Liv is out on the heath with her recorder (against the rules) from 21:50; Mats starts copying the database in the office at 21:31.', actors: ['jorunn', 'liv', 'mats'] },
    { time: 'Wed 22:36', description: 'Jorunn leaves the ringing hut (light on, door open) and goes back up the tower; the latch at 22:38. Mats walks past the empty hut to the jetty to phone his wife (22:43–22:58). The ward rings Arne at 22:41.', actors: ['jorunn', 'mats', 'arne'] },
    { time: 'Wed 22:46', description: 'On the gallery Jorunn takes Rakel by both arms and forces her backwards over the rail. Rakel catches her hand; the ring 4A1135 comes off on the boards. Liv’s recorder, 400 m away, takes the cry and the fall.', actors: ['jorunn'] },
    { time: 'Wed 22:47', description: 'Jorunn writes the count for 22:50 to 00:30 in Rakel’s boxes, in pencil, falling numbers; she crosses her sevens, as she always has. She takes the thermos, pulls the tower door shut (22:52), and takes the Ringing Centre letter from Rakel’s desk.', actors: ['jorunn'] },
    { time: 'Wed 23:05', description: 'Arne takes the station boat across to the hospital, alone, in the rising gale (ward 23:52–04:30, back 05:25, moored in the dark with half hitches).', actors: ['arne'] },
    { time: 'Wed 23:15', description: 'Rain and a south-westerly gale: no thrush passes after 23:12. 23:25 Liv runs in soaked; Jorunn, in the common room since 23:00, tells her to say the wind woke her. Cribbage until 00:58.', actors: ['liv', 'jorunn'] },
    { time: 'Thu 06:10', description: 'Liv finds Rakel at the foot of the tower. 07:40 the police launch.', actors: ['liv'] },
  ],
  // W31-D: the debrief reconstruction, beat by beat (the motive last)
  beats: [
    {
      time: L('May 2014', 'Mayıs 2014'), place: 'loc-sv-hut', who: ['jorunn', 'p-rakel'],
      text: L(
        'Jorunn Vik comes to Skarvøy. The first bird Rakel rings that day is a cuckoo. By the rule inside Rakel’s first notebook, Jorunn is the Cuckoo from then on.',
        'Jorunn Vik Skarvøy’e geliyor. Rakel’in o gün halkaladığı ilk kuş bir guguk kuşu. İlk defterinin kapağındaki kurala göre Jorunn artık Guguk Kuşu.',
      ),
      clues: [
        { label: L('First bird of 14 May 2014: a cuckoo', '14 Mayıs 2014’ün ilk kuşu: guguk kuşu'), ids: ['f-sv-first-2014', 'ev-sv-archive'] },
        { label: L('The rule inside the 1992 notebook', '1992 defterinin kapağındaki kural'), ids: ['f-sv-rule'] },
        { label: L('Jorunn knew she was the Cuckoo', 'Jorunn Guguk Kuşu olduğunu biliyordu'), ids: ['f-sv-jorunn-knew'] },
      ],
    },
    {
      time: L('Summer 2025', '2025 yazı'), place: 'loc-sv-heath', who: ['jorunn', 'p-rakel'],
      text: L(
        'On the north cliff Rakel and Jorunn ring three peregrine chicks. In July Jorunn sells them for sixty thousand kroner and writes “eagle owl” on the nest card. Ring 4A1135 goes on her little finger.',
        'Kuzey yarda Rakel’le Jorunn üç gökdoğan yavrusunu halkalıyor. Temmuzda Jorunn yavruları altmış bin krona satıyor, yuva kartına “puhu” yazıyor. 4A1135 numaralı halkayı serçe parmağına takıyor.',
      ),
      clues: [
        { label: L('Register: three chicks, R.H. and J.V.', 'Halka defteri: üç yavru, R.H. ve J.V.'), ids: ['f-sv-chicks', 'ev-sv-register', 'f-sv-anchors', 'f-sv-climb-jv'] },
        { label: L('“Eagle owl”, and none since 2011', '“Puhu” yazmış; 2011’den beri puhu yok'), ids: ['f-sv-nest-jv', 'f-sv-no-owl'] },
        { label: L('4A1135 missing from the string', 'Dizide 4A1135 eksik'), ids: ['f-sv-string-gap'] },
      ],
    },
    {
      time: L('Monday', 'Pazartesi'), place: 'loc-sv-house', who: ['p-rakel', 'jorunn'],
      text: L(
        'A ring comes home: 4A1133, read on a falconer’s bird in Abu Dhabi. The letter lies on Rakel’s desk. The same morning Jorunn comes back from town on the boat, with Mats.',
        'Bir halka eve dönüyor: 4A1133, Abu Dabi’de bir şahincinin kuşunda okunmuş. Mektup Rakel’in masasında duruyor. Aynı sabah Jorunn kasabadan tekneyle dönüyor, yanında Mats.',
      ),
      clues: [
        { label: L('4A1133 read in Abu Dhabi', '4A1133 Abu Dabi’de okundu'), ids: ['f-sv-recovery', 'ev-sv-recovery', 'f-sv-nb-home'] },
        { label: L('The Centre’s envelope, empty', 'Merkez’in zarfı, boş'), ids: ['f-sv-envelope', 'ev-sv-envelope'] },
        { label: L('Boat log: J. Vik and M. Saltvik', 'Tekne defteri: J. Vik ve M. Saltvik'), ids: ['f-sv-boat-mon', 'ev-sv-boatlog', 'f-sv-nb-boat'] },
      ],
    },
    {
      time: L('Wednesday 21:40', 'Çarşamba 21:40'), place: 'loc-sv-tower', who: ['jorunn', 'p-rakel'],
      text: L(
        'Jorunn takes Rakel her coffee on the gallery. Rakel tells her: tomorrow she rings the Ringing Centre, then the police. At 22:00 the thrushes begin.',
        'Jorunn, Rakel’in kahvesini balkona götürüyor. Rakel ona söylüyor: yarın önce Halkalama Merkezi’ni, sonra polisi arayacak. 22:00’de ardıç kuşları geçmeye başlıyor.',
      ),
      clues: [
        { label: L('The Cuckoo’s coffee at 21:40', 'Guguk Kuşu’nun 21:40 kahvesi'), ids: ['f-sv-nb-coffee', 'ev-sv-notebook', 'f-sv-jorunn-coffee'] },
        { label: L('“Tomorrow I ring the Centre”', '“Yarın Merkez’i arıyorum”'), ids: ['f-sv-nb-tomorrow'] },
        { label: L('Coffee drunk an hour before death', 'Ölümden bir saat önce içilmiş kahve'), ids: ['f-sv-coffee-stomach', 'ev-sv-autopsy'] },
      ],
    },
    {
      time: L('Wednesday 22:36', 'Çarşamba 22:36'), place: 'loc-sv-hut', who: ['jorunn'],
      text: L(
        'Jorunn leaves the ringing hut with the light on and the door open. Her torch goes along the boardwalk to the tower. At 22:38 the iron latch clangs.',
        'Jorunn halkalama kulübesinden çıkıyor; ışık yanık, kapı açık kalıyor. El feneri tahta yoldan kuleye gidiyor. 22:38’de demir mandal şangırdıyor.',
      ),
      clues: [
        { label: L('A torch from the hut at 22:36', '22:36’da kulübeden çıkan el feneri'), ids: ['f-sv-hut-torch', 'ev-sv-liv2'] },
        { label: L('The hut empty at 22:40', '22:40’ta kulübe boş'), ids: ['f-sv-hut-empty'] },
        { label: L('The latch on the recording, 22:38', 'Kayıtta mandal sesi, 22:38'), ids: ['f-sv-rec-latch', 'ev-sv-recording'] },
      ],
    },
    {
      time: L('Wednesday 22:46', 'Çarşamba 22:46'), place: 'loc-sv-tower', who: ['jorunn', 'p-rakel'],
      text: L(
        'Jorunn takes Rakel by both arms and forces her backwards over the rail. Rakel catches her hand; ring 4A1135 drops on the boards. Four hundred metres off, Liv’s recorder takes the cry.',
        'Jorunn, Rakel’i iki kolundan kavrayıp sırtüstü korkuluğun üstünden itiyor. Rakel onun elini yakalıyor; 4A1135 numaralı halka tahtalara düşüyor. Dört yüz metre ötede Liv’in kayıt cihazı çığlığı alıyor.',
      ),
      clues: [
        { label: L('Two hands, from the front; over backwards', 'İki el, önden; geriye doğru düşmüş'), ids: ['f-sv-grip', 'f-sv-backwards', 'ev-sv-autopsy', 'f-sv-scuffs'] },
        { label: L('A cry and a fall at 22:46', '22:46’da bir çığlık ve düşüş'), ids: ['f-sv-rec-thud', 'ev-sv-recording', 'f-sv-liv-2246'] },
        { label: L('Ring 4A1135, worn on a finger', 'Parmakta taşınmış 4A1135 halkası'), ids: ['f-sv-ring-found', 'ev-sv-ring', 'f-sv-ring-worn', 'f-sv-ring-finger'] },
      ],
    },
    {
      time: L('Wednesday 22:47', 'Çarşamba 22:47'), place: 'loc-sv-tower', who: ['jorunn'],
      text: L(
        'Jorunn sits down with the clipboard and writes the count from 22:50 to 00:30, falling numbers, every seven crossed. She takes the thermos down and pulls the door shut at 22:52.',
        'Jorunn sayım kâğıdını alıp oturuyor; 22:50’den 00:30’a kadar satırları azalan sayılarla dolduruyor, her yedinin ortasına çizgi çekiyor. Termosu alıp iniyor, 22:52’de kapıyı mandalına oturtuyor.',
      ),
      clues: [
        { label: L('Barred sevens from the 22:50 line', '22:50 satırından sonra çizgili yediler'), ids: ['f-sv-sevens', 'ev-sv-tally'] },
        { label: L('Jorunn bars her sevens', 'Jorunn yedilerine çizgi çeker'), ids: ['f-sv-hand-jv'] },
        { label: L('Thrushes counted in the rain', 'Yağmurda sayılmış ardıçlar'), ids: ['f-sv-tally-rain', 'f-sv-rain-2315', 'ev-sv-weather', 'f-sv-rec-quiet', 'f-sv-rain-rule'] },
      ],
    },
    {
      time: L('Wednesday night', 'Çarşamba gecesi'), place: 'loc-sv-jetty', who: ['mats', 'arne', 'liv'],
      text: L(
        'Smaller lies. Mats copies the station’s data and phones his wife from the jetty. Arne takes the boat alone to Eva. Liv runs in soaked at 23:25; Jorunn tells her what to say.',
        'Ötekilerin yalanları daha küçük. Mats istasyonun verilerini kopyalıyor, iskeleden karısını arıyor. Arne tekneyle tek başına Eva’ya geçiyor. Liv 23:25’te sırılsıklam içeri koşuyor; ne diyeceğini Jorunn tembihliyor.',
      ),
      clues: [
        { label: L('Mats on the phone, 22:43 to 22:58', 'Mats 22:43’ten 22:58’e telefonda'), ids: ['f-sv-mast-mats', 'ev-sv-mast', 'f-sv-mats-jetty', 'f-sv-mats-seen', 'ev-sv-arne2'] },
        { label: L('Arne at Eva’s bed, 23:52 to 04:30', 'Arne 23:52’den 04:30’a Eva’nın başında'), ids: ['f-sv-ward-2352', 'f-sv-ward-0430', 'ev-sv-wardlog', 'f-sv-track', 'ev-sv-track', 'f-sv-arne-ward'] },
        { label: L('Liv on the heath; “say the wind woke you”', 'Liv fundalıkta; “rüzgâr uyandırdı de”'), ids: ['f-sv-rec-whisper', 'f-sv-liv-heath', 'f-sv-liv-promise'] },
      ],
    },
    {
      time: L('Since July 2025', 'Temmuz 2025’ten beri'), place: 'loc-sv-house', who: ['jorunn'], motive: true,
      text: L(
        'Why: sixty thousand kroner for three chicks kept the station alive. In the morning Rakel would ring the Centre and the police. Jorunn, who was to have the station this winter, would lose everything.',
        'Neden: üç yavrudan gelen altmış bin kron istasyonu ayakta tutmuştu. Sabah Rakel önce Merkez’i, sonra polisi arayacaktı. Bu kış istasyonu devralacak olan Jorunn her şeyini kaybedecekti.',
      ),
      clues: [
        { label: L('Bergen — 3 chicks — 60 000', 'Bergen — 3 yavru — 60 000'), ids: ['f-sv-buyer', 'f-sv-jorunn-sold', 'f-sv-donation'] },
        { label: L('The Abu Dhabi letter, in her stove', 'Sobasında Abu Dabi mektubu'), ids: ['f-sv-burned'] },
        { label: L('The station, hers this winter', 'İstasyon bu kış onun olacaktı'), ids: ['f-sv-heir'] },
      ],
    },
  ],
  narrative: [
    L(
      'Rakel Hovde named everyone who came to Skarvøy after the first bird she ringed on the day they arrived. She wrote the rule inside her first notebook in 1992 and never told anyone. Jorunn Vik found it, years ago.',
      'Rakel Hovde, Skarvøy’e gelen herkese, geldiği gün halkaladığı ilk kuşun adını verirdi. Kuralı 1992’de ilk defterinin kapağının içine yazmış, kimseye söylememişti. Jorunn Vik onu yıllar önce bulmuştu.',
    ),
    L(
      'In the summer of 2025, with the station broke, Jorunn sold the three peregrine chicks the two of them had ringed on the north cliff, wrote “eagle owl” on the nest card and paid for the boat’s engine with the money. On Monday a ring came home from Abu Dhabi.',
      '2025 yazında, istasyonun kasası boşken Jorunn, ikisinin kuzey yarındaki yuvada halkaladığı üç gökdoğan yavrusunu sattı, yuva kartına “puhu” yazdı ve parayla teknenin motorunu ödedi. Pazartesi günü halkalardan biri Abu Dabi’den geri geldi.',
    ),
    L(
      'On Wednesday night, on the gallery, Rakel told her she would ring the Ringing Centre and the police in the morning. At a quarter to eleven Jorunn went back up and put her over the rail. Then she sat down with the clipboard and wrote the rest of the night’s count herself.',
      'Çarşamba gecesi balkonda Rakel ona sabah Halkalama Merkezi’ni, sonra da polisi arayacağını söyledi. On bire çeyrek kala Jorunn yeniden yukarı çıktı ve onu korkuluktan aşağı attı. Sonra sayım kâğıdını aldı ve gecenin geri kalanını kendisi yazdı.',
    ),
    L(
      'She wrote birds into an hour of rain. She crossed her sevens. And she had already told the police that the Cuckoo in Rakel’s notebook was the scientist from the university.',
      'Yağmurun yağdığı bir saate kuş yazdı. Yedilerinin ortasına çizgi çekti. Polise de Rakel’in defterindeki Guguk Kuşu’nun üniversiteden gelen bilim insanı olduğunu çoktan söylemişti.',
    ),
    L(
      'Every line about the Cuckoo that you read on Thursday — the coffee at twenty to ten, “tomorrow I ring the Centre”, the July chicks and the eagle owl — was about her.',
      'Perşembe günü okuduğun Guguk Kuşu satırlarının hepsi — ona yirmi kala gelen kahve, “yarın Merkez’i arıyorum”, temmuzdaki yavrular ve puhu — onunla ilgiliydi.',
    ),
    L(
      'The others lied for smaller reasons: Mats Saltvik copied the station’s data at night and went out to phone his wife; Arne Rønning took the boat across alone to his dying wife; Liv Sandberg was out on the heath with her recorder. None of their lies was the murder.',
      'Ötekiler daha küçük sebeplerle yalan söyledi: Mats Saltvik gece istasyonun verilerini kopyaladı ve karısını aramak için dışarı çıktı; Arne Rønning ölmek üzere olan karısına tekneyle tek başına geçti; Liv Sandberg kayıt cihazıyla fundalıktaydı. Bu yalanların hiçbiri cinayet değildi.',
    ),
  ],
};

export const people: CaseDefinition['people'] = [
  {
    id: 'p-rakel', name: 'Rakel Hovde', role: L('Victim', 'Maktul'),
    description: L(
      '63. Warden of the Skarvøy bird observatory since 1992. Small, weatherproof, dry; rang the Ringing Centre about every ring that came home. Wrote about people only as birds.',
      '63 yaşında. 1992’den beri Skarvøy kuş gözlem istasyonunun müdürü. Ufak tefek, her havaya dayanıklı, kuru bir mizahı var; geri gelen her halka için Halkalama Merkezi’ni arardı. İnsanlardan yalnızca kuş olarak söz ederdi.',
    ),
  },
  {
    id: 'henny', name: 'Henny Sørli', role: L('Night nurse, long-stay ward (witness)', 'Gece hemşiresi, uzun süreli bakım servisi (tanık)'),
    description: L(
      'A night-ward nurse at Hallstedt hospital. Keeps the ward’s night log to the minute.',
      'Hallstedt hastanesinde gece servisi hemşiresi. Servisin gece defterini dakikası dakikasına tutar.',
    ),
  },
];
