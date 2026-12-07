// SERVER-ONLY. W37-C: Night Passage's dynamics layer: slips under pressure, and what the two night forks change (one
// world fact per option; Arne does not forget who took him across, and Liv tells Jorunn about the night's listening).
import type { DynamicsLayer } from '../overlay.ts';
import { L } from '../text.ts';

export const skarvoyDynamics: DynamicsLayer = {
  facts: [
    {
      id: 'f-w-sv-launch', about: ['arne'],
      text: L(
        'The station boat stayed sealed; Arne went across to his wife on the morning launch.',
        'İstasyonun teknesi mühürlü kaldı; Arne karısının yanına sabah motoruyla geçti.',
        'Das Stationsboot blieb versiegelt; Arne fuhr mit dem Morgenboot zu seiner Frau hinüber.',
      ),
    },
    {
      id: 'f-w-sv-crossed', about: ['arne'],
      text: L(
        'You broke the seal and took Arne across to his wife yourself. He has not forgotten it.',
        'Mührü kırıp Arne’yi karısının yanına kendin götürdün. Bunu unutmadı.',
        'Sie haben das Siegel gebrochen und Arne selbst zu seiner Frau hinübergebracht. Er hat es nicht vergessen.',
      ),
    },
    {
      id: 'f-w-sv-mast-signed', about: ['liv', 'jorunn'],
      text: L(
        'You signed for the mast. Liv went to bed with her recording and told nobody.',
        'Baz istasyonu için imzayı attın. Liv kaydıyla yatmaya gitti, kimseye bir şey demedi.',
        'Sie haben für den Mast unterschrieben. Liv ging mit ihrer Aufnahme ins Bett und hat niemandem etwas erzählt.',
      ),
    },
    {
      id: 'f-w-sv-listened', about: ['liv', 'jorunn'],
      text: L(
        'At breakfast Liv told Jorunn that you had sat up with her into the small hours, listening to the minute before the latch.',
        'Liv kahvaltıda Jorunn’a, seninle gecenin geç saatlerine kadar oturup mandaldan önceki o bir dakikayı dinlediğinizi anlattı.',
        'Beim Frühstück hat Liv Jorunn erzählt, dass Sie bis in die frühen Morgenstunden mit ihr wach geblieben sind und die Minute vor dem Riegel angehört haben.',
      ),
    },
  ],
  forks: {
    'fk-sv-seal': ['f-w-sv-launch'],
    'fk-sv-cross': ['f-w-sv-crossed'],
    'fk-sv-mast': ['f-w-sv-mast-signed'],
    'fk-sv-listen': ['f-w-sv-listened'],
  },
  openingIf: {
    // a kindness the boatman repays: more patience that day
    arne: [
      {
        requires: { facts: ['f-w-sv-crossed'] },
        patience: 1,
        line: L(
          'You brought me to her. (He ties a knot in the cord and leaves it tied.) Ask me what you like, Detective.',
          'Beni ona götürdünüz. (İpe bir düğüm atar ve çözmez.) Ne isterseniz sorun, Komiser.',
          'Sie haben mich zu ihr gebracht. (Er knotet die Schnur und lässt den Knoten.) Fragen Sie, was Sie wollen.',
        ),
      },
    ],
    jorunn: [
      {
        requires: { facts: ['f-w-sv-listened'] },
        patience: -1,
        line: L(
          'Liv says you sat up half the night with her recorder. (She rubs the pale band on her little finger.) Wind and birds, Detective. That’s all there is on it.',
          'Liv, gecenin yarısına kadar onun ses kaydedicisiyle oturduğunuzu söylüyor. (Serçe parmağındaki soluk izi ovar.) Rüzgâr ve kuş, Komiser. Başka bir şey yok üstünde.',
          'Liv sagt, Sie hätten die halbe Nacht mit ihrem Aufnahmegerät gesessen. (Sie reibt über den hellen Streifen an ihrem kleinen Finger.) Wind und Vögel. Mehr ist da nicht drauf.',
        ),
      },
    ],
  },
  slips: {
    // the culprit, at breaking point: the engine the chicks paid for
    'c-sv-jorunn-heir': {
      at: 'breaking',
      facts: ['f-sv-donation'],
      line: L(
        'She was going to give me all of it. The station, the series, the boat with its new — (She rubs the pale band on her little finger.) The engine runs well. Arne says so.',
        'Hepsini bana bırakacaktı. İstasyonu, kayıtları, yeni motoruyla tekneyi — (Serçe parmağındaki soluk izi ovar.) Motor iyi çalışıyor. Arne öyle diyor.',
        'Sie wollte mir alles geben. Die Station, die Reihe, das Boot mit dem neuen – (Sie reibt über den hellen Streifen an ihrem kleinen Finger.) Der Motor läuft gut. Sagt Arne.',
      ),
    },
    // an innocent: the copied data, not the fall
    'c-sv-mats-wryneck': {
      at: 'uneasy',
      line: L(
        'A wryneck twists its head right round and hisses like a snake when you hold it. She said I’d take anything that wasn’t ringed — (He polishes his glasses on his scarf.) She was joking. Mostly.',
        'Boyunçeviren, elinde tutarken başını tamamen arkaya çevirip yılan gibi tıslar. Halkası olmayan ne varsa alırım derdi — (Gözlüğünü atkısıyla siler.) Şakaydı. Çoğunlukla.',
        'Ein Wendehals dreht den Kopf ganz herum und zischt wie eine Schlange, wenn man ihn hält. Sie sagte, ich würde alles mitnehmen, was keinen Ring trägt – (Er putzt seine Brille am Schal.) Sie hat gescherzt. Meistens.',
      ),
    },
  },
};
