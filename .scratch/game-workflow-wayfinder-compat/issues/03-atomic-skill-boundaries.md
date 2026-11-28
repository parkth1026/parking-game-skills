> **Historical snapshot — migrated on 2026-11-28.**
> Authoritative issue: https://github.com/parkth1026/parking-game-skills/issues/4
> Query and update GitHub for current status, assignments, dependencies, and decisions. The metadata and text below preserve the pre-migration snapshot.

Title: 流程技能与原子模块如何划分并引用？
Labels: wayfinder:grilling
Type: grilling
Status: open
Assignee: none
Parent: ../map.md
Blocked by: 01, 02

## Question

在兼容边界内，现有游戏技能各自哪些职责属于流程编排、原子能力或参考资料？哪些通用模块直接引用 Matt Pocock skill，哪些需要游戏适配，怎样让引用在安装后仍可解析并保持一个权威来源？

以现有技能和一条实际游戏探索路径检验边界，和用户决定模块职责、输入与完成条件、触发引用及版本/缺失依赖策略；不按篇幅或目录数量机械拆分。

前置：[兼容差距调查](01-upstream-compatibility-research.md)、[完整兼容的范围与通过标准](02-compatibility-boundary.md)。
