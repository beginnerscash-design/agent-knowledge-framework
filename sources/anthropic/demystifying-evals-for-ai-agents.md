---
id: anthropic-demystifying-evals-for-ai-agents
title: Demystifying Evals for AI Agents
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
published: 2026-01-09
retrieved: 2026-06-25
topics:
  - eval
  - agent-quality
  - deployment
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: high
  eval_design: high
status: reviewed
---

# 摘要

這篇文章聚焦 agent eval 的困難：agent 會多輪推理、呼叫工具、改變狀態，不能只用傳統單輸入單輸出測試。它提供建立自動 eval、LLM-as-judge 與人工覆核的實務方向。

# 核心主張

- Eval 讓開發團隊在 production 前看見行為變化。
- Agent eval 要測輸出，也要測工具軌跡與過程合理性。
- 不同風險層級需要不同 grader：程式化檢查、LLM judge、人類審核。
- Eval 應在開發早期就開始，小樣本也有價值。

# 可轉化成我們的指引

## Agent 設計

- Agent spec 必須同步定義 eval spec，不能等實作完才補。
- 每個 agent 都要有停止條件、失敗條件與人工接管條件。

## Skill 設計

- Skill 發布前要有觸發與不觸發案例。
- Skill 變更時要跑 regression eval。

## Tool 設計

- Tool eval 不只測 API 正常，也測 agent 是否理解工具。
- 工具回傳格式改動需要檢查 agent 是否仍能正確下一步。

## Eval 設計

- Eval set 應包含 happy path、邊界、錯誤資料、惡意輸入。
- LLM judge 必須使用固定 rubric，並抽樣與人類判斷對齊。

# 風險與限制

- LLM-as-judge 會有偏差，不能完全取代人工審核。
- Eval set 容易被 prompt 過度擬合，需要保留 held-out cases。

# 引用

- BibTeX key: `anthropic_agent_evals_2026`
