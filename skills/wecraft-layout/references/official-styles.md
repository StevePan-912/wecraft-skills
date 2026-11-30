# 微刻官方排版体系参考（v3）

> 来源：WeCraft `apps/server/src/lib/official-styles/`（recipes-v3 / palettes / scene-packs）。
> 本文件用于 `wecraft-layout` 技能选取版式、配色与参数。

## 1. 版式（8 套）

| layoutId | 名称 | 类目 | 艺术方向 | 正文字号 | H1/H2/H3 比例 | 字重 | 行高 | 段距 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `minimal-whitespace` | 极简留白 | 通用底版 | 安静留白与细线秩序 | 16 | 1.75/1.3/1.12 | 600 | 1.85 | 22 |
| `event-promotion` | 活动通知 | 校园活动 | 信息海报与报名节奏 | 16 | 1.9/1.4/1.14 | 800 | 1.8 | 16 |
| `news-briefing` | 新闻快讯 | 校园新闻 | 报纸导语与图文节奏 | 16 | 1.7/1.3/1.1 | 800 | 1.75 | 14 |
| `people-interview` | 人物专访 | 校园人物 | 肖像引语与事迹评述 | 17 | 1.82/1.36/1.13 | 600 | 1.9 | 20 |
| `knowledge-cards` | 知识科普 | 知识教育 | 概念卡与步骤节点 | 16 | 1.62/1.28/1.08 | 700 | 1.8 | 16 |
| `technology-data` | 科技数据 | 数据报告 | 终端信号与数据矩阵 | 16 | 1.65/1.3/1.1 | 700 | 1.7 | 14 |
| `longform-story` | 故事长文 | 文学叙事 | 电影场景与叙事停顿 | 17 | 1.88/1.4/1.15 | 600 | 2 | 24 |
| `editorial-magazine` | 杂志社论 | 观点评论 | 杂志社论与编者按 | 17 | 1.9/1.42/1.16 | 700 | 1.9 | 20 |

## 2. 配色（24 套）

