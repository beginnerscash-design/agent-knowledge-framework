---
id: evaluator-optimizer
title: Evaluator Optimizer
type: internal-guide
source: Internal
url: https://local/agent-knowledge-base/patterns/evaluator-optimizer
published: 2026-06-25
retrieved: 2026-06-25
topics:
  - eval
  - self-correction
  - quality-loop
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: medium
  eval_design: high
status: distilled
---

# 摘要

Evaluator-optimizer pattern 用一個產生器建立初稿，再用評估器依 rubric 檢查並要求修正。它適合有清楚品質標準、但一次生成容易出錯的任務。

# 適用情境

- 程式碼、文件、報告、客服回覆。
- 有可描述的品質標準。
- 失敗可透過迭代修正。

# 設計方式

1. Generator 產出候選結果。
2. Evaluator 根據 rubric 找問題。
3. Optimizer 根據評估修正。
4. 達到門檻或到達迭代上限後停止。

# 注意事項

- Evaluator 不應只說「更好一點」，必須輸出具體缺陷。
- 迭代上限要明確，避免成本失控。
- 能用 deterministic checks 的地方不要只靠 LLM judge。

# 輸出格式

```yaml
score: 0.0
pass: false
issues:
  - severity: high
    description: "問題"
    suggested_fix: "修正方式"
```
