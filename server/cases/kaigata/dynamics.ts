// SERVER-ONLY. W37-C: The Last Request's dynamics layer: slips under pressure, and what the night fork changes (one
// world fact per option; a borrowed car at the bottom of Bakkevei is seen from the house).
import type { DynamicsLayer } from '../overlay.ts';
import { L } from '../text.ts';

export const kaigataDynamics: DynamicsLayer = {
  facts: [
    {
      id: 'f-w-lr-signed', about: ['torbjorn'],
      text: L(
        'The flask went to the fingerprint lab overnight. Nobody on Bakkevei saw a police car.',
        'Termos gece parmak izi laboratuvarına gitti. Bakkevei’de kimse polis arabası görmedi.',
        'Die Thermoskanne ging über Nacht ins Fingerabdrucklabor. In der Bakkevei hat niemand ein Polizeiauto gesehen.',
      ),
    },
    {
      id: 'f-w-lr-watched', about: ['torbjorn'],
      text: L(
        'Torbjørn Aamodt saw the borrowed car at the bottom of Bakkevei when he carried his bin down at dawn.',
        'Torbjørn Aamodt şafakta çöp kutusunu aşağı indirirken Bakkevei’nin dibindeki ödünç arabayı gördü.',
        'Torbjørn Aamodt hat den geliehenen Wagen unten an der Bakkevei gesehen, als er im Morgengrauen seine Tonne hinuntertrug.',
      ),
    },
  ],
  forks: {
    'fk-lr-lab': ['f-w-lr-signed'],
    'fk-lr-dawn': ['f-w-lr-watched'],
  },
  openingIf: {
    torbjorn: [
      {
        requires: { facts: ['f-w-lr-watched'] },
        patience: -1,
        line: L(
          'You sat at the bottom of my road at dawn. (He winds the tape tight round his finger.) Lise saw you too. She cried. Ask your questions.',
          'Şafakta yolumun dibinde oturuyordunuz. (Bandı parmağına sımsıkı sarar.) Lise de gördü. Ağladı. Sorularınızı sorun.',
          'Sie haben im Morgengrauen unten an meiner Straße gesessen. (Er wickelt das Band fest um den Finger.) Lise hat Sie auch gesehen. Sie hat geweint. Stellen Sie Ihre Fragen.',
        ),
      },
    ],
  },
  slips: {
    // the culprit, once strained: not every box went back
    'c-lr-tor-returned': {
      at: 'strained',
      facts: ['f-lr-gerd-rx'],
      line: L(
        'Every box she had. Except the blue ones, they were already — (He winds the tape tight round his finger.) Every box. Ask the chemist.',
        'Ne kutusu varsa. Mavi olanlar hariç, onlar zaten — (Bandı parmağına sımsıkı sarar.) Bütün kutuları. Eczacıya sorun.',
        'Jede Packung, die sie hatte. Bis auf die blauen, die waren schon – (Er wickelt das Band fest um den Finger.) Jede Packung. Fragen Sie in der Apotheke.',
      ),
    },
    // an innocent: Kristoffer's money, not the flask
    'c-lr-oda-stairs': {
      at: 'strained',
      facts: ['f-lr-kris-stairs'],
      line: L(
        'Two cigarettes. Kristoffer came out after me and asked whether Peder had said anything about money — (She rolls the cigarette along her knuckles.) Two cigarettes, that’s all.',
        'İki sigara. Kristoffer arkamdan çıktı, Peder para hakkında bir şey söyledi mi diye sordu — (Sigarayı boğumlarında yuvarlar.) İki sigara, o kadar.',
        'Zwei Zigaretten. Kristoffer kam mir nach und fragte, ob Peder etwas über Geld gesagt hat – (Sie rollt die Zigarette über ihre Knöchel.) Zwei Zigaretten, mehr nicht.',
      ),
    },
  },
};
