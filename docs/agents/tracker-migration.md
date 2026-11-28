# Local Markdown to GitHub Issues migration

Migrated on 2026-11-28 after the user selected GitHub Issues and the default triage labels. Configuration uses the upstream English templates, with repository-specific additions to the tracker document.

## Identity mapping

| Former local identity | Authoritative GitHub issue | State at migration |
| --- | --- | --- |
| `.scratch/game-workflow-wayfinder-compat/map.md` | [#1](https://github.com/parkth1026/parking-game-skills/issues/1) | open |
| `.scratch/game-workflow-wayfinder-compat/issues/01-upstream-compatibility-research.md` | [#2](https://github.com/parkth1026/parking-game-skills/issues/2) | closed (completed) |
| `.scratch/game-workflow-wayfinder-compat/issues/02-compatibility-boundary.md` | [#3](https://github.com/parkth1026/parking-game-skills/issues/3) | open |
| `.scratch/game-workflow-wayfinder-compat/issues/03-atomic-skill-boundaries.md` | [#4](https://github.com/parkth1026/parking-game-skills/issues/4) | open |
| `.scratch/game-workflow-wayfinder-compat/issues/04-game-exploration-links.md` | [#5](https://github.com/parkth1026/parking-game-skills/issues/5) | open |
| `.scratch/game-workflow-wayfinder-compat/issues/05-tracker-triage-handoff.md` | [#6](https://github.com/parkth1026/parking-game-skills/issues/6) | open |
| `.scratch/game-workflow-wayfinder-compat/issues/06-verification-migration.md` | [#7](https://github.com/parkth1026/parking-game-skills/issues/7) | open |

## Preserved history and relationships

- One map, six native sub-issues in original order, and nine native blocked-by relationships were read back and verified.
- Original research assignee and resolution were preserved; the resolution was imported as a GitHub comment before closing the research issue as completed. [Imported resolution](https://github.com/parkth1026/parking-game-skills/issues/2#issuecomment-7233290896).
- All five unresolved decision tickets remain open and unassigned. No new decision was claimed or answered.
- The only startable, unassigned child is [#3](https://github.com/parkth1026/parking-game-skills/issues/3), corresponding to former local ticket 02. Query GitHub for current state.
- Research asset links point to the [immutable report](https://github.com/parkth1026/parking-game-skills/blob/daef0d39f3c5e379e981191529eb654cab500725/docs/research/game-workflow-wayfinder-compat.md). References to checkout-only configuration are shown as repository-relative paths rather than nonexistent GitHub file links.
- Local map and ticket files retain their original content beneath a historical-snapshot notice. They are no longer the live tracker.

## Verification boundary

Verified real issue creation, native parent/child and blocker relationships, labels, migrated resolution, closed/open states, assignees, body links, and frontier recovery by fresh GitHub reads. This does not establish full game-workflow compatibility, concurrent claim safety, or user acceptance of unresolved decisions.

## Template provenance

Source: `D:/GIT/parking-agents/skills/matt-skills/engineering/setup-matt-pocock-skills/`.

- `domain.md` and `triage-labels.md` are copied unchanged from the English originals.
- `issue-tracker.md` uses `issue-tracker-github.md`, changes multi-line issue creation to `--body-file`, and appends repository configuration.
- `AGENTS.md` keeps the existing project principles and adds the upstream English block structure.
