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
    'On Monday night someone opened every case in the meteorite gallery of the Hallstedt Natural History Museum and took nothing. ' +
      'The insurer ordered a recount, and the recount turned up a treasure lost since 1974. ' +
      'On Friday night the keeper of the collection died in a store full of nitrogen. It looks like an accident. She was the most careful person in the building.',
    'Pazartesi gecesi biri Hallstedt Doğa Tarihi Müzesi’nin göktaşı salonundaki bütün vitrinleri açtı ve hiçbir şey almadı. ' +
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
      'Dr. Vera Lindahl, 61 yaşında. Yirmi dokuz yıldır göktaşı koleksiyonunun küratörü. Her gece azotla doldurulan bodrumdaki kuru deponun zemininde ölü bulundu.',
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
      'Cumartesi sabahı 05:40’ta gece bekçisi Nils Brekke, Dr. Lindahl’ı kuru depoda buldu. Deponun oksijen alarmı pazartesiden beri kapalıydı.',
    ),
  ],
  preliminaryFindings: [
    L(
      'The duty doctor sees no injury: she went into the store during the night purge and the nitrogen did the rest. The coroner’s officer will sign it as an accident on Monday unless you give him a reason not to.',
      'Nöbetçi hekim bir yara görmüyor: gece azot basılırken depoya girmiş, gerisini gaz yapmış. Aksi için bir sebep göstermezsen adli tıp memuru pazartesi bunu kaza diye imzalayacak.',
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
  // W31-D: the debrief reconstruction, beat by beat; the clues tick when the player holds any of their ids
  beats: [
    {
      time: L('14 October', '14 Ekim'), place: 'loc-mt-workshop', who: ['simon', 'konrad'],
      text: L(
        'Simon takes M-0390, a common Muonionalusta slice, to Konrad Wiik’s workshop. It is trimmed to 212 g, the Brunnsvik’s weight in the 1881 register, and etched “old style”. Cash. Konrad does not ask.',
        'Simon, müzenin sıradan Muonionalusta dilimi M-0390’ı Konrad Wiik’in atölyesine götürüyor. Dilim, 1881 defterindeki Brunnsvik ağırlığına, 212 grama kesiliyor ve “eski usul” dağlanıyor. Ödeme nakit. Konrad soru sormuyor.',
      ),
      clues: [
        { label: L('Wiik’s job book: S. Ekdahl, cash', 'Wiik’in iş defteri: S. Ekdahl, nakit'), ids: ['f-mt-job-simon', 'ev-mt-jobbook'] },
        { label: L('Fresh offcuts on the saw bench', 'Testere tezgâhında taze kırpıntılar'), ids: ['f-mt-offcut'] },
        { label: L('Muonionalusta, etched within two months', 'Muonionalusta, iki ay içinde dağlanmış'), ids: ['f-mt-muonio', 'f-mt-new-etch', 'ev-mt-slicereport', 'ev-mt-slice'] },
      ],
    },
    {
      time: L('Tuesday 01:52', 'Salı 01:52'), place: 'loc-mt-gallery', who: ['simon'],
      text: L(
        'Simon lets himself in at the loading bay. With key G-3, which Nora lost in July, he opens all fourteen cases and lifts nothing. At 02:10 he forces the fire door from the inside.',
        'Simon yükleme kapısından anahtarla giriyor. Nora’nın temmuzda kaybettiği G-3 anahtarıyla on dört vitrinin hepsini açıyor, hiçbir şeyi yerinden kaldırmıyor. 02:10’da yangın kapısını içeriden zorluyor.',
      ),
      clues: [
        { label: L('Motion at 01:52, the fire door at 02:10', '01:52’de hareket, 02:10’da yangın kapısı'), ids: ['f-mt-motion-0152', 'f-mt-alarm-0210', 'ev-mt-alarmlog'] },
        { label: L('The bar bent outwards', 'Kol dışarı doğru eğilmiş'), ids: ['f-mt-pried-inside'] },
        { label: L('Key G-3, lost by Nora in July', 'Nora’nın temmuzda kaybettiği G-3 anahtarı'), ids: ['f-mt-g3-lost', 'f-mt-g3-nora', 'ev-mt-keyreg', 'f-mt-key-g3', 'ev-mt-key'] },
      ],
    },
    {
      time: L('Wednesday 10:12', 'Çarşamba 10:12'), place: 'loc-mt-store', who: ['nora', 'simon'],
      text: L(
        'Nora photographs M-0390 in drawer 6; its edge reads 390. That night Simon paints the number over. On Thursday at 07:40 he lays the slice out in drawer 9 himself, beside an 1880s card.',
        'Nora, 6 numaralı çekmecedeki M-0390’ı fotoğraflıyor; kenarında 390 yazıyor. Simon o gece numaranın üstünü boyuyor. Perşembe 07:40’ta dilimi, 1880’lerden kalma bir kartla birlikte 9 numaralı çekmeceye kendi eliyle yerleştiriyor.',
      ),
      clues: [
        { label: L('390 on Wednesday, 390 under Thursday’s lacquer', 'Çarşamba 390, perşembe lakın altında yine 390'), ids: ['f-mt-edge-wed', 'f-mt-edge-thu', 'ev-mt-photolog'] },
        { label: L('Drawer 9 laid out by S.E. at 07:40', '9 numaralı çekmeceyi 07:40’ta S.E. hazırladı'), ids: ['f-mt-tray9-se'] },
        { label: L('214 of 214, for the first time since 1974', '1974’ten beri ilk kez 214’te 214'), ids: ['f-mt-count-214', 'ev-mt-catalogue'] },
      ],
    },
    {
      time: L('Friday 20:41', 'Cuma 20:41'), place: 'loc-mt-office', who: ['p-vera', 'konrad'],
      text: L(
        'Vera prints Wednesday’s and Thursday’s photographs and reads 390 on both. At 20:50 she rings Konrad Wiik: did he etch a slice for Simon in October? Come to the bay at half past nine.',
        'Vera çarşambanın ve perşembenin fotoğraflarını basıyor; ikisinde de 390 okuyor. 20:50’de Konrad Wiik’i arıyor: ekimde Simon için bir dilim dağladı mı? Dokuz buçukta yükleme kapısına gelsin.',
      ),
      clues: [
        { label: L('Two prints at 20:41', '20:41’de basılan iki fotoğraf'), ids: ['f-mt-printed-2041', 'ev-mt-printlog'] },
        { label: L('“214 of 214. Too good. 390 — twice?”', '“214’te 214. Fazla iyi. 390 — iki kez mi?”'), ids: ['f-mt-too-good', 'f-mt-clipboard'] },
        { label: L('Four minutes to Wiik at 20:50', '20:50’de Wiik’le dört dakika'), ids: ['f-mt-call-wiik', 'ev-mt-calls'] },
      ],
    },
    {
      time: L('Friday 21:24', 'Cuma 21:24'), place: 'loc-mt-quay', who: ['simon', 'konrad'],
      text: L(
        'Vera rings Simon’s mobile: come in now. His phone joins the staff Wi-Fi at 21:31. At 21:33 he walks in at the bay under a striped museum umbrella. Konrad watches from his van.',
        'Vera, Simon’ın cep telefonunu arıyor: hemen gel. Simon’ın telefonu 21:31’de personel ağına bağlanıyor. 21:33’te çizgili bir müze şemsiyesinin altında yürüyerek yükleme kapısından giriyor. Konrad minibüsünden onu izliyor.',
      ),
      clues: [
        { label: L('Simon’s mobile rung at 21:24', '21:24’te Simon’ın cep telefonu arandı'), ids: ['f-mt-call-2124', 'f-mt-simon-number'] },
        { label: L('His phone on the Wi-Fi, 21:31 to 22:04', 'Telefonu ağda, 21:31’den 22:04’e'), ids: ['f-mt-wifi-2131', 'ev-mt-wifi'] },
        { label: L('A man on foot, a striped umbrella', 'Yürüyerek gelen, çizgili şemsiyeli bir adam'), ids: ['f-mt-man-2133', 'ev-mt-dashcam', 'f-mt-someone-bay', 'ev-mt-roundlog', 'f-mt-nils-foot', 'f-mt-umbrella-striped', 'ev-mt-nils2'] },
      ],
    },
    {
      time: L('Friday 21:46', 'Cuma 21:46'), place: 'loc-mt-store', who: ['simon', 'p-vera'],
      text: L(
        'At drawers 6 and 9 Vera tells him she will ring the committee in the morning. Simon steps out, shuts the door and leans on it. At 21:47 he starts the purge by hand. She beats on the door.',
        '6 ve 9 numaralı çekmecelerin başında Vera ona sabah komisyonu arayacağını söylüyor. Simon dışarı çıkıyor, kapıyı kapatıp sırtını dayıyor. 21:47’de azotu elle başlatıyor. Vera kapıyı yumrukluyor.',
      ),
      clues: [
        { label: L('Manual start, outside panel, 21:47', '21:47, dış panelden elle başlatma'), ids: ['f-mt-manual', 'f-mt-door-2146', 'f-mt-o2-2150', 'ev-mt-purgelog'] },
        { label: L('A palm outside, her fists inside', 'Dışarıda bir avuç izi, içeride yumruk izleri'), ids: ['f-mt-palm-out', 'f-mt-scuffs', 'f-mt-knuckles', 'ev-mt-autopsy'] },
        { label: L('The alarm off since Monday, initialled S.E.', 'Pazartesiden beri kapalı alarm, S.E. paraflı'), ids: ['f-mt-alarm-off'] },
      ],
    },
    {
      time: L('Friday 22:04', 'Cuma 22:04'), place: 'loc-mt-store', who: ['simon'],
      text: L(
        'Simon wipes the purge button, takes the two prints from Vera’s desk and leaves by the bay. He does not lock it. At 22:40 Nils finds it open and locks it.',
        'Simon azot düğmesini siliyor, Vera’nın masasındaki iki fotoğrafı alıyor ve yükleme kapısından çıkıyor. Kapıyı kilitlemiyor. Nils 22:40’ta kapıyı açık bulup kilitliyor.',
      ),
      clues: [
        { label: L('A wiped button, not even old prints', 'Silinmiş düğme, eski iz bile yok'), ids: ['f-mt-panel-wiped'] },
        { label: L('No photographs on her desk', 'Masasında tek fotoğraf yok'), ids: ['f-mt-no-prints'] },
        { label: L('Drips: bay, store, offices, bay', 'Damlalar: kapı, depo, ofisler, kapı'), ids: ['f-mt-drips'] },
      ],
    },
    {
      time: L('Friday night', 'Cuma gecesi'), place: 'loc-mt-quay', who: ['nora', 'astrid', 'konrad'],
      text: L(
        'The others hide smaller things. Nora has a private job in the studio and a lost key. Astrid signed out at 19:40 after a quarrel with her mother. Konrad etched a fake and never left his van.',
        'Ötekilerin sakladığı şeyler daha küçük. Nora’nın stüdyoda özel bir işi ve kayıp bir anahtarı var. Astrid annesiyle tartıştıktan sonra 19:40’ta çıkış yaptı. Konrad bir sahteyi dağladı ama minibüsünden hiç inmedi.',
      ),
      clues: [
        { label: L('Nora on Storgata at 21:40', 'Nora 21:40’ta Storgata’daydı'), ids: ['f-mt-jeweller-2140', 'ev-mt-jeweller'] },
        { label: L('Astrid in Vesterlund at 20:06', 'Astrid 20:06’da Vesterlund’daydı'), ids: ['f-mt-taxi-2006', 'ev-mt-taxi'] },
        { label: L('The van’s door shut, 21:19 to 21:58', 'Minibüsün kapısı 21:19’dan 21:58’e kapalı'), ids: ['f-mt-driver-stayed'] },
      ],
    },
    {
      time: L('Since September', 'Eylülden beri'), place: 'loc-mt-gallery', who: ['simon'], motive: true,
      text: L(
        'Why: Simon built the meteorite gallery in 2009. The committee wrote that it held “no object of national significance” and would vote on Thursday 3 December to close it. Vera was going to ring them in the morning.',
        'Neden: Göktaşı salonunu 2009’da Simon kurdu. Komisyon, koleksiyonda “ulusal önemi olan tek bir parça bile” olmadığını yazdı; 3 Aralık Perşembe günü salonun kapanmasını oylayacaktı. Vera sabah onları arayacaktı.',
      ),
      clues: [
        { label: L('“No object of national significance”', '“Ulusal önemi olan tek bir parça bile yok”'), ids: ['f-mt-nosignificance', 'ev-mt-committee'] },
        { label: L('The vote on Thursday 3 December', '3 Aralık Perşembe günkü oylama'), ids: ['f-mt-vote'] },
        { label: L('Simon built the gallery in 2009', 'Salonu 2009’da Simon kurdu'), ids: ['f-mt-simon-built'] },
      ],
    },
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
      'Parçanın “ortaya çıkması” için kimsenin sorgulamayacağı bir sayım gerekiyordu. Pazartesi gecesi, Nora’nın temmuzda kaybettiği bir anahtarla bütün vitrinleri açtı ve yangın kapısını içeriden zorladı. Sigorta şirketi sayım istedi. M-0390’ın çarşamba günü 6 numaralı çekmecede sayılmasına göz yumdu, o gece numarasını boyayla kapattı ve perşembe sabahı 9 numaralı çekmeceye kendi eliyle yerleştirdi: 214’te 214.',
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
