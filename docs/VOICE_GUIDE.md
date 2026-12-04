# Indicia voice guide (EN + TR)

Wave 10, stream C. Applies to every case file (`server/cases/**`), the UI strings (`src/i18n/**`,
`src/features/*/strings.ts`) and every future case. Source: `docs/review/narrative.md` §4–§6.

## 1. The one rule for Turkish

**Write the Turkish from the scene, not from the English column.** Read the line aloud. If an English idiom can be
heard under it, rewrite it. Banned shapes (each one was found in the game and removed):

| Smells translated | Write instead (examples) |
|---|---|
| Korkarım … (I'm afraid) | Kusura bakmayın, … / Maalesef … |
| … hakkında en ufak fikrim yok / … dair | Hiç bilmiyorum. / Ne demek istediğinizi anlamadım. |
| … ölüydü (the deal was dead) | suya düştü, yattı, bitti |
| hakkını aldı (took the credit) | kendi hanesine yazdı, üstüne aldı |
| yokluğunu hissedeceğim (I'll miss) | çok arayacağım |
| yarı yoldasınız | bir yere varmak üzeresiniz |
| Olta atıyorsunuz (you're fishing) | Ağzımdan laf almaya çalışıyorsunuz. |
| Sizi kaçırdım (lost you) | Bir yerde koptum. |
| Akıl okumam | Müneccim değilim. |
| İkimizi de mahcup ediyor | İkimiz adına da utanç verici. |
| kastetmek for "meant to" | … istemiştim, niyetim … değildi |
| Bu doğru değil (it isn't right, of an object) | Bu o değil. / Bunda bir terslik var. |
| Evet? (for "And?") | Ee? / Yani? |
| bir virgül bir milyon | bir milyon yüz bin |
| Madem açtınız (now that you mention it) | Şimdi siz söyleyince… |
| bir set parmak izi | bir takım parmak izi |

## 2. Fixed glossary

| Concept | Turkish | Notes |
|---|---|---|
| evidence | **kanıt** | UI, speech, toasts, notebook tab "Kanıtlar". *delil* only inside legal documents (prosecutor's file, court papers). |
| finding (lab, scene) | bulgu | |
| warrant (search) | **arama kararı** | never "izin", "izin belgesi" |
| seizure order | el koyma kararı | |
| means (finale round kind) | **yöntem** | murder weapon: "silah" / "alet"; never "araç" |
| motive | sebep (UI) · saik (prosecutor's mouth only) | |
| swab | **sürüntü örneği** | never "svap" |
| lab slot | laboratuvar hattı ("hat") | |
| the player (address and title) | **Komiser** | every suspect says "Komiser"; never Müfettiş, never Dedektif |
| co-op lead | **Başkomiser** | |
| a co-op player without a name | Komiser | |
| hint giver, desk sergeant (hints, deduction nudges, night notes) | **nöbetçi amir** | never "nöbetçi komiser" (Komiser is the player), never "Komiser yardımcısı" (W29) |
| the night desk (a place / a sender) | nöbet masası | a phone call goes to "emniyet": "emniyeti arıyor", never "masayı arıyor" |
| the player's unit (W30) | **Ağır Suçlar Bürosu** · letterhead: Hallstedt Emniyet Müdürlüğü — Ağır Suçlar Büro Amirliği · short: Hallstedt Emniyeti | EN: Serious Crime Desk · letterhead: Hallstedt Criminal Investigation Department — Serious Crime Desk · short: Hallstedt CID. One desk for every case (murder, arson, theft); never "Cinayet Masası" or "Cinayet Büro" (not every case is a murder) |
| deduction · confirmed | **çıkarım** · **doğrulandı / doğrulanan** | never "tespit", "kesinleşen", "onaylanan" (W29) |
| interview (UI) | **sorgu** | never "görüşme" (W29) |
| assist mode "Detective" | Komiser modu | never "Dedektif" outside the Dedektif Plus brand |
| pawn (verb) | rehin bırakmak · rehinci | never "rehine" (= hostage) |
| torch | el feneri | plain "fener" is a lighthouse in the island cases |
| finale round | tur | never "raunt" |
| paid tier (brand) | Dedektif Plus | brand only; "Detective Plus" never appears in TR |
| free (money) | ücretsiz | e.g. the free case |
| free (costs no game time) | bedava | e.g. "Bak · bedava" |
| key fob | kart | "Clara'nın kartı" |
| honorifics | **X Hanım / X Bey** in speech · **Sayın X** in letters · surname in narration | never "Bayan X" / "Bay X" |

## 3. Register

* Suspects and witnesses speak to the player with **siz** and call them **Komiser**.
* The narrator (briefings, nights, stage directions in brackets, notebook, toasts) speaks to the player with **sen**.
  Stage directions never say "size", "sorunuz", "defteriniz": they say "sana", "sorunu", "defterin" — or avoid the pronoun.
* Equals speak to each other with sen (Thomas → Clara, Agnes → Selma). A letter that must cover the writer legally uses siz.
* Times in speech are spoken: "on biri çeyrek geçe", "gece yarısını yirmi geçe", never "23.15'te" in a mouth.
  Mind the case: *minutes to* takes the dative ("**bire** yirmi kala", "**ona** on kala"), *minutes past* the
  accusative ("**biri** yirmi geçe"). 21:40 is "ona yirmi kala", never "dokuza yirmi kala" (that is 20:40/08:40).
  Bare "onda" / "ondan sonra" read as "at his place" / "after that": write "saat onda", "saat ondan sonra".
  Documents write clock times as 21:40, not 21.40.
* Numbers in speech are spoken: "bir milyon yüz bin", "iki buçuk milyon". Documents may use figures.
* Suffixes on foreign names follow pronunciation: Norrhavn'ın, Dahl'ın, Kranz'a, Strandvej'e, Agnes'in.

## 4. Structure rules (all cases)

1. The *who* survives until day 2 at the earliest. No single hard log may isolate the culprit in the window before then.
2. Innocents lie for human reasons; the culprit lies for a structural one.
3. The victim speaks — alive in an interview, or dead through one artefact (Thomas's note, Agnes's voicemail).
4. Staging must match the culprit's plan. Mistakes that betray the culprit are accidents, not design holes.
5. Confessions: one image of the act, one personal truth, one line about what was destroyed. **Do not end on a lawyer
   request.**
6. The narrator never vouches for anyone ("was at home all night" belongs in a statement, not in the people list).
7. Deduction prompts and timeline cards never print the conclusion and never name the culprit. The player supplies the
   conclusion through a blank; the sentence around it stays neutral.
8. No gendered pronoun next to a person blank ("who came in at {time}", not "who let herself in").

## 5. Lines

* Spoken lines: **at most ~45 words** (hard ceiling 60). Split longer ones into two claim cards or two beats.
* Documents: at most ~30 words per line. Night events: at most ~60 words.
* **Show tells, don't explain them.** A bracket describes what the body does ("(She answers before you finish the
  question.)"), never what it means ("(Nobody told her how many.)"). At most one explained tell per case, on the clue
  players most often miss.
* One cliché per character at most, and only if it characterises (Dahl's "a fire waiting to happen", once).
* **No stock sentence is shared between two characters**, in either language. Write dismissals and resists last, from
  inside the character's job and wound.

### Retired lines (must not appear anywhere again)

"Close. Not close enough." · "That's not enough, and you know it." · "That has nothing to do with me." (as a shared
stock line) · "You're guessing." · "I [do X] for a living. I know a [Y] when I see one." · "(… a glass that isn't
there)" · "(The lawyer/solicitor stops writing.)" · "I'd like a lawyer now" as a confession ending · "Lawyers who sound
bored have usually read the file" · "I know how it looks."

## 6. Character sheets (private words and one tic each — unique across the game)

| Case | Character | Voice | Private words (EN / TR) | Tic (only theirs) |
|---|---|---|---|---|
| First Watch | **Ada Lund** | brisk conservator, condescending, technical | lacquer, tolerance, drawer / lake, ayar, çekmece | taps two fingers on the bench as if testing a surface |
| First Watch | **Nils Brekke** | slow night guard, formal, defers to the log | the log, my round, I wrote it down / defter, turum, yazdım | turns the logbook to face you |
| Kessler | **Clara Kessler** | controlled, legalistic, corrects details; "my father" when guarded, **"Dad / babam→baba"** when it slips | schedule, correct, properly / takvim, doğrusu, usulüne uygun | touches her left earlobe (the lost earring back) |
| Kessler | **Jonas Feld** | slow, plain, long pauses, wood and glue images; "Thomas" by name | grain, glue, joint / damar, tutkal, geçme | rubs a thumb along an old burn scar on his palm |
| Kessler | **Miriam Achterberg** | imperious ex-violinist, money-precise, auction images | my lawyer, the fee, notice / avukatım, ücret, ihtar | straightens her rings one by one |
| Kessler | **Leo Brandt** | young apprentice, fillers, apologises | like, literally, sorry / yani, resmen, pardon | pulls his sleeves down over his hands |
| Ash and Glaze | **Selma Aydın** | precise about clay, clipped about herself; one Aegean warmth at her break ("valla", "e tabii") | body, bisque, the kiln / çamur, bisküvi, fırın | picks dried clay from under a nail |
| Ash and Glaze | **Bram Vos** | easy, joking, too many words; "Mum" / "annem"; goes quiet when cornered | Mum, honestly, mate / annem, açıkçası, valla değil (no "valla" — that is Selma's) | jiggles a key ring |
| Ash and Glaze | **Oskar Dahl** | paternal landlord, "Detective, please" / "Komiser, rica ederim", "my family", sentences shorten when cornered | family, please, my yard / ailem, rica ederim, avlum | smooths his tie |
| Ash and Glaze | **Agnes Vos** (victim of the fire; heard in her voicemail) | imperious, warm to strangers, hard on her own | — | — |

## 7. Lint list (grep before committing case text)

`svap`, `Bayan `, `izin belgesi`, `Müfettiş`, `müfettiş`, `Dedektif istedi`, `Detective Plus` (in TR), `korkarım`,
`Korkarım`, `kastet`, `dair en ufak`, `hakkını aldı`, `yokluğunu hissed`, `Olta`, `kaçırdım`, `Norrhavn'un`, `aracı`
(finale means), `bir virgül`, `glass that isn`, `stops writing`, `Close. Not close enough`, `rehine bırak`, `Gece masası`,
`masayı arıyor`, `masayı arayıp`, `Cinayet Masası`, `Cinayet Büro`, `Lawyers who sound bored`.

`npm run check:timeline` (`scripts/check-timeline.ts`, W30) reads every clock time in figures and in words in both
languages and fails when EN and TR give different times, when a timed fact's text or a `{{fact|…}}` span disagrees
with the fact's time (spoken times may round to five minutes), or when weekday/date pairs do not fit one year. Deliberate
exceptions live in its `ALLOW` table with a reason. `npm run check:keys` fails on UI string keys no code reads.

Most of this list is enforced by `npm run lint:text` (`scripts/lint-text.ts`, part of `npm run check`), together with
EN/TR key parity, placeholder parity, doubled full stops and stray spaces. `npx tsx scripts/lint-text.ts --dump DIR` writes
a plain-text EN/TR dump per case and one for the UI — the fastest way to proofread a case end to end.
