---
id: anthropic-agent-skills
title: Equipping Agents for the Real World with Agent Skills
type: official-guide
source: Anthropic
url: https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills
published: 2025-10-16
retrieved: 2026-06-25
topics:
  - skill-design
  - procedural-knowledge
  - progressive-disclosure
  - context-engineering
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: medium
  eval_design: medium
status: reviewed
---

# 摘要

Anthropic 將 Agent Skills 定義為包含 `SKILL.md`、腳本、參考資料與資源的資料夾，用來把程序知識封裝成 agent 可按需載入的能力。這是後續建立「垂直 agent / skill 開發指引」的核心來源。

# 核心主張

- Skill 是把領域知識、流程、工具使用方式與範本包成可重用能力。
- Skill 的設計關鍵是 progressive disclosure：先讓 agent 看到 metadata，需要時才載入完整內容與資源。
- Skill 比單純 prompt 更可維護，因為它能攜帶 scripts、templates、references。
- Skill 適合捕捉團隊或組織的偏好與 SOP。

# 可轉化成我們的指引

## Agent 設計

- 垂直 agent 應由「基礎 agent loop + domain skills + tools + eval」組成。
- 多個垂直場景可共用同一個 agent runtime，只替換 skills 與工具權限。

## Skill 設計

- 每個 skill 需要清楚的觸發描述、使用邊界、工作流程與驗證方式。
- `SKILL.md` 不應塞滿長文件；長文件應放 `references/`。
- 可機械化步驟應放進 `scripts/`，讓 agent 呼叫而不是憑語言描述重做。

## Tool 設計

- Skill 可以教 agent 什麼時候使用哪些工具，以及工具結果如何解讀。
- 對於複雜工具，skill 應包含範例與失敗恢復策略。

## Eval 設計

- Skill eval 至少要測觸發準確率、輸出品質、是否遵守流程、是否能在缺資料時詢問。

# 風險與限制

- Skill 會讓 agent 更有能力，也可能帶來供應鏈與權限風險。
- Skill 描述過寬會過度觸發，描述過窄則可能漏用。
- 需要建立內部審核與版本控管流程。

# 引用

- BibTeX key: `anthropic_agent_skills_2025`
- Related: https://agentskills.io/home