| paletteId | 名称 | 类目 | 强调色 | 标题色 | 正文色 | 背景色 | 边框色 | 链接色 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cinnabar` | 朱砂 | 东方文化 | #B83228 | #771D17 | #332724 | #FFF8F6 | #C88980 | #9F2A21 |
| `dai-cyan` | 黛青 | 东方文化 | #155E75 | #153A52 | #1F2E38 | #F6FAFC | #7794A3 | #155E75 |
| `bamboo-green` | 竹青 | 东方文化 | #3F6212 | #2F4C0D | #293020 | #F8FAF4 | #879B6B | #3F6212 |
| `rattan-yellow` | 藤黄 | 东方文化 | #A16207 | #713F12 | #3D2E12 | #FFFBEB | #A98A4B | #854D0E |
| `ink-black` | 墨黑 | 编辑出版 | #262626 | #171717 | #262626 | #FFFFFF | #808080 | #1D4ED8 |
| `archival-navy` | 藏蓝 | 编辑出版 | #1E3A8A | #172554 | #242B3A | #FAFBFD | #7D8BA8 | #1E40AF |
| `wine-red` | 酒红 | 编辑出版 | #881337 | #64112C | #35252A | #FFF9FA | #A77A87 | #9F1239 |
| `newspaper-gray` | 报刊灰 | 编辑出版 | #525252 | #262626 | #333333 | #FCFCFA | #858585 | #374151 |
| `business-blue` | 商务蓝 | 企业专业 | #1D4ED8 | #1E3A8A | #243147 | #F8FAFF | #7184A8 | #1D4ED8 |
| `finance-green` | 金融绿 | 企业专业 | #047857 | #065F46 | #20332D | #F6FCF9 | #6D9688 | #047857 |
| `technology-cyan` | 科技青 | 企业专业 | #0E7490 | #155E75 | #21343A | #F5FCFD | #6F98A3 | #0E7490 |
| `medical-blue` | 医疗蓝 | 企业专业 | #0369A1 | #075985 | #20343F | #F7FCFF | #6D94A8 | #0369A1 |
| `moss-green` | 苔藓绿 | 自然生活 | #4D7C0F | #3F6212 | #2D3524 | #FAFCF5 | #829567 | #4D7C0F |
| `sea-salt-blue` | 海盐蓝 | 自然生活 | #0F766E | #115E59 | #223936 | #F5FCFA | #719B95 | #0F766E |
| `sakura-pink` | 樱花粉 | 自然生活 | #BE185D | #9D174D | #3B2931 | #FFF8FC | #AE7D94 | #BE185D |
| `lavender` | 薰衣草 | 自然生活 | #7E22CE | #6B21A8 | #332B3A | #FCF9FF | #947DA3 | #7E22CE |
| `coral-orange` | 珊瑚橙 | 年轻活力 | #C2410C | #9A3412 | #3E2D25 | #FFF9F5 | #AF806B | #C2410C |
| `lemon-yellow` | 柠檬黄 | 年轻活力 | #A16207 | #713F12 | #3D321B | #FFFDF2 | #A39157 | #854D0E |
| `mint-green` | 薄荷绿 | 年轻活力 | #047857 | #065F46 | #20362F | #F4FFF9 | #6C9B89 | #047857 |
| `electric-blue` | 电光蓝 | 年轻活力 | #1D4ED8 | #1E3A8A | #222F49 | #F7FAFF | #7086AF | #1D4ED8 |
| `midnight-gold` | 午夜金 | 深色专题 | #D4A72C | #F8E7A1 | #F1F5F9 | #0B1020 | #9D843A | #F2C94C |
| `deep-sea-cyan` | 深海青 | 深色专题 | #2DD4BF | #99F6E4 | #ECFEFF | #071A1A | #3B948B | #5EEAD4 |
| `charcoal-red` | 炭黑红 | 深色专题 | #F87171 | #FECACA | #FAFAF9 | #181414 | #A64E54 | #FDA4AF |
| `indigo-silver` | 靛紫银 | 深色专题 | #C4B5FD | #E9E4FF | #F5F3FF | #17152B | #776C9C | #DDD6FE |

## 3. 场景包（3 套）

| scene | 名称 | 关键词（命中即归类） | 标题样式 | 分隔 | 装饰 |
| --- | --- | --- | --- | --- | --- |
| `campus-activity` | 校园活动赛事 | 羽毛球、球赛、比赛、赛事、运动会、晚会、社团、招新、活动、决赛、初赛、联赛、开幕式、颁奖 | 居中 | 点链 | 每节装饰图标 |
| `campus-notice` | 校园通知公告 | 通知、公告、考试、讲座、报名、安排、课表、教务、提醒、须知、公示、调整、放假 | 下划线 | 细线 | 无 |
| `minimal` | 极简通用 | 无（兜底） | 朴素 | 细线 | 无 |

规则：内容同时命中活动与通知时优先 `campus-activity`（例如「比赛通知」）；无法判断用 `minimal`。

## 4. autoLayout 输出契约

```json
{
  "themeName": "默认|优雅|科技|温暖",
  "reason": "15字以内选择理由",
  "typography": {"lineHeight": 1.6, "paragraphSpacing": 16, "baseFontSize": 16},
  "accentColor": "#十六进制或null",
  "callout": {"type": "info|success|warning|error", "text": "20字以内金句"},
  "dividers": true,
  "scene": "campus-activity|campus-notice|minimal",
  "imageHints": ["1-3个建议配图场景"]
}
```

选择要点：科技/数码/职场/效率/编程→科技；文艺/情感/随笔→优雅或温暖；干货/教程/方法/盘点→默认或科技且 dividers 为 true；活泼/生活/美食/旅行→温暖。
