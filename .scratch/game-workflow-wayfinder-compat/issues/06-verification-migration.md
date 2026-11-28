> **Historical snapshot — migrated on 2026-11-28.**
> Authoritative issue: https://github.com/parkth1026/parking-game-skills/issues/7
> Query and update GitHub for current status, assignments, dependencies, and decisions. The metadata and text below preserve the pre-migration snapshot.

Title: 怎样验证入口等价并迁移现有技能？
Labels: wayfinder:grilling
Type: grilling
Status: open
Assignee: none
Parent: ../map.md
Blocked by: 03, 04, 05

## Question

如何以代表性游戏任务验证两种入口的协议等价及领域价值，并安全迁移已有技能与项目记录？需要哪些结构检查、真实 tracker 操作、跨会话恢复、人工取舍和失败场景，才能判断兼容完成？

和用户决定可交接的迁移顺序、验证证据、回退方式与完成判据，覆盖父子/阻塞关系、领取冲突、resolution 回写、雾区推进及引用可解析性；区分静态检查、实际调用和真实用户反馈。

前置：[流程技能与原子模块的划分及引用](03-atomic-skill-boundaries.md)、[游戏探索与体验档案关联](04-game-exploration-links.md)、[tracker 与 triage 的交接边界](05-tracker-triage-handoff.md)。
