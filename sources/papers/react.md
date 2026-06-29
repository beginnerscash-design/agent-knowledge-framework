---
id: paper-react
title: ReAct: Synergizing Reasoning and Acting in Language Models
type: paper
source: Yao et al.
url: https://arxiv.org/abs/2210.03629
published: 2022-10-06
retrieved: 2026-06-25
topics:
  - reasoning
  - acting
  - tool-use
  - agent-loop
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: medium
status: reviewed
---

# 摘要

ReAct 是工具型 agent 的基礎論文之一，將 reasoning traces 與 task-specific actions 交錯產生，使模型能邊思考邊與外部環境互動。

# 核心主張

- 只推理不行動，容易受限於內部知識；只行動不推理，容易缺乏計畫。
- Reasoning 可以追蹤目標、調整計畫與處理例外。
- Acting 讓模型取得外部資訊與改變環境。

# 可轉化成我們的指引

- Agent loop 應設計為 observe / reason / act / observe，而不是單次回答。
- 工具結果要回到模型可理解的觀察中，支援下一步決策。
- Eval 可檢查 agent 是否在關鍵步驟使用外部資訊修正假設。

# 風險與限制

- ReAct prompting 本身不是完整 production framework。
- 在高風險場景中，reasoning traces 不等於可靠審計，需要工具紀錄與驗證。

# 引用

- BibTeX key: `yao_react_2022`
