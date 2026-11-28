> **Historical snapshot — migrated on 2026-11-28.**
> Authoritative issue: https://github.com/parkth1026/parking-game-skills/issues/1
> Query and update GitHub for current status, assignments, dependencies, and decisions. The metadata and text below preserve the pre-migration snapshot.

Title: 游戏工作流完整兼容 Wayfinder 与技能原子化
Labels: wayfinder:map
Status: open

## Destination

明确 parking-game-workflow 作为 Matt Pocock 技能体系游戏行业特化的兼容方案：共用 issue tracker、标签、地图及关联生命周期，流程 skill 引用原子模块 skill，并给出可交接的职责、适配、迁移与验证标准。

## Notes

- 需求来源：用户于 2026-11-28 明确要求完整兼容 `D:/GIT/ai-ref/mattpocock-skills/skills/` 的 Wayfinder 体系，特别是 issue tracker、tag、建图建票与更新关联；流程类 skill 引用模块类 skill，并让探索更接近游戏方向。
- 用户已确定的基本原则见 [AGENTS.md](../../AGENTS.md)；它们是地图输入，不伪造为已关闭票据。
- 本图默认以方案和路线清楚为终点，包含本次明确授权的 AGENTS 原则落盘；全面重构、迁移和交付另行承接。
- 每次会话读本图、[tracker 约定](../../docs/agents/issue-tracker.md)、[领域词汇](../../GLOSSARY.md)，按问题加载 [parking-game-workflow](../../skills/parking-game-workflow/SKILL.md)。规划协议以用户点名的 `D:/GIT/parking-agents/skills/matt-skills/engineering/wayfinder/SKILL.md` 为本次执行依据；参考实现以 ai-ref 源码为准，差异需显式调查。
- 对话取舍用 grilling 与 domain-modeling，研究用 research，具体方案需反应物时用 prototype；游戏问题按需引用体验校准、设计推导、原型与验证模块。
- 研究只提供事实和差距，不代替用户裁定兼容范围、模块边界与体验方向。HITL 票等待真实交流。
- 当前 tracker 是按 Wayfinder 缺配置时的默认选择建立的本地 Markdown；未向 GitHub 发布地图。开放子票与 frontier 按 tracker 查询。

## Decisions so far

<!-- 每行只放已关闭决策票的标题链接与一句 gist。建图时留空。 -->

- [上游协议与现有游戏技能体系的兼容差距是什么？](issues/01-upstream-compatibility-research.md)：两份上游 Wayfinder 仅换行不同；游戏版在研究委派、标签/引用链与生命周期验证上仍有差距，详见事实报告。

## Not yet specified

- 首轮差距和模块边界明确后，不同游戏类型、引擎与开发阶段将暴露哪些需要独立的领域能力，以及这些能力如何通过实际项目证明其必要性。
- 选择具体迁移策略后，历史体验问题、旧地图和既有实现记录中有哪些特殊历史语义需要保留；现阶段尚不清楚例外形态。

## Out of scope

- 本次建图不全面重写或批量拆分技能；具体改动等决策路线明确后交接。
- 不为游戏项目预定玩法、引擎、体验方向或验收结论。
- 不修改上游参考仓库；不将本库地图发布到 Matt Pocock 的仓库。
