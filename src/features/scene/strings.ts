// Scene strings. Flat keys, each already carrying the `scene.` prefix, so the shell can spread them into its
// dictionaries: `{ ...base.en, ...sceneStrings.en }`. Placeholders look like {n} and are filled by `fmt()`.

const en = {
  'scene.exit': 'Leave the scene',
  'scene.exitShort': 'Leave',
  'scene.day': 'Day {d}/{n}',
  'scene.spotsLeft': '{n} spots left',
  'scene.spotsLeft1': '1 spot left',
  'scene.spotsDone': 'All spots examined',
  'scene.leftShort': '{t} left',
  'scene.hm': '{h} h {m} min',
  'scene.h': '{h} h',
  'scene.min': '{m} min',
  'scene.spent': '−{m} min',
  'scene.notebook': 'Notebook',
  'scene.zoomIn': 'Zoom in',
  'scene.zoomOut': 'Zoom out',

  'scene.tool.torch': 'Torch',
  'scene.tool.uv': 'UV lamp',
  'scene.tool.dust': 'Powder',
  'scene.tool.camera': 'Camera',
  'scene.toolIn.uv': 'under UV',
  'scene.toolIn.dust': 'with powder',
  'scene.toolIn.camera': 'on camera',

  'scene.hint.torch': 'Sweep the light. Tap what catches your eye.',
  'scene.hint.uv': 'Tap a spot to search it under UV.',
  'scene.hint.dust': 'Brush powder over a surface with your finger.',
  'scene.hint.camera': 'The camera is for details. Open a close-up first.',
  'scene.hint.closeup': 'Tap whatever looks out of place.',

  'scene.cost.closeUp': 'Close-up',
  'scene.cost.probe': '{a}, {b} if something shows',
  'scene.cost.tool': 'Tool use',
  'scene.cost.reopen': 'Already seen — free',
  'scene.cost.look': 'Looking closer · free',

  'scene.do.examine': 'Examine',
  'scene.do.uv': 'Search under UV',
  'scene.do.dust': 'Check for prints',
  'scene.do.photo': 'Take the photo',
  'scene.do.detailTool': 'Look {tool}',
  'scene.do.cancel': 'Not now',

  'scene.target.here': 'This spot',
  'scene.target.powder': 'The dusted patch',

  'scene.msg.nothing': 'Nothing here worth a closer look.',
  'scene.msg.near': 'Something faint, close by. Not quite here.',
  'scene.msg.cameraMain': 'Nothing to photograph from here. Get closer first.',
  'scene.msg.brushMore': 'Brush a little more to cover the surface.',
  'scene.msg.hit': 'Something shows up.',
  'scene.msg.noTime': 'Not enough time left today for that.',
  'scene.msg.dayOver': 'The day is over. Leave the scene and close the day.',
  'scene.msg.dayOverTeam': 'Your time is up for today. Leave the scene and press “I’m done for today”.',
  'scene.msg.newFact': 'New fact',
  'scene.msg.newEvidence': 'New evidence',
  'scene.msg.alreadyFound': 'You have this already.',

  'scene.err.generic': 'That didn’t work. Try again.',
  'scene.err.needs_tool': 'Not like this. Something else would show it.',
  'scene.err.needs_dust': 'The torch won’t show this. Pick Powder below and tap it again.',
  'scene.err.needs_uv': 'Not under this light. Pick UV lamp below and tap it again.',
  'scene.err.not_here': 'You are not at this place right now.',
  'scene.err.no_time': 'Not enough time left today for that.',
  'scene.err.phase': 'The investigation is past this point.',
  'scene.err.locked': 'You can’t get at that yet.',

  'scene.closeup.back': 'Back to the room',
  'scene.closeup.found': 'Found here',
  'scene.closeup.read': 'Read it here',
  'scene.closeup.readHint': 'Tap the underlined line to note it.',
  'scene.closeup.nothingMore': 'Nothing else catches your eye.',
  'scene.closeup.something': 'Something here',
  'scene.closeup.tapHere': 'This spot',
  'scene.hint.closeupTap': 'Nothing is marked. Tap wherever something looks wrong.',
  // W15-U: the plate's own label when the marks are shown (Guided/Standard): it must not say nothing is marked
  'scene.hint.closeupTapMarked': 'The print. Tap a marked spot, or anywhere else that looks wrong.',
  'scene.msg.miss': 'Nothing there.',

  'scene.empty': 'There is nothing to search here.',

} as const;

