# WeCraft Skills

WeCraft（微刻）面向公众号创作者的公开 Skill 合集。仓库包含 8 个独立写作与排版 Skill，以及 1 个通过 MCP 连接 WeCraft 的公众号排版发布 Skill。

仓库只包含公开分发所需内容，不包含访问令牌、应用密钥、内部审核记录或测试账号。

## 技能清单

| Skill | 类型 | 能力 | 版本 |
| --- | --- | --- | --- |
| `wecraft-title` | 独立技能 | 生成 3 个合规、有传播力的公众号标题 | 0.1.0 |
| `wecraft-polish` | 独立技能 | 去除 AI 味，润色为自然的公众号文风 | 0.1.0 |
| `wecraft-outline` | 独立技能 | 将选题拆成 5 到 8 个有逻辑递进的要点 | 0.1.0 |
| `wecraft-summary` | 独立技能 | 生成 120 字以内的公众号摘要或导语 | 0.1.0 |
| `wecraft-compliance` | 独立技能 | 检查敏感词、广告法、虚假宣传等合规风险 | 0.1.0 |
| `wecraft-draft` | 独立技能 | 生成 800 到 1500 字的公众号 Markdown 初稿 | 0.1.0 |
| `wecraft-score` | 独立技能 | 从三个维度给公众号选题打分 | 0.1.0 |
| `wecraft-layout` | 独立技能 | 选择官方版式、配色并给出排版参数 | 0.1.0 |
| `wecraft-publish` | 连接器技能 | 排版、保存、推送草稿、确认后正式发布并查询状态 | 0.1.2 |

机器可读清单见 [catalog.json](./catalog.json)。

## 目录结构

```text
.
├── catalog.json
├── connector/
│   ├── connector-meta.json
│   ├── icon.svg
│   ├── mcp.json
│   ├── token-schema.json
│   └── skills/
│       └── wecraft-publish/
│           └── SKILL.md
├── docs/
│   └── install-workbuddy.md
├── scripts/
│   └── validate-skills.mjs
└── skills/
    ├── wecraft-compliance/
    ├── wecraft-draft/
    ├── wecraft-layout/
    ├── wecraft-outline/
    ├── wecraft-polish/
    ├── wecraft-score/
    ├── wecraft-summary/
    └── wecraft-title/
```

## 使用方式

8 个独立技能可直接读取对应的 `SKILL.md`，也可将技能目录打包后上传到支持 Agent Skills 的平台。

`wecraft-publish` 依赖 `connector/` 中的 MCP 配置。用户需要在 WeCraft 生成访问令牌，并在宿主平台完成连接器授权。完整步骤见 [WorkBuddy 安装说明](./docs/install-workbuddy.md)。

连接器只使用以下占位变量，不包含真实令牌：

```text
Authorization: Bearer ${WECRAFT_API_TOKEN}
```

## 发布安全

- 草稿推送与正式发布使用两套独立确认令牌。
- 正式发布必须由用户再次明确确认。
- 提交给微信只代表已受理，必须继续查询异步发布状态。
- `PROCESSING`、`SUBMITTING` 和 `UNCERTAIN` 状态不得自动重试。
- 任何访问令牌、应用密钥或 OAuth code 都不得写入仓库、日志或聊天记录。

## 校验

使用 Node.js 20 或更高版本运行：

```bash
npm run validate
```

校验内容包括：

- 9 个 Skill 的名称唯一且目录匹配。
- Skill frontmatter 必填字段完整。
- `catalog.json` 与文件系统一致。
- 连接器 JSON 文件可解析且必需文件存在。
- 发布文件中不存在常见真实凭据格式。

## 版本

当前清单版本为 `2026.11.30`。独立技能为 `0.1.0`，连接器技能为 `0.1.2`。
