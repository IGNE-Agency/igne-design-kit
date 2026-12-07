---
name: domain-bank
description: Find or build a product's domain knowledge (<product>/domain/). First checks whether the product has a shared domain glossary that the whole team uses; if so, that glossary is leading and the bank only adds what designing needs on top of it. Otherwise builds the bank itself — glossary, model, lifecycle, actors, rules and edge cases, design implications, system landscape, sources — grounded in primary sources and the real code. Use for a new product, or when a design task hits a domain gap.
---

# Domain bank

Domain knowledge is background for designing: it makes screens use the right words, the real rules and
realistic volumes. It serves stage 1 of the workflow (spec §4) and the *real data*, *real volume* and
*copy* principles (spec §6).

## 1. Is there a shared glossary?

Some products have **one domain glossary shared by everyone on the product**: front end, back end, design
and domain experts. By convention it is its own repository, `<product>-domain`, and is also present inside
the code repos (usually at `docs/domain/`). Where it exists, everyone uses its words, so design does too.

Look before asking:

1. The product's `AGENTS.md`: a `Domain glossary:` line.
2. A sibling folder `<product>-domain` next to the workspace or the code repo.
3. *Code-led:* `docs/domain/` in the code repo (through `reference/`).

Found nothing → ask the designer once: *"Does this product have a shared domain glossary?"* — Yes (where) ·
No · Not yet, one is planned. Record the answer in the product's `AGENTS.md`
(`Domain glossary: <repo or path>` or `Domain glossary: none`), so it is asked once per product.

## 2. With a shared glossary — it leads

**Link it, never copy it.** `<product>/domain/shared/` is a link to the glossary (the sibling clone, or
the code repo's `docs/domain/`). Read its own `AGENTS.md` or `README.md` first: it says how its files are
split (for example shared terms, front-end and design terms, back-end terms) and how it is maintained.
If it is a git clone, pull before reading; a stale glossary is worse than none.

**What "leading" means**

- Its terms, definitions and the copy it gives per language are used as written: in UI copy, frame and
  component names, briefs, notes cards and the rest of the bank.
- Where it disagrees with anything else in the design workspace (an older brief, a § decision, text in a
  Figma frame, a file in this bank), the glossary wins. Say so; fix the design side.
- A word it lists as one to avoid is not used. In an audit, a frame that uses an avoided word or an old
  term is a finding (copy: one word per concept).
- It is **read-only from the design side.** Do not edit it, and do not redefine one of its terms anywhere
  in the bank.

**What the bank still holds, next to it**

Everything the glossary is not meant to carry, written **in the glossary's words**:

| File | Contents |
|---|---|
| `README.md` | Where the shared glossary is, plus an "If you want to… read…" table for the files below |
| `<core>-model.md` | How the core thing works, with a worked example using real numbers |
| `<lifecycle>.md` | The main object from start to end (mermaid diagrams) |
| `actors-and-roles.md` | What each user and outside party needs (who they *are* is in the glossary) |
| `validation-rules-and-edge-cases.md` | What goes wrong, with real codes and messages |
| `design-implications.md` | What this means for screens: **realistic volumes**, states, pitfalls |
| `system-landscape.md` | Which systems exist and how data flows between them |
| `sources.md` | Every source, with date or version |
| `glossary-proposals.md` | Terms the design needs that the glossary does not have yet (below) |

There is **no `glossary.md`** in the bank when a shared one exists. Only the files the domain needs.

**A term the glossary lacks, or gets wrong**

Do not invent a working term and move on. Add it to `glossary-proposals.md`: the proposed term in each
language the glossary uses, a one-line definition, where it came up, and which existing terms it sits
next to. If something in the glossary looks wrong or ambiguous, note that there too, with the evidence.
Tell the designer in the summary. Getting a proposal into the glossary is the designer's step, through
whoever maintains it; until then the frame's notes card lists the term as an open question.
When a proposal is accepted, remove it from the file and use the glossary's final wording.

**Moving an existing bank under a shared glossary**

When a glossary arrives for a product that already has a bank: link it, then go through the bank once.
Entries of the old `glossary.md` that the shared one covers are dropped in its favour; entries it does not
cover move to `glossary-proposals.md`; other files are reworded to its terms. The old `glossary.md` is
kept in git history, not in the folder. List what changed for the designer.

## 3. Without a shared glossary — the bank holds everything

The files above, plus:

| File | Contents |
|---|---|
| `glossary.md` | Alphabetical; native term **bold** + translation + the label each app uses |
| `README.md` | Also a "<domain> in 5 minutes" |

Only the files the domain needs; a small domain can be one README. If the product later gets a shared
glossary, follow *Moving an existing bank* above.

## Rules for everything in the bank

- Run as a **research agent** (or a few in parallel, one per file group), then review and merge yourself.
  At the Light level, build the bank only when the designer asks for it.
- Ground every claim in a **primary source** (regulator, official code table, legislation, standard).
  *Code-led:* also in the real code — each file ends with "In this app" citing file paths.
  *Figma-led:* each file ends with "In the design" citing the client documents in `docs/` and the § decisions.
- Facts are dated ("for 2026"); rules that change yearly say so.
- ⚠️ marks anything uncertain, conflicting or inferred. **Keep open questions open** — don't resolve them by
  guessing; they surface in notes cards.
- Written in English; domain terms stay in the original language in **bold**.
- Real numbers only (tariffs, volumes, codes), with the source version. Never invent.
