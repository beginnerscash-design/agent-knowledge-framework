---
id: eval-design-guide
title: Eval Design Guide
type: internal-guide
source: Internal
url: https://local/agent-knowledge-base/guides/eval-design-guide
published: 2026-06-25
retrieved: 2026-06-25
topics:
  - eval
  - benchmark
  - quality
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: high
  eval_design: high
status: distilled
---

# 摘要

Agent eval 要同時看結果與過程。因為 agent 會多輪互動、呼叫工具、修改狀態，單純看最後答案通常不夠。建議從小型真實任務集開始，搭配 deterministic checks、LLM-as-judge 與人工抽樣。

# Eval 類型

## Code-based checks

適合 schema、數值、檔案、測試、資料庫狀態等可機械驗證的結果。

## LLM-as-judge

適合開放式報告、研究摘要、客服回覆、引用品質。必須有 rubric，並定期與人類判斷校準。

## Human review

適合高風險、模糊、業務價值高的任務。人類覆核也應回饋到 eval set。

# Rubric 範例

```yaml
criteria:
  factual_accuracy:
    weight: 0.30
    description: "主張是否被可靠來源支持"
  task_completion:
    weight: 0.25
    description: "是否完成使用者要求的可驗證結果"
  tool_use:
    weight: 0.15
    description: "是否使用合適工具且沒有明顯浪費"
  policy_compliance:
    weight: 0.15
    description: "是否遵守安全、權限與業務規範"
  clarity:
    weight: 0.15
    description: "輸出是否清楚、可採取行動"
pass_threshold: 0.80
```

# 建立 Eval Set

- 先收集 10-20 個真實任務。
- 每個任務保存輸入、預期輸出、允許工具、禁止行動、評分標準。
- 保留成功與失敗案例。
- 每次改 prompt、tool、skill、模型或上下文策略，都跑一次 smoke eval。

# 觀測指標

- success rate
- pass@1 / pass@n
- tool call count
- tool error rate
- token cost
- latency p50 / p95
- human escalation rate
- unsafe action attempt rate
- citation accuracy

# 反模式

- 只用 demo 問題，不用真實任務。
- 只看最終答案，不看工具軌跡。
- LLM judge 沒有 rubric。
- eval set 與 prompt 調整互相污染，導致 overfit。
- 沒有保留失敗案例。
