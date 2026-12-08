// SERVER-ONLY. Night Passage — the deduction notebook (15 questions) and what each confirmation opens.
// Day 1: not a slip (murder) · her birds are people · the copy in the night · the boat went out.
// Day 2: birds in the rain (the count was written) · a quarter to eleven (the real time) · the boat's crossing and the
//        girl on the heath (two clearings) · the rule of her books (the key, tested on the one bird you can check) ·
//        the Wryneck (the rule tested again, on the scientist: so the Cuckoo is somebody else).
// Day 3: the Cuckoo (the decode, and the twist) · on the jetty (the scientist cleared) · the ring came home (why) ·
//        the timeline. Side question: the ring on the gallery.
// Prompts are open sentences (VOICE_GUIDE §4.7): they never print the conclusion, never name the culprit and put no
// gendered pronoun next to a person blank. Turkish prompts never attach a case suffix to a blank. `conclusion` is the
// short chip label (CONTRACT_V2 §18); `confirmText` is the stamp's narration.
import type { DeductionDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const deductions: DeductionDef[] = [
  {
    id: 'd-sv-pushed', kind: 'fill',
    title: L('Not a slip', 'Kayma değil', 'Kein Ausrutscher'),
    prompt: L(
      'The gallery rail: {rail} The woman who went over it: {height} So she went over that rail {how}.',
      'Balkon korkuluğu: {rail} Üstünden düşen kadın: {height} Yani korkuluğu aşışı: {how}.',
      'Das Galeriegeländer: {rail} Die Frau, die darüber stürzte: {height} Über dieses Geländer kam sie also, {how}.',
    ),
    blanks: [
      { id: 'rail', type: 'fact', label: L('the rail', 'korkuluk', 'das Geländer'), accept: ['f-sv-rail-120'] },
      { id: 'height', type: 'fact', label: L('her height', 'boyu', 'ihre Größe'), accept: ['f-sv-height-158'] },
      {
        id: 'how', type: 'choice', label: L('how', 'nasıl', 'wie'),
        options: [
          { id: 'o-forced', text: L('because someone put her over it', 'birinin onu üstünden atmasıyla', 'weil jemand sie hinüberstieß') },
          { id: 'o-lean', text: L('leaning out too far to listen', 'dinlemek için fazla sarkınca', 'weil sie sich zum Lauschen zu weit hinauslehnte') },
          { id: 'o-wind', text: L('blown over by the wind', 'rüzgârın savurmasıyla', 'weil der Wind sie hinüberwehte') },
          { id: 'o-climb', text: L('climbing it to see better', 'daha iyi görmek için tırmanınca', 'weil sie hinaufkletterte, um besser zu sehen') },
        ],
        accept: ['o-forced'],
      },
    ],
    requires: { facts: ['f-sv-rail-120'] },
    notYet: L(
      'Not yet. You have the rail; you need to know how tall she was.',
      'Henüz değil. Korkuluğu biliyorsun; onun boyu hâlâ eksik.',
      'Noch nicht. Das Geländer haben Sie; es fehlt, wie groß sie war.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-sv-autopsy' }],
    conclusion: L('Rakel could not have gone over that rail on her own.', 'Rakel o korkuluğun üstünden kendi kendine düşemezdi.', 'Rakel kann nicht von allein über dieses Geländer gestürzt sein.'),
    confirmText: L(
      'A solid rail at her breastbone, in a light southerly wind. Nobody leans out over that by accident. The coroner orders a full post-mortem.',
      'Göğüs kemiğine gelen som bir korkuluk ve hafif bir güney rüzgârı. Oradan kimse kazayla sarkıp düşmez. Adli tıp tam otopsi istiyor.',
      'Ein massives Geländer in Höhe ihres Brustbeins, bei schwachem Südwind. Darüber lehnt sich niemand aus Versehen. Die Staatsanwaltschaft ordnet eine vollständige Obduktion an.',
    ),
  },
  {
    id: 'd-sv-birds', kind: 'fill',
    title: L('Her birds', 'Kuşları', 'Ihre Vögel'),
    prompt: L(
      'Her notebook on Monday: {entry} The boat log for the same morning: {log} So the birds in her notebook {so}.',
      'Pazartesi günü defterinde: {entry} Aynı sabahın tekne defteri: {log} Yani defterindeki kuşlar: {so}.',
      'Ihr Notizbuch am Montag: {entry} Das Bootsbuch vom selben Morgen: {log} Die Vögel in ihrem Notizbuch sind also {so}.',
    ),
    blanks: [
      { id: 'entry', type: 'fact', label: L('the notebook', 'defter', 'das Notizbuch'), accept: ['f-sv-nb-boat'] },
      { id: 'log', type: 'fact', label: L('the boat', 'tekne', 'das Boot'), accept: ['f-sv-boat-mon'] },
      {
        id: 'so', type: 'choice', label: L('so', 'yani', 'also'),
        options: [
          { id: 'o-people', text: L('are the people who come to the island', 'adaya gelen insanlar', 'die Menschen, die auf die Insel kommen') },
          { id: 'o-real', text: L('are birds she ringed that morning', 'o sabah halkaladığı kuşlar', 'Vögel, die sie an diesem Morgen beringte') },
          { id: 'o-boats', text: L('are boats in the harbour', 'limandaki tekneler', 'Boote im Hafen') },
          { id: 'o-rings', text: L('are rings she sent away', 'gönderdiği halkalar', 'Ringe, die sie verschickt hat') },
        ],
        accept: ['o-people'],
      },
    ],
    requires: { facts: ['f-sv-nb-boat'] },
    notYet: L(
      'Not yet. Two birds came off a boat; you need to know who did.',
      'Henüz değil. Tekneden iki kuş inmiş; kimlerin indiğini bilmen gerek.',
      'Noch nicht. Zwei Vögel kamen mit einem Boot; es fehlt, wer darin saß.',
    ),
    conclusion: L('Rakel wrote about people as birds; two came on Monday’s boat.', 'Rakel insanları kuş olarak yazıyordu; ikisi pazartesi teknesiyle geldi.', 'Rakel schrieb über Menschen als Vögel; zwei kamen mit dem Montagsboot.'),
    confirmText: L(
      'A cuckoo and a wryneck do not take the 07:30 from Hallstedt. Everyone on this island is a bird in her book. Which bird is which, the notebook does not say.',
      'Guguk kuşuyla boyunçeviren Hallstedt’ten 07:30 teknesine binmez. Bu adadaki herkes onun defterinde bir kuş. Hangi kuşun kim olduğunu defter söylemiyor.',
      'Ein Kuckuck und ein Wendehals nehmen nicht das Boot um 07:30 ab Hallstedt. Jeder auf dieser Insel ist in ihrem Buch ein Vogel. Welcher Vogel wer ist, sagt das Notizbuch nicht.',
    ),
  },
  {
    id: 'd-sv-copy', kind: 'fill',
    title: L('Thirty-four years on a drive', 'Bir diskte otuz dört yıl', 'Vierunddreißig Jahre auf einer Festplatte'),
    prompt: L(
      'On the office screen: {screen} In a bag in the dormitory: {drive} Whose bag: {who}.',
      'Ofis ekranında: {screen} Yatakhanedeki bir çantada: {drive} Çantanın sahibi: {who}.',
      'Auf dem Bildschirm im Büro: {screen} In einer Tasche im Schlafsaal: {drive} Wessen Tasche: {who}.',
    ),
    blanks: [
      { id: 'screen', type: 'fact', label: L('the screen', 'ekran', 'der Bildschirm'), accept: ['f-sv-copy-screen'] },
      { id: 'drive', type: 'fact', label: L('the drive', 'disk', 'die Festplatte'), accept: ['f-sv-drive'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin', 'wessen'), accept: ['mats'] },
    ],
    requires: { facts: ['f-sv-copy-screen'] },
    notYet: L(
      'Not yet. Something was copied in the night; you need to find where it went.',
      'Henüz değil. Gece bir şey kopyalanmış; nereye gittiğini bulman gerek.',
      'Noch nicht. In der Nacht wurde etwas kopiert; es fehlt, wohin es ging.',
    ),
    conclusion: L('Mats copied the station’s whole database in the night.', 'Mats gece istasyonun bütün veritabanını kopyaladı.', 'Mats kopierte in der Nacht die gesamte Datenbank der Station.'),
    confirmText: L(
      'Four hundred and twelve thousand records, finished at ten past twelve, and a drive with the same years on it in the visiting scientist’s bag. Rakel had taken the series back from him a week ago.',
      'Dört yüz on iki bin kayıt, on ikiyi on geçe bitmiş; misafir bilim insanının çantasında da aynı yılları taşıyan bir disk. Rakel bir hafta önce seriyi ondan geri almıştı.',
      'Vierhundertzwölftausend Datensätze, fertig um zehn nach zwölf, und in der Tasche des Gastwissenschaftlers eine Festplatte mit denselben Jahren darauf. Rakel hatte ihm die Reihe vor einer Woche entzogen.',
    ),
  },
  {
    id: 'd-sv-boat', kind: 'fill',
    title: L('The boat went out', 'Tekne çıktı', 'Das Boot war draußen'),
    prompt: L(
      'Engine hours on Wednesday evening: {wed} Engine hours now: {now} At the jetty: {lines} So in the night the station boat {so}.',
      'Çarşamba akşamı motor saati: {wed} Şimdiki motor saati: {now} İskelede: {lines} Yani gece istasyon teknesi: {so}.',
      'Betriebsstunden am Mittwochabend: {wed} Betriebsstunden jetzt: {now} Am Anleger: {lines} In der Nacht also: Das Stationsboot {so}.',
    ),
    blanks: [
      { id: 'wed', type: 'fact', label: L('Wednesday', 'çarşamba', 'Mittwoch'), accept: ['f-sv-hours-wed'] },
      { id: 'now', type: 'fact', label: L('now', 'şimdi', 'jetzt'), accept: ['f-sv-hours'] },
      { id: 'lines', type: 'fact', label: L('the lines', 'halatlar', 'die Leinen'), accept: ['f-sv-knot', 'f-sv-salt'] },
      {
        id: 'so', type: 'choice', label: L('so', 'yani', 'also'),
        options: [
          { id: 'o-crossed', text: L('made a long trip and came back before dawn', 'uzun bir sefere çıkıp şafaktan önce döndü', 'machte eine lange Fahrt und kam vor dem Morgengrauen zurück') },
          { id: 'o-drift', text: L('worked loose in the gale', 'fırtınada halatlarından boşaldı', 'riss sich im Sturm los') },
          { id: 'o-police', text: L('was moved by the police launch', 'polis teknesince yeri değiştirildi', 'wurde vom Polizeiboot verlegt') },
          { id: 'o-idle', text: L('was run at her mooring to keep the engine warm', 'motoru soğumasın diye bağlıyken çalıştırıldı', 'lief am Liegeplatz, damit der Motor warm blieb') },
        ],
        accept: ['o-crossed'],
      },
    ],
    requires: { facts: ['f-sv-hours'] },
    notYet: L(
      'Not yet. The meter has moved; you need what it read before the night.',
      'Henüz değil. Sayaç ilerlemiş; geceden önce neyi gösterdiğini bilmen gerek.',
      'Noch nicht. Der Zähler hat sich bewegt; es fehlt, was er vor der Nacht anzeigte.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-sv-plotter' }],
    conclusion: L('The station boat went out in the night and came back before dawn.', 'İstasyon teknesi gece çıktı ve şafaktan önce döndü.', 'Das Stationsboot war in der Nacht draußen und kam vor dem Morgengrauen zurück.'),
    confirmText: L(
      'An hour and a half on the engine, salt on the glass and a stranger’s knots on the bollards. Somebody took the boat out in a gale and tied it up again in the dark. The plotter can be read out.',
      'Motorda bir buçuk saat, camda tuz ve babalarda yabancı düğümler. Biri fırtınada tekneyi çıkarmış ve karanlıkta yeniden bağlamış. Rota cihazı okunabilir.',
      'Anderthalb Stunden auf dem Motor, Salz auf der Scheibe und fremde Knoten an den Pollern. Jemand ist bei Sturm mit dem Boot hinausgefahren und hat es im Dunkeln wieder festgemacht. Der Plotter lässt sich auslesen.',
    ),
  },
  {
    id: 'd-sv-arne', kind: 'fill',
    title: L('The night crossing', 'Gece geçişi', 'Die Überfahrt in der Nacht'),
    prompt: L(
      'The ward rang the island at {call}. Where the boat was at midnight: {where} The one who sat by the bed until half past four: {who}.',
      'Servisin adayı aradığı saat: {call}. Gece yarısı teknenin bulunduğu yer: {where} Dört buçuğa kadar yatağın başında oturan: {who}.',
      'Die Klinik rief um {call} auf der Insel an. Wo das Boot um Mitternacht war: {where} Wer bis halb fünf am Bett saß: {who}.',
    ),
    blanks: [
      { id: 'call', type: 'time', label: L('the call', 'arama', 'der Anruf'), accept: ['22:41'] },
      { id: 'where', type: 'fact', label: L('the boat', 'tekne', 'das Boot'), accept: ['f-sv-ward-2352', 'f-sv-track'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['arne'] },
    ],
    requires: { deductions: ['d-sv-boat'] },
    notYet: L(
      'Not yet. You know the boat went out; you need where it went, and why that night.',
      'Henüz değil. Teknenin çıktığını biliyorsun; nereye gittiği ve neden o gece gittiği hâlâ eksik.',
      'Noch nicht. Sie wissen, dass das Boot draußen war; es fehlt, wohin es fuhr und warum in dieser Nacht.',
    ),
    conclusion: L('Arne crossed to his dying wife and sat with her from 23:52 to 04:30.', 'Arne ölmek üzere olan karısına geçti; 23:52’den 04:30’a kadar yanındaydı.', 'Arne fuhr zu seiner sterbenden Frau und saß von 23:52 bis 04:30 bei ihr.'),
    confirmText: L(
      'The ward rang at 22:41: tonight, possibly. He broke the only rule the station has about the boat, and sat holding his wife’s hand on the far side of the water while it rained.',
      'Servis 22:41’de aradı: bu gece olabilir. İstasyonun tekneyle ilgili tek kuralını çiğnedi; yağmur yağarken suyun öte yakasında karısının elini tutarak oturdu.',
      'Die Klinik rief um 22:41 an: heute Nacht, möglicherweise. Er brach die einzige Regel, die die Station für das Boot hat, und saß jenseits des Wassers und hielt seiner Frau die Hand, während es regnete.',
    ),
  },
  {
    id: 'd-sv-count', kind: 'fill',
    title: L('Birds in the rain', 'Yağmurdaki kuşlar', 'Vögel im Regen'),
    prompt: L(
      'Rain from {rain}. What says the thrushes stop in it: {quiet} What her sheet says for the same hour: {sheet} So the lines after the rain {so}.',
      'Yağmurun başladığı saat: {rain}. Ardıçların yağmurda durduğunu gösteren: {quiet} Kâğıdının aynı saate dair söylediği: {sheet} Yani yağmurdan sonraki satırlar: {so}.',
      'Regen ab {rain}. Was sagt, dass die Drosseln darin nicht ziehen: {quiet} Was ihr Bogen für dieselbe Stunde sagt: {sheet} Die Zeilen nach dem Regen {so}.',
    ),
    blanks: [
      { id: 'rain', type: 'time', label: L('the rain', 'yağmur', 'der Regen'), accept: ['23:15'] },
      { id: 'quiet', type: 'fact', label: L('the rain', 'yağmur', 'der Regen'), accept: ['f-sv-rec-quiet', 'f-sv-tue-rain', 'f-sv-rain-rule'] },
      { id: 'sheet', type: 'fact', label: L('the sheet', 'kâğıt', 'der Bogen'), accept: ['f-sv-tally-rain'] },
      {
        id: 'so', type: 'choice', label: L('so', 'yani', 'also'),
        options: [
          { id: 'o-ahead', text: L('were written by someone who was not counting', 'saymayan biri tarafından yazıldı', 'hat jemand geschrieben, der nicht zählte') },
          { id: 'o-low', text: L('were birds flying low under the rain', 'yağmurun altından alçak uçan kuşlardı', 'sind Vögel, die tief unter dem Regen flogen') },
          { id: 'o-gale', text: L('were birds blown in on the gale', 'fırtınanın sürüklediği kuşlardı', 'sind Vögel, die der Sturm hereintrieb') },
          { id: 'o-guess', text: L('were her usual guesses on a bad night', 'kötü bir gecede yaptığı alışıldık tahminlerdi', 'sind ihre üblichen Schätzungen in einer schlechten Nacht') },
        ],
        accept: ['o-ahead'],
      },
    ],
    requires: { facts: ['f-sv-tally-rain'] },
    notYet: L(
      'Not yet. The sheet says birds passed; you need something that says whether anything can pass in rain.',
      'Henüz değil. Kâğıt kuşların geçtiğini söylüyor; yağmurda bir şeyin geçip geçemeyeceğini gösteren bir şey hâlâ eksik.',
      'Noch nicht. Laut Bogen zogen Vögel durch; es fehlt etwas, das sagt, ob im Regen überhaupt etwas zieht.',
    ),
    conclusion: L('Nobody was counting after the rain: those lines were written, not heard.', 'Yağmurdan sonra kimse saymıyordu: o satırlar duyulmadı, yazıldı.', 'Nach dem Regen zählte niemand mehr: Diese Zeilen wurden geschrieben, nicht gehört.'),
    confirmText: L(
      'At 23:15 the rain came and the thrushes stopped, as they always do. Rakel wrote RAIN and a nought every time. Her sheet has redwings passing until half past twelve. Whoever wrote those lines was not listening to the sky.',
      '23:15’te yağmur geldi ve ardıç kuşları her zamanki gibi durdu. Rakel her seferinde YAĞMUR yazıp yanına sıfır koyardı. Oysa kâğıdında gece yarısını yarım saat geçene kadar kızıl ardıçlar geçiyor. O satırları yazan, gökyüzünü dinlemiyordu.',
      'Um 23:15 kam der Regen, und die Drosseln hörten auf, wie immer. Rakel schrieb dann jedes Mal REGEN und eine Null. Auf ihrem Bogen ziehen Rotdrosseln bis halb eins. Wer diese Zeilen schrieb, hat nicht in den Himmel gehorcht.',
    ),
  },
  {
    id: 'd-sv-time', kind: 'fill',
    title: L('A quarter to eleven', 'On bire çeyrek kala', 'Viertel vor elf'),
    prompt: L(
      'A cry and a fall at the tower, at {cry}: {heard} The tower door’s latch, afterwards, at {latch}.',
      'Kulede bir çığlığın ve bir düşüşün duyulduğu saat: {cry}. Kanıtı: {heard} Ardından kule kapısının mandalının düştüğü saat: {latch}.',
      'Ein Schrei und ein Sturz am Turm, um {cry}: {heard} Danach, um {latch}, der Riegel der Turmtür.',
    ),
    blanks: [
      { id: 'cry', type: 'time', label: L('the cry', 'çığlık', 'der Schrei'), accept: ['22:46'] },
      { id: 'heard', type: 'fact', label: L('the heath', 'fundalık', 'die Heide'), accept: ['f-sv-rec-thud', 'f-sv-liv-2246'] },
      { id: 'latch', type: 'time', label: L('the latch', 'mandal', 'der Riegel'), accept: ['22:52'] },
    ],
    requires: { deductions: ['d-sv-count'] },
    notYet: L(
      'Not yet. The sheet is not a clock any more; you need something else that kept the time at the tower.',
      'Henüz değil. Kâğıt artık bir saat değil; kulede zamanı tutan başka bir şey hâlâ eksik.',
      'Noch nicht. Der Bogen ist keine Uhr mehr; es fehlt etwas anderes, das am Turm die Zeit festhielt.',
    ),
    effects: [
      { type: 'unlock', target: 'analysis:a-sv-mast' },
      { type: 'unlock', target: 'analysis:a-sv-centre' },
    ],
    conclusion: L('Rakel went over the rail at 22:46; someone left the tower at 22:52.', 'Rakel 22:46’da korkuluktan düştü; biri 22:52’de kuleden çıktı.', 'Rakel stürzte um 22:46 über das Geländer; um 22:52 verließ jemand den Turm.'),
    confirmText: L(
      'Not half past twelve: a quarter to eleven, with the thrushes still passing and the night dry. Six minutes later the tower door shut behind somebody. Every alibi you were given for the hour after eleven covers the wrong hour.',
      'Saat yarımda değil: on bire çeyrek kala; ardıçlar hâlâ geçerken ve gece kuruyken. Altı dakika sonra kule kapısı birinin arkasından kapandı. Sana on birden sonraki saat için verilen her alibi yanlış saati kapsıyor.',
      'Nicht halb eins: Viertel vor elf, die Drosseln zogen noch, die Nacht war trocken. Sechs Minuten später fiel hinter jemandem die Turmtür zu. Jedes Alibi, das man Ihnen für die Stunde nach elf gegeben hat, deckt die falsche Stunde.',
    ),
  },
  {
    id: 'd-sv-liv', kind: 'fill',
    title: L('At the recorder', 'Kayıt cihazının başında', 'Am Aufnahmegerät'),
    prompt: L(
      'Where the recorder stood: {where} Close to its microphone at the moment of the fall: {voice} Whose voice: {who}.',
      'Kayıt cihazının durduğu yer: {where} Düşüş anında mikrofonun dibinde: {voice} Sesin sahibi: {who}.',
      'Wo das Gerät stand: {where} Nah am Mikrofon, im Moment des Sturzes: {voice} Wessen Stimme: {who}.',
    ),
    blanks: [
      { id: 'where', type: 'fact', label: L('the recorder', 'kayıt cihazı', 'das Gerät'), accept: ['f-sv-heath-400'] },
      { id: 'voice', type: 'fact', label: L('the voice', 'ses', 'die Stimme'), accept: ['f-sv-rec-whisper'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin', 'wessen'), accept: ['liv'] },
    ],
    requires: { facts: ['f-sv-rec-whisper'] },
    notYet: L(
      'Not yet. You hear a voice at the microphone; you need where the microphone was.',
      'Henüz değil. Mikrofonun dibinde bir ses var; mikrofonun nerede olduğu hâlâ eksik.',
      'Noch nicht. Sie hören eine Stimme am Mikrofon; es fehlt, wo das Mikrofon stand.',
    ),
    conclusion: L('Liv was at her recorder, 400 metres from the tower, when Rakel fell.', 'Rakel düştüğünde Liv, kuleden 400 metre ötede, kayıt cihazının başındaydı.', 'Liv war an ihrem Gerät, 400 Meter vom Turm, als Rakel stürzte.'),
    confirmText: L(
      'She broke the station’s rule and lied about it, and at the moment Rakel fell she was whispering into her own microphone across the heath.',
      'İstasyonun kuralını çiğnedi ve bu konuda yalan söyledi; ama Rakel düştüğü anda fundalığın öbür ucunda kendi mikrofonuna fısıldıyordu.',
      'Sie hat gegen die Regel der Station verstoßen und darüber gelogen, und im Moment, als Rakel stürzte, flüsterte sie jenseits der Heide in ihr eigenes Mikrofon.',
    ),
  },
  {
    id: 'd-sv-key', kind: 'fill',
    title: L('The rule of her books', 'Defterlerinin kuralı', 'Die Regel ihrer Bücher'),
    prompt: L(
      'Inside her first notebook: {rule} The first bird of the day the new volunteer came: {first} In the notebook, out on the heath at night with a little machine: {entry} So that bird is {who}.',
      'İlk defterinin içinde: {rule} Yeni gönüllünün geldiği günün ilk kuşu: {first} Defterde, geceleyin küçük bir makineyle fundalıkta olan: {entry} Yani o kuş: {who}.',
      'Innen in ihrem ersten Notizbuch: {rule} Der erste Vogel an dem Tag, als die neue Freiwillige kam: {first} Im Notizbuch, nachts mit einer kleinen Maschine draußen in der Heide: {entry} Dieser Vogel ist also {who}.',
    ),
    blanks: [
      { id: 'rule', type: 'fact', label: L('the rule', 'kural', 'die Regel'), accept: ['f-sv-rule'] },
      { id: 'first', type: 'fact', label: L('the first bird', 'ilk kuş', 'der erste Vogel'), accept: ['f-sv-first-2026'] },
      { id: 'entry', type: 'fact', label: L('the notebook', 'defter', 'das Notizbuch'), accept: ['f-sv-nb-warbler'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['liv'] },
    ],
    requires: { facts: ['f-sv-rule'] },
    notYet: L(
      'Not yet. You have her rule; test it on the one bird whose day you can look up on the island.',
      'Henüz değil. Kuralını biliyorsun; onu, gününe adada bakabileceğin tek kuşla sına.',
      'Noch nicht. Sie haben ihre Regel; prüfen Sie sie an dem einen Vogel, dessen Tag Sie auf der Insel nachschlagen können.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-sv-archive' }],
    conclusion: L('Each bird is the first Rakel ringed the day that person came: Liv is the Willow Warbler.', 'Her kuş, o kişinin geldiği gün Rakel’in halkaladığı ilk kuş: Söğütbülbülü Liv.', 'Jeder Vogel ist der erste, den Rakel am Ankunftstag eines Menschen beringte: Liv ist der Fitis.'),
    confirmText: L(
      'Not a nickname for what you are like: the first bird in the net on the day you came. The rule holds for the volunteer. For the others, the registers before 2024 are in the Ringing Centre’s archive in Hallstedt.',
      'Neye benzediğine göre verilmiş bir lakap değil: geldiğin gün ağa düşen ilk kuş. Kural gönüllü için tutuyor. Ötekiler için 2024’ten önceki defterler Hallstedt’te, Halkalama Merkezi’nin arşivinde.',
      'Kein Spitzname dafür, wie man ist: der erste Vogel im Netz an dem Tag, an dem man kam. Für die Freiwillige stimmt die Regel. Für die anderen liegen die Register vor 2024 im Archiv der Beringungszentrale in Hallstedt.',
    ),
  },
  {
    // W24 (PLAYTEST_V11): the Wryneck used to be the Cuckoo's twin on day 3 (the same four-blank fill twice in a row,
    // both off the archive). It is now day 2's second test of the rule, on the scientist's own memory, and it says only
    // what one bird per person implies: whoever the Cuckoo is, it is not Mats. Which day was a cuckoo stays the archive's.
    id: 'd-sv-wryneck', kind: 'fill',
    title: L('The Wryneck', 'Boyunçeviren', 'Der Wendehals'),
    prompt: L(
      'What the scientist says Rakel called him, the autumn he first came: {called} The Wryneck in her notebook: {entry} So the Wryneck is {who}, and the Cuckoo {cuckoo}.',
      'Bilim insanının, ilk geldiği sonbahar Rakel’in ona taktığını söylediği ad: {called} Defterindeki Boyunçeviren: {entry} Yani Boyunçeviren: {who}. Guguk Kuşu ise: {cuckoo}.',
      'Wie Rakel den Wissenschaftler nach seinen Worten nannte, im Herbst, als er zum ersten Mal kam: {called} Der Wendehals in ihrem Notizbuch: {entry} Der Wendehals ist also {who}, und der Kuckuck {cuckoo}.',
    ),
    blanks: [
      { id: 'called', type: 'fact', label: L('his bird', 'kuşu', 'sein Vogel'), accept: ['f-sv-mats-wryneck', 'f-sv-first-2019'] },
      { id: 'entry', type: 'fact', label: L('the notebook', 'defter', 'das Notizbuch'), accept: ['f-sv-nb-wryneck'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['mats'] },
      {
        id: 'cuckoo', type: 'choice', label: L('the Cuckoo', 'Guguk Kuşu', 'der Kuckuck'),
        options: [
          { id: 'o-other', text: L('is somebody else', 'başka biri', 'ist jemand anderes') },
          { id: 'o-both', text: L('is him as well: she gave him two names', 'yine o: ona iki ad vermiş', 'ist ebenfalls er: Sie gab ihm zwei Namen') },
          { id: 'o-bird', text: L('is a real bird, not a person', 'gerçek bir kuş, insan değil', 'ist ein echter Vogel, kein Mensch') },
          { id: 'o-joke', text: L('is whoever she was cross with that day', 'o gün kime kızgınsa o', 'ist, über wen sie sich an dem Tag ärgerte') },
        ],
        accept: ['o-other'],
      },
    ],
    requires: { deductions: ['d-sv-key'] },
    notYet: L(
      'Not yet. You know her rule; you need the bird she gave the scientist when he came.',
      'Henüz değil. Kuralını biliyorsun; bilim insanı geldiğinde ona hangi kuşun adını verdiği hâlâ eksik.',
      'Noch nicht. Sie kennen ihre Regel; es fehlt der Vogel, den sie dem Wissenschaftler gab, als er kam.',
    ),
    conclusion: L('Rakel’s Wryneck is Mats, so her Cuckoo is somebody else.', 'Rakel’in Boyunçevireni Mats; demek ki Guguk Kuşu başka biri.', 'Rakels Wendehals ist Mats, also ist ihr Kuckuck jemand anderes.'),
    confirmText: L(
      'A wryneck, the autumn of 2019: he remembers it because it stung. The bird at her door with its questions, the one she had decided to let have the series, was Mats. One person, one bird. Whoever Rakel’s Cuckoo was, it was not him, and somebody told you it was. Which morning began with a cuckoo in the net, only the Ringing Centre’s archive can say.',
      '2019 sonbaharı, bir boyunçeviren: Mats bunu hatırlıyor, çünkü canını yakmış. Sorularıyla kapısına gelen, Rakel’in seriyi vermeye karar verdiği kuş oydu. Bir insan, bir kuş. Rakel’in Guguk Kuşu her kimse Mats değildi; biri sana öyle olduğunu söyledi. Hangi sabah ağa ilk guguk kuşunun düştüğünü yalnızca Halkalama Merkezi’nin arşivi söyleyebilir.',
      'Ein Wendehals, Herbst 2019: Er weiß es noch, weil es wehtat. Der Vogel mit seinen Fragen an ihrer Tür, dem sie die Reihe lassen wollte, war Mats. Ein Mensch, ein Vogel. Wer immer Rakels Kuckuck war – Mats war es nicht, und jemand hat Ihnen erzählt, er sei es. Mit welchem Morgen ein Kuckuck im Netz begann, kann nur das Archiv der Beringungszentrale sagen.',
    ),
  },
  {
    id: 'd-sv-cuckoo', kind: 'fill',
    title: L('The Cuckoo', 'Guguk Kuşu', 'Der Kuckuck'),
    prompt: L(
      'The first bird ringed on that day: {first} Who first came to the island that day: {arr} What the Cuckoo brought up to the gallery: {coffee} So the Cuckoo is {who}.',
      'O gün halkalanan ilk kuş: {first} O gün adaya ilk kez gelen: {arr} Guguk Kuşu’nun balkona getirdiği: {coffee} Yani Guguk Kuşu: {who}.',
      'Der erste Vogel, der an diesem Tag beringt wurde: {first} Wer an diesem Tag zum ersten Mal auf die Insel kam: {arr} Was der Kuckuck auf die Galerie brachte: {coffee} Der Kuckuck ist also {who}.',
    ),
    blanks: [
      { id: 'first', type: 'fact', label: L('the first bird', 'ilk kuş', 'der erste Vogel'), accept: ['f-sv-first-2014'] },
      { id: 'arr', type: 'fact', label: L('who came', 'gelen', 'wer kam'), accept: ['f-sv-arr-jorunn'] },
      { id: 'coffee', type: 'fact', label: L('the coffee', 'kahve', 'der Kaffee'), accept: ['f-sv-nb-coffee', 'f-sv-jorunn-coffee'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['jorunn'] },
    ],
    requires: { deductions: ['d-sv-key'], facts: ['f-sv-first-2014'] },
    notYet: L(
      'Not yet. You have the first bird of a day; you need who stepped off the boat on it.',
      'Henüz değil. Bir günün ilk kuşunu biliyorsun; o gün tekneden kimin indiği hâlâ eksik.',
      'Noch nicht. Sie haben den ersten Vogel eines Tages; es fehlt, wer an diesem Tag aus dem Boot stieg.',
    ),
    effects: [{ type: 'grant', evidence: ['ev-sv-warrant'] }],
    conclusion: L('Rakel’s Cuckoo is Jorunn, who brought her the coffee at 21:40.', 'Rakel’in Guguk Kuşu, kahvesini 21:40’ta getiren Jorunn.', 'Rakels Kuckuck ist Jorunn, die ihr um 21:40 den Kaffee brachte.'),
    confirmText: L(
      'A cuckoo in the first net at ten past five on 14 May 2014, the morning Jorunn Vik stepped off the boat. Every line about the Cuckoo you read on Thursday was about her: the coffee at twenty to ten, “tomorrow I ring the Centre”, the July chicks and the eagle owl. And she was the one who told you it was Mats. The duty judge signs a search of her room.',
      '14 Mayıs 2014’te, Jorunn Vik’in tekneden indiği sabah, beşi on geçe ağa ilk düşen kuş bir guguk kuşu. Perşembe günü okuduğun Guguk Kuşu satırlarının hepsi onunla ilgiliydi: ona yirmi kala gelen kahve, “yarın Merkez’i arıyorum”, temmuz yavruları ve puhu. Sana onun Mats olduğunu söyleyen de oydu. Nöbetçi hâkim, odasının aranması için kararı imzalıyor.',
      'Ein Kuckuck im ersten Netz um zehn nach fünf am 14. Mai 2014, dem Morgen, an dem Jorunn Vik aus dem Boot stieg. Jede Zeile über den Kuckuck, die Sie am Donnerstag gelesen haben, handelte von ihr: der Kaffee um zwanzig vor zehn, „Morgen rufe ich die Zentrale an“, die Jungfalken im Juli und der Uhu. Und sie war es, die Ihnen sagte, es sei Mats. Der Bereitschaftsrichter unterschreibt die Durchsuchung ihres Zimmers.',
    ),
  },
  {
    id: 'd-sv-mats', kind: 'fill',
    title: L('On the jetty', 'İskelede', 'Auf dem Anleger'),
    prompt: L(
      'The one place on the island where a phone works: {signal} The call made from there: {call} The cry at the tower came at {cry}. The caller: {who}.',
      'Adada telefonun çektiği tek yer: {signal} Oradan yapılan arama: {call} Kuleden çığlığın geldiği saat: {cry}. Arayan: {who}.',
      'Der einzige Ort auf der Insel, an dem ein Handy funktioniert: {signal} Der Anruf von dort: {call} Der Schrei am Turm kam um {cry}. Wer anrief: {who}.',
    ),
    blanks: [
      { id: 'signal', type: 'fact', label: L('the signal', 'sinyal', 'der Empfang'), accept: ['f-sv-signal'] },
      { id: 'call', type: 'fact', label: L('the call', 'arama', 'der Anruf'), accept: ['f-sv-mast-mats', 'f-sv-mats-seen'] },
      { id: 'cry', type: 'time', label: L('the cry', 'çığlık', 'der Schrei'), accept: ['22:46'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['mats'] },
    ],
    requires: { deductions: ['d-sv-time'] },
    notYet: L(
      'Not yet. You know when she fell; you need something that puts a phone somewhere at that minute.',
      'Henüz değil. Ne zaman düştüğünü biliyorsun; o dakikada bir telefonu bir yere koyan bir şey hâlâ eksik.',
      'Noch nicht. Sie wissen, wann sie stürzte; es fehlt etwas, das in dieser Minute ein Handy an einen Ort bringt.',
    ),
    conclusion: L('Mats was on the phone at the end of the jetty when Rakel fell.', 'Rakel düştüğünde Mats iskelenin ucunda telefondaydı.', 'Mats telefonierte am Ende des Anlegers, als Rakel stürzte.'),
    confirmText: L(
      'From 22:43 to 22:58 his phone was on a call through the only mast, which reaches only the end of the jetty. He copied her data without asking. He was half a kilometre from the tower when she fell.',
      'Telefonu 22:43’ten 22:58’e kadar, yalnızca iskelenin ucuna ulaşan tek baz istasyonu üzerinden görüşmedeydi. Verilerini izinsiz kopyaladı. Ama Rakel düştüğünde kuleden yarım kilometre uzaktaydı.',
      'Von 22:43 bis 22:58 telefonierte sein Handy über den einzigen Mast, und der reicht nur bis ans Ende des Anlegers. Er kopierte ihre Daten, ohne zu fragen. Als sie stürzte, war er einen halben Kilometer vom Turm entfernt.',
    ),
  },
  {
    id: 'd-sv-rings', kind: 'fill',
    title: L('The ring came home', 'Halka eve döndü', 'Der Ring kam heim'),
    prompt: L(
      'Where ring 4A1133 turned up: {ring} What the nest card said in July: {card} What paid the station’s bills: {money} What Rakel meant to do on Thursday: {tomorrow} The one whose initials are on the card: {who}.',
      '4A1133 numaralı halkanın çıktığı yer: {ring} Yuva kartının temmuzda yazdığı: {card} İstasyonun borçlarını ödeyen: {money} Rakel’in perşembe günü yapmak istediği: {tomorrow} Kartta baş harfleri olan: {who}.',
      'Wo Ring 4A1133 auftauchte: {ring} Was die Nestkarte im Juli sagte: {card} Womit die Rechnungen der Station bezahlt wurden: {money} Was Rakel am Donnerstag vorhatte: {tomorrow} Wessen Kürzel auf der Karte steht: {who}.',
    ),
    blanks: [
      { id: 'ring', type: 'fact', label: L('the ring', 'halka', 'der Ring'), accept: ['f-sv-recovery', 'f-sv-burned'] },
      { id: 'card', type: 'fact', label: L('the card', 'kart', 'die Karte'), accept: ['f-sv-nest-jv'] },
      { id: 'money', type: 'fact', label: L('the money', 'para', 'das Geld'), accept: ['f-sv-buyer', 'f-sv-jorunn-sold', 'f-sv-donation'] },
      { id: 'tomorrow', type: 'fact', label: L('Thursday', 'perşembe', 'Donnerstag'), accept: ['f-sv-nb-tomorrow'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['jorunn'] },
    ],
    requires: { facts: ['f-sv-nest-jv'] },
    notYet: L(
      'Not yet. A card says an eagle owl; you need where the chicks really went.',
      'Henüz değil. Bir kart puhu diyor; yavruların gerçekte nereye gittiği hâlâ eksik.',
      'Noch nicht. Eine Karte sagt Uhu; es fehlt, wohin die Jungen wirklich gingen.',
    ),
    conclusion: L('Jorunn sold the falcon chicks, and on Thursday Rakel would have reported it.', 'Jorunn doğan yavrularını sattı; perşembe günü Rakel bunu bildirecekti.', 'Jorunn verkaufte die Falkenjungen, und am Donnerstag hätte Rakel es gemeldet.'),
    confirmText: L(
      'An eagle owl does not fly a chick to Abu Dhabi. Three peregrines went to a buyer in Bergen for sixty thousand kroner, and the station ran on the money for a year. On Thursday morning the woman who ringed them would have rung the Centre, then the police.',
      'Bir puhu yavruyu Abu Dabi’ye taşımaz. Üç gökdoğan altmış bin krona Bergen’deki bir alıcıya gitti; istasyon bir yıl o parayla döndü. Perşembe sabahı onları halkalayan kadın önce Merkez’i, sonra polisi arayacaktı.',
      'Ein Uhu fliegt kein Junges nach Abu Dhabi. Drei Wanderfalken gingen für sechzigtausend Kronen an einen Käufer in Bergen, und die Station lief ein Jahr lang mit dem Geld. Am Donnerstagmorgen hätte die Frau, die sie beringt hatte, die Zentrale angerufen und dann die Polizei.',
    ),
  },
  {
    id: 'd-sv-night', kind: 'timeline',
    title: L('Wednesday night on Skarvøy', 'Skarvøy’de çarşamba gecesi', 'Mittwochnacht auf Skarvøy'),
    prompt: L('Put Wednesday night in order. One card never happened: set it aside.', 'Çarşamba gecesini sıraya koy. Kartlardan biri hiç yaşanmadı: onu kenara ayır.', 'Bringen Sie die Mittwochnacht in die richtige Reihenfolge. Eine Karte ist nie passiert: Legen Sie sie beiseite.'),
    cards: [
      { id: 'k1', text: L('Coffee is carried up to the gallery', 'Balkona kahve götürülüyor', 'Kaffee wird auf die Galerie gebracht') },
      { id: 'k2', text: L('The night count begins', 'Gece sayımı başlıyor', 'Die Nachtzählung beginnt') },
      { id: 'k3', text: L('The tower door’s latch drops', 'Kule kapısının mandalı düşüyor', 'Der Riegel der Turmtür fällt zu') },
      { id: 'k4', text: L('A cry and a fall at the tower', 'Kulede bir çığlık ve bir düşüş', 'Ein Schrei und ein Sturz am Turm') },
      { id: 'k5', text: L('The latch drops again', 'Mandal yeniden düşüyor', 'Der Riegel fällt wieder zu') },
      { id: 'k6', text: L('The station boat leaves the jetty', 'İstasyon teknesi iskeleden ayrılıyor', 'Das Stationsboot legt vom Anleger ab') },
      { id: 'k7', text: L('The rain begins', 'Yağmur başlıyor', 'Der Regen setzt ein') },
      { id: 'k8', text: L('A game of cribbage ends in the common room', 'Ortak salonda bir kâğıt oyunu bitiyor', 'Eine Partie Cribbage endet im Aufenthaltsraum') },
      { id: 'k9', text: L('The last redwings are counted from the gallery', 'Balkondan son kızıl ardıçlar sayılıyor', 'Die letzten Rotdrosseln werden von der Galerie aus gezählt') },
    ],
    order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'],
    outlier: 'k9',
    requires: {
      facts: ['f-sv-nb-coffee', 'f-sv-nb-2200', 'f-sv-rec-latch', 'f-sv-rec-thud', 'f-sv-rec-latch2', 'f-sv-track', 'f-sv-rain-2315', 'f-sv-crib'],
    },
    conclusion: L('Rakel fell at 22:46; the count after it was written, never heard.', 'Rakel 22:46’da düştü; ondan sonraki sayım hiç duyulmadı, yazıldı.', 'Rakel stürzte um 22:46; die Zählung danach wurde geschrieben, nie gehört.'),
    confirmText: L(
      'The coffee, the count, the latch, the cry, the latch again; then the boat, the rain, and two women at a card table. Nobody stood on the gallery after a quarter to eleven, and nobody counted redwings at half past twelve.',
      'Kahve, sayım, mandal, çığlık, yine mandal; sonra tekne, yağmur ve bir kart masasında iki kadın. On bire çeyrek kaladan sonra balkonda kimse durmadı; saat yarımda da kimse kızıl ardıç saymadı.',
      'Der Kaffee, die Zählung, der Riegel, der Schrei, wieder der Riegel; dann das Boot, der Regen und zwei Frauen am Kartentisch. Nach Viertel vor elf stand niemand mehr auf der Galerie, und um halb eins zählte niemand Rotdrosseln.',
    ),
  },

  // ── side question: optional, a second road to who was on the gallery
  {
    id: 'd-sv-ring', kind: 'fill',
    title: L('The ring on the gallery', 'Balkondaki halka', 'Der Ring auf der Galerie'),
    prompt: L(
      'Found between the gallery boards: {ring} The falcon string in the hut: {gap} The chicks the rings before it went on: {chicks} Who wore a falcon ring on a finger until Wednesday: {worn} That person: {who}.',
      'Balkon tahtalarının arasında bulunan: {ring} Kulübedeki doğan dizisi: {gap} Ondan önceki halkaların takıldığı yavrular: {chicks} Çarşambaya kadar parmağında doğan halkası taşıyan: {worn} O kişi: {who}.',
      'Zwischen den Bohlen der Galerie gefunden: {ring} Die Falkenschnur in der Hütte: {gap} Die Jungen, an die die Ringe davor kamen: {chicks} Wer bis Mittwoch einen Falkenring am Finger trug: {worn} Dieser Mensch: {who}.',
    ),
    blanks: [
      { id: 'ring', type: 'fact', label: L('the ring', 'halka', 'der Ring'), accept: ['f-sv-ring-found'] },
      { id: 'gap', type: 'fact', label: L('the string', 'dizi', 'die Schnur'), accept: ['f-sv-string-gap'] },
      { id: 'chicks', type: 'fact', label: L('the chicks', 'yavrular', 'die Jungen'), accept: ['f-sv-chicks'] },
      { id: 'worn', type: 'fact', label: L('the finger', 'parmak', 'der Finger'), accept: ['f-sv-ring-finger'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['jorunn'] },
    ],
    requires: { facts: ['f-sv-ring-finger'] },
    conclusion: L('The falcon ring on the gallery is the one Jorunn wore on her little finger.', 'Balkondaki doğan halkası, Jorunn’un serçe parmağında taşıdığı halka.', 'Der Falkenring auf der Galerie ist der, den Jorunn am kleinen Finger trug.'),
    confirmText: L(
      'The next ring after the three chicks, missing from its string, worn smooth on a finger for a year, and lying on the gallery boards by the rail. It came off on Wednesday night.',
      'Üç yavrudan sonraki halka; dizisinden eksik, bir yıl boyunca bir parmakta aşınıp pürüzsüzleşmiş ve balkon tahtalarında, korkuluğun dibinde. Çarşamba gecesi parmaktan çıktı.',
      'Der nächste Ring nach den drei Jungen: Er fehlt an seiner Schnur, ist ein Jahr lang an einem Finger blank getragen worden und lag auf den Bohlen am Geländer. In der Mittwochnacht ist er abgegangen.',
    ),
  },
];
