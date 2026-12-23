# WorkBuddy 安装说明

本仓库提供两种使用方式：

- 8 个独立技能：只需要 `SKILL.md` 及其同目录引用文件。
- 1 个连接器技能：需要安装完整 `connector/` 包，并配置 WeCraft 访问令牌。

## 独立技能

1. 从 `skills/` 选择需要的技能目录。
2. 将技能目录打包为 ZIP。ZIP 根目录必须保留技能目录，例如：

```text
wecraft-title/
└── SKILL.md
```

3. 在 WorkBuddy 开放平台创建或更新技能，上传对应 ZIP。
4. 服务类目选择「工具-办公」，市场展示分类使用「内容创作」。
5. 每次修改后递增 `SKILL.md` 中的 `version`。

`wecraft-layout` 还包含 `references/official-styles.md`，打包时必须保留整个 `references/` 目录。

## 连接器技能

1. 将 `connector/` 内的文件作为包根目录打包：

```text
connector-meta.json
icon.svg
mcp.json
token-schema.json
skills/
└── wecraft-publish/
    └── SKILL.md
```

2. 在 WorkBuddy 开放平台创建连接器并上传 ZIP。
3. 打开 `https://wecraft.zer-go.cn/settings/api-tokens`，在 WeCraft 生成个人访问令牌。
4. 需要完整内容任务与发布能力时，勾选 `content:read`、`content:write`、`article:format`、`article:save`、`draft:write`、`publish:write`；默认的 `content:read` 只读令牌不能启动任务或执行写入。
5. 在 WorkBuddy 连接器管理中填入令牌。令牌应只保存在本机 WorkBuddy 配置目录。
6. 确认连接器使用 `https://wecraft-api.zer-go.cn/mcp/v2`；旧 `/mcp` 仅保留兼容能力，不包含最新工具集。

## 使用边界

- 连接器只操作用户本人已绑定的公众号。
- 草稿推送和正式发布必须分别完成预检与明确确认。
- 正式发布后不能通过连接器自动撤回。
- 微信已受理不代表已经发布，必须查询 `wecraft_get_publish_status`。
- `PROCESSING`、`SUBMITTING` 和 `UNCERTAIN` 状态不得自动重试。

## 更新流程

1. 修改对应 `SKILL.md` 或连接器配置。
2. 递增技能版本与 `catalog.json` 中的版本。
3. 运行 `npm run check`。
4. 重新打包并提交平台审核。
