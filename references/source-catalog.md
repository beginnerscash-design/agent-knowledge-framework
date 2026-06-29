# Source Catalog

更新日期：2026-06-25

## Anthropic 官方來源

| ID | 主題 | 用途 |
|---|---|---|
| `anthropic-building-effective-agents` | workflow vs agent、agentic patterns | agent 架構決策基準 |
| `anthropic-agent-skills` | Agent Skills、progressive disclosure | skill 格式與封裝原則 |
| `anthropic-writing-effective-tools` | tool ergonomics、MCP tools | tool 設計規範 |
| `anthropic-effective-context-engineering` | context、memory、retrieval | context/memory 策略 |
| `anthropic-multi-agent-research-system` | orchestrator-worker、research agents | 多 agent 研究型任務 |
| `anthropic-demystifying-evals-for-ai-agents` | agent eval | eval 設計方法 |
| `anthropic-claude-code-best-practices` | explore-plan-implement-verify | agent 工作循環 |
| `anthropic-claude-agent-sdk` | agent runtime、subagents | agent loop 與 SDK 思維 |
| `anthropic-code-execution-with-mcp` | code execution、tool search | 大量工具與資料處理 |
| `anthropic-managed-agents` | sandbox、session、security | production agent 基礎設施 |
| `anthropic-think-tool` | sequential reasoning | 高風險工具鏈的思考步驟 |
| `anthropic-harness-design-long-running-apps` | planner/generator/evaluator | 長任務 harness |

## 平台與工程指南

| ID | 主題 | 用途 |
|---|---|---|
| `openai-practical-guide-building-agents` | agent use cases、safety | 產品與工程導入流程 |
| `openai-agents-sdk` | handoffs、guardrails、observability | SDK vocabulary 與 production concerns |
| `google-agent-development-kit` | enterprise ADK | lifecycle 與部署思維 |
| `microsoft-agent-framework` | state、telemetry、multi-agent | 企業框架參考 |
| `langgraph-workflows-agents` | workflow、agent、durable execution | orchestration runtime 參考 |
| `agent-skills-standard` | SKILL.md open standard | skill 可攜格式 |

## 方法論論文

| ID | 主題 | 用途 |
|---|---|---|
| `paper-react` | reasoning + acting | agent loop 基礎 |
| `paper-toolformer` | tool-use learning | 工具選擇與工具資料 |
| `paper-reflexion` | feedback + memory | 失敗復盤與反思記憶 |
| `paper-tree-of-thoughts` | search over reasoning paths | 多候選規劃 |
| `paper-generative-agents` | observation-memory-reflection-planning | 長期記憶分層 |
| `paper-voyager` | skill library | 可累積 skill library |
| `paper-autogen` | multi-agent conversation | multi-agent 角色與協作 |
| `paper-memgpt` | virtual context management | 長期記憶與 context 分層 |

## Benchmark

| ID | 主題 | 用途 |
|---|---|---|
| `benchmark-agentbench` | general agent eval | failure taxonomy |
| `benchmark-webarena` | web agent | functional correctness |
| `benchmark-swe-bench` | coding agent | repo-level execution eval |
| `benchmark-gaia` | general assistant | 多能力整合 |
| `benchmark-osworld` | computer-use agent | OS task eval |
| `benchmark-the-agent-company` | workplace agent | 企業任務 sandbox |
| `benchmark-browsecomp` | browsing agent | hard-to-find information |
| `benchmark-tau-bench` | tool-agent-user | policy-heavy service agents |

## 轉換規則

- 來源筆記先進 `sources/`，不要直接寫進指南。
- 只有重複出現在多個來源、或被內部 eval 支持的內容，才進 `guides/`。
- 如果來源之間衝突，優先保留衝突說明，不急著合併成單一規則。
