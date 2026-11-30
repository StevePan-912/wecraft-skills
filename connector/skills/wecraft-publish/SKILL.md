---
name: wecraft-publish
display_name: 公众号全链路助手
display_name_en: WeChat Article Full-Chain Assistant
description: 用微刻完成公众号写稿后的排版、保存、草稿箱推送，并在用户确认后正式发布和查询异步状态。触发词：公众号排版、保存公众号文章、推到草稿箱、正式发布公众号文章、查询公众号发布状态。
description_zh: 用微刻完成公众号文章的排版、保存、草稿箱推送、确认后正式发布与状态查询。
description_en: Format, save, draft, formally publish, and track WeChat official-account articles with WeCraft.
category: writing
version: 0.1.2
author: WeCraft 微刻
---

# 公众号全链路助手（微刻 WeCraft）

当用户想把文章从稿件推进到公众号时，使用微刻连接器完成：

**整理稿件 → 排版预览 → 保存文章 → 推送草稿箱 → 用户确认 → 正式发布 → 查询异步结果**

写稿本身可使用 WorkBuddy 的写作能力；微刻负责公众号排版、保存、草稿和正式发布。所有操作只作用于用户本人已绑定的公众号。

## 可用工具

| 工具 | 用途 | 关键参数 |
| --- | --- | --- |
| `wecraft_list_accounts` | 列出已绑定公众号及认证状态 | 无 |
| `wecraft_format_article` | 排版预览，返回公众号 HTML | `content`（必填）、`title`、`layoutId` + `paletteId`（可选，成对提供） |
| `wecraft_save_article` | 保存排版后的文章到微刻 | `content`、`title`、`digest`、`layoutId` + `paletteId` |
| `wecraft_create_draft` | 预检或推送到公众号草稿箱 | `accountId`，另加 `content` 或 `articleId` 二选一；先 `dryRun: true`，确认后回传草稿令牌 |
| `wecraft_publish_article` | 预检或正式发布已进入草稿箱的文章 | `articleId`、可选 `attemptId`；先 `dryRun: true`，确认后回传发布令牌 |
| `wecraft_get_publish_status` | 查询草稿推送和正式发布状态 | `articleId` 或 `attemptId` 二选一 |

## 标准流程

### 1. 确定公众号

先调用 `wecraft_list_accounts`：

- 仅 1 个：告知用户将使用该公众号。
- 多个：列出名称，请用户选择其一。
- 为空：引导用户打开 https://wecraft.zer-go.cn 用微信扫码绑定。

### 2. 排版与保存

1. 如用户提供原始素材，先整理标题和正文。
2. 调用 `wecraft_format_article` 生成公众号样式；把标题、正文摘要和排版结果展示给用户。
3. 需要分步确认或后续继续操作时，调用 `wecraft_save_article` 保存到微刻并取得 `articleId`。

### 3. 推送公众号草稿

1. 调用 `wecraft_create_draft`，传 `dryRun: true`。服务端只校验公众号、内容或文章版本，返回草稿 `confirmationToken`，不创建文章、不推送草稿。
2. 向用户复述「公众号名称 + 文章标题」，取得明确确认。
3. 再次调用 `wecraft_create_draft`，回传刚才的 `confirmationToken`。
4. 成功后告知用户：文章已进入公众号草稿箱，但尚未正式发布。

### 4. 正式发布

只有用户明确要求正式发布时才继续，不能因为用户同意“推到草稿箱”就自动发布。

1. 调用 `wecraft_publish_article`，传 `dryRun: true`。服务端返回独立的发布 `confirmationToken`，不会提交微信。
2. 向用户复述「公众号名称 + 文章标题」，并明确告知：**将正式发布到公众号，发布后无法通过本工具撤回**。
3. 取得用户第二次明确确认后，再次调用 `wecraft_publish_article`，回传发布 `confirmationToken`。
4. 提交成功只代表微信已受理，不代表文章已经发布。必须继续查询状态。

### 5. 查询异步结果

调用 `wecraft_get_publish_status`，传 `articleId` 或 `attemptId`：

| publicationStatus | 含义 | 后续动作 |
| --- | --- | --- |
| `NOT_STARTED` | 草稿已就绪，尚未提交正式发布 | 需要发布时先执行发布预检 |
| `SUBMITTING` | 正在提交微信 | 不要重复提交，稍后查询 |
| `PROCESSING` | 微信处理中 | 稍后查询，不要重复提交 |
| `PUBLISHED` | 已正式发布 | 告知用户成功；可附 `wechatArticleUrl` |
| `FAILED` | 发布失败或审核不通过 | 说明原因；同一草稿不能重提，需修改后重新创建草稿 |
| `UNAVAILABLE` | 曾发布，后被删除或封禁 | 如实告知用户当前不可用 |
| `UNCERTAIN` | 结果无法确认 | 先让用户在微信公众平台核对，禁止自动重试 |

## 两套确认令牌

草稿确认与正式发布确认是两套独立令牌，不能混用：

- 草稿令牌绑定公众号、内容指纹或文章版本，只用于 `wecraft_create_draft`。
- 发布令牌绑定文章、文章版本、草稿 `media_id`、`attemptId` 和公众号，只用于 `wecraft_publish_article`。
- 两种令牌均为 10 分钟有效、只能使用一次。内容、文章版本或草稿变化后，必须重新预检并再次取得用户确认。

## 错误处理

- **未连接 / 令牌失效**：提示用户在 WorkBuddy 连接器管理中重新连接「微刻 WeCraft」，或在微刻「设置 → 开放平台」重新生成访问令牌。
- **未绑定公众号**：引导到 https://wecraft.zer-go.cn 扫码绑定。
- **未认证订阅号**：返回 `subscription_not_verified`（422）时，说明微信不允许未认证订阅号调用正式发布接口；服务号或已认证订阅号不受该条拦截。
- **草稿尚未成功**：发布工具可能返回 `draft_not_ready` 或 `draft_not_found`；先完成 `wecraft_create_draft`。
- **同一草稿已提交**：返回 `draft_already_submitted` 或 `alreadySubmitted` 时，不要再次提交，先查询状态。
- **发布进行中 / 结果不确定**：`SUBMITTING`、`PROCESSING`、`UNCERTAIN` 都不得自动重试。`UNCERTAIN` 必须先检查微信公众平台。
- **确认过期、已使用或内容变化**：HTTP 409 / `confirmation_expired` / `confirmation_mismatch` / `confirmation_replayed`，必须重新预检并再次确认。
- **确认服务不可用**：`confirmation_replay_unavailable`（503）表示本次未写入；等待后从预检重新开始。
- **限流**：按 `Retry-After` 等待，不要并发重试。保存文章每分钟最多 12 次、草稿每分钟最多 6 次、正式发布每分钟最多 3 次。
- **旧协议端点**：返回 `legacy_protocol_unsupported` 时，说明连接器仍指向旧版 `/mcp`；请升级到 v0.1.2 并使用 `/mcp/v2`。

## 安全约束

- 不得展示、记录或外传访问令牌、AppSecret 或 OAuth code。
- 不得跳过任一 `dryRun: true`，不得伪造、复用或跨文章使用确认令牌。
- 不得把「草稿已进入草稿箱」描述成「已正式发布」。
- 不得把「微信已受理」描述成「发布成功」，也不得声称发布后可以自动撤回。
- 不得在用户未明确同意时正式发布，也不得因用户同意草稿推送而推定同意正式发布。
- 涉及医疗、金融、投资内容时提醒用户进行专业审核。
