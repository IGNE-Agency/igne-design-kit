# IGNE design workflow — specification

> **Draft 0.20 · 2026-12-08.** Not in force yet. This is the single definition of how design work runs at
> IGNE: the stages, where things live, how behaviour is specified, and how Figma and code stay in step.
> Skills are **procedures** that carry out this spec and cite it by section; they do not define rules of
> their own. Where a skill and this spec disagree, the spec wins and the skill gets fixed.
>
> ⚠️ marks a fact still to verify. **Open** marks a decision not made yet (all listed in §12).

## 1. Terms

| Term | Meaning |
|---|---|
| **Designer** | The person responsible for the design. Decides at every gate. |
| **Agent** | The AI the designer works with, at the level set in their profile (§2). The workflow is written for any agent that reads `AGENTS.md` and skills; nothing in it depends on one AI product. |
| **Product** | One client product, with one folder in a design repo and usually one Figma file. |
| **Design repo** | The designer's working folder, kept under git: product folders with briefs, decisions, domain knowledge, prototypes. It can be purely local, with no GitHub account; a remote is optional. This spec and the skills are not in it: they are the kit, installed once in the designer's home folder (`INSTALL.md`). |
| **Source of truth** | Per product, exactly one: the code or the Figma file (§3). |
| **Gate** | The moment a stage ends. Always a decision by the designer, never by the agent. |

## 2. Who does what — the AI level

