# Relay · 产品实践笔记

[打开作品集](https://garyanc.github.io/relay-decision-studio/)　·　[个人实践日志](https://garyanc.github.io/relay-decision-studio/reflections.html)　·　[浏览设计笔记](https://garyanc.github.io/relay-decision-studio/notes.html)

[![作品首页](cover.png)](https://garyanc.github.io/relay-decision-studio/)

我喜欢试驾，也喜欢听不同的人怎么描述同一个问题。把观察做成一个可以改条件的原型，往往比停在第一种解释上更有意思。这里记录三个独立的兴趣专题，尤其留意那些让我改变主意的反例。

|专题|最初的疑问|原型里的反例|
|---|---|---|
|[智能汽车](https://garyanc.github.io/relay-decision-studio/index.html?t=0)|导航结束后，沿途故事还要继续吗？|过时播放降到零，乘客却只听到一秒。|
|[机器人服务](https://garyanc.github.io/relay-decision-studio/index.html?t=1)|多买两台能否解决高峰超时？|加车后 P95 没变，更多设备在等电梯。|
|[企业协作](https://garyanc.github.io/relay-decision-studio/index.html?t=2)|收到新数字就覆盖旧记录吗？|格式正确不代表口径一致。|

## 看一个想法怎样变化

![阶段笔记](journal.png)

每份笔记分为缘起、调研计划、产品取舍、实现、原型复盘和推广运营。切换专题保留当前阶段。可以[对照推广方案](https://garyanc.github.io/relay-decision-studio/index.html?t=0&s=5)，也可以[写自己的本机日志](https://garyanc.github.io/relay-decision-studio/log.html)。日志仅存当前浏览器，导出后自行保管。

## 方法与边界

[实验索引](https://garyanc.github.io/relay-decision-studio/library.html) · [原型](https://garyanc.github.io/relay-decision-studio/product.html) · [需求文档](PRD.md) · [研究计划](RESEARCH.md)

案例使用合成条件，尚未开展客户试点、市场投放或真实车机接入。过去尝试过把出行与配送放进同一次差旅，作为[跨场景练习](https://garyanc.github.io/relay-decision-studio/journey.html)存档。

## 运行

解压后打开 index.html，或在目录运行 python3 -m http.server 8080。用 node replay.test.cjs、node verify.cjs、node trace/test.cjs、node journey.test.cjs 复核模拟逻辑。三维场景使用 Three.js，保留 [MIT 许可](assets/THREE-LICENSE.txt)。交互参考 [LOOPY](https://github.com/ncase/loopy) 和 [deck.gl](https://github.com/visgl/deck.gl)。
