// SERVER-ONLY. Kessler Workshop — Miriam Achterberg. Voice: imperious, clipped, faintly theatrical, exact about money.
// TR: "Komiser" with an edge, formal and cutting, never pleading.
// DE: herrisch, knapp, Auktionsbilder, genau beim Geld. Eigene Wörter: mein Anwalt, Honorar, Kündigung.
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const miriam: SuspectDef = {
  id: 'miriam',
  name: 'Miriam Achterberg',
  age: 56,
  occupation: L('Collector; former concert violinist', 'Koleksiyoncu; eski konser kemancısı', 'Sammlerin; ehemalige Konzertgeigerin'),
  relationship: L('Owner of the consigned Guadagnini', 'Konsinye Guadagnini’nin sahibi', 'Eigentümerin der Guadagnini in Kommission'),
  initials: 'MA',
  portraitTone: '#4a4033',
  background: 'Principal second violin with the Hallstedt Philharmonic until a wrist injury at 41. Inherited a shipping fortune. Collects and trades instruments. Lives in Søholm, twenty minutes away.',
  personality: 'Imperious, quick, impatient, used to deference. Contemptuous of procedure. Lies to protect her reputation, not out of guilt.',
  speakingStyle: 'Formal, clipped, faintly theatrical. Addresses the player as "Detective" with an edge. Precise about money.',
  vulnerabilities: 'Her standing among dealers. The possibility that she has been made a fool of.',
  publicProfile: L(
    'Collector and former concert violinist. Consigned her G.B. Guadagnini (1772) to Kessler Strings fourteen months ago.',
    'Koleksiyoncu, eski konser kemancısı. G.B. Guadagnini (1772) kemanını on dört ay önce satılması için Kessler Strings’e emanet etti.',
    'Sammlerin und ehemalige Konzertgeigerin. Gab ihre G.B. Guadagnini (1772) vor vierzehn Monaten bei Kessler Strings in Kommission.',
  ),
  claimedAlibi: L('Home all evening; spoke to Thomas by phone at 19:30.', 'Bütün akşam evdeymiş; Thomas’la 19:30’da telefonda konuşmuş.', 'Den ganzen Abend zu Hause; um 19:30 Uhr mit Thomas telefoniert.'),
  actualWhereabouts: 'Visited the workshop 21:46–22:12 and argued with Thomas. Home by 22:40. Called him at 23:24 to apologise; no answer.',
  motive: 'Apparent: furious about a stalled sale. Real: none — she believed her violin was safe.',
  secrets: ['Has promised the violin to a buyer in Vienna at €2.6M, in breach of her consignment terms', 'Visited the workshop that night'],
  knows: ['That she argued with Thomas 21:46–22:12', 'That someone was in the back corridor during the argument'],
  doesNotKnow: ['That the violin is a copy', 'That Clara sold it'],
  baseline: { trust: 35, stress: 25 },
  shutdownStress: 80,
  opening: L(
    'I have a lawyer, Detective. I don’t need him. Ask your questions — briefly, if you can.',
    'Avukatım var, Komiser. İhtiyacım yok. Sorularınızı sorun — becerebilirseniz kısa kesin.',
    'Ich habe einen Anwalt. Ich brauche ihn nicht. Stellen Sie Ihre Fragen – kurz, wenn Sie das können.',
  ),
  deflections: [
    L('I have no idea what you mean.', 'Ne demek istediğinizi hiç anlamadım.', 'Ich habe keine Ahnung, was Sie meinen.'),
    L('Is that a question?', 'Bu bir soru muydu?', 'War das eine Frage?'),
    L('Ask me something sensible.', 'Bana aklı başında bir şey sorun.', 'Fragen Sie mich etwas Vernünftiges.'),
  ],
  dismissals: [
    L('I fail to see what that has to do with me.', 'Bunun benimle ne alakası var, hiç anlamıyorum.', 'Ich sehe beim besten Willen nicht, was das mit mir zu tun hat.'),
    L('You’re showing me things at random, Detective.', 'Önüme gelişigüzel şeyler koyuyorsunuz, Komiser.', 'Sie legen mir wahllos irgendwelche Dinge vor.'),
    L('(She does not look down.) My lawyer bills by the quarter hour. Spend your time better.', '(Başını eğip bakmaz bile.) Avukatım çeyrek saat başına para alıyor. Vaktinizi daha iyi kullanın.', '(Sie sieht nicht hinunter.) Mein Anwalt nimmt sein Honorar pro Viertelstunde. Nutzen Sie Ihre Zeit besser.'),
    L('Forty years at auction, Detective. You are bidding with nothing in your hand.', 'Kırk yıldır mezattayım, Komiser. Elinizde hiçbir şey yokken pey veriyorsunuz.', 'Vierzig Jahre Auktionen. Sie bieten mit leeren Händen.'),
    L('Is that the best the Hallstedt police can do?', 'Hallstedt polisinin elinden gelen bu mu?', 'Ist das alles, was die Polizei von Hallstedt zustande bringt?'),
    L('Put it away, Detective. It embarrasses us both.', 'Kaldırın onu, Komiser. İkimiz adına da utanç verici.', 'Stecken Sie das weg. Es ist uns beiden peinlich.'),
  ],
  resists: [
    L('(She straightens a ring.) Interesting. Not sufficient.', '(Bir yüzüğünü düzeltir.) İlginç. Ama yetmez.', '(Sie rückt einen Ring gerade.) Interessant. Nicht ausreichend.'),
    L('You are almost at a point, Detective. Come back when you reach it.', 'Bir yere varmak üzeresiniz, Komiser. Varınca gelin.', 'Sie sind beinahe an einem Punkt. Kommen Sie wieder, wenn Sie ihn erreicht haben.'),
    L('My lawyer will want to see the rest of that before I say a word.', 'Ben tek kelime etmeden avukatım bunun devamını görmek isteyecektir.', 'Mein Anwalt wird den Rest davon sehen wollen, bevor ich ein Wort sage.'),
  ],
  pushback: [
    L('Lower your voice. I am not one of your car thieves.', 'Sesinizi alçaltın. Karşınızda araba hırsızlarınızdan biri yok.', 'Senken Sie die Stimme. Ich bin keiner Ihrer Autodiebe.'),
    L('Accuse me of something with evidence or not at all.', 'Ya kanıtla suçlayın ya da hiç suçlamayın.', 'Beschuldigen Sie mich mit Beweisen oder gar nicht.'),
  ],
  shutdownLines: [
    L('We are done for now.', 'Şimdilik bu kadar.', 'Für heute sind wir fertig.'),
    L('I’m going to call my lawyer if this continues.', 'Böyle devam ederse avukatımı arayacağım.', 'Wenn das so weitergeht, rufe ich meinen Anwalt an.'),
  ],
  guarded: [
    { term: 'vienna', unlockedBy: { topic: 't-violin', tier: 1 } },
    { term: 'i went', unlockedBy: { topic: 't-evening', tier: 1 } },
    { term: 'viyana', unlockedBy: { topic: 't-violin', tier: 1 } },
  ],
  topics: [
    {
      id: 't-evening', label: L('Her whereabouts that evening', 'O akşam neredeydi', 'Wo sie an dem Abend war'),
      keywords: [
        ['where', 'whereabouts', 'alibi', 'home', 'visit', 'went', 'were you', 'there', 'drive', 'car', 'jaguar', 'workshop', 'doing', 'evening', 'night', 'thursday', 'nerede', 'evdeydi', 'ziyaret', 'gittiniz', 'araba', 'atölye', 'akşam', 'wo waren', 'aufenthalt', 'zuhause', 'zu hause', 'besuch', 'besucht', 'gefahren', 'werkstatt', 'abend', 'nacht', 'donnerstag'],
        ['evening', 'night', 'thursday', 'ten', '21:', '22:', 'yesterday', 'last night', 'perşembe', 'dün', 'gece', 'abend', 'nacht', 'donnerstag', 'zehn uhr', 'gestern'],
      ],
      evidence: ['ev-cctv', 'ev-diary', 'ev-frontdoor'],
      description: 'Where Miriam was on the evening of 13 March and whether she visited the workshop.',
      tiers: [
        {
          stance: 'lie', emotion: 'irritated', statements: ['s-miriam-absent'],
          line: L(
            'I spoke to Thomas by telephone at half past seven. I was at home all evening. I’ve said this.',
            'Thomas’la yedi buçukta telefonda konuştum. Bütün akşam evdeydim. Bunu söyledim.',
            'Ich habe um halb acht mit Thomas telefoniert. Ich war den ganzen Abend zu Hause. Das habe ich bereits gesagt.',
          ),
          facts: ['Claims she only spoke to Thomas by phone at 19:30 and was home all evening'],
        },
        {
          stance: 'truth', emotion: 'irritated', requires: { presentedAny: ['ev-cctv', 'ev-diary'] }, statements: ['s-miriam-visit'], stress: 15, trust: 5,
          line: L(
            '(A thin smile, like a bidder letting a lot go.) Very well. I went to see him. A quarter to ten. He’d promised to show me my violin and then spent the visit lecturing me on contracts. He wouldn’t even let me hold it. I left at a quarter past ten. He was alive — loud, insufferable, and alive.',
            '(Mezatta pey vermekten vazgeçen birinin ince gülümsemesi.) Pekâlâ. Onu görmeye gittim. Ona çeyrek kala. Kemanımı göstereceğine söz vermişti, bütün ziyaret boyunca bana sözleşme dersi verdi. Bir kez tutmama bile izin vermedi. Onu çeyrek geçe çıktım. Yaşıyordu: bağırıyordu, çekilmezdi, ama yaşıyordu.',
            '(Ein dünnes Lächeln, wie bei einer Bieterin, die ein Los ziehen lässt.) Nun gut. Ich war bei ihm. Viertel vor zehn. Er hatte versprochen, mir meine Geige zu zeigen, und hielt mir dann einen Vortrag über Verträge. Nicht einmal halten durfte ich sie. Um Viertel nach zehn bin ich gegangen. Er lebte – laut, unerträglich und lebendig.',
          ),
          facts: ['Admits visiting the workshop about 21:45', 'Says Thomas showed her the violin and lectured her on contracts', 'Left about 22:15, Thomas alive and angry'],
        },
      ],
    },
    {
      id: 't-violin', label: L('The consignment and the buyer', 'Emanet ve alıcı', 'Die Kommission und der Käufer'),
      keywords: [['violin', 'guadagnini', 'consign', 'contract', 'sale', 'sell', 'buyer', 'vienna', 'withdraw', 'back', 'price', 'money', 'argue', 'argument', 'dispute', 'keman', 'emanet', 'konsinye', 'sözleşme', 'satış', 'alıcı', 'viyana', 'fiyat', 'tartış', 'geige', 'kommission', 'vertrag', 'verkauf', 'verkauft', 'käufer', 'wien', 'zurückziehen', 'zurück', 'preis', 'das geld', 'ihr geld', 'sein geld', 'kein geld', 'um geld', 'viel geld', 'geldes', 'geldsorgen', 'streit', 'gestritten']],
      evidence: ['ev-consignment', 'ev-diary'],
      description: 'The consignment agreement, the stalled sale, and Miriam’s other buyer.',
      tiers: [
        {
          stance: 'evasive', emotion: 'irritated',
          line: L(
            'The instrument is mine. I consigned it to Thomas fourteen months ago and he failed to sell it. I was entitled to be impatient.',
            'O çalgı benim. On dört ay önce Thomas’a emanet ettim, satamadı. Sabırsızlanmaya hakkım vardı.',
            'Das Instrument gehört mir. Ich habe es Thomas vor vierzehn Monaten in Kommission gegeben, und er hat es nicht verkauft. Ich hatte jedes Recht, ungeduldig zu sein.',
          ),
          facts: ['Says she consigned the violin fourteen months ago and Thomas failed to sell it'],
        },
        {
          stance: 'truth', emotion: 'guarded', requires: { presentedAny: ['ev-consignment', 'ev-diary', 'ev-cctv'] }, statements: ['s-miriam-buyer'], stress: 10,
          line: L(
            'I have a buyer in Vienna at two point six. I gave Thomas notice to return it. He refused to release it until the notice period ran out — thirty days, he said, as if I were a tenant. Yes, I had already promised it. That is what we argued about.',
            'Viyana’da iki milyon altı yüz bine bir alıcım var. Thomas’a ihtar çektim, kemanımı geri istedim. Süre dolmadan vermem dedi — otuz gün, kiracısıymışım gibi. Evet, söz vermiştim bile. Tartıştığımız şey buydu.',
            'Ich habe einen Käufer in Wien, zu zwei Komma sechs. Ich habe Thomas die Kündigung geschickt. Er weigerte sich, die Geige vor Ablauf der Frist herauszugeben – dreißig Tage, sagte er, als wäre ich seine Mieterin. Ja, ich hatte sie bereits versprochen. Darüber haben wir gestritten.',
          ),
          facts: ['Has a buyer in Vienna at 2.6 million', 'Gave notice; Thomas refused to release it during the 30-day notice period', 'Had already promised it to the buyer'],
        },
        {
          stance: 'truth', emotion: 'distressed', requires: { presentedAny: ['ev-copyreport', 'ev-geneva'] }, stress: 20,
          line: L(
            '(The glove she was holding falls; she does not pick it up.) A copy. … Then where is my violin, Detective? Where is my violin?',
            '(Elindeki eldiven düşer; almaz.) Kopya. … O hâlde kemanım nerede, Komiser? Kemanım nerede?',
            '(Der Handschuh, den sie hält, fällt; sie hebt ihn nicht auf.) Eine Kopie. … Wo ist dann meine Geige? Wo ist meine Geige?',
          ),
          facts: ['Did not know the violin was a copy', 'Is shocked and demands to know where the original is'],
        },
      ],
    },
    {
      id: 't-late-call', label: L('Her 23:24 call', '23:24’teki araması', 'Ihr Anruf um 23:24'),
      keywords: [['23:24', '11:24', 'later', 'call', 'called', 'phone', 'rang', 'apolog', 'missed', 'answer', 'aradı', 'arama', 'telefon', 'özür', 'açmadı', 'cevapsız', 'später', 'anruf', 'angerufen', 'telefoniert', 'das telefon', 'am telefon', 'entschuldig', 'verpasst', 'abgenommen', 'nicht ran']],
      evidence: ['ev-calllog'],
      description: 'Miriam’s unanswered call to Thomas at 23:24.',
      tiers: [
        {
          stance: 'evasive', emotion: 'guarded',
          line: L('I may have telephoned. I telephone a great many people.', 'Aramış olabilirim. Ben çok kişiyi ararım.', 'Mag sein, dass ich angerufen habe. Ich rufe sehr viele Leute an.'),
          facts: ['Is vague about whether she called later'],
        },
        {
          stance: 'truth', emotion: 'guarded', requires: { presented: ['ev-calllog'] }, statements: ['s-miriam-2324'],
          line: L(
            'I rang to apologise. Around twenty past eleven. He didn’t answer. I assumed he was sulking, and I went to bed.',
            'Özür dilemek için aradım. On biri yirmi geçe gibi. Açmadı. Küstü sandım, ben de yattım.',
            'Ich habe angerufen, um mich zu entschuldigen. Gegen zwanzig nach elf. Er ging nicht ran. Ich nahm an, er schmollt, und bin zu Bett gegangen.',
          ),
          facts: ['Called about 23:24 to apologise; no answer', 'Assumed he was sulking'],
        },
      ],
    },
    {
      id: 't-argument', label: L('The shouting', 'Bağırış', 'Das Geschrei'),
      keywords: [['shout', 'shouting', 'raised', 'voice', 'loud', 'neighbour', 'heard', 'scream', 'yell', 'angry', 'bağır', 'ses', 'komşu', 'duydu', 'kavga', 'öfke', 'geschrien', 'schreien', 'laut', 'stimme', 'nachbarin', 'gehört', 'streit', 'wütend', 'zornig']],
      evidence: ['ev-neighbour'],
      description: 'The raised woman’s voice the neighbour heard around 22:00.',
      tiers: [
        {
          stance: 'evasive', emotion: 'irritated',
          line: L('I have no idea what the neighbours heard. It is an old building.', 'Komşuların ne duyduğundan haberim yok. Eski bir bina.', 'Ich habe keine Ahnung, was die Nachbarn gehört haben. Es ist ein altes Haus.'),
          facts: ['Deflects'],
        },
        {
          stance: 'truth', emotion: 'irritated', requires: { known: { statements: ['s-miriam-visit'] } },
          line: L(
            'I raised my voice. He raised his. I’m not ashamed of it. Then I left, and that is the whole of it.',
            'Sesimi yükselttim. O da yükseltti. Utanmıyorum. Sonra çıktım, hepsi bu kadar.',
            'Ich bin laut geworden. Er auch. Ich schäme mich nicht dafür. Dann bin ich gegangen, und das ist alles.',
          ),
          facts: ['Admits raising her voice during the argument', 'Says she then left'],
        },
      ],
    },
    {
      id: 't-saw', label: L('Who else was there', 'Orada başka kim vardı', 'Wer sonst noch da war'),
      keywords: [['saw', 'see', 'someone', 'anyone', 'else', 'corridor', 'back', 'apprentice', 'leo', 'boy', 'clara', 'jonas', 'who', 'gördü', 'kimse', 'başka', 'koridor', 'çırak', 'genç', 'gesehen', 'sahen', 'jemand', 'niemand', 'sonst', 'flur', 'lehrling', 'junge']],
      description: 'Whether Miriam saw anyone else at the workshop.',
      tiers: [
        {
          stance: 'evasive', emotion: 'guarded',
          line: L('I was at home, Detective, so I saw no one.', 'Evdeydim, Komiser; dolayısıyla kimseyi görmedim.', 'Ich war zu Hause, also habe ich niemanden gesehen.'),
          facts: ['Maintains she was not there'],
        },
        {
          stance: 'truth', emotion: 'calm', requires: { known: { statements: ['s-miriam-visit'] } }, statements: ['s-miriam-saw-leo'],
          line: L(
            'Someone came in at the back while we were arguing. The apprentice, I think — young, a bicycle helmet, a bag over his shoulder. He didn’t come into the office. Skulking.',
            'Biz tartışırken arkadan biri girdi. Çırak sanırım — genç, başında bisiklet kaskı, omzunda bir çanta. Ofise girmedi. Sinsi sinsi dolaşıyordu.',
            'Während wir stritten, kam jemand hinten herein. Der Lehrling, nehme ich an – jung, Fahrradhelm, eine Tasche über der Schulter. Ins Büro kam er nicht. Er schlich herum.',
          ),
          facts: ['Saw a young man come in the back during the argument, likely the apprentice', 'He had a bicycle helmet and a bag'],
        },
      ],
    },
    {
      id: 't-clara', label: L('Clara', 'Clara', 'Clara'),
      keywords: [['clara', 'daughter', 'manager', 'halberd', 'geneva', 'kızı', 'müdür', 'cenevre', 'tochter', 'geschäftsführerin', 'genf']],
      evidence: ['ev-geneva'],
      description: 'Miriam’s view of Clara.',
      tiers: [
        {
          stance: 'truth', emotion: 'calm',
          line: L(
            'Clara is a competent bookkeeper with her father’s temper and none of his ear.',
            'Clara becerikli bir muhasebeci. Babasının huyunu almış, kulağını almamış.',
            'Clara ist eine tüchtige Buchhalterin, mit dem Temperament ihres Vaters und nichts von seinem Gehör.',
          ),
          facts: ['Thinks Clara is competent but lacks her father’s talent'],
        },
        {
          stance: 'truth', emotion: 'hostile', requires: { presented: ['ev-geneva'] },
          line: L(
            'She sold my violin. To Halberd. In September. And looked me in the eye at Christmas. I will ruin her — I will ruin her properly, Detective, through the courts. You may write that down.',
            'Kemanımı satmış. Halberd’e. Eylül’de. Sonra Noel’de gözümün içine baka baka… Onu mahvedeceğim — usulüyle mahvedeceğim, Komiser, mahkemelerde. Bunu not edebilirsiniz.',
            'Sie hat meine Geige verkauft. An Halberd. Im September. Und mir zu Weihnachten in die Augen gesehen. Ich werde sie ruinieren – gründlich, vor Gericht. Das dürfen Sie gern notieren.',
          ),
          facts: ['Is furious to learn Clara sold the violin to Halberd'],
        },
      ],
    },
    {
      // wave 4 — the false trail: on paper, his death helped her. It did not make her a killer.
      id: 't-clause', label: L('Clause nine', 'Dokuzuncu madde', 'Klausel neun'),
      keywords: [['clause', 'nine', 'seven days', 'death', 'die', 'brandl', 'lawyer', 'letter', 'madde', 'dokuz', 'yedi gün', 'ölürse', 'avukat', 'mektup', 'klausel', 'sieben tage', 'todesfall', 'stirbt', 'anwalt', 'den brief', 'der brief', 'dem brief', 'einen brief', 'briefumschlag']],
      evidence: ['ev-lawyerletter'],
      description: 'The clause that returns the violin to Miriam within seven days of the consignee’s death, and her Vienna buyer.',
      tiers: [
        {
          stance: 'evasive', emotion: 'irritated',
          line: L(
            'Clause nine is in every consignment contract in Europe, Detective. My lawyers put it in. I never read the thing twice.',
            'Dokuzuncu madde Avrupa’daki bütün konsinye sözleşmelerinde var, Komiser. Onu avukatlarım koydu. Ben o metni ikinci kez okumadım bile.',
            'Klausel neun steht in jedem Kommissionsvertrag Europas. Meine Anwälte haben sie hineingeschrieben. Ich habe das Ding nie ein zweites Mal gelesen.',
          ),
          facts: ['Says clause nine is standard and she never paid attention to it'],
        },
        {
          stance: 'truth', emotion: 'hostile', statements: ['s-miriam-clause'], stress: 10,
          line: L(
            '(She sets her gloves down, one on top of the other.) Very well. Yes. With Thomas gone I would have had my violin back in a week, and Brandl his sale. That is arithmetic, Detective, not murder. Write to Brandl if you like — he has awkward questions of his own.',
            '(Eldivenlerini üst üste koyarak bırakır.) Pekâlâ. Evet. Thomas olmasa kemanım bir haftada elime geçerdi, Brandl da satışını yapardı. Bu aritmetik, Komiser, cinayet değil. İsterseniz Brandl’a yazın — onun da kendince can sıkıcı soruları var.',
            '(Sie legt die Handschuhe ab, einen auf den anderen.) Nun gut. Ja. Ohne Thomas hätte ich meine Geige in einer Woche zurückgehabt, und Brandl seinen Verkauf. Das ist Arithmetik, kein Mord. Schreiben Sie Brandl, wenn Sie wollen – der stellt selbst unangenehme Fragen.',
          ),
          facts: ['Admits that with Thomas dead she would have had the violin back within a week', 'Her buyer is Galerie Brandl of Vienna', 'Says Brandl has been asking awkward questions'],
        },
      ],
      v2: { chips: ['f-clause-death', 'ev-lawyerletter'] },
    },
    {
      id: 't-thomas', label: L('Thomas', 'Thomas', 'Thomas'),
      keywords: [['thomas', 'kessler', 'relationship', 'know him', 'friend', 'years', 'ilişki', 'arkadaş', 'tanı', 'yıl', 'verhältnis', 'beziehung', 'kannten', 'freund', 'jahre']],
      description: 'Her relationship with Thomas.',
      tiers: [
        {
          stance: 'truth', emotion: 'grieving',
          line: L(
            'I bought my first good bow from him when I was nineteen. He was the only dealer in this city who ever told me an instrument was worse than I hoped. I will miss being told the truth.',
            'İlk iyi yayımı on dokuz yaşımda ondan aldım. Bu şehirde bir çalgının umduğumdan kötü olduğunu yüzüme söyleyen tek satıcıydı. Doğruyu söyleyen birini çok arayacağım.',
            'Meinen ersten guten Bogen habe ich mit neunzehn bei ihm gekauft. Er war der einzige Händler in dieser Stadt, der mir je gesagt hat, ein Instrument sei schlechter, als ich gehofft hatte. Es wird mir fehlen, die Wahrheit gesagt zu bekommen.',
          ),
          facts: ['Has known Thomas since she was nineteen', 'Respected his honesty'],
        },
      ],
    },
    {
      id: 't-confession', label: L('Did she kill him', 'Thomas’ı o mu öldürdü', 'Hat sie ihn getötet'),
      keywords: [['kill', 'killed', 'murder', 'did you do', 'responsible', 'confess', 'öldür', 'cinayet', 'katil', 'itiraf', 'getötet', 'ermordet', 'mord', 'umgebracht', 'waren sie es', 'gestehen', 'geständnis']],
      description: 'Direct accusation.',
      tiers: [
        {
          stance: 'truth', emotion: 'hostile',
          line: L(
            'Don’t be ridiculous. Dead, he was no use to me at all. Alive, he owed me a violin.',
            'Gülünç olmayın. Ölüsü benim hiçbir işime yaramaz. Dirisi bana bir keman borçluydu.',
            'Seien Sie nicht albern. Tot nützte er mir überhaupt nichts. Lebend schuldete er mir eine Geige.',
          ),
          facts: ['Denies it; argues his death did not help her'],
        },
      ],
    },
  ],
};
