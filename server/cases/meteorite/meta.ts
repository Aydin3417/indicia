// SERVER-ONLY. Case 005 — "Nothing Was Stolen" / "Hiçbir Şey Çalınmadı": meta, briefing, truth, people.
// All people, places and companies are fictional. The body is never shown.
//
// The killer's plan, in his own head (VOICE_GUIDE §4.4): the committee closes the meteorite gallery on Thursday
// unless it holds "an object of national significance". The Brunnsvik slice, the first fall ever seen on this coast,
// was lost in the 1974 flood. Simon had the museum's own common Muonionalusta slice, M-0390, trimmed and etched to
// look like it. To make it "turn up" he needed a full count that nobody would question, so on Monday night he let
// himself in at the loading bay, opened every case with a key that had been lost in July, forced the fire door from
// the inside and went home. The insurer ordered the count. He let M-0390 be counted on Wednesday in drawer 6, moved
// it that night, painted over its number and laid it out in drawer 9 himself on Thursday before the photographer
// came: 214 of 214, the register whole for the first time since 1974. On Friday Vera put two of Nora's photographs
// side by side and read 390 on both. She rang him. In the store she said she would ring the committee in the
// morning. He shut the door, leaned on it and pressed the purge he had switched the alarm off for on Monday. Then
// he took the two prints from her desk and left the bay unlocked for whoever had been waiting in the van.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const METEORITE_ID = 'meteorite-gallery';

export const meta: CaseDefinition['meta'] = {
  title: L('Nothing Was Stolen', 'Hiçbir Şey Çalınmadı'),
  caseNumber: 'HCID 52-1128',
  category: L('Homicide · fraud', 'Cinayet · sahtecilik'),
  difficulty: 'advanced',
  durationMinutes: [50, 80],
  tagline: L(
    'Someone broke into a museum, opened every case… and took nothing. Three days later the curator is dead.',
    'Biri müzeye girip bütün vitrinleri açtı… ve hiçbir şey almadı. Üç gün sonra küratör ölü bulundu.',
  ),
  synopsis: L(
    'On Tuesday night someone opened every case in the meteorite gallery of the Hallstedt Natural History Museum and took nothing. ' +
      'The insurer ordered a recount, and the recount turned up a treasure lost since 1974. ' +
      'On Friday night the keeper of the collection died in a store full of nitrogen. It looks like an accident. She was the most careful person in the building.',
    'Salı gecesi biri Hallstedt Doğa Tarihi Müzesi’nin göktaşı salonundaki bütün vitrinleri açtı ve hiçbir şey almadı. ' +
      'Sigorta şirketi koleksiyonun yeniden sayılmasını istedi; sayımda 1974’ten beri kayıp bir hazine çıktı. ' +
      'Cuma gecesi koleksiyonun küratörü azotla dolu bir depoda öldü. Kaza gibi görünüyor. Oysa binadaki en dikkatli insan oydu.',
  ),
  // the third Detective Plus case (wave 14)
  tier: 'plus',
  contentStatus: 'final',
  crime: 'murder',
  setting: L(
    'Hallstedt Natural History Museum, Ostkai 6, next door to the Maritime Museum. The meteorite gallery, the iron dry store in the basement, the offices.',
    'Hallstedt Doğa Tarihi Müzesi, Ostkai 6; Denizcilik Müzesi’nin hemen yanı. Göktaşı salonu, bodrumdaki demir göktaşları için kuru depo, ofisler.',
  ),
};

