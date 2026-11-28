# 游戏技能体系原则

本仓库维护 Matt Pocock 技能体系面向游戏行业的特化。处理本库及通过它接入的游戏项目时，从 [parking-game-workflow](skills/parking-game-workflow/SKILL.md) 进入，按当前问题加载所需能力。

共用方法以 [共享工作流原则与规范入口](skills/parking-game-workflow/references/workflow-principles.md) 为权威，必须读取；该文件也由技能入口向接入项目加载，保持一份定义。核心是标准 Issue/地图操作兼容、职责原子化、按需引用、真实人判断，以及探索到反馈再循环的完整覆盖。

本轮优先明确体系原则、Wayfinder 工件与地图操作接口、skill 撰写规范。具体新技能由实际需求驱动；示例技能名称不构成待建清单。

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
