# IGNE design kit

How design work runs at IGNE: one specification, and the skills that carry it out. Written for any AI
agent that reads `AGENTS.md` and skills.

## Install

Open the Terminal app, paste this line and press Enter:

```sh
curl -fsSL https://raw.githubusercontent.com/IGNE-Agency/igne-design-kit/main/install.sh | sh
```

Then open your AI agent, start a new session and type `/setup`. It asks a few questions about how you
like to work; about five minutes.

- **Update:** run the same line again. The kit also checks for a newer version about once a week and
  offers to update.
- **Remove:** `sh ~/.igne-design/kit/install.sh uninstall`. Your profile and preferences are kept.
- **What it does:** fetches the kit into `~/.igne-design/kit` and links its skills into your agent's skills
  folder. No administrator password, nothing runs in the background, nothing is sent anywhere. You can
  read [`install.sh`](install.sh) first.
- **Prefer to let your AI do it?** Paste this to your agent: *Install the IGNE design kit from
  https://github.com/IGNE-Agency/igne-design-kit — follow its INSTALL.md.*

## Status

In progress. Everything here is a draft that has not been used on real work in this form yet.

**Owner:** Wouter Missler. Proposals for changes go to the owner (`propose-change`).

## What is here

| Path | What |
|---|---|
| `install.sh` | The install command: fetch or update the kit and link its skills |
| `INSTALL.md` | The same steps, written for an AI agent to carry out |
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
