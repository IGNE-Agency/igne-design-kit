# Tells — habits that make a design read as generated

Each of these is fine when the brief or the product's system asks for it. They are tells because they
get reached for when nothing asked. For every hit, ask: *who asked for this?* If nobody, take it out.

The cause behind most of them is the same: decorating before deciding. A design that knows its one
primary element, its real content and its product's visual language rarely needs any of these.

## Extras

The most expensive tell: function nobody asked for. Each looks helpful, together they make the product
harder to use and to build (spec §6, *Simple on purpose*). These are taken out, not restyled.

- A sort menu, a filter or a page-size control on a list that was asked for as a list.
- One more tab, or a second place for content that already has one.
- A "how it works" or help section, a tip, an onboarding step.
- A search field on a screen where nothing asked for finding.
- A second action in an empty state, a banner or a dialog.
- Settings, shortcuts, bulk actions and exports added "for completeness".

## Layout

- A grid of identical cards (icon, heading, two lines) as the structure of a page.
- The big-number tile: huge metric, small label, a few supporting stats, one accent.
- Everything in a card; cards in cards.
- The same gap between everything, so nothing groups.
- A small label or chip above every heading (eyebrow, kicker), or numbered sections (01, 02, 03) where
  the order means nothing.
- An icon in a tinted tile above every heading.
- A centred hero with an oversized headline where the product is a working tool.

## Surface

- Gradients as identity: purple-to-blue, gradient text, a soft glow behind the content.
- Glass and blur as decoration.
- A coloured stripe down one side of a rounded box to mark a callout.
- A hairline border and a wide soft shadow on the same element.
- Very large corner radii on everything; pills where a plain rectangle would do.
- A warm beige "paper" ground with an italic serif headline, or a dark ground with neon accents: the two
  default moods.
- Decorative grid, dot or stripe backgrounds.

## Type

- One overused family for everything, chosen because it is the default.
- An italic serif display headline for instant "editorial".
- Monospace to look technical.
- All-caps, wide-tracked micro labels everywhere.
- A flat hierarchy: many sizes, all close together.

## Content

- Placeholder content that is too tidy: five rows, round numbers, names of the same length.
- Sparklines, rings and progress bars standing in for content that was never worked out.
- Marketing voice in a working product: "seamless", "powerful", "effortless".
- The "not X, but Y" sentence; em dashes in every line; a subtitle that restates the title.
- Emoji as icons or as tone.
- The rest of what makes text read as generated (leakage from the brief, a status for the normal state,
  reassurance nobody asked for) is in `ui-copy/smells.md`.
- Illustration made of loose shapes that depicts nothing in particular.

## Motion

- Everything fades in on load or on scroll.
- Bounce or elastic easing on ordinary UI.
- A pulsing dot for "live", a blinking cursor, a scrolling marquee.
- The same animation on every element, so none means anything.
- Motion on something the user does fifty times a day.

## AI features inside a product

The feature is judged by what it does for the user, so it looks like the rest of the product.

- No sparkles, magic wands, gradient borders, glowing inputs, mascots or "AI" badges.
- It is presented as what it is in the user's task: an import, a suggestion, a draft, a check.
- A suggestion is shown **next to its source** (the passage, the row, the document), so the user can
  verify it.
- The user can accept, adjust or reject, and their own input is never overwritten silently.
- Uncertainty is stated in plain words where it matters, not hidden and not dramatised.
- Waiting is shown like any other loading in the product, with the real operation named.
