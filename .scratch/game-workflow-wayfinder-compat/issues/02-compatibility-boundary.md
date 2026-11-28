> **Historical snapshot — migrated on 2026-11-28.**
> Authoritative issue: https://github.com/parkth1026/parking-game-skills/issues/3
> Query and update GitHub for current status, assignments, dependencies, and decisions. The metadata and text below preserve the pre-migration snapshot.

Title: 完整兼容的范围与通过标准如何界定？
Labels: wayfinder:grilling
Type: grilling
Status: open
Assignee: none
Parent: ../map.md
Blocked by: 01

## Question

基于差距事实，完整兼容具体约束哪些可观察行为与数据语义？哪些上游行为直接继承，哪些通过游戏适配实现，现有分歧怎样消除或明确记录？

和用户通过具体情境确认：从游戏入口启动跨会话探索，应当与 Wayfinder 在建图建票、标签、关系、领取及更新上达到什么等价；哪些游戏特化属于新增能力。结束时形成可逐项验证的兼容边界，区分用户已定原则和本轮新取舍。

前置：[上游协议与现有游戏技能体系的兼容差距是什么？](01-upstream-compatibility-research.md)。
