# 游戏技能体系原则

本仓库维护 Matt Pocock 技能体系面向游戏行业的特化。处理本库及通过它接入的游戏项目时，从 [parking-game-workflow](skills/parking-game-workflow/SKILL.md) 进入，按当前问题加载所需能力。

核心兼容边界是 **Issue 规范及下游消费接口**：游戏工作流使用游戏专门方法探索和设计，输出能由 Matt 的 `to-spec`、`to-tickets`、`implement` 等技能按相应阶段继续处理的标准工件。内部访谈方法、模块实现和调用顺序可以针对游戏强化。

完整工作流覆盖 **探索 → 本轮需求锁定 → 执行与验收 → eval 与反馈 → 下一轮**。执行主线优先沿用 Matt 的现有能力，补齐游戏领域对齐、评估和反馈回流；Issue 兼容是阶段交接约束，完整闭环是工作流目标。

本轮优先明确体系原则、Wayfinder 工件与地图操作接口、skill 撰写规范。具体新技能由实际需求驱动；示例技能名称不构成待建清单。

- **协议兼容**：沿用 Matt Pocock 的 Issue 工件角色、正文约定、标签、地图及父子/阻塞关系、领取和决议记录语义。以对应上游技能的产出及消费规范为准，兼容差异显式记录。
- **产出兼容**：从 game-workflow 进入探索，可建立标准 Wayfinder 地图和决策子票，更新关联与雾区；结论按阶段交接为 spec 和实施票。决策票、spec、实施票各遵循自己的规范，简单且路线明确的工作直接路由相应能力。
- **技能原子化**：流程类 skill 负责编排并引用模块类 skill。模块围绕独立问题与完成条件组织；同定位能力可由游戏专用模块强化或替代，例如用游戏设计访谈完成 grilling 的领域职责，同时输出兼容的 Issue。
- **单一权威来源**：Issue 规范通过明确引用复用，各模块维护自己的能力定义。地图保存决议摘要与链接，答案留在票据；游戏原型及证据按需链接。档案系统及其同步机制不作为 Issue 兼容的强制前置。
- **规划与交付**：决策地图默认完成于路线清楚；实施由交付技能承接。决策票使用 `wayfinder:*` 标签，实施分诊使用 tracker 配置的 triage 标签。体验取舍由用户回答，事实调查与授权内工作由 Agent 推进。
- **反馈闭环**：产品反馈用证据决定继续、修复或返回需求/设计/探索；方法复盘改善 Agent 的技能、规则、工具与环境。分别评估游戏目标是否达成及工作流是否可靠，测试、评审或 retro 各自只支撑其实际检查的结论。
- **以证据证明兼容**：检查游戏流程实际产出的 Issue 是否符合对应角色的规范，并能被下游 Matt 技能按阶段继续处理；文档和静态路由检查只作辅助。兼容目标不要求复制上游内部实现，也不自动要求改调用声明、锁定共享运行依赖或重建档案同步系统。

## 按需导航

- 操作本仓库票据前读取 [issue tracker](docs/agents/issue-tracker.md)；产品项目使用该项目的 tracker 配置。
- 讨论技能职责与地图术语时读取 [领域词汇](GLOSSARY.md)。
- 编写或修改 skill 时读取 [skill 撰写规范](docs/standards/skill-authoring.md)；设计其产物或地图操作时读取 [Wayfinder 接口规范](docs/standards/wayfinder-contract.md)。两份规范已完成本轮 v1 核对，存量及未来技能按实际任务另验符合性与运行效果。
- 继续体系方案探索时读取 [游戏技能体系原则、Wayfinder 接口与撰写规范](https://github.com/parkth1026/parking-game-skills/issues/1)，按 tracker 查询当前 frontier。

## Agent skills

### Issue tracker

Issues and specs are tracked in GitHub Issues for `parkth1026/parking-game-skills`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels are used without overrides. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one root `GLOSSARY.md` and `docs/adr/`. See `docs/agents/domain.md`.
