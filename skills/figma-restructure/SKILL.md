---
name: figma-restructure
description: Bring an existing Figma file into the standard page structure (Read me, Foundations, Components, Workbench, Screens, Icebox) without losing or breaking anything. Use when figma-build's structure check reports that a file does not conform, when a designer asks to tidy up or restructure a file, or when an older file joins the workflow. Surveys read-only, proposes a mapping, waits for the designer's go, then moves in safe steps.
---

# Figma restructure

Carries out spec §9 (conformance), towards the structure in spec §5. Load `figma-build` first: its
`gotchas.md` and `layout.md` apply to every move here.

**This skill always needs the designer's go**, at every level, before anything changes (step 4). A file
is shared ground: other people have links, comments and habits in it.

**It changes where things are, never what they are.** No deleting, no detaching, no edits to designs,
variables, styles or components. Something that cannot be placed stays where it is and is listed.

## Two depths

| | **Light touch** (default) | **Full sort** |
|---|---|---|
| What | Add the missing standard pages. Rename each existing page to `Legacy · <name>`. Wrap loose frames in sections where they stand. Put pages in order | Also sort the content: accepted screens to `Screens`, work in progress to `Workbench`, old versions to `Icebox`, main components to `Components` |
| Moves between pages | None | Yes |
| Risk | Almost none: links, prototypes and comments keep working because nothing leaves its page | Prototype links across pages must be rewired; people must relearn where things are |
| When | Always possible; right for a file others use daily, or when in doubt | A file the designer owns, a quiet moment, or one feature at a time later |

Light touch already makes a file conform. Full sort can follow gradually, a feature at a time, whenever
that feature is next worked on. Recommend Light touch unless the designer wants more.

## 1. Ask who uses the file

One question, before reading anything: *who works in or looks at this file?* Only me · My team · Clients
or developers too. If others use it:
- the designer picks a moment when nobody is in the file, and tells them beforehand;
- anything a client or developer has a link to (a prototype, a handoff page) is named now, so step 3
  treats it with care.

## 2. Survey — read-only

One script per page (`figma-build`: one page switch per script). Collect, without changing anything:

- **Pages:** name, order, kind (canvas, document, divider), size against the 60,000 px budget.
- **Per page:** sections; loose nodes outside a section; main components and where they sit; how many
  frames; overlaps.
- **Prototypes:** every flow starting point, and every reaction whose destination is on *another* page.
- **Comments:** open threads per frame, if a Figma token is available (`figma-build`); otherwise say they
  were not read.
- **Blockers:** frames with fonts that cannot be loaded (they cannot be moved; see `gotchas.md`), hidden
  leftovers, a free file's three-page limit.
- **What already conforms.** Leave it alone and say so.

Then read each page's screenshot. A name like "Final v3" is a hint, not a fact.

## 3. Propose a mapping

For every existing page and every loose group of frames: what it is, where it goes, what happens to it.
The agent cannot know which screens are the accepted ones; guess from names, dates and prototype links,
mark each guess, and ask the designer about the ones that matter.

| Existing | Looks like | Goes to | What happens | Care |
|---|---|---|---|---|
| Page `Design v2` | Current screens, 3 flows | `Legacy · Design v2` | Renamed; 14 loose frames wrapped in 3 sections | Prototype "Onboarding" starts here |
| Page `Old` | Superseded versions | `Icebox · Old` | Renamed | — |
| Page `Components` | Component sets, loose | `Components` | Kept; sets wrapped in sections per group | — |

Also list: pages to be added (and dividers), the final page order, anything that stays as a deliberate
exception, and what could not be read. Rules for the mapping:

- **When unsure, `Legacy · <name>`.** It is always correct and loses nothing.
- **Never guess "superseded".** Only the designer sends something to the Icebox.
- **Page names** follow the product's own translation if its `AGENTS.md` has one; ask once which
  language the page names should be in if this is the product's first structure.
- **Free file (three pages):** `Read me`, `Workbench`, `Icebox`. Existing pages become sections on
  `Workbench` (accepted work prefixed as the spec says) or on `Icebox`; this needs moves between pages, so
  say that Light touch is not possible on a free file with more than three pages.
- **Code-led:** structure only. Variables, styles and components are not touched even if they differ
  from the code; report the difference.

## 4. Get the go

Show the mapping and the chosen depth. State plainly what will change for other people ("page *Design
v2* will be called *Legacy · Design v2*; nothing moves"). Wait for an explicit yes. A yes covers this
mapping only.

## 5. Make it undoable

Before the first change:
1. Save a named version of the file: *"Before restructure — <date>"* (version history). This is the way
   back: the designer can restore it from *File → Show version history*.
2. Write the survey and the mapping to `<product>/.figma/restructure-<date>.json`: every page and
   top-level node with its ID, every flow starting point, every cross-page reaction (source node, trigger,
   destination).

## 6. Apply, in this order

Screenshot after each step; stop and report if something looks different from before.

1. **Add** the missing standard pages and dividers. Nothing existing is touched yet.
2. **Rename** pages per the mapping.
3. **Wrap loose frames** in sections, where they stand: create the section around them, sized to fit with
   the clearance from `layout.md`, without moving the frames. Sections that would overlap are stacked in
   one column first, moving whole groups, never single frames out of their group.
4. **Order** the pages.
5. *Full sort only* — **move** content, one destination page at a time:
   - list the reactions pointing at the frames being moved (step 5's file has them), move, then rewire
     from that list;
   - main components move to `Components` whole, with their sets; check a few instances afterwards;
   - set the flow starting points explicitly on every page touched;
   - a frame's open comments travel with it; check a few.
6. **Read me:** create or update the `Read me` page in the product's language: what the file is, what is
   on which page, how to view a prototype, how to comment. Mention that older pages are under `Legacy`.

## 7. Check

- `layout-check.js` on all pages: zero errors. `Legacy · …` pages are checked too, since their frames
  now sit in sections.
- Every prototype named in step 1 plays from its starting point to its end.
- Three links that existed before (ask the designer for some, or use frame links from the tracker) still
  open the right frame.
- Screenshots of each page next to the survey's screenshots: same designs, new places.
- Anything that could not be done is listed with the reason.

## 8. Record and tell

- The product's `AGENTS.md`: the page names as they now are, extra pages with their kind, deliberate
  exceptions.
- `.figma/ledger.json`: new and moved IDs. `DESIGN-DECISIONS.md`: one § for the restructure, with the date
  and the depth chosen.
- The designer gets a short "what moved where" they can forward to the people who use the file: old
  name → new name, what did not change, where to find the Read me. Sending it is theirs to do.
