---
id: orchestrator-worker
title: Orchestrator Worker
type: internal-guide
source: Internal
url: https://local/agent-knowledge-base/patterns/orchestrator-worker
published: 2026-06-25
retrieved: 2026-06-25
topics:
  - multi-agent
  - orchestration
  - research-agent
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: medium
  eval_design: high
status: distilled
---

# 摘要

Orchestrator-worker pattern 由主 agent 拆解任務、分派給 worker 或 subagent，再彙整結果。它最適合可平行探索的任務，例如深度研究、資料蒐集、多來源比對。

# 適用情境

- 任務有多個相對獨立的子方向。
- 單一 context 放不下所有探索資料。
- 工具或資料來源很多。
- 最終結果需要整合，而非每個子任務直接對使用者輸出。

# 不適用情境

- 子任務高度相依，必須頻繁同步。
- 成本敏感且單 agent 已足夠。
- 任務需要共享同一份精細狀態。

# 設計原則

- Orchestrator 負責策略、分派、品質檢查、彙整。
- Worker 負責局部探索，回傳精簡證據與結論。
- Worker 不回傳完整上下文，只回傳可引用摘要、來源與不確定性。
- Orchestrator 要有停止條件，避免無限制展開。

# Worker 回傳格式

```yaml
subtask: "研究方向"
answer: "局部結論"
evidence:
  - claim: "主張"
    source: "URL 或檔案"
    confidence: high
open_questions:
  - "仍不確定的點"
recommended_next_steps:
  - "是否需要追加搜尋"
```

# Eval 指標

- 覆蓋率：是否探索所有必要方向。
- 引用品質：是否使用可靠來源。
- 合成品質：最終答案是否消除重複與矛盾。
- 成本效率：subagent 數量與 token 是否合理。
