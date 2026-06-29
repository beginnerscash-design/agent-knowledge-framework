---
id: paper-memgpt
title: MemGPT
type: paper
source: Packer et al.
url: https://arxiv.org/abs/2310.08560
published: 2023-10-12
retrieved: 2026-06-25
topics:
  - memory
  - context-management
  - operating-system-analogy
relevance:
  vertical_agent: high
  skill_design: medium
  tool_design: medium
  eval_design: medium
status: reviewed
---

# 摘要

MemGPT 將 LLM context 管理類比為作業系統的記憶體階層，提出 virtual context management。它對長期 memory、文件分析與多 session agent 很有啟發。

# 核心主張

- 有限 context window 需要主動管理，而不是被動截斷。
- 不同記憶層可承擔不同角色：短期 context、長期記憶、外部儲存。
- Agent 可以被教導何時把資訊移入或移出 context。

# 可轉化成我們的指引

- 垂直 agent memory 應分成 working memory、episodic memory、semantic memory。
- 重要資訊要有升級規則：何時從 session note 進入長期知識庫。
- Retrieval 與 compaction 都要可追溯來源。

# 風險與限制

- 自動記憶管理可能保存錯誤或敏感資訊。
- 需要權限、刪除、過期與審核機制。

# 引用

- BibTeX key: `packer_memgpt_2023`
