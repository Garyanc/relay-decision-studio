const $=s=>document.getElementById(s),time=x=>{let m=Math.round(x);return (18+Math.floor(m/60))+':'+String(m%60).padStart(2,'0')},f=x=>x.toFixed(1)
let station='B',choice=0,mode=0,pick=false,current=0,change=()=>{},record
const modes=['8 台 · 原方案','10 台 · 增购','8 台 · 缩短占梯'],names=['途中补能','酒店接单','交接补救','服务复盘']
function go(i){mode=i;current=[0,1,2,3][i];change(current);refresh()}
function resetStory(){station='B';choice=0;pick=false;$('delay').value=0;go(0)}
function table(h,rows,index){return '<div class=scroll><table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.map((row,j)=>'<tr class="'+(j===index?'focus':'')+'">'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>'}
function opts(list,idx,act){return '<div class=opt>'+list.map((x,i)=>'<button class="'+(idx===i?'on':'')+'" onclick="'+act.replace('@',i)+';refresh()">'+x+'</button>').join('')+'</div>'}
function refresh(){
 let delay=+$('delay').value,all=journey(station,choice,delay),s=all.find(x=>x.chosen),end=pick?s.checkin+2:s.finish,margin=40-end,ii=all.indexOf(s),result=margin>=0?'提前 '+f(margin):'迟到 '+f(-margin)
 record={station,choice:modes[choice],delay,method:pick?'确认自取':'配送',arrival:s.arrival,finish:end,margin,alternatives:all}
 $('mins').textContent=delay+' 分钟'
 $('story').innerHTML=names.map((n,i)=>'<button class="'+(i===mode?'on':'')+'" onclick="go('+i+')"><small>0'+(i+1)+'　'+n+'</small><b>'+[station+' 站 · '+time(s.arrival)+' 到店',time(s.checkin)+' 入住完成',pick?'前台自取':'送到房间',time(end)+' 拿到'][i]+'</b></button>').join('')
 $('decision').innerHTML='<p>预计 '+time(end)+' 拿到 · '+(pick?'自取':'配送')+'</p><b>'+result+' 分钟</b>'
 let waits=[s.arrival,3,end-s.checkin],labels=['停车与延误','入住',pick?'自取':'配送']
 $('receipt').innerHTML='<div class=bar>'+waits.map((x,i)=>'<i style="width:'+100*x/end+'%;background:'+['#f0b968','#92bfb5','#ed7853'][i]+'"></i>').join('')+'</div>'+labels.map((l,i)=>'<div class=row><span>'+l+'</span><span>'+f(waits[i])+' 分</span></div>').join('')+'<p>'+station+' 站　¥'+s.cost.toFixed(2)+'　/　'+(pick?'已选择自取':modes[choice])+'</p>'
 let options=[
 '<h2>省钱与准点，哪个先让步？</h2><p>如果不停靠，预计 18:00 抵达。途中需补 19 度电。切换站点，观察酒店接单时刻和最终交接时间怎样一起变化。</p>'+opts(['A · 电价低','B · 快充','C · 折中'],ii,"station='ABC'[@]")+table(['站点','电费','到店','拿到 · '+(pick?'自取':'配送')],all.map(x=>[x.name,'¥'+x.cost.toFixed(2),time(x.arrival),time(pick?x.checkin+2:x.finish)]),ii)+'<p class=note>车内只显示预计结果和备选。转向期间暂缓非必要讲解，以免交接提醒与导航争抢音频。</p><a href=cockpit.html>为什么要暂缓？看一次中断回放 ↗</a>',
 '<h2>到店以后，时间花在哪里？</h2><p>入住完成后，这笔请求加入酒店原有的 72 单。试着增加机器人，或将单次占梯从 60 秒缩短至 42 秒。</p>'+opts(modes,choice,'choice=@')+table(['假设','等设备','等电梯','送达'],s.options.map((x,i)=>[modes[i],f(x.robotWait)+' 分',f(x.liftWait)+' 分',time(x.finish)]),choice)+'<p class=note>加车可能只是把队伍从设备端移到电梯前。'+(pick?'此表只比较配送，当前自取不受加车影响。':'等候外还需取件、占梯和交付。')+'</p><a href="lab.html#fleet">对照酒店整批订单 ↗</a>',
 '<h2>迟到前，谁可以改变交接方式？</h2><p>酒店先确认有现货和接待人员，旅客再选择是否愿意自取。此处模拟已完成确认，不实际发单。</p>'+opts(['按原计划配送','双方已确认 · 前台自取'],+pick,'pick=!!@')+table(['交接','预计拿到','距截止'],[['配送',time(s.finish),f(40-s.finish)+' 分'],['自取',time(s.checkin+2),f(38-s.checkin)+' 分']],+pick)+'<p class=note>'+(margin<0?'当前方案仍会超时。应告知旅客并联系会议方，不自动改约。':'预留时间还要容纳接线与调试。不可把自取计入配送成功。')+'</p><a href="lab.html#memory">客户更改要求时如何留痕 ↗</a>',
 '<h2>一单达标，能证明方案有效吗？</h2><p>本次'+(pick?'转为自取':'送至房间')+'，预计'+result+'分钟。下一步要查的是旅客实际何时接入会议，以及补救增加了多少前台负担。</p>'+table(['阶段','应记录','反向检查'],[['出发','确认截止时刻','是否误改路线'],['到店','实际排队时间','是否有缺货'],['补救','自取接受与拒绝','前台额外工时'],['结果','按时接入会议','取消与失联']])+'<p class=note>试点分母包含全部合格请求，按最初分组分析。保留拒绝与改约记录，避免只看完成订单。</p><a href="method.html">打开试点方案与指标字典 ↗</a>']
 $('panel').innerHTML='<small>0'+(mode+1)+' / '+names[mode]+'</small>'+options[mode]+'<div class=row style="margin-top:22px"><button onclick="go('+(mode?mode-1:3)+')">'+(mode?'← 上一步':'查看结论')+'</button><button class=btn onclick="go('+(mode+1)%4+')">'+names[(mode+1)%4]+' →</button></div>'
}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({unit:'相对 18:00 的分钟数',...record},null,2)]));a.download='relay-1840.json';a.click()}
refresh()
