# Vorschlag: `intro` als Kasten auf der ersten Lernseite

Stand: Entwurf, nichts umgesetzt. Betrifft `lernapps/app-templates` (Runtime) und `lernapps/tooling` (Skills, Prüfregel).

## Verhalten

Auf der ersten Lernseite (`firstContentPage`, `render.ts`) zeigt die Runtime unter dem Titel einen Kasten
„Worum geht es?“ mit dem `intro` aus `src/app.yaml`. Der Kasten ist ein `<details open>`: offen, weil „Loslegen“
dort landet und die Startseite überspringt; Lernende können ihn zuklappen. Auf allen anderen Seiten fehlt er.
Die Startseite zeigt das `intro` weiter wie bisher.

## Änderungen in app-templates

- `runtime/explainer/render.ts`, Fall `page` (nicht `recap`): vor `pageContents` den Kasten ausgeben, wenn
  `page` die Seite von `firstContentPage(site)` ist.
- `runtime/explainer/messages/de.json` und `en.json`: Schlüssel `introBox` („Worum geht es?“ / „What is this about?“).
- `runtime/explainer/explainer.css`: Stil `.explainer-intro-box` (wie `.explainer-recap`, aber ruhiger).
- `explainer.v1.schema.json`, `$defs/app/properties/intro`, `description`:
  „What the learner needs from the first page on: what the app explains, for whom, and its setting (characters,
  material), in two to four sentences. Shown on the start page and in a box above the first learning page.
  Prerequisites from the map belong on a recap page, not here.“
- Tests in `test/explainer-navigation.test.ts`: Kasten auf der ersten Lernseite, nicht auf Folgeseiten, nicht auf
  `recap`-Seiten; bei App ohne Lernseite (nur `recap`) auf der ersten Seite.

## Änderungen in tooling (Skills)

In `skills/archetypes/lernapps-explainer/references/structure.md`, Abschnitt „A recap page“, und kürzer in
`lernapps-explainer-design/SKILL.md`:

> `intro` in `src/app.yaml` introduces the app's own world: setting, characters and material that every page may
> use, in two to four sentences. The start page shows it, and a box above the first learning page repeats it,
> because the catalog's “Loslegen” skips the start page. A recap page repeats prerequisites from the learning map
> and is skipped as well, so setting, characters and material never go there; write them in `intro`.

Prüfregel `recap-no-setting` (Warnung): Meldung verweist auf `intro`.

## Offen

- Gilt der Kasten auch für die erste Seite jedes Kapitels (`chapter.summary`)? Vorschlag: nein, erst später.
- Länge von `intro`: Warnung ab etwa 600 Zeichen?
- Die fünf Fälle `put-in-app-intro` im Audit (`summary.json`) hängen an dieser Änderung.
