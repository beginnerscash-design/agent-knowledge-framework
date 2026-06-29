---
id: benchmark-webarena
title: WebArena
type: benchmark
source: Zhou et al.
url: https://arxiv.org/abs/2307.13854
published: 2023-07-25
retrieved: 2026-06-25
topics:
  - benchmark
  - web-agent
  - autonomous-browsing
  - functional-correctness
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: high
status: reviewed
---

# 摘要

WebArena 提供可重現的真實風格網站環境，測試 web agent 是否能完成長鏈網頁任務。它提醒我們：真實 web task 的困難常在操作、狀態、資料查找與終局驗證，而不是單純回答問題。

# 可轉化成我們的指引

- Web agent eval 應以 functional correctness 評分，而不是看回答是否看起來合理。
- 測試環境要可重現，包含初始狀態、帳號、資料與檢查腳本。
- 內部瀏覽型 agent 應記錄每個操作與最終狀態。

# 風險與限制

- 自建網站環境與真實網路不同；仍需針對實際工具與網站做 smoke tests。

# 引用

- BibTeX key: `zhou_webarena_2023`
