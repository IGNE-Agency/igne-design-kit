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

## Screens
1. **<Screen name>** — purpose; key content; states (empty / many / error).
2. …

## Open questions (for the ticket / product team)
- [ ] Question — assumption used meanwhile.

## API-gaps (code-led) · Build notes (Figma-led)
- Code-led: field / behaviour the design needs that the API doesn't have.
- Figma-led: data, integrations or rules a future build must provide.
