// SERVER-ONLY. Nothing Was Stolen — v2 game layer: clock, availability, finale (pair rounds, decoys, the accused's
// counter-move), the night after day 1 (a fork and the warrant), the newcomer's first day and the scripted ideal run.
// Two days. Day 1 makes it a murder, finds the fake in two photographs and the staged break-in, and puts the dealer's
// van at the bay: at the end of it two theories are alive (the dealer who etched the slice and sat outside; the
// colleague who laid it out and whom she rang at 21:24, but whose card left at 18:05). Day 2 splits them: the
// warrant, the job book, the network log.
import type { CaseV2 } from '../../engine/types.ts';
import { L } from '../text.ts';
import { facts } from './facts.ts';
import { scenes } from './scenes.ts';
import { deductions } from './deductions.ts';

export const meteoriteV2Layer: CaseV2 = {
  clock: {
    // Saturday and Sunday: the press conference and the coroner's signature are on Monday morning
    days: 2,
    minutesPerDay: 480,
    dayStart: '09:00',
    labSlots: 2,
    // raising a topic is a question too (as in the other full cases)
    costs: { openTopic: 5 },
    startLocationId: null,
    availability: {
      nora: [
        { day: 1, from: 120, to: 390, note: L('Shooting a wedding: free from 11:00 to 15:30', 'Bir düğün çekiyor: 11:00 ile 15:30 arası boş') },
        { day: 2 },
      ],
      astrid: [
        { day: 1, from: 60, to: 420, note: L('At the undertaker’s until 10:00', '10:00’a kadar cenaze işlerinde') },
        { day: 2, to: 180, note: L('At church with her son from 12:00', '12:00’den sonra oğluyla kilisede') },
      ],
      konrad: [
        { day: 1, from: 300, note: L('Driving back from Oslo, he says; in town from 14:00', 'Oslo’dan döndüğünü söylüyor; 14:00’ten sonra şehirde') },
        { day: 2 },
      ],
    },
  },

  facts,
  scenes,
  deductions,

  finale: {
    intro: L(
      'The prosecutor gives you one hour with the accused and a lawyer. Five defences, two tries each. A confirmed deduction speaks louder than a single fact.',
      'Savcı sana sanık ve avukatıyla bir saat veriyor. Beş savunma, her birine iki hak. Doğrulanmış bir çıkarım tek bir bulgudan daha gür konuşur.',
    ),
    rounds: [
      {
        id: 'r-mt-opportunity', kind: 'opportunity',
        defence: L('I left at five past six. I was at home when she died.', 'Altıyı beş geçe çıktım. O öldüğünde evdeydim.'),
        prompt: L('Show that he was in the building when she died.', 'Öldüğü sırada binada olduğunu göster.'),
        accept: ['d-mt-inside', 'f-mt-wifi-2131', 'ev-mt-wifi'],
        assist: ['d-mt-inside'], refutes: ['s-mt-simon-home'],
        decoys: ['d-mt-van', 'f-mt-nora-out', 'f-mt-astrid-out'],
        win: L('(The lens stops turning.) My phone, on the quay. I walked past. Walking past is not being inside.', '(Büyüteç dönmeyi bırakır.) Telefonum rıhtımdaydı. Önünden geçtim. Önünden geçmek içeride olmak değildir.'),
        lose: L('Half the staff live on Ostkai, Detective. Our phones say hello to that network every evening.', 'Personelin yarısı Ostkai’de oturur, Komiser. Telefonlarımız her akşam o ağa bir uğrar.'),
      },
      {
        id: 'r-mt-means', kind: 'means',
        defence: L('She went in during the purge. The alarm was off; there was a notice on the door in my own hand. A terrible accident.', 'Azot basılırken içeri girdi. Alarm kapalıydı; kapıda benim elimle yazılmış bir not vardı. Korkunç bir kaza.'),
        prompt: L('Show that she was shut in.', 'İçeri kapatıldığını göster.'),
        // wave 10: two pieces — the conclusion and a fact from the door, the panel or her hands that bears it out
        accept: ['d-mt-purge'],
        pair: {
          accept: ['f-mt-manual', 'f-mt-scuffs', 'f-mt-palm-out', 'f-mt-knuckles', 'f-mt-panel-wiped'],
          half: L('(The lawyer taps the table once.) That is a conclusion, Detective, not a thing. Show us the thing.', '(Avukat masaya bir kez vurur.) Bu bir sonuç, Komiser; kanıt değil. Elle tutulur bir şey gösterin.'),
        },
        assist: ['d-mt-purge'], refutes: ['s-mt-simon-bay'],
        decoys: ['d-mt-time', 'f-mt-alarm-off', 'f-mt-all-knew'],
        win: L('(His hand lies flat on the table, the way you hold a door.) She knocked. I kept thinking she would stop.', '(Eli masaya, bir kapıyı tutar gibi yapışır.) Vurdu. Hep duracak sandım.'),
        lose: L('A smear on a door. The store has had people in gloves in and out all week, Detective.', 'Kapıda bir leke. Depoya bütün hafta eldivenli insanlar girip çıktı, Komiser.'),
      },
      {
        id: 'r-mt-lie', kind: 'lie',
        defence: L('I found the Brunnsvik in drawer nine on Thursday. It had been there since the flood. I’ll swear to it.', 'Brunnsvik’i perşembe günü dokuz numaralı çekmecede buldum. Selden beri oradaydı. Yemin ederim.'),
        prompt: L('Show that the slice in drawer nine was never the Brunnsvik.', 'Dokuz numaralı çekmecedeki dilimin hiçbir zaman Brunnsvik olmadığını göster.'),
        accept: ['d-mt-twice', 'f-mt-edge-thu', 'ev-mt-photolog', 'f-mt-muonio', 'ev-mt-slicereport'],
        assist: ['d-mt-twice'], refutes: ['s-mt-simon-found'],
        decoys: ['d-mt-staged', 'f-mt-lost-1974', 'f-mt-drawer9-card'],
        win: L('Three-nine-oh. (He says it like a catalogue number, and then like something else.) Nora’s flash. Vera wanted it that way.', 'Üç-dokuz-sıfır. (Bunu önce bir envanter numarası gibi, sonra başka bir şey gibi söyler.) Nora’nın flaşı. Vera böyle isterdi.'),
        lose: L('Two photographs, two days, two slices. You are confusing a catalogue with a coincidence.', 'İki fotoğraf, iki gün, iki dilim. Bir envanteri bir rastlantıyla karıştırıyorsunuz.'),
      },
      {
        id: 'r-mt-staging', kind: 'staging',
        defence: L('Konrad Wiik sat at that bay with his engine running. Ask him what he etched, and for whom.', 'Konrad Wiik o kapıda motoru çalışır hâlde oturuyordu. Ona sorun: neyi, kimin için dağladı?'),
        prompt: L('Show who made the Brunnsvik, and who laid it in drawer nine.', 'Brunnsvik’i kimin yaptığını ve dokuz numaralı çekmeceye kimin koyduğunu göster.'),
        accept: ['d-mt-forger'],
        pair: {
          accept: ['f-mt-job-simon', 'ev-mt-jobbook', 'f-mt-tray9-se', 'f-mt-ink', 'f-mt-offcut'],
          half: L('(The lawyer, smoothly.) My client took a slice to be polished. Museums do. Show the court whose hands were in that drawer.', '(Avukat, pürüzsüz bir sesle.) Müvekkilim parlatılsın diye bir dilim götürdü. Müzeler bunu yapar. Mahkemeye o çekmecede kimin eli olduğunu gösterin.'),
        },
        assist: ['d-mt-forger'], refutes: ['s-mt-simon-nora'],
        decoys: ['d-mt-van', 'f-mt-g3-nora', 'f-mt-cigarillos'],
        win: L('Twenty to eight. Before anyone. (A small, terrible pride.) The card took me three evenings.', 'Sekize yirmi kala. Herkesten önce. (Küçük, korkunç bir gurur.) Kart üç akşamımı aldı.'),
        lose: L('Konrad cuts a hundred slices a month. Any of them could be in any drawer.', 'Konrad ayda yüz dilim keser. Herhangi biri herhangi bir çekmecede olabilir.'),
      },
      {
        id: 'r-mt-motive', kind: 'motive',
        defence: L('Why would I hurt her? She was the reason I was ever in that building.', 'Ona neden zarar vereyim? O binada olmamın tek sebebi oydu.'),
        prompt: L('Show what Thursday would have cost him.', 'Perşembenin ona neye mal olacağını göster.'),
        accept: ['d-mt-motive', 'f-mt-nosignificance', 'f-mt-vote'],
        assist: ['d-mt-motive'], refutes: ['s-mt-simon-fine'],
        decoys: ['f-mt-wiik-offer', 'f-mt-press', 'd-mt-astrid'],
        win: L('(He takes the lens from round his neck and lays it on the table.) Eleven visitors a day. I built it for the twelfth.', '(Büyüteci boynundan çıkarıp masaya koyar.) Günde on bir ziyaretçi. Ben o salonu on ikinci için kurdum.'),
        lose: L('Every keeper in the country is fighting a committee, Detective. None of us kills for it.', 'Bu ülkedeki bütün küratörler bir komisyonla savaşıyor, Komiser. Hiçbirimiz bunun için adam öldürmüyor.'),
      },
    ],
    // wave 10: the accused's counter-move — his own staff-door record, after the phone has put him on the quay
    counter: {
      afterRound: 'r-mt-opportunity',
      defence: L(
        '(He slides a printout across the table.) Our own staff door, Detective. Out at five past six, and no card after that, mine or anyone’s. Nobody walks through a card reader.',
        '(Masanın üstünden bir çıktı iter.) Kendi personel kapımız, Komiser. Altıyı beş geçe çıkış; ondan sonra ne benim kartım var ne başkasının. Kimse bir kart okuyucusunun içinden geçemez.',
      ),
      exhibit: L('Staff door card log, Friday: 18:05 OUT · S. EKDAHL. No further entry until Saturday 06:20.', 'Personel kapısı kart kaydı, cuma: 18:05 ÇIKIŞ · S. EKDAHL. Cumartesi 06:20’ye kadar başka giriş yok.'),
      accept: ['f-mt-bay-key', 'f-mt-someone-bay', 'f-mt-bay-2240', 'f-mt-drips', 'f-mt-man-2133', 'f-mt-nils-foot', 'f-mt-wiik-saw', 'd-mt-night'],
      win: L('(He looks at the printout, then folds it in half, carefully, along a straight line.)', '(Çıktıya bakar, sonra özenle, dümdüz bir çizgi boyunca ikiye katlar.)'),
      lose: L('(The lawyer nods.) Then my client was never inside the building after six.', '(Avukat başını sallar.) O hâlde müvekkilim saat altıdan sonra binaya hiç girmedi.'),
    },
    confession: {
      line: L(
        'She held the two prints under her lamp and said, “We don’t lie about stones, Simon. It’s the one thing we don’t do.” She would ring the committee in the morning. I shut the door and leaned on it. I told myself: only until she agrees. … I was nineteen when she put a lens in my hand. The last thing she looked at through it was my lie.',
        'İki fotoğrafı lambasının altına tutup “Taşlar konusunda yalan söylemeyiz, Simon. Yapmadığımız tek şey bu,” dedi. Sabah komisyonu arayacaktı. Kapıyı kapadım, sırtımı dayadım. Kendime, razı olana kadar, dedim. … Elime o büyüteci verdiğinde on dokuz yaşındaydım. Onunla baktığı son şey benim yalanımdı.',
      ),
      statementId: 's-mt-simon-confession',
    },
    innocents: {
      nora: {
        defence: L('I was on Storgata at twenty to ten. A jeweller signed for my prints.', 'Ona yirmi kala Storgata’daydım. Bir kuyumcu baskılarımı imzalayıp teslim aldı.'),
        collapse: L(
          'The jeweller’s note puts Nora two kilometres away at 21:40, and the museum’s own network lost her phone at 21:23. The charge falls apart; whoever came in at the bay is still out there.',
          'Kuyumcunun notu Nora’yı 21:40’ta iki kilometre ötede gösteriyor; müzenin kendi ağı da telefonunu 21:23’te kaybetmiş. Suçlama dağılıyor; yükleme kapısından giren hâlâ dışarıda.',
        ),
      },
      astrid: {
        defence: L('I was home with my son by six minutes past eight.', 'Sekizi altı geçe oğlumla evdeydim.'),
        collapse: L(
          'The guard signed Astrid out at 19:40 and her taxi left her in Vesterlund at 20:06, an hour and forty minutes before the store door shut. The prosecutor withdraws the charge and sends her home to her boy.',
          'Bekçi Astrid’in çıkışını 19:40’ta yazmış, taksisi de onu 20:06’da Vesterlund’a bırakmış; depo kapısı kapanmadan bir saat kırk dakika önce. Savcı suçlamayı geri çekip onu oğlunun yanına gönderiyor.',
        ),
      },
      konrad: {
        defence: L('I never got out of my van. My own camera will tell you so.', 'Minibüsümden hiç inmedim. Kendi kameram size bunu söyler.'),
        collapse: L(
          'His dashcam shows his door shut from 21:19 to 21:58 and a man on foot going in at the bay at 21:33. Konrad Wiik etched a fake, but he never set foot in the building. The charge sinks; the man with the striped umbrella is still out there.',
          'Araç kamerası kapısının 21:19’dan 21:58’e kadar kapalı kaldığını, 21:33’te de yürüyerek gelen bir adamın yükleme kapısından girdiğini gösteriyor. Konrad Wiik bir sahteyi dağlamış ama binaya hiç adım atmamış. Suçlama batıyor; çizgili şemsiyeli adam hâlâ dışarıda.',
        ),
      },
    },
    // 10 of the 13 questions: the airtight case may skip the side question and two others
    stars: { proofDeductions: 0.75 },
  },

  // The first story event whose requirement is met fires; the fork is a separate channel.
  nightEvents: [
    {
      // the fork: the network log overnight, or Nils's round at the same hour as last night
      id: 'n1-mt-nils', afterDay: 1, requires: { deductions: ['d-mt-purge'] },
      title: L('Two calls at nine', 'Saat dokuzda iki telefon'),
      text: L(
        'At 21:00 the museum’s IT contractor rings: he can pull the staff Wi-Fi log overnight if someone signs for it. Ten minutes later Nils Brekke rings from his desk on Ostkai. “I wrote down someone at the bay. I keep seeing it. Walk the round with me, Detective, at the same time as last night.”',
        'Saat 21:00’de müzenin bilgi işlem firması arıyor: biri imza atarsa personel ağının kaydını gece çıkarabilirmiş. On dakika sonra Nils Brekke Ostkai’deki masasından arıyor. “Yükleme kapısında birini yazmıştım. Gözümün önünden gitmiyor. Dün geceki saatte turu benimle yürüyün, Komiser.”',
      ),
      choice: {
        prompt: L('What do you do with tonight?', 'Bu geceyi neye ayırıyorsun?'),
        options: [
          {
            id: 'fk-mt-it', label: L('Sign for the network log', 'Ağ kaydı için imza at'),
            text: L(
              'You sign at the desk and go home. The log is pulled overnight; one of your lab lines is busy until about 11:00.',
              'Masada imzayı atıp eve gidersin. Kayıt gece çıkarılıyor; laboratuvar hatlarından biri saat 11:00’e kadar meşgul.',
            ),
            lab: 'a-mt-wifi',
          },
          {
            id: 'fk-mt-walk', label: L('Walk the round with Nils', 'Nils’le turu yürü'), minutes: 60,
            text: L(
              'At 21:35 you stand with Nils on the wet quay where he stood last night, and he tells it again, slowly. You start tomorrow an hour late.',
              'Saat 21:35’te Nils’le, onun dün gece durduğu ıslak rıhtımda durursun; o da her şeyi yeniden, ağır ağır anlatır. Yarına bir saat geç başlarsın.',
            ),
            grants: { evidence: ['ev-mt-nils2'] },
          },
        ],
      },
    },
    {
      // the warrant takes a night (W13-F): the judge signs on Saturday evening
      id: 'n1-mt-warrant', afterDay: 1, requires: { deductions: ['d-mt-van'] },
      title: L('The judge signs', 'Hâkim imzaladı'),
      text: L(
        'At 21:10 the duty judge signs the warrant for Wiik’s workshop and van. Earlier, at 20:30, Simon Ekdahl rang the desk to ask whether Monday’s press conference may go ahead. “It’s what she would have wanted, Detective.”',
        'Saat 21:10’da nöbetçi hâkim Wiik’in atölyesi ve minibüsü için arama kararını imzalıyor. Daha önce, 20:30’da, Simon Ekdahl emniyeti arayıp pazartesi basın toplantısının yapılıp yapılamayacağını sormuş. “O da bunu isterdi, Komiser.”',
      ),
      grants: { evidence: ['ev-mt-warrant'] },
    },
    {
      id: 'n1-mt-simon', afterDay: 1, requires: { deductions: ['d-mt-twice'] },
      title: L('The deputy rings', 'Küratör yardımcısı arıyor'),
      text: L(
        'At 20:30 Simon Ekdahl rings the desk to ask whether Monday’s press conference may go ahead. “It’s what she would have wanted, Detective.” He asks, too, when the gallery can be opened again.',
        'Saat 20:30’da Simon Ekdahl emniyeti arayıp pazartesi basın toplantısının yapılıp yapılamayacağını soruyor. “O da bunu isterdi, Komiser.” Salonun ne zaman yeniden açılabileceğini de soruyor.',
      ),
    },
    {
      id: 'n-mt-day1', afterDay: 1,
      title: L('Night desk', 'Gece nöbeti'),
      text: L(
        'The night desk leaves a note: the director rang twice about Monday. Underneath, in another hand: “Coroner’s officer wants a decision by Monday morning.”',
        'Nöbetçi amir bir not bırakmış: müdür pazartesi için iki kez aramış. Altında başka bir el yazısıyla: “Adli tıp memuru pazartesi sabahına kadar karar istiyor.”',
      ),
    },
  ],

  // A sensible first-timer's day 1: goes down to the store, guesses "the timer" once, looks again, then follows her
  // to her desk and the photographs. Early win: "An accident?" at about 09:50 (~6 real minutes).
  newcomerPath: {
    firstWinBy: 150,
    firstWinRealMinutes: 10,
    minConfirmedDay1: 2,
    steps: [
      { do: 'lab', analysis: 'a-mt-key' },
      { do: 'travel', to: 'loc-mt-store' },
      { do: 'inspect', zone: 'z-mt-storedoor' },
      { do: 'detail', zone: 'z-mt-storedoor', detail: 'd-mt-sign' },
      { do: 'detail', zone: 'z-mt-storedoor', detail: 'd-mt-pushbar' },
      { do: 'inspect', zone: 'z-mt-panel' },
      { do: 'detail', zone: 'z-mt-panel', detail: 'd-mt-display' },
      { do: 'wrongDeduce', deduction: 'd-mt-purge', fills: { how: 'o-timer', panel: 'f-mt-manual', door: 'f-mt-scuffs' } },
      { do: 'deduce', deduction: 'd-mt-purge', fills: { how: 'o-hand', panel: 'f-mt-manual', door: 'f-mt-scuffs' } },
      { do: 'lab', analysis: 'a-mt-autopsy' },
      { do: 'inspect', zone: 'z-mt-floor' },
      { do: 'detail', zone: 'z-mt-floor', detail: 'd-mt-clip' },
      { do: 'inspect', zone: 'z-mt-drawer6' },
      { do: 'detail', zone: 'z-mt-drawer6', detail: 'd-mt-tray6' },
      { do: 'travel', to: 'loc-mt-office' },
      { do: 'inspect', zone: 'z-mt-veradesk' },
      { do: 'detail', zone: 'z-mt-veradesk', detail: 'd-mt-notebook' },
      { do: 'inspect', zone: 'z-mt-pc' },
      { do: 'collect', evidence: 'ev-mt-photolog', fact: 'f-mt-edge-thu' },
      { do: 'collect', evidence: 'ev-mt-photolog', fact: 'f-mt-edge-wed' },
      { do: 'deduce', deduction: 'd-mt-twice', fills: { first: 'f-mt-edge-wed', second: 'f-mt-edge-thu', gap: 'f-mt-slot-empty', what: 'o-390' } },
      { do: 'travel', to: 'loc-mt-quay' },
      { do: 'inspect', zone: 'z-mt-guarddesk' },
      { do: 'collect', evidence: 'ev-mt-roundlog', fact: 'f-mt-astrid-in' },
      { do: 'interview', suspect: 'astrid' },
      { do: 'topic', suspect: 'astrid', topic: 't-visit' },
      { do: 'wrongPresent', suspect: 'astrid', claim: 'c-mt-astrid-month', item: 'f-mt-edge-wed' },
      { do: 'present', suspect: 'astrid', claim: 'c-mt-astrid-month', item: 'f-mt-astrid-in' },
      { do: 'leave', suspect: 'astrid' },
      { do: 'endDay' },
    ],
  },

  // A scripted perfect run (all three stars). The validator replays it under the real rules.
  idealPath: [
    // ── day 1 (Saturday): the store, the photographs, the guard's book, the daughter, the gallery, the dealer
    { do: 'lab', analysis: 'a-mt-key' },
    { do: 'collect', evidence: 'ev-mt-insurer', fact: 'f-mt-insurer-count' },
    { do: 'travel', to: 'loc-mt-store' },
    { do: 'inspect', zone: 'z-mt-panel' },
    { do: 'detail', zone: 'z-mt-panel', detail: 'd-mt-display' },
    { do: 'collect', evidence: 'ev-mt-purgelog', fact: 'f-mt-door-2146' },
    { do: 'collect', evidence: 'ev-mt-purgelog', fact: 'f-mt-o2-2150' },
    { do: 'inspect', zone: 'z-mt-storedoor' },
    { do: 'detail', zone: 'z-mt-storedoor', detail: 'd-mt-pushbar' },
    { do: 'deduce', deduction: 'd-mt-purge', fills: { how: 'o-hand', panel: 'f-mt-manual', door: 'f-mt-scuffs' } },
    { do: 'lab', analysis: 'a-mt-autopsy' },
    { do: 'deduce', deduction: 'd-mt-time', fills: { closed: '21:46', purge: '21:47', gone: '21:50', proof: 'f-mt-o2-2150' } },
    { do: 'inspect', zone: 'z-mt-drawer6' },
    { do: 'detail', zone: 'z-mt-drawer6', detail: 'd-mt-tray6' },
    { do: 'travel', to: 'loc-mt-office' },
    { do: 'inspect', zone: 'z-mt-pc' },
    { do: 'collect', evidence: 'ev-mt-photolog', fact: 'f-mt-edge-wed' },
    { do: 'collect', evidence: 'ev-mt-photolog', fact: 'f-mt-edge-thu' },
    { do: 'collect', evidence: 'ev-mt-photolog', fact: 'f-mt-tray9-se' },
    { do: 'deduce', deduction: 'd-mt-twice', fills: { first: 'f-mt-edge-wed', second: 'f-mt-edge-thu', gap: 'f-mt-slot-empty', what: 'o-390' } },
    { do: 'inspect', zone: 'z-mt-phone' },
    { do: 'collect', evidence: 'ev-mt-calls', fact: 'f-mt-call-wiik' },
    { do: 'collect', evidence: 'ev-mt-calls', fact: 'f-mt-call-2124' },
    { do: 'inspect', zone: 'z-mt-veradesk' },
    { do: 'detail', zone: 'z-mt-veradesk', detail: 'd-mt-cert' },
    { do: 'inspect', zone: 'z-mt-director' },
    { do: 'collect', evidence: 'ev-mt-committee', fact: 'f-mt-nosignificance' },
    { do: 'travel', to: 'loc-mt-quay' },
    { do: 'inspect', zone: 'z-mt-guarddesk' },
    { do: 'collect', evidence: 'ev-mt-roundlog', fact: 'f-mt-van-2135' },
    { do: 'collect', evidence: 'ev-mt-roundlog', fact: 'f-mt-someone-bay' },
    { do: 'collect', evidence: 'ev-mt-roundlog', fact: 'f-mt-astrid-in' },
    { do: 'collect', evidence: 'ev-mt-roundlog', fact: 'f-mt-astrid-out' },
    { do: 'collect', evidence: 'ev-mt-cardlog', fact: 'f-mt-nora-out' },
    { do: 'deduce', deduction: 'd-mt-van', fills: { time: '21:35', van: 'f-mt-van-2135', who: 'konrad', call: 'f-mt-call-wiik' } },
    { do: 'labCollect' },
    { do: 'interview', suspect: 'astrid' },
    { do: 'topic', suspect: 'astrid', topic: 't-visit' },
    { do: 'present', suspect: 'astrid', claim: 'c-mt-astrid-month', item: 'f-mt-astrid-in' },
    { do: 'leave', suspect: 'astrid' },
    { do: 'collect', evidence: 'ev-mt-taxi', fact: 'f-mt-taxi-2006' },
    { do: 'deduce', deduction: 'd-mt-astrid', fills: { in: '19:05', out: '19:40', where: 'f-mt-taxi-2006', who: 'astrid' } },
    { do: 'travel', to: 'loc-mt-gallery' },
    { do: 'inspect', zone: 'z-mt-brunnsvik' },
    { do: 'detail', zone: 'z-mt-brunnsvik', detail: 'd-mt-newlabel' },
    { do: 'lab', analysis: 'a-mt-slice' },
    { do: 'inspect', zone: 'z-mt-sensor' },
    { do: 'collect', evidence: 'ev-mt-alarmlog', fact: 'f-mt-motion-0152' },
    { do: 'collect', evidence: 'ev-mt-alarmlog', fact: 'f-mt-alarm-0210' },
    { do: 'inspect', zone: 'z-mt-firedoor' },
    { do: 'detail', zone: 'z-mt-firedoor', detail: 'd-mt-bar' },
    { do: 'deduce', deduction: 'd-mt-staged', fills: { motion: '01:52', door: '02:10', forced: 'f-mt-pried-inside', from: 'o-inside', count: 'f-mt-insurer-count' } },
    { do: 'labCollect' },
    { do: 'interview', suspect: 'konrad' },
    { do: 'topic', suspect: 'konrad', topic: 't-night' },
    { do: 'present', suspect: 'konrad', claim: 'c-mt-wiik-oslo', item: 'f-mt-van-2135' },
    { do: 'press', suspect: 'konrad', claim: 'c-mt-wiik-van' },
    { do: 'leave', suspect: 'konrad' },
    { do: 'endDay' },

    // ── day 2 (Sunday): the network log overnight, the warrant, the job book; then the deputy
    { do: 'nightChoice', option: 'fk-mt-it' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-mt-slicereport', fact: 'f-mt-muonio' },
    { do: 'travel', to: 'loc-mt-workshop' },
    { do: 'inspect', zone: 'z-mt-jobbook' },
    { do: 'collect', evidence: 'ev-mt-jobbook', fact: 'f-mt-job-simon' },
    { do: 'deduce', deduction: 'd-mt-forger', fills: { job: 'f-mt-job-simon', who: 'simon', tray: 'f-mt-tray9-se' } },
    { do: 'interview', suspect: 'konrad' },
    { do: 'present', suspect: 'konrad', claim: 'c-mt-wiik-why', item: 'f-mt-job-simon' },
    { do: 'leave', suspect: 'konrad' },
    { do: 'interview', suspect: 'simon' },
    { do: 'topic', suspect: 'simon', topic: 't-recount' },
    { do: 'present', suspect: 'simon', claim: 'c-mt-simon-found', item: 'd-mt-twice' },
    { do: 'topic', suspect: 'simon', topic: 't-gallery' },
    { do: 'present', suspect: 'simon', claim: 'c-mt-simon-fine', item: 'f-mt-nosignificance' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-mt-wifi', fact: 'f-mt-wifi-2131' },
    { do: 'deduce', deduction: 'd-mt-inside', fills: { call: '21:24', who: 'simon', joined: '21:31', proof: 'f-mt-wifi-2131' } },
    { do: 'topic', suspect: 'simon', topic: 't-night' },
    { do: 'present', suspect: 'simon', claim: 'c-mt-simon-home', item: 'd-mt-inside' },
    { do: 'leave', suspect: 'simon' },
    { do: 'deduce', deduction: 'd-mt-motive', fills: { lack: 'f-mt-nosignificance', star: 'f-mt-firstfall', given: 'f-mt-simon-built', who: 'simon' } },
    { do: 'deduce', deduction: 'd-mt-night', order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'], outlier: 'k9' },
    {
      do: 'finale', accused: 'simon',
      answers: ['d-mt-inside', 'f-mt-someone-bay', 'd-mt-purge', 'f-mt-scuffs', 'd-mt-twice', 'd-mt-forger', 'f-mt-job-simon', 'd-mt-motive'],
    },
  ],
};
