const studies=[
['导航说完了，<br>故事还要继续吗？','我的选择是先看窗外还有什么。地标已经过去，就停止自动续播。还看得见，也得给下一次指路留出时间。','从小学看汽车之家到后来自己试驾，我一直喜欢对比不同车里的细节。做沿途讲解时，我最初想的是如何让人听完。把一通电话放进路线后，我开始怀疑这个目标。','一座桥，两次打断',
['08″ 讲解开始','15″ 导航抢占','21″ 恢复摘要','22″ 来电','44″ 地标过期'],
['车上开始一段 24 秒的讲解。乘客眼前的桥，是这段内容成立的前提。','讲了七秒，导航需要六秒。此时先让出声音，保留讲到的位置。','完整内容来不及播完，尝试六秒摘要。系统此时还不知道电话会来。','摘要只播了一秒。即使过期播放为零，乘客也可能觉得被反复打扰。','两条策略在这里分开。基线继续补完，候选停止。停车后补听是下一版的想法。'],
['找经常一起出行的驾驶者与乘客，先分别聊，避免一个人替另一个人回答。','请回忆最近一次车里同时有几种声音的时刻。你先听到什么？后来还记得窗外是什么吗？','用静态录屏交叉播放两个版本，半数组先听基线。让驾驶者复述路口，让乘客描述地标，最后才问偏好。','记录每次打断的时间、复述错误、主动关闭和想补听的原因。若两组都无法理解摘要，优先改内容。'],
[['正在经过','桥梁讲解　7 / 24 秒','下一条导航即将播报','暂停讲解','保留进度，导航优先。'],['导航结束','剩余 17 秒正文','可用窗口不足，摘要 6 秒','改播摘要','来电时立即停下，不重复从头播。'],['已驶离','本段已停止','待验证 · 仅停车后显示','加入稍后听','主动关闭后不再弹出提醒。']],
['驾驶者想安静，乘客想听完','驾驶位的静音选择优先。分区音频需要座位识别与硬件支持，首版只验证单通道。','如果用户持续主动补听，再评估是否做行程故事收藏。先看关闭率和复述错误。']],
['加两台机器人，<br>送得会更快吗？','这批订单没有。慢单仍然要等约 26.4 分钟。更多机器人更早抵达电梯，却排起了更长的队。','我想知道机器人离开展台以后，能否真的替前台省事。于是先把自己放在采购的位置。如果今晚又有人催单，我该用什么证据向经理申请预算？','把午间高峰重新跑一遍',
['订单涌入','8 台设备','10 台设备','改占梯时间'],
['一小时 72 单，其中 36 单集中在开头十五分钟。看平均每小时的订单量，会低估短时压力。','基线每次占梯 60 秒，平均等梯约 2 分钟。把订单按总耗时排序，P95 约为 26.4 分钟。','同一批订单，平均等梯约 3.8 分钟，P95 几乎不动。此时没有充分理由直接采购。','占梯时间假设缩短到 42 秒，准时率约 90.3%。距离约定的 95% 仍差 4.7 个百分点。'],
['请前台、值班经理、工程和采购分别带来同一小时的脱敏记录。每个角色先独立解释一次超时。','从最近一次催单往前倒推。哪一刻算接单？机器到门口和客人签收差多久？故障时谁接手？','按订单对齐取件、呼梯、进梯、出梯与签收。先校准设备时钟，漏记的事件单独标识，不用零补齐。','按楼层与高峰分组。若取件前等待占主要部分，暂缓梯控改造，改查备货和派单。'],
[['现场诊断','72 单 / 小时','前 15 分钟占 50%','锁定到达序列','避免不同订单批次造成假改善。'],['扩容对比','8 台 → 10 台','平均等梯 2.0 → 3.8 分','查看慢单','分开看运输和等待，定位约束。'],['试点建议','90.3% / 目标 95%','待核实梯控接口与预算','暂缓扩容','未达门槛时交出差距和验证计划。']],
['采购想要报价，工程还没有接口数据','报价先分设备、梯控改造、存放空间、备件与夜间接管。故障期间的替班工时和设备折旧分列，避免重复计成本。','试点按同一时段复测。达标后再复核投诉、人工接管与单次完成成本，任一恶化都要查原因。']],
['客户说了两个数，<br>哪个能写进合同？','目前两个都不能。先保留旧记录，追问 90 单和 120 单分别指什么，再由有权限的人确认。','我喜欢和不同岗位的人聊同一件事。大家都会说“高峰”，销售想到预计需求，交付想到验收条件。把一句话直接变成数字，可能恰好丢掉最重要的信息。','跟着一条需求走到采购',
['收到消息','识别冲突','补充口径','确认交接'],
['客户写下“高峰每小时 90 单，也可能 120 单”。这句话包含两个数字，没有明确哪个是验收要求。','保留原记录，不让后出现的数字覆盖前一个。把原话给发起人看，减少凭记忆补充。','追问预计量、上限与统计窗口。这里假设客户确认前者为预估，后者为目标，演示下一版字段。','确认后接收人仍应看到来源。当前原型支持本地确认记录，正式审批和合同写入尚未接入。'],
['邀请销售、实施、采购各自复述同一条脱敏需求，先不展示其他人的答案。','上一次数字变更后，你把哪份材料当成最终版？如果今天有人质疑，你会去哪里找依据？','对照口头复述、表格和最终审批记录。让接收人用自己的话解释数字及使用限制，记录需要回问的节点。','区分单位不清、版本过期、授权不足和重复录入。如果大多数退回来自授权不足，优先补权限。'],
[['会议原话','90 单，也可能 120 单','来源 · 示例消息','提取候选值','保留来源，不直接写入报价。'],['需要澄清','两个可用数值','原记录保持不变','询问统计口径','没有回复时停在草稿。'],['交接预览','预估 90 / 目标 120','拟议字段 · 待负责人审核','提交复核','合同上限仍为空，避免误用。']],
['交接要快，合同变更要谨慎','普通备注保留修改记录。影响报价的字段单独确认。建议正式部署时用版本号阻止两位同事同时覆盖。','推广先从交接频繁的团队开始。同步看重复追问与错误覆盖，避免靠跳过确认换取速度。']]]
const get=id=>document.getElementById(id),params=new URLSearchParams(location.search),n=[0,1,2][+params.get('t')]||0,
[topic,title,pic,url,label,b,bt,c,ct,d]=books[n],[headline,answer,origin,scene,steps,lines,questions,frames,decision]=studies[n],
chap=['start','demo','research','design','review','plan'],names=['开篇','演示','调研','原型','复盘','试点']
document.title=topic+' · Relay'
change(n)
get('tabs').innerHTML=books.map(([x],i)=>'<a aria-current="'+(i===n)+'" href="?t='+i+'">'+x+'</a>').join('')
get('toc').innerHTML=names.map((x,i)=>'<a href="#'+chap[i]+'">'+x+'</a>').join('')
get('intro').innerHTML='<small>0'+(n+1)+'　/　'+topic+'　·　个人产品手记</small><h1>'+headline+'</h1><p><b>'+answer+'</b></p><p>'+origin+'</p><a class=action href="#demo">观看分镜 ↓</a><button onclick="launch(0)">操作原型 ↗</button>'
function rows(arr){return arr.map(([h,p])=>'<div class=row><b>'+h+'</b><p>'+p+'</p></div>').join('')}
function part(i,h,body){return '<section id="'+chap[i]+'"><small>0'+i+'　/　'+names[i]+'</small><h2>'+h+'</h2>'+body+'</section>'}
const inputs=[['车内录屏','车型和软件版本、路线、触发点、用户原话、复述内容、操作意图。'],['脱敏事件日志','订单编号、楼层、各段时间戳、失败原因、接管人员、补送耗时。'],['脱敏变更记录','原句、候选值、单位、版本、确认角色、退回原因、接收方理解。']][n]
get('body').innerHTML=part(1,scene,'<p>以下是合成案例的分镜演示。可暂停或点选任意一幕，观察哪一步改变了判断。</p><div class=board><div class=controls id=steps></div><div id=stage></div><p id=words></p><div class=controls><button id=play>播放全过程 ▶</button><button id=next>下一幕 →</button><button onclick="launch(0)">打开'+label+' ↗</button></div></div>')+
part(2,d[1][0],'<p>调研方案 · 待执行</p><p>'+d[1][2]+'</p><div class=split><div><h3>访谈要回答什么？</h3><p>'+d[1][1]+'</p><h3>'+inputs[0]+'</h3><p>拟记录字段包括'+inputs[1]+'</p></div><div>'+rows(questions.map((q,i)=>[['招募对象','开场问题','观察任务','改变判断的条件'][i],q]))+'</div></div>')+
part(3,d[2][0],'<p>'+d[2][1]+d[2][2]+'</p><div class=flow>'+frames.map(([h,a,r,k,note],i)=>'<div><div class=screen><small>0'+(i+1)+'　'+h+'</small><strong>'+a+'</strong><div>'+r+'</div><em>'+k+'</em></div><p>'+note+'</p></div>').join('')+'</div><p>上方是关键状态线框，含拟议交互。下方可查看现有实现。</p><button class=action onclick="launch(0)">'+label+' ↗</button><button onclick="launch(1)">'+bt+' ↗</button>')+
part(4,d[4][0],'<div class=split><div><h3>'+d[3][0]+'</h3><p>'+d[3][1]+'</p><p>'+d[3][2]+'</p></div><div><img src="'+pic+'" alt="'+label+'示意"><p>原型截图 · 示例输入</p></div></div>'+rows([['结果与局限',d[4][1]],['下一轮',d[4][2]],[decision[0],decision[1]]]))+
part(5,d[5][0],'<p>'+d[5][1]+'</p>'+rows([['观察指标',d[5][2]],['继续投入的条件',decision[2]]])+'<button class=action onclick="launch(2)">'+ct+' ↗</button><a href="?t='+((n+1)%3)+'">下一篇 · '+books[(n+1)%3][0]+' →</a>')
const modal=document.querySelector('dialog'),frame=modal.querySelector('iframe')
function launch(j){stopShow();frame.src=[url,b,c][j];modal.showModal()}
modal.onclose=()=>frame.src='about:blank'
modal.querySelector('button').onclick=()=>modal.close()
let k=0,timer
function stopShow(){clearInterval(timer);timer=null;get('play').textContent='播放全过程 ▶'}
function show(i){
k=i
get('steps').innerHTML=steps.map((x,j)=>'<button aria-current="'+(i===j)+'" onclick="stopShow();show('+j+')">'+x+'</button>').join('')
get('words').textContent=lines[i]
const rect=(x,y,w,h,col)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="7" fill="'+col+'"/>',txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-size="23" fill="#faf5e4">'+s+'</text>',gold='#ebac69',blue='#94bdb7',mute='#515c53'
let a=''
if(n===0){
a=txt(14,36,'车内音频　/　'+steps[i])+txt(14,106,'讲解')+txt(14,171,'导航')+txt(14,236,'来电')
;[[8,15,0],[21,22,0],[15,21,1],[22,35,2],[54,59,1]].forEach(([l,r,j])=>a+=rect(100+9*l,83+j*65,9*(r-l),30,[gold,blue,'#d88170'][j]))
a+=rect(496,61,2,194,mute)+txt(470,284,'44″ 驶离')+'<g class="motion">'+rect(100+9*[8,15,21,22,44][i],60,3,194,'white')+'</g>'
}else if(n===1){
a=txt(25,45,['前十五分钟订单集中到达','平均等梯约 2 分钟','平均等梯约 3.8 分钟','占梯时间缩短至 42 秒'][i])+rect(600,74,130,171,mute)+txt(642,169,'电梯')
for(let j=0;j<[12,8,10,8][i];j++)a+='<g class="motion" style="animation-delay:'+j*.046+'s">'+rect(532-43*j,145,36,49,i?blue:gold)+rect(550-43*j,155,10,6,'#222')+'</g>'
a+=txt(24,278,['订单批次示意','8 台　P95 约 26.4 分','10 台　P95 约 26.4 分','准时率 90.3%　/　目标 95%'][i])
}else{
a=txt(30,42,'原始消息')+txt(447,42,'交接单')+rect(25,66,290,189,mute)+txt(48,133,'高峰每小时 90 单')+txt(48,182,'也可能 120 单')+txt(355,160,'→')+'<g class=motion>'+rect(440,66,290,189,'#3d5149')+txt(465,133,['等待提取','两项冲突','预估 90 单','待负责人复核'][i])+txt(465,182,['旧值保留','暂停写入','目标 120 单','合同上限留空'][i])+'</g>'}
get('stage').innerHTML='<svg viewBox="0 0 760 300" role="img" aria-label="'+steps[i]+'">'+a+'</svg>'
}
show(0)
get('next').onclick=()=>{stopShow();show((k+1)%steps.length)}
get('play').onclick=()=>{if(timer)return stopShow();if(k===steps.length-1)show(0);get('play').textContent='暂停 Ⅱ';timer=setInterval(()=>{show(k+1);if(k===steps.length-1)stopShow()},4700)}
let seen=false
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!seen){seen=true;if(!k&&!timer&&!matchMedia('(prefers-reduced-motion: reduce)').matches)get('play').click()}else if(!e.isIntersecting)stopShow()},{threshold:.38}).observe(get('stage'))
onscroll=()=>{let x=chap.filter(id=>get(id).getBoundingClientRect().top<150).pop()||'start';if(innerHeight+scrollY>=document.documentElement.scrollHeight-5)x='plan';document.querySelectorAll('#toc a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+x))}
onscroll()
