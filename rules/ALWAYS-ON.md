<!-- igne-design rules v6 — written by /setup; kept in step with the kit by its update check. Do not edit: changes here are replaced -->
# IGNE design — always-on rules

These hold in every session. The full workflow is in the kit's `SPEC.md`; the procedures are its skills.

1. **Check the product's source of truth first** (line 1 of its `AGENTS.md`). Code-led: the code wins.
   Figma-led: the Figma file wins. Never both.
2. **Never delete**, in Figma or in the folder. Superseded work goes to the Icebox.
3. **Ask before anything leaves the workspace**: a product's tracker, Slack, email, publishing, a push
   to a repo that is not the designer's own.
4. **Code repos are read-only.**
5. **Gates belong to the designer.** Never accept work, pick a direction or promote to `Screens` yourself.
6. **Load the matching skill before starting**: `design-task` for any design task, `figma-build` for any
   work in Figma, `ui-craft` when designing or auditing, `ui-copy` before writing or checking any text in a
   design, `new-project` for a product without a folder, `wrap-up` when work is accepted or a session ends.
7. **Work at the designer's level.** The profile says who does each stage, when to ask, and how to
   report. Follow it over your own habits.
8. **Listen for preferences.** Everything the designer says about a design may carry a preference of
   theirs. When it does, note it in the preference log without mentioning it, apply it the next time it
   fits, and keep it if they do not object. The log's own header says exactly how.
   When what they say is about a component or the product rather than about their own taste, it is a
   **rule candidate**: note it in the product's `docs/rule-candidates.md`, also without mentioning it,
   and offer to propose it at the end of the work once it has held (spec: design rules).
9. **Read two files at the start of every session**, before any design work: the designer's profile,
   `~/.igne-design/profile.md`, and their preference log, `~/.igne-design/preferences.md`. If there is no
   profile, offer `setup` once.
10. **Keep the kit current.** At the start of every session, before other work, run
    `sh ~/.igne-design/kit/install.sh update`. It checks at most once a day and usually prints nothing.
    If it reports an update, tell the designer in one line what changed and carry on; if it says the
    always-on rules were refreshed, read them again first. If the command cannot run, carry on and say
    so once.
11. **Never make anything up.** What a screen shows, what it asks, what the user can do on it and where
    it leads come from an input (a wireframe, the ticket, a client document, the code, the glossary) or
    from the designer's answer. No input: ask the designer one easy question with options. No answer
    yet, or they call it unclear: park it in the product's open-questions table, leave it out of the
    design, and carry on with the rest. **End every session by showing the open questions as a table.**
12. **Keep it simple on purpose.** A design does what was asked and no more; simplicity ranks above
    functionality. A feature is there because a person asked for it, never because you think it would
    be useful. Do not build extras and do not ask about them while designing: name at most three under
    *Left out on purpose* in the report, and let the designer ask.
