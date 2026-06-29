---
id: benchmark-agentbench
title: AgentBench
type: benchmark
source: Liu et al.
url: https://arxiv.org/abs/2308.03688
published: 2023-08-07
retrieved: 2026-06-25
topics:
  - benchmark
  - agent-evaluation
  - multi-environment
relevance:
  vertical_agent: medium
  skill_design: low
  tool_design: medium
  eval_design: high
status: reviewed
---

# 摘要

AgentBench 是早期系統化評估 LLM-as-Agent 的 benchmark，涵蓋多個互動環境，目標是測 reasoning、decision-making、instruction following 與長程任務能力。

# 可轉化成我們的指引

- Eval 不應只測單一任務型態；垂直 agent 至少要包含多種環境或任務難度。
- 錯誤分析要分類：長期推理錯、決策錯、工具使用錯、指令遵守錯。
- 內部 eval 報告應保留 failure taxonomy。

# 風險與限制

- 通用 benchmark 與特定企業任務仍有差距；內部 eval 要用真實任務補足。

# 引用

- BibTeX key: `liu_agentbench_2023`
