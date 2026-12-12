'use strict'
const $=sel=>document.querySelector(sel), app=$('#app'), dialog=$('#overlay')
const isRust=document.documentElement.dataset.course==='rust'
const nameOfCourse=isRust?'Rust':'Solana',total=course.length
const switchUrl=(isRust?'../':'rust/')+(location.protocol==='file:'?'index.html':'')
const chapters=isRust?['铸火港','青藤群岛','紫晶矿场','红叶神社','远航群岛','极光雪境','熔岩堡垒','星穹之城']:['启程群岛','赤霞神社','极光雪境','星穹之城']
const subjects=isRust?['Cargo 与基础语法','所有权与借用','枚举与错误处理','模块与集合','泛型与生命周期','迭代器与智能指针','并发与异步','命令行实战']:['Solana 基础入门','链上程序与安全','DeFi 与支付协议','移动开发与部署']
const medals=isRust?['熔炉学徒','借用守卫','模式领航员','集合术士','泛型舵手','指针法师','并发骑士','日志猎手']:['空岛探险家','合约守护者','协议解谜师','星穹开发者']
const source=isRust?'https://doc.rust-lang.org/book/':'https://github.com/Solana-ZH/solana-bootcamp-2026-cn/tree/main/'
const key=isRust?'rq:save:1':'sq:save:1', pad=n=>String(n).padStart(2,'0'), boss=i=>i%4===3, reward=i=>boss(i)?200:100
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const html=i=>'level-'+pad(i+1)+'.html'
const btn=(a,s,c='',attr='')=>'<button type="button" data-action="'+a+'" class="'+c+'" '+attr+'>'+s+'</button>'
function fresh(){return {v:1,course:nameOfCourse,stars:[],run:null,errors:[],sound:true}}
function valid(x){
 let r=x?.run,num=Number.isInteger
 return x?.v===1 && (x.course??'Solana')===nameOfCourse && typeof x.sound==='boolean' && Array.isArray(x.stars)&&x.stars.length<=total&&x.stars.every(i=>[1,2,3].includes(i)) &&
 Array.isArray(x.errors)&&x.errors.length<=total&&x.errors.every(i=>num(i)&&course[i]) &&
 (r===null || (num(r?.i)&&course[r.i]&&r.i===x.stars.length&&[0,1,2].includes(r.step)&&num(r.hp)&&r.hp>=0&&r.hp<=3&&num(r.q)&&r.q>=0&&r.q<course[r.i].quiz.length&&num(r.miss)&&r.miss>=0&&typeof r.labDone==='boolean'&&(r.answer==null||[1,2,3].includes(r.answer))&&(r.step===0||r.step===1||r.labDone)))
}
let s=fresh(),memory=false,selected=0,world=0,mode='map',run=null,toastTimer,ctx,pick=[],chosen=-1,labOptions=[],fightOptions=[],backup,reviewing=false
try{const saved=JSON.parse(localStorage.getItem(key));if(valid(saved))s=saved;localStorage.setItem(key,JSON.stringify(s))}catch{memory=true}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{memory=true;toast('当前浏览器无法保存，请在设置中导出进度。')}}
function tone(type='click'){
 if(!s.sound||!window.AudioContext)return
 try{ctx??=new AudioContext();ctx.resume()
 const notes={click:[554,740],no:[205,136],hit:[650,940,1175],win:[523,659,784,1047,1319],start:[392,523,784]}[type]
 notes.forEach((f,i)=>{let osc=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*(type==='win'?.11:.063);osc.type='square';osc.frequency.value=f;g.gain.setValueAtTime(.028,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);osc.connect(g).connect(ctx.destination);osc.start(t);osc.stop(t+.13)})
 }catch{}
}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function toast(t){const box=$('#toast');box.textContent=t;box.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('show'),2850)}
const xp=()=>s.stars.reduce((n,v,i)=>n+reward(i),0)
const current=()=>Math.min(total-1,s.stars.length)
const stars=n=>[1,2,3].map(i=>tile('star',i>n?'dim':'')).join('')
function header(){
 $('header').innerHTML=btn('home','<img src="assets/icon.svg" alt=""><span>'+nameOfCourse+' <em>Quest</em></span>','logo')+
 '<nav>'+[['home','冒险地图','map'],['list','关卡手册','scroll'],['awards','成就','cup']].map(([a,name,p])=>btn(a,tile(p)+'<span>'+name+'</span>',a==='home'&&mode==='map'?'active':'','aria-label="'+name+'"')).join('')+'</nav>'+
 '<div class="account"><a class="switcher" href="'+switchUrl+'">'+(isRust?'Solana':'Rust')+' ⇄</a>'+btn('awards',tile('gem')+'<b>'+xp()+' XP</b>','score','aria-label="经验值 '+xp()+' XP，查看成就"')+'<i></i>'+btn('sound',icon(s.sound?'sound':'silent'),'plain','aria-label="'+(s.sound?'关闭音效':'开启音效')+'" title="音效"')+btn('settings',icon('settings'),'plain','aria-label="设置与存档" title="设置与存档"')+'</div>'
}
function bg(w){
 const image=isRust&&w%2 ? '../assets/sky'+((w+1)/2)+'.png' : 'assets/sky'+(w+1)+'.png'
 return 'url('+new URL(image,document.baseURI).href.replaceAll('(', '%28').replaceAll(')', '%29')+')'
}
function mapView(i,scroll=true){
 mode='map';run=null;reviewing=false;selected=i;world=Math.floor(i/4);header()
 document.title=chapters[world]+' · '+nameOfCourse+' Quest'
 let cnt=Math.min(4,Math.max(0,s.stars.length-world*4))
 app.innerHTML=`<section class="world">
 <div class="horizon"><div class="islands" style="background-image:${bg(world)}">
 <div class="sparkles" aria-hidden="true">${Array.from({length:21},(_,j)=>'<i style="left:'+(j*37+5)%98+'%;top:'+(j*41+9)%84+'%;animation-delay:-'+(j*.47)+'s"></i>').join('')}</div>
 <div id="markers"></div></div></div>
 <div class="chapter"><div class="eyebrow"><span>CHAPTER ${pad(world+1)}</span></div>
 <h1>${chapters[world]}</h1><div class="sub">${subjects[world]}<span></span>${cnt} / 4 关</div></div>
 <div class="pager">${btn('prevWorld',icon('left'),'','aria-label="上一章" '+(!world?'disabled':''))}
 ${chapters.map((c,j)=>btn('world:'+j,'<i></i>',j===world?'on':'','data-page="'+pad(j+1)+'" aria-label="第 '+(j+1)+' 章 '+c+'" title="'+c+'"')).join('')}
 ${btn('nextWorld',icon('right'),'','aria-label="下一章" '+(world===chapters.length-1?'disabled':''))}</div>
 <div class="mobilePick">${btn('prevNode',icon('left'),'','aria-label="上一关位置"')}<span></span>${btn('nextNode',icon('right'),'','aria-label="下一关位置"')}</div>
 <div id="mission" class="frame"></div>
 </section>`
 select(i,scroll);window.scrollTo(0,0)
}
function select(i,scroll=true){
 selected=i
 $('#markers').innerHTML=[0,1,2,3].map(j=>{
 const k=j+4*world,live=k===s.stars.length,done=k<s.stars.length
 let character=live?'<span class="pointer"></span>'+tile('hero'):done?tile('check'):tile(boss(k)?'boss':'lock')
 return btn('node:'+k,'<span class="marker">'+character+'</span><span class="name">'+(boss(k)?'<b>BOSS</b>':'<b>'+pad(k+1)+'</b>')+course[k].title+'</span>'+(done?'<span class="miniStars">'+stars(s.stars[k])+'</span>':''),
 'node n'+j+(i===k?' selected':'')+(boss(k)?' bossNode':'')+(live?' live':done?' done':' locked'),'aria-label="第 '+(k+1)+' 关 '+course[k].title+'，'+(live?'开始挑战':done?'已通过':'未解锁')+'" aria-pressed="'+(k===i)+'"')
 }).join('')
 let d=course[i],locked=i>s.stars.length,done=i<s.stars.length,playing=s.run?.i===i
 $('#mission').innerHTML=`<div class="portrait">${mob(i)}</div><div class="brief">
 <div class="kicker"><strong>${boss(i)?'BOSS':'LEVEL'} ${pad(i+1)}</strong><i></i>${done?'<span class="won">'+stars(s.stars[i])+'</span>':'<span>+'+reward(i)+' XP</span>'}</div>
 <h2>${d.title}</h2><p>${locked?'完成第 '+pad(i)+' 关后解锁。':''}${d.desc}</p></div>
 ${locked?btn('locked:'+i,tile('lock')+'查看关卡','cta muted'):btn('enter:'+i,(done?'再次挑战':playing?'继续挑战':'开始挑战')+'<span class="play"></span>','cta')}`
 $('.mobilePick span').textContent='第 '+pad(i+1)+' 关'
 $('[data-action=prevNode]').disabled=i===0
 $('[data-action=nextNode]').disabled=i===total-1
 if(scroll)centerNode(false)
}
function centerNode(smooth){
 const x=$('.horizon'),node=$('.node.selected')
 if(node&&x)x.scrollTo({left:node.offsetLeft-x.clientWidth/2,behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'})
}
function moveTo(i){
 if(i<0||i>=total)return
 if(Math.floor(i/4)===world){select(i,false);centerNode(true)}else mapView(i)
}
function modal(title,content,cls=''){
 dialog.className='frame modal '+cls
 dialog.innerHTML='<div class="modalTitle"><h2 id="modal-title">'+title+'</h2>'+btn('close',icon('close'),'plain','aria-label="关闭"')+'</div><div class="modalBody">'+content+'</div>'
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function manual(){
 modal('关卡手册','<p class="intro">已通关 '+s.stars.length+' / '+total+'　·　可随时翻阅讲义，挑战按顺序解锁。</p>'+chapters.map((t,j)=>`<div class="groupTitle"><b>${pad(j+1)}</b> ${t} <small>${subjects[j]}</small></div>
 ${course.slice(j*4,j*4+4).map((d,x)=>{
 const i=j*4+x;return '<div class="entry">'+btn('enter:'+i,'<span>'+pad(i+1)+'</span>'+d.title+(boss(i)?'<small>BOSS</small>':'')+'<i></i>'+(i===s.stars.length?'挑战 '+icon('right',15):s.stars[i]?stars(s.stars[i]):tile('lock')),'','aria-label="第 '+(i+1)+' 关 '+d.title+'"')+'<a href="'+html(i)+'" target="_blank">讲义 '+icon('ext',14)+'</a></div>'
 }).join('')}`).join(''),'library')
}
function locked(i){
 const d=course[i]
 modal('第 '+pad(i+1)+' 关 · '+d.title,'<div class="preview">'+mob(i)+'<p>'+d.desc+'</p><p>完成第 '+pad(i)+' 关后开放挑战。你可以先读本关讲义。</p></div><div class="actions"><a class="secondary" href="'+html(i)+'" target="_blank">阅读讲义 '+icon('ext',16)+'</a>'+btn('enter:'+current(),'去第 '+pad(current()+1)+' 关','primary')+'</div>')
}
function awards(){
 const n=s.stars.length
 modal('冒险成就','<div class="stats">'+tile('hero')+'<div><b>LV. '+pad(1+Math.floor(xp()/400))+'</b><h3>'+(n===total?'全境征服者':n<4?'空岛新手':medals[Math.floor(n/4)-1])+'</h3></div><div>'+xp()+' XP<br>'+n+' / '+total+' 关</div></div><div class="track"><i style="width:'+100*n/total+'%"></i></div><p>收集星星 '+s.stars.reduce((a,b)=>a+b,0)+' / '+(3*total)+'　·　首次通关获得经验，再次挑战可提升星级。</p>'+
 '<div class="medals">'+medals.map((m,j)=>'<div class="'+(n>=4*j+4?'earned':'')+'">'+mob(j*4+3)+'<b>'+m+'</b><small>'+(n>=4*j+4?'已获得':'通关第 '+(j+1)+' 章')+'</small></div>').join('')+'</div>'+
 (n===total?btn('certificate','查看通关证书','primary full'):'')+
 '<h3>错题回访 <small>'+s.errors.length+' 关</small></h3><p>'+(s.errors.length?'重新挑战并拿到三星，就能移出此列表。':'还没有需要复习的关卡。')+'</p><div class="revisit">'+s.errors.map(i=>btn('enter:'+i,pad(i+1)+' '+course[i].title,'secondary')).join('')+'</div>')
}
function settings(){
 modal('设置与存档','<div class="prefs"><h3>游戏音效</h3>'+btn('sound',(s.sound?'已开启':'已关闭')+icon(s.sound?'sound':'silent'),'secondary')+'</div><h3>学习进度 · '+s.stars.length+' / '+total+'</h3><p>'+(memory?'当前窗口无法保存进度，离开前请导出。':'进度保存在当前浏览器。更换浏览器、移动文件或清除缓存前，请先导出存档。')+'</p><div class="actions">'+btn('export','导出存档','secondary')+btn('import','导入存档','secondary')+'</div><h3>玩法</h3><p>读懂知识点，完成练习，再回答问题击败怪物。每场战斗有三颗心，耗尽可以重试。全关无失误得三星，失误一次得两星，其余得一星。每章首领奖励 200 XP。</p><h3>关于课程</h3><p>'+(isRust?'参考 <a href="https://doc.rust-lang.org/book/" target="_blank">The Rust Book</a>、<a href="https://github.com/rust-lang/rustlings" target="_blank">Rustlings</a>、<a href="https://course.rs/" target="_blank">Rust 语言圣经</a> 与 <a href="https://google.github.io/comprehensive-rust/" target="_blank">Comprehensive Rust</a>。练习离线展示构建时用 rustc 验证的结果。</p><div class="links"><a href="minigrep.rs" download>实战源码</a><a href="../assets/Fusion-OFL.txt">Fusion Pixel</a><a href="../assets/Press-OFL.txt">Press Start 2P</a></div>':'依据 <a target="_blank" href="https://github.com/Solana-ZH/solana-bootcamp-2026-cn">Solana 2026 中文训练营</a> 的 16 节课编排。全程为离线模拟，不连接钱包，不执行链上操作。</p><div class="links"><a target="_blank" href="assets/COURSE-LICENSE.txt">MIT 许可</a><a target="_blank" href="assets/Fusion-OFL.txt">Fusion Pixel</a><a target="_blank" href="assets/Press-OFL.txt">Press Start 2P</a></div>')+btn('reset','清除本地进度','danger'))
}
function certificate(){
 modal('全境通关','<div class="cert">'+tile('cup')+'<div>'+nameOfCourse.toUpperCase()+' QUEST</div><h2>'+medals.at(-1)+'</h2><p>已完成 '+total+' 关学习与 '+chapters.length+' 场首领挑战。</p><strong>'+xp()+' XP　·　'+s.stars.reduce((a,b)=>a+b,0)+' / '+(3*total)+' ★</strong><small>个人学习记录 · 非官方认证</small></div><div class="actions">'+btn('print','打印或保存 PDF','primary')+btn('home','回到地图','secondary')+'</div>','diploma')
}
function start(i){
 if(!course[i])return home()
 if(i>s.stars.length){home();locked(i);return}
 mode='stage';world=Math.floor(i/4);selected=i
 reviewing=i<s.stars.length
 run=!reviewing&&s.run?.i===i?s.run:{i,step:0,q:0,hp:3,miss:0,labDone:false}
 newTurn()
 if(run.step===2&&run.answer){
  let q=course[i].quiz[run.q]
  fightOptions=shuffle(q.slice(1,4))
  chosen=fightOptions.indexOf(q[run.answer])
 }else if(run.hp<1){run.hp=3;run.q=0}
 persist();renderStage()
}
function persist(){if(!reviewing)s.run=run;save()}
function newTurn(){pick=[];chosen=-1;labOptions=[];fightOptions=[]}
function jump(i){const h='#level/'+pad(i+1);if(location.hash!==h)location.hash=h;else start(i)}
function home(){
 if(location.hash){history.replaceState(null,'',location.pathname+location.search)}
 mapView(current())
}
function route(){
 dialog.close()
 const x=location.hash.match(/^#level\/(\d{1,2})$/)
 if(x)start(Number(x[1])-1);else mapView(current())
}

function renderStage(top=true){
 header()
 const {i,step}=run,d=course[i]
 document.title=pad(i+1)+' '+d.title+' · '+nameOfCourse+' Quest'
 app.innerHTML=`<section class="stage" style="--bg:${bg(world)}"><div class="stageWrap">
 <div class="trail">${btn('home',icon('back',18)+'冒险地图')}<span>/</span>第 ${world+1} 章　${chapters[world]}<i></i><a target="_blank" href="${html(i)}">${icon('book',16)}独立讲义</a></div>
 <div class="stageHead"><div class="kicker">${boss(i)?'BOSS':'LEVEL'} ${pad(i+1)}</div><h1>${d.title}</h1><div class="tabs">${['学习','练习',boss(i)?'首领战':'战斗'].map((t,j)=>btn('step:'+j,'<span>'+(step>j?'✓':j+1)+'</span>'+t,j===step?'active':'',j>step?'disabled':'')).join('')}</div></div>
 <div class="arena frame" id="arena">${step===0?lesson(d):step===1?lab(d):fight(d)}</div>
 <footer>${isRust?'Rust 2024　·　离线推演':'离线模拟　·　无需钱包'}<a target="_blank" rel="noopener" href="${source+d.folder}">${isRust?'The Rust Book':'训练营原课'} ${icon('ext',14)}</a></footer>
 </div></section>`
 if(top)window.scrollTo(0,0)
}
function lesson(d){
 return `<div class="lesson"><div class="notes"><div class="label">本关任务</div><h2>${d.desc}</h2>${d.notes.map(([name,p],j)=>'<h3><small>0'+(j+1)+'</small>'+name+'</h3><p>'+p+'</p>').join('')}</div>
 <aside><div class="creature"><div>${mob(run.i)}</div><div><small>${boss(run.i)?'章节首领':'守关怪物'}</small><h3>${d.monster}</h3></div></div>
 ${isRust?'':'<div class="example"><div class="label">实例推演</div><pre>'+esc(d.code)+'</pre></div>'}
 ${experiment(run.i)}
 ${btn('nextStep','开始练习 '+icon('next'),'primary full')}</aside></div>`
}
function lab(d){
 const [type,prompt,solution,hint,why]=d.lab,done=run.labDone
 if(!labOptions.length)labOptions=type==='number'?[]:shuffle(type==='multi'?solution.flat():type==='order'?solution:solution.slice(1))
 if(type==='order'&&labOptions.join('')===solution.join(''))labOptions.reverse()
 let content=''
 if(type==='fill')content='<pre class="snippet">'+esc(solution[0]).replace('____','<mark>'+esc(done?solution[1]:pick.length?labOptions[pick[0]]:'____')+'</mark>')+'</pre>'
 if(type==='number')content='<form id="math"><input aria-label="填写数字" inputmode="numeric" type="text" autocomplete="off" maxlength="14" placeholder="输入计算结果" value="'+(done?solution:'')+'" '+(done?'readonly':'')+'></form>'
 if(type==='order')content='<div class="slots">'+solution.map((t,j)=>'<div class="'+(j<pick.length||done?'filled':'')+'"><span>'+pad(j+1)+'</span>'+(done?t:pick[j]!=null?labOptions[pick[j]]:'等待选择')+'</div>').join('')+'</div>'
 if(type!=='number'&&!done)content+='<div class="options '+type+'">'+labOptions.map((a,k)=>btn('pick:'+k,'<i>'+(pick.includes(k)?'✓':type==='order'?'+':String.fromCharCode(65+k))+'</i>'+esc(a),pick.includes(k)?'picked':'','aria-pressed="'+pick.includes(k)+'"')).join('')+'</div>'
 if(done&&['multi','fill'].includes(type))content+='<p class="answers">'+(type==='multi'?solution[0].join('　/　'):esc(solution[1]))+'</p>'
 return `<div class="exercise"><div class="label">${({multi:'多选题',number:'数值推演',fill:'代码填空',order:'步骤排序'})[type]}　·　${done?'已完成':'动手练习'}</div><h2>${prompt}</h2>${content}
 <div id="feedback" aria-live="polite">${done?feedback(true,why):''}</div>
 <div class="control">${done?btn('retryLab','重新练习','secondary')+btn('nextStep','进入战斗 '+icon('next'),'primary'):btn('hint',icon('hint',16)+'提示','subtle')+(type==='number'?'':btn('clear','重选','subtle'))+'<i></i>'+btn('submit','检查答案 '+icon('next',17),'primary')}</div></div>`
}
function feedback(good,t){return '<div class="feedback '+(good?'correct':'incorrect')+'"><b>'+(good?'✓ 正确':'再想一想')+'</b>'+t+'</div>'}
function submit(){
 if(run.labDone)return
 const [type,,a,hint]=course[run.i].lab,ans=pick.map(k=>labOptions[k])
 let ok=false,reason=hint,incomplete=false
 if(type==='number'){
 const val=$('#math input').value.trim().replaceAll(',','').normalize('NFKC')
 incomplete=!/^\d+(\.0+)?$/.test(val);ok=Number(val)===Number(a)
 }else if(type==='fill'){incomplete=!pick.length;ok=ans[0]===a[1]}
 else if(type==='multi'){incomplete=!pick.length;ok=ans.length===a[0].length&&ans.every(t=>a[0].includes(t))}
 else {incomplete=ans.length!==a.length;const diff=a.findIndex((t,j)=>t!==ans[j]);ok=diff===-1;if(!ok)reason='检查第 '+(diff+1)+' 步。'+hint}
 if(incomplete){$('#feedback').innerHTML=feedback(false,type==='number'?'请填写整数答案。':'请先完成选择。');return}
 if(!ok){mistake();tone('no');$('#feedback').innerHTML=feedback(false,reason);return}
 tone('hit');run.labDone=true;persist();renderStage(false)
}
function mistake(){run.miss++;if(!s.errors.includes(run.i))s.errors.push(run.i);persist()}
function fight(d){
 const {i,hp,q}=run,qs=d.quiz,round=qs[q],right=chosen>=0&&fightOptions[chosen]===round[1],end=q+Number(right)===qs.length
 if(!fightOptions.length)fightOptions=shuffle(round.slice(1,4))
 const left=qs.length-q-Number(right)
 return `<div class="battle"><div class="field">
 <div class="fighter"><b>冒险者</b><div>${[1,2,3].map(n=>tile('heart',n>hp?'dim':'')).join('')}</div></div>
 <div class="rival"><b>${d.monster}</b><div class="hp">${qs.map((t,k)=>'<i class="'+(k<left?'red':'')+'"></i>').join('')}</div></div>
 ${tile('hero','actor '+(chosen>=0&&!right?'shake':''))}<div class="vs">VS</div>${mob(i,'actor '+(right?'shake':'')+(end?' down':''))}</div>
 <div class="duel"><div class="label">${boss(i)?'首领战':'关卡战斗'}　·　第 ${q+1} / ${qs.length} 回合</div>
 <h2>${round[0]}</h2>${q===1&&d.testCode?'<pre class="rust-test">'+esc(d.testCode)+'</pre>':''}
 <div class="options">${fightOptions.map((str,k)=>btn('answer:'+k,'<i>'+String.fromCharCode(65+k)+'</i>'+str,(chosen===k?(right?'good':'bad'):'')+(chosen>=0&&str===round[1]?' good':''),chosen>=0?'disabled':'')).join('')}</div>
 <div aria-live="polite">${chosen<0?'':feedback(right,round[4])}</div>
 <div class="control">${btn('notes',icon('book',16)+'回顾知识','subtle')}<i></i>
 ${chosen<0?'<small>答对攻击，答错失去一颗心</small>':btn('round',!hp?'重新战斗':right?(end?'领取奖励':'下一回合'):'再试一次','primary')}</div>
 </div></div>`
}
function rerenderArena(){
 $('#arena').innerHTML=run.step===1?lab(course[run.i]):fight(course[run.i])
}
function victory(){
 const {i,miss}=run,d=course[i],starsWon=Math.max(1,3-miss),first=!s.stars[i]
 s.stars[i]=Math.max(s.stars[i]||0,starsWon)
 if(starsWon===3)s.errors=s.errors.filter(k=>k!==i)
 if(!reviewing)s.run=null
 save();tone('win');mode='won';header()
 $('#arena').innerHTML=`<div class="clear"><div class="victory">${stars(starsWon)}</div>
 <h2>${i===total-1?'全境通关！':boss(i)?'首领已击败！':'关卡通过！'}</h2>
 <p>${d.monster} 已被击败　·　<b>${first?'+'+reward(i)+' XP':'最佳 '+s.stars[i]+' 星'}</b></p>
 ${boss(i)?'<p class="badge">获得称号　'+medals[world]+'</p>':''}
 <div class="project"><div class="label">课后实战 · 选做</div><p>${d.project}</p>${isRust&&i===total-1?'<a href="minigrep.rs" download>下载 minigrep.rs ↓</a>　':''}<a target="_blank" href="${source+d.folder}">${isRust?'阅读对应章节':'查看原项目'} ${icon('ext',14)}</a></div>
 <div class="actions">${btn('home','冒险地图','secondary')}${btn('enter:'+i,'再战一次','secondary')}${i===total-1?btn('certificate','通关证书','primary'):btn('enter:'+(i+1),(boss(i)?'下一章':'下一关')+icon('next',17),'primary')}</div></div>`
 $('.tabs').replaceChildren();window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
window.addEventListener('resize',()=>centerNode(false))
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='math')submit()})
dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)dialog.close()}})
$('#upload').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value=''
 try{
 if(file.size>50000)throw Error()
 const x=JSON.parse(await file.text())
 if(!valid(x))throw Error()
 backup=x;modal('载入存档','<p>载入已通关 '+x.stars.length+' 关的存档？此操作会替换现有进度。</p><div class="actions">'+btn('settings','取消','secondary')+btn('restore','确认载入','primary')+'</div>')
 }catch{modal('无法读取存档','<p>请选择由本游戏导出的 JSON 文件。当前进度没有变化。</p>'+btn('settings','返回设置','secondary'))}
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el||el.disabled)return
 const [a,v]=el.dataset.action.split(':'),n=Number(v)
 if(!['answer','submit','sound','round','pick'].includes(a))tone()
 switch(a){
 case 'home':dialog.close();return home()
 case 'list':return manual()
 case 'awards':return awards()
 case 'sound':s.sound=!s.sound;save();tone();header();if(dialog.open)settings();return
 case 'settings':return settings()
 case 'certificate':return certificate()
 case 'print':window.print();return
 case 'close':return dialog.close()
 case 'export':{
 const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));l.download=nameOfCourse+'-Quest-'+s.stars.length+'.json';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),3000);return}
 case 'import':return $('#upload').click()
 case 'reset':return modal('清除学习进度？','<p>星级、成就和未完成的挑战将被清除。可以先返回设置导出存档。</p><div class="actions">'+btn('settings','返回','secondary')+btn('wipe','确认清除','primary')+'</div>')
 case 'wipe':case 'restore':s=a==='wipe'?fresh():backup;dialog.close();save();return home()
 case 'node':if(selected===n&&n<=s.stars.length)jump(n);else if(selected===n)locked(n);else moveTo(n);return
 case 'prevNode':return moveTo(selected-1)
 case 'nextNode':return moveTo(selected+1)
 case 'world':case 'prevWorld':case 'nextWorld':{
 const w=a==='world'?n:world+(a==='prevWorld'?-1:1)
 return mapView(Math.floor(current()/4)===w?current():w*4)}
 case 'locked':return locked(n)
 case 'enter':if(n>s.stars.length)return locked(n);dialog.close();jump(n);return
 case 'step':case 'nextStep':
 if(a==='step'&&n===run.step)return
 if(run.step===2&&chosen!==-1)return toast('请先完成本回合，或使用下方的回顾知识。')
 run.step=a==='step'?n:run.step+1;newTurn();persist();return renderStage()
 case 'hint':$('#feedback').innerHTML='<div class="feedback">'+course[run.i].lab[3]+'</div>';return
 case 'clear':pick=[];return rerenderArena()
 case 'retryLab':run.labDone=false;newTurn();persist();return rerenderArena()
 case 'pick':
 tone();if(course[run.i].lab[0]==='fill')pick=[n];else if(pick.includes(n))pick=pick.filter(t=>t!==n);else pick.push(n)
 return rerenderArena()
 case 'submit':return submit()
 case 'notes':return modal('回顾知识',course[run.i].notes.map(([h,t])=>'<h3>'+h+'</h3><p>'+t+'</p>').join('')+'<pre>'+esc(course[run.i].code)+'</pre>'+btn('close','返回战斗','primary full'))
 case 'answer':{
 if(chosen>=0)return
 chosen=n;run.answer=course[run.i].quiz[run.q].indexOf(fightOptions[n]);persist()
 if(fightOptions[n]===course[run.i].quiz[run.q][1])tone('hit')
 else{tone('no');run.hp--;mistake()}
 rerenderArena()
 const ctl=$('.duel .control')
 if(ctl.getBoundingClientRect().bottom>window.innerHeight)ctl.scrollIntoView({block:'end'})
 return}
 case 'round':
 if(chosen<0)return
 if(run.hp===0){run.hp=3;run.q=0;tone('start')}
 else if(fightOptions[chosen]===course[run.i].quiz[run.q][1]){
 if(run.q+1===course[run.i].quiz.length)return victory()
 run.q++;tone()}
 delete run.answer;newTurn();persist();renderStage();return
 }
})
document.addEventListener('keydown',e=>{
 if(dialog.open||mode!=='map'||e.ctrlKey||e.metaKey||e.altKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();moveTo(selected+(e.key==='ArrowLeft'?-1:1))}
})

route()
if(memory)toast('存档受限，离开前请在设置中导出学习进度。')

