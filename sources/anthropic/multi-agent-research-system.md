---
id: anthropic-multi-agent-research-system
title: How We Built Our Multi-Agent Research System
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/multi-agent-research-system
published: 2025-06-13
retrieved: 2026-06-25
topics:
  - multi-agent
  - orchestrator-worker
  - research-agent
  - eval
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: high
status: reviewed
---

# 摘要

Anthropic 以 Research 功能為例，說明多 agent 系統如何透過 lead agent 與 subagents 平行搜尋、過濾與彙整資訊。這是設計 research agent、market intelligence agent、due diligence agent 的重要參考。

# 核心主張

- Multi-agent 最適合可平行探索、資訊量超過單一 context、工具很多的任務。
- Lead agent 負責規劃與整合；subagents 負責局部探索並回傳精簡結果。
- 多 agent 系統會顯著增加 token 與成本，因此只適合高價值任務。
- Eval 要結合小樣本快速迭代、LLM judge 與人類測試。

# 可轉化成我們的指引

## Agent 設計

- 只有在任務可平行化時才使用 multi-agent。
- Lead agent 的 prompt 應定義分工、努力預算、停止條件與整合標準。
- Subagent 回傳證據摘要，而不是完整搜尋過程。

## Skill 設計

- 可建立 `deep-research` skill：包含查詢拆解、來源品質、引用格式、subagent 回傳格式。

## Tool 設計

- Research 工具要支援搜尋、開頁、摘錄、引用、來源品質判斷。
- Subagent 工具權限可小於 lead agent，降低風險。

## Eval 設計

- Rubric 可含 factual accuracy、citation accuracy、completeness、source quality、tool efficiency。
- 小型 eval set 應代表真實研究問題，而不是只測 trivia。

# 風險與限制

- 多 agent 成本高，且協調失誤可能放大。
- 不適合高度依賴共享狀態或需要緊密同步的任務。

# 引用

- BibTeX key: `anthropic_multi_agent_research_2025`
