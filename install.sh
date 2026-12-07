#!/bin/sh
# IGNE design kit — install or update.
#
#   curl -fsSL https://raw.githubusercontent.com/IGNE-Agency/igne-design-kit/main/install.sh | sh
#
# What it does: puts the kit in ~/.igne-design/kit (a git clone) and links its skills into the
# skills folder of the AI agents it finds. Running it again updates the kit.
# It never uses sudo, never overwrites a skill that is not its own, and sends nothing anywhere.
#
#   sh install.sh uninstall      remove the links and the kit; your profile and preferences stay
#
# Optional settings:
#   IGNE_SKILLS_DIR=<folder>     link the skills into this folder as well
#   IGNE_KIT_REPO=<url or path>  fetch the kit from somewhere else (for testing)

set -eu

REPO="${IGNE_KIT_REPO:-https://github.com/IGNE-Agency/igne-design-kit.git}"
HOME_DIR="${HOME:?HOME is not set}"
KIT="$HOME_DIR/.igne-design/kit"
MODE="${1:-install}"

say()  { printf '%s\n' "$*"; }
step() { printf '\n%s\n' "$*"; }
# Show a path the way people write it: ~/… in place of the full home folder.
short() { case "$1" in "$HOME_DIR"/*) printf '~/%s' "${1#"$HOME_DIR"/}" ;; *) printf '%s' "$1" ;; esac; }

# The skills folders of the agents on this machine. One folder per line.
skills_dirs() {
  [ -n "${IGNE_SKILLS_DIR:-}" ] && say "$IGNE_SKILLS_DIR"
  [ -n "${CLAUDE_CONFIG_DIR:-}" ] && [ -d "$CLAUDE_CONFIG_DIR" ] && say "$CLAUDE_CONFIG_DIR/skills"
  [ -d "$HOME_DIR/.claude" ] && say "$HOME_DIR/.claude/skills"
  [ -d "$HOME_DIR/.agents" ] && say "$HOME_DIR/.agents/skills"
  [ -d "$HOME_DIR/.codex" ]  && say "$HOME_DIR/.codex/skills"
  return 0
}

# True when $1 is a link that points into this kit.
is_ours() {
  [ -L "$1" ] || return 1
  case "$(readlink "$1")" in "$KIT"/skills/*) return 0 ;; *) return 1 ;; esac
}

if [ "$MODE" = "uninstall" ]; then
  step "Removing the IGNE design kit"
  skills_dirs | sort -u | while IFS= read -r dir; do
    [ -d "$dir" ] || continue
    for link in "$dir"/*; do
      if is_ours "$link"; then rm "$link"; say "  removed link  $(short "$link")"; fi
    done
  done
  if [ -d "$KIT/.git" ]; then rm -rf "$KIT"; say "  removed kit   $(short "$KIT")"; fi
  say ""
  say "Done. Your profile and preferences in ~/.igne-design/ were left alone."
  say "The rules that setup wrote sit between two 'igne-design' markers in your AGENTS.md or"
  say "your agent's instructions file; remove that block by hand if you want it gone."
  exit 0
fi

if [ "$MODE" != "install" ]; then
  say "Unknown option: $MODE   (use no option to install or update, or: uninstall)"
  exit 2
fi

step "IGNE design kit"

# 1. Git
if ! command -v git >/dev/null 2>&1 || ! git --version >/dev/null 2>&1; then
  say "Git is needed and is not installed yet."
  if [ "$(uname -s)" = "Darwin" ]; then
    say "A window will open asking to install the developer tools. Click Install, wait a few"
    say "minutes until it finishes, then run this command again."
    xcode-select --install >/dev/null 2>&1 || true
  else
    say "Install git with your system's package manager, then run this command again."
  fi
  exit 1
fi

# 2. Fetch or update the kit
if [ -d "$KIT/.git" ]; then
  say "Updating the kit in $(short "$KIT")"
  before="$(git -C "$KIT" rev-parse HEAD)"
  if ! git -C "$KIT" pull --ff-only --quiet; then
    say "Could not update: the kit folder has local changes or no connection."
    say "Nothing was changed. Ask your AI agent to look at $(short "$KIT")."
    exit 1
  fi
  after="$(git -C "$KIT" rev-parse HEAD)"
  if [ "$before" = "$after" ]; then
    say "  already up to date"
  else
    say "  updated:"
    git -C "$KIT" log --format='    %s' "$before..$after"
  fi
elif [ -e "$KIT" ]; then
  say "$(short "$KIT") exists but is not the kit. Move it aside and run this again."
  exit 1
else
  say "Fetching the kit into $(short "$KIT")"
  mkdir -p "$HOME_DIR/.igne-design"
  git clone --quiet "$REPO" "$KIT"
fi

# 3. Link the skills
dirs="$(skills_dirs | sort -u)"
linked=0
skipped=""
if [ -z "$dirs" ]; then
  step "No AI agent folder was found, so no skills were linked."
  say "Paste this to your AI agent instead:"
  say "  Install the IGNE design kit: follow $(short "$KIT")/INSTALL.md"
else
  step "Linking the skills"
  # Read the folder list from a here-document so the counters survive the loop.
  while IFS= read -r dir; do
    [ -n "$dir" ] || continue
    mkdir -p "$dir"
    for skill in "$KIT"/skills/*/; do
      name="$(basename "$skill")"
      target="$dir/$name"
      if is_ours "$target"; then
        ln -sfn "$KIT/skills/$name" "$target"
      elif [ -e "$target" ] || [ -L "$target" ]; then
        skipped="$skipped
  $(short "$target")"
        continue
      else
        ln -s "$KIT/skills/$name" "$target"
      fi
      linked=$((linked + 1))
    done
    say "  $(short "$dir")"
  done <<LIST
$dirs
LIST
fi

if [ -n "$skipped" ]; then
  step "Left alone, because a different skill with the same name is already there:$skipped"
  say "Rename or remove those if you want the kit's version, then run this again."
fi

# 4. What next
version="$(sed -n 's/^> \*\*\(Draft [0-9.]*\).*/\1/p' "$KIT/SPEC.md" | head -n 1)"
step "Ready. ${version:+Kit version: $version.}"
if [ -f "$HOME_DIR/.igne-design/profile.md" ]; then
  say "Your profile is already set up. Start a new session with your AI agent to use the update."
else
  say "Next: open your AI agent, start a new session, and type:"
  say ""
  say "    /setup"
  say ""
  say "It asks a few questions about how you like to work. About five minutes."
fi
