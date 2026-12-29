let records=[]
try{records=JSON.parse(localStorage.getItem('relay-reviews-v1')||'[]')}catch{}
const persist=()=>{try{localStorage.setItem('relay-reviews-v1',JSON.stringify(records))}catch{$('note').textContent='本次仅保留在当前页面'}}
function remember(){records.unshift({tab,v:report.v.slice(),date:new Date().toLocaleString(),msg:report.msg});records=records.slice(0,12);persist();showReview()}
function loadCase(i,compare){let a=records[i];if(compare){let now=report.v;setValues(a.v);base=report;setValues(now)}else{openTab(a.tab);setValues(a.v)}}
function setValues(v){document.querySelectorAll('input').forEach((x,i)=>x.value=v[i]);render()}
function showReview(){
let diff=base?report.parameters.flatMap((p,i)=>report.v[i]===base.v[i]?[]:[base.parameters[i]+' → '+report.v[i]+inputs[tab][i][4]]):[]
let lines=tab?['当前推荐只比较固定路线上的两站。','若排队时间变化，先复核能量约束，再重排候选站。']:['高峰需求与平均订单量不能互换。','若不增配，先向客户确认电梯等待是否包含在周转时间里。']
$('changes').textContent=base?(diff.join('　/　')||'与基准输入相同')+'\n原结论　'+base.msg+'\n新结论　'+report.msg:'锁定基准方案后，修改任意参数查看变化。'
$('ask').textContent=lines.join(' ');$('history').replaceChildren()
records.forEach((r,i)=>{if(tab!==r.tab)return;let d=document.createElement('div');d.className='row memo';let text=document.createElement('span');text.textContent=r.date+' · '+r.msg;d.append(text)
for(let [label,fn] of [['载入',()=>loadCase(i,false)],['设为对照',()=>loadCase(i,true)],['删除',()=>{records.splice(i,1);persist();showReview()}]]){let b=document.createElement('button');b.textContent=label;b.onclick=fn;d.append(b)}$('history').append(d)})
$('graph').innerHTML=report.m.map(([name,x,unit],i)=>{let b=base?.m[i][1],max=Math.max(1,Math.abs(+x||0),Math.abs(+b||0));return '<div>'+name+' · '+x+' '+unit+'<div class=bar style="width:'+Math.abs(+x||0)/max*100+'%"></div>'+(base?'<div class="bar old" style="width:'+Math.abs(+b||0)/max*100+'%"></div>基准 '+b:'')+'</div>'}).join('')
}
openTab(location.hash==='#ev'?1:0)
