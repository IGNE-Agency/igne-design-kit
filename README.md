# IGNE design kit

How we do design work at IGNE, written down so that you and your AI agent work the same way every time.
The kit gives your agent a shared process, a tidy way to organise Figma files and project folders, and a
sense of what good UI looks like. You stay the designer: you steer, give feedback and make every decision.

It works with any AI agent that reads `AGENTS.md` and skills. You do not need a GitHub account.

**In this README:** [Install](#install) · [Your first ten minutes](#your-first-ten-minutes) ·
[How a piece of work goes](#how-a-piece-of-work-goes) · [What you can ask for](#what-you-can-ask-for) ·
[How much AI does](#how-much-ai-does) · [Where things live](#where-things-live) ·
[What always holds](#what-always-holds) · [It learns how you work](#it-learns-how-you-work) ·
[Changing the kit](#changing-the-kit)

## Install

Open the Terminal app, paste this line and press Enter:

```sh
curl -fsSL https://raw.githubusercontent.com/IGNE-Agency/igne-design-kit/main/install.sh | sh
```

Then open your AI agent, start a new session and type `/setup`.

- **Updates arrive by themselves.** Once a day, at the start of a session, your AI agent checks for a
  newer version, installs it and tells you in one line what changed. To update right now, run the same
  line again.
- **Remove:** `sh ~/.igne-design/kit/install.sh uninstall`. Your profile and preferences are kept.
- **What it does:** fetches the kit into `~/.igne-design/kit` and links its skills into your agent's skills
  folder. No administrator password, nothing runs in the background, nothing is sent anywhere. You can
  read [`install.sh`](install.sh) first.
- **Prefer to let your AI do it?** Paste this to your agent: *Install the IGNE design kit from
  https://github.com/IGNE-Agency/igne-design-kit — follow its INSTALL.md.*

## Your first ten minutes

1. **Type `/setup`.** It checks that Figma and your ticket tools (Jira, ProjectProject) are connected and
   tells you how to connect any that are not.
2. **Answer five questions:** where you keep your work, how much the AI should do, when it should ask you
   things, how you like reports, and whether you have rules of your own. You can change any answer later
   by typing `/setup` again.
3. **Start a product.** Say *"Set up a new project for <product>"*. It creates the product's folder and
   asks whether there is code for it, which Figma file it uses, and where its tickets live.
4. **Start designing.** Say *"Let's work on <ticket or idea>"*.

## How a piece of work goes

Every task moves through the same five stages. You decide when a stage is finished; the AI never accepts
work on your behalf.

| # | Stage | What happens | You decide |
|---|---|---|---|
| 1 | **Understand** | The ticket, the existing design or code, and the domain are read. You get a short brief: what is known and what is missing. Nothing is assumed: you are asked, and what you cannot answer yet is parked for the team | That nothing blocks the direction |
| 2 | **Explore** | Two or three concrete directions, with trade-offs and a recommendation | Which direction |
| 3 | **Prototype** | Only when behaviour is the question (a flow, an interaction, motion): a clickable prototype with variants | Which variant |
| 4 | **First iteration** | Real frames in Figma on the `Workbench` page, built from the product's components | Accept it, or give feedback for another round |
| 5 | **Accepted** | The frames move to `Screens`, each with a notes card. Decisions are logged, checks are run | Done |

Feedback can be short: *"too playful"*, *"doesn't fit the app"*. The AI acts on it and shows the result.
What you did not choose is never thrown away; it moves to the `Icebox`.

**Designs are kept simple on purpose.** The AI designs what you asked for and no more, and it never makes
things up. Where something is missing it asks you; what you cannot answer yet is parked and comes back at
the end of the session as a list of questions for the team. If you want a feature, ask for it: the AI
does not add one because it seems useful.

A small fix (a label, a spacing tweak) skips straight to stage 4.

## What you can ask for

You do not need to remember command names; say what you want. The names are there if you prefer them.

| You want to | Say something like | Skill |
|---|---|---|
| Set up, or change how the AI works with you | *"Setup"* · *"I want to build the frames myself from now on"* | `/setup` |
| Start on a new product | *"Set up a new project for …"* | `/new-project` |
| Design something | *"Let's work on PD-43"* · *"Redesign the invoice overview"* | `/design-task` |
| Understand an unfamiliar domain | *"Build up the domain knowledge for this product"* | `/domain-bank` |
| Have a design checked | *"Audit these frames"* · *"What would you improve here?"* | `/ui-craft` |
| Have the text checked or rewritten | *"Check the copy on these screens"* · *"This reads like AI wrote it"* | `/ui-copy` |
| Define how a component behaves | *"Work out the motion for this banner"* | `/behaviour` |
| Make a Figma prototype feel real | *"Wire this flow as a prototype"* · *"The prototype jumps to the top"* | `/figma-prototype` |
| Tidy up an existing Figma file | *"Restructure this file"* | `/figma-restructure` |
| Finish up | *"I accept this"* · *"Let's wrap up"* | `/wrap-up` |
| Change something in the kit | *"This rule gets in my way"* | `/propose-change` |

`figma-build` is used automatically whenever the AI works in a Figma file.

## How much AI does

You choose a level in `/setup`, and can change single stages or override it for one task (*"build this one
yourself"*, *"leave this one to me"*).

| Level | The AI | You |
|---|---|---|
| **Heavy** | Writes the brief, prototypes, builds in Figma, runs the checks, keeps the record | Steer, give feedback, decide |
| **Mixed** | Writes the brief, prototypes, checks your frames, keeps the record | Build the frames in Figma |
| **Light** | Reviews, audits and answers questions when you ask | Do the work |

The rules of the workflow are the same at every level.

## Where things live

**Your work** is in a folder on your own computer, one folder per product:

```
<product>/
  AGENTS.md             what the AI needs to know: source of truth, tickets, Figma file, visual language
  DESIGN-DECISIONS.md   numbered log of what was decided and why
  BEHAVIOUR.md          how things move and respond in this product
  docs/specs/           one brief per task
  domain/               what we know about the product's domain
  prototypes/           clickable prototypes
```

The folder keeps its own history with git, so earlier versions of briefs and decisions are never lost.
The AI takes care of that; you do not need to learn git.

**Every Figma file** has the same pages, in this order:

| Page | For |
|---|---|
| `Read me` | What the file is and how to read it, for clients as well as the team |
| `Foundations` · `Components` | The design system |
| `Workbench` | All new work starts here |
| `Screens` | Accepted work only, with a notes card under each frame |
| `Icebox` | Everything replaced or not chosen. Always last |

On a page, work sits in sections: **to the right is the next step, downwards is an alternative.**

**Each product has one source of truth**: its code, or its Figma file. Never both. If there is code, the
code wins and Figma mirrors it; if there is no code yet, the Figma file is the truth.

**The kit itself** and your personal settings are in `~/.igne-design/`:

| File | Holds |
|---|---|
| `kit/` | This kit. Do not edit; updates replace it |
| `profile.md` | Your answers from `/setup` |
| `preferences.md` | What the AI has learned about how you like things |

## What always holds

- **Nothing is deleted.** Not in Figma, not in your folder. Replaced work goes to the Icebox.
- **You decide.** Picking a direction, accepting work and moving it to `Screens` are yours.
- **It asks before anything leaves your workspace**: posting to a ticket, sending a message, publishing.
- **Code is read-only.** The AI reads a product's code to match it; it never changes it.
- **Real data, never invented.** Real codes, amounts and names where they exist; anything illustrative is
  labelled; numbers agree across all frames.
- **Auto layout, no spacers**, and every colour and spacing value comes from the design system.

## It learns how you work

The AI pays attention to your feedback. When a remark says something about your taste beyond the frame in
front of you (*"never put a small label above a heading"*, *"this type is too small for me"*), it quietly
notes it. The next time the situation comes up it does it your way, and if you are happy with that, it
keeps the preference.

It does this without interrupting you. Everything it has noted is in `~/.igne-design/preferences.md`, which
you can read and edit, and you can always ask *"what have you learned about my preferences?"*.

Your preferences rank above the kit's own defaults, and below what a product's design system has decided.

## Changing the kit

The kit is meant to improve. If a rule gets in your way, a step is missing, or you hit something in Figma
that others will run into too, say so: *"I want to propose a change"*. The AI first checks whether it is
really a personal preference or something for one product (those it can record right away), and otherwise
writes a short proposal for you to send to the owner.

**Owner:** Wouter Missler.

## Status

In progress. Everything here is a draft that has not yet been used on real work in this form, so expect
rough edges and tell the owner about them. Two parts wait for IGNE Sync, the tool that will keep Figma
and code in step: the `tokens` skill and the plugin's install guide.

## For the curious

| Path | What |
|---|---|
| [`SPEC.md`](SPEC.md) | The full workflow specification: stages, structure, design principles, behaviour, tokens, what "done" means |
| [`rules/ALWAYS-ON.md`](rules/ALWAYS-ON.md) | The few rules the AI follows in every session |
| [`skills/`](skills/) | The procedures, one folder per skill |
| [`skills/ui-craft/`](skills/ui-craft/) | What makes UI good, and the habits that make it look generated |
| [`skills/ui-copy/`](skills/ui-copy/) | How the text in a design is written and checked, and the smells that make it read as generated |
| [`INSTALL.md`](INSTALL.md) · [`install.sh`](install.sh) | Installation, for an AI agent and as a script |

The craft rules were informed by [Impeccable](https://impeccable.style) by Paul Bakaus, the interface
skills by [Jakub Krehel](https://interfaces.dev/magazine/skills) and the UI skills by
[Emil Kowalski](https://aiforui.dev/skills). The copy smells started from
[LLM UI Smells](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb) by birep.
