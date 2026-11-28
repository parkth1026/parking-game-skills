# 游戏工作流与 Wayfinder：源码事实及兼容差距

调查日期：2026-11-28。研究问题：上游协议与现有游戏技能体系的兼容差距是什么？本地票据身份为 `.scratch/game-workflow-wayfinder-compat/issues/01-upstream-compatibility-research.md`（票据由主会话保存，不随研究分支发布）。本报告只提供事实、差距和验证边界，不裁定兼容范围、技能拆分或游戏体验取舍。

## 来源和复现边界

- 上游主源根目录记作 **U**：`D:/GIT/ai-ref/mattpocock-skills/skills`，其仓库 HEAD 为 `bbadaa631c37af594e5a05c9cefacd9956136b18`；调查时该仓库 `git status --short` 为空。
- 用户点名的安装版记作 **I**：`D:/GIT/parking-agents/skills/matt-skills/engineering/wayfinder/SKILL.md`。
- 本库根目录记作 **G**：`D:/GIT/parking-game-skills`，调查开始时分支 `dev`、HEAD `31f85bffb4277648f6f11bff6d3bdddbdd0fc40f`。本报告对照工作区实际文件；其中 AGENTS、tracker、术语及当前地图是本轮新增内容，不能倒推为旧技能已有能力。
- 下文 `U/…:a–b`、`G/…:a–b` 均表示上述绝对根下的真实源码路径及 1-based 行号。来源没有使用二手文章，也没有查询线上服务。上游 CLI 命令仅是源码约定，不代表本机 CLI 或远端已运行验证。
- 研究保存分支为 `research/game-workflow-wayfinder-compat-20261128`，只保存本报告，不开 PR、不合并；本地地图、票据与 AGENTS 属于主会话工作区。推送结果在研究票的 resolution comment 记录，避免报告反复自改其提交身份。

## 主要结论

1. **两份 Wayfinder 没有语义版本差异。** U 的文件 SHA256 是 `DA3B9CE26C5128C8BD5B0099F262132320E72341544146196D81987EDC62B58A`，I 是 `0C9FA96791AEBF3B7D654CF35C6AADDE97D81F57C17B07D13B27C14D9C46561F`。直接比较两份文本、只把 CRLF 换为 LF 后逐字符相等；U 有 128 个 CRLF，I 有 0 个。因此 raw hash 差异不能作为协议分叉证据。复核对象为 `U/engineering/wayfinder/SKILL.md:1–128` 和 `I:1–128`。
2. **游戏技能已有若干同义约束，但不是完整协议继承。** 地图是索引、问题不是施工切片、真实父子身份、优先原生依赖、人不能由 Agent 代答等已写在游戏版；`wayfinder:*` 标签、按标签调用通用技能、标准恢复顺序及完整收口操作仍有缺漏。见 `G/skills/game-wayfinder/SKILL.md:10–30` 与下方矩阵。
3. **存在明确记载的偏离。** 游戏版不自动派研究代理、建分支和推送，且将每次一票改为“优先一个关键问题”；provenance 明说不继承固定配额与自动派遣。这与当前要求完整兼容的输入之间存在待决差异。见 `G/skills/game-wayfinder/SKILL.md:26`、`G/skills/parking-game-workflow/references/provenance.md:5`，对照 `U/engineering/wayfinder/SKILL.md:105–116`。
4. **本轮 tracker 文档补足了本地表达方式，工具尚未实现 tracker 运行时。** `workflow.mjs` 暴露的是 status/check/route、路径及交接字段，不会建票、领取、查依赖或回写决议；这本身不否定通过 Agent 执行 Markdown 协议的可能性，但工具绿灯不能证明生命周期兼容。见 `G/skills/parking-game-workflow/scripts/workflow.mjs:31–69`。

## 地图生命周期事实矩阵

状态说明：**已有约定**只表示实际文本相符；**缺口**表示引用链或操作未完整规定；**明确偏离**有文档直接说明；**未验证**表示本次未观察真实行为，不能当成失败或成功。

