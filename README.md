# Agent 建立框架知識庫

建立日期：2026-06-25  
用途：沉澱 Agent / Skill / Tool / Eval 的研究資料，後續轉成自己的垂直 agent 與 skill 開發指引。

## 任務卡 UI

[Agent Knowledge Task Board](knowledge-ui/README.md) 將現有知識整理成可搜尋、
可閱讀來源、可勾選完成的 Agent 開發任務板。

```powershell
cd knowledge-ui
npm install
npm run dev
```

專案包含 GitHub Pages workflow；推送至公開 repository 的 `main` 後，可由
GitHub Actions 自動建置與部署。

## 知識庫格式

本知識庫採用 **Markdown + YAML front matter** 作為 source of truth。這讓人類可以直接閱讀、修改與版本控管，也讓 agent 能透過 metadata、固定章節與 JSONL chunk 進行檢索。

輔助格式：

- `references/bibliography.bib`：論文與官方文件引用清單。
- `schemas/source.schema.yaml`：來源筆記 metadata 規格。
- `schemas/skill.schema.yaml`：未來設計內部 skill 時可沿用的規格草案。
- `generated/rag_chunks.sample.jsonl`：未來從 Markdown 自動產生 RAG chunk 的樣例格式。

## 目錄

```text
sources/
  anthropic/      Anthropic 官方文章與文件
  platforms/      OpenAI、Google、Microsoft、LangGraph 等工程指南
  papers/         Agent 架構與方法論論文
  benchmarks/     Agent 評估與 benchmark 論文
patterns/         可重用 agentic pattern
guides/           轉化後的內部開發指引
schemas/          metadata 與 skill 規格
references/       BibTeX 與引用資訊
generated/        由 source of truth 產生的機器格式
```

## 推薦閱讀順序

1. [知識庫營運模型](guides/knowledge-base-operating-model.md)
2. [垂直 Agent 開發指南](guides/vertical-agent-development-guide.md)
3. [Skill 設計指南](guides/skill-design-guide.md)
4. [Tool 設計指南](guides/tool-design-guide.md)
5. [Eval 設計指南](guides/eval-design-guide.md)
6. [Workflow vs Agent](patterns/workflow-vs-agent.md)
7. [Orchestrator-Worker](patterns/orchestrator-worker.md)

## 筆記狀態

- `seeded`：初始匯入，尚未完整深讀。
- `reviewed`：已完成摘要與可轉化原則。
- `distilled`：已被整理進內部開發指南。
- `deprecated`：保留引用，但不再建議採用。

## 下一步

1. 把每篇來源筆記補上更細的案例與反例。
2. 建立 `agent-spec.yaml`、`skill-spec.yaml`、`tool-spec.yaml` 的內部標準。
3. 從 `sources/` 自動產生 `generated/rag_chunks.jsonl`。
4. 用小型 eval dataset 測試每個垂直 agent / skill 是否真的改善輸出。
