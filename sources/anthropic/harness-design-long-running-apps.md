---
id: anthropic-harness-design-long-running-apps
title: Harness Design for Long-running Application Development
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/harness-design-long-running-apps
published: 2026-03-24
retrieved: 2026-06-25
topics:
  - harness-design
  - long-running-agents
  - frontend
  - evaluator-optimizer
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: medium
  eval_design: high
status: reviewed
---

# 摘要

這篇文章討論長時間 autonomous app development 的 harness 設計，包含 planner、generator、evaluator 等角色，以及透過 structured artifacts 在 session 間交接 context。它對長任務垂直 agent 的分工與狀態交接很有參考價值。

# 核心主張

- Harness 設計會大幅影響 agent 表現。
- 長任務可拆成 planner、generator、evaluator 等角色。
- 跨 session 的 structured artifacts 可降低 context 遺失。
- 評估器不只是測正確性，也可檢查主觀品質，例如 frontend design。

# 可轉化成我們的指引

## Agent 設計

- 長任務 agent 應明確產出 plan、task list、handoff notes、verification report。
- 可把主觀品質任務拆成 generator 與 evaluator 互相迭代。

## Skill 設計

- 建立 `handoff-notes` skill，規範跨 session 必須記錄目標、決策、未完成事項、驗證狀態。

## Tool 設計

- 工具應支援產生可檢查 artifact，例如 screenshot、test report、rendered file。

## Eval 設計

- 長任務 eval 要測任務拆解品質、交接品質、最終 artifact 品質與驗證完整度。

# 風險與限制

- 多角色 agent 會增加 orchestration 複雜度。
- 主觀品質 evaluator 需要與人類偏好校準。

# 引用

- BibTeX key: `anthropic_harness_design_2026`
