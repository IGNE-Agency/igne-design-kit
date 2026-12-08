# The craft floor

Rules with a number or a yes/no answer. A miss is a finding, unless the product's system decided otherwise.
Values are in Figma's terms: px, line height in %, letter spacing in %.

## Typography

- **Body size.** 16 px for reading text. Dense app UI (inputs, menus, tables) may use 14; captions 13;
  nothing below 12.
- **Line height.** Display about 110%, headings 120–130%, body 150–160%. Anything that wraps to three or
  more lines: at least 140%.
- **Line length.** Running text 45–75 characters per line. Longer is a finding.
- **Weight.** 400 or heavier below 18 px. Light weights (100–300) only at 28 px and up.
- **Letter spacing.** Body 0. Headings of 24 px and up: −1% to −2%, never tighter than −4%. Uppercase
  labels of 14 px or smaller: +5%.
- **Roles.** Heading, body, label and data are told apart without reading the words. Two adjacent styles
  that differ by one or two px, or one weight step alone, fail.
- **Families.** As few as make the hierarchy clear; rarely more than two. Monospace only for code and data.
- **Numbers** that change or line up in a column use tabular figures.
- **Alignment.** Start-aligned. No justified text. Uppercase only for short labels, never body.
- **Characters.** Real ellipsis (…), dashes and quotation marks; no three dots or straight quotes.
- **Headings** have no single word alone on the last line.
- **No gradient-filled text.** Use size or weight.

## Colour and contrast

- **Text** at least 4.5:1 against the fill behind it. Large text (24 px, or 19 px bold) at least 3:1.
- **Control edges, icons that carry meaning, focus rings** at least 3:1.
- Measured on the **actual background**: the tinted card, the image, the hover fill. In **every theme**
  and **every state**, including placeholder text.
- **Colour is never the only signal.** Status, error and selection also have an icon, a label or a shape.
- **Every colour is a semantic variable** with a role. No raw hex on a layer.
- **One filled primary action per view.** The accent colour is not spent on decoration.
- **Dark theme is composed, not inverted**: elevation and contrast are checked pair by pair.
- **Status colours** are clearly a different hue from the accent.
- Secondary text on a coloured surface is tinted from that surface, not a generic grey.

## Spacing and layout

- **A scale, bound to variables.** 4 px base. Every gap and padding is a step of it.
- **Auto layout, never spacer elements** (spec: design principles).
- **Grouping.** The gap between groups is at least twice the gap inside a group. More space above a
  heading than below it.
- **Group by distance first.** A border or card is added only when distance is not enough.
- **No card inside a card.**
- **Depth is said once**: a border or a shadow, not both.
- **Concentric corners.** Inner radius = outer radius − the padding between them.
- **Targets.** At least 24 × 24 px. Aim for 44 on touch and 40 on desktop. At least 12 px between
  neighbouring controls; hit areas never overlap.
- **Mobile.** Content and full-width buttons sit 16 px from the screen edge. Check at 320 px wide.
- **Hidden content shows a cue**: the next item peeking in, or a visible control.

## Hierarchy

- **One primary element** per frame, two or three secondary, the rest quiet. Blur the frame: the order
  should still read.
- **About four choices** at one decision point. More go behind a menu or a next step.
- **More than three secondary actions** go into a menu.
- **Reading order matches layer order.**

## Components and states

- **Every control has**: default, hover, pressed, focus, disabled, and where it applies selected, loading
  and error. Each exists as a variant.
- **Focus is visible** on every interactive element, as a ring that meets 3:1.
- **Empty states are designed**, and told apart: first use, no results, filtered to nothing, no
  permission, failed to load.
- **Loading and error are designed** for anything that fetches or saves.
- **Labels stay visible.** A placeholder is an example, never the label.
- **Icons** come from one library in one stroke weight; the stroke matches the weight of the text beside
  it. Outline by default, filled for active. No emoji as icons.
- **Truncated text** has a way to the full text (tooltip, expand, detail).
- **A whole row or card that holds one control** is the click target.

## Copy

Applies in the product's language. How each element is worded, and the copy pass: the `ui-copy` skill.

- **Buttons say what they do**: verb and object ("Project verwijderen"), not OK, Yes or Submit.
- **Errors say what went wrong and what to do**, next to the field. No "oops", no blame, no exclamation mark.
- **Destructive actions name the thing and the consequence.** Reversible actions act and offer undo
  rather than asking first.
- **Empty states say** what this place is, how it fills, and offer one action.
- **One word per concept** across the whole product.
- **Sentence case**, one capitalisation rule per kind of element.
- **Toggles are labelled for their on state.**
- **Say it once.** An intro line that restates the heading goes.
- **Never invent a claim, a number or a legal fact** (spec: design principles).

## Robustness

Try each frame with:

- the **longest** realistic name, title and label; the **shortest**
- **none**, **one**, and **far more than fits**
- very **large numbers**, and amounts with decimals
- a **translation** that runs longer, where the product has more than one language

Then check: text layers grow with their content (auto height, hug or fill) and are not fixed boxes; rows
wrap or truncate on purpose; nothing overlaps; the primary action is still visible.
