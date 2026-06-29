---
id: workflow-vs-agent
title: Workflow vs Agent
type: internal-guide
source: Internal
url: https://local/agent-knowledge-base/patterns/workflow-vs-agent
published: 2026-06-25
retrieved: 2026-06-25
topics:
  - workflow
  - agent
  - architecture-decision
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: medium
  eval_design: medium
status: distilled
---

# 判斷問題

先問：這個任務是否需要模型自己決定下一步？

若答案是否，通常用 workflow。若答案是，才考慮 agent。

# 使用 Workflow

適合：

- 流程固定。
- 每一步的輸入輸出明確。
- 合規或營運需要高可預測性。
- 失敗處理可以事先定義。

常見 pattern：

- prompt chaining
- routing
- parallelization
- evaluator-optimizer

# 使用 Agent

適合：

- 任務路徑無法預先寫死。
- 需要動態搜尋、嘗試、修正。
- 需要跨多工具、多資料源做長鏈決策。
- 成功標準清楚，但過程開放。

# 成本與風險

Agent 通常換來更高彈性，但成本、延遲、不可預測性與 eval 難度也更高。設計時應明確寫下為什麼 workflow 不夠用。

# 內部決策表

| 條件 | 建議 |
|---|---|
| 單一輸入、單一輸出 | LLM call |
| 固定多步驟 | Workflow |
| 要分類後走不同路徑 | Routing |
| 要產生後自動檢查修正 | Evaluator-optimizer |
| 要平行探索資訊 | Orchestrator-worker |
| 要自主規劃與工具選擇 | Agent |
