# Copy smells

The ways generated UI text gives itself away, each with its fix. Read it with the string list from
`copy-check.js` beside it. ⚙︎ = the script flags it; the rest needs reading.

Each of these is fine when the brief or the product's voice asks for it. They are smells because they
get reached for when nothing asked. The test is the same every time: **does this string do something for
the person, or does it only show that someone wrote it?**

The visual habits (gradients, cards in cards, the default moods) are in `ui-craft/tells.md`.

## 1. Leakage — the builder's context on the user's screen

What was said *to* the designer shows up as text *for* the user.

- The brief or the pitch: *Eén platform voor de hele keten.* · *Geen gedoe, geen kleine lettertjes.*
- The build: *Wordt lokaal in je browser verwerkt.* · *Gekoppeld via de API.*
- The system's state instead of the person's: *Je upload staat in de wachtrij.* · *Nog niet verwerkt.*
- The data model as a label: *3 contacten opslaan als bekende relatie* (a field, `relation: known`).
- The design process: *Nieuw*, *Vernieuwd*, *Variant B*, a rule from the ticket quoted on the screen.

**Fix:** read each string as the person doing the task. Do they care? If not, delete it. True, but in
system words? Say what it means for them: *We controleren je bestand. Dat duurt ongeveer een minuut.*

## 2. Marketing voice in a working product ⚙︎

Screens that read like a landing page.

- Words: *naadloos, moeiteloos, krachtig, slim, intuïtief, ontdek, ervaar, alles-in-één, in één
  oogopslag* · *seamless, effortless, powerful, unlock, supercharge, elevate, empower, streamline*.
- Formulas: *Niet zomaar een dashboard, maar jouw cockpit.* · *Jouw tempo. Jouw voortgang.*
- A welcome with a slogan: *Welkom terug, Lisa! Klaar voor een productieve dag?*

**Fix:** literal nouns and verbs. *Facturen* instead of the welcome. *Wijs toe, volg en verstuur.*
instead of *Haal meer uit je team.* If nothing literal is left to say, the string was not needed.

## 3. Saying it twice

- A subtitle that restates the title: *Contracten* / *Beheer hier al je contracten.*
- A hint that repeats the button: `[Referentie toevoegen]` *Voeg een referentie toe waarvan je de waarde kent.*
- A section intro above a form whose labels already say it.

**Fix:** delete the second one. If the first was not clear, rename it (`[Bekende waarde toevoegen]`, no
sentence).

## 4. An instruction as a label

A disabled button that reads `[Selecteer regels om te exporteren]`; a placeholder that reads *Typ hier je naam*.

**Fix:** the button keeps its action (*Exporteren*) and is disabled; the reason sits where the choice is
made (*Geen regels geselecteerd*, by the table). Or the button stays enabled and answers on click.

## 5. Eyebrows and tactical furniture ⚙︎

A small uppercase or monospace line above every title: *01 — OVERZICHT*, *// INSTELLINGEN*, *MODULE · ACTIEF*.

**Fix:** remove it. An overline stays only when it carries what the title does not: *Stap 2 van 3*, or
the kind of item in a mixed list.

## 6. A status for the normal state

*Actief* on an account that is always active, *Geverifieerd* next to the product's own logo, *Live*,
*Gesynchroniseerd*, *Zojuist bijgewerkt* on a page that does not change.

**Fix:** a status shows what deviates or is under way (*Verbinding verbroken*, *Bezig met versturen · 3
van 12*). Normal and permanent: no badge.

## 7. Decoration in text ⚙︎

Emoji before titles and bullets, exclamation marks, capitals for emphasis, a dash for a dramatic pause,
a sparkle or *AI* on anything that suggests something.

**Fix:** none of them in UI text. Emphasis comes from the layout. AI features read as an ordinary
suggestion shown with its source (`ui-craft/tells.md`).

## 8. Reassurance nobody asked for

*Geen zorgen, je gegevens zijn veilig.* · *Dit duurt maar een minuutje.* · *Je kunt dit later altijd aanpassen.*

**Fix:** keep it only where the person is about to do something they cannot undo or whose cost they do
not know. Then state the fact: *Je kunt de einddatum later wijzigen. Het tarief niet.*

## 9. Chat in the interface ⚙︎

*Oeps!*, *Helaas…*, *Top!*, *Gelukt!*, *Even geduld…*, *Let op:* in front of something that is not a warning.

**Fix:** say the thing. *Opgeslagen.* · *Bestand te groot. Maximaal 10 MB.*

## 10. Vague where it matters ⚙︎

*Er is iets misgegaan.* · *Ongeldige invoer.* · *Item*, *Gegevens*, *Klik hier*, *Meer info*, *Weet je
het zeker?*

**Fix:** name the thing, the cause and the next step, in the domain's own word: *Deze factuur is al
betaald en kan niet meer worden gewijzigd.* An unknown cause is allowed; then say what the person can do.

## 11. Translated English ⚙︎

*Succesvol opgeslagen* · *Alsjeblieft probeer opnieuw* · *Je bent helemaal klaar!* · Title Case On Buttons.

**Fix:** write it the way a Dutch colleague would say it across the desk: *Opgeslagen* · *Probeer het
opnieuw* · *Klaar*.

---

## Quick check

| Check | Passes when | Red flag |
|---|---|---|
| Motivation | Every string orients, reports or directs | "It looked empty without it" |
| Whose words | The person's task, the domain's terms | Brief, stack, queue, field names |
| Voice | Literal nouns and verbs | *Naadloos, moeiteloos, ontdek, krachtig* |
| Once | Each thing is said one time | Title + subtitle, button + hint |
| Labels | Buttons name their action | *OK*, an instruction on a disabled button |
| Status | Only what deviates or is under way | *Actief*, *Live*, *Geverifieerd* by default |
| Errors | Cause + next step, at the field | *Er is iets misgegaan* |
| Consistency | One word per thing; *je* or *u*; one format | *Verwijderen* here, *Wissen* there |