| 项目 | 上游权威事实 | 游戏体系当前事实 | 差距或边界 |
| --- | --- | --- | --- |
| 触发与终点 | Wayfinder 面向跨会话、带未知的共享决策地图；默认路线清楚即结束，可在 Notes 覆盖为包含执行。`U/engineering/wayfinder/SKILL.md:3–13` | 游戏入口按问题路由，多个未知转 game-wayfinder；地图默认交设计/实现。`G/skills/parking-game-workflow/SKILL.md:25–45`；`G/skills/game-wayfinder/SKILL.md:10,30` | **已有约定**。游戏版要求用户明确纳入执行，与上游 Notes 覆盖同向；本轮没有把地图结束当产品完成。 |
| 人类可读身份 | 人类叙述与 Decisions so far 用票标题包链接，不用裸号。`U/engineering/wayfinder/SKILL.md:15–17` | 明定用问题名称链接票。`G/skills/game-wayfinder/SKILL.md:12` | **已有约定**；需要实际回写保持。 |
| 地图权威与正文 | 单一 tracker issue，`wayfinder:map`；仅作索引；正文固定五节，开放票查询、不抄清单。`U/engineering/wayfinder/SKILL.md:21–52` | 五节、低分辨率索引、开放状态查子票均已写；原游戏版未写 map 标签。`G/skills/game-wayfinder/SKILL.md:12,17,20` | **部分已有**；本轮 tracker 新写 `Labels: wayfinder:map`。`G/docs/agents/issue-tracker.md:17` |
| 无 tracker 时 | 提示 setup；没有配置则默认 local Markdown。`U/engineering/wayfinder/SKILL.md:25` | 原游戏版要求先做“可审阅的本地草案”。`G/skills/game-wayfinder/SKILL.md:16` | **语义差距**：草案是否正式 tracker issue 并未明确。本轮 tracker 已声明 `.scratch` 是正式本地 issue，GitHub remote 不自动改变选择。`G/docs/agents/issue-tracker.md:3–5` |
| 建图前对话 | 先调用 grilling 和 domain-modeling 定目的地；广度再 grill；无雾且单会话可完成时询问用户下一步。`U/engineering/wayfinder/SKILL.md:111–112` | 有广度扫描与无需地图直接交接，未强制调用两个通用 skill。`G/skills/game-wayfinder/SKILL.md:17–19` | **缺口/行为差异**：加载约束及无雾退出动作不同。已有用户输入是否足够是逐次上下文判断，源码不能替本次用户作取舍。 |
| 子票粒度及类型 | 每票一个问题，约一段 100K token session；类型为 research/prototype/grilling/task，**标签决定类型**。`U/engineering/wayfinder/SKILL.md:55–65,124` | 每票问题、所需事实/原型/取舍与完成条件；没有 `wayfinder:<type>` 规则或固定粒度描述。`G/skills/game-wayfinder/SKILL.md:19` | **缺口**。本轮 tracker 用 Labels + Type，明确标签权威、Type 是 local 适配。`G/docs/agents/issue-tracker.md:18–19` |
| 标签与 triage | 地图和其票只能带 `wayfinder:*`，不能混 `ready-for-agent` 等实施分诊标签。`U/engineering/wayfinder/SKILL.md:65` | 原游戏版未定义该隔离；项目契约要求分诊前读 triage-labels。`G/skills/parking-game-workflow/references/project-contract.md:10` | **缺口**在原技能；本轮 tracker 已写隔离，尚未证明跨 backend 一致执行。`G/docs/agents/issue-tracker.md:13,19–20` |
| 父子和依赖建线 | 每票是 map 子票；先建齐拿真实 id，再第二遍写阻塞与交叉引用；禁止占位号。`U/engineering/wayfinder/SKILL.md:21,57,114` | 明文要求真实身份、再接父子/原生依赖及回退。`G/skills/game-wayfinder/SKILL.md:20` | **已有约定**。本轮 local 用 Parent 路径与 Blocked by 编号，是无原生能力时的表达。`G/docs/agents/issue-tracker.md:18,22` |
| 领取 | assignee 就是 claim；任何工作前先分配驱动开发者；开放未分配才是未领。`U/engineering/wayfinder/SKILL.md:67` | 写入前重读并按 tracker 领，但未自行定义 assignee。`G/skills/game-wayfinder/SKILL.md:24` | **适配依赖**。本轮明确先保存 claimed、Assignee、Session，无原子领取保证。`G/docs/agents/issue-tracker.md:21` |
| frontier | 开放、全部 blocker closed、未领取的 map children；按 tracker 顺序先取第一张。`U/engineering/wayfinder/SKILL.md:69,123` | 游戏版按目的地选可推进、无阻塞、未领问题，未固定排序。`G/skills/game-wayfinder/SKILL.md:24` | **部分缺口**。本轮 local 明确 open + Assignee none + blocker resolved + 编号排序。`G/docs/agents/issue-tracker.md:22–23` |
| 恢复与按需展开 | 先只读 map；用户指定票否则首 frontier；先 claim，按 label 执行；相关旧票按需 zoom；读 Notes 点名技能。`U/engineering/wayfinder/SKILL.md:120–128` | 有读已有地图、重读后领、最小上下文；没有完整的恢复查询及按 label/Notes 调 skill 顺序。`G/skills/game-wayfinder/SKILL.md:12,24`；`G/skills/parking-game-workflow/references/handoff.md:3–18` | **缺口**。handoff 字段不等于 tracker query，也没有自动携带 map/ticket/blocker/claim 字段。 |
| research | AFK；由调用 research 的 fresh-context 子代理解决；建图时每张研究票并行派出，保存 `research/<name>`、push、无 PR、永不合并。`U/engineering/wayfinder/SKILL.md:77,115` | game-research 要一手来源、分类事实、落报告与票/实验链接，但没有委派或 branch 生命周期；game-wayfinder 明说不自动派/推。`G/skills/game-research/SKILL.md:8–15`；`G/skills/game-wayfinder/SKILL.md:26` | **明确偏离**。独立 research skill 也要求 fresh-context 后台代理和单份引源 Markdown。`U/engineering/research/SKILL.md:6–12`。本次显式委派例不能证明普通游戏入口已自动继承。 |
| prototype | HITL，调用 prototype，链接资产。`U/engineering/wayfinder/SKILL.md:75,78` | 游戏版会选游戏问题与保真度、用户校准；不默认临时分支/远端。`G/skills/game-prototype/SKILL.md:8–18` | **已有游戏扩展及明确改写**。上游 prototype 的问题分 LOGIC/UI、throwaway 分支留存等见 `U/engineering/prototype/SKILL.md:14–26`；哪些通用规则保留仍待设计。 |
| grilling | HITL 默认；必须同时调用 grilling、domain-modeling，不能代答人。`U/engineering/wayfinder/SKILL.md:75,79` | 游戏版不代答取舍，但没有双 skill 调用。`G/skills/game-wayfinder/SKILL.md:24` | **边界已有、引用缺口**。读 glossary 不等于 active domain-modeling。`U/engineering/domain-modeling/SKILL.md:8` |
| task | 只为解除某个决定的前置阻塞；可 AFK/HITL；答案记录做了什么及所得事实。`U/engineering/wayfinder/SKILL.md:80` | 游戏版称“前置任务”，未展开 AFK/HITL 判据、完成与答复。`G/skills/game-wayfinder/SKILL.md:19` | **缺口**；不应从“task”字面把普通实施工单塞入地图。 |
| session 收口 | 每会话最多解决一票，研究例外；建图会话不人工解票。`U/engineering/wayfinder/SKILL.md:105,115–116` | “每循环优先一个关键问题”，明确不继承旧上限。`G/skills/game-wayfinder/SKILL.md:26`；`G/skills/parking-game-workflow/references/provenance.md:5` | **明确偏离**。本轮 tracker 默认恢复一张非研究票、建图不解 HITL，但这是本轮新约定。`G/docs/agents/issue-tracker.md:27` |
| resolution | resolution comment 记录答案，close，再 map 追加 gist + 标题链接；资产只链接。`U/engineering/wayfinder/SKILL.md:71,125` | 游戏版记录答案/来源/局限再关票索引，没有强制 comment 次序或资产保存位置。`G/skills/game-wayfinder/SKILL.md:28` | **部分已有**。上游 local 则允许 `## Answer` + resolved；本轮 tracker 同时要求 comment 和 Answer 链接，属更明确的本地适配，不是两个答案权威。`U/engineering/setup-matt-pocock-skills/issue-tracker-local.md:30`；`G/docs/agents/issue-tracker.md:24` |
| 雾与新票 | 能精确提问就建票，即使 blocked；不能精确提问才留 fog。解决后 create-then-wire、清除已毕业 fog，避免双存。`U/engineering/wayfinder/SKILL.md:84–93,126` | 问题清晰即建票、模糊保雾；会审查新雾，但未明确删去已转票 fog。`G/skills/game-wayfinder/SKILL.md:18,26,28` | **部分已有**；本轮 tracker 已补清除 fog。`G/docs/agents/issue-tracker.md:25` |
| 范围外与失效 | 关闭范围外票，在 Out of scope 留理由及链接，不能进 Decisions so far；只有新目的地新 effort 才重入；失效其他票可更新/删除。`U/engineering/wayfinder/SKILL.md:95–101,126` | 有移出范围、重开/替代和保历史，但没有范围外关闭的唯一索引位置，也未规定新 effort 语义。`G/skills/game-wayfinder/SKILL.md:28` | **部分缺口**。本轮 local 以 resolved + out-of-scope 回退，且要求审下游是否仍成立。`G/docs/agents/issue-tracker.md:20,22` |

