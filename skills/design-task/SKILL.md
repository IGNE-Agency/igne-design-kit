---
name: design-task
description: The standard process for any design task — a ticket, a new screen or flow, a redesign. Use at the start of design work, before opening Figma. Walks the five stages (understand, explore, prototype, first iteration, accepted) with the brief and notes-card templates, and does each stage or leaves it to the designer according to their profile.
---

# Design task

Carries out spec §4. Five stages, each with an output and a gate. **Every gate is the designer's
decision**; never pass one yourself. Small fixes (copy, a spacing tweak) start at stage 4.

## Who does what

Read the designer's profile (`~/.igne-design/profile.md`) and their preference log
(`~/.igne-design/preferences.md`) first. The profile's *Who does what* table says, per stage, whether the
agent or the designer does the work. A single task may override it ("build this one yourself").

- **A stage that is yours:** do it as written below.
- **A stage that is the designer's:** do not do it for them. Prepare what helps (the facts, the brief, the
  list of states to cover), then wait for their result.
- **Frames the designer built** (Mixed): you audit them in *Verify*, report, and fix only what they ask.
- **Light:** act only on what is asked; the steps below are then a checklist to offer, not a plan to run.

Ask as often as the profile says, one question at a time, multiple choice, with a recommendation.

## Stage 1 · Understand

Read, in this order, before forming an opinion:
1. The ticket and linked tickets, from **the product's tracker** (named in the product's `AGENTS.md`),
   through its connector. No tracker: the designer's request is the ticket.
2. The product's `AGENTS.md` — **line 1: code-led or Figma-led?** (spec §3) — then `DESIGN-DECISIONS.md`
   and earlier briefs on the topic in `docs/specs/`.
3. **The source of truth** for the area:
   - *Code-led:* the real code (`<product>/reference/…`): components, feature folder, message files, API
     types. Note what the API can and can't store. Then the Figma frames, as a mirror to check against.
   - *Figma-led:* `Components` and the accepted frames on `Screens`, plus the client's input documents
     in `docs/`. Note what a future build would need (data, integrations, rules).
4. **Open Figma comments** on the file (`figma-build/figma-comments.py`): reviewer feedback on the area
   that isn't in the ticket yet.
5. **The design rules** for what you are about to touch, where the product has them (`Design rules:` in its
   `AGENTS.md`): the rule pages for the area, and the own rules of each component you will use.
6. `domain/` for the concepts involved; where `domain/shared/` exists, that shared glossary first, and its
   terms are leading. Gap → `domain-bank` skill, scoped to the gap.
7. How much is realistic: rows, exceptions, edge cases (spec §6, *design for real volume*).

**Output:** a brief, `<product>/docs/specs/YYYY-MM-DD-<topic>-design.md`, from `brief-template.md` (next to
this file), and a short note to the designer: *what I understand · what has no input yet*. The brief
lists, per screen, what it contains and the input each part comes from.

**Never assume** (spec §6, *Asking and parking*). For every gap, ask the designer one question at a time:
multiple choice, a recommendation, and always *don't know yet*. An answer goes into the brief as an
input. *Don't know yet*, or anything the designer calls unclear, is **parked**: a row in the
open-questions table in `DESIGN-DECISIONS.md`, left out of the design. Then carry on with the rest. No
input at all for the task: ask for one before anything else.
**Gate:** nothing blocks the direction.

## Stage 2 · Explore

Propose **2–3 directions** with trade-offs and a recommendation. Be concrete (layout, entry point, what
the user sees first), not abstract. Compare them side by side, with rough layouts when that helps.
If the designer says "just work it out", take the recommendation and continue. Directions differ in
form, never in what the screens contain: every direction carries the same content from the brief. The
recommendation is the simplest direction that meets the goal.

**Output:** the directions, the chosen one recorded in the brief.
**Gate:** the designer picks a direction.

## Stage 3 · Prototype — only when behaviour is the question

Skip this stage for a static screen. Use it for a flow, an interaction, or motion.

- One self-contained HTML file per prototype in `<product>/prototypes/<topic>/NN-<name>.html`, with real
  data and copy, the variants side by side or behind a switch.
- For a component's behaviour, follow spec §7: every state, 3–5 variants, slow-motion and reduced-motion
  switches, timings printed. Code-led: read what the code already does first.
- A prototype is evidence for a decision, not a deliverable. It stays in the folder as the record.

**Output:** the prototype and the variants to choose from.
**Gate:** the designer picks a variant.

## Stage 4 · First iteration

Load `figma-build`, `ui-craft` and `ui-copy`.

**Build** (when the stage is yours). Templates first (shell, flow layout, any new pattern), then screens,
on the **Workbench**. Several variants side by side when a direction is still open. Real content at real
lengths. Follow the designer's preferences and try the candidates that fit, as their log says. Text goes
in by `ui-copy`: the voice comes from the product, and the brief gives the facts of a frame, not its wording.
Build only what the brief has an input for. Something missing while building: stop on that part, ask, and
park it if there is no answer; the frame leaves it out.

**Simple on purpose** (spec §6). Build what was asked and no more. An idea of your own (a sort order, a
filter, an extra tab, a help section, a shortcut) is an extra: do not build it and do not ask about it
now. Keep it for *Left out on purpose* in the summary. An input that can be read two ways is read the
smaller way.

**Verify** (always, whoever built). Screenshot **every** frame touched → fix or report → re-screenshot.
- nothing clips, overlaps or truncates by accident; copy fits at real lengths
- numbers, names, codes and dates agree across **all** frames
- *code-led:* existing UI still matches the code 1:1; new patterns are labelled "Proposed — not in code yet"
- *Figma-led:* everything is built from `Components` instances; nothing detached
- **nothing is made up:** every screen, field, option and action on the frame traces to an input in the
  brief; parked parts are absent, not sketched in
- **nothing extra:** for every control, section and option on the frame, name who asked for it. Nobody:
  take it out
- real-volume states exist (empty, one, many, error) where they matter
- **`ui-craft` floor pass** on your own frames; a full **`ui-craft` audit** on frames the designer built
- the **`ui-copy` copy pass** on every frame with new or changed text: fix your own, report the designer's
- every frame is in the right row and column (`figma-build/layout.md`); **`layout-check.js`** has zero errors

**Annotate.** A notes card under each frame, from `notes-card-template.md`. What is parked for the frame is listed by its Q
number. A new component with behaviour gets an
**implementation card** (spec §7).

**Summarise.** A designer's report in the form the profile asks for: what's done (frame · what · status),
what to check, one or two next steps, **left out on purpose** (one line, at most three extras you did not add), and **the open questions as a
table** (required, every time).

**Gate:** the designer accepts, or sends it back with feedback. Feedback means another round of this
stage, not a new direction, unless they say the direction was wrong.

## Stage 5 · Accepted

When the designer accepts work → `wrap-up`. It promotes the frames to `Screens`, ices the rest, logs the
decisions and commits. "Done" is defined in spec §9.
