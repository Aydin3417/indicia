// SERVER-ONLY. Ash and Glaze — the three people in the interview room, written inline (v1 tiers + v2 claim cards).
//   Selma: hides a borrowed kiln and a forbidden heater; afraid she started the fire. Breaks on her own pots.
//   Bram:  hides a crate of his mother's rejects; covers for Selma, Selma for him. Breaks on the camera, then the shelf.
//   Oskar: the landlord. Charming, patient, never raises his voice; every lie is a document he wrote himself.
// Breakable claims carry a small "tell" in their (free) press line, so an attentive player knows where to push.
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const selma: SuspectDef = {
  id: 'selma',
  name: 'Selma Aydın',
  age: 29,
  occupation: L('Studio assistant, Vos Ceramics', 'Atölye asistanı, Vos Seramik', 'Werkstattassistentin, Vos Ceramics'),
  relationship: L('Agnes’s assistant for four years; has her own key and the Unit 4 code', 'Dört yıldır Agnes’in asistanı; kendi anahtarı ve 4 numaranın şifresi var', 'Seit vier Jahren Agnes’ Assistentin; hat einen eigenen Schlüssel und den Code von Nr. 4'),
  initials: 'SA',
  portraitTone: '#4f4237',
  background: 'From İzmir; came to Hallstedt for art school and stayed. Four years as Agnes Vos’s assistant: mixes her glazes, loads and fires her kiln, is never credited.',
  personality: 'Proud, quick, defensive; warm once she stops being afraid. Believes she may have caused the fire.',
  speakingStyle: 'Precise about clay and kilns, clipped about herself. Short sentences when scared.',
  vulnerabilities: 'Her career: being blamed for the fire, or caught using Agnes’s kiln without leave, would end it.',
  publicProfile: L('Ceramicist from İzmir, trained in Hallstedt. Mixes Agnes’s glazes and runs her kiln.', 'İzmirli seramikçi, Hallstedt’te okudu. Agnes’in sırlarını hazırlar, fırınını o çalıştırır.', 'Keramikerin aus İzmir, in Hallstedt ausgebildet. Mischt Agnes’ Glasuren und fährt ihren Ofen.'),
  claimedAlibi: L('Left with Agnes at 18:30; home all night.', '18:30’da Agnes’le çıkmış; bütün gece evdeymiş.', 'Um 18:30 mit Agnes gegangen; die ganze Nacht zu Hause.'),
  actualWhereabouts: 'Back at the studio 21:15–00:40 firing her own pots; used the heater by the glaze bench, put it back unplugged at 00:40. Home by 01:15.',
  motive: 'None for a fire. A grudge against Agnes for refusing her a shelf in the kiln.',
  secrets: ['Fired six pots for the Nordic Young Ceramics prize in Agnes’s kiln without leave', 'Used the banned heater to dry them', 'Saw Bram take a crate of seconds; they agreed to keep quiet'],
  knows: ['The heater was unplugged in its corner at 00:40', 'Dahl spent fifteen minutes at the smoke alarm on Friday and asked about weekends'],
  doesNotKnow: ['Who came at 01:36', 'That the alarm had no battery'],
  baseline: { trust: 45, stress: 40 },
  shutdownStress: 85,
  opening: L('I haven’t slept since the fire. Ask quickly.', 'Yangından beri gözümü kırpmadım. Çabuk sorun.', 'Ich habe seit dem Feuer nicht geschlafen. Fragen Sie schnell.'),
  deflections: [L('Say it plainly. I’m tired.', 'Düz söyleyin. Yorgunum.', 'Sagen Sie es geradeheraus. Ich bin müde.'), L('Ask me about the kiln. The kiln I can answer for.', 'Bana fırını sorun. Fırının hesabını veririm.', 'Fragen Sie mich nach dem Ofen. Für den Ofen stehe ich gerade.')],
  dismissals: [
    L('I don’t see what that has to do with me.', 'Bunun benimle ne ilgisi var, anlamadım.', 'Ich sehe nicht, was das mit mir zu tun hat.'),
    L('(She folds her arms.) So?', '(Kollarını kavuşturur.) Yani?', '(Sie verschränkt die Arme.) Und?'),
    L('You’re fishing.', 'Ağzımdan laf almaya çalışıyorsunuz.', 'Sie stochern im Nebel.'),
    L('I mix glazes, Detective. I don’t read minds.', 'Ben sır hazırlarım Komiser, müneccim değilim.', 'Ich mische Glasuren. Gedanken lesen kann ich nicht.'),
    L('You came all this way on a Saturday for that?', 'Cumartesi cumartesi bunun için mi geldiniz?', 'Dafür sind Sie an einem Samstag extra hergekommen?'),
    L('That’s still raw, Detective. Fire it and come back.', 'Bu daha çiğ, Komiser. Bir pişirin, öyle gelin.', 'Das ist noch roh. Brennen Sie es, dann kommen Sie wieder.'),
  ],
  resists: [
    L('(Her eyes stay on it.) That doesn’t prove anything. Not yet.', '(Gözünü ondan ayırmıyor.) Bu bir şey kanıtlamaz. Henüz değil.', '(Ihr Blick bleibt daran hängen.) Das beweist nichts. Noch nicht.'),
    L('Half-fired. Push it now and it cracks.', 'Yarım pişmiş bu. Şimdi zorlarsanız çatlar.', 'Halb gebrannt. Wenn Sie jetzt drücken, reißt es.'),
  ],
  pushback: [L('Don’t shout at me. I’ve had enough shouting for one week.', 'Bana bağırmayın. Bu hafta bana yetecek kadar bağırıldı.', 'Schreien Sie mich nicht an. Ich bin diese Woche genug angeschrien worden.')],
  shutdownLines: [L('I’m done. I need to sleep.', 'Bu kadar. Uyumam lazım.', 'Ich kann nicht mehr. Ich muss schlafen.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('Her night', 'O gece', 'Ihre Nacht'),
      keywords: [['night', 'home', 'evening', 'left', 'where', 'kiln', 'gece', 'ev', 'akşam', 'çıktı', 'nerede', 'fırın', 'nacht', 'zuhause', 'zu hause', 'abend', 'gegangen', 'wo waren', 'brennofen', 'ofen']],
      description: 'Where Selma was on Friday night and what she did at the studio.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-selma-home'],
          line: L(
            'I locked up with Agnes at half past six and cycled home. I was asleep when Bram rang me about the fire.',
            'Altı buçukta Agnes’le birlikte kapattık, bisikletle eve gittim. Bram yangını haber vermek için aradığında uyuyordum.',
            'Ich habe um halb sieben mit Agnes abgeschlossen und bin mit dem Rad nach Hause. Ich habe geschlafen, als Bram mich wegen des Feuers anrief.',
          ),
          facts: ['Claims she left with Agnes at 18:30 and slept at home'],
          claims: [{
            id: 'c-selma-home', text: L('I left with Agnes at half past six.', 'Altı buçukta Agnes’le çıktım.', 'Ich bin um halb sieben mit Agnes gegangen.'),
            anchor: L('I locked up with Agnes at half past six and cycled home.', 'Altı buçukta Agnes’le birlikte kapattık, bisikletle eve gittim.', 'Ich habe um halb sieben mit Agnes abgeschlossen und bin mit dem Rad nach Hause.'),
            press: { line: L('Pasta, a film, bed. (She answers the floor, not you.)', 'Makarna, bir film, yatak. (Sana değil, yere cevap veriyor.)', 'Nudeln, ein Film, ins Bett. (Sie antwortet dem Boden, nicht Ihnen.)') },
            breaks: [{ by: ['f-sa-pots', 'ev-kilnpots', 'f-bike-0044'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'anxious', statements: ['s-selma-back'], stress: 20,
          line: L(
            '(She closes her eyes.) Fine. I came back at a quarter past nine. Six pots for the Nordic Young Ceramics prize — deadline Monday, and Agnes wouldn’t give me one shelf in her kiln. I fired them and left at twenty to one. The kiln was perfect. I didn’t touch anything else.',
            '(Gözlerini kapatır.) Peki. Dokuzu çeyrek geçe geri geldim. Kuzey Genç Seramik Ödülü için altı parça — son gün pazartesi, Agnes de fırınında bana tek bir raf vermedi. Pişirdim, bire yirmi kala çıktım. Fırın kusursuzdu. Başka hiçbir şeye dokunmadım.',
            '(Sie schließt die Augen.) Gut. Ich bin um Viertel nach neun zurückgekommen. Sechs Stücke für den Nordischen Nachwuchspreis Keramik – Einsendeschluss Montag, und Agnes gab mir kein einziges Fach in ihrem Ofen. Ich habe sie gebrannt und bin um zwanzig vor eins gegangen. Der Ofen lief tadellos. Sonst habe ich nichts angefasst.',
          ),
          facts: ['Admits she came back at 21:15 to fire her own pots', 'Says she left at 00:40 and touched nothing else'],
          claims: [
            {
              id: 'c-selma-prize', text: L('I came back to fire six pots for the prize in Agnes’s kiln.', 'Ödül için altı parçamı Agnes’in fırınında pişirmeye geri geldim.', 'Ich kam zurück, um in Agnes’ Ofen sechs Stücke für den Preis zu brennen.'),
              anchor: L('Six pots for the Nordic Young Ceramics prize', 'Kuzey Genç Seramik Ödülü için altı parça', 'Sechs Stücke für den Nordischen Nachwuchspreis Keramik'),
              facts: ['f-selma-kiln'],
            },
            {
              id: 'c-selma-perfect', text: L('The kiln was perfect when I left at twenty to one.', 'Bire yirmi kala çıktığımda fırın kusursuzdu.', 'Als ich um zwanzig vor eins ging, lief der Ofen tadellos.'),
              anchor: L('left at twenty to one. The kiln was perfect.','bire yirmi kala çıktım. Fırın kusursuzdu.', 'bin um zwanzig vor eins gegangen. Der Ofen lief tadellos.'),
              press: { line: L('Programme ending at five to one, door shut, vents closed. I know that kiln better than she does.', 'Program bire beş kala bitecekti, kapak kapalı, hava delikleri kapalı. O fırını ondan iyi bilirim.', 'Programmende um fünf vor eins, Tür zu, Klappen zu. Ich kenne diesen Ofen besser als sie.'), facts: ['f-selma-programme'] },
            },
            {
              id: 'c-selma-touched', text: L('I didn’t touch anything else in the studio.', 'Atölyede başka hiçbir şeye dokunmadım.', 'Sonst habe ich in der Werkstatt nichts angefasst.'),
              anchor: L('I didn’t touch anything else.', 'Başka hiçbir şeye dokunmadım.', 'Sonst habe ich nichts angefasst.'),
              press: { line: L('Why would I? (Her eyes go to the sink corner and back.)', 'Neden dokunayım? (Gözü lavabo köşesine kayıp geri döner.)', 'Warum sollte ich? (Ihr Blick geht zur Spülenecke und zurück.)') },
              breaks: [{ by: ['f-heater-plugged', 'f-heater-home', 'ev-heater'] }],
            },
          ],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-selma-heater'], stress: 15,
          line: L(
            '(Quietly.) The heater. I dragged it out to dry my pots faster — by the glaze bench, nowhere near the racks, I’m not stupid. At twenty to one I unplugged it and pushed it back into its corner by the sink. Vallahi — I swear on my mother. If it started that fire then I —',
            '(Sessizce.) Isıtıcı. Parçalarım çabuk kurusun diye çıkardım — sır tezgâhının yanına, rafların yakınına bile değil, aptal değilim. Bire yirmi kala fişini çektim, lavabonun yanındaki köşesine geri ittim. Valla, anamın başı üstüne yemin ederim. O yangını o çıkardıysa ben —',
            '(Leise.) Der Radiator. Ich habe ihn rausgezogen, damit meine Stücke schneller trocknen – an den Glasurtisch, weit weg von den Regalen, ich bin nicht dumm. Um zwanzig vor eins habe ich den Stecker gezogen und ihn zurück in seine Ecke an der Spüle geschoben. Vallahi – beim Leben meiner Mutter. Wenn er das Feuer gemacht hat, dann bin ich –',
          ),
          facts: ['Used the heater by the glaze bench; unplugged it and returned it to its corner at 00:40'],
          claims: [{
            id: 'c-selma-corner', text: L('At twenty to one I unplugged the heater and put it back in its corner.', 'Bire yirmi kala ısıtıcının fişini çekip köşesine koydum.', 'Um zwanzig vor eins habe ich den Radiator ausgesteckt und in seine Ecke zurückgestellt.'),
            anchor: L('At twenty to one I unplugged it and pushed it back into its corner by the sink.', 'Bire yirmi kala fişini çektim, lavabonun yanındaki köşesine geri ittim.', 'Um zwanzig vor eins habe ich den Stecker gezogen und ihn zurück in seine Ecke an der Spüle geschoben.'),
            facts: ['f-heater-corner'],
          }],
        },
      ],
      v2: {},
    },
    {
      id: 't-agnes', label: L('Agnes', 'Agnes', 'Agnes'),
      keywords: [['agnes', 'boss', 'work', 'job', 'patron', 'iş', 'çalış', 'chefin', 'arbeit', 'gearbeitet', 'stelle']],
      description: 'Selma on working for Agnes Vos.',
      tiers: [{
        stance: 'truth', emotion: 'irritated', revealsEvidence: ['ev-voicemail'],
        line: L(
          'She’s the best potter in this country and the hardest person to work for. Four years I’ve mixed her glazes. She still introduces me as “the girl”. She left me a message on Friday night — here. That’s her.',
          'Bu ülkenin en iyi seramikçisi, birlikte çalışılması en zor insanı. Dört yıldır sırlarını ben hazırlıyorum. Beni hâlâ “kız” diye tanıştırıyor. Cuma akşamı bana bir mesaj bıraktı — buyurun. Dinleyin, bu o.',
          'Sie ist die beste Töpferin dieses Landes und der schwierigste Mensch, für den man arbeiten kann. Vier Jahre mische ich ihre Glasuren. Sie stellt mich immer noch als „das Mädchen“ vor. Freitagabend hat sie mir eine Nachricht hinterlassen – hier. Das ist sie.',
        ),
        facts: ['Resents Agnes but admires her work', 'Plays Agnes’s Friday-night voicemail'],
        claims: [{
          id: 'c-selma-agnes', text: L('Agnes is the best potter in the country and the hardest to work for.', 'Agnes ülkenin en iyi seramikçisi ve birlikte çalışılması en zor insan.', 'Agnes ist die beste Töpferin im Land und die schwierigste Chefin.'),
          press: { line: L('Forty pieces on those racks. I mixed every glaze. You think I’d burn that?', 'O raflarda kırk parça vardı. Her birinin sırrını ben hazırladım. Onu yakacağımı mı sanıyorsunuz?', 'Vierzig Stücke auf diesen Regalen. Jede Glasur habe ich gemischt. Glauben Sie, ich verbrenne das?') },
        }],
      }],
    },
    {
      id: 't-bram', label: L('Bram', 'Bram', 'Bram'),
      keywords: [['bram', 'son', 'van', 'oğlu', 'minibüs', 'sohn', 'lieferwagen']],
      description: 'Whether Selma saw Bram at the studio that night.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-selma-nobram'],
          line: L('Bram does the shop. We don’t talk much. I didn’t see anyone that night.', 'Bram dükkâna bakar. Pek konuşmayız. O gece kimseyi görmedim.', 'Bram macht den Laden. Wir reden nicht viel. Ich habe in der Nacht niemanden gesehen.'),
          facts: ['Says she saw nobody that night'],
          claims: [{
            id: 'c-selma-nobody', text: L('I didn’t see anyone that night.', 'O gece kimseyi görmedim.', 'Ich habe in der Nacht niemanden gesehen.'),
            press: { line: L('Nobody. (She picks at the dried clay under a nail.)', 'Kimseyi. (Tırnağının altındaki kurumuş çamuru kazır.)', 'Niemanden. (Sie kratzt sich getrockneten Ton unter einem Nagel hervor.)') },
            breaks: [{ by: ['f-van-in', 'f-bram-seconds', 'ev-ostkai'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned',
          line: L(
            'He came at twenty past eleven with the van and took a crate off the seconds shelf. He saw the kiln running; I saw the crate. He said if I didn’t tell Agnes, he wouldn’t either. That’s all it was.',
            'Gece on biri yirmi geçe minibüsle geldi, ıskarta rafından bir kasa aldı. O, fırının çalıştığını gördü; ben de kasayı. Sen Agnes’e söylemezsen ben de söylemem dedi. Hepsi bu.',
            'Er kam um zwanzig nach elf mit dem Transporter und nahm eine Kiste aus dem Ausschussregal. Er sah den Ofen laufen, ich sah die Kiste. Er sagte, wenn ich Agnes nichts sage, sagt er auch nichts. Mehr war da nicht.',
          ),
          facts: ['Saw Bram take a crate of seconds at 23:20; they agreed to stay quiet'],
          claims: [{ id: 'c-selma-deal', text: L('Bram came at twenty past eleven for a crate of seconds; we agreed to keep quiet.', 'Bram on biri yirmi geçe bir kasa ıskarta için geldi; ikimiz de susmaya karar verdik.', 'Bram kam um zwanzig nach elf wegen einer Kiste Ausschuss; wir haben vereinbart zu schweigen.'), facts: ['f-selma-saw-bram'] }],
        },
      ],
      v2: { chips: ['f-van-in', 'f-gate-2318', 'f-crate-gap', 'ev-ostkai'] },
    },
    {
      id: 't-prize', label: L('The prize', 'Ödül', 'Der Preis'),
      keywords: [['prize', 'competition', 'nordic', 'entry', 'form', 'ödül', 'yarışma', 'başvuru', 'form', 'preis', 'wettbewerb', 'bewerbung', 'einreichung', 'formular']],
      description: 'Selma’s entry for the Nordic Young Ceramics prize.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'The Nordic Young Ceramics prize. Six pieces, deadline Monday noon. The entry form was on the glaze bench, filled in, waiting for the photographs. It’s ash now, like everything else on that bench.',
          'Kuzey Genç Seramik Ödülü. Altı parça, son gün pazartesi öğlen. Başvuru formu doldurulmuş hâlde sır tezgâhının üstünde, fotoğrafları bekliyordu. O tezgâhtaki her şey gibi o da artık kül.',
          'Der Nordische Nachwuchspreis Keramik. Sechs Stücke, Einsendeschluss Montagmittag. Das Formular lag ausgefüllt auf dem Glasurtisch und wartete auf die Fotos. Jetzt ist es Asche, wie alles auf diesem Tisch.',
        ),
        facts: ['Her filled-in prize entry form lay on the glaze bench and burned'],
        claims: [{
          id: 'c-selma-form', text: L('My entry form was on the glaze bench. It burned.', 'Başvuru formum sır tezgâhının üstündeydi. Yandı.', 'Mein Anmeldeformular lag auf dem Glasurtisch. Es ist verbrannt.'),
          anchor: L('The entry form was on the glaze bench, filled in, waiting for the photographs.', 'Başvuru formu doldurulmuş hâlde sır tezgâhının üstünde, fotoğrafları bekliyordu.', 'Das Formular lag ausgefüllt auf dem Glasurtisch und wartete auf die Fotos.'),
          press: {
            line: L('Name, the six titles, “fired at Vos Ceramics”. Anyone who stood at that bench could read it.', 'Adım, altı parçanın adı, “Vos Seramik’te pişirildi”. O tezgâhın başında duran herkes okuyabilirdi.', 'Name, die sechs Titel, „gebrannt bei Vos Ceramics“. Jeder, der an diesem Tisch stand, konnte es lesen.'),
            facts: ['f-prize-form'],
          },
        }],
      }],
      v2: { chips: ['f-sa-pots', 'f-selma-kiln'] },
    },
    {
      id: 't-friday', label: L('Friday afternoon', 'Cuma öğleden sonra', 'Freitagnachmittag'),
      keywords: [['friday', 'inspection', 'ladder', 'alarm', 'dahl', 'cuma', 'denetim', 'merdiven', 'freitag', 'begehung', 'inspektion', 'kontrolle', 'leiter', 'rauchmelder']],
      description: 'What Selma saw of the landlord’s inspection on Friday.',
      tiers: [{
        stance: 'truth', emotion: 'anxious', statements: ['s-selma-ladder'],
        line: L(
          'Mr Dahl came for his “safety inspection” at three. Fifteen minutes up a ladder at the smoke alarm, then down with his hands in his pockets. He asked me, very friendly, whether anyone comes in at weekends. I said nobody does. (She stops. Her hand goes to her mouth.)',
          'Dahl Bey saat üçte “güvenlik denetimi”ne geldi. On beş dakika merdivende, duman alarmının başında; sonra elleri ceplerinde indi. Gayet tatlı dille hafta sonu gelen olup olmadığını sordu. Kimse gelmez dedim. (Durur. Eli ağzına gider.)',
          'Herr Dahl kam um drei zu seiner „Sicherheitsbegehung“. Eine Viertelstunde auf der Leiter am Rauchmelder, dann runter, die Hände in den Taschen. Er fragte mich, sehr freundlich, ob am Wochenende jemand herkommt. Ich sagte: niemand. (Sie hält inne. Ihre Hand geht zum Mund.)',
        ),
        facts: ['Saw Dahl spend fifteen minutes at the smoke alarm on Friday', 'Dahl asked whether anyone works at weekends'],
        claims: [
          { id: 'c-selma-ladder', text: L('Dahl spent fifteen minutes on a ladder at the smoke alarm on Friday.', 'Dahl cuma günü on beş dakika merdivende, duman alarmının başında kaldı.', 'Dahl stand am Freitag eine Viertelstunde auf der Leiter am Rauchmelder.'), facts: ['f-selma-ladder'] },
          {
            id: 'c-selma-weekend', text: L('He asked whether anyone works there at weekends.', 'Hafta sonu orada çalışan olup olmadığını sordu.', 'Er fragte, ob dort am Wochenende jemand arbeitet.'), facts: ['f-selma-weekend'],
            press: { line: L('I thought he was being kind. He’s never asked me anything in four years.', 'Nezaketinden soruyor sandım. Dört yılda bana tek bir şey sormamıştı.', 'Ich dachte, er ist nett. In vier Jahren hat er mich nie etwas gefragt.') },
          },
        ],
      }],
      v2: { locked: true },
    },
  ],
  v2: { patience: 3 },
};

export const bram: SuspectDef = {
  id: 'bram',
  name: 'Bram Vos',
  age: 37,
  occupation: L('Runs the shop and the books, Vos Ceramics', 'Vos Seramik’in dükkânını ve hesaplarını yürütüyor', 'Führt Laden und Bücher, Vos Ceramics'),
  relationship: L('Agnes’s son; raised the studio’s insurance in August', 'Agnes’in oğlu; ağustosta atölyenin sigortasını yükseltti', 'Agnes’ Sohn; hat im August die Versicherung der Werkstatt erhöht'),
  initials: 'BV',
  portraitTone: '#3d4a44',
  background: 'Ran a café on Ostkai that closed last year owing €60,000. Has kept his mother’s accounts since; she never lets him forget the café.',
  personality: 'Charming, evasive, ashamed. Lies the way people do who are used to being forgiven.',
  speakingStyle: 'Easy, joking, too many words; calls his mother "Mum"; goes quiet when cornered.',
  vulnerabilities: 'His mother finding out he sells her rejects; being thought capable of burning her work.',
  publicProfile: L('Ran a café that closed last year; has kept his mother’s accounts ever since.', 'Geçen yıl kapanan bir kafe işletiyordu; o günden beri annesinin hesaplarına bakıyor.', 'Hatte ein Café, das letztes Jahr schloss; führt seitdem die Bücher seiner Mutter.'),
  claimedAlibi: L('At home with his wife all evening.', 'Bütün akşam karısıyla evdeymiş.', 'Den ganzen Abend mit seiner Frau zu Hause.'),
  actualWhereabouts: 'At the studio 23:18–23:51 taking a crate of seconds; at Kranz Antiques 00:20–02:05.',
  motive: 'Debt; raised the insurance cover (at his mother’s request). No motive to burn her exhibition.',
  secrets: ['Sells his mother’s seconds to a dealer for cash', 'Owes €60,000', 'Dahl offered him a finder’s fee to get his mother out of the lease'],
  knows: ['Selma was firing the kiln at 23:20', 'Dahl wanted the lease ended'],
  doesNotKnow: ['Anything after 23:51'],
  baseline: { trust: 55, stress: 35 },
  shutdownStress: 90,
  opening: L('Detective. Mum’s in pieces. Whatever you need — ask.', 'Komiser. Annem perişan. Neye ihtiyacınız varsa sorun.', 'Mama ist am Boden zerstört. Was immer Sie brauchen – fragen Sie.'),
  deflections: [L('Sorry — lost me there.', 'Pardon, bir yerde koptum.', '’tschuldigung – da komme ich nicht mit.'), L('Ask me about the shop — prices, stock, the till. That I can do.', 'Dükkânı sorun — fiyat, stok, kasa. Onları bilirim.', 'Fragen Sie mich nach dem Laden – Preise, Bestand, Kasse. Das kann ich.')],
  dismissals: [
    L('Honestly? No idea what I’m looking at.', 'Açıkçası neye baktığımı bilmiyorum.', 'Ehrlich gesagt? Keine Ahnung, was ich mir da ansehe.'),
    L('(He laughs.) Is that it?', '(Güler.) Bu mu yani?', '(Er lacht.) Das war’s?'),
    L('That wouldn’t buy you a coffee at my old place, Detective.', 'Bununla benim eski kafede bir kahve bile içemezdiniz, Komiser.', 'Dafür hätten Sie in meinem alten Café nicht mal einen Kaffee bekommen.'),
    L('Mum would say you’re wasting my time. Mum’s usually right.', 'Annem olsa vaktimi boşa harcadığınızı söylerdi. Annem genelde haklı çıkar.', 'Mama würde sagen, Sie verschwenden meine Zeit. Mama hat meistens recht.'),
    L('(He jingles the van keys.) Sorry. Go on.', '(Minibüsün anahtarlarını şıngırdatır.) Pardon. Devam edin.', '(Er klimpert mit dem Schlüsselbund.) ’tschuldigung. Weiter.'),
    L('That’s nothing, mate. Next.', 'Bu bir şey değil. Başka?', 'Das ist nichts, ehrlich. Nächste Frage.'),
  ],
  resists: [
    L('(He stops smiling.) You won’t get anything else out of me with that.', '(Gülümsemesi kaybolur.) Bununla bana başka bir şey söyletemezsiniz.', '(Das Lächeln verschwindet.) Damit kriegen Sie nichts mehr aus mir raus.'),
    L('Nice try, mate. Mum would call that half a job.', 'Güzel deneme. Annem buna yarım iş derdi.', 'Netter Versuch. Mama würde das halbe Arbeit nennen.'),
  ],
  pushback: [L('Steady on. I’m on your side here.', 'Yavaş olun. Ben sizin tarafınızdayım.', 'Langsam. Ich bin auf Ihrer Seite.')],
  shutdownLines: [L('I need to ring Liv. Now, please.', 'Liv’i aramam lazım. Hemen, lütfen.', 'Ich muss Liv anrufen. Jetzt, bitte.')],
  guarded: [],
  topics: [
    {
      id: 't-evening', label: L('His evening', 'O akşam', 'Sein Abend'),
      keywords: [['night', 'evening', 'home', 'where', 'van', 'gece', 'akşam', 'ev', 'nerede', 'minibüs', 'nacht', 'abend', 'zuhause', 'zu hause', 'wo waren', 'lieferwagen']],
      description: 'Where Bram was on Friday night.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-bram-home'],
          line: L(
            'Home with Liv all evening. Thai food, a film, bed by midnight. First I heard of it was the fire service ringing Mum, and Mum ringing me at three.',
            'Bütün akşam Liv’le evdeydim. Tay yemeği, bir film, gece yarısı yatak. Haberi itfaiye annemi, annem de beni saat üçte arayınca aldım.',
            'Den ganzen Abend mit Liv zu Hause. Thailändisch, ein Film, um Mitternacht im Bett. Erfahren habe ich es, als die Feuerwehr Mama anrief und Mama um drei mich.',
          ),
          facts: ['Claims he was at home with his wife all evening'],
          claims: [{
            id: 'c-bram-home', text: L('I was home with Liv all evening.', 'Bütün akşam Liv’le evdeydim.', 'Ich war den ganzen Abend mit Liv zu Hause.'),
            anchor: L('Home with Liv all evening.', 'Bütün akşam Liv’le evdeydim.', 'Den ganzen Abend mit Liv zu Hause.'),
            press: { line: L('(He smiles a beat too early.) Ask Liv. Liv will tell you.', '(Bir an erken gülümser.) Liv’e sorun. Liv söyler.', '(Er lächelt einen Takt zu früh.) Fragen Sie Liv. Liv sagt es Ihnen.') },
            breaks: [{ by: ['f-van-in', 'f-van-out', 'f-selma-saw-bram', 'ev-ostkai'] }],
          }],
        },
        {
          stance: 'lie', emotion: 'anxious', statements: ['s-bram-kiln'], stress: 15,
          line: L(
            'All right — I drove over about eleven. Selma had told me she might be firing, and with forty pieces drying next door I went to check the kiln was safe. Ten minutes. Then home.',
            'Tamam — on bir gibi arabayla uğradım. Selma o gece pişirim yapabileceğini söylemişti; yan tarafta kırk parça kururken fırın güvende mi diye bakmaya gittim. On dakika. Sonra eve.',
            'Schon gut – ich bin gegen elf rübergefahren. Selma hatte gesagt, sie brennt vielleicht, und mit vierzig Stücken nebenan im Trockenraum wollte ich nachsehen, ob der Ofen sicher ist. Zehn Minuten. Dann nach Hause.',
          ),
          facts: ['Now says he came at about 23:00 only to check the kiln'],
          claims: [{
            id: 'c-bram-kiln', text: L('I only came by to check the kiln was safe.', 'Sadece fırın güvende mi diye bakmaya geldim.', 'Ich bin nur vorbei, um nachzusehen, ob der Ofen sicher ist.'),
            anchor: L('I went to check the kiln was safe.', 'fırın güvende mi diye bakmaya gittim.', 'wollte ich nachsehen, ob der Ofen sicher ist.'),
            press: { line: L('It was fine. Hot, but fine. Ten minutes. Fifteen, maybe. (He rubs the back of his neck.)', 'İyiydi. Sıcaktı ama iyiydi. On dakika. Belki on beş. (Ensesini ovuşturur.)', 'Alles gut. Heiß, aber gut. Zehn Minuten. Vielleicht fünfzehn. (Er reibt sich den Nacken.)') },
            breaks: [{ by: ['f-crate-gap', 'f-selma-saw-bram'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned', statements: ['s-bram-seconds'], revealsEvidence: ['ev-kranzcard'], stress: 15,
          line: L(
            '(He rubs his face.) Mum marks the pieces she won’t sell as seconds and smashes them once a year. I took a crate. Kranz on Ostkai pays cash for her stamp. I was at his back table from twenty past twelve until two, counting and haggling. His card. Ring him.',
            '(Yüzünü ovuşturur.) Annem satmayacağı işleri ıskartaya ayırır, yılda bir de hepsini kırar. Bir kasa aldım. Ostkai’deki Kranz, altında annemin damgası olan her şeye nakit öder. Gece yarısını yirmi geçeden ikiye kadar onun arka masasındaydım; saydık, pazarlık ettik. Buyurun, kartviziti. Arayın.',
            '(Er reibt sich das Gesicht.) Mama zeichnet die Stücke, die sie nicht verkauft, als Ausschuss an und zerschlägt sie einmal im Jahr. Ich habe eine Kiste genommen. Kranz am Ostkai zahlt bar für ihren Stempel. Von zwanzig nach zwölf bis zwei saß ich an seinem hinteren Tisch, zählen und feilschen. Seine Karte. Rufen Sie ihn an.',
          ),
          facts: ['Took a crate of seconds to sell to Kranz; at Kranz’s 00:20–02:00'],
          claims: [{
            id: 'c-bram-crate', text: L('I took a crate of seconds to Kranz and stayed there until two.', 'Bir kasa ıskartayı Kranz’a götürdüm, ikiye kadar oradaydım.', 'Ich habe eine Kiste Ausschuss zu Kranz gebracht und war bis zwei dort.'),
            anchor: L('I was at his back table from twenty past twelve until two, counting and haggling.', 'Gece yarısını yirmi geçeden ikiye kadar onun arka masasındaydım; saydık, pazarlık ettik.', 'Von zwanzig nach zwölf bis zwei saß ich an seinem hinteren Tisch, zählen und feilschen.'),
            facts: ['f-bram-seconds'],
          }],
        },
      ],
    },
    {
      id: 't-insurance', label: L('The insurance', 'Sigorta', 'Die Versicherung'),
      keywords: [['insurance', 'cover', 'policy', 'august', 'sigorta', 'poliçe', 'ağustos', 'versicherung', 'versichert', 'deckung']],
      description: 'Why Bram raised the studio’s insurance cover in August.',
      tiers: [
        {
          // the alternative thread: a son who kept ringing the insurer about the drying room the week it burned
          stance: 'lie', emotion: 'calm', statements: ['s-bram-nocall'],
          line: L(
            'The insurance? That’s Mum’s business. I filled in a form in August, that’s all. Haven’t spoken to them since.',
            'Sigorta mı? O annemin işi. Ağustosta bir form doldurdum, o kadar. O günden beri konuşmadım bile.',
            'Die Versicherung? Das ist Mamas Sache. Ich habe im August ein Formular ausgefüllt, das ist alles. Seitdem nicht mehr mit denen gesprochen.',
          ),
          facts: ['Says he has not spoken to the insurer since August'],
          claims: [{
            id: 'c-bram-nocall', text: L('I haven’t spoken to the insurer since August.', 'Ağustostan beri sigortacıyla konuşmadım.', 'Seit August habe ich nicht mit der Versicherung gesprochen.'),
            anchor: L('Haven’t spoken to them since.', 'O günden beri konuşmadım bile.', 'Seitdem nicht mehr mit denen gesprochen.'),
            press: { line: L('Why would I? Policies bore me rigid. (The keys go still in his hand.)', 'Neden konuşayım? Poliçe lafı beni sıkar. (Elindeki anahtarlar susar.)', 'Warum sollte ich? Policen langweilen mich zu Tode. (Die Schlüssel in seiner Hand werden still.)') },
            breaks: [{ by: ['f-bram-insurer', 'ev-voicemail'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'guarded', statements: ['s-bram-cover'], stress: 10,
          line: L(
            'All right, I rang them. Three times. Mum had me raise the cover in August, ninety thousand to two hundred and sixty, for the Kunsthalle. Then I read the small print: it only covered the pieces at the gallery. I wanted the drying room on it too.',
            'Tamam, aradım. Üç kere. Annem ağustosta teminatı doksan binden iki yüz altmışa çıkarttırdı, Kunsthalle için. Sonra küçük harfleri okudum: parçalar yalnızca galerideyken sigortalıydı. Kurutma odası da girsin istedim.',
            'Schon gut, ich habe angerufen. Dreimal. Mama ließ mich im August die Summe erhöhen, von neunzigtausend auf zweihundertsechzigtausend, wegen der Kunsthalle. Dann las ich das Kleingedruckte: Versichert waren die Stücke nur in der Galerie. Ich wollte den Trockenraum mit drin haben.',
          ),
          facts: ['Raised the cover from €90k to €260k in August at his mother’s request', 'Rang the insurer that week to have the drying room covered'],
          claims: [{
            id: 'c-bram-cover', text: L('Mum had me raise the cover; I rang to get the drying room on it.', 'Teminatı annem yükselttirdi; kurutma odası da girsin diye aradım.', 'Mama ließ mich die Summe erhöhen; ich rief an, um den Trockenraum mit reinzunehmen.'), facts: ['f-bram-cover'],
            anchor: L('I wanted the drying room on it too.', 'Kurutma odası da girsin istedim.', 'Ich wollte den Trockenraum mit drin haben.'),
            press: { line: L('And it pays her, not me. Read the policy. Page four, second paragraph.', 'Hem para ona ödenir, bana değil. Poliçeyi okuyun. Dördüncü sayfa, ikinci paragraf.', 'Und ausgezahlt wird an sie, nicht an mich. Lesen Sie die Police. Seite vier, zweiter Absatz.'), facts: ['f-policy-agnes'] },
          }],
        },
      ],
    },
    {
      id: 't-money', label: L('Money', 'Para', 'Geld'),
      keywords: [['money', 'debt', 'cafe', 'café', 'owe', 'para', 'borç', 'kafe', 'das geld', 'ihr geld', 'sein geld', 'kein geld', 'um geld', 'viel geld', 'geldes', 'geldsorgen', 'schulden', 'kredit']],
      description: 'Bram’s debts.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-bram-fine'],
          line: L('Money’s fine. The café didn’t work out, that’s all. Lots of cafés don’t.', 'Param yerinde. Kafe tutmadı, o kadar. Çoğu kafe tutmaz.', 'Mit dem Geld ist alles in Ordnung. Das Café hat nicht geklappt, das ist alles. Viele Cafés klappen nicht.'),
          facts: ['Says his money is fine'],
          claims: [{
            id: 'c-bram-fine', text: L('Money’s fine. The café just didn’t work out.', 'Param yerinde. Kafe tutmadı, o kadar.', 'Mit dem Geld ist alles in Ordnung. Das Café hat nur nicht geklappt.'),
            press: { line: L('(The keys jingle in his pocket.) Fine. Really.', '(Cebindeki anahtarlar şıngırdar.) Yerinde. Gerçekten.', '(Die Schlüssel klimpern in seiner Tasche.) In Ordnung. Wirklich.') },
            breaks: [{ by: ['f-bram-seconds', 'f-kranz'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed',
          line: L(
            'I owe sixty thousand on the café. That’s what the seconds were for. Not a fire — I’d never burn her work. Those forty pieces were the only thing that’s made her happy in years.',
            'Kafeden altmış bin borcum var. Iskartalar o yüzdendi. Yangın değil — onun işlerini asla yakmam. O kırk parça, yıllardır onu mutlu eden tek şeydi.',
            'Ich habe sechzigtausend Schulden vom Café. Dafür war der Ausschuss. Kein Feuer – ihre Arbeit würde ich nie verbrennen. Diese vierzig Stücke waren seit Jahren das Einzige, was sie glücklich gemacht hat.',
          ),
          facts: ['Owes €60,000 from the café'],
          claims: [{ id: 'c-bram-debt', text: L('I owe sixty thousand on the café; that’s what the seconds were for.', 'Kafeden altmış bin borcum var; ıskartalar onun içindi.', 'Ich habe sechzigtausend Schulden vom Café; dafür war der Ausschuss.'), facts: ['f-bram-debt'] }],
        },
      ],
    },
    {
      id: 't-selma', label: L('Selma', 'Selma', 'Selma'),
      keywords: [['selma', 'assistant', 'kiln', 'asistan', 'fırın', 'assistentin', 'brennofen', 'ofen']],
      description: 'Whether Bram saw Selma at the studio that night.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-bram-noselma'],
          line: L('Selma? She’d gone home hours before. The studio was empty when I looked in.', 'Selma mı? Saatler önce eve gitmişti. Uğradığımda atölye bomboştu.', 'Selma? Die war seit Stunden zu Hause. Als ich reinsah, war die Werkstatt leer.'),
          facts: ['Says the studio was empty when he looked in'],
          claims: [{
            id: 'c-bram-empty', text: L('The studio was empty when I looked in.', 'Uğradığımda atölye bomboştu.', 'Als ich reinsah, war die Werkstatt leer.'),
            press: { line: L('Empty. Dark. Not a soul.', 'Bomboş. Karanlık. Kimsecikler yoktu.', 'Leer. Dunkel. Keine Menschenseele.') },
            breaks: [{ by: ['f-selma-saw-bram', 'f-selma-kiln', 'f-sa-pots'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned',
          line: L(
            'She was there, firing her pots for that prize. She saw me with the crate, I saw her with Mum’s kiln. We shook on it. I’m not proud of that either.',
            'Oradaydı; o ödül için parçalarını pişiriyordu. O beni kasayla gördü, ben onu annemin fırınının başında. El sıkıştık. Bu da yüz ağartacak bir şey değil, biliyorum.',
            'Sie war da und hat ihre Stücke für diesen Preis gebrannt. Sie sah mich mit der Kiste, ich sah sie an Mamas Ofen. Wir haben uns die Hand drauf gegeben. Stolz bin ich darauf auch nicht.',
          ),
          facts: ['Admits Selma was there; they agreed to cover for each other'],
          claims: [{
            id: 'c-bram-shook', text: L('Selma was there firing her pots; we agreed to keep quiet.', 'Selma oradaydı, parçalarını pişiriyordu; ikimiz de susmaya karar verdik.', 'Selma war da und hat ihre Stücke gebrannt; wir haben vereinbart zu schweigen.'), facts: ['f-selma-saw-bram'],
            // wave 12: a second route to Selma's return and the heater in its corner (she also tells it herself)
            press: {
              line: L(
                '(He jiggles his keys, then holds out his phone.) She texted me when she left. Twenty to one: “Out. Fired since quarter past nine. Heater’s unplugged and back in its corner. Not a word to your mum.”',
                '(Anahtarlığını şıngırdatır, sonra telefonunu uzatır.) Çıkarken mesaj attı. Bire yirmi kala: “Çıktım. Dokuzu çeyrek geçeden beri pişiriyordum. Isıtıcının fişini çektim, köşesine koydum. Annene tek kelime yok.”',
                '(Er klimpert mit dem Schlüsselbund, dann hält er sein Handy hin.) Sie hat mir beim Gehen geschrieben. Zwanzig vor eins: „Bin raus. Brenne seit Viertel nach neun. Radiator ist ausgesteckt und wieder in seiner Ecke. Kein Wort zu deiner Mama.“',
              ),
              facts: ['f-selma-text', 'f-heater-corner'],
            },
          }],
        },
      ],
      v2: { chips: ['f-sa-pots', 'f-selma-kiln'] },
    },
    {
      id: 't-dahl', label: L('Oskar Dahl', 'Oskar Dahl', 'Oskar Dahl'),
      keywords: [['dahl', 'oskar', 'landlord', 'lease', 'ev sahibi', 'kira', 'vermieter', 'mietvertrag', 'miete', 'angebot', 'angeboten']],
      description: 'What the landlord offered Bram.',
      tiers: [{
        stance: 'truth', emotion: 'resigned', statements: ['s-bram-fee'],
        line: L(
          'Dahl bought me a drink in September. Said if I could get Mum to sign away the lease, there’d be a “finder’s fee” for me — fifteen thousand. I said I’d think about it. I never asked her. (The keys stop.) I did think about it, though.',
          'Dahl eylülde bana bir içki ısmarladı. Annemi kiradan vazgeçirirsem bana bir “aracılık payı” olacağını söyledi — on beş bin. Düşüneceğim dedim. Anneme hiç sormadım. (Anahtarların şıngırtısı kesilir.) Ama düşündüm, yalan yok.',
          'Dahl hat mir im September einen Drink spendiert. Wenn ich Mama dazu bringe, den Mietvertrag aufzugeben, gäbe es für mich eine „Vermittlungsprämie“ – fünfzehntausend. Ich sagte, ich denke drüber nach. Gefragt habe ich sie nie. (Die Schlüssel verstummen.) Aber drüber nachgedacht habe ich.',
        ),
        facts: ['Dahl offered Bram €15,000 to get Agnes out of the lease'],
        claims: [{
          id: 'c-bram-fee', text: L('In September Dahl offered me fifteen thousand to get Mum out of the lease.', 'Eylülde Dahl, annemi kiradan çıkarırsam bana on beş bin teklif etti.', 'Im September bot Dahl mir fünfzehntausend, wenn ich Mama aus dem Mietvertrag hole.'), facts: ['f-bram-fee'],
          press: { line: L('He said “a fresh start for everyone”. He says that a lot.', '“Herkes için temiz bir sayfa” dedi. Bunu çok der.', 'Er sagte „ein Neuanfang für alle“. Das sagt er oft.') },
        }],
      }],
      v2: { locked: true },
    },
  ],
  v2: { patience: 5 },
};

export const oskar: SuspectDef = {
  id: 'oskar',
  name: 'Oskar Dahl',
  age: 58,
  occupation: L('Owner of Fennick Yard', 'Fennick Avlusu’nun sahibi', 'Eigentümer von Fennick Yard'),
  relationship: L('Agnes Vos’s landlord for twenty-two years', 'Yirmi iki yıldır Agnes Vos’un ev sahibi', 'Seit zweiundzwanzig Jahren Agnes Vos’ Vermieter'),
  initials: 'OD',
  portraitTone: '#463a3a',
  background: 'Former shipping agent. Bought Fennick Yard in 2002 and has borrowed against it ever since; a €1.9M bridging loan falls due on 31 December. Signed a conditional sale to Norrhavn Living in September.',
  personality: 'Genial, paternal, practised at charm. Never raises his voice. Cracks only when his own paperwork is put in front of him.',
  speakingStyle: '"Detective, please." Calls the yard "my family". Long, comfortable sentences that get shorter as he is cornered.',
  vulnerabilities: 'His standing at the Harbour Club; the bank; being seen to have failed.',
  publicProfile: L('Former shipping agent. Bought the yard in 2002 and calls its tenants “my family”.', 'Eski gemi acentesi. Avluyu 2002’de aldı; kiracılarına “ailem” der.', 'Ehemaliger Schiffsmakler. Kaufte den Hof 2002 und nennt seine Mieter „meine Familie“.'),
  claimedAlibi: L('At the Shipowners’ dinner at the Harbour Club; a taxi home at 01:30.', 'Harbour Club’daki Armatörler yemeğindeymiş; 01:30’da taksiyle eve dönmüş.', 'Beim Essen des Reedervereins im Harbour Club; um 01:30 mit dem Taxi nach Hause.'),
  actualWhereabouts: 'Harbour Club until 01:10; paused the yard recorder at 01:00; walked to the yard; set the fire 01:36–01:44; walked home.',
  motive: 'A €4.2M sale conditional on Unit 4 being empty by 31 December; clause 14.2 of Agnes’s lease ends it on fire.',
  secrets: ['Took the smoke-alarm battery on Friday', 'Paused the yard recorder from his phone', 'Set the fire with lamp oil from his own shed', 'Burned his shoes'],
  knows: ['Everything about the fire', 'That Selma’s pots were in the kiln (he saw her prize form on the bench)'],
  doesNotKnow: ['That the wall switch for the heater was off', 'That Ruth saw his coat'],
  baseline: { trust: 60, stress: 20 },
  shutdownStress: 80,
  opening: L(
    'Detective, please — sit. A terrible night for my family. Coffee? It’s from the bakery; Ruth makes it strong.',
    'Buyurun Komiser, oturun lütfen. Ailem için korkunç bir gece. Kahve? Fırından; Ruth sert yapar.',
    'Ich bitte Sie – setzen Sie sich. Eine furchtbare Nacht für meine Familie. Kaffee? Aus der Bäckerei; Ruth macht ihn stark.',
  ),
  deflections: [L('Forgive me, Detective — I’ve lost the thread.', 'Kusura bakmayın Komiser, tam anlayamadım.', 'Verzeihen Sie – ich habe den Faden verloren.'), L('Ask me about the yard. I know every cobble.', 'Bana avluyu sorun. Her taşını bilirim.', 'Fragen Sie mich nach dem Hof. Ich kenne jeden Pflasterstein.')],
  dismissals: [
    L('(He smiles.) That’s very thorough of you. It means nothing.', '(Gülümser.) Çok titizsiniz. Ama bir anlamı yok.', '(Er lächelt.) Sehr gründlich von Ihnen. Es bedeutet nichts.'),
    L('I have been a member of the Harbour Club for thirty years, Detective.', 'Otuz yıldır Harbour Club üyesiyim, Komiser.', 'Ich bin seit dreißig Jahren Mitglied im Harbour Club.'),
    L('You’ll forgive me if I don’t see the connection.', 'Affedersiniz ama ben bir bağlantı göremiyorum.', 'Sie verzeihen, wenn ich den Zusammenhang nicht sehe.'),
    L('My solicitor will enjoy that one.', 'Bunu avukatıma anlatsam çok güler.', 'Daran wird mein Anwalt seine Freude haben.'),
    L('(He smooths his tie, kindly.) Is there anything else?', '(Kravatını düzeltir; nazik.) Başka bir şey var mı?', '(Er streicht freundlich seine Krawatte glatt.) Sonst noch etwas?'),
    L('Detective, please. I own the place. Of course my name is everywhere.', 'Komiser, rica ederim. Burası benim. Adımın her yerde geçmesi doğal.', 'Ich bitte Sie. Mir gehört das alles. Natürlich steht überall mein Name.'),
  ],
  resists: [
    L('(He smooths his tie.) Detective, please. That is a loose thread, not a noose.', '(Kravatını düzeltir.) Komiser, rica ederim. Bu bir ipucu; ip değil.', '(Er streicht seine Krawatte glatt.) Ich bitte Sie. Das ist ein loser Faden, kein Strick.'),
    L('(For a second he says nothing.) Twenty-two years, Detective. It will take more than that.', '(Bir an hiçbir şey söylemez.) Yirmi iki yıl, Komiser. Onu yıkmak için bundan fazlası lazım.', '(Einen Moment lang sagt er nichts.) Zweiundzwanzig Jahre. Dafür braucht es mehr.'),
  ],
  pushback: [L('There is no need to raise your voice. I am trying to help.', 'Sesinizi yükseltmenize gerek yok. Yardım etmeye çalışıyorum.', 'Sie müssen nicht laut werden. Ich versuche zu helfen.')],
  shutdownLines: [L('I think my solicitor should be here for the rest of this.', 'Bundan sonrası için avukatımın da burada olmasını isterim.', 'Ich denke, für den Rest sollte mein Anwalt dabei sein.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('His night', 'O gece', 'Seine Nacht'),
      keywords: [['night', 'club', 'dinner', 'taxi', 'home', 'gece', 'kulüp', 'yemek', 'taksi', 'ev', 'nacht', 'klub', 'abendessen', 'zuhause', 'zu hause', 'nach hause']],
      description: 'Where Dahl was on Friday night and how he got home.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-oskar-taxi'],
          line: L(
            'The Shipowners’ autumn dinner at the Harbour Club. Too much brandy, far too many speeches. I took a taxi home at half past one and was asleep by two. The fire service woke me at three.',
            'Harbour Club’da Armatörlerin güz yemeği. Fazla konyak, çok fazla nutuk. Bir buçukta taksiyle eve döndüm, ikide uyuyordum. Üçte itfaiye uyandırdı.',
            'Das Herbstessen des Reedervereins im Harbour Club. Zu viel Weinbrand, viel zu viele Reden. Ich bin um halb zwei mit dem Taxi nach Hause gefahren und habe um zwei geschlafen. Um drei hat mich die Feuerwehr geweckt.',
          ),
          facts: ['Claims he took a taxi home from the club at 01:30'],
          claims: [{
            id: 'c-oskar-taxi', text: L('I took a taxi home at half past one.', 'Bir buçukta taksiyle eve döndüm.', 'Ich bin um halb zwei mit dem Taxi nach Hause gefahren.'),
            anchor: L('I took a taxi home at half past one and was asleep by two.', 'Bir buçukta taksiyle eve döndüm, ikide uyuyordum.', 'Ich bin um halb zwei mit dem Taxi nach Hause gefahren und habe um zwei geschlafen.'),
            press: { line: L('Ostkai Taxi. They always send the Mercedes. The grey one. Very comfortable.', 'Ostkai Taksi. Hep Mercedes’i gönderirler. Gri olanı. Çok rahattır.', 'Ostkai Taxi. Die schicken immer den Mercedes. Den grauen. Sehr bequem.') },
            breaks: [{ by: ['f-no-taxi', 'f-teo-foot', 'ev-taxibook', 'ev-teo', 'f-walker-0131', 'f-ash-sole', 'f-oskar-knew', 'f-oskar-passed', 'f-oskar-inside', 'd-timeline', 'd-walk', 'd-shoes', 'f-walker-0149', 'ev-ashes', 'f-coat-figure'] }],
          }],
        },
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-oskar-walked'], stress: 10,
          line: L(
            '(A small laugh.) Very well — I walked. Along the harbour to Strandvej, straight home. A man my age is allowed some air after a dinner like that.',
            '(Hafifçe güler.) Peki — yürüdüm. Liman boyunca Strandvej’e, doğruca eve. Böyle bir yemekten sonra benim yaşımdaki bir adam biraz hava alabilir.',
            '(Ein kleines Lachen.) Nun gut – ich bin gelaufen. Am Hafen entlang bis zum Strandvej, direkt nach Hause. Ein Mann in meinem Alter darf nach so einem Essen etwas Luft schnappen.',
          ),
          facts: ['Now says he walked straight home along the harbour'],
          claims: [{
            id: 'c-oskar-walked', text: L('I walked straight home along the harbour.', 'Liman boyunca doğruca eve yürüdüm.', 'Ich bin am Hafen entlang direkt nach Hause gegangen.'),
            anchor: L('Along the harbour to Strandvej, straight home.', 'Liman boyunca Strandvej’e, doğruca eve.', 'Am Hafen entlang bis zum Strandvej, direkt nach Hause.'),
            press: { line: L('There was a moon on the water. Very still. Very beautiful.', 'Suyun üstünde ay vardı. Kıpırtısız. Çok güzeldi.', 'Auf dem Wasser lag der Mond. Ganz still. Sehr schön.') },
            breaks: [{
              by: ['f-walker-0131', 'f-walker-0149', 'ev-ostkai'], requires: { deductions: ['d-timeline'] },
              resist: L('A man in a coat on a traffic camera. Half of Hallstedt owns a dark coat, Detective.', 'Trafik kamerasında paltolu bir adam. Hallstedt’in yarısının koyu bir paltosu var, Komiser.', 'Ein Mann im Mantel auf einer Verkehrskamera. Halb Hallstedt besitzt einen dunklen Mantel.'),
            }],
          }],
        },
        {
          stance: 'evasive', emotion: 'anxious', stress: 15,
          line: L(
            '(Silence. Then, carefully.) I may have walked past the yard. I own it. A man may look at what he owns. I did not go in.',
            '(Sessizlik. Sonra dikkatle.) Avlunun önünden geçmiş olabilirim. Benim avlum. İnsan sahip olduğu şeye bakabilir. İçeri girmedim.',
            '(Stille. Dann, vorsichtig.) Vielleicht bin ich am Hof vorbeigegangen. Es ist mein Hof. Ein Mann darf ansehen, was ihm gehört. Hineingegangen bin ich nicht.',
          ),
          facts: ['Admits he may have walked past the yard; denies going in'],
          claims: [{
            id: 'c-oskar-passed', text: L('I may have walked past the yard. I did not go in.', 'Avlunun önünden geçmiş olabilirim. İçeri girmedim.', 'Vielleicht bin ich am Hof vorbeigegangen. Hineingegangen bin ich nicht.'), facts: ['f-oskar-passed'],
            // wave 10: the 01:36 gate entry disproves it — caught (free), kept for the confrontation
            refutedBy: ['f-gate-0136', 'f-buzz-0136'],
            caught: L('(He puts the cup down very gently.) A gate opens, Detective. Gates do that. You will have to do better than a gate at the meeting.', '(Fincanı çok yavaşça bırakır.) Bir kapı açılır, Komiser. Kapılar açılır. Toplantıda bir kapıdan daha iyisini bulmanız gerekecek.', '(Er stellt die Tasse sehr behutsam ab.) Ein Tor geht auf. Das tun Tore. Bei der Besprechung werden Sie mehr brauchen als ein Tor.'),
            // the house search (day 2–3) answers it: Unit 4's slip on his burned heel, oil on his cuff
            breaks: [{ by: ['f-ash-sole', 'f-coat-oil', 'ev-ashes', 'ev-coat'] }],
          }],
        },
        {
          // his last story: inside, but only after the fire — Ruth smelled smoke five minutes after he had gone
          stance: 'evasive', emotion: 'anxious', statements: ['s-oskar-smoke'], stress: 15,
          line: L(
            '(He smooths his tie for a long time.) I went in. I have a key; it is my building. I smelled smoke at the door and I ran. An old man panicked, Detective. That is all.',
            '(Kravatını uzun uzun düzeltir.) İçeri girdim. Anahtarım var, bina benim. Kapıda duman kokusu aldım ve kaçtım. Yaşlı bir adam paniğe kapıldı, Komiser. O kadar.',
            '(Er streicht lange seine Krawatte glatt.) Ich war drin. Ich habe einen Schlüssel; es ist mein Gebäude. An der Tür roch ich Rauch, und ich bin gerannt. Ein alter Mann in Panik. Das ist alles.',
          ),
          facts: ['Admits he went into Unit 4 that night; says he smelled smoke and ran'],
          claims: [{
            id: 'c-oskar-smoke', text: L('I went in, smelled smoke at the door and ran.', 'İçeri girdim, kapıda duman kokusu alınca kaçtım.', 'Ich war drin, roch an der Tür Rauch und bin gerannt.'), facts: ['f-oskar-inside'],
            press: { line: L('Smoke. Thick. I could not see the racks. (His hand goes to his right cuff.)', 'Duman. Kapkara. Rafları göremiyordum. (Eli sağ kol ağzına gider.)', 'Rauch. Dicht. Ich konnte die Regale nicht sehen. (Seine Hand geht zur rechten Manschette.)') },
          }],
        },
      ],
    },
    {
      id: 't-unit4', label: L('Unit 4', '4 numara', 'Nr. 4'),
      keywords: [['unit', 'studio', 'inside', 'inspection', 'alarm', 'atölye', 'içeri', 'denetim', 'nummer 4', 'nr. 4', 'werkstatt', 'drinnen', 'betreten', 'begehung', 'inspektion', 'rauchmelder']],
      description: 'When Dahl was last inside Agnes Vos’s studio.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-oskar-notinside'],
          line: L(
            'I haven’t set foot in Agnes’s studio for months. She doesn’t like me in there — it’s her kingdom, and I respect that.',
            'Aylardır Agnes’in atölyesine adım atmadım. Orada olmamdan hoşlanmaz — orası onun krallığı, ben de saygı duyarım.',
            'Ich habe Agnes’ Werkstatt seit Monaten nicht betreten. Sie mag mich da drin nicht – es ist ihr Königreich, und das respektiere ich.',
          ),
          facts: ['Claims he has not been inside Unit 4 for months'],
          claims: [{
            id: 'c-oskar-notinside', text: L('I haven’t set foot in Agnes’s studio for months.', 'Aylardır Agnes’in atölyesine adım atmadım.', 'Ich habe Agnes’ Werkstatt seit Monaten nicht betreten.'),
            press: { line: L('Her kingdom. (He says “Agnes” the way one says the name of a pet.)', 'Onun krallığı. (“Agnes” derken evdeki kedinin adını söyler gibi söylüyor.)', 'Ihr Königreich. (Er sagt „Agnes“, wie man den Namen eines Haustiers sagt.)') },
            breaks: [{ by: ['f-inspection', 'ev-notice', 'f-selma-ladder', 'f-prints-oskar', 'd-alarm', 'f-oskar-battery'] }],
          }],
        },
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-oskar-beeped'], stress: 10,
          line: L(
            'Ah — Friday. The annual inspection; I do every unit, it’s in the lease. Fifteen minutes. I pressed the test button on the alarm and it beeped. Everything in order.',
            'Ha — cuma. Yıllık denetim; her birime yaparım, sözleşmede yazar. On beş dakika. Alarmın test düğmesine bastım, öttü. Her şey yolundaydı.',
            'Ach – Freitag. Die jährliche Begehung; ich mache jede Einheit, das steht im Vertrag. Eine Viertelstunde. Ich habe den Testknopf am Melder gedrückt, und er hat gepiept. Alles in Ordnung.',
          ),
          facts: ['Admits Friday’s inspection; says the alarm beeped when tested'],
          claims: [{
            id: 'c-oskar-beeped', text: L('On Friday I tested the alarm and it beeped.', 'Cuma günü alarmı denedim, öttü.', 'Am Freitag habe ich den Melder getestet, und er hat gepiept.'),
            anchor: L('I pressed the test button on the alarm and it beeped.', 'Alarmın test düğmesine bastım, öttü.', 'Ich habe den Testknopf am Melder gedrückt, und er hat gepiept.'),
            press: { line: L('Beep. Like that. (He mimes pressing a button. Twice.)', 'Bip. İşte böyle. (Havada bir düğmeye basar. İki kez.)', 'Piep. So. (Er drückt in der Luft auf einen Knopf. Zweimal.)') },
            breaks: [{ by: ['f-battery-found', 'ev-battery', 'f-no-battery'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'anxious', stress: 15,
          line: L(
            '(He takes off his glasses.) The battery was low. It chirped. I took it out to buy a fresh one and — it went in my pocket. I meant to come back on Monday. An old man’s mistake, Detective, not a crime.',
            '(Gözlüğünü çıkarır.) Pil zayıftı. Ötüp duruyordu. Yenisini almak için çıkardım ve — cebime girdi. Pazartesi gelecektim. Yaşlı bir adamın hatası, Komiser, suç değil.',
            '(Er nimmt die Brille ab.) Die Batterie war schwach. Er hat gezirpt. Ich habe sie herausgenommen, um eine neue zu kaufen, und – sie ist in meiner Tasche gelandet. Am Montag wollte ich wiederkommen. Der Fehler eines alten Mannes, kein Verbrechen.',
          ),
          facts: ['Admits he took the alarm battery out on Friday'],
          claims: [{ id: 'c-oskar-pocket', text: L('I took the battery out on Friday to replace it, and forgot.', 'Cuma günü pili değiştirmek için çıkardım, sonra unuttum.', 'Ich habe die Batterie am Freitag zum Ersetzen herausgenommen und es dann vergessen.'), facts: ['f-oskar-battery'] }],
        },
      ],
    },
    {
      id: 't-codes', label: L('Gate codes', 'Kapı şifreleri', 'Torcodes'),
      keywords: [['code', 'gate', 'keypad', 'şifre', 'kapı', 'tuş', 'das tor', 'am tor', 'hoftor', 'eingangstor', 'zahlencode', 'tastenfeld', 'zugangscode']],
      description: 'Who knows the tenants’ gate codes.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-oskar-codes'],
          line: L('Each tenant chooses their own code. I couldn’t tell you Agnes’s; I can barely remember my own birthday.', 'Her kiracı kendi şifresini seçer. Agnes’in şifresini nereden bileyim? Kendi doğum günümü zor hatırlıyorum.', 'Jeder Mieter wählt seinen Code selbst. Den von Agnes wüsste ich nicht; ich weiß ja kaum meinen eigenen Geburtstag.'),
          facts: ['Claims each tenant chooses their own gate code'],
          claims: [{
            id: 'c-oskar-owncodes', text: L('Each tenant chooses their own gate code.', 'Her kiracı kendi kapı şifresini seçer.', 'Jeder Mieter wählt seinen Torcode selbst.'),
            press: { line: L('Privacy, Detective. My tenants are adults. (He glances at the window over the gate.)', 'Mahremiyet, Komiser. Kiracılarım yetişkin insanlar. (Gözü kapının üstündeki pencereye kayar.)', 'Privatsphäre. Meine Mieter sind erwachsen. (Er wirft einen Blick zum Fenster über dem Tor.)') },
            breaks: [{ by: ['f-codes-reset', 'f-codes-list', 'ev-codelist'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'guarded', stress: 10,
          line: L(
            'I reset them every September — the insurers like it. I keep a list in my desk. Every landlord in Hallstedt does.',
            'Her eylül sıfırlarım — sigortacılar öyle istiyor. Masamda bir liste tutarım. Hallstedt’teki bütün ev sahipleri tutar.',
            'Ich setze sie jeden September neu – die Versicherer mögen das. Eine Liste liegt in meinem Schreibtisch. Das macht jeder Vermieter in Hallstedt.',
          ),
          facts: ['Admits he sets the codes and keeps a list'],
          claims: [{ id: 'c-oskar-reset', text: L('I reset the codes every September and keep a list in my desk.', 'Şifreleri her eylül sıfırlar, masamda bir liste tutarım.', 'Ich setze die Codes jeden September neu und habe eine Liste im Schreibtisch.'), facts: ['f-oskar-codes'] }],
        },
      ],
      v2: { chips: ['f-gate-0136', 'ev-gatelog'] },
    },
    {
      id: 't-shed', label: L('The shed', 'Kulübe', 'Der Schuppen'),
      keywords: [['shed', 'oil', 'lamp', 'padlock', 'kulübe', 'gaz', 'yağ', 'kilit', 'schuppen', 'lampenöl', 'vorhängeschloss']],
      description: 'Who can open the yard shed and its lamp oil.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-oskar-shed'],
          line: L(
            'That shed is open to every tenant. Salt, ladders, lamp oil for the lanterns — help yourselves, I always say.',
            'O kulübe bütün kiracılara açık. Tuz, merdiven, fenerler için gaz yağı — buyurun alın, hep derim.',
            'Der Schuppen steht jedem Mieter offen. Salz, Leitern, Lampenöl für die Laternen – bedienen Sie sich, sage ich immer.',
          ),
          facts: ['Claims the shed is open to every tenant'],
          claims: [{
            id: 'c-oskar-openshed', text: L('That shed is open to every tenant.', 'O kulübe bütün kiracılara açık.', 'Der Schuppen steht jedem Mieter offen.'),
            press: { line: L('Help yourselves. (The keys on his belt clink as he spreads his hands.)', 'Buyurun alın. (Ellerini açarken kemerindeki anahtarlar şıngırdar.)', 'Bedienen Sie sich. (Die Schlüssel an seinem Gürtel klirren, als er die Hände ausbreitet.)') },
            breaks: [{ by: ['f-shed-landlord', 'f-oskar-shedkey'] }],
            caught: L('(He follows your hand with his eyes.) Oil, batteries, coats. A yard is full of them, Detective.', '(Gözleriyle elini izler.) Yağ, pil, palto. Bir avlu bunlarla dolu, Komiser.', '(Sein Blick folgt Ihrer Hand.) Öl, Batterien, Mäntel. Davon ist ein Hof voll.'),
          }],
        },
        {
          stance: 'partial', emotion: 'guarded', stress: 10,
          line: L('There’s a padlock, yes. The key’s on my ring. Tenants ask, I open it. Usually.', 'Asma kilit var, evet. Anahtarı benim halkamda. Kiracılar ister, ben açarım. Genelde.', 'Es gibt ein Vorhängeschloss, ja. Der Schlüssel hängt an meinem Ring. Die Mieter fragen, ich schließe auf. Meistens.'),
          facts: ['Admits only he has the shed key'],
          claims: [{ id: 'c-oskar-mykey', text: L('The shed key is on my ring; tenants ask me.', 'Kulübenin anahtarı benim halkamda; kiracılar benden ister.', 'Der Schuppenschlüssel hängt an meinem Ring; die Mieter fragen mich.'), facts: ['f-oskar-shedkey'] }],
        },
      ],
      v2: { chips: ['f-shed-gap', 'f-battery-found', 'f-cap', 'ev-battery', 'ev-cap'] },
    },
    {
      id: 't-fire', label: L('The fire', 'Yangın', 'Das Feuer'),
      keywords: [['fire', 'heater', 'kiln', 'cause', 'yangın', 'ısıtıcı', 'fırın', 'sebep', 'feuer', 'der brand', 'den brand', 'brandes', 'brandursache', 'gebrannt', 'ölradiator', 'den radiator', 'der radiator', 'heizung', 'brennofen', 'ofen', 'ursache']],
      description: 'What Dahl thinks caused the fire.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-oskar-heater'],
          line: L(
            'That heater of Agnes’s has been a fire waiting to happen for years. She ran it in the drying room every night. I warned her in writing, twice.',
            'Agnes’in o ısıtıcısı yıllardır patlamaya hazır bir bombaydı. Her gece kurutma odasında çalıştırırdı. Kendisini yazılı olarak iki kez uyardım.',
            'Dieser Radiator von Agnes war seit Jahren ein Brand, der nur auf seinen Tag wartete. Sie ließ ihn jeden Abend im Trockenraum laufen. Ich habe sie zweimal schriftlich gewarnt.',
          ),
          facts: ['Claims Agnes ran the heater in the drying room every night'],
          claims: [{
            id: 'c-oskar-heater', text: L('Agnes ran that heater in the drying room every night.', 'Agnes o ısıtıcıyı her gece kurutma odasında çalıştırırdı.', 'Agnes ließ den Radiator jeden Abend im Trockenraum laufen.'),
            anchor: L('She ran it in the drying room every night.', 'Her gece kurutma odasında çalıştırırdı.', 'Sie ließ ihn jeden Abend im Trockenraum laufen.'),
            press: {
              line: L('Every night. Everyone knew. Here — my last letter to her. (He has a copy ready in his breast pocket.)', 'Her gece. Herkes bilirdi. Buyurun — ona yazdığım son mektup. (Kopyası göğüs cebinde hazır bekliyor.)', 'Jeden Abend. Jeder wusste das. Hier – mein letzter Brief an sie. (Er hat eine Kopie griffbereit in der Brusttasche.)'),
              evidence: ['ev-warning'],
            },
            breaks: [{ by: ['f-heater-banned', 'f-heater-home', 'f-heater-corner', 'f-warning-letter', 'f-socket-off', 'f-heater-cold', 'd-staged'] }],
          }],
        },
        {
          stance: 'evasive', emotion: 'guarded', stress: 10,
          line: L(
            '(He folds his hands.) Then it was the kiln. That girl of hers was firing it all night — six little pots for some prize. Ask her. I’m a landlord, not a fire investigator.',
            '(Ellerini kavuşturur.) O zaman fırındır. Onun o kızı bütün gece fırını çalıştırdı — bir ödül için altı ufak kap. Ona sorun. Ben ev sahibiyim, yangın uzmanı değil.',
            '(Er faltet die Hände.) Dann war es der Ofen. Ihr Mädchen da hat ihn die ganze Nacht laufen lassen – sechs kleine Töpfe für irgendeinen Preis. Fragen Sie sie. Ich bin Vermieter, kein Brandermittler.',
          ),
          facts: ['Blames Selma’s kiln firing'],
          claims: [{
            id: 'c-oskar-kiln', text: L('Then it was the kiln — Selma was firing it all night.', 'O zaman fırındır — Selma bütün gece fırını çalıştırdı.', 'Dann war es der Ofen – Selma hat ihn die ganze Nacht laufen lassen.'),
            anchor: L('That girl of hers was firing it all night — six little pots for some prize.', 'Onun o kızı bütün gece fırını çalıştırdı — bir ödül için altı ufak kap.', 'Ihr Mädchen da hat ihn die ganze Nacht laufen lassen – sechs kleine Töpfe für irgendeinen Preis.'),
            press: {
              line: L(
                'Six little pots for some prize. Everyone knows. (He smiles, as if he has said something kind.)',
                'Bir ödül için altı ufak kap. Herkes biliyor. (Güzel bir şey söylemiş gibi gülümser.)',
                'Sechs kleine Töpfe für irgendeinen Preis. Das weiß jeder. (Er lächelt, als hätte er etwas Freundliches gesagt.)',
              ),
              facts: ['f-oskar-knew'],
            },
          }],
        },
      ],
    },
    {
      id: 't-deal', label: L('Norrhavn', 'Norrhavn', 'Norrhavn'),
      keywords: [['norrhavn', 'sale', 'sell', 'developer', 'flats', 'satış', 'müteahhit', 'daire', 'verkauf', 'verkaufen', 'bauträger', 'wohnungen']],
      description: 'Whether Dahl is selling Fennick Yard.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-oskar-nodeal'],
          line: L(
            'Developers write to me every month. I throw the letters away. Fennick Yard is not for sale while I live.',
            'Her ay bir müteahhit mektup yazar. Mektupları atarım. Ben yaşadıkça Fennick Avlusu satılık değil.',
            'Projektentwickler schreiben mir jeden Monat. Ich werfe die Briefe weg. Fennick Yard ist nicht zu verkaufen, solange ich lebe.',
          ),
          facts: ['Claims the yard is not for sale'],
          claims: [{
            id: 'c-oskar-notforsale', text: L('Fennick Yard is not for sale while I live.', 'Ben yaşadıkça Fennick Avlusu satılık değil.', 'Fennick Yard ist nicht zu verkaufen, solange ich lebe.'),
            press: { line: L('My family, Detective. You don’t sell your family. (A pause half a second too long.)', 'Ailem, Komiser. İnsan ailesini satmaz. (Yarım saniye fazla süren bir duraklama.)', 'Meine Familie. Die verkauft man nicht. (Eine Pause, eine halbe Sekunde zu lang.)') },
            breaks: [{ by: ['f-norrhavn', 'ev-contract', 'd-motive', 'f-clause14', 'f-margin', 'f-bridging', 'f-nyberg-monday', 'ev-lease'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'anxious', stress: 15,
          line: L(
            '(A long breath.) A conditional sale. Conditional, Detective — on vacant possession. Agnes had nine years left on her lease. That deal was dead the day I signed it, and I knew it.',
            '(Uzun bir nefes.) Şartlı bir satış. Şartlı, Komiser — boş teslim şartıyla. Agnes’in sözleşmesinin bitmesine dokuz yıl vardı. O anlaşma daha imzaladığım gün yatmıştı, ben de biliyordum.',
            '(Ein langer Atemzug.) Ein bedingter Verkauf. Bedingt, verstehen Sie – auf leere Übergabe. Agnes hatte noch neun Jahre Vertrag. Der Handel war tot, als ich ihn unterschrieb, und das wusste ich.',
          ),
          facts: ['Admits the conditional sale; says it was dead because of Agnes’s lease'],
          claims: [{
            id: 'c-oskar-dead', text: L('The sale was dead from the start: Agnes had nine years left.', 'Satış daha başından suya düşmüştü: Agnes’in dokuz yılı vardı.', 'Der Verkauf war von Anfang an tot: Agnes hatte noch neun Jahre.'),
            press: { line: L('Nine years. (He says it without counting.)', 'Dokuz yıl. (Saymadan söylüyor.)', 'Neun Jahre. (Er sagt es, ohne nachzurechnen.)') },
          }],
        },
      ],
      v2: { chips: ['f-norrhavn', 'ev-contract', 'f-oskar-offer', 'f-bram-fee'] },
    },
    {
      id: 't-camera', label: L('The yard camera', 'Avlu kamerası', 'Die Hofkamera'),
      keywords: [['camera', 'recorder', 'video', 'footage', 'kamera', 'kayıt', 'görüntü', 'rekorder', 'aufnahme', 'aufzeichnung', 'aufgezeichnet']],
      description: 'Why the yard camera recorded nothing during the fire.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-oskar-recorder'],
          line: L(
            'That recorder stops whenever it likes — the disk fills up. I’ve been meaning to replace it for a year. You have it; see for yourself.',
            'O cihaz canı ne zaman isterse durur — disk doluyor. Bir yıldır değiştireyim diyorum. Sizde zaten; kendiniz bakın.',
            'Der Rekorder hält an, wann er will – die Platte läuft voll. Ich will ihn seit einem Jahr ersetzen. Sie haben ihn ja; sehen Sie selbst.',
          ),
          facts: ['Claims the recorder stops because its disk fills up'],
          claims: [{
            id: 'c-oskar-disk', text: L('The recorder stops whenever the disk fills up.', 'Kayıt cihazı disk dolunca duruyor.', 'Der Rekorder hält an, sobald die Platte voll ist.'),
            press: { line: L('Technology. (He says it like the name of a tenant who is behind on the rent.)', 'Teknoloji işte. (Kirası gecikmiş bir kiracının adını söyler gibi.)', 'Technik. (Er sagt es wie den Namen eines Mieters, der mit der Miete im Rückstand ist.)') },
            breaks: [{ by: ['f-dvr-paused', 'f-disk-free', 'ev-dvrlog'] }],
          }],
        },
        {
          stance: 'evasive', emotion: 'anxious', stress: 10,
          line: L('The app — it logs you in, it pauses, I don’t understand those things. My nephew set it up.', 'Uygulama — kendi kendine giriş yapıyor, duruyor, ben o işlerden anlamam. Yeğenim kurdu.', 'Die App – sie meldet einen an, sie pausiert, ich verstehe diese Dinge nicht. Mein Neffe hat das eingerichtet.'),
          facts: ['Blames the phone app'],
          claims: [{
            id: 'c-oskar-app', text: L('The app pauses itself; I don’t understand those things.', 'Uygulama kendi kendine duruyor; ben o işlerden anlamam.', 'Die App pausiert von selbst; ich verstehe diese Dinge nicht.'),
            press: { line: L('(He has turned his phone face down on the table.)', '(Telefonunu masanın üstüne ters çevirmiş.)', '(Er hat sein Handy mit dem Display nach unten auf den Tisch gelegt.)') },
          }],
        },
      ],
      v2: { chips: ['f-camera-cable', 'ev-dvr'] },
    },
  ],
  v2: { patience: 4 },
};

export const suspects: SuspectDef[] = [selma, oskar, bram];
