# Store listing kit

Everything the App Store and Google Play listings need, in English and Turkish, rebuilt from the running game by
script. When the UI changes, rebuild the screenshots; nothing here is hand-edited.

| Path | What |
|---|---|
| `copy.en.md`, `copy.tr.md` | Name, subtitle, promotional text, description, keyword field (with the reasoning), Play short description, screenshot headlines |
| `shots/<lang>/ios-67/01-…06-*.jpg` | App Store, iPhone 6.7" (1290×2796). Upload in this order. |
| `shots/<lang>/play/01-…06-*.jpg` | Google Play phone (1080×1920) |
| `shots/<lang>/_sheet.jpg` | Contact sheet, for review only (do not upload) |
| `raw/<lang>/*.png` | The bare in-game captures (430×932 pt @3x) the shots are made from (git-ignored; step 1 recreates them) |
| `../../scripts/store/capture.ts` | Step 1: plays the cases through the API and captures the screens |
| `../../scripts/store/compose.py` | Step 2: backdrop, wordmark, headline, phone frame |
| `../../scripts/store/cdp.ts` | The small Chrome DevTools driver step 1 uses (no Playwright package needed) |

## The six screenshots

The first two sell the fantasy; the next four prove there is a real game under it. All captures are from painted
cases (The Kessler Workshop; the dossier closes Kessler, The Voicemail and Ash and Glaze).

| # | Screen and state | EN headline | TR headline |
|---|---|---|---|
| 1 | Interview with Clara, the moment her "birthday dinner" story breaks against her father's text (a live present: CRACKED stamp over her portrait, the claim struck through) | Every lie leaves a mark. | Yalanı yüzüne vur. |
| 2 | The workshop scene in the dark, torch beam held over it | Search the dark. | Karanlıkta iz sür. |
| 3 | The case board on the last morning: people, cracked lies, proofs, red thread | Pull every thread. | Bütün ipler sende. |
| 4 | "The motive" filed from a full draft, the CONFIRMED stamp landing | No hunches. Only proof. | Tahmin yok, kanıt var. |
| 5 | The finale: the accused's confession | Make them confess. | İtirafı sen al. |
| 6 | The career dossier after three closed cases | Earn your badge. | Rütbeni kazan. |

Headlines and the line under them are in `HEADLINES` in `scripts/store/compose.py`.

## Rebuild

Needs: the repo's `node_modules`, Python 3 with Pillow, and a Chromium. The capture uses the Playwright-managed
Chromium headless shell if one is installed (`%LOCALAPPDATA%\ms-playwright`, `~/.cache/ms-playwright`), or the
executable in `STORE_CHROME`. Nothing is downloaded.

```powershell
npx tsx scripts/store/capture.ts            # starts its own API (:8885, temp data) and Metro web (:8235), ~3–6 min
python scripts/store/compose.py             # writes docs/store/shots/
```

Options for `capture.ts`:

- `--lang=en` or `--lang=tr`: one language only
- `--only=lie,scene`: only some shots (names: lie, scene, board, deduction, finale, dossier)
- `--metro-ready`: a Metro web server is already running on :8235 with `EXPO_PUBLIC_API_URL=http://localhost:8885`
  (saves the 1–2 min first bundle when iterating)
- `--keep`: keep the temporary API data directory
- `STORE_API_PORT`, `STORE_WEB_PORT`: other ports

How it reaches the states: the API runs in-process with dev auth, every shot gets its own fresh player with Plus, and
the case's authored ideal path (`def.v2.idealPath`, the one `validate:cases` proves) is replayed over HTTP up to the
step the shot needs. The browser is then seeded through `localStorage` (dev token, language, onboarded, coach marks
seen, briefing read, sound off) and opened on the route. Shots 1 and 4 act through the real UI (the present in the
interview; filing a deduction from a seeded draft) so the stamps are on screen. Nothing in `app/` or `src/` has a capture hook; if a screen's text or test ids
change, fix the selectors in `capture.ts`.

Everything the script starts (API, Metro and its workers, Chromium) is stopped when it ends, also on failure.

## Store specifics

- App Store accepts the 6.7" set for every iPhone size; a 6.5" (1284×2778) set is not needed. iPad: the game has
  no iPad layout, so do not tick iPad.
- Play: 2 to 8 phone screenshots, 16:9 or 9:16, min 320 px; these are 1080×1920 JPEG (quality 92, no alpha). App Store takes JPEG too.
- Play also needs a 1024×500 feature graphic (not built here yet) and a 512×512 icon (`assets/art/icon/icon-512.png`).
- Upload order is the file order: 01 is the first one people see in search results; 01 and 02 must do the selling.

## App preview (15–30 s), storyboard for a later recording

Record on a device or the web build at 430×932 with sound on (the room tones and the stamp sounds carry it). Every
shot is a real screen reachable with the same capture players (`capture.ts --keep` leaves the data). App Store
previews must be captured footage of the app; no device frames, no outside footage.

| Time | Shot | Screen | What happens |
|---|---|---|---|
| 0:00–0:03 | Cold open | Workshop scene (dark) | Black, torch clicks on, the beam sweeps across the workbench and stops on the ladder. Text card: "Every lie leaves a mark." |
| 0:03–0:07 | The find | Scene close-up | Tap the ladder: close-up, a detail noted, the finding flies into the notebook counter. |
| 0:07–0:12 | The lie | Interview, Clara | She says the call was about a birthday dinner. Tap the underlined line, Present, pick her father's text. Flash, CRACKED stamp, the line struck through. |
| 0:12–0:16 | The board | Case board | Pan across: photographs, cracked statements, red thread to the proofs. |
| 0:16–0:20 | The proof | Deductions | Fill the last blank of "The motive", file it: the CONFIRMED stamp lands. |
| 0:20–0:26 | The confession | Finale | The last round answered; Clara's confession comes up, three stars. |
| 0:26–0:30 | End card | Title screen | INDICIA wordmark over the harbour key art. "Download free." |

Keep text cards to the first and last shot; the middle sells itself. Poster frame: 0:10 (the CRACKED stamp).
