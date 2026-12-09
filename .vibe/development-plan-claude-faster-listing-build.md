# Development Plan: apps (main branch)

*Generated on 2026-12-09 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Der Bau auf `main` nach einem reinen Listing-Commit (`entries/<id>.yaml`) soll schlanker und schneller werden (`pages.yml`, Actions in lernapps/tooling). Heute rund 570 s je Lauf, Ziel rund 150 bis 200 s. Kein Pull Request ohne Auftrag des Owners.
## Key Decisions
- Teil-Bau der Seite (Frage 4) wird zurückgestellt: spart höchstens 30 s, Risiko veralteter Ausgaben.
- Umfang der Arbeit: nur A und B; C (Sparse-Deploy) bleibt weg, Vorschauen und `start/` bleiben unberührt (Owner, 9.12.).
- A braucht Code, nicht nur YAML: Mit `fetch-depth: 1` fehlt der Commit `before` immer, und der heutige Rückfall `git fetch --unshallow origin` holt wieder alle Zweige samt `gh-pages`. Der Rückfall holt künftig nur die beiden Commits.
- B: neuer Umfang `entries` zwischen `docs` und `all`, ohne Voreinstellung (andere Repos ändern sich nicht); `apps` schaltet ihn mit `lernapps.changes.entries` ein. Er gilt nur, wenn alle geänderten Dateien Plan, Docs oder Einträge sind; jede andere Datei ergibt `all`.
- B Ausnahmen: `entries/mathe-arithmetik.yaml` und `entries/typonaut.yaml` werden in `lernapps.changes.all` eingetragen, weil `entry-limits.test.mjs` und `start-url.test.mjs` genau diese Dateien lesen.
- Die Tests prüfen den Code der Prüfregeln an Fixtures, nicht beliebige Einträge. Die Einträge prüft weiter `npm run check` im Bau; am Pull Request zusätzlich `listing.yml`.
- Die 38 Vorschauen unter `pr-preview/` gehören alle zu offenen Pull Requests; Aufräumen bringt nichts.

## Notes
Messung, 10 erfolgreiche Pushes auf main (6. bis 9.12.2026), Sekunden, Mittel (Spanne):
- changes 252 (197 bis 500); davon Checkout 251
- build 64 (51 bis 77), parallel zu test
- test 211 (165 bis 258)
- deploy 108 (68 bis 145)
6 der 10 Läufe ändern nur `entries/**`, 4 nur Tooling-Pins. Alle 6 Listing-Läufe führten `npm test` aus.

Belege (Lauf 48240185420, Logs):
1. `changes.yml` ruft `actions/checkout` mit `fetch-depth: 0` auf; das holt `+refs/heads/*` samt Verlauf, also auch `gh-pages` (263.530 Dateien, davon 248.599 in pr-preview/, Repo 4,7 GB): 05:59:30 bis 06:03:37 = 247 s. Die Einstufung braucht nur `git diff --name-only before after` (changes/changes.ts, `eventFiles`/`rangeFiles`); bei Push reichen die Bäume der beiden Commits, bei Pull Request der Merge-Base.
2. `changes.ts` kennt nur none, docs, all. `entries/**` ist weder Plan noch Docs, also `all`: code=true, `npm test` läuft. Konfigurierbar über `lernapps.changes` in package.json (none, docs, all, kind); ein neuer Umfang "entries" bräuchte eine Änderung in tooling.
3. `site-deploy` nutzt JamesIves/github-pages-deploy-action: Fetch gh-pages 26 s, Checkout 263k Dateien 53 s, rsync 5 s, Umschalten/Commit rund 9 s, `worktree remove` 45 s; zusammen 139 s. Rund 125 s hängen an den 248k Vorschaudateien, die die Action mit-auscheckt und wieder löscht.
4. Teil-Bau: nicht lohnend (siehe Key Decisions).

