---
id: anthropic-code-execution-with-mcp
title: Code Execution with MCP
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/code-execution-with-mcp
published: 2025-11-04
retrieved: 2026-06-25
topics:
  - mcp
  - code-execution
  - tool-discovery
  - context-efficiency
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: medium
status: reviewed
---

# 摘要

這篇文章說明 agent 不一定要透過自然語言一個一個呼叫 MCP 工具；在某些情境，讓 agent 寫程式呼叫工具、過濾資料、管理中間狀態會更有效率，也更保護隱私。

# 核心主張

- 工具定義與工具結果都可能耗費大量 context。
- 透過程式碼呼叫 MCP，可以按需載入工具、過濾資料、批次執行邏輯。
- 中間資料可留在執行環境，不必全部送進模型 context。
- Tool search / filesystem-style discovery 能支援大量工具。

# 可轉化成我們的指引

## Agent 設計

- 垂直 agent 若需要處理大量資料，應支援 code execution 或 server-side filtering。
- 對多工具場景，建立工具目錄與搜尋，而非一次載入全部 schema。

## Skill 設計

- Skill 可包含範例腳本，教 agent 如何批次呼叫工具。

## Tool 設計

- MCP 工具應提供 search / inspect / execute 層級，支持 progressive disclosure。
- 對敏感資料，讓工具或執行環境完成過濾，只回傳必要摘要。

## Eval 設計

- Eval 要測 token usage、隱私暴露、工具調用效率與結果正確性。

# 風險與限制

- Code execution 需要 sandbox、權限與資源限制。
- Agent 生成的程式碼也可能有 bug，因此需要 dry run 與驗證。

# 引用

- BibTeX key: `anthropic_code_execution_mcp_2025`
