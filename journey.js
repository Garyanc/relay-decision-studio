// Minutes relative to 18:00. Guest enters the queue only after check-in.
function delivery(at,n,seconds){
 const tasks=Array.from({length:72},(_,i)=>({time:i<36?i*15/36:15+(i-36)*45/36}))
 tasks.push({time:at,guest:true})
 const bots=Array(n).fill(0);let free=0,guest
 for(const t of tasks.sort((a,b)=>a.time-b.time)){
  const i=bots.indexOf(Math.min(...bots)),ready=Math.max(t.time,bots[i])+1,start=Math.max(ready,free)
  bots[i]=free=start+seconds/60;bots[i]+=4
  if(t.guest)guest={robotWait:ready-1-at,liftWait:start-ready,finish:bots[i]}
 }
 return guest
}
function journey(station='B',choice=0,delay=0){
 const configs=[[8,60],[10,60],[8,42]]
 const {stops}=route([75,20,15,0,22])
 return stops.map(s=>{
 const arrival=s.time+delay,checkin=arrival+3
 const options=configs.map(([n,seconds])=>delivery(checkin,n,seconds))
 const selected=options[choice]
 return {...s,arrival,checkin,options,...selected,slack:40-selected.finish,chosen:station===s.name}
 })
}
