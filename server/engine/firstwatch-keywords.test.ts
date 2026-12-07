// W34-P: the tutorial's typed free questions route in all three languages (first-watch topic keywords, EN/TR/DE)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { firstWatch } from '../cases/first-watch.ts';
import { classifyOffline } from './matcher.ts';

const suspect = (id: string) => firstWatch.suspects.find((s) => s.id === id)!;

test('first watch: typed questions find their topic in English, Turkish and German', () => {
  const ada = suspect('ada'), nils = suspect('nils');
  const cases: [typeof ada, string, string][] = [
    [ada, 'Where were you that night?', 't-night'],
    [ada, 'Who has a key to the case?', 't-key'],
    [ada, 'O gece neredeydiniz?', 't-night'],
    [ada, 'Müzeye neden geri döndünüz?', 't-night'],
    [ada, 'Vitrinin kilidini kim açtı?', 't-key'],
    [ada, 'Wo waren Sie in der Nacht?', 't-night'],
    [ada, 'Warum sind Sie zurückgekommen? Wegen der Brille?', 't-night'],
    [ada, 'Wer hat einen Schlüssel für die Vitrine?', 't-key'],
    [nils, 'Was there any visitor during your round?', 't-night'],
    [nils, 'Nöbette içeri gelen oldu mu?', 't-night'],
    [nils, 'Ist in der Nacht jemand gekommen?', 't-night'],
    [nils, 'Wie lief Ihr Rundgang?', 't-night'],
  ];
  for (const [s, q, want] of cases) assert.equal(classifyOffline(s, q).topicIds[0], want, `${s.id}: ${q}`);
});

test('first watch: an English question that matched nothing still matches nothing', () => {
  assert.deepEqual(classifyOffline(suspect('ada'), 'Do you like the weather today?').topicIds, []);
});
