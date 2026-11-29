# Indicia: narrative, characters and writing review (EN + TR)

*Reviewer: narrative and language. Written 29 Nov 2026. I read all three cases (First Watch, The Kessler Workshop, Ash and Glaze), the UI strings (`src/i18n/*`, `src/features/*/strings.ts`), `docs/PLAYTEST_V5.md` and `docs/handoff/B.md` and `S.md`. I changed no source files. Line numbers point into `server/cases/` unless a path says otherwise.*

---

## 0. Verdict in one paragraph

The writing is **far better than most indie mystery games**, and in places it is genuinely good. The scene prose is physical and short, the documents are believable, the clue design is fair, and several lines would hold up in a published novel ("That's not a motive, that's a family."; "Dead, he was no use to me at all. Alive, he owed me a violin."; Dahl's "six little pots for some prize"). The Turkish is **mostly native**. Someone who thinks in Turkish clearly wrote large parts of it, and this is not machine translation. The problems are of three kinds, and all three can be fixed:

1. **Structure.** In Kessler the *who* is settled on day 1. Days 2 and 3 are spent proving it, not working it out.
2. **Sameness.** All six suspects across the three cases come from one template. They use the same dismissal and resist lines (some word for word), the same tics ("a glass that isn't there"), the same finale beat ("the lawyer stops writing") and the same confession shape ("I don't remember… I'd like a lawyer now").
3. **Turkish idiom calques.** About 40–50 lines translate an English idiom literally ("Olta atıyorsunuz", "Sizi kaçırdım", "Korkarım sizi izleyemedim", "Satış ölüydü", "canı pahasına yalan söyleyemezdi"). There is also a terminology mix in the police and legal register: warrant is rendered three ways; delil and kanıt are mixed; Müfettiş, Komiser and Dedektif are mixed; "araç" is used for *means*.

**Score:** story 7.5/10 · characters 7/10 · EN prose 8/10 · TR prose 7.5/10 (8.5 once the 30 lines in §5 are fixed).

---

## 1. Per-case analysis

### 1.1 First Watch / İlk Nöbet (tutorial)

**One line:** a clean, charming 8-minute tutorial with a satisfying "a lot of glasses" button. It has one logic wobble.

- **Hook.** "A clock that has kept time since 1851 is gone" is a good tagline. A night guard, two people and a day-shift deadline make a tidy closed circle.
- **Solution logic.** The solution is fair and readable: the log, the heavy bag, key #2, the glasses left on the bench, the email. The confession lands: "I was careful. I'm always careful." That line is the right ironic close for a woman caught by her own carefulness.
- **Wobble.** Ada is written as *careful*, and her cover story is the glasses, yet she leaves them on the bench. A careful thief would pick up the prop that supports her alibi. Her finale line "must have forgotten them twice" plays it for a laugh, but a sharp player will feel the author's hand. **Fix:** she *did* take the spectacle case, but the glasses are in her bench drawer: she grabbed the case, not the glasses. Or she says she came for her *reading* glasses while wearing the same pair on her head in Nils's description. Either way the clue becomes something she did, not something she forgot.
- **Voices.** Ada (brisk, condescending: "Wrong drawer. Try another.") and Nils (slow, defers to his log: "I only know what I wrote down.") are distinct. That is good for a tutorial.
- **Emotional weight.** Light, which is right for a tutorial. "They cut my hours in October" is enough.

### 1.2 The Kessler Workshop / Kessler Atölyesi

**One line:** the strongest emotional core in the game, a daughter who killed the one man who could not lie about an instrument. But it is a whodunit that stops being one on day 1.

**What works**
- **Premise and theme.** "Thomas Kessler spent forty years listening for flaws. On his last night, he found one." The theme (honesty about objects, dishonesty about people) runs through every character: Thomas "could not lie about an instrument", Clara lies about everything, Jonas's craftsmanship is turned into a forgery, Miriam "will miss being told the truth". That is real thematic writing.
- **The note.** "varnish WRONG under UV… Ask J. — then C. —" is a superb artefact.
- **Innocent lies.** Each innocent lies for a human reason: Jonas from shame, Miriam to protect her reputation and contract, Leo from debt and theft. The closing line of the truth narrative, "None of those lies was the murder", is exactly right.
- **Clara's voice** is the best-written voice in the game: controlled, legalistic, correcting details, then breaking ("That's what a daughter does").

**Structural problem: the whodunit closes on day 1**
- The access log (lab, day 1) shows Clara's fob at 23:04, nobody else entering, and "the only exit at 23:38, last event of the night". The number-plate camera log shows only her Volvo arriving and leaving across the time of death. The neighbour's lamp list adds "a woman, pale coat, in a hurry" and "same woman, coming out. Slowly."
- Once those arrive, about 6 real minutes into day 1 afternoon, there is exactly one person in the window. From then on Kessler is a **howcatchem**: the *why* (the copy, the loan, Halberd) is still interesting, but four suspects become one plus three side-stories. The playtest notes call the timeline "the best puzzle", and it is, but by then the answer is known.
- **Fix (recommended):** make the window ambiguous for one more day. One option: **Jonas's fob also opens the back door at 23:27.** Clara took his spare fob from the workshop key drawer to muddy the log, which is the kind of thing a businesswoman would think of. Jonas becomes the prime suspect: his brand is in the copy, he has a motive (being exposed), and his fob was there. His alibi (card payment at 23:12, 25 minutes' walk away) and Ruben then clear him, *and* expose that someone used his fob, and only someone with office access could. This adds a red herring that is *fair*, puts the card alibi to work, and moves the real reveal to day 2.
- **Cheaper alternative:** the button exit at 23:38 cannot be attributed. Add a second, unexplained button exit at 23:21, made by Clara opening the door to check the lane. That leaves open whether a pedestrian (the camera does not catch pedestrians) came and went.

