# 项目接入与状态归属

共享技能通过junction或正常安装接入，方法和工具归技能库，产品事实归项目。所有命令显式传入项目根；默认只在当前工作目录是项目根时省略。不得从共享skill文件位置反推产品根。

项目 AGENTS 导航到本技能即可接入其明确引用的 [共享原则与规范](workflow-principles.md)。Junction 共享技能文件，不自动继承技能库根 AGENTS；共享规则由本入口加载，标准文档按真实技能库位置查找。技能库的 Issue 仓库等本地配置不传入产品项目，产品 tracker 仍由项目配置决定。

## 读取顺序

1. 项目AGENTS及适用目录规则、Git状态；遵守当前用户授权。
2. 项目 `docs/agents/domain.md`、`GLOSSARY.md` 与相关ADR（存在时），在探索产品代码前读取。
3. `docs/experience/README.md`、current.json以及被选版本/实验。工具实现见本入口scripts/experience.mjs。
4. 票据操作前读 `docs/agents/issue-tracker.md`，分诊前读triage-labels.md。连接器可用优先连接器，能力/连接缺失时用合法CLI并明确目标仓库。
5. 本任务相关源码、原型与证据；只按需深入历史。

## 最小接入

已有约定优先沿用；本工具默认档案根为项目docs/experience。新项目尚无档案时，先根据用户给定方向和已有材料形成体验摘要、选择决议和current；分清用户原话、Agent提炼与未决项，不能编造确认。若只是纯工程工作，可直接执行而不强造体验档案。

首版体验记录与选择记录的格式见[模板](record-templates.md)，生命周期见[档案协议](archive-protocol.md)。通用结构检查不会替用户选择方向。接入前核对已有文件，保留历史，不用空模板覆盖现有资料。

## 事实分别住哪里

| 内容 | 权威位置 |
| --- | --- |
| 当前探索选择 | 项目docs/experience/current.json |
| 体验一句话、参考分工与设计原则 | 对应revision快照 |
| 当前假设、原型、参数、观察与结果 | 对应experiment |
| 用户原答、正式需求与验收 | 项目既有正式包/可追溯讨论 |
| 决策路线与决议推导 | 项目决策地图和子票 |
| 工作领取、依赖、实施进度 | 项目tracker |
| 方法、共享工具与方法实践 | 本共享技能体系 |

## 接入检查

从项目根执行：

```
node .agents/skills/parking-game-workflow/scripts/workflow.mjs status --project .
node .agents/skills/parking-game-workflow/scripts/workflow.mjs check --project .
```

项目可保留兼容脚本，但只能调用共享实现，不能维护第二份校验逻辑。测试必须能在共享库没有项目docs时运行。项目不被强制命名RAID或采用某引擎、地图、预算、研究流程。

Junction是本机接入方式，不代表Git会把链接目标内容纳入项目提交；方法变更在技能仓库，产品档案在项目仓库分别审查。克隆后需接入技能库再运行方法工具。
