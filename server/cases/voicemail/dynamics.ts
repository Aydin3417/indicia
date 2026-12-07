// SERVER-ONLY. W37-C: The Voicemail's dynamics layer: slips under pressure, and what the night fork changes (one
// world fact per option; a night in Sigrid's kitchen reaches Maren at breakfast).
import type { DynamicsLayer } from '../overlay.ts';
import { L } from '../text.ts';

export const voicemailDynamics: DynamicsLayer = {
  facts: [
    {
      id: 'f-w-vm-copied', about: ['maren'],
      text: L(
        'A constable copied the message at Sigrid’s door. The phone stayed with her, and Maren has not heard about it.',
        'Bir polis memuru mesajı Sigrid’in kapısında kopyaladı. Telefon onda kaldı; Maren’in bundan haberi yok.',
        'Ein Polizist hat die Nachricht an Sigrids Tür kopiert. Das Telefon blieb bei ihr, und Maren weiß nichts davon.',
      ),
    },
    {
      id: 'f-w-vm-kitchen', about: ['maren'],
      text: L(
        'At breakfast Sigrid told Maren that a detective had sat up with her, playing the message again and again.',
        'Sigrid kahvaltıda Maren’e, bir komiserin onunla oturup mesajı defalarca dinlediğini anlattı.',
        'Beim Frühstück hat Sigrid Maren erzählt, dass jemand von der Polizei mit ihr aufgeblieben ist und die Nachricht immer wieder abgespielt hat.',
      ),
    },
  ],
  forks: {
    'fk-vm-lab': ['f-w-vm-copied'],
    'fk-vm-sit': ['f-w-vm-kitchen'],
  },
  openingIf: {
    maren: [
      {
        requires: { facts: ['f-w-vm-kitchen'] },
        patience: -1,
        line: L(
          'Mother says you sat up with her half the night, playing it. (She checks her watch.) She hasn’t slept. I hope it was worth it, Detective.',
          'Annem gecenin yarısına kadar yanında oturup onu dinlediğinizi söylüyor. (Kol saatine bakar.) Gözünü bile kırpmadı. Umarım değmiştir, Komiser.',
          'Mutter sagt, Sie hätten die halbe Nacht bei ihr gesessen und es abgespielt. (Sie sieht auf ihre Armbanduhr.) Sie hat nicht geschlafen. Ich hoffe, es hat sich gelohnt.',
        ),
      },
    ],
  },
  slips: {
    // the culprit, once strained: she was at the top of the stairs
    'c-vm-maren-fifteen': {
      at: 'strained',
      line: L(
        'She stood at the top of the stairs and told me I never had a — (She checks her watch.) She sold them in a paragraph. On paper.',
        'Merdivenin başında durup bana hiç kendi hayatım olmadığını — (Kol saatine bakar.) Bir paragrafla sattı onları. Kâğıt üstünde.',
        'Sie stand oben an der Treppe und sagte mir, ich hätte nie ein – (Sie sieht auf ihre Armbanduhr.) Sie hat sie in einem Absatz verkauft. Auf Papier.',
      ),
    },
    // an innocent: the drink, not the death
    'c-vm-aksel-skipper': {
      at: 'strained',
      facts: ['f-vm-cans'],
      line: L(
        'Then two cans in the cab at the barrier, while I waited for it to — (He cracks a knuckle.) Then I drove. That’s all.',
        'Sonra bariyerde, açılmasını beklerken kabinde iki kutu daha — (Bir parmağını çıtlatır.) Sonra sürdüm. O kadar.',
        'Dann zwei Dosen im Führerhaus an der Schranke, während ich gewartet habe, dass sie – (Er lässt einen Knöchel knacken.) Dann bin ich gefahren. Das ist alles.',
      ),
    },
  },
};
