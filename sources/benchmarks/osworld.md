---
id: benchmark-osworld
title: OSWorld
type: benchmark
source: Xie et al.
url: https://arxiv.org/abs/2404.07972
published: 2024-04-11
retrieved: 2026-06-25
topics:
  - benchmark
  - computer-use
  - multimodal-agent
  - execution-eval
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: high
status: reviewed
---

# 摘要

OSWorld 評估 multimodal agents 在真實作業系統環境中完成開放式電腦任務的能力。它對任何 computer-use agent、RPA-like agent、桌面操作 agent 都很重要。

# 可轉化成我們的指引

- Computer-use eval 要有初始環境設定與 execution-based evaluator。
- 需要記錄 GUI 操作、檔案狀態、應用狀態與最終驗證。
- 工具權限與 sandbox 非常重要，因為 agent 會操作真實環境。

# 風險與限制

- 建立與維護真實 OS eval 成本高。
- GUI grounding 與操作知識可能成為瓶頸。

# 引用

- BibTeX key: `xie_osworld_2024`
