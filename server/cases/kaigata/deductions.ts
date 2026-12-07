// SERVER-ONLY. The Last Request — the deduction notebook (13 questions) and what each confirmation opens.
// Core chain: not his heart (poison) → one flask (Lise's, by his microphone) → under the tea (the poison went in with
// the honey, at home) → meant for the voice (the flask was filled before anyone knew Peder would drink it, and only Lise
// eats that honey) → a new jar / at the studio door / blue, not yellow (Torbjørn) → what her death would pay (why).
// Day 1 keeps two stories alive: Lise poisoned the man taking her show, or someone in the building got at the flask
// while it stood in Studio 2. Each innocent has a question that clears them; one side question is optional.
// Prompts are open sentences (VOICE_GUIDE §4.7): they never print the conclusion, never name the culprit and put no
// gendered pronoun next to a person blank. Turkish prompts never attach a case suffix to a blank. `conclusion` is the
// short chip label (CONTRACT_V2 §18); `confirmText` is the stamp's narration.
import type { DeductionDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const deductions: DeductionDef[] = [
  {
    id: 'd-lr-poisoned', kind: 'fill',
    title: L('Not his heart', 'Kalbi değil'),
    prompt: L(
      'His own pill box: {pills} What his leaflet warns of: {signs} How he was that night: {sick} So he died of {how}.',
      'Kendi ilaç kutusu: {pills} Prospektüsün uyardığı: {signs} O gece hâli: {sick} Yani ölüm sebebi: {how}.',
    ),
    blanks: [
      { id: 'pills', type: 'fact', label: L('the pill box', 'ilaç kutusu'), accept: ['f-lr-pillbox', 'f-lr-yellow-tabs'] },
      { id: 'signs', type: 'fact', label: L('the leaflet', 'prospektüs'), accept: ['f-lr-leaflet'] },
      { id: 'sick', type: 'fact', label: L('that night', 'o gece'), accept: ['f-lr-sick', 'f-lr-tape-yellow'] },
      {
        id: 'how', type: 'choice', label: L('what', 'ne'),
        options: [
          { id: 'o-poison', text: L('too much digoxin, and not from his own pill box', 'fazla digoksin; üstelik kendi ilaç kutusundan değil') },
          { id: 'o-heart', text: L('a bad heart giving out on its own', 'kendiliğinden duran hasta bir kalp') },
          { id: 'o-double', text: L('two days’ tablets taken by mistake', 'yanlışlıkla alınan iki günlük hap') },
          { id: 'o-shock', text: L('a shock from the studio wiring in the storm', 'fırtınada stüdyo tesisatından çarpılma') },
        ],
        accept: ['o-poison'],
      },
    ],
    requires: { facts: ['f-lr-pillbox'] },
    notYet: L(
      'Not yet. A heart patient can die at work; you need what too much of his medicine looks like, and how he was that night.',
      'Henüz değil. Bir kalp hastası iş başında ölebilir; ilacının fazlasının neye benzediği ve o gece nasıl olduğu hâlâ eksik.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-lr-flask' }, { type: 'unlock', target: 'analysis:a-lr-autopsy' }],
    conclusion: L('Peder died of too much digoxin, and not from his own pill box.', 'Peder fazla digoksinden öldü; kendi ilaç kutusundan değil.'),
    confirmText: L(
      'His pill box is exact: Tuesday’s tablet taken, Wednesday’s still waiting. Yet he was sick, his pulse fell to thirty-two and the lights went yellow, which is what his own leaflet says too much digoxin does. It reached him from somewhere else. Bergen agrees to test the flask; the coroner orders a post-mortem.',
      'İlaç kutusu kusursuz: salının hapı alınmış, çarşambanınki bekliyor. Yine de kustu, nabzı otuz ikiye düştü ve ışıklar sarardı; kendi prospektüsü de fazla digoksinin tam bunu yaptığını söylüyor. Zehir ona başka bir yerden ulaştı. Bergen termosu incelemeyi kabul ediyor; adli tıp otopsi istiyor.',
    ),
  },
  {
    id: 'd-lr-flask', kind: 'fill',
    title: L('One flask', 'Tek termos'),
    prompt: L(
      'What he drank from all night: {flask} How it reached his microphone: {given} The owner: {who}.',
      'Bütün gece içtiği: {flask} Mikrofonunun yanına geliş yolu: {given} Sahibi: {who}.',
    ),
    blanks: [
      { id: 'flask', type: 'fact', label: L('the flask', 'termos'), accept: ['f-lr-flask-lise', 'f-lr-cup'] },
      { id: 'given', type: 'fact', label: L('how it came', 'geliş yolu'), accept: ['f-lr-oda-flask', 'f-lr-tape-lent', 'f-lr-gave-flask'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin'), accept: ['lise'] },
    ],
    requires: { facts: ['f-lr-flask-lise'] },
    notYet: L(
      'Not yet. You have the flask; you need how it came to be standing by his microphone.',
      'Henüz değil. Termos elinde; mikrofonunun yanına nasıl geldiği hâlâ eksik.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-lr-jar' }],
    conclusion: L('Everything he drank came from Lise’s flask, set by his microphone.', 'İçtiği her şey Lise’nin, mikrofonunun yanına konan termosundan çıktı.'),
    confirmText: L(
      'Three cups of honey tea, all from the same tartan flask with L.A. on the lid. Lise set it by the microphone at a quarter past ten and went downstairs. Whatever killed him was in Lise’s tea. Bergen will test what went into it, if you bring it.',
      'Üç fincan ballı çay; hepsi kapağında L.A. yazan tek bir ekoseli termostan. Lise onu çeyrek geçe mikrofonun yanına koyup aşağı indi. Onu öldüren şey Lise’nin çayındaydı. Getirirsen Bergen içine konanı da inceleyecek.',
    ),
  },
  {
    id: 'd-lr-swap', kind: 'fill',
    title: L('Called back at the door', 'Kapıdan geri çağrıldı'),
    prompt: L(
      'The host’s voice gave out at {voice}: {lost} The stand-in, called back from the front door: {door} So Peder’s place at that microphone was settled {when}.',
      'Sunucunun sesinin gittiği saat: {voice}. Kanıtı: {lost} Ön kapıdan geri çağrılan yedek: {door} Yani Peder’in o mikrofonun başına geçmesine karar verilen an: {when}.',
    ),
    blanks: [
      { id: 'voice', type: 'time', label: L('the voice', 'ses'), accept: ['22:05'] },
      { id: 'lost', type: 'fact', label: L('the voice', 'ses'), accept: ['f-lr-voice-2205'] },
      { id: 'door', type: 'fact', label: L('the door', 'kapı'), accept: ['f-lr-called-back', 'f-lr-rota-pencil'] },
      {
        id: 'when', type: 'choice', label: L('when', 'ne zaman'),
        options: [
          { id: 'o-late', text: L('at eight minutes past ten that night', 'o gece onu sekiz geçe') },
          { id: 'o-memo', text: L('on 13 October, with the November schedule', '13 Ekim’de, kasım yayın akışıyla') },
          { id: 'o-morning', text: L('on Tuesday morning, when she rang in sick', 'salı sabahı, hasta olduğunu bildirince') },
          { id: 'o-week', text: L('a week before, between the two of them', 'bir hafta önce, ikisinin arasında') },
        ],
        accept: ['o-late'],
      },
    ],
    requires: { facts: ['f-lr-called-back'] },
    notYet: L(
      'Not yet. You know he was called back; you need the moment the host could no longer go on.',
      'Henüz değil. Geri çağrıldığını biliyorsun; sunucunun artık yayına çıkamayacağı an hâlâ eksik.',
    ),
    conclusion: L('Peder only took Lise’s chair at 22:08, after her voice went.', 'Peder, Lise’nin koltuğuna ancak 22:08’de, onun sesi gittikten sonra geçti.'),
    confirmText: L(
      'At five past ten nothing came out of Lise. At seven minutes past Peder signed out to go home; a minute later the porter called him back from the door. Until then Night Requests, and everything on that side table, was hers.',
      'Onu beş geçe Lise’nin ağzından tek ses çıkmadı. Yedi geçe Peder eve gitmek için çıkış imzası attı; bir dakika sonra kapıcı onu kapıdan geri çağırdı. O ana kadar Gece İstekleri de o yan sehpadaki her şey de onundu.',
    ),
  },
  {
    id: 'd-lr-deadair', kind: 'fill',
    title: L('Four minutes of nothing', 'Dört dakikalık hiçlik'),
    prompt: L(
      'The silence began at {time}. The technician’s desk: {desk} Who else was out there: {with} The one who should have been at the desk: {who}.',
      'Sessizliğin başladığı saat: {time}. Teknisyen masası: {desk} Dışarıda başka kimin olduğu: {with} Masada olması gereken: {who}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('the silence', 'sessizlik'), accept: ['00:21'] },
      { id: 'desk', type: 'fact', label: L('the desk', 'masa'), accept: ['f-lr-talkback', 'f-lr-oda-stairs'] },
      { id: 'with', type: 'fact', label: L('the stairs', 'merdiven'), accept: ['f-lr-stairs-butts', 'f-lr-kris-stairs'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['oda'] },
    ],
    requires: { facts: ['f-lr-talkback'] },
    notYet: L(
      'Not yet. Somebody left a note on the desk; you need where they went, and who was with them.',
      'Henüz değil. Biri masaya bir not bırakmış; nereye gittiği ve yanında kimin olduğu hâlâ eksik.',
    ),
    conclusion: L('At 00:21 Oda was on the fire stairs, not at her desk.', 'Oda 00:21’de masasında değil, yangın merdivenindeydi.'),
    confirmText: L(
      'The talkback taped down, “back in 2”, and two fresh cigarette ends on the landing. When the record ran out the technician was outside in the rain with someone else, and nobody heard the needle ticking. She left her desk; she was not in the studio.',
      'Konuşma düğmesi bantlanmış, “2 dk’ya dönerim”; sahanlıkta iki taze izmarit. Plak bittiğinde teknisyen dışarıda, yağmurun altında, yanında biriyle duruyordu; iğnenin tıkırtısını kimse duymadı. Masasını bıraktı ama stüdyoya girmedi.',
    ),
  },
  {
    id: 'd-lr-kris', kind: 'fill',
    title: L('Ten to twelve', 'On ikiye on kala'),
    prompt: L(
      'The long record went on at {time}: {record} What the visitor found: {found} The visitor: {who}. So when that door opened, Peder was {state}.',
      'Uzun plağın başladığı saat: {time}. Kanıtı: {record} Ziyaretçinin gördüğü: {found} Ziyaretçi: {who}. Yani o kapı açıldığında Peder’in durumu: {state}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('the record', 'plak'), accept: ['23:44'] },
      { id: 'record', type: 'fact', label: L('the record', 'plak'), accept: ['f-lr-bolero'] },
      { id: 'found', type: 'fact', label: L('what was seen', 'görülen'), accept: ['f-lr-kris-saw'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['kristoffer'] },
      {
        id: 'state', type: 'choice', label: L('how', 'nasıl'),
        options: [
          { id: 'o-sick', text: L('already grey and sick', 'çoktan kül gibi ve hastaydı') },
          { id: 'o-well', text: L('well, and busy with his request cards', 'iyiydi, istek kartlarıyla uğraşıyordu') },
          { id: 'o-floor', text: L('already on the floor', 'çoktan yerdeydi') },
          { id: 'o-out', text: L('not in the studio at all', 'hiç stüdyoda değildi') },
        ],
        accept: ['o-sick'],
      },
    ],
    requires: { facts: ['f-lr-kris-saw'] },
    notYet: L(
      'Not yet. You know who went in; you need when the long record started.',
      'Henüz değil. Kimin girdiğini biliyorsun; uzun plağın ne zaman başladığı hâlâ eksik.',
    ),
    conclusion: L('Peder was already sick when Kristoffer went in at 23:48.', 'Kristoffer 23:48’de içeri girdiğinde Peder çoktan hastaydı.'),
    confirmText: L(
      'Peder put on the long record at 23:44 and was sick into the basket before anyone came. Four minutes later Kristoffer opened the door on a grey, sweating man who told him to get out. Whatever made Peder ill was in him before that door opened.',
      'Peder uzun plağı 23:44’te koydu ve kimse gelmeden sepete kustu. Dört dakika sonra Kristoffer kapıyı açtığında karşısında kül gibi, ter içinde, ona dışarı çıkmasını söyleyen bir adam vardı. Peder’i hasta eden şey o kapı açılmadan önce içindeydi.',
    ),
  },
  {
    id: 'd-lr-honey', kind: 'fill',
    title: L('Under the tea', 'Çayın altında'),
    prompt: L(
      'Where the lab found the poison: {where} How the flask was filled: {made} So the poison went in {when}.',
      'Laboratuvarın zehri bulduğu yer: {where} Termosun nasıl doldurulduğu: {made} Yani zehrin termosa girdiği an: {when}.',
    ),
    blanks: [
      { id: 'where', type: 'fact', label: L('the lab', 'laboratuvar'), accept: ['f-lr-sediment'] },
      { id: 'made', type: 'fact', label: L('the filling', 'doldurulma'), accept: ['f-lr-made-1730'] },
      {
        id: 'when', type: 'choice', label: L('when', 'ne zaman'),
        options: [
          { id: 'o-home', text: L('with the honey, before the flask left the kitchen', 'balla birlikte, termos mutfaktan çıkmadan önce') },
          { id: 'o-studio', text: L('into the tea, while it stood by the microphone', 'mikrofonun yanında dururken çayın içine') },
          { id: 'o-visit', text: L('at ten to twelve, during the long record', 'on ikiye on kala, uzun plak çalarken') },
          { id: 'o-cup', text: L('into his cup, not the flask', 'termosa değil, fincanına') },
        ],
        accept: ['o-home'],
      },
    ],
    requires: { facts: ['f-lr-sediment'] },
    notYet: L(
      'Not yet. You know where in the flask it sat; you need how the flask was filled, and in what order.',
      'Henüz değil. Termosun neresinde durduğunu biliyorsun; termosun nasıl ve hangi sırayla doldurulduğu hâlâ eksik.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-lr-pharmacy' }],
    conclusion: L('The poison went in with the honey, before the flask left home.', 'Zehir termosa balla girdi; termos evden çıkmadan önce.'),
    confirmText: L(
      'Two spoons of honey first, then lemon, then boiling water: and the tablets are ground into the honey at the bottom, with the tea poured over them. Nobody in the building could have put it there without emptying the flask. It left Bakkevei already poisoned. The prosecutor asks the chemists about digoxin.',
      'Önce iki kaşık bal, sonra limon, sonra kaynar su: haplar dipteki balın içine ezilmiş, çay üstlerine dökülmüş. Binadaki hiç kimse termosu boşaltmadan zehri oraya koyamazdı. Termos Bakkevei’den zehirli çıktı. Savcı eczanelere digoksini soruyor.',
    ),
  },
  {
    id: 'd-lr-target', kind: 'fill',
    title: L('Meant for the voice', 'Sese yazılmış'),
    prompt: L(
      'The jar in the kitchen: {jar} Who eats that honey: {eats} The flask was filled at {made}, before anyone knew who would drink it. The one it was meant for: {who}.',
      'Mutfaktaki kavanoz: {jar} O baldan yiyen: {eats} Termosun doldurulduğu saat: {made}; kimin içeceği henüz belli değildi. Asıl hedef: {who}.',
    ),
    blanks: [
      { id: 'jar', type: 'fact', label: L('the jar', 'kavanoz'), accept: ['f-lr-jar-dosed'] },
      { id: 'eats', type: 'fact', label: L('the honey', 'bal'), accept: ['f-lr-lise-honey', 'f-lr-hates-honey'] },
      { id: 'made', type: 'time', label: L('the flask', 'termos'), accept: ['17:30'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['lise'] },
    ],
    requires: { deductions: ['d-lr-honey'], facts: ['f-lr-jar-dosed'] },
    notYet: L(
      'Not yet. The jar is poisoned all through; you need who in that house eats from it.',
      'Henüz değil. Kavanoz baştan aşağı zehirli; o evde ondan kimin yediği hâlâ eksik.',
    ),
    effects: [
      { type: 'grant', evidence: ['ev-lr-warrant'] },
      { type: 'unlock', target: 'zone:z-lr-garage' },
      { type: 'unlock', target: 'analysis:a-lr-hr' },
    ],
    conclusion: L('The poisoned honey was meant for Lise, not for Peder.', 'Zehirli bal Peder için değil, Lise içindi.'),
    confirmText: L(
      'The whole jar is laced, top to bottom, and nobody in that house eats it but Lise. She filled her flask at half past five; Peder was not called back until eight minutes past ten. Whoever ground those tablets into the honey was waiting for one voice to drink it on air. The duty judge signs a warrant for Bakkevei 7.',
      'Kavanozun tamamı, yukarıdan aşağıya zehirli ve o evde ondan Lise’den başka kimse yemiyor. Lise termosunu beş buçukta doldurdu; Peder ancak onu sekiz geçe geri çağrıldı. O hapları bala ezen kişi, onu yayında tek bir sesin içmesini bekliyordu. Nöbetçi hâkim Bakkevei 7 için arama kararını imzalıyor.',
    ),
  },
  {
    id: 'd-lr-jar', kind: 'fill',
    title: L('A new jar', 'Yeni bir kavanoz'),
    prompt: L(
      'Who paid for the new jar: {bought} What became of the old one: {old} The label round its neck: {tag} The one who brought it home: {who}.',
      'Yeni kavanozun parasını ödeyen: {bought} Eskisinin akıbeti: {old} Boynundaki etiket: {tag} Onu eve getiren: {who}.',
    ),
    blanks: [
      { id: 'bought', type: 'fact', label: L('the jar', 'kavanoz'), accept: ['f-lr-receipt', 'f-lr-new-jar'] },
      { id: 'old', type: 'fact', label: L('the old jar', 'eski kavanoz'), accept: ['f-lr-old-jar'] },
      { id: 'tag', type: 'fact', label: L('the label', 'etiket'), accept: ['f-lr-tag'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['torbjorn'] },
    ],
    requires: { deductions: ['d-lr-honey'] },
    notYet: L(
      'Not yet. A new jar on the shelf; you need where the old one went and who paid for the new.',
      'Henüz değil. Rafta yeni bir kavanoz var; eskisinin nereye gittiği ve yenisini kimin ödediği hâlâ eksik.',
    ),
    conclusion: L('Torbjørn bought the new jar on Tuesday and binned the old one.', 'Torbjørn yeni kavanozu salı günü aldı, eskisini çöpe attı.'),
    confirmText: L(
      'His card paid for it on Torget at twenty to two on Tuesday. The old jar, still a third full, went into the wheelie bin with its lid screwed on. The new one went on the shelf with a label in his capitals: “For the voice.” A man who cannot stand honey chose this jar.',
      'Parasını salı günü ikiye yirmi kala Torget’te onun kartı ödedi. Hâlâ üçte biri dolu olan eski kavanoz kapağı vidalı hâlde çöp kovasına gitti. Yenisi onun büyük harfleriyle yazılmış bir etiketle rafa kondu: “Ses için.” Bala katlanamayan bir adam bu kavanozu seçti.',
    ),
  },
  {
    id: 'd-lr-door', kind: 'fill',
    title: L('At the studio door', 'Stüdyonun kapısında'),
    prompt: L(
      'At {time} a man at the studio door asked for the flask: {asked} What he had been sent upstairs for: {note} That man: {who}.',
      'Saat {time}: stüdyonun kapısında bir adam termosu istedi. Kanıtı: {asked} Onu yukarı gönderen not: {note} O adam: {who}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('the door', 'kapı'), accept: ['22:52'] },
      { id: 'asked', type: 'fact', label: L('the flask', 'termos'), accept: ['f-lr-tape-torbjorn', 'f-lr-kris-saw-tor'] },
      { id: 'note', type: 'fact', label: L('the note', 'not'), accept: ['f-lr-pad-note'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['torbjorn'] },
    ],
    requires: { deductions: ['d-lr-honey'], facts: ['f-lr-pad-note'] },
    notYet: L(
      'Not yet. Someone asked for the flask; you need what that visitor had really been sent up for.',
      'Henüz değil. Biri termosu istedi; o ziyaretçinin yukarı asıl ne için gönderildiği hâlâ eksik.',
    ),
    conclusion: L('At 22:52 Torbjørn tried to take back the flask; Lise had sent him for her coat.', 'Torbjørn 22:52’de termosu geri almaya çalıştı; Lise onu paltosu için göndermişti.'),
    confirmText: L(
      'Lise’s note said coat and bag, office 3, then home. It never said flask. Her husband walked past office 3 to the door of Studio 2 and asked for the one thing he had not been sent for. Peder laughed and kept it.',
      'Lise’nin notunda palto ve çanta, 3 numaralı oda, sonra eve yazıyordu. Termos hiç geçmiyordu. Kocası 3 numaralı odanın önünden geçip 2 numaralı stüdyonun kapısına gitti ve kendisinden istenmeyen tek şeyi istedi. Peder güldü ve termosu vermedi.',
    ),
  },
  {
    id: 'd-lr-blue', kind: 'fill',
    title: L('Blue, not yellow', 'Sarı değil, mavi'),
    prompt: L(
      'Peder’s own tablets: {his} The tablets in the honey: {dye} Blue digoxin in that house: {rx} Whose they were: {who}.',
      'Peder’in kendi hapları: {his} Baldaki haplar: {dye} O evdeki mavi digoksin: {rx} Sahibi: {who}.',
    ),
    blanks: [
      { id: 'his', type: 'fact', label: L('his tablets', 'onun hapları'), accept: ['f-lr-yellow-tabs', 'f-lr-pillbox'] },
      { id: 'dye', type: 'fact', label: L('the honey', 'bal'), accept: ['f-lr-blue-dye'] },
      { id: 'rx', type: 'fact', label: L('the blue ones', 'mavi haplar'), accept: ['f-lr-gerd-rx', 'f-lr-gerd-bottle'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin'), accept: ['p-gerd'] },
    ],
    requires: { facts: ['f-lr-blue-dye'] },
    notYet: L(
      'Not yet. The tablets in the honey were blue; you need whose blue tablets were in that house.',
      'Henüz değil. Baldaki haplar maviydi; o evde kimin mavi haplarının olduğu hâlâ eksik.',
    ),
    conclusion: L('The tablets in the honey were Gerd Aamodt’s, never returned.', 'Baldaki haplar Gerd Aamodt’undu; hiç iade edilmemişti.'),
    confirmText: L(
      'Peder’s digoxin is small and yellow, and every tablet is accounted for. The honey was full of blue. A hundred blue tablets went to Gerd Aamodt at Bakkevei 7 in July; she died in August; the bottle in her box in the garage is empty.',
      'Peder’in digoksini küçük ve sarı; hapların hepsinin hesabı tutuyor. Bal maviyle doluydu. Temmuzda Bakkevei 7’ye, Gerd Aamodt’a yüz mavi hap verildi; Gerd ağustosta öldü; garajdaki kutusunda duran şişe boş.',
    ),
  },
  {
    id: 'd-lr-why', kind: 'fill',
    title: L('What her death would pay', 'Ölümünün getirisi'),
    prompt: L(
      'What Lise asked for in September: {asked} Whose house it is: {house} What the station was asked: {paid} The one who stood to gain: {who}.',
      'Lise’nin eylülde istediği: {asked} Evin sahibi: {house} İstasyona sorulan: {paid} Kazançlı çıkacak olan: {who}.',
    ),
    blanks: [
      { id: 'asked', type: 'fact', label: L('September', 'eylül'), accept: ['f-lr-divorce'] },
      { id: 'house', type: 'fact', label: L('the house', 'ev'), accept: ['f-lr-house-hers'] },
      { id: 'paid', type: 'fact', label: L('the station', 'istasyon'), accept: ['f-lr-hr-enquiry', 'f-lr-benefit'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['torbjorn'] },
    ],
    requires: { facts: ['f-lr-hr-enquiry'] },
    notYet: L(
      'Not yet. Someone asked what her death would be worth; you need what a divorce would have cost him.',
      'Henüz değil. Biri onun ölümünün neye değeceğini sormuş; boşanmanın ona neye mal olacağı hâlâ eksik.',
    ),
    conclusion: L('Lise’s death would have kept Torbjørn the house and paid him three years’ salary.', 'Lise’nin ölümü Torbjørn’a evi ve üç yıllık maaşı bırakacaktı.'),
    confirmText: L(
      'In September Lise asked for a divorce. The house on Bakkevei is hers, from her parents; divorced, he leaves with his tools. Widowed, he keeps the house, and the station pays him three years of her salary. He rang to ask on the sixteenth.',
      'Lise eylülde boşanmak istedi. Bakkevei’deki ev Lise’ye annesiyle babasından kalmıştı; boşanırsa Torbjørn alet çantasıyla çıkıp gidecekti. Dul kalırsa ev onun olur, istasyon da Lise’nin üç yıllık maaşını kendisine öder. On altısında arayıp bunu sordu.',
    ),
  },
  {
    id: 'd-lr-night', kind: 'timeline',
    title: L('Tuesday, from Torget to the silence', 'Salı: Torget’ten sessizliğe'),
    prompt: L('Put Tuesday in order, from the afternoon to the silence. One card never happened: set it aside.', 'Salıyı öğleden sonradan sessizliğe kadar sıraya koy. Kartlardan biri hiç yaşanmadı: onu kenara ayır.'),
    cards: [
      { id: 'k1', text: L('A jar of heather honey is bought on Torget', 'Torget’ten bir kavanoz funda balı alınıyor') },
      { id: 'k2', text: L('A throat doctor orders three days’ silence', 'Bir kulak burun boğaz hekimi üç gün sessizlik istiyor') },
      { id: 'k3', text: L('A flask is filled at a kitchen table', 'Bir mutfak masasında bir termos dolduruluyor') },
      { id: 'k4', text: L('The newsreader is called back at the front door', 'Haber spikeri ön kapıdan geri çağrılıyor') },
      { id: 'k5', text: L('A tartan flask is set down by the microphone', 'Ekoseli bir termos mikrofonun yanına bırakılıyor') },
      { id: 'k6', text: L('A man at the studio door asks for the flask', 'Stüdyonun kapısında bir adam termosu istiyor') },
      { id: 'k7', text: L('On air: the lights have all gone yellow', 'Yayında: bütün ışıklar sarardı') },
      { id: 'k8', text: L('The record runs out into silence', 'Plak bitiyor, sessizlik başlıyor') },
      { id: 'k9', text: L('Someone slips into Studio 2 and tips a powder into the flask', 'Biri 2 numaralı stüdyoya süzülüp termosa bir toz döküyor') },
    ],
    order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'],
    outlier: 'k9',
    requires: {
      facts: ['f-lr-receipt', 'f-lr-laryngitis', 'f-lr-made-1730', 'f-lr-called-back', 'f-lr-oda-flask', 'f-lr-tape-torbjorn', 'f-lr-tape-yellow', 'f-lr-deadair', 'f-lr-sediment'],
    },
    conclusion: L('The poison was in the house by teatime; nobody touched the flask at the station.', 'Zehir çay saatinde evdeydi; istasyonda termosa kimse dokunmadı.'),
    confirmText: L(
      'Honey bought at twenty to two, a voice ordered silent at twenty to four, a flask filled at half past five. Everything after that was the flask travelling: to the station, to the microphone, past a man who asked for it back, into Peder. Nobody needed to slip into Studio 2. The powder was already under the tea.',
      'Bal ikiye yirmi kala alındı, ses dörde yirmi kala susturuldu, termos beş buçukta dolduruldu. Ondan sonrası termosun yolculuğuydu: istasyona, mikrofona, onu geri isteyen bir adamın önünden Peder’in içine. Kimsenin 2 numaralı stüdyoya süzülmesine gerek yoktu. Toz zaten çayın altındaydı.',
    ),
  },

  // ── side question: optional, where Lise was when the silence went out
  {
    id: 'd-lr-silence', kind: 'fill',
    title: L('The kitchen radio', 'Mutfaktaki radyo'),
    prompt: L(
      'At {time} a call came from Bakkevei: {call} The kitchen radio: {radio} So when the silence went out, Lise was {where}.',
      'Saat {time}: Bakkevei’den bir arama geldi. Kanıtı: {call} Mutfaktaki radyo: {radio} Yani sessizlik yayına çıktığında Lise’nin bulunduğu yer: {where}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('the call', 'arama'), accept: ['00:31'] },
      { id: 'call', type: 'fact', label: L('the call', 'arama'), accept: ['f-lr-call-0031'] },
      { id: 'radio', type: 'fact', label: L('the radio', 'radyo'), accept: ['f-lr-radio-tuned'] },
      {
        id: 'where', type: 'choice', label: L('where', 'nerede'),
        options: [
          { id: 'o-home', text: L('at home, listening, frightened', 'evde, dinliyor ve korkuyordu') },
          { id: 'o-station', text: L('still at the station', 'hâlâ istasyondaydı') },
          { id: 'o-car', text: L('in the car on the harbour road', 'liman yolunda, arabadaydı') },
          { id: 'o-asleep', text: L('asleep upstairs', 'yukarıda uyuyordu') },
        ],
        accept: ['o-home'],
      },
    ],
    requires: { facts: ['f-lr-call-0031'] },
    conclusion: L('At 00:31 Lise was at home, listening to the silence.', 'Lise 00:31’de evdeydi, sessizliği dinliyordu.'),
    confirmText: L(
      'The kitchen radio on Bakkevei is turned up as far as it goes. The record ran out, and ten minutes later the station’s switchboard lit up with the Aamodts’ number, and a woman with no voice whispered, “What’s happened?”',
      'Bakkevei’deki mutfak radyosunun sesi gidebildiği yere kadar açık. Plak bittikten on dakika sonra istasyonun santralinde Aamodt’ların numarası yandı ve sesi olmayan bir kadın fısıldadı: “Ne oldu?”',
    ),
  },
];
