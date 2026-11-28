# 游戏技能体系原则

本仓库维护 Matt Pocock 技能体系面向游戏行业的特化。处理本库及通过它接入的游戏项目时，从 [parking-game-workflow](skills/parking-game-workflow/SKILL.md) 进入，按当前问题加载所需能力。

- **协议兼容**：沿用 Matt Pocock 的 issue tracker、标签、地图、父子关系、领取、阻塞与决议回写协议；游戏特化扩展问题、证据和方法。兼容差异必须显式记录并通过决策票处理。
- **入口等价**：从 game-workflow 进入跨会话探索，应能像 Wayfinder 一样创建和继续地图、创建决策子票、维护依赖、领取 frontier、记录 resolution、更新地图关联与雾区。简单且路线明确的工作直接路由相应能力。
- **技能原子化**：流程类 skill 负责选择、顺序、状态关联和交接，引用模块类 skill 完成具体工作。模块围绕一个独立问题与完成条件组织，可被多个流程复用；通用能力优先引用现有 skill，游戏特化放在领域模块或适配层。
- **单一权威来源**：通用协议和模块各有一个权威定义，通过带触发条件的引用按需加载。地图保存决议摘要与链接，答案留在票据，游戏体验及实验事实留在项目档案。
- **规划与交付**：决策地图默认完成于路线清楚；实施由交付技能承接。决策票使用 `wayfinder:*` 标签，实施分诊使用 tracker 配置的 triage 标签。体验取舍由用户回答，事实调查与授权内工作由 Agent 推进。
- **以证据证明兼容**：修改入口、引用或 tracker 协议时，检查真实建票、领取、依赖、决议与恢复行为；静态路由检查仅证明结构。当前地图记录的是目标和待决事项，不代表兼容已经实现。

## 按需导航

- 操作本仓库票据前读取 [issue tracker](docs/agents/issue-tracker.md)；产品项目使用该项目的 tracker 配置。
- 讨论技能职责与地图术语时读取 [领域词汇](GLOSSARY.md)。
- 继续兼容方案探索时读取 [游戏工作流兼容与原子化地图](https://github.com/parkth1026/parking-game-skills/issues/1)，按 tracker 查询当前 frontier。

## Agent skills

### Issue tracker

Issues and specs are tracked in GitHub Issues for `parkth1026/parking-game-skills`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels are used without overrides. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one root `GLOSSARY.md` and `docs/adr/`. See `docs/agents/domain.md`.
