---
name: ui-copy
description: How to write and check the text in a design — titles, buttons, helper text, errors, empty states, dialogs, statuses, e-mails. Use whenever a frame gets new or changed user-facing text (so in every first iteration), when the designer says the copy is sloppy, generic or reads as generated, and for a copy-only pass over frames that exist. Holds where the voice comes from, how each element is worded, the list of copy smells, and a read-only copy check for Figma.
---

# UI copy

Carries out the copy principle of spec §6: **every string is motivated.** It tells the person where they
are, what happened, or what to do next, in their words. A string that does none of those is noise: cut
it. An empty spot is better than filler.

Copy goes sloppy for three reasons (the list: **`smells.md`**, next to this file):

1. **The average.** Unsteered, text drifts to the mean of every landing page: *naadloos, moeiteloos, ontdek*.
2. **Looking finished.** A subtitle under every title and a hint under every field look like effort.
3. **Leakage.** What the brief, the ticket, the code or the designer said ends up on the screen as if
   the user had asked.

Two uses, same rules:

- **Writing** — sections 1 to 3 before any text goes into a frame, section 4 before showing the frames.
- **Checking** — section 4 on frames that exist. On frames the designer built: report, do not fix unless asked.

## What wins

Same order as `ui-craft`: the designer's brief and feedback, then the product's own voice (its
`AGENTS.md`, its glossary, its existing text), then the designer's preference log, then this skill. A
product that has decided on a playful tone or on *u* is right for that product; it is not a finding.

## 1. Before writing — where the voice comes from

Read, do not invent:

1. **The product's `AGENTS.md` → `Voice & copy`**: language, form of address (*je* / *u*), tone, fixed
   terms, formats. No such section yet → derive it from the sources below, propose it to the designer in
   three lines, and add it once they agree.
2. **The source of truth** (spec §3):
   - *Code-led:* the app's message files. The same thing gets **the string the app already uses**.
     Existing screens are mirrored 1:1, smells included: flag those in the notes card, do not "fix" them
     in Figma. The rules below are for **new** strings.
   - *Figma-led:* the accepted frames on `Screens` and the text inside `Components`.
3. **The glossary.** Where `domain/shared/` exists it is leading for every term and its copy (spec §6);
   then the product's own `domain/`. One word per thing, everywhere, spelled their way.
4. **The brief.** Say in one sentence what the person does on this screen. If you cannot, the copy will
   fill up with fluff: go back to the brief, not to adjectives.

## 2. Writing — per element

The measured rules are in `ui-craft/floor.md` › Copy. This is how they come out per element. Examples are
Dutch; the rules hold in the product's language.

| Element | Write | Not |
|---|---|---|
| Page or section title | The thing, as a noun: *Contracten* | A greeting, a slogan, a title plus a subtitle that says it again |
| Button | Verb + object, what happens on click: *Contract opslaan* | *OK*, *Verzenden* for everything, an instruction on a disabled button |
| Dialog | Title = the action and its object as a question: *Contract 2026 verwijderen?* Body = the consequence. Buttons = that verb + *Annuleren*. Reversible actions act and offer undo instead | *Weet je het zeker?* · *Ja* / *Nee* |
| Helper text | Only what the label cannot carry: format, consequence, where to find it | The label again as a sentence. If the label needs explaining, rename the label |
| Placeholder | An example of the format: *06 12345678* | The label, or an instruction |
| Error | What is wrong + what to do, at the field: *Een postcode heeft 4 cijfers en 2 letters.* | *Ongeldige invoer*, *Er is iets misgegaan*, blame, a bare code |
| Empty state | What will be here + the one action that fills it | A joke, a pep talk, an illustration with no action |
| Confirmation | What was done, short: *Opgeslagen* | *Succesvol opgeslagen!* |
| Status or badge | Only a state that differs from normal or is under way, in the person's terms: *Wacht op akkoord* | *Actief* on something always active; the server's state (*In wachtrij*) |
| Overline or step label | Only if it adds what the title does not: *Stap 2 van 3* | A category, number or slogan stamped above every title |
| Link | Where it goes: *Bekijk alle facturen* | *Klik hier*, *Meer info* |
| E-mail | Subject = what it is. First line = what to do. One button | A greeting paragraph before the point |

The same action keeps the same words along its whole path: button → dialog title → confirmation
(*Contract verwijderen* → *Contract 2026 verwijderen?* → *Contract verwijderd*).

**Principles that are copy rules** (spec §6): codes are shown next to their description; AI features are
worded as an ordinary import, suggestion or check (`ui-craft/tells.md`); never invent a claim, a number
or a legal fact: uncertain ones get ⚠️ in the notes.

## 3. Dutch products

- ***je* or *u* per product, never both**: on one screen, across a flow, or between the UI and its e-mails.
- **Sentence case** everywhere: *Nieuw contract*, not *Nieuw Contract*. No capitals for emphasis.
- **Written as Dutch, not translated English.** *Opgeslagen*, not *Succesvol opgeslagen*; *Probeer het
  opnieuw*, not *Probeer het alsjeblieft later nog eens*. An English word only where the domain uses it.
- **No exclamation marks, no emoji, no dash as a breath**: *Ik heb een app — verder* becomes *Verder*.
- Dates, amounts and numbers in the product's own format (the app's formatter, or `Voice & copy`), the
  same on every frame.

Other languages: the same rules. The word lists in `copy-check.js` cover Dutch and English; add the
product's language there when it has one.

## 4. The copy pass

After building, before the frames are shown; and on its own when the designer asks for a copy check.

1. Run **`copy-check.js`** (next to this file) as a `use_figma` script with the page and the frame or
   section IDs. Read-only. It returns every visible string per frame, plus mechanical flags: marketing
   words, emoji, exclamation marks, dashes, capitals, leftover placeholder text, *je* and *u* mixed.
2. **Read the list, not the screenshot.** On the canvas the layout hides weak text. Of each string ask:
   - Whose words are these: the person's, or the brief's, the builder's, the system's?
   - Does it tell them where they are, what happened, or what to do next?
   - Would the screen lose anything without it? If not, it goes, and the layout closes the gap.
3. Go through **`smells.md`**. The script catches only the mechanical ones; leakage and saying it twice
   need reading.
4. **Across frames:** one word per thing, an action's wording follows its path, counts and names agree.
5. **Your own frames:** fix in place (a copy fix is an edit, not a replacement: `figma-build`), then
   screenshot: does it still fit? **The designer's frames:** report per frame: the string · the smell ·
   the suggested wording, or *remove*. Most harmful first, at most the ten that matter; say how many more.

A flag is a question, not a verdict: *krachtig* is right in a sentence about a magnet. Fix it, or be able
to say why it stays. What the brief or the product asked for is not a finding.

## 5. Recording

- A voice choice (form of address, a fixed term, a format) → the product's `Voice & copy`; a real
  decision also gets a § in `DESIGN-DECISIONS.md`. A term the shared glossary lacks is proposed to its
  owners, not added to it (spec §6).
- Notes card: illustrative copy is labelled; legal or factual text to verify gets ⚠️; text only the
  product team can supply is an open question for them, not for the designer.
- What the designer says about wording may carry a preference: note it the way the preference log says.
- A smell that keeps turning up and is not in `smells.md` → `propose-change`.

## Sources

Written for IGNE, in our own words. The starting point for `smells.md` was *LLM UI Smells & How to Avoid
Them* by birep (<https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb>).
