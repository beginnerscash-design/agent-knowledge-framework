---
id: tool-design-guide
title: Tool Design Guide
type: internal-guide
source: Internal
url: https://local/agent-knowledge-base/guides/tool-design-guide
published: 2026-06-25
retrieved: 2026-06-25
topics:
  - tool-design
  - mcp
  - agent-ergonomics
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: high
  eval_design: high
status: distilled
---

# 摘要

Agent tool 不是給工程師呼叫的普通 API。工具設計的使用者是非 deterministic 的模型，因此要讓模型容易選對工具、傳對參數、理解結果、知道下一步。

# 工具選擇

- 優先實作少量高價值工具。
- 不要把所有 CRUD API 直接暴露給 agent。
- 工具應映射到任務語意：搜尋、比較、建立、更新、驗證、提交。
- 大量資料先在工具或程式中過濾，不要整包丟進 context。

# 命名

- 用動詞 + 業務物件，例如 `search_invoices`、`create_refund_request`。
- 同服務工具使用 namespace，例如 `crm_search_customers`、`crm_update_customer`。
- 避免抽象名稱，例如 `execute`、`process`，除非是 sandbox 類工具且有嚴格 schema。

# 參數

- 參數要少而語意清楚。
- 必填欄位只保留真正必要的資訊。
- 使用 enum 限制狀態、類型、模式。
- 對危險操作加入 `dry_run`、`confirm` 或 human approval。

# 回傳

工具回傳要包含：

- `status`: success | partial | failed
- `summary`: 人類與 agent 都能快速理解的結果
- `data`: 精簡結構化資料
- `next_actions`: 可能的下一步
- `warnings`: 風險、限制、資料缺口
- `trace_id`: 方便追蹤與 debug

# 錯誤處理

- 錯誤訊息要可行動，避免只回 `500`。
- 區分使用者輸入錯、權限錯、外部服務錯、暫時性錯誤。
- 對可重試錯誤給 retry 建議。
- 對不可重試錯誤給替代路徑或人工接管建議。

# 工具 Eval

工具上線前至少測：

- agent 是否選對工具。
- agent 是否能填對參數。
- agent 是否能根據工具結果修正下一步。
- 工具回傳是否過長。
- 失敗時 agent 是否能恢復。

# MCP 與工具搜尋

當工具數量很多時：

- 使用 tool search 或檔案式工具目錄，讓 agent 按需發現工具。
- 只載入當前任務需要的工具 schema。
- 對大型資料操作，讓 agent 寫程式呼叫工具並在執行環境中過濾結果。
