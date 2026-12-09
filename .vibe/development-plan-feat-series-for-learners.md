# Development Plan: apps (feat/series-for-learners branch)

*Generated on 2026-12-09 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Lernapps/apps#1299 (sub-issue 3 of epic #1296): series for learners. Part A in the catalog: `series/<id>.yaml`
(`series.v1`), entries name `series: <id>`, the order is derived from the map (`lib/series.js`, same rule as
`neighbours`), a series page `/apps/series/<id>/`, and `/apps/next/<id>.json` per app. Parts B (runtime in
lernapps/app-templates) and the issue in lernapps/tooling follow once part A is pushed and reported.

## Key Decisions
- D1–D8 of the epic (#1296) are fixed. Order derived, not written; `series.part`/`of` go away.
- The rule "A before B" is `neighbours` of lib/map.js. To use it on the apps of one series only, its core is
  extracted as `link(subject, ownIds, otherIds)` and both use it (no second rule).
- `markdown-it` becomes a direct devDependency (pinned to the version Eleventy already brings: 14.3.3).
- `lib/series.js` keeps `compareApps`' job (catalog order) but sorts a series by its derived number.
- Owner texts: `summary` factual; `concept` left out.

## Notes
- Open: lernapps/tooling issue and Part B (lernapps/app-templates) wait on add_repo, which the permission check denied.
- Observed, not from this change: at 360 px the catalog start page overflows by 4 px (a Chemie card, 364 px right edge).
- Another session works on #1298 (feat/subject-pages) and touches de.js, en.js, reserved.js, components.njk: keep edits there small.
- Build without network access uses LERNAPPS_PAGES (see plan of the epic).

## Explore
### Tasks
- [x] Read both issues, lib/map.js, catalog.js, app.njk, components.njk, contract

### Completed
- [x] Created development plan file

## Plan
### Tasks
- [x] Schema series.js + JSON schema; entry.series = id; migrate 34 entries; series/*.yaml
- [x] lib/map.js: extract link core; lib/series.js: order, number, successors, next file
- [x] catalog.js: load series, checks, attach to apps; map.js untouched except neighbours reuse
- [x] Pages: series page de/en, `next/<id>.json`, card/app page link "Reihe · App i von n"
- [x] Texts de/en, reserved.js, contract, README, llms.njk, enter-llms.njk
- [x] Tests; browser check; push; message to orchestrator

### Completed
*None yet*

## Code
### Tasks
- [x] Implemented as planned (see Plan); merge of feat/app-place-on-map resolved in components.njk
- [x] Checked: npm test 157 pass / 1 skipped (Docker daemon) / 0 fail, build, check green; browser: series pages de/en 360 px and desktop, ?from=, no JS

### Completed
Part A done.

## Commit
### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*



---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
