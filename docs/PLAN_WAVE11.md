# Wave 11: the daily cold case and the fourth case

Sources: [product.md](review/product.md) R2, C3, and the 60-day plan; [narrative.md](review/narrative.md) §7A
("The Voicemail" / "Sesli Mesaj"); [PLAN_WAVE10.md](PLAN_WAVE10.md) "Not in this wave".

## Why these two

- **Retention.** Once the three cases are done there is nothing to come back for, so D30 is near zero by
  construction. A daily cold case gives the habit, a streak and a spoiler-free share card that can be posted on
  TikTok every day (product.md R2).
- **Content.** There are three cases today. The fourth one, "Sesli Mesaj", has the strongest TikTok hook of the three
  premises: *"She left a voicemail at 23:14 saying 'I'm safe, I'm home.' She died at 22:50."*

## Streams (each agent in its own git worktree; the lead merges)

| Stream | Owns | Goal |
|---|---|---|
| **D: Daily cold case** | new `server/cold/**`, new `app/daily/**`, new `src/features/daily/**`, the cold-case routes in `server/http/**`, streak storage in `server/store/**` (file + Supabase + migration), `shared/api.ts` additions, a small entry card in `app/hq/index.tsx`, tests | A small new mode. Each cold case has one document or statement, one suspect line, one contradiction, and is solved in 3–5 minutes. Everyone gets the same case on the same date (Europe/Istanbul day). Streak, a share card (`Indicia #41 🔎🔎🟥🟩 · 2 dk`, no spoilers), its own validator, and **at least 14 authored cold cases in EN+TR** in the Hallstedt world, following VOICE_GUIDE. Free for everyone. |
| **F: Case 4, "Sesli Mesaj" / "The Voicemail"** | new `server/cases/voicemail/**` + `server/cases/voicemail.ts`, registration in `server/cases/index.ts`, case-specific strings, `docs/art/voicemail.md` | A full v2 case built on the engine that exists (no engine changes unless unavoidable; list any in the handoff). Two days, 45–70 minutes, four suspects, hard logs, a timeline, two sympathetic liars, and a finale with pair rounds and a counter-move. The central clue is fair and findable: the ferry horn on the recording, against the harbour log showing the 23:00 ferry was cancelled. It passes `validate:cases` and `simulate:budget`. Write the art spec as Flow prompts (ART_BIBLE §6 STYLE block), with each file's exact path and size. |
| **A: Art (lead, Google Flow via Chrome)** | `assets/art/**` (new files only) | Generate F's art spec once F lands. Until then the case runs on the existing fallbacks. |

Shared rule (as in wave 10): if you must touch a file you don't own, make the smallest edit and list it in
`docs/handoff/W11-<stream>.md`.

## Not in this wave

Business model and paywall placement (owner decision), the local next-morning notification, the authoring
pipeline, and the live Supabase/RevenueCat setup.
