# 记录模板

复制对应模板到目标目录，填写真实内容。sources路径从记录目录出发，需真实存在；本文件中的示例编号仅为模板，不自动激活。

## 体验版本

````markdown
# 方向名：目标游玩体验 r002

```json
{
  "schema_version": 1,
  "kind": "revision",
  "id": "r002",
  "direction": "armored-auto-battler",
  "predecessor": "r001",
  "confirmation": "proposed",
  "validation": "not_tested",
  "reason": "本次为什么改变体验，而不是只换实现",
  "sources": ["r001.md"]
}
```

## 一句话

用玩家语言写一句话。

## 参考速记

参考作品分别提供什么感受/关系；没有就说明原创方向。

## 感受与原则

三到五项感受、关键取舍、继承/放弃的内容。

## 待验证与来源

未知、反证、用户原答或可追溯讨论位置。
````

## 实验

````markdown
# 实验 e001：要区分的问题

```json
{
  "schema_version": 1,
  "kind": "experiment",
  "id": "e001",
  "direction": "armored-auto-battler",
  "revision": "r001",
  "status": "planned",
  "result": "not_tested",
  "reason": "为什么这个实验会改变决定",
  "sources": ["../revisions/r001.md"],
  "evidence": []
}
```

## 假设与反证

玩家感受 → 行为/代价 → 系统动态；什么观察会推翻它。

## 对照与载体

控制变量、原型简化、资源/规则/源码身份、参与者背景。列出行为假设对应的系统职责、参数候选范围及选择理由，避免直接从感受跳到常数。

## 观察与结论

分清机械事实、Agent设计判断、用户原话与感受。未执行就写未执行；结束后绑定证据与适用范围。

## 用户校准点

需要用户判断哪个体验取舍？展示哪个可玩候选或代表片段？已有授权不重问，未获得反馈不写认可。

## 下一步决定

保留、修改、放弃或需要更多证据，以及影响哪些票据/原型。
````

## 选择决议

````markdown
# 决议：为何改变当前探索

```json
{
  "schema_version": 1,
  "kind": "decision",
  "id": "002-example",
  "status": "candidate",
  "from": {"direction":"armored-auto-battler","revision":"r001","experiment":null},
  "to": {"direction":"armored-auto-battler","revision":"r002","experiment":null},
  "reason": "改变依据与代价",
  "sources": ["../directions/armored-auto-battler/revisions/r002.md"]
}
```

## 背景、依据与影响

明确用户选择/实验发现/Agent候选；引用原答，说明哪些需求、原型、票据需重审。
准备实际切换时status为selected；它表示方向选择，不是体验已验证。
````
