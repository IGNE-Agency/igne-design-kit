# <Topic> — design brief

Source of truth: <code (repo) | Figma (file key)> · Date: YYYY-MM-DD · Ticket: <tracker + key> (+ related) · Figma: <file key>, Workbench section "<name>"
Status: <exploring | direction chosen (§N) | accepted>

## Goal
What the user must be able to do, and how we'll know it works (one or two sentences).

## Facts & constraints
- *Code-led:* what the code/API does today (cite file paths). What it can't store → **API-gap**.
- *Figma-led:* which components/screens this builds on; what the client documents say (cite `docs/`).
- Domain facts that shape the design (cite `domain/…`). Real example data with sources.
- Fixed things: viewport, shell, components available, language.

## Decisions
- Direction chosen and why (→ `DESIGN-DECISIONS.md` §N).

## Inputs
- What this task is designed from: wireframe (link + frame), ticket, client document (`docs/…`), code, glossary.
- Answers the designer gave: YYYY-MM-DD — question → answer.

## Screens
Only what an input covers. Each part names its input; a part without one is parked, not listed here.
1. **<Screen name>** — purpose; states (empty / many / error).
   - Shows: … (← input)
   - Asks: … (← input)
   - Actions: … (← input)
   - Leads to: … (← input)
2. …

## Parked
- Q<N> — what is left out of which screen until it is answered. The question itself is in the
  open-questions table in `DESIGN-DECISIONS.md`.

## API-gaps (code-led) · Build notes (Figma-led)
- Code-led: field / behaviour the design needs that the API doesn't have.
- Figma-led: data, integrations or rules a future build must provide.
