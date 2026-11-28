# Parking Game Workflow

游戏探索、设计、开发与验证的方法工具体系。统一入口是 [parking-game-workflow](skills/parking-game-workflow/SKILL.md)，用户描述任务，Agent按当前问题组合方法，而不是每次从头跑全部阶段。

## 接入项目

将本仓库skills接入项目的 `.agents/skills`；Windows可使用junction。技能由本仓库版本化，体验方向、实验与证据留项目docs，两个仓库分别提交。

项目AGENTS方法论部分只需：

> 本项目所有工作先使用 `.agents/skills/parking-game-workflow/SKILL.md`。由该入口读取项目当前状态、选择子技能、执行人机分工与证据协议，并持续沉淀方法改进。

未接入项目按 [项目契约](skills/parking-game-workflow/references/project-contract.md)初始化，已有资料优先沿用，不强造用户决定。

## 使用

在聊天中从 `$parking-game-workflow`开始，或由AGENTS导航读取本技能。工具提供状态读取与明确阶段的文件路由，Agent承担语义判断与执行：

```powershell
node .agents/skills/parking-game-workflow/scripts/workflow.mjs status --project .
node .agents/skills/parking-game-workflow/scripts/workflow.mjs route design --project .
node .agents/skills/parking-game-workflow/scripts/workflow.mjs check --project .
```

任何目录都可用共享脚本的绝对路径并显式传入项目根。工具不自动生成用户偏好、启动Agent、发布Issue或运行游戏。

## 方法组成

| 阶段 | 技能 |
| --- | --- |
| 方向与体验校准 | experience-compass |
| 事实与参考调研 | game-research |
| 多个未决问题的路线 | game-wayfinder |
| 感受到系统/规则/数值 | game-design-translation |
| 可体验候选与比较 | game-prototype |
| 完整可玩实现与故障修复 | game-implementation |
| 工程/设计/体验分层取证 | game-verification |
| 方法与工具持续改进 | game-retrospective |

子技能输入与退出条件、交接协议、人机边界均由统一入口导航。决策地图默认用于规划；实施交付主线和原始体验问题保留各自职责。方法借鉴与适配见 [来源记录](skills/parking-game-workflow/references/provenance.md)。

## 验证与迭代

```powershell
node skills/parking-game-workflow/run-tests.mjs
```

测试可独立运行，不要求当前仓库拥有游戏项目档案。覆盖档案协议、切换保护、文件路由和便携接入；不认证模型自然语言触发准确率或游戏趣味。各技能references/design.md记录设计依据与实践，方法复盘后最小修正并回归；不以规则数量衡量体系质量。

本库只依赖Node内置模块。项目技术栈、引擎工具与其他已安装技能按需组合，不复制其完整能力文档。
