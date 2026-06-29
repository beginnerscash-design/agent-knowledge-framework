---
id: langgraph-workflows-agents
title: LangGraph Workflows and Agents
type: platform-guide
source: LangChain
url: https://docs.langchain.com/oss/python/langgraph/workflows-agents
published: null
retrieved: 2026-06-25
topics:
  - workflow
  - agent
  - durable-execution
  - human-in-the-loop
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: medium
  eval_design: medium
status: reviewed
---

# 摘要

LangGraph 文件用工程框架角度整理 workflow 與 agent pattern，並強調 durable execution、streaming、debugging、deployment、human-in-the-loop 與 persistence。它很適合作為 production orchestration 的對照資料。

# 核心主張

- Workflow 有預定路徑；agent 動態決定流程與工具使用。
- 長任務 agent 需要 persistence 與 durable execution。
- Human-in-the-loop 是高風險工具調用與長流程的重要設計。

# 可轉化成我們的指引

- 內部 pattern 應與 graph / state machine 對齊，方便未來落地到 LangGraph 或類似 runtime。
- 對需要暫停、審核、恢復的任務，不能只靠無狀態 request/response。

# 風險與限制

- LangGraph 是具體框架，知識庫應抽象出 pattern，不鎖死技術選型。

# 引用

- BibTeX key: `langgraph_workflows_agents_docs`
