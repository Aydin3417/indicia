// W24-F: strings for the first session and the free → Plus path (PLAYTEST_V12). Flat keys under "w24f.", merged
// like every feature's strings.ts. The player is "Detective" in English and "Komiser" in Turkish. Turkish is written
// in Turkish, not translated from the English.

const en = {
  // title screen: what the first case is, and how long
  'w24f.title.meta': 'Your first case · {from}–{to} min',

  // the tutorial's verdict: what the player just did, said back to them
  'w24f.first.eyebrow': 'First case closed',
  'w24f.first.title': 'That is the whole job, Detective.',
  'w24f.first.scene': 'You searched the scene and kept what mattered.',
  'w24f.first.lie': 'You caught a lie with one line of evidence.',
  'w24f.first.deduction': 'You put the pieces together and the deduction held.',
  'w24f.first.defence': 'You broke {n} of {total} defences across the table.',
  'w24f.first.after': 'The next files are longer, and the people in them lie better.',

  // the next-case card's small print
  'w24f.next.free': 'Free · {from}–{to} min, played in short days',
  'w24f.next.owned': '{from}–{to} min, played in short days',
  'w24f.next.plus': 'Detective Plus · {from}–{to} min',

  // HQ: the Plus shelf, once a case is closed
  'w24f.shelf.eyebrow': 'Detective Plus',
  'w24f.shelf.title': '{n} more cases on the shelf',
  'w24f.shelf.title_one': 'One more case on the shelf',

  // paywall: the cases themselves, and what stays free
  'w24f.premium.shelf': 'The cases in Plus',
  'w24f.premium.minutes': '{from}–{to} min',
  'w24f.premium.freeStay': '{list} stay free for everyone, start to finish.',

  // deduction confirmed, nothing else open: back to the case, not to an empty book
  'w24f.deduction.toCase': 'Back to the case',

  // W29-F: HQ on the first night — the Chief's note between the tutorial and the first real case
  'w29f.night.eyebrow': 'From the Chief · Night desk',
  'w29f.night.title': '{case} is closed. Good work, Detective.',
  'w29f.night.lead': 'Two files are waiting. Start with either.',
  'w29f.night.leadOne': 'One file left tonight: your first real case.',
  'w29f.night.tutorial': 'closed',
  'w29f.night.daily': 'Today’s cold case',
  'w29f.night.dailySub': '3–5 min · a new one every midnight',
  'w29f.night.dailyDone': 'done for today; the next one opens at midnight',
  'w29f.night.nextSub': 'Your first real case · {from}–{to} min, in short sittings',
  'w29f.night.nextSubShort': 'Your first real case, in short sittings',
  'w29f.night.done': 'Done',
  'w29f.night.todo': 'Still to do',
  // the in-world pre-prompt before the OS asks for notifications
  'w29f.note.eyebrow': 'Desk sergeant',
  'w29f.note.text': 'New files land on this desk at midnight. Shall I leave you a note at 9? One note, that’s all.',
  'w29f.note.yes': 'Leave me a note',
  'w29f.note.no': 'No need',
};

const tr = {
  'w24f.title.meta': 'İlk dosyan · {from}–{to} dk',

  'w24f.first.eyebrow': 'İlk dosya kapandı',
  'w24f.first.title': 'Bu işin hepsi bu, Komiser.',
  'w24f.first.scene': 'Olay yerini aradın, işe yarayanı aldın.',
  'w24f.first.lie': 'Bir yalanı tek bir kanıt satırıyla yakaladın.',
  'w24f.first.deduction': 'Parçaları birleştirdin, çıkarımın tuttu.',
  'w24f.first.defence': 'Masanın karşısında {total} savunmanın {n} tanesini çökerttin.',
  'w24f.first.after': 'Sıradaki dosyalar daha uzun, içindekiler daha iyi yalan söylüyor.',

  'w24f.next.free': 'Ücretsiz · {from}–{to} dk, kısa günlere bölünür',
  'w24f.next.owned': '{from}–{to} dk, kısa günlere bölünür',
  'w24f.next.plus': 'Dedektif Plus · {from}–{to} dk',

  'w24f.shelf.eyebrow': 'Dedektif Plus',
  'w24f.shelf.title': 'Rafta {n} dosya daha var',
  'w24f.shelf.title_one': 'Rafta bir dosya daha var',

  'w24f.premium.shelf': 'Plus’taki dosyalar',
  'w24f.premium.minutes': '{from}–{to} dk',
  'w24f.premium.freeStay': '{list} herkese baştan sona ücretsiz kalır.',

  'w24f.deduction.toCase': 'Soruşturmaya dön',

  'w29f.night.eyebrow': 'Amirden not · Nöbet masası',
  'w29f.night.title': '{case} kapandı. Eline sağlık, Komiser.',
  'w29f.night.lead': 'Masanda iki dosya var. Hangisinden istersen başla.',
  'w29f.night.leadOne': 'Bu gece tek dosya kaldı: ilk gerçek dosyan.',
  'w29f.night.tutorial': 'kapandı',
  'w29f.night.daily': 'Bugünün soğuk dosyası',
  'w29f.night.dailySub': '3–5 dk · her gece yarısı yenisi gelir',
  'w29f.night.dailyDone': 'bugünlük tamam; yenisi gece yarısı açılıyor',
  'w29f.night.nextSub': 'İlk gerçek dosyan · {from}–{to} dk, parça parça oynanır',
  'w29f.night.nextSubShort': 'İlk gerçek dosyan, parça parça oynanır',
  'w29f.night.done': 'Tamam',
  'w29f.night.todo': 'Sırada',
  'w29f.note.eyebrow': 'Nöbetçi memur',
  'w29f.note.text': 'Yeni dosyalar bu masaya gece yarısı gelir. Sabah 9’da sana bir not bırakayım mı? Tek bir not, o kadar.',
  'w29f.note.yes': 'Not bırak',
  'w29f.note.no': 'Gerek yok',
};

