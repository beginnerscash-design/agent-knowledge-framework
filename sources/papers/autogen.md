---
id: paper-autogen
title: AutoGen
type: paper
source: Wu et al.
url: https://arxiv.org/abs/2308.08155
published: 2023-08-16
retrieved: 2026-06-25
topics:
  - multi-agent
  - conversation-programming
  - human-in-the-loop
  - tool-use
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: medium
  eval_design: medium
status: reviewed
---

# 摘要

AutoGen 是早期具代表性的 multi-agent conversation framework 論文，展示如何用多個可對話 agent、工具與人類輸入組合出不同應用。

# 核心主張

- 多 agent 可以透過 conversation pattern 合作解題。
- Agent 可混合使用 LLM、人類輸入與工具。
- Conversation pattern 可用自然語言與程式碼定義。

# 可轉化成我們的指引

- Multi-agent 不一定代表完全自治；可設計人類在迴圈中。
- Agent role 要有明確責任與交互規則。
- 對話式 orchestrator 需要防止無限討論，必須有停止條件。

# 風險與限制

- 多 agent conversation 容易產生成本與不穩定性。
- 對 production 系統，還需補 state、security、observability。

# 引用

- BibTeX key: `wu_autogen_2023`
