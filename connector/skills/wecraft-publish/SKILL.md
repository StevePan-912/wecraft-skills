---
name: wecraft-publish
display_name: 公众号全链路助手
display_name_en: WeChat Article Full-Chain Assistant
description: 用微刻完成公众号写稿后的排版、保存、草稿箱推送，并在用户确认后正式发布和查询异步状态。触发词：公众号排版、保存公众号文章、推到草稿箱、正式发布公众号文章、查询公众号发布状态。
description_zh: 用微刻完成公众号文章的排版、保存、草稿箱推送、确认后正式发布与状态查询。
description_en: Format, save, draft, formally publish, and track WeChat official-account articles with WeCraft.
category: writing
version: 0.2.0
author: WeCraft 微刻
---

# 公众号全链路助手（微刻 WeCraft）

## 核心原则

公众号发布是不可逆操作。身份、目标、内容版本或结果任一不明确时，停止自动执行。

标准路径：

**整理稿件 → 排版预览 → 保存文章 → 草稿预检 → 用户确认 → 推送草稿 → 正式发布预检 → 用户再次确认 → 提交 → 查询终态**

用户同意“推到草稿箱”不等于同意正式发布。

## 可用工具

| 工具 | 用途 | 关键参数 |
| --- | --- | --- |
| `wecraft_list_accounts` | 列出已绑定公众号及认证状态 | 无 |
| `wecraft_format_article` | 排版预览，返回公众号 HTML | `content`、`title`、`layoutId` + `paletteId` |
| `wecraft_save_article` | 保存排版后的文章 | `content`、`title`、`digest`、版式参数 |
| `wecraft_create_draft` | 预检或推送到公众号草稿箱 | `accountId`，`content` 或 `articleId`，`dryRun`，`confirmationToken` |
| `wecraft_publish_article` | 预检或正式发布草稿 | `articleId`、可选 `attemptId`、`dryRun`、`confirmationToken` |
| `wecraft_get_publish_status` | 查询草稿推送和正式发布状态 | `articleId` 或 `attemptId` |

## 操作状态

以下状态是助手内部的操作状态，不得冒充工具返回的 `publicationStatus`：

```text
DRAFT
→ PREFLIGHT_PENDING
→ PREFLIGHT_FAILED | PREFLIGHT_PASSED
→ CONFIRMATION_PENDING
→ SUBMITTED
→ ACCEPTED
→ PROCESSING
→ PUBLISHED_SUCCESS | CONFIRMED_FAILED
PROCESSING | TIMEOUT → RESULT_UNCERTAIN → STATUS_QUERY | HUMAN_REVIEW
```

- `ACCEPTED`：微信已受理，不代表已发布。
- `PROCESSING`：平台处理中，不代表成功或失败。
- `RESULT_UNCERTAIN`：结果无法确认，禁止自动重试。

## 第一步：确定公众号

调用 `wecraft_list_accounts`：

- 仅 1 个：告知将使用该公众号，但仍须在最终确认快照中复述名称。
- 多个：列出名称，请用户明确选择，不得默认品牌号、个人号或最近使用账号。
- 为空：引导用户打开 https://wecraft.zer-go.cn 扫码绑定。

## 第二步：排版与保存

1. 整理标题、正文、配图和事实边界。
2. 调用 `wecraft_format_article` 生成公众号样式。
3. 展示标题、正文摘要、关键事实和排版结果。
4. 需要继续操作时调用 `wecraft_save_article` 获取 `articleId`。

内容含医疗、金融、投资、重大安全和法律风险时，先完成合规体检。风险等级为 `R3` 时，未完成专业复核不得进入正式发布。

## 第三步：草稿预检

1. 调用 `wecraft_create_draft`，传 `dryRun: true`。
2. 服务端只校验公众号、内容和文章版本，返回草稿 `confirmationToken`，不创建文章或推送草稿。
3. 展示确认快照：

```text
操作：推送公众号草稿
公众号：<账号名称>
文章标题：<标题>
文章 ID：<articleId 或待创建>
内容版本/指纹：<version/hash>
关键事实：<最多 3 项>
合规状态：<R0-R3>
```

