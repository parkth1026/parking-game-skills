> **Historical snapshot — migrated on 2026-11-28.**
> Authoritative issue: https://github.com/parkth1026/parking-game-skills/issues/2
> Query and update GitHub for current status, assignments, dependencies, and decisions. The metadata and text below preserve the pre-migration snapshot.

Title: 上游协议与现有游戏技能体系的兼容差距是什么？
Labels: wayfinder:research
Type: research
Status: resolved
Assignee: parkth1026
Session: compatibility_research
Parent: ../map.md
Blocked by: none

## Question

以 ai-ref 的 Matt Pocock 源码为基线，调查 Wayfinder、setup、tracker、triage、流程到模块引用的实际协议；对照当前游戏体系，哪些已经兼容、哪些缺失、哪些有意偏离、哪些只是文档主张尚未验证？同时核对用户点名的安装版 Wayfinder 与参考版的差异。

提供带文件及行号的事实矩阵，覆盖建图、子票、标签、领取、阻塞、frontier、resolution、雾区、研究委派、状态恢复与原子技能引用。报告保存在研究资产并从 resolution 链接；不决定最终兼容范围、不改写技能。

## Comments

### 2026-11-28 — Resolution（compatibility_research / parkth1026）

已按 research 技能完成一手本地源码调查。[事实报告](../../../docs/research/game-workflow-wayfinder-compat.md)覆盖地图生命周期、tracker backend、标签、claim、依赖/frontier、resolution、研究委派、技能引用及游戏档案关联。ai-ref 与用户点名安装版 Wayfinder 只存在 CRLF/LF 差异；当前游戏版明确改写了研究委派/分支推送与会话上限，标签及通用 skill 调用链仍有缺口；本轮本地 tracker 文本不等于运行时完整兼容。

研究资产已提交并 push 至用户自己的仓库：分支 `research/game-workflow-wayfinder-compat-20261128`，提交 `daef0d39f3c5e379e981191529eb654cab500725`；[远端固定版本报告](https://github.com/parkth1026/parking-game-skills/blob/daef0d39f3c5e379e981191529eb654cab500725/docs/research/game-workflow-wayfinder-compat.md)。`git ls-remote` 返回同一 SHA；未开 PR，此研究分支永不合并。独立临时 Git index 只加入报告；实际 index 的前后 SHA256 相同，当前分支保持 dev，四份已有 design.md 改动保留。

验证为源码/文本比较及研究资产保存，不声称已运行 GitHub/GitLab tracker 生命周期或自然入口兼容验收。本次只解决 AFK 研究票，不回答兼容范围和模块边界等 HITL 取舍。

## Answer

事实与差距以[事实报告](../../../docs/research/game-workflow-wayfinder-compat.md)为单一研究资产；分支、提交及推送验证见以上 resolution comment。后续由兼容边界、原子职责、游戏关联、tracker 交接及迁移验证票继续决策。
