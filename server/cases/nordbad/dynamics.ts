// SERVER-ONLY. W37-C: First Snow's dynamics layer: slips under pressure, and what the night fork changes (one world
// fact per option; a dawn walk with Ilse is all over the club by breakfast, and Viggo hears it).
import type { DynamicsLayer } from '../overlay.ts';
import { L } from '../text.ts';

export const nordbadDynamics: DynamicsLayer = {
  facts: [
    {
      id: 'f-w-nb-signed', about: ['viggo'],
      text: L(
        'The treasurer exported the sauna readings overnight and told nobody else at the club.',
        'Sayman saunanın ölçümlerini gece dışa aktardı; kulüpte başka kimseye söylemedi.',
        'Die Kassenwartin hat die Saunamesswerte über Nacht exportiert und sonst niemandem im Verein etwas gesagt.',
      ),
    },
    {
      id: 'f-w-nb-walked', about: ['viggo'],
      text: L(
        'By breakfast the whole club knew you had walked the pier with Ilse at dawn and typed up every word she counted.',
        'Kahvaltı vaktinde bütün kulüp, şafakta Ilse’yle iskelede yürüdüğünü ve saydığı her şeyi kelimesi kelimesine yazıya geçirdiğini duymuştu.',
        'Beim Frühstück wusste der ganze Verein, dass Sie bei Tagesanbruch mit Ilse über den Steg gegangen sind und jedes Wort ihrer Zählung zu Protokoll genommen haben.',
      ),
    },
  ],
  forks: {
    'fk-nb-data': ['f-w-nb-signed'],
    'fk-nb-walk': ['f-w-nb-walked'],
  },
  openingIf: {
    viggo: [
      {
        requires: { facts: ['f-w-nb-walked'] },
        patience: -1,
        line: L(
          'Ilse’s been telling the whole club you walked the pier with her. (He rubs at the soot in his fingers.) She counts everything, that woman. Go on, then.',
          'Ilse bütün kulübe sizinle iskelede yürüdüğünü anlatıyor. (Parmaklarındaki isi ovar.) Her şeyi sayar o kadın. Hadi, sorun bakalım.',
          'Ilse erzählt dem ganzen Verein, dass Sie mit ihr über den Steg gegangen sind. (Er reibt am Ruß in seinen Fingern.) Die zählt alles, diese Frau. Also los.',
        ),
      },
    ],
  },
  slips: {
    // the culprit, once strained: what Tor meant to say on Sunday
    'c-nb-viggo-duty': {
      at: 'strained',
      line: L(
        'Seventeen years I kept the boy’s name clean of it. And Tor wanted to stand up on Sunday and — (He rubs at the soot in his fingers.) Tor wanted to read a poem. On Sunday.',
        'On yedi yıl çocuğun adını bundan uzak tuttum. Tor da pazar günü kalkıp — (Parmaklarındaki isi ovar.) Tor bir şiir okumak istiyordu. Pazar günü.',
        'Siebzehn Jahre habe ich den Namen des Jungen da rausgehalten. Und Tor wollte am Sonntag aufstehen und – (Er reibt am Ruß in seinen Fingern.) Tor wollte ein Gedicht vorlesen. Am Sonntag.',
      ),
    },
    // an innocent: the ban, not the death
    'c-nb-marit-swim': {
      at: 'uneasy',
      facts: ['f-nb-marit-banned'],
      line: L(
        'He banned me in November. And still he stood on the deck every night, watching the slipway in case — (She blows into her hands.) In case nothing. I swim fine.',
        'Kasımda yasakladı beni. Yine de her gece güverteye çıkıp kızağa bakardı, ya bir — (Avuçlarına üfler.) Ya hiçbir şey. Ben iyi yüzerim.',
        'Im November hat er es mir verboten. Und trotzdem stand er jeden Abend auf dem Deck und sah zur Slipanlage, falls – (Sie haucht in ihre Hände.) Falls gar nichts. Ich schwimme gut.',
      ),
    },
  },
};