**Smaller logic issues**
- **The "six mallets" tell** (`kessler/claims.ts:106`): "(Six. Nobody told her how many.)" Clara has worked in that room for nine years, and she says so herself. Knowing how many mallets hang on the wall incriminates nobody. **Fix:** make her slip about something she could only know from that night. For example: "I couldn't tell you which one is heaviest", although nobody had said the weapon was the heaviest. Or she says it was "the dark one" when only lignum vitae is dark.
- **Miriam does not notice the copy** although she is a former concert violinist and the owner. The line "held it like a hostage" covers this, but say it outright. Add to her press: "He wouldn't even let me hold it." That turns a hole into a clue: Thomas, unknowingly, kept her from finding out.
- **The "Dad" slip** is promised in `clara.ts:16` ("Says 'my father' when guarded and 'Dad' when emotion slips through") and in the TR note ("baba" when it slips), but **it never happens**. Not one line uses "Dad" or "Baba". The confession is the place for it (see §5, #29).

**Emotional weight:** high. The confession ("I don't remember picking it up. I remember the sound.") is good. It would be devastating with one personal detail: the slip to "Dad", or the father's last words being about her and not about Miriam.

### 1.3 Ash and Glaze / Kül ve Sır

**One line:** the best-*built* case: physical day 1, human day 2, paper day 3. Its two great clues (the wall switch, the six little pots) are retellable. But the culprit is the most predictable figure in crime fiction, the landlord with a developer, and the victim the case is named after never speaks.

**What works**
- **The title.** *Kül ve Sır* (sır is both glaze and secret) is the best title in the game. It is better in Turkish than in English, which is rare and worth celebrating.
- **The switch.** The off socket switch with undisturbed soot is a perfect fair-play clue: physical, visible, and it overturns the staging in one image.
- **Dahl's slip.** "Six little pots for some prize" is classic Golden Age fair play: only the arsonist stood at that bench after 00:40.
- **The two innocent liars are sympathetic.** Selma: "She still introduces me as 'the girl'". Bram: "I did think about it, though." They make day 2 the emotional heart.
- **Dahl's voice:** paternal, calls the yard "my family", short sentences when cornered. "A man may look at what he owns" is chilling.

**Problems**
1. **The culprit is predictable.** A landlord, a conditional sale, a vacant-possession clause and a developer at dinner: a seasoned player names Dahl the moment they read his cast entry. The playtest hid Nyberg for this reason, but the trope does it anyway. **Fixes:**
   - Give a second person a strong *property* motive. Agnes herself is the obvious one: the cover was raised in August, the policy pays her, and her exhibition is at risk if the pieces are mediocre. Many famous artists would rather burn a weak show than show it.
   - **Let the player interview Agnes.** At present the people list asserts "She was at home in Vesterlund all night". That is the narrator vouching for a suspect, which is a fair-play violation in reverse. She is the most vivid person in the case ("clay under her nails at every hour… generous to strangers and hard on everyone close to her") and she never speaks. Make her the fourth interview with patience 2: imperious, grieving, possibly guilty. Clear her through the gate log (no Vos code after 18:30 except Selma's), and let her give the line that breaks Bram.
2. **The staging contradicts itself.** Dahl *wants the kiln blamed* (confession: "good, they'll blame the kiln"), then stages the heater as well, then pours a lamp-oil trail from the door. An accelerant trail is the one thing that rules out both electrical theories. A planner who removed the alarm battery a day early would not do that. **Fix:** make the trail an accident. The bottle's cap was cracked (it is the half-melted cap in the gutter) and it dribbled from the shed to the door and across the floor while he carried it. He poured only onto the straw under the racks. The UV evidence stays the same, but now it betrays him instead of being a plan with a hole in it. The facts already read "splashes, as if poured while walking" and "fresh drips… lead out of the door", so only the narrative and the confession need a line.
3. **Selma's identity is used only on paper.** She is "from İzmir", but nothing in her EN or TR voice says so. For a Turkish founder and a Turkish audience this is a free hook. In EN, let one Turkish word slip at her break ("Vallahi, I swear on my mother —"). In TR, a light Aegean warmth ("valla", "e tabii") once, not a caricature.
4. **The confession is flat.** It explains the plan ("good, they'll blame the kiln. I only meant the racks.") but never touches what he burned: eleven months of a woman's work. One sentence about the forty pieces would make the line hurt. See §5, #30.

**Emotional weight:** medium. It rises to high if Agnes speaks.

---

## 2. Characters and voices

**Distinct and well done:** Clara, Leo (the fillers work in both languages: "Yani ev ev." is perfect), Miriam (imperious, money-precise), Dahl, Selma, Nils.

**Too alike:** Jonas and Bram. Both are soft-spoken men who "look at their hands". Jonas has "(He looks at his hands for a long time.)" and Bram has "(He looks at his hands.)".

**The template leak.** Every suspect is built from the same parts list (opening, deflections, dismissals, resists, pushback, shutdown), and the *same sentences* were reused across cases. A player who finishes one case will hear the next suspect speak with the previous one's mouth:

| Pattern | Where |
|---|---|
| "Close. Not close enough." | Ada (first-watch.ts:140), Dahl (fennick/suspects.ts, resists) |
| "That's not enough, and you know it." | Ada (first-watch.ts:139), Dahl (resists) |
| "I [do X] for a living. I know a [Y] when I see one." | Ada (brass / loose screw), Miriam (instruments / bluff), Clara (invoices), Selma (glazes / minds), Jonas (violins) |
| "(turns / reaches for) a glass that isn't there" | Jonas (kessler/claims.ts:160), Dahl in the finale (fennick/v2.ts, r-opportunity win) |
| "(The lawyer/solicitor stops writing.)" | Kessler motive round, Ash and Glaze motive round |
| Confession ends "I'd like a lawyer now" | Clara, Dahl |
| "Lawyers who sound bored have usually read the file" / "Pleasant solicitors on a Saturday night are a bad sign" | the same joke in two night events |

**Fix:** give each character a *private* stock of dismissals and resists drawn from their own world, and never share sentences across cases. See the voice guide in §6.

**Tells are explained, not shown.** Nearly every press line ends with a parenthetical that does the noticing for the player: "(Six. Nobody told her how many.)", "(Nobody asked about the moon.)", "(Nobody outside your notebook knows whose pots were in that kiln, or why.)". This is generous for a mobile audience, but it takes away the best feeling a detective game can give: *I noticed that*. **Recommendation:** keep the stage direction physical and drop the explanation. "(She answers before you finish the question.)" is good. "(He names the firm before you ask.)" is borderline. "(Nobody outside your notebook knows…)" spoils the case's best clue. Let the claim card carry a subtle marker, and save the explicit version for a difficulty option or the hint ladder.

---

## 3. English prose

**Strengths:** concrete nouns, short declaratives, almost no adverbs. The documents are excellent: the lamp list ("That makes six times in one evening. Six!"), Holm's note, the Halberd invoice line "We merely wished to know which one we were buying."

**Weaknesses**
- **Clichés** that undercut the otherwise fresh voice: "white as a sheet" (Ruben), "a fire waiting to happen" (Dahl, twice), "the brandy talking", "looked me in the eye", "Twenty-two years and nothing like this", "I know a bluff when I see one". Keep at most one per character, and make it a characterising one.
- **Line length on a phone.** Several tier lines run 70–95 words (Jonas's copy confession, about 85 words; Clara's Guadagnini break, about 75; Selma's prize line, about 60). At 375 px that is 12–15 lines of text in a speech bubble. They read well, but they overwhelm the card UI. **Rule:** at most 45 words per spoken line. Split longer ones into two beats; the claim-card system already supports this.
- **Exposition in mouths.** Bram: "I raised the cover in August, from ninety thousand to two hundred and sixty. Mum told me to — the Kunsthalle wanted the pieces on a policy before they'd take them. I know how it looks. That's why I'm telling you before you ask." It is fine once. The pattern "I know how it looks" appears in Clara too ("I knew exactly how it would look").
- **Gendered blanks give answers away:** "The kiln was fired by {who}, who let **herself** in" (fennick/deductions.ts) leaves only one female suspect. "{who} let **himself** in… not for a charger" (Kessler d-leo) names Leo through the charger. Use "who came in at {time}".

---

## 4. Turkish quality

### Verdict
**Good to very good. It reads as written by a native speaker in roughly 85–90 % of lines.** The vowel harmony around names is handled carefully (Dahl'ın, Agnes'in, Kranz'a, Hallstedt'teki; the only error found is *Norrhavn'un*). The "Kim: {who}; saat {time}" form for blanks is a clever answer to a real constraint. Many lines are better in Turkish than in English: "Babasının huyunu almış, kulağını almamış." / "Ölüsü benim hiçbir işime yaramaz. Dirisi bana bir keman borçluydu." / "Yani ev ev." / "Onun o kızı" / "Dahl Bey". Overuse of -mekte or -makta is **not** a problem (11 hits, all acceptable report register).

The problems are concentrated in four places:

1. **Idiom calques in short stock lines** (dismissals, deflections, resists). These were probably written fast, in bulk, from the English column. This is where most bad lines live.
2. **Police and legal terminology is inconsistent:**
   - *warrant*: "arama izni" (Kessler deductions, places), "izin belgesi" (`fennick/places.ts:112`, `fennick/scenes.ts:193`, which is wrong), "el koyma kararı" (Kessler v2). Use **"arama kararı"** everywhere and "el koyma kararı" for seizure. The UI line `desk.lab.locked` "İzin ya da bir ipucu gerekiyor" becomes "Arama kararı ya da bir ipucu gerekiyor".
   - *evidence*: "delil" (Notebook tab, scene toasts, the deduction blank type, the coach line) and "kanıt" (interview "Kanıt göster", toasts "kanıtlara eklendi", the report). Pick one. I suggest **kanıt** in the UI and *delil* only in legal documents.
   - *the player*: "Müfettiş" (co-op, room), "Komiser" (what every suspect calls you; the night fork says "ekibin başındaki komiser"), "Dedektif" (the Plus brand; the briefing in `fennick/meta.ts:60` says "Dedektif istedi"). In Turkish *dedektif* means a private eye, and *müfettiş* is an auditor or inspector. Pick **Komiser** for the player and **Başkomiser** for the co-op lead, and keep "Dedektif Plus" only as a brand if marketing insists.
   - *means*: "araç" (`finale.kind.means`, "Fırsatı, saiki ve aracı getir" in kessler/v2.ts:247, "aracıyla, saikiyle" in fennick/v2.ts:225, finale star text) reads as *vehicle* or *intermediary*. Use **"yöntem"** (or "silah/alet" for a murder).
   - *lab slot*: "hat", "yer", "yuva", "tezgâh" across screens. Pick one ("hat" is good).
   - *swab*: "svap" (7×) is an anglicism. Use **"sürüntü örneği"**.
   - *honorifics*: "Lund Hanım", "Dahl Bey" (good, natural), but "Bayan Achterberg" (6×) and "Bayan Varga" are translationese for *Mrs*. Use **"Achterberg Hanım"** in speech and **"Sayın Achterberg"** in letters.
3. **The narrator switches between sen and siz.** The narrator speaks to the player as *sen* (briefing, nights, Oskar's tell "senin defterin dışında"), but some stage directions use *siz*: "(Siz sorunuzu bitirmeden cevaplar.)" `kessler/claims.ts:17`; "(Size değil, defterinize bakıyor.)" `:354`; "(Size değil, yere cevap veriyor.)" `fennick/suspects.ts:63`. **Rule:** characters say *siz*, the narrator says *sen*, always.
4. **A UI leak:** `src/features/interview/strings.ts:244` `'interview.reason.quota': 'Detective Plus günlük hakkı artırır.'` has the English brand inside Turkish.

### The 5 worst Turkish examples (short list for the owner)
1. `fennick/suspects.ts:222`. **"Kusura bakmayın, sizi kaçırdım."** (Bram, for "lost me there"). In Turkish this literally says *"Sorry, I kidnapped you."* Use **"Pardon, bir yerde koptum."**
2. `fennick/suspects.ts:35`. **"Olta atıyorsunuz."** (for "You're fishing"). In Turkish *olta atmak* means flirting or baiting a person. Use **"Ağzımdan laf almaya çalışıyorsunuz."**
3. `kessler/jonas.ts:222`. **"bir çalgı hakkında canı pahasına yalan söyleyemezdi"** (for "couldn't lie to save his life"). It literally means *even at the cost of his life*, the opposite image. Use **"bir çalgı konusunda ölse yalan söyleyemezdi."**
4. `fennick/suspects.ts:404`. **"Korkarım sizi izleyemedim, Komiser."** "Korkarım" for "I'm afraid" is textbook translationese. Use **"Kusura bakmayın Komiser, tam anlayamadım."**
5. `fennick/suspects.ts:634` / `:630`. **"Satış en başından ölüydü"** / **"O anlaşma imzaladığım gün ölüydü."** A deal is not "dead" in Turkish. Use **"Satış daha başından suya düşmüştü"** / **"O anlaşma daha imzaladığım gün yatmıştı."**

---

## 5. The 30 worst lines (EN or TR) with rewrites

| # | Where | Now | Rewrite | Why |
|---|---|---|---|---|
| 1 | fennick/suspects.ts:222 | Kusura bakmayın, sizi kaçırdım. | Pardon, bir yerde koptum. | "kaçırmak" = kidnap |
| 2 | fennick/suspects.ts:35 | Olta atıyorsunuz. | Ağzımdan laf almaya çalışıyorsunuz. | calque of "fishing" |
| 3 | kessler/jonas.ts:222 | …bir çalgı hakkında canı pahasına yalan söyleyemezdi. | …bir çalgı konusunda ölse yalan söyleyemezdi. | idiom inverted |
| 4 | fennick/suspects.ts:404 | Korkarım sizi izleyemedim, Komiser. | Kusura bakmayın Komiser, tam anlayamadım. | "I'm afraid" calque |
| 5 | fennick/suspects.ts:634, :630 | Satış en başından ölüydü / imzaladığım gün ölüydü | Satış daha başından suya düşmüştü / daha imzaladığım gün yatmıştı | "dead deal" calque |
| 6 | fennick/suspects.ts:97 | Annemin üstüne yemin ederim. | Anamın başı üstüne yemin ederim. *(or: Annemin canı için yemin ederim.)* | the oath is clipped; this is her emotional break and should sound like her |
| 7 | fennick/v2.ts:97 | Yalnızca rafları kastetmiştim. Saman ve kâğıt. | Sadece raflar yansın istemiştim. Saman, kâğıt… | "kastetmek" = *to mean (a word)* |
| 8 | fennick/v2.ts:216 | O da konyaktan konuşuyor sanmış. | O da konyağın etkisiyle söyledi sanmış. | "brandy talking" calque |
| 9 | fennick/suspects.ts:518 | Agnes'inkini kendi doğum günümden ayırt edemem. | Agnes'in şifresini nereden bileyim? Kendi doğum günümü zor hatırlıyorum. | "wouldn't know X from Y" calque |
| 10 | kessler/jonas.ts:45 | Yanlış ağaç, Komiser. | O tahtadan o keman çıkmaz, Komiser. | "wrong wood/tree" means nothing in TR; keep the craftsman image |
| 11 | kessler/jonas.ts:221-222 | …gerisinin hakkını da o aldı. | …gerisini de kendi hanesine yazdı. | "took credit" calque |
| 12 | kessler/miriam.ts:87 | (Mezatta bir puan bırakır gibi ince bir gülümseme.) | (Mezatta pey vermekten vazgeçen birinin ince gülümsemesi.) | no "puan" at an auction |
| 13 | kessler/miriam.ts:87 | Yaşıyordu — gürültücü, çekilmez ve canlı. | Yaşıyordu: bağırıyordu, çekilmezdi, ama yaşıyordu. | "canlı" does not carry "alive" here |
| 14 | kessler/miriam.ts:111 | Thomas'a kemanı iade etmesi için ihbar verdim. | Thomas'a ihtar çektim, kemanımı geri istedim. | ihbar ≠ ihtar |
| 15 | kessler/miriam.ts:246 | Bana doğruyu söyleyen birinin yokluğunu hissedeceğim. | Yüzüme doğruyu söyleyen birini çok arayacağım. | "I will miss" calque |
| 16 | kessler/miriam.ts:42 | Avukatım on beş dakikalık dilimlerle ücret alır. Onları daha iyi harcayın. | Avukatım çeyrek saat başına para alıyor. Vaktinizi daha iyi kullanın. | "onları" has no clear referent |
| 17 | kessler/miriam.ts:45 | Kaldırın onu, Komiser. İkimizi de mahcup ediyor. | Kaldırın onu, Komiser. İkimiz adına da utanç verici. | "embarrasses us both" calque |
| 18 | kessler/miriam.ts:35 | Neyi kastettiğinize dair en ufak fikrim yok. | Ne demek istediğinizi hiç anlamadım. | "I have no idea" calque |
| 19 | kessler/claims.ts:288 | Madem açtınız… | Şimdi siz söyleyince… | "now that you mention it" |
| 20 | kessler/claims.ts:29 | Kendi adli tabibiniz ona on ikiye çeyrek kalaya kadar süre veriyor. | Kendi adli tabibiniz ölüm için on ikiye çeyrek kalaya kadar diyor. | "gives him until" calque |
| 21 | kessler/clara.ts:181 + claims.ts:80 | Halberd bir virgül bir milyon ödedi | Halberd bir milyon yüz bin ödedi | spoken numbers; same for Miriam's "iki virgül altıya" → "iki buçuk milyonun üstüne" or "iki milyon altı yüz bine" (miriam.ts:111) |
| 22 | kessler/leo.ts:133 + facts.ts:98 + records.ts:189 | "Bu doğru değil. Bu hiç doğru değil." | "Bu o değil… Bu hiç o değil." | "doğru değil" reads as moral (*unfair*); the new line is a better clue too |
| 23 | first-watch.ts:259 | "Amma çok gözlük" diye düşündüm. | "Gözlük değil, taş taşıyor sanki" dedim içimden. | the joke does not land as written |
| 24 | first-watch.ts:90 | Gözlüğü tezgâhından hiç kalkmadı. | Gözlüğü bütün gece tezgâhının üstünde durdu. | glasses "standing up" |
| 25 | fennick/suspects.ts:183 | (Söylerken ne söylediğini duyar.) | (Söylerken ne dediğinin farkına varır.) | calque |
| 26 | fennick/suspects.ts:145 | O fırının yandığını gördü | O, fırının çalıştığını gördü | "fırın yandı" in an arson case reads as *the kiln burned* |
| 27 | fennick/places.ts:112, scenes.ts:193 | İzin belgesiyle açılıyor / izin belgesiyle açılıyor | Arama kararıyla açılıyor | wrong legal term |
| 28 | src/i18n/tr.ts:136 | Şiddetli ölümleri gerçekçi ama ayrıntıya girmeden anlatır | Şiddet sonucu ölümleri gerçekçi ama ayrıntıya girmeden anlatır | "şiddetli" = severe or intense |
| 29 | kessler/clara.ts:304 + v2.ts confession | EN: "He turned his back on me… I'd like to speak to a lawyer now." | EN: "He turned his back on me. He was reaching for the phone. He said, 'You can explain it to Miriam yourself, Clara.' I don't remember picking it up. I remember the sound. … Dad never once turned his back on an instrument." TR: "Bana sırtını döndü. Telefona uzanıyordu. 'Miriam'a kendin açıklarsın Clara' dedi. Onu elime aldığımı hatırlamıyorum. Sesi hatırlıyorum. … Babam bir çalgıya asla sırtını dönmezdi. Bana döndü." | the promised "Dad" slip; TR also fixes "ikisine de benim açıklama yapacağımı" |
| 30 | fennick/v2.ts:97 (EN) | "…I only meant the racks. Straw and paper. … I would like my solicitor to speak now." | "…I only meant the racks. Straw and paper. I never once thought about what was standing on them. … Forty pieces. She'll make forty more. She always does. — I'd like my solicitor now." | the confession needs to touch the loss |

**Also fix (short):**
- "Ee?" is good, but **"Evet? Bunun benimle ne ilgisi var"** (`kessler/clara.ts:48`) should be "Ee? Bunun benimle ne alakası var?" ("And?" ≠ "Evet?").
- **"Bunun bana ne anlatması gerektiğini bilmiyorum"** (`jonas.ts:40`) → "Bu bana bir şey anlatmıyor."
- **"Bunun benimle ne ilgisi olduğunu bir türlü göremiyorum"** (`miriam.ts:40`) → "Bunun benimle ne alakası var, hiç anlamıyorum."
- **"Bir sonuca yarı yoldasınız, Komiser. Vardığınızda gelin."** (`miriam.ts:49`) → "Bir yere varmak üzeresiniz, Komiser. Varınca gelin."
- **"Bağlantıyı göremiyorsam kusura bakmayın"** (`fennick/suspects.ts:408`) → "Affedersiniz ama ben bir bağlantı göremiyorum."
- **"Akıl okumam"** (`fennick/suspects.ts:36`) → "Müneccim değilim."
- **"Onu görmeden anladım, o yüzden."** (`kessler/claims.ts:150`). English word order; use "O yüzden daha onu görmeden anladım."
- **"Perşembe hakkında"** (`kessler/claims.ts:236`) → "Perşembe için."
- **"(Hangi perşembe olduğunu söylemiyor.)"** The EN tell "She does not say which Thursday" is itself weak. Cut it, or make it a real slip.
- **"Korkutucuydu."** (`leo.ts:178`) → "İnsanı korkuturdu."
- **"bir set iri parmak izi"** (`fennick/evidence.ts:117`, `facts.ts:31`, `scenes.ts:55`) → "bir takım iri parmak izi."
- **"bir ayağa takılı"** (`fennick/scenes.ts:125`, bracket) → "bir dirseğe takılı."
- **"Norrhavn'un"** (`fennick/evidence.ts:376-377`) → "Norrhavn'ın" (vowel harmony).
- **"svap/svaplar"** (`kessler/v2.ts:142,151,162`, `evidence.ts:455,459`, `records.ts:158`) → "sürüntü örneği/örnekleri."
- **"Bayan Achterberg / Bayan Varga"** (6×) → "Achterberg Hanım", "Varga Hanım"; in Brandl's letter, "Sayın Achterberg."
- **"Dedektif istedi."** (`fennick/meta.ts:60`) → "Emniyetten ekip istedi."
- **"Sevgili Agnes — … seni … uyarmak"** (`fennick/evidence.ts:283`). A written warning that is meant to cover the landlord legally would use *siz*: "Sevgili Agnes Hanım, kurutma odanızdaki yağlı radyatör konusunda sizi bir kez daha uyarmak zorundayım…" This also makes Dahl's paternalism read as calculated.
- **`hq.order1` "Dosyayı saat çözer."** (`src/i18n/tr.ts:61`) means *the clock solves the case*. The EN is "The clock is the case". Use **"Her şey saate bağlı."** or "Bu işte asıl rakip saat."
- **`interview.reason.quota`** "Detective Plus…" → "Dedektif Plus…" (or whatever the final brand is).
- **`desk.people.from` "{time} itibarıyla"** means *as of*. Use "{time} sonrası" or "Saat {time}'dan itibaren" (careful with the suffix).
- **`scene.free` "ücretsiz"** vs **"bedava"** everywhere else. Pick one.

---

## 6. Voice guide for future cases

**Structure**
1. **The *who* must survive until day 2 at the earliest.** Before you lock a case, list every hard log (doors, cameras, cards, phones). If one of them alone isolates the culprit in the window, add a fair ambiguity: a borrowed fob, an unattributed exit, a pedestrian blind spot.
2. **Every innocent lies for a human reason, and the culprit lies for a structural one.** Keep this; it is the game's best habit.
3. **The victim speaks.** If the victim is alive, they are interviewable. If dead, their voice survives in one artefact (Thomas's note is the model).
4. **Staging must be internally consistent with the culprit's plan.** Write the culprit's plan as a paragraph *in their own head* before you write the clues that betray it.
5. **Confessions:** one image of the act, one personal truth, one line about what was destroyed. Do not end with a lawyer request; it is now a tic.

**Character sheets**
- Give each suspect **five private words** they use and nobody else does (Clara: "schedule, correct, properly"; Leo: "like, literally, sorry"; Dahl: "family, please, my yard"). Give them a **forbidden word list** too: no "Close. Not close enough." twice in the game.
- Write dismissals and resists **last**, from inside the character's job and wound. Never copy them from another case.
- **One physical tic per character**, unique across the game. No more glasses that aren't there.
- Tells: **show the behaviour, do not explain it.** At most one explained tell per case, on the clue you most fear players will miss.

**English**
- Spoken lines at most 45 words; documents at most 30 words per line; night events at most 60 words.
- One cliché per character, maximum, and only if it characterises (Dahl's "a fire waiting to happen" can stay, once).
- No gendered pronoun next to a person blank.

**Turkish**
- **Write the Turkish from the scene, not from the English column.** Read the TR line aloud. If an English idiom is audible under it ("korkarım", "yarı yoldasınız", "ölüydü", "hakkını aldı", "yokluğunu hissedeceğim", "dair en ufak fikrim yok"), rewrite it.
- **Register:** suspects to the player use *siz* and "Komiser". The narrator to the player uses *sen*, including stage directions. Two characters on the same level speak to each other with *sen*.
- **Honorifics:** speech uses "X Hanım / X Bey"; letters use "Sayın X"; narration uses the surname. Never "Bayan X".
- **Fixed glossary** (put it in `docs/` and lint for it):

  | Term | Use |
  |---|---|
  | warrant | arama kararı |
  | seizure | el koyma kararı |
  | evidence | kanıt (UI), delil (legal documents only) |
  | finding | bulgu |
  | means | yöntem |
  | motive | sebep (UI), saik (prosecutor only) |
  | swab | sürüntü örneği |
  | lab slot | laboratuvar hattı |
  | the player | Komiser |
  | co-op lead | Başkomiser |
  | hint giver | Komiser yardımcısı |
  | "Detective" (address) | Komiser |

- **Spoken numbers:** "bir milyon yüz bin", not "bir virgül bir milyon". Times: "biri yirmi geçe" or "gece yarısını yirmi geçe". Keep the regression test that already catches clock phrases.
- **Suffixes on foreign names:** follow pronunciation (Norrhavn'ın, Club'ın, Strandvej'e). Add the names to the existing scan.
- **Allow one dialect or idiom flourish per character where the bio earns it** (Selma from İzmir).
- Stock phrases that already sound native and should be reused as tone references: "Bir kız evladı ne yaparsa onu yaptım." / "Ölüsü benim hiçbir işime yaramaz." / "Yani ev ev." / "Patlamaya hazır bir bombaydı." / "Limandaki her martının da var."

---

## 7. Three premises for a fourth case (TikTok hook plus fair mystery)

Each premise has a one-sentence hook that works as on-screen text in the first two seconds, a closed circle, and a fair central clue that a viewer can "pause and spot".

### A. "The Voicemail" / "Sesli Mesaj"
- **Hook:** *"She left a voicemail at 23:14 saying 'I'm safe, I'm home.' She died at 22:50."*
- **Crime:** murder made to look like a fall on the stairs. A ferry-company heiress dies in her lighthouse-keeper's cottage. Four people knew her voice.
- **Fair mechanism:** the voicemail is real, recorded *earlier* (a message she left a friend weeks ago, re-sent from her own phone by the killer). The background on the recording has the ferry horn. The 23:00 ferry was cancelled that night because of the storm, and that fact sits in the harbour log on day 1. Players can hear the clue, which suits audio (EarForAI pipeline) and makes it shareable: "listen for it".
- **Why it's fair:** the horn, the cancellation notice and the phone's "forwarded" metadata are all findable. The killer is the only one who knew which old message existed: her sister, who helped her record it.

### B. "Nothing Was Stolen" / "Hiçbir Şey Çalınmadı"
- **Hook:** *"Someone broke into a museum, opened every case… and took nothing. Three days later the curator is dead."*
- **Crime:** a burglary that is not a burglary (a swap and an audit), then a murder. A Hallstedt natural-history museum; the night guard from First Watch, Nils, returns as a witness.
- **Fair mechanism:** the "break-in" was staged to justify a *recount* of the collection, in which a forged meteorite slice would be "rediscovered" and certified. The curator found that the count matched *too well*: one specimen had been catalogued twice. The clue is a duplicated catalogue number visible in two photographs from different days.
- **Why it works:** the tutorial universe pays off (a returning character); the "nothing stolen" hook is a classic scroll-stopper; it is a different crime shape (fraud, then murder).

### C. "The Last Customer" / "Son Müşteri"
- **Hook:** *"A tattoo artist's last appointment of the night left a half-finished tattoo, a fake name, and a dead artist."*
- **Crime:** murder in a closed tattoo studio in the old harbour. Four people were booked that day; the last booking was under a false name.
- **Fair mechanism:** the stencil on the transfer paper is still on the light table, and it mirrors a *specific* old design: a ship's name. Day 2 finds the same ship in a decades-old insurance-fraud sinking, and one suspect is the son of the captain. The half-done tattoo is on the killer's skin, and players can force the reveal in the finale: "roll up your sleeve".
- **Why it's fair:** the stencil is visible on day 1, the ship is findable through the harbour archive, and the bandaged forearm is described (not explained) in the first interview. It is visual, readily shown on TikTok (the stencil image), and the confrontation line writes itself.

*(Any of the three fits the existing engine: hard logs, a timeline, two sympathetic liars, a 5-round finale. A is the strongest TikTok hook. B is the cheapest to build, since it reuses the museum art direction. C has the best finale moment.)*

---

## 8. Priority list for the owner

1. Fix the 30 lines in §5 plus the glossary in §6 (about one day of native-speaker work, the highest return).
2. Kessler: add the borrowed-fob ambiguity so the *who* survives to day 2.
3. Ash and Glaze: make Agnes interviewable, and make the oil trail an accident.
4. Write the "Dad" slip and the loss line into both confessions.
5. Dedupe dismissals, resists and tics across cases; drop the explanations from most tells.
