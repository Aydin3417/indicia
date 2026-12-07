// SERVER-ONLY. Kessler Workshop — Leo Brandt. Voice: nervous, fast, rambling, apologetic, contradicts himself.
// TR: "yani", "şey", "pardon", half sentences, over-explains when scared.
// DE: jung, Füllwörter, Umgangssprache („hab“, „wegen meinem“). Eigene Wörter: so, echt, sorry.
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const leo: SuspectDef = {
  id: 'leo',
  name: 'Leo Brandt',
  age: 24,
  occupation: L('Apprentice luthier, third year', 'Çırak keman yapımcısı, üçüncü yıl', 'Geigenbaulehrling, drittes Lehrjahr'),
  relationship: L('Apprentice', 'Çırak', 'Lehrling'),
  initials: 'LB',
  portraitTone: '#33404a',
  background: 'From a small town up the coast. Third-year apprentice. Rides a bicycle everywhere. Owes about €14,000 from online poker to people who are not a bank.',
  personality: 'Nervous, eager to please, defensive, a poor liar. Talks too much when scared. Decent underneath.',
  speakingStyle: 'Fast, informal, fillers ("like", "I mean"), apologises, trails off, contradicts himself mid-sentence.',
  vulnerabilities: 'His debts. Being thought of as a thief by Jonas.',
  publicProfile: L('Third-year apprentice at Kessler Strings. Cycles to work.', 'Kessler Strings’te üçüncü yılındaki çırak. İşe bisikletle geliyor.', 'Lehrling im dritten Jahr bei Kessler Strings. Kommt mit dem Fahrrad zur Arbeit.'),
  claimedAlibi: L('Left at 18:25 and went home; gaming, then sleep.', '18:25’te çıkıp eve gitmiş; oyun oynamış, sonra uyumuş.', 'Um 18:25 Uhr gegangen und nach Hause; gezockt, dann geschlafen.'),
  actualWhereabouts: 'Went home, came back at 21:58 by the back door to steal the Sartory bow, left at 22:19, home by 22:40. Pawned the bow at 09:10 the next morning.',
  motive: 'Apparent: caught stealing. Real: none.',
  secrets: ['Stole the Sartory bow and pawned it', 'Returned to the workshop 21:58–22:19', 'Gambling debts'],
  knows: ['Thomas was arguing with an older woman around 22:00', 'Thomas was examining the Guadagnini under UV at about 22:15 and said "that’s not right"', 'Jonas made a copy of the Guadagnini last summer'],
  doesNotKnow: ['Anything after 22:19'],
  baseline: { trust: 50, stress: 45 },
  shutdownStress: 82,
  opening: L(
    'Hi. Sorry. I — is this going to take long? I already told the officers everything.',
    'Merhaba. Pardon. Şey — uzun sürecek mi bu? Memurlara her şeyi anlattım zaten.',
    'Hi. Sorry. Ich – dauert das lange? Ich hab den Beamten schon alles erzählt.',
  ),
  deflections: [
    L('Sorry, I don’t — what do you mean?', 'Pardon, ben — ne demek istiyorsunuz?', 'Sorry, ich – wie meinen Sie das?'),
    L('I, uh. I don’t know about that.', 'Ben, şey. Onu bilmiyorum.', 'Ich, äh. Davon weiß ich nichts.'),
    L('Can you ask that differently? Sorry.', 'Başka türlü sorabilir misiniz? Pardon.', 'Können Sie das anders fragen? Sorry.'),
  ],
  dismissals: [
    L('Okay? I don’t know what that is.', 'Tamam da? Ne olduğunu bilmiyorum ki.', 'Okay? Ich weiß nicht, was das ist.'),
    L('I mean — that’s not mine. I don’t know.', 'Yani — o benim değil. Bilmiyorum.', 'Also – das ist nicht meins. Keine Ahnung.'),
    L('Sorry, what — is that supposed to be about me? Because it’s, like, not.', 'Pardon, ne — bu benimle mi ilgili şimdi? Çünkü, şey, değil.', 'Sorry, was – soll das jetzt was mit mir zu tun haben? Weil, so, hat es nicht.'),
    L('I’ve literally never seen that. Okay, maybe once. But not like that.', 'Onu hayatımda görmedim. Tamam, belki bir kere. Ama öyle değil.', 'Das hab ich echt noch nie gesehen. Okay, vielleicht einmal. Aber nicht so.'),
    L('(He laughs, too loud.) That’s random. That’s really random.', '(Fazla yüksek sesle güler.) Bu çok alakasız. Gerçekten alakasız.', '(Er lacht, zu laut.) Das hat doch nichts miteinander zu tun. Echt nicht.'),
    L('Can we — can we talk about something that’s actually about me?', 'Şey — gerçekten benimle ilgili bir şey konuşabilir miyiz?', 'Können wir – können wir über was reden, das wirklich mit mir zu tun hat?'),
  ],
  resists: [
    L('Okay, that — okay. That looks bad. But it’s not — you don’t have the whole thing.', 'Tamam, bu — tamam. Kötü görünüyor. Ama öyle değil — elinizde olayın tamamı yok.', 'Okay, das – okay. Das sieht schlecht aus. Aber es ist nicht – Sie haben nicht das Ganze.'),
    L('(He talks faster.) That could be anyone, right? Like, technically?', '(Hızlı hızlı konuşmaya başlar.) Bu herkes olabilir, değil mi? Yani teknik olarak?', '(Er redet schneller.) Das könnte jeder sein, oder? So, rein technisch?'),
    L('I’m not saying anything until you — no. No.', 'Siz şey yapmadan hiçbir şey söylemiyorum — yok. Yok.', 'Ich sag gar nichts, bis Sie – nein. Nein.'),
  ],
  pushback: [
    L('Whoa — okay, you can’t just say that. I didn’t do anything to him.', 'Ya — dur, öyle diyemezsiniz. Ben ona hiçbir şey yapmadım.', 'Wow – okay, das können Sie nicht einfach sagen. Ich hab ihm nichts getan.'),
    L('I’m not — can I have a lawyer or something? Is that a thing?', 'Ben şey — avukat falan isteyebilir miyim? Öyle bir hakkım var mı?', 'Ich bin nicht – kann ich einen Anwalt haben oder so? Geht das?'),
  ],
  shutdownLines: [
    L('I can’t — I need some water.', 'Yapamıyorum — biraz su lazım.', 'Ich kann nicht – ich brauch Wasser.'),
    L('I’m not saying anything else right now. Sorry.', 'Şu an başka bir şey söylemiyorum. Pardon.', 'Ich sag jetzt nichts mehr. Sorry.'),
  ],
  guarded: [
    { term: 'took the bow', unlockedBy: { topic: 't-bow', tier: 1 } },
    { term: 'pawn', unlockedBy: { topic: 't-bow', tier: 1 } },
    { term: 'went back', unlockedBy: { topic: 't-evening', tier: 1 } },
    { term: 'rehin', unlockedBy: { topic: 't-bow', tier: 1 } },
  ],
  topics: [
    {
      id: 't-evening', label: L('His whereabouts that evening', 'O akşam neredeydi', 'Wo er an dem Abend war'),
      keywords: [
        ['where', 'whereabouts', 'alibi', 'home', 'went', 'were you', 'back', 'return', 'bike', 'bicycle', 'cycle', 'charger', 'doing', 'left', 'leave', 'evening', 'night', 'thursday', 'nerede', 'evdeydi', 'döndü', 'bisiklet', 'şarj', 'akşam', 'gittin', 'wo warst', 'wo waren', 'zuhause', 'zu hause', 'zurück', 'zurückgekommen', 'fahrrad', 'rad gefahren', 'ladekabel', 'abend', 'nacht', 'gegangen'],
        ['evening', 'night', 'thursday', 'ten', '21:', '22:', 'yesterday', 'last night', 'workshop', 'perşembe', 'dün', 'gece', 'atölye', 'abend', 'nacht', 'donnerstag', 'zehn uhr', 'gestern', 'werkstatt'],
      ],
      evidence: ['ev-accesslog', 'ev-cctv', 'ev-tracks'],
      description: 'Where Leo was on the evening of 13 March and whether he returned to the workshop.',
      tiers: [
        {
          stance: 'lie', emotion: 'anxious', statements: ['s-leo-left'],
          line: L(
            'I left at like twenty-five past six and went home. Played some games, went to sleep. That’s it. Boring.',
            'Altıyı yirmi beş geçe falan çıktım, eve gittim. Biraz oyun oynadım, yattım. Bu kadar. Sıkıcı yani.',
            'Ich bin so um fünfundzwanzig nach sechs los und nach Hause. Bisschen gezockt, schlafen gegangen. Das war’s. Langweilig.',
          ),
          facts: ['Claims he left 18:25, went home and stayed there'],
        },
        {
          stance: 'partial', emotion: 'anxious', requires: { presentedAny: ['ev-accesslog', 'ev-cctv', 'ev-tracks'] }, statements: ['s-leo-return'], stress: 15, trust: -5,
          line: L(
            '(He laughs, too loud, then stops.) Okay. Okay. I went back. Around ten, for my charger. In and out in like twenty minutes. Thomas was in the office arguing with some woman — not Clara, older, kind of posh. When I left he was at his bench. He was fine. Totally fine.',
            '(Fazla yüksek sesle güler, sonra susar.) Tamam. Tamam. Geri döndüm. Saat on gibi, şarj aletim için. Yirmi dakikada girip çıktım. Thomas ofiste bir kadınla tartışıyordu — Clara değil, daha yaşlı, böyle kibar, havalı bir ses. Ben çıkarken tezgâhının başındaydı. İyiydi. Gayet iyiydi yani.',
            '(Er lacht, zu laut, dann hört er auf.) Okay. Okay. Ich bin zurück. Gegen zehn, wegen meinem Ladekabel. Rein und raus in so zwanzig Minuten. Thomas war im Büro und hat mit irgendeiner Frau gestritten – nicht Clara, älter, so vornehm. Als ich ging, saß er an seiner Werkbank. Ihm ging’s gut. Total gut.',
          ),
          facts: ['Admits returning around 22:00, claims it was for a charger', 'Heard Thomas arguing with an older, well-spoken woman in the office', 'Says Thomas was at his bench and fine when he left'],
        },
      ],
    },
    {
      id: 't-bow', label: L('The missing Sartory bow', 'Kayıp Sartory yay', 'Der verschwundene Sartory-Bogen'),
      keywords: [['bow', 'sartory', 'cabinet', 'missing', 'steal', 'stole', 'stolen', 'theft', 'pawn', 'took', 'money', 'debt', 'owe', 'gambl', 'poker', 'yay', 'vitrin', 'kayıp', 'çaldın', 'çalın', 'hırsız', 'rehin', 'borç', 'kumar', 'bogen', 'fehlt', 'vermisst', 'gestohlen', 'geklaut', 'diebstahl', 'pfandhaus', 'pfandleih', 'pfandschein', 'verpfändet', 'genommen', 'das geld', 'ihr geld', 'sein geld', 'kein geld', 'um geld', 'viel geld', 'geldes', 'geldsorgen', 'schulden', 'glücksspiel', 'gespielt']],
      evidence: ['ev-bowcabinet', 'ev-pawn'],
      description: 'The Sartory bow missing from the display cabinet, and Leo’s debts.',
      tiers: [
        {
          stance: 'lie', emotion: 'anxious', statements: ['s-leo-bow-deny'],
          line: L(
            'No idea. Maybe Thomas sold it? He moved stock around all the time. I don’t really touch the cabinet.',
            'Hiç bilmiyorum. Belki Thomas satmıştır? Mal yerini hep değiştirirdi. Ben o vitrine pek dokunmam yani.',
            'Keine Ahnung. Vielleicht hat Thomas ihn verkauft? Er hat dauernd Ware umgeräumt. Ich fass die Vitrine eigentlich nicht an.',
          ),
          facts: ['Denies knowing anything about the bow', 'Suggests Thomas may have sold it'],
        },
        {
          stance: 'truth', emotion: 'distressed', requires: { presented: ['ev-pawn'] }, statements: ['s-leo-bow'], stress: 10, trust: 10,
          line: L(
            '(His voice cracks on the first word.) … I took it. I owe some people — like, actual people. I was going to get it back before anyone noticed, I swear. That’s the only reason I went back. I would never hurt him. He was fine when I left. Please.',
            '(Daha ilk kelimede sesi çatlar.) … Ben aldım. Birilerine borcum var — yani resmen gerçek insanlara. Kimse fark etmeden geri alacaktım, yemin ederim. O gece tek dönme sebebim buydu. Ona asla zarar vermezdim. Ben çıkarken iyiydi. Lütfen.',
            '(Beim ersten Wort bricht seine Stimme.) … Ich hab ihn genommen. Ich schulde Leuten Geld – so, echten Leuten. Ich wollte ihn zurückholen, bevor es jemand merkt, ich schwör’s. Nur deshalb bin ich zurück. Ich würde ihm nie was tun. Als ich ging, ging’s ihm gut. Bitte.',
          ),
          facts: ['Admits taking the Sartory bow and pawning it', 'Owes money to unofficial lenders', 'Says that was the only reason he went back', 'Says Thomas was fine when he left'],
        },
      ],
    },
    {
      id: 't-violin', label: L('What Thomas was doing at his bench', 'Thomas tezgâhında ne yapıyordu', 'Was Thomas an der Werkbank tat'),
      keywords: [['violin', 'guadagnini', 'uv', 'lamp', 'light', 'bench', 'doing', 'saw', 'see', 'look', 'examining', 'muttering', 'said', 'keman', 'lamba', 'ışık', 'tezgâh', 'gördün', 'baktı', 'söyledi', 'geige', 'lampe', 'licht', 'werkbank', 'gesehen', 'gemacht', 'geschaut', 'untersucht', 'gemurmelt', 'gesagt']],
      evidence: ['ev-uvlamp', 'ev-note', 'ev-violin'],
      description: 'What Leo saw Thomas doing at his bench as he left around 22:15.',
      tiers: [
        {
          stance: 'evasive', emotion: 'guarded',
          line: L(
            'I don’t really get to touch the Guadagnini. That’s a Thomas thing.',
            'Guadagnini’ye pek elimi sürdürmezler. O Thomas’ın işi.',
            'Die Guadagnini darf ich eigentlich nie anfassen. Das ist so ein Thomas-Ding.',
          ),
          facts: ['Says he never handles the Guadagnini'],
        },
        {
          stance: 'truth', emotion: 'calm', requires: { known: { statements: ['s-leo-return'] } }, statements: ['s-leo-uv'],
          line: L(
            'He had the big violin under the UV lamp. Holding the scroll up close. And he said, out loud, to nobody — "That’s not right. That’s not right at all." I thought he meant the varnish had got damaged or something. Then I left.',
            'Büyük kemanı morötesi lambanın altına koymuştu. Salyangozunu gözüne iyice yaklaştırmıştı. Sonra kimseye değil, sesli sesli — “Bu o değil… Bu hiç o değil” dedi. Ne demek istediğini anlamadım; verniğe bir şey oldu sandım. Sonra çıktım.',
            'Er hatte die große Geige unter der UV-Lampe. Die Schnecke ganz nah vorm Gesicht. Und er sagte, laut, zu niemandem – „Das stimmt nicht. Das stimmt überhaupt nicht.“ Ich dachte, der Lack ist beschädigt oder so. Dann bin ich gegangen.',
          ),
          facts: ['Saw Thomas examining the Guadagnini under the UV lamp around 22:15', 'Heard him say "That’s not right"'],
        },
      ],
    },
    {
      id: 't-copy', label: L('Jonas’s copy', 'Jonas’ın kopyası', 'Jonas’ Kopie'),
      keywords: [['copy', 'replica', 'study', 'jonas', 'made', 'commission', 'fake', 'kopya', 'sahte', 'yaptı', 'ısmarla', 'kopie', 'nachbau', 'gebaut', 'auftrag', 'fälschung']],
      description: 'Whether Leo knows of any copy of the Guadagnini.',
      tiers: [
        {
          stance: 'truth', emotion: 'calm', statements: ['s-leo-copy'],
          line: L(
            'Oh — Jonas made one last summer. A study copy of the Guadagnini. It was on his bench for weeks, it was gorgeous, honestly you couldn’t tell. Then one day it was gone. He said it went to a client.',
            'Ha — Jonas geçen yaz bir tane yapmıştı. Guadagnini’nin çalışma kopyası. Haftalarca tezgâhında durdu, harikaydı, inanın ayırt edemezdiniz. Sonra bir gün yok oldu. Bir müşteriye gitti dedi.',
            'Ach – Jonas hat letzten Sommer eine gemacht. Eine Studienkopie von der Guadagnini. Die lag wochenlang auf seiner Werkbank, wunderschön, ehrlich, man hat keinen Unterschied gesehen. Dann war sie eines Tages weg. Er sagte, sie ging an einen Kunden.',
          ),
          facts: ['Jonas made a study copy of the Guadagnini last summer', 'It was on his bench for weeks then went to a client'],
        },
      ],
    },
    {
      id: 't-clara', label: L('Clara', 'Clara', 'Clara'),
      keywords: [['clara', 'daughter', 'manager', 'boss', 'kızı', 'müdür', 'patron', 'tochter', 'geschäftsführerin', 'chefin']],
      description: 'Leo’s view of Clara.',
      tiers: [
        {
          stance: 'truth', emotion: 'calm',
          line: L(
            'Clara’s okay. Stressed. Like, always on the phone with the bank, door closed. Thomas never noticed. He only notices wood.',
            'Clara iyidir. Gergin ama. Hep bankayla telefonda, kapı kapalı. Thomas hiç fark etmezdi. O sadece ahşabı fark eder.',
            'Clara ist okay. Gestresst. So, ständig mit der Bank am Telefon, Tür zu. Thomas hat das nie gemerkt. Der merkt nur Holz.',
          ),
          facts: ['Clara often on the phone with the bank behind closed doors', 'Thomas did not notice'],
        },
      ],
    },
    {
      id: 't-thomas', label: L('Thomas', 'Thomas', 'Thomas'),
      keywords: [['thomas', 'relationship', 'teacher', 'like him', 'boss', 'person', 'usta', 'hoca', 'ilişki', 'nasıl biri', 'verhältnis', 'beziehung', 'lehrer', 'meister', 'mochtest', 'was für ein mensch']],
      description: 'Leo’s relationship with Thomas.',
      tiers: [
        {
          stance: 'truth', emotion: 'grieving',
          line: L(
            'He was scary. Like, he’d make you redo a bridge five times without saying why. But he once drove me home in a storm and didn’t say a word about it after. He was… yeah.',
            'İnsanı korkuturdu. Yani bir köprüyü nedenini söylemeden beş kere yeniden yaptırırdı. Ama bir keresinde fırtınada beni arabayla eve bıraktı, sonra bir kere bile lafını etmedi. Öyle biriydi… işte.',
            'Er war unheimlich. So, er ließ einen einen Steg fünfmal neu machen, ohne zu sagen, warum. Aber einmal hat er mich im Sturm nach Hause gefahren und danach kein Wort darüber verloren. Er war … ja.',
          ),
          facts: ['Found Thomas strict but quietly kind'],
        },
      ],
    },
    {
      id: 't-confession', label: L('Did he kill Thomas', 'Thomas’ı o mu öldürdü', 'Hat er Thomas getötet'),
      keywords: [['kill', 'killed', 'murder', 'did you do', 'responsible', 'hurt', 'öldür', 'cinayet', 'katil', 'zarar', 'getötet', 'ermordet', 'mord', 'umgebracht', 'warst du es', 'waren sie es', 'verletzt', 'wehgetan']],
      description: 'Direct accusation.',
      tiers: [
        {
          stance: 'truth', emotion: 'distressed',
          line: L(
            'What? No! No. I — okay, I’ve done stupid stuff, but no. Never. He was alive. He was alive when I left.',
            'Ne? Hayır! Hayır. Ben — tamam, aptalca şeyler yaptım ama hayır. Asla. Yaşıyordu. Ben çıkarken yaşıyordu.',
            'Was? Nein! Nein. Ich – okay, ich hab dumme Sachen gemacht, aber nein. Niemals. Er hat gelebt. Er hat gelebt, als ich ging.',
          ),
          facts: ['Denies it vehemently; insists Thomas was alive when he left'],
        },
      ],
    },
  ],
};
