---
id: paper-reflexion
title: Reflexion
type: paper
source: Shinn et al.
url: https://arxiv.org/abs/2303.11366
published: 2023-03-20
retrieved: 2026-06-25
topics:
  - reflection
  - memory
  - self-improvement
  - feedback
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: medium
  eval_design: high
status: reviewed
---

# 摘要

Reflexion 提出不更新模型權重，而是透過語言回饋與 episodic memory 改善 agent 後續決策。這對垂直 agent 的錯誤復盤、session memory 與 eval feedback loop 很有用。

# 核心主張

- Agent 可從外部或內部 feedback 產生反思文字。
- 反思記憶可改善後續 trial 的決策。
- 語言回饋比傳統 RL 更容易接入應用層。

# 可轉化成我們的指引

- 每次 agent 失敗後產生 structured postmortem：失敗原因、修正策略、下次注意事項。
- 只有經審核的反思才能進入長期記憶，避免把錯誤學成規則。
- Eval pipeline 可自動把失敗案例轉成 skill 或 prompt 改進候選。

# 風險與限制

- Reflection 可能合理化錯誤，不能取代外部驗證。
- 長期記憶需要去重、時間戳與失效機制。

# 引用

- BibTeX key: `shinn_reflexion_2023`
