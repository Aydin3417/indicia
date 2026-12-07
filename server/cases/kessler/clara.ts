// SERVER-ONLY. Kessler Workshop — Clara Kessler (the killer). Voice: controlled, precise, business register.
// TR: formal "siz", complete short sentences, corrects details; "babam" when guarded, "baba" when it slips.
// DE: Sie, kontrolliert, juristisch; „mein Vater“ → „Papa“ wenn es ihr entgleitet. Eigene Wörter: Zeitplan, korrekt, ordnungsgemäß.
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const clara: SuspectDef = {
  id: 'clara',
  name: 'Clara Kessler',
  age: 34,
  occupation: L('Business manager, Kessler Strings', 'İşletme müdürü, Kessler Strings', 'Kaufmännische Leiterin, Kessler Strings'),
  relationship: L('Daughter', 'Kızı', 'Tochter'),
  initials: 'CK',
  portraitTone: '#5b3a3e',
  background: 'Studied economics in Hamburg, joined the family business nine years ago after her mother’s death. Runs finances, clients, insurance and the bank. Lives alone in Vesterlund, a seven-minute drive away.',
  personality: 'Controlled, articulate, precise. Performs composure; underneath, frightened and proud. Becomes cold and legalistic when cornered, then fractures.',
  speakingStyle: 'Short, complete sentences. Business vocabulary. Corrects small inaccuracies. Says "my father" when guarded and "Dad" when emotion slips through. Never swears.',
  vulnerabilities: 'Her father’s approval. The fear of being seen as the one who ruined the business.',
  publicProfile: L(
    'Thomas Kessler’s only child. Has managed the business side of Kessler Strings for nine years: finance, clients, insurance.',
    'Thomas Kessler’in tek çocuğu. Dokuz yıldır Kessler Strings’in mali tarafını yönetiyor: finans, müşteriler, sigorta.',
    'Thomas Kesslers einziges Kind. Führt seit neun Jahren die kaufmännische Seite von Kessler Strings: Finanzen, Kunden, Versicherung.',
  ),
  claimedAlibi: L(
    'Home in Vesterlund all evening from about 19:00; in bed before 23:00.',
    'Saat 19:00 sularından itibaren bütün akşam Vesterlund’daki evinde; 23:00’ten önce yatmış.',
    'Ab etwa 19:00 Uhr den ganzen Abend zu Hause in Vesterlund; vor 23:00 Uhr im Bett.',
  ),
  actualWhereabouts: 'Home until 22:56. Drove to the workshop after her father’s text, entered 23:04, killed him at 23:19. From the back doorway she faked her own exit (23:23) and Jonas’s arrival on his spare fob (23:27). Left 23:38, on camera 23:41.',
  motive: 'Her father had discovered she sold the consigned Guadagnini and replaced it with a copy. He was about to call Miriam Achterberg and the police.',
  secrets: [
    'Took a €900,000 loan against the business without her father’s knowledge.',
    'Sold the Guadagnini to Halberd Fine Instruments, Geneva, for €1.1M via CK Atelier Consulting GmbH on 3 September.',
    'Commissioned the copy from Jonas for €8,000 cash.',
    'Was at the workshop 23:04–23:38 and killed her father.',
  ],
  knows: ['Everything about the sale and the copy', 'That her father texted her at 22:55', 'That Leo has been stealing', 'That Miriam wanted the violin back'],
  doesNotKnow: ['That her father left a written note', 'That the access system logs fob entries', 'That she lost an earring back'],
  baseline: { trust: 55, stress: 30 },
  shutdownStress: 88,
  opening: L(
    'I’ve already spoken to the police twice. But ask. If it helps you understand what happened to my father, ask.',
    'Polisle iki kez konuştum zaten. Ama sorun. Babama ne olduğunu anlamanıza yarayacaksa, sorun.',
    'Ich habe schon zweimal mit der Polizei gesprochen. Aber fragen Sie. Wenn es hilft zu verstehen, was mit meinem Vater passiert ist – fragen Sie.',
  ),
  deflections: [
    L('I’m not sure what you’re asking me.', 'Ne sorduğunuzu tam anlamadım.', 'Ich verstehe nicht ganz, was Sie mich fragen.'),
    L('You’ll have to be more specific than that.', 'Biraz daha açık sormanız gerekecek.', 'Da müssen Sie schon genauer werden.'),
    L('I don’t see how that’s relevant. Ask me something I can answer.', 'Bunun konuyla ilgisini göremiyorum. Cevaplayabileceğim bir şey sorun.', 'Ich sehe nicht, was das zur Sache tut. Fragen Sie mich etwas, das ich beantworten kann.'),
  ],
  dismissals: [
    L('And? I don’t see what that has to do with me.', 'Ee? Bunun benimle ne alakası var?', 'Und? Ich sehe nicht, was das mit mir zu tun hat.'),
    L('That’s a workshop object. I’ve seen it a thousand times. What do you want me to say about it?', 'Atölyede duran bir şey bu. Bin kere görmüşümdür. Ne dememi bekliyorsunuz?', 'Das ist ein Gegenstand aus der Werkstatt. Den habe ich tausendmal gesehen. Was soll ich dazu sagen?'),
    L('(She reads it, then squares it neatly on the table.) No. That isn’t relevant.', '(Okur, sonra masanın üstünde düzgünce hizalar.) Hayır. Bunun konuyla ilgisi yok.', '(Sie liest es und legt es dann akkurat auf dem Tisch zurecht.) Nein. Das ist nicht relevant.'),
    L('You’re wasting your afternoon, Detective. And mine.', 'Öğleden sonranızı boşa harcıyorsunuz, Komiser. Benimkini de.', 'Sie verschwenden Ihren Nachmittag. Und meinen.'),
    L('Put it in writing, with a date, and I’ll look at it properly.', 'Bunu tarihiyle, yazılı getirin; usulüne uygun bakarım.', 'Geben Sie mir das schriftlich, mit Datum, dann sehe ich es mir ordnungsgemäß an.'),
    L('Is that what passes for evidence now?', 'Artık buna mı kanıt deniyor?', 'Das gilt jetzt also als Beweis?'),
  ],
  resists: [
    L('(A pause. She chooses each word.) That proves less than you think it does.', '(Bir an susar. Kelimelerini tek tek seçer.) Bu, sandığınızdan daha azını kanıtlar.', '(Eine Pause. Sie wählt jedes Wort.) Das beweist weniger, als Sie glauben.'),
    L('You have a line in a schedule. You don’t have the schedule.', 'Elinizde takvimden bir satır var. Takvimin kendisi yok.', 'Sie haben eine Zeile aus dem Zeitplan. Den Zeitplan haben Sie nicht.'),
    L('(Her hand goes to her left ear, then back to the table.) Bring me something complete.', '(Eli sol kulağına gider, sonra masaya döner.) Bana eksiksiz bir şey getirin.', '(Ihre Hand geht zum linken Ohr, dann zurück auf den Tisch.) Bringen Sie mir etwas Vollständiges.'),
  ],
  pushback: [
    L('I’m not going to be shouted at the day after I lost my father. Ask properly or end this.', 'Babamı kaybettiğim günün ertesi bana bağırılmasına izin vermem. Ya düzgün sorun ya da burada bitirelim.', 'Ich lasse mich nicht anschreien, einen Tag nachdem ich meinen Vater verloren habe. Fragen Sie anständig, oder wir beenden das hier.'),
    L('You don’t get to call me a liar without something to show me.', 'Gösterecek bir şeyiniz yokken bana yalancı diyemezsiniz.', 'Ohne etwas in der Hand nennen Sie mich keine Lügnerin.'),
  ],
  shutdownLines: [
    L('I need a minute. Please.', 'Bir dakika. Lütfen.', 'Ich brauche eine Minute. Bitte.'),
    L('I’m not answering anything else right now.', 'Şu an başka hiçbir soruya cevap vermiyorum.', 'Ich beantworte jetzt nichts mehr.'),
  ],
  guarded: [
    { term: 'halberd', unlockedBy: { topic: 't-guadagnini', tier: 2 } },
    { term: 'geneva', unlockedBy: { topic: 't-guadagnini', tier: 2 } },
    { term: 'sold it', unlockedBy: { topic: 't-guadagnini', tier: 2 } },
    { term: 'loan', unlockedBy: { topic: 't-business', tier: 1 } },
    { term: 'jonas told', unlockedBy: { topic: 't-call', tier: 2 } },
    { term: 'i hit', unlockedBy: { topic: 't-confession', tier: 1 } },
    { term: 'struck him', unlockedBy: { topic: 't-confession', tier: 1 } },
    { term: 'cenevre', unlockedBy: { topic: 't-guadagnini', tier: 2 } },
    { term: 'kredi', unlockedBy: { topic: 't-business', tier: 1 } },
  ],
  topics: [
    {
      id: 't-evening', label: L('Her whereabouts that evening', 'O akşam neredeydi', 'Wo sie an dem Abend war'),
      keywords: [
        ['where', 'whereabouts', 'alibi', 'home', 'doing', 'went', 'were you', 'drive', 'drove', 'car', 'volvo', 'arrive', 'left', 'leave', 'evening', 'night', 'thursday', 'nerede', 'evdeydi', 'akşam', 'araba', 'gittiniz', 'çıktınız', 'geldiniz', 'wo waren', 'wo sind sie', 'aufenthalt', 'zuhause', 'zu hause', 'gefahren', 'fuhren', 'ankunft', 'angekommen', 'gegangen', 'abend', 'nacht', 'donnerstag'],
        ['evening', 'night', 'thursday', '13', 'eleven', '23:', 'yesterday', 'last night', 'workshop', 'perşembe', 'dün', 'atölye', 'gece', 'abend', 'nacht', 'donnerstag', 'elf uhr', 'gestern', 'werkstatt'],
      ],
      evidence: ['ev-cctv', 'ev-accesslog', 'ev-autopsy', 'ev-neighbour', 'ev-lightbook'],
      description: 'Where Clara was on the evening of 13 March; whether she went to the workshop; when she arrived and left.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-clara-home'],
          line: L(
            'I was at home. I left the workshop at twenty to seven, picked up groceries, and I was home all evening. I was in bed before eleven.',
            'Evdeydim. Atölyeden yediye yirmi kala çıktım, markete uğradım, bütün akşam evdeydim. On birden önce yatmıştım.',
            'Ich war zu Hause. Ich bin um zwanzig vor sieben aus der Werkstatt gegangen, habe eingekauft und war den ganzen Abend daheim. Vor elf lag ich im Bett.',
          ),
          variants: [
            L('As I said. Home. All evening.', 'Söyledim ya. Evdeydim. Bütün akşam.', 'Wie gesagt. Zu Hause. Den ganzen Abend.'),
            L('I’ve told you where I was. At home, in Vesterlund.', 'Nerede olduğumu söyledim. Evdeydim, Vesterlund’da.', 'Ich habe Ihnen gesagt, wo ich war. Zu Hause, in Vesterlund.'),
          ],
          facts: ['Claims she left work at 18:40 and was at home in Vesterlund all evening', 'Claims she was in bed before 23:00'],
        },
        {
          stance: 'lie', emotion: 'anxious', requires: { presentedAny: ['ev-cctv', 'ev-accesslog'] }, statements: ['s-clara-visit'], stress: 20, trust: -10,
          line: L(
            '(She straightens a cuff that does not need it.) Fine. I drove over. My father called me upset about the business and money. I got there just after eleven. I left at twenty past eleven. He was alive. Angry, and alive. Somebody came in after I left. Look at your log. I didn’t say so because I knew what you’d write down.',
            '(Zaten düzgün duran manşetini düzeltir.) Peki. Arabayla gittim. Babam beni işler ve para yüzünden sinirli sinirli aradı. On biri biraz geçe oradaydım. On biri yirmi geçe çıktım. Yaşıyordu. Öfkeliydi ama yaşıyordu. Ben çıktıktan sonra biri geldi. Kaydınıza bakın. Söylemedim, çünkü ne yazacağınızı biliyordum.',
            '(Sie zupft eine Manschette zurecht, die es nicht nötig hat.) Gut. Ich bin hingefahren. Mein Vater rief an, aufgebracht wegen des Geschäfts und wegen Geld. Ich war kurz nach elf dort. Um zwanzig nach elf bin ich gegangen. Er lebte. Wütend, aber er lebte. Nach mir ist jemand gekommen. Sehen Sie in Ihr Protokoll. Ich habe geschwiegen, weil ich wusste, was Sie aufschreiben würden.',
          ),
          variants: [L('Fifteen minutes, perhaps. I left at twenty past eleven. He was alive.', 'On beş dakika kadar kaldım. On biri yirmi geçe çıktım. Yaşıyordu.', 'Eine Viertelstunde vielleicht. Um zwanzig nach elf bin ich gegangen. Er lebte.')],
          facts: ['Now admits she drove to the workshop after her father called', 'Claims she arrived just after 23:00 and left at about 23:20', 'Claims he was alive and angry about money when she left', 'Says she hid it because of what the police would think'],
        },
        {
          stance: 'evasive', emotion: 'distressed', requires: { presentedAny: ['ev-autopsy', 'ev-neighbour', 'ev-accesslog'], known: { statements: ['s-clara-visit'] } }, stress: 15, trust: -5,
          line: L(
            'Then it happened after I left. I don’t know the exact minute — we were shouting, I wasn’t looking at a clock. Maybe it was later. Maybe I went back in for my scarf. I don’t remember. I don’t remember.',
            'O zaman ben çıktıktan sonra olmuş. Tam dakikasını bilmiyorum — bağırışıyorduk, saate bakmıyordum. Belki daha geç bir saatti. Belki atkım için geri girdim. Hatırlamıyorum. Hatırlamıyorum.',
            'Dann ist es passiert, nachdem ich weg war. Die genaue Minute weiß ich nicht – wir haben uns angeschrien, ich habe nicht auf die Uhr gesehen. Vielleicht war es später. Vielleicht bin ich noch einmal hinein, wegen meines Schals. Ich weiß es nicht mehr. Ich weiß es nicht mehr.',
          ),
          facts: ['Can no longer hold the 23:20 departure', 'Says she does not remember when she left', 'Suggests it happened after she left'],
        },
      ],
    },
    {
      id: 't-call', label: L('The calls and the text from her father', 'Babasının aramaları ve mesajı', 'Die Anrufe und die SMS ihres Vaters'),
      keywords: [
        ['call', 'called', 'phone', 'rang', 'ring', 'text', 'message', 'sms', 'spoke', 'speak', 'talk', 'aradı', 'arama', 'telefon', 'mesaj', 'konuştu', 'anruf', 'angerufen', 'telefoniert', 'das telefon', 'am telefon', 'nachricht', 'gesprochen', 'sprachen', 'geredet'],
        ['22:51', '22:55', '10:51', '10:55', 'father', 'dad', 'he', 'last', 'saturday', 'dinner', 'baba', 'yemek', 'cumartesi', 'vater', 'vaters', 'letzte', 'samstag'],
      ],
      evidence: ['ev-calllog', 'ev-phone'],
      description: 'Thomas’s 22:51 phone call and 22:55 text message to Clara and what they were about.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-clara-call'],
          line: L(
            'He rang about Saturday. My aunt’s birthday dinner — who was booking the table. It was a short call.',
            'Cumartesi için aradı. Halamın doğum günü yemeği — masayı kim ayırtacak diye. Kısa bir konuşmaydı.',
            'Er rief wegen Samstag an. Der Geburtstag meiner Tante – wer den Tisch reserviert. Ein kurzes Gespräch.',
          ),
          facts: ['Claims her father called about a family dinner on Saturday', 'Claims it was a short, ordinary call'],
        },
        {
          stance: 'partial', emotion: 'anxious', requires: { presented: ['ev-calllog'], known: { statements: ['s-clara-call'] } }, stress: 15, trust: -5,
          line: L(
            '(A pause, a fraction too long.) All right. It wasn’t about dinner. He’d convinced himself something was wrong with one of the instruments. He was tired, he wasn’t making sense. The text — he was being dramatic. I told him it could wait until the morning.',
            '(Bir an fazla susar.) Peki. Yemekle ilgili değildi. Çalgılardan birinde bir sorun olduğuna kendini inandırmıştı. Yorgundu, söyledikleri birbirini tutmuyordu. Mesaj da — abartıyordu. Sabaha kadar bekleyebilir dedim.',
            '(Eine Pause, einen Hauch zu lang.) Also gut. Es ging nicht um das Essen. Er hatte sich eingeredet, mit einem der Instrumente stimme etwas nicht. Er war müde, er redete wirr. Die SMS – er hat übertrieben. Ich habe gesagt, das kann bis morgen früh warten.',
          ),
          facts: ['Admits the call was not about dinner', 'Says he believed something was wrong with an instrument', 'Calls the text dramatic and says she told him it could wait'],
        },
        {
          stance: 'partial', emotion: 'distressed', requires: { presentedAny: ['ev-copyreport', 'ev-workbook', 'ev-geneva'] }, stress: 10,
          line: L(
            'Jonas told him I’d commissioned the copy. Yes. He wanted me there that minute. He said if I didn’t come he would call the police. So I went. That’s what a daughter does.',
            'Kopyayı benim ısmarladığımı Jonas söylemiş ona. Evet. Beni hemen orada görmek istedi. Gelmezsem polisi arayacağını söyledi. Ben de gittim. Bir kız evladı ne yaparsa onu yaptım.',
            'Jonas hat ihm erzählt, dass ich die Kopie in Auftrag gegeben habe. Ja. Er wollte mich sofort sehen. Wenn ich nicht komme, ruft er die Polizei, sagte er. Also bin ich gefahren. Das tut eine Tochter.',
          ),
          facts: ['Admits Jonas told her father she commissioned the copy', 'Admits he threatened to call the police', 'Admits that is why she went'],
        },
      ],
    },
    {
      id: 't-guadagnini', label: L('The Guadagnini', 'Guadagnini', 'Die Guadagnini'),
      keywords: [['violin', 'guadagnini', 'instrument', 'copy', 'fake', 'forgery', 'replica', 'sold', 'sale', 'sell', 'geneva', 'halberd', 'swap', 'consign', 'vault', 'ck atelier', 'atelier', 'keman', 'kopya', 'sahte', 'sattı', 'satış', 'kasa', 'cenevre', 'emanet', 'konsinye', 'geige', 'kopie', 'fälschung', 'gefälscht', 'nachbau', 'verkauf', 'verkauft', 'genf', 'getauscht', 'kommission', 'tresor']],
      evidence: ['ev-violin', 'ev-copyreport', 'ev-geneva', 'ev-note', 'ev-workbook', 'ev-ledger', 'ev-consignment'],
      description: 'The consigned Guadagnini violin, whether the one in the vault is a copy, and what happened to the original.',
      tiers: [
        {
          stance: 'evasive', emotion: 'guarded',
          line: L(
            'The Guadagnini belongs to Mrs Achterberg. It’s in the vault, it’s insured, and it’s been on consignment for over a year. My father handled that sale personally.',
            'Guadagnini, Achterberg Hanım’ın. Kasada duruyor, sigortalı, bir yılı aşkın süredir bizde konsinye. O satışla babam bizzat ilgileniyordu.',
            'Die Guadagnini gehört Frau Achterberg. Sie liegt im Tresor, sie ist versichert, und sie ist seit über einem Jahr bei uns in Kommission. Um diesen Verkauf hat sich mein Vater persönlich gekümmert.',
          ),
          facts: ['States the violin belongs to Miriam Achterberg and is on consignment', 'Says her father handled the sale personally'],
        },
        {
          stance: 'lie', emotion: 'irritated', requires: { presentedAny: ['ev-copyreport', 'ev-note', 'ev-workbook'] }, statements: ['s-clara-copy'], stress: 15, trust: -10,
          line: L(
            'A copy? Jonas makes study copies all the time — it’s how he trains his eye. If there’s a copy in that vault, the question you should be asking is who put it there, and Jonas has had a key for nineteen years.',
            'Kopya mı? Jonas sürekli çalışma kopyası yapar — gözünü öyle eğitir. O kasada bir kopya varsa asıl sormanız gereken, onu oraya kimin koyduğu. Jonas’ın on dokuz yıldır anahtarı var.',
            'Eine Kopie? Jonas macht ständig Studienkopien – so schult er sein Auge. Wenn in diesem Tresor eine Kopie liegt, sollten Sie fragen, wer sie hineingelegt hat. Und Jonas hat seit neunzehn Jahren einen Schlüssel.',
          ),
          facts: ['Denies knowledge of the copy', 'Points suspicion at Jonas, who has had a key for nineteen years'],
        },
        {
          stance: 'truth', emotion: 'distressed', requires: { presented: ['ev-geneva'] }, statements: ['s-clara-sale'], stress: 25, trust: 5,
          line: L(
            '(For the first time she does not straighten anything.) The business was going to fail. Eighteen months of losses, and a loan my father never knew about. Halberd paid one point one million, it cleared the bank, and nobody had to know. I was going to buy it back before Dad — before my father ever found out. That was the only plan I had.',
            '(İlk kez elleri bir şeyi düzeltmeye uzanmaz.) İşler batacaktı. On sekiz ay üst üste zarar, babamın hiç bilmediği bir kredi. Halberd bir milyon yüz bin ödedi, para bankadan geçti, kimsenin bilmesine gerek kalmadı. Baba — babam fark etmeden geri alacaktım. Elimdeki tek plan buydu.',
            '(Zum ersten Mal rückt sie nichts zurecht.) Das Geschäft wäre untergegangen. Achtzehn Monate Verluste und ein Kredit, von dem mein Vater nie wusste. Halberd hat eins Komma eins Millionen gezahlt, das Geld kam auf der Bank an, und niemand musste es erfahren. Ich wollte sie zurückkaufen, bevor Papa – bevor mein Vater es je merkte. Einen anderen Plan hatte ich nicht.',
          ),
          facts: ['Admits she sold the real Guadagnini to Halberd in Geneva for 1.1 million', 'Says the business was failing and there was a loan her father did not know about', 'Says she meant to buy it back before her father found out'],
        },
      ],
    },
    {
      id: 't-business', label: L('The business and its finances', 'Şirket ve parası', 'Das Geschäft und die Finanzen'),
      keywords: [['business', 'money', 'finance', 'finances', 'debt', 'loan', 'bank', 'accounts', 'losses', 'profit', 'inherit', 'inheritance', 'will', 'estate', 'insolvent', 'broke', 'parası', 'parayı', 'kredi', 'borç', 'banka', 'zarar', 'miras', 'hesap', 'iflas', 'şirket', 'geschäft', 'das geld', 'ihr geld', 'sein geld', 'kein geld', 'um geld', 'viel geld', 'geldes', 'geldsorgen', 'finanzen', 'schulden', 'kredit', 'darlehen', 'konten', 'verluste', 'gewinn', 'erbe', 'erbt', 'erbschaft', 'das testament', 'sein testament', 'im testament', 'nachlass', 'pleite', 'insolvenz', 'die firma', 'der firma', 'seine firma', 'ihre firma', 'firmen']],
      evidence: ['ev-accounts'],
      description: 'The financial health of Kessler Strings, loans, and who inherits.',
      tiers: [
        {
          stance: 'evasive', emotion: 'guarded',
          line: L(
            'The business has had better years. Most workshops have. We were managing. And before you ask — yes, I inherit. I’m his only child. That’s not a motive, that’s a family.',
            'Şirket daha iyi yıllar gördü. Çoğu atölye öyle. İdare ediyorduk. Sormadan söyleyeyim — evet, mirasçı benim. Tek çocuğuyum. Buna sebep denmez, buna aile denir.',
            'Das Geschäft hatte bessere Jahre. Wie die meisten Werkstätten. Wir kamen zurecht. Und bevor Sie fragen – ja, ich erbe. Ich bin sein einziges Kind. Das ist kein Motiv, das ist Familie.',
          ),
          facts: ['Says the business had better years but was managing', 'Acknowledges she inherits as only child'],
        },
        {
          stance: 'partial', emotion: 'anxious', requires: { presented: ['ev-accounts'] }, stress: 10,
          line: L(
            'We had a loan. Nine hundred thousand, against the premises. I arranged it, my father signed what I put in front of him. It was repaid in September. Ahead of schedule.',
            'Bir kredimiz vardı. Dokuz yüz bin, işyeri teminatlı. Ben ayarladım, babam önüne ne koyduysam imzaladı. Eylül’de kapandı. Vadesinden önce.',
            'Wir hatten einen Kredit. Neunhunderttausend, auf das Betriebsgebäude. Ich habe ihn arrangiert, mein Vater hat unterschrieben, was ich ihm vorgelegt habe. Im September war er zurückgezahlt. Früher als im Zeitplan.',
          ),
          facts: ['Admits to a 900,000 loan she arranged', 'Says her father signed without reading closely', 'Says it was repaid in September'],
        },
      ],
    },
    {
      id: 't-death', label: L('How her father died', 'Babası nasıl öldü', 'Wie ihr Vater starb'),
      keywords: [['ladder', 'fell', 'fall', 'accident', 'mallet', 'hammer', 'weapon', 'wound', 'head', 'blow', 'injur', 'tool', 'naphtha', 'rag', 'wiped', 'staged', 'died', 'death', 'autopsy', 'merdiven', 'düştü', 'düşme', 'kaza', 'tokmak', 'çekiç', 'silah', 'yara', 'darbe', 'neft', 'ölüm', 'otopsi', 'leiter', 'gestürzt', 'sturz', 'unfall', 'klüpfel', 'waffe', 'wunde', 'kopf', 'schlag', 'verletz', 'werkzeug', 'waschbenzin', 'reinigungsbenzin', 'lappen', 'abgewischt', 'inszeniert', 'gestorben', 'starb', 'sein tod', 'der tod', 'den tod', 'todesursache', 'obduktion']],
      evidence: ['ev-ladder', 'ev-mallet', 'ev-serology', 'ev-rag', 'ev-body'],
      description: 'The ladder, the head wound, the mallet and whether the death was an accident.',
      tiers: [
        {
          stance: 'lie', emotion: 'grieving', statements: ['s-clara-ladder'],
          line: L(
            'He used that ladder ten times a day and never once held the rail. He was sixty-one. I told him a hundred times.',
            'O merdiveni günde on kez kullanırdı, bir kez olsun tırabzanı tutmadı. Altmış bir yaşındaydı. Yüz kere söyledim.',
            'Er ist diese Leiter zehnmal am Tag hinauf, und nie hat er sich am Handlauf festgehalten. Er war einundsechzig. Ich habe es ihm hundertmal gesagt.',
          ),
          facts: ['Insists her father fell from the ladder', 'Says he never held the rail'],
        },
        {
          stance: 'evasive', emotion: 'anxious', requires: { presentedAny: ['ev-serology', 'ev-autopsy'] }, stress: 15,
          line: L(
            'I don’t know anything about mallets. There are dozens of tools in that room and I don’t use any of them. I do the accounts.',
            'Tokmaklardan hiç anlamam. O odada onlarca alet var, hiçbirini kullanmam. Ben hesaplara bakarım.',
            'Von Hämmern verstehe ich nichts. In dem Raum hängen Dutzende Werkzeuge, und ich benutze keins davon. Ich mache die Buchhaltung.',
          ),
          facts: ['Claims she knows nothing about the mallet', 'Says she never uses the tools'],
        },
      ],
    },
    {
      id: 't-earring', label: L('The earring back', 'Küpe arkalığı', 'Der Ohrringverschluss'),
      keywords: [['earring', 'clasp', 'butterfly', 'pearl', 'jewel', 'stud', 'küpe', 'arkalık', 'inci', 'mücevher', 'ohrring', 'verschluss', 'schmetterling', 'perle', 'schmuck', 'ohrstecker']],
      evidence: ['ev-earring'],
      description: 'The gold earring back found near the body.',
      tiers: [
        {
          stance: 'evasive', emotion: 'irritated', requires: { presented: ['ev-earring'] },
          line: L(
            'I lose those constantly. I’ve worked in that room for nine years. You’ll find my hair in the varnish if you look hard enough.',
            'Onları sürekli kaybederim. Dokuz yıldır o odada çalışıyorum. İyi ararsanız verniğin içinde saçımı bile bulursunuz.',
            'Die verliere ich ständig. Ich arbeite seit neun Jahren in diesem Raum. Wenn Sie gründlich suchen, finden Sie meine Haare im Lack.',
          ),
          facts: ['Says she loses earring backs often', 'Says she has worked in the room for nine years'],
        },
        {
          // wave 4: broken by her own left stud (lab comparison or her jewellery dish)
          stance: 'partial', emotion: 'anxious', stress: 10,
          line: L(
            '(Her hand goes to her left ear and stays there.) … It’s mine. I was there — you know I was there. It must have come off while we were shouting at each other. That proves I was in the room, Detective. Nothing else.',
            '(Eli sol kulağına gider ve orada kalır.) … Benim. Oradaydım — orada olduğumu biliyorsunuz. Birbirimize bağırırken düşmüş olmalı. Bu, odada olduğumu kanıtlar, Komiser. Başka hiçbir şeyi değil.',
            '(Ihre Hand geht zum linken Ohr und bleibt dort.) … Er gehört mir. Ich war dort – Sie wissen, dass ich dort war. Er muss sich gelöst haben, als wir uns angeschrien haben. Das beweist, dass ich im Raum war. Sonst nichts.',
          ),
          facts: ['Admits the earring back is hers', 'Says it came off during the argument with her father'],
        },
      ],
    },
    {
      id: 't-others', label: L('Who else could have done it', 'Başka kim yapmış olabilir', 'Wer es sonst gewesen sein könnte'),
      keywords: [['who', 'suspect', 'else', 'enemies', 'anyone', 'think', 'miriam', 'achterberg', 'leo', 'apprentice', 'jonas', 'bow', 'stealing', 'theft', 'kim', 'şüpheli', 'başka', 'düşman', 'çırak', 'hırsız', 'çaldı', 'wer sonst', 'verdächtig', 'feinde', 'jemand', 'lehrling', 'bogen', 'gestohlen', 'diebstahl', 'dieb']],
      description: 'Clara’s view of the others: Miriam, Leo, Jonas.',
      tiers: [
        {
          stance: 'truth', emotion: 'guarded',
          line: L(
            'Miriam Achterberg was threatening to pull her consignment and she was not polite about it. Leo has been taking things — a bow went missing this week, tools before that; I told my father. Jonas… Jonas has been with us nineteen years. Draw your own conclusions.',
            'Miriam Achterberg emanetini geri çekmekle tehdit ediyordu, hem de hiç kibar değildi. Leo bir şeyler alıyordu — bu hafta bir yay kayboldu, ondan önce aletler; babama söyledim. Jonas… Jonas on dokuz yıldır bizimle. Sonucu siz çıkarın.',
            'Miriam Achterberg drohte, ihre Geige aus der Kommission zu nehmen, und höflich war sie dabei nicht. Leo nimmt Sachen mit – diese Woche ist ein Bogen verschwunden, davor Werkzeug; ich habe es meinem Vater gesagt. Jonas … Jonas ist seit neunzehn Jahren bei uns. Ziehen Sie Ihre eigenen Schlüsse.',
          ),
          facts: ['Says Miriam was threatening to withdraw the consignment', 'Says Leo has been stealing, including a bow this week', 'Is ambiguous about Jonas'],
        },
      ],
    },
    {
      id: 't-thomas', label: L('Her relationship with her father', 'Babasıyla ilişkisi', 'Ihr Verhältnis zum Vater'),
      keywords: [['relationship', 'father', 'dad', 'close', 'get along', 'argue', 'love', 'him', 'person', 'like', 'ilişki', 'baban', 'anlaş', 'sever', 'nasıl biri', 'verhältnis', 'beziehung', 'vater', 'verstanden', 'gestritten', 'streit', 'geliebt', 'was für ein mensch']],
      description: 'What Thomas was like and how she got along with him.',
      tiers: [
        {
          stance: 'truth', emotion: 'grieving',
          line: L(
            'He built that place from a rented bench. He could hear a crack in a top through a closed case. He trusted me with the books and the clients and never once asked to see them. We argued like any family. He was my father.',
            'O yeri kiralık bir tezgâhtan büyüttü. Kapalı kutunun içinden kapaktaki çatlağı duyardı. Defterleri, müşterileri bana bıraktı, bir kez olsun görmek istemedi. Her aile gibi tartışırdık. O benim babamdı.',
            'Er hat das alles an einer gemieteten Werkbank angefangen. Er hörte einen Riss in der Decke durch einen geschlossenen Kasten. Die Bücher und die Kunden hat er mir überlassen und nie verlangt, sie zu sehen. Wir haben gestritten wie jede Familie. Er war mein Vater.',
          ),
          facts: ['Describes her father as a gifted, proud craftsman', 'Says he trusted her with the books and never checked them', 'Says they argued like any family'],
        },
      ],
    },
    {
      id: 't-confession', label: L('Did she kill him', 'Babasını o mu öldürdü', 'Hat sie ihn getötet'),
      keywords: [['kill', 'killed', 'murder', 'murdered', 'hit him', 'struck', 'did you do', 'responsible', 'confess', 'truth', 'öldür', 'cinayet', 'katil', 'itiraf', 'vurdu', 'getötet', 'ermordet', 'mord', 'umgebracht', 'erschlagen', 'geschlagen', 'waren sie es', 'gestehen', 'geständnis', 'wahrheit']],
      description: 'Direct accusation that Clara killed her father.',
      tiers: [
        {
          stance: 'lie', emotion: 'hostile',
          line: L('No. I loved my father. Whatever you think you have — no.', 'Hayır. Babamı severdim. Elinizde ne olduğunu sanıyorsanız — hayır.', 'Nein. Ich habe meinen Vater geliebt. Was immer Sie zu haben glauben – nein.'),
          facts: ['Denies killing her father'],
        },
        {
          stance: 'truth', emotion: 'resigned', requires: { presented: ['ev-accesslog', 'ev-serology', 'ev-geneva'], minStress: 70 }, statements: ['s-clara-confession'], stress: -30,
          line: L(
            'He turned his back on me. He was reaching for the phone. He said, “You can explain it to Miriam yourself, Clara.” I don’t remember picking it up. I remember the sound. … Dad never once turned his back on an instrument. He turned it on me.',
            'Bana sırtını döndü. Telefona uzanıyordu. “Miriam’a kendin açıklarsın, Clara” dedi. Onu elime aldığımı hatırlamıyorum. O sesi hatırlıyorum. … Baba hiçbir çalgıya sırtını dönmezdi. Bana döndü.',
            'Er hat mir den Rücken zugedreht. Er griff nach dem Telefon. Er sagte: „Das kannst du Miriam selbst erklären, Clara.“ Ich weiß nicht mehr, wie ich ihn in die Hand genommen habe. Ich weiß noch das Geräusch. … Papa hat nie einem Instrument den Rücken zugedreht. Mir schon.',
          ),
          facts: ['Admits she struck her father as he reached for the phone', 'Says he was about to call Miriam and the police', 'The guarded “my father” slips to “Dad”'],
        },
      ],
    },
  ],
};
