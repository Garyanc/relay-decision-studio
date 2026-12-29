const $=s=>document.getElementById(s),r=x=>x.toFixed(1),cash=x=>'¥'+Math.round(x).toLocaleString('zh-CN')
let mode,v,report,closed,hr=0,log=[]
const fields=[
[['出发电量','%',45,90,75],['能耗','度 / 百公里',18,32,20],['时间价值','元 / 小时',0,150,40],['用餐计划','分钟',0,55,15],['A 站排队','分钟',0,55,22],['额外等待预留','分钟',0,30,8],['换站最低收益','元',0,20,5],['最晚可停留','分钟',10,90,45]],
[['峰值订单','单',10,160,72],['在岗设备','台',2,20,8],['占梯时间','秒',20,120,60],['交付时限','分',6,40,15],['首刻钟单量占比','%',25,90,50],['每台购置','元',5000,50000,18000,500],['单台每月运维及电费','元',0,1200,350,50],['电梯改造及培训','元',0,100000,24000,1000],['每月故障总数','次',0,30,5],['平均修复时间','小时',1,48,4],['每月仓储、网络与保险','元',0,10000,2400,100],['人工综合时薪','元',15,90,42],['每天可替代工时','小时',1,40,18],['工时兑现比例','%',0,100,55],['备用设备','台',0,2,0]]]
function table(head,rows,idx=-1){return '<div class=scroll><table><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rows.map((row,i)=>'<tr class="'+(i===idx?'focus':'')+'">'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>'}
function banner(title,p,stats){return '<article class=dark><h2>'+title+'</h2><p>'+p+'</p><div class=stats>'+stats.map(([k,x])=>'<div><small>'+k+'</small><b>'+x+'</b></div>').join('')+'</div></article>'}
function go(){
 mode=location.hash==='#people'?2:location.hash==='#cost'?1:0
 document.querySelectorAll('header button').forEach((b,i)=>b.className=i===mode?'active':'')
 $('title').textContent=['换站，真的划算吗？','三年后，这批设备值不值？','一件事，找到正确的接手人。'][mode]
 $('desc').textContent=['原计划在 C 站补能。把时间、费用、排队波动和换站打扰一起算进去。','从客户的预算、准时率和故障恢复三个角度评审采购方案。','林下工作室 · 员工服务沙盘。仅用示例资料，所有工单都留在本页。'][mode]
 $('hrnav').innerHTML=''
 if(mode===2)return people(0)
 closed='无';v=fields[mode].map(a=>a[4]);form()
}
function field(i){let [n,u,min,max,,step]=fields[mode][i];return '<label>'+n+'<output id=o'+i+'></output><input type=range min='+min+' max='+max+' step='+(step||1)+' value='+v[i]+' oninput="v['+i+']=+this.value;calc()"></label>'}
function form(){
 $('form').innerHTML='<div class=row><b>输入假设</b><button onclick="go()">重置</button></div>'+fields[mode].map((_,i)=>(mode===1&&i===5?'<details open><summary>成本与可靠性</summary>':'')+field(i)).join('')+(mode?'</details><button onclick="loadMemo()">载入客户确认条件</button><div id=hint></div>':'<label>临时停运<select onchange="closed=this.value;calc()"><option>无</option><option>A</option><option>B</option><option>C</option></select></label><button onclick="shock()">模拟 C 站停运</button>')
 if(!mode)$('form').querySelector('select').value=closed
 calc()
}
function shock(){closed='C';form()}
function loadMemo(){let a;try{a=JSON.parse(localStorage.getItem('relay3')).at(-1).v}catch{}
 if(!a||a[1]<2){$('hint').textContent='请先在需求记忆确认至少两台设备的方案。';return}v.splice(0,5,...a);form();$('hint').textContent='已按最后确认记录更新前五项。'}
