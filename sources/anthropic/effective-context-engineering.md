---
id: anthropic-effective-context-engineering
title: Effective Context Engineering for AI Agents
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
published: 2025-09-29
retrieved: 2026-06-25
topics:
  - context-engineering
  - memory
  - retrieval
  - long-horizon-agents
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: medium
  eval_design: medium
status: reviewed
---

# 摘要

這篇文章把 prompt engineering 擴展成 context engineering：重點不只是寫什麼指令，而是每一次模型推理時要讓哪些資訊進入有限的 context。對垂直 agent 來說，這是知識庫、skill、工具回傳、session log 與 memory 的核心設計依據。

# 核心主張

- Context 是有限資源，更多 token 不一定帶來更好結果。
- Agent loop 會持續產生新資訊，因此需要動態整理 context。
- 大量資料應用搜尋、摘要、note-taking、compaction、subagent 隔離等策略管理。
- Context management 是 agent reliability 的核心，不只是成本優化。

# 可轉化成我們的指引

## Agent 設計

- Agent runtime 要把穩定規則、任務狀態、工具結果、外部知識分層。
- 長任務需要 session log、checkpoint 或記憶檔，而不是只靠當前 context。

## Skill 設計

- Skill 應把 metadata 與長內容分離，讓 agent 先知道 skill 存在，再按需讀取。
- Skill 內部資源要有索引與路徑說明。

## Tool 設計

- 工具回傳要 token efficient，只回傳決策需要的資訊。
- 大型資料工具應支援查詢、過濾與摘要。

## Eval 設計

- Eval 應測 context 策略：過多、過少、錯誤排序、錯誤摘要都可能導致失敗。
- 長任務 eval 要觀察 agent 是否遺失目標、重複行動或忽略早期限制。

# 風險與限制

- 摘要與 compaction 會做不可逆取捨，需要能回查原始 session 或來源。
- Retrieval 可能取回語意相近但任務不相關的內容。

# 引用

- BibTeX key: `anthropic_context_engineering_2025`
