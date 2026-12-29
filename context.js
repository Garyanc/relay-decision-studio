(()=>{
const page=location.pathname.split('/').pop().split('.')[0],intro=document.createElement('div')
intro.style.cssText='font:15px/1.85 "PingFang SC",sans-serif;padding:14px 0;margin:12px auto;border-bottom:1px solid #aaa;max-width:78em'
const copy={
cases:'一次交接容易遗漏各方对时间的不同理解。沿着角色查看问题，再带着访谈提纲核实。这里列的是待验证的假设。',
cockpit:'乘客想听完整的故事，司机需要听清导航。拖到第 21 秒，比较两条音轨。新策略避开了过时内容，却没有避开下一秒的来电。',
journey:'这是一次跨场景推演。把到店、配送和参会串在同一条时间线上，逐段检查哪里花掉了最后的时间余量。',
library:'从你关心的问题进入原型，试着只改一个条件，再回到设计笔记核对结论成立的范围。',
log:'一次试驾或一次反例都可能改变原来的判断。把依据和下一步一起写下，复盘时才知道当时为何转向。记录只存在本机，请定期导出。',
method:'车到酒店时，人可能还没准备好参会。从会议开始时间倒推，把步行和设备准备也算进去，找出真正的截止点。',
policy:'员工跨制度版本出差时，套用最新条款可能算错额度。对照入住日和提交日，检查依据是否足够。存在争议时留给经办人复核。',
product:'从用户要做的选择出发，对照原型和验收条件。试着找出一个输入变化后，原本的推荐必须撤回的例子。',
studio:'把方案拿到评审会上，先问什么条件会让建议失效。改变一项假设，比较决策依据，再决定还缺什么现场数据。',
drive:'最便宜的充电站可能让人迟到。改变可用时间，观察绕路和补能如何挤占余量，再判断省下的钱值不值得。',
cost:'设备报价低，长期支出未必低。把停机、维护与人工接管放进同一笔账，看看哪些假设最值得向供应商核实。',
people:'员工想了解资源时，可能还不想留下工单。比较匿名查看与授权联系，检查拒绝后能否继续获取帮助。',
trip:'沿途讲解会和指路争用同一段时间。跟随路线观察播报时机，再去座舱回放里核对一次中断造成的影响。',
fleet:'先固定订单，再比较 8 台和 10 台。示例中两组的 P95 都约为 26.4 分钟，请留意电梯前的等待。',
memory:'把 90 单和 120 单写进同一条消息，观察系统为何留下旧值。冲突能被拦住，单个错误数字仍需人来核实。'}
function draw(){let key=['lab','desk'].includes(page)?location.hash.slice(1):page;intro.textContent=copy[key]||copy[page==='lab'?'trip':'drive']}
document.querySelector('header,h1')?.after(intro);draw();addEventListener('hashchange',draw)
})()

if(window.self!==window.top){
 const style=document.createElement('style')
 style.textContent='header a,footer a,a[href*=".html"]{display:none!important}'
 document.head.append(style)
}
