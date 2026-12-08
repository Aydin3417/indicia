// SERVER-ONLY. Night Passage — v2 game layer: clock, availability, finale (pair rounds, decoys, the accused's
// counter-move), the two nights (a moral fork and a practical one), the newcomer's first day and the scripted ideal run.
// Three days. Day 1 makes it a murder, finds that the notebook's birds are people, catches the visiting scientist
// copying the station's data and the boat out in the night; the assistant warden tells you the Cuckoo is the scientist.
// At the end of it two theories are alive (the scientist: the Cuckoo "by her account", the coffee, the copied data;
// the boatman: a boat taken out in a gale and lied about), while the assistant warden and the volunteer alibi each other
// for the hour after eleven. Day 2 breaks the clock: the count was written, Rakel fell at 22:46, the boatman and the
// volunteer are cleared, and Rakel's own rule for the birds turns up. Day 3 decodes the notebook, and every line about
// the Cuckoo that you read on Thursday turns out to be about the woman who told you who the Cuckoo was.
import type { CaseV2 } from '../../engine/types.ts';
import { L } from '../text.ts';
import { facts } from './facts.ts';
import { scenes } from './scenes.ts';
import { deductions } from './deductions.ts';

export const skarvoyV2Layer: CaseV2 = {
  clock: {
    // Thursday, Friday, Saturday: the coroner's officer signs on Saturday; the police launch leaves at 16:30 before
    // Sunday's storm closes the crossing
    days: 3,
    minutesPerDay: 450,
    dayStart: '09:00',
    labSlots: 2,
    // raising a topic is a question too (as in the other full cases)
    costs: { openTopic: 5, closeUp: 25 },
    startLocationId: 'loc-sv-house',
    availability: {
      liv: [
        { day: 1, from: 300, note: L('With the police doctor in Hallstedt until 14:00', '14:00’e kadar Hallstedt’te polis hekiminin yanında', 'Bis 14:00 Uhr beim Polizeiarzt in Hallstedt') },
        { day: 2 },
        { day: 3 },
      ],
      arne: [
        { day: 1, from: 180, note: L('Taking Rakel across to the mortuary; back at 12:00', 'Rakel’i morga götürüyor; 12:00’de dönecek', 'Bringt Rakel hinüber in die Leichenhalle; um 12:00 Uhr zurück') },
        { day: 2 },
        { day: 3 },
      ],
    },
  },

  facts,
  scenes,
  deductions,

  finale: {
    intro: L(
      'The prosecutor gives you an hour in the common room with the accused and her lawyer, before the launch. Five defences, two tries each. A confirmed deduction speaks louder than a single fact.',
      'Savcı, tekne kalkmadan önce ortak salonda sanık ve avukatıyla sana bir saat veriyor. Beş savunma, her birine iki hak. Doğrulanmış bir çıkarım tek bir bulgudan daha ağır basar.',
      'Die Staatsanwaltschaft gibt Ihnen vor der Abfahrt des Polizeiboots eine Stunde im Aufenthaltsraum mit der Beschuldigten und ihrem Anwalt. Fünf Verteidigungen, je zwei Versuche. Eine bestätigte Schlussfolgerung wiegt schwerer als ein einzelner Befund.',
    ),
    rounds: [
      {
        id: 'r-sv-opportunity', kind: 'opportunity',
        defence: L('From eleven I sat in the common room with Liv until one. Rakel’s own sheet has her counting until half past twelve.', 'On birden bire kadar Liv’le ortak salonda oturdum. Rakel’in kendi kâğıdına göre gece yarısını yarım saat geçene kadar sayıyordu.', 'Ab elf saß ich mit Liv bis eins im Aufenthaltsraum. Laut Rakels eigenem Bogen hat sie bis halb eins gezählt.'),
        prompt: L('Show when she really went over the rail.', 'Korkuluktan gerçekte ne zaman düştüğünü göster.', 'Zeigen Sie, wann sie wirklich über das Geländer ging.'),
        accept: ['d-sv-time', 'd-sv-count', 'f-sv-rec-thud', 'ev-sv-recording', 'd-sv-night', 'f-sv-liv-2246', 'f-sv-rec-whisper'],
        assist: ['d-sv-time'],
        decoys: ['d-sv-arne', 'f-sv-crib', 'f-sv-rain-2315'],
        win: L('(Her thumb stops on the pale band.) A quarter to eleven. So somebody was out on the heath after all.', '(Başparmağı soluk izin üstünde durur.) On bire çeyrek kala. Demek fundalıkta yine de biri varmış.', '(Ihr Daumen hält auf dem hellen Streifen inne.) Viertel vor elf. Dann war also doch jemand draußen in der Heide.'),
        lose: L('Rakel counted until half past twelve. It’s on her sheet, in her own hand. That’s your clock.', 'Rakel yarıma kadar saydı. Kendi sayım kâğıdında, kendi el yazısıyla duruyor. Saatiniz o.', 'Rakel hat bis halb eins gezählt. Das steht auf ihrem Blatt, in ihrer eigenen Hand. Das ist Ihre Uhr.'),
      },
      {
        id: 'r-sv-means', kind: 'means',
        defence: L('She leaned out over that rail every night to hear the high ones. I told her a hundred times. Sixty-three, in a rising wind.', 'Tepeden geçenleri duymak için her gece o korkuluktan sarkardı. Yüz kere söyledim. Altmış üç yaşında, artan bir rüzgârda.', 'Sie hat sich jede Nacht über dieses Geländer gelehnt, um die hohen Rufe zu hören. Ich hab’s ihr hundertmal gesagt. Dreiundsechzig, bei auffrischendem Wind.'),
        prompt: L('Show that she was put over the rail.', 'Korkuluktan atıldığını göster.', 'Zeigen Sie, dass jemand sie über das Geländer gestoßen hat.'),
        // two pieces: the conclusion, and a thing from her body or the boards that bears it out
        accept: ['d-sv-pushed'],
        pair: {
          accept: ['f-sv-grip', 'f-sv-backwards', 'f-sv-scuffs'],
          half: L('(The lawyer turns a page.) That is your reading of a rail, Detective. Show the court what was done to her.', '(Avukat bir sayfa çevirir.) Bu sizin bir korkuluğu yorumlayışınız, Komiser. Mahkemeye ona ne yapıldığını gösterin.', '(Der Anwalt blättert um.) Das ist Ihre Deutung eines Geländers. Zeigen Sie dem Gericht, was man ihr angetan hat.'),
        },
        assist: ['d-sv-pushed'],
        decoys: ['d-sv-time', 'f-sv-lamp-off', 'f-sv-fall'],
        win: L('(She looks down at her own hands.) She was so light. That’s the thing I can’t— she was so light.', '(Kendi ellerine bakar.) O kadar hafifti ki. Aklımdan çıkmayan bu— o kadar hafifti ki.', '(Sie sieht auf ihre eigenen Hände.) Sie war so leicht. Das ist es, was ich nicht – sie war so leicht.'),
        lose: L('A small woman, a high rail, a habit the whole island knew. The coroner will understand.', 'Ufak tefek bir kadın, yüksek bir korkuluk, bütün adanın bildiği bir alışkanlık. Adli tıp anlar.', 'Eine kleine Frau, ein hohes Geländer, eine Gewohnheit, die die ganze Insel kannte. Das wird man verstehen.'),
      },
      {
        id: 'r-sv-lie', kind: 'lie',
        defence: L('I was in the hut writing up the day. If you want whoever took her coffee, it’s in her book: the Cuckoo. Ask Mats.', 'Kulübede günü yazıyordum. Kahvesini kimin götürdüğünü arıyorsanız defterinde yazıyor: Guguk Kuşu. Mats’a sorun.', 'Ich war in der Hütte und habe den Tag eingetragen. Wenn Sie suchen, wer ihr den Kaffee gebracht hat: Es steht in ihrem Buch, der Kuckuck. Fragen Sie Mats.'),
        prompt: L('Show who the Cuckoo is.', 'Guguk Kuşu’nun kim olduğunu göster.', 'Zeigen Sie, wer der Kuckuck ist.'),
        accept: ['d-sv-cuckoo', 'f-sv-jorunn-knew', 'f-sv-first-2014', 'ev-sv-archive'],
        assist: ['d-sv-cuckoo'], refutes: ['s-sv-jorunn-key', 's-sv-jorunn-hut'],
        decoys: ['d-sv-wryneck', 'd-sv-key', 'f-sv-nb-boat'],
        win: L('(The thumb starts again on the pale band, very slowly.) The fourteenth of May. A cuckoo in the first net at five in the morning. She laughed about it for a week.', '(Başparmağı soluk izin üstünde yeniden, çok yavaş döner.) On dört mayıs. Sabahın beşinde ilk ağda bir guguk kuşu. Bir hafta güldü buna.', '(Der Daumen beginnt wieder über den hellen Streifen zu reiben, sehr langsam.) Der vierzehnte Mai. Ein Kuckuck im ersten Netz, um fünf Uhr früh. Eine Woche lang hat sie darüber gelacht.'),
        lose: L('Birds. You want to convict me with the birds in an old woman’s notebook.', 'Kuşlar. Beni yaşlı bir kadının defterindeki kuşlarla mahkûm ettirmek istiyorsunuz.', 'Vögel. Sie wollen mich mit den Vögeln aus dem Notizbuch einer alten Frau verurteilen.'),
      },
      {
        id: 'r-sv-staging', kind: 'staging',
        defence: L('So somebody filled in her sheet. Look at the hands in this station: Mats writes numbers all day, and Liv learned to count from her.', 'Demek biri kâğıdını doldurdu. Bu istasyondaki el yazılarına bakın: Mats bütün gün rakam yazar; Liv saymayı ondan öğrendi.', 'Dann hat eben jemand ihren Bogen ausgefüllt. Sehen Sie sich die Handschriften auf dieser Station an: Mats schreibt den ganzen Tag Zahlen, und Liv hat das Zählen von ihr gelernt.'),
        prompt: L('Show whose hand wrote the count after she fell.', 'Düştükten sonraki sayımı kimin elinin yazdığını göster.', 'Zeigen Sie, wessen Hand die Zählung nach ihrem Sturz geschrieben hat.'),
        accept: ['d-sv-count', 'd-sv-night'],
        pair: {
          accept: ['f-sv-hand-jv', 'd-sv-ring'],
          half: L('(The lawyer, mildly.) So the sheet was written in advance. By whom, Detective? Show the court the hand.', '(Avukat, yumuşak bir sesle.) Demek kâğıt önceden yazılmış. Kim tarafından, Komiser? Mahkemeye o eli gösterin.', '(Der Anwalt, milde.) Der Bogen wurde also vorab geschrieben. Von wem? Zeigen Sie dem Gericht die Handschrift.'),
        },
        assist: ['d-sv-count'], refutes: ['s-sv-jorunn-once'],
        decoys: ['d-sv-copy', 'f-sv-hand-rh', 'f-sv-tue-rain'],
        win: L('Twenty-two fifty, thirty-seven. Twenty-three hundred, forty-one. (She says the numbers softly, as if she were still counting.) She taught me how they fall away after eleven.', 'Yirmi iki elli, otuz yedi. Yirmi üç, kırk bir. (Rakamları hâlâ sayıyormuş gibi alçak sesle söyler.) On birden sonra nasıl azaldıklarını bana o öğretti.', 'Zweiundzwanzig fünfzig, siebenunddreißig. Dreiundzwanzig null null, einundvierzig. (Sie sagt die Zahlen leise, als zählte sie noch.) Sie hat mir beigebracht, wie sie nach elf abfallen.'),
        lose: L('Handwriting. Half this station learned its numbers from her, Detective.', 'El yazısı. Bu istasyonun yarısı rakam yazmayı ondan öğrendi, Komiser.', 'Handschrift. Die halbe Station hat das Zahlenschreiben bei ihr gelernt.'),
      },
      {
        id: 'r-sv-motive', kind: 'motive',
        defence: L('Why would I hurt her? She was handing me the station this winter. I had everything to lose.', 'Ona neden zarar vereyim? Bu kış istasyonu bana devrediyordu. Kaybedecek her şeyi olan bendim.', 'Warum sollte ich ihr etwas tun? Sie wollte mir in diesem Winter die Station übergeben. Ich hatte alles zu verlieren.'),
        prompt: L('Show what Thursday morning would have cost her.', 'Perşembe sabahının ona neye mal olacağını göster.', 'Zeigen Sie, was der Donnerstagmorgen sie gekostet hätte.'),
        accept: ['d-sv-rings', 'f-sv-recovery', 'f-sv-burned', 'f-sv-buyer', 'f-sv-jorunn-sold', 'f-sv-nb-tomorrow'],
        assist: ['d-sv-rings'], refutes: ['s-sv-jorunn-owl'],
        decoys: ['d-sv-copy', 'f-sv-complaint', 'f-sv-heir'],
        win: L('(Her hand goes into her pocket and stays there.) Three chicks. Sixty thousand. An engine, a roof and a winter’s fuel. I kept her island alive.', '(Eli cebine gider ve orada kalır.) Üç yavru. Altmış bin. Bir motor, bir çatı ve bir kışlık yakıt. Onun adasını ben ayakta tuttum.', '(Ihre Hand geht in die Tasche und bleibt dort.) Drei Junge. Sechzigtausend. Ein Motor, ein Dach und Heizöl für einen Winter. Ich habe ihre Insel am Leben gehalten.'),
        lose: L('Everything I did on this island, I did for the station, Detective. Write that down.', 'Bu adada ne yaptıysam istasyon için yaptım, Komiser. Bunu da yazın.', 'Alles, was ich auf dieser Insel getan habe, habe ich für die Station getan. Schreiben Sie das auf.'),
      },
    ],
    // the accused's counter-move: the cry at 22:46 was "a gull and the boathouse door"
    counter: {
      afterRound: 'r-sv-opportunity',
      defence: L(
        '(She lays a sheet on the table.) Arne’s own maintenance list. The boathouse door has banged in every south-westerly since September, and gulls scream like women on this island at night. You have a noise in the dark.',
        '(Masaya bir kâğıt koyar.) Arne’nin kendi bakım listesi. Kayıkhanenin kapısı eylülden beri her lodosta çarpıyor; bu adada martılar geceleri kadın gibi çığlık atar. Elinizde karanlıkta bir ses var.',
        '(Sie legt ein Blatt auf den Tisch.) Arnes eigene Wartungsliste. Die Bootshaustür schlägt seit September bei jedem Südwest, und Möwen schreien auf dieser Insel nachts wie Frauen. Sie haben ein Geräusch im Dunkeln.',
      ),
      exhibit: L('Station maintenance list, September: “Boathouse door: latch broken, bangs in a south-westerly. — A.R.”', 'İstasyon bakım listesi, eylül: “Kayıkhane kapısı: mandal kırık, lodosta çarpıyor. — A.R.”', 'Wartungsliste der Station, September: „Bootshaustür: Riegel kaputt, schlägt bei Südwest. — A.R.“'),
      accept: ['f-sv-wind-s', 'f-sv-coffee-stomach', 'f-sv-rec-latch2', 'f-sv-latch', 'd-sv-night'],
      win: L('(She looks at the list for a long time, then folds it in half.)', '(Listeye uzun uzun bakar, sonra ikiye katlar.)', '(Sie sieht lange auf die Liste, dann faltet sie sie in der Mitte.)'),
      lose: L('(The lawyer underlines something.) Then the time of death is a girl’s guess and a sound file.', '(Avukat bir yerin altını çizer.) O hâlde ölüm saati bir kızın tahmini ve bir ses dosyası.', '(Der Anwalt unterstreicht etwas.) Dann ist der Todeszeitpunkt die Vermutung eines Mädchens und eine Tondatei.'),
    },
    confession: {
      line: L(
        'She said, “Tomorrow I ring the Centre,” and I said the station would die, and she said, “Then let it die honest.” I had her by the arms before I knew it. She caught my hand; the ring came off. Then I sat on the gallery and wrote her count for her, the way she taught me. … Three chicks bought her island another winter. She’d rather have had it dead than bought.',
        '“Yarın Merkez’i arıyorum,” dedi. İstasyon ölür, dedim. “Bırak dürüstçe ölsün,” dedi. Ne yaptığımı anlamadan kollarından tutmuştum. Elimi yakaladı; halka parmağımdan çıktı. Sonra balkonda oturdum ve onun sayımını, bana öğrettiği gibi, onun yerine yazdım. … Üç yavru adasına bir kış daha kazandırdı. O, adasını satın alınmış görmektense ölü görmeyi yeğlerdi.',
        'Sie sagte: „Morgen rufe ich die Zentrale an“, und ich sagte, dann stirbt die Station, und sie sagte: „Dann soll sie ehrlich sterben.“ Ich hatte sie an den Armen, bevor ich es wusste. Sie hat meine Hand zu fassen gekriegt; der Ring ging ab. Dann habe ich mich auf die Galerie gesetzt und ihre Zählung für sie geschrieben, so wie sie es mir beigebracht hat. … Drei Junge haben ihrer Insel noch einen Winter gekauft. Lieber hätte sie sie tot gehabt als gekauft.',
      ),
      statementId: 's-sv-jorunn-confession',
    },
    innocents: {
      mats: {
        defence: L('I was at the end of the jetty with my phone in the air. Ask the phone company.', 'İskelenin ucundaydım, telefonu havaya kaldırmış çekim arıyordum. Telefon şirketine sorun.', 'Ich war am Ende des Anlegers, das Handy in der Luft. Fragen Sie die Telefongesellschaft.'),
        collapse: L(
          'Mats Saltvik’s phone was on a call through the island’s only mast, from the end of the jetty, from 22:43 to 22:58; Rakel fell at 22:46. He copied her data without asking; he never touched her. The charge falls apart, and the one who wrote her last count is still on the island.',
          'Mats Saltvik’in telefonu adanın tek baz istasyonu üzerinden, iskelenin ucundan 22:43’ten 22:58’e kadar görüşmedeydi; Rakel 22:46’da düştü. Verilerini izinsiz kopyaladı; ona dokunmadı bile. Suçlama dağılıyor; son sayımını yazan kişi hâlâ adada.',
          'Mats Saltviks Handy telefonierte von 22:43 bis 22:58 über den einzigen Mast der Insel, vom Ende des Anlegers aus; Rakel stürzte um 22:46. Er hat ihre Daten ungefragt kopiert; angerührt hat er sie nie. Die Anklage bricht zusammen, und die Person, die ihre letzte Zählung geschrieben hat, ist noch auf der Insel.',
        ),
      },
      arne: {
        defence: L('I was on the water, and then at Eva’s bed. The night nurse wrote it down.', 'Denizdeydim, sonra da Eva’nın yatağının başında. Gece hemşiresi yazdı.', 'Ich war auf dem Wasser und dann an Evas Bett. Die Nachtschwester hat es aufgeschrieben.'),
        collapse: L(
          'Arne Rønning was on the telephone to the ward when Rakel fell and on the water to Hallstedt twenty minutes later; the night nurse logged him at his wife’s bed from 23:52 to 04:30. He broke a rule about a boat. The prosecutor withdraws the charge.',
          'Rakel düştüğünde Arne Rønning servisle telefondaydı; yirmi dakika sonra da Hallstedt’e doğru denizdeydi. Gece hemşiresi onu 23:52’den 04:30’a kadar karısının yatağının başında kaydetti. Bir tekne kuralını çiğnedi. Savcı suçlamayı geri çekiyor.',
          'Arne Rønning telefonierte mit der Klinik, als Rakel stürzte, und war zwanzig Minuten später auf dem Wasser nach Hallstedt; die Nachtschwester hat ihn von 23:52 bis 04:30 am Bett seiner Frau eingetragen. Er hat eine Regel über ein Boot gebrochen. Die Staatsanwaltschaft zieht die Anklage zurück.',
        ),
      },
      liv: {
        defence: L('I was out on the heath with my recorder. You can hear me on it.', 'Kayıt cihazımla fundalıktaydım. Kayıtta sesim var.', 'Ich war mit meinem Aufnahmegerät draußen in der Heide. Man hört mich darauf.'),
        collapse: L(
          'Liv Sandberg’s own recorder has her whispering at its microphone, four hundred metres from the tower, at the moment Rakel fell. She broke a volunteer’s rule and lied about it to keep her place. The charge falls apart, and the person who told her what to say is still in the station.',
          'Liv Sandberg’in kendi kayıt cihazında, Rakel’in düştüğü anda, kuleden dört yüz metre ötede mikrofona fısıldayan sesi var. Bir gönüllü kuralını çiğnedi ve yerini korumak için yalan söyledi. Suçlama dağılıyor; ona ne söyleyeceğini tembihleyen kişi hâlâ istasyonda.',
          'Liv Sandbergs eigenes Gerät hat ihr Flüstern am Mikrofon, vierhundert Meter vom Turm, in dem Moment, als Rakel stürzte. Sie hat eine Regel für Freiwillige gebrochen und darüber gelogen, um ihren Platz zu behalten. Die Anklage bricht zusammen, und die Person, die ihr gesagt hat, was sie sagen soll, ist noch auf der Station.',
        ),
      },
    },
    // three quarters of the fifteen questions: the airtight case may skip the side question and two others
    // three days: day 3 still has real work after the archive and the warrant. W23 (PLAYTEST_V11): 18 % left meant
    // "at the prosecutor by day 3, 12:27" with the ideal run at 11:55, 32 minutes of slack for a human over a 120-step
    // case; 15 % moves it to 13:07 (72 minutes, Kessler's margin). The ideal run still leaves 20 %.
    stars: { proofDeductions: 0.75, clockRemaining: 0.15 },
  },

  // The first story event whose requirement is met fires; the fork is a separate channel.
  nightEvents: [
    {
      // the moral fork: the boat as evidence, or the boatman's dying wife
      id: 'n1-sv-ward', afterDay: 1, requires: { deductions: ['d-sv-boat'] },
      title: L('The ward rings', 'Servis arıyor', 'Die Klinik ruft an'),
      text: L(
        'At 20:10 the long-stay ward rings the desk: Eva Rønning, the boatman’s wife, may not see the morning. Arne is asking for the station boat, which has stood sealed as evidence since this afternoon. The police launch is in Hallstedt until seven.',
        'Saat 20:10’da uzun süreli bakım servisi nöbetçi amiri arıyor: teknecinin karısı Eva Rønning sabahı göremeyebilir. Arne, öğleden beri kanıt olarak mühürlü duran istasyon teknesini istiyor. Polis teknesi yediye kadar Hallstedt’te.',
        'Um 20:10 Uhr ruft die Langzeitstation bei der Wache an: Eva Rønning, die Frau des Bootsmanns, erlebt den Morgen vielleicht nicht mehr. Arne bittet um das Stationsboot, das seit heute Nachmittag als Beweisstück versiegelt ist. Das Polizeiboot liegt bis sieben in Hallstedt.',
      ),
      choice: {
        prompt: L('The boat, or the man?', 'Tekne mi, adam mı?', 'Das Boot oder der Mann?'),
        options: [
          {
            id: 'fk-sv-seal', label: L('Keep the boat sealed', 'Tekne mühürlü kalsın', 'Das Boot bleibt versiegelt'),
            text: L(
              'You say no. The plotter is read out overnight; one of your lab lines is busy until about eleven. At seven the launch takes Arne across.',
              'Hayır dersin. Rota cihazı gece okunur; laboratuvar hatlarından biri on bire kadar meşgul. Saat yedide polis teknesi Arne’yi karşıya geçirir.',
              'Sie sagen Nein. Der Plotter wird über Nacht ausgelesen; einer Ihrer Laborplätze ist bis etwa elf belegt. Um sieben bringt das Polizeiboot Arne hinüber.',
            ),
            lab: 'a-sv-plotter',
          },
          {
            id: 'fk-sv-cross', label: L('Break the seal and take him across yourself', 'Mührü kır, onu kendin geçir', 'Das Siegel brechen und ihn selbst hinüberbringen'), minutes: 120,
            text: L(
              'You sit in the stern while Arne takes his boat across the black water, slowly, the way he did on Wednesday. On the way he talks; at the ward the night nurse lets you read Wednesday’s log. You start Friday two hours late.',
              'Arne tekneyi kara sudan, çarşamba gecesi yaptığı gibi ağır ağır geçirirken sen kıçta oturursun. Yolda konuşur; serviste gece hemşiresi çarşamba gecesinin defterini okumana izin verir. Cumaya iki saat geç başlarsın.',
              'Sie sitzen im Heck, während Arne sein Boot über das schwarze Wasser bringt, langsam, wie am Mittwoch. Unterwegs redet er; in der Klinik lässt die Nachtschwester Sie das Protokoll vom Mittwoch lesen. Sie beginnen den Freitag zwei Stunden später.',
            ),
            grants: { evidence: ['ev-sv-arne2', 'ev-sv-wardlog'] },
          },
        ],
      },
    },
    {
      id: 'n1-sv-gunn', afterDay: 1, requires: { deductions: ['d-sv-birds'] },
      title: L('Rakel’s sister rings', 'Rakel’in kız kardeşi arıyor', 'Rakels Schwester ruft an'),
      text: L(
        'At 21:30 Gunn Hovde rings from Tromsø. “She’s named people for birds since she was nine. Never for what they were like, Detective; she thought that was cheap. There was a rule. She wrote it in her very first book.”',
        'Saat 21:30’da Gunn Hovde Tromsø’den arıyor. “Dokuz yaşından beri insanlara kuş adı verirdi. Neye benzediklerine göre asla, Komiser; bunu ucuz bulurdu. Bir kuralı vardı. Ta ilk defterine yazmıştı.”',
        'Um 21:30 Uhr ruft Gunn Hovde aus Tromsø an. „Seit sie neun war, benennt sie Leute nach Vögeln. Nie danach, wie jemand war – das fand sie billig. Es gab eine Regel. Die hat sie in ihr allererstes Buch geschrieben.“',
      ),
    },
    {
      id: 'n-sv-day1', afterDay: 1,
      title: L('Night desk', 'Nöbetçi amir', 'Nachtdienst'),
      text: L(
        'The night desk leaves a note: the Met office confirms Sunday’s storm. The launch leaves Skarvøy on Saturday at half past four, whatever is still open.',
        'Nöbetçi amir bir not bırakmış: meteoroloji pazar günkü fırtınayı doğruluyor. Polis teknesi cumartesi dört buçukta Skarvøy’den kalkacak; açık ne kalırsa kalsın.',
        'Der Nachtdienst hinterlässt einen Zettel: Der Wetterdienst bestätigt den Sturm am Sonntag. Das Polizeiboot verlässt Skarvøy am Samstag um halb fünf, egal, was dann noch offen ist.',
      ),
    },
    {
      // the second fork: the mast overnight, or the recording with the girl who made it
      id: 'n2-sv-fork', afterDay: 2, requires: { deductions: ['d-sv-time'] },
      title: L('Two ways to spend the night', 'Geceyi geçirmenin iki yolu', 'Zwei Arten, die Nacht zu verbringen'),
      text: L(
        'At 20:30 the phone company’s duty officer can read the island’s mast for Wednesday night, if you sign. At 21:00 Liv rings. She has played her recording forty times and wants you to hear it with her.',
        'Saat 20:30’da telefon şirketinin nöbetçisi, imzalarsan adanın baz istasyonunu çarşamba gecesi için okuyabileceğini söylüyor. 21:00’de Liv arıyor. Kaydını kırk kez dinlemiş; seninle birlikte dinlemeni istiyor.',
        'Um 20:30 Uhr kann der Bereitschaftsdienst der Telefongesellschaft den Inselmast für die Mittwochnacht auslesen, wenn Sie unterschreiben. Um 21:00 Uhr ruft Liv an. Sie hat ihre Aufnahme vierzigmal abgespielt und möchte, dass Sie sie mit ihr anhören.',
      ),
      choice: {
        prompt: L('What do you do with tonight?', 'Bu geceyi neye ayırıyorsun?', 'Was machen Sie mit dieser Nacht?'),
        options: [
          {
            id: 'fk-sv-mast', label: L('Sign for the mast', 'Baz istasyonu için imza at', 'Für den Mast unterschreiben'),
            text: L(
              'You sign at the desk and go to bed. The mast is read overnight; one of your lab lines is busy until about two.',
              'Masada imzayı atıp yatarsın. Baz istasyonu gece okunur; laboratuvar hatlarından biri ikiye kadar meşgul.',
              'Sie unterschreiben auf der Wache und gehen ins Bett. Der Mast wird über Nacht ausgelesen; einer Ihrer Laborplätze ist bis etwa zwei belegt.',
            ),
            lab: 'a-sv-mast',
          },
          {
            id: 'fk-sv-listen', label: L('Listen with Liv', 'Liv’le birlikte dinle', 'Mit Liv zuhören'), minutes: 90,
            text: L(
              'You sit with her in the common room with one earphone each until long after midnight, and she makes you hear the minute before the latch. You start Saturday an hour and a half late.',
              'Ortak salonda, birer kulaklık takıp gece yarısından çok sonrasına kadar onunla oturursun; mandaldan önceki dakikayı sana dinletir. Cumartesiye bir buçuk saat geç başlarsın.',
              'Sie sitzen mit ihr im Aufenthaltsraum, jeder mit einem Ohrhörer, bis lange nach Mitternacht, und sie bringt Sie dazu, die Minute vor dem Riegel zu hören. Sie beginnen den Samstag anderthalb Stunden später.',
            ),
            grants: { evidence: ['ev-sv-liv2'] },
          },
        ],
      },
    },
    // W23 (PLAYTEST_V11): the night-1 fork has a human consequence the player hears about. Eva Rønning dies on
    // Friday morning either way; whether Arne was there depends on the boat. Only the first matching story event
    // fires, so each night-2 event comes in two versions: Arne crossed with you (you hold his statement) or not.
    {
      id: 'n2-sv-jorunn-eva', afterDay: 2, requires: { deductions: ['d-sv-count'], evidence: ['ev-sv-arne2'] },
      title: L('The ward, then the assistant warden', 'Önce servis, sonra müdür yardımcısı', 'Die Klinik, dann die stellvertretende Leiterin'),
      text: L(
        'At 19:00 Henny Sørli rings from the ward before her shift: Eva Rønning died at twenty to six this morning. Arne was holding her hand. “Tell the detective thank you,” he said. It was all he said. At 21:15 Jorunn Vik rings the desk to offer to help you read Rakel’s notebook tomorrow. “Nobody alive knows her birds better than I do, Detective.”',
        'Saat 19:00’da Henny Sørli nöbetinden önce servisten arıyor: Eva Rønning bu sabah altıya yirmi kala öldü. Arne elini tutuyordu. “Komisere teşekkür ettiğimi söyleyin,” dedi. Başka bir şey söylemedi. Saat 21:15’te Jorunn Vik nöbetçi amiri arıyor; yarın Rakel’in defterini okumana yardım etmeyi öneriyor. “Onun kuşlarını yaşayanlar içinde benden iyi bilen yok, Komiser.”',
        'Um 19:00 Uhr ruft Henny Sørli vor ihrer Schicht aus der Klinik an: Eva Rønning ist heute Morgen um zwanzig vor sechs gestorben. Arne hielt ihre Hand. „Richten Sie dem Kommissar meinen Dank aus“, hat er gesagt. Mehr hat er nicht gesagt. Um 21:15 Uhr ruft Jorunn Vik auf der Wache an und bietet an, Ihnen morgen beim Lesen von Rakels Notizbuch zu helfen. „Niemand, der noch lebt, kennt ihre Vögel besser als ich.“',
      ),
    },
    {
      id: 'n2-sv-jorunn', afterDay: 2, requires: { deductions: ['d-sv-count'] },
      title: L('The ward, then the assistant warden', 'Önce servis, sonra müdür yardımcısı', 'Die Klinik, dann die stellvertretende Leiterin'),
      text: L(
        'At 19:00 Henny Sørli rings from the ward before her shift: Eva Rønning died at twenty to six this morning. The launch brought Arne in at a quarter to eight. He sat with her another hour and asked nobody anything. At 21:15 Jorunn Vik rings the desk to offer to help you read Rakel’s notebook tomorrow. “Nobody alive knows her birds better than I do, Detective.”',
        'Saat 19:00’da Henny Sørli nöbetinden önce servisten arıyor: Eva Rønning bu sabah altıya yirmi kala öldü. Polis teknesi Arne’yi sekize çeyrek kala getirdi. Bir saat daha yanında oturdu, kimseye bir şey sormadı. Saat 21:15’te Jorunn Vik nöbetçi amiri arıyor; yarın Rakel’in defterini okumana yardım etmeyi öneriyor. “Onun kuşlarını yaşayanlar içinde benden iyi bilen yok, Komiser.”',
        'Um 19:00 Uhr ruft Henny Sørli vor ihrer Schicht aus der Klinik an: Eva Rønning ist heute Morgen um zwanzig vor sechs gestorben. Das Polizeiboot brachte Arne um Viertel vor acht hinüber. Er saß noch eine Stunde bei ihr und fragte niemanden etwas. Um 21:15 Uhr ruft Jorunn Vik auf der Wache an und bietet an, Ihnen morgen beim Lesen von Rakels Notizbuch zu helfen. „Niemand, der noch lebt, kennt ihre Vögel besser als ich.“',
      ),
    },
    {
      id: 'n-sv-day2-eva', afterDay: 2, requires: { evidence: ['ev-sv-arne2'] },
      title: L('Night desk', 'Nöbetçi amir', 'Nachtdienst'),
      text: L(
        'At 19:00 Henny Sørli rings from the ward before her shift: Eva Rønning died at twenty to six this morning. Arne was holding her hand. “Tell the detective thank you,” he said. It was all he said. The night desk leaves a note: the coroner’s officer has the accident form typed. He will sign it on Saturday afternoon unless told otherwise.',
        'Saat 19:00’da Henny Sørli nöbetinden önce servisten arıyor: Eva Rønning bu sabah altıya yirmi kala öldü. Arne elini tutuyordu. “Komisere teşekkür ettiğimi söyleyin,” dedi. Başka bir şey söylemedi. Nöbetçi amir bir not bırakmış: adli tıp memuru kaza formunu yazdırmış. Aksi söylenmezse cumartesi öğleden sonra imzalayacak.',
        'Um 19:00 Uhr ruft Henny Sørli vor ihrer Schicht aus der Klinik an: Eva Rønning ist heute Morgen um zwanzig vor sechs gestorben. Arne hielt ihre Hand. „Richten Sie dem Kommissar meinen Dank aus“, hat er gesagt. Mehr hat er nicht gesagt. Der Nachtdienst hinterlässt einen Zettel: Das Unfallformular ist getippt. Es wird am Samstagnachmittag unterschrieben, wenn niemand etwas anderes sagt.',
      ),
    },
    {
      id: 'n-sv-day2', afterDay: 2,
      title: L('Night desk', 'Nöbetçi amir', 'Nachtdienst'),
      text: L(
        'At 19:00 Henny Sørli rings from the ward before her shift: Eva Rønning died at twenty to six this morning. The launch brought Arne in at a quarter to eight. He sat with her another hour and asked nobody anything. The night desk leaves a note: the coroner’s officer has the accident form typed. He will sign it on Saturday afternoon unless told otherwise.',
        'Saat 19:00’da Henny Sørli nöbetinden önce servisten arıyor: Eva Rønning bu sabah altıya yirmi kala öldü. Polis teknesi Arne’yi sekize çeyrek kala getirdi. Bir saat daha yanında oturdu, kimseye bir şey sormadı. Nöbetçi amir bir not bırakmış: adli tıp memuru kaza formunu yazdırmış. Aksi söylenmezse cumartesi öğleden sonra imzalayacak.',
        'Um 19:00 Uhr ruft Henny Sørli vor ihrer Schicht aus der Klinik an: Eva Rønning ist heute Morgen um zwanzig vor sechs gestorben. Das Polizeiboot brachte Arne um Viertel vor acht hinüber. Er saß noch eine Stunde bei ihr und fragte niemanden etwas. Der Nachtdienst hinterlässt einen Zettel: Das Unfallformular ist getippt. Es wird am Samstagnachmittag unterschrieben, wenn niemand etwas anderes sagt.',
      ),
    },
  ],

  // A sensible first-timer's day 1: goes up the tower, guesses "leaned out" once, looks again, then reads the notebook
  // against the boat log. Early win: "Not a slip" in the first hour.
  newcomerPath: {
    firstWinBy: 150,
    firstWinRealMinutes: 10,
    minConfirmedDay1: 2,
    steps: [
      { do: 'collect', evidence: 'ev-sv-doctor', fact: 'f-sv-height-158' },
      { do: 'travel', to: 'loc-sv-tower' },
      { do: 'inspect', zone: 'z-sv-gallery' },
      { do: 'detail', zone: 'z-sv-gallery', detail: 'dt-sv-rail' },
      { do: 'detail', zone: 'z-sv-gallery', detail: 'dt-sv-scuffs' },
      { do: 'wrongDeduce', deduction: 'd-sv-pushed', fills: { rail: 'f-sv-rail-120', height: 'f-sv-height-158', how: 'o-lean' } },
      { do: 'deduce', deduction: 'd-sv-pushed', fills: { rail: 'f-sv-rail-120', height: 'f-sv-height-158', how: 'o-forced' } },
      { do: 'lab', analysis: 'a-sv-autopsy' },
      { do: 'inspect', zone: 'z-sv-foot' },
      { do: 'collect', evidence: 'ev-sv-notebook', fact: 'f-sv-nb-boat' },
      { do: 'collect', evidence: 'ev-sv-notebook', fact: 'f-sv-nb-coffee' },
      { do: 'inspect', zone: 'z-sv-clip' },
      { do: 'detail', zone: 'z-sv-clip', detail: 'dt-sv-numerals' },
      { do: 'travel', to: 'loc-sv-jetty' },
      { do: 'inspect', zone: 'z-sv-boatlog' },
      { do: 'collect', evidence: 'ev-sv-boatlog', fact: 'f-sv-boat-mon' },
      { do: 'deduce', deduction: 'd-sv-birds', fills: { entry: 'f-sv-nb-boat', log: 'f-sv-boat-mon', so: 'o-people' } },
      { do: 'travel', to: 'loc-sv-house' },
      { do: 'interview', suspect: 'jorunn' },
      { do: 'topic', suspect: 'jorunn', topic: 't-night' },
      { do: 'wrongPresent', suspect: 'jorunn', claim: 'c-sv-jorunn-hut', item: 'f-sv-nb-coffee' },
      { do: 'topic', suspect: 'jorunn', topic: 't-birds' },
      { do: 'leave', suspect: 'jorunn' },
      { do: 'endDay' },
    ],
  },

  // A scripted perfect run (all three stars). The validator replays it under the real rules.
  idealPath: [
    // ── day 1 (Thursday): the tower, the recorder on the heath (W24: off the last slot of the day), the jetty and the
    // boatman, the office; the assistant warden and the scientist
    { do: 'collect', evidence: 'ev-sv-doctor', fact: 'f-sv-height-158' },
    { do: 'collect', evidence: 'ev-sv-weather', fact: 'f-sv-rain-2315' },
    { do: 'collect', evidence: 'ev-sv-weather', fact: 'f-sv-wind-s' },
    { do: 'travel', to: 'loc-sv-tower' },
    { do: 'inspect', zone: 'z-sv-gallery' },
    { do: 'detail', zone: 'z-sv-gallery', detail: 'dt-sv-rail' },
    { do: 'deduce', deduction: 'd-sv-pushed', fills: { rail: 'f-sv-rail-120', height: 'f-sv-height-158', how: 'o-forced' } },
    { do: 'lab', analysis: 'a-sv-autopsy' },
    { do: 'inspect', zone: 'z-sv-foot' },
    { do: 'collect', evidence: 'ev-sv-notebook', fact: 'f-sv-nb-boat' },
    { do: 'collect', evidence: 'ev-sv-notebook', fact: 'f-sv-nb-coffee' },
    { do: 'collect', evidence: 'ev-sv-notebook', fact: 'f-sv-nb-tomorrow' },
    { do: 'collect', evidence: 'ev-sv-notebook', fact: 'f-sv-nb-2200' },
    { do: 'inspect', zone: 'z-sv-clip' },
    { do: 'collect', evidence: 'ev-sv-tally', fact: 'f-sv-tally-rain' },
    { do: 'collect', evidence: 'ev-sv-tally', fact: 'f-sv-tally-0030' },
    { do: 'travel', to: 'loc-sv-heath' },
    { do: 'inspect', zone: 'z-sv-recorder' },
    { do: 'detail', zone: 'z-sv-recorder', detail: 'dt-sv-view' },
    { do: 'lab', analysis: 'a-sv-audio' },
    { do: 'travel', to: 'loc-sv-jetty' },
    { do: 'inspect', zone: 'z-sv-boatlog' },
    { do: 'collect', evidence: 'ev-sv-boatlog', fact: 'f-sv-boat-mon' },
    { do: 'collect', evidence: 'ev-sv-boatlog', fact: 'f-sv-hours-wed' },
    { do: 'deduce', deduction: 'd-sv-birds', fills: { entry: 'f-sv-nb-boat', log: 'f-sv-boat-mon', so: 'o-people' } },
    { do: 'inspect', zone: 'z-sv-boat' },
    { do: 'detail', zone: 'z-sv-boat', detail: 'dt-sv-meter' },
    { do: 'detail', zone: 'z-sv-boat', detail: 'dt-sv-salt' },
    { do: 'deduce', deduction: 'd-sv-boat', fills: { wed: 'f-sv-hours-wed', now: 'f-sv-hours', lines: 'f-sv-salt', so: 'o-crossed' } },
    { do: 'interview', suspect: 'arne' },
    { do: 'topic', suspect: 'arne', topic: 't-night' },
    { do: 'present', suspect: 'arne', claim: 'c-sv-arne-boat', item: 'd-sv-boat' },
    { do: 'leave', suspect: 'arne' },
    { do: 'travel', to: 'loc-sv-house' },
    { do: 'inspect', zone: 'z-sv-pc' },
    { do: 'detail', zone: 'z-sv-pc', detail: 'dt-sv-screen' },
    { do: 'inspect', zone: 'z-sv-dorm' },
    { do: 'detail', zone: 'z-sv-dorm', detail: 'dt-sv-drive' },
    { do: 'deduce', deduction: 'd-sv-copy', fills: { screen: 'f-sv-copy-screen', drive: 'f-sv-drive', who: 'mats' } },
    { do: 'interview', suspect: 'jorunn' },
    { do: 'topic', suspect: 'jorunn', topic: 't-night' },
    { do: 'topic', suspect: 'jorunn', topic: 't-birds' },
    { do: 'leave', suspect: 'jorunn' },
    { do: 'interview', suspect: 'mats' },
    { do: 'topic', suspect: 'mats', topic: 't-night' },
    { do: 'present', suspect: 'mats', claim: 'c-sv-mats-bed', item: 'd-sv-copy' },
    { do: 'leave', suspect: 'mats' },
    // both lab lines were busy (the post-mortem, the recorder); the computer's log goes in once one is free
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-sv-autopsy', fact: 'f-sv-grip' },
    { do: 'collect', evidence: 'ev-sv-autopsy', fact: 'f-sv-coffee-stomach' },
    { do: 'lab', analysis: 'a-sv-pclog' },
    { do: 'endDay' },

    // ── day 2 (Friday): the recording breaks the clock; the girl; the rule of her books, tested on the volunteer; the
    // boatman; then the rule tested on the scientist (W24: the Wryneck moved here from day 3)
    { do: 'nightChoice', option: 'fk-sv-seal' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-sv-recording', fact: 'f-sv-rec-quiet' },
    { do: 'collect', evidence: 'ev-sv-recording', fact: 'f-sv-rec-thud' },
    { do: 'collect', evidence: 'ev-sv-recording', fact: 'f-sv-rec-whisper' },
    { do: 'collect', evidence: 'ev-sv-recording', fact: 'f-sv-rec-latch' },
    { do: 'collect', evidence: 'ev-sv-recording', fact: 'f-sv-rec-latch2' },
    { do: 'collect', evidence: 'ev-sv-pclog', fact: 'f-sv-pc-idle' },
    { do: 'deduce', deduction: 'd-sv-count', fills: { rain: '23:15', quiet: 'f-sv-rec-quiet', sheet: 'f-sv-tally-rain', so: 'o-ahead' } },
    { do: 'deduce', deduction: 'd-sv-time', fills: { cry: '22:46', heard: 'f-sv-rec-thud', latch: '22:52' } },
    { do: 'deduce', deduction: 'd-sv-liv', fills: { where: 'f-sv-heath-400', voice: 'f-sv-rec-whisper', who: 'liv' } },
    { do: 'interview', suspect: 'liv' },
    { do: 'topic', suspect: 'liv', topic: 't-night' },
    { do: 'present', suspect: 'liv', claim: 'c-sv-liv-slept', item: 'd-sv-liv' },
    { do: 'leave', suspect: 'liv' },
    { do: 'inspect', zone: 'z-sv-office' },
    { do: 'detail', zone: 'z-sv-office', detail: 'dt-sv-envelope' },
    { do: 'inspect', zone: 'z-sv-shelf' },
    { do: 'detail', zone: 'z-sv-shelf', detail: 'dt-sv-first' },
    { do: 'inspect', zone: 'z-sv-staff' },
    { do: 'collect', evidence: 'ev-sv-staffbook', fact: 'f-sv-arr-jorunn' },
    { do: 'collect', evidence: 'ev-sv-staffbook', fact: 'f-sv-arr-mats' },
    { do: 'collect', evidence: 'ev-sv-notebook', fact: 'f-sv-nb-warbler' },
    { do: 'collect', evidence: 'ev-sv-notebook', fact: 'f-sv-nb-wryneck' },
    { do: 'travel', to: 'loc-sv-hut' },
    { do: 'inspect', zone: 'z-sv-register' },
    { do: 'collect', evidence: 'ev-sv-register', fact: 'f-sv-first-2026' },
    { do: 'detail', zone: 'z-sv-register', detail: 'dt-sv-hands' },
    { do: 'deduce', deduction: 'd-sv-key', fills: { rule: 'f-sv-rule', first: 'f-sv-first-2026', entry: 'f-sv-nb-warbler', who: 'liv' } },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-sv-track', fact: 'f-sv-track' },
    { do: 'lab', analysis: 'a-sv-archive' },
    { do: 'lab', analysis: 'a-sv-centre' },
    { do: 'travel', to: 'loc-sv-jetty' },
    { do: 'interview', suspect: 'arne' },
    { do: 'present', suspect: 'arne', claim: 'c-sv-arne-round', item: 'f-sv-track' },
    { do: 'leave', suspect: 'arne' },
    { do: 'deduce', deduction: 'd-sv-arne', fills: { call: '22:41', where: 'f-sv-track', who: 'arne' } },
    { do: 'travel', to: 'loc-sv-house' },
    { do: 'interview', suspect: 'mats' },
    { do: 'present', suspect: 'mats', claim: 'c-sv-mats-sat', item: 'f-sv-pc-idle' },
    { do: 'topic', suspect: 'mats', topic: 't-birds' },
    { do: 'leave', suspect: 'mats' },
    { do: 'deduce', deduction: 'd-sv-wryneck', fills: { called: 'f-sv-mats-wryneck', entry: 'f-sv-nb-wryneck', who: 'mats', cuckoo: 'o-other' } },
    { do: 'endDay' },

    // ── day 3 (Saturday): the archive decodes the notebook; her room; the chicks; the assistant warden
    { do: 'nightChoice', option: 'fk-sv-mast' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-sv-archive', fact: 'f-sv-first-2014' },
    { do: 'collect', evidence: 'ev-sv-recovery', fact: 'f-sv-recovery' },
    { do: 'deduce', deduction: 'd-sv-cuckoo', fills: { first: 'f-sv-first-2014', arr: 'f-sv-arr-jorunn', coffee: 'f-sv-nb-coffee', who: 'jorunn' } },
    { do: 'inspect', zone: 'z-sv-jroom' },
    { do: 'detail', zone: 'z-sv-jroom', detail: 'dt-sv-stove' },
    { do: 'detail', zone: 'z-sv-jroom', detail: 'dt-sv-drawer' },
    { do: 'inspect', zone: 'z-sv-common' },
    { do: 'detail', zone: 'z-sv-common', detail: 'dt-sv-crib' },
    { do: 'interview', suspect: 'jorunn' },
    { do: 'present', suspect: 'jorunn', claim: 'c-sv-jorunn-key', item: 'd-sv-cuckoo' },
    { do: 'present', suspect: 'jorunn', claim: 'c-sv-jorunn-hut', item: 'd-sv-cuckoo' },
    { do: 'topic', suspect: 'jorunn', topic: 't-chicks' },
    { do: 'present', suspect: 'jorunn', claim: 'c-sv-jorunn-owl', item: 'f-sv-recovery' },
    { do: 'leave', suspect: 'jorunn' },
    { do: 'travel', to: 'loc-sv-hut' },
    { do: 'inspect', zone: 'z-sv-nests' },
    { do: 'detail', zone: 'z-sv-nests', detail: 'dt-sv-eyrie' },
    { do: 'deduce', deduction: 'd-sv-rings', fills: { ring: 'f-sv-recovery', card: 'f-sv-nest-jv', money: 'f-sv-buyer', tomorrow: 'f-sv-nb-tomorrow', who: 'jorunn' } },
    { do: 'deduce', deduction: 'd-sv-night', order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'], outlier: 'k9' },
    {
      do: 'finale', accused: 'jorunn',
      answers: ['d-sv-time', 'f-sv-coffee-stomach', 'd-sv-pushed', 'f-sv-grip', 'd-sv-cuckoo', 'd-sv-count', 'f-sv-hand-jv', 'd-sv-rings'],
    },
  ],
};