export type SceneStringKey = keyof typeof en;

const tr: Record<SceneStringKey, string> = {
  'scene.exit': 'Olay yerinden çık',
  'scene.exitShort': 'Çık',
  'scene.day': 'Gün {d}/{n}',
  'scene.spotsLeft': '{n} yer kaldı',
  'scene.spotsLeft1': '1 yer kaldı',
  'scene.spotsDone': 'Her yere bakıldı',
  'scene.leftShort': '{t} kaldı',
  'scene.hm': '{h} sa {m} dk',
  'scene.h': '{h} sa',
  'scene.min': '{m} dk',
  'scene.spent': '−{m} dk',
  'scene.notebook': 'Defter',
  'scene.zoomIn': 'Yakınlaştır',
  'scene.zoomOut': 'Uzaklaştır',

  'scene.tool.torch': 'Fener',
  'scene.tool.uv': 'UV lamba',
  'scene.tool.dust': 'Toz',
  'scene.tool.camera': 'Kamera',
  'scene.toolIn.uv': 'UV ışığında',
  'scene.toolIn.dust': 'Tozlayarak',
  'scene.toolIn.camera': 'Fotoğrafla',

  'scene.hint.torch': 'Işığı gezdir. Gözüne takılana dokun.',
  'scene.hint.uv': 'UV ile bakmak istediğin yere dokun.',
  'scene.hint.dust': 'Parmağınla bir yüzeye toz sür.',
  'scene.hint.camera': 'Kamera ayrıntılar için. Önce yakından bak.',
  'scene.hint.closeup': 'Yerine oturmayan neyse ona dokun.',

  'scene.cost.closeUp': 'Yakın plan',
  'scene.cost.probe': '{a}, bir şey çıkarsa {b}',
  'scene.cost.tool': 'Alet kullanımı',
  'scene.cost.reopen': 'Bakılmıştı, açmak bedava',
  'scene.cost.look': 'Yakından bakmak · bedava',

  'scene.do.examine': 'İncele',
  'scene.do.uv': 'UV ile ara',
  'scene.do.dust': 'İz var mı bak',
  'scene.do.photo': 'Fotoğrafını çek',
  'scene.do.detailTool': '{tool} bak',
  'scene.do.cancel': 'Şimdi değil',

  'scene.target.here': 'Şurası',
  'scene.target.powder': 'Tozlanan yer',

  'scene.msg.nothing': 'Burada yakından bakmaya değer bir şey yok.',
  'scene.msg.near': 'Hafif bir iz var, çok yakında. Tam burası değil.',
  'scene.msg.cameraMain': 'Buradan çekilecek bir şey yok. Önce yaklaş.',
  'scene.msg.brushMore': 'Yüzeyi kaplamak için biraz daha sür.',
  'scene.msg.hit': 'Bir şey beliriyor.',
  'scene.msg.noTime': 'Bugün buna yetecek vakit kalmadı.',
  'scene.msg.dayOver': 'Gün bitti. Olay yerinden çıkıp günü kapat.',
  'scene.msg.dayOverTeam': 'Bugünlük vaktin doldu. Olay yerinden çık ve “Bugünlük bu kadar” de.',
  'scene.msg.newFact': 'Yeni bulgu',
  'scene.msg.newEvidence': 'Yeni kanıt',
  'scene.msg.alreadyFound': 'Bu zaten sende.',

  'scene.err.generic': 'Olmadı. Bir daha dene.',
  'scene.err.needs_tool': 'Böyle değil. Bunu başka bir şey gösterir.',
  'scene.err.needs_dust': 'Fener bunu göstermez. Aşağıdan Toz’u seç, bir daha dokun.',
  'scene.err.needs_uv': 'Bu ışıkta görünmez. Aşağıdan UV lambayı seç, bir daha dokun.',
  'scene.err.not_here': 'Şu an burada değilsin.',
  'scene.err.no_time': 'Bugün buna yetecek vakit kalmadı.',
  'scene.err.phase': 'Soruşturma bu aşamayı geçti.',
  'scene.err.locked': 'Buna henüz ulaşamıyorsun.',

  'scene.closeup.back': 'Odaya dön',
  'scene.closeup.found': 'Burada bulunanlar',
  'scene.closeup.read': 'Burada oku',
  'scene.closeup.readHint': 'Not almak için altı çizili satıra dokun.',
  'scene.closeup.nothingMore': 'Başka bir şey gözüne çarpmıyor.',
  'scene.closeup.something': 'Burada bir şey var',
  'scene.closeup.tapHere': 'Bu nokta',
  'scene.hint.closeupTap': 'Hiçbir yer işaretli değil. Tuhaf duran neresiyse oraya dokun.',
  'scene.hint.closeupTapMarked': 'Fotoğraf. İşaretli bir yere ya da tuhaf duran başka bir yere dokun.',
  'scene.msg.miss': 'Orada bir şey yok.',

  'scene.empty': 'Burada aranacak bir şey yok.',

};

