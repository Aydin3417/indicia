// SERVER-ONLY. W37-C: Ash and Glaze's dynamics layer: slips under pressure, and what the two night forks change
// (one world fact per option; a chased night reaches Oskar Dahl through his club and his insurer).
import type { DynamicsLayer } from '../overlay.ts';
import { L } from '../text.ts';

export const fennickDynamics: DynamicsLayer = {
  facts: [
    {
      id: 'f-w-teo-gate', about: ['oskar'],
      text: L(
        'Teo Varela gave his statement to the airport police at the gate and flew to Lisbon. Nobody at the Harbour Club knows.',
        'Teo Varela ifadesini kapıda havalimanı polisine verdi ve Lizbon’a uçtu. Harbour Club’dan kimsenin haberi yok.',
        'Teo Varela hat seine Aussage am Gate bei der Flughafenpolizei gemacht und ist nach Lissabon geflogen. Im Harbour Club weiß niemand davon.',
      ),
    },
    {
      id: 'f-w-teo-kitchen', about: ['oskar'],
      text: L(
        'By breakfast the Harbour Club knew that a detective had sat in the doorman’s kitchen half the night.',
        'Kahvaltı vaktinde Harbour Club’da herkes bir komiserin kapı görevlisinin mutfağında gecenin yarısını geçirdiğini biliyordu.',
        'Beim Frühstück wusste der Harbour Club schon, dass jemand von der Polizei die halbe Nacht in der Küche des Portiers gesessen hatte.',
      ),
    },
    {
      id: 'f-w-heater-held', about: ['oskar'],
      text: L(
        'The heater stayed with Holm for your lab. The insurer’s adjuster left the yard without it.',
        'Isıtıcı senin laboratuvarın için Holm’da kaldı. Sigortacının eksperi avludan eli boş ayrıldı.',
        'Der Radiator blieb für Ihr Labor bei Holm. Der Gutachter der Versicherung verließ den Hof ohne ihn.',
      ),
    },
    {
      id: 'f-w-heater-opened', about: ['oskar'],
      text: L(
        'The insurer’s adjuster watched the heater opened at the yard and wrote down for the insurer what he saw.',
        'Sigortacının eksperi ısıtıcının avluda açılışını izledi, gördüklerini sigorta şirketi için tek tek not etti.',
        'Der Gutachter der Versicherung hat zugesehen, wie der Radiator im Hof geöffnet wurde, und für die Versicherung notiert, was er sah.',
      ),
    },
  ],
  forks: {
    'fk-teo-written': ['f-w-teo-gate'],
    'fk-teo-tonight': ['f-w-teo-kitchen'],
    'fk-seal': ['f-w-heater-held'],
    'fk-salvage': ['f-w-heater-opened'],
  },
  openingIf: {
    oskar: [
      {
        requires: { facts: ['f-w-heater-opened'] },
        patience: -1,
        line: L(
          'My insurer rang this morning. Their man stood at the yard with yours, and now they will not discuss my claim. (He does not offer coffee.) What did you show him, Detective?',
          'Sigortacım bu sabah aradı. Onların adamı sizinkiyle birlikte avludaymış; şimdi hasar dosyamı konuşmak bile istemiyorlar. (Bu kez kahve teklif etmez.) Ona ne gösterdiniz, Komiser?',
          'Meine Versicherung hat heute Morgen angerufen. Ihr Mann stand mit Ihrem im Hof, und jetzt wollen sie über meinen Schaden nicht mehr reden. (Er bietet keinen Kaffee an.) Was haben Sie ihm gezeigt?',
        ),
      },
      {
        requires: { facts: ['f-w-teo-kitchen'] },
        patience: -1,
        line: L(
          'The club secretary rang me at breakfast. You spent half the night in our doorman’s kitchen, I hear. (He pours the coffee himself, and spills it.) Well. Ask, Detective.',
          'Kulübün sekreteri kahvaltıda aradı. Kapı görevlimizin mutfağında gecenin yarısını geçirmişsiniz, öyle duydum. (Kahveyi kendisi doldurur, taşırır.) Peki. Sorun, Komiser.',
          'Der Clubsekretär hat mich beim Frühstück angerufen. Sie haben die halbe Nacht in der Küche unseres Portiers gesessen, höre ich. (Er schenkt den Kaffee selbst ein und verschüttet ihn.) Nun gut. Fragen Sie.',
        ),
      },
    ],
  },
  slips: {
    // the culprit, once strained: he chose Unit 4's code himself (the gate log's 01:36)
    'c-oskar-reset': {
      at: 'strained',
      facts: ['f-codes-list'],
      line: L(
        'Every September. Unit 4’s I chose myself this year; Agnes never bothers with — (He takes off his glasses.) The insurers like it. That is all.',
        'Her eylül. Bu yıl 4 numaranın şifresini ben seçtim; Agnes böyle şeylerle hiç — (Gözlüğünü çıkarır.) Sigortacılar böyle istiyor. O kadar.',
        'Jeden September. Den von Einheit 4 habe ich dieses Jahr selbst ausgesucht; Agnes kümmert sich ja nie um – (Er nimmt die Brille ab.) Die Versicherer wollen es so. Das ist alles.',
      ),
    },
    // an innocent: Dahl's offer, not the fire
    'c-bram-debt': {
      at: 'uneasy',
      facts: ['f-bram-fee'],
      line: L(
        'Dahl knew the figure before I did. Fifteen thousand, he said, if I could get Mum to — (The keys stop.) Not a fire. I’d never burn her work.',
        'Dahl rakamı benden önce biliyordu. Annemi ikna edersem on beş bin, dedi — (Anahtarların şıngırtısı kesilir.) Yangın değil. Onun işini asla yakmam.',
        'Dahl kannte die Summe vor mir. Fünfzehntausend, sagte er, wenn ich Mama dazu bringe – (Die Schlüssel verstummen.) Kein Feuer. Ihre Arbeit würde ich nie verbrennen.',
      ),
    },
  },
};
