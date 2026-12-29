// Half-open time intervals in seconds. All inputs are synthetic.
function simulate({policy='context',nav=15,call=22,duration=13,expiry=44,cancel=false,quiet=false,margin=4}={}){
 const events=[[nav,nav+6,'导航'],[54,59,'导航'],[call,call+duration,'来电']]
 const track=[],log=[];let left=24,starts=0,late=0,cuts=0,played=0,short=false,closed=false,why=''
 for(let t=0;t<70;t++){
  const block=events.find(([a,b])=>a<=t&&t<b)
  let state='安静',note='尚未经过地标'
  if(t>=8&&!closed&&cancel&&t>=20){closed=true;why='乘客取消，清除待播任务';log.push([t,why])}
  if(t>=8&&!closed&&quiet){closed=true;why='用户选择安静，不启动讲解';log.push([t,why])}
  if(t>=8&&!closed&&policy==='context'&&t>=expiry){closed=true;why='地标已过，停止讲解';log.push([t,why])}
  if(block){state=block[2];note='讲解让出音频通道'}
  else if(closed){note=why}
  else if(t>=8){
   const end=Math.min(expiry,...events.filter(e=>e[0]>t&&e[2]==='导航').map(e=>e[0]))
   const room=end-t-margin,was=track[t-1].state==='讲解'
   if(policy==='context'&&!was&&room<left){
    if(room>=6&&!played){left=6;short=true;state='讲解';note='完整内容放不下，改播 6 秒摘要'}
    else{state='暂缓';note='扣除导航缓冲后仅剩 '+Math.max(0,room)+' 秒，等待下一窗口'}
   }else{state='讲解';note=was?'继续播放':played?'从断点恢复':'开始完整讲解'}
   if(state==='讲解'){if(!was)starts++;if(t>=expiry)late++;played++;if(!--left){closed=true;why=short?'摘要完成，全文留到行程结束':'完整内容播完'}}
  }
  if(track[t-1]?.state==='讲解'&&left&&block)cuts++
  if(!t||state!==track[t-1].state)log.push([t,state+' · '+note])
  track.push({t,state,note,played,left,late})
 }
 return {track,log,starts,late,cuts,played,short,why:why||'行程结束，内容未完成'}
}
if(typeof module!=='undefined')module.exports=simulate