export const briefing: CaseDefinition['briefing'] = {
  issuedBy: L('Hallstedt Criminal Investigation Department — Serious Crime Desk', 'Hallstedt Emniyet Müdürlüğü — Ağır Suçlar Büro Amirliği'),
  date: L('Saturday 28 November', '28 Kasım Cumartesi'),
  location: L('Hallstedt Natural History Museum, Ostkai 6', 'Hallstedt Doğa Tarihi Müzesi, Ostkai 6'),
  victim: {
    personId: 'p-vera',
    summary: L(
      'Dr Vera Lindahl, 61. Keeper of the meteorite collection for twenty-nine years. Found dead on the floor of the iron dry store, a basement room flushed with nitrogen every night.',
      'Dr. Vera Lindahl, 61 yaşında. Yirmi dokuz yıldır göktaşı koleksiyonunun küratörü. Her gece azotla doldurulan bodrumdaki demir deposunun zemininde ölü bulundu.',
    ),
  },
  incidentReport: [
    L(
      'In the early hours of Tuesday 24 November the gallery fire door alarm went off. The night guard found all fourteen cases open and nothing missing. It was filed as a failed burglary.',
      '24 Kasım Salı sabaha karşı salonun yangın kapısının alarmı çaldı. Gece bekçisi on dört vitrinin hepsini açık buldu; eksik bir şey yoktu. Olay başarısız bir hırsızlık girişimi diye kayda geçti.',
    ),
    L(
      'The insurer then ordered a full count of the collection. On Thursday the count found M-0412, the Brunnsvik slice, written off as lost in the flood of 1974.',
      'Bunun üzerine sigorta şirketi koleksiyonun baştan sona sayılmasını istedi. Perşembe günü sayımda, 1974 selinde kaybolduğu kabul edilen M-0412, yani Brunnsvik dilimi bulundu.',
    ),
    L(
      'At 05:40 on Saturday the night guard, Nils Brekke, found Dr Lindahl in the iron dry store. The store’s oxygen alarm had been switched off since Monday.',
      'Cumartesi sabahı 05:40’ta gece bekçisi Nils Brekke, Dr. Lindahl’ı demir deposunda buldu. Deponun oksijen alarmı pazartesiden beri kapalıydı.',
    ),
  ],
  preliminaryFindings: [
    L(
      'The duty doctor sees no injury: she went into the store during the night purge and the nitrogen did the rest. The coroner’s officer will sign it as an accident on Monday unless you give him a reason not to.',
      'Nöbetçi hekim bir yara görmüyor: gece azot basılırken depoya girmiş, gerisini azot yapmış. Aksi için bir sebep göstermezsen adli tıp memuru pazartesi bunu kaza diye imzalayacak.',
    ),
    L(
      'On Monday at ten the museum announces the Brunnsvik to the press. On Thursday the city’s culture committee votes on the future of the meteorite gallery.',
      'Pazartesi saat onda müze Brunnsvik’i basına duyuruyor. Perşembe günü belediyenin kültür komisyonu göktaşı salonunun geleceğini oylayacak.',
    ),
  ],
  knownWitnesses: ['p-nils'],
  objectives: [
    L('Find out how Vera Lindahl died.', 'Vera Lindahl’ın nasıl öldüğünü bul.'),
    L('Find out why someone broke in and took nothing.', 'Birinin neden içeri girip hiçbir şey almadığını bul.'),
    L('If somebody killed her: who, how and why. Prove it before Monday.', 'Biri öldürdüyse: kim, nasıl ve neden? Pazartesiden önce kanıtla.'),
  ],
  startingEvidence: ['ev-mt-incident', 'ev-mt-nils', 'ev-mt-doctor', 'ev-mt-insurer', 'ev-mt-pcnote', 'ev-mt-key'],
  startingStatements: ['s-mt-nils'],
  startingFacts: ['f-mt-found-0540', 'f-mt-cases-open'],
};

