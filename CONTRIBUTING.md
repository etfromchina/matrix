# 一起建造 Matrix

[English](#english) · [世界模型与示例](docs/03-WORLD-MODEL.md) · [已有讨论](https://github.com/etfromchina/matrix/issues)

从一件你熟悉的事情开始。一张街道草图、一段关于潮汐的观察、一个能推翻现有规则的反例，都能帮助别人建造这个世界。欢迎使用中文或英文。

## 不写代码也能参与

- [提出一个世界设想](https://github.com/etfromchina/matrix/issues/new?template=world.md)。写出一件会发生的事、它在什么条件下发生、什么情况下不会发生。人物、环境、物理规律、宇宙规则和感知方式都可以讨论。
- [分享一次试玩](https://github.com/etfromchina/matrix/issues/new?template=playtest.md)。在哪一步迷路了？当时听到什么，原本想往哪里走？不必上传原始录音。
- 在已有提案下补充一个例外、一张图或一次测试。想和其他人一起做，可以留言说明你愿意负责哪一部分。

比如「当水漫过最低一级台阶，我希望能听出这条路已经走不通。要是我已经在码头上呢？」这就是一个完整的起点。[看看它可以怎样发展成一个模型](docs/03-WORLD-MODEL.md)。

## 提交内容或代码

1. Fork 仓库，在自己的分支上实现一个能单独验证的改动。可以先看[启动说明](README.md#快速开始)和[地点示例](examples/pier.json)。
2. 添加地点时，为它选一个唯一的 `包名.地点名`，用 `links` 接入已有地点，用 `exits` 指明如何离开。检查从两端都能按设计通行。新增行为时，给出触发和不触发的测试，说明对旧存档的影响。
3. 运行 `npm run check` 和 `npm test`。交互改动请用 `npm start` 试玩。文档修改检查链接和示例即可。
4. 向 `main` 提交 Pull Request，写明改动、复现步骤、已验证和未验证的部分。可以附上关联的 Issue。社区通过讨论和评审决定哪些内容进入共同版本。

## 素材、隐私与许可

只分享你有权公开的内容。附上作者、来源、许可或授权范围以及改动说明。请勿提交密钥、精确私人住址、私人对话、可识别的路人声音或玩家存档。涉及真实地点时，可以采用虚构角色与概化的位置。

项目代码及素材的统一对外许可尚未确定。请标明第三方素材各自的使用条件。授权范围不清楚时，可以先用文字描述设计，暂不附上素材。

## English

Start with something you know. A street sketch, a field observation, or a counterexample to a rule can help someone else build part of the world. Chinese and English are both welcome.

### Without code

- [Propose a world idea](https://github.com/etfromchina/matrix/issues/new?template=world.md). What changes, when does it happen, and when should it stay the same? Environments, physical scenes, universal laws, characters, and ways of perceiving the world are all welcome.
- [Share a playtest](https://github.com/etfromchina/matrix/issues/new?template=playtest.md). Where did you lose your way? What did you hear, and where were you trying to go? No raw recordings are needed.
- [Join an existing discussion](https://github.com/etfromchina/matrix/issues) with a sketch, exception, or test. Say which piece you’d like to work on.

“When the lowest step floods, how do I hear that the route is blocked? What if I’m already on the pier?” is enough to start. [See how that question becomes a model](docs/03-WORLD-MODEL.md#english).

### With content or code

1. Fork the repository and make one independently testable change on a branch. See the [quick start](README.en.md#quick-start) and [sample place](examples/pier.json).
2. Give each place a unique `pack.place` ID. Use `links` to connect from an existing place and `exits` to leave. Try both directions. For new behavior, test when it triggers and when it should not. Describe effects on old saves.
3. Run `npm run check` and `npm test`. Try interactive changes with `npm start`. For documentation, check the links and examples.
4. Open a pull request against `main`. Describe the change, how to reproduce it, what you tested, and what remains unverified. Link related issues if available. Discussion and review determine what enters the shared version.

### Materials, privacy, and licensing

Only share material you have permission to publish. Include the creator, source, license or permission scope, and modifications. Omit credentials, private addresses, private conversations, identifiable bystander audio, and player saves. Fictional characters and approximate locations work well.

Project-wide licensing for code and media is still undecided. State the terms for any third-party material. If permission is unclear, share a written description first and leave the asset out.
