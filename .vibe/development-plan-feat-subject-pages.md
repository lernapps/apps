# Development Plan: apps (feat/subject-pages branch)

*Generated on 2026-12-09 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Sub-issue lernapps/apps#1298 of epic #1296: subject pages `/apps/subject/<id>/` (de, en), a start page with search and subject
tiles, ways to the learning map for creators (`/build/`, search without match), `schemas/reserved.js` gets `subject` and `map`.
Works autonomously (instruction of the epic session); issue and epic are the specification.

## Key Decisions
- Reuse `map.byApp[id].place` etc. from sub-issue 1; nothing new in `lib/map.js` except a pure `subjectGroups` function (tested).
- One compact card macro variant (`appCard(app, compact)`); each card carries hidden `data-comps` (name, band, strand) for the scripts.
- `finden.js` handles the start page (tiles/results grouped by subject); new `fach.js` handles a subject page (tabs, search, series filter).
- Series filter uses the entries' `series.title` until #1299 lands; no series page link yet.
- `?fach=<name>` on the start redirects to the subject page (script) — without JS the subject tiles are the way.
- Map gaps link: `/map/<subject>/#luecken` handled by `map.js` (activates the gap filter).

## Notes
- `npm ci` needed; build takes ~1 min with network.

## Explore
### Tasks

### Completed
- [x] Created development plan file
- [x] Read epic, issue, mock-up prototype, current index/finden/components/map data

## Plan
### Tasks
- [x] Design as in Key Decisions

### Completed
*None yet*

## Code
### Tasks
- [ ] lib/map.js subjectGroups + tests
- [ ] data: map.subjectPages, catalog tiles
- [ ] src/subject.njk, components, de/en texts
- [ ] index.njk + finden.js rework, fach.js
- [ ] build.njk step, search no-match link, reserved.js
- [ ] README, docs, llms.njk
- [ ] e2e tests; npm test/build/check
- [ ] Browser check de/en, 360px/desktop, keyboard, no-JS

### Completed
*None yet*

## Commit
### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*



---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
