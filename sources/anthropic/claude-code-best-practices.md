---
id: anthropic-claude-code-best-practices
title: Claude Code Best Practices for Agentic Coding
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/claude-code-best-practices
published: 2025-04-18
retrieved: 2026-06-25
topics:
  - coding-agent
  - verification
  - workflow
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: medium
  eval_design: high
status: reviewed
---

# 摘要

這篇文章從 Claude Code 的使用方式出發，對 coding agent 的工作循環很有啟發：先探索、再計畫、再實作、最後驗證。對任何垂直 agent 來說，這個模式可泛化成 gather context、plan、act、verify、iterate。

# 核心主張

- 給 agent 明確上下文與可執行驗證方式。
- 大任務先探索與規劃，不要直接改。
- 讓 agent 使用真實工具檢查結果，而不是只靠自信回答。
- 保留專案記憶與操作習慣，減少每次重新發現。

# 可轉化成我們的指引

## Agent 設計

- 所有垂直 agent 都應有固定 loop：探索、計畫、執行、驗證、回報。
- 對高變更任務，先建立 plan 或 todo，再逐步執行。

## Skill 設計

- 可建立 `run-and-verify`、`review-output`、`prepare-plan` 等通用 skill。
- Skill 中要寫明「如何驗證」，而不是只寫「做得更好」。

## Tool 設計

- 對 coding / 文件 / 資料 agent，工具應提供讀取、修改、執行、驗證閉環。

## Eval 設計

- Eval 應要求 agent 產出可驗證 artifact，而非只產生文字說明。

# 風險與限制

- Coding agent 的模式可泛化，但非 coding 場景需要替換成該領域的真實驗證工具。

# 引用

- BibTeX key: `anthropic_claude_code_best_practices_2025`
