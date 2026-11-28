> **Historical snapshot — migrated on 2026-11-28.**
> Authoritative issue: https://github.com/parkth1026/parking-game-skills/issues/6
> Query and update GitHub for current status, assignments, dependencies, and decisions. The metadata and text below preserve the pre-migration snapshot.

Title: 如何分开决策票与实施票并沿用 tracker 和 triage？
Labels: wayfinder:grilling
Type: grilling
Status: open
Assignee: none
Parent: ../map.md
Blocked by: 02

## Question

当游戏地图路线清楚，如何交接规格与实施票，并沿用上游 tracker 配置、标签角色、领取和关系操作？本地 Markdown、GitHub、GitLab 等 backend 的能力差异由何处适配，现有项目如何沿用自己的标签映射？

和用户确定决策/实施的生命周期边界、可追踪关联及最小配置职责；保持 Wayfinder 子票仅有 wayfinder 标签，具体 backend 行为以其 owning tracker 文档为准。

前置：[完整兼容的范围与通过标准](02-compatibility-boundary.md)。
