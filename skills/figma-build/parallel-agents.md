# Fanning out to parallel agents

Only when the designer works at the **Heavy** level (the agent builds in Figma). Works well for
**independent** screens or components. Not for one flow where frames share state.

## Setup (main agent)
1. Templates, variables, styles and the shared prelude exist and are final. Agents never touch them.
2. Write `<product>/.figma/AGENT_BRIEF.md` (or a task-specific one): file key, page, the brief path,
   the prelude path, hard rules (below). Use **paths relative to the workspace**, never a temp folder or another
   machine's home.
3. Give each agent: its section name(s), x/y origin, the frames to build, and the code paths to read — and **its own
   scratch subfolder** (`scratchpad/<agent>/`); agents sharing one helper file overwrite each other (2026-10-08).
4. Agents may share one section if each owns named frames; they don't move frames — the main agent re-lays out the
   grid at the end (frames grow, notes cards then overlap until it does).

## Hard rules for each agent
- Load the Figma skills and paste the prelude verbatim at the top of every script.
- Only create/modify nodes inside **its own named sections**, at the assigned coordinates.
- Never create/modify variables, collections, styles, pages, templates, or anyone else's sections.
- Bind every colour, padding, gap and radius to variables; raw numbers only for intentional geometry.
- **Follow the code over the brief** when they disagree, and say so in the report.
- Load `ui-copy` before writing text. The brief gives the **facts** of each frame, not its wording: its
  sentences are not pasted onto the screen.
- Screenshot its own work and fix it before reporting.
- Report: IDs created, deviations from the brief, API-gaps, open questions.

## After (main agent)
Re-lay-out the sections, run the audit and the copy check across everything, fix cross-cutting
inconsistencies (numbers, names, spacing, one word per thing), update the ledger, then report to the designer as one piece of work.