Hinweis der Session zum Epic #1296 (nachgeprüft mit `gh api .../actions/runs?branch=gh-pages`, 9.12.2026): Jeder Push auf gh-pages startet "pages build and deployment"; ein neuer Lauf bricht den laufenden ab. Von 11:14 bis 11:35 UTC wurden 6 Läufe in Folge abgebrochen, der letzte erfolgreiche war von 10:44; erfolgreiche Läufe dauern 4 bis 11 min. Folge: Vorschauen und Katalog hängen hinter gh-pages her. Bei A und B nicht gelöst: weniger Pushes auf gh-pages (Zusammenfassen von Vorschau- und Deploy-Pushes) wäre eine eigene Maßnahme. Zweiter Befund: `listing` am Pull Request mit vielen Einträgen (#1301: 34) liefert vereinzelt 503; Wiederholen bei 503 in lernapps/tooling.

Zweiter Hinweis der Epic-Session (9.12., 13:27 UTC, nachgeprüft): Der Pages-Lauf 48306992132 (12:57, Stand nach Merge von #1302) ist nach zwei Versuchen fehlgeschlagen ("Timeout reached" im Schritt Deploy nach 600 s); das Artefakt `github-pages` ist 333.640.209 Bytes groß. Live ist der Stand von 12:37 (Lauf 48303569557). Das ist ein anderer Engpass als die Bauzeit: Die Größe von gh-pages (Vorschauen 248k Dateien, Kopien unter start/) entscheidet über die Verteilung. A und B lösen das nicht; als eigene Maßnahme zu klären: Vorschauen und/oder Kopien aus dem Pages-Artefakt nehmen, Pushes auf gh-pages bündeln.

Stand nach Merge von lernapps/apps#1308 (9.12., 16:55 UTC): Die 40 Vorschauen der offenen Update-PRs des Bots wurden mit einem Commit von gh-pages entfernt (ff0c9861c5; Dateien 290.854 auf 27.824; es bleiben pr-799 und pr-1308). Der Push lief mit `-c core.hooksPath=/dev/null`, weil der Pre-Push-Hook von apps für diesen Push abstürzte. Ursache (nachträglich geklärt): 263.030 Pfade passen nicht in die Argumentliste (E2BIG), und `result.stderr` fehlt bei einem Startfehler. Behoben im selben Pull Request: der Hook übergibt dem Klassifizierer die Refs auf Standard-Eingabe (`--pushed`). Zu prüfen: Dauer des nächsten "pages build and deployment" und der Deploy von pages.yml auf main (Lauf von 16:55).

Vorschlag (Ersparnis geschätzt): A) changes ohne vollen Klon (-200 bis 240 s); B) Umfang "entries" ohne `npm test`, `npm run check` (schema) und `listing.yml` bleiben (-210 s); C) Deploy mit Sparse-Checkout ohne pr-preview/ und start/ oder eigenem Schritt (-80 bis 110 s). Alle drei Änderungen liegen in lernapps/tooling (gilt für alle Sites), danach Pin in apps anheben.

## Explore
### Tasks
- [x] Läufe messen (10 Läufe)
- [x] changes.yml, site-check, site-deploy lesen und mit Logs belegen
- [x] Owner entscheidet über Maßnahmen A, B, C und den Zuschnitt der Plan-Phase

### Completed
- [x] Created development plan file

## Plan
### Tasks
Zwei Repositories, je ein Zweig, je eine eigene Plan-Datei (AGENTS.md beider Repos).

