# Development Plan: apps (feat/physik-karte-welle0 branch)

*Generated on 2026-12-20 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Welle 0 des Physik-Epics lernapps/apps#376: Die Lernlandkarte Physik (`map/physik.yaml`) bekommt 7 neue Bausteine, bevor
die Explainer starten: `gleich-wechselstrom`, `beschleunigung`, `freier-fall`, `waagerechter-wurf`, `hebel`,
`rollen-flaschenzug`, `goldene-regel`. Dazu die Kanten `generator` und `transformator` → `gleich-wechselstrom`.
Nicht in diesem PR: Impuls, Kreisbewegung, Druck, Auftrieb (nur ein Kommentar in Issue #679).
Bedingungen: keine Id umbenannt oder entfernt, `probe.mjs` ohne neue Befunde, jeder Baustein mit Fundstelle, Checks grün.

## Key Decisions
### KD-01: Stufe und Kanten nach Beleg, nicht nach Vorschlag (Auftrag, 2026-12-20)
Stufe, `requires` und Wortlaut dürfen nach Beleg abweichen; jede Abweichung steht im PR und in `.vibe/research-physik.md` 7.3.
- `hebel`, `rollen-flaschenzug`: 9-10 (Voraussetzung `kraft-darstellen` ist 9-10; HE s2 und NW stimmen für 9-10).
- `gleich-wechselstrom`: 7-8 (BY Jg 8 gegen NW Jg 10; Gleichstand, früherer Band).
- `goldene-regel` in der Mechanik, ohne `requires energieerhaltung` (die Kante schlösse einen Zirkel Energie ↔ Mechanik; im Strang Energie gäbe es einen KD-23-Befund).

## Notes
- Quellen für die Fundstellen: KMK 2024, HE 2011, NW Heft 3411 (2019), BY LehrplanPLUS; SiLP NRW nur als Hinweis.
- Die Explainer-Entwürfe (`map/physik/explainer.md`, 109 Bausteine) bleiben unverändert; die Explainer-Arbeit startet nach dem Merge.
- Sandbox: `npm test` braucht Chromium (`npx playwright install chromium-headless-shell`) und ein Git ohne GPG-Signatur (`GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=commit.gpgsign GIT_CONFIG_VALUE_0=false`); 4 Tests scheitern auch auf `origin/main`.

## Explore
### Completed
- [x] Created development plan file
- [x] Karte, Skill `map-research`, Quellen (KMK, HE, NW, BY) gelesen; Fundstellen je Baustein gesucht

## Plan
### Completed
- [x] 7 Bausteine, Stränge, Stufen und Kanten festgelegt (KD-01)

## Code
### Completed
- [x] `map/physik.yaml` ergänzt
- [x] `probe.mjs physik`: 0 Zirkel, 0 Strangbefunde; `npm run build`, `npm run check` grün; `npm test` 185/190, die 4 Fehlschläge gibt es auch auf `origin/main`
- [x] Bericht in `.vibe/research-physik.md` 7

## Commit
### Tasks
- [ ] Commit, Push, PR (nicht als Entwurf), Kommentar in #679 zu Impuls, Kreisbewegung, Druck, Auftrieb

---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