The spec is the same for everyone. The **level** only changes who carries out each stage. Each designer
sets it once with the `setup` skill and can change it any time; a single task may override it ("build
this one yourself").

| Level | The agent | The designer |
|---|---|---|
| **Heavy** | Writes the brief, prototypes, builds in Figma, runs the checks, commits | Steers, gives feedback, decides at gates |
| **Mixed** | Writes the brief, prototypes, audits finished frames, keeps the decision log | Builds the frames in Figma |
| **Light** | Reviews and audits on request, answers questions about the spec and the domain | Everything else |

At every level: gates belong to the designer, the checks in §9 apply, and nothing is deleted (§5).

**The level is a starting point per stage.** `setup` asks for one level, then shows who does each stage
at that level, and the designer may change single rows (for example: Mixed, but the AI also builds the
frames for small fixes).

**The profile** is personal and lives in the designer's home folder (`~/.igne-design/`), never in
a shared repo. It records: who does each stage, when the designer wants to be asked, how they want
reports (length, language), which tools are ready, and rules they stated themselves. Skills read it
before they act.

**The preference log** sits next to the profile and holds what the designer *shows* they prefer. The
agent learns it while working, without interrupting:

| Step | What happens |
|---|---|
| **Notice** | The agent listens to everything the designer says about a design. A remark that reaches beyond the frame at hand ("never use eyebrow headings", "this type is too small for me", the same correction twice) is a possible preference |
| **Note** | It is written down as a *candidate*, with the designer's own words. Nothing is said about it |
| **Try** | The next time it fits, the agent does it their way, unprompted and unannounced |
| **Keep or drop** | If the designer accepts that work, or gives feedback that leaves that part alone, it becomes a *preference*. If they change it back, it is dropped or narrowed. Work they have not looked at proves nothing |
| **Use** | Preferences are read before designing and before auditing, and followed whenever they fit |

- **Order of authority:** what the designer asks now · the product's own system · the preference log ·
  the kit's defaults.
- **It is silent, not hidden.** `setup` says once that this happens and where the file is. The designer
  can read and edit it, and the agent explains any entry when asked.
- Only design and working preferences are recorded. A preference that would help everyone can be offered
  through `propose-change`, if the designer wants to.

**Tools.** Figma is required for everyone. Where tickets live differs per product, so the workflow
speaks of a product's **tracker**, never of one tool by name:

| Tool | Needed | Chosen |
|---|---|---|
| Figma | Always | — |
| Tracker: **Jira** or **ProjectProject** | `setup` gets both ready, so any product can be picked up | Per product, in its `AGENTS.md` (§5). A product may also have none |

`setup` checks each connection and explains how to make the ones that are missing. The profile records
which are ready. `new-project` asks which tracker the product uses. Adding a third tracker later means
one more row here and one more check in `setup`; no skill changes.

**Where the rules and the profile load from.** Skills load only when a task calls for them, and some rules must hold in every session, so
`setup` asks how the designer works and writes them where they will always be read:

| The designer works | `setup` writes |
|---|---|
| In **one design folder** with a folder per product | An `AGENTS.md` at the root of that folder. It applies to every product inside |
| **Per product**, each in its own folder somewhere else | The global instructions file of the agent they use. It applies wherever they work |

Both hold the same things: the always-on rules, and imports of the profile and the preference log.

**Git is a prerequisite, a GitHub account is not.** `setup` checks that git is installed, installs it
when it is missing, and turns the designer's working folder into a local repository. Git here is the
history of the work: every accepted chunk is a commit, so "never delete" also holds for briefs,
decisions and prototypes. The agent runs git; the designer does not need to learn it. Pushing happens
only where a remote exists.

## 3. Source of truth — one per product

Every product declares exactly one, on the first line of its `AGENTS.md`:
`Source of truth: code (<repo>)` or `Source of truth: Figma (<file key>)`. No mixed mode.

| | **Code-led** | **Figma-led** |
|---|---|---|
| When | A codebase exists | No codebase yet (PoC, pitch, new product) |
| Existing UI is defined by | The code. Figma mirrors it 1:1 | The Figma file: `Foundations`, `Components`, `Screens` |
| Tokens and components change | In code first; Figma follows | In Figma; they are the system |
| On disagreement | Code wins. Say so; do not "fix" it in Figma | Figma wins over briefs, exports and memory |
| New patterns | Labelled **Proposed — not in code yet** | Explored on the Workbench, promoted into `Components` before screens use them |
| Gaps to annotate | API gaps | Build notes |

A product switches from Figma-led to code-led **once**, when code starts being built, and never back.
The switch is logged as a decision with its date. §8 says what the switch means for tokens.

## 4. The stages — from idea to accepted screens

| # | Stage | Lives in | Output | Gate (designer) |
|---|---|---|---|---|
| 1 | **Understand** | Design repo | A brief with what is known, what each screen contains and where that comes from, and the questions asked or parked (§6) | Nothing blocks the direction |
| 2 | **Explore** | Chat, sketches, quick HTML | 2–3 concrete directions with trade-offs and a recommendation | Picks a direction |
| 3 | **Prototype** | `<product>/prototypes/` | A clickable HTML prototype with the variants to compare | Picks a variant |
| 4 | **First iteration** | Figma `Workbench` | Real frames, built from components, every state that matters | Accepts, or sends back with feedback |
| 5 | **Accepted** | Figma `Screens` | Frames with notes cards; decisions logged; checks clean (§9) | Done |

**Rules**

- **Stage 3 is optional.** It exists when *behaviour* is the question: a flow, an interaction, motion.
  A static screen goes from 2 to 4. A small fix (copy, a spacing tweak) starts at 4.
- **A prototype is throwaway evidence, not a deliverable.** It is self-contained (one HTML file), uses
  real data and copy, and stays in the repo as the record of what was compared. Nobody ships it.
- **Feedback loops stay inside a stage.** "Too playful" at stage 4 means another round at stage 4. Going
  back a stage is a decision: the direction itself was wrong.
- **What lost is kept.** Rejected directions and variants move to the Icebox (§5), never deleted.
- **Every decision at a gate is logged** in the product's `DESIGN-DECISIONS.md` as a numbered §: what was
  decided, why, the date. Notes cards and commits cite the §.
- **Questions do not block, and are never answered by guessing.** What nobody can answer yet is parked:
  left out of the design and put in the open-questions table, while the rest goes on (§6).

**Status is the page.** A section on `Workbench` is proposed, on `Screens` accepted, on an `Icebox` page
superseded. There are no separate status labels to keep up to date.

## 5. Where things live

**Product folder** in a design repo:

```
AGENTS.md             line 1: source of truth. Then tracker (Jira site + key, ProjectProject project, or none),
                      Figma file, page names, visual language
README.md             what this product is, what is here
DESIGN-DECISIONS.md   numbered § log, and the open-questions table (§6)
BEHAVIOUR.md          behaviour tokens, patterns and decisions (§7). Older products: MOTION.md, renamed when next touched
docs/specs/           one brief per task: YYYY-MM-DD-<topic>-design.md
domain/               domain knowledge bank; domain/shared/ links the product's shared glossary, where one exists
prototypes/           stage 3 prototypes: <topic>/NN-<name>.html
reference/            code-led only: read-only links into the code repo
.figma/               preludes, agent briefs, ID ledger
illustrations/        hand-made SVGs
```

**Each product's context file is `AGENTS.md`**, the file AI agents read by convention: source of truth,
tracker, Figma file, page names, visual language. Older product folders have a `CLAUDE.md`; it is renamed
when the product is next touched.

**Figma file**, pages in this order:

| Page | Kind | Purpose |
|---|---|---|
| `Cover` | document | Optional. The file thumbnail |
| `Read me` | document | For clients and the team, in the product's language: what is where, how to read a design, how to comment |
| `Foundations` | document or canvas | Colour, type, spacing, motion |
| `Components` | canvas | One section per component, inside its group section |
| `---` | divider | |
| `Workbench` | canvas | All new work starts here |
| `Screens` | canvas | Accepted work only, one section per feature or story |
| `---` | divider | |
| extra pages, `Legacy · …` | either | The product's own pages; pages from before this structure, renamed |
| `---` | divider | |
| `Icebox · <topic>` | canvas | Always last. Everything superseded |

- **Flow:** Workbench → designer accepts → Screens. Losers and old versions → Icebox with ` (oud)`.
- **Never delete**, in Figma or in the repo.
- **Canvas pages hold only sections**, in one column. → right = next step, ↓ down = alternative. Nothing
  overlaps; nothing sits outside a section. Pages stay within 60,000 × 60,000 px; a page that would
  outgrow it is split by topic.
- **Document pages** hold exactly one frame at (0, 0), named after the page.
- **Free Figma files** (3 pages): `Read me`, `Workbench` (accepted sections prefixed `Gekozen · `), `Icebox`.
- A product may translate page names and add pages; both are listed in its `AGENTS.md`.

The exact measurements (gaps, header position, grid) are in the `figma-build` skill's `layout.md`; they
are part of this spec by reference.

## 6. Design principles

These hold for every product and every designer. A designer's own taste lives in their profile (§2); a
product's visual language lives in its `AGENTS.md`.

- **Nothing is made up.** What a screen shows, what it asks, what the user can do on it and where it
  leads all come from an input: a wireframe, the ticket, a client document, the code, the glossary, or
  the designer's own answer. Where no input covers it, the agent asks. It never fills the gap itself.
  How: *Asking and parking*, below.
- **Simple on purpose.** A design does what was asked and no more. Between a simpler design and one
  that does more, the simpler one is the default: simplicity ranks above functionality. A feature is in
  a design because a person asked for it, never because the agent thinks it would be useful. Designers
  ask for features; the agent does not bring them.
- **Real data.** Use real data where it exists: official code tables, fixtures, the app's own text.
  Anything illustrative is labelled. Never invent tariffs, codes, legal facts or client data.
- **Consistent across frames.** Numbers, names, codes and dates agree on every frame of a flow.
- **Design for real volume.** Find out how many rows, exceptions and edge cases are realistic before
  designing. Never design "review every row". What the design offers in its place (a summary, what
  deviates, a lookup, an export) is asked, not assumed.
- **Auto layout, never spacer elements.** Spacing is the auto-layout gap and padding, bound to the scale.
  Different gaps in one column mean the content wants grouping. Pushed-apart items use space-between.
- **Copy: every string is motivated.** It tells the user where they are, what happened or what to do
  next, in their words and the domain's real terms. Short and friendly. No marketing voice, nothing said
  twice, nothing carried over from the brief, the ticket or the build. How it is written and checked: the
  `ui-copy` skill.
- **One language for the whole product.** Where a product has a shared domain glossary, used by front end,
  back end, design and domain experts alike, that glossary is leading for every term and its copy.
  Design reads it, never edits it, and proposes what is missing. The product's own domain bank only
  adds what designing needs on top of it.

**Craft.** What makes a design good in detail, and the habits that make one read as generated, are in the
`ui-craft` skill: a measurable floor (type, colour, spacing, states, copy), a list of habits to question,
and default motion values. It is used while designing and for auditing. The text in a design has its own
skill, `ui-copy`: where the voice comes from, how each element is worded, the copy smells, and a copy
check. Neither overrides a decision the product or the designer has made.

**Asking and parking.** Designing with AI pulls towards more: one more tab, a sort order, a help
section. Each is sensible alone; together they make a product more complex than anyone asked for. So
nothing enters a design without an input, and a gap is closed by a person, never by the agent.

| Step | What happens |
|---|---|
| **Input first** | Design starts from an input. A task without one starts by getting one: the designer supplies it or describes what the screen is for and what is on it |
| **Ask** | A gap gets one question to the designer: easy to answer, multiple choice, with a recommendation, and always the option *don't know yet*. Their answer is an input and is recorded in the brief |
| **Park** | *Don't know yet*, or the designer calling something unclear, parks it. It is **not designed**: the frame leaves it out, and the work goes on with everything else |
| **Table** | Every parked question is a row in the product's open-questions table |
| **Callback** | Every session ends with the open rows, shown as a table: what to ask the team. This is required, also when nothing else is reported |
| **Answer** | The answer goes into the row with its date, the row stays, and only then is that part designed |

- **The agent asks about gaps, not about extras.** A gap is something the task cannot be designed
  without. An extra is anything else the agent thinks of: a sort order, a filter, a help section, one
  more tab, a shortcut. Extras are not built and not asked about while designing.
- **Extras are named once, at the end.** The report has one line, *Left out on purpose*, with at most
  three things the agent chose not to add. The designer asks for one if they want it.
- **Where an input can be read two ways, read it the smaller way**: fewer screens, fewer fields, fewer
  options, fewer actions. If the difference matters, it is a gap: ask.
- **What stays free:** layout, visual design, wording, motion, and the states the same content needs
  (empty, loading, error). A state adds no content or action of its own.
- **Example values** inside a field that has an input fall under *Real data*: real where it exists,
  labelled where illustrative.

*The open-questions table* is one per product, in `DESIGN-DECISIONS.md` under `## Open questions`:

| # | Question | Screen | Options | For | Parked | Answer |
|---|---|---|---|---|---|---|
| Q7 | Can a supplier attach files to an answer? | Leidraad · vraag | Yes, per question · Yes, once per chapter · No | Product owner | 2026-12-08 | |

Each question is written so the person in *For* can answer it without context, in one line. Briefs and
notes cards cite the number (Q7) instead of repeating the question.

## 7. Behaviour — the non-visual design

A frame shows what a thing looks like. It does not show how it responds, moves, or behaves with a
keyboard. That part is designed too, and written down in three layers.

| Layer | What | Where |
|---|---|---|
| **Tokens** | Named durations and easings, defined once per product | Token file (§8); shown on `Foundations` |
| **Prototype** | Every interaction state, in 3–5 variants to choose from | `prototypes/behaviour/NN-<component>.html` |
| **Implementation card** | The chosen behaviour, written for whoever builds it | Under the component on `Components` |

**Process per component**

1. Code-led: read what the code already does. Never propose over existing behaviour unseen.
2. Prototype: one self-contained page with every state, the variants side by side, a slow-motion
   switch, a reduced-motion switch, and the timings printed under the stage.
3. The designer picks (gate of stage 3).
4. Write the implementation card and log the decision in `BEHAVIOUR.md`.
5. Compare with earlier components. Where a different value would make the product more consistent,
   propose re-tuning the earlier one.

**The implementation card** states, in this order: the states and what triggers each change; what moves,
from → to; duration and easing **by token name**; keyboard and focus; accessibility including reduced
motion; what is open. It is an annotation, visually secondary to the design. It carries **no
provenance**: not who decided, when, which variant, or which prototype. That history lives in the repo.
The component's description in Figma carries a one-line version, so it shows in Dev Mode.

**Rules for the language as a whole**

- Every duration and easing on a card is a token. A value that is not a token is either a new token or
  a mistake.
- When a behaviour repeats, it becomes a named pattern in `BEHAVIOUR.md` and earlier components follow.
- Motion means something: it shows where a thing came from or that a state changed.
- Reduced motion: the change still happens, without travel.
- When a component comes from a library, the card defines only what the library does not.
- When a motion goes between two drawings, both exist as variants in Figma.

## 8. Figma and code — tokens and sync

**The contract is a token file in the Design Tokens Community Group format** (DTCG), version **2025.10**,
the first stable release (<https://www.designtokens.org/TR/2025.10/format/>). Figma and code never talk
to each other directly; each talks to the token file. Any tool that reads the format can join in,
including IGNE Sync.

| | Rule |
|---|---|
| Files | `*.tokens.json`, plus one `*.resolver.json` when the product has themes (see *Themes*) |
| Location | Code-led: in the code repo. Figma-led: in the product folder of the design repo, moved to the code repo at the switch (§3) |
| Types | Only DTCG types: `color`, `dimension`, `fontFamily`, `fontWeight`, `duration`, `cubicBezier`, `number`, and the composites `typography`, `shadow`, `border`, `strokeStyle`, `transition`, `gradient` |
| References | A token that points at another uses an alias (`"{color.brand.primary}"`), never a copied value |
| Descriptions | `$description` holds the token's human label and its intended use |
| Extra data | Under `$extensions`, key `nl.igne.sync`, for everything of ours: the Figma id and name, a calculation, a blur. Tools must keep extension data they do not understand |

**Mapping Figma to the token file.** The file mirrors what the designer built; it does not impose a
structure.

| Figma | Token file |
|---|---|
| Collection | Top-level group |
| Group and name (`knop/achtergrond`) | Path |
| Variable pointing at another | Alias |
| Mode (*Licht*, *Donker*, *Compact*) | Its own token file, listed as a context in the resolver file |
| Text style | `typography` token |
| Shadow effect style | `shadow` token |
| Variable scope | Decides the type and unit: sizes are a `dimension` in `px` or `rem` (a project setting); opacity is a `number` from 0 to 1; weights and line heights are unitless |

- **Two names per token.** The designer's name lives in Figma, the developer's name is the path in the
  token file. They are linked by Figma's variable id, stored in `$extensions`. Either side renames
  without breaking the other:
  ```json
  "color": { "brand": { "primary": {
    "$type": "color",
    "$value": "{palette.green.550}",
    "$description": "Main brand colour: primary buttons, links, focus",
    "$extensions": { "nl.igne.sync": { "figmaId": "VariableID:16563:1182", "figmaName": "Colours/Brand colour" } }
  }}}
  ```
- **Recommended for a new file**, not required: a hidden primitive collection (`Ref`) and semantic
  collections that alias it (`Sys · Color`, `Sys · Scale`). Design with semantic tokens only.
- **Direction follows the source of truth.** Code-led: code → token file → Figma, and a designer's
  proposed change travels as a pull request that developers review, never as a direct edit. Figma-led:
  Figma → token file.
- **Calculated values are allowed, per product.** A product may derive tokens from others (a colour ramp
  from its middle step, a tint from a hue). The rule is stored with the token under `nl.igne.sync`
  (`"derive": …`); the derived tokens are read-only in Figma and recalculated on the code side. A
  product without such rules has none.

**Each side reviews its own work.** The sync carries changes across; it does not make one discipline
approve the other.

- A designer's token change reaches a code-led codebase as a pull request. Developers review it like any
  other change to their code.
- A developer's change is **not** reviewed or approved by designers. There is no design review step, no
  approval page and no check that blocks a merge. The next time a designer opens IGNE Sync it shows
  what changed in code; if something looks wrong, they raise it the ordinary way.
- Component tracking is information: which components exist on each side and which are paired. It
  carries no verdict and blocks nothing.

**The project settings file.** Each synced codebase has one `igne-sync.json` at its root. It holds
everything that is a choice of the project rather than a fact about a token:

| Setting | Says |
|---|---|
| Figma file | Which file this codebase syncs with |
| Token files | Where the token files and the resolver file are |
| Units | Whether sizes are written in `px` or `rem` |
| Prefix | The prefix of the generated CSS variables |
| Themes | How each theme appears in code, for example *Light* as the default and *Dark* under `[data-theme="dark"]` and `prefers-color-scheme: dark` |
| Rules | The product's calculation rules, if any |

**From token files to code.** A generator turns the token files and the settings into what the
codebase uses: CSS variables per theme, type classes, shadows. It ships in IGNE's front-end template,
so a new project has it from the start; an older project adopts it or keeps its own script, as long as
the token files stay in this format. The same prefix and names are written back to Figma as each
variable's code syntax, so Dev Mode shows the real variable name.

**Themes.** Every product can have themes (light and dark, compact, a client's brand). They are stored
as **one token file per mode, plus a resolver file that only points at them**:

```
tokens/
  base.tokens.json            everything that does not change per theme
  theme.light.tokens.json     only the tokens that differ
  theme.dark.tokens.json
  tokens.resolver.json        which files exist, which is the default, the order they apply in
```

- The resolver file follows the DTCG Resolver module 2025.10. It holds references only, never tokens.
- Why both: per-theme files are what code-side build tools read today; the resolver file is the
  standard's way to say how they combine, and replaces a home-made manifest. Of the build tools checked
  on 30 Nov 2026, only Terrazzo reads resolver files; Style Dictionary has agreed to but not released
  it. A tool without resolver support still works from the per-theme files.
- A token that differs per theme exists in **every** theme file, with the same type.
- Light and dark are the usual pair. Extra themes for experiments are allowed and follow the same shape.

**The Figma side is IGNE Sync's job.** How variables, modes and styles are read from and written to
Figma is the plugin's concern, not this spec's. The spec fixes only the token files it must produce
and accept.

**Behaviour tokens** (§7) are ordinary tokens: `duration` (`{"value": 200, "unit": "ms"}`) and
`cubicBezier` (`[0.2, 0, 0, 1]`), combined in `transition` where a pairing is fixed. The format has no
spring type. An overshoot curve is still a `cubicBezier`; a true physics spring is stored under
`$extensions` with a `cubicBezier` fallback as the value.

**Outside the format today:** blur effects and component structure. A blur is stored under
`nl.igne.sync` on a `dimension` token that holds its radius. Components are tracked, not synced: each side
shows what the other has, and a person adopts or adjusts.

**Design rules.** Tokens say what a value is. They do not say when a component is the right one, how it
may be combined, or what it must never do. Those rules are part of the design system. Designers rarely
sit down to write them, so the workflow gathers them the way it gathers preferences: quietly, from the
work.

*Where rules live.* One place per product, named in its `AGENTS.md` (`Design rules: …`):

| Product | Rules live in |
|---|---|
| Code-led, built on a design system that documents its rules | That codebase: the system's rule pages and each component's own page. The codebase's format and its way of changing a rule apply |
| Any other | The product's `AGENTS.md` for rules about the whole product, and each component's description in Figma for rules about that component |

A rule is read before designing with the component it is about, and it ranks as the product's own
system: above the designer's preferences and the kit's defaults (§2).

*Two ways a rule changes.* Both end in the same place, a proposal the designer has seen and agreed to.

| | How |
|---|---|
| **When the designer wants to** | Per component, in IGNE Sync: the component's rules are shown next to it, and the designer changes the wording or adds a rule, by hand or with AI. Without IGNE Sync they simply say it: "change the rule for the banner" |
| **When the agent notices** | While working, the agent listens for decisions that are about the component or the product rather than about this one frame, and notes them as *rule candidates*. When one has held, it offers to propose it |

*Noticing.* Something is a rule candidate when the designer:

- makes the same decision about a component a second time;
- corrects the agent on something the rules do not cover;
- accepts a design that goes against a written rule, on purpose. The rule may be out of date;
- gives a reason that would hold for every use of the component ("a banner never has two actions,
  because then neither is the next step").

A remark about their own taste is a preference (§2), not a rule. The test: would another designer on
this product have to follow it?

*From candidate to proposal.* Candidates are noted in `<product>/docs/rule-candidates.md`, with the
designer's words, the frame, and the date, without mentioning it. Then:

- A candidate is offered **once it has held**: it was applied again and the designer left it alone, or
  the designer stated it as a decision.
- It is offered **at the end of a piece of work**, never in the middle: one line per candidate, at most
  three at a time, most useful first. "This looks like a rule for the banner: *never two actions*.
  Propose it?"
- **Yes** → the agent writes the proposal. **Not now** → it stays a candidate and is not offered again
  until it comes up again in the work. **No** → it is removed.
- Nothing is ever sent without the designer's yes to that proposal.

*A proposal* states one rule as a sentence, why it beat the alternative, one example that passes and
one that fails (described, or as a link to the frames), and the frame or comment that prompted it. It
is written in the words of roles, not of code. Where the codebase has its own bar for a rule, that bar
applies. The designer writes the wording; whoever owns the examples and the code adds those.

*Delivery.* Code-led: a pull request on the codebase that holds the rules, opened through IGNE Sync,
reviewed by the people who own that codebase. Until IGNE Sync does this, the proposal is saved in
`<product>/docs/rule-proposals/` and the designer passes it on. Otherwise: the agent makes the change in
the product's `AGENTS.md` or the component's description once the designer agrees, and logs a §.

The implementation card (§7) is the behaviour part of a component's rules. Where the rules live in a
codebase, the card's content is proposed there the same way.

**IGNE Sync** is the Figma plugin and service that carries out this section. Its source ships with this
workflow and it is installed as a **development plugin**: `setup` walks the designer through importing
it in Figma desktop. No Figma plan requirement, and IGNE controls when it changes. Because nothing
updates it automatically, the workflow checks the installed version against the shipped one at the
start of any token work, and at most once a week otherwise, and offers the update steps when it is
behind. The plugin carries a
version number that the workflow can read.

## 9. Conformance and done

**A Figma file conforms** when its pages match §5 and the layout check reports zero errors.

- The agent checks structure **the first time it touches a file** in a session, read-only.
- If the file does not conform, the agent says what differs and **recommends the `figma-restructure`
  skill**. It does not restructure on its own, and it does not refuse to work: the designer chooses to
  restructure now, later, or to record the file as a deliberate exception in the product's `AGENTS.md`.
- **Two depths.** *Light touch* adds the missing pages, renames existing pages to `Legacy · <name>` and
  wraps loose frames in sections where they stand; nothing leaves its page, so links, prototypes and
  comments keep working. *Full sort* also moves content to `Screens`, `Workbench`, `Icebox` and
  `Components`. Light touch is the default and already makes a file conform.
- **Restructuring** always runs as: read-only report → a mapping (each existing page and loose frame →
  its new place) → the designer's go → a named version of the file as the way back → the move → the check again. Nothing is deleted: pages that
  predate the structure become `Legacy · <name>`. Prototype links are listed before any move and
  rewired after. Comments travel with their frames. Shared files: tell the people who use the file first.

**A task is done** when:

1. Every frame was screenshotted and checked: nothing clips or overlaps, copy fits, numbers agree across
   frames, and it matches the source of truth.
2. Every frame on `Screens` has a notes card: what is parked (by Q number), API gaps or build notes,
   data provenance, § references.
3. Every new component with behaviour has an implementation card (§7).
4. The brief is current and decisions are in `DESIGN-DECISIONS.md`. Everything on the frames has an
   input named in the brief; what has none is parked in the open-questions table, not designed (§6).
5. The layout check has zero errors and the audit is clean (unbound colours and spacing, default layer
   names, spacer elements, detached instances). The craft audit (`ui-craft`) has no blocking findings. The copy pass (`ui-copy`) is
   done on every frame with new or changed text.
6. It is committed (and pushed, where the repo has a remote), and the designer has a short summary: what
   changed, what to check, and the open questions as a table.

## 10. Skills

| Skill | Carries out | When |
|---|---|---|
| `setup` | §2 | Once per designer; again to change the profile |
| `new-project` | §3, §5 | A product has no folder yet |
| `domain-bank` | Stage 1 | The domain is unfamiliar |
| `design-task` | §4, all stages | Starting any design task |
| `behaviour` | §7 | A component needs behaviour defined |
| `ui-craft` | §6 | While designing, and to audit a design |
| `ui-copy` | §6 | Writing or checking any text in a design |
| `figma-build` | §5, §9 | Any work in Figma |
| `figma-prototype` | §4 stage 3, §7 | Wiring or repairing a clickable prototype in Figma |
| `figma-restructure` | §9 | A file does not conform |
| `tokens` | §8 | Exporting, importing or checking the token file |
| `wrap-up` | Stage 5, §9 | Work is accepted, or a session ends |
| `propose-change` | §11 | A designer wants something in the workflow to change |

In the kit: all of the above except `tokens`, which waits for IGNE Sync.

## 11. Changing this spec

- **One owner** edits the workflow repo. Other designers need no GitHub account.
- **Anyone proposes a change** with the `propose-change` skill. It asks what got in the way, checks the
  spec for what already covers it, and writes a short proposal: the problem with a real example, the
  section it touches, the suggested wording, and what it would change for others. The designer sends
  that text to the owner themselves; the skill does not post anywhere.
- The owner decides, edits the spec and the skills together, and raises the version at the top. Each
  designer's copy of the kit updates itself within a day (below).
- A rule changed in the moment by a designer for their own work is fine; it becomes everyone's rule only
  through a proposal.

**How a change reaches everyone.** A fix is only a fix once it is on every designer's machine, so the
kit does not rely on anyone remembering to update:

- The kit is installed as a copy of its repository, and every skill is linked to that copy, not copied.
- An always-on rule has the agent run the kit's update check at the start of each session. The check
  runs at most once a day, takes the latest version, links new skills and refreshes the always-on rules
  where `setup` wrote them. It is silent when nothing changed and says in one line what did.
- It never blocks work: with no connection it skips and tries again next session.
- Only the owner can change the repository, and only through a reviewed change. That matters because
  every designer's agent follows what the kit says.
- The profile, the preference log and everything in the designer's own folders are never touched by an
  update.

## 12. Open

| # | Question | Leaning |
|---|---|---|
| 1 | Design rules: how IGNE Sync shows and edits a component's rules, for a codebase that keeps them as pages with live examples | Show the rule sentences and prose; edit prose only; examples stay with the codebase's owners |
| 2 | Variables that live in a shared Figma library file, used by several product files | Sync the library file only; product files read from it |
