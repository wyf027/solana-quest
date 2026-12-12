"""Compile and run the trusted, repository-owned exercises, then generate the offline course."""
import concurrent.futures
import html
import json
from pathlib import Path
import re
import subprocess
import tempfile

root = Path(__file__).resolve().parents[1] / 'rust'
records = [b.splitlines() for b in re.split(r'\n\s*\n', (root / 'lessons.txt').read_text().strip())]
assert len(records) == 32
compiler = Path(subprocess.check_output(['rustc', '--print', 'sysroot'], text=True).strip()) / 'bin/rustc'

def source(body):
    return 'fn main() {\n    ' + body.replace('\n', '\n    ') + '\n}'

def run(code):
    with tempfile.TemporaryDirectory() as tmp:
        src = Path(tmp) / 'lesson.rs'
        src.write_text(source(code))
        result = subprocess.run([compiler, '--edition=2024', '-Awarnings', '--error-format=short', src],
                                cwd=tmp, capture_output=True, text=True, timeout=60)
        if result.returncode:
            match = re.search(r'error\[(E\d+)\]', result.stderr)
            if not match:
                raise RuntimeError(result.stderr[:500])
            return '编译错误 ' + match[1]
        result = subprocess.run([Path(tmp) / 'lesson'], cwd=tmp, capture_output=True, text=True, timeout=30)
        if result.returncode:
            assert 'panicked' in result.stderr, result.stderr
            return '运行时 panic'
        return result.stdout.strip().replace('\n', ' → ') or '无输出'

def variants(record):
    template = record[4]
    template = re.sub(r'("(?:\\.|[^"\\])*")|\\n', lambda m: m[1] or '\n', template)
    assert template.count('~') == 1
    return template

with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(run, [variants(row).replace('~', value) for row in records for value in row[5].split('|')]))
for i in range(len(records)):
    print(i+1,results[3*i:3*i+3])

