# Changelog

## 0.2.1 - 2026-12-23

Sync the public skills and WorkBuddy connector with the latest WeCraft production packages.

### Added

- `wecraft-publish` 0.2.1 adds official article-job entrypoints, WeCraft AI writing, billing quotes, and separate confirmation flows for drafts and formal publishing.
- The connector package now documents official content jobs, `wecraft_write_article`, and fail-closed confirmation boundaries.
- `wecraft-title`, `wecraft-outline`, `wecraft-draft`, `wecraft-polish`, and `wecraft-layout` now recognize formal Chinese document types and preserve their required structure.

### Changed

- Versions: `wecraft-title`, `wecraft-polish`, `wecraft-outline`, `wecraft-summary`, `wecraft-draft`, `wecraft-layout`, and `wecraft-publish` are now `0.2.1`; `wecraft-compliance` and `wecraft-score` remain `0.2.0`.
- Writing skills may complete stable public knowledge directly while preserving user-specific or evidence-sensitive gaps; they no longer treat all missing source files as publication blockers.
- Research-heavy outlines and drafts now separate supported conclusions, unsupported conclusions, and open questions before writing.
- `wecraft-draft` keeps editing checklists and publication reminders in the conversation instead of appending them to article body copy.
- `wecraft-layout` preserves formal notice structures and requires attribution metadata for research figures and third-party images.
- Connector metadata is `0.2.1`, uses `/mcp/v2` with a 60-second timeout, and describes minimal-scope, fail-closed authorization.

### Compatibility

- Existing official layout IDs, palette IDs, and Skill names are preserved.
- `wecraft-score` keeps `score` and `reason`; `wecraft-compliance` keeps `items` and `count`.
- Draft and formal publishing remain separate irreversible-by-default workflows with independent confirmation.

## 0.2.0 - 2026-11-30

Research-led upgrade across all nine user-facing WeCraft skills.

### Added

- Five independent WeRead research tracks covering writing, structure, editing, layout, compliance, and safe publishing.
- A no-skill RED baseline with 18 pressure scenarios.
- Repository validation for complete evaluation coverage.
- Research notes, source book IDs, and explicit quality gates.

### Changed

- All eight standalone skills and `wecraft-publish` now use version `0.2.0`.
- `wecraft-title` adds claim traceability and medical-claim boundaries.
- `wecraft-score` treats credibility as a publication gate instead of a soft weighting.
- `wecraft-outline` adds a fact ledger and requires counterpoints for opinion outlines.
- `wecraft-summary` preserves result, method, uncertainty, and reader value.
- `wecraft-draft` prohibits invented facts even under pressure to remove placeholders.
- `wecraft-polish` locks meaning, certainty, evidence, limitations, and author voice.
- `wecraft-layout` adds design diagnosis, mobile readability, chart, and grayscale checks.
- `wecraft-compliance` distinguishes observed risk, inferred risk, evidence gaps, and professional review.
- `wecraft-publish` adds fail-closed action snapshots and a non-retry publishing state model.

### Compatibility

- Existing official layout IDs and palette IDs are preserved.
- `wecraft-score` keeps `score` and `reason` as its primary JSON keys.
- `wecraft-compliance` keeps `items` and `count`.
- No MCP tool names or endpoint contracts were changed.
