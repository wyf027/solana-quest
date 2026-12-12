/* Standalone, deterministic local exercises. No RPC or wallet connection. */
const labs = [
 ['尝试转出多少 SOL？',[0,7,1,2],n=>n>5?'余额不足，交易未完成。小岚仍有 5 SOL，小舟仍有 1 SOL。':'小岚剩 '+(5-n)+' SOL，小舟有 '+(1+n)+' SOL。两个人合计仍是 6 SOL。'],
 ['第二条指令向 C 转多少 SOL？',[1,8,1,6],n=>n>5?'A 只剩 5 SOL 可用于第二步。整笔交易回滚，A、B、C 余额为 8、0、0。':'两个指令都能完成。A、B、C 余额为 '+(5-n)+'、3、'+n+' SOL。'],
 ['选择一个要排查的问题',['查看 RPC 地址','查看 Rust 版本','查看 Anchor 版本','查看 Cargo 版本'],n=>['solana config get　查看 RPC URL 和链配置，确认连接了期望的网络。','rustc --version　查看已选用的 Rust 编译器。','anchor --version　将 CLI 版本与项目的 Anchor.toml 对照。','cargo --version　确认 Rust 包管理器可用。'][n]],
 ['改动以后，下一步做什么？',['只调整按钮样式','改了合约参数','换到了其他网络'],n=>['在网页检查按钮和交互即可。链上指令的接口没有改变。','重新构建程序和 IDL，再生成客户端。测试通过后，核对目标程序是否也已更新。','核实 RPC、程序 ID 与钱包所连接的网络。之前网络上的账户不会跟着切换。'][n]],
 ['哪份请求更容易验证？',['帮我修好投票','补测试，覆盖起点和终点','给出代码、版本与边界预期'],n=>['目标模糊。补充出错的指令、具体输入、实际结果和预期行为。','范围更清楚了。还需说清起点和终点分别应该通过还是拒绝。','可以核验。再使用项目锁定的版本跑测试，确认修改没有超出范围。'][n]],
 ['链上时间 now · 起点 100，终点 200',[99,201,1,100],n=>n<=100?'VotingNotStarted　时间小于或等于起点。':n>200?'VotingEnded　时间超过终点，拒绝计票。':'允许投票。'+n+' 大于 100 且小于或等于 200。'],
 ['接单人准备了多少枚 B？',[0,8,1,4],n=>n<5?'需要 5 枚 B。接单失败，8 枚 A 继续留在金库，报价保持有效。':'成交。做市方收到 5 枚 B，接单方获得 8 枚 A、剩余 '+(n-5)+' 枚 B。金库和报价关闭。'],
 ['提交一次模拟提取',['N7 · 证明有效','N3 · 证明有效','N8 · 证明无效'],n=>['允许，登记 N7。实验每次从 {N1, N3} 重新开始。','拒绝。即使证明有效，N3 也已被使用。','拒绝。标记未用，但还没有通过证明验证。'][n]],
 ['新申请的铸造量 · 剩余 400',[0,600,10,300],n=>n===0?'未提交新申请，剩余额度为 400。':n<=400?'额度充足。若本次铸造成功，历史累计达到 '+(600+n)+'，还可铸造 '+(400-n)+'。':'超出剩余额度 '+(n-400)+'，本次应拒绝，历史累计仍为 600。'],
 ['滑点容忍度 · 基点（报价 10,000）',[0,300,5,50],n=>'允许 '+(n/100).toFixed(2)+'% 的滑点，最低接收量为 '+(10000-n)+'。实际收到 9,920 时，'+(9920<10000-n?'拒绝兑换。':'可通过滑点检查。')],
 ['个人在胜方池 80 分中占多少？',[1,80,1,20],n=>'按整数分配，奖励 '+Math.floor(n*40/80)+' 分，加上本金共可领 '+(n+Math.floor(n*40/80))+' 分。'],
 ['服务端收到哪种请求？',['未携带支付信息','授权载荷验证失败','验证和结算都成功','成功的同一订单再次请求'],n=>['返回 402 并列出可接受的支付条件，暂不交付报告。','拒绝交付。返回支付错误及可用的更正信息。','返回天气报告，记录订单号和本次结算结果。','核对请求身份与内容，复用先前的交付结果，避免重复扣款。'][n]],
 ['从 9 张普通款中抽走几张？',[0,9,1,5],n=>'剩 '+(9-n)+' 张普通款和 1 张星光款。下一次星光款的概率为 1 / '+(10-n)+'，约 '+(100/(10-n)).toFixed(2)+'%。'],
 ['模拟一次连接结果',['未安装兼容钱包','用户取消授权','用户选择了测试账户'],n=>['停留在未连接状态，提供安装或打开兼容钱包的说明。','结束这次会话，允许用户之后主动重试。','显示已授权的账户。签署具体交易时，仍要向钱包发送请求。'][n]],
 ['本机操作结果 · 初值 7',['拒绝签名','已发送，结果未知','只有本机成功加一','两台设备各成功加一'],n=>['本机不提交交易。如果没有其他写入，计数仍为 7。','暂时展示待确认，保存签名并回查结果，不要自动再加一。','确认成功后读取账户，得到 8。','读回的链上值为 9。仅在本地加一会少显示一次更新。'][n]],
 ['模拟订单 T8 收到的事件',['首次收到 S1 / 0','重复收到 S1 / 0','首次收到 S2 / 1','首次收到 S3 / 0','RPC 暂时不可用'],n=>['Mint、金额和确认状态符合要求。核对收款账户和网络后，关联订单并只入账一次。','相同事件已入账。跳过重复写入并返回已记录的结果。','只有 confirmed，按这份订单规则仍需等待 finalized。','资产是 X，订单要求 M。拒绝入账并记录原因。','保留待确认状态，换备用节点查询已有签名，再从检查点回补。'][n]]
]
function experiment(i){
 const [title,choices,explain]=labs[i], slider=typeof choices[0]==='number'
 const control=slider?'<div class="slide"><input aria-label="'+title+'" type="range" min="'+choices[0]+'" max="'+choices[1]+'" step="'+choices[2]+'" value="'+choices[3]+'"><strong>'+choices[3]+'</strong></div>':'<select aria-label="'+title+'">'+choices.map((c,k)=>'<option value="'+k+'">'+c+'</option>').join('')+'</select>'
 return '<div class="experiment" data-lab="'+i+'"><div class="label">动手试试</div><p>'+title+'</p>'+control+'<output aria-live="polite">'+explain(slider?choices[3]:0)+'</output></div>'
}
function updateExperiment(e){
 const el=e.target.closest('.experiment')
 if(!el)return
 let n=Number(e.target.value)
 if(el.querySelector('strong'))el.querySelector('strong').textContent=n
 el.querySelector('output').textContent=labs[Number(el.dataset.lab)][2](n)
}
document.addEventListener('input',updateExperiment)
document.addEventListener('change',updateExperiment)
document.querySelectorAll('[data-standalone]').forEach(el=>el.innerHTML=experiment(Number(el.dataset.standalone)))

