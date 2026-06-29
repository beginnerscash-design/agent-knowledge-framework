---
id: anthropic-writing-effective-tools
title: Writing Effective Tools for Agents
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/writing-tools-for-agents
published: 2025-09-11
retrieved: 2026-06-25
topics:
  - tool-design
  - mcp
  - agent-ergonomics
  - eval
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: high
status: reviewed
---

# 摘要

這篇文章把工具視為「deterministic software 與 non-deterministic agent 之間的契約」。它的重點不是如何寫 API，而是如何設計 agent 容易理解、選擇、呼叫、恢復的工具。

# 核心主張

- 工具要針對 agent 的 affordance 設計，而不是照搬既有 API。
- 多工具不一定更好；少量高價值、語意清楚的工具通常更可靠。
- Tool namespacing 可降低工具選錯的機率。
- 工具回傳要有意義、精簡、可行動。
- 應用真實任務 eval 迭代工具設計。

# 可轉化成我們的指引

## Agent 設計

- Agent spec 要列出主要行動，再由這些行動推導工具，而不是從現有 API 反推 agent。

## Skill 設計

- Skill 應說明特定任務中工具的使用順序、常見錯誤與復原策略。

## Tool 設計

- 工具名稱使用業務語意，例如 `search_invoices`、`create_refund_request`。
- 大量資料查詢要提供 search / filter / pagination，避免 list-all。
- 回傳包含 `status`、`summary`、`data`、`warnings`、`next_actions`。
- 危險工具應支援 dry run、確認與審計紀錄。

## Eval 設計

- 為每個工具建立 agent-driven eval：看模型是否能選對工具、填對參數、理解回傳、處理失敗。
- 工具改版需要 regression eval，避免改善一個任務卻破壞其他任務。

# 風險與限制

- 工具設計很容易被既有後端 API 結構綁架。
- 如果沒有 eval，工具 prompt 與 schema 的改動很難判斷好壞。

# 引用

- BibTeX key: `anthropic_writing_effective_tools_2025`
