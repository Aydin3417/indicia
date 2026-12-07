// SERVER-ONLY. W37-C: Return to Sender's dynamics layer: slips under pressure, and what the night fork changes (one
// world fact per option; walking the round beside the postmaster puts the whole lane on its doorsteps).
import type { DynamicsLayer } from '../overlay.ts';
import { L } from '../text.ts';

export const reperbanenDynamics: DynamicsLayer = {
  facts: [
    {
      id: 'f-w-rp-signed', about: ['gunnar'],
      text: L(
        'The stove rail went to the trace lab overnight, and the postmaster emptied his box alone, as on every other morning.',
        'Soba korkuluğu gece iz laboratuvarına gitti; postane müdürü kutusunu her sabahki gibi tek başına boşalttı.',
        'Die Ofenstange ging über Nacht ins Spurenlabor, und der Postmeister hat seinen Kasten allein geleert, wie an jedem anderen Morgen.',
      ),
    },
    {
      id: 'f-w-rp-walked', about: ['gunnar'],
      text: L(
        'You walked Thursday’s round beside Gunnar Fjell, door by door, and the whole lane watched you do it.',
        'Perşembe dağıtımını kapı kapı Gunnar Fjell’in yanında yürüdün; bütün sokak sizi seyretti.',
        'Sie sind die Donnerstagsrunde Tür für Tür neben Gunnar Fjell gegangen, und die ganze Gasse hat zugesehen.',
      ),
    },
  ],
  forks: {
    'fk-rp-lab': ['f-w-rp-signed'],
    'fk-rp-round': ['f-w-rp-walked'],
  },
  openingIf: {
    gunnar: [
      {
        requires: { facts: ['f-w-rp-walked'] },
        patience: -1,
        line: L(
          '(He knocks the edge of his cap square on his knee.) Half the lane has asked me why the police walk my round now. I told them to ask the police. So: ask.',
          '(Kasketinin kenarını dizine vurup düzeltir.) Sokağın yarısı polisin neden artık benim dağıtımımı yürüdüğünü sordu. Polise sorun, dedim. Buyurun, sorun.',
          '(Er stößt den Schirm seiner Mütze auf dem Knie gerade.) Die halbe Gasse hat mich gefragt, warum die Polizei jetzt meine Runde geht. Fragen Sie die Polizei, habe ich gesagt. Also: Fragen Sie.',
        ),
      },
    ],
  },
  slips: {
    // the culprit, once strained: he could write Halvor's cards himself
    'c-rp-gunnar-always': {
      at: 'strained',
      line: L(
        'Green ink, the move at the top, the dates beneath. I could write his cards in my — (The squaring stops.) I stamped them. At my counter. That’s all I ever did.',
        'Yeşil mürekkep, en üstte hamle, altında tarihler. Kartlarını uykumda — (Hizalama durur.) Damgalardım. Kendi gişemde. Tek yaptığım buydu.',
        'Grüne Tinte, oben der Zug, darunter die Daten. Seine Karten könnte ich im – (Das Geradestoßen hört auf.) Ich habe sie gestempelt. An meinem Schalter. Mehr habe ich nie getan.',
      ),
    },
    // an innocent: the second job, not the death
    'c-rp-derya-late': {
      at: 'strained',
      facts: ['f-rp-derya-1045'],
      line: L(
        'The breakfast shift at the hotel always runs over, and if the municipality finds out I have a second — (She turns the phone face down.) The log says what they pay for.',
        'Oteldeki kahvaltı vardiyası hep uzuyor; belediye ikinci bir işim olduğunu öğrenirse — (Telefonu ters çevirir.) Kayıtta onların parasını ödediği saat yazıyor.',
        'Die Frühstücksschicht im Hotel dauert immer länger, und wenn die Stadt erfährt, dass ich eine zweite – (Sie dreht das Handy mit dem Display nach unten.) Im Protokoll steht, wofür sie bezahlen.',
      ),
    },
  },
};
