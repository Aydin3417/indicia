# Style kit: what to use for what

Indicia is a 1950s police office: paper, ink, stamps, brass, steel, on a dark desk. A new screen is built from these
pieces, not from dark cards. Colours come from `src/theme/tokens.ts` (`color` for the dark chrome and the inks,
`material` for paper, board, brass and steel). If a screen needs a colour that is not there, add it to `material` with a
comment; do not start a local palette.

## The rule of thumb

- **The desk** (dark, `Screen texture="desk"`): section eyebrows (`Section`), short hints (`Hint`), the main call to
  action (`Button` primary), drawers (`DrawerFront`). Text on the desk uses `color.text*`; red on the desk is
  `color.burgundyBright`, never `color.stamp`.
- **Anything you read or fill in** sits on paper. Text on paper uses `color.ink` / `color.inkDim` / `material.typed`;
  red on paper is `color.stamp` (labels, links, stamps) or `material.redPencil` (hand marks). Never put
  `color.text`, `color.amber` or `burgundyBright` on paper.
- **An action on a sheet** is a `PaperButton` (filled for the main one). The dark `Button` is only for the desk.
- `Card` (src/components/ui.tsx) is legacy. Don't use it for new work.

## Components (src/components/paper.tsx unless noted)

| Need | Use |
| --- | --- |
| A sheet, note, memo, notice | `PaperSlip` (`tone` paper / index / carbon / manila, `edge` torn / perforated, `fastener` clip / pin / tape, small `tilt`) |
| A case or file you can open | `Folder` (`tone` manila = open, slate = closed, pressboard = Plus); put the case number on `tab` and a state stamp in `tabRight` (the tab row is on the dark desk, so use the on-dark stamp tones `bright` / `sage` / `amber`) |
| A state: NEW, CLOSED, PLUS, LEAD, BE SURE | `RubberStamp` (`red`, `green`, `ink` on paper; `bright`, `sage`, `amber` on the desk; `animate` to ink it in) |
| Typewriter text | `Typed` (`caps`, `dim`, `red`); a labelled form row: `MarginLabel`; ruled boxes: `FormStrip` |
| A button on paper | `PaperButton` (`filled` for the main action; wraps to two lines, upper-cases Turkish correctly) |
| Stars | `Studs` (brass studs / punched holes); `Stars` only on the dark desk |
| Notebook-style tabs | `NoteTabs` (drop-in for `Segmented`) |
| An evidence number | `EvidenceTag` |
| A cabinet drawer with a label | `DrawerFront` + `DrawerTray` |
| Fasteners placed by hand | `PaperClip`, `PushPin`, `Tape` |
| Upper-casing a Turkish string | `upper(text, locale)` (never `textTransform` on Turkish text) |

Package-local kits build on the same tokens and are fine to reuse inside their package:

- `src/features/desk/materials.tsx` (desk): `Slip`, `Ruled`, `BrassPlate`, `Pin`, `Clip`, `PhotoCorners`, `ClockFace`,
  `FlipDigits`, `Stopwatch`, `LampPool`, and `M` (brass, manila and red pencil from tokens; bakelite, telegram, blue
  ink are the desk's own). `PaperButton` is re-exported here.
- `src/features/finale/material.tsx` (finale): `Sheet`, `TypedRow`, `WaxSeal`, `HeightLines`, `Grain`; `M.manila` and
  `M.red` come from tokens.
- `src/features/notebook/Paper.tsx` (notebook): the ruled page, person dividers, evidence bag.
- `src/art/materials.tsx` (art, owned by the art package): `PaperEdge`, `PhotoCorners`, `EvidenceTagArt`,
  `BrassHolder`, `FolderTab`, `StampFrame`, `Textured` (paper / desk textures).

## Inks and type

- Typed (forms, case numbers, slips): IBM Plex Mono, `material.typed`, 10–12.5 pt.
- Printed labels on a form: sans medium capitals in `color.stamp`, 8.5–10 pt.
- A person's hand or name: Newsreader italic (`font.serifItalic`); blue-black `#24324A` for a signature, the rank's
  pen (`PAPER_INK` in career) for the detective's own name.
- Titles on paper: Newsreader semibold 17–19 pt in `color.ink`.

## Checklist for a new screen

1. Dark desk behind (`Screen texture="desk"`), eyebrow sections, nothing else dark.
2. Every list item is a slip, a folder or a row on a ruled sheet.
3. Actions on paper are `PaperButton`s; one primary `Button` on the desk at most.
4. EN and TR strings; check TR at 375 pt wide (long words: "Komiser Yardımcısı", "Dedektif modunda yeniden aç").
5. Touch targets 44 pt; reduce motion respected by the kit already.
