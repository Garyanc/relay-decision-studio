# Relay · 赶得上 18:40 的会吗？

[推演这一单](https://garyanc.github.io/relay-decision-studio/)　·　[观看操作](https://garyanc.github.io/relay-decision-studio/story.mp4)　·　[服务蓝图与试点](https://garyanc.github.io/relay-decision-studio/method.html)　·　[研究资料](https://garyanc.github.io/relay-decision-studio/library.html)

[![场景入口](cover.png)](https://garyanc.github.io/relay-decision-studio/)

一位出差旅客需要在抵店后借到投屏转接头。车机给出最快的充电站，酒店表示可以送到房间。两边的建议单独看都合理，一起执行却可能迟到。

**设计问题：谁负责交接之间的等待？** 先在同一条时间线上比较选择，再决定需要改动哪一环。项目使用虚拟行程和合成订单，不涉及实际客户数据。

## 先改一个条件

1. 选择快充站 B。预计 18:14 到店，入住后加入配送队列。
2. 从 8 台切换到 10 台。预计交接仍为 18:44。设备等待减少两分钟，等梯时间恰好增加两分钟。
3. 将每单占梯从 60 秒降至 42 秒，交接约在 18:33。这是待验证的干预假设，需现场确认可行性。
4. 只有酒店确认库存、旅客同意且方便自取时，才切换为前台交接。示例约 18:19 取到。自取不能计作机器人履约。
5. 改变途中延误，重新查看排队结果。推演到拿到设备为止；按时接入会议需要另外验证。

![相同旅客的三种配送配置](queue.png)

## 一条请求如何穿过旅程

~~~mermaid
flowchart LR
 A[补能与延误] --> B[预计到店]
 B --> C[入住完成]
 C --> D[插入酒店订单队列]
 D --> E[送房时刻]
 C --> F[双方确认自取]
 E --> G[交接余量]
 F --> G
 G --> H[核实会议接入与前台成本]
~~~

scenarios.js 估算停车时间，journey.js 复用同一批背景订单，按时间将旅客插入。设备按最早空闲分配，电梯按先到先服务。story.js 更新四个阶段并导出决策快照。自取时配送结果仅作反事实比较。现场记录、库存确认和会议接入仍是试点设计。

## 三个需要共同回答的问题
|观察|决策证据|还缺什么|
|---|---|---|
|旅客是否愿意改线或接收提醒？|[收益门槛](https://garyanc.github.io/relay-decision-studio/desk.html#drive) · [座舱时序](https://garyanc.github.io/relay-decision-studio/cockpit.html)|不同路线和软件版本的受控体验记录|
|酒店需要加车还是调整交接？|[采购测算](https://garyanc.github.io/relay-decision-studio/desk.html#cost) · [需求记录](https://garyanc.github.io/relay-decision-studio/lab.html#memory)|真实客流、设备占用、付款和排班凭证|
|补救是否把成本转嫁给别人？|[访谈计划](RESEARCH.md) · [运营口径](https://garyanc.github.io/relay-decision-studio/method.html)|前台工时、其他订单延误、拒绝与失联记录|

其他场景是独立的验证工具，不与主旅程共享实时数据。早期模块说明见 [PRD](PRD.md)。

## 本地运行
解压后打开 index.html，或运行 python3 -m http.server 8080。浏览器无需密钥。动画基于 Three.js，保留 [MIT 许可](assets/THREE-LICENSE.txt)。交互参考 [LOOPY](https://github.com/ncase/loopy) 与 [deck.gl](https://github.com/visgl/deck.gl)。

- node journey.test.cjs　189 种站点、设备和延误组合，外加关键时刻复核。
- node replay.test.cjs　576 组座舱优先级条件。
- node verify.cjs 与 node trace/test.cjs　出行、采购、反馈和发布规则。
