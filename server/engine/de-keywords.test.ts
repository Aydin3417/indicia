// W35: typed free questions in German find their topic in every case (German terms appended to the topic keyword
// groups; the English and Turkish terms are unchanged, proven by `scripts/check-de.ts --against`, see
// docs/handoff/W35-S.md). A few EN/TR questions are checked too, so the German terms did not pull them elsewhere.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_CASES } from '../cases/index.ts';
import { classifyOffline } from './matcher.ts';

const top = (caseId: string, suspectId: string, q: string) => {
  const c = ALL_CASES.find((x) => x.id === caseId)!;
  const s = c.suspects.find((x) => x.id === suspectId)!;
  return classifyOffline(s, q).topicIds[0];
};

const GERMAN: [string, string, string, string][] = [
  ['kessler-workshop', 'clara', 'Wo waren Sie am Donnerstagabend?', 't-evening'],
  ['kessler-workshop', 'clara', 'Ist die Geige im Tresor eine Kopie?', 't-guadagnini'],
  ['kessler-workshop', 'clara', 'Wer erbt das Geschäft? Hatte die Firma Schulden?', 't-business'],
  ['kessler-workshop', 'clara', 'Gehört Ihnen dieser Ohrring?', 't-earring'],
  ['kessler-workshop', 'jonas', 'Wann haben Sie ihn heute Morgen gefunden?', 't-discovery'],
  ['kessler-workshop', 'jonas', 'Wer hatte den Ersatzchip für die Hintertür?', 't-spare'],
  ['kessler-workshop', 'miriam', 'Was steht in der Klausel Ihres Vertrags über den Todesfall?', 't-clause'],
  ['kessler-workshop', 'leo', 'Hast du den Bogen aus der Vitrine gestohlen?', 't-bow'],
  ['fennick-yard', 'bram', 'Warum haben Sie die Versicherung im August erhöht?', 't-insurance'],
  ['fennick-yard', 'oskar', 'Wer kennt den Zahlencode für das Tor?', 't-codes'],
  ['fennick-yard', 'oskar', 'Warum hat die Kamera nichts aufgezeichnet?', 't-camera'],
  ['skarnes-point', 'maren', 'Kennen Sie die Geheimzahl von Elins Handy?', 't-phone'],
  ['skarnes-point', 'aksel', 'Worüber haben Sie beim Abendessen gestritten?', 't-row'],
  ['skarnes-point', 'henrik', 'Wer fährt die Dienstwagen der Reederei?', 't-cars'],
  ['meteorite-gallery', 'simon', 'Wie lief die Nachzählung der Schublade?', 't-recount'],
  ['meteorite-gallery', 'astrid', 'Wer erbt die Wohnung?', 't-flat'],
  ['meteorite-gallery', 'konrad', 'Wollten Sie die Sammlung kaufen?', 't-collection'],
  ['nordbad-pier', 'marit', 'Warum war Ihnen das Schwimmen verboten?', 't-ban'],
  ['nordbad-pier', 'henny', 'Worüber haben Sie mit Tor gestritten?', 't-quarrel'],
  ['skarvoy-station', 'jorunn', 'Wer ist der Kuckuck im Notizbuch?', 't-birds'],
  ['skarvoy-station', 'arne', 'Woher kam das Geld für den neuen Motor?', 't-boat'],
  ['skarvoy-station', 'mats', 'Hat Rakel Ihrem Dekan einen Brief geschrieben?', 't-paper'],
  ['reperbanen-post', 'sindre', 'Was haben Sie im Pfandhaus versetzt? Haben Sie etwas verpfändet?', 't-morning'],
  ['reperbanen-post', 'derya', 'Was stand auf dem Umschlag, den er Ihnen gab?', 't-letter'],
  ['reperbanen-post', 'ingrid', 'Wann haben Sie Ihren Vater angerufen?', 't-call'],
  ['kaigata-radio', 'lise', 'Wie ist Ihre Thermoskanne mit dem Honig zu Peder gekommen?', 't-flask'],
  ['kaigata-radio', 'kristoffer', 'Haben Sie Schulden? Wetten Sie beim Trabrennen?', 't-debt'],
  ['kaigata-radio', 'torbjorn', 'Haben Sie die Tabletten Ihrer Mutter in die Apotheke gebracht?', 't-mother'],
  ['kaigata-radio', 'torbjorn', 'Wollte Ihre Frau die Scheidung?', 't-lise'],
];

test('German typed questions find the intended topic in every case', () => {
  for (const [c, s, q, want] of GERMAN) assert.equal(top(c, s, q), want, `${c}/${s}: ${q}`);
  assert.deepEqual(new Set(GERMAN.map((g) => g[0])).size, 8); // every case but the tutorial (W34-P has its own test)
});

test('English and Turkish questions still go where they went', () => {
  const same: [string, string, string, string][] = [
    ['kessler-workshop', 'clara', 'Where were you on Thursday evening?', 't-evening'],
    ['kessler-workshop', 'leo', 'Did you steal the bow?', 't-bow'],
    ['kessler-workshop', 'jonas', 'Who had the spare fob?', 't-spare'],
    ['skarnes-point', 'maren', 'Do you know the code of her phone?', 't-phone'],
    ['kaigata-radio', 'lise', 'Who made the tea in your flask?', 't-flask'],
    ['kessler-workshop', 'clara', 'Perşembe akşamı neredeydiniz?', 't-evening'],
    ['meteorite-gallery', 'astrid', 'Daireyi kim miras alıyor?', 't-flat'],
    ['reperbanen-post', 'ingrid', 'Babanızı ne zaman aradınız?', 't-call'],
  ];
  for (const [c, s, q, want] of same) assert.equal(top(c, s, q), want, `${c}/${s}: ${q}`);
  // Turkish "geldi" (came) and "tür" (kind) must not reach the German money / door terms
  assert.notEqual(top('kaigata-radio', 'kristoffer', 'Ne zaman geldiniz?'), 't-debt');
});
