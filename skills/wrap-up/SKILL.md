---
name: wrap-up
description: The routine for accepted work and for the end of a session — promote accepted frames from Workbench to Screens, ice the rest, fix prototype starting points, run the checks, update the brief and decision log, commit, and report. Use when the designer accepts a direction, says they are done, or a chunk of work is finished.
---

# Wrap-up

Carries out stage 5 of spec §4 and the definition of done in spec §9. Run the steps that apply; say
which you skipped and why. Read the designer's profile first: at the Light level, do only the steps
they ask for and offer the rest as a list.

**Only what the designer accepted is promoted.** Finishing a session is not acceptance: unaccepted work
stays on the Workbench, and the steps below still tidy and record it.

## Figma
1. **Promote:** accepted frames move from Workbench → their section on Screens, renamed to that
   section's convention. List incoming prototype links first; rewire after (`figma-build` gotchas).
2. **Ice:** losing variants and replaced frames → the Icebox page of their topic, with ` (oud)`. Nothing
   is deleted. If that page would pass 60,000 px, split it by topic first.
3. **Notes cards** under every frame on Screens are current.
4. **Implementation cards** exist for every new component with behaviour (spec §7).
5. **Starting points:** if anything was cloned, set `flowStartingPoints` explicitly on every touched page.
6. **Checks:**
   - **layout check** (`figma-build/layout-check.js`) on all pages — zero errors; the moves in steps 1–2
     are the usual cause;
   - the technical **audit** (`figma-build`) on the touched sections — clean;
   - the **craft audit** (`ui-craft`) on what is being accepted — no blocking findings;
   - the **copy pass** (`ui-copy`) on what is being accepted, where its text is new or changed.
   Fix what they find, or report it when the frames are the designer's.
   *Figma-led:* a pattern accepted this session gets promoted into `Components` before the screens are final.
7. Update `.figma/ledger.json` with new and moved IDs.

## Folder
8. Brief: status updated, inputs, parked items and API-gaps / build notes current.
9. `DESIGN-DECISIONS.md`: a § per decision made this session (date, what, why, brief link); the
   open-questions table current: new rows for what was parked, answers and dates filled in, no row removed.
10. If a new technical trap came up, add it to `figma-build/gotchas.md` through `propose-change`. A rule
    that holds for this product only goes in its `AGENTS.md`.
11. **Rule candidates** (spec §8, design rules). Read the product's `docs/rule-candidates.md`. For each
    candidate that has held, offer it in one line, at most three, most useful first: *"This looks like a
    rule for <component>: <the rule>. Propose it?"* Yes → write the proposal (one rule as a sentence, why,
    a passing and a failing example, the frame that prompted it) and deliver it the way the spec says
    for this product. Not now → leave it. No → remove it. Skip this step when there is nothing that held.
12. **Commit** — no need to ask. One commit per coherent chunk; the message says what and why and cites
    §s ("Move Contracts v2 to Screens (§14, §15)"). **Push only when the repository has a remote** and it
    is the designer's own; never add a remote yourself.

## Report
In the form the profile asks for: what's done (frame · status), what to check, one or two next steps, and one line *Left out on purpose*: at most three extras that were not
added (spec §6). Skip the line when there were none.

**Then the callback, always** (spec §6), also when the session ends without accepted work: the open rows
of the product's open-questions table, as a table, grouped by who has to answer.

| # | Question | Screen | Options | For |
|---|---|---|---|---|

No open rows: say so in one line.
