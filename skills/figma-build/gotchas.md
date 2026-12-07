# Figma plugin-API gotchas

Learned the hard way, across products. Add to this list whenever a new trap costs time, with the date.

## Fonts & text
- **Fonts the cloud runtime can't load** (a licensed brand font, for example): create the text in a loadable font
  (Roboto Bold) at the style's size/line-height, set content + sizing, **apply the text style last**.
  Never edit that text afterwards — rebuild the node. Need it bigger than the style (a cover title)?
  `text.rescale(n)` after applying the style works without loading the font. Instances whose text props use such a font can't be
  changed via `setProperties`; rebuild the text.
- **A font can load and still not lay out** (2026-10-28, SF Pro): `loadFontAsync` succeeds, but new
  SF Pro text gets width 0 and height 15, so headers collapse and the screenshot shows stale glyphs. The same fix
  as above: write the text in Inter at the style's size, set the sizing, apply the text style last (keep a `restyle`
  helper in the prelude). Check `width > 0` on the first text you make in a new file.
- Truncation: `textAutoResize = 'HEIGHT'` + `textTruncation = 'ENDING'` + `maxLines = 1` (there is no `TRUNCATE`).
- **Unloadable fonts block moves, not just edits** (2026-10-07). Frames whose *instances*
  contain such text can't be reparented (`appendChild` into a section) or moved to another page, and a
  page holding them can't be reordered once it's loaded — the page the user has open counts as loaded.
  Plain frames with the same font usually move fine. Workarounds: reorder the *other* pages around it;
  wrap everything else and leave the stuck frame in a reserved slot (`section-tools.js` → `stuck`), then
  ask the designer to drag it in on desktop; bring stuck frames to the front by sending their section to the
  back (`page.insertChild(0, section)`), or they hide behind the section fill.

## Scripts
- **A failed `use_figma` script rolls back completely.** Use it to probe: run the risky operations in
  try/catch, collect results, then `throw new Error('PROBE ' + JSON.stringify(r))` — nothing changes.
- Header text in a Figma-led file: create sections with the page's variable mode set explicitly (below).

## Variables & paints
- **Opacity variables are 0–100** (store 8, not 0.08).
- **Paint opacity on a bound colour doesn't survive** (2026-10-08, probed): opacity passed *to* `setBoundVariableForPaint` is dropped on assignment; a spread `{ ...bound, opacity }` sticks only from the second assignment, and **any `Sys · Color` mode switch resets it to 1**. Layer opacity survives. So a translucent role colour (Tailwind `bg-foreground/90`) = an absolute child layer `Fill` (stretch constraints, same radius, bound paint at 100%) with **layer** opacity 0.9, at index 0; text/vectors with a single fill take layer opacity directly. Strokes the same way (`Border` layer).
- **Seen twice (2026-10-08, 2026-10-09): stale paints from a prelude that used a grey base — the template prelude resolves the Light value first.** Bound paints can render with a stale cached colour — black, or the 0.5 grey placeholder a helper passed as base (two whole sections rendered grey with dimmed text). Create bound paints with the **resolved
  colour as base**: `setBoundVariableForPaint({type:'SOLID', color: resolved}, 'color', v)`; re-apply if needed.
- **Sections created via the API don't reliably inherit the page's variable mode.** Set the collection
  mode explicitly on every new section, or frames render in the default mode.

- **An opacity (FLOAT) variable such as `overlay/dim` is not a colour** — a scrim's fill can't be bound to it with
  `setBoundVariableForPaint` ("can only bind color variables to color") (2026-10-08).
- A gradient bound to colour variables loses its transparency and renders solid — use a scrollbar thumb or a plain
  bound fill instead of a fade (2026-10-08).

## Canvas size
- **Figma doesn't render content very far from the origin.** An Icebox page at 315,000 px tall couldn't
  be scrolled to its bottom (2026-10-07). Keep every page within 60,000 px on both axes (layout.md).

## Layout
- `resize()` resets sizing to FIXED — set HUG/FILL **after** resizing (and after `appendChild`).

## Searching & instances
- `figma.skipInvisibleInstanceChildren = false` before searching hidden layers inside instances.
- **`swapComponent` keeps an override only on layers whose names match the new master** (2026-10-08). Swapping recoloured icons to a different master left 184 two-tone icons (circles kept the tone, paths reverted). After a swap, unify each icon's vector strokes on its non-default colour and re-check.
- Instances may not pick up new main-component children mid-session — check, and recreate if needed.
- `strokeWeight` can be `figma.mixed`; VECTOR nodes have no `strokeTopWeight` — guard in audits.

## Prototypes
- Moving a frame to another page silently deletes every link that pointed at it from the old page.
- Cloning a frame clones its flow starting point; the prototype panel fills with duplicates.

