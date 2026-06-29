---
id: benchmark-swe-bench
title: SWE-bench
type: benchmark
source: Jimenez et al.
url: https://arxiv.org/abs/2310.06770
published: 2023-10-10
retrieved: 2026-06-25
topics:
  - benchmark
  - coding-agent
  - github-issues
  - execution-eval
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: medium
  eval_design: high
status: reviewed
---

# 摘要

SWE-bench 用真實 GitHub issues 與 pull requests 測 coding agent 是否能修改程式碼並通過測試。它是設計 coding / software maintenance agent eval 的重要參考。

# 可轉化成我們的指引

- Coding agent 的完成條件應是測試、lint、build 或可執行驗證通過。
- Eval case 要保留 issue 描述、repo 狀態、預期測試與 patch。
- 真實任務常需要跨檔案理解，不能只測 isolated function generation。

# 風險與限制

- Benchmark 可能受資料污染影響；內部專案 eval 更能代表實際能力。

# 引用

- BibTeX key: `jimenez_swebench_2023`
