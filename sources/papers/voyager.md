---
id: paper-voyager
title: Voyager
type: paper
source: Wang et al.
url: https://arxiv.org/abs/2305.16291
published: 2023-05-25
retrieved: 2026-06-25
topics:
  - skill-library
  - lifelong-learning
  - code-generation
  - self-verification
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: high
  eval_design: high
status: reviewed
---

# 摘要

Voyager 是以 Minecraft 為環境的 open-ended embodied agent，核心組件包含 automatic curriculum、skill library 與 execution feedback。它對「可累積 skill library」非常重要。

# 核心主張

- Agent 可把成功行為保存為可重用程式技能。
- 自動 curriculum 可推動 agent 探索新任務。
- Execution errors 與 self-verification 可用來改進技能。

# 可轉化成我們的指引

- 內部 skill library 應區分候選、已驗證、已棄用 skill。
- 成功任務可被萃取成 skill，但必須經 eval 與審核。
- Skill 應可組合，讓 agent 透過既有能力解決新任務。

# 風險與限制

- Minecraft 環境與企業任務差距大；重點在 skill library 思想，不是具體方法。
- 自動新增 skill 需要安全審核，避免把錯誤流程產品化。

# 引用

- BibTeX key: `wang_voyager_2023`
