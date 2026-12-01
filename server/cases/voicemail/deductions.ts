// SERVER-ONLY. The Voicemail — the deduction notebook (12 questions) and what each confirmation opens.
// Core chain: the stairs → the message → the time → the car on the point → whose car → who knew the message → why.
// Each of the three innocents has a question that clears them; one side question (the thumb on the phone) is optional.
// Prompts are open sentences (VOICE_GUIDE §4.7): they never print the conclusion, never name the culprit and put no
// gendered pronoun next to a person blank. Turkish prompts never attach a case suffix to a blank. The confirm text is
// the conclusion (it labels the finale chip), kept short.
import type { DeductionDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const deductions: DeductionDef[] = [
  {
    id: 'd-vm-fall', kind: 'fill',
    title: L('A fall?', 'Düşme mi?'),
    prompt: L(
      'On the stairs she {how}. The banister at the top: {force} The runner at the top: {staged}',
      'Merdivende olan: {how}. Üstteki tırabzan: {force} Üstteki yolluk: {staged}',
    ),
    blanks: [
      {
        id: 'how', type: 'choice', label: L('what happened', 'ne oldu'),
        options: [
          { id: 'o-pushed', text: L('was pushed or pulled', 'biri onu itti ya da çekti') },
          { id: 'o-tripped', text: L('tripped on the runner', 'yolluğa takılıp düştü') },
          { id: 'o-fainted', text: L('fainted at the top', 'başı dönüp düştü') },
          { id: 'o-slipped', text: L('slipped in her socks', 'çorapla kayıp düştü') },
        ],
        accept: ['o-pushed'],
      },
      { id: 'force', type: 'fact', label: L('the banister', 'tırabzan'), accept: ['f-vm-balusters', 'f-vm-grip', 'f-vm-palm'] },
      { id: 'staged', type: 'fact', label: L('the runner', 'yolluk'), accept: ['f-vm-rug'] },
    ],
    requires: { facts: ['f-vm-rug'] },
    effects: [
      { type: 'unlock', target: 'analysis:a-vm-phone' },
      { type: 'unlock', target: 'analysis:a-vm-autopsy' },
    ],
    conclusion: L('Elin was pushed; the runner was folded by hand.', 'Elin itildi; yolluk elle katlandı.'),
    confirmText: L(
      'Not a trip: she went over the banister with force, and the runner was folded by hand.',
      'Takılma değil: tırabzana zorla çarptı, yolluk da elle katlanmış.',
    ),
  },
  {
    id: 'd-vm-voice', kind: 'fill',
    title: L('The message', 'Mesaj'),
    prompt: L(
      'The voice on the 23:14 message was recorded {when}. What is heard behind it: {heard} Why that sound means eleven at night: {hoot} What the harbour logged that night: {night}',
      '23:14 mesajındaki sesin kaydedildiği zaman: {when}. Arkada duyulan: {heard} O sesin gece on biri işaret etmesinin sebebi: {hoot} Limanın o gece kayda geçirdiği: {night}',
    ),
    blanks: [
      {
        id: 'when', type: 'choice', label: L('when', 'ne zaman'),
        options: [
          { id: 'o-other', text: L('on another night', 'başka bir gece') },
          { id: 'o-that', text: L('that night, at home', 'o gece, evde') },
          { id: 'o-car', text: L('that night, in a car', 'o gece, bir arabada') },
          { id: 'o-ferry', text: L('on board a ferry', 'bir feribotun güvertesinde') },
        ],
        accept: ['o-other'],
      },
      { id: 'heard', type: 'fact', label: L('behind the voice', 'sesin arkası'), accept: ['f-vm-horn', 'f-vm-horn-olund'] },
      { id: 'hoot', type: 'fact', label: L('the eleven o’clock', 'saat on bir'), accept: ['f-vm-timetable', 'f-vm-blast-rule'] },
      { id: 'night', type: 'fact', label: L('that night', 'o gece'), accept: ['f-vm-ferry-cancelled', 'f-vm-gale'] },
    ],
    requires: { facts: ['f-vm-horn'] },
    notYet: L(
      'Not yet. A horn behind a voice proves nothing until you know when that horn sounds, and whether it sounded that night.',
      'Henüz değil. Bir sesin arkasındaki düdük, o düdüğün ne zaman çaldığını ve o gece çalıp çalmadığını bilmeden hiçbir şey kanıtlamaz.',
    ),
    conclusion: L('The 23:14 message was recorded on another night.', '23:14 mesajı başka bir gece kaydedilmiş.'),
    confirmText: L(
      'The message was made on another night: the 23:00 ferry is in it, and on Friday it never sailed.',
      'Mesaj başka bir gece kaydedilmiş: içinde 23:00 feribotu var, cuma günü ise o feribot hiç kalkmadı.',
    ),
  },
  {
    id: 'd-vm-time', kind: 'fill',
    title: L('When she died', 'Ne zaman öldü'),
    prompt: L(
      'Her heart stopped at {time}: {proof} The message reached her mother at {msg}.',
      'Kalbinin durduğu saat: {time}. Kanıtı: {proof} Mesajın annesine ulaştığı saat: {msg}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('heart stopped', 'kalp durdu'), accept: ['22:50'] },
      { id: 'proof', type: 'fact', label: L('proof', 'kanıt'), accept: ['f-vm-watch-2250'] },
      { id: 'msg', type: 'time', label: L('the message', 'mesaj'), accept: ['23:14'] },
    ],
    requires: { facts: ['f-vm-watch-2250'] },
    conclusion: L('Elin died at 22:50, before the message.', 'Elin mesajdan önce, 22:50’de öldü.'),
    confirmText: L(
      'She died at 22:50, twenty-four minutes before her phone said she was home.',
      'Telefonu “eve vardım” demeden yirmi dört dakika önce, 22:50’de ölmüştü.',
    ),
  },
  {
    id: 'd-vm-estate', kind: 'fill',
    title: L('A car on the point', 'Burunda bir araba'),
    prompt: L(
      'A car crossed onto the point at {in} and back at {out}. What the camera caught on it: {car} Whose fleet it belongs to: {owner}.',
      'Burna bir araba şu saatte geçti: {in}. Geri dönüş saati: {out}. Kameranın üstünde yakaladığı: {car} Ait olduğu filo: {owner}.',
    ),
    blanks: [
      { id: 'in', type: 'time', label: L('in', 'giriş'), accept: ['22:29'] },
      { id: 'out', type: 'time', label: L('out', 'çıkış'), accept: ['23:18'] },
      { id: 'car', type: 'fact', label: L('the car', 'araba'), accept: ['f-vm-emblem'] },
      {
        id: 'owner', type: 'choice', label: L('whose fleet', 'kimin filosu'),
        options: [
          { id: 'o-sundby', text: L('Sundby Line’s', 'Sundby Hattı’nın') },
          { id: 'o-coastal', text: L('the coastal authority’s', 'kıyı idaresinin') },
          { id: 'o-hire', text: L('a hire firm’s', 'bir kiralama şirketinin') },
          { id: 'o-nordvik', text: L('Nordvik Shipping’s', 'Nordvik Denizcilik’in') },
        ],
        accept: ['o-sundby'],
      },
    ],
    requires: { facts: ['f-vm-emblem'] },
    effects: [{ type: 'unlock', target: 'analysis:a-vm-nightbook' }],
    conclusion: L('A Sundby Line car was on the point from 22:29 to 23:18.', '22:29 ile 23:18 arasında burunda bir Sundby Hattı arabası vardı.'),
    confirmText: L(
      'A Sundby Line car was on the point from 22:29 to 23:18, across the time she died.',
      'Elin’in öldüğü saati de kapsayan 22:29–23:18 arasında burunda bir Sundby Hattı arabası vardı.',
    ),
  },
  {
    id: 'd-vm-aksel', kind: 'fill',
    title: L('The pickup at the barrier', 'Bariyerdeki kamyonet'),
    prompt: L(
      'The pickup that stopped at the barrier at {time} belonged to {who}. Where its driver was at 22:50: {where} Why it got no further: {barrier}',
      'Saat {time} olduğunda bariyerde duran kamyonetin sahibi: {who}. Sürücünün 22:50’de bulunduğu yer: {where} Daha ileri gidememesinin sebebi: {barrier}',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('at the barrier', 'bariyerde'), accept: ['23:31'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin'), accept: ['aksel'] },
      { id: 'where', type: 'fact', label: L('at 22:50', '22:50’de'), accept: ['f-vm-bar-2248', 'f-vm-aksel-skipper'] },
      { id: 'barrier', type: 'fact', label: L('no further', 'daha ileri değil'), accept: ['f-vm-closed-2320'] },
    ],
    requires: { facts: ['f-vm-pickup-2331'] },
    notYet: L(
      'Not yet. A pickup at a closed barrier says somebody wanted to get onto the point, not where they were when she died.',
      'Henüz değil. Kapalı bir bariyerdeki kamyonet birinin buruna geçmek istediğini söyler; Elin öldüğünde nerede olduğunu değil.',
    ),
    effects: [{ type: 'unlock', target: 'topic:aksel:t-plan' }],
    conclusion: L('Aksel was at the Skipper and never passed the barrier.', 'Aksel Skipper’daydı; bariyeri hiç geçemedi.'),
    confirmText: L('Aksel was drunk at the Skipper when she died, and never got past the barrier.', 'Elin öldüğünde Aksel Skipper’da sarhoştu; bariyeri de hiç geçemedi.'),
  },
  {
    id: 'd-vm-henrik', kind: 'fill',
    title: L('The second grey estate', 'İkinci gri steyşın'),
    prompt: L(
      'Sundby Line’s second estate on Friday night: {proof} Its driver: {who}. Why the port office could not raise that driver: {asleep}',
      'Sundby Hattı’nın ikinci arabası cuma gecesi: {proof} Sürücüsü: {who}. Liman ofisinin o sürücüye ulaşamamasının sebebi: {asleep}',
    ),
    blanks: [
      { id: 'proof', type: 'fact', label: L('the gate', 'kapı'), accept: ['f-vm-sl2-1748'] },
      { id: 'who', type: 'person', label: L('driver', 'sürücü'), accept: ['henrik'] },
      { id: 'asleep', type: 'fact', label: L('no answer', 'cevap yok'), accept: ['f-vm-noanswer', 'f-vm-henrik-asleep', 'f-vm-mess', 'f-vm-henrik-mess'] },
    ],
    requires: { facts: ['f-vm-sl2-1748'] },
    effects: [{ type: 'unlock', target: 'topic:henrik:t-october' }],
    conclusion: L('Henrik’s car never left the harbour.', 'Henrik’in arabası limandan hiç çıkmadı.'),
    confirmText: L('Henrik’s car never left the harbour; he slept through the storm in the Ølund’s mess.', 'Henrik’in arabası limandan hiç çıkmadı; kendisi fırtınayı Ølund’un salonunda uyuyarak geçirdi.'),
  },
  {
    id: 'd-vm-ida', kind: 'fill',
    title: L('The first listener', 'İlk dinleyen'),
    prompt: L(
      'The note was first sent at {first}, to {who}. Where that person was at 22:50: {where}',
      'Notun ilk gönderildiği saat: {first}. Alıcısı: {who}. Alıcının 22:50’de bulunduğu yer: {where}',
    ),
    blanks: [
      { id: 'first', type: 'time', label: L('first sent', 'ilk gönderim'), accept: ['23:02'] },
      { id: 'who', type: 'person', label: L('to whom', 'kime'), accept: ['ida'] },
      { id: 'where', type: 'fact', label: L('at 22:50', '22:50’de'), accept: ['f-vm-onair'] },
    ],
    requires: { facts: ['f-vm-original-ida'] },
    notYet: L(
      'Not yet. You know who first had the message, not where that person was when Elin died.',
      'Henüz değil. Mesajın ilk kimde olduğunu biliyorsun; Elin öldüğünde o kişinin nerede olduğunu değil.',
    ),
    effects: [{ type: 'unlock', target: 'topic:ida:t-october' }],
    conclusion: L('Ida was live on air at 23:00.', 'Ida 23:00’te canlı yayındaydı.'),
    confirmText: L('Ida had the message, not the phone: she was live on air at 23:00.', 'Mesaj Ida’daydı ama telefon değil: saat 23:00’te canlı yayındaydı.'),
  },
  {
    id: 'd-vm-car', kind: 'fill',
    title: L('From the point to the harbour', 'Burundan limana'),
    prompt: L(
      'The estate that left the point at {out} came through the harbour gate at {arrived}: {proof} Its driver: {who}.',
      'Burundan saat {out} olduğunda çıkan arabanın liman kapısından giriş saati: {arrived}. Kanıtı: {proof} Sürücüsü: {who}.',
    ),
    blanks: [
      { id: 'out', type: 'time', label: L('off the point', 'burundan çıkış'), accept: ['23:18'] },
      { id: 'arrived', type: 'time', label: L('at the gate', 'kapıda'), accept: ['23:52'] },
      { id: 'proof', type: 'fact', label: L('the gate', 'kapı'), accept: ['f-vm-sl1-2352', 'f-vm-wet-2355'] },
      { id: 'who', type: 'person', label: L('driver', 'sürücü'), accept: ['maren'] },
    ],
    requires: { facts: ['f-vm-sl1-2352'] },
    effects: [{ type: 'unlock', target: 'analysis:a-vm-print' }],
    conclusion: L('Maren’s car came from the point, through the gate at 23:52.', 'Maren’in arabası burundan geldi; kapıdan 23:52’de girdi.'),
    confirmText: L(
      'Maren’s car was on the point, not at the harbour: it reached the gate at 23:52 and she came onto the quay soaked.',
      'Maren’in arabası limanda değil burundaydı: kapıya 23:52’de vardı, Maren de rıhtıma sırılsıklam çıktı.',
    ),
  },
  {
    id: 'd-vm-recorded', kind: 'fill',
    title: L('Who knew the message', 'Mesajı kim biliyordu'),
    prompt: L(
      'The note on Ida’s phone was recorded at {time}, at the cottage door. Who held the phone: {who}. How you know: {proof}',
      'Ida’nın telefonundaki not saat {time} olduğunda evin kapısında kaydedilmiş. Telefonu tutan: {who}. Nereden bildiğin: {proof}',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('recorded', 'kayıt'), accept: ['23:02'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['maren'] },
      { id: 'proof', type: 'fact', label: L('how', 'nereden'), accept: ['f-vm-maren-recorded', 'f-vm-board-drove'] },
    ],
    requires: { facts: ['f-vm-original-ida'] },
    notYet: L(
      'Not yet. You know when the note was made; you still need who was at Elin’s door that night.',
      'Henüz değil. Notun ne zaman kaydedildiğini biliyorsun; o gece Elin’in kapısında kimin olduğunu hâlâ bilmiyorsun.',
    ),
    conclusion: L('Maren was at the door when the note was recorded.', 'Not kaydedilirken Maren kapıdaydı.'),
    confirmText: L(
      'Maren was at the door when the note was made. She knew it existed, and what it said.',
      'Not kaydedilirken Maren kapıdaydı. Var olduğunu da, ne dediğini de biliyordu.',
    ),
  },
  {
    id: 'd-vm-motive', kind: 'fill',
    title: L('Why', 'Neden'),
    prompt: L(
      'What Elin was to sign on Monday: {sale} Where she was going: {away} What the one left behind had given up: {cost} The one left behind: {who}.',
      'Elin’in pazartesi imzalayacağı: {sale} Gideceği yer: {away} Geride kalanın bunun için vazgeçtiği: {cost} Geride kalan: {who}.',
    ),
    blanks: [
      { id: 'sale', type: 'fact', label: L('Monday', 'pazartesi'), accept: ['f-vm-nordvik', 'f-vm-md-out'] },
      { id: 'away', type: 'fact', label: L('where to', 'nereye'), accept: ['f-vm-lisbon'] },
      { id: 'cost', type: 'fact', label: L('given up', 'vazgeçilen'), accept: ['f-vm-conservatory', 'f-vm-maren-fifteen', 'f-vm-father-split'] },
      { id: 'who', type: 'person', label: L('who', 'kim'), accept: ['maren'] },
    ],
    requires: { facts: ['f-vm-nordvik'] },
    notYet: L(
      'Not yet. A sale and a ticket say what Elin was doing, not what it cost the person she was leaving.',
      'Henüz değil. Bir satış ve bir bilet Elin’in ne yaptığını söyler; geride bıraktığı kişiye neye mal olduğunu değil.',
    ),
    conclusion: L('Maren gave fifteen years; Elin was selling and leaving.', 'Maren on beş yılını verdi; Elin ise satıp gidiyordu.'),
    confirmText: L(
      'Not money: fifteen years given up for a sister who was selling them in a paragraph and leaving.',
      'Para değil: onları bir paragrafla satıp giden bir kardeş için harcanmış on beş yıl.',
    ),
  },
  {
    id: 'd-vm-night', kind: 'timeline',
    title: L('The night on Skarnes Point', 'Skarnes Burnu’nda o gece'),
    prompt: L('Put Friday night in order. One card never happened: set it aside.', 'Cuma gecesini sıraya koy. Kartlardan biri hiç yaşanmadı: onu kenara ayır.'),
    cards: [
      { id: 'k1', text: L('Elin leaves her mother’s dinner', 'Elin annesinin yemeğinden çıkıyor') },
      { id: 'k2', text: L('An estate with a ship on its door crosses onto the point', 'Kapısında gemi olan bir steyşın buruna geçiyor') },
      { id: 'k3', text: L('Elin’s heart stops', 'Elin’in kalbi duruyor') },
      { id: 'k4', text: L('Elin’s phone is unlocked', 'Elin’in telefonunun kilidi açılıyor') },
      { id: 'k5', text: L('The estate crosses back to town', 'Steyşın şehre geri geçiyor') },
      { id: 'k6', text: L('The causeway barrier comes down', 'Geçidin bariyeri iniyor') },
      { id: 'k7', text: L('A pickup stops at the closed barrier', 'Bir kamyonet kapalı bariyerin önünde duruyor') },
      { id: 'k8', text: L('Elin tells her mother she is home', 'Elin annesine eve vardığını söylüyor') },
    ],
    order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7'],
    outlier: 'k8',
    requires: {
      facts: ['f-vm-left-2145', 'f-vm-in-2229', 'f-vm-watch-2250', 'f-vm-unlock-2313', 'f-vm-out-2318', 'f-vm-closed-2320', 'f-vm-pickup-2331', 'f-vm-forwarded'],
    },
    conclusion: L('Someone was with Elin from 22:29 to 23:18 and used her phone.', '22:29 ile 23:18 arasında biri Elin’in yanındaydı ve telefonunu kullandı.'),
    confirmText: L(
      'Someone was with her from 22:29 to 23:18 and used her phone after she died. Then the causeway closed behind them.',
      'Biri 22:29’dan 23:18’e kadar yanındaydı ve öldükten sonra telefonunu kullandı. Sonra geçit arkasından kapandı.',
    ),
  },

  // ── side question: optional, makes the lie round easier
  {
    id: 'd-vm-print', kind: 'fill',
    title: L('The last thumb', 'Son başparmak'),
    prompt: L(
      'The last thumb on her phone’s screen: {print} Whose it is: {who}. When the phone was last unlocked: {time}',
      'Telefon ekranındaki son başparmak izi: {print} Kime ait olduğu: {who}. Telefonun kilidinin son açıldığı saat: {time}',
    ),
    blanks: [
      { id: 'print', type: 'fact', label: L('the print', 'iz'), accept: ['f-vm-print-maren'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin'), accept: ['maren'] },
      { id: 'time', type: 'time', label: L('unlocked', 'kilit açıldı'), accept: ['23:13'] },
    ],
    requires: { facts: ['f-vm-print-maren'] },
    conclusion: L('Maren unlocked Elin’s phone at 23:13.', 'Maren, Elin’in telefonunun kilidini 23:13’te açtı.'),
    confirmText: L('Maren unlocked her sister’s phone at 23:13.', 'Maren, kardeşinin telefonunun kilidini 23:13’te açtı.'),
  },
];
