// SERVER-ONLY. Nothing Was Stolen — the deduction notebook (13 questions) and what each confirmation opens.
// Core chain: the store (murder) → the time → the two photographs (the fake) → the break-in (staged for the count) →
// the van at the bay (the dealer, and a warrant) → the phone on the network (who came back) → who made the fake → why.
// Each of the three innocents has a question that clears them; one side question (the ink on the old card) is optional.
// Prompts are open sentences (VOICE_GUIDE §4.7): they never print the conclusion, never name the culprit and put no
// gendered pronoun next to a person blank. Turkish prompts never attach a case suffix to a blank. `conclusion` is the
// short chip label (CONTRACT_V2 §18); `confirmText` is the stamp's narration.
import type { DeductionDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const deductions: DeductionDef[] = [
  {
    id: 'd-mt-purge', kind: 'fill',
    title: L('An accident?', 'Kaza mı?'),
    prompt: L(
      'The purge that filled the store {how}. What the panel says: {panel} What the inside of the door says: {door}',
      'Depoyu dolduran azot: {how}. Panelin söylediği: {panel} Kapının iç yüzünün söylediği: {door}',
    ),
    blanks: [
      {
        id: 'how', type: 'choice', label: L('how it started', 'nasıl başladı'),
        options: [
          { id: 'o-hand', text: L('was started by hand, outside the door', 'kapının dışından, elle başlatıldı') },
          { id: 'o-timer', text: L('ran on its nightly timer', 'gece zamanlayıcısıyla çalıştı') },
          { id: 'o-inside', text: L('was started from inside by mistake', 'içeriden, yanlışlıkla başlatıldı') },
          { id: 'o-fault', text: L('came from a fault in the panel', 'paneldeki bir arızadan çıktı') },
        ],
        accept: ['o-hand'],
      },
      { id: 'panel', type: 'fact', label: L('the panel', 'panel'), accept: ['f-mt-manual'] },
      { id: 'door', type: 'fact', label: L('the door', 'kapı'), accept: ['f-mt-scuffs', 'f-mt-palm-out', 'f-mt-knuckles'] },
    ],
    requires: { facts: ['f-mt-manual'] },
    notYet: L(
      'Not yet. A panel tells you how the purge began; you still need something that tells you she could not get out.',
      'Henüz değil. Panel azotun nasıl başladığını söyler; içeriden çıkamadığını gösteren bir şey hâlâ eksik.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-mt-autopsy' }],
    conclusion: L('Someone started the purge by hand while Vera was inside.', 'Vera içerideyken biri azotu elle başlattı.'),
    confirmText: L(
      'Not an accident: the purge was started from outside the door, and she fought to get out.',
      'Kaza değil: azot kapının dışından başlatıldı, o da çıkmak için kapıyla boğuştu.',
    ),
  },
  {
    id: 'd-mt-time', kind: 'fill',
    title: L('When she died', 'Ne zaman öldü'),
    prompt: L(
      'The store door closed at {closed}. The purge began at {purge}. The air was gone by {gone}: {proof}',
      'Deponun kapısının kapandığı saat: {closed}. Azotun başladığı saat: {purge}. Havanın tükendiği saat: {gone}. Kanıtı: {proof}',
    ),
    blanks: [
      { id: 'closed', type: 'time', label: L('door closed', 'kapı kapandı'), accept: ['21:46'] },
      { id: 'purge', type: 'time', label: L('purge', 'azot'), accept: ['21:47'] },
      { id: 'gone', type: 'time', label: L('no air', 'hava yok'), accept: ['21:50'] },
      { id: 'proof', type: 'fact', label: L('proof', 'kanıt'), accept: ['f-mt-o2-2150', 'f-mt-hypoxia'] },
    ],
    requires: { facts: ['f-mt-o2-2150'] },
    conclusion: L('Vera died between 21:46 and 21:50.', 'Vera 21:46 ile 21:50 arasında öldü.'),
    confirmText: L(
      'The door shut at 21:46, the purge began a minute later, and by 21:50 there was nothing left to breathe.',
      'Kapı 21:46’da kapandı, azot bir dakika sonra başladı; 21:50’de solunacak bir şey kalmamıştı.',
    ),
  },
  {
    id: 'd-mt-twice', kind: 'fill',
    title: L('Counted twice', 'İki kez sayılan'),
    prompt: L(
      'Wednesday’s photograph of drawer 6, the number on the slice’s edge: {first} Thursday’s photograph of the slice in drawer 9: {second} What drawer 6 holds now: {gap} So the slice found in drawer 9 is {what}.',
      'Çarşamba günü 6 numaralı çekmecede çekilen fotoğrafta dilimin kenarındaki numara: {first} Perşembe günü 9 numaralı çekmecedeki dilimin fotoğrafı: {second} 6 numaralı çekmecede şimdi olan: {gap} Yani 9 numaralı çekmecede bulunan dilim: {what}.',
    ),
    blanks: [
      { id: 'first', type: 'fact', label: L('Wednesday', 'çarşamba'), accept: ['f-mt-edge-wed'] },
      { id: 'second', type: 'fact', label: L('Thursday', 'perşembe'), accept: ['f-mt-edge-thu'] },
      { id: 'gap', type: 'fact', label: L('drawer 6', '6 numaralı çekmece'), accept: ['f-mt-slot-empty'] },
      {
        id: 'what', type: 'choice', label: L('the slice', 'dilim'),
        options: [
          { id: 'o-390', text: L('M-0390, counted a second time under another number', 'M-0390; ikinci kez başka bir numarayla sayılmış') },
          { id: 'o-real', text: L('the Brunnsvik, misfiled since the 1974 flood', 'Brunnsvik; 1974 selinden beri yanlış yere konmuş') },
          { id: 'o-pair', text: L('a second piece of the Brunnsvik fall', 'Brunnsvik düşüşünden ikinci bir parça') },
          { id: 'o-gift', text: L('a gift that was never catalogued', 'hiç envantere girmemiş bir bağış') },
        ],
        accept: ['o-390'],
      },
    ],
    requires: { facts: ['f-mt-edge-thu'] },
    notYet: L(
      'Not yet. One photograph shows a number; you need to know where else that number was, and what is left there now.',
      'Henüz değil. Bir fotoğraf bir numara gösteriyor; o numaranın başka nerede olduğunu ve orada şimdi ne kaldığını bilmen gerek.',
    ),
    effects: [
      { type: 'unlock', target: 'analysis:a-mt-slice' },
      { type: 'unlock', target: 'analysis:a-mt-card' },
    ],
    conclusion: L('The “Brunnsvik” is M-0390, counted twice under two numbers.', '“Brunnsvik” aslında M-0390; iki numarayla iki kez sayılmış.'),
    confirmText: L(
      'The register was whole because one slice was counted twice: on Wednesday as itself, on Thursday as the Brunnsvik.',
      'Envanter, bir dilim iki kez sayıldığı için eksiksizdi: çarşamba kendi adıyla, perşembe Brunnsvik diye.',
    ),
  },
  {
    id: 'd-mt-staged', kind: 'fill',
    title: L('Nothing was stolen', 'Hiçbir şey çalınmadı'),
    prompt: L(
      'Something moved in the gallery at {motion}; the fire door went at {door}. The fire door: {forced} The break-in came {from}. What it set in motion: {count}',
      'Salonda bir şeyin kıpırdadığı saat: {motion}. Yangın kapısının açıldığı saat: {door}. Yangın kapısı: {forced} Zorlamanın geldiği taraf: {from}. Başlattığı şey: {count}',
    ),
    blanks: [
      { id: 'motion', type: 'time', label: L('movement', 'hareket'), accept: ['01:52'] },
      { id: 'door', type: 'time', label: L('fire door', 'yangın kapısı'), accept: ['02:10'] },
      { id: 'forced', type: 'fact', label: L('the door', 'kapı'), accept: ['f-mt-pried-inside'] },
      {
        id: 'from', type: 'choice', label: L('from where', 'nereden'),
        options: [
          { id: 'o-inside', text: L('from inside the building', 'binanın içinden') },
          { id: 'o-quay', text: L('from the quay', 'rıhtımdan') },
          { id: 'o-roof', text: L('through the roof', 'çatıdan') },
          { id: 'o-maritime', text: L('from the Maritime Museum next door', 'yandaki Denizcilik Müzesi’nden') },
        ],
        accept: ['o-inside'],
      },
      { id: 'count', type: 'fact', label: L('what followed', 'ardından gelen'), accept: ['f-mt-insurer-count'] },
    ],
    requires: { facts: ['f-mt-motion-0152'] },
    notYet: L(
      'Not yet. Two times tell you the order; the door itself has to tell you which side it was forced from.',
      'Henüz değil. İki saat sırayı söyler; kapının hangi taraftan zorlandığını ise kapının kendisi söylemeli.',
    ),
    conclusion: L('The break-in was staged from inside to force a full count.', 'Hırsızlık girişimi, tam bir sayımı zorunlu kılmak için içeriden düzenlendi.'),
    confirmText: L(
      'Nobody broke in. Someone already inside opened the cases, forced the door outwards, took nothing, and got the count they needed.',
      'Kimse zorla girmedi. İçerideki biri vitrinleri açtı, kapıyı dışarı doğru zorladı, hiçbir şey almadı ve ihtiyaç duyduğu sayımı elde etti.',
    ),
  },
  {
    id: 'd-mt-van', kind: 'fill',
    title: L('The van at the bay', 'Yükleme kapısındaki minibüs'),
    prompt: L(
      'At {time} a van stood at the loading bay with its engine running: {van} It belongs to {who}. Who had asked that person to come that evening: {call}',
      'Saat {time} olduğunda yükleme kapısında motoru çalışan bir minibüs vardı: {van} Sahibi: {who}. O kişiyi o akşam oraya kimin çağırdığı: {call}',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('at the bay', 'kapıda'), accept: ['21:35'] },
      { id: 'van', type: 'fact', label: L('the van', 'minibüs'), accept: ['f-mt-van-2135'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin'), accept: ['konrad'] },
      { id: 'call', type: 'fact', label: L('the call', 'arama'), accept: ['f-mt-call-wiik'] },
    ],
    requires: { facts: ['f-mt-van-2135'] },
    notYet: L(
      'Not yet. A van at the door is a sighting; you need why it was there.',
      'Henüz değil. Kapıdaki bir minibüs yalnızca bir görüntü; orada ne aradığını bilmen gerek.',
    ),
    effects: [
      { type: 'grant', evidence: ['ev-mt-warrantreq'] },
      { type: 'unlock', target: 'analysis:a-mt-warrant' },
    ],
    conclusion: L('Wiik’s van was at the bay at 21:35; Vera had rung him at 20:50.', 'Wiik’in minibüsü 21:35’te kapıdaydı; Vera onu 20:50’de aramıştı.'),
    confirmText: L(
      'The dealer was at the bay, called there by her. The prosecutor sends the duty judge a warrant for his workshop and his van.',
      'Satıcı, onun çağrısıyla yükleme kapısındaydı. Savcı nöbetçi hâkime atölyesi ve minibüsü için arama kararı talebi gönderiyor.',
    ),
  },
  {
    id: 'd-mt-astrid', kind: 'fill',
    title: L('The daughter’s visit', 'Kızın ziyareti'),
    prompt: L(
      'The visitor signed in at {in} and out at {out}. Where that visitor was when the store door closed: {where} The visitor: {who}.',
      'Ziyaretçinin giriş saati: {in}. Çıkış saati: {out}. Deponun kapısı kapandığında ziyaretçinin bulunduğu yer: {where} Ziyaretçi: {who}.',
    ),
    blanks: [
      { id: 'in', type: 'time', label: L('in', 'giriş'), accept: ['19:05'] },
      { id: 'out', type: 'time', label: L('out', 'çıkış'), accept: ['19:40'] },
      { id: 'where', type: 'fact', label: L('at 21:46', '21:46’da'), accept: ['f-mt-taxi-2006'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['astrid'] },
    ],
    requires: { facts: ['f-mt-astrid-in'] },
    notYet: L(
      'Not yet. The book says when the visitor left the building, not where the visitor went.',
      'Henüz değil. Defter ziyaretçinin binadan ne zaman çıktığını söylüyor; nereye gittiğini değil.',
    ),
    effects: [{ type: 'unlock', target: 'topic:astrid:t-mother' }],
    conclusion: L('Astrid left at 19:40 and was home in Vesterlund by 20:06.', 'Astrid 19:40’ta çıktı, 20:06’da Vesterlund’daki evindeydi.'),
    confirmText: L('Astrid quarrelled with her mother and went home by taxi, two hours before the door closed.', 'Astrid annesiyle tartıştı ve kapı kapanmadan iki saat önce taksiyle eve gitti.'),
  },
  {
    id: 'd-mt-nora', kind: 'fill',
    title: L('The photographer’s evening', 'Fotoğrafçının akşamı'),
    prompt: L(
      'The card went out at {out}. Where its holder was at 21:40: {where} The holder: {who}.',
      'Kartın çıkış saati: {out}. Sahibinin 21:40’ta bulunduğu yer: {where} Kartın sahibi: {who}.',
    ),
    blanks: [
      { id: 'out', type: 'time', label: L('out', 'çıkış'), accept: ['21:22'] },
      { id: 'where', type: 'fact', label: L('at 21:40', '21:40’ta'), accept: ['f-mt-jeweller-2140'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['nora'] },
    ],
    requires: { facts: ['f-mt-nora-out'] },
    notYet: L(
      'Not yet. A card that leaves by one door says nothing about the door that has no reader.',
      'Henüz değil. Bir kapıdan çıkan kart, okuyucusu olmayan kapı hakkında hiçbir şey söylemez.',
    ),
    effects: [{ type: 'unlock', target: 'topic:nora:t-photos' }],
    conclusion: L('Nora was on Storgata, two kilometres away, at 21:40.', 'Nora 21:40’ta iki kilometre ötede, Storgata’daydı.'),
    confirmText: L('Nora left at 21:22 and signed prints over to a jeweller across town at 21:40.', 'Nora 21:22’de çıktı ve 21:40’ta şehrin öbür ucunda bir kuyumcuya baskı teslim etti.'),
  },
  {
    id: 'd-mt-konrad', kind: 'fill',
    title: L('The driver stayed', 'Sürücü inmedi'),
    prompt: L(
      'At {time} the van was at the bay. Who went in, and how: {proof} The van’s driver: {who}.',
      'Minibüsün kapıda görüldüğü saat: {time}. İçeri kimin, nasıl girdiği: {proof} Minibüsün sürücüsü: {who}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('at the bay', 'kapıda'), accept: ['21:35'] },
      { id: 'proof', type: 'fact', label: L('who went in', 'kim girdi'), accept: ['f-mt-man-2133', 'f-mt-nils-foot', 'f-mt-driver-stayed'] },
      { id: 'who', type: 'person', label: L('driver', 'sürücü'), accept: ['konrad'] },
    ],
    requires: { deductions: ['d-mt-van'] },
    notYet: L(
      'Not yet. You know the van was there; you need someone who watched the bay door.',
      'Henüz değil. Minibüsün orada olduğunu biliyorsun; yükleme kapısını izlemiş birine ihtiyacın var.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-mt-wifi' }],
    conclusion: L('Konrad never left his van; someone on foot went in at the bay.', 'Konrad minibüsten hiç inmedi; kapıdan yürüyerek gelen biri girdi.'),
    confirmText: L(
      'The dealer sat in his van the whole time. Someone else came along the quay on foot and went in. The museum’s IT can now be asked whose phone was in the building.',
      'Satıcı bütün o süre minibüsünde oturdu. Rıhtım boyunca yürüyerek gelen başka biri içeri girdi. Artık müzenin bilgi işlem firmasına binada kimin telefonu olduğu sorulabilir.',
    ),
  },
  {
    id: 'd-mt-inside', kind: 'fill',
    title: L('The second call', 'İkinci arama'),
    prompt: L(
      'Her second call went at {call} to {who}. That person’s phone joined the staff network at {joined}: {proof}',
      'İkinci aramanın saati: {call}. Aranan: {who}. O kişinin telefonunun personel ağına bağlandığı saat: {joined}. Kanıtı: {proof}',
    ),
    blanks: [
      { id: 'call', type: 'time', label: L('the call', 'arama'), accept: ['21:24'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['simon'] },
      { id: 'joined', type: 'time', label: L('on the network', 'ağda'), accept: ['21:31'] },
      { id: 'proof', type: 'fact', label: L('proof', 'kanıt'), accept: ['f-mt-wifi-2131'] },
    ],
    requires: { facts: ['f-mt-wifi-2131'] },
    conclusion: L('Simon was in the basement from 21:31 to 22:04.', 'Simon 21:31 ile 22:04 arasında bodrumdaydı.'),
    confirmText: L(
      'She rang him at 21:24 and seven minutes later his phone was in the basement, by the bay. It left at 22:04.',
      'Onu 21:24’te aradı; yedi dakika sonra telefonu bodrumda, yükleme kapısının yanındaydı. 22:04’te ayrıldı.',
    ),
  },
  {
    id: 'd-mt-forger', kind: 'fill',
    title: L('Who made the Brunnsvik', 'Brunnsvik’i kim yaptı'),
    prompt: L(
      'The slice was trimmed and etched in a workshop: {job} It was ordered by {who}. Drawer 9 was laid out before the photographer came in: {tray}',
      'Dilim bir atölyede kesilip dağlandı: {job} Siparişi veren: {who}. 9 numaralı çekmece fotoğrafçı gelmeden önce hazırlanmıştı: {tray}',
    ),
    blanks: [
      { id: 'job', type: 'fact', label: L('the workshop', 'atölye'), accept: ['f-mt-job-simon'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['simon'] },
      { id: 'tray', type: 'fact', label: L('drawer 9', '9 numaralı çekmece'), accept: ['f-mt-tray9-se'] },
    ],
    requires: { facts: ['f-mt-job-simon'] },
    notYet: L(
      'Not yet. You know who cut the slice; you still need whose hands put it in drawer 9.',
      'Henüz değil. Dilimi kimin kestiğini biliyorsun; 9 numaralı çekmeceye kimin koyduğu hâlâ eksik.',
    ),
    conclusion: L('Simon had the fake etched and laid it out in drawer 9 himself.', 'Simon sahteyi dağlattı ve 9 numaralı çekmeceye kendi eliyle koydu.'),
    confirmText: L(
      'The Brunnsvik was ordered, paid for in cash and laid out by the same hand, at 07:40 on Thursday, before anyone else came in.',
      'Brunnsvik’i aynı el sipariş etti, nakit ödedi ve perşembe sabahı 07:40’ta, kimse gelmeden çekmeceye yerleştirdi.',
    ),
  },
  {
    id: 'd-mt-motive', kind: 'fill',
    title: L('Why', 'Neden'),
    prompt: L(
      'What the committee said the gallery lacked: {lack} What the Brunnsvik would have been: {star} What the one who made it had given the gallery: {given} That person: {who}.',
      'Komisyona göre salonun eksiği: {lack} Brunnsvik’in salona kazandıracağı: {star} Onu yapanın salona verdiği: {given} O kişi: {who}.',
    ),
    blanks: [
      { id: 'lack', type: 'fact', label: L('the report', 'rapor'), accept: ['f-mt-nosignificance', 'f-mt-vote'] },
      { id: 'star', type: 'fact', label: L('the Brunnsvik', 'Brunnsvik'), accept: ['f-mt-firstfall', 'f-mt-press'] },
      { id: 'given', type: 'fact', label: L('given', 'verilen'), accept: ['f-mt-simon-built', 'f-mt-simon-27y'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['simon'] },
    ],
    requires: { facts: ['f-mt-nosignificance'] },
    notYet: L(
      'Not yet. A report says what the gallery lacked; you need what it meant to the person who would lose it.',
      'Henüz değil. Bir rapor salonda neyin eksik olduğunu söyler; onu kaybedecek kişi için ne ifade ettiğini bilmen gerek.',
    ),
    conclusion: L('Simon faked a national treasure to save the gallery he built.', 'Simon kurduğu salonu kurtarmak için ulusal bir hazine uydurdu.'),
    confirmText: L(
      'Not money: a room he had built, a vote on Thursday, and one object that would have made it impossible to close.',
      'Para değil: kendi kurduğu bir salon, perşembe günkü oylama ve salonu kapatılamaz kılacak tek bir parça.',
    ),
  },
  {
    id: 'd-mt-night', kind: 'timeline',
    title: L('Friday night at the museum', 'Müzede cuma gecesi'),
    prompt: L('Put Friday night in order. One card never happened: set it aside.', 'Cuma gecesini sıraya koy. Kartlardan biri hiç yaşanmadı: onu kenara ayır.'),
    cards: [
      { id: 'k1', text: L('Vera’s daughter signs out at the guard’s desk', 'Vera’nın kızı bekçi masasında çıkış yapıyor') },
      { id: 'k2', text: L('Vera rings the dealer', 'Vera satıcıyı arıyor') },
      { id: 'k3', text: L('The photographer’s card goes out', 'Fotoğrafçının kartı çıkış yapıyor') },
      { id: 'k4', text: L('Vera makes a second call', 'Vera ikinci bir arama yapıyor') },
      { id: 'k5', text: L('Someone with an umbrella goes in at the loading bay', 'Şemsiyeli biri yükleme kapısından giriyor') },
      { id: 'k6', text: L('The store door closes', 'Deponun kapısı kapanıyor') },
      { id: 'k7', text: L('The purge is started by hand', 'Azot elle başlatılıyor') },
      { id: 'k8', text: L('The oxygen in the store is gone', 'Depodaki oksijen tükeniyor') },
      { id: 'k9', text: L('Vera signs the Brunnsvik certificate', 'Vera Brunnsvik belgesini imzalıyor') },
    ],
    order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'],
    outlier: 'k9',
    requires: {
      facts: ['f-mt-astrid-out', 'f-mt-call-wiik', 'f-mt-nora-out', 'f-mt-call-2124', 'f-mt-someone-bay', 'f-mt-door-2146', 'f-mt-manual', 'f-mt-o2-2150', 'f-mt-unsigned'],
    },
    conclusion: L('Someone came in at the bay after her second call and was there when the door shut.', 'İkinci aramasından sonra biri yükleme kapısından girdi ve kapı kapandığında oradaydı.'),
    confirmText: L(
      'After her second call someone came in at the door with no reader, and within a quarter of an hour the store was shut and filling with nitrogen. She never signed.',
      'İkinci aramasından sonra biri okuyucusu olmayan kapıdan girdi; çeyrek saat içinde depo kapandı ve azotla dolmaya başladı. Vera hiç imzalamadı.',
    ),
  },

  // ── side question: optional, makes the lie round easier
  {
    id: 'd-mt-card', kind: 'fill',
    title: L('The old card', 'Eski kart'),
    prompt: L(
      'The ink on the 1881 card: {ink} What a forger would need for it: {tools} Whose desk it was in: {who}.',
      '1881 tarihli karttaki mürekkep: {ink} Bir sahtecinin bunun için ihtiyaç duyacağı: {tools} Bunların durduğu masanın sahibi: {who}.',
    ),
    blanks: [
      { id: 'ink', type: 'fact', label: L('the ink', 'mürekkep'), accept: ['f-mt-ink-fresh'] },
      { id: 'tools', type: 'fact', label: L('the tools', 'malzeme'), accept: ['f-mt-ink'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin'), accept: ['simon'] },
    ],
    requires: { facts: ['f-mt-ink-fresh'] },
    conclusion: L('The 1881 card was written weeks ago, with ink from Simon’s drawer.', '1881 kartı birkaç hafta önce, Simon’ın çekmecesindeki mürekkeple yazıldı.'),
    confirmText: L('The old card is new: written this autumn on an 1880s blank, in iron-gall ink like the bottle in Simon’s drawer.', 'Eski kart yeni: bu sonbahar, 1880’lerden kalma boş bir kartın üstüne, Simon’ın çekmecesindeki gibi demir-mazı mürekkebiyle yazılmış.'),
  },
];
