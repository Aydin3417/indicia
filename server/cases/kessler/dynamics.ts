// SERVER-ONLY. W37-C: the Kessler Workshop's dynamics layer: the slips pressure can draw out, and what the night
// forks change in the world (one world fact per option; the chased option reaches Clara the next morning).
import type { DynamicsLayer } from '../overlay.ts';
import { L } from '../text.ts';

export const kesslerDynamics: DynamicsLayer = {
  facts: [
    {
      id: 'f-w-volvo-quiet', about: ['clara'],
      text: L(
        'The morning team lifted Clara’s Volvo after she had left for work. Nobody has told her yet.',
        'Sabah ekibi Clara’nın Volvo’sunu o işe çıktıktan sonra çekti. Henüz kimse ona söylemedi.',
        'Das Frühteam hat Claras Volvo aufgeladen, nachdem sie zur Arbeit gefahren war. Bisher hat es ihr niemand gesagt.',
      ),
    },
    {
      id: 'f-w-volvo-watched', about: ['clara'],
      text: L(
        'Clara watched from her window while her Volvo was lifted in the night, and rang her lawyer before the truck reached the corner.',
        'Clara, Volvo’su gece çekilirken penceresinden izledi; çekici köşeyi dönmeden avukatını aradı.',
        'Clara hat vom Fenster aus zugesehen, wie ihr Volvo in der Nacht aufgeladen wurde, und ihren Anwalt angerufen, bevor der Abschleppwagen um die Ecke war.',
      ),
    },
    {
      id: 'f-w-geneva-fax', about: ['clara'],
      text: L(
        'The request to Halberd went to Geneva in writing. Nobody there has picked up a phone about it.',
        'Halberd’e talep Cenevre’ye yazılı gitti. Oradan kimse bu yüzden telefona sarılmadı.',
        'Das Ersuchen an Halberd ging schriftlich nach Genf. Dort hat deswegen niemand zum Telefon gegriffen.',
      ),
    },
    {
      id: 'f-w-geneva-rang', about: ['clara'],
      text: L(
        'After your call, Halberd’s compliance officer rang the company that sold them the violin in September, to ask why the police are calling.',
        'Senin telefonundan sonra Halberd’in uyum sorumlusu, onlara eylülde kemanı satan şirketi arayıp polisin neden sorduğunu öğrenmek istedi.',
        'Nach Ihrem Anruf hat Halberds Compliance-Beauftragter die Firma angerufen, die ihnen im September die Geige verkauft hat, und gefragt, warum sich die Polizei meldet.',
      ),
    },
  ],
  forks: {
    'fk-morning': ['f-w-volvo-quiet'],
    'fk-tonight': ['f-w-volvo-watched'],
    'fk-letter': ['f-w-geneva-fax'],
    'fk-call': ['f-w-geneva-rang'],
  },
  openingIf: {
    clara: [
      {
        requires: { facts: ['f-w-geneva-rang'] },
        line: L(
          'Geneva rang my office this morning. Halberd want to know why the police are asking about their invoice. (Her hands stay flat on the table.) So do I, Detective.',
          'Bu sabah Cenevre ofisimi aradı. Halberd, polisin neden faturalarını sorduğunu öğrenmek istiyor. (Elleri masanın üstünde, kıpırdamadan durur.) Ben de öyle, Komiser.',
          'Heute Morgen hat Genf in meinem Büro angerufen. Halberd möchte wissen, warum sich die Polizei nach ihrer Rechnung erkundigt. (Ihre Hände bleiben flach auf dem Tisch liegen.) Ich auch.',
        ),
      },
      {
        // she knows: she comes guarded, with the lawyer of n1-lawyer outside the door
        requires: { facts: ['f-w-volvo-watched'] },
        patience: -1,
        line: L(
          'You took my car in the middle of the night. The man from Brandauer & Holm is outside, and he says I needn’t answer anything. (She straightens a cuff.) Ask. I’ll decide what I answer.',
          'Arabamı gece vakti çekip götürdünüz. Brandauer & Holm’dan gelen adam dışarıda; hiçbir şeye cevap vermek zorunda olmadığımı söylüyor. (Manşetini düzeltir.) Sorun. Neye cevap vereceğime ben karar veririm.',
          'Sie haben mir mitten in der Nacht den Wagen weggenommen. Der Herr von Brandauer & Holm wartet draußen und sagt, ich muss überhaupt nichts beantworten. (Sie zupft eine Manschette zurecht.) Fragen Sie. Was ich beantworte, entscheide ich.',
        ),
      },
    ],
  },
  slips: {
    // the culprit, once strained: she knows what the call was really about before she admits it (t-call)
    'c-clara-money': {
      at: 'strained',
      line: L(
        'He said he’d had the Guadagnini under the lamp, and the varnish — (She stops, and straightens a cuff.) The business. He was upset about money.',
        'Guadagnini’yi lambanın altına koyduğunu, verniğin de — (Durur, manşetini düzeltir.) İşler. Para yüzünden üzgündü.',
        'Er sagte, er habe die Guadagnini unter der Lampe gehabt, und der Lack – (Sie bricht ab und zupft eine Manschette zurecht.) Das Geschäft. Er war wegen Geld aufgebracht.',
      ),
    },
    // an innocent: the bow, not the murder
    'c-leo-woman': {
      at: 'strained',
      line: L(
        'I didn’t hang around. I had to get to the cabinet before — (He pulls his sleeves down over his hands.) My charger. I had to get my charger.',
        'Oyalanmadım. Ondan önce dolaba yetişmem lazımdı — (Kollarını ellerinin üstüne çeker.) Şarj aletim. Şarj aletimi almam lazımdı.',
        'Ich bin nicht lange geblieben. Ich musste an den Schrank, bevor – (Er zieht die Ärmel über die Hände.) Mein Ladekabel. Ich musste mein Ladekabel holen.',
      ),
    },
  },
};
