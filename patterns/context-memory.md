---
id: context-memory
title: Context and Memory
type: internal-guide
source: Internal
url: https://local/agent-knowledge-base/patterns/context-memory
published: 2026-06-25
retrieved: 2026-06-25
topics:
  - context-engineering
  - memory
  - retrieval
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: medium
  eval_design: medium
status: distilled
---

# 摘要

Context 是有限資源，不是資料倉庫。垂直 agent 應把穩定規則、任務狀態、外部資料、歷史記憶分層管理，並讓模型只在需要時看到必要資訊。

# 分層

- System instructions：穩定且不可違反的高層規則。
- Skill instructions：特定任務的程序知識。
- Working memory：本輪任務狀態、計畫、待辦。
- External memory：文件、資料庫、知識庫。
- Session log：完整事件紀錄，可查詢但不全塞 context。

# 策略

- 用檔案路徑與索引作為輕量 reference。
- 大文件先搜尋、摘錄、過濾，再放入模型。
- 長任務用 note-taking 或 checkpoint 保留關鍵狀態。
- 對不可逆的摘要與刪減要保守，必要時保留可回查的原始 session log。

# 風險

- context 過多會降低注意力品質。
- 摘要可能遺失後續需要的細節。
- 外部資料可能含 prompt injection。
- 長期記憶可能過時，需要時間戳與來源。
