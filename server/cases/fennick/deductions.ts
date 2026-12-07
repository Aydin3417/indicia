// SERVER-ONLY. Ash and Glaze — the deduction notebook (12 questions) and what each confirmation opens.
// Core chain: where it began → what fed it → the heater was staged → who had the code → the night in order → motive.
// The two innocents each have a question that clears them and opens what they know. Four side questions (the alarm,
// the walk, the recorder, the shoes) are optional; the Proof star needs 10 of 12.
// Turkish prompts never attach a case suffix to a blank: the filled value would break vowel harmony.
// Wave 10: prompts are open sentences — they never print the conclusion, never name the culprit and never put a
// gendered pronoun next to a person blank. The player supplies the conclusion; the confirm text may then say it.
import type { DeductionDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const deductions: DeductionDef[] = [
  {
    id: 'd-origin', kind: 'fill',
    title: L('Where it began', 'Nerede başladı', 'Wo es anfing'),
    prompt: L('The fire began {where}. What shows it: {proof}', 'Yangının başladığı yer: {where}. Bunu gösteren: {proof}', 'Das Feuer begann {where}. Das zeigt: {proof}'),
    blanks: [
      {
        id: 'where', type: 'choice', label: L('where', 'nerede', 'wo'),
        options: [
          { id: 'o-racks', text: L('under the drying racks', 'kurutma raflarının altı', 'unter den Trockenregalen') },
          { id: 'o-kiln', text: L('inside the kiln', 'fırının içi', 'im Brennofen') },
          { id: 'o-heater', text: L('inside the heater', 'ısıtıcının içi', 'im Radiator') },
          { id: 'o-fusebox', text: L('in the fuse box', 'sigorta kutusu', 'im Sicherungskasten') },
        ],
        accept: ['o-racks'],
      },
      { id: 'proof', type: 'fact', label: L('proof', 'kanıt', 'Beweis'), accept: ['f-v-pattern', 'f-kiln-0055'] },
    ],
    requires: { evidence: ['ev-burnpattern'] },
    effects: [{ type: 'unlock', target: 'analysis:a-ostkai' }],
    conclusion: L('The fire began at the racks: a set fire, not the kiln.', 'Yangın raflarda başladı: fırın değil, kundaklama.', 'Das Feuer begann an den Regalen: gelegt, nicht der Ofen.'),
    confirmText: L(
      'Not the kiln. Holm signs it as a set fire: this is an arson inquiry now, and the traffic authority will release the Ostkai camera. Who came through that gate?',
      'Fırın değil. Holm raporu “kasten çıkarılmış yangın” diye imzalıyor: artık bu bir kundaklama soruşturması ve trafik müdürlüğü Ostkai kamerasının kayıtlarını verecek. O kapıdan kim geçti?',
      'Nicht der Ofen. Holm zeichnet es als gelegtes Feuer ab: Das ist jetzt ein Verfahren wegen Brandstiftung, und die Verkehrsbehörde gibt die Kamera am Ostkai frei. Wer ist durch dieses Tor gekommen?',
    ),
  },
  {
    id: 'd-oil', kind: 'fill',
    title: L('What fed it', 'Yangını ne besledi', 'Was es nährte'),
    prompt: L(
      'What burned under the racks: {what}. How it got there: {trail} What it came in: {bottle}',
      'Rafların altında yanan: {what}. Oraya nasıl geldiği: {trail} Neyin içinde geldiği: {bottle}',
      'Was unter den Regalen brannte: {what}. Wie es dorthin kam: {trail} Worin es kam: {bottle}',
    ),
    blanks: [
      {
        id: 'what', type: 'choice', label: L('what', 'ne', 'was'),
        options: [
          { id: 'o-lampoil', text: L('lamp oil', 'gaz yağı', 'Lampenöl') },
          { id: 'o-thinner', text: L('paint thinner', 'tiner', 'Farbverdünner') },
          { id: 'o-glaze', text: L('glaze medium', 'sır çözeltisi', 'Glasurmedium') },
          { id: 'o-petrol', text: L('petrol', 'benzin', 'Benzin') },
        ],
        accept: ['o-lampoil'],
      },
      { id: 'trail', type: 'fact', label: L('the trail', 'iz', 'die Spur'), accept: ['f-uv-trail', 'f-shed-drips', 'f-handle-oil'] },
      { id: 'bottle', type: 'fact', label: L('the bottle', 'şişe', 'die Flasche'), accept: ['f-cap', 'f-lampoil'] },
    ],
    requires: { facts: ['f-uv-trail'] },
    effects: [{ type: 'unlock', target: 'zone:z-fy-shed' }],
    conclusion: L('Lamp oil from the landlord’s shed fed the fire.', 'Yangını ev sahibinin kulübesindeki gaz yağı besledi.', 'Lampenöl aus dem Schuppen des Vermieters hat das Feuer genährt.'),
    confirmText: L(
      'Lamp oil, emptied into the straw — and dripping all the way in from the door, out of a bottle with a split cap. In this yard there is one store of it: the landlord’s padlocked shed. The fire service cuts the padlock.',
      'Gaz yağı; samana boşaltılmış. Kapağı çatlak bir şişeden kapıdan içeriye kadar da damla damla akmış. Bu avluda onun tek bir deposu var: ev sahibinin asma kilitli kulübesi. İtfaiye asma kilidi kesiyor.',
      'Lampenöl, ins Stroh gekippt – und schon von der Tür an getropft, aus einer Flasche mit gespaltenem Verschluss. In diesem Hof gibt es nur einen Vorrat davon: den abgeschlossenen Schuppen des Vermieters. Die Feuerwehr schneidet das Vorhängeschloss auf.',
    ),
  },
  {
    id: 'd-staged', kind: 'fill',
    title: L('The heater that never ran', 'Hiç çalışmayan ısıtıcı', 'Der Radiator, der nie lief'),
    prompt: L(
      'At {time} the heater stood in its corner: {corner} In the morning it was against the racks, plugged in, dial on high. Whether it ever ran: {socket}',
      'Saat {time} olduğunda ısıtıcı köşesindeydi: {corner} Sabah raflara dayalı, fişe takılı, düğmesi en yüksekte bulundu. Hiç çalışıp çalışmadığı: {socket}',
      'Um {time} stand der Radiator in seiner Ecke: {corner} Am Morgen stand er an den Regalen, eingesteckt, Regler auf höchster Stufe. Ob er je lief: {socket}',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('when', 'saat', 'wann'), accept: ['00:40'] },
      { id: 'corner', type: 'fact', label: L('in its corner', 'köşesinde', 'in seiner Ecke'), accept: ['f-heater-corner'] },
      { id: 'socket', type: 'fact', label: L('the socket', 'priz', 'die Steckdose'), accept: ['f-socket-off', 'f-heater-cold'] },
    ],
    requires: { facts: ['f-heater-plugged'] },
    notYet: L(
      'Not yet. A heater by the racks proves nothing until you know where it stood when the last person left — and who that was.',
      'Henüz değil. Rafların yanındaki bir ısıtıcı, son çıkan kişi giderken nerede durduğunu — ve o kişinin kim olduğunu — bilmeden hiçbir şey kanıtlamaz.',
      'Noch nicht. Ein Radiator an den Regalen beweist nichts, solange Sie nicht wissen, wo er stand, als der Letzte ging – und wer das war.',
    ),
    conclusion: L('The heater was moved after 00:40 and never ran.', 'Isıtıcı 00:40’tan sonra yerinden alındı ve hiç çalışmadı.', 'Der Radiator wurde nach 00:40 verschoben und lief nie.'),
    confirmText: L(
      'Staged. Whoever came after twenty to one wanted a heater fire, and never noticed the switch on the wall was off.',
      'Sahnelenmiş. Saat bire yirmi kaladan sonra gelen kişi, yangın ısıtıcıdan çıkmış gibi görünsün istemiş; duvardaki anahtarın kapalı olduğunu ise hiç fark etmemiş.',
      'Inszeniert. Wer nach zwanzig vor eins kam, wollte einen Radiatorbrand – und hat nie gemerkt, dass der Schalter an der Wand aus war.',
    ),
  },
  {
    id: 'd-selma', kind: 'fill',
    title: L('The kiln’s secret', 'Fırının sırrı', 'Das Geheimnis des Ofens'),
    prompt: L(
      'The kiln was fired by {who}, who came in at {time}: {pots} Gone before the fire, or not: {gone}',
      'Fırını çalıştıran: {who}. Geldiği saat: {time}. Kanıtı: {pots} Yangından önce gidip gitmediği: {gone}',
      'Den Ofen hat {who} gefahren, hereingekommen um {time}: {pots} Vor dem Feuer weg oder nicht: {gone}',
    ),
    blanks: [
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['selma'] },
      { id: 'time', type: 'time', label: L('let in at', 'giriş saati', 'hereingelassen um'), accept: ['21:15'] },
      { id: 'pots', type: 'fact', label: L('the pieces', 'parçaları', 'die Stücke'), accept: ['f-sa-pots', 'f-selma-kiln'] },
      { id: 'gone', type: 'fact', label: L('gone', 'gidiş', 'weg'), accept: ['f-bike-0044', 'f-gate-0040'] },
    ],
    requires: { facts: ['f-sa-pots'] },
    effects: [{ type: 'unlock', target: 'topic:selma:t-friday' }],
    conclusion: L('Selma fired the kiln and was gone by 00:44.', 'Fırını Selma çalıştırdı; 00:44’te gitmişti.', 'Selma hat den Ofen gefahren und war um 00:44 weg.'),
    confirmText: L(
      'A borrowed kiln, not a fire. The programme ended normally at 00:55 and she was past the junction at 00:44. Relieved, Selma remembers Friday afternoon.',
      'İzinsiz kullanılmış bir fırın; yangın değil. Program 00:55’te sorunsuz bitti, Selma da 00:44’te kavşağı geçmişti. Rahatlayan Selma’nın aklına cuma öğleden sonrası geliyor.',
      'Ein geborgter Ofen, kein Feuer. Das Programm endete um 00:55 regulär, und um 00:44 war sie schon an der Kreuzung vorbei. Erleichtert erinnert sich Selma an den Freitagnachmittag.',
    ),
  },
  {
    id: 'd-bram', kind: 'fill',
    title: L('The son’s crate', 'Oğlun kasası', 'Die Kiste des Sohnes'),
    prompt: L(
      'The van that came in at {time} was driven by {who}. What left with it: {crate} Where the driver was when the fire started: {where}',
      'Saat {time} olduğunda giren minibüsü kullanan: {who}. Minibüsle giden: {crate} Yangın başladığında sürücünün olduğu yer: {where}',
      'Den Transporter, der um {time} hereinfuhr, fuhr {who}. Was mit ihm hinausging: {crate} Wo der Fahrer war, als das Feuer ausbrach: {where}',
    ),
    blanks: [
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['bram'] },
      { id: 'time', type: 'time', label: L('came in at', 'giriş saati', 'hereingefahren um'), accept: ['23:18', '23:16'] },
      { id: 'crate', type: 'fact', label: L('the crate', 'kasa', 'die Kiste'), accept: ['f-crate-gap', 'f-bram-seconds', 'f-selma-saw-bram', 'f-crate-23'] },
      { id: 'where', type: 'fact', label: L('where he was', 'nerede olduğu', 'wo er war'), accept: ['f-kranz'] },
    ],
    requires: { facts: ['f-crate-gap'] },
    notYet: L(
      'Not yet. A missing crate says somebody took it — not where they were when the fire started.',
      'Henüz değil. Eksik bir kasa birinin onu aldığını söyler — yangın başladığında nerede olduğunu değil.',
      'Noch nicht. Eine fehlende Kiste sagt, dass jemand sie genommen hat – nicht, wo er war, als das Feuer ausbrach.',
    ),
    effects: [{ type: 'unlock', target: 'topic:bram:t-dahl' }],
    conclusion: L('Bram took the crate and was at Kranz’s table when it burned.', 'Kasayı Bram aldı; yangın sırasında Kranz’ın masasındaydı.', 'Bram hat die Kiste genommen und saß an Kranz’ Tisch, als es brannte.'),
    confirmText: L(
      'Shabby, not arson: a son selling his mother’s rejects for cash, at Kranz’s table until two. Cleared, Bram has something to say about the landlord.',
      'Kundaklama değil, düpedüz ayıp: annesinin ıskartalarını nakde çeviren bir oğul, saat ikiye kadar Kranz’ın masasında. Aklanan Bram’ın ev sahibi hakkında söyleyecekleri var.',
      'Schäbig, aber keine Brandstiftung: ein Sohn, der den Ausschuss seiner Mutter zu Geld macht, bis zwei an Kranz’ Tisch. Entlastet, hat Bram etwas über den Vermieter zu sagen.',
    ),
  },
  {
    id: 'd-gate', kind: 'fill',
    title: L('Who had the code', 'Şifre kimdeydi', 'Wer den Code hatte'),
    prompt: L(
      'At {time} the gate opened on the Unit 4 code. Who else knew that code: {who}. How: {proof}',
      'Saat {time} olduğunda kapı 4 numaranın şifresiyle açıldı. Bu şifreyi bilen bir kişi daha: {who}. Nereden bildiği: {proof}',
      'Um {time} öffnete das Tor mit dem Code von Nr. 4. Wer den Code noch kannte: {who}. Woher: {proof}',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('when', 'saat', 'wann'), accept: ['01:36'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['oskar'] },
      { id: 'proof', type: 'fact', label: L('proof', 'kanıt', 'Beweis'), accept: ['f-codes-reset', 'f-codes-list', 'f-oskar-codes'] },
    ],
    requires: { facts: ['f-gate-0136'] },
    effects: [{ type: 'unlock', target: 'analysis:a-prints' }],
    conclusion: L('The landlord knew the Unit 4 code.', '4 numaranın şifresini ev sahibi de biliyordu.', 'Der Vermieter kannte den Code von Nr. 4.'),
    confirmText: L(
      'The code was never a Vos family secret. The landlord has every one of them — and the print bureau now has a name to compare the alarm cover with.',
      'O şifre hiçbir zaman Vos ailesinin sırrı değildi. Ev sahibinde hepsi var — parmak izi bürosunun da artık alarm kapağıyla karşılaştıracağı bir ismi var.',
      'Der Code war nie ein Geheimnis der Familie Vos. Der Vermieter hat sie alle – und der Erkennungsdienst hat jetzt einen Namen für den Vergleich mit dem Melderdeckel.',
    ),
  },
  {
    id: 'd-timeline', kind: 'timeline',
    title: L('The night at Fennick Yard', 'Fennick Avlusu’nda o gece', 'Die Nacht in Fennick Yard'),
    prompt: L('Put the night in order. One card did not happen: set it aside.', 'Geceyi sıraya koy. Kartlardan biri hiç yaşanmadı: onu ayır.', 'Bringen Sie die Nacht in die richtige Reihenfolge. Eine Karte ist nie passiert: Legen Sie sie beiseite.'),
    cards: [
      { id: 'k1', text: L('Somebody starts the big kiln', 'Biri büyük fırını çalıştırıyor', 'Jemand schaltet den großen Ofen ein') },
      { id: 'k2', text: L('A van drives out of the yard', 'Bir minibüs avludan çıkıyor', 'Ein Transporter fährt aus dem Hof') },
      { id: 'k3', text: L('Someone walks out of the yard', 'Biri avludan yürüyerek çıkıyor', 'Jemand verlässt den Hof zu Fuß') },
      { id: 'k4', text: L('The yard camera stops recording', 'Avlu kamerasının kaydı duruyor', 'Die Hofkamera hört auf aufzuzeichnen') },
      { id: 'k5', text: L('Coat no. 31 leaves the club cloakroom', '31 numaralı palto kulübün vestiyerinden çıkıyor', 'Mantel Nr. 31 verlässt die Garderobe des Clubs') },
      { id: 'k6', text: L('The gate opens on the Unit 4 code once more', 'Kapı bir kez daha 4 numaranın şifresiyle açılıyor', 'Das Tor öffnet noch einmal mit dem Code von Nr. 4') },
      { id: 'k7', text: L('The club door calls a car after one o’clock', 'Kulübün kapısı saat birden sonra araç çağırıyor', 'Der Portier des Clubs ruft nach ein Uhr einen Wagen') },
    ],
    order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6'],
    outlier: 'k7',
    requires: {
      facts: ['f-gate-2115', 'f-gate-2351', 'f-gate-0040', 'f-dvr-paused', 'f-coat-0108', 'f-gate-0136', 'f-no-taxi'],
      statements: ['s-oskar-taxi', 's-selma-back'],
    },
    // wave 13: the warrant is no longer instant — the application goes to the duty judge (a-warrant, 110 min), so a
    // Sunday-afternoon timeline opens the desk, the files and the house on Monday morning (day 3)
    effects: [
      { type: 'grant', evidence: ['ev-warrantreq'] },
      { type: 'unlock', target: 'analysis:a-warrant' },
    ],
    conclusion: L('The gate opened at 01:36, and no taxi ever came for Dahl.', 'Kapı 01:36’da açıldı; Dahl’ı almaya hiç taksi gelmedi.', 'Das Tor ging um 01:36 auf, und für Dahl kam nie ein Taxi.'),
    confirmText: L(
      'Bram and Selma were gone before the camera went blind. Twenty-eight minutes after Dahl took his coat, the gate opened on the Unit 4 code — and no taxi ever came for him. The prosecutor sends the file to the duty judge: warrants for his desk and his house.',
      'Bram da Selma da kamera kör olmadan gitmişti. Dahl paltosunu aldıktan yirmi sekiz dakika sonra kapı 4 numaranın şifresiyle açıldı — ve onu almaya hiçbir taksi gelmedi. Savcı dosyayı nöbetçi hâkime gönderiyor: masası ve evi için arama kararı isteniyor.',
      'Bram und Selma waren weg, bevor die Kamera blind wurde. Achtundzwanzig Minuten nachdem Dahl seinen Mantel geholt hatte, öffnete das Tor mit dem Code von Nr. 4 – und für ihn kam nie ein Taxi. Die Staatsanwaltschaft schickt die Akte an den Bereitschaftsrichter: Beschlüsse für seinen Schreibtisch und sein Haus.',
    ),
  },
  {
    id: 'd-motive', kind: 'fill',
    title: L('The motive', 'Sebep', 'Das Motiv'),
    prompt: L(
      'Who needed Unit 4 empty: {who}. Why: {deal} What a fire does to the lease: {clause} What was tried first: {offer}',
      '4 numaranın boşalmasına ihtiyacı olan: {who}. Neden: {deal} Yangının sözleşmeye etkisi: {clause} Önce denenen yol: {offer}',
      'Wer Nr. 4 leer brauchte: {who}. Warum: {deal} Was ein Feuer mit dem Mietvertrag macht: {clause} Was zuerst versucht wurde: {offer}',
    ),
    blanks: [
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['oskar'] },
      { id: 'deal', type: 'fact', label: L('the deal', 'anlaşma', 'das Geschäft'), accept: ['f-norrhavn'] },
      { id: 'clause', type: 'fact', label: L('the way out', 'çıkış yolu', 'der Ausweg'), accept: ['f-clause14', 'f-margin'] },
      { id: 'offer', type: 'fact', label: L('the offer', 'teklif', 'das Angebot'), accept: ['f-oskar-offer', 'f-bram-fee'] },
    ],
    requires: { evidence: ['ev-contract'] },
    effects: [{ type: 'unlock', target: 'analysis:a-nyberg' }],
    notYet: L(
      'Not yet. A sale needs an empty building; you still need the clause that could empty it, or the money he already offered.',
      'Henüz değil. Satış boş bir bina istiyor; binayı boşaltabilecek maddeyi ya da daha önce teklif ettiği parayı hâlâ bulman lazım.',
      'Noch nicht. Ein Verkauf braucht ein leeres Gebäude; Ihnen fehlt noch die Klausel, die es leeren könnte, oder das Geld, das er schon geboten hat.',
    ),
    conclusion: L('Dahl needed Unit 4 empty for the Norrhavn deal.', 'Dahl’ın Norrhavn anlaşması için 4 numaranın boşalması gerekiyordu.', 'Dahl brauchte Nr. 4 leer für das Geschäft mit Norrhavn.'),
    confirmText: L(
      'Four million on the table if Unit 4 stood empty at New Year, and a lease that only fire could end. He tried money first. Then he tried fire. The prosecutor asks Norrhavn for its file on the deal.',
      'Yılbaşında 4 numara boşsa masada dört milyon vardı; sözleşmeyi ise yalnızca bir yangın bitirebilirdi. Önce parayı denedi. Sonra ateşi. Savcı, Norrhavn’dan anlaşmayla ilgili dosyayı istiyor.',
      'Vier Millionen auf dem Tisch, wenn Nr. 4 zu Neujahr leer stand, und ein Mietvertrag, den nur ein Feuer beenden konnte. Erst versuchte er es mit Geld. Dann mit Feuer. Die Staatsanwaltschaft fordert bei Norrhavn die Akte zu dem Geschäft an.',
    ),
  },

  // ── side questions: optional, each makes a confrontation round easier (its chips come forward)
  {
    id: 'd-alarm', kind: 'fill',
    title: L('The silent alarm', 'Susan alarm', 'Der stumme Melder'),
    prompt: L(
      'The alarm stayed silent: {empty} Its battery turned up here: {battery} The last person to handle the alarm: {who}. When: {when}',
      'Alarm susmuştu: {empty} Pili şurada çıktı: {battery} Alarma son dokunan: {who}. Ne zaman: {when}',
      'Der Melder blieb stumm: {empty} Seine Batterie tauchte hier auf: {battery} Wer den Melder zuletzt in der Hand hatte: {who}. Wann: {when}',
    ),
    blanks: [
      { id: 'empty', type: 'fact', label: L('the alarm', 'alarm', 'der Melder'), accept: ['f-no-battery', 'f-alarm-silent'] },
      { id: 'battery', type: 'fact', label: L('the battery', 'pil', 'die Batterie'), accept: ['f-battery-found'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['oskar'] },
      { id: 'when', type: 'fact', label: L('Friday', 'cuma', 'Freitag'), accept: ['f-inspection', 'f-selma-ladder', 'f-oskar-battery', 'f-prints-oskar'] },
    ],
    requires: { facts: ['f-battery-found'] },
    conclusion: L('Dahl silenced the alarm the afternoon before.', 'Alarmı bir gün önce Dahl susturdu.', 'Dahl hat den Melder am Nachmittag davor stummgeschaltet.'),
    confirmText: L(
      'Silenced the afternoon before, during a “safety inspection”. The fire was planned on Friday.',
      'Bir gün önce, bir “güvenlik denetimi” sırasında susturulmuş. Yangın cuma günü planlanmış.',
      'Stummgeschaltet am Nachmittag davor, bei einer „Sicherheitsbegehung“. Das Feuer war am Freitag schon geplant.',
    ),
  },
  {
    id: 'd-walk', kind: 'fill',
    title: L('The walk from the club', 'Kulüpten yürüyüş', 'Der Weg vom Club'),
    prompt: L(
      'The last guest left the club {how} at {time}: {proof} At {seen} a man in a long coat passed the Ostkai camera into Fennick Lane.',
      'Kulüpten son çıkan misafir: {how}; saat {time}. Kanıtı: {proof} Saat {seen} olduğunda uzun paltolu bir adam Ostkai kamerasının önünden Fennick Sokağı’na girdi.',
      'Der letzte Gast verließ den Club {how} um {time}: {proof} Um {seen} ging ein Mann im langen Mantel an der Kamera am Ostkai vorbei in die Fennick Lane.',
    ),
    blanks: [
      {
        id: 'how', type: 'choice', label: L('how', 'nasıl', 'wie'),
        options: [
          { id: 'o-foot', text: L('on foot', 'yürüyerek', 'zu Fuß') },
          { id: 'o-taxi', text: L('by taxi', 'taksiyle', 'mit dem Taxi') },
          { id: 'o-car', text: L('in his own car', 'kendi arabasıyla', 'im eigenen Wagen') },
        ],
        accept: ['o-foot'],
      },
      { id: 'time', type: 'time', label: L('left at', 'çıkış saati', 'gegangen um'), accept: ['01:10'] },
      { id: 'proof', type: 'fact', label: L('proof', 'kanıt', 'Beweis'), accept: ['f-teo-foot'] },
      { id: 'seen', type: 'time', label: L('on camera', 'kamerada', 'auf der Kamera'), accept: ['01:31'] },
    ],
    requires: { facts: ['f-teo-foot'] },
    conclusion: L('Dahl walked from the club; the long coat passed the camera at 01:31.', 'Dahl kulüpten yürüdü; uzun palto 01:31’de kameranın önünden geçti.', 'Dahl ging vom Club zu Fuß; der lange Mantel passierte die Kamera um 01:31.'),
    confirmText: L(
      'He waved away the car and walked. Twenty-one minutes from the club door to the junction; five more to the gate.',
      'Arabayı geri çevirip yürüdü. Kulübün kapısından kavşağa yirmi bir dakika; kapıya beş dakika daha.',
      'Er winkte den Wagen ab und ging. Einundzwanzig Minuten von der Clubtür bis zur Kreuzung; noch fünf bis zum Tor.',
    ),
  },
  {
    id: 'd-recorder', kind: 'fill',
    title: L('The blind camera', 'Kör kamera', 'Die blinde Kamera'),
    prompt: L(
      'Why the yard camera stopped: {log} Whose phone it answered to: {who}. Where that phone’s owner was at the time: {club}',
      'Avlu kamerasının neden durduğu: {log} Durdurma komutunun geldiği telefonun sahibi: {who}. O sırada nerede olduğu: {club}',
      'Warum die Hofkamera stehen blieb: {log} Auf wessen Handy sie hörte: {who}. Wo der Besitzer dieses Handys zu der Zeit war: {club}',
    ),
    blanks: [
      { id: 'log', type: 'fact', label: L('the log', 'kayıt', 'das Protokoll'), accept: ['f-dvr-paused'] },
      { id: 'who', type: 'person', label: L('whose phone', 'kimin telefonu', 'wessen Handy'), accept: ['oskar'] },
      { id: 'club', type: 'fact', label: L('still at the club', 'hâlâ kulüpte', 'noch im Club'), accept: ['f-coat-0108', 'f-tab-0102', 'f-teo-foot', 'f-club-wifi'] },
    ],
    requires: { facts: ['f-dvr-paused'] },
    conclusion: L('The yard camera was paused from Dahl’s phone at 01:00.', 'Avlu kamerası 01:00’de Dahl’ın telefonundan durduruldu.', 'Die Hofkamera wurde um 01:00 von Dahls Handy aus angehalten.'),
    confirmText: L(
      'Paused at one o’clock from the landlord’s phone — eight minutes before he took his coat. Nobody blinds a camera by accident.',
      'Saat birde ev sahibinin telefonundan durdurulmuş — paltosunu almadan sekiz dakika önce. Kimse bir kamerayı kazara kör etmez.',
      'Angehalten um ein Uhr vom Handy des Vermieters – acht Minuten, bevor er seinen Mantel holte. Niemand macht eine Kamera aus Versehen blind.',
    ),
  },
  {
    id: 'd-shoes', kind: 'fill',
    title: L('The shoes', 'Ayakkabılar', 'Die Schuhe'),
    prompt: L(
      'The prints by the back door: {print} A matching heel turned up in a garden incinerator. Whose garden: {who}. What was left of it: {ash}',
      'Arka kapının dibindeki izler: {print} Bunlara uyan bir topuk bir bahçe sobasında çıktı. Kimin bahçesi: {who}. Geriye kalan: {ash}',
      'Die Abdrücke an der Hintertür: {print} Ein passender Absatz tauchte in einer Verbrennungstonne im Garten auf. Wessen Garten: {who}. Was davon übrig war: {ash}',
    ),
    blanks: [
      { id: 'print', type: 'fact', label: L('the prints', 'izler', 'die Abdrücke'), accept: ['f-shoeprint'] },
      { id: 'who', type: 'person', label: L('whose garden', 'kimin bahçesi', 'wessen Garten'), accept: ['oskar'] },
      { id: 'ash', type: 'fact', label: L('the ash', 'kül', 'die Asche'), accept: ['f-ash-sole', 'f-shoe-gap'] },
    ],
    requires: { facts: ['f-ash-sole'] },
    conclusion: L('Dahl burned the shoes that left the prints.', 'İzleri bırakan ayakkabıları Dahl yaktı.', 'Dahl hat die Schuhe verbrannt, die die Abdrücke hinterließen.'),
    confirmText: L(
      'He burned the shoes and kept the coat. The pale clay on the heel is Unit 4’s slip.',
      'Ayakkabıları yaktı, paltoyu sakladı. Topuktaki açık renk çamur, 4 numaranın çamuru.',
      'Die Schuhe hat er verbrannt, den Mantel behalten. Der helle Ton am Absatz ist der Schlicker aus Nr. 4.',
    ),
  },
];
