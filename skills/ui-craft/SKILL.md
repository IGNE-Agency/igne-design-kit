---
name: ui-craft
description: What makes a UI design good, and what AI-made UI gets wrong. Use while designing any screen or component (before building frames, and again before showing them), and to audit an existing design on request or before work is called done. Holds the measurable craft floor, the list of AI habits to avoid, default motion values, and the audit procedure.
---

# UI craft

Two uses, same rules:

- **Designing** — read `floor.md` and `tells.md` before building, and check your own frames against them
  before showing anything.
- **Auditing** — run the procedure below on frames that exist. Report; do not fix unless asked.

## What wins

1. **The designer's brief and feedback.** If they ask for something this skill calls a habit, they get it.
2. **The product's own system**: its `AGENTS.md`, components, tokens and `BEHAVIOUR.md`. A product that has
   decided on borderless cards or a bouncy spring is right for that product.
3. **The designer's preference log**: what they have shown they prefer.
4. **These defaults**, wherever the three above are silent.

A rule here never overrides a decision already made for the product or a preference of the designer. When a rule and the product disagree,
follow the product and do not report it as a finding.

## Files

| File | Holds | Kind |
|---|---|---|
| `floor.md` | Rules with a number or a yes/no answer: type, colour, spacing, states, copy, robustness | **Measured.** A miss is a finding |
| `tells.md` | Habits that make a design read as generated, and how AI features in a product should look | **Judged.** A hit is a question to raise, with the reason |
| `behaviour-defaults.md` | Starting values for durations, easing, scale and distance | **Defaults**, used only until the product has its own |

## Designing

1. Read the product's visual language first. Most "generic" results come from skipping this, not from
   breaking a rule.
2. Decide the hierarchy before the styling: the one primary thing on the frame, the two or three secondary
   things, and what stays quiet.
3. Build with real content at real lengths (spec: design principles). Then try the worst case from
   `floor.md` › Robustness.
4. Before showing: walk `floor.md` top to bottom against the frame, then read `tells.md` and ask of each
   hit "did the brief or the product ask for this, or did I reach for it?" Remove what you reached for.
5. Look at the screenshot at the size it will be used, not zoomed in.

## Auditing

**Measured, not preferred.** A finding needs evidence: the layer, the value found, the value required.
Never report a contrast ratio, size or gap you did not measure. What you could not check is listed as
*not verified*, not passed.

1. **Scope.** Which frames, which states, which themes. Read the product's system so its decisions are
   not reported as mistakes.
2. **Floor pass.** Check every applicable rule in `floor.md`. Measure contrast on the fill actually behind
   the text, in every theme and state.
3. **States pass.** For each interactive component: which of the required states exist as variants, which
   are missing.
4. **Worst-case pass.** Longest realistic text, shortest, empty, very large numbers, many rows. Report what
   clips, wraps badly or overlaps.
5. **Tells pass.** List hits from `tells.md`, each with why it weakens this design. Skip any the brief or
   the product asked for. The text gets its own pass: `ui-copy` §4, on the string list rather than the
   screenshot.
6. **Walk it as a person.** Pick two that fit the product: someone using it for the first time; someone
   who uses it fifty times a day; someone on a keyboard or screen reader; someone in a hurry on a phone.
   Note where each would stall.

**Report**

| Severity | Means |
|---|---|
| **Blocking** | Someone cannot do the task, or is misled: unreadable text, a missing error or empty state, a control that cannot be reached, a wrong fact |
| **Should fix** | It works but costs effort or trust: unclear hierarchy, missing hover or focus state, inconsistent terms, cramped targets |
| **Polish** | Small and visual: an optical nudge, a tracking value, a radius that is not concentric |

Each finding: frame and layer · what is there · what it should be · why it matters to the user. Most
severe first, at most the ten that matter; say how many more there are. Start with what works and should
be kept. End with *not verified*.

## The designer's own preferences

Read the preference log (`~/.igne-design/preferences.md`) before designing and before auditing.
It ranks above this skill's defaults and below the product's system. Its header says how preferences
are noticed, tried and kept: silently, from the designer's feedback. Do not ask the designer whether to
save a preference, and never invent a reason for one.

## Sources

Written for IGNE, in our own words and for Figma. Informed by Impeccable by Paul Bakaus (Apache 2.0),
the interface skills by Jakub Krehel (MIT) and the UI skills by Emil Kowalski (MIT). Their versions are
written for code and go deeper there.
