---
id: knowledge-base-operating-model
title: Knowledge Base Operating Model
type: internal-guide
source: Internal
url: https://local/agent-knowledge-base/guides/knowledge-base-operating-model
published: 2026-06-25
retrieved: 2026-06-25
topics:
  - knowledge-base
  - governance
  - rag
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: medium
  eval_design: high
status: distilled
---

# 摘要

本知識庫用 Markdown 做 source of truth，用 JSONL / embedding / index 做衍生檢索層。原始資料必須可讀、可審核、可引用；機器格式則應由原始資料生成，避免向量庫成為無法追溯的黑盒。

# 文件分層

## 1. Source Notes

`sources/` 放外部來源的摘要。每篇筆記必須回答：

- 這份來源的核心主張是什麼？
- 它對 agent、skill、tool、eval 哪一層有啟發？
- 它有什麼適用邊界？

## 2. Patterns

`patterns/` 放可重用的架構模式，例如 workflow vs agent、orchestrator-worker、evaluator-optimizer、context-memory。

## 3. Guides

`guides/` 放內部開發指引。只有當一條規則被多個來源支持、或被我們的實驗驗證後，才應進入 guide。

## 4. Generated

`generated/` 放機器可讀檔案。這些檔案可以刪除重建，不應手動維護。

# RAG Chunk 原則

- chunk 應小而完整，一個 chunk 只承載一個觀點或一組規則。
- 每個 chunk 必須保留 `source_id`、`url`、`section`、`topics`。
- 不把整篇文章塞進向量庫；只放摘要、規則、可引用的片段與內部萃取。
- 對高風險建議保留來源 URL 與人工審核狀態。

# 審核節奏

- 新來源先標 `seeded`。
- 完成摘要、規則與限制後改為 `reviewed`。
- 被整合進內部指南後改為 `distilled`。
- 若來源過時，保留但標 `deprecated`，並在內文說明替代來源。

# 命名規則

- 檔名使用小寫英文與 hyphen。
- `id` 必須與檔名接近，方便 agent 透過路徑搜尋。
- 同一來源若有官方 docs 與 blog，分開建筆記。

# 最小完成定義

一份來源筆記至少要包含：

- metadata
- 摘要
- 核心主張
- 可轉化成我們的指引
- 風險與限制
- 引用資訊
