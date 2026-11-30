---
name: wecraft-summary
display_name: 微刻公众号摘要
display_name_en: WeChat Article Summary
description: 为公众号文章生成 120 字以内的摘要或分享导语。触发词：摘要、导语、一句话总结、分享文案、提炼要点。
description_zh: 提炼文章核心观点，输出可直接用于公众号摘要的 120 字文本。
description_en: Write a 120-character WeChat summary that captures the article core point.
category: writing
version: 0.1.0
author: WeCraft 微刻
---

# 公众号摘要（微刻 WeCraft）

## 输入

- 必需：文章全文。
- 可选：强调角度（方法/观点/故事）、是否用于分享卡片。

## 执行步骤

1. 找出文章的核心结论与读者收益。
2. 用 1 句话概括「讲了什么 + 对读者有什么用」。
3. 压缩到 120 字以内，去掉铺垫与重复。
4. 复核：不含正文没有的信息，不夸大。

## 输出格式

一段纯文本，不超过 120 字，可直接粘贴到公众号摘要栏。默认只输出摘要本身。

## 质量规则

- 不编造数据、结论或身份。
- 不复制正文开头整句；用提炼后的表达。
- 避免「本文」「小编」等自指开头（除非用户要求第一人称）。
- 用户要多个版本时，最多给 3 个不同角度，每个不超过 120 字。
