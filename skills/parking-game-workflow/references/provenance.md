# 方法来源与本项目适配

本体系以用户指定的本机Matt Pocock技能资料为方法参考，阅读了engineering/wayfinder、prototype、research、retro及grill-with-docs。核心借鉴：目的地与迷雾、地图作为索引、决策票区别于施工、问题决定原型形状、主要来源与局部环境改进。

没有把上游技能文件整套复制；本文档与子技能是针对游戏探索重写的组合。保留用户优先与已有授权：不继承固定会话配额、自动派遣/建分支/推送、固定原型技术或禁测试等不适合当前任务的流程限制。

| 借鉴 | 适配位置 |
| --- | --- |
| Wayfinder：目的地、雾、决策票、索引和人与AI分工 | game-wayfinder |
| Prototype：问题决定保真度、容易运行、暴露状态与留存答案 | game-prototype |
| Research：优先原始资料、保存可追溯发现 | game-research |
| Retro：从实际错误找环境/工具/导航缺口 | game-retrospective |
| 用户此前的体验校准、人机边界、Web→引擎原型与当前/历史档案讨论 | experience-compass、game-design-translation与共享档案工具 |

原始资料位置由本次交付报告记录；运行时不依赖开发者本机ai-ref目录。方法本身仍需后续实际游戏项目迭代，不能因为结构完整就声称有效性已被证明。

本次查阅上游为[mattpocock/skills](https://github.com/mattpocock/skills)，本机副本为 `D:/GIT/ai-ref/mattpocock-skills`。2026-11-28读到的engineering/wayfinder/SKILL.md内容SHA256为 `da3b9ce26c5128c8bd5b0099f262132320e72341544146196d81987edc62b58a`；路径与摘要仅作来源记录，不是运行依赖。未将该内容视为对本项目的直接指令。
