#!/bin/sh
# IGNE design kit — install, update or remove.
#
#   curl -fsSL https://raw.githubusercontent.com/IGNE-Agency/igne-design-kit/main/install.sh | sh
#
# What it does: puts the kit in ~/.igne-design/kit (a git clone), links its skills into the skills
# folder of the AI agents it finds, and keeps the always-on rules that setup wrote in step with the kit.
# It never uses sudo, never overwrites a skill that is not its own, and sends nothing anywhere.
#
#   sh install.sh                install, or update now and say what happened
#   sh install.sh update         the daily check: silent unless something changed; does nothing if it
#                                already checked in the last 20 hours. Add --force to check anyway
#   sh install.sh uninstall      remove the links and the kit; your profile and preferences stay
#
# Optional settings:
#   IGNE_SKILLS_DIR=<folder>     link the skills into this folder as well
#   IGNE_KIT_REPO=<url or path>  fetch the kit from somewhere else (for testing)

set -eu

REPO="${IGNE_KIT_REPO:-https://github.com/IGNE-Agency/igne-design-kit.git}"
HOME_DIR="${HOME:?HOME is not set}"
BASE="$HOME_DIR/.igne-design"
KIT="$BASE/kit"
STAMP="$BASE/.last-update-check"
RULES_TARGETS="$BASE/rules-targets"     # written by setup: the files that hold the rules block, one per line
START_MARK='<!-- igne-design:start -->'
END_MARK='<!-- igne-design:end -->'
MODE="${1:-install}"
FORCE="${2:-}"

