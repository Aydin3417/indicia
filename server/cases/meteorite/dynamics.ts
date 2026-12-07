// SERVER-ONLY. W37-C: Nothing Was Stolen's dynamics layer: slips under pressure, and what the night fork changes
// (one world fact per option; a walk in the rain with Nils reaches Simon through the museum's morning shift).
import type { DynamicsLayer } from '../overlay.ts';
import { L } from '../text.ts';

export const meteoriteDynamics: DynamicsLayer = {
  facts: [
    {
      id: 'f-w-mt-signed', about: ['simon'],
      text: L(
        'You signed for the Wi-Fi log; the contractor pulled it overnight without a word to anyone at the museum.',
        'Wi-Fi kaydı için imzayı attın; teknisyen müzede kimseye tek kelime etmeden kaydı gece çekti.',
        'Sie haben für das WLAN-Protokoll unterschrieben; der Dienstleister hat es über Nacht gezogen, ohne im Museum ein Wort zu sagen.',
      ),
    },
    {
      id: 'f-w-mt-walked', about: ['simon'],
      text: L(
        'Nils told the museum’s morning shift that a detective had walked his round with him in the rain.',
        'Nils müzenin sabah vardiyasına, bir komiserin yağmurda onunla turunu yürüdüğünü anlattı.',
        'Nils hat der Frühschicht im Museum erzählt, dass jemand von der Polizei im Regen seine Runde mit ihm gegangen ist.',
      ),
    },
  ],
  forks: {
    'fk-mt-it': ['f-w-mt-signed'],
    'fk-mt-walk': ['f-w-mt-walked'],
  },
  openingIf: {
    simon: [
      {
        requires: { facts: ['f-w-mt-walked'] },
        patience: -1,
        line: L(
          'Nils tells everyone you walked his round with him last night. In the rain. (He turns the lens on its cord, and turns it.) Thorough. Ask, Detective.',
          'Nils herkese dün akşam yağmurda onunla turunu yürüdüğünüzü anlatıyor. (Büyüteci ipinde çevirir, çevirir.) Titizsiniz. Sorun, Komiser.',
          'Nils erzählt jedem, dass Sie gestern Abend im Regen seine Runde mit ihm gegangen sind. (Er dreht die Lupe an ihrer Schnur, und dreht sie.) Gründlich. Fragen Sie.',
        ),
      },
    ],
  },
  slips: {
    // the culprit, once strained: he knows the store's lights were on
    'c-mt-simon-bay': {
      at: 'strained',
      line: L(
        'The lights in the store were already — (The lens stops.) I never went down. I said so.',
        'Depodaki ışıklar zaten — (Büyüteç durur.) Aşağı hiç inmedim. Söyledim ya.',
        'Im Lager brannte schon das – (Die Lupe hält still.) Ich bin nie hinuntergegangen. Das habe ich gesagt.',
      ),
    },
    // an innocent (of the murder): what Simon brought with the slice
    'c-mt-wiik-etched': {
      at: 'uneasy',
      facts: ['f-mt-job-simon'],
      line: L(
        'He brought a photograph of the Brunnsvik with it, for the etch. A reference, he called it — (He rolls the cigarillo.) Museum work. He paid cash.',
        'Yanında Brunnsvik’in bir fotoğrafını da getirdi, aşındırma için. Örnek, dedi — (Puroyu parmaklarının arasında yuvarlar.) Müze işi. Nakit ödedi.',
        'Er brachte ein Foto der Brunnsvik mit, für die Ätzung. Eine Vorlage, nannte er es – (Er rollt den Zigarillo.) Museumsarbeit. Er hat bar bezahlt.',
      ),
    },
  },
};
