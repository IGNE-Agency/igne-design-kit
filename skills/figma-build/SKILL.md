---
name: figma-build
description: How to work in a Figma file — the structure check on first contact, building from templates on the Workbench, moving work without breaking prototypes, reading comments, the layout check, the audit, the ID ledger, and fanning out to parallel agents. Use before any use_figma call.
---

# Figma build

The rules this skill carries out are in the spec: source of truth §3, pages and layout §5, design
principles §6, conformance and done §9. This file holds the method; `layout.md` holds the exact
measurements and `gotchas.md` the technical traps.

## Before the first call
1. Load the Figma skills: `figma:figma-use`, plus `figma:figma-generate-design` (screens) or
   `figma:figma-generate-library` (components).
2. Read **`gotchas.md`** (plugin-API traps) and **`layout.md`** (how pages, sections, rows and columns
   are laid out) — both next to this file.
3. Read the product's `AGENTS.md` — **line 1: code-led or Figma-led** — then file key, page names, visual
   language, and its `.figma/` folder: the prelude (variable/style lookup + text helper) gets pasted at
   the top of every script.
4. Read the designer's profile: is building in Figma yours or theirs? If theirs, this skill is for
   reading, checking and auditing only.

## First contact with a file — the structure check
The first time you touch a file in a session, run **`layout-check.js`** read-only and compare the page
list with spec §5. If the file conforms, carry on. If it does not:
- say in two or three lines what differs (missing pages, loose frames, pages out of order, a page over
  the size budget);
- **recommend the `figma-restructure` skill**;
- then do the work that was asked. Do not restructure on your own, and do not refuse to work. A file
  recorded as a deliberate exception in the product's `AGENTS.md` is not reported again.

## Structure
- **New work goes on the Workbench**; only work the designer accepted moves to Screens.
- Variables: recommended is a hidden primitive collection (`Ref`) and semantic collections that alias it
  (`Sys · Color`, `Sys · Scale`). Every variable has scopes and `var(--…)` code syntax. **Design with
  semantic roles only**, never raw hex or primitives.
- Screens are built from **template frames** (list shell, flow shell, …) that are cloned, never redrawn.
- **Canvas layout follows `layout.md`:** → right = next, ↓ down = alternative. Pages hold only sections,
  stacked at x = 0; a section is one subject with a header, row labels, frames and a notes card under each frame.
- **Auto layout and gaps, never spacer elements** (spec §6). Group items that share a gap; the parent's
  gap separates the groups. Bind `itemSpacing` and padding to the scale. Fix spacers you come across in
  cloned work.
- Layer names mean something — no `Frame 123`. Frames: `<Screen> · <state>`; notes `Notes · <frame>`;
  rows `Row · <label>`; section header `Header`.
- **Place before you build:** work out the frame's row and column first, and resize the section to fit
  *before* appending, so nothing ever lands on top of something else.

## The design system, per mode
- **Code-led:** the Figma design system is a **mirror**. Variables, styles and components are only
  changed to match the code (read the token and component source first). A new pattern is built on the
  Workbench as a local frame labelled "Proposed — not in code yet" and stays out of `Components`.
- **Figma-led:** `Foundations` + `Components` **are** the system. Screens use only instances from
  `Components`; no detaching, no look-alike local frames. A new pattern goes Workbench → accepted →
  promoted into `Components` (with variants and a doc header) → then used in screens. Changing an
  existing component that accepted screens use needs the designer's go, and its old form goes to the
  Icebox first.

## Moving and replacing — never delete
- **Replace a screen:** move the old frame to the Icebox page of its topic (suffix ` (oud)`), then build
  the new one. Check the page stays within the 60,000 px budget (`layout.md`); split by topic if not.
- **Change a component's structure:** first copy the old one to the Icebox as `<name> (oud)` and point the
  iceboxed screens at it, so they keep looking the way they did.
- **Drafts** that get rebuilt go to the Icebox too.
- Copy and label fixes inside a live screen are edits, not replacements.
- **Prototype links don't survive a page move** — list every reaction pointing at the frames involved
  *before* moving; rewire from that list afterwards. Sibling states share the same links on shared
  elements (nav, tabs, filters).
- **Cloning copies flow starting points.** At the end of a session that cloned frames, set
  `flowStartingPoints` explicitly per page (assign the whole list; don't prune).

## Comments
The Figma connector can't read comments; the REST API can (every plan). Run `figma-comments.py` (next to
this file) with a file key or URL — read-only: open threads with replies, grouped by page › section ›
frame. `--all` adds resolved threads, `--json` gives the raw data.
It needs the designer's own Figma personal access token (scopes: comments read, file content read) in
`~/.config/figma/token` or `$FIGMA_TOKEN`. No token: say so once and skip comments.
- Read them at the start of a task on that area, and before moving a frame to the Icebox — a frame's
  open comments go with it, so carry each one into the new frame's notes card or the brief.
- **Posting, replying or resolving leaves the workspace** — it needs the designer's go.

## Working method
- **One page switch per script.** Never run parallel writes against the same nodes.
- **Return IDs from every write** and record them in the ledger `<product>/.figma/ledger.json`
  (`{ "<name>": "<id>" }` per section, template and frame). Next session starts from the ledger, not a search.
- Make scripts **idempotent**: a section helper removes and recreates its own named section, so re-runs
  are safe. `section-tools.js` has the helpers.
- Screenshot after each meaningful write; fix before moving on.

## Layout check (every time something is "done")
Run **`layout-check.js`** as a use_figma script — read-only, all pages. Set its page lists to the
product's page names. It reports:
- **errors** (must be zero): frames overlapping, anything loose on the canvas, anything sticking out of
  its section, sections overlapping, nested sections, a page over the 60,000 px budget
- **warnings** (fix or explain): siblings closer than 40 px, under 40 px from the section edge, section
  not at x = 0, missing `Header`, missing notes card, default names
Fix by moving (never resizing frames), resize the section to fit, and re-run until errors are zero.

## Audit (before calling anything done)
Run a script over the touched sections that reports:
- fills, strokes and text colours not bound to a variable
- padding, gap, radius **and stroke weight** not bound to a scale variable (raw numbers allowed only for
  icon px and 1 px strokes)
- default layer names (`Frame`, `Rectangle`, `Group`, `Text` + number)
- **spacer elements** — empty, paintless frames or rectangles in an auto-layout parent, or anything named
  `ruimte`, `spacer`, `vul`. Must be zero: replace with gaps, grouping and `space-between`
- strokes on things that the product's system says carry no outline
- text nodes with missing fonts or unstyled text
- **Figma-led:** detached instances and local frames that duplicate a component
Guard for `figma.mixed` and nodes without the property (see gotchas).
This is the technical audit. The design-quality audit is the `ui-craft` skill, and the text has the copy
check of `ui-copy` (`copy-check.js`, which also finds leftover placeholder text); all must be clean (spec §9).

## Parallel agents
For several independent screens or components, and only when the designer works at the **Heavy** level,
see **`parallel-agents.md`**.
