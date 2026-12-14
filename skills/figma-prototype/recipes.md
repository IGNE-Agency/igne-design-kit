# Figma prototype — recipes and traps

Action formats as the plugin API reads and writes them, and what went wrong the first time. All of it
was learned on one large demo prototype (2026-12-14). Add to it when a new trap costs time, with the date.

## Reading and writing reactions

```js
figma.skipInvisibleInstanceChildren = false;          // or hidden states are skipped
const rs = JSON.parse(JSON.stringify(node.reactions)); // the array is frozen: copy, change, write back
await node.setReactionsAsync(rs);
```

A reaction is `{ trigger, actions: [...] }`. Triggers used here: `ON_CLICK`, `ON_HOVER` (while
hovering), `MOUSE_ENTER`, `MOUSE_LEAVE`, `{ type: 'AFTER_TIMEOUT', timeout: 0.1 }` (seconds).

### Actions

```js
// Go to a frame, change a variant, open an overlay
{ type: 'NODE', destinationId, navigation: 'NAVIGATE', transition: null }
{ type: 'NODE', destinationId: variantId, navigation: 'CHANGE_TO',
  transition: { type: 'SMART_ANIMATE', easing: { type: 'EASE_OUT' }, duration: 0.3 } }
{ type: 'NODE', destinationId: overlayFrameId, navigation: 'OVERLAY',
  transition: { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.15 } }
{ type: 'CLOSE' }                                      // close the overlay

// Set a variable
{ type: 'SET_VARIABLE', variableId,
  variableValue: { type: 'BOOLEAN', resolvedType: 'BOOLEAN', value: true } }
{ type: 'SET_VARIABLE', variableId,
  variableValue: { type: 'STRING', resolvedType: 'STRING', value: 'visible' } }

// If / else. The last block without a condition is the else. No nesting.
{ type: 'CONDITIONAL', conditionalBlocks: [
  { condition: {
      type: 'EXPRESSION', resolvedType: 'BOOLEAN',
      value: { expressionFunction: 'EQUALS', expressionArguments: [
        { type: 'VARIABLE_ALIAS', resolvedType: 'STRING', value: { type: 'VARIABLE_ALIAS', id: variableId } },
        { type: 'STRING', resolvedType: 'STRING', value: 'visible' } ] } },
    actions: [ /* then */ ] },
  { actions: [ /* else */ ] } ] }
```

### Binding visibility

```js
layer.setBoundVariable('visible', booleanVariable);
// read back: layer.boundVariables.visible → { type: 'VARIABLE_ALIAS', id }
```

Binding a variant property of an instance to a text variable:

```js
instance.setProperties({ Looks: { type: 'VARIABLE_ALIAS', id: stringVariable.id } });
```

To show a state for a screenshot, change the **variable**
(`variable.setValueForMode(modeId, true)`), then set it back.

## A component that watches a variable

A click outside a component cannot change its variant, and a variable change does not animate. To
let a bar slide in when a click elsewhere sets a variable, the bar polls the variable.

- Variants: `Hidden`, `Hidden wait`, `Visible`, `Visible wait`. The two of each pair look identical.
- `Hidden` and `Hidden wait` each carry *After delay 100 ms* → a condition:
  - variable says visible → change to `Visible` with smart animate (ease out, 300 ms);
  - else → change to the twin, instant. The swap re-arms the timer; a variant cannot time out to itself.
- `Visible` and `Visible wait` do the reverse (ease in, 200 ms).
- A button inside the bar may set the variable and change the variant itself in one click.
- A "saved" variant uses a plain *After delay 1.2 s* → change to the resting variant.
- All variants have the same outer size. The part that slides lies in a holder positioned absolutely:
  below the bar's edge and under the footer when hidden, in place when shown.

## Guarding an exit

Two variables: `unsaved` (the state) and `destination` (a string).

```
On click (was: Navigate to X):
  if unsaved == "yes":  set destination = "x"  →  open overlay Leave dialog
  else:                 what the click did before
```

Dialog buttons (both *Save* and *Discard*; they differ only in what the product would do):

```
set unsaved = "no"
if destination == "x":  navigate to X
if destination == "y":  navigate to Y          // one flat condition per destination
if destination == "state-b":  set the state booleans  →  close overlay   // a state of the same frame
```

Write the guard with a script over every exit click on the screen, and count them afterwards. An
exit that was missed leaves silently.

## The leave dialog as an overlay

- Overlay settings (background dim, close on outside click, position) are **read-only** in the plugin
  API. Build the overlay as a frame of the viewport's size, without a fill, with a black rectangle at
  the product's dim value (45% is common) behind a centred dialog.
- If the player still shows solid black, it is Figma's own overlay background: the designer sets it on
  the interaction (*Background*). Say which click to select.
- A dialog cloned from a screen keeps absolute positioning; set it back to auto and centre it.

## Traps

- **Never set `visible` on a layer whose visibility is bound to a variable.** It silently removes the
  binding, and the state then shows always or never: a blank page after a click. The eye icon in the
  layers panel does the same; warn the designer. After any script that measured hidden states, read
  the bindings back.
- **`preserveScrollPosition` is dropped on write** and reads back as `resetScrollPosition`. Scroll is
  kept by not navigating, not by this switch.
- **Hidden layers are skipped by `findAll`** unless `figma.skipInvisibleInstanceChildren = false`. A
  rewrite over a page with folded states misses every link inside the hidden ones.
- **A variant switch with `setProperties` can leave a stale hover reaction** on the instance, pointing
  at the old variant's hover twin. Read the reactions back after switching variants.
- **Hidden states report stale sizes.** Measure a state while it is shown.
- **A child set to fill (grow) gives a hug parent no natural height.** For a state that must grow
  with its content: hug, plus a minimum height.
- **A frame cloned to another page loses its links** to the page it came from; rewire from the source
  by layer path. Clones also copy the flow starting point (see `figma-build`).
- **An opacity override on an instance hides the component's disabled look.** When a disabled button
  does not read as disabled, look for an override first.
- **Component state survives navigation.** Links into a frame reset variables, not variants. Either
  accept it or give the component a watched variable.
- **Layers inside an instance cannot be removed or resized.** A change that needs it is a change to the
  component, which needs the designer's go when accepted screens use it.