## tracker 与实施分诊的边界

| 环节 | 上游源码 | 本库现状与未验证项 |
| --- | --- | --- |
| setup | 探索后让用户选择 backend；有 remote 时推荐对应 GitHub/GitLab，否则 local/other；选择写 `docs/agents/issue-tracker.md`。triage 安装后才配置 label mapping；root AGENTS/CLAUDE 导航不复制实现。`U/engineering/setup-matt-pocock-skills/SKILL.md:38–59,76–116` | 本轮选择的是 Wayfinder 未配置时的 local 默认，不是执行完整 setup 流程。产品项目读取自己的配置已有约定。`G/skills/parking-game-workflow/references/project-contract.md:7–10`；`G/docs/agents/issue-tracker.md:3–5` |
| local | `.scratch/<effort>/map.md` + 独立 NN 子文件；Type、claimed/resolved、Blocked by；扫描 frontier；Answer + 索引。`U/engineering/setup-matt-pocock-skills/issue-tracker-local.md:21–30` | 本轮增加 Labels、Parent、Assignee、Session、open 及范围外分辨，补足通用 Wayfinder 语义。没有原生原子 claim，协议要求协调；未做两个并发 writer 争领实验。`G/docs/agents/issue-tracker.md:17–27` |
| GitHub | 用 gh；native sub-issue、native dependency 为首选；DB id 不等于 issue number；按开放 blocker 和 assignee 求 frontier；comment 后 close；只写用户自己的 repo。`U/engineering/setup-matt-pocock-skills/issue-tracker-github.md:7–19,41–50` | 没有执行真实建图、建票、原生依赖、claim/close。上游文件标注 gh 2.94+ 和旧版 API fallback 是参考事实，本次没有安装版本/权限验证。无原生 sub-issue 时上游允许 map task list + Part of fallback，与通常“不复制开放票清单”的正文规则需由 backend 能力触发。 |
| GitLab | map issue/epic；child 用 Part of + relates_to；Premium/Ultimate 才 native blocked_by，否则正文回退；查 links、开放 blocker 和 assignee；note 后 close。`U/engineering/setup-matt-pocock-skills/issue-tracker-gitlab.md:37–46` | 本次没有访问 GitLab，也没有确认许可和链接能力。GitLab child 并非必须以 epic hierarchy 实现，不能把 GitHub sub-issue API 当所有 backend 的统一物理结构。 |
| labels | 五个 canonical triage 状态角色映射到项目 label；Wayfinder label 不走该表。`U/engineering/setup-matt-pocock-skills/triage-labels.md:3–15`；`U/engineering/wayfinder/SKILL.md:65` | 当前本库仅写出五角色且明确不用于地图；没有完成项目 triage-labels 映射，也不能宣称已经具备整个 triage 状态机。`G/docs/agents/issue-tracker.md:13` |
| triage | 每票恰一 bug/enhancement category + 一个 state role；状态冲突询维护者；先推荐、验证事实，必要时 grilling + domain-modeling，写 brief；恢复看历史 notes。PR/MR 仅按配置是否作为请求面，AI triage comment 有固定声明。`U/engineering/triage/SKILL.md:11–45,68–90,110–112` | 游戏入口知道何时读 triage 配置，没有链接/继承整套 triage 执行和声明。`G/skills/parking-game-workflow/references/project-contract.md:10`。地图 resolution 不因此自动套 triage 声明：它们是不同流程。 |
| 实施 handoff | to-tickets 是已确认实施 vertical slices，依赖先发布，实施票 apply ready-for-agent；不关闭原 parent。`U/engineering/to-tickets/SKILL.md:25–67` | 游戏版有实现/验证交接，但没有从决策地图到配置后实施 tracker 的规定映射。`G/skills/game-wayfinder/SKILL.md:30`；`G/skills/game-implementation/SKILL.md:21–25`。这不是要求把实施票改标 wayfinder，而是尚未规定跨流程身份关联。 |

