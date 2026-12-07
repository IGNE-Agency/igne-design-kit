---
name: setup
description: First-time setup of the IGNE design workflow for one designer, and the way to change it later. Checks git, Figma and the trackers (Jira, ProjectProject), asks how the designer likes to work and how much the AI should do, then writes their profile, their preference log and the always-on rules. Use when a designer starts with the kit, says "setup", wants to change their level or how they are asked or reported to, or when another skill finds no profile.
---

# Setup

Carries out spec §2. It works the same for any AI agent; say "AI" or "I", never a product name, when
talking about who does the work. Talk to the designer in their language. Keep it light: this is their first contact
with the workflow, and most of them are not technical. Never show a command without doing it for them.

**Files this skill owns** (all under the designer's home folder, never in a shared repo):

| File | Holds |
|---|---|
| `~/.igne-design/profile.md` | Their answers: level, when to ask, how to report, tools, own rules |
| `~/.igne-design/preferences.md` | What they show they prefer, learned while working |

## 0. First time or change?

If `profile.md` exists, this is a change: show the current answers as a short table, ask which one to
change, change only that, and skip to step 4. Never overwrite the preference log.

## 1. Check the tools — ask nothing yet

Check each, then show one table: tool · ready or not · what to do.

| Tool | How to check | When missing |
|---|---|---|
| **Git** | `git --version` | macOS: run `xcode-select --install`; tell them a system window will ask to install, and to click *Install* (a few minutes). Then check again |
| **Figma** | Call the Figma connector's identity tool | Tell them where to connect it in the agent they use (in Claude: Settings → Connectors → Figma). Required: without it there is no Figma work |
| **Jira** | Call the Atlassian connector's user tool | Same place → Atlassian. Needed only for products that use Jira |
| **ProjectProject** | Call a read tool on the `projectproject` connector | Same place → ProjectProject. Needed only for products that use it |
| **IGNE Sync plugin** | Not shipped yet: record "not installed" and say nothing more | — |

Both trackers are offered, so the designer can pick up any product. A missing tracker does not block
setup; note it and carry on. Which tracker a product uses is asked by `new-project`, not here.

## 2. Ask — two short rounds

Use multiple-choice questions, with the recommended option first. No more than what is below.

**Round one**

1. *Where do you work?* One design folder with a folder per product (recommended; ask which folder, or
   offer to create `~/design`) · A separate folder per product.
2. *How much should AI do?* Show the three levels with what each means in a normal week:
   - **Heavy** — AI writes the brief, prototypes, builds in Figma, checks and records. You steer and decide.
   - **Mixed** — AI writes the brief, prototypes, checks your frames and keeps the record. You build in Figma.
   - **Light** — You do the work. AI reviews, audits and answers questions when you ask.

Then show the *Who does what* table from `profile-template.md`, filled in for their level, and ask one
thing: *"Is there a row you want different?"* Change the rows they name. Most will say no.

**Round two**

3. *When should I ask you something?* Only at real forks, then keep going (recommended) · Before each
   stage · Whenever unsure.
4. *How do you want reports?* Short with a table (recommended) · Detailed. And: Nederlands · English.
5. *Any rules of your own already?* Free text, or skip. Say once, plainly: *"You can skip this. I pay
   attention to your feedback while we work and learn your preferences from it. They are kept in a file
   you can read and change."* This is the only time the preference log is explained unasked.

## 3. Write

1. **Profile** → `~/.igne-design/profile.md`, from `profile-template.md`.
2. **Preference log** → `~/.igne-design/preferences.md`, from `preferences-template.md`, only if
   it does not exist yet. Rules given in question 5 go in the profile, not here.
3. **Always-on rules**, where they will be read in every session:

   | They work | Write the rules block to |
   |---|---|
   | In one design folder | `<folder>/AGENTS.md`, the file most agents read |
   | Per product | The global instructions file of the agent in use |

   The rules block is the kit's `rules/ALWAYS-ON.md` (the kit is at `~/.igne-design/kit/`). Its last rule tells the agent, in plain words, to
   read the profile and the preference log, so it works with any agent.

   Agents read `AGENTS.md` by convention, so folder mode needs nothing more. Do not create a second
   instructions file next to it. Only if the agent in use turns out not to load `AGENTS.md` (ask it what
   it has loaded), add a one-line file in its own format that points at `AGENTS.md`.

   If the target file already exists, add the block between `<!-- igne-design:start -->` and
   `<!-- igne-design:end -->` and leave everything else untouched. On a later run, replace only what is
   between the markers.
4. **Git**, design-folder mode only: if the folder is not a repository, `git init`, add a `.gitignore`
   (`.DS_Store`), and make a first commit. No remote, no account. Per-product folders get this from
   `new-project`.

## 4. Finish

Tell them, in a few lines: what is ready, what is still to connect (if anything), where their profile
is, and one first thing to try, for example *"Tell me about a product you are working on and I will set
up its folder."* Then stop; do not start a task they did not ask for.

## Later runs by other skills

- **Kit update** → at most once a week (keep the date of the last check in the profile's *Tools* table),
  run `git -C ~/.igne-design/kit fetch` and compare with what is installed. If the kit has a newer
  version, say so in one line with what changed (the spec's version line and the commit titles) and
  offer to update: `sh ~/.igne-design/kit/install.sh` (it pulls the kit and links any new skills). Never update without a yes, and never in
  the middle of a task.

- **No profile found** → another skill offers `/setup` once, and otherwise works at the Mixed level,
  asking only at real forks.
- **Rules block older than the kit's** (compare the version in the first line of the block with
  `rules/ALWAYS-ON.md`) → offer to refresh it. The profile and the log are never touched by a refresh.
- **Tool check** → the IGNE Sync version is checked at the start of token work and at most once a week
  (spec §8).
