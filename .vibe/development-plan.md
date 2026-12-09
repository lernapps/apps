# Development Plan: apps (main branch)

*Generated on 2026-12-09 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Der Bau auf `main` nach einem reinen Listing-Commit (`entries/<id>.yaml`) soll schlanker und schneller werden (`pages.yml`, Actions in lernapps/tooling). Heute rund 570 s je Lauf, Ziel rund 150 bis 200 s. Kein Pull Request ohne Auftrag des Owners.
## Key Decisions
- Teil-Bau der Seite (Frage 4) wird zurückgestellt: spart höchstens 30 s, Risiko veralteter Ausgaben.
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

Vorschlag (Ersparnis geschätzt): A) changes ohne vollen Klon (-200 bis 240 s); B) Umfang "entries" ohne `npm test`, `npm run check` (schema) und `listing.yml` bleiben (-210 s); C) Deploy mit Sparse-Checkout ohne pr-preview/ und start/ oder eigenem Schritt (-80 bis 110 s). Alle drei Änderungen liegen in lernapps/tooling (gilt für alle Sites), danach Pin in apps anheben.

## Explore
### Tasks
- [x] Läufe messen (10 Läufe)
- [x] changes.yml, site-check, site-deploy lesen und mit Logs belegen
- [ ] Owner entscheidet über Maßnahmen A, B, C und den Zuschnitt der Plan-Phase

### Completed
- [x] Created development plan file

## Plan
### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*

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