function calc(){v.forEach((n,i)=>$('o'+i).textContent=n+' '+fields[mode][i][1]);mode?cost():drive()}
function drive(){
 let a=tripPlan(v,closed),p=a.pick;report={v,closed,a}
 let msg=p?a.stay?'收益不足，保留原站':p.name==='C'?'维持 C 站':'建议改到 '+p.name+' 站':'单次补能无法满足全部条件'
 let why=a.stay?'候选只节省折合 '+r(a.saved)+' 元，低于换站门槛。':!p?'先调整可停留时长或拆分补能，再出发。':a.saved===null?'原站已不可选，换站门槛自动失效。':'原方案仍可行，比较净时间与电费后选择。'
 $('out').innerHTML=banner(msg,why,[['需补能量',r(a.need)+' 度'],['停留上界',p?r(p.late)+' 分':'—'],['时间余量',p?r(p.slack)+' 分':'—']])+'<article><h2>每个候选为什么通过或退出</h2>'+table(['站点','到站电量','停留上界','折合成本','判定'],a.options.map(x=>[x.name+' · '+x.km+' km',r(x.reserve)+'%',r(x.late)+' 分',x.can?'¥'+r(x.score):'—',x.name===closed?'停运':!x.can?x.reason:x.slack<0?'时间不足':x===p?'选中':x===a.backup?'备选':'通过']),a.options.indexOf(p))+'<p>备选为出发前的第二选择。行驶途中需根据当前位置重新规划。</p><h2>停留时间怎么花</h2>'+a.options.filter(x=>x.can).map(x=>'<b>'+x.name+'</b>　排队 '+x.wait+' 分 · 充电 '+r(x.time-x.wait)+' 分 · 额外用餐 '+r(v[3]-x.overlap)+' 分 · 预留 '+v[5]+' 分<div class=bar>'+[x.wait,x.time-x.wait,v[3]-x.overlap,v[5]].map((n,i)=>'<i style="width:'+n/Math.max(...a.options.map(z=>z.late))*100+'%;background:'+['#de723b','#1a7467','#dcb658','#babfbc'][i]+'"></i>').join('')+'</div>').join('')+'<details><summary>规则与边界</summary>320 公里，75 度电，终点留 15%，到站留 5%。按电费加净停留时间成本排序，用餐重叠只扣一次。预留是用户设定的额外等待，不代表统计概率。已超出约束的站点不参加排序。只用于静态演示。</details></article><a class=link href="lab.html#trip">独立体验沿途讲解与导航抢占 ↗</a>'
}
function cost(){
 let a=business(v),b=business(v.map((x,i)=>i===14?1:x)),c=business(v.map((x,i)=>i===2?Math.round(x*.7):x)),pass=a.normal.pass>=95&&a.down.pass>=95
 report={v,a,b,c}
 let parts=[a.investment,36*v[6]*(v[1]+v[14]),36*v[10],36*v[8]*v[9]*v[11]]
 $('out').innerHTML=banner(a.net<=0?'先验证工时兑现，暂缓采购':!pass?'账面有结余，先做限量试点':'进入现场验收，核准真实节省',a.normal.pass<95?'常态未达 95% 准时率目标。':a.down.pass<95?'一台故障时服务目标失守。':'普通和单台故障情境均达标，仍需核实成本。',[['三年总成本',cash(a.cost)],['三年净节省',cash(a.net)],['回收期',a.months?r(a.months)+' 月':'无法回收']])+'<article><h2>花在哪里 · 三年</h2><div class=bar>'+parts.map((n,i)=>'<i style="width:'+n/a.cost*100+'%;background:'+['#17463e','#559b8b','#efb863','#e56938'][i]+'"></i>').join('')+'</div>'+table(['成本项','金额','采购前要核对'],parts.map((x,i)=>[['设备与场改','运维与电费','仓储及保障','故障人工接管'][i],cash(x),['培训与电梯接口','维保是否含电池','网络与备件库','停机期间谁接单'][i]]))+'<div class=note>仅兑现 '+v[13]+'% 的替代工时，每月节约 '+cash(a.benefit)+'。三年回本至少需兑现 '+r(a.breakEven)+'%'+(a.breakEven>100?'，当前工时假设下不可达':'')+'。</div></article><article><h2>单机故障时，服务能否持续？</h2>'+table(['方案','正常准时','故障准时','三年净节省'],[a,b,c].map((x,i)=>[['当前','备机设为 1 台','占梯缩短 30%'][i],r(x.normal.pass)+'%',r(x.down.pass)+'%',cash(x.net)]))+'<p>月设备可用率估算 '+r(a.availability)+'%。可用率衡量设备时间，不能替代订单准时率。</p><details><summary>测算口径及遗漏项</summary>每月运行 30 天、每天 12 小时。全队故障次数乘修复小时计入人工接管；备机按即时顶替一台估计，接管成本仍按保守值保留。缩短占梯尚未计改造增量成本。现金流不含税费、贴现、残值和融资。三年按 36 个月汇总，未实测前不可据此报价。</details></article><a class=link href="lab.html#fleet">查看独立队列仿真 ↗</a>'
}
const kinds=['考勤纠错','招聘排期','行政报修','员工关怀']
function people(i){
 hr=i;$('hrnav').innerHTML=kinds.map((k,j)=>'<button class="'+(j===i?'active':'')+'" onclick="people('+j+')">'+k+'</button>').join('')+'<a class=link href=policy.html>差旅报销 ↗</a>'
 let data=[
 [['班次','日班 09—18','跨夜 22—06'],['打卡异常','缺下班卡','记录完整','重复记录'],['补充说明','尚未提交','已有主管确认']],
 [['候选人可用时间','周二上午','周二下午','周三上午'],['面试官时间','周二下午','周三上午','周二上午'],['沟通方式','远程','到访']],
 [['故障对象','会议投屏','门禁','公共照明'],['影响','单个工位','多组团队','整层不可用'],['替代条件','有备用设备','无替代']],
 [['希望获得','弹性安排咨询','无障碍支持','匿名建议'],['是否授权联系','仅浏览资源','允许专员跟进']]
 ][i]
 $('form').innerHTML='<h2>'+kinds[i]+'</h2>'+data.map(([k,...list])=>'<label>'+k+'<select onchange="judge()">'+list.map(x=>'<option>'+x+'</option>').join('')+'</select></label>').join('')+'<small>不填写姓名、联系方式、病史或真实员工资料。</small>'
 judge()
}
function judge(){
 let values=Array.from($('form').querySelectorAll('select')),x=values.map(y=>y.value),[a,b,c]=values.map(y=>y.selectedIndex),task=[
 [b===1?'无需工单':c?'交考勤专员复核':'先补交说明',a?'跨午夜记录按班次起始日归属。':'按当日班次核对。','AT-02','考勤专员',b!==1&&!!c],
 [x[0]===x[1]?'时段匹配，等待双方确认':'当前时段冲突，发起重约',x[0]===x[1]?x[0]+(c?' · 预留访客登记':' · 预留会议链接'):'不得占用冲突时段，也不据此评价候选人。','RC-04','招聘协调员',true],
 [b===2||b===1&&c?'优先接管':'常规排查',x[0]+' · '+x[1]+' · '+x[2],'OP-03',a===0?'技术支持':'设施值班员',true],
 [!b||a===2?'不创建实名记录':'可预约一对一沟通',a===2?'匿名渠道与联系授权分开。请从意见箱单独提交。':a===1?'可咨询无障碍设施、会议辅助与服务入口。':'可咨询调整时段、远程协作与适用条件。','CARE-01','员工服务专员',!!b&&a!==2]
 ][hr]
 let [decision,reason,code,owner,allow]=task
 report=hr===3?{decision,code}:{values:x,decision,code,owner}
 $('out').innerHTML=banner(decision,reason,[['依据',code],['接手人',allow?owner:'—'],['状态',allow?'待确认':'仅提示']])+'<article><h2>交接前核对</h2><p>'+['按排班和凭证复核，不自动修改薪酬或考勤。','仅协调时段，不发真实邀请，不进行筛选与排序。','核实影响范围、备用条件和责任人，修复后由提出人验收。','不收集个人原因。未授权时不建单，关怀工单只保留通用预约类型。'][hr]+'</p><button class=action id=make '+(allow?'':'disabled')+'>确认建立演示工单</button></article><article><h2>本页工单</h2><div id=queue></div></article>'
 drawLog()
 $('make').onclick=()=>{let name=hr===3?'服务预约':kinds[hr],key=hr===3?'预约':JSON.stringify(x);if(!log.some(y=>y.key===key&&!y.done))log.push({name,owner,key,done:false});$('make').disabled=true;drawLog()}
}
function drawLog(){$('queue').innerHTML=log.length?table(['编号','服务','负责人','进度'],log.map((y,i)=>[i+1,y.name,y.owner,y.done?'已验收':'<button onclick="log['+i+'].done=true;drawLog()">模拟验收</button>'])):'尚未建单。刷新后队列清空。'}
function save(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({scene:$('title').textContent,inputs:mode===2?undefined:fields[mode].map(([name,u],i)=>[name,v[i],u]),report},null,2)]));a.download='review.json';a.click()}
onhashchange=go;go()
