# Canvas layout — pages, sections, rows, columns

One rule for direction everywhere: **→ right = next, ↓ down = alternative.**
Read a section left to right and you follow a user (or an interaction) through time; read down and you
see the other ways the same moment can look.

## Page kinds
- **Canvas page** — contains **only sections**. Nothing loose on the canvas: no frames, text, stickies,
  slices or images outside a section. Everything below is about canvas pages.
- **Document page** (`Cover`, `Read me`, a brandbook, a written-out Foundations) — **exactly one frame at
  (0, 0)**, named after the page; inside, one column of spreads top to bottom. Nothing else on the page.
  The product's `AGENTS.md` lists which pages are documents.
- Divider pages (`---`) are empty.

A page introduction (what this page is for) is not loose text: it goes in the `Read me`, or in a first
section `Over deze pagina` / `About this page` that holds only its `Header`.

## Canvas page
- Sections are stacked **in one column at x = 0**, top to bottom, **400 px** apart.
- **Size budget: everything within 0–60,000 px on both axes.** Figma doesn't render content much further
  out. Before adding a section, check where the column ends; if it would pass 60,000, split the page by
  topic into `<Page> · <topic>` pages (each one column, oldest first) instead of growing it. The Icebox is
  the usual candidate.
- Order: `Screens` in story / navigation order; `Workbench` and `Icebox · …` in the order work happened
  (append at the bottom of the right topic page).
- **No nested sections** — need grouping inside a section? Use rows. The one exception is `Components`,
  where group sections wrap component sections (see *Components* below).

## Section = one subject
One feature or story (`Screens`), one exploration topic (`Workbench`), one component (`Components`), one
replaced thing (`Icebox`). It grows past ~5 rows or ~8 columns → it's two subjects; split it.

**In a section**
| Node | Name | Where |
|---|---|---|
| Header — title, one-line purpose, status, brief link, § refs | `Header` | top-left, at (80, 80) |
| Row label — what this row is | `Row · <label>` | 24 px above the row's first frame |
| Frames — screens, states, component sets, variants | `<Screen> · <state>` | in the grid below |
| Notes card per frame | `Notes · <frame name>` | 40 px under its frame, same x, same width |

**Not in a section**
- Main components in a screen section — they live on `Components` (Figma-led: a pattern on the Workbench
  is a frame until it's promoted).
- Loose text, stickies, arrows or scribbles — annotation goes in the notes card or a Figma comment.
- Reference screenshots/exports mixed with design frames — they get their own `Reference · <source>`
  section on the Workbench, labelled with where they came from.
- Anything that belongs to another subject, and hidden leftovers.

## The grid inside a section
```
Header
                     col 1            col 2            col 3
Row · Pad            [Frame]  80  →   [Frame]  80  →   [Frame]          ← main path, click order
                     [Notes]          [Notes]          [Notes]
        160 ↓
Row · Leeg           [Frame]                                           ← alternative of col 1
                     [Notes]
        160 ↓
Row · Fout                            [Frame]                           ← alternative of col 2
                                      [Notes]
```
- **Columns** are moments (a step, a screen, an interaction state). A frame always sits in the column of the
  moment it's an alternative of, so side states line up under their parent. Empty cells are fine.
- **Rows** are scenarios. Row 1 is always the main/happy path. Frames in a row are **top-aligned**.
- Column gap **80**, row gap **160** (from the bottom of the row's lowest notes card), section padding **80**.
  Header → first row label **80**.
- Columns are as wide as their widest frame; frames in a section share a viewport width where possible.

**Per page, what rows and columns mean**
| Page | → columns | ↓ rows |
|---|---|---|
| `Screens` | steps of the story, in click order | main path, then side states (empty, error, loading, many, permissions…) |
| `Workbench` | steps of one direction | **variants**: `Row · A · <idea>`, `Row · B · <idea>` — one direction per row, so they compare top to bottom |
| `Components` | interaction states (default, hover, pressed, focus, disabled) | variants and sizes |
| `Icebox` | as the section it came from | as it came from; section named `<original> (oud)`, dated in the header |

Breakpoints: a mobile version sits **immediately right of its desktop frame**, 80 px apart, named `<desktop name> · mobiel` — the column is the moment, the pair is how it looks on each device. Reserve the slot even before the mobile frame exists.

## Components — grouped for findability
Someone looking for a component should find it by name on the canvas, in the layers panel, and in the
assets panel.
- **One section per component** (a component set and its close relatives, e.g. Button + Icon button),
  named **`<Group> · <Component>`** — `Forms · Text field`, `Elementen · Button`.
- **Groups are the system's own categories** (for example: Basics · Forms · Overlays & feedback · Data &
  navigation · Proposed; or in the product's language: Fundament · Elementen · Navigatie). Every component belongs to exactly one group.
- **One group section per group, wrapping its component sections** — the only place sections nest, and
  only one level deep. The group section is named after the group (`Forms`, `4 · Elementen`); inside: its
  `Header` (group title + one line on what's in it) at (80, 80), then one row of component sections, left to
  right from simple to composite, **160 px** apart, top-aligned, 80 below the header, 80 padding all round.
- Group sections stack in one column at x = 0, **400 px** apart, in the system's order (foundations →
  elements → composites → proposed).
- **Tonal, not outlined:** the group section takes the page-ground colour, the component sections a
  lighter surface (for example `color/bg` → `color/surface-lowest`), both bound.
- Layer order matches canvas order, so the layers panel reads as the index.
- Inside a component section: `Header` (name, what it's for, the code path when code-led), then the
  component set(s); → right = interaction states, ↓ down = variants and sizes.

## Fixing layout
Move frames, never resize them to make room. After moving, resize the section to its content + 80 padding
(`section.resizeWithoutConstraints(w, h)`), then re-run the layout check.
