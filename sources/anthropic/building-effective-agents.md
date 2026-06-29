---
id: anthropic-building-effective-agents
title: Building Effective Agents
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/building-effective-agents
published: 2024-12-19
retrieved: 2026-06-25
topics:
  - agent-patterns
  - workflow
  - orchestration
  - architecture-decision
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: medium
status: reviewed
---

# 摘要

這是 Anthropic 最重要的 agent 入門工程文章之一。核心觀點是：成功的 agentic system 通常不是從複雜框架開始，而是從簡單、可組合的 pattern 開始。文章清楚區分 workflow 與 agent，並提出多個常見設計模式。

# 核心主張

- Workflow 是預先定義好的程式路徑；agent 是模型動態控制流程與工具使用。
- 先找最簡單可行方案，不要一開始就上複雜 agent framework。
- Agentic system 會增加成本與延遲，必須換來更好的任務表現才值得。
- 可重用 pattern 包含 prompt chaining、routing、parallelization、orchestrator-worker、evaluator-optimizer 與 autonomous agent。

# 可轉化成我們的指引

## Agent 設計

- 每個垂直 agent spec 都要先回答：為什麼 workflow 不夠？
- 若任務路徑固定，用 workflow；若路徑需要模型自行探索，才使用 agent。
- 架構從單一 LLM call、retrieval、workflow 逐步增加複雜度。

## Skill 設計

- Skill 不應替代架構判斷；skill 是讓 agent 更懂某個流程，不是讓不該 agent 化的任務變成 agent。
- Skill 可以對應文章中的 pattern，例如 research skill 使用 orchestrator-worker，review skill 使用 evaluator-optimizer。

## Tool 設計

- Tool 應服務於 pattern，例如 routing 需要 classifier tool，research agent 需要 search / fetch / cite tools。
- 工具數量與工具回傳內容都應控制，避免佔滿 context。

## Eval 設計

- Eval 要比較「更簡單的 baseline」與「agentic system」的差距。
- 若 agent 只提高些微品質但成本大增，應回退到 workflow。

# 風險與限制

- 文章是高層 pattern 指南，沒有提供完整 production runtime 規格。
- 對長任務、權限、安全、狀態持久化的細節需要搭配其他來源。

# 引用

- BibTeX key: `anthropic_building_effective_agents_2024`
