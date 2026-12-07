# Store listing kit

Everything the App Store and Google Play listings need, in English, Turkish and German, rebuilt from the running game by
script. When the UI changes, rebuild the screenshots; nothing here is hand-edited.

| Path | What |
|---|---|
| `copy.en.md`, `copy.tr.md`, `copy.de.md` | Name, subtitle, promotional text, description, keyword field (with the reasoning), Play short description, screenshot headlines |
| `PRIVACY_ANSWERS.md` | App Privacy label, Play Data safety, age rating, export compliance, the iPad decision |
| `release/splash-preview.jpg` | The launch screen as a phone shows it (review only; `scripts/store/icons.py` writes it) |
| `shots/<lang>/ios-67/01-…06-*.jpg` | App Store, iPhone 6.9" slot (1290×2796 is one of its accepted sizes). Upload in this order. |
| `shots/<lang>/play/01-…06-*.jpg` | Google Play phone (1080×1920) |
| `shots/<lang>/_sheet.jpg` | Contact sheet, for review only (do not upload) |
| `raw/<lang>/*.png` | The bare in-game captures (430×932 pt @3x) the shots are made from (git-ignored; step 1 recreates them) |
| `../../scripts/store/capture.ts` | Step 1: plays the cases through the API and captures the screens |
| `../../scripts/store/compose.py` | Step 2: backdrop, wordmark, headline, phone frame |
| `../../scripts/store/cdp.ts` | The small Chrome DevTools driver step 1 uses (no Playwright package needed) |
| `../../scripts/store/icons.py` | Android adaptive foreground + themed (monochrome) icon and the splash wordmark, from `assets/art/icon/icon-1024.png` |
| `../../public/privacy.html`, `terms.html`, `support.html` | The legal and support pages the listings link to (EN + TR, owner fills the `[[…]]` fields) |

Last rebuilt: W35 (7 Dec 2026), all three languages, six shots each (9 cases, 6 in Plus; every case in German).

## The six screenshots

The first two sell the fantasy; the next three prove there is a real game under it; the last one sells the shelf.
Shots 1, 3 and 5 are from The Kessler Workshop and 2 and 4 from The Voicemail (both painted); shot 6 is the Plus case
list on the subscription page (covers, kind, difficulty, length and the catalogue hook line of the Plus cases).

| # | Screen and state | EN headline | TR headline | DE headline |
|---|---|---|---|---|
| 1 | Kessler: interview with Leo Brandt (a suspect, not the culprit), the moment his "home all evening" breaks against his bicycle's tracks (the presented card slammed over the portrait with the CRACKED stamp, caught at full ink) | Every lie leaves a mark. | Yalanı yüzüne vur. | Jede Lüge hinterlässt Spuren. |
| 2 | The Voicemail: the cottage in the dark, zoomed in, torch beam held on the stair top (tone lifted by `LIFT` in compose.py so it reads as a thumbnail) | Search the dark. | Karanlıkta iz sür. | Suchen Sie im Dunkeln. |
| 3 | Kessler: the Case Board at the end of day one, panned onto Miriam and Leo, Leo's cracked statement and his said-cards | Pull every thread. | Bütün ipler sende. | Ziehen Sie jeden Faden. |
| 4 | The Voicemail: "the fall" (how it happened, not who) filed from a full draft, the stamp landing | No hunches. Only proof. | Tahmin yok, kanıt var. | Kein Bauchgefühl. Nur Beweise. |
| 5 | Kessler: the finale's line-up ("Who did it?", all four suspects, nobody picked) | Name the killer. | Katili sen söyle. | Nennen Sie den Täter. |
| 6 | The Plus case shelf on `/premium` as a Plus player (so no price shows), scrolled to "The cases in Plus" | Nine cases. One truth each. | Dokuz dava, tek gerçek. | Neun Fälle, je eine Wahrheit. |

`dossier` (the career dossier after three closed cases) is still captured but no longer composed; put it back in
`SHOTS` in compose.py to use it.

Play feature graphic (1024×500): `shots/<lang>/play/feature-1024x500.jpg`, the title key art with the wordmark,
shot 1's line and "9 cases · 3 free to the end" (`FEATURE`, `FEATURE_SUB`).

Headlines and the line under them are in `HEADLINES` in `scripts/store/compose.py`.

## No spoilers (checklist, every rebuild)

Store screenshots must never give a case away. Before uploading, look at every shot and tick:

- [ ] No culprit is named or singled out: no confession, no verdict, no "the accused" with a name, no deduction
      whose answer is the culprit.
- [ ] No motive, act or cover-up is stated against a person (a fact like "X arranged the loan" counts).
- [ ] Taken together, the six shots do not keep pointing at one suspect.
- [ ] Headlines name nobody.

Two automatic checks back this up and fail the build: `capture.ts` has a **spoiler guard**. Before any shot it plays
**every case in the catalogue** (all nine, the tutorial included, through case 9 `kaigata-radio`) to the end once per language and collects the confession, the verdict and every
confirmed deduction whose answer names the culprit (conclusion, stamp text, and the facts filed in it). After each
shot is set up, the text in the viewport must contain none of it, for any case, not only the ones the shot plays (a
shot like the Plus shelf shows every case's title). `--selftest` proves it bites: for every case it opens the closed
case's verdict screen and expects the guard to refuse it. `compose.py` refuses headlines (and the feature graphic's
lines) that name any case's culprit or victim, whole words, or carry "confess/motive" words (`CHECK_HEADLINES`). The
guard reads text only; a portrait cannot be checked by it, so the checklist still applies.

