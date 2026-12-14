---
name: figma-prototype
description: How to build a clickable prototype in Figma that feels like the real product — states that switch in place so the scroll position holds, nothing that jumps on hover or on a state change, smart animate where something really moves, live logic with variables and conditions, sticky and fixed bars, and a complete unsaved-changes flow with a leave dialog. Use when wiring or repairing a Figma prototype for a user test, a demo or a walkthrough, and whenever the designer says a prototype jumps, resets the scroll, blinks, pops or lets you click into a state that does not exist.
---

# Figma prototype

A prototype is judged by how it feels to click through. A viewer forgives a missing screen; they do not
forgive a page that throws them back to the top on every click. This skill holds the method for a
prototype that behaves like the product. `recipes.md` (next to this file) holds the exact action
formats for the plugin API and the traps.

Load `figma-build` first: its rules on moving, cloning and flow starting points apply here too.

## Before wiring

1. **Ask what the prototype is for** and who plays it: a user test, a stakeholder walkthrough, a hand-off.
   That decides which paths must work and which may stay dead.
2. **Wire a copy, not the accepted screens.** The prototype gets its own page, a copy of the accepted
   work. Feedback on the prototype is worked on that page.
3. **Read the product's `BEHAVIOUR.md`.** Durations and easings come from there, not from Figma's
   defaults.
4. **List the screens that have states**: tabs, filters, open and closed rows, search, a carousel, a
   form with errors. Each of these gets the treatment of *One frame per screen* below. Decide this
   before the first link, not after the designer reports the first jump.

## Transitions

| Link | Transition | Scroll |
|---|---|---|
| To another page of the product | Instant | Resets to the top |
| To another state of the same page | Instant | Kept |
| Something appears or makes room (menu, tooltip, panel, a row opening) | Smart animate, on the product's motion scale | Kept |
| Hover | Instant, or the component's own short smart animate | Kept |

No cross-fades (dissolve) between screens: the product does not fade from page to page, so the
prototype does not either. A dissolve is fine inside one small part, such as a banner changing its text.

## One frame per screen

**Navigating to another frame resets the scroll position**, whatever *Preserve scroll position* says.
A hover that navigates does the same on every pointer move. So the states of one screen never live in
separate frames that link to each other. There are two ways to change state without navigating:

| | Variable-bound states | Interactive component |
|---|---|---|
| How | Each state is a layer in the one frame; its visibility is bound to a boolean variable; a click sets variables | The part is a component with a variant per state; a click changes the variant |
| Animates | No. A variable change is always instant | Yes, with smart animate |
| Reached from outside | Yes: any click anywhere can set the variables | No: only a click inside the instance changes it |
| Use for | Tabs, search states, filters, "which question is shown", anything another screen must be able to open in a given state | A carousel, an option that opens a nested block, an accordion row, a bar that slides, hover |

### Variable-bound states
- The first frame of the screen is the one frame the prototype stays on. Wrap its own content in
  `State · <name>`, copy every other state in beside it as `State · <name>`, and bind each wrapper's
  visibility to **one boolean per state** in a variable collection `Prototype` (hidden from publishing).
  Figma has no "not", so "everything except the results" needs its own boolean.
- A click on a state control sets **all** booleans of that group, and does not navigate.
- A link from another frame sets the booleans and then navigates to the one frame. **Every link into a
  screen with states sets it to its resting state**, or the screen opens on whatever the viewer left
  behind (the wrong tab, an old search).
- Swap whole groups, not single rows. A list where "nothing open" looks different from "one open" (the
  others dim) needs three whole lists, not a row swapped inside one list.
- Overlays that belong to a sticky bar (a filter panel, suggestions) sit inside that bar's group, so
  they follow it when the page is scrolled.
- The old state frames stay on the page as the record, without incoming links, or go to the Icebox.

### Interactive components
- Prototype helpers are **local components on the prototype page**, named `Prototype · <what>`, in a
  section of their own outside every flow. They are not design-system components and stay out of
  `Components`.
- Hover belongs **on the design-system component**: each resting variant gets *While hovering → Change
  to* its hover twin. Every instance on every page inherits it; nothing is wired per screen.
- A component keeps its variant when the viewer leaves the screen and comes back, and no click outside
  it can change it. When an outside click must move it, see *A component that watches a variable* in
  `recipes.md`.
- When a list must both filter (variables) and animate (component), the click sets the variables and
  then changes the variant, in that order.

## Nothing jumps

A state change may change what is asked for. Everything else stays where it is. Measure, do not judge by eye.

- **Same height for the states of a page.** Give every state the height of the tallest one as a minimum
  height, so a tab switch or a filter does not throw the viewer up the page. Leave out the one state that
  is far longer than the rest (a fully expanded list); it keeps its own height.
- **Hover changes colour, never size or position.** Check every hover variant against its resting twin:
  same outer size (a border that exists at rest exists on hover, in the ground colour if need be), same
  gaps, same alignment. A card stretched by its row shows a wrong alignment that the component page hides.
- **Open and closed keep the same head.** A row that opens keeps the height and padding of its closed
  head, so the title and chevron do not shift.
