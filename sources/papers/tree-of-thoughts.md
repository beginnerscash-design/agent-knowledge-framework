---
id: paper-tree-of-thoughts
title: Tree of Thoughts
type: paper
source: Yao et al.
url: https://arxiv.org/abs/2305.10601
published: 2023-05-17
retrieved: 2026-06-25
topics:
  - planning
  - search
  - reasoning
  - self-evaluation
relevance:
  vertical_agent: medium
  skill_design: low
  tool_design: low
  eval_design: medium
status: reviewed
---

# 摘要

Tree of Thoughts 將推理視為搜尋多個中間 thought 的過程，允許探索、評估與回溯。它對複雜規劃任務與多候選解生成有啟發。

# 核心主張

- 單一路徑 chain-of-thought 對需要探索與回溯的任務不足。
- 多候選 thought 可被評估、選擇與擴展。
- 推理可與搜尋策略結合。

# 可轉化成我們的指引

- 對策略、規劃、創意、疑難排解任務，先生成多個候選方案再評估。
- Evaluator-optimizer 可視為 ToT 的工程簡化版本。
- 設計 max branches 與 max depth，控制成本。

# 風險與限制

- ToT 成本較高，不適合簡單任務。
- 評估器品質決定搜尋品質。

# 引用

- BibTeX key: `yao_tree_of_thoughts_2023`