**lernapps/tooling** (Zweig `feat/changes-shallow-entries`, eigener `.vibe`-Plan)
- [x] A1 `changes/changes.ts`: Rückfall `unshallow` ersetzen durch ein gezieltes Nachladen. Push: `git fetch --no-tags --depth=1 origin <before> <after>` genügt (Diff der beiden Bäume). Pull Request: `--depth=100`, dann `--depth=1000`, zuletzt `--unshallow` jeweils nur mit den beiden Commits, nie mit allen Zweigen. Ist `before` nicht mehr da (Force-Push), bleibt das Ergebnis `all`.
- [x] A2 `.github/workflows/changes.yml`: `fetch-depth: 0` auf `1`; Kommentar anpassen.
- [x] A3 `test/changes.test.ts`: flacher Klon mit zweitem Zweig; nach der Einstufung fehlen dessen Objekte (es wurde nur nachgeladen, was der Diff braucht); Push, Pull Request mit weitem Merge-Base, fehlender Commit.
- [x] B1 `changes/changes.ts`: `Scope` um `entries`; `Rules.entries` (Voreinstellung leer), Konfigschlüssel `entries` in `lernapps.changes`; `classify`: alle Dateien in none, docs oder entries und mindestens eine in entries ergibt `entries`; `runs("entries", kind)` ergibt code=false, site=true (nur wo das Repo eine Site prüft).
- [x] B2 `changes/site-pre-push.ts`: Schritte für `entries` wie für `docs` (Bau und Prüfung, ohne Tests vor dem Push).
- [x] B3 `src/usage.ts` (CHANGES_USAGE), Kopfkommentare in `changes.ts` und `changes.yml`, die Beschreibungen der Ausgabe `scope` in `app-check`, `app-publish`, `app-preview` ("none, docs, entries oder all"; nur `all` prüft die App).
- [x] B4 Tests in `test/changes.test.ts` und `test/changes.e2e.test.ts`: reiner Eintrag, Eintrag mit Docs, Eintrag mit Code (all), unbekannter Schlüssel, App-Art (nichts läuft).
- [x] T Tooling-Prüfungen laufen lassen (`npm test`, `npm run check`), Zweig pushen; Pull Request nur auf Wunsch des Owners.

Stand 9.12.: Tooling umgesetzt auf Zweig `feat/changes-shallow-entries` (Commit cf97e9c, gepusht, 54 Testdateien und 749 Tests grün, `vp check` ohne Fehler; die neuen Tests für A schlagen mit dem alten Code fehl). Kein Pull Request.

Reihenfolge für apps: Zuerst muss der Tooling-Zweig auf `main` von lernapps/tooling (nach Pull Request und Merge), dann der Pin. C1 und C2 gehören in einen Commit: Das alte Tooling lehnt den unbekannten Schlüssel `entries` in `lernapps.changes` mit einem Fehler ab.

**lernapps/apps** (Zweig `claude/faster-listing-build`, nach dem Tooling-Commit)
- [ ] C1 `package.json`: `lernapps.changes` mit `entries: ["entries/*.yaml"]` und `all: ["entries/mathe-arithmetik.yaml", "entries/typonaut.yaml"]`.
- [ ] C2 Pins auf den neuen Tooling-Commit heben (`package.json`, `package-lock.json`, `pages.yml` zweimal, `TOOLING_REF` im Hook) so, wie es "Update lernapps building blocks" tut.
- [ ] C3 Kommentar in `pages.yml` ergänzen (Umfang `entries`); die Bedingungen der Jobs ändern sich nicht: `test` wird bei code=false übersprungen, `deploy` nimmt "skipped" an.
- [ ] C4 Messen: die ersten Listing-Läufe auf `main` nach dem Merge mit den Zahlen von heute vergleichen (Erwartung: `changes` rund 25 s statt 252 s, kein `test`; Lauf rund 190 s statt 570 s).

**Risiken und Gegenmaßnahmen**
- Eine Änderung an `lernapps/tooling` gilt für alle Sites; Wirkung erst nach dem Anheben des Pins in einem Repo. B ist ohne Konfiguration wirkungslos.
- Fehler in A würden alle Pull Requests als `all` einstufen (sicher, nur langsam), nie fälschlich als `entries`.
- Direkter Push auf `main` mit kaputtem Eintrag: `npm run check` im Bau fängt Schema und `lernapps-check`; die Listing-Regeln prüft `listing.yml` nur am Pull Request.

### Completed
- [x] Maßnahmen A und B vom Owner bestätigt, C zurückgestellt

## Code
### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*

## Commit
### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*



---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
