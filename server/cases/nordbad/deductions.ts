// SERVER-ONLY. First Snow — the deduction notebook (12 questions) and what each confirmation opens.
// Core chain: the hook (murder) → before the snow (the time) → the boy at the ladder and the car park (the mother's
// theory) → someone kept the fire → clean snow (nobody came or went) → the morning sauna (who never arrived) → why.
// Each innocent has a question that clears her; one side question (the van under the snow) is optional.
// Prompts are open sentences (VOICE_GUIDE §4.7): they never print the conclusion, never name the culprit and put no
// gendered pronoun next to a person blank. Turkish prompts never attach a case suffix to a blank. `conclusion` is the
// short chip label (CONTRACT_V2 §18); `confirmText` is the stamp's narration.
import type { DeductionDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const deductions: DeductionDef[] = [
  {
    id: 'd-nb-blow', kind: 'fill',
    title: L('Not the ladder', 'Merdiven değil'),
    prompt: L(
      'Behind his right ear: {head} The boat hook by the gate: {hook} So he went into the sea {how}.',
      'Sağ kulağının arkasındaki: {head} Kapının yanındaki kanca: {hook} Yani denize düşüşü: {how}.',
    ),
    blanks: [
      { id: 'head', type: 'fact', label: L('the wound', 'yara'), accept: ['f-nb-bruise', 'f-nb-rust'] },
      { id: 'hook', type: 'fact', label: L('the hook', 'kanca'), accept: ['f-nb-hook-wiped', 'f-nb-hook-peg', 'f-nb-hook-hair'] },
      {
        id: 'how', type: 'choice', label: L('how', 'nasıl'),
        options: [
          { id: 'o-struck', text: L('after a blow from the deck', 'güverteden indirilen bir darbeyle') },
          { id: 'o-slip', text: L('after slipping on an iced rung', 'buzlu bir basamakta kayınca') },
          { id: 'o-heart', text: L('when his heart gave out in the cold', 'soğukta kalbi durunca') },
          { id: 'o-drink', text: L('after too much aquavit', 'fazla akvavitten sonra') },
        ],
        accept: ['o-struck'],
      },
    ],
    requires: { facts: ['f-nb-bruise'] },
    notYet: L(
      'Not yet. A ladder can leave a bruise; you need something on the deck that was handled after he went in.',
      'Henüz değil. Bir merdiven de morluk bırakabilir; denize düştükten sonra güvertede ellenmiş bir şey hâlâ eksik.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-nb-autopsy' }],
    conclusion: L('Tor was struck from the deck before he went under.', 'Tor suya batmadan önce güverteden vuruldu.'),
    confirmText: L(
      'Not the ice and not the aquavit: the blow behind his ear came from above, and the hook that fits it was wiped and hung back on the wrong peg.',
      'Ne buz ne akvavit: kulağının arkasındaki darbe yukarıdan geldi; ona uyan kanca da silinip yanlış çiviye asılmış.',
    ),
  },
  {
    id: 'd-nb-time', kind: 'fill',
    title: L('Before the snow', 'Kardan önce'),
    prompt: L(
      'He opened the ladder gate at {gate}. The snow began at {snow}. What the snow covered on the bench: {towel}',
      'Merdiven kapısını açtığı saat: {gate}. Karın başladığı saat: {snow}. Bankta karın altında kalan: {towel}',
    ),
    blanks: [
      { id: 'gate', type: 'time', label: L('the gate', 'kapı'), accept: ['23:09'] },
      { id: 'snow', type: 'time', label: L('the snow', 'kar'), accept: ['23:20'] },
      { id: 'towel', type: 'fact', label: L('the bench', 'bank'), accept: ['f-nb-towel-under'] },
    ],
    requires: { facts: ['f-nb-towel-under'] },
    notYet: L(
      'Not yet. You know what the snow covered; you still need when it began and when he went down the ladder.',
      'Henüz değil. Karın neyi örttüğünü biliyorsun; ne zaman başladığı ve onun merdivenden ne zaman indiği hâlâ eksik.',
    ),
    conclusion: L('Tor went into the sea between 23:09 and 23:20, before the snow.', 'Tor 23:09 ile 23:20 arasında, kar başlamadan denize girdi.'),
    confirmText: L(
      'He keyed open the gate at 23:09 and left his towel on the bench; eleven minutes later the snow began to cover it, and nobody ever picked it up.',
      'Kapıyı 23:09’da şifresiyle açtı ve havlusunu banka bıraktı; on bir dakika sonra kar havluyu örtmeye başladı; onu bir daha kimse almadı.',
    ),
  },
  {
    id: 'd-nb-elias', kind: 'fill',
    title: L('The boy at the ladder', 'Merdivendeki çocuk'),
    prompt: L(
      'Sunday’s memorial: {boy} At the inquest, the one said to be on ladder duty that night: {said} The boy’s mother: {who}.',
      'Pazar günkü anma: {boy} Soruşturmaya göre o gece merdiven nöbetinde olan: {said} Çocuğun annesi: {who}.',
    ),
    blanks: [
      { id: 'boy', type: 'fact', label: L('the memorial', 'anma'), accept: ['f-nb-memorial'] },
      { id: 'said', type: 'fact', label: L('the inquest', 'soruşturma'), accept: ['f-nb-elias-2009'] },
      { id: 'who', type: 'person', label: L('the mother', 'anne'), accept: ['henny'] },
    ],
    requires: { facts: ['f-nb-memorial'] },
    notYet: L(
      'Not yet. A name on a notice; you need what happened that night, and to whom it happened.',
      'Henüz değil. Panoda bir isim var; o gece ne olduğunu ve kimin başına geldiğini bilmen gerek.',
    ),
    conclusion: L('Henny’s son drowned at this ladder in 2009, and Tor took the blame.', 'Henny’nin oğlu 2009’da bu merdivende boğuldu; suçu Tor üstlendi.'),
    confirmText: L(
      'Sunday’s memorial is for Henny Sørli’s son. The club has kept the binders of that winter in the office cupboard.',
      'Pazar günkü anma Henny Sørli’nin oğlu için. Kulüp o kışın klasörlerini ofisteki dolapta saklıyor.',
    ),
  },
  {
    id: 'd-nb-car', kind: 'fill',
    title: L('Still in the car park', 'Otoparkta kalan'),
    prompt: L(
      'The car came in at {in} and left at {out}: {proof} Its driver: {who}.',
      'Arabanın otoparka girdiği saat: {in}. Çıktığı saat: {out}. Kanıtı: {proof} Sürücüsü: {who}.',
    ),
    blanks: [
      { id: 'in', type: 'time', label: L('in', 'giriş'), accept: ['19:51'] },
      { id: 'out', type: 'time', label: L('out', 'çıkış'), accept: ['23:08'] },
      { id: 'proof', type: 'fact', label: L('the barrier', 'bariyer'), accept: ['f-nb-car-2308'] },
      { id: 'who', type: 'person', label: L('driver', 'sürücü'), accept: ['henny'] },
    ],
    requires: { facts: ['f-nb-car-2308'] },
    effects: [{ type: 'unlock', target: 'analysis:a-nb-pier' }],
    conclusion: L('Henny’s car stayed in the harbour car park until 23:08.', 'Henny’nin arabası 23:08’e kadar liman otoparkında kaldı.'),
    confirmText: L(
      'She signed out at 21:50 and did not leave for another hour and a quarter. The prosecutor asks the lock company whether anyone came back through the pier gate that night.',
      '21:50’de çıkışını yazdı ama bir saat çeyrek daha gitmedi. Savcı, o gece iskele kapısından geri giren olup olmadığını kilit firmasına soruyor.',
    ),
  },
  {
    id: 'd-nb-fire', kind: 'fill',
    title: L('Someone kept the fire', 'Sobayı biri besledi'),
    prompt: L(
      'He never came back up through the gate: {gate} Yet at {fed} the sauna warmed again: {proof} So the stove was fed by {who}.',
      'Kapıdan bir daha hiç çıkmadı: {gate} Yine de saunanın yeniden ısındığı saat: {fed}. Kanıtı: {proof} Yani sobayı besleyen: {who}.',
    ),
    blanks: [
      { id: 'gate', type: 'fact', label: L('the gate', 'kapı'), accept: ['f-nb-gate-never'] },
      { id: 'fed', type: 'time', label: L('warming', 'ısınma'), accept: ['23:40', '23:45'] },
      { id: 'proof', type: 'fact', label: L('the stove', 'soba'), accept: ['f-nb-stove-fed', 'f-nb-sparks-2345'] },
      {
        id: 'who', type: 'choice', label: L('who', 'kim'),
        options: [
          { id: 'o-other', text: L('someone still in the bathhouse after the snow began', 'kar başladıktan sonra hâlâ sauna evinde olan biri') },
          { id: 'o-tor', text: L('Tor himself, after his swim', 'yüzüşünden sonra Tor’un kendisi') },
          { id: 'o-timer', text: L('a timer on the stove', 'sobanın zamanlayıcısı') },
          { id: 'o-wind', text: L('the wind drawing on the embers', 'korları canlandıran rüzgâr') },
        ],
        accept: ['o-other'],
      },
    ],
    requires: { deductions: ['d-nb-time'] },
    notYet: L(
      'Not yet. He never came back up; you need something that shows the bathhouse was not empty after he went in.',
      'Henüz değil. Bir daha yukarı çıkmadı; denize girdikten sonra sauna evinin boş olmadığını gösteren bir şey hâlâ eksik.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-nb-sauna' }],
    conclusion: L('Someone stayed in the bathhouse after the snow began and fed the stove.', 'Kar başladıktan sonra biri sauna evinde kalıp sobayı besledi.'),
    confirmText: L(
      'Tor was in the sea before 23:20. Twenty minutes later someone opened the stove and laid on wood.',
      'Tor 23:20’den önce denizdeydi. Yirmi dakika sonra biri sobanın kapağını açıp odun attı.',
    ),
  },
  {
    id: 'd-nb-henny', kind: 'fill',
    title: L('She never came back', 'Geri dönmedi'),
    prompt: L(
      'The car left at {out}. He keyed open the ladder gate at {gate}. Through the pier gate after the late swim: {pier} The driver: {who}.',
      'Arabanın çıktığı saat: {out}. Merdiven kapısının şifreyle açıldığı saat: {gate}. Gece yüzüşünden sonra iskele kapısından giren: {pier} Sürücü: {who}.',
    ),
    blanks: [
      { id: 'out', type: 'time', label: L('out', 'çıkış'), accept: ['23:08'] },
      { id: 'gate', type: 'time', label: L('the ladder', 'merdiven'), accept: ['23:09'] },
      { id: 'pier', type: 'fact', label: L('the pier gate', 'iskele kapısı'), accept: ['f-nb-pier-none'] },
      { id: 'who', type: 'person', label: L('driver', 'sürücü'), accept: ['henny'] },
    ],
    requires: { facts: ['f-nb-pier-none'] },
    effects: [{ type: 'unlock', target: 'analysis:a-nb-photos' }],
    conclusion: L('Henny drove away before Tor went in, and never came back onto the pier.', 'Henny, Tor denize girmeden önce gitti ve iskeleye bir daha dönmedi.'),
    confirmText: L(
      'Her car was through the barrier a minute before he went down the ladder, and no code opened the pier gate again until morning. The digital lab can now be asked for the first officer’s photographs of the pier.',
      'Arabası, o merdivenden inmeden bir dakika önce bariyerden çıkmıştı; sabaha kadar da iskele kapısını hiçbir şifre açmadı. Artık dijital laboratuvardan ilk gelen polisin iskele fotoğrafları istenebilir.',
    ),
  },
  {
    id: 'd-nb-nobody', kind: 'fill',
    title: L('Clean snow', 'Temiz kar'),
    prompt: L(
      'The stove was fed again at {late}: {fed} The snow had stopped at {stop}. The pier when the first swimmer came: {pier} So whoever fed the stove {so}.',
      'Sobanın yeniden beslendiği saat: {late}. Kanıtı: {fed} Karın dindiği saat: {stop}. İlk yüzücü geldiğinde iskele: {pier} Yani sobayı besleyen: {so}.',
    ),
    blanks: [
      { id: 'late', type: 'time', label: L('again', 'yeniden'), accept: ['01:50'] },
      { id: 'fed', type: 'fact', label: L('the stove', 'soba'), accept: ['f-nb-fed-again'] },
      { id: 'stop', type: 'time', label: L('the snow', 'kar'), accept: ['00:50'] },
      { id: 'pier', type: 'fact', label: L('the pier', 'iskele'), accept: ['f-nb-one-line', 'f-nb-clean-pier'] },
      {
        id: 'so', type: 'choice', label: L('so', 'yani'),
        options: [
          { id: 'o-inside', text: L('was still inside when the first swimmer came', 'ilk yüzücü geldiğinde hâlâ içerideydi') },
          { id: 'o-left', text: L('left before the snow stopped', 'kar dinmeden çıkıp gitti') },
          { id: 'o-boat', text: L('left by boat from the ladder', 'merdivenden bir tekneyle gitti') },
          { id: 'o-swam', text: L('swam ashore in the dark', 'karanlıkta kıyıya yüzdü') },
        ],
        accept: ['o-inside'],
      },
    ],
    requires: { deductions: ['d-nb-fire'] },
    notYet: L(
      'Not yet. You know the fire was kept; you need what the pier looked like before anyone walked on it.',
      'Henüz değil. Ateşin beslendiğini biliyorsun; iskelenin, üstünde kimse yürümeden önceki hâli hâlâ eksik.',
    ),
    conclusion: L('Whoever fed the stove never left the bathhouse before 06:38.', 'Sobayı besleyen, 06:38’den önce sauna evinden hiç çıkmadı.'),
    confirmText: L(
      'Someone laid wood on the stove at ten to two, an hour after the last flake fell, and walked nowhere: at twenty to seven the pier was clean. They were still inside.',
      'Biri son kar tanesi düştükten bir saat sonra, ikiye on kala sobaya odun attı ve hiçbir yere yürümedi: yediye yirmi kala iskele tertemizdi. Hâlâ içerideydi.',
    ),
  },
  {
    id: 'd-nb-morning', kind: 'fill',
    title: L('The morning sauna', 'Sabah saunası'),
    prompt: L(
      'Who said they came at a quarter past six to light the stove: {who}. Through the pier gate before 06:38: {pier} The sauna when the first swimmer looked in: {hot} So that person had been {where}.',
      'Sobayı yakmaya altıyı çeyrek geçe geldiğini söyleyen: {who}. 06:38’den önce iskele kapısından giren: {pier} İlk yüzücü içeri baktığında sauna: {hot} Yani o kişinin bulunduğu yer: {where}.',
    ),
    blanks: [
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['viggo'] },
      { id: 'pier', type: 'fact', label: L('the pier gate', 'iskele kapısı'), accept: ['f-nb-pier-none'] },
      { id: 'hot', type: 'fact', label: L('the sauna', 'sauna'), accept: ['f-nb-sauna-80'] },
      {
        id: 'where', type: 'choice', label: L('where', 'nerede'),
        options: [
          { id: 'o-night', text: L('in the bathhouse all night', 'bütün gece sauna evinde') },
          { id: 'o-early', text: L('on the pier since before six', 'altıdan önce iskeleye gelmiş') },
          { id: 'o-boat', text: L('brought out by boat', 'tekneyle getirilmiş') },
          { id: 'o-home', text: L('at home until the call', 'telefon gelene kadar evde') },
        ],
        accept: ['o-night'],
      },
    ],
    requires: { deductions: ['d-nb-nobody'] },
    notYet: L(
      'Not yet. You know someone never left; you need the gate that every arrival has to pass.',
      'Henüz değil. Birinin hiç çıkmadığını biliyorsun; gelen herkesin geçmek zorunda olduğu kapı hâlâ eksik.',
    ),
    effects: [{ type: 'grant', evidence: ['ev-nb-warrant'] }],
    conclusion: L('Viggo never arrived that morning: he had been in the bathhouse all night.', 'Viggo o sabah hiç gelmedi: bütün gece sauna evindeydi.'),
    confirmText: L(
      'Nobody keyed in at a quarter past six, and a cold stove does not reach eighty in half an hour. The sauna master never came along the pier; he had never left it. The duty judge signs a warrant for his van.',
      'Altıyı çeyrek geçe kimse şifre girmedi; soğuk bir soba da yarım saatte seksen dereceye çıkmaz. Sauna sorumlusu iskeleden hiç gelmedi; oradan hiç ayrılmamıştı. Nöbetçi hâkim minibüsü için arama kararını imzalıyor.',
    ),
  },
  {
    id: 'd-nb-why', kind: 'fill',
    title: L('Sunday', 'Pazar'),
    prompt: L(
      'On the ladder the night the boy drowned: {duty} What Tor meant to do on Sunday: {sunday} What the one on duty has built since: {since} That person: {who}.',
      'Çocuğun boğulduğu gece merdivende olan: {duty} Tor’un pazar günü yapmak istediği: {sunday} Nöbetteki kişinin o günden beri kurduğu: {since} O kişi: {who}.',
    ),
    blanks: [
      { id: 'duty', type: 'fact', label: L('2009', '2009'), accept: ['f-nb-rota-2009', 'f-nb-viggo-duty', 'f-nb-letter-truth'] },
      { id: 'sunday', type: 'fact', label: L('Sunday', 'pazar'), accept: ['f-nb-tell-h', 'f-nb-sunday-promise', 'f-nb-letter-truth'] },
      { id: 'since', type: 'fact', label: L('since', 'o günden beri'), accept: ['f-nb-viggo-school', 'f-nb-sober'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['viggo'] },
    ],
    requires: { facts: ['f-nb-rota-2009'] },
    notYet: L(
      'Not yet. A rota names a man on a ladder; you need what Sunday would have taken from that man.',
      'Henüz değil. Bir çizelge merdivendeki adamın adını veriyor; pazarın o adamdan neyi alacağını bilmen gerek.',
    ),
    conclusion: L('Viggo was on the ladder in 2009, and on Sunday Tor would have said so.', 'Viggo 2009’da merdivendeydi; pazar günü Tor bunu söyleyecekti.'),
    confirmText: L(
      'Not revenge and not a grudge: a sober man, a children’s course in the boy’s name, and on Sunday the mother would have learned whose ten minutes they were.',
      'Ne intikam ne kin: ayık bir adam, çocuğun adını taşıyan bir kurs ve pazar günü annenin o on dakikanın kime ait olduğunu öğrenecek olması.',
    ),
  },
  {
    id: 'd-nb-marit', kind: 'fill',
    title: L('The night swimmer', 'Gece yüzücüsü'),
    prompt: L(
      'A swimmer went in at the slipway at {in}: {camera} Where that swimmer’s watch was when the ladder gate opened: {watch} The swimmer: {who}.',
      'Kızaktan bir yüzücünün denize girdiği saat: {in}. Kanıtı: {camera} Merdiven kapısı açıldığında yüzücünün saatinin bulunduğu yer: {watch} Yüzücü: {who}.',
    ),
    blanks: [
      { id: 'in', type: 'time', label: L('in', 'giriş'), accept: ['23:38'] },
      { id: 'camera', type: 'fact', label: L('the camera', 'kamera'), accept: ['f-nb-slipway-swimmer'] },
      { id: 'watch', type: 'fact', label: L('the watch', 'saat'), accept: ['f-nb-watch-home'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['marit'] },
    ],
    requires: { facts: ['f-nb-watch-home'] },
    conclusion: L('Marit was at home until 23:31, then swimming at the slipway.', 'Marit 23:31’e kadar evdeydi, sonra kızakta yüzüyordu.'),
    confirmText: L(
      'She broke the ban and swam alone in the snow, three hundred metres from the pier, but when the ladder gate opened her watch was at rest on Strandvei.',
      'Yasağı çiğneyip karda, iskeleden üç yüz metre ötede tek başına yüzdü; ama merdiven kapısı açıldığında saati Strandvei’de, hareketsizdi.',
    ),
  },
  {
    id: 'd-nb-night', kind: 'timeline',
    title: L('Thursday night at Nordbad', 'Nordbad’da perşembe gecesi'),
    prompt: L('Put Thursday night in order. One card never happened: set it aside.', 'Perşembe gecesini sıraya koy. Kartlardan biri hiç yaşanmadı: onu kenara ayır.'),
    cards: [
      { id: 'k1', text: L('The boy’s mother signs out of the members’ book', 'Çocuğun annesi üye defterine çıkışını yazıyor') },
      { id: 'k2', text: L('The sauna master signs out: “stove banked”', 'Sauna sorumlusu çıkışını yazıyor: “soba küllendi”') },
      { id: 'k3', text: L('A car leaves the harbour car park', 'Bir araba liman otoparkından çıkıyor') },
      { id: 'k4', text: L('Tor opens the ladder gate', 'Tor merdiven kapısını açıyor') },
      { id: 'k5', text: L('The snow begins', 'Kar başlıyor') },
      { id: 'k6', text: L('The sauna starts to warm again', 'Sauna yeniden ısınmaya başlıyor') },
      { id: 'k7', text: L('The snow stops', 'Kar diniyor') },
      { id: 'k8', text: L('The first swimmer keys in at the pier gate', 'İlk yüzücü iskele kapısına şifresini giriyor') },
      { id: 'k9', text: L('Someone walks back along the pier to the shore', 'Biri iskele boyunca karaya yürüyor') },
    ],
    order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'],
    outlier: 'k9',
    requires: {
      facts: ['f-nb-henny-signout', 'f-nb-viggo-signout', 'f-nb-car-2308', 'f-nb-gate-2309', 'f-nb-snow-start', 'f-nb-stove-fed', 'f-nb-snow-stop', 'f-nb-ilse-0638'],
    },
    conclusion: L('Someone was in the bathhouse from before the snow until the morning.', 'Biri kar başlamadan önceden sabaha kadar sauna evindeydi.'),
    confirmText: L(
      'Between the car leaving and the first swimmer arriving, nobody walked that pier in either direction; the last steps on the deck were Tor’s, down the ladder. Whoever kept the stove warm came before the snow and never walked out.',
      'Arabanın çıkışıyla ilk yüzücünün gelişi arasında o iskelede kimse ne gitti ne geldi; güvertedeki son adımlar Tor’undu, merdivenden aşağı. Sobayı sıcak tutan kişi kardan önce gelmiş ve bir daha hiç dışarı yürümemişti.',
    ),
  },

  // ── side question: optional, a second road to "he never left"
  {
    id: 'd-nb-van', kind: 'fill',
    title: L('Snow on the van', 'Minibüsteki kar'),
    prompt: L(
      'The van behind the bathhouse at 06:59: {van} The snow had begun at {snow}. Whose van: {who}.',
      '06:59’da sauna evinin arkasındaki minibüs: {van} Karın başladığı saat: {snow}. Minibüsün sahibi: {who}.',
    ),
    blanks: [
      { id: 'van', type: 'fact', label: L('the van', 'minibüs'), accept: ['f-nb-van-snow'] },
      { id: 'snow', type: 'time', label: L('the snow', 'kar'), accept: ['23:20'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin'), accept: ['viggo'] },
    ],
    requires: { facts: ['f-nb-van-snow'] },
    conclusion: L('Viggo’s van had stood behind the bathhouse since before the snow.', 'Viggo’nun minibüsü kardan önceden beri sauna evinin arkasında duruyordu.'),
    confirmText: L(
      'Four centimetres on the roof and none of it disturbed: the van was parked before 23:20 and had not moved when the police came.',
      'Tavanda dört santim kar ve hiçbiri bozulmamış: minibüs 23:20’den önce park edilmiş ve polis geldiğinde hâlâ yerinden kıpırdamamıştı.',
    ),
  },
];
