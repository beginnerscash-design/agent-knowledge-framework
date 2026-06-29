---
id: paper-generative-agents
title: Generative Agents
type: paper
source: Park et al.
url: https://arxiv.org/abs/2304.03442
published: 2023-04-07
retrieved: 2026-06-25
topics:
  - memory
  - planning
  - reflection
  - simulation
relevance:
  vertical_agent: medium
  skill_design: medium
  tool_design: low
  eval_design: medium
status: reviewed
---

# 摘要

Generative Agents 提出 observation、memory、reflection、planning 的 agent 架構，用於模擬可信的人類行為。雖然不是直接面向企業工具 agent，但它對 memory 與 planning 的分層很有參考價值。

# 核心主張

- Agent 需要記錄觀察、檢索相關記憶、反思並規劃行動。
- 高層反思可從多個低層觀察中萃取。
- 記憶檢索應考慮相關性、重要性與時間新近性。

# 可轉化成我們的指引

- 長期 agent 記憶應包含事件、反思、計畫三種層次。
- 垂直 agent 的 memory 不應只是聊天紀錄，還要能萃取可用規則。
- 記憶檢索要加入時間與重要性，不只做語意相似。

# 風險與限制

- 模擬型 agent 與任務型 agent 的目標不同，不能直接照搬。
- 長期記憶可能累積錯誤，需要審核。

# 引用

- BibTeX key: `park_generative_agents_2023`