## Agents & components (2026-10-09)
- **Subagents may not have `ReadMcpResourceTool`**, so they can't load `skill://figma/…`. Put the essentials in the
  agent brief and point them at gotchas.md and the prelude, not the MCP skill.
- **A boolean property's default drives the main component.** Setting `Show icon` default to false hides the
  layer in every variant on the canvas — the set's specimen then shows no icons. Decide defaults before building
  the showcase.
- **Instances can't resize nested instances** (an Icon button's icon size isn't overridable). Placeholders sized
  for a 16 px icon grow to the smallest real variant — size placeholders from the real component.
- Sections get a default stroke when created by the API; clear `s.strokes = []` or audits flag them.
- **Swapping an icon via an instance-swap property can drop the glyph's colour override** (2026-10-09, nav
  items reverted to the icon master's `color/text`). After swapping, compare each instance glyph with the same layer
  in its host's main component and restore the master's colour.

## Instances (2026-10-28)
- **`setProperties()` on an instance replaces its inner layers** (new `I…;…` ids). A script that first collects nodes with
  `findAll` and then changes variants fails halfway ("node does not exist" on a stale entry). Plan first (ids + wanted
  values, filtered while nothing has changed), then apply — deepest first.
- **Free-layout components** (no auto-layout) keep icon and text as loose siblings: match an icon to "its" text by
  geometry (same line, nearest), not by "first text sibling" — that picks the title.
- **Inferring auto-layout from loose groups** (2026-10-28): a free-placed *grid* (month calendar) splits into
  rows with uneven gaps and breaks on the next spacing change — rebuild grids as rows of equal `layoutGrow` cells instead.
  A background shape made `ABSOLUTE` after the frame got its layout can land beside the content: re-centre it in the
  container afterwards. Snapping padding to a scale can overflow fixed parents — measure before/after and step back.

## Text properties (2026-11-19)
- **Formatting on one text layer spreads to every layer bound to the same TEXT component property.** Underlining the
  `Label` of a link-hover variant underlined all 72 button labels. Unbind that layer from the property (or use a separate
  property) when one variant needs different text formatting.
- Figma won't let two properties share a name (`Icon right` as BOOLEAN and INSTANCE_SWAP): name the swap `Right icon`.
- **The same trap with colour** (2026-11-19): recolouring one label bound to a shared TEXT property turned every button
  label white. Fix: unbind the label, recolour it, rebind it, then make a trailing-space edit to the property default and
  undo it. That resets the shared formatting, and overrides on existing instances are kept. Check text *segment* fills
  (`getStyledTextSegments(['fills'])`), not just the node fill.

## Motion (2026-11-26)
- **Keyframe motion works through the plugin API** (`applyManualKeyframeTrack`, see the `figma-use-motion` skill), but
  **not on layers inside an instance**: "Cannot write animations to instance sublayers via the plugin API". An instance
  itself can be animated (scale, rotation…). To move a part of a component (the inner shape of a logo mark), use plain vectors copied
  from the main component, or put the motion inside the main component.
- **One timeline per top-level frame** (the frame directly in a section). Make loops with different periods divide
  the timeline (12 s = 1 × 12, 4 × 3, 2 × 6) so it repeats without a jump. Check with `export_video` + ffmpeg frames.
- `ROTATION` positive is counter-clockwise; clockwise spin = `-360`.
- **Animated components: set the duration BEFORE the keyframes.** A track remembers the timeline length it was written
  under (`node.animations.<FIELD>.timelineDuration`). Keyframes written into a component (or a frame) still on the 2 s
  default play for 2 s only — in every instance — and the component's own clip length can't be changed via the API
  ("No timeline found"). Recipe: build the variant as a **frame** in its section, `F.setTimelineDuration(F.timelines[0].id, 12)`,
  then add the tracks, then `figma.createComponentFromNode(F)` and `combineAsVariants`. Check
  `animations.<FIELD>.timelineDuration === 12`. (2026-11-26)
- **Instances play on the host frame's timeline** (default 2 s): set the host's timeline too
  (`inst.setTimelineDuration(inst.timelines[0].id, 12)`), and the component set's if the instance sits in another
  component (Button). (2026-11-26)

## Swapping resized instances (2026-11-30)
- **`swapComponent` on an instance that was resized (a 24 px icon used at 14 px) can turn the size into a scale:**
  `scaleFactor` becomes 14/24 and the stroke scales with it (1.1 → 0.64). After a swap, check `scaleFactor`; reset
  with `inst.scaleFactor = 1; inst.resize(w, h)`. Nested instances follow once their main is fixed.
- **Replace an icon's drawing in place, don't replace the layer:** keep the existing vector node and set its
  `vectorNetwork` (from a `createNodeFromSvg` vector). Instance overrides (colour) are tied to the layer and survive.
