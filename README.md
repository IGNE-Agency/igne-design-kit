# IGNE design kit

How design work runs at IGNE: one specification, and the skills that carry it out. Written for any AI
agent that reads `AGENTS.md` and skills.

## Install

Paste this to your AI agent:

> Install the IGNE design kit from https://github.com/IGNE-Agency/igne-design-kit — follow its INSTALL.md.

It fetches the kit, makes the skills available, and asks you a few questions about how you like to work.

## Status

In progress. Everything here is a draft that has not been used on real work in this form yet.

**Owner:** Wouter Missler. Proposals for changes go to the owner (`propose-change`).

## What is here

| Path | What |
|---|---|
| `INSTALL.md` | How an AI agent installs and updates the kit |
| `SPEC.md` | The workflow specification (draft): stages, behaviour, token sync, conformance |
| `rules/ALWAYS-ON.md` | The few rules that hold in every session; `/setup` writes them where they are always read |
| `skills/setup/` | Draft skill: first-time setup, the personal profile and the preference log |
| `skills/design-task/` | The process for any design task, stage by stage, with the brief and notes-card templates |
| `skills/figma-build/` | How to work in a Figma file: structure check, layout check, audit, scripts and technical traps |
| `skills/new-project/` | Sets up a product's folder, `AGENTS.md`, decision log and Figma pages |
| `skills/domain-bank/` | Builds a product's domain knowledge bank from primary sources |
| `skills/wrap-up/` | The routine for accepted work and the end of a session |
| `skills/figma-restructure/` | Brings an existing Figma file into the standard structure, safely and only with the designer's go |
| `skills/behaviour/` | Defines how a component behaves: prototype, pick, implementation card, `BEHAVIOUR.md` |
| `skills/propose-change/` | Turns a designer's idea or frustration into a proposal for the owner; the owner's steps to apply one |
| `skills/ui-craft/` | Draft skill: the craft floor, habits to avoid, motion defaults, and how to audit a design |

Still to come: the `tokens` skill and the IGNE Sync install guide; both wait for IGNE Sync.
