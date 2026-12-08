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
    title: L('How he went into the sea', 'Denize nasıl düştü', 'Wie er ins Meer kam'),
    prompt: L(
      'Behind his right ear: {head} The boat hook by the gate: {hook} So he went into the sea {how}.',
      'Sağ kulağının arkasındaki: {head} Kapının yanındaki kanca: {hook} Yani denize düşüşü: {how}.',
      'Hinter seinem rechten Ohr: {head} Der Bootshaken am Tor: {hook} Ins Meer kam er also {how}.',
    ),
    blanks: [
      { id: 'head', type: 'fact', label: L('the wound', 'yara', 'die Wunde'), accept: ['f-nb-bruise', 'f-nb-rust'] },
      { id: 'hook', type: 'fact', label: L('the hook', 'kanca', 'der Haken'), accept: ['f-nb-hook-wiped', 'f-nb-hook-peg', 'f-nb-hook-hair'] },
      {
        id: 'how', type: 'choice', label: L('how', 'nasıl', 'wie'),
        options: [
          { id: 'o-struck', text: L('after a blow from the deck', 'güverteden indirilen bir darbeyle', 'nach einem Schlag vom Deck') },
          { id: 'o-slip', text: L('after slipping on an iced rung', 'buzlu bir basamakta kayınca', 'nach einem Ausrutscher auf einer vereisten Sprosse') },
          { id: 'o-heart', text: L('when his heart gave out in the cold', 'soğukta kalbi durunca', 'als in der Kälte sein Herz versagte') },
          { id: 'o-drink', text: L('after too much aquavit', 'fazla akvavitten sonra', 'nach zu viel Aquavit') },
        ],
        accept: ['o-struck'],
      },
    ],
    requires: { facts: ['f-nb-bruise'] },
    notYet: L(
      'Not yet. A ladder can leave a bruise; you need something on the deck that was handled after he went in.',
      'Henüz değil. Bir merdiven de morluk bırakabilir; denize düştükten sonra güvertede ellenmiş bir şey hâlâ eksik.',
      'Noch nicht. Auch eine Leiter hinterlässt Blutergüsse; es fehlt etwas auf dem Deck, das jemand anfasste, nachdem er im Wasser war.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-nb-autopsy' }],
    conclusion: L('Tor was struck from the deck before he went under.', 'Tor suya batmadan önce güverteden vuruldu.', 'Tor wurde vom Deck aus geschlagen, bevor er unterging.'),
    confirmText: L(
      'Not the ice and not the aquavit: the blow behind his ear came from above, and the hook that fits it was wiped and hung back on the wrong peg.',
      'Ne buz ne akvavit: kulağının arkasındaki darbe yukarıdan geldi; ona uyan kanca da silinip yanlış çiviye asılmış.',
      'Nicht das Eis, nicht der Aquavit: Der Schlag hinter dem Ohr kam von oben, und der Haken, der dazu passt, wurde abgewischt und an die falsche Halterung gehängt.',
    ),
  },
  {
    id: 'd-nb-time', kind: 'fill',
    title: L('Before the snow', 'Kardan önce', 'Vor dem Schnee'),
    prompt: L(
      'He opened the ladder gate at {gate}. The snow began at {snow}. What the snow covered on the bench: {towel}',
      'Merdiven kapısını açtığı saat: {gate}. Karın başladığı saat: {snow}. Bankta karın altında kalan: {towel}',
      'Er öffnete das Leitertor um {gate}. Der Schnee setzte um {snow} ein. Was der Schnee auf der Bank zudeckte: {towel}',
    ),
    blanks: [
      { id: 'gate', type: 'time', label: L('the gate', 'kapı', 'das Tor'), accept: ['23:09'] },
      { id: 'snow', type: 'time', label: L('the snow', 'kar', 'der Schnee'), accept: ['23:20'] },
      { id: 'towel', type: 'fact', label: L('the bench', 'bank', 'die Bank'), accept: ['f-nb-towel-under'] },
    ],
    requires: { facts: ['f-nb-towel-under'] },
    notYet: L(
      'Not yet. You know what the snow covered; you still need when it began and when he went down the ladder.',
      'Henüz değil. Karın neyi örttüğünü biliyorsun; ne zaman başladığı ve onun merdivenden ne zaman indiği hâlâ eksik.',
      'Noch nicht. Sie wissen, was der Schnee zudeckte; es fehlt, wann er einsetzte und wann der Mann die Leiter hinabstieg.',
    ),
    conclusion: L('Tor went into the sea between 23:09 and 23:20, before the snow.', 'Tor 23:09 ile 23:20 arasında, kar başlamadan denize girdi.', 'Tor ging zwischen 23:09 und 23:20 ins Meer, vor dem Schnee.'),
    confirmText: L(
      'He keyed open the gate at 23:09 and left his towel on the bench; eleven minutes later the snow began to cover it, and nobody ever picked it up.',
      'Kapıyı 23:09’da şifresiyle açtı ve havlusunu banka bıraktı; on bir dakika sonra kar havluyu örtmeye başladı; onu bir daha kimse almadı.',
      'Um 23:09 öffnete er das Tor mit seinem Code und ließ das Handtuch auf der Bank; elf Minuten später begann der Schnee es zuzudecken, und niemand hob es je auf.',
    ),
  },
  {
    id: 'd-nb-elias', kind: 'fill',
    title: L('The boy at the ladder', 'Merdivendeki çocuk', 'Der Junge an der Leiter'),
    prompt: L(
      'Sunday’s memorial: {boy} At the inquest, the one said to be on ladder duty that night: {said} The boy’s mother: {who}.',
      'Pazar günkü anma: {boy} Soruşturmaya göre o gece merdiven nöbetinde olan: {said} Çocuğun annesi: {who}.',
      'Das Gedenken am Sonntag: {boy} Wer laut Untersuchung in jener Nacht Leiterdienst hatte: {said} Die Mutter des Jungen: {who}.',
    ),
    blanks: [
      { id: 'boy', type: 'fact', label: L('the memorial', 'anma', 'das Gedenken'), accept: ['f-nb-memorial'] },
      { id: 'said', type: 'fact', label: L('the inquest', 'soruşturma', 'die Untersuchung'), accept: ['f-nb-elias-2009'] },
      { id: 'who', type: 'person', label: L('the mother', 'anne', 'die Mutter'), accept: ['henny'] },
    ],
    requires: { facts: ['f-nb-memorial'] },
    notYet: L(
      'Not yet. A name on a notice; you need what happened that night, and to whom it happened.',
      'Henüz değil. Panoda bir isim var; o gece ne olduğunu ve kimin başına geldiğini bilmen gerek.',
      'Noch nicht. Ein Name auf einem Aushang; es fehlt, was in jener Nacht geschah und wen es traf.',
    ),
    conclusion: L('Henny’s son drowned at this ladder in 2009, and Tor took the blame.', 'Henny’nin oğlu 2009’da bu merdivende boğuldu; suçu Tor üstlendi.', 'Hennys Sohn ertrank 2009 an dieser Leiter, und Tor nahm die Schuld auf sich.'),
    confirmText: L(
      'Sunday’s memorial is for Henny Sørli’s son. The club has kept the binders of that winter in the office cupboard.',
      'Pazar günkü anma Henny Sørli’nin oğlu için. Kulüp o kışın klasörlerini ofisteki dolapta saklıyor.',
      'Das Gedenken am Sonntag gilt Henny Sørlis Sohn. Die Ordner aus jenem Winter stehen noch im Büroschrank des Vereins.',
    ),
  },
  {
    id: 'd-nb-car', kind: 'fill',
    title: L('Still in the car park', 'Otoparkta kalan', 'Noch auf dem Parkplatz'),
    prompt: L(
      'The car came in at {in} and left at {out}: {proof} Its driver: {who}.',
      'Arabanın otoparka girdiği saat: {in}. Çıktığı saat: {out}. Kanıtı: {proof} Sürücüsü: {who}.',
      'Das Auto fuhr um {in} ein und um {out} hinaus: {proof} Am Steuer: {who}.',
    ),
    blanks: [
      { id: 'in', type: 'time', label: L('in', 'giriş', 'Einfahrt'), accept: ['19:51'] },
      { id: 'out', type: 'time', label: L('out', 'çıkış', 'Ausfahrt'), accept: ['23:08'] },
      { id: 'proof', type: 'fact', label: L('the barrier', 'bariyer', 'die Schranke'), accept: ['f-nb-car-2308'] },
      { id: 'who', type: 'person', label: L('driver', 'sürücü', 'am Steuer'), accept: ['henny'] },
    ],
    requires: { facts: ['f-nb-car-2308'] },
    effects: [{ type: 'unlock', target: 'analysis:a-nb-pier' }],
    conclusion: L('Henny’s car stayed in the harbour car park until 23:08.', 'Henny’nin arabası 23:08’e kadar liman otoparkında kaldı.', 'Hennys Auto stand bis 23:08 auf dem Hafenparkplatz.'),
    confirmText: L(
      'She signed out at 21:50 and did not leave for another hour and a quarter. The prosecutor asks the lock company whether anyone came back through the pier gate that night.',
      '21:50’de çıkışını yazdı ama bir saat çeyrek daha gitmedi. Savcı, o gece iskele kapısından geri giren olup olmadığını kilit firmasına soruyor.',
      'Sie trug sich um 21:50 aus und fuhr erst fünf Viertelstunden später. Die Staatsanwaltschaft fragt bei der Schließfirma nach, ob in jener Nacht jemand durch das Stegtor zurückkam.',
    ),
  },
  {
    id: 'd-nb-fire', kind: 'fill',
    title: L('Someone kept the fire', 'Sobayı biri besledi', 'Jemand hielt das Feuer'),
    prompt: L(
      'He never came back up through the gate: {gate} Yet at {fed} the sauna warmed again: {proof} So the stove was fed by {who}.',
      'Kapıdan bir daha hiç çıkmadı: {gate} Yine de saunanın yeniden ısındığı saat: {fed}. Kanıtı: {proof} Yani sobayı besleyen: {who}.',
      'Durch das Tor kam er nie wieder herauf: {gate} Trotzdem wurde die Sauna um {fed} wieder wärmer: {proof} Im Ofen nachgelegt hat also {who}.',
    ),
    blanks: [
      { id: 'gate', type: 'fact', label: L('the gate', 'kapı', 'das Tor'), accept: ['f-nb-gate-never'] },
      { id: 'fed', type: 'time', label: L('warming', 'ısınma', 'Erwärmung'), accept: ['23:40', '23:45'] },
      { id: 'proof', type: 'fact', label: L('the stove', 'soba', 'der Ofen'), accept: ['f-nb-stove-fed', 'f-nb-sparks-2345'] },
      {
        id: 'who', type: 'choice', label: L('who', 'kim', 'wer'),
        options: [
          { id: 'o-other', text: L('someone still in the bathhouse after the snow began', 'kar başladıktan sonra hâlâ sauna evinde olan biri', 'jemand, der nach Schneebeginn noch im Badehaus war') },
          { id: 'o-tor', text: L('Tor himself, after his swim', 'yüzüşünden sonra Tor’un kendisi', 'Tor selbst, nach dem Schwimmen') },
          { id: 'o-timer', text: L('a timer on the stove', 'sobanın zamanlayıcısı', 'eine Zeitschaltuhr am Ofen') },
          { id: 'o-wind', text: L('the wind drawing on the embers', 'korları canlandıran rüzgâr', 'der Wind, der die Glut anfachte') },
        ],
        accept: ['o-other'],
      },
    ],
    requires: { deductions: ['d-nb-time'] },
    notYet: L(
      'Not yet. He never came back up; you need something that shows the bathhouse was not empty after he went in. Somebody out on the water that night could have seen its chimney.',
      'Henüz değil. Bir daha yukarı çıkmadı; denize girdikten sonra sauna evinin boş olmadığını gösteren bir şey hâlâ eksik. O gece denizde olan biri bacayı görmüş olabilir.',
      'Noch nicht. Er kam nie wieder herauf; es fehlt etwas, das zeigt, dass das Badehaus danach nicht leer war. Wer in jener Nacht draußen auf dem Wasser war, könnte den Schornstein gesehen haben.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-nb-sauna' }],
    conclusion: L('Someone stayed in the bathhouse after the snow began and fed the stove.', 'Kar başladıktan sonra biri sauna evinde kalıp sobayı besledi.', 'Jemand blieb nach Schneebeginn im Badehaus und legte im Ofen nach.'),
    confirmText: L(
      'Tor was in the sea before 23:20. Twenty minutes later someone opened the stove and laid on wood.',
      'Tor 23:20’den önce denizdeydi. Yirmi dakika sonra biri sobanın kapağını açıp odun attı.',
      'Tor war vor 23:20 im Meer. Zwanzig Minuten später öffnete jemand den Ofen und legte Holz nach.',
    ),
  },
  {
    id: 'd-nb-henny', kind: 'fill',
    title: L('She never came back', 'Geri dönmedi', 'Sie kam nie zurück'),
    prompt: L(
      'The car left at {out}. He keyed open the ladder gate at {gate}. Through the pier gate after the late swim: {pier} The driver: {who}.',
      'Arabanın çıktığı saat: {out}. Merdiven kapısının şifreyle açıldığı saat: {gate}. Gece yüzüşünden sonra iskele kapısından giren: {pier} Sürücü: {who}.',
      'Das Auto fuhr um {out} hinaus. Er öffnete das Leitertor mit seinem Code um {gate}. Durch das Stegtor nach dem Spätschwimmen: {pier} Am Steuer: {who}.',
    ),
    blanks: [
      { id: 'out', type: 'time', label: L('out', 'çıkış', 'Ausfahrt'), accept: ['23:08'] },
      { id: 'gate', type: 'time', label: L('the ladder', 'merdiven', 'die Leiter'), accept: ['23:09'] },
      { id: 'pier', type: 'fact', label: L('the pier gate', 'iskele kapısı', 'das Stegtor'), accept: ['f-nb-pier-none'] },
      { id: 'who', type: 'person', label: L('driver', 'sürücü', 'am Steuer'), accept: ['henny'] },
    ],
    requires: { facts: ['f-nb-pier-none'] },
    effects: [{ type: 'unlock', target: 'analysis:a-nb-photos' }],
    conclusion: L('Henny drove away before Tor went in, and never came back onto the pier.', 'Henny, Tor denize girmeden önce gitti ve iskeleye bir daha dönmedi.', 'Henny fuhr weg, bevor Tor ins Wasser ging, und betrat den Steg nicht wieder.'),
    confirmText: L(
      'Her car was through the barrier a minute before he went down the ladder, and no code opened the pier gate again until morning. The digital lab can now be asked for the first officer’s photographs of the pier.',
      'Arabası, o merdivenden inmeden bir dakika önce bariyerden çıkmıştı; sabaha kadar da iskele kapısını hiçbir şifre açmadı. Artık dijital laboratuvardan ilk gelen polisin iskele fotoğrafları istenebilir.',
      'Ihr Auto war eine Minute vor seinem Abstieg durch die Schranke, und bis zum Morgen öffnete kein Code das Stegtor. Jetzt lassen sich bei der digitalen Forensik die Fotos anfordern, die der erste Beamte vom Steg gemacht hat.',
    ),
  },
  {
    id: 'd-nb-nobody', kind: 'fill',
    title: L('Clean snow', 'Temiz kar', 'Unberührter Schnee'),
    prompt: L(
      'The stove was fed again at {late}: {fed} The snow had stopped at {stop}. The pier when the first swimmer came: {pier} So whoever fed the stove {so}.',
      'Sobanın yeniden beslendiği saat: {late}. Kanıtı: {fed} Karın dindiği saat: {stop}. İlk yüzücü geldiğinde iskele: {pier} Yani sobayı besleyen: {so}.',
      'Um {late} wurde wieder nachgelegt: {fed} Der Schnee hatte um {stop} aufgehört. Der Steg, als der erste Badegast kam: {pier} Wer im Ofen nachlegte, {so}.',
    ),
    blanks: [
      { id: 'late', type: 'time', label: L('again', 'yeniden', 'erneut'), accept: ['01:50'] },
      { id: 'fed', type: 'fact', label: L('the stove', 'soba', 'der Ofen'), accept: ['f-nb-fed-again'] },
      { id: 'stop', type: 'time', label: L('the snow', 'kar', 'der Schnee'), accept: ['00:50'] },
      { id: 'pier', type: 'fact', label: L('the pier', 'iskele', 'der Steg'), accept: ['f-nb-one-line', 'f-nb-clean-pier'] },
      {
        id: 'so', type: 'choice', label: L('so', 'yani', 'also'),
        options: [
          { id: 'o-inside', text: L('was still inside when the first swimmer came', 'ilk yüzücü geldiğinde hâlâ içerideydi', 'war noch drinnen, als der erste Badegast kam') },
          { id: 'o-left', text: L('left before the snow stopped', 'kar dinmeden çıkıp gitti', 'ging, bevor der Schnee aufhörte') },
          { id: 'o-boat', text: L('left by boat from the ladder', 'merdivenden bir tekneyle gitti', 'fuhr mit einem Boot von der Leiter weg') },
          { id: 'o-swam', text: L('swam ashore in the dark', 'karanlıkta kıyıya yüzdü', 'schwamm im Dunkeln an Land') },
        ],
        accept: ['o-inside'],
      },
    ],
    requires: { deductions: ['d-nb-fire'] },
    notYet: L(
      'Not yet. You know the fire was kept; you need what the pier looked like before anyone walked on it.',
      'Henüz değil. Ateşin beslendiğini biliyorsun; iskelenin, üstünde kimse yürümeden önceki hâli hâlâ eksik.',
      'Noch nicht. Sie wissen, dass jemand das Feuer hielt; es fehlt, wie der Steg aussah, bevor jemand darüber ging.',
    ),
    conclusion: L('Whoever fed the stove never left the bathhouse before 06:38.', 'Sobayı besleyen, 06:38’den önce sauna evinden hiç çıkmadı.', 'Wer im Ofen nachlegte, verließ das Badehaus vor 06:38 nicht.'),
    confirmText: L(
      'Someone laid wood on the stove at ten to two, an hour after the last flake fell, and walked nowhere: at twenty to seven the pier was clean. They were still inside.',
      'Biri son kar tanesi düştükten bir saat sonra, ikiye on kala sobaya odun attı ve hiçbir yere yürümedi: yediye yirmi kala iskele tertemizdi. Hâlâ içerideydi.',
      'Jemand legte um zehn vor zwei Holz nach, eine Stunde nach der letzten Flocke, und ging nirgendwohin: Um zwanzig vor sieben war der Steg unberührt. Wer es war, war noch drinnen.',
    ),
  },
  {
    id: 'd-nb-morning', kind: 'fill',
    title: L('The morning sauna', 'Sabah saunası', 'Die Morgensauna'),
    prompt: L(
      'Who said they came at a quarter past six to light the stove: {who}. Through the pier gate before 06:38: {pier} The sauna when the first swimmer looked in: {hot} So that person had been {where}.',
      'Sobayı yakmaya altıyı çeyrek geçe geldiğini söyleyen: {who}. 06:38’den önce iskele kapısından giren: {pier} İlk yüzücü içeri baktığında sauna: {hot} Yani o kişinin bulunduğu yer: {where}.',
      'Wer sagt, um Viertel nach sechs zum Anheizen gekommen zu sein: {who}. Durch das Stegtor vor 06:38: {pier} Die Sauna, als der erste Badegast hineinsah: {hot} Diese Person war also {where}.',
    ),
    blanks: [
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['viggo'] },
      { id: 'pier', type: 'fact', label: L('the pier gate', 'iskele kapısı', 'das Stegtor'), accept: ['f-nb-pier-none'] },
      { id: 'hot', type: 'fact', label: L('the sauna', 'sauna', 'die Sauna'), accept: ['f-nb-sauna-80'] },
      {
        id: 'where', type: 'choice', label: L('where', 'nerede', 'wo'),
        options: [
          { id: 'o-night', text: L('in the bathhouse all night', 'bütün gece sauna evinde', 'die ganze Nacht im Badehaus') },
          { id: 'o-early', text: L('on the pier since before six', 'altıdan önce iskeleye gelmiş', 'schon vor sechs auf dem Steg') },
          { id: 'o-boat', text: L('brought out by boat', 'tekneyle getirilmiş', 'mit einem Boot hingebracht worden') },
          { id: 'o-home', text: L('at home until the call', 'telefon gelene kadar evde', 'bis zum Anruf zu Hause') },
        ],
        accept: ['o-night'],
      },
    ],
    requires: { deductions: ['d-nb-nobody'] },
    notYet: L(
      'Not yet. You know someone never left; you need the gate that every arrival has to pass.',
      'Henüz değil. Birinin hiç çıkmadığını biliyorsun; gelen herkesin geçmek zorunda olduğu kapı hâlâ eksik.',
      'Noch nicht. Sie wissen, dass jemand nie ging; es fehlt das Tor, durch das jeder kommen muss.',
    ),
    effects: [{ type: 'grant', evidence: ['ev-nb-warrant'] }],
    conclusion: L('Viggo never arrived that morning: he had been in the bathhouse all night.', 'Viggo o sabah hiç gelmedi: bütün gece sauna evindeydi.', 'Viggo kam an jenem Morgen nie an: Er war die ganze Nacht im Badehaus.'),
    confirmText: L(
      'Nobody keyed in at a quarter past six, and a cold stove does not reach eighty in half an hour. The sauna master never came along the pier; he had never left it. The duty judge signs a warrant for his van.',
      'Altıyı çeyrek geçe kimse şifre girmedi; soğuk bir soba da yarım saatte seksen dereceye çıkmaz. Sauna sorumlusu iskeleden hiç gelmedi; oradan hiç ayrılmamıştı. Nöbetçi hâkim minibüsü için arama kararını imzalıyor.',
      'Um Viertel nach sechs gab niemand einen Code ein, und ein kalter Ofen schafft keine achtzig Grad in einer halben Stunde. Der Saunameister kam nie über den Steg; er hatte ihn nie verlassen. Der Bereitschaftsrichter unterschreibt einen Durchsuchungsbeschluss für seinen Transporter.',
    ),
  },
  {
    id: 'd-nb-why', kind: 'fill',
    title: L('Sunday', 'Pazar', 'Sonntag'),
    prompt: L(
      'On the ladder the night the boy drowned: {duty} What Tor meant to do on Sunday: {sunday} What the one on duty has built since: {since} That person: {who}.',
      'Çocuğun boğulduğu gece merdivende olan: {duty} Tor’un pazar günü yapmak istediği: {sunday} Nöbetteki kişinin o günden beri kurduğu: {since} O kişi: {who}.',
      'An der Leiter in der Nacht, in der der Junge ertrank: {duty} Was Tor am Sonntag vorhatte: {sunday} Was die Person vom Leiterdienst seitdem aufgebaut hat: {since} Diese Person: {who}.',
    ),
    blanks: [
      { id: 'duty', type: 'fact', label: L('2009', '2009', '2009'), accept: ['f-nb-rota-2009', 'f-nb-viggo-duty', 'f-nb-letter-truth'] },
      { id: 'sunday', type: 'fact', label: L('Sunday', 'pazar', 'Sonntag'), accept: ['f-nb-tell-h', 'f-nb-sunday-promise', 'f-nb-letter-truth'] },
      { id: 'since', type: 'fact', label: L('since', 'o günden beri', 'seitdem'), accept: ['f-nb-viggo-school', 'f-nb-sober'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['viggo'] },
    ],
    requires: { facts: ['f-nb-rota-2009'] },
    notYet: L(
      'Not yet. A rota names a man on a ladder; you need what Sunday would have taken from that man.',
      'Henüz değil. Bir çizelge merdivendeki adamın adını veriyor; pazarın o adamdan neyi alacağını bilmen gerek.',
      'Noch nicht. Ein Dienstplan nennt einen Mann an einer Leiter; es fehlt, was der Sonntag diesem Mann genommen hätte.',
    ),
    conclusion: L('Viggo was on the ladder in 2009, and on Sunday Tor would have said so.', 'Viggo 2009’da merdivendeydi; pazar günü Tor bunu söyleyecekti.', 'Viggo stand 2009 an der Leiter, und am Sonntag hätte Tor es gesagt.'),
    confirmText: L(
      'Not revenge and not a grudge: a sober man, a children’s course in the boy’s name, and on Sunday the mother would have learned whose ten minutes they were.',
      'Ne intikam ne kin: ayık bir adam, çocuğun adını taşıyan bir kurs ve pazar günü annenin o on dakikanın kime ait olduğunu öğrenecek olması.',
      'Keine Rache, kein Groll: ein nüchterner Mann, ein Kinderkurs im Namen des Jungen, und am Sonntag hätte die Mutter erfahren, wessen zehn Minuten es waren.',
    ),
  },
  {
    id: 'd-nb-marit', kind: 'fill',
    title: L('The night swimmer', 'Gece yüzücüsü', 'Nachts im Wasser'),
    prompt: L(
      'A swimmer went in at the slipway at {in}: {camera} Where that swimmer’s watch was when the ladder gate opened: {watch} The swimmer: {who}.',
      'Kızaktan bir yüzücünün denize girdiği saat: {in}. Kanıtı: {camera} Merdiven kapısı açıldığında yüzücünün saatinin bulunduğu yer: {watch} Yüzücü: {who}.',
      'Um {in} ging jemand an der Slipanlage ins Wasser: {camera} Wo die Uhr dieser Person war, als das Leitertor aufging: {watch} Die Person im Wasser: {who}.',
    ),
    blanks: [
      { id: 'in', type: 'time', label: L('in', 'giriş', 'ins Wasser'), accept: ['23:38'] },
      { id: 'camera', type: 'fact', label: L('the camera', 'kamera', 'die Kamera'), accept: ['f-nb-slipway-swimmer'] },
      { id: 'watch', type: 'fact', label: L('the watch', 'saat', 'die Uhr'), accept: ['f-nb-watch-home'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['marit'] },
    ],
    requires: { facts: ['f-nb-watch-home'] },
    conclusion: L('Marit was at home until 23:31, then swimming at the slipway.', 'Marit 23:31’e kadar evdeydi, sonra kızakta yüzüyordu.', 'Marit war bis 23:31 zu Hause, danach schwamm sie an der Slipanlage.'),
    confirmText: L(
      'She broke the ban and swam alone in the snow, three hundred metres from the pier, but when the ladder gate opened her watch was at rest on Strandvei.',
      'Yasağı çiğneyip karda, iskeleden üç yüz metre ötede tek başına yüzdü; ama merdiven kapısı açıldığında saati Strandvei’de, hareketsizdi.',
      'Sie brach das Verbot und schwamm allein im Schnee, dreihundert Meter vom Steg, doch als das Leitertor aufging, lag ihre Uhr still im Strandvei.',
    ),
  },
  {
    id: 'd-nb-night', kind: 'timeline',
    title: L('Thursday night at Nordbad', 'Nordbad’da perşembe gecesi', 'Donnerstagnacht im Nordbad'),
    prompt: L('Put Thursday night in order. One card never happened: set it aside.', 'Perşembe gecesini sıraya koy. Kartlardan biri hiç yaşanmadı: onu kenara ayır.', 'Bringen Sie die Donnerstagnacht in die richtige Reihenfolge. Eine Karte ist nie geschehen: Legen Sie sie beiseite.'),
    cards: [
      { id: 'k1', text: L('The boy’s mother signs out of the members’ book', 'Çocuğun annesi üye defterine çıkışını yazıyor', 'Die Mutter des Jungen trägt sich im Mitgliederbuch aus') },
      { id: 'k2', text: L('The sauna master signs out: “stove banked”', 'Sauna sorumlusu çıkışını yazıyor: “soba küllendi”', 'Der Saunameister trägt sich aus: „Glut abgedeckt“') },
      { id: 'k3', text: L('A car leaves the harbour car park', 'Bir araba liman otoparkından çıkıyor', 'Ein Auto verlässt den Hafenparkplatz') },
      { id: 'k4', text: L('Tor opens the ladder gate', 'Tor merdiven kapısını açıyor', 'Tor öffnet das Leitertor') },
      { id: 'k5', text: L('The snow begins', 'Kar başlıyor', 'Es beginnt zu schneien') },
      { id: 'k6', text: L('The sauna starts to warm again', 'Sauna yeniden ısınmaya başlıyor', 'Die Sauna wird wieder wärmer') },
      { id: 'k7', text: L('The snow stops', 'Kar diniyor', 'Es hört auf zu schneien') },
      { id: 'k8', text: L('The first swimmer keys in at the pier gate', 'İlk yüzücü iskele kapısına şifresini giriyor', 'Der erste Badegast gibt am Stegtor den Code ein') },
      { id: 'k9', text: L('Someone walks back along the pier to the shore', 'Biri iskele boyunca karaya yürüyor', 'Jemand geht über den Steg zurück an Land') },
    ],
    order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'],
    outlier: 'k9',
    requires: {
      facts: ['f-nb-henny-signout', 'f-nb-viggo-signout', 'f-nb-car-2308', 'f-nb-gate-2309', 'f-nb-snow-start', 'f-nb-stove-fed', 'f-nb-snow-stop', 'f-nb-ilse-0638'],
    },
    conclusion: L('Someone was in the bathhouse from before the snow until the morning.', 'Biri kar başlamadan önceden sabaha kadar sauna evindeydi.', 'Jemand war von vor dem Schnee bis zum Morgen im Badehaus.'),
    confirmText: L(
      'Between the car leaving and the first swimmer arriving, nobody walked that pier in either direction; the last steps on the deck were Tor’s, down the ladder. Whoever kept the stove warm came before the snow and never walked out.',
      'Arabanın çıkışıyla ilk yüzücünün gelişi arasında o iskelede kimse ne gitti ne geldi; güvertedeki son adımlar Tor’undu, merdivenden aşağı. Sobayı sıcak tutan kişi kardan önce gelmiş ve bir daha hiç dışarı yürümemişti.',
      'Zwischen der Ausfahrt des Autos und der Ankunft des ersten Badegasts ging niemand über diesen Steg, in keine Richtung; die letzten Schritte auf dem Deck waren Tors, die Leiter hinab. Wer den Ofen warm hielt, kam vor dem Schnee und ging nie wieder hinaus.',
    ),
  },

  // ── side question: optional, a second road to "he never left"
  {
    id: 'd-nb-van', kind: 'fill',
    title: L('Snow on the van', 'Minibüsteki kar', 'Schnee auf dem Transporter'),
    prompt: L(
      'The van behind the bathhouse at 06:59: {van} The snow had begun at {snow}. Whose van: {who}.',
      '06:59’da sauna evinin arkasındaki minibüs: {van} Karın başladığı saat: {snow}. Minibüsün sahibi: {who}.',
      'Der Transporter hinter dem Badehaus um 06:59: {van} Der Schnee hatte um {snow} eingesetzt. Wem der Transporter gehört: {who}.',
    ),
    blanks: [
      { id: 'van', type: 'fact', label: L('the van', 'minibüs', 'der Transporter'), accept: ['f-nb-van-snow'] },
      { id: 'snow', type: 'time', label: L('the snow', 'kar', 'der Schnee'), accept: ['23:20'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin', 'wessen'), accept: ['viggo'] },
    ],
    requires: { facts: ['f-nb-van-snow'] },
    conclusion: L('Viggo’s van had stood behind the bathhouse since before the snow.', 'Viggo’nun minibüsü kardan önceden beri sauna evinin arkasında duruyordu.', 'Viggos Transporter stand schon vor dem Schnee hinter dem Badehaus.'),
    confirmText: L(
      'Four centimetres on the roof and none of it disturbed: the van was parked before 23:20 and had not moved when the police came.',
      'Tavanda dört santim kar ve hiçbiri bozulmamış: minibüs 23:20’den önce park edilmiş ve polis geldiğinde hâlâ yerinden kıpırdamamıştı.',
      'Vier Zentimeter auf dem Dach, nirgends gestört: Der Transporter wurde vor 23:20 abgestellt und hatte sich nicht bewegt, als die Polizei kam.',
    ),
  },
];
