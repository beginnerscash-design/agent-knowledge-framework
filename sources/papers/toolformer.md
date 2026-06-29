---
id: paper-toolformer
title: Toolformer
type: paper
source: Schick et al.
url: https://arxiv.org/abs/2302.04761
published: 2023-02-09
retrieved: 2026-06-25
topics:
  - tool-use
  - self-supervision
  - api-calling
relevance:
  vertical_agent: medium
  skill_design: low
  tool_design: high
  eval_design: medium
status: reviewed
---

# 摘要

Toolformer 探索模型如何學會何時呼叫工具、呼叫哪個工具、用什麼參數，以及如何把工具結果納入後續預測。它對工具選擇與工具使用資料集設計有啟發。

# 核心主張

- 外部工具可補足模型在計算、查詢、日期、翻譯等任務上的弱點。
- 工具使用能力可以透過少量示範與自監督資料建構。
- 模型需要學會「不呼叫工具」與「何時呼叫工具」。

# 可轉化成我們的指引

- Tool eval 應測 false positive 與 false negative：不該呼叫時是否亂呼叫，該呼叫時是否漏掉。
- 為重要工具保留 few-shot examples 與失敗案例。
- 對工具選擇建立訓練/評估資料，而不是只靠工具描述。

# 風險與限制

- 論文重點在模型訓練與資料生成，不直接提供應用層架構。

# 引用

- BibTeX key: `schick_toolformer_2023`
