const $=id=>document.getElementById(id),rnd=n=>n.toFixed(1)
let tab=0,v,model,travel=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,muted=true,story=-1,previous=-1,pending=null,turn=false
const scenarios=[['MOBILITY　/　01','这趟路，省时间还是省电费？','沿黄海出发，穿过平原到泉城。比较三处补能站，让沿途故事给导航让路。'],['ROBOTICS　/　02','多买两台，真的送得更快吗？','用同一批订单测试加车与缩短占梯时间。高峰时段，电梯也会排队。'],['MEMORY　/　03','客户改口了，哪些结论要重算？','从洽谈笔记提取条件，保留原话。逐条确认后再送入仿真。']]
const fields=[[['出发电量','%',30,100,75],['百公里能耗','kWh',12,32,20],['终点预留','%',5,30,15],['每小时愿付时间成本','元',0,150,40],['A 站等待','分钟',0,50,22],['计划用餐时长','分钟',0,60,0]],[['一小时订单','单',10,160,72],['在岗机器人','台',1,20,8],['单次独占电梯','秒',20,120,60],['交付时限','分钟',6,40,15],['前 15 分钟订单占比','%',25,90,50]]]
const stories=[['海岸','潮水涨落会把同一段海岸变成两幅景色。停车休息时，可以找找礁石上深浅不同的水痕。'],['风筝','风筝的骨架决定轮廓，提线的位置影响它迎风的角度。下次看风筝，不妨先找一找那根线。'],['陶艺','拉坯时，手指的压力会在器壁上留下细密的旋纹。泥土把手的动作保留了下来。'],['泉城','雨水沿岩石裂隙进入地下，再从低处涌出。听泉水的声音，也是认识一座城的方式。']]
const set=(key,val)=>$(key).textContent=val
const path='M-10 306 Q120 212 220 258 T406 227 Q508 149 610 221 T890 166'
function landscape(){
let hills='',town=''
for(let i=0;i<22;i++){let x=i*42,y=140+Math.sin(i*1.8)*40;hills+='<path fill="'+(i%2?'#adccbd':'#93bba8')+'" d="M'+(x-125)+' 245 Q'+x+' '+(y-85)+' '+(x+100)+' 245Z"/>'}
for(let i=0;i<24;i++){let x=i*38,y=320+Math.cos(i)*30;town+='<g transform="translate('+x+' '+y+') scale('+(1+i%4*.26)+')"><rect width="4" height="21" fill="#664f37"/><path d="M-8 10L2 -17 12 10Z" fill="#245a48"/></g>'}
return '<rect width="880" height="405" fill="#daebed"/><circle cx="688" cy="80" r="45" fill="#ffb762"/><g fill="white"><path d="M20 73q20 -38 45 -17q37 -56 74 6l55 11Z"/><path d="M392 48q20 -30 45 -16q30 -40 46 6l44 10Z"/><animateTransform attributeName="transform" type="translate" values="0 0;65 0;0 0" dur="38s" repeatCount="indefinite"/></g>'+hills+'<path fill="#c9ddab" d="M0 190Q120 120 380 205T880 147V405H0Z"/><path fill="#abc88e" d="M0 250Q300 153 580 260T880 181V405H0Z"/><path fill="#80bbbe" d="M0 192Q130 210 90 405H0Z"/><path d="'+path+'" stroke="#fff9df" stroke-width="39" fill="none"/><path id=road d="'+path+'" stroke="#49595a" stroke-width="30" fill="none"/><path d="'+path+'" stroke="white" stroke-width="2" stroke-dasharray="13 12" fill="none"/>'+town+'<g id=markers></g><g id=car><rect x="-24" y="-12" width="48" height="24" rx="9" fill="#fa5824" stroke="#fff" stroke-width="2"/><rect x="-13" y="-9" width="25" height="18" rx="5" fill="#133d48"/><path stroke="#ffda82" stroke-width="4" d="M21 -8v5m0 6v5"/></g>'
}
function hotel(){
let s='<rect width="880" height="405" fill="#e5eae2"/>'
for(let i=0;i<4;i++){let y=48+i*83;s+='<rect x="55" y="'+y+'" width="765" height="69" fill="#fbf9ed"/><text x="70" y="'+(y+42)+'" font-size="19" fill="#668676">0'+(4-i)+' F</text>'
for(let j=0;j<9;j++){let x=135+75*j;if(j===4)continue;s+='<path fill="#b3c9bf" d="M'+x+' '+(y+9)+'h34v49h-34z"/><circle cx="'+(x+27)+'" cy="'+(y+33)+'" r=2 fill="#153a32"/>'}
s+='<path d="M55 '+(y+60)+'h765" stroke="#627771" stroke-width="4"/>'}
return s+'<rect x="412" y="28" width="78" height="350" fill="#204841"/><g id=lift><rect width="64" height="62" fill="#ffc06d"/><path stroke="#916b3f" d="M32 0V62"/></g><g id=bots></g>'
}
function go(i,args){
if('speechSynthesis'in window)speechSynthesis.cancel();tab=i;travel=0;previous=-1;turn=false;muted=true;pending=null;location.hash=['trip','fleet','memory'][i];document.querySelectorAll('nav button').forEach((b,j)=>b.className=i===j?'on':'');['classify','title','intro'].forEach((id,j)=>set(id,scenarios[i][j]))
if(i===2){v=current();return memory()}
v=args||fields[i].map(a=>a[4])
$('scene').innerHTML='<svg viewBox="0 0 880 405">'+(i?hotel():landscape())+'</svg><figcaption><span id=live></span><button id=pause onclick="toggle()">'+(paused?'继续':'暂停')+'</button></figcaption>'
$('panel').innerHTML='<div class=row><h2>场景设定</h2><small>示例数据</small></div>'+fields[i].map(([n,u,min,max],j)=>'<label><output></output>'+n+'<input type=range min='+min+' max='+max+' value='+v[j]+' oninput="v['+j+']=+this.value;render()"></label>').join('')+'<button onclick="go(tab)">恢复默认</button> <button class=primary onclick="go(tab,tab?[100,12,90,15,70]:[75,30,15,40,22,0])">'+(i?'会议散场':'冬季高耗')+'</button>'
render();frame()
}
function metrics(items){$('metrics').innerHTML=items.map(([n,x])=>'<div><small>'+n+'</small><b>'+x+'</b></div>').join('')}
function table(h,rows){return '<table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map(a=>'<tr>'+a.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>'}
function render(){
document.querySelectorAll('output').forEach((o,i)=>o.textContent=v[i]+' '+fields[tab][i][1])
if(tab){
let a=fleet(v),b=fleet(v,2),w=v.slice();w[2]=Math.max(1,Math.round(v[2]*.7));let c=fleet(w),flat=fleet([...v.slice(0,4),25])
model={v,a,b,c,flat};metrics([['准时率',rnd(a.pass)+'%'],['P95 送达',rnd(a.p95)+' 分'],['平均等梯',rnd(a.wait)+' 分']])
$('bots').innerHTML=Array.from({length:v[1]},(_,i)=>'<g><rect width="23" height="25" rx="6" fill="#ef5b2b"/><rect x="3" y="4" width="17" height="7" rx="3" fill="#182c34"/><circle cx="8" cy="26" r="3"/><circle cx="17" cy="26" r="3"/></g>').join('')
$('body').innerHTML='<article><h2>'+(a.p95<=v[3]?'当前配置已达到 95% 时限目标':c.p95<b.p95?'先试点缩短占梯，再决定是否增配':b.p95<c.p95?'增加设备的尾部改善更大':'增配与缩短占梯均需复测')+'</h2>'+table(['备选方案','准时率','P95 送达','平均等梯'],[a,b,c,flat].map((x,j)=>[['现状','增加 2 台','占梯降至 '+w[2]+' 秒','预约错峰至 25%'][j],rnd(x.pass)+'%',rnd(x.p95)+' 分',rnd(x.wait)+' 分']))+'<p>预约错峰将前 15 分钟订单占比调整到 25%，假设客户同意调整下单时间，未计预约前的等待。把订单按送达耗时排序，P95 表示约 95% 的订单在该时间内完成。先在现场记录真实派单、进梯、出梯与交付时间，验证缩短占梯的可行性。</p><details><summary>仿真假设</summary>订单在前 15 分钟和后 45 分钟分别均匀到达，分给最早空闲的机器人。取件 1 分钟，共用一个先到先服务的电梯资源，另计 4 分钟行驶及交接。按整单合并占梯，不模拟楼层行程及客流。动画仅示意。</details></article>';return}
let {best,need,stops}=model=route(v)
metrics([['当前建议',need?best?best.name+' 站':'需改线':'直达'],['最低补能',rnd(need)+' 度'],['预估电费',need?best?'¥ '+rnd(best.cost):'—':'¥ 0']])
let r=$('road');$('markers').innerHTML=stops.map((s,i)=>{let p=r.getPointAtLength(r.getTotalLength()*s.km/320),y=i===2?68:103;return '<g transform="translate('+p.x+' '+p.y+')"><path stroke="#24463d" d="M0 -16V-'+y+'"/><rect x="-44" y="-'+(y+30)+'" width="88" height="39" rx="6" fill="'+(best===s?'#ffdc83':'#fff')+'"/><text font-size="17" text-anchor="middle" y="-'+(y+5)+'">'+s.name+' ¥'+s.price+'</text></g>'}).join('')
$('body').innerHTML='<article class=row><div><h2 id=story></h2><span id=copy></span></div><div><button onclick="skip()">下一站</button> <button id=voice onclick="voice()">'+(muted?'启用讲解':'关闭讲解')+'</button> <button onclick="interrupt()">模拟转向</button></div></article><article><h2>为什么选这一站？</h2>'+table(['站点','每度电','等待','停留','重叠','电费','判断'],stops.map(s=>[s.name+' · '+s.km+' km','¥'+s.price,s.wait+' 分',need?rnd(s.time)+' 分':'—',need?rnd(s.overlap)+' 分':'—',need?'¥'+rnd(s.cost):'—',!need?'无需停靠':s===best?'<mark>首选</mark>':s.reason]))+'<p>可行站按电费 + （停留时间 − 用餐重叠）折算小时 × 时间成本排序。只把充电计入用餐重叠，排队不计。假设三个站都有餐饮。无法满足电量约束时不推荐。</p><details><summary>试算条件</summary>320 公里概念路线，电池 75 kWh，充电功率分别为 90、150、100 kW，到站至少保留 5%，满充不超过容量。未计绕行与实际充电曲线。地点故事为预设文案，未接入真实地图或车机。</details></article>';frame()
}
function toggle(){paused=!paused;set('pause',paused?'继续':'暂停')}
function say(){if(!('speechSynthesis'in window)||muted||turn)return;speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(stories[story][1]);u.lang='zh-CN';speechSynthesis.speak(u)}
function voice(){if(!('speechSynthesis'in window))return set('voice','设备不支持');muted=!muted;set('voice',muted?'启用讲解':'关闭讲解');if(muted)speechSynthesis.cancel();else say()}
function skip(){travel=((story+1)%4)*.25+.02;frame()}
function interrupt(){turn=true;if('speechSynthesis'in window)speechSynthesis.cancel();frame();setTimeout(()=>{if(tab===0){turn=false;frame();say()}},3500)}
function frame(){
if(tab===2)return
if(tab===1){$('lift').setAttribute('transform','translate(419 '+(175+124*Math.cos(travel*8*Math.PI))+')');Array.from($('bots').children).forEach((b,i)=>b.setAttribute('transform','translate('+(i%2?527:121)+ ' '+(82+83*(i%4))+') translate('+(i%2?1:-1)*(i%2?1:-1)*(120+106*Math.sin(travel*6.28+i*1.7))+' 0)'));set('live','共享电梯 · '+v[1]+' 台设备　/　动线示意');return}
let r=$('road'),l=r.getTotalLength()*travel,p=r.getPointAtLength(l),q=r.getPointAtLength(l+1);$('car').setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+Math.atan2(q.y-p.y,q.x-p.x)*57.3+')');story=Math.floor(travel*4)%4;set('live','路线回放　'+Math.floor(travel*320)+' / 320 km　·　'+stories[story][0]);set('story',turn?'导航优先 · 前方转向，讲解暂缓':'沿途听见　/　'+stories[story][0]);set('copy',turn?'提示结束后重新播放本段。':stories[story][1]);if(previous!==story){previous=story;say()}}
function tick(now){if(!paused&&tab!==2&&now-last>40){travel=(travel+Math.min(now-last,80)/36000)%1;last=now;frame()}requestAnimationFrame(tick)}
let historyList=[]
try{historyList=JSON.parse(localStorage.getItem('relay3')||'[]')}catch{}
const current=()=>historyList.at(-1)?.v||[72,8,60,15,50]
function memory(){
$('scene').innerHTML='<article><small>01　/　客户会议笔记</small><textarea rows=4 maxlength=500 id=raw>午间预计 100 单，保持 8 台，要求 12 分钟送达。</textarea><button class=primary onclick="parseMemo()">提取变更</button> <button onclick="setExample()">试试矛盾记录</button><div id=result></div></article>'
$('panel').innerHTML='<h2>已确认条件</h2><div id=values></div><h2>版本记录</h2><div id=list></div><button onclick="go(1,current().slice())">带入配送仿真 →</button>'
$('body').innerHTML='<article>仅识别“数字 + 单 / 台 / 分钟”的肯定式输入，不解析否定、时间段和中文数字。请核对原文后确认。记录保存在当前浏览器，最多保留 8 条。只用虚拟资料。<button onclick="clearMemo()">清空本机记录</button></article>'
$('raw').oninput=()=>{pending=null;set('result','内容已变化，请重新提取。')};displayMemo();parseMemo()}
function clearMemo(){historyList=[];persistMemo();memory()}
function setExample(){$('raw').value='销售估计 90 单，客户确认 120 单，现有 8 台。';parseMemo()}
function displayMemo(){v=current();model={historyList};let a=current();$('values').innerHTML=fields[1].map(([n,u],i)=>'<div class="lane row">'+n+'<b>'+a[i]+' '+u+'</b></div>').join('');$('list').replaceChildren();historyList.slice().reverse().forEach(r=>{let e=document.createElement('p');e.textContent=r.date+' · '+r.text;$('list').append(e)});if(!historyList.length)set('list','当前使用初始案例。');metrics([['当前版本','V'+historyList.length],['准时率',rnd(fleet(a).pass)+'%'],['P95',rnd(fleet(a).p95)+' 分']])}
function parseMemo(){let text=$('raw').value,changes=extract(text),next=current().slice(),bad=!changes.length||/不|取消|至|到|或|约为零|\d[.-]\d/.test(text),rows=changes.map(({key,u,values})=>{let i=[0,1,3][['单','台','分钟'].indexOf(u)],x=values[0],f=fields[1][i],err=values.length!==1||x<f[2]||x>f[3];if(err)bad=true;next[i]=x;return [key,current()[i]+u,values.join(' / ')+u,err?'请澄清':x===current()[i]?'沿用':'待确认']});pending=bad?null:{text,v:next,date:new Date().toLocaleString()};$('result').innerHTML=table(['字段','原值','新值','状态'],rows)+(bad?'<p>请检查冲突、数值范围和表达。旧版本保持不变。</p>':'<p>预计准时率从 '+rnd(fleet(current()).pass)+'% 变为 '+rnd(fleet(next).pass)+'%。未提到的字段沿用已确认值。</p><button onclick="approve()">确认并保存</button> <button onclick="pending=null;set(\'result\',\'已保留原方案\')">拒绝覆盖</button>')}
function persistMemo(){try{localStorage.setItem('relay3',JSON.stringify(historyList))}catch{set('result','仅当前页面可用')}}
function approve(){if(!pending)return;historyList.push(pending);historyList=historyList.slice(-8);pending=null;set('result','已确认，可带入仿真。');persistMemo();displayMemo()}
function exportData(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({scene:scenarios[tab][1],parameters:v.map((x,i)=>fields[tab===2?1:tab][i][0]+x),model},null,2)]));a.download='relay.json';a.click()}
go(Math.max(0,['#trip','#fleet','#memory'].indexOf(location.hash)));requestAnimationFrame(tick)
