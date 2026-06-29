---
id: skill-design-guide
title: Skill Design Guide
type: internal-guide
source: Internal
url: https://local/agent-knowledge-base/guides/skill-design-guide
published: 2026-06-25
retrieved: 2026-06-25
topics:
  - skill-design
  - procedural-knowledge
  - progressive-disclosure
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: medium
  eval_design: medium
status: distilled
---

# 摘要

Skill 是把程序知識、公司上下文、範本、腳本與檢查表封裝成 agent 可按需載入的資料夾。好的 skill 像給新同事的 onboarding guide：明確、可執行、可驗證，而且只在需要時載入。

# 什麼應該變成 Skill

- 經常重複貼給 agent 的流程。
- 某個領域的 SOP、標準、政策、品牌語氣。
- 需要搭配腳本、模板、範例檔的任務。
- 能明確描述觸發條件與完成條件的能力。

# 什麼不應該變成 Skill

- 一句普通偏好，例如「回答簡短一點」。
- 會頻繁變動、需要即時 API 查詢的資料。
- 沒有可驗證結果的模糊能力。
- 應該由工具或後端服務處理的 deterministic operation。

# 建議結構

```text
my-skill/
  SKILL.md
  scripts/
    validate.py
  references/
    policy.md
  templates/
    report.md
  examples/
    good-output.md
```

# SKILL.md 模板

```md
---
name: my-skill
description: Use when the user needs a specific repeatable workflow with clear input and output.
---

# Purpose

Describe the outcome this skill helps produce.

# Use When

- Trigger condition 1.
- Trigger condition 2.

# Do Not Use When

- Boundary condition 1.

# Workflow

1. Gather required inputs.
2. Read only the relevant reference files.
3. Execute or adapt the workflow.
4. Verify the result.

# Verification

- Check output schema.
- Run validation script if available.
- Compare against examples.
```

# 設計原則

- `description` 是最重要的觸發欄位，必須具體，不要寫成萬用能力。
- `SKILL.md` 只放任務流程與索引，不放整本手冊。
- 長內容放 `references/`，需要時再讀。
- 可機械化的步驟放 `scripts/`，降低模型自由發揮。
- 每個 skill 至少要有一個驗證步驟。

# Eval 建議

每個 skill 建議保留 5-10 個測試案例：

- 明確應觸發 skill 的案例。
- 不應觸發 skill 的案例。
- 缺資料時應詢問的案例。
- 錯誤輸入或邊界條件。
- 成功輸出的 golden sample。