## 流程引用原子能力：实际机制与游戏档案关联

上游引用分为三个可观察层次，不能把“提到某技能”当成已经调用：

1. **执行触发**：Wayfinder 根据标签明确调用 research、prototype、grilling/domain-modeling；Notes 又提供每 effort 的技能加载入口。来源：`U/engineering/wayfinder/SKILL.md:38,77–80,124`。
2. **按问题加载 supporting references**：prototype 根据 logic/UI 问题读取 LOGIC.md/UI.md；domain-modeling 在写词汇/ADR 时读取对应格式；setup 按 backend 选模板。来源：`U/engineering/prototype/SKILL.md:12–17`；`U/engineering/domain-modeling/SKILL.md:60–74`；`U/engineering/setup-matt-pocock-skills/SKILL.md:108–116`。
3. **配置消费与事实单源**：tracker 的物理操作由配置定义，triage role 由 mapping 定义；票存答案、map 只存摘要。来源：`U/engineering/wayfinder/SKILL.md:23–25`；`U/engineering/triage/SKILL.md:43`。这些是可核实的组合模式，不是上游声明过一套名为“atomic skill”的类型系统。

游戏体系已经用入口表实际链接八个模块，并说“只加载需要的子技能”；catalog 同样有八 route。来源：`G/skills/parking-game-workflow/SKILL.md:8–35`、`G/skills/parking-game-workflow/catalog.json:3–43`。但 game-wayfinder、game-research、game-prototype 目前是分别重写的任务步骤，未以明确触发条件引用对应通用 Matt skill。来源：`G/skills/game-wayfinder/SKILL.md:14–32`、`G/skills/game-research/SKILL.md:8–15`、`G/skills/game-prototype/SKILL.md:8–18`。这支持“已有入口到模块的分层”，不支持“通用协议已仅在一个权威处维护”。