export const truth: CaseDefinition['truth'] = {
  killerId: 'simon',
  motiveId: 'm-mt-gallery',
  methodId: 'x-mt-purge',
  weaponEvidenceId: 'ev-mt-purgelog',
  timeOfDeath: { from: '21:46', to: '22:07', actual: '21:50' },
  events: [
    { time: 'Jul', description: 'Nora Falk loses gallery case key G-3 at the harbour festival and does not report it. In August Simon finds it in the staff kitchen and keeps it.', actors: ['nora', 'simon'] },
    { time: 'Sep', description: 'The culture committee’s report: the meteorite collection "holds no object of national significance". Vote on closing the gallery and selling the collection set for Thursday 3 December.', actors: [] },
    { time: '14 Oct', description: 'Simon takes M-0390, a common Muonionalusta slice, to Konrad Wiik’s workshop: trimmed to 212 g (the Brunnsvik’s weight in the 1881 register) and etched "old style". Cash. Konrad does not ask.', actors: ['simon', 'konrad'] },
    { time: 'Mon 23 Nov', description: 'The dry store’s oxygen alarm gives false alarms. Simon pulls its fuse, books an engineer for Monday 30 November and emails all staff; a notice goes on the door.', actors: ['simon'] },
    { time: 'Tue 01:40', description: 'Simon lets himself in at the loading bay (key lock, no card reader), opens all fourteen gallery cases with key G-3, leaves it in the last lock, forces the fire door from the inside (02:10) and leaves through it.', actors: ['simon'] },
    { time: 'Tue 02:24', description: 'Nils Brekke, on his round from the Maritime Museum, finds the cases open. Nothing missing. The insurer makes renewal on 1 December conditional on a full count.', actors: ['p-nils'] },
    { time: 'Wed 10:12', description: 'Recount, drawer 6: M-0390 counted and photographed by Nora (IMG_4471); the number painted on its edge reads 390.', actors: ['nora', 'simon'] },
    { time: 'Wed night', description: 'Simon moves M-0390 to drawer 9, paints its number over with black lacquer and lays it out with an 1880s catalogue card he has written in iron-gall ink.', actors: ['simon'] },
    { time: 'Thu 08:05', description: 'Simon has laid out drawer 9 at 07:40. Nora photographs "M-0412 Brunnsvik — found" (IMG_4630); her raking flash shows 390 under the lacquer. Count: 214 of 214.', actors: ['simon', 'nora'] },
    { time: 'Fri 19:05', description: 'Astrid visits her mother; they argue about Toronto. 19:40 she signs out; taxi home.', actors: ['astrid', 'p-vera'] },
    { time: 'Fri 20:28', description: 'Nora cards in for a private photo job in the studio.', actors: ['nora'] },
    { time: 'Fri 20:41', description: 'Vera prints IMG_4471 and IMG_4630.', actors: ['p-vera'] },
    { time: 'Fri 20:50', description: 'Vera rings Konrad Wiik: did he etch a slice for Simon in October? Come to the bay at half past nine.', actors: ['p-vera', 'konrad'] },
    { time: 'Fri 21:15', description: 'Nora sees Vera at her desk with the two prints; Vera asks who laid out drawer 9. "Simon."', actors: ['nora', 'p-vera'] },
    { time: 'Fri 21:19', description: 'Konrad’s van at the loading bay, engine running. 21:22 Nora cards out and takes her prints to the jeweller on Storgata (21:40).', actors: ['konrad', 'nora'] },
    { time: 'Fri 21:24', description: 'Vera rings Simon’s mobile: come in now. She unlocks the loading bay.', actors: ['p-vera', 'simon'] },
    { time: 'Fri 21:31', description: 'Simon’s phone joins the staff Wi-Fi from the quay. 21:33 he goes in at the bay on foot, a striped museum umbrella up; Konrad sees him from the van.', actors: ['simon', 'konrad'] },
    { time: 'Fri 21:38', description: 'Vera and Simon in the dry store at drawers 6 and 9. She will ring the committee and the insurer in the morning.', actors: ['p-vera', 'simon'] },
    { time: 'Fri 21:46', description: 'Simon steps out, shuts the door and leans on it. 21:47 he starts the purge by hand from the outside panel. She beats on the door. 21:50 oxygen 4 %.', actors: ['simon', 'p-vera'] },
    { time: 'Fri 21:58', description: 'Konrad rings Vera’s mobile (it rings on her desk) and drives off.', actors: ['konrad'] },
    { time: 'Fri 22:00', description: 'Simon wipes the purge button, takes the two prints from Vera’s desk and leaves by the bay at 22:04, unlocked.', actors: ['simon'] },
    { time: 'Fri 22:40', description: 'Nils finds the loading bay unlocked and locks it.', actors: ['p-nils'] },
    { time: 'Sat 05:40', description: 'Nils sees the store lamp on through the bay window and finds her.', actors: ['p-nils'] },
  ],
  narrative: [
    L(
      'In September the city’s culture committee wrote that the meteorite collection held “no object of national significance”. On Thursday 3 December it would vote to close the gallery Simon Ekdahl had built and sell the irons to pay for a roof.',
      'Eylülde belediyenin kültür komisyonu, göktaşı koleksiyonunda “ulusal önemi olan tek bir parça bile bulunmadığını” yazdı. 3 Aralık Perşembe günü, Simon Ekdahl’ın kurduğu salonu kapatıp bir çatı tamiri için demir göktaşlarını satmayı oylayacaktı.',
    ),
    L(
      'There had been one such object: the Brunnsvik slice, the first meteorite ever seen to fall on this coast, lost in the flood of 1974. In October Simon had the museum’s own common Muonionalusta slice, M-0390, trimmed to the Brunnsvik’s weight and etched to look old.',
      'Böyle bir parça bir zamanlar vardı: bu kıyıda düştüğü görülen ilk göktaşı olan Brunnsvik dilimi, 1974 selinde kaybolmuştu. Ekimde Simon, müzenin kendi sıradan Muonionalusta dilimini, M-0390’ı, Brunnsvik’in ağırlığına göre kestirip eski görünsün diye dağlattı.',
    ),
    L(
      'To make it turn up he needed a count nobody would question. On Monday night he opened every case with a key Nora had lost in July and forced the fire door from the inside. The insurer ordered the count. He let M-0390 be counted in drawer 6 on Wednesday, painted over its number that night and laid it out in drawer 9 himself on Thursday: 214 of 214.',
      'Parçanın “ortaya çıkması” için kimsenin sorgulamayacağı bir sayım gerekiyordu. Pazartesi gecesi, Nora’nın temmuzda kaybettiği bir anahtarla bütün vitrinleri açtı ve yangın kapısını içeriden zorladı. Sigorta şirketi sayım istedi. M-0390’ın çarşamba günü 6 numaralı çekmecede sayılmasına göz yumdu, o gece numarasını boyayla kapattı ve perşembe sabahı 9 numaralı çekmeceyi kendi eliyle hazırladı: 214’te 214.',
    ),
    L(
      'Vera Lindahl found the count too good. On Friday she put two of Nora’s photographs side by side and read 390 on both. She rang Konrad Wiik, who had done the etching, and then Simon. In the dry store she told him she would ring the committee in the morning. He stepped out, shut the door, leaned on it and started the purge by hand.',
      'Vera Lindahl sayımı fazla kusursuz buldu. Cuma günü Nora’nın iki fotoğrafını yan yana koydu ve ikisinde de 390 okudu. Dağlamayı yapan Konrad Wiik’i, sonra da Simon’u aradı. Kuru depoda ona, sabah komisyonu arayacağını söyledi. Simon dışarı çıktı, kapıyı kapadı, sırtını dayadı ve azotu elle başlattı.',
    ),
    L(
      'He wiped the button, took the two prints from her desk and left the bay unlocked: let the dealer who had sat outside in his van explain that. He never thought of the network that remembered his phone, the drips his umbrella left on the floor, or Nora’s flash, which reads paint the way Vera did.',
      'Düğmeyi sildi, iki fotoğrafı masasından aldı ve yükleme kapısını açık bıraktı: dışarıda minibüsünde oturan satıcı açıklasın bakalım. Telefonunu hatırlayan ağı, şemsiyesinin yerde bıraktığı damlaları, boyanın altını Vera gibi okuyan Nora’nın flaşını hiç düşünmedi.',
    ),
    L(
      'Everyone else lied for smaller reasons: Nora used the studio for a private job and had lost the key, Astrid could not bear that her last words to her mother were a quarrel, and Konrad had etched a fake and sat outside in his van. None of those lies was the murder.',
      'Ötekiler daha küçük sebeplerle yalan söyledi: Nora stüdyoyu özel bir iş için kullanmış ve anahtarı kaybetmişti; Astrid annesine son sözünün bir kavga olmasına dayanamıyordu; Konrad da bir sahteyi dağlamış ve dışarıda minibüsünde oturmuştu. Bu yalanların hiçbiri cinayet değildi.',
    ),
  ],
};