- **Selected and unselected keep the same size.** Fixed widths for text that would otherwise re-wrap
  when an item becomes active.
- **A fixed bar never changes height.** A bottom bar that can show a banner is as tall as its tallest
  state in every variant; the room is simply empty when the banner is hidden.
- **Layers a variant needs are bound in every variant.** An icon bound to its property only in the
  resting variant vanishes on hover.
- **Shader and animated fills blink on a variant change**: Figma rebuilds them. Make the change instant,
  or replace the fill by a rendered still on the prototype page.

To measure: switch every instance on the screen to the other variant, compare position and size of
each layer with the resting values, and switch back.

## Smart animate

- **A variable never animates.** If it must move, it is a variant change.
- Smart animate matches layers by name and place in the tree. What should grow or slide in must
  **already exist** in the starting variant: a nested block at height 0.01 and opacity 0, a banner lying
  under the bar it comes out of, a side panel parked just outside the frame.
- Entering is ease out, leaving is ease in and shorter, unless `BEHAVIOUR.md` says otherwise.
- Motion that carries meaning is written in the notes card too, not only shown.

## Sticky and fixed

The plugin API cannot set *Position: Sticky* or *Fixed*. Prepare the layer and hand the designer one
manual step (select one layer → *Select matching layers* → Prototype → Position).

- The layer must be a **direct child** of the scrolling frame.
- A sticky layer that comes first in an auto-layout frame draws under what follows: set the frame to
  stack first-on-top (`itemReverseZIndex`).
- A fixed bottom bar: lift it out of the content, pin it to the bottom edge, and give the content the
  bar's height as bottom padding so the last item scrolls clear.
- Parts that belong together at the edge (a save banner and the footer navigation) are **one
  component**, so one layer is fixed.
- **A sticky header over states:** when the part that must stick sits inside the state wrappers, put a
  copy of it over the original as an absolutely placed direct child of the frame, with the page ground as
  fill. One layer then serves every state. Tooltips and menus that open over that area need a copy above it.
- Figma has no trigger for scroll position or "is stuck". A bar that changes when it sticks cannot be
  built; say so and park it.

## Live logic

Variables, conditions and expressions make filters, selections and counters work for real. Keep it small.

- **Only what is drawn.** Wire the paths the designs show. A control whose result has no design gets
  no click. A system where every filter works but half the results were never designed shows states
  nobody made; the designer's words for that were "we've made too much possible".
- The actions of one click run in order, each seeing what the earlier ones set.
- Conditions cannot be nested. Carry a decision in a helper variable, or use several flat conditions.
- A text or number on screen (a count, a name in a tooltip) can be bound to a variable. So can a
  variant property (a text variable holding the variant's name), which lets a variable change the look
  of an instance: a mark that reacts while a toast shows.
- **What appears must be able to go.** A toast or banner shown by a variable gets a working close, and
  everything that reacted to it (the variant above) is set back by the same click.
- Options that stay keep their order when others are cut; do not re-sort a list the viewer just used.

## Unsaved changes, in full

When the product asks the user to save, the prototype shows the whole loop, on every screen of that
kind. The exact actions are in `recipes.md`.

1. **One variable** holds "there are unsaved changes".
2. **Every input** on those screens sets it: each option, each field.
3. **The banner slides in** from the bar it belongs to. The bar is a component that watches the
   variable, because the click that sets it is outside the bar.
4. **Save** clears the variable, shows the saved state for a moment, then the banner leaves. If the
   product shows a "saved at" stamp, the bar shows it afterwards.
5. **Every exit is guarded**: side navigation, previous and next, the breadcrumb, the top navigation.
   With unsaved changes a click stores where it was going and opens the leave dialog; without, it does
   what it did.
6. **The dialog** has the product's actions, each of which clears the variable and goes to the stored
   destination. It dims the page; it does not black it out.

Say what the prototype cannot do: it cannot take an answer back when the viewer discards the change.

## Do not let the viewer break the sequence

- Remove triggers that lead to a state that was never designed, or that silently reset a state
  (a "collapse" inside search results that clears the search).
- A dead control is better than one that opens the wrong thing.
- First and last items of a carousel show the disabled look on *Previous* and *Next*, from the
  component's own disabled variant, without a click.
- A flow cannot start inside a state. Start it on the frame; the resting state is the entry.

## Checking

You cannot play the prototype. Say so in every report, and check what can be read:

- **Links:** every reaction on the page, hidden layers included
  (`figma.skipInvisibleInstanceChildren = false`): none leaves the page, none goes to a state frame
  that was folded into another, every link into a screen with states resets it.
- **Bindings:** every `State · …` wrapper still has its visibility bound (see the trap in `recipes.md`).
- **Each state:** set the variables to show it, take a screenshot, set them back. Never toggle the
  layer's visibility by hand.
- **At rest:** variables and variants are back at their starting values when you finish.
- **Hand the designer a short play list**: the three to five things only the player can show (does the
  banner slide, does the bar stay put, does the dialog dim the page).

When the designer reports something from the player, find the cause before changing anything, and
say what it was.

## Record

Each change goes in the decision log with what the prototype now does, what it cannot do, and what
was not played. Limits the designer accepted are written down once, so they are not rediscovered.
