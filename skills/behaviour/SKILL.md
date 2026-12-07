---
name: behaviour
description: Define how a component behaves — states, motion, timing, keyboard, reduced motion — and write it down for whoever builds it. Use when a new or changed component has behaviour a static frame cannot show, when a product feels flat or inconsistent in how things respond, or when the designer asks for motion, transitions, interaction states or an implementation card. Prototypes variants in HTML, lets the designer pick, then writes the implementation card and the product's BEHAVIOUR.md.
---

# Behaviour

Carries out spec §7. The aim is one consistent language for how a product responds, written so that the
person or agent who builds it does not have to guess.

Who does what follows the profile: at Heavy and Mixed the agent prototypes and writes the card; at Light
it does so when asked. The choice between variants is always the designer's (the gate of stage 3).

## Before the first component of a product

1. **Read what exists.** *Code-led:* find the durations, easings and transitions the code already uses,
   which are tokens and which are written out in components. Never propose over existing behaviour unseen.
2. **Create `<product>/BEHAVIOUR.md`** from `behaviour-template.md`. Fill *What the product has today*, and
   propose a first scale. No scale in the product yet → start from `ui-craft/behaviour-defaults.md`.
3. The scale's values are **tokens** (spec §8: `duration`, `cubicBezier`, `transition`). A product older
   than this workflow may have a `MOTION.md`: rename it to `BEHAVIOUR.md` and carry on in it.

## Per component

### 1. List the states and events
Every state the component can be in, and what moves it from one to the next: pointer, keyboard, time, data
arriving, an error. Include the ones a frame forgets: focus, pressed, loading, disabled, empty, failed.
Check `BEHAVIOUR.md` › *Patterns*: most of the answer may already be decided.

### 2. Prototype
`<product>/prototypes/behaviour/NN-<component>.html` — one self-contained file, no build step:

- the component drawn with the product's real tokens, type and copy, at real size;
- **every state reachable** by actually using it (hover, click, tab, type), not by buttons that jump to a state;
- **3–5 variants** side by side or switchable, each a real alternative, named A, B, C…, with one line on
  what makes it different;
- a **slow-motion** switch and a **reduced-motion** switch;
- the **timings printed** under the stage for the active variant: what moves, from → to, duration, easing;
- every duration and easing taken from the scale. A variant that needs a value outside the scale says so.

Small components that need no real choice can share one page: one proposal each, a tab per component,
for the designer to accept as proposed or change.

### 3. The designer picks
Show the prototype; give a recommendation and the reason in a line. They pick, mix ("B, but with A's
exit") or send it back. Apply their feedback and show again; do not defend the earlier variant.

### 4. Write the implementation card
Under the component on `Components`, named `Implementation · <Component>` (translated like the page
names). It is an **annotation**: visibly secondary to the design, small type, no fill, built with the
product's own variables, real text in named layers so an agent can read it as well as a person.

Blocks, in this order:

| Block | Holds |
|---|---|
| **Head** | "Implementation", the component name, and whether it is in the app yet |
| **States** | The state machine as a line: state → trigger → state. A moving state is marked. A second path is a second line |
| **Timeline** | Only when more than one thing moves: one track per moving part on a shared time axis |
| **Values** | Rows of three: what · from → to · duration and curve **by token name** |
| **Lists** | Two or three short ones: keyboard and focus · accessibility, including reduced motion · open questions |

Rules:
- **No provenance.** Not who decided, when, which variant letter, or which prototype. That is in the repo.
- **Only what the library does not do.** A component from a library keeps the library's inner behaviour;
  the card covers the trigger, how it opens and closes, and the look.
- **Both ends exist in Figma.** A motion between two drawings needs both as variants.
- The component's **description** in Figma carries a one-line version, so it shows in Dev Mode.
- No second, prose version of the card anywhere.

### 5. Log it
In `BEHAVIOUR.md`: a row in *Decisions* (component, what was chosen, the prototype file, the card's
name). Provenance belongs here.

### 6. Compare and re-tune
Look at the earlier decisions:
- **A value repeats** → name the pattern under *Patterns*; later components follow it without a new
  prototype.
- **This choice makes an earlier one inconsistent** → propose re-tuning the earlier component, with the
  reason. If accepted, update its card and log the change.
- **A new value was needed** → either it becomes a token in the scale, or the component is brought back
  onto the scale. Never leave a loose number on a card.

## Done
The card exists and matches the chosen variant · every value on it is a token · `BEHAVIOUR.md` has the
decision · the scale and patterns are current · reduced motion and keyboard are stated · the designer
has a short summary with what is open.