say()  { printf '%s\n' "$*"; }
step() { printf '\n%s\n' "$*"; }
# Show a path the way people write it: ~/… in place of the full home folder.
short() { case "$1" in "$HOME_DIR"/*) printf '~/%s' "${1#"$HOME_DIR"/}" ;; *) printf '%s' "$1" ;; esac; }
version() { sed -n 's/^> \*\*\(Draft [0-9.]*\).*/\1/p' "$KIT/SPEC.md" 2>/dev/null | head -n 1; }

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

# Link every skill of the kit into every skills folder; remove links to skills the kit no longer has.
# Sets: LINK_DIRS (folders used), SKIPPED (name clashes left alone).
LINK_DIRS=""
SKIPPED=""
link_skills() {
  dirs="$(skills_dirs | sort -u)"
  [ -n "$dirs" ] || return 0
  while IFS= read -r dir; do
    [ -n "$dir" ] || continue
    mkdir -p "$dir"
    for link in "$dir"/*; do
      if is_ours "$link" && [ ! -d "$link" ]; then rm "$link"; fi   # skill was removed from the kit
    done
    for skill in "$KIT"/skills/*/; do
      name="$(basename "$skill")"
      target="$dir/$name"
      if is_ours "$target"; then
        ln -sfn "$KIT/skills/$name" "$target"
      elif [ -e "$target" ] || [ -L "$target" ]; then
        SKIPPED="$SKIPPED
  $(short "$target")"
      else
        ln -s "$KIT/skills/$name" "$target"
      fi
    done
    LINK_DIRS="$LINK_DIRS
  $(short "$dir")"
  done <<LIST
$dirs
LIST
}

# Replace the rules block (between the two markers) in every file setup wrote it to, when the kit's
# rules changed. Everything outside the markers is left exactly as it is. Sets RULES_REFRESHED.
RULES_REFRESHED=""
refresh_rules() {
  [ -f "$RULES_TARGETS" ] || return 0
  [ -f "$KIT/rules/ALWAYS-ON.md" ] || return 0
  while IFS= read -r file; do
    [ -n "$file" ] && [ -f "$file" ] || continue
    grep -qF "$START_MARK" "$file" && grep -qF "$END_MARK" "$file" || continue
    tmp="$file.igne-tmp"
    awk -v start="$START_MARK" -v end="$END_MARK" -v rules="$KIT/rules/ALWAYS-ON.md" '
      index($0, start) { print; while ((getline line < rules) > 0) print line; close(rules); inside = 1; next }
      index($0, end)   { inside = 0 }
      !inside          { print }
    ' "$file" > "$tmp"
    if cmp -s "$file" "$tmp"; then
      rm "$tmp"
    else
      cp "$file" "$file.igne-backup"
      mv "$tmp" "$file"
      RULES_REFRESHED="$RULES_REFRESHED
  $(short "$file")"
    fi
  done < "$RULES_TARGETS"
}

# Bring the clone up to date. Sets CHANGES (commit titles, empty when nothing changed).
# Returns 1 when it could not update (offline, or local changes in the kit folder).
CHANGES=""
pull_kit() {
  before="$(git -C "$KIT" rev-parse HEAD)"
  GIT_TERMINAL_PROMPT=0 git -C "$KIT" -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=8 \
    pull --ff-only --quiet 2>/dev/null || return 1
  after="$(git -C "$KIT" rev-parse HEAD)"
  [ "$before" = "$after" ] || CHANGES="$(git -C "$KIT" log --format='  %s' "$before..$after")"
  return 0
}

# ---------------------------------------------------------------- uninstall
if [ "$MODE" = "uninstall" ]; then
  step "Removing the IGNE design kit"
  skills_dirs | sort -u | while IFS= read -r dir; do
    [ -d "$dir" ] || continue
    for link in "$dir"/*; do
      if is_ours "$link"; then rm "$link"; say "  removed link  $(short "$link")"; fi
    done
  done
  if [ -d "$KIT/.git" ]; then rm -rf "$KIT"; say "  removed kit   $(short "$KIT")"; fi
  rm -f "$STAMP"
  say ""
  say "Done. Your profile and preferences in ~/.igne-design/ were left alone."
  say "The rules that setup wrote sit between two 'igne-design' markers in your AGENTS.md or"
  say "your agent's instructions file; remove that block by hand if you want it gone."
  exit 0
fi

# ---------------------------------------------------------------- update (the daily check)
# Quiet by design: an agent runs this at the start of a session. It prints only when something changed.
# It never fails a session: offline or a problem means "try again next time".
if [ "$MODE" = "update" ]; then
  [ -d "$KIT/.git" ] || { say "The IGNE design kit is not installed. See its README for the install line."; exit 0; }
  if [ "$FORCE" != "--force" ] && [ -f "$STAMP" ] && [ -n "$(find "$STAMP" -mmin -1200 2>/dev/null)" ]; then
    exit 0
  fi
  old="$(version)"
  if ! pull_kit; then exit 0; fi
  : > "$STAMP"
  link_skills
  refresh_rules
  if [ -n "$CHANGES" ] || [ -n "$RULES_REFRESHED" ]; then
    new="$(version)"
    if [ "$old" != "$new" ]; then say "IGNE design kit updated: $old → $new"; else say "IGNE design kit updated ($new)"; fi
    [ -n "$CHANGES" ] && say "$CHANGES"
    [ -n "$RULES_REFRESHED" ] && say "The always-on rules changed and were refreshed in:$RULES_REFRESHED" \
      && say "Read them again now; they apply from this session on."
    [ -n "$SKIPPED" ] && say "Left alone (a different skill with the same name exists):$SKIPPED"
  fi
  exit 0
fi

if [ "$MODE" != "install" ]; then
  say "Unknown option: $MODE   (use no option to install or update, or: update, uninstall)"
  exit 2
fi

# ---------------------------------------------------------------- install (or update now, out loud)
step "IGNE design kit"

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

if [ -d "$KIT/.git" ]; then
  say "Updating the kit in $(short "$KIT")"
  if ! pull_kit; then
    say "Could not update: no connection, or the kit folder has local changes."
    say "Nothing was changed. Ask your AI agent to look at $(short "$KIT")."
    exit 1
  fi
  if [ -z "$CHANGES" ]; then say "  already up to date"; else say "  updated:"; say "$CHANGES"; fi
elif [ -e "$KIT" ]; then
  say "$(short "$KIT") exists but is not the kit. Move it aside and run this again."
  exit 1
else
  say "Fetching the kit into $(short "$KIT")"
  mkdir -p "$BASE"
  git clone --quiet "$REPO" "$KIT"
fi
: > "$STAMP"

link_skills
if [ -z "$LINK_DIRS" ]; then
  step "No AI agent folder was found, so no skills were linked."
  say "Paste this to your AI agent instead:"
  say "  Install the IGNE design kit: follow $(short "$KIT")/INSTALL.md"
else
  step "Skills linked in:$LINK_DIRS"
fi
if [ -n "$SKIPPED" ]; then
  step "Left alone, because a different skill with the same name is already there:$SKIPPED"
  say "Rename or remove those if you want the kit's version, then run this again."
fi

refresh_rules
[ -n "$RULES_REFRESHED" ] && step "Always-on rules refreshed in:$RULES_REFRESHED"

v="$(version)"
step "Ready. ${v:+Kit version: $v.} From now on the kit keeps itself up to date."
if [ -f "$BASE/profile.md" ]; then
  say "Your profile is already set up. Start a new session with your AI agent to use the update."
else
  say "Next: open your AI agent, start a new session, and type:"
  say ""
  say "    /setup"
  say ""
  say "It asks a few questions about how you like to work. About five minutes."
fi
