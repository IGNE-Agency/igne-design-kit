# Behaviour defaults

Starting values for a product that has no `BEHAVIOUR.md` yet, and a check on one that has. Once a product
has chosen its own values, those are the rule (spec: behaviour). Everything here becomes a token before
it is used on an implementation card.

## Should it move at all

| How often the user sees it | Motion |
|---|---|
| Keyboard-driven, or dozens of times a day | None, or the bare minimum |
| Now and then (a dialog, a toast, a menu) | Standard |
| Rarely (first run, a completed task) | May carry some character |

Motion is never the only feedback: a colour, icon or label changes too.

## Duration

| What | Arrives | Leaves |
|---|---|---|
| Colour or ground answering hover, focus, press | 100–150 ms | same |
| Tooltip | 150 ms | 100 ms |
| Menu, dropdown, popover | 150–250 ms | 150 ms |
| Something making room in the layout | 200–300 ms | 150–200 ms |
| Dialog, drawer, sheet, panel | 350–450 ms | faster than it arrived |

- **Leaving is faster than arriving**, about two thirds.
- Ordinary UI stays under 300 ms. Only whole surfaces take longer.
- A menu opened constantly may skip its opening and keep its closing.

## Easing

- **Arriving, leaving, changing state:** ease-out, with a stronger curve than the built-in one. A good
  default: `cubic-bezier(0.2, 0, 0, 1)`.
- **Moving while staying on screen:** ease-in-out.
- **Colour:** plain ease. **Loops:** linear.
- **Never ease-in** for UI: it starts slow, which reads as lag.
- **Springs** for things with weight: sheets, a thumb, something dragged and released, a shape changing.
  Not for colour or opacity. No bounce by default; a product may choose a little for its own character.

## Scale and distance

- Things appear from 96–98% of their size, never from 0.
- A popover or tooltip grows **from the control that opened it**. A dialog grows from the centre.
- Travel is short: about 4 px for a text swap, 8–12 px for content replacing content, more only for a
  sheet or drawer.
- Press feedback is small and quick. Disabled things do not react.
- Staggered entrances only for rare moments; 30–80 ms between items.

## Tooltips and overlays

- The first tooltip waits (about 300 ms of rest); moving to a neighbour opens the next at once.
- An overlay closes on Escape, takes focus, and gives focus back to what opened it.

## Reduced motion

The change still happens. Travel, scale and blur are removed; a short fade remains. Spinners and press
feedback stay. Nothing loops or plays by itself.

## Checking a motion

Play it at a tenth of the speed. Anything that looks wrong slowed down is felt at full speed.
Anything that runs longer than five seconds by itself needs a way to pause it.
