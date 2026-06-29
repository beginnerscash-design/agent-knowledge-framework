---
id: agent-skills-standard
title: Agent Skills Open Standard
type: standard
source: Agent Skills
url: https://agentskills.io/home
published: 2025-12-18
retrieved: 2026-06-25
topics:
  - skill-standard
  - skill-design
  - portability
  - progressive-disclosure
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: medium
  eval_design: medium
status: reviewed
---

# 摘要

Agent Skills standard 將 skill 定義為包含 `SKILL.md` 的資料夾，至少包含 `name` 與 `description` metadata，並可附帶 scripts、references、templates、assets。它是設計可攜式 skill 的核心格式。

# 核心主張

- Skill 是輕量、開放、可版本控管的能力封裝格式。
- Metadata 讓 agent 先發現 skill，完整內容只在需要時載入。
- Skills 可以攜帶指令、腳本、參考資料與模板。

# 可轉化成我們的指引

- 內部 skill 一律使用 `SKILL.md` + YAML front matter。
- `description` 必須描述觸發條件，不只描述能力名稱。
- 大型參考資料放 `references/`，驗證與可重複動作用 `scripts/`。

# 風險與限制

- 不同 agent 平台可能有自己的擴展欄位；核心 skill 應保持可攜式。

# 引用

- BibTeX key: `agent_skills_standard_2025`