## Rebuild

Needs: the repo's `node_modules`, Python 3 with Pillow, and a Chromium. The capture uses the Playwright-managed
Chromium headless shell if one is installed (`%LOCALAPPDATA%\ms-playwright`, `~/.cache/ms-playwright`), or the
executable in `STORE_CHROME`. Nothing is downloaded.

```powershell
npx tsx scripts/store/capture.ts            # starts its own API (:8885, temp data) and Metro web (:8235), ~4–8 min
npx tsx scripts/store/capture.ts --selftest # the guard refuses every case's verdict screen (no shots written)
python scripts/store/compose.py             # writes docs/store/shots/
```

Options for `capture.ts`:

- `--lang=en`, `--lang=tr` or `--lang=de`: one language only
- `--only=lie,scene`: only some shots (names: lie, scene, board, deduction, finale, shelf, dossier)
- `--metro-ready`: a Metro web server is already running on :8235 with `EXPO_PUBLIC_API_URL=http://localhost:8885`
  (saves the 1–2 min first bundle when iterating)
- `--keep`: keep the temporary API data directory
- `STORE_API_PORT`, `STORE_WEB_PORT`, `STORE_CDP_PORT` (Chromium's debugging port, default 9335): other ports
- `STORE_BOARD_DX`/`STORE_BOARD_DY` (board pan, CSS px), `STORE_LIE_MS` (how long after the CRACKED stamp is at full
  ink shot 1 is taken; the break beat lasts about a second), `STORE_SHELF_LIFT`, `STORE_BEAM_X`/`STORE_BEAM_Y`

How it reaches the states: the API runs in-process with dev auth, every shot gets its own fresh player with Plus, and
the case's authored ideal path (`def.v2.idealPath`, the one `validate:cases` proves) is replayed over HTTP up to the
step the shot needs. The browser is then seeded through `localStorage` (dev token, language, onboarded, coach marks
seen, briefing read, sound off) and opened on the route. Shot 1 is rebuilt for W27-D's card slam: the CRACKED stamp now lands on the presented card, which lifts with it about
0.9 s later, so `STORE_LIE_MS` defaults to 120. Shots 1 and 4 act through the real UI (the present in the
interview; filing a deduction from a seeded draft) so the stamps are on screen; shot 1 is taken inside the shot, the
moment the stamp is at full ink. Shot 5 taps "Choose the accused" to reach the line-up and stops there. Shot 6 hides
the dashed "Development build" note, which only the test store shows (a shipped build never has it). Nothing in `app/` or `src/` has a capture hook; if a screen's text or test ids
change, fix the selectors in `capture.ts`.

Everything the script starts (API, Metro and its workers, Chromium) is stopped when it ends, also on failure.

## Store specifics

- App Store: upload the set in the 6.9" iPhone slot (1290×2796 is accepted there); Apple scales it down for every
  smaller iPhone, so no 6.5" or 5.5" set is needed. iPad: `ios.supportsTablet` is false (no iPad layout, see
  `PRIVACY_ANSWERS.md`), so App Store Connect asks for no iPad screenshots.
- Play: 2 to 8 phone screenshots, 16:9 or 9:16, min 320 px; these are 1080×1920 JPEG (quality 92, no alpha). App Store takes JPEG too.
- Play also needs the 1024×500 feature graphic (`shots/<lang>/play/feature-1024x500.jpg`) and a 512×512 icon
  (`assets/art/icon/icon-512.png`).
- Upload order is the file order: 01 is the first one people see in search results; 01 and 02 must do the selling.

## App preview (15–30 s), storyboard for a later recording

Record on a device or the web build at 430×932 with sound on (the room tones and the stamp sounds carry it). Every
shot is a real screen reachable with the same capture players (`capture.ts --keep` leaves the data). App Store
previews must be captured footage of the app; no device frames, no outside footage.

| Time | Shot | Screen | What happens |
|---|---|---|---|
| 0:00–0:03 | Cold open | Workshop scene (dark) | Black, torch clicks on, the beam sweeps across the workbench and stops on the ladder. Text card: "Every lie leaves a mark." |
| 0:03–0:07 | The find | Scene close-up | Tap the ladder: close-up, a detail noted, the finding flies into the notebook counter. |
| 0:07–0:12 | The lie | Interview, Leo | He says he was home all evening. Tap the underlined line, Present, pick the bicycle tracks. Flash, CRACKED stamp, the line struck through. |
| 0:12–0:16 | The board | Case board | Pan across: photographs, cracked statements, red thread to the proofs. |
| 0:16–0:20 | The proof | Deductions | Fill the last blank of a how-it-happened question, file it: the CONFIRMED stamp lands. |
| 0:20–0:26 | The confrontation | Finale | The line-up of suspects; one is chosen, the first round opens. Cut before any name or confession. |
| 0:26–0:30 | End card | Title screen | INDICIA wordmark over the harbour key art. "Download free." |

Keep text cards to the first and last shot; the middle sells itself. Same spoiler rule as the screenshots: never
show who is accused, a confession or a verdict. Poster frame: 0:10 (the CRACKED stamp).
