---
name: wecraft-layout
display_name: 微刻公众号排版
display_name_en: WeChat Layout Designer
description: 为公众号文章选择版式与配色，输出可直接排版的 Markdown 结构与参数建议。触发词：排版、公众号样式、版式、配色、怎么排好看、排版方案。
description_zh: 基于微刻官方排版体系（8 套版式、24 套配色）给出排版方案与结构。
description_en: Choose a WeChat layout and palette from WeCraft official style system.
category: writing
version: 0.1.0
author: WeCraft 微刻
---

# 公众号排版（微刻 WeCraft）

本技能沉淀微刻官方排版体系：8 套版式、24 套配色与移动端排版参数。

## 输入

- 必需：文章正文（Markdown 或纯文本）。
- 可选：行业、读者、品牌色、风格偏好（克制/活泼/专业/文艺）。

## 执行步骤

1. 判断内容类型，从官方版式中选 1 套（见下表）。
2. 从对应色系中选 1 套配色；无品牌色时优先中性色。
3. 给出排版方案：版式 + 配色 + 字号/行高/段距 + 强调方式 + 配图建议。
4. 输出按版式重排后的 Markdown（H1 标题、H2 小节、引用、列表、图片说明）。
5. 如需确定性渲染、保存、推送草稿或正式发布，提示使用微刻连接器：`wecraft_format_article`（layoutId + paletteId 成对传入）→ `wecraft_save_article` → `wecraft_create_draft` → 用户再次确认后 `wecraft_publish_article`。

## 官方版式（v3）

| layoutId | 名称 | 类目 | 适合内容 |
| --- | --- | --- | --- |
| `minimal-whitespace` | 极简留白 | 通用底版 | 大多数文章、默认选择 |
| `event-promotion` | 活动通知 | 校园活动 | 比赛、晚会、招新、报名 |
| `news-briefing` | 新闻快讯 | 校园新闻 | 新闻、通报、活动回顾 |
| `people-interview` | 人物专访 | 校园人物 | 人物故事、访谈 |
| `knowledge-cards` | 知识科普 | 知识教育 | 教程、科普、方法论 |
| `technology-data` | 科技数据 | 数据报告 | 科技、数据、效率工具 |
| `longform-story` | 故事长文 | 文学叙事 | 情感、叙事、长文 |
| `editorial-magazine` | 杂志社论 | 观点评论 | 评论、社论、深度观点 |

## 官方配色（24 套，按类目）

- 东方文化：朱砂 `cinnabar`、黛青 `dai-cyan`、竹青 `bamboo-green`、藤黄 `rattan-yellow`
- 编辑出版：墨黑 `ink-black`、藏蓝 `archival-navy`、酒红 `wine-red`、报刊灰 `newspaper-gray`
- 企业专业：商务蓝 `business-blue`、金融绿 `finance-green`、科技青 `technology-cyan`、医疗蓝 `medical-blue`
- 自然生活：苔藓绿 `moss-green`、海盐蓝 `sea-salt-blue`、樱花粉 `sakura-pink`、薰衣草 `lavender`
- 年轻活力：珊瑚橙 `coral-orange`、柠檬黄 `lemon-yellow`、薄荷绿 `mint-green`、电光蓝 `electric-blue`
- 深色专题：午夜金 `midnight-gold`、深海青 `deep-sea-cyan`、炭黑红 `charcoal-red`、靛紫银 `indigo-silver`

## 排版参数（移动端）

- 正文 16px；行高 1.75–1.9；段距 16–24px。
- 标题层级：H1 1.75×、H2 1.3×、H3 1.12×；字重 600–800。
- 每段 2–4 行、约 50–150 字；超过 200 字视为过长。
- 中文标点全角；表情符号不超过 3 个；每个小节加粗不超过 2 处。
- 一屏最多一个视觉重点；避免连续 3 个以上同类列表。
- 配图：每 600–800 字 1 张；图注 1 行。

## 输出格式

1. 方案摘要（3–5 行）：版式、配色、参数、配图。
2. 重排后的 Markdown 全文。
3. 若用户要发布：给出 layoutId/paletteId 组合与下一步操作。

## 参考

- 完整版式、配色与场景包清单：`@references/official-styles.md`。

## 质量规则

- 版式服务于内容，不要为了装饰牺牲可读性。
- 深色配色仅用于专题，不用于长文正文。
- layoutId 与 paletteId 必须成对提供；不确定时用 `minimal-whitespace` + `ink-black`。
