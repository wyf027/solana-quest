const course = [
  {
    "title": "初识 Cargo",
    "desc": "让第一艘飞艇报出自己的编号。",
    "monster": "煤球精",
    "notes": [
      [
        "核心概念",
        "Cargo 管理 Rust 项目。安装好工具链后，cargo new airship 创建项目，进入 airship 后用 cargo run 构建并运行。二进制项目的入口通常在 src/main.rs 的 fn main()。"
      ],
      [
        "实现细节",
        "println! 是一个宏。花括号留出位置，后面的表达式算完再填进去。用 cargo check 可以快速检查类型，不会运行程序。"
      ]
    ],
    "code": "println!(\"飞艇 {}\", 1);",
    "template": "println!(\"飞艇 {}\", ~);",
    "choices": [
      "1",
      "2 + 3",
      "4 * 3"
    ],
    "outputs": [
      "飞艇 1",
      "飞艇 5",
      "飞艇 12"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「飞艇 5」。",
      [
        "println!(\"飞艇 {}\", ____);",
        "2 + 3",
        "1",
        "4 * 3"
      ],
      "println! 是一个宏。花括号留出位置，后面的表达式算完再填进去。用 cargo check 可以快速检查类型，不会运行程序。",
      "先算占位符对应的整数表达式，再把十进制结果接在飞艇名称后面。"
    ],
    "quiz": [
      [
        "只想检查类型，应运行哪条命令？",
        "cargo check",
        "cargo run",
        "cargo new",
        "check 只检查，run 会实际启动，new 创建目录。"
      ],
      [
        "这段代码的执行结果是什么？",
        "飞艇 12",
        "飞艇 1",
        "飞艇 5",
        "先算占位符对应的整数表达式，再把十进制结果接在飞艇名称后面。"
      ]
    ],
    "testCode": "println!(\"飞艇 {}\", 4 * 3);",
    "project": "创建 airship 项目，把编号和港口名放进不同的占位符，用 cargo run 验证。",
    "folder": "ch01-03-hello-cargo.html"
  },
  {
    "title": "变量与遮蔽",
    "desc": "比较重新赋值和给旧名字绑定新值。",
    "monster": "齿轮幽灵",
    "notes": [
      [
        "核心概念",
        "let 默认创建不可变绑定。想让同一格库存反复改变，用 let mut。赋值时仍需满足原来的类型。"
      ],
      [
        "实现细节",
        "再次使用 let 声明同名变量叫遮蔽，新值可以换类型。右侧先读取外层的值，离开内层作用域后外层名字恢复可见。"
      ]
    ],
    "code": "let mut n = 3;\nn += 2;\nlet n = n;\nprintln!(\"{n}\");",
    "template": "let mut n = 3;\nn += 2;\nlet n = ~;\nprintln!(\"{n}\");",
    "choices": [
      "n",
      "n * 2",
      "n > 4"
    ],
    "outputs": [
      "5",
      "10",
      "true"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「true」。",
      [
        "let mut n = 3;\nn += 2;\nlet n = ____;\nprintln!(\"{n}\");",
        "n > 4",
        "n",
        "n * 2"
      ],
      "再次使用 let 声明同名变量叫遮蔽，新值可以换类型。右侧先读取外层的值，离开内层作用域后外层名字恢复可见。",
      "加法赋值后 n 等于 5。新绑定可继续用整数，也可以保存比较产生的布尔值。"
    ],
    "quiz": [
      [
        "哪种写法允许把同名数字变成布尔值？",
        "let n = n &gt; 0;",
        "n = true;",
        "mut n = true;",
        "遮蔽引入新绑定。可变的整数绑定仍然是整数。"
      ],
      [
        "这段代码的执行结果是什么？",
        "5",
        "10",
        "true",
        "加法赋值后 n 等于 5。新绑定可继续用整数，也可以保存比较产生的布尔值。"
      ]
    ],
    "testCode": "let mut n = 3;\nn += 2;\nlet n = n;\nprintln!(\"{n}\");",
    "project": "在内层花括号中遮蔽 n，分别输出进入前、作用域内和离开后的值。",
    "folder": "ch03-01-variables-and-mutability.html"
  },
  {
    "title": "类型与数组",
    "desc": "用数组下标读取仓库，区分整数与小数运算。",
    "monster": "铜甲虫",
    "notes": [
      [
        "核心概念",
        "Rust 会推导类型，也可用冒号显式指定。u16 是 16 位无符号整数，usize 常用作下标。数组内元素类型相同，长度固定。元组可以混合类型。"
      ],
      [
        "实现细节",
        "下标从 0 开始。读 a[1] 是第二项。正整数相除丢弃小数部分。可能越界的下标优先用 get，后面会学到它返回的 Option。"
      ]
    ],
    "code": "let a: [u16; 3] = [7, 12, 19];\nlet cargo = (a[0], \"铜\");\nprintln!(\"{}{}\", cargo.0 / 2, cargo.1);",
    "template": "let a: [u16; 3] = [7, 12, 19];\nlet cargo = (a[~], \"铜\");\nprintln!(\"{}{}\", cargo.0 / 2, cargo.1);",
    "choices": [
      "0",
      "1",
      "2"
    ],
    "outputs": [
      "3铜",
      "6铜",
      "9铜"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「3铜」。",
      [
        "let a: [u16; 3] = [7, 12, 19];\nlet cargo = (a[____], \"铜\");\nprintln!(\"{}{}\", cargo.0 / 2, cargo.1);",
        "0",
        "1",
        "2"
      ],
      "下标从 0 开始。读 a[1] 是第二项。正整数相除丢弃小数部分。可能越界的下标优先用 get，后面会学到它返回的 Option。",
      "按下标从 0 取元素，再做整数除法。7 除以 2 只保留整数部分 3。"
    ],
    "quiz": [
      [
        "如何表示三个 u16 组成的数组类型？",
        "[u16; 3]",
        "[3; u16]",
        "(u16, 3)",
        "方括号中先写元素类型，再写固定长度。"
      ],
      [
        "这段代码的执行结果是什么？",
        "6铜",
        "3铜",
        "9铜",
        "按下标从 0 取元素，再做整数除法。7 除以 2 只保留整数部分 3。"
      ]
    ],
    "testCode": "let a: [u16; 3] = [7, 12, 19];\nlet cargo = (a[1], \"铜\");\nprintln!(\"{}{}\", cargo.0 / 2, cargo.1);",
    "project": "用三个重量组成数组。比较整数除以 2 和转换成 f64 后除以 2.0 的结果。",
    "folder": "ch03-02-data-types.html"
  },
  {
    "title": "函数与控制流",
    "desc": "写一个函数，统计航线上的补给总数。",
    "monster": "锻炉翼龙",
    "notes": [
      [
        "核心概念",
        "函数用 fn 声明，参数写类型，箭头标出返回类型。末尾表达式能作为返回值，加分号后通常只留下单位值 ()。"
      ],
      [
        "实现细节",
        "for 遍历范围。1..n 不含右端，1..=n 包含右端。if 也可以产生值，两个会返回的分支要有兼容类型。"
      ]
    ],
    "code": "fn fuel(n: i32) -> i32 {\n    let mut s = 0;\n    for i in 1..=n { s += i; }\n    if s > 5 { s } else { 0 }\n}\nprintln!(\"{}\", fuel(2));",
    "template": "fn fuel(n: i32) -> i32 {\n    let mut s = 0;\n    for i in 1..=n { s += i; }\n    if s > 5 { s } else { 0 }\n}\nprintln!(\"{}\", fuel(~));",
    "choices": [
      "2",
      "3",
      "4"
    ],
    "outputs": [
      "0",
      "6",
      "10"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「6」。",
      [
        "fn fuel(n: i32) -> i32 {\n    let mut s = 0;\n    for i in 1..=n { s += i; }\n    if s > 5 { s } else { 0 }\n}\nprintln!(\"{}\", fuel(____));",
        "3",
        "2",
        "4"
      ],
      "for 遍历范围。1..n 不含右端，1..=n 包含右端。if 也可以产生值，两个会返回的分支要有兼容类型。",
      "分别累加到 2、3、4 会得到 3、6、10。只有大于 5 的和才会直接返回。"
    ],
    "quiz": [
      [
        "函数声明返回 i32，最后一行只写 s; 会怎样？",
        "类型不匹配",
        "自动返回 s",
        "自动返回 0",
        "分号丢弃 s 的值，函数体得到 ()。"
      ],
      [
        "这段代码的执行结果是什么？",
        "10",
        "0",
        "6",
        "分别累加到 2、3、4 会得到 3、6、10。只有大于 5 的和才会直接返回。"
      ],
      [
        "1..4 会访问哪些整数？",
        "1、2、3",
        "1、2、3、4",
        "0、1、2、3",
        "双点区间排除右端点。"
      ],
      [
        "分支要返回整数，条件应是什么类型？",
        "bool",
        "usize",
        "任意非零值",
        "Rust 的 if 条件必须产生布尔值。"
      ]
    ],
    "testCode": "fn fuel(n: i32) -> i32 {\n    let mut s = 0;\n    for i in 1..=n { s += i; }\n    if s > 5 { s } else { 0 }\n}\nprintln!(\"{}\", fuel(4));",
    "project": "实现补给计算器。分别验证 0、2、3、4 个站点，并写出实际循环次数。",
    "folder": "ch03-05-control-flow.html"
  },
  {
    "title": "所有权与移动",
    "desc": "观察一张船票转交后，谁还可以使用它。",
    "monster": "票根怪",
    "notes": [
      [
        "核心概念",
        "String 管理一块字符串存储。把它按值赋给另一个变量时，所有权通常移动到新名字。原绑定不能再读，拥有者离开作用域后会释放资源。"
      ],
      [
        "实现细节",
        "先对比移动、clone 和共享引用。clone 为 String 复制一份独立内容，借用只允许临时访问。E0382 表示使用了已移动的值。"
      ]
    ],
    "code": "let a = String::from(\"船票\");\nlet b = a.clone();\nprintln!(\"{a} {b}\");",
    "template": "let a = String::from(\"船票\");\nlet b = ~;\nprintln!(\"{a} {b}\");",
    "choices": [
      "a.clone()",
      "a",
      "&a[..3]"
    ],
    "outputs": [
      "船票 船票",
      "编译错误 E0382",
      "船票 船"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「船票 船」。",
      [
        "let a = String::from(\"船票\");\nlet b = ____;\nprintln!(\"{a} {b}\");",
        "&a[..3]",
        "a.clone()",
        "a"
      ],
      "先对比移动、clone 和共享引用。clone 为 String 复制一份独立内容，借用只允许临时访问。E0382 表示使用了已移动的值。",
      "克隆保留原值。直接移动后打印 a 会触发 E0382。借用前三个字节则得到首个汉字。"
    ],
    "quiz": [
      [
        "let b = a 之后只读取 b，谁拥有 String？",
        "b",
        "a",
        "两者都拥有",
        "移动转移所有权，旧绑定不可再读。"
      ],
      [
        "这段代码的执行结果是什么？",
        "编译错误 E0382",
        "船票 船票",
        "船票 船",
        "克隆保留原值。直接移动后打印 a 会触发 E0382。借用前三个字节则得到首个汉字。"
      ]
    ],
    "testCode": "let a = String::from(\"船票\");\nlet b = a;\nprintln!(\"{a} {b}\");",
    "project": "分别用移动、借用和克隆把船票交给检票函数。画出每种方案返回后的可用变量。",
    "folder": "ch04-01-what-is-ownership.html"
  },
  {
    "title": "Copy 与 Clone",
    "desc": "判断给整数和字符串重新命名会发生什么。",
    "monster": "镜像精",
    "notes": [
      [
        "核心概念",
        "i32 等实现 Copy 的类型做按值赋值时会复制，原值仍可使用。String 没有实现 Copy。一个元组的所有元素都实现 Copy 时，元组才可以 Copy。"
      ],
      [
        "实现细节",
        "Clone 是显式复制接口，具体代价取决于类型。对 String 调用 clone 可独立修改内容。对整数修改副本不会改变原数。"
      ]
    ],
    "code": "let coins: i32 = 6;\nlet mut bag = coins;\nbag += 1;\nprintln!(\"{coins} / {bag}\");",
    "template": "let coins: i32 = 6;\nlet mut bag = coins;\nbag += ~;\nprintln!(\"{coins} / {bag}\");",
    "choices": [
      "1",
      "coins",
      "coins * 2"
    ],
    "outputs": [
      "6 / 7",
      "6 / 12",
      "6 / 18"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「6 / 7」。",
      [
        "let coins: i32 = 6;\nlet mut bag = coins;\nbag += ____;\nprintln!(\"{coins} / {bag}\");",
        "1",
        "coins",
        "coins * 2"
      ],
      "Clone 是显式复制接口，具体代价取决于类型。对 String 调用 clone 可独立修改内容。对整数修改副本不会改变原数。",
      "coins 复制给 bag 后保持为 6，第二个数字才会随累加表达式变化。"
    ],
    "quiz": [
      [
        "哪组值能在按值赋给另一个变量后继续直接使用？",
        "(i32, bool)",
        "(i32, String)",
        "String",
        "元组要逐项满足 Copy 条件。"
      ],
      [
        "这段代码的执行结果是什么？",
        "6 / 12",
        "6 / 7",
        "6 / 18",
        "coins 复制给 bag 后保持为 6，第二个数字才会随累加表达式变化。"
      ]
    ],
    "testCode": "let coins: i32 = 6;\nlet mut bag = coins;\nbag += coins;\nprintln!(\"{coins} / {bag}\");",
    "project": "把 coins 替换成 String，先观察错误，再改成 clone 并追加新字符。",
    "folder": "ch04-01-what-is-ownership.html"
  },
  {
    "title": "共享与可变借用",
    "desc": "试着让两个人同时借阅航海日志。",
    "monster": "荆棘怪",
    "notes": [
      [
        "核心概念",
        "&amp;String 允许共享读取，&amp;mut String 允许独占修改。借用期间所有权仍属于原变量。对同一数据，可有多个共享借用，或一个排他的可变借用。"
      ],
      [
        "实现细节",
        "借用可能在引用最后一次使用时结束。以下程序最后还会打印 view，因此在这之前用 log.push 修改原文会和共享读取冲突。"
      ]
    ],
    "code": "let mut log = String::from(\"A\");\nlet view = &log;\nprintln!(\"读\");\nprintln!(\"{view}\");",
    "template": "let mut log = String::from(\"A\");\nlet view = &log;\n~\nprintln!(\"{view}\");",
    "choices": [
      "println!(\"读\");",
      "log.push('B');",
      "println!(\"{}\", view.len());"
    ],
    "outputs": [
      "读 → A",
      "编译错误 E0502",
      "1 → A"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「1 → A」。",
      [
        "let mut log = String::from(\"A\");\nlet view = &log;\n____\nprintln!(\"{view}\");",
        "println!(\"{}\", view.len());",
        "println!(\"读\");",
        "log.push('B');"
      ],
      "借用可能在引用最后一次使用时结束。以下程序最后还会打印 view，因此在这之前用 log.push 修改原文会和共享读取冲突。",
      "view 在最后一行仍被使用。此时修改 log 会触发 E0502，两次读取可以共存。"
    ],
    "quiz": [
      [
        "想在读取后修改日志，通常应怎样安排？",
        "先完成共享引用的最后一次读取",
        "在读取中途再独占借用",
        "把所有变量都写成 mut",
        "按顺序结束读取，再申请写入即可消除重叠。"
      ],
      [
        "这段代码的执行结果是什么？",
        "编译错误 E0502",
        "读 → A",
        "1 → A",
        "view 在最后一行仍被使用。此时修改 log 会触发 E0502，两次读取可以共存。"
      ]
    ],
    "testCode": "let mut log = String::from(\"A\");\nlet view = &log;\nlog.push('B');\nprintln!(\"{view}\");",
    "project": "把 push 移到最后一次打印 view 之后。打印新日志，比较编译结果。",
    "folder": "ch04-02-references-and-borrowing.html"
  },
  {
    "title": "切片侦察",
    "desc": "在不复制整段文字的情况下截取港口名。",
    "monster": "森林翼王",
    "notes": [
      [
        "核心概念",
        "&amp;str 是字符串切片，描述一段有效 UTF-8 数据。范围两端按字节偏移计算。示例中一个汉字占三个字节，A 占一个。"
      ],
      [
        "实现细节",
        "直接按错误边界切片会导致运行时 panic。get 检查边界，失败返回 None。切片是借用，使用期间原数据必须仍然有效。"
      ]
    ],
    "code": "let s = \"海港A\";\nprintln!(\"{:?}\", s.get(0..3));",
    "template": "let s = \"海港A\";\nprintln!(\"{:?}\", s.get(0..~));",
    "choices": [
      "3",
      "4",
      "7"
    ],
    "outputs": [
      "Some(\"海\")",
      "None",
      "Some(\"海港A\")"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「Some(&quot;海港A&quot;)」。",
      [
        "let s = \"海港A\";\nprintln!(\"{:?}\", s.get(0..____));",
        "7",
        "3",
        "4"
      ],
      "直接按错误边界切片会导致运行时 panic。get 检查边界，失败返回 None。切片是借用，使用期间原数据必须仍然有效。",
      "海和港各占三个字节，A 占一个。终点 4 落在港字内部，get 会返回 None。"
    ],
    "quiz": [
      [
        "字符串里的 海 占 3 字节，取 0..1 会得到什么？",
        "get 返回 None",
        "完整的海",
        "一个空字符串",
        "下标 1 落在 UTF-8 字符内部。"
      ],
      [
        "这段代码的执行结果是什么？",
        "Some(&quot;海&quot;)",
        "None",
        "Some(&quot;海港A&quot;)",
        "海和港各占三个字节，A 占一个。终点 4 落在港字内部，get 会返回 None。"
      ],
      [
        "只想阅读一段文本，参数优先用什么？",
        "&amp;str",
        "String",
        "&amp;mut String",
        "&amp;str 可以借用字面量或 String 的文本，无需转移所有权。"
      ],
      [
        "返回对函数内新建 String 的引用为什么不行？",
        "函数结束时所有者已经被释放",
        "字符串一定是空的",
        "引用无法传参",
        "引用必须指向仍然有效的数据。"
      ]
    ],
    "testCode": "let s = \"海港A\";\nprintln!(\"{:?}\", s.get(0..3));",
    "project": "写函数 first_word 接收 &amp;str 并返回第一个词的切片。验证空串、中文和前导空格。",
    "folder": "ch04-03-slices.html"
  },
  {
    "title": "结构体与方法",
    "desc": "封装矿车载重，用方法控制它能装多少。",
    "monster": "矿车兽",
    "notes": [
      [
        "核心概念",
        "struct 把有名字的字段组成一个类型。impl 为这个类型定义方法。通过点号调用时，接收者会作为 self 传入。"
      ],
      [
        "实现细节",
        "&amp;self 可以读取，&amp;mut self 可以修改，self 按值接收对象。这里的装载操作需要可变借用，超过容量时限制在 10。"
      ]
    ],
    "code": "struct Cart { load: u32 }\nimpl Cart {\n    fn add(&mut self, n: u32) {\n        self.load = (self.load + n).min(10);\n    }\n}\nlet mut c = Cart { load: 3 };\nc.add(2);\nprintln!(\"{}\", c.load);",
    "template": "struct Cart { load: u32 }\nimpl Cart {\n    fn add(&mut self, n: u32) {\n        self.load = (self.load + n).min(10);\n    }\n}\nlet mut c = Cart { load: 3 };\nc.add(~);\nprintln!(\"{}\", c.load);",
    "choices": [
      "2",
      "4",
      "9"
    ],
    "outputs": [
      "5",
      "7",
      "10"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「5」。",
      [
        "struct Cart { load: u32 }\nimpl Cart {\n    fn add(&mut self, n: u32) {\n        self.load = (self.load + n).min(10);\n    }\n}\nlet mut c = Cart { load: 3 };\nc.add(____);\nprintln!(\"{}\", c.load);",
        "2",
        "4",
        "9"
      ],
      "&amp;self 可以读取，&amp;mut self 可以修改，self 按值接收对象。这里的装载操作需要可变借用，超过容量时限制在 10。",
      "初始负载为 3，加货后与上限 10 取较小值。"
    ],
    "quiz": [
      [
        "只读载重且保留矿车，应选哪个接收者？",
        "&amp;self",
        "self",
        "不传任何实例",
        "共享借用不消耗对象，也不要求调用者持有可变绑定。"
      ],
      [
        "这段代码的执行结果是什么？",
        "7",
        "5",
        "10",
        "初始负载为 3，加货后与上限 10 取较小值。"
      ]
    ],
    "testCode": "struct Cart { load: u32 }\nimpl Cart {\n    fn add(&mut self, n: u32) {\n        self.load = (self.load + n).min(10);\n    }\n}\nlet mut c = Cart { load: 3 };\nc.add(4);\nprintln!(\"{}\", c.load);",
    "project": "增加 remaining 方法，测试空车、恰好装满和超载。",
    "folder": "ch05-03-method-syntax.html"
  },
  {
    "title": "枚举与匹配",
    "desc": "用互斥的状态描述一扇闸门。",
    "monster": "门卫灵",
    "notes": [
      [
        "核心概念",
        "enum 列出有限的变体。Open 可以携带通行额度，Closed 不需要虚构一个数字。一个值在同一时刻只属于一种变体。"
      ],
      [
        "实现细节",
        "match 从上到下选择首个匹配分支，要求覆盖所有可能。模式可解包变体，守卫 if 可加条件。两个分支可能都能匹配时要先放更具体的。"
      ]
    ],
    "code": "enum Gate { Closed, Open(u8) }\nlet g = Gate::Closed;\nlet s = match g {\n    Gate::Closed => \"关闭\",\n    Gate::Open(0) => \"满员\",\n    Gate::Open(_) => \"通行\",\n};\nprintln!(\"{s}\");",
    "template": "enum Gate { Closed, Open(u8) }\nlet g = Gate::~;\nlet s = match g {\n    Gate::Closed => \"关闭\",\n    Gate::Open(0) => \"满员\",\n    Gate::Open(_) => \"通行\",\n};\nprintln!(\"{s}\");",
    "choices": [
      "Closed",
      "Open(0)",
      "Open(3)"
    ],
    "outputs": [
      "关闭",
      "满员",
      "通行"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「满员」。",
      [
        "enum Gate { Closed, Open(u8) }\nlet g = Gate::____;\nlet s = match g {\n    Gate::Closed => \"关闭\",\n    Gate::Open(0) => \"满员\",\n    Gate::Open(_) => \"通行\",\n};\nprintln!(\"{s}\");",
        "Open(0)",
        "Closed",
        "Open(3)"
      ],
      "match 从上到下选择首个匹配分支，要求覆盖所有可能。模式可解包变体，守卫 if 可加条件。两个分支可能都能匹配时要先放更具体的。",
      "匹配从上到下进行，零个空位先由 Open(0) 捕获，其余 Open 才进入通行分支。"
    ],
    "quiz": [
      [
        "match 漏了 Closed 且没有兜底会怎样？",
        "编译失败",
        "默认返回零",
        "程序跳过检查",
        "编译器要求穷尽所有可能的状态。"
      ],
      [
        "这段代码的执行结果是什么？",
        "通行",
        "关闭",
        "满员",
        "匹配从上到下进行，零个空位先由 Open(0) 捕获，其余 Open 才进入通行分支。"
      ]
    ],
    "testCode": "enum Gate { Closed, Open(u8) }\nlet g = Gate::Open(3);\nlet s = match g {\n    Gate::Closed => \"关闭\",\n    Gate::Open(0) => \"满员\",\n    Gate::Open(_) => \"通行\",\n};\nprintln!(\"{s}\");",
    "project": "新增维修状态，观察编译器指出的遗漏分支，再补全提示。",
    "folder": "ch06-02-match.html"
  },
  {
    "title": "Option 寻宝",
    "desc": "用 Some 和 None 表达有值与空缺。",
    "monster": "宝箱怪",
    "notes": [
      [
        "核心概念",
        "Option&lt;T&gt; 有 Some(T) 和 None 两种状态。查找失败不必用特殊数字代表空缺，因此找到数值 0 和根本没找到能被区分。"
      ],
      [
        "实现细节",
        "map 仅在 Some 时运行转换。unwrap_or 在 None 时给出默认值。对可预期的空缺直接 unwrap 会有 panic 风险。"
      ]
    ],
    "code": "let boxes = [0, 5];\nlet reward = boxes.get(0)\n    .map(|n| n + 1)\n    .unwrap_or(99);\nprintln!(\"{reward}\");",
    "template": "let boxes = [0, 5];\nlet reward = boxes.get(~)\n    .map(|n| n + 1)\n    .unwrap_or(99);\nprintln!(\"{reward}\");",
    "choices": [
      "0",
      "1",
      "3"
    ],
    "outputs": [
      "1",
      "6",
      "99"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「99」。",
      [
        "let boxes = [0, 5];\nlet reward = boxes.get(____)\n    .map(|n| n + 1)\n    .unwrap_or(99);\nprintln!(\"{reward}\");",
        "3",
        "0",
        "1"
      ],
      "map 仅在 Some 时运行转换。unwrap_or 在 None 时给出默认值。对可预期的空缺直接 unwrap 会有 panic 风险。",
      "有效下标对应的数加一，缺失的下标返回 None，最终由默认值 99 接替。"
    ],
    "quiz": [
      [
        "None.map(f) 会做什么？",
        "保持 None，不调用 f",
        "把零传入 f",
        "总会 panic",
        "这里没有内部值可供转换。"
      ],
      [
        "这段代码的执行结果是什么？",
        "1",
        "6",
        "99",
        "有效下标对应的数加一，缺失的下标返回 None，最终由默认值 99 接替。"
      ]
    ],
    "testCode": "let boxes = [0, 5];\nlet reward = boxes.get(0)\n    .map(|n| n + 1)\n    .unwrap_or(99);\nprintln!(\"{reward}\");",
    "project": "用 match 重写这段计算，并验证下标 0、1 和越界的结果。",
    "folder": "ch06-01-defining-an-enum.html"
  },
  {
    "title": "Result 与问号",
    "desc": "把输入解析失败交给调用者处理。",
    "monster": "紫晶翼王",
    "notes": [
      [
        "核心概念",
        "Result&lt;T,E&gt; 用 Ok 保存成功值，用 Err 携带错误。parse::&lt;i32&gt;() 把字符串转为有符号整数，空文本或字母会产生解析错误。"
      ],
      [
        "实现细节",
        "问号在 Ok 时取出值，在 Err 时提前返回兼容的错误。这里 map_err 先把错误转换成简短标签，只有成功才会乘二。"
      ]
    ],
    "code": "fn price(s: &str) -> Result<i32, &'static str> {\n    let n = s.parse::<i32>().map_err(|_| \"输入错误\")?;\n    Ok(n * 2)\n}\nprintln!(\"{:?}\", price(\"3\"));",
    "template": "fn price(s: &str) -> Result<i32, &'static str> {\n    let n = s.parse::<i32>().map_err(|_| \"输入错误\")?;\n    Ok(n * 2)\n}\nprintln!(\"{:?}\", price(\"~\"));",
    "choices": [
      "3",
      "x",
      "0"
    ],
    "outputs": [
      "Ok(6)",
      "Err(\"输入错误\")",
      "Ok(0)"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「Ok(6)」。",
      [
        "fn price(s: &str) -> Result<i32, &'static str> {\n    let n = s.parse::<i32>().map_err(|_| \"输入错误\")?;\n    Ok(n * 2)\n}\nprintln!(\"{:?}\", price(\"____\"));",
        "3",
        "x",
        "0"
      ],
      "问号在 Ok 时取出值，在 Err 时提前返回兼容的错误。这里 map_err 先把错误转换成简短标签，只有成功才会乘二。",
      "字符串先解析为整数，成功就翻倍，解析失败由问号提前返回错误。"
    ],
    "quiz": [
      [
        "问号遇到 Err 后，乘二的表达式会执行吗？",
        "不会，函数提前返回",
        "继续用 0 计算",
        "先暂停再自动重试",
        "问号传播失败，剩下的成功路径不运行。"
      ],
      [
        "这段代码的执行结果是什么？",
        "Err(&quot;输入错误&quot;)",
        "Ok(6)",
        "Ok(0)",
        "字符串先解析为整数，成功就翻倍，解析失败由问号提前返回错误。"
      ],
      [
        "只想记录物品是否存在，用什么类型？",
        "Option",
        "固定长度元组",
        "浮点数",
        "不需要区分错误原因时，None 可以直接表示缺失。"
      ],
      [
        "读文件失败时要保留具体原因，用什么？",
        "Result",
        "bool",
        "无符号数量",
        "错误分支可以携带具体的 I/O 错误。"
      ]
    ],
    "testCode": "fn price(s: &str) -> Result<i32, &'static str> {\n    let n = s.parse::<i32>().map_err(|_| \"输入错误\")?;\n    Ok(n * 2)\n}\nprintln!(\"{:?}\", price(\"x\"));",
    "project": "实现解析库存的函数，区分非数字与超限错误。让调用者自行决定要不要重试。",
    "folder": "ch09-02-recoverable-errors-with-result.html"
  },
  {
    "title": "模块与可见性",
    "desc": "把计价逻辑藏进模块，只公开需要的入口。",
    "monster": "暗门怪",
    "notes": [
      [
        "核心概念",
        "Cargo 包由清单描述。crate 是编译单元，mod 把代码划分为模块。路径中的双冒号连接层级，use 让名字更短。"
      ],
      [
        "实现细节",
        "子模块内的函数默认对父模块私有。pub(super) 向父模块开放，pub 还受上级路径可见性限制。这里通过子模块的公开函数取价格。"
      ]
    ],
    "code": "mod shop {\n    fn base() -> i32 { 4 }\n    pub fn cost(n: i32) -> i32 { base() * n }\n}\nprintln!(\"{}\", shop::cost(2));",
    "template": "mod shop {\n    fn base() -> i32 { 4 }\n    pub fn cost(n: i32) -> i32 { base() * n }\n}\nprintln!(\"{}\", shop::~);",
    "choices": [
      "cost(2)",
      "cost(3)",
      "base()"
    ],
    "outputs": [
      "8",
      "12",
      "编译错误 E0603"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「12」。",
      [
        "mod shop {\n    fn base() -> i32 { 4 }\n    pub fn cost(n: i32) -> i32 { base() * n }\n}\nprintln!(\"{}\", shop::____);",
        "cost(3)",
        "cost(2)",
        "base()"
      ],
      "子模块内的函数默认对父模块私有。pub(super) 向父模块开放，pub 还受上级路径可见性限制。这里通过子模块的公开函数取价格。",
      "公开函数把 4 乘以参数，直接从模块外访问私有 base 会触发 E0603。"
    ],
    "quiz": [
      [
        "从外部访问这段代码里的 base 会发生什么？",
        "私有项访问报错",
        "自动内联为 4",
        "自动公开整个模块",
        "私有函数只在允许的模块范围内可访问。"
      ],
      [
        "这段代码的执行结果是什么？",
        "编译错误 E0603",
        "8",
        "12",
        "公开函数把 4 乘以参数，直接从模块外访问私有 base 会触发 E0603。"
      ]
    ],
    "testCode": "mod shop {\n    fn base() -> i32 { 4 }\n    pub fn cost(n: i32) -> i32 { base() * n }\n}\nprintln!(\"{}\", shop::base());",
    "project": "把 shop 移到项目的 src/shop.rs，保留公开的 cost，验证外层调用。",
    "folder": "ch07-03-paths-for-referring-to-an-item-in-the-module-tree.html"
  },
  {
    "title": "向量与容量",
    "desc": "手动追踪动态数组的长度。",
    "monster": "竹简灵",
    "notes": [
      [
        "核心概念",
        "Vec&lt;T&gt; 连续保存同一类型的值。push 在尾部追加，pop 移除最后一项并返回 Option。创建空向量时，编译器有时需要元素类型提示。"
      ],
      [
        "实现细节",
        "len 是已存的数量，capacity 是当前分配能容纳的数量。扩容可能搬迁内存，因此不能在 push 之后继续使用先前指向元素的借用。"
      ]
    ],
    "code": "let mut v = vec![4, 7];\nv.push(9);\nprintln!(\"{:?}\", v);",
    "template": "let mut v = vec![4, 7];\n~\nprintln!(\"{:?}\", v);",
    "choices": [
      "v.push(9);",
      "v.pop();",
      "v.reverse();"
    ],
    "outputs": [
      "[4, 7, 9]",
      "[4]",
      "[7, 4]"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「[7, 4]」。",
      [
        "let mut v = vec![4, 7];\n____\nprintln!(\"{:?}\", v);",
        "v.reverse();",
        "v.push(9);",
        "v.pop();"
      ],
      "len 是已存的数量，capacity 是当前分配能容纳的数量。扩容可能搬迁内存，因此不能在 push 之后继续使用先前指向元素的借用。",
      "push 增加一个尾元素，pop 移除尾元素，reverse 把两个元素调换顺序。"
    ],
    "quiz": [
      [
        "对空 Vec 执行 pop 会怎样？",
        "返回 None",
        "产生 -1",
        "始终 panic",
        "可选结果区分空向量与真正取出的元素。"
      ],
      [
        "这段代码的执行结果是什么？",
        "[4, 7, 9]",
        "[4]",
        "[7, 4]",
        "push 增加一个尾元素，pop 移除尾元素，reverse 把两个元素调换顺序。"
      ]
    ],
    "testCode": "let mut v = vec![4, 7];\nv.push(9);\nprintln!(\"{:?}\", v);",
    "project": "用 Vec 模拟后进先出的撤销记录，连续撤销直到为空。",
    "folder": "ch08-01-vectors.html"
  },
  {
    "title": "UTF-8 文本",
    "desc": "区分字节数、Unicode 标量值和用户看到的字符。",
    "monster": "墨团怪",
    "notes": [
      [
        "核心概念",
        "String 拥有有效 UTF-8 文本。len 返回字节数，chars().count() 计算 Unicode 标量值。英文 A 占一字节，海占三字节。"
      ],
      [
        "实现细节",
        "一组组合字符可能显示为一个字形。Rust 不支持用整数下标直接读取 String 的第 n 个字符。选择 chars、bytes 或合法的字节范围要看需求。"
      ]
    ],
    "code": "let s = String::from(\"A海B\");\nprintln!(\"{} / {}\", s.len(), s.chars().count());",
    "template": "let s = String::from(\"A海~\");\nprintln!(\"{} / {}\", s.len(), s.chars().count());",
    "choices": [
      "B",
      "风",
      "🦀"
    ],
    "outputs": [
      "5 / 3",
      "7 / 3",
      "8 / 3"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「5 / 3」。",
      [
        "let s = String::from(\"A海____\");\nprintln!(\"{} / {}\", s.len(), s.chars().count());",
        "B",
        "风",
        "🦀"
      ],
      "一组组合字符可能显示为一个字形。Rust 不支持用整数下标直接读取 String 的第 n 个字符。选择 chars、bytes 或合法的字节范围要看需求。",
      "字母 A 和汉字海共四个字节。最后一个字符的编码长度不同，标量总数始终为三。"
    ],
    "quiz": [
      [
        "文本 A海 的 len 是多少？",
        "4",
        "2",
        "3",
        "一个 ASCII 字节加三个汉字字节。"
      ],
      [
        "这段代码的执行结果是什么？",
        "7 / 3",
        "5 / 3",
        "8 / 3",
        "字母 A 和汉字海共四个字节。最后一个字符的编码长度不同，标量总数始终为三。"
      ]
    ],
    "testCode": "let s = String::from(\"A海风\");\nprintln!(\"{} / {}\", s.len(), s.chars().count());",
    "project": "写一个按标量值截取前三项的函数，试试中英文混排和组合符号。",
    "folder": "ch08-02-strings.html"
  },
  {
    "title": "哈希表计数",
    "desc": "把一串物品名变成可查询的库存表。",
    "monster": "赤枫天狗",
    "notes": [
      [
        "核心概念",
        "HashMap&lt;K,V&gt; 用键查询值。同一个键再次 insert 会替换旧值。频率统计要读取旧值再累加，不能每次都写 1。"
      ],
      [
        "实现细节",
        "entry(key).or_insert(0) 返回该键对应值的可变引用。星号解引用后即可递增。表的遍历顺序没有固定保证，测试时可直接查指定键。"
      ]
    ],
    "code": "use std::collections::HashMap;\nlet mut map = HashMap::new();\nfor w in \"铁 铜 铁\".split_whitespace() {\n    *map.entry(w).or_insert(0) += 1;\n}\nprintln!(\"{:?}\", map.get(\"铁\"));",
    "template": "use std::collections::HashMap;\nlet mut map = HashMap::new();\nfor w in \"铁 铜 铁\".split_whitespace() {\n    *map.entry(w).or_insert(0) += 1;\n}\nprintln!(\"{:?}\", map.get(\"~\"));",
    "choices": [
      "铁",
      "铜",
      "银"
    ],
    "outputs": [
      "Some(2)",
      "Some(1)",
      "None"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「Some(1)」。",
      [
        "use std::collections::HashMap;\nlet mut map = HashMap::new();\nfor w in \"铁 铜 铁\".split_whitespace() {\n    *map.entry(w).or_insert(0) += 1;\n}\nprintln!(\"{:?}\", map.get(\"____\"));",
        "铜",
        "铁",
        "银"
      ],
      "entry(key).or_insert(0) 返回该键对应值的可变引用。星号解引用后即可递增。表的遍历顺序没有固定保证，测试时可直接查指定键。",
      "铁出现两次，铜出现一次。get 区分没有记录的键和值为零的键。"
    ],
    "quiz": [
      [
        "为什么累加前使用 or_insert(0)？",
        "只在键缺失时放入初值",
        "把每个旧值重置为 0",
        "删除计数为 0 的键",
        "已有键会保留原值，因此可以持续累加。"
      ],
      [
        "这段代码的执行结果是什么？",
        "None",
        "Some(2)",
        "Some(1)",
        "铁出现两次，铜出现一次。get 区分没有记录的键和值为零的键。"
      ],
      [
        "想按添加顺序保存每一笔进货记录，选什么？",
        "Vec",
        "按名称覆盖的 HashMap",
        "一个 bool",
        "顺序记录允许重复，向量保留插入次序。"
      ],
      [
        "遍历表并生成确定的报告前要做什么？",
        "按要求排序",
        "直接依赖遍历顺序",
        "清空键",
        "哈希表不承诺固定遍历顺序。"
      ]
    ],
    "testCode": "use std::collections::HashMap;\nlet mut map = HashMap::new();\nfor w in \"铁 铜 铁\".split_whitespace() {\n    *map.entry(w).or_insert(0) += 1;\n}\nprintln!(\"{:?}\", map.get(\"银\"));",
    "project": "制作一个按空白切分的词频统计器。按次数降序、名称升序输出结果。",
    "folder": "ch08-03-hash-maps.html"
  },
  {
    "title": "泛型函数",
    "desc": "让同一段逻辑处理不同类型的货物。",
    "monster": "海螺怪",
    "notes": [
      [
        "核心概念",
        "写成 fn pick&lt;T&gt; 时，T 是调用时确定的类型参数。只把值传入和返回通常不需要额外能力。编译器会为用到的具体类型生成对应实现。"
      ],
      [
        "实现细节",
        "同一个 T 在一次调用中要一致。要接收两个不相干的类型，可以分别引入 T 和 U。若要比较大小，还需声明相应的 trait 约束。"
      ]
    ],
    "code": "fn second<T>(_: T, b: T) -> T { b }\nprintln!(\"{}\", second(1, 2));",
    "template": "fn second<T>(_: T, b: T) -> T { b }\nprintln!(\"{}\", second(~));",
    "choices": [
      "1, 2",
      "\"A\", \"B\"",
      "1, \"B\""
    ],
    "outputs": [
      "2",
      "B",
      "编译错误 E0308"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「B」。",
      [
        "fn second<T>(_: T, b: T) -> T { b }\nprintln!(\"{}\", second(____));",
        "\"A\", \"B\"",
        "1, 2",
        "1, \"B\""
      ],
      "同一个 T 在一次调用中要一致。要接收两个不相干的类型，可以分别引入 T 和 U。若要比较大小，还需声明相应的 trait 约束。",
      "两个形参共用 T，类型不一致时会触发 E0308。匹配成功时保留第二个实参。"
    ],
    "quiz": [
      [
        "怎样接收两种独立类型？",
        "分别声明 T 和 U",
        "强制两项都用 T",
        "删除所有参数的类型",
        "不同类型参数可以分别推导。"
      ],
      [
        "这段代码的执行结果是什么？",
        "编译错误 E0308",
        "2",
        "B",
        "两个形参共用 T，类型不一致时会触发 E0308。匹配成功时保留第二个实参。"
      ]
    ],
    "testCode": "fn second<T>(_: T, b: T) -> T { b }\nprintln!(\"{}\", second(1, \"B\"));",
    "project": "实现 swap_pair&lt;T,U&gt;，把元组两项换位，测试整数和字符串。",
    "folder": "ch10-01-syntax.html"
  },
  {
    "title": "Trait 能力",
    "desc": "按行为而非具体类型选择货物。",
    "monster": "潜水幽灵",
    "notes": [
      [
        "核心概念",
        "trait 定义一组行为契约，具体类型用 impl 实现。泛型参数声明 T: Weight 后，函数体就能调用该能力提供的方法。"
      ],
      [
        "实现细节",
        "trait 可以提供默认实现。泛型静态分发适合编译时已知的类型，&amp;dyn Trait 可用于运行时选择符合条件的具体实现。"
      ]
    ],
    "code": "trait Weight { fn kg(&self) -> u32; }\nstruct Boxed(u32);\nimpl Weight for Boxed {\n    fn kg(&self) -> u32 { self.0 * 3 }\n}\nfn weigh<T: Weight>(x: T) -> u32 { x.kg() }\nprintln!(\"{}\", weigh(Boxed(2)));",
    "template": "trait Weight { fn kg(&self) -> u32; }\nstruct Boxed(u32);\nimpl Weight for Boxed {\n    fn kg(&self) -> u32 { self.0 * 3 }\n}\nfn weigh<T: Weight>(x: T) -> u32 { x.kg() }\nprintln!(\"{}\", weigh(~));",
    "choices": [
      "Boxed(2)",
      "Boxed(4)",
      "3_u32"
    ],
    "outputs": [
      "6",
      "12",
      "编译错误 E0277"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「6」。",
      [
        "trait Weight { fn kg(&self) -> u32; }\nstruct Boxed(u32);\nimpl Weight for Boxed {\n    fn kg(&self) -> u32 { self.0 * 3 }\n}\nfn weigh<T: Weight>(x: T) -> u32 { x.kg() }\nprintln!(\"{}\", weigh(____));",
        "Boxed(2)",
        "Boxed(4)",
        "3_u32"
      ],
      "trait 可以提供默认实现。泛型静态分发适合编译时已知的类型，&amp;dyn Trait 可用于运行时选择符合条件的具体实现。",
      "Boxed 的重量是内部数字的三倍。u32 没有实现这里自定义的 Weight，触发 E0277。"
    ],
    "quiz": [
      [
        "T: Weight 对调用者有什么要求？",
        "传入类型实现 Weight",
        "必须叫 Weight",
        "必须有名为 kg 的字段",
        "约束表达类型具备的能力，方法与字段不同。"
      ],
      [
        "这段代码的执行结果是什么？",
        "编译错误 E0277",
        "6",
        "12",
        "Boxed 的重量是内部数字的三倍。u32 没有实现这里自定义的 Weight，触发 E0277。"
      ]
    ],
    "testCode": "trait Weight { fn kg(&self) -> u32; }\nstruct Boxed(u32);\nimpl Weight for Boxed {\n    fn kg(&self) -> u32 { self.0 * 3 }\n}\nfn weigh<T: Weight>(x: T) -> u32 { x.kg() }\nprintln!(\"{}\", weigh(3_u32));",
    "project": "给另一个类型 Bag 实现 Weight，让已有函数接受两种物品。",
    "folder": "ch10-02-traits.html"
  },
  {
    "title": "生命周期",
    "desc": "判断返回的引用来自哪个输入。",
    "monster": "船灯怪",
    "notes": [
      [
        "核心概念",
        "引用不能活得比所指向的数据更久。生命周期标注描述输入输出之间的关系，不会延长任何局部变量的生存时间。"
      ],
      [
        "实现细节",
        "first 的返回值只借用 x。即使第二个参数在内部作用域结束时被释放，结果仍可读。若改成返回 y，当前签名没有保证它足够长。"
      ]
    ],
    "code": "fn first<'a>(x: &'a str, y: &str) -> &'a str {\n    x\n}\nlet result;\n{\n    let temp = String::from(\"灯\");\n    result = first(\"船\", &temp);\n}\nprintln!(\"{result}\");",
    "template": "fn first<'a>(x: &'a str, y: &str) -> &'a str {\n    ~\n}\nlet result;\n{\n    let temp = String::from(\"灯\");\n    result = first(\"船\", &temp);\n}\nprintln!(\"{result}\");",
    "choices": [
      "x",
      "y",
      "\"港\""
    ],
    "outputs": [
      "船",
      "编译错误 E0621",
      "港"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「港」。",
      [
        "fn first<'a>(x: &'a str, y: &str) -> &'a str {\n    ____\n}\nlet result;\n{\n    let temp = String::from(\"灯\");\n    result = first(\"船\", &temp);\n}\nprintln!(\"{result}\");",
        "\"港\"",
        "x",
        "y"
      ],
      "first 的返回值只借用 x。即使第二个参数在内部作用域结束时被释放，结果仍可读。若改成返回 y，当前签名没有保证它足够长。",
      "返回 x 满足签名，字面量也足够长寿。返回 y 时签名没有提供相应保证，触发 E0621。"
    ],
    "quiz": [
      [
        "这个函数签名允许结果依赖谁？",
        "第一个参数的有效期",
        "任意短命变量",
        "已被释放的临时字符串",
        "输出与 x 共用生命周期参数。静态字面量也能满足它。"
      ],
      [
        "这段代码的执行结果是什么？",
        "编译错误 E0621",
        "船",
        "港",
        "返回 x 满足签名，字面量也足够长寿。返回 y 时签名没有提供相应保证，触发 E0621。"
      ]
    ],
    "testCode": "fn first<'a>(x: &'a str, y: &str) -> &'a str {\n    y\n}\nlet result;\n{\n    let temp = String::from(\"灯\");\n    result = first(\"船\", &temp);\n}\nprintln!(\"{result}\");",
    "project": "实现返回两个字符串中较长者的函数。分别试两个输入都在外层和一个在内层的用法。",
    "folder": "ch10-03-lifetime-syntax.html"
  },
  {
    "title": "闭包捕获",
    "desc": "追踪一个记住外部状态的函数。",
    "monster": "潮汐翼龙",
    "notes": [
      [
        "核心概念",
        "闭包用竖线声明参数，可从周围环境捕获变量。捕获方式取决于内部如何使用这些值。这里的闭包会对外部计数器做可变借用。"
      ],
      [
        "实现细节",
        "Fn 支持共享调用，FnMut 允许改变捕获状态，FnOnce 允许消耗捕获值。move 决定如何取得捕获值，不单独决定能调用几次。"
      ]
    ],
    "code": "let mut n = 1;\nlet mut add = |x| { n += x; };\nadd(2);\nadd(1);\nprintln!(\"{n}\");",
    "template": "let mut n = 1;\nlet mut add = |x| { n += x; };\nadd(2);\nadd(~);\nprintln!(\"{n}\");",
    "choices": [
      "1",
      "4",
      "9"
    ],
    "outputs": [
      "4",
      "7",
      "12"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「12」。",
      [
        "let mut n = 1;\nlet mut add = |x| { n += x; };\nadd(2);\nadd(____);\nprintln!(\"{n}\");",
        "9",
        "1",
        "4"
      ],
      "Fn 支持共享调用，FnMut 允许改变捕获状态，FnOnce 允许消耗捕获值。move 决定如何取得捕获值，不单独决定能调用几次。",
      "闭包修改外部的同一个值。第一次调用后 n 为 3，第二次继续累加。"
    ],
    "quiz": [
      [
        "为什么这里使用 let mut add？",
        "调用要可变访问闭包环境",
        "所有闭包都必须可变",
        "闭包永远只能调用一次",
        "这个闭包要修改捕获的 n，调用需要可变访问。"
      ],
      [
        "这段代码的执行结果是什么？",
        "4",
        "7",
        "12",
        "闭包修改外部的同一个值。第一次调用后 n 为 3，第二次继续累加。"
      ],
      [
        "生命周期标注能让局部 String 离开作用域后继续存在吗？",
        "不能",
        "只要写成 static 就行",
        "加两个标注就可以",
        "标注描述约束，不延长实际存储。"
      ],
      [
        "函数需要多次调用会改变捕获状态的闭包，用哪种约束？",
        "FnMut",
        "只允许 Fn",
        "仅保证 FnOnce",
        "FnMut 支持通过可变访问反复调用。"
      ]
    ],
    "testCode": "let mut n = 1;\nlet mut add = |x| { n += x; };\nadd(2);\nadd(1);\nprintln!(\"{n}\");",
    "project": "实现带初始值的累计器闭包。调用两次，写出借用何时结束。",
    "folder": "ch13-01-closures.html"
  },
  {
    "title": "迭代器管道",
    "desc": "把库存筛选、转换与汇总连接起来。",
    "monster": "冰流怪",
    "notes": [
      [
        "核心概念",
        "迭代器通过 next 逐个产生元素。iter 借用元素，iter_mut 借出可变引用，按值对 Vec 调用 into_iter 会取得其中的元素。"
      ],
      [
        "实现细节",
        "filter 和 map 按需工作，sum、collect 等消费者才会推进管道。本例从整数范围取值，筛选后翻倍再求和。"
      ]
    ],
    "code": "let total: i32 = (1..=5)\n    .filter(|&x| x % 2 == 0)\n    .map(|x| x * 2)\n    .sum();\nprintln!(\"{total}\");",
    "template": "let total: i32 = (1..=5)\n    .filter(|&x| ~)\n    .map(|x| x * 2)\n    .sum();\nprintln!(\"{total}\");",
    "choices": [
      "x % 2 == 0",
      "x > 2",
      "x == 5"
    ],
    "outputs": [
      "12",
      "24",
      "10"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「12」。",
      [
        "let total: i32 = (1..=5)\n    .filter(|&x| ____)\n    .map(|x| x * 2)\n    .sum();\nprintln!(\"{total}\");",
        "x % 2 == 0",
        "x > 2",
        "x == 5"
      ],
      "filter 和 map 按需工作，sum、collect 等消费者才会推进管道。本例从整数范围取值，筛选后翻倍再求和。",
      "依次筛选、翻倍并求和。偶数分支保留 2 和 4，大于 2 的分支保留 3、4 和 5。"
    ],
    "quiz": [
      [
        "只创建 map 但从不消费，会处理完所有值吗？",
        "不会，适配器按需工作",
        "会立即遍历两次",
        "会开启一个新线程",
        "需要消费者拉取元素，映射逻辑才会运行。"
      ],
      [
        "这段代码的执行结果是什么？",
        "24",
        "12",
        "10",
        "依次筛选、翻倍并求和。偶数分支保留 2 和 4，大于 2 的分支保留 3、4 和 5。"
      ]
    ],
    "testCode": "let total: i32 = (1..=5)\n    .filter(|&x| x > 2)\n    .map(|x| x * 2)\n    .sum();\nprintln!(\"{total}\");",
    "project": "给管道加上 take(2)，比较它放在 filter 前后的差异。",
    "folder": "ch13-02-iterators.html"
  },
  {
    "title": "测试与断言",
    "desc": "用边界样例验证通过条件。",
    "monster": "雪影",
    "notes": [
      [
        "核心概念",
        "assert_eq! 检查两个值是否相等，失败时报告差异。写测试时先明确需求给出的预期值，避免复制被测函数内部逻辑来生成答案。"
      ],
      [
        "实现细节",
        "在函数上加 #[test]，通过 cargo test 运行。这里直接调用断言展示结果。阈值为 10 时，9、10、11 能分别覆盖边界两侧和边界本身。"
      ]
    ],
    "code": "fn pass(n: u8) -> bool { n >= 10 }\nlet score = 10;\nassert_eq!(pass(score), true);\nprintln!(\"通过 {score}\");",
    "template": "fn pass(n: u8) -> bool { n >= 10 }\nlet score = ~;\nassert_eq!(pass(score), true);\nprintln!(\"通过 {score}\");",
    "choices": [
      "10",
      "9",
      "11"
    ],
    "outputs": [
      "通过 10",
      "运行时 panic",
      "通过 11"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「通过 10」。",
      [
        "fn pass(n: u8) -> bool { n >= 10 }\nlet score = ____;\nassert_eq!(pass(score), true);\nprintln!(\"通过 {score}\");",
        "10",
        "9",
        "11"
      ],
      "在函数上加 #[test]，通过 cargo test 运行。这里直接调用断言展示结果。阈值为 10 时，9、10、11 能分别覆盖边界两侧和边界本身。",
      "9 没有达到阈值 10，断言会在打印前失败。10 正好是通过的下边界。"
    ],
    "quiz": [
      [
        "自动发现 #[test] 并执行的命令是什么？",
        "cargo test",
        "cargo fmt",
        "cargo doc",
        "test 构建并执行测试，fmt 负责格式化。"
      ],
      [
        "这段代码的执行结果是什么？",
        "运行时 panic",
        "通过 10",
        "通过 11",
        "9 没有达到阈值 10，断言会在打印前失败。10 正好是通过的下边界。"
      ]
    ],
    "testCode": "fn pass(n: u8) -> bool { n >= 10 }\nlet score = 9;\nassert_eq!(pass(score), true);\nprintln!(\"通过 {score}\");",
    "project": "把 pass 放进 src/lib.rs，写三个单元测试。故意把 &gt;= 换成 &gt;，确认一条测试会失败。",
    "folder": "ch11-01-writing-tests.html"
  },
  {
    "title": "Box 与递归",
    "desc": "用固定大小的指针连接任意长度的节点。",
    "monster": "冻原兽",
    "notes": [
      [
        "核心概念",
        "若节点直接包含另一个同类型节点，编译器会不断展开而无法确定大小。Box&lt;T&gt; 间接拥有一个值，让递归结构的每一层大小可计算。"
      ],
      [
        "实现细节",
        "解引用读取具体内容。递归终点要有独立的空状态。这里用 End 结束链表，访问每个节点时给总长度加一。"
      ]
    ],
    "code": "enum List { Node(Box<List>), End }\nuse List::*;\nfn len(xs: &List) -> u32 {\n    match xs { End => 0, Node(n) => 1 + len(n) }\n}\nlet xs = End;\nprintln!(\"{}\", len(&xs));",
    "template": "enum List { Node(Box<List>), End }\nuse List::*;\nfn len(xs: &List) -> u32 {\n    match xs { End => 0, Node(n) => 1 + len(n) }\n}\nlet xs = ~;\nprintln!(\"{}\", len(&xs));",
    "choices": [
      "End",
      "Node(Box::new(End))",
      "Node(Box::new(Node(Box::new(End))))"
    ],
    "outputs": [
      "0",
      "1",
      "2"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「2」。",
      [
        "enum List { Node(Box<List>), End }\nuse List::*;\nfn len(xs: &List) -> u32 {\n    match xs { End => 0, Node(n) => 1 + len(n) }\n}\nlet xs = ____;\nprintln!(\"{}\", len(&xs));",
        "Node(Box::new(Node(Box::new(End))))",
        "End",
        "Node(Box::new(End))"
      ],
      "解引用读取具体内容。递归终点要有独立的空状态。这里用 End 结束链表，访问每个节点时给总长度加一。",
      "每进入一个 Node 就累加一，遇到 End 结束递归。"
    ],
    "quiz": [
      [
        "为什么在递归字段中引入 Box？",
        "通过间接层确定节点大小",
        "自动让节点可跨线程共享",
        "省略递归出口",
        "指针大小不取决于下一层递归结构的长度。"
      ],
      [
        "这段代码的执行结果是什么？",
        "0",
        "1",
        "2",
        "每进入一个 Node 就累加一，遇到 End 结束递归。"
      ]
    ],
    "testCode": "enum List { Node(Box<List>), End }\nuse List::*;\nfn len(xs: &List) -> u32 {\n    match xs { End => 0, Node(n) => 1 + len(n) }\n}\nlet xs = End;\nprintln!(\"{}\", len(&xs));",
    "project": "给 Node 增加一个 i32 字段，实现递归求和，并测试空表。",
    "folder": "ch15-01-box.html"
  },
  {
    "title": "共享所有权",
    "desc": "分清引用计数和可变借用检查。",
    "monster": "霜翼领主",
    "notes": [
      [
        "核心概念",
        "Rc&lt;T&gt; 允许单线程中有多个拥有者。Rc::clone 增加强引用计数，不复制内部数据。最后一个强引用消失后值被释放。"
      ],
      [
        "实现细节",
        "RefCell&lt;T&gt; 把借用检查放到运行时。borrow_mut 要求没有活跃冲突。try_borrow_mut 可在冲突时返回错误。Weak 不保持对象存活，适合打破环。"
      ]
    ],
    "code": "use std::{rc::Rc, cell::RefCell};\nlet a = Rc::new(RefCell::new(2));\nlet b = Rc::clone(&a);\n*b.borrow_mut() += 1;\nprintln!(\"{} / {}\", a.borrow(), Rc::strong_count(&a));",
    "template": "use std::{rc::Rc, cell::RefCell};\nlet a = Rc::new(RefCell::new(2));\nlet b = Rc::clone(&a);\n*b.borrow_mut() += ~;\nprintln!(\"{} / {}\", a.borrow(), Rc::strong_count(&a));",
    "choices": [
      "1",
      "4",
      "8"
    ],
    "outputs": [
      "3 / 2",
      "6 / 2",
      "10 / 2"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「3 / 2」。",
      [
        "use std::{rc::Rc, cell::RefCell};\nlet a = Rc::new(RefCell::new(2));\nlet b = Rc::clone(&a);\n*b.borrow_mut() += ____;\nprintln!(\"{} / {}\", a.borrow(), Rc::strong_count(&a));",
        "1",
        "4",
        "8"
      ],
      "RefCell&lt;T&gt; 把借用检查放到运行时。borrow_mut 要求没有活跃冲突。try_borrow_mut 可在冲突时返回错误。Weak 不保持对象存活，适合打破环。",
      "a 和 b 指向同一份初始值 2。借用守卫不增加 Rc 强引用数。"
    ],
    "quiz": [
      [
        "共享变量需要运行时可变借用检查，谁来负责？",
        "RefCell",
        "Rc 的引用计数",
        "Box",
        "Rc 管理共享所有权，RefCell 检查动态借用。"
      ],
      [
        "这段代码的执行结果是什么？",
        "6 / 2",
        "3 / 2",
        "10 / 2",
        "a 和 b 指向同一份初始值 2。借用守卫不增加 Rc 强引用数。"
      ],
      [
        "同一份值有两个强引用，释放一个后怎样？",
        "剩余引用仍可使用",
        "值立即释放",
        "强引用变为零",
        "还有一个拥有者，值会保留。"
      ],
      [
        "想阻止两个节点互相保持存活，可以怎么做？",
        "把返回父节点的边改为 Weak",
        "再添一个强引用",
        "永久保存全部节点",
        "Weak 不增加强引用计数。"
      ]
    ],
    "testCode": "use std::{rc::Rc, cell::RefCell};\nlet a = Rc::new(RefCell::new(2));\nlet b = Rc::clone(&a);\n*b.borrow_mut() += 4;\nprintln!(\"{} / {}\", a.borrow(), Rc::strong_count(&a));",
    "project": "持有一个共享借用，再用 try_borrow_mut 尝试修改。释放共享借用后再试。",
    "folder": "ch15-05-interior-mutability.html"
  },
  {
    "title": "线程携货",
    "desc": "把货物交给线程，在主线程收回计算结果。",
    "monster": "炭火怪",
    "notes": [
      [
        "核心概念",
        "thread::spawn 创建线程并返回 JoinHandle。线程可能比当前函数活得更久，move 闭包可以把拥有的数据带进线程。"
      ],
      [
        "实现细节",
        "join 等待线程结束，成功时取回返回值。线程发生 panic 时，join 返回 Err。多个线程的打印顺序无法靠启动顺序保证。"
      ]
    ],
    "code": "let cargo = String::from(\"ore\");\nlet t = std::thread::spawn(move || cargo.len());\nprintln!(\"{}\", t.join().unwrap());",
    "template": "let cargo = String::from(\"ore\");\nlet t = std::thread::spawn(move || ~);\nprintln!(\"{}\", t.join().unwrap());",
    "choices": [
      "cargo.len()",
      "cargo.repeat(2)",
      "cargo.to_uppercase()"
    ],
    "outputs": [
      "3",
      "oreore",
      "ORE"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「oreore」。",
      [
        "let cargo = String::from(\"ore\");\nlet t = std::thread::spawn(move || ____);\nprintln!(\"{}\", t.join().unwrap());",
        "cargo.repeat(2)",
        "cargo.len()",
        "cargo.to_uppercase()"
      ],
      "join 等待线程结束，成功时取回返回值。线程发生 panic 时，join 返回 Err。多个线程的打印顺序无法靠启动顺序保证。",
      "线程返回的是长度、重复后的字符串或大写结果，join 让主线程取得这个值。"
    ],
    "quiz": [
      [
        "怎样等子线程完成并接收返回值？",
        "调用句柄的 join",
        "丢弃句柄",
        "主线程休眠一毫秒",
        "join 明确同步线程，休眠无法保证另一个线程完成。"
      ],
      [
        "这段代码的执行结果是什么？",
        "ORE",
        "3",
        "oreore",
        "线程返回的是长度、重复后的字符串或大写结果，join 让主线程取得这个值。"
      ]
    ],
    "testCode": "let cargo = String::from(\"ore\");\nlet t = std::thread::spawn(move || cargo.to_uppercase());\nprintln!(\"{}\", t.join().unwrap());",
    "project": "把三批矿石分别交给三个线程统计长度，再逐个 join 并求和。",
    "folder": "ch16-01-threads.html"
  },
  {
    "title": "通道传信",
    "desc": "用消息把补给送到接收端。",
    "monster": "信使幽灵",
    "notes": [
      [
        "核心概念",
        "mpsc::channel 产生发送端 tx 和接收端 rx。多个生产者可以各持有一个发送端，接收端按消息到达顺序取值。"
      ],
      [
        "实现细节",
        "send 成功会把值交给通道。recv 在没有消息且仍有发送端时等待。所有发送端都释放且缓冲耗尽后，recv 返回错误。"
      ]
    ],
    "code": "let (tx, rx) = std::sync::mpsc::channel();\ntx.send(7).unwrap();\ndrop(tx);\nprintln!(\"{:?}\", rx.iter().collect::<Vec<_>>());",
    "template": "let (tx, rx) = std::sync::mpsc::channel();\ntx.send(~).unwrap();\ndrop(tx);\nprintln!(\"{:?}\", rx.iter().collect::<Vec<_>>());",
    "choices": [
      "7",
      "String::from(\"矿\")",
      "Some(3)"
    ],
    "outputs": [
      "[7]",
      "[\"矿\"]",
      "[Some(3)]"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「[Some(3)]」。",
      [
        "let (tx, rx) = std::sync::mpsc::channel();\ntx.send(____).unwrap();\ndrop(tx);\nprintln!(\"{:?}\", rx.iter().collect::<Vec<_>>());",
        "Some(3)",
        "7",
        "String::from(\"矿\")"
      ],
      "send 成功会把值交给通道。recv 在没有消息且仍有发送端时等待。所有发送端都释放且缓冲耗尽后，recv 返回错误。",
      "发送一个元素后通道关闭。调试格式会保留字符串引号以及 Option 的变体名。"
    ],
    "quiz": [
      [
        "为何示例需要 drop(tx)？",
        "让迭代器读完后结束",
        "复制所有消息",
        "强制清空已发送的消息",
        "只要还有发送端，迭代器就可能继续等下一条消息。"
      ],
      [
        "这段代码的执行结果是什么？",
        "[7]",
        "[&quot;矿&quot;]",
        "[Some(3)]",
        "发送一个元素后通道关闭。调试格式会保留字符串引号以及 Option 的变体名。"
      ]
    ],
    "testCode": "let (tx, rx) = std::sync::mpsc::channel();\ntx.send(7).unwrap();\ndrop(tx);\nprintln!(\"{:?}\", rx.iter().collect::<Vec<_>>());",
    "project": "克隆发送端，发出两封信，确保所有发送端释放后接收循环才退出。",
    "folder": "ch16-02-message-passing.html"
  },
  {
    "title": "共享计数器",
    "desc": "让工匠安全地更新同一份库存。",
    "monster": "熔岩兽",
    "notes": [
      [
        "核心概念",
        "Arc 用原子引用计数让线程共享所有权。它不会自动为内部数据提供可变访问。Mutex 保证同一时刻只有一个线程拿到锁。"
      ],
      [
        "实现细节",
        "lock 返回的守卫离开作用域时会释放锁。这里先等待工匠结束，再读取总量。不要持有工匠需要的锁去等待它结束。"
      ]
    ],
    "code": "use std::sync::{Arc, Mutex};\nlet n = Arc::new(Mutex::new(5));\nlet a = Arc::clone(&n);\nstd::thread::spawn(move || {\n    *a.lock().unwrap() += 3;\n}).join().unwrap();\nprintln!(\"{}\", *n.lock().unwrap());",
    "template": "use std::sync::{Arc, Mutex};\nlet n = Arc::new(Mutex::new(5));\nlet a = Arc::clone(&n);\nstd::thread::spawn(move || {\n    *a.lock().unwrap() += ~;\n}).join().unwrap();\nprintln!(\"{}\", *n.lock().unwrap());",
    "choices": [
      "3",
      "0",
      "-2"
    ],
    "outputs": [
      "8",
      "5",
      "3"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「8」。",
      [
        "use std::sync::{Arc, Mutex};\nlet n = Arc::new(Mutex::new(5));\nlet a = Arc::clone(&n);\nstd::thread::spawn(move || {\n    *a.lock().unwrap() += ____;\n}).join().unwrap();\nprintln!(\"{}\", *n.lock().unwrap());",
        "3",
        "0",
        "-2"
      ],
      "lock 返回的守卫离开作用域时会释放锁。这里先等待工匠结束，再读取总量。不要持有工匠需要的锁去等待它结束。",
      "工匠从 5 开始做有符号整数加法，主线程在 join 之后才读取结果。"
    ],
    "quiz": [
      [
        "哪一项保证对计数器的互斥访问？",
        "Mutex",
        "Arc",
        "move",
        "Arc 负责共享所有权，互斥锁负责限制访问。"
      ],
      [
        "这段代码的执行结果是什么？",
        "5",
        "8",
        "3",
        "工匠从 5 开始做有符号整数加法，主线程在 join 之后才读取结果。"
      ]
    ],
    "testCode": "use std::sync::{Arc, Mutex};\nlet n = Arc::new(Mutex::new(5));\nlet a = Arc::clone(&n);\nstd::thread::spawn(move || {\n    *a.lock().unwrap() += 0;\n}).join().unwrap();\nprintln!(\"{}\", *n.lock().unwrap());",
    "project": "启动四个线程，每个线程累加 100 次。逐个等待结束后检查总量。",
    "folder": "ch16-03-shared-state.html"
  },
  {
    "title": "唤醒 Future",
    "desc": "推动一个异步任务直到拿到结果。",
    "monster": "余烬翼王",
    "notes": [
      [
        "核心概念",
        "async 块产生 Future。创建它时不会执行块体。执行器轮询 Future，得到 Ready 表示完成，得到 Pending 则需要等待唤醒。await 允许外围任务在等待期间让出执行权。"
      ],
      [
        "实现细节",
        "本例用 pin! 固定 Future，再手工轮询一次。内层任务立刻就绪，因此可用空唤醒器。真实的网络或定时器任务需要能响应唤醒的执行器。"
      ]
    ],
    "code": "use std::task::{Context, Waker};\nlet mut f = std::pin::pin!(async {\n    let n = async { 6 }.await;\n    n + 1\n});\nlet mut cx = Context::from_waker(Waker::noop());\nprintln!(\"{:?}\", std::future::Future::poll(f.as_mut(), &mut cx));",
    "template": "use std::task::{Context, Waker};\nlet mut f = std::pin::pin!(async {\n    let n = async { 6 }.await;\n    ~\n});\nlet mut cx = Context::from_waker(Waker::noop());\nprintln!(\"{:?}\", std::future::Future::poll(f.as_mut(), &mut cx));",
    "choices": [
      "n + 1",
      "n * 2",
      "n == 0"
    ],
    "outputs": [
      "Ready(7)",
      "Ready(12)",
      "Ready(false)"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「Ready(12)」。",
      [
        "use std::task::{Context, Waker};\nlet mut f = std::pin::pin!(async {\n    let n = async { 6 }.await;\n    ____\n});\nlet mut cx = Context::from_waker(Waker::noop());\nprintln!(\"{:?}\", std::future::Future::poll(f.as_mut(), &mut cx));",
        "n * 2",
        "n + 1",
        "n == 0"
      ],
      "本例用 pin! 固定 Future，再手工轮询一次。内层任务立刻就绪，因此可用空唤醒器。真实的网络或定时器任务需要能响应唤醒的执行器。",
      "内部 Future 在第一次轮询就返回 6，外层再把表达式的结果包装为 Ready。"
    ],
    "quiz": [
      [
        "Future 返回 Pending 表示什么？",
        "结果还没准备好",
        "线程已经崩溃",
        "可以直接取出返回值",
        "执行器通常会在收到唤醒后重新轮询。"
      ],
      [
        "这段代码的执行结果是什么？",
        "Ready(false)",
        "Ready(7)",
        "Ready(12)",
        "内部 Future 在第一次轮询就返回 6，外层再把表达式的结果包装为 Ready。"
      ],
      [
        "哪种组合适合多线程共享可变计数器？",
        "Arc&lt;Mutex&lt;i32&gt;&gt;",
        "Rc&lt;RefCell&lt;i32&gt;&gt;",
        "Rc&lt;i32&gt;",
        "Rc 的引用计数不能在线程间安全共享。"
      ],
      [
        "要让通道接收端自然读到结束，需要满足什么？",
        "发送端全部释放且队列已空",
        "仅暂时没有新消息",
        "保留一个未使用的发送端",
        "只要还能发来消息，阻塞接收就可能继续等待。"
      ]
    ],
    "testCode": "use std::task::{Context, Waker};\nlet mut f = std::pin::pin!(async {\n    let n = async { 6 }.await;\n    n == 0\n});\nlet mut cx = Context::from_waker(Waker::noop());\nprintln!(\"{:?}\", std::future::Future::poll(f.as_mut(), &mut cx));",
    "project": "把内层任务改为 std::future::pending::&lt;i32&gt;()，观察一次轮询的返回值。不要忙循环等待。",
    "folder": "ch17-01-futures-and-syntax.html"
  },
  {
    "title": "解析启动参数",
    "desc": "给搜索工具规定命令行参数顺序。",
    "monster": "星尘怪",
    "notes": [
      [
        "核心概念",
        "运行 cargo run -- rust notes.txt 时，双横线之后的参数传给程序。env::args 的第一项通常是程序路径，后面才是关键词和文件路径。"
      ],
      [
        "实现细节",
        "练习用数组模拟启动参数。get 返回 Option，可以把缺少参数转换为帮助信息。要处理非 Unicode 文件路径，可以使用 args_os 和 PathBuf。"
      ]
    ],
    "code": "let args = [\"minigrep\", \"rust\", \"notes.txt\"];\nlet arg = args.get(1).copied();\nprintln!(\"{}\", arg.unwrap_or(\"缺少参数\"));",
    "template": "let args = [\"minigrep\", \"rust\", \"notes.txt\"];\nlet arg = args.get(~).copied();\nprintln!(\"{}\", arg.unwrap_or(\"缺少参数\"));",
    "choices": [
      "1",
      "2",
      "3"
    ],
    "outputs": [
      "rust",
      "notes.txt",
      "缺少参数"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「缺少参数」。",
      [
        "let args = [\"minigrep\", \"rust\", \"notes.txt\"];\nlet arg = args.get(____).copied();\nprintln!(\"{}\", arg.unwrap_or(\"缺少参数\"));",
        "3",
        "1",
        "2"
      ],
      "练习用数组模拟启动参数。get 返回 Option，可以把缺少参数转换为帮助信息。要处理非 Unicode 文件路径，可以使用 args_os 和 PathBuf。",
      "下标 1 是关键词，下标 2 是文件路径，下标 3 越界后使用默认提示。"
    ],
    "quiz": [
      [
        "应从哪个索引读取第一个用户参数？",
        "1",
        "0",
        "2",
        "索引 0 通常留给可执行程序自身。"
      ],
      [
        "这段代码的执行结果是什么？",
        "rust",
        "notes.txt",
        "缺少参数",
        "下标 1 是关键词，下标 2 是文件路径，下标 3 越界后使用默认提示。"
      ]
    ],
    "testCode": "let args = [\"minigrep\", \"rust\", \"notes.txt\"];\nlet arg = args.get(1).copied();\nprintln!(\"{}\", arg.unwrap_or(\"缺少参数\"));",
    "project": "用 std::env::args 收集参数，缺少关键词时打印用法提示。",
    "folder": "ch12-01-accepting-command-line-arguments.html"
  },
  {
    "title": "逐行搜寻",
    "desc": "从航海日志中筛出包含关键词的整行。",
    "monster": "回声灵",
    "notes": [
      [
        "核心概念",
        "fs::read_to_string 读取 UTF-8 文件并返回 Result。先处理文件不存在或解码失败，再把文本借给搜索函数。"
      ],
      [
        "实现细节",
        "lines 将文本拆成不带行尾换行符的切片。contains 按原样匹配连续子串，默认区分大小写。练习使用内存文本，以便离线复现。"
      ]
    ],
    "code": "let log = \"Rust\\nrustacean\\ncrab\";\nfor line in log.lines() {\n    if line.contains(\"Rust\") { println!(\"{line}\"); }\n}",
    "template": "let log = \"Rust\\nrustacean\\ncrab\";\nfor line in log.lines() {\n    if line.contains(~) { println!(\"{line}\"); }\n}",
    "choices": [
      "\"Rust\"",
      "\"rust\"",
      "\"ra\""
    ],
    "outputs": [
      "Rust",
      "rustacean",
      "crab"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「Rust」。",
      [
        "let log = \"Rust\\nrustacean\\ncrab\";\nfor line in log.lines() {\n    if line.contains(____) { println!(\"{line}\"); }\n}",
        "\"Rust\"",
        "\"rust\"",
        "\"ra\""
      ],
      "lines 将文本拆成不带行尾换行符的切片。contains 按原样匹配连续子串，默认区分大小写。练习使用内存文本，以便离线复现。",
      "按大小写逐行查找，ra 只在最后一行 crab 中连续出现。"
    ],
    "quiz": [
      [
        "为什么搜索 rust 找不到 Rust？",
        "默认区分大小写",
        "lines 会删掉首行",
        "contains 只接受完整单词",
        "R 和 r 是不同字符，先规范化大小写才能忽略这一差别。"
      ],
      [
        "这段代码的执行结果是什么？",
        "rustacean",
        "Rust",
        "crab",
        "按大小写逐行查找，ra 只在最后一行 crab 中连续出现。"
      ]
    ],
    "testCode": "let log = \"Rust\\nrustacean\\ncrab\";\nfor line in log.lines() {\n    if line.contains(\"rust\") { println!(\"{line}\"); }\n}",
    "project": "创建 notes.txt，读入文件并打印匹配行及其从 1 开始的行号。",
    "folder": "ch12-02-reading-a-file.html"
  },
  {
    "title": "借用搜索结果",
    "desc": "编写一个返回原文切片的搜索函数。",
    "monster": "档案兽",
    "notes": [
      [
        "核心概念",
        "先写一个失败测试，定义关键词、输入和预期结果。最小实现通过后再重构。测试还要覆盖空输入、多个匹配和无匹配。"
      ],
      [
        "实现细节",
        "Vec&lt;&amp;&#x27;a str&gt; 存放原文中的切片。返回值借用 text，因此 text 与输出共享生命周期参数，查询词 q 可以在搜索结束后释放。"
      ]
    ],
    "code": "fn search<'a>(q: &str, text: &'a str) -> Vec<&'a str> {\n    text.lines().filter(|s| s.contains(q)).collect()\n}\nlet hits = search(\"red\", \"red\\nred fox\\nblue\");\nprintln!(\"{}\", hits.len());",
    "template": "fn search<'a>(q: &str, text: &'a str) -> Vec<&'a str> {\n    text.lines().filter(|s| s.contains(q)).collect()\n}\nlet hits = search(~, \"red\\nred fox\\nblue\");\nprintln!(\"{}\", hits.len());",
    "choices": [
      "\"red\"",
      "\"fox\"",
      "\"cat\""
    ],
    "outputs": [
      "2",
      "1",
      "0"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「1」。",
      [
        "fn search<'a>(q: &str, text: &'a str) -> Vec<&'a str> {\n    text.lines().filter(|s| s.contains(q)).collect()\n}\nlet hits = search(____, \"red\\nred fox\\nblue\");\nprintln!(\"{}\", hits.len());",
        "\"fox\"",
        "\"red\"",
        "\"cat\""
      ],
      "Vec&lt;&amp;&#x27;a str&gt; 存放原文中的切片。返回值借用 text，因此 text 与输出共享生命周期参数，查询词 q 可以在搜索结束后释放。",
      "red 命中两行，fox 只在第二行出现，cat 在原文中没有匹配。"
    ],
    "quiz": [
      [
        "为什么返回值的生命周期绑定到 text？",
        "切片来自原文",
        "查询词必须是静态字符串",
        "Vec 会自动复制全部原文",
        "Vec 拥有切片组成的列表，字符数据仍属于原文。"
      ],
      [
        "这段代码的执行结果是什么？",
        "0",
        "2",
        "1",
        "red 命中两行，fox 只在第二行出现，cat 在原文中没有匹配。"
      ]
    ],
    "testCode": "fn search<'a>(q: &str, text: &'a str) -> Vec<&'a str> {\n    text.lines().filter(|s| s.contains(q)).collect()\n}\nlet hits = search(\"cat\", \"red\\nred fox\\nblue\");\nprintln!(\"{}\", hits.len());",
    "project": "用 #[test] 和 assert_eq! 验证大小写、空文件和多行结果，再运行 cargo test。",
    "folder": "ch12-04-testing-the-librarys-functionality.html"
  },
  {
    "title": "终章 · 日志猎手",
    "desc": "集成参数、文件读取、匹配模式与错误处理。",
    "monster": "星穹守卫",
    "notes": [
      [
        "核心概念",
        "将配置解析、纯搜索函数和输入输出拆开。示例用变量模拟 IGNORE_CASE，完整版从环境读取开关。忽略大小写时将关键词和候选行都转为小写，输出仍保留原文。"
      ],
      [
        "实现细节",
        "匹配行写到标准输出，错误用 eprintln! 发往标准错误并返回失败退出码。这样重定向到文件时，搜索结果就不会混入错误提示。"
      ]
    ],
    "code": "let insensitive = true;\nlet query = \"rust\";\nlet log = \"Rust\\nRUST\\nCargo\";\nfor line in log.lines() {\n    let hit = if insensitive {\n        line.to_lowercase().contains(&query.to_lowercase())\n    } else { line.contains(query) };\n    if hit { println!(\"{line}\"); }\n}",
    "template": "let insensitive = true;\nlet query = ~;\nlet log = \"Rust\\nRUST\\nCargo\";\nfor line in log.lines() {\n    let hit = if insensitive {\n        line.to_lowercase().contains(&query.to_lowercase())\n    } else { line.contains(query) };\n    if hit { println!(\"{line}\"); }\n}",
    "choices": [
      "\"rust\"",
      "\"cargo\"",
      "\"r\""
    ],
    "outputs": [
      "Rust → RUST",
      "Cargo",
      "Rust → RUST → Cargo"
    ],
    "lab": [
      "fill",
      "补全代码，让它输出「Rust → RUST → Cargo」。",
      [
        "let insensitive = true;\nlet query = ____;\nlet log = \"Rust\\nRUST\\nCargo\";\nfor line in log.lines() {\n    let hit = if insensitive {\n        line.to_lowercase().contains(&query.to_lowercase())\n    } else { line.contains(query) };\n    if hit { println!(\"{line}\"); }\n}",
        "\"r\"",
        "\"rust\"",
        "\"cargo\""
      ],
      "匹配行写到标准输出，错误用 eprintln! 发往标准错误并返回失败退出码。这样重定向到文件时，搜索结果就不会混入错误提示。",
      "不区分大小写时，单个 r 同时命中 Rust、RUST 和 Cargo。输出沿用原来的大小写。"
    ],
    "quiz": [
      [
        "怎样让管道只接收匹配结果？",
        "用 eprintln! 打印错误",
        "把错误也交给 println!",
        "忽略所有错误",
        "默认管道接收标准输出，标准错误可单独处理。"
      ],
      [
        "这段代码的执行结果是什么？",
        "Rust → RUST",
        "Cargo",
        "Rust → RUST → Cargo",
        "不区分大小写时，单个 r 同时命中 Rust、RUST 和 Cargo。输出沿用原来的大小写。"
      ],
      [
        "忽略大小写时怎样保留原始日志？",
        "用转换后的文本判断，输出原行",
        "输出小写副本",
        "只把关键词转为大写",
        "比较和输出可以使用不同的值。"
      ],
      [
        "希望缺少参数时也能向脚本报告失败，应该如何处理？",
        "输出用法并返回失败退出码",
        "只打印成功提示",
        "始终返回成功退出码",
        "命令行程序通过退出码通知调用者是否成功。"
      ]
    ],
    "testCode": "let insensitive = true;\nlet query = \"rust\";\nlet log = \"Rust\\nRUST\\nCargo\";\nfor line in log.lines() {\n    let hit = if insensitive {\n        line.to_lowercase().contains(&query.to_lowercase())\n    } else { line.contains(query) };\n    if hit { println!(\"{line}\"); }\n}",
    "project": "下载 minigrep.rs，运行 rustc --edition=2024 minigrep.rs，再用 IGNORE_CASE=1 ./minigrep rust notes.txt 试搜。为它增加行号选项和测试。",
    "folder": "ch12-05-working-with-environment-variables.html"
  }
];