const de: typeof en = {
  'w24f.title.meta': 'Ihr erster Fall · {from}–{to} Min.',

  'w24f.first.eyebrow': 'Erster Fall abgeschlossen',
  'w24f.first.title': 'Das ist die ganze Arbeit.',
  'w24f.first.scene': 'Sie haben den Tatort durchsucht und behalten, was zählt.',
  'w24f.first.lie': 'Sie haben eine Lüge mit einem einzigen Beweisstück entlarvt.',
  'w24f.first.deduction': 'Sie haben die Teile zusammengesetzt, und die Schlussfolgerung hielt.',
  'w24f.first.defence': 'Sie haben am Tisch {n} von {total} Einwänden gebrochen.',
  'w24f.first.after': 'Die nächsten Akten sind länger, und die Leute darin lügen besser.',

  'w24f.next.free': 'Kostenlos · {from}–{to} Min., in kurzen Tagen gespielt',
  'w24f.next.owned': '{from}–{to} Min., in kurzen Tagen gespielt',
  'w24f.next.plus': 'Detective Plus · {from}–{to} Min.',

  'w24f.shelf.eyebrow': 'Detective Plus',
  'w24f.shelf.title': '{n} weitere Fälle im Regal',
  'w24f.shelf.title_one': 'Ein weiterer Fall im Regal',

  'w24f.premium.shelf': 'Die Fälle in Plus',
  'w24f.premium.minutes': '{from}–{to} Min.',
  'w24f.premium.freeStay': '{list} bleiben für alle kostenlos, von Anfang bis Ende.',

  'w24f.deduction.toCase': 'Zurück zum Fall',

  'w29f.night.eyebrow': 'Vom Chef · Nachtdienst',
  'w29f.night.title': '{case} ist abgeschlossen. Gute Arbeit.',
  'w29f.night.lead': 'Zwei Akten warten. Fangen Sie mit einer an.',
  'w29f.night.leadOne': 'Heute Nacht bleibt eine Akte: Ihr erster echter Fall.',
  'w29f.night.tutorial': 'abgeschlossen',
  'w29f.night.daily': 'Altfall des Tages',
  'w29f.night.dailySub': '3–5 Min. · jede Mitternacht ein neuer',
  'w29f.night.dailyDone': 'für heute erledigt; der nächste öffnet um Mitternacht',
  'w29f.night.nextSub': 'Ihr erster echter Fall · {from}–{to} Min., in kurzen Etappen',
  'w29f.night.nextSubShort': 'Ihr erster echter Fall, in kurzen Etappen',
  'w29f.night.done': 'Erledigt',
  'w29f.night.todo': 'Noch offen',
  'w29f.note.eyebrow': 'Der Wachhabende',
  'w29f.note.text': 'Neue Akten landen um Mitternacht auf diesem Tisch. Soll ich Ihnen morgens um neun eine Notiz hinlegen? Eine Notiz, mehr nicht.',
  'w29f.note.yes': 'Notiz hinlegen',
  'w29f.note.no': 'Nicht nötig',
};

export const strings = { en, tr, de };
export default strings;
