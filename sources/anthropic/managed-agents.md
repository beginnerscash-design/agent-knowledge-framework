---
id: anthropic-managed-agents
title: Scaling Managed Agents
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/managed-agents
published: 2026-04-08
retrieved: 2026-06-25
topics:
  - managed-agents
  - long-horizon-agents
  - sandbox
  - security
  - session-log
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: medium
status: reviewed
---

# 摘要

Anthropic 用 Managed Agents 說明長任務 agent 的基礎設施設計：把 brain、hands、session 分離。對我們來說，這是做 production agent 時非常重要的安全與可靠性參考。

# 核心主張

- Harness、sandbox、session log 應解耦，讓每個部分可替換、可恢復、可隔離。
- Agent 生成的程式碼不應和憑證放在同一個可讀環境。
- Session log 是長任務的 durable context object，可供恢復與查詢。
- Sandbox / tools 應以小介面被 agent harness 呼叫。

# 可轉化成我們的指引

## Agent 設計

- Production agent 架構分為 brain、hands、session、policy、observability。
- 長任務必須有可恢復 session，而不只靠當前 prompt。

## Skill 設計

- Skill 可以描述任務流程，但不應直接包含敏感憑證或秘密。

## Tool 設計

- 工具代理層應處理憑證，agent 不直接接觸 token。
- Sandbox 失敗應回傳可恢復錯誤，讓 agent 可重試或重建環境。

## Eval 設計

- 除功能 eval 外，要測重啟恢復、sandbox failure、權限邊界、憑證不可見性。

# 風險與限制

- 架構較重，早期 prototype 不一定需要完整 managed-agent 形態。
- 但只要涉及長任務、外部系統寫入或敏感資料，就應儘早考慮這些邊界。

# 引用

- BibTeX key: `anthropic_managed_agents_2026`
