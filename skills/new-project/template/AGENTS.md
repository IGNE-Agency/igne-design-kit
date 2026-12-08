**Source of truth: <code (`../<code-repo>`) | Figma (`<file key>`)>** — see the workflow spec §3 and DESIGN-DECISIONS § 1.

**Tracker: <Jira (`<site>`, `<KEY>`) | ProjectProject (`<project>`) | none>**

**Domain glossary: <`<repo or path>`, linked at `domain/shared/` — leading for all terms and copy | none>**

**Design rules: <`<repo>/<folder>` and each component's own page | this file and the component descriptions in Figma>**

# <slug> — <Product> design workspace

<One paragraph: what the product is, who uses it, what the design work is for (build / PoC / pitch).>
Figma file `<key>` ("<file name>").
UI language: <Dutch>.

## Where things are
- `reference/` — *code-led only:* read-only symlinks into `../<code-repo>`: <list>
- `domain/` — domain knowledge bank; `domain/shared/` is the product's shared glossary where one exists. `docs/specs/` — briefs. `DESIGN-DECISIONS.md` — § log.
- `prototypes/` — HTML prototypes (stage 3). `BEHAVIOUR.md` — behaviour tokens and decisions, once there are any.
- `.figma/` — prelude, agent briefs, `ledger.json`. `illustrations/` — illustrations made for this product.

## Figma pages
<Standard names, or this product's translation: Read me · Foundations · Components · Workbench · Screens · Icebox>

## Visual language
<Product-specific rules with file paths: separation, elevation, shape, type, colour roles, tables,
navigation, headers, illustrations. Anything here is this product's own system: it ranks above the
designer's preferences and the kit's craft defaults.>

## Voice & copy
<Language. Form of address (*je* / *u*). Tone in one line. Fixed terms and spellings (the glossary is leading).
Date, amount and number formats. Code-led: the app's message files are the voice. The `ui-copy` skill reads this.>

## Product-specific notes
<Gotchas, pending nav changes, conventions that only apply here.>
