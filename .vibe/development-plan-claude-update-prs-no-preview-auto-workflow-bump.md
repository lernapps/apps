# Development Plan: apps (claude/update-prs-no-preview-auto-workflow-bump branch)

*Generated on 2026-12-09 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
1. Keine Vorschau (gh-pages `pr-preview/pr-<n>/`) für die Update-PRs des Publishers (`update/<id>`).
2. Ein Update, das in einem Workflow der App nur den Bezug auf einen lernapps-Workflow/eine lernapps-Action auf einen
   Commit hochzieht (Beispiel lernapps/apps#1294), darf ohne Review gemergt werden.

## Key Decisions
- Kriterium für Aufgabe 1: Autor `lernapps-publisher[bot]` UND Branch `update/*`. Beides steht beim Start fest; das
  Label `review` setzt update.yml erst nach `gh pr create` (Race, daher kein Filter darauf). Nur in lernapps/apps,
  keine Änderung an lernapps/tooling nötig.
- `closed` läuft weiter (bestehende Vorschau wird entfernt); offene PRs mit schon vorhandener Vorschau behalten sie
  unverändert, bis der PR schließt. Der erforderliche Check `site` kommt aus pages.yml und ist nicht betroffen.
- Aufgabe 2, Ursache bei #1294: Die alte Seite hat `@v0.24.0 # v0.23.4` (Tag, von `lernapps update` geschrieben), die
  neue `@<sha> # v0.24.1`; das ist weder nur ein Kommentar noch der Commit des Tags der Gegenseite. Neue Regel
  (`isPinBump`): gleiche `uses: lernapps/<repo>/<pfad>@`-Zeile, neu 40-stelliger sha, alt sha oder Release-Tag
  `vX[.Y[.Z]]`; sonst gleiche Zeilen, gleiche Zeilenzahl.
- Owner-Entscheidung 9.12.2026 (zusätzlich auto): (a) `isToolingRefBump`: nur der Wert in `tooling-ref: "<tag>"` ändert
  sich (gleiche Einrückung, Quotes, Kommentar), neu `vX.Y.Z`, alt `vX.Y.Z` oder Commit. (b) `devcontainerBump`: nur der
  `sha256`-Digest in `"image": "ghcr.io/lernapps/devcontainer:<tag>@sha256:<digest>"`, sonst keine Zeile anders.
  (c) `skillsLockChanges`: nur `computedHash` (64 hex) und `version` (X.Y.Z) vorhandener Skills; `skillPath`, `source`,
  `sourceType`, neue/entfernte Skills, andere Felder bleiben `review`. Grundlage: Diffs von #1286, #1273, #1261, #1260, #1248.

## Notes
Stichprobe 40 offene Bot-PRs: vorher 6 `auto`, nachher 15 (Basis = Commit aus dem Compare-Link, nicht der Replay-Baum).
Nach der Regel: #1294, #1293, #1304, #1305, #1306 bekommen `auto` (direkter Vergleich der Commits).

## Explore
### Tasks
- [x] pr-preview.yml, preview-cleanup.yml, site-preview und changes.yml gelesen
- [x] #1294 reproduziert (`review`) und Ursache gefunden

### Completed
- [x] Created development plan file

## Plan
### Tasks
- [x] Bedingung in `build` von pr-preview.yml; Regel `isPinBump` in update-kind.mjs; Tests, Doku

### Completed
- [x] Plan

## Code
### Tasks
- [x] Umsetzung und Tests (test/publish.test.mjs)

### Completed
- [x] Code

## Commit
### Tasks
- [x] Erweiterung (a)-(c) umgesetzt, Tests ergänzt
- [ ] npm test, npm run check, npm run build; Commit; Push

### Completed
*None yet*

---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
