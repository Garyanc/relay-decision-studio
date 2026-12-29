# Relay 06　方案成立的条件

## 按评审角色进入
[智能汽车](https://garyanc.github.io/relay-decision-studio/cases.html?role=auto) · [产品与技术](https://garyanc.github.io/relay-decision-studio/cases.html?role=product) · [具身智能](https://garyanc.github.io/relay-decision-studio/cases.html?role=robot) · [售前解决方案](https://garyanc.github.io/relay-decision-studio/cases.html?role=solution) · [产品运营](https://garyanc.github.io/relay-decision-studio/cases.html?role=ops)

### [座舱实验：错过地标后还要不要继续讲？](https://garyanc.github.io/relay-decision-studio/cockpit.html)
[对照演示](https://garyanc.github.io/relay-decision-studio/review.mp4) · [访谈方案与版本验收](RESEARCH.md)

![时序对照](audio.png)

默认反例中，过时播放从 16 秒变成 0 秒，但候选策略只播了 1 秒。减少打扰和保留完整信息必须一起评审。修改导航、来电与地标失效时间，导出逐秒记录。执行 node replay.test.cjs 检查 576 组时序条件。

[进入作品集](https://garyanc.github.io/relay-decision-studio/)　·　[交互原型](https://garyanc.github.io/relay-decision-studio/product.html)　·　[产品需求文档](PRD.md)　·　[观看录屏](https://garyanc.github.io/relay-decision-studio/demo.mp4)

[![Relay 场景入口](cover.png)](https://garyanc.github.io/relay-decision-studio/)

同一组输入，从财务和运营看可能得出不同结论。这里有四个可以当场改参数、查依据、推翻原方案的产品实验。数据、客户和政策均为虚构示例。

## 推荐走查路线
|角色|打开案例|试着改变一件事|
|---|---|---|
|智能汽车产品|[行程评审](https://garyanc.github.io/relay-decision-studio/desk.html#drive)|模拟 C 站停运，检查为什么换站门槛失效|
|售前与交付|[采购评审](https://garyanc.github.io/relay-decision-studio/desk.html#cost)|将工时兑现比例拉到零，比较现金流与准时率|
|企业产品|[需求记忆](https://garyanc.github.io/relay-decision-studio/lab.html#memory)|确认一条记录，再提交冲突版本，在采购页载入条件|
|产品运营|[员工服务](https://garyanc.github.io/relay-decision-studio/desk.html#people)|对比仅浏览、授权跟进和匿名建议三条路径|

## 01　车主为什么拒绝一个更便宜的站？

![出发前决策](trip.png)

出发前先看能否按时到达，再比较电价与时间。额外收益不足时不打扰原计划。若原站停运，优先检查备选是否可行。另有[旅途讲解与导航打断演示](https://garyanc.github.io/relay-decision-studio/lab.html#trip)，使用预设路线与浏览器语音，不用于实际行车。

## 02　算出能回本，为什么还要试点？

![采购评审](tco.png)

默认方案三年账面净节省 63,624 元，但 72 单里只有 16 单准时。先在[配送仿真](https://garyanc.github.io/relay-decision-studio/lab.html#fleet)对照加车、错峰与缩短占梯，再讨论采购。客户应提供实际支付工时、故障接管时长和现场时序。未计残值、税费与新增改造费。

## 03　从会议原话到采购参数

![方案交接](blueprint.svg)

同一字段出现不同数量时先澄清。确认值只保存在当前浏览器，进入采购页后由用户主动加载。请勿输入真实会议与员工资料。

## 04　员工不想留记录，能否只了解资源？

![员工服务](people.png)

关怀咨询默认只浏览。匿名意见不转实名单。面试模块只判断时段是否重合，不评价候选人。行政按影响面与替代条件分派。考勤记录交专员核验。另可[按住宿日期查看差旅条款](https://garyanc.github.io/relay-decision-studio/policy.html)。

## 从需求到验收

![交互原型](wire.png)

[低保真原型与试点指标](https://garyanc.github.io/relay-decision-studio/product.html) · [测试评审台](https://garyanc.github.io/relay-decision-studio/trace/index.html) · [技术假设](DESIGN.md)

使用浏览器打开 index.html，或在项目目录运行 python3 -m http.server 8080，在同一来源下测试记录交接。运行 node verify.cjs 和 node trace/test.cjs 复核 29 条断言。站点没有生产接口、真实派工或线上审批。

三维场景采用 Three.js，保留 [MIT 许可](assets/THREE-LICENSE.txt)。动线表达参考 [deck.gl](https://github.com/visgl/deck.gl)，因果反馈参考 [LOOPY](https://github.com/ncase/loopy)。
