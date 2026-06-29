---
id: openai-agents-sdk
title: OpenAI Agents SDK
type: platform-guide
source: OpenAI
url: https://developers.openai.com/api/docs/guides/agents
published: null
retrieved: 2026-06-25
topics:
  - agents-sdk
  - handoffs
  - guardrails
  - observability
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: high
status: reviewed
---

# 摘要

OpenAI Agents SDK 文件把 production agent 拆成 agent definitions、tools、handoffs、guardrails、state、integrations 與 observability。這提供了另一套工程 vocabulary，可用來對照 Anthropic 的 skills / tools / context engineering。

# 核心主張

- Agent 是模型、instructions、tools 與 runtime behavior 的組合。
- 複雜工作流需要 handoff、guardrails 與 human review。
- Tracing 與 observability 是 debug agent 的基本能力。

# 可轉化成我們的指引

- 內部 agent spec 應有 `handoff`、`guardrails`、`state`、`observability` 欄位。
- 高風險工具調用前後都應可加 guardrail。
- Agent 執行結果要可追蹤，不只保存最後回答。

# 風險與限制

- SDK 具體 API 會變動；本知識庫只萃取穩定設計原則。

# 引用

- BibTeX key: `openai_agents_sdk_docs`
