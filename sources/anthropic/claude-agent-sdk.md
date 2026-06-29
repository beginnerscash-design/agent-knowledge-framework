---
id: anthropic-claude-agent-sdk
title: Building Agents with the Claude Agent SDK
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk
published: 2025-09-29
retrieved: 2026-06-25
topics:
  - agent-sdk
  - agent-loop
  - computer-use
  - subagents
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: high
  eval_design: medium
status: reviewed
---

# 摘要

Anthropic 以 Claude Agent SDK 說明如何把 Claude Code 的 agent loop 泛化到其他垂直任務。核心 loop 是 gather context、take action、verify work、repeat。這篇對建立自己的 agent runtime 與能力邊界很有價值。

# 核心主張

- 給 agent 一個可操作的電腦環境，能讓它像人類工作者一樣讀檔、搜尋、寫程式、檢查結果。
- Subagents 可用來平行化與隔離 context。
- 檔案系統本身可以成為 context engineering 的媒介。
- Agent 要能驗證自己的工作，可靠性才會提升。

# 可轉化成我們的指引

## Agent 設計

- 垂直 agent runtime 應支援 context gathering、action tools、verification tools。
- 對長任務支援 compaction、notes、checkpoint 或 session log。

## Skill 設計

- Skill 可以作為 agent 可載入的任務能力，放在檔案系統中讓 agent 自行發現。

## Tool 設計

- 除了 API tools，也要考慮 general-purpose execution：shell、script、file operations。
- 可被 code 呼叫的工具可降低多輪自然語言 tool call 的成本。

## Eval 設計

- 驗證工具要成為 eval 的一部分，例如測試、lint、渲染、查詢、交叉比對。

# 風險與限制

- 給 agent 電腦環境會提高能力，也提高安全隔離與權限管理要求。

# 引用

- BibTeX key: `anthropic_claude_agent_sdk_2025`
