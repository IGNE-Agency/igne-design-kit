# Installing the IGNE design kit

This file is written for an AI agent. A designer asked you to install the kit; do the steps for them and
explain in plain words what you are doing. They are probably not technical. Never show a command without
running it for them.

## What you are installing

A design workflow: a specification (`SPEC.md`), a few always-on rules (`rules/`), and skills (`skills/`)
that carry it out. It is plain files. Nothing runs in the background and nothing is sent anywhere.

## The short way

If you can run shell commands, this one line does steps 1 to 3 below; then continue at step 4:

```
curl -fsSL https://raw.githubusercontent.com/IGNE-Agency/igne-design-kit/main/install.sh | sh
```

It links the skills into the skills folders it recognises. If yours is not among them, run it with
`IGNE_SKILLS_DIR=<your skills folder>` set, or do step 3 by hand.

## Steps

1. **Git.** Check `git --version`. Missing on macOS: run `xcode-select --install` and tell the designer a
   system window will ask to install; they click *Install* and wait a few minutes.

2. **Fetch the kit** into the designer's home folder:
   ```
   git clone https://github.com/IGNE-Agency/igne-design-kit.git ~/.igne-design/kit
   ```
   If `~/.igne-design/kit` already exists, this is an update: run `git -C ~/.igne-design/kit pull --ff-only`
   and skip to step 4.

3. **Make the skills available to yourself.** Each folder in `~/.igne-design/kit/skills/` is one skill
   with a `SKILL.md`. Link each one (a symbolic link, not a copy, so updates arrive with a pull) into the
   folder you load personal skills from:

   | Agent | Skills folder |
   |---|---|
   | Claude Code | `~/.claude/skills/` |
   | Another agent | Its own personal skills folder; check your documentation. If you have no skills mechanism, read `~/.igne-design/kit/skills/<name>/SKILL.md` directly whenever the always-on rules name a skill |

   If a skill with the same name already exists there and is not a link to this kit, do not overwrite it:
   tell the designer and ask which one to keep.

4. **Run setup.** Load the `setup` skill and follow it. It checks the tools, asks the designer five
   questions about how they like to work, and writes their profile and the always-on rules.

5. **Confirm.** Tell the designer in a few lines what is installed, where (`~/.igne-design/`), and how to
   remove it (delete that folder, the links from step 3, and the rules block `setup` wrote between its
   two markers).

## Updating

The kit keeps itself current. Always-on rule 10 has you run `sh ~/.igne-design/kit/install.sh update` at the
start of each session: it checks at most once a day, pulls the kit, links new skills, and refreshes the
always-on rules where `setup` wrote them. To update on request, run `sh ~/.igne-design/kit/install.sh`.
