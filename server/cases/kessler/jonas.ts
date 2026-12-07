// SERVER-ONLY. Kessler Workshop — Jonas Feld. Voice: slow, plain, long pauses, craftsman's images.
// TR: short plain sentences, "Thomas" by name, wood/grain/glue images, ellipses for pauses.
// DE: langsam, schlicht, „Thomas“ beim Namen; Holz-Bilder. Eigene Wörter: Maserung, Leim, Fuge. The Anchor in der Rede: „im Anchor“.
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const jonas: SuspectDef = {
  id: 'jonas',
  name: 'Jonas Feld',
  age: 47,
  occupation: L('Senior luthier, Kessler Strings', 'Kıdemli usta, Kessler Strings', 'Geigenbaumeister, Kessler Strings'),
  relationship: L('Employee for nineteen years; found the body', 'On dokuz yıllık çalışan; cesedi o buldu', 'Seit neunzehn Jahren angestellt; hat die Leiche gefunden'),
  initials: 'JF',
  portraitTone: '#3f4a3f',
  background: 'Trained in Mittenwald. Joined Kessler Strings at 28. Divorced, lives alone above a bakery in the old town. Makes the workshop’s new instruments; Thomas signs and sells them.',
  personality: 'Quiet, meticulous, loyal, conflict-averse. Proud of his craft and ashamed of how it was used. Honest once he sees he isn’t the target.',
  speakingStyle: 'Slow, plain sentences. Long pauses. Craftsman’s metaphors — wood, grain, glue. Says "Thomas", never "Mr Kessler".',
  vulnerabilities: 'Guilt over the copy. Fear that his brand inside it makes him look like the forger.',
  publicProfile: L(
    'Senior luthier, nineteen years at Kessler Strings. Discovered the body at 07:52 on 14 March.',
    'Kıdemli keman ustası, on dokuz yıldır Kessler Strings’te. Cesedi 14 Mart sabahı 07:52’de buldu.',
    'Geigenbaumeister, seit neunzehn Jahren bei Kessler Strings. Fand die Leiche am 14. März um 07:52 Uhr.',
  ),
  claimedAlibi: L(
    'Left work at 18:10; home, then The Anchor on Kanalgade from about 22:30 until closing.',
    'İşten 18:10’da çıkmış; önce eve, 22:30 sularından kapanışa kadar da Kanalgade’deki The Anchor’a.',
    'Um 18:10 Uhr Feierabend; zu Hause, dann ab etwa 22:30 Uhr bis zur Sperrstunde in der Kneipe The Anchor am Kanalgade.',
  ),
  actualWhereabouts: 'Exactly as claimed. Took Thomas’s 22:43 call outside The Anchor. Paid by card at 23:12. Left at closing, 00:30.',
  motive: 'None real. Could be framed through the copy he made.',
  secrets: ['Made the copy of the Guadagnini for Clara for €8,000 cash', 'Spoke to Thomas at 22:43 and told him Clara commissioned the copy'],
  knows: ['The copy exists and who commissioned it', 'The lignum vitae mallet is the heaviest on the wall', 'Naphtha is kept under the sink', 'Leo has been suspected of theft'],
  doesNotKnow: ['That Clara sold the original', 'That Clara went to the workshop'],
  baseline: { trust: 45, stress: 40 },
  shutdownStress: 85,
  opening: L('I found him. I keep… Sorry. Ask what you need.', 'Onu ben buldum. Gözümün önünden… Kusura bakmayın. Ne soracaksanız sorun.', 'Ich habe ihn gefunden. Ich sehe immer noch … Entschuldigung. Fragen Sie, was Sie brauchen.'),
  deflections: [
    L('I don’t know how to answer that.', 'Buna nasıl cevap vereceğimi bilmiyorum.', 'Ich weiß nicht, was ich darauf sagen soll.'),
    L('I make violins. I don’t know much else.', 'Ben keman yaparım. Başka pek bir şeyden anlamam.', 'Ich baue Geigen. Von viel anderem verstehe ich nichts.'),
    L('Could you ask that a different way?', 'Bunu başka türlü sorabilir misiniz?', 'Können Sie das anders fragen?'),
  ],
  dismissals: [
    L('I don’t know what that is supposed to tell me.', 'Bu bana bir şey anlatmıyor.', 'Ich weiß nicht, was mir das sagen soll.'),
    L('I know glue and spruce. Not that.', 'Ben tutkaldan, ladinden anlarım. Ondan değil.', 'Ich kenne Leim und Fichte. Das nicht.'),
    L('(He looks at it a long time, then shakes his head.) No.', '(Uzun uzun bakar, sonra başını iki yana sallar.) Yok.', '(Er sieht es lange an, dann schüttelt er den Kopf.) Nein.'),
    L('(He turns it over the way he would a piece of maple.) There’s nothing in it.', '(Bir akçaağaç parçasını çevirir gibi evirip çevirir.) Bunda bir şey yok.', '(Er dreht es um, wie er ein Stück Ahorn drehen würde.) Da ist nichts drin.'),
    L('You can show me that all day. It won’t make me remember something that didn’t happen.', 'Bunu bütün gün gösterebilirsiniz. Olmamış bir şeyi bana hatırlatmaz.', 'Das können Sie mir den ganzen Tag zeigen. Davon erinnere ich mich nicht an etwas, das nicht passiert ist.'),
    L('Wrong wood, Detective.', 'O tahtadan o keman çıkmaz, Komiser.', 'Aus dem Holz wird keine Geige.'),
  ],
  resists: [
    L('(His thumb rubs the old burn on his palm.) That’s not all of it. You know that’s not all of it.', '(Başparmağıyla avucundaki eski yanığı ovar.) Hepsi bu değil. Bunu siz de biliyorsunuz.', '(Sein Daumen reibt über die alte Brandnarbe in der Handfläche.) Das ist nicht alles. Sie wissen, dass das nicht alles ist.'),
    L('A joint holds or it doesn’t. That one doesn’t. Not yet.', 'Geçme ya tutar ya tutmaz. Bu daha tutmuyor.', 'Eine Fuge hält, oder sie hält nicht. Die hier hält nicht. Noch nicht.'),
    L('I’m not saying more on half a story.', 'Yarım bir hikâyeye bakıp daha fazlasını söylemem.', 'Auf eine halbe Geschichte hin sage ich nicht mehr.'),
  ],
  pushback: [
    L('I’ve told you what I can. Shouting won’t change it.', 'Söyleyebileceğimi söyledim. Bağırmak bir şeyi değiştirmez.', 'Ich habe gesagt, was ich sagen kann. Schreien ändert daran nichts.'),
    L('I found him. Do you understand? I found him.', 'Onu ben buldum. Anlıyor musunuz? Ben buldum.', 'Ich habe ihn gefunden. Verstehen Sie? Ich habe ihn gefunden.'),
  ],
  shutdownLines: [
    L('I can’t. Not right now.', 'Yapamıyorum. Şimdi olmaz.', 'Ich kann nicht. Nicht jetzt.'),
    L('Give me a moment.', 'Bir dakika verin.', 'Geben Sie mir einen Moment.'),
  ],
  guarded: [
    { term: 'clara commissioned', unlockedBy: { topic: 't-copy', tier: 1 } },
    { term: 'eight thousand', unlockedBy: { topic: 't-copy', tier: 1 } },
    { term: 'spoke to him', unlockedBy: { topic: 't-call', tier: 1 } },
    { term: 'sekiz bin', unlockedBy: { topic: 't-copy', tier: 1 } },
  ],
  topics: [
    {
      id: 't-discovery', label: L('Finding the body', 'Cesedin bulunması', 'Der Leichenfund'),
      keywords: [['found', 'find', 'discover', 'morning', 'body', 'arrive', 'came in', 'scene', '07:', 'ambulance', 'first', 'buldu', 'bulduğ', 'sabah', 'ceset', 'cesed', 'ambulans', 'gefunden', 'entdeckt', 'morgen', 'leiche', 'toten', 'angekommen', 'krankenwagen', 'notarzt', 'zuerst']],
      evidence: ['ev-body', 'ev-ladder'],
      description: 'How and when Jonas found Thomas on the morning of 14 March.',
      tiers: [
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-jonas-discovery'],
          line: L(
            'A few minutes before eight. I came in the back like always. The lights were on, which was wrong — Thomas never left them on. He was on the floor by the bench, the ladder on its side next to him. I knew before I touched him. I rang for the ambulance at six minutes to eight.',
            'Sekize birkaç dakika vardı. Her zamanki gibi arkadan girdim. Atölyenin ışıkları yanıyordu, o yanlıştı — Thomas ışıkları asla açık bırakmazdı. Tezgâhın dibinde yerde yatıyordu, merdiven yanında devrilmişti. Dokunmadan anladım. Ambulansı sekize altı kala aradım.',
            'Ein paar Minuten vor acht. Ich bin hinten rein, wie immer. Das Licht brannte, das war falsch – Thomas hat nie das Licht angelassen. Er lag bei der Werkbank am Boden, die Leiter umgekippt neben ihm. Ich wusste es, bevor ich ihn anfasste. Um sechs Minuten vor acht habe ich den Krankenwagen gerufen.',
          ),
          facts: ['Arrived just before 08:00 by the back door', 'Workshop lights were on, which was unusual', 'Found Thomas by the bench with the ladder on its side', 'Called the ambulance at 07:54'],
        },
      ],
    },
    {
      id: 't-call', label: L('The 22:43 phone call', '22:43’teki telefon', 'Der Anruf um 22:43'),
      keywords: [
        ['call', 'called', 'phone', 'rang', 'spoke', 'speak', 'talk', 'missed', 'aradı', 'arama', 'telefon', 'konuştu', 'cevapsız', 'anruf', 'angerufen', 'telefoniert', 'das telefon', 'am telefon', 'gesprochen', 'geredet', 'verpasst'],
        ['22:43', '10:43', 'night', 'evening', 'thomas', 'last', 'gece', 'akşam', 'son', 'nacht', 'abend', 'letzte'],
      ],
      evidence: ['ev-calllog', 'ev-phone'],
      description: 'Whether Jonas spoke to Thomas at 22:43 and what was said.',
      tiers: [
        {
          stance: 'lie', emotion: 'anxious', statements: ['s-jonas-nocall'],
          line: L(
            'I told the police. There was a missed call. I was in the pub, I didn’t hear it.',
            'Polise söyledim. Cevapsız bir arama vardı. Birahanedeydim, duymadım.',
            'Ich habe es der Polizei gesagt. Da war ein verpasster Anruf. Ich war in der Kneipe, ich habe ihn nicht gehört.',
          ),
          variants: [L('A missed call. That’s all it was.', 'Cevapsız bir arama. O kadar.', 'Ein verpasster Anruf. Mehr war das nicht.')],
          facts: ['Claims the 22:43 call was missed because he was in a pub'],
        },
        {
          stance: 'truth', emotion: 'resigned', requires: { presented: ['ev-calllog'] }, statements: ['s-jonas-call'], stress: -10, trust: 15,
          line: L(
            '(He rubs the old burn on his palm for a long time.) … Three minutes. Yes. I went outside to hear him. He asked if I’d made a copy of the Guadagnini, and who for. I told him — Clara. A long silence. Then "thank you, Jonas", and he hung up.',
            '(Uzun süre avucundaki eski yanığı ovar.) … Üç dakika. Evet. Duyabilmek için dışarı çıktım. Guadagnini’nin kopyasını ben mi yaptım, kimin için yaptım, onu sordu. Söyledim — Clara. Uzun bir sessizlik. Sonra “sağ ol Jonas” dedi, kapattı.',
            '(Er reibt lange über die alte Brandnarbe in der Handfläche.) … Drei Minuten. Ja. Ich bin rausgegangen, um ihn zu verstehen. Er fragte, ob ich eine Kopie der Guadagnini gemacht habe, und für wen. Ich habe es ihm gesagt – Clara. Lange Stille. Dann „Danke, Jonas“, und er legte auf.',
          ),
          facts: ['Admits he spoke to Thomas for three minutes at 22:43', 'Thomas asked whether he had made a copy of the Guadagnini', 'Jonas told him Clara commissioned it', 'Thomas thanked him and hung up'],
        },
      ],
    },
    {
      id: 't-copy', label: L('The copy of the Guadagnini', 'Guadagnini’nin kopyası', 'Die Kopie der Guadagnini'),
      keywords: [['copy', 'replica', 'fake', 'forgery', 'study', 'guadagnini', 'violin', 'brand', 'jf', 'commission', 'made', 'kopya', 'sahte', 'keman', 'damga', 'ısmarla', 'yaptın', 'yaptınız', 'kopie', 'nachbau', 'fälschung', 'geige', 'brandzeichen', 'stempel', 'auftrag', 'gebaut', 'gemacht']],
      evidence: ['ev-copyreport', 'ev-note', 'ev-violin', 'ev-workbook'],
      description: 'Whether Jonas made a copy of the Guadagnini, for whom and when.',
      tiers: [
        {
          stance: 'evasive', emotion: 'guarded',
          line: L(
            'I’ve made study copies of a lot of instruments. It’s how you learn to see. A copy isn’t a crime.',
            'Bir sürü çalgının çalışma kopyasını yaptım. Görmeyi böyle öğrenirsin. Kopya yapmak suç değil.',
            'Ich habe von vielen Instrumenten Studienkopien gemacht. So lernt man sehen. Eine Kopie ist kein Verbrechen.',
          ),
          facts: ['Says he has made many study copies', 'Says a copy is not a crime'],
        },
        {
          stance: 'truth', emotion: 'resigned', requires: { presentedAny: ['ev-copyreport', 'ev-note', 'ev-calllog'] }, statements: ['s-jonas-copy'], revealsEvidence: ['ev-workbook'], stress: -5, trust: 10,
          line: L(
            '(He breathes out, like a man setting down a heavy case.) Last summer Clara asked me for a copy of the Guadagnini. For an insurance exhibition, she said. Eight thousand, cash, delivered the twelfth of July, my brand in the lower block as always. I didn’t ask more. I should have. It’s in my workbook — take it.',
            '(Ağır bir kutuyu yere bırakan biri gibi nefes verir.) Geçen yaz Clara benden Guadagnini’nin bir kopyasını istedi. Bir sigorta sergisi için, dedi. Sekiz bin, nakit; on iki Temmuz’da teslim ettim, damgam her zamanki gibi alt takozda. Başka bir şey sormadım. Sormalıydım. İş defterimde yazıyor — alın.',
            '(Er atmet aus wie einer, der einen schweren Kasten absetzt.) Letzten Sommer wollte Clara eine Kopie der Guadagnini. Für eine Versicherungsausstellung, sagte sie. Achttausend, bar, geliefert am zwölften Juli, mein Brandzeichen wie immer im Unterklotz. Ich habe nicht weiter gefragt. Hätte ich sollen. Es steht in meinem Werkbuch – nehmen Sie es.',
          ),
          facts: ['Clara commissioned the copy last summer, saying it was for an insurance exhibition', 'Paid 8,000 euros in cash', 'Delivered 12 July', 'His JF brand is inside the lower block', 'Offers his workbook'],
        },
      ],
    },
    {
      id: 't-evening', label: L('His whereabouts that evening', 'O akşam neredeydi', 'Wo er an dem Abend war'),
      keywords: [['where', 'whereabouts', 'alibi', 'home', 'pub', 'anchor', 'bar', 'drink', 'doing', 'evening', 'night', 'left', 'leave', 'nerede', 'akşam', 'birahane', 'meyhane', 'içki', 'evdeydi', 'wo waren', 'aufenthalt', 'zuhause', 'zu hause', 'kneipe', 'getrunken', 'trinken', 'abend', 'nacht', 'gegangen']],
      evidence: ['ev-anchor', 'ev-accesslog'],
      description: 'Where Jonas was on the evening of 13 March.',
      tiers: [
        {
          stance: 'truth', emotion: 'calm', statements: ['s-jonas-anchor'], revealsEvidence: ['ev-anchor-claim'],
          line: L(
            'I left at ten past six. Went home, ate, sat with the radio. About half ten I walked to The Anchor on Kanalgade. I stayed until they closed — half twelve. Ruben was behind the bar; he’ll tell you.',
            'Altıyı on geçe çıktım. Eve gittim, yemek yedim, radyonun başında oturdum. On buçuk gibi yürüyerek Kanalgade’deki The Anchor’a gittim. Kapanışa kadar kaldım — yarımda kapatırlar. Barda Ruben vardı; o söyler size.',
            'Ich bin um zehn nach sechs gegangen. Nach Hause, gegessen, beim Radio gesessen. Gegen halb elf bin ich rüber, The Anchor, am Kanalgade. Geblieben bis zur Sperrstunde – halb eins. Ruben stand hinterm Tresen; der sagt es Ihnen.',
          ),
          facts: ['Left work 18:10, went home', 'At The Anchor on Kanalgade from about 22:30 until closing at 00:30', 'The bartender Ruben can confirm'],
        },
      ],
    },
    {
      // wave 10: the 23:27 entry on his spare fob
      id: 't-spare', label: L('His spare fob', 'Yedek kartı', 'Sein Ersatzchip'),
      keywords: [['spare', 'fob', 'key', 'card', '23:27', 'key box', 'yedek', 'kart', 'anahtar', 'dolap', 'ersatz', 'schlüsselchip', 'transponder', 'schlüssel', 'die karte', 'der karte', 'diese karte', 'postkarte', 'karten', 'schlüsselkasten', 'hintertür']],
      evidence: ['ev-accesslog'],
      description: 'The spare fob registered to Jonas that opened the back door at 23:27.',
      tiers: [
        {
          stance: 'truth', emotion: 'anxious',
          line: L(
            'My spare hangs in the key box in the office. I haven’t touched it in years. Thomas made all of us leave one there. Nineteen years, I never once needed it. I was at The Anchor.',
            'Yedek kartım ofisteki anahtar dolabında asılı. Yıllardır elimi sürmedim. Thomas hepimize orada bir tane bıraktırdı. On dokuz yılda bir kez bile lazım olmadı. Ben The Anchor’daydım.',
            'Mein Ersatzchip hängt im Schlüsselkasten im Büro. Den habe ich seit Jahren nicht angefasst. Thomas wollte, dass jeder von uns einen dort lässt. Neunzehn Jahre, nicht ein einziges Mal gebraucht. Ich war im Anchor.',
          ),
          facts: ['His spare fob hangs in the office key box', 'Says he has not touched it in years', 'Says he was at The Anchor'],
        },
      ],
    },
    {
      id: 't-clara', label: L('Clara', 'Clara', 'Clara'),
      keywords: [['clara', 'daughter', 'manager', 'kızı', 'müdür', 'tochter', 'geschäftsführerin', 'chefin']],
      description: 'Jonas’s view of Clara.',
      tiers: [
        {
          stance: 'evasive', emotion: 'guarded',
          line: L(
            'Clara runs the business side. She’s very capable. More capable than Thomas gave her credit for.',
            'İşin hesap kitap tarafı Clara’da. Çok becerikli. Thomas’ın ona tanıdığından daha becerikli.',
            'Clara macht die kaufmännische Seite. Sie ist sehr fähig. Fähiger, als Thomas ihr zugetraut hat.',
          ),
          facts: ['Calls Clara capable and underappreciated'],
        },
        {
          stance: 'truth', emotion: 'anxious', requires: { presentedAny: ['ev-geneva', 'ev-cctv', 'ev-accesslog'] },
          line: L(
            'She was under pressure. More than she let Thomas see. The bank rang her, not him. I think she was frightened of him finding out how bad it was. … I don’t want to think the rest.',
            'Baskı altındaydı. Thomas’a gösterdiğinden çok daha fazla. Banka onu arardı, Thomas’ı değil. Bence durumun ne kadar kötü olduğunu Thomas’ın öğrenmesinden korkuyordu. … Gerisini düşünmek istemiyorum.',
            'Sie stand unter Druck. Mehr, als sie Thomas sehen ließ. Die Bank rief sie an, nicht ihn. Ich glaube, sie hatte Angst, dass Thomas merkt, wie schlimm es war. … Den Rest will ich nicht denken.',
          ),
          facts: ['Says Clara was under heavy financial pressure she hid from Thomas', 'Says the bank called her, not Thomas'],
        },
      ],
    },
    {
      id: 't-others', label: L('Miriam and Leo', 'Miriam ve Leo', 'Miriam und Leo'),
      keywords: [['miriam', 'achterberg', 'owner', 'collector', 'leo', 'apprentice', 'bow', 'stealing', 'missing', 'who', 'else', 'koleksiyon', 'çırak', 'yay', 'kayıp', 'hırsız', 'başka', 'besitzerin', 'sammlerin', 'lehrling', 'bogen', 'gestohlen', 'diebstahl', 'vermisst', 'fehlt', 'wer sonst']],
      description: 'Jonas’s view of Miriam Achterberg and Leo Brandt.',
      tiers: [
        {
          stance: 'truth', emotion: 'calm',
          line: L(
            'Mrs Achterberg rang every week about the sale. Thomas said she had another buyer and wanted it back. Leo… he’s a good pair of hands, but things have gone missing. Small tools, then the Sartory bow. I told Thomas I thought it was Leo.',
            'Achterberg Hanım satış için her hafta arardı. Thomas, kadının başka bir alıcı bulduğunu, kemanı geri istediğini söylemişti. Leo… eli yatkın çocuk ama bir şeyler kayboluyordu. Önce küçük aletler, sonra Sartory yay. Thomas’a Leo olduğunu düşündüğümü söyledim.',
            'Frau Achterberg rief jede Woche wegen des Verkaufs an. Thomas sagte, sie hat einen anderen Käufer und will die Geige zurück. Leo … er hat gute Hände, aber es sind Sachen verschwunden. Kleines Werkzeug, dann der Sartory-Bogen. Ich habe Thomas gesagt, ich glaube, es war Leo.',
          ),
          facts: ['Miriam pressed weekly about the sale and had another buyer', 'Things have gone missing, including the Sartory bow', 'He told Thomas he suspected Leo'],
        },
      ],
    },
    {
      id: 't-tools', label: L('The mallet and the tool wall', 'Tokmak ve alet duvarı', 'Der Hammer und die Werkzeugwand'),
      keywords: [['mallet', 'hammer', 'tool', 'wall', 'lignum', 'heavy', 'weapon', 'naphtha', 'clean', 'rag', 'sink', 'tokmak', 'çekiç', 'alet', 'duvar', 'ağır', 'neft', 'bez', 'lavabo', 'klüpfel', 'werkzeug', 'lochwand', 'pockholz', 'schwer', 'waffe', 'waschbenzin', 'reinigungsbenzin', 'putzen', 'gereinigt', 'lappen', 'spüle', 'waschbecken']],
      evidence: ['ev-mallet', 'ev-serology', 'ev-rag'],
      description: 'The mallets on the tool wall and the cleaning station.',
      tiers: [
        {
          stance: 'truth', emotion: 'calm',
          line: L(
            'There are six mallets on that wall. The lignum vitae one is the heaviest — over a kilo, a face about four centimetres across. Thomas used it for setting pegs. Nobody else liked it.',
            'O duvarda altı tokmak var. Gayak ağacından olanı en ağırı — bir kilodan fazla, yüzü dört santim kadar. Thomas burgu takarken kullanırdı. Başka kimse sevmezdi onu.',
            'An der Wand hängen sechs Hämmer. Der aus Pockholz ist der schwerste – über ein Kilo, die Bahn etwa vier Zentimeter breit. Thomas hat damit Wirbel gesetzt. Sonst mochte ihn keiner.',
          ),
          facts: ['Six mallets on the wall', 'The lignum vitae mallet is the heaviest, over a kilo, face about 4 cm', 'Only Thomas used it'],
        },
        {
          stance: 'truth', emotion: 'distressed', requires: { presentedAny: ['ev-serology', 'ev-rag'] },
          line: L(
            'Somebody cleaned it with naphtha. We keep a can under the sink with the rags. Anyone who works here knows where it is. Anyone.',
            'Biri onu neftle silmiş. Lavabonun altında bir bidon dururdu, bezlerle birlikte. Burada çalışan herkes yerini bilir. Herkes.',
            'Jemand hat ihn mit Waschbenzin abgewischt. Unter dem Spülbecken steht ein Kanister, bei den Lappen. Wer hier arbeitet, weiß, wo. Jeder.',
          ),
          facts: ['Naphtha and rags are kept under the sink', 'Anyone who works there knows'],
        },
      ],
    },
    {
      id: 't-thomas', label: L('Thomas', 'Thomas', 'Thomas'),
      keywords: [['thomas', 'boss', 'relationship', 'know him', 'like him', 'person', 'years', 'patron', 'ilişki', 'nasıl biri', 'yıl', 'meister', 'verhältnis', 'beziehung', 'kannten', 'mochten', 'jahre', 'was für ein mensch']],
      description: 'Jonas’s relationship with Thomas.',
      tiers: [
        {
          stance: 'truth', emotion: 'grieving',
          line: L(
            'Nineteen years. He taught me most of what I know and took the credit for the rest. That’s the trade. He was hard and he was fair, and he could not lie about an instrument to save his life.',
            'On dokuz yıl. Bildiklerimin çoğunu o öğretti, gerisini de kendi hanesine yazdı. Zanaat böyledir. Sertti, adildi; bir çalgı konusunda ölse yalan söyleyemezdi.',
            'Neunzehn Jahre. Er hat mir das meiste beigebracht, was ich kann, und sich den Rest selbst gutgeschrieben. So ist das Handwerk. Er war hart und gerecht, und über ein Instrument konnte er nicht lügen, nicht ums Verrecken.',
          ),
          facts: ['Worked with Thomas nineteen years', 'Thomas was hard but fair and scrupulously honest about instruments'],
        },
      ],
    },
    {
      id: 't-confession', label: L('Did he kill Thomas', 'Thomas’ı o mu öldürdü', 'Hat er Thomas getötet'),
      keywords: [['kill', 'killed', 'murder', 'did you do', 'responsible', 'confess', 'öldür', 'cinayet', 'katil', 'itiraf', 'getötet', 'ermordet', 'mord', 'umgebracht', 'waren sie es', 'gestehen', 'geständnis']],
      description: 'Direct accusation.',
      tiers: [
        {
          stance: 'truth', emotion: 'distressed',
          line: L(
            'No. I was across the river with a glass in my hand. Ask Ruben. Check my card. I loved that man.',
            'Hayır. Nehrin karşı yakasındaydım, elimde kadehle. Ruben’e sorun. Kartıma bakın. O adamı severdim.',
            'Nein. Ich war auf der anderen Flussseite, ein Glas in der Hand. Fragen Sie Ruben. Prüfen Sie meine Karte. Ich habe den Mann geliebt.',
          ),
          facts: ['Denies it; says he was at The Anchor and can be checked'],
        },
      ],
    },
  ],
};
