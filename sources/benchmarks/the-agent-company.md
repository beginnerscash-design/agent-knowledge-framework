---
id: benchmark-the-agent-company
title: TheAgentCompany
type: benchmark
source: TheAgentCompany authors
url: https://arxiv.org/abs/2412.14161
published: 2024-12-18
retrieved: 2026-06-25
topics:
  - benchmark
  - workplace-agent
  - simulated-company
  - consequential-tasks
relevance:
  vertical_agent: high
  skill_design: high
  tool_design: high
  eval_design: high
status: reviewed
---

# 摘要

TheAgentCompany 模擬公司環境，讓 agent 透過瀏覽、寫程式、執行程式、與同事溝通等方式完成工作任務。它對設計企業垂直 agent 的任務集很有參考價值。

# 可轉化成我們的指引

- 企業 agent eval 應包含跨工具、跨角色、跨文件的任務。
- 任務要有業務意義，而不是只測 isolated capability。
- 可以建立「模擬公司」或「模擬部門」作為內部 eval sandbox。

# 風險與限制

- 模擬公司仍不等於真實組織；真實部署需要更多安全、權限與人類流程。

# 引用

- BibTeX key: `the_agent_company_2024`
