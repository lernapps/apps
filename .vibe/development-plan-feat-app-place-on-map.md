# Development Plan: apps (feat/app-place-on-map branch)

*Generated on 2026-12-09 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Sub-issue 1 of epic lernapps/apps#1296 (#1297): show where an app stands on the learning map and replace the strip.
`lib/map.js` gets `place`, `neighbours`, `curricula` (pure, exported, tested); card and app page use them.
Decisions of the owner: see the epic and `.vibe/development-plan-claude-quirky-newton-sc1ov9.md`. Autonomous run (no stop at phase boundaries).
## Key Decisions
- Links of `neighbours` = number of competencies of the dependent app that require something of the other app (not edges); direction by the larger count; equal → neither.
- Locator cells: empty / light (1–3, outlined, 4.7:1 against white) / strong (4+). Strand line uses the strand when the app touches one strand, else the unit line.
- Locator turned: a column per strand, a row per grade band, as the map of the subject (Lageplan gedreht, Owner 2026-12-09). Mock-ups in `.vibe/mockups/` still show the old direction and are not changed. The big locator on the app page has no strand names and is a link to `/map/<subject>/`.
- The catalog link to the subject's map is a hidden `<p data-map-link>` per subject, shown by `finden.js`.

## Notes
*Additional context and observations*

## Explore
### Phase Entrance Criteria
- [x] Issues #1296 and #1297 read.

### Tasks

### Completed
- [x] Created development plan file
- [x] Read issues, plan, mock-up, `lib/map.js`, `src/_data/map.js`, card, app page

## Plan
### Phase Entrance Criteria
- [x] The scope is clear from the issue.

### Tasks

### Completed
- [x] Functions `place`, `neighbours`, `curricula`; texts de/en; macros `locator`, `placeLine`; section "Wo die App steht"; catalog link; docs

## Code
### Phase Entrance Criteria
- [x] Plan done.

### Tasks
- [x] Looked at card and app page in the browser (de/en, 360 px, desktop); fixed the wide locator at 360 px
- [x] `npm run build`, `npm run check` green; `npm test`: 3 link tests fail only without network to lernapps.net (ENOTFOUND), all others pass

### Completed
- [x] Implemented (see Plan)

## Commit
### Tasks
- [ ] *To be added when this phase becomes active*

### Completed
*None yet*



---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
