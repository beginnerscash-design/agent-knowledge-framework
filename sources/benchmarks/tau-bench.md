---
id: benchmark-tau-bench
title: Tau-bench
type: benchmark
source: Sierra Research et al.
url: https://arxiv.org/abs/2406.12045
published: 2024-06-17
retrieved: 2026-06-25
topics:
  - benchmark
  - customer-service-agent
  - tool-agent-user
  - policy-following
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: high
  eval_design: high
status: reviewed
---

# 摘要

Tau-bench 評估工具型客服 agent 在真實領域規則、API 工具與模擬使用者互動中的表現。它很適合借鑑到客服、營運、訂單、退款、旅遊等 policy-heavy 垂直 agent。

# 可轉化成我們的指引

- Policy-heavy agent eval 要測多輪對話、工具使用與政策遵守。
- 模擬使用者可用於壓測 agent 的澄清、拒絕、補問與執行能力。
- 每個工具回傳要讓 agent 明確知道 action 是否成功。

# 風險與限制

- 模擬使用者品質會影響 eval 結果。
- 對高風險客服場景，仍需真人抽樣審核。

# 引用

- BibTeX key: `tau_bench_2024`