const de: Record<SceneStringKey, string> = {
  'scene.exit': 'Tatort verlassen',
  'scene.exitShort': 'Gehen',
  'scene.day': 'Tag {d}/{n}',
  'scene.spotsLeft': 'noch {n} Stellen',
  'scene.spotsLeft1': 'noch 1 Stelle',
  'scene.spotsDone': 'Alle Stellen untersucht',
  'scene.leftShort': 'noch {t}',
  'scene.hm': '{h} Std. {m} Min.',
  'scene.h': '{h} Std.',
  'scene.min': '{m} Min.',
  'scene.spent': '−{m} Min.',
  'scene.notebook': 'Notizbuch',
  'scene.zoomIn': 'Vergrößern',
  'scene.zoomOut': 'Verkleinern',

  'scene.tool.torch': 'Taschenlampe',
  'scene.tool.uv': 'UV-Lampe',
  'scene.tool.dust': 'Pulver',
  'scene.tool.camera': 'Kamera',
  'scene.toolIn.uv': 'unter UV',
  'scene.toolIn.dust': 'mit Pulver',
  'scene.toolIn.camera': 'mit der Kamera',

  'scene.hint.torch': 'Schwenken Sie das Licht. Tippen Sie an, was Ihnen auffällt.',
  'scene.hint.uv': 'Tippen Sie auf eine Stelle, um sie unter UV abzusuchen.',
  'scene.hint.dust': 'Streichen Sie mit dem Finger Pulver über eine Fläche.',
  'scene.hint.camera': 'Die Kamera ist für Details. Gehen Sie erst näher heran.',
  'scene.hint.closeup': 'Tippen Sie an, was nicht ins Bild passt.',

  'scene.cost.closeUp': 'Nahaufnahme',
  'scene.cost.probe': '{a}, {b}, wenn sich etwas zeigt',
  'scene.cost.tool': 'Werkzeug',
  'scene.cost.reopen': 'Schon gesehen – gratis',
  'scene.cost.look': 'Genauer hinsehen · gratis',

  'scene.do.examine': 'Untersuchen',
  'scene.do.uv': 'Unter UV absuchen',
  'scene.do.dust': 'Auf Spuren prüfen',
  'scene.do.photo': 'Foto machen',
  'scene.do.detailTool': '{tool} ansehen',
  'scene.do.cancel': 'Nicht jetzt',

  'scene.target.here': 'Diese Stelle',
  'scene.target.powder': 'Die eingestaubte Stelle',

  'scene.msg.nothing': 'Hier lohnt kein zweiter Blick.',
  'scene.msg.near': 'Etwas Schwaches, ganz in der Nähe. Nicht genau hier.',
  'scene.msg.cameraMain': 'Von hier gibt es nichts zu fotografieren. Gehen Sie erst näher heran.',
  'scene.msg.brushMore': 'Noch etwas mehr Pulver, bis die Fläche bedeckt ist.',
  'scene.msg.hit': 'Da zeigt sich etwas.',
  'scene.msg.noTime': 'Dafür reicht die Zeit heute nicht mehr.',
  'scene.msg.dayOver': 'Der Tag ist vorbei. Verlassen Sie den Tatort und beenden Sie den Tag.',
  'scene.msg.dayOverTeam': 'Ihre Zeit für heute ist um. Verlassen Sie den Tatort und tippen Sie auf „Für heute fertig“.',
  'scene.msg.newFact': 'Neuer Befund',
  'scene.msg.newEvidence': 'Neues Beweisstück',
  'scene.msg.alreadyFound': 'Das haben Sie schon.',

  'scene.err.generic': 'Das hat nicht geklappt. Noch einmal versuchen.',
  'scene.err.needs_tool': 'So nicht. Etwas anderes würde es zeigen.',
  'scene.err.needs_dust': 'Die Taschenlampe zeigt das nicht. Wählen Sie unten Pulver und tippen Sie noch einmal.',
  'scene.err.needs_uv': 'Nicht unter diesem Licht. Wählen Sie unten die UV-Lampe und tippen Sie noch einmal.',
  'scene.err.not_here': 'Sie sind gerade nicht an diesem Ort.',
  'scene.err.no_time': 'Dafür reicht die Zeit heute nicht mehr.',
  'scene.err.phase': 'Die Ermittlung ist darüber hinaus.',
  'scene.err.locked': 'Da kommen Sie noch nicht heran.',

  'scene.closeup.back': 'Zurück in den Raum',
  'scene.closeup.found': 'Hier gefunden',
  'scene.closeup.read': 'Hier lesen',
  'scene.closeup.readHint': 'Tippen Sie auf die unterstrichene Zeile, um sie zu notieren.',
  'scene.closeup.nothingMore': 'Sonst fällt Ihnen nichts auf.',
  'scene.closeup.something': 'Hier ist etwas',
  'scene.closeup.tapHere': 'Diese Stelle',
  'scene.hint.closeupTap': 'Nichts ist markiert. Tippen Sie dorthin, wo etwas nicht stimmt.',
  'scene.hint.closeupTapMarked': 'Das Bild. Tippen Sie auf eine markierte Stelle oder dorthin, wo sonst etwas nicht stimmt.',
  'scene.msg.miss': 'Da ist nichts.',

  'scene.empty': 'Hier gibt es nichts zu durchsuchen.',
};

export const sceneStrings: {
  en: Record<SceneStringKey, string>;
  tr: Record<SceneStringKey, string>;
  de: Record<SceneStringKey, string>;
} = { en, tr, de };

/** Fill `{name}` placeholders. */
export function fmt(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** Wrap the shell's `t` so a missing key falls back to the English scene string instead of showing the key. */
export function withFallback(t: (key: string) => string): (key: SceneStringKey) => string {
  return (key) => {
    const v = t(key);
    return !v || v === key ? en[key] : v;
  };
}

/** "5 h 30 min" / "5 sa 30 dk" from minutes. */
export function duration(tt: (key: SceneStringKey) => string, minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (h === 0) return fmt(tt('scene.min'), { m: r });
  if (r === 0) return fmt(tt('scene.h'), { h });
  return fmt(tt('scene.hm'), { h, m: r });
}
