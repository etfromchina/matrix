# Matrix 的世界模型

[English](#english) · [参与共创](../CONTRIBUTING.md)

**设想把声音关掉，世界里还有什么会发生？** 如果答案是「潮水继续上涨，石阶被淹没，行人改走坡道」，我们已经有了一个可以共同推敲的模型。

我们希望创作者一起描述三件事。

1. **世界里有什么。** 一座岸边的码头、两条通路、不同高度的台阶、一艘船和在此等船的人。环境可以取材于现实，也可以完全虚构。
2. **它怎样变化。** 时间推进会改变水位，水位影响通行，错过一班船可能改变一段约定。角色只能根据自己感知或获知的事情行动。
3. **从哪里感知它。** 站在岸边、船上和室内，对同一片水面的听觉体验不同。声音设计可以选择怎样表达距离和遮挡。切换为字幕、地图、图像或触觉时，所有人依据的水位和历史应当一致。

## 一个可拆开协作的提案 · 涨潮的码头

仓库里已有[可接入的候船台](../examples/pier.json)，支持从广场往返。下面是对它的**设计提案**。示例数值完全虚构，不代表真实前海潮汐。当前引擎尚未实现水位、台阶和坡道。

| 参与方向 | 可以交付的小作品 | 别人怎样验证 |
| --- | --- | --- |
| 环境 | 写一张虚构潮位表，标明世界时间、单位和高度基准 | 同一时刻重新进入，水位相同 |
| 场景 | 画一张小图，标出广场、低台阶、高坡道、候船台的连接 | 从两端都能找到坡道，涨潮时没人被困住 |
| 物理与规则 | 规定水面达到低台阶的高度时，这段路暂不可走 | 用台阶下方、齐平、上方三个水位测试 |
| 生命与事件 | 写一个需要赶船的角色，选择绕行或等下一班 | 没有获知涨潮消息的角色不会隔空知道路况 |
| 听觉与无障碍 | 设计水拍台阶的远近变化，提供能说清替代路线的描述 | 闭眼能找到坡道，静音后仍可从文字获知路况 |

假设低台阶高 1.00 米，坡道在测试范围内始终开放。以「水位达到台阶高度时关闭」为例，提案可以包含四个检查。

| 水位或操作 | 通行结果 |
| --- | --- |
| 0.99 米 | 两条路都可以走 |
| 1.00 米 | 低台阶关闭，坡道可走 |
| 1.01 米，关闭音频后重进 | 低台阶仍关闭，坡道可走 |
| 退潮至 0.99 米 | 低台阶重新开放，已经错过的渡船不会回来 |

一个人可以只画图，另一个人可以只指出「退潮时应该怎样」。这些都值得[单独提出](https://github.com/etfromchina/matrix/issues/new?template=world.md)。

## 从局部规律到宇宙规则

一个码头的通行规则只影响这两条路。重力、时间、能量和信息传播的规则可能影响所有地方。提议改变这些基础规律时，请说明适用范围、边界和对已有历史的影响。

例如，在一个虚构区域里，每过去一小时，外界过去两小时。可以先指定世界时钟作为事件排序的依据，再讨论区域里的钟如何显示、旅客离开时带走哪一种年龄、消息从一区到另一区需要多久。用一封跨区回信做检验，让发送、收到和回复能按设定的顺序重现。当前双城原型只是把同一个时刻换算为两个时区。

如果两种设定彼此冲突，可以先将它们写成不同方案，分别给出适用区域和验证案例，再讨论如何连接。新的规则需要说明是否影响旧存档。仓库目前没有自动合并规则、平行宇宙或多人同步功能。

## 哪些部分已经能改

- [内容包](../content/)描述地点、出入口、别名、时区、场景文字、已有音色和角色在场时间。加入新地点可参考[码头示例](../examples/pier.json)。
- [世界引擎](../src/world.js)处理移动、时间、承诺及事件。新状态与行为需要代码和[测试](../test/world.test.js)。单纯在 JSON 中加一个字段不会产生新的物理行为。
- [音频实现](../web/audio.js)用 Web Audio 合成环境声。[浏览器界面](../web/app.js)负责语音、字幕、操作和个人存档。如果提案改变的是世界事实，先说明关掉声音以后还能怎样验证它。

## English

**Mute the sound. What still happens?** If the tide keeps rising, the steps flood, and pedestrians take the ramp, we have a model that different contributors can work on together.

Describe what exists, how it changes over time, and what an observer can perceive from a particular location. A listener aboard a boat and another behind a closed window should hear different things. A future map or haptic interface should agree with both about the water level and which paths are open.

### Proposal · A tidal pier

The [pier example](../examples/pier.json) already connects a deck to the square. The tide, steps, and ramp below are **proposed additions**. These invented numbers describe a fictional scenario.

- A local observer can provide a tide table with times, units, and a shared reference height.
- A designer can sketch two routes between the square and the deck, one by the steps and one by the ramp.
- A developer can test when the steps close. A writer can explore what happens when someone misses a ferry.
- A sound designer can convey water reaching the steps. A playtester can check whether the ramp is discoverable by ear or through text alone.

Suppose the low step is 1.00 m high and the ramp remains open throughout this test.

| Condition | Expected outcome |
| --- | --- |
| Water at 0.99 m | Both paths are open |
| Water at 1.00 m | Steps close, ramp stays open |
| Water at 1.01 m, reload with audio muted | Steps remain closed, ramp stays open |
| Water returns to 0.99 m | Steps reopen, the missed ferry stays gone |

### From local behavior to universal laws

A rule for two paths has a narrow scope. A change to gravity, time, energy, or information propagation could affect every place. Define where the law applies, what crosses the boundary, and what happens to existing history.

Imagine a region where one hour passes for every two outside. Which clock orders events? How much does a traveler age? Trace a message and its reply across the boundary to test the proposed order of events. The current prototype displays one shared clock in two time zones. Different rates of time, automatic rule merging, parallel universes, and live multiplayer are future possibilities.

If two proposals conflict, describe each as an alternative with its own scope and examples. Discuss how they could coexist before changing shared behavior or existing saves.

### Where to contribute today

[Content packs](../content/) describe places, paths, aliases, time zones, scene text, existing sounds, and character schedules. New behaviors require changes to the [engine](../src/world.js) and [tests](../test/world.test.js). Adding a JSON field alone cannot change the physics. The [audio code](../web/audio.js) synthesizes sounds, while the [browser client](../web/app.js) handles interaction and saves.

[Propose one piece of the world](https://github.com/etfromchina/matrix/issues/new?template=world.md) · [Contribution guide](../CONTRIBUTING.md#english)
