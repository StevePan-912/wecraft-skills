# WeCraft Skills 0.2.0 Research Notes

Date: 2026-11-30

## Method

Five independent agents used the WeRead Skill to search public book metadata, tables of contents, public reviews, and popular highlights. They did not read personal shelves, notes, reading progress, or private annotations.

The research was translated into operating rules. It is not a reproduction of book text and does not replace professional legal, medical, or financial advice.

Search results are paginated and are not treated as complete catalogues. Books with very small rating samples were used only when their subject matter was directly relevant.

## Title And Topic Selection

| Book | bookId | Applied to |
| --- | --- | --- |
| 秒赞：文案女王20年创作技巧与心法 | `36798428` | Claim-first title writing, honest curiosity, reader desire |
| 影响力（全新升级版） | `41504771` | Source-backed authority and social proof |
| 定位：争夺用户心智的战争 | `711834` | Audience selection and topic narrowing |
| 弱传播 | `23789204` | Emotional spread separated from factual credibility |
| 广告说服力 | `3300174789` | Evidence types, vivid stories, and evaluation boundaries |

Key changes:

- `wecraft-title` builds a claim-to-source map before writing.
- Medical and absolute claims have a hard block unless strong evidence and scope exist.
- `wecraft-score` separates credibility from virality and caps unsourced topics at 49.
- Broad topics require audience, role, scene, problem, and evidence scope.

## Outline And Summary

| Book | bookId | Applied to |
| --- | --- | --- |
| 金字塔原理大全集 | `3300020528` | Reader-question grouping and conclusion-first structure |
| 结构化写作：心中有谱、下笔有神，赢得职场说服力 | `25916426` | Information architecture and compression |
| 哈佛非虚构写作课：怎样讲好一个故事 | `23507708` | Story boundaries, scenes, and character ethics |
| 高效论证：美国大学最实用的逻辑训练课 | `3300015133` | Claims, evidence, counterexamples, and assumptions |
| 学术写作原来是这样 | `35346612` | Revision workflow and information burden |

Key changes:

- `wecraft-outline` uses a fact ledger and removes empty background/significance sections.
- Opinion outlines must include a counterpoint, evidence gap, or unknown.
- `wecraft-summary` preserves four invariants: result, method, uncertainty, and reader value.
- Multi-version summaries share one fact ledger and cannot invent a character angle.

## Draft And Polish

| Book | bookId | Applied to |
| --- | --- | --- |
| 写作法宝：非虚构写作指南 | `3300045041` | Unity, clarity, reader awareness, and author voice |
| 故事如何真实而精彩：创意非虚构写作大师课 | `3300058574` | Fact/fiction boundary, scenes, and revision |
| 写作是门手艺 | `3300193947` | Questions, variables, argument, and transparent prose |
| 七十二堂写作课 | `923009` | Material selection, narrative pace, and reasoning |
| 汪曾祺的写作课 | `34780103` | Chinese prose rhythm, style, and concrete observation |

Key changes:

- `wecraft-draft` creates a fact ledger before selecting structure.
- Missing critical facts remain explicit placeholders even when the user forbids placeholders.
- Unsourced statistics and invented anonymous cases are prohibited.
- `wecraft-polish` locks meaning, certainty, evidence, limitations, and author stance before rewriting.
- Viral tone cannot justify template phrases or new success outcomes.

## Layout

| Book | bookId | Applied to |
| --- | --- | --- |
| 写给大家看的设计书（第4版） | `907758` | Alignment, proximity, contrast, and repetition |
| 人人都是设计师 | `3300030399` | Visual hierarchy, focus, unity, and variation |
| 设计心理学（1-4册） | `857353` | Affordance, visibility, constraints, and feedback |
| 数据之美 | `3300021461` | Data questions, chart hierarchy, and annotation |
| 移动互联网用户阅读行为研究 | `936928` | Mobile finding, use, and sharing behavior |

Key changes:

- `wecraft-layout` requires a design diagnosis before selecting a layout.
- Readability, mobile overflow, grayscale hierarchy, and action visibility are acceptance checks.
- Data charts must state a reader question and keep units, source, sample, and caveats nearby.
- Decorative effects cannot replace semantic grouping or replace information hierarchy.

## Compliance And Publishing

| Book | bookId | Applied to |
| --- | --- | --- |
| 广告监管执法实务与案例 | `3300064453` | Context-first advertising review and enforcement examples |
| 广告法理论与实务 | `40909576` | Advertising definition, false claims, and absolute-language context |
| 医疗合规典型案例解析 | `3300022504` | Medical implications and evidence expectations |
| 非对称风险 | `23934823` | Irreversibility, uncertainty, and fail-closed decisions |
| 现代安全管理（第三版） | `916489` | Risk grading, pre-warning, checklists, and human factors |

Key changes:

- `wecraft-compliance` classifies content before scanning.
- Risk levels distinguish observed, inferred, evidence-pending, and professional-review states.
- Word-list false positives such as "latest deadline" are prohibited.
- `wecraft-publish` is fail-closed on unclear accounts, missing preflight, changed versions, or uncertain results.
- Confirmation is based on an action snapshot, not a context-free "yes".
- `ACCEPTED`, `PROCESSING`, `PUBLISHED`, and `UNCERTAIN` are never conflated.

## Evidence Limits

- Public book metadata and popularity are discovery signals, not proof that every recommendation applies to WeCraft.
- Several compliance books had very small rating samples and were used for domain framing only.
- The upgrade keeps the existing WeCraft output contracts wherever possible and adds stricter internal checks.
- All rules still require evaluation with real user material and production-safe test accounts.