monsters = """煤球精 齿轮幽灵 铜甲虫 锻炉翼龙
票根怪 镜像精 荆棘怪 森林翼王
矿车兽 门卫灵 宝箱怪 紫晶翼王
暗门怪 竹简灵 墨团怪 赤枫天狗
海螺怪 潜水幽灵 船灯怪 潮汐翼龙
冰流怪 雪影 冻原兽 霜翼领主
炭火怪 信使幽灵 熔岩兽 余烬翼王
星尘怪 回声灵 档案兽 星穹守卫""".split()
explanations = """先算占位符对应的整数表达式，再把十进制结果接在飞艇名称后面。
加法赋值后 n 等于 5。新绑定可继续用整数，也可以保存比较产生的布尔值。
按下标从 0 取元素，再做整数除法。7 除以 2 只保留整数部分 3。
分别累加到 2、3、4 会得到 3、6、10。只有大于 5 的和才会直接返回。
克隆保留原值。直接移动后打印 a 会触发 E0382。借用前三个字节则得到首个汉字。
coins 复制给 bag 后保持为 6，第二个数字才会随累加表达式变化。
view 在最后一行仍被使用。此时修改 log 会触发 E0502，两次读取可以共存。
海和港各占三个字节，A 占一个。终点 4 落在港字内部，get 会返回 None。
初始负载为 3，加货后与上限 10 取较小值。
匹配从上到下进行，零个空位先由 Open(0) 捕获，其余 Open 才进入通行分支。
有效下标对应的数加一，缺失的下标返回 None，最终由默认值 99 接替。
字符串先解析为整数，成功就翻倍，解析失败由问号提前返回错误。
公开函数把 4 乘以参数，直接从模块外访问私有 base 会触发 E0603。
push 增加一个尾元素，pop 移除尾元素，reverse 把两个元素调换顺序。
字母 A 和汉字海共四个字节。最后一个字符的编码长度不同，标量总数始终为三。
铁出现两次，铜出现一次。get 区分没有记录的键和值为零的键。
两个形参共用 T，类型不一致时会触发 E0308。匹配成功时保留第二个实参。
Boxed 的重量是内部数字的三倍。u32 没有实现这里自定义的 Weight，触发 E0277。
返回 x 满足签名，字面量也足够长寿。返回 y 时签名没有提供相应保证，触发 E0621。
闭包修改外部的同一个值。第一次调用后 n 为 3，第二次继续累加。
依次筛选、翻倍并求和。偶数分支保留 2 和 4，大于 2 的分支保留 3、4 和 5。
9 没有达到阈值 10，断言会在打印前失败。10 正好是通过的下边界。
每进入一个 Node 就累加一，遇到 End 结束递归。
a 和 b 指向同一份初始值 2。借用守卫不增加 Rc 强引用数。
线程返回的是长度、重复后的字符串或大写结果，join 让主线程取得这个值。
发送一个元素后通道关闭。调试格式会保留字符串引号以及 Option 的变体名。
工匠从 5 开始做有符号整数加法，主线程在 join 之后才读取结果。
内部 Future 在第一次轮询就返回 6，外层再把表达式的结果包装为 Ready。
下标 1 是关键词，下标 2 是文件路径，下标 3 越界后使用默认提示。
按大小写逐行查找，ra 只在最后一行 crab 中连续出现。
red 命中两行，fox 只在第二行出现，cat 在原文中没有匹配。
不区分大小写时，单个 r 同时命中 Rust、RUST 和 Cargo。输出沿用原来的大小写。""".splitlines()
assert len(explanations) == len(monsters) == len(records)
escape = html.escape
book = 'https://doc.rust-lang.org/book/'
course = []
for i, row in enumerate(records):
    title, slug = row[0].split('|')
    assert len(row) == (10 if i % 4 == 3 else 8)
    code = variants(row)
    choices, outputs = row[5].split('|'), results[i*3:i*3+3]
    assert len(set(outputs)) == len(choices) == 3
    valid = [j for j, out in enumerate(outputs) if not out.startswith(('编译错误', '运行时'))]
    assert 0 in valid
    lab = valid[(i+1) % len(valid)]
    test = next((j for j in range(3) if j not in valid), (lab+1) % 3)
    quiz = [q.split('|') for q in [row[6], *row[8:]]]
    quiz.insert(1, ['这段代码的执行结果是什么？', outputs[test],
                    *[v for j, v in enumerate(outputs) if j != test], explanations[i]])
    assert all(len(q) == 5 and len(set(q[1:4])) == 3 for q in quiz)
    notes = [['核心概念', escape(row[2])], ['实现细节', escape(row[3])]]
    fill = [code.replace('~', '____'), choices[lab], *[v for j, v in enumerate(choices) if j != lab]]
    item = dict(title=title, desc=escape(row[1]), monster=monsters[i], notes=notes,
                code=code.replace('~', choices[0]), template=code, choices=choices, outputs=outputs,
                lab=['fill', '补全代码，让它输出「'+escape(outputs[lab])+'」。', fill, notes[1][1], escape(explanations[i])],
                quiz=[list(map(escape, q)) for q in quiz], testCode=code.replace('~', choices[test]),
                project=escape(row[7]), folder=slug + '.html')
    course.append(item)
    num, chapter = f'{i+1:02}', i//4 + 1
    bg = f'assets/sky{chapter}.png' if chapter % 2 else f'../assets/sky{chapter//2}.png'
    prev = f'<a href="level-{i:02}.html">← 上一讲</a>' if i else '<span></span>'
    nxt = f'<a href="level-{i+2:02}.html">下一讲 →</a>' if i+1 < len(records) else '<a href="minigrep.rs" download>下载源码</a>'
    tips = ''.join(f'<h3><small>0{k}</small>{h}</h3><p>{t}</p>' for k,(h,t) in enumerate(notes,1))
    qs = ''.join(f'<details><summary>{q[0]}</summary><p>{q[1]}。{q[4]}</p></details>' for q in item['quiz'] if q != item['quiz'][1])
    page = f"""<!doctype html>
<html lang="zh-CN" data-course="rust">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>第 {num} 关 · {title} | Rust Quest</title>
<link rel="icon" href="assets/icon.svg"><link rel="stylesheet" href="../style.css"></head>
<body class="handbook" style="--bg:url({bg})">
<div class="bar"><a class="logo" href="index.html"><img src="assets/icon.svg" alt=""><span>Rust <em>Quest</em></span></a><a href="index.html">返回冒险地图</a></div>
<article class="article frame"><div class="kicker">CHAPTER {chapter:02} · LEVEL {num}</div>
<h1>{title}</h1><p class="intro">{item['desc']}</p>{tips}
<h3>实例推演</h3><pre>{escape(source(item['code']))}</pre><div data-standalone="{i}"></div>
<h3>补全代码</h3><p>{item['lab'][1]}</p><pre>{escape(fill[0])}</pre>
<details><summary>查看填空与推导</summary><pre>{escape(fill[1])}</pre><p>{escape(explanations[i])}</p></details>
<h3>自测</h3>{qs}<h3>课后实战</h3><p>{item['project']}</p>
<a href="{book+item['folder']}" target="_blank" rel="noopener">阅读 The Rust Book 对应章节 ↗</a>
</article><div class="bar bottom">{prev}<a class="primary" href="index.html#level/{num}">挑战第 {num} 关</a>{nxt}</div>
<script src="course.js"></script><script src="experiments.js"></script></body></html>
"""
    (root / f'level-{num}.html').write_text(page)
(root / 'course.js').write_text('const course = ' + json.dumps(course, ensure_ascii=False, indent=2) + ';\n')
