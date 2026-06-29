---
id: google-agent-development-kit
title: Google Agent Development Kit
type: platform-guide
source: Google
url: https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/adk
published: null
retrieved: 2026-06-25
topics:
  - agent-framework
  - multi-agent
  - enterprise
  - deployment
relevance:
  vertical_agent: medium
  skill_design: medium
  tool_design: medium
  eval_design: medium
status: reviewed
---

# 摘要

Google ADK 是以 enterprise agent development 為定位的開源框架，強調從 agents、tools 擴展到 multi-agent systems，並支援 debug 與 deployment。

# 核心主張

- Agent 開發應像軟體工程一樣有結構、debug、部署流程。
- 從簡單 agent 開始，再成長為更複雜的 multi-agent。
- 框架層提供工具整合與部署能力，但仍需要明確任務設計。

# 可轉化成我們的指引

- 將 agent lifecycle 納入開發流程：local dev、debug、eval、deploy、monitor。
- 對 enterprise 場景，工具權限、部署環境、觀測性要早於 demo 設計。

# 風險與限制

- 平台導向較強；若未使用 Google 生態，仍可只借鑑 lifecycle 與架構概念。

# 引用

- BibTeX key: `google_adk_docs`
