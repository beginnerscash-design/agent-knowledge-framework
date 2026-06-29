---
id: vertical-agent-development-guide
title: Vertical Agent Development Guide
type: internal-guide
source: Internal
url: https://local/agent-knowledge-base/guides/vertical-agent-development-guide
published: 2026-06-25
retrieved: 2026-06-25
topics:
  - vertical-agent
  - agent-design
  - orchestration
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: high
  eval_design: high
status: distilled
---

# 摘要

垂直 agent 不是「多塞一個強 prompt」；它是任務邊界、技能、工具、上下文、驗證、權限與營運監控的組合。第一原則是：先用最簡單的 workflow 或單次 LLM call，只有當任務需要動態規劃、工具選擇、跨步驟修正時才升級為 agent。

# 建立流程

## 1. 定義任務邊界

- 寫下 agent 要完成的業務結果，而不是只寫能力名稱。
- 列出輸入、可採取行動、輸出格式、不可做事項。
- 判斷任務是否真的需要 agent：若流程固定、資料來源固定、判斷規則清楚，優先用 workflow。

## 2. 選擇架構

- 單步任務：LLM call + retrieval + examples。
- 明確流程：workflow。
- 需要路由：routing pattern。
- 需要品質迭代：evaluator-optimizer。
- 需要平行研究：orchestrator-worker / multi-agent。
- 需要長期任務：durable session + context management + checkpoint。

## 3. 設計上下文

- 系統 prompt 只放穩定原則與不可違反的政策。
- 任務資料、公司知識、流程 SOP 應放在 skill 或檔案中，按需載入。
- 大量資料用搜尋、索引或程式過濾後再進入模型。

## 4. 設計工具

- 工具應對應 agent 的主要行動，而不是直接暴露所有 API endpoint。
- 工具名稱要反映任務語意，例如 `search_customers` 比 `list_customers` 更適合 agent。
- 工具回傳要讓 agent 能判斷下一步：狀態、關鍵欄位、失敗原因、下一個可行動建議。

## 5. 設計 Skill

- 把重複貼的指令、SOP、檢查表變成 skill。
- Skill 應包含觸發條件、步驟、可用資源、驗證方式。
- Skill 要支援 progressive disclosure：metadata 先載入，細節按需讀取。

## 6. 設計 Eval

- 先用 10-20 個真實任務樣本建立小型 eval。
- 同時測結果與過程：答案正確性、引用品質、工具使用效率、政策遵守、成本與延遲。
- 對開放式輸出可用 LLM-as-judge，但 rubric 必須明確，且要抽樣做人類覆核。

## 7. 設計安全與營運

- 高風險工具需要 human-in-the-loop 或明確確認。
- 憑證不應出現在 agent 可讀 sandbox 中。
- 記錄 session、tool calls、成本、錯誤、人工接管。
- 所有外部輸入視為不可信，包括網頁、文件、使用者上傳檔。

# 最小 Agent Spec

```yaml
name: example-agent
business_outcome: "完成某個可驗證的業務結果"
scope:
  can_do:
    - "允許的任務"
  cannot_do:
    - "禁止的任務"
inputs:
  - name: user_request
    type: text
tools:
  - search_records
  - update_record
skills:
  - domain-sop
context_sources:
  - knowledge-base
  - user-files
verification:
  - "輸出符合 schema"
  - "引用可追溯"
  - "高風險行動已取得確認"
handoff:
  human_required_when:
    - "資料不足"
    - "政策衝突"
    - "金錢、法律、醫療或權限變更"
metrics:
  - success_rate
  - tool_error_rate
  - average_cost
  - latency_p95
```

# 完成條件

一個垂直 agent 達到可試營運狀態時，至少要有：

- 清楚任務邊界。
- 至少一份 skill 或 SOP。
- 工具規格與錯誤處理。
- 小型 eval set。
- 追蹤與人工接管策略。
