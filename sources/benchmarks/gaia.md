---
id: benchmark-gaia
title: GAIA
type: benchmark
source: Mialon et al.
url: https://arxiv.org/abs/2311.12983
published: 2023-11-21
retrieved: 2026-06-25
topics:
  - benchmark
  - general-assistant
  - web-browsing
  - multimodal
  - tool-use
relevance:
  vertical_agent: medium
  skill_design: medium
  tool_design: medium
  eval_design: high
status: reviewed
---

# 摘要

GAIA 測試一般 AI assistant 在推理、多模態、瀏覽與工具使用上的能力。它的價值在於題目對人類不一定難，但對 agent 需要多能力整合。

# 可轉化成我們的指引

- 垂直 agent eval 應包含「人類覺得簡單但 agent 容易失敗」的案例。
- 答案最好可短句驗證，降低評分模糊度。
- 一般助理能力可作為垂直 agent 的基線測試。

# 風險與限制

- GAIA 是通用 benchmark，不代表特定產業流程。

# 引用

- BibTeX key: `mialon_gaia_2023`