export const people: CaseDefinition['people'] = [
  {
    id: 'p-vera', name: 'Vera Lindahl', role: L('Victim', 'Maktul'),
    description: L(
      '61. Keeper of meteorites for twenty-nine years. Dry, exact, kind to the young; read an etched iron the way other people read a face. Her hand lens hung on a green cord.',
      '61 yaşında. Yirmi dokuz yıldır göktaşı küratörü. Kuru, titiz, gençlere karşı yumuşak; dağlanmış bir demiri başkalarının yüz okuduğu gibi okurdu. El büyüteci yeşil bir ipe asılıydı.',
    ),
  },
  {
    id: 'p-nils', name: 'Nils Brekke', role: L('Night guard, Ostkai museums (found her)', 'Gece bekçisi, Ostkai müzeleri (onu buldu)'),
    description: L(
      'The Maritime Museum’s night guard. Since the summer he walks both museums on Ostkai, one round an hour. Writes everything in his book.',
      'Denizcilik Müzesi’nin gece bekçisi. Yazdan beri Ostkai’deki iki müzeyi birden geziyor; saatte bir tur. Her şeyi defterine yazar.',
    ),
  },
  {
    id: 'p-bjork', name: 'Lennart Bjørk', role: L('Museum director', 'Müze müdürü'),
    description: L(
      'Sixty-three, tired, fighting the committee with press releases. Wants the Brunnsvik on Monday’s front page.',
      'Altmış üç yaşında, yorgun; komisyonla basın bültenleriyle savaşıyor. Brunnsvik’i pazartesi gazetelerin ilk sayfasında görmek istiyor.',
    ),
  },
];
