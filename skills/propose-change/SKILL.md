---
name: propose-change
description: Turn a designer's frustration or idea about the design workflow into a clear, short proposal for the kit's owner. Use when a designer says a rule, skill, check or template gets in the way, is missing, or should work differently; when they say "this should be in the kit" or "can we change how…"; or when a technical trap was found that other designers will hit too. Also holds the owner's steps for applying a proposal.
---

# Propose a change

Carries out spec §11. One person owns the kit; everyone can propose. A good proposal is small, concrete,
and easy to say yes or no to.

## For the designer

### 1. Hear what got in the way
Ask for the moment it happened, in their words: what they were doing, what the workflow made them do, what
they wanted instead. One real example beats a general complaint. Do not argue for the current rule.

### 2. Check what already exists
Read the spec and the skill involved. It is often one of these, and then no proposal is needed:

| It turns out to be | Then |
|---|---|
| Already covered, but the agent did not follow it | Follow it now. If a skill's wording caused the miss, that wording is the proposal |
| The designer's own taste | Their preference log or profile. Not a proposal |
| True for one product only | That product's `AGENTS.md`. Not a proposal |
| A setting they can change | `setup` |
| Something every designer would hit | A proposal. Continue |

Say which it is in one line. If they still want to propose it, write the proposal.

### 3. Write it
From `proposal-template.md`, one page at most. Their words where possible. The suggested wording is
concrete: the sentence or step as it should read, not "make this clearer". Say honestly what it would
change for other designers, including what gets worse.

A **technical trap** (something in Figma or a tool that behaves unexpectedly) is the shortest kind: what
happened, how to reproduce it, the workaround.

### 4. Hand it over
- Save it as `~/.igne-design/proposals/<date>-<slug>.md` and show it in full, ready to copy.
- Tell them who the owner is (the kit's `README.md` names them) and that sending it is theirs to do, by
  whatever channel they normally use.
- If a messaging tool is connected, offer to prepare the message as a draft. Sending needs their explicit
  go, like anything that leaves the workspace.
- Until the owner decides, nothing changes in the kit. If the designer wants to work their way meanwhile
  in their own work, that is allowed (spec §11); note it in their profile.

## For the owner

When a proposal arrives:

1. **Read it against the spec.** Does it change a rule (spec), a procedure (a skill), a default
   (`ui-craft`), or setup? Is it one designer's taste dressed up as a rule?
2. **Decide:** accept, accept in part, or decline, with one line of reason that goes back to the proposer.
3. **Apply an accepted one in one change:** the spec and every skill that restates or relies on it,
   together. Raise the spec's version; add the trap to `figma-build/gotchas.md` if it is one.
4. **Check the rest still agrees:** search the kit for the old wording.
5. **Publish** through a pull request. Each designer's kit offers the update at its next weekly check; if the
   always-on rules changed, raise their version too, so `setup` offers the refresh.
