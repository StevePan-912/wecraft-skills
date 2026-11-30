---
name: wecraft-score
display_name: 微刻选题评分
display_name_en: WeChat Topic Scorer
description: 从受众吸引力、传播潜力、内容可操作性三个维度给公众号选题打分（0–100）并给出理由。触发词：选题评估、选题打分、这个选题怎么样、值不值得写。
description_zh: 用微刻的三维评估法快速判断一个选题是否值得写。
description_en: Score a WeChat topic from 0-100 across appeal, spread potential, and actionability.
category: writing
version: 0.1.0
author: WeCraft 微刻
---

# 选题评分（微刻 WeCraft）

## 输入

- 必需：选题标题。
- 可选：文章大纲、目标读者、账号定位。

## 评分维度

- 受众吸引力（40%）：目标读者是否关心、是否有明确痛点或收益。
- 传播潜力（35%）：是否有分享动机、情绪点或社交货币。
- 内容可操作性（25%）：资料是否可得、是否有清晰展开路径、是否容易写出差异。

## 执行步骤

1. 判断选题类型与目标读者。
2. 按三个维度分别打分并加权。
3. 给出 20 字以内的一句话理由。
4. 如分数低于 60，补充 1–2 条具体改进建议（换角度/缩范围/加案例）。

## 输出格式

先输出 JSON：

```json
{"score":78,"reason":"痛点明确，但缺少差异化角度"}
```

再输出一行建议（可选）。

## 质量规则

- 只评分，不写正文。
- 理由必须具体，避免「不错」「一般」等空话。
- 不确定读者画像时，先按泛职场/生活读者评估，并注明假设。
