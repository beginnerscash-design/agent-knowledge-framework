---
id: microsoft-agent-framework
title: Microsoft Agent Framework
type: platform-guide
source: Microsoft
url: https://learn.microsoft.com/en-us/agent-framework/overview/
published: null
retrieved: 2026-06-25
topics:
  - agent-framework
  - multi-agent
  - enterprise
  - state-management
relevance:
  vertical_agent: medium
  skill_design: low
  tool_design: medium
  eval_design: medium
status: reviewed
---

# 摘要

Microsoft Agent Framework 延續 Semantic Kernel 與 AutoGen 的概念，提供 single-agent、multi-agent、session state、telemetry、filters 等 enterprise features。它的價值在於提醒我們：agent framework 不只要能跑 prompt，也要能接入企業軟體工程基礎設施。

# 核心主張

- Agent 框架需要支援多 agent orchestration 與 session-based state。
- Enterprise 場景需要 type safety、filters、telemetry 與模型/embedding 支援。
- 若一般 function 能解決，不一定要使用 AI agent。

# 可轉化成我們的指引

- 對企業垂直 agent，必須規劃 state、telemetry、filter 與權限。
- 內部指南要保留「不要用 agent」的判斷分支。

# 風險與限制

- 框架仍在快速演進，具體 API 不宜作為長期知識庫核心。

# 引用

- BibTeX key: `microsoft_agent_framework_docs`
