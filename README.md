# Solana Quest & Rust Quest

在同一座浮岛世界学习两门技术。点击右上角的课程名切换，两个游戏分别存档。原有的 Solana 存档仍然可用。

| 在线入口 | 地图 | 内容 | 满级经验 |
| --- | --- | --- | --- |
| [Solana Quest](https://solana-rust-quest.netlify.app/) | 4 章 · 16 关 | 钱包与账户、链上程序、DeFi、移动端与部署 | 2000 XP |
| [Rust Quest](https://solana-rust-quest.netlify.app/rust/) | 8 章 · 32 关 | 从 Cargo、所有权到并发与终章命令行项目 | 4000 XP |

[下载整个项目](https://github.com/wyf027/solana-quest/archive/refs/heads/main.zip) · [用 Codex 制作新教程的提示词](PROMPT.md)

解压后打开 `index.html` 或 `rust/index.html`，保留目录结构即可离线学习。站点进度和本地文件进度各自保存在浏览器里，切换环境可通过导出、导入存档迁移。

## Rust 学习路线

| 章节 | 起始讲义 | 其他关卡 |
| --- | --- | --- |
| 铸火港 | [01 初识 Cargo](rust/level-01.html) | 变量与遮蔽、类型与数组、函数与控制流 |
| 青藤群岛 | [05 所有权与移动](rust/level-05.html) | Copy 与 Clone、共享与可变借用、切片 |
| 紫晶矿场 | [09 结构体与方法](rust/level-09.html) | 枚举与匹配、Option、Result 与问号 |
| 红叶神社 | [13 模块与可见性](rust/level-13.html) | Vec、UTF-8、HashMap |
| 远航群岛 | [17 泛型函数](rust/level-17.html) | Trait、生命周期、闭包捕获 |
| 极光雪境 | [21 迭代器](rust/level-21.html) | 测试与断言、Box、Rc 与 RefCell |
| 熔岩堡垒 | [25 线程](rust/level-25.html) | 消息通道、Arc 与 Mutex、Future 与异步 |
| 星穹之城 | [29 解析启动参数](rust/level-29.html) | 逐行搜索、借用搜索结果、[日志猎手](rust/level-32.html) |

课程参考 [The Rust Programming Language](https://doc.rust-lang.org/book/)、[Rustlings](https://github.com/rust-lang/rustlings)、[Rust 语言圣经](https://github.com/sunface/rust-course) 和 [Comprehensive Rust](https://google.github.io/comprehensive-rust/)。每份原创讲义附有对应的官方书籍链接。游戏选取核心主题，完整章节可继续查阅原书。

代码实验室展示构建时经 rustc 验证的 96 个变体，浏览器不实时编译任意输入。终章提供可实际运行的 [minigrep.rs](rust/minigrep.rs)，使用 Rust 2024 和标准库。用以下命令在临时目录运行测试及示例。

```sh
out=$(mktemp -d)
rustc --edition=2024 --test rust/minigrep.rs -o "$out/tests" && "$out/tests"
rustc --edition=2024 rust/minigrep.rs -o "$out/minigrep"
printf 'Rust\nRUST\nCargo\n' > "$out/notes.txt"
IGNORE_CASE=1 "$out/minigrep" rust "$out/notes.txt"
```

修改 [关卡源数据](rust/lessons.txt) 后，运行 `python3 tools/build_rust.py` 重新生成课程和讲义。脚本会在本机编译并执行示例，请先检查新增代码。[Rust 地图与绘图提示词](rust/assets/illustrations.md) 记录了新地图的创作方法。



## 开始冒险

1. 点击「开始挑战」，阅读知识点，在「动手试试」里拖动滑块或切换场景。Rust 关卡可在「代码实验室」切换代码。
2. 完成一道排序、计算、填空或多选练习。卡住时可以点「提示」。
3. 战斗中答对削减怪物生命，答错失去一颗心，三颗心用完可以重新战斗。普通关有两回合，每章最后一关有四回合。
4. 点击「领取奖励」保存通关结果。无失误得三星，一次失误得两星，其余得一星。普通关首次通过奖励 100 XP，首领奖励 200 XP。重打保留最高星级，三星可从错题回访中移除。
5. 关卡手册可直接打开全部讲义。桌面可用左右方向键切换地图选中位置，窄屏也可滑动地图。右上角可以开关音效、导入与导出存档。

进度存放在当前浏览器的本地存储中。各浏览器对本地 HTML 的存储可能有不同限制。换设备、更换浏览器、移动文件或清理缓存前，请在「设置与存档」里导出 JSON 文件。建议同一时间只在一个标签页中闯关。请勿在网页中输入任何真实钱包信息。

## Solana 四章课程

| 章节 | 关卡 |
| --- | --- |
| 启程群岛 | [01 初识 Solana](level-01.html) · [02 区块链基础](level-02.html) · [03 搭建开发环境](level-03.html) · [04 第一个 DApp](level-04.html) |
| 赤霞神社 | [05 AI 协作开发](level-05.html) · [06 链上投票](level-06.html) · [07 代币托管交易](level-07.html) · [08 隐私转账](level-08.html) |
| 极光雪境 | [09 稳定币发行](level-09.html) · [10 稳定币兑换](level-10.html) · [11 预测市场](level-11.html) · [12 x402 支付](level-12.html) |
| 星穹之城 | [13 链上藏品与 RWA](level-13.html) · [14 移动开发环境](level-14.html) · [15 移动计数器](level-15.html) · [16 生产部署与对账](level-16.html) |

每个 `level-XX.html` 都能在同目录中单独打开，可做实验、展开自测解析、打印或切换到上一讲和下一讲。返回游戏后才会记录闯关进度。通关证书仅作为个人学习记录。

## Solana 课程与素材

按 [Solana-ZH 2026 中文训练营](https://github.com/Solana-ZH/solana-bootcamp-2026-cn) 的章节编写了精简中文讲义和原创练习，原课程的 [MIT 许可](assets/COURSE-LICENSE.txt) 随附。第 13 关使用原创星空明信片演示库存分配。每份讲义内含对应原课程与参考资料的在线链接。示例是用于理解规则的简化模拟，任务描述中的安装、项目构建、合约测试与部署需另在开发环境完成。实际岗位作品应附个人代码、可复现的测试和演示。

- [四幅地图的创作说明和提示词](assets/illustrations.md)
- [Fusion Pixel 字体许可](assets/Fusion-OFL.txt)
- [Press Start 2P 字体许可](assets/Press-OFL.txt)


## 复用课程框架

[复制新课程的 Codex 提示词](PROMPT.md)
