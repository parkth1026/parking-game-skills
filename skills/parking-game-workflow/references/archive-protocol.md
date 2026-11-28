# 体验档案协议（共享方法）

这里管理“正在探索什么游戏、想带来什么感受、现在验证哪个问题”。它独立于grilling流程，入口长期稳定。

## 先看当前

从仓库根运行：

```powershell
node .agents/skills/parking-game-workflow/scripts/experience.mjs current
node scripts/experience.mjs current --json
node scripts/experience.mjs check
```

项目docs/experience/current.json是唯一选择入口，指向方向、体验版本、当前实验与选择决议。命令读取对应版本生成摘要，不维护另一份CURRENT.md。实验为null代表未启动，不按“文件最新”猜测当前方向。

阅读顺序：current.json → 对应revisions/rNNN.md → 当前experiments/eNNN.md（若有）→ 必要时追溯决议及历史来源。

## 文件分工

| 文件 | 保存什么 | 更新方式 |
| --- | --- | --- |
| directions/方向/README.md | 方向名、版本和实验入口 | 追加索引；不重复当前状态 |
| revisions/rNNN.md | 体验一句话、参考分工、感受、原则、取舍、待证假设与来源 | 实质变化另起版本；predecessor指同方向前版 |
| experiments/eNNN.md | 假设、对照、原型/源码身份、观察、反证与结论 | planned/running可更新；completed/abandoned后归档，复测另起编号 |
| decisions/编号-短名.md | 为什么选、从哪里切到哪里、依据与影响 | 追加记录，保留旧决定 |
| archive.json | 体验版本、选择决议及已结束实验的SHA256清单 | 追加新归档项；既有摘要变动须显式审查 |
| current.json | 当前选中方向、体验版本、实验、阶段和本轮问题 | 按下面的切换协议更新 |

GitHub管理执行状态；AES保存正式需求/原答与阶段工件；Wayfinder保存历史推导；这里保存体验方向版本及探索上下文，各自只维护自己负责的事实。

## 三种变化

- 换一种游戏母体或核心循环：新建方向，首版predecessor为null，在选择决议解释跨方向继承/放弃关系。
- 同方向改变感受、参考分工、关键原则或取舍：新建下一体验版本，明确前版。
- 只比较新办法：新实验，绑定现有版本；目标不因每次调参都升级。

纯排版/错字不必新增体验语义版本，但若已归档摘要变化，需在审查中说明并显式更新摘要。实验结果不回写旧体验版本的validation；后续证据归实验，需调整体验结论时建立后继版本。

“当前选中”“用户认可”“体验有证据”分别由current、版本confirmation及实验result描述。confirmation为proposed/synthesis/confirmed，validation为not_tested/partial/supported/refuted，只陈述该快照形成时已知情况；不强求三者同时成立。

## 建立记录

版本、实验、决议均用标题后的首个JSON代码块作为元数据，正文保持可阅读的Markdown。见[记录模板](record-templates.md)。编号不复用。sources可为仓库内相对文件或HTTP链接；本地相对路径从记录文件目录解释。

阶段phase使用framing/prototype/playtest/review/implementation，仅表示本轮探索活动，不等于AES正式阶段门通过。

归档时给archive.json新增“相对本目录的文件路径: 内容SHA256”。摘要计算前只将CRLF规范为LF，防止Windows检出换行造成误报；不忽略正文/空格变化。可用Node内置crypto计算；不要通过批量重算旧条目掩盖修改。

## 切换协议

用户明确选择或改变方向，就是选择依据；直接记录，不重复索要已给的授权。Agent自行提出的替代方向保存为候选，不自动切换。

1. 运行current --json，保留token及原目标三元组。
2. 准备新体验版本/实验及选择决议。决议status为selected，from匹配旧三元组，to匹配新目标；同目标只改本轮问题/阶段也记录新决议。
3. 给新归档记录追加摘要，准备包含新decision、focus、phase、updated_at的完整下一指针文件；三元组的experiment可为null。
4. 执行下列命令，再运行check和current读回：

```powershell
node scripts/experience.mjs select --next <下一指针文件> --expect <刚读到的token>
```

命令在独占锁内核对旧token、决议from、新记录/来源/摘要，然后用临时文件替换指针。其他写入者已改变current时会拒绝覆盖，重新读取并合并意图；不绕过失败直接覆盖。锁只协调遵循协议的写入者，不是对手工编辑的事务保证。遗留锁先核对是否仍有写入者，不自动清理。

一次切换把新记录、摘要、current、必要索引和受影响引用放在同一任务提交。此处不自动commit/push。原型与Issue标明绑定哪个方向/版本；切换后逐项判断沿用、重验、暂停或替代，不自动关闭旧票。

## 校验边界

check检查指针、身份、前版链、实验版本、来源文件、决议目标与归档摘要；本地Markdown链接检查文件存在，不检查锚点与远端可达性。它不验证用户授权真伪、引用内容的语义、研究方法有效性或游戏趣味。

摘要用于发现意外改写，不是防恶意篡改：文件和清单可以同时被修改，仍需Git差异审查。未结束实验保留Git编辑历史，结束后再封存。并行分支各有本地current；合并时人工解决选择冲突，不能按日期自动选胜者。


产品档案结构从项目根解析；共享技能引用项目文件时使用明确项目根，不按本文件目录解析项目路径。校准回到[统一入口](../SKILL.md)。
