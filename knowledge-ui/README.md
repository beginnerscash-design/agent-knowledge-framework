# Agent Knowledge Task Board

將工作區中的 Agent 開發知識庫整理成可勾選的任務卡 UI。

## 功能

- 15 張 Agent 開發任務卡，依基礎、架構、能力、品質、Production 與知識營運分類。
- 自動掃描 `guides/`、`patterns/` 與 `sources/` 的 Markdown front matter。
- 搜尋任務、來源與 topics。
- 依全部、未完成、已完成篩選。
- 任務內容與對應 Markdown 筆記可直接在右側閱讀器切換。
- URL hash 可深連結特定任務與知識內容。
- 完成進度儲存在瀏覽器 `localStorage`。
- 支援桌面與手機版。

## 開發

```powershell
cd "C:\Users\stanl\OneDrive\文件\Agent 開發框架\knowledge-ui"
npm install
npm run dev
```

預設網址：

```text
http://127.0.0.1:5173
```

## 建置

```powershell
npm run build
```

建置前會執行：

```powershell
npm run generate
```

這會重新掃描知識庫並生成：

```text
src/generated/knowledge.json
```

任務卡定義位於：

```text
src/data/tasks.js
```

新增知識來源後重新執行 `npm run dev` 或 `npm run build`，內容索引就會更新。

## GitHub Pages

Repository 內已包含：

```text
.github/workflows/pages.yml
```

推送至 `main` 後，GitHub Actions 會：

1. 安裝 `knowledge-ui` 相依套件。
2. 從 Markdown 重新產生知識索引。
3. 執行 Vite production build。
4. 將 `knowledge-ui/dist` 部署至 GitHub Pages。

首次使用時，在 repository 的 `Settings > Pages` 將 Source 設為
`GitHub Actions`。

Vite 會從 `GITHUB_REPOSITORY` 自動判斷 project Pages 的 base path，因此
repository 可以使用任意名稱。
