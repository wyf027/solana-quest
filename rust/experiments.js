'use strict'
function rustEscape(text){
 const el=document.createElement('span')
 el.textContent=text
 return el.innerHTML
}
function experiment(i){
 const d=course[i]
 const opts=d.choices.map((value,j)=>'<option value="'+j+'">'+rustEscape(value)+'</option>').join('')
 return '<div class="experiment forge" data-rust="'+i+'"><div class="label">代码实验室</div>'+
 '<p>切换高亮处的代码，观察结果</p><select aria-label="替换高亮代码">'+opts+'</select>'+
 '<pre>'+preview(d,0)+'</pre><output aria-live="polite">'+rustEscape(d.outputs[0])+'</output>'+
 '<small>rustc 预先验证　·　→ 表示换行</small></div>'
}
function preview(d,j){
 return 'fn main() {\n    '+rustEscape(d.template.replaceAll('\n','\n    ')).replace('~','<mark>'+rustEscape(d.choices[j])+'</mark>')+'\n}'
}
document.addEventListener('change',e=>{
 const box=e.target.closest('[data-rust]')
 if(!box)return
 const d=course[box.dataset.rust],j=Number(e.target.value)
 box.querySelector('pre').innerHTML=preview(d,j)
 const out=box.querySelector('output')
 out.textContent=d.outputs[j]
 out.classList.toggle('failure',/错误|panic/.test(out.textContent))
})
for(const node of document.querySelectorAll('[data-standalone]'))node.innerHTML=experiment(Number(node.dataset.standalone))
window.addEventListener('beforeprint',()=>document.querySelectorAll('details:not([open])').forEach(d=>{d.dataset.print='true';d.open=true}))
window.addEventListener('afterprint',()=>document.querySelectorAll('[data-print]').forEach(d=>{delete d.dataset.print;d.open=false}))