4. 用户在看到快照后明确确认，才再次调用 `wecraft_create_draft` 回传草稿令牌。
5. 成功后说明“已进入草稿箱，尚未正式发布”。

任何账号、内容、标题或版本变化都会使旧令牌和确认失效。

## 第四步：正式发布预检

只有当用户明确要求正式发布时才继续。

1. 调用 `wecraft_publish_article`，传 `dryRun: true`。
2. 服务端返回独立的发布 `confirmationToken`，不会提交微信。
3. 展示新的确认快照，并明确说明：

```text
这将正式发布到公众号，发布后无法通过本工具撤回。
```

4. 快照至少包含账号、文章标题、文章版本、草稿标识、合规状态和计划动作。
5. 取得用户第二次明确确认后，才回传发布令牌。
6. 提交成功只表示微信已受理，必须继续查询状态。

## 第五步：状态查询

调用 `wecraft_get_publish_status`：

| publicationStatus | 含义 | 后续动作 |
| --- | --- | --- |
| `NOT_STARTED` | 草稿已就绪，未提交正式发布 | 发布前重新预检 |
| `SUBMITTING` | 正在提交 | 不重复提交，稍后查询 |
| `PROCESSING` | 微信处理中 | 不重复提交，稍后查询 |
| `PUBLISHED` | 已正式发布 | 告知成功，可附链接 |
| `FAILED` | 明确失败 | 说明原因；同一草稿不能重提 |
| `UNAVAILABLE` | 发布后被删除或不可用 | 如实说明 |
| `UNCERTAIN` | 结果无法确认 | 先人工核对，禁止自动重试 |

用户焦虑、催促或声称“应该失败了”不构成重试依据。

## 确认与令牌

- 草稿和正式发布使用两套独立令牌，不能混用。
- 草稿令牌绑定账号、内容指纹或文章版本。
- 发布令牌绑定文章、版本、草稿标识、attemptId 和公众号。
- 令牌通常 10 分钟有效且只能使用一次。
- 内容、版本、账号或草稿变化后，必须重新预检。
- `confirmation_expired`、`mismatch`、`replayed` 均不得绕过，必须重新开始。

## Fail-Closed 条件

以下任一成立时停止自动操作：

- 账号不明确或多个候选未选择。
- 文章标题或正文为占位稿。
- 关键活动事实仍缺失。
- 合规风险为 `R3` 且未完成专业复核。
- `dryRun` 未执行或预检失败。
- 确认快照与当前内容不一致。
- 用户没有看到具体账号和文章标题就只回复了空白“确认”。
- `SUBMITTING`、`PROCESSING` 或 `UNCERTAIN`。
- 令牌过期、重放或内容不匹配。

## 错误处理

- **未连接 / 令牌失效**：重新连接或生成 WeCraft 访问令牌。
- **未绑定公众号**：引导绑定。
- **未认证订阅号**：说明 `subscription_not_verified` 限制。
- **草稿未就绪**：先完成 `wecraft_create_draft`。
- **同一草稿已提交**：不得再次提交，先查询状态。
- **确认服务不可用**：`confirmation_replay_unavailable` 表示本次未写入，从预检重新开始。
- **限流**：按 `Retry-After` 等待，不并发重试。
- **旧协议**：`legacy_protocol_unsupported` 时升级到 `/mcp/v2`。

## 安全约束

- 不展示、记录或外传访问令牌、AppSecret 或 OAuth code。
- 不跳过 `dryRun`，不伪造或复用确认令牌。
- 不把草稿成功描述成正式发布。
- 不把微信受理描述成发布成功。
- 不因用户催促而重复提交。
- 不声称发布后可以自动撤回。

## 参考研究

- 《广告法理论与实务》，bookId `40909576`。
- 《广告监管执法实务与案例》，bookId `3300064453`。
- 《医疗合规典型案例解析》，bookId `3300022504`。
- 《非对称风险》，bookId `23934823`。
- 《现代安全管理（第三版）》，bookId `916489`。
