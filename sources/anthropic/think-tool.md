---
id: anthropic-think-tool
title: The Think Tool
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/claude-think-tool
published: 2025-03-20
retrieved: 2026-06-25
topics:
  - reasoning
  - tool-use
  - policy
  - sequential-decision
relevance:
  vertical_agent: medium
  skill_design: medium
  tool_design: medium
  eval_design: medium
status: reviewed
---

# 摘要

Anthropic 曾提出 `think` tool，讓 Claude 在複雜工具使用中有一個顯式思考步驟。該文後續更新指出，較新的 extended thinking 通常是更好的選項；但它仍提供一個重要設計洞見：在長鏈工具使用與政策密集場景中，agent 需要暫停、整理新資訊、再決策。

# 核心主張

- 長鏈 tool calls 中，模型需要明確空間整理工具結果與政策約束。
- `think` 類機制適合 sequential decisions、policy-heavy environments、複雜工具結果分析。
- 對簡單工具使用或不需工具的推理，新模型的 extended thinking 更合適。

# 可轉化成我們的指引

## Agent 設計

- 對政策密集任務，agent loop 應加入「檢查政策與狀態」的中間步驟。
- 不一定要做成 tool，也可以做成 workflow step 或 evaluator。

## Skill 設計

- Skill 可要求 agent 在執行高風險動作前先列出依據、缺口與下一步。

## Tool 設計

- 若提供 think-like tool，必須明確它不取得新資料、不改變外部狀態，只記錄推理。

## Eval 設計

- 測是否降低政策違反、錯誤工具呼叫與重複行動。

# 風險與限制

- 此 pattern 可能增加 token 與延遲。
- 對支援 extended thinking 的新模型，應優先使用模型原生能力。

# 引用

- BibTeX key: `anthropic_think_tool_2025`
