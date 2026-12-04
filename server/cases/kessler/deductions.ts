// SERVER-ONLY. Kessler Workshop — the deduction notebook (13 questions) and what each confirmation opens.
// Core chain (needed for a confession): not-fall → varnish → copy → timeline → weapon → motive.
// Side questions clear the innocents and open their remaining testimony; they count towards the Proof star.
// Wave 4 adds three optional ones (the courtyard lamp, follow the money, who cleaned the mallet): the Proof star
// needs 11 of 13, so a player chooses which side roads to take.
// Turkish prompts never attach a case suffix to a blank: the filled value would break vowel harmony.
import type { DeductionDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const deductions: DeductionDef[] = [
  {
    id: 'd-not-fall', kind: 'fill',
    title: L('A fall?', 'Düşme mi?'),
    prompt: L('What the ladder or the body says about the fall: {proof}', 'Merdivenin ya da cesedin düşme konusunda söylediği: {proof}'),
    blanks: [{ id: 'proof', type: 'fact', label: L('proof', 'kanıt'), accept: ['f-no-fall', 'f-rungs-clean'] }],
    requires: { evidence: ['ev-body'] },
    effects: [{ type: 'unlock', target: 'analysis:a-cctv' }],
    conclusion: L('Not a fall: Thomas was killed.', 'Düşme değil: Thomas öldürüldü.'),
    confirmText: L(
      'Not an accident. This is a murder inquiry now: the traffic authority releases its camera data, and the back door’s fob log is worth pulling. Who came in last night?',
      'Kaza değil. Artık bu bir cinayet soruşturması: trafik müdürlüğü kamera kayıtlarını verecek, arka kapının kart kaydını da çekmeye değer. Dün gece içeri kim girdi?',
    ),
  },
  {
    id: 'd-varnish', kind: 'fill',
    title: L('What Thomas found', 'Thomas ne buldu'),
    prompt: L(
      'Thomas signed the violin out of the vault at {out}. Later {witness} saw him study it under the lamp; under UV {glow}, and his note records {brand}.',
      'Thomas kemanı kasadan çıkardı; saat {out}. Sonra onu kemanı lambanın altında incelerken gören kişi: {witness}. UV’de görünen: {glow}. Notunda yazan: {brand}.',
    ),
    blanks: [
      { id: 'out', type: 'time', label: L('signed out', 'çıkış saati'), accept: ['21:40'] },
      { id: 'witness', type: 'person', label: L('witness', 'tanık'), accept: ['leo'] },
      { id: 'glow', type: 'fact', label: L('the varnish', 'vernik'), accept: ['f-varnish-even', 'f-copy-modern'] },
      { id: 'brand', type: 'fact', label: L('what he found', 'bulduğu şey'), accept: ['f-note-jf'] },
    ],
    requires: { evidence: ['ev-note'] },
    effects: [{ type: 'unlock', target: 'analysis:a-violin' }],
    conclusion: L('Thomas found the copy that night.', 'Thomas kopyayı o gece fark etti.'),
    confirmText: L(
      'He knew that night. The Conservatory’s examiner agrees to open the case.',
      'O gece biliyordu. Konservatuvarın bilirkişisi kutuyu açmayı kabul ediyor.',
    ),
  },
  {
    id: 'd-copy', kind: 'fill',
    title: L('The violin in the vault', 'Kasadaki keman'),
    prompt: L('The violin in the vault is {what}. {maker} made it for {client}.', 'Kasadaki keman: {what}. Yapan: {maker}. Kimin için: {client}.'),
    blanks: [
      { id: 'what', type: 'choice', label: L('what it is', 'ne olduğu'), options: [{ id: 'o-original', text: L('the original', 'asıl çalgı') }, { id: 'o-copy', text: L('a copy', 'bir kopya') }], accept: ['o-copy'] },
      { id: 'maker', type: 'person', label: L('who made it', 'yapan'), accept: ['jonas'] },
      { id: 'client', type: 'person', label: L('for whom', 'kimin için'), accept: ['clara'] },
    ],
    requires: { evidence: ['ev-copyreport', 'ev-workbook'], facts: ['f-miriam-shock', 'f-no-exhibition'] },
    effects: [{ type: 'unlock', target: 'analysis:a-finance' }],
    conclusion: L('The vault violin is a copy Jonas made for Clara.', 'Kasadaki keman, Jonas’ın Clara için yaptığı bir kopya.'),
    confirmText: L(
      'A copy in the vault, and the owner never agreed to a sale. That is a crime against a client: the prosecutor signs a production order for the company accounts.',
      'Kasada bir kopya var ve sahibi hiçbir satışa onay vermedi. Bu bir müşteriye karşı işlenmiş suç: savcı şirket hesapları için ibraz kararını imzalıyor.',
    ),
  },
  {
    id: 'd-entry', kind: 'fill',
    title: L('The late visitors', 'Gece gelenler'),
    // wave 10: two names on the door inside the time of death; the second is Jonas's spare (the staging)
    prompt: L(
      'After the text, the back door opened for {who} at {time}. The camera agrees: {proof}. Later a second fob let someone in, registered to {whose}.',
      'Mesajdan sonra arka kapıdan giren: {who}; saat {time}. Kamera da doğruluyor: {proof}. Sonra kapıyı bir kart daha açtı; kartın sahibi: {whose}.',
    ),
    blanks: [
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['clara'] },
      { id: 'time', type: 'time', label: L('when', 'saat'), accept: ['23:04'] },
      { id: 'proof', type: 'fact', label: L('camera', 'kamera'), accept: ['f-volvo-in'] },
      { id: 'whose', type: 'person', label: L('the second fob', 'ikinci kart'), accept: ['jonas'] },
    ],
    requires: { evidence: ['ev-accesslog'] },
    effects: [{ type: 'unlock', target: 'analysis:a-earring' }, { type: 'unlock', target: 'analysis:a-anchor' }],
    conclusion: L('Clara came in at 23:04; Jonas’s spare fob opened the door at 23:27.', 'Clara 23:04’te girdi; Jonas’ın yedek kartı kapıyı 23:27’de açtı.'),
    confirmText: L(
      'Two names on the back door inside the time of death: Clara Kessler from 23:04, and Jonas Feld’s spare at 23:27. The trace lab can compare the earring back, and the bank will release Jonas’s card records.',
      'Ölüm aralığında arka kapıda iki isim var: 23:04’ten itibaren Clara Kessler, 23:27’de Jonas Feld’in yedek kartı. İz laboratuvarı artık küpe arkalığını karşılaştırabilir; banka da Jonas’ın kart kayıtlarını verecek.',
    ),
  },
  {
    id: 'd-timeline', kind: 'timeline',
    title: L('Who was inside', 'İçeride kim vardı'),
    prompt: L('Put the night in order. One card is a lie: set it aside.', 'Geceyi sıraya koy. Kartlardan biri yalan: onu ayır.'),
    cards: [
      { id: 'k1', text: L('Miriam’s Jaguar leaves the lane', 'Miriam’ın Jaguar’ı sokaktan çıkıyor') },
      { id: 'k2', text: L('The cyclist leaves the lane, bag heavier', 'Bisikletli sokaktan çıkıyor, çantası ağırlaşmış') },
      { id: 'k3', text: L('Thomas sends a text: come now, or the police', 'Thomas bir mesaj atıyor: hemen gel, yoksa polis') },
      { id: 'k4', text: L('Fob #02 opens the back door', '#02 numaralı kart arka kapıyı açıyor') },
      { id: 'k5', text: L('The neighbour hears a heavy thump', 'Komşu ağır bir gümleme duyuyor') },
      { id: 'k6', text: L('Fob #05, Jonas’s spare, opens the back door', '#05, Jonas’ın yedek kartı, arka kapıyı açıyor') },
      { id: 'k7', text: L('The courtyard lamp comes on for someone leaving', 'Avlu lambası çıkan biri için yanıyor') },
      { id: 'k8', text: L('The 23:04 visitor walks out while Thomas is still alive', '23:04’te gelen, Thomas daha hayattayken çıkıp gidiyor') },
    ],
    order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7'],
    outlier: 'k8',
    // wave 10: needs the lamp list, which opens with Jonas's alibi — the who is settled on day 2
    requires: { facts: ['f-jaguar-out', 'f-cyclist-out', 'f-sms', 'f-clara-2304', 'f-thump-2320', 'f-spare-2327', 'f-light-2339'], statements: ['s-clara-visit'] },
    effects: [{ type: 'unlock', target: 'analysis:a-ledger' }],
    conclusion: L('The 23:23 exit and the 23:27 fob were worked from inside.', '23:23’teki çıkış da 23:27’deki kart da içeriden yapıldı.'),
    confirmText: L(
      'Miriam and the cyclist were gone before the text; fob #02 came in after it. Nobody crossed the courtyard again until 23:39, so the 23:23 exit and the spare at 23:27 were worked from inside the door. Clara’s “twenty past eleven” does not hold.',
      'Miriam de bisikletli de mesajdan önce gitmişti; #02 numaralı kart mesajdan sonra geldi. 23:39’a kadar avluyu kimse geçmedi; demek 23:23’teki çıkış da 23:27’deki yedek kart da kapının iç tarafından yapıldı. Clara’nın “on biri yirmi geçe”si tutmuyor.',
    ),
  },
  {
    id: 'd-weapon', kind: 'fill',
    title: L('The weapon', 'Cinayet aleti'),
    prompt: L(
      'The weapon: {weapon}. Its face against the wound: {wound}. Its seam: {blood}. The rag: {rag}',
      'Silah: {weapon}. Vuruş yüzü ve yara: {wound}. Birleşim yeri: {blood}. Bez: {rag}',
    ),
    blanks: [
      {
        id: 'weapon', type: 'choice', label: L('what', 'ne'),
        options: [
          { id: 'o-mallet', text: L('the lignum vitae mallet', 'gayak ağacı tokmak') },
          { id: 'o-lamp', text: L('the UV lamp', 'UV lambası') },
          { id: 'o-fork', text: L('the tuning fork', 'diyapazon') },
          { id: 'o-ladder', text: L('the ladder', 'merdiven') },
        ],
        accept: ['o-mallet'],
      },
      { id: 'wound', type: 'fact', label: L('the wound', 'yara'), accept: ['f-single-blow'] },
      { id: 'blood', type: 'fact', label: L('the seam', 'birleşim yeri'), accept: ['f-mallet-blood'] },
      { id: 'rag', type: 'fact', label: L('the rag', 'bez'), accept: ['f-rag-damp', 'f-rag-blood'] },
    ],
    requires: { evidence: ['ev-mallet'] },
    effects: [{ type: 'unlock', target: 'topic:jonas:t-tools' }],
    conclusion: L('The weapon was the lignum vitae mallet, wiped and hung back.', 'Cinayet aleti gayak ağacı tokmak; silinip askısına asılmış.'),
    confirmText: L(
      'The lignum vitae mallet. Someone wiped it and hung it back on its peg. Jonas knows that wall better than anyone.',
      'Gayak ağacı tokmak. Biri onu silip askısına geri asmış. O duvarı Jonas herkesten iyi bilir.',
    ),
  },
  {
    id: 'd-motive', kind: 'fill',
    title: L('The motive', 'Sebep'),
    prompt: L(
      'Who sold the real violin: {who}. The sale: {sale}. What the money paid off: {debt}. Why it could not wait: {deadline}',
      'Asıl kemanı satan: {who}. Satış: {sale}. Paranın kapattığı: {debt}. Neden beklenemezdi: {deadline}',
    ),
    blanks: [
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['clara'] },
      // her own admission counts as proof of the sale (wave 4: reachable without the financial warrant)
      { id: 'sale', type: 'fact', label: L('the sale', 'satış'), accept: ['f-halberd-paid', 'f-halberd-bought', 'f-clara-sold'] },
      { id: 'debt', type: 'fact', label: L('the loan he never knew about', 'haberi olmadığı kredi'), accept: ['f-clara-loan', 'f-bank-papers'] },
      { id: 'deadline', type: 'fact', label: L('the deadline', 'son tarih'), accept: ['f-notice', 'f-miriam-notice'] },
    ],
    // the question opens once the books are on the table; the sale itself can come from the Geneva records or from
    // Clara’s own admission (wave 4: the Brandl letter or her Geneva receipt get her there without the warrant)
    requires: { evidence: ['ev-accounts'] },
    // wave 7 (PLAYTEST_V4 §7.6): the card opens with the books and may wait a day for the sale and the deadline
    notYet: L(
      'Not yet. The books show a hole, not who filled it, and not why it had to stay hidden this month. Keep this card open and keep digging.',
      'Henüz değil. Defterler bir açık gösteriyor; o açığı kimin kapattığını, neden tam bu ay saklanması gerektiğini göstermiyor. Kartı açık tut, araştırmayı sürdür.',
    ),
    effects: [{ type: 'unlock', target: 'topic:miriam:t-clara' }],
    conclusion: L('Clara sold the real violin to pay her debt; Thomas found out too soon.', 'Clara borcunu kapatmak için asıl kemanı sattı; Thomas bunu erken öğrendi.'),
    confirmText: L(
      'Her father found the copy a month too early. Exposure meant fraud, ruin and prison.',
      'Babası kopyayı bir ay erken buldu. Ortaya çıkması dolandırıcılık, iflas ve hapis demekti.',
    ),
  },
  {
    id: 'd-leo', kind: 'fill',
    title: L('An earlier visitor', 'Erken gelen'),
    prompt: L(
      'Who came in by fob at {time}: {who}. What for: {why}. When that visitor was gone: {gone}',
      'Kartıyla giren: {who}; saat {time}. Ne için: {why}. Ne zaman gittiği: {gone}',
    ),
    blanks: [
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['leo'] },
      { id: 'time', type: 'time', label: L('when', 'saat'), accept: ['21:58'] },
      {
        id: 'why', type: 'choice', label: L('why', 'neden'),
        options: [
          { id: 'o-charger', text: L('to fetch his charger', 'şarj aletini almak için') },
          { id: 'o-violin', text: L('to look at the Guadagnini', 'Guadagnini’ye bakmak için') },
          { id: 'o-bow', text: L('to take the Sartory bow', 'Sartory yayı almak için') },
          { id: 'o-thomas', text: L('to confront Thomas', 'Thomas’la yüzleşmek için') },
        ],
        accept: ['o-bow'],
      },
      { id: 'gone', type: 'fact', label: L('gone', 'gidiş'), accept: ['f-cyclist-out', 'f-exit-2219'] },
    ],
    requires: { statements: ['s-leo-return'], facts: ['f-bow-missing'] },
    effects: [{ type: 'unlock', target: 'topic:leo:t-copy' }],
    conclusion: L('Leo took the bow and was gone by 22:19.', 'Leo yayı aldı; 22:19’da çıkıp gitmişti.'),
    confirmText: L(
      'A thief, not a killer: he left with the bow at 22:19, an hour before Thomas died. Relieved, he has more to say.',
      'Katil değil, hırsız: yayla birlikte 22:19’da çıktı, Thomas ölmeden bir saat önce. Rahatladı; söyleyecekleri var.',
    ),
  },
  {
    id: 'd-alibi', kind: 'fill',
    title: L('Across the river', 'Nehrin karşısı'),
    // wave 10: clears Jonas and turns the spare fob round — somebody else had it in hand
    prompt: L(
      'Jonas paid at The Anchor at {time}; the walk to Brenner Lane: {distance}. At 23:27 the spare fob was in {hand}.',
      'Jonas, The Anchor’da hesabı ödediğinde saat {time}. Brenner Sokağı’na yürüyüş: {distance}. 23:27’de yedek kart: {hand}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('paid at', 'ödeme saati'), accept: ['23:12'] },
      { id: 'distance', type: 'fact', label: L('how far', 'mesafe'), accept: ['f-anchor-distance'] },
      {
        id: 'hand', type: 'choice', label: L('whose hand', 'kimin elinde'),
        options: [
          { id: 'o-jonas', text: L('Jonas’s own hand', 'Jonas’ın kendi elinde') },
          { id: 'o-other', text: L('somebody else’s hand', 'başka birinin elinde') },
        ],
        accept: ['o-other'],
      },
    ],
    requires: { evidence: ['ev-anchor'], facts: ['f-spare-2327'] },
    effects: [
      { type: 'unlock', target: 'topic:jonas:t-clara' },
      { type: 'unlock', target: 'location:loc-varga' },
      { type: 'unlock', target: 'location:loc-clara' },
    ],
    conclusion: L('Jonas was at The Anchor; someone else used his spare fob.', 'Jonas The Anchor’daydı; yedek kartını başka biri okuttu.'),
    confirmText: L(
      'Jonas sat on his stool all night; somebody else swiped his spare at 23:27, somebody who knew where it hung. One other name is on that door: the duty judge signs a search warrant for Clara Kessler’s flat. And across the courtyard, a neighbour’s window looks straight down at the back door.',
      'Jonas bütün gece taburesinden kalkmadı; 23:27’de yedek kartını başka biri okuttu, kartın nerede asılı durduğunu bilen biri. O kapıda bir isim daha var: nöbetçi hâkim Clara Kessler’in dairesi için arama kararı veriyor. Avlunun karşısında da bir komşunun penceresi doğrudan arka kapıya bakıyor.',
    ),
  },
  {
    id: 'd-miriam', kind: 'fill',
    title: L('The raised voice', 'Yükselen ses'),
    prompt: L(
      'Whom the neighbour heard shouting: {who}. Let out of the front door at {time}. Then the car: {car}',
      'Bağırdığını komşunun duyduğu kişi: {who}. Ön kapıdan çıkış saati: {time}. Ardından araba: {car}',
    ),
    blanks: [
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['miriam'] },
      { id: 'time', type: 'time', label: L('let out at', 'çıkış saati'), accept: ['22:12'] },
      { id: 'car', type: 'fact', label: L('the car', 'araba'), accept: ['f-jaguar-out'] },
    ],
    requires: { facts: ['f-shout-2200', 'f-diary-miriam'], statements: ['s-miriam-visit'] },
    effects: [{ type: 'unlock', target: 'topic:miriam:t-late-call' }],
    conclusion: L('Miriam left at 22:12, before the death window.', 'Miriam 22:12’de, ölüm aralığından önce çıktı.'),
    confirmText: L(
      'Miriam left at 22:12, nearly an hour before the death window. Her lie protected a contract, not a killer.',
      'Miriam 22:12’de çıktı, ölüm aralığından neredeyse bir saat önce. Yalanı bir katili değil, bir sözleşmeyi koruyordu.',
    ),
  },

  // ── wave 4: side questions. Optional, each reached through a side lead; they count for the Proof star and
  // make a finale round easier (their chips come forward). Neither is needed for a confession.
  {
    id: 'd-courtyard', kind: 'fill',
    title: L('The courtyard lamp', 'Avlu lambası'),
    prompt: L(
      'The lamp lights for anyone who walks to the back door: {sensor}. After 23:03 it stayed dark until {out}: {dark}. The door events at 23:23 and 23:27 were worked by {how}. That person: {who}.',
      'Lamba arka kapıya yürüyen herkes için yanıyor: {sensor}. 23:03’ten sonra saat {out} olana dek hiç yanmadı: {dark}. 23:23 ve 23:27’deki kapı olaylarını yapan: {how}. O kişi: {who}.',
    ),
    blanks: [
      { id: 'sensor', type: 'fact', label: L('the lamp', 'lamba'), accept: ['f-light-sensor'] },
      { id: 'out', type: 'time', label: L('next crossing', 'sonraki geçiş'), accept: ['23:39'] },
      { id: 'dark', type: 'fact', label: L('the dark half hour', 'karanlık yarım saat'), accept: ['f-light-dark'] },
      {
        id: 'how', type: 'choice', label: L('how', 'nasıl'),
        options: [
          { id: 'o-doorway', text: L('someone standing inside the doorway', 'kapı eşiğinde, içeride duran biri') },
          { id: 'o-courtyard', text: L('someone who crossed the courtyard', 'avludan yürüyüp gelen biri') },
        ],
        accept: ['o-doorway'],
      },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['clara'] },
    ],
    requires: { facts: ['f-light-2339'] },
    conclusion: L('Nobody crossed the courtyard from 23:03 to 23:39: the door was worked from inside.', '23:03 ile 23:39 arasında avluyu kimse geçmedi: kapı içeriden kullanıldı.'),
    confirmText: L(
      'A witness who never looked out, and a list that did. Nobody walked to that door between 23:03 and 23:39: the exit and the spare fob were worked from inside, by whoever came in at 23:03 and left after the thump.',
      'Dışarı hiç bakmamış bir tanık ve her şeyi yazmış bir liste. 23:03 ile 23:39 arasında o kapıya kimse yürümedi: çıkışı da yedek kartı da içerideki biri yaptı; 23:03’te gelip gümlemeden sonra çıkan kişi.',
    ),
  },
  {
    // the shortcut for a sharp player: the money trail opens the accounts without waiting for the violin examiner
    id: 'd-money', kind: 'fill',
    title: L('Follow the money', 'Paranın izi'),
    prompt: L(
      'Somebody drew up a loan in Thomas’s name — {papers} — and a company paid it off — {repaid} — the day after a trip to Geneva: {geneva}. The papers and the company lead to {who}.',
      'Biri Thomas adına bir kredi hazırlamış — {papers}. Krediyi bir şirket kapatmış — {repaid}. Hem de bir Cenevre yolculuğunun ertesi günü: {geneva}. Evrak da şirket de aynı kişiye çıkıyor: {who}.',
    ),
    blanks: [
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['clara'] },
      { id: 'papers', type: 'fact', label: L('the loan', 'kredi'), accept: ['f-bank-papers', 'f-clara-loan'] },
      { id: 'repaid', type: 'fact', label: L('the repayment', 'geri ödeme'), accept: ['f-loan-repaid'] },
      { id: 'geneva', type: 'fact', label: L('Geneva', 'Cenevre'), accept: ['f-geneva-trip', 'f-halberd-listed'] },
    ],
    requires: { facts: ['f-loan-repaid'] },
    effects: [{ type: 'unlock', target: 'analysis:a-finance' }],
    conclusion: L('Clara’s company paid off the loan in Thomas’s name, the day after Geneva.', 'Thomas adına çekilen krediyi, Cenevre dönüşünün ertesi günü Clara’nın şirketi kapattı.'),
    confirmText: L(
      'Nine hundred thousand euros from a company with no trade, the day after Geneva. The prosecutor signs the production order for the accounts without waiting for the violin.',
      'Hiçbir ticari işi olmayan bir şirketten dokuz yüz bin avro; hem de Cenevre dönüşünün ertesi günü. Savcı, kemanı beklemeden hesaplar için ibraz kararını imzalıyor.',
    ),
  },
  {
    id: 'd-clean', kind: 'fill',
    title: L('Who cleaned the mallet', 'Tokmağı kim temizledi'),
    prompt: L(
      'Someone wiped the heaviest mallet and hung it back — {peg} — with the naphtha from the sink: {rag}. Everyone who works here handles that can; the trace that left the building that night — {trace} — belongs to {who}.',
      'Biri en ağır tokmağı silip yerine asmış — {peg} — lavabonun altındaki neftle: {rag}. O bidonu burada çalışan herkes kullanır; o gece binadan dışarı çıkan iz — {trace} — şu kişiye ait: {who}.',
    ),
    blanks: [
      { id: 'peg', type: 'fact', label: L('the mallet', 'tokmak'), accept: ['f-peg-wiped', 'f-mallet-crooked', 'f-mallet-wiped'] },
      { id: 'rag', type: 'fact', label: L('the rag', 'bez'), accept: ['f-rag-damp', 'f-rag-blood'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['clara'] },
      { id: 'trace', type: 'fact', label: L('the trace', 'iz'), accept: ['f-volvo-naphtha', 'f-coat-naphtha'] },
    ],
    requires: { facts: ['f-rag-damp'], deductions: ['d-entry'] },
    conclusion: L('Clara wiped the mallet with the naphtha.', 'Tokmağı neftle silen Clara’ydı.'),
    confirmText: L(
      'The rag in the bin and the solvent she carried home tell one story: the hands that wiped the weapon were Clara Kessler’s.',
      'Kovadaki bez ve eve taşıdığı çözücü aynı hikâyeyi anlatıyor: cinayet aletini silen eller Clara Kessler’indi.',
    ),
  },
];
