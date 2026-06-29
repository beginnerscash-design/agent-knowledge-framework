---
id: benchmark-browsecomp
title: BrowseComp
type: benchmark
source: Wei et al.
url: https://arxiv.org/abs/2504.12516
published: 2025-04-16
retrieved: 2026-06-25
topics:
  - benchmark
  - browsing-agent
  - hard-to-find-information
  - web-research
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: high
status: reviewed
---

# 摘要

BrowseComp 測 agent 是否能透過持續瀏覽找到難以搜尋、資訊糾纏的答案。它適合支撐 research agent、OSINT agent、market intelligence agent 的 eval 思路。

# 可轉化成我們的指引

- 瀏覽型 agent eval 要測 persistence 與 creative search，不只是第一頁搜尋結果。
- 答案應短而可驗證，方便自動評分。
- 記錄搜尋路徑，分析 agent 是否過早停止或被低品質來源帶偏。

# 風險與限制

- BrowseComp 偏 fact-finding，不覆蓋長篇報告與歧義需求。

# 引用

- BibTeX key: `wei_browsecomp_2025`
