# Changelog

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
