---
name: new-project
description: Set up the workspace for a new product or client — folder skeleton, AGENTS.md with source of truth and tracker, decision log, read-only links to the code repo, and the Figma page setup. Use when design work starts for a product that has no folder yet.
---

# New project

Carries out spec §3 (source of truth) and §5 (where things live).

## 1. Gather (ask once, in one multiple-choice round, only what you can't find)
- Product name + short folder slug (`lowercase`, e.g. `acme-portal`).
- **Source of truth:** is there a codebase? Yes → **code-led** (which repo — usually a sibling folder of
  the workspace). No → **Figma-led** (which file). Never both.
- **Tracker:** where do this product's tickets live — **Jira** (site and project key), **ProjectProject**
  (which project), or **none**? If the chosen tracker is not marked ready in the designer's profile, say
  so and point to `setup`; carry on without it.
- **Domain glossary:** does the product have a shared one (by convention a `<product>-domain` repository,
  also in the code repo at `docs/domain/`)? Look for it first; ask only if unsure. If yes, link it at
  `<slug>/domain/shared/`; it is leading (`domain-bank`).
- Figma file key (or "create later"), UI language.
- Input documents (briefs, offers, meeting notes) → they go in `<slug>/docs/`.

## 2. Create the skeleton
Where the folder goes follows the designer's profile: inside their design folder, or as its own folder
when they work per product. Copy `template/` (next to this file) to `<slug>/` and fill in the
placeholders. Then:
```
mkdir -p <slug>/{docs/specs,domain,prototypes,reference,.figma,illustrations}
```
**Working per product:** if the folder is not a git repository yet, `git init`, add a `.gitignore`
(`.DS_Store`). No remote, no account needed.

**Code-led only** — reference links into the code repo (relative, so they resolve wherever the two
folders sit next to each other), only for folders that exist:
```
ln -s ../../../<code-repo>/src/components <slug>/reference/components
ln -s ../../../<code-repo>/src/style      <slug>/reference/tokens
ln -s ../../../<code-repo>/messages       <slug>/reference/messages
# + design-system docs, features, API spec (openapi.yaml) where present
```
Adjust the number of `../` to where the code repo really is. The code repo is read-only, always.

Write the product's visual language into `<slug>/AGENTS.md` (separation, shape, type, colour roles,
tables, nav):
- *Code-led:* read from the code's design-system docs and tokens, with file paths.
- *Figma-led:* from the Figma file's `Foundations` and `Components`; if there is no system yet, building
  `Foundations` + a first `Components` set is the first design task. Skip `reference/`.

Log § 1 in `DESIGN-DECISIONS.md`: "Source of truth: <code|Figma>", with the date and why.

`BEHAVIOUR.md` is not created here; it appears the first time a component's behaviour is defined (spec §7).

## 3. Figma
Set up the standard pages (spec §5) — rename existing pages, don't delete. `Read me` says what the
product is and what is on each page, in the product's language. Existing frames that predate the setup
go to `Legacy · <name>`. For a file that already holds a lot of work, use `figma-restructure` instead of
moving things by hand.
Fill in `.figma/prelude.js` (variable and style lookup + text helper; the template's CONFIG block) and
test it with a read-only script. `.figma/ledger.json` starts empty.

## 4. Register
- Design-folder mode: add a row for the product to the root `README.md` table (create the table if it
  is the first).
- If the domain is unfamiliar, or a shared glossary was linked → offer the `domain-bank` skill.
- Commit: `Add the <Product> design workspace`. Push only if the repository has a remote.