游戏档案另有明确职责：current.json 选方向/版本/实验，revision 存目标，experiment 存假设/观察，decisions 记录方向选择；地图和子票存决策推导，tracker 存领取和依赖。来源：`G/skills/parking-game-workflow/references/project-contract.md:19–29`、`G/skills/parking-game-workflow/references/archive-protocol.md:15–30`。档案模板允许 sources/evidence 链接，但没有强制 map identity、ticket identity 或 tracker resolution id；workflow handoff 也没有这些显式字段。来源：`G/skills/parking-game-workflow/references/record-templates.md:46–58,87–97`、`G/skills/parking-game-workflow/scripts/workflow.mjs:43–45`。

因此，**双向关联仍是未指定的接口**：研究/原型/票据能放来源链接，不代表地图决议、方向选择决议及实验结论已经保持同一身份；特别是 `archive-protocol.md:30` 写“GitHub管理执行状态”，而 `project-contract.md:28` 写“项目tracker”，后者允许 local/GitLab。两处术语存在实际漂移，未来兼容方案需要处理；本报告不选定字段设计或迁移办法。

已有体验档案工具在选择方向时使用 token + 独占锁；它不保护 local issue claim。`G/skills/parking-game-workflow/references/archive-protocol.md:54–65` 与 `G/docs/agents/issue-tracker.md:21` 各自明确能力边界。不能用体验指针的并发测试推导票据领取也有并发保证。

## 本次验证与未验证事项

已执行：读取上述 owning source、核对上游 HEAD/dirty、安装版文本归一化比较、定位游戏路由及测试覆盖，并将本研究票从 open 保存为 claimed（Assignee parkth1026、Session compatibility_research）后开始调查。报告提交只使用独立临时 Git index，分支 base 为调查时 dev HEAD；实际推送及最终回写结果由该票记录。

源码边界可直接复核：

- `G/skills/parking-game-workflow/scripts/workflow.mjs:12–29` 检查 catalog、frontmatter 和 Markdown 引用存在；`:31–69` 只分派 status/check/route。
- `G/skills/parking-game-workflow/tests/workflow.test.mjs:18–59` 测路由、空/坏项目及参数；`G/skills/game-wayfinder/run-tests.mjs:1`、`G/skills/game-research/run-tests.mjs:1` 都只引入入口测试。现有测试命名或全绿不能证明真实 tracker 生命周期。
- 本报告不改实现，不新增镜像实现的测试；主会话原有测试结果不作为本研究独立运行过的检查。

尚未验证：从正常游戏入口自然加载通用技能；fresh-context 研究调用恢复；两个 session 同票领取；resolved 后真实 frontier 重算及失效票重审；雾毕业/范围外关闭全链；GitHub/GitLab 原生层级和阻塞 UI；远端 tracker 权限、CLI 命令版本；历史地图/档案迁移；游戏体验效果。当前六张 local 决策票是本次探索载体，不是这些未执行场景的验收凭据。

## 留给后续决策票的问题

报告没有替用户回答以下取舍：完整兼容包含哪些强制行为；通用 Wayfinder 与 game-wayfinder 如何分担单一权威；游戏领域模块如何被通用 ticket type 调用；地图/方向选择/实验如何链接且不复制答案；local 领取的协同强度和未来 backend 迁移如何验收。这些应在现有决策票中继续，不能以“参考了上游”或本报告完成来关闭 HITL 票。
