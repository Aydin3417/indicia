// Wave 17, stream L: strings for the "come back" loop (PLAYTEST_V8): the confession quoted in the debrief, the one
// next action after a verdict, and the daily cold-case hook. Merged like every feature's strings.ts. Flat keys under
// "w17.". Turkish written in Turkish.

const en = {
  // the debrief quotes the confession at the top
  'w17.confession.quote': 'In their own words',
  // after the verdict: one next action
  'w17.next.eyebrow.case': 'Next case',
  'w17.next.eyebrow.resume': 'Still open',
  'w17.next.eyebrow.teaser': 'With Plus',
  'w17.next.eyebrow.replay': 'One more star',
  'w17.next.eyebrow.cold': 'Before you go',
  'w17.next.open': 'Open the next case',
  'w17.next.resume': 'Back to that investigation',
  'w17.next.teaser': 'See what Plus opens',
  'w17.next.replay': 'Play it again',
  'w17.next.replayWhy': 'Your best: {n} of 3 stars',
  'w17.next.cold': 'Today’s cold case',
  'w17.next.coldWhy': 'Five minutes, one lie to find.',
  'w17.next.home': 'Back to headquarters',
  // the daily cold-case hook (verdict and HQ)
  'w17.daily.nextIn': 'Next one in {time}',
  'w17.daily.keep': 'keep your {n}-day streak',
};

const tr = {
  'w17.confession.quote': 'Kendi ağzından',
  'w17.next.eyebrow.case': 'Sıradaki dosya',
  'w17.next.eyebrow.resume': 'Yarım kalan dosya',
  'w17.next.eyebrow.teaser': 'Plus ile',
  'w17.next.eyebrow.replay': 'Bir yıldız daha',
  'w17.next.eyebrow.cold': 'Kalkmadan önce',
  'w17.next.open': 'Sıradaki dosyayı aç',
  'w17.next.resume': 'Soruşturmaya dön',
  'w17.next.teaser': 'Plus’ta neler var, bak',
  'w17.next.replay': 'Yeniden oyna',
  'w17.next.replayWhy': 'En iyin: 3 yıldızdan {n}',
  'w17.next.cold': 'Günün soğuk dosyası',
  'w17.next.coldWhy': 'Beş dakika, bulunacak tek bir yalan.',
  'w17.next.home': 'Merkeze dön',
  'w17.daily.nextIn': 'Yenisi {time} sonra',
  'w17.daily.keep': '{n} günlük seriyi koru',
};

export const strings = { en, tr };
export default strings;
