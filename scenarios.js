function route([soc,rate,reserve,weight,queue,rest=0]){
 let need=Math.max(0,3.2*rate+(reserve-soc)*.75)
 let stops=[[90,90,1.05,queue],[180,150,1.82,6],[215,100,1.25,10]].map(([km,p,price,wait],i)=>{
 let left=.75*soc-km*rate/100,reason=left<3.75-1e-7?'到站低于 5%':left+need>75+1e-7?'超出容量':'可行',time=wait+60*need/p,cost=price*need
 return {name:'ABC'[i],km,price,wait,time,cost,reason,overlap:Math.min(rest,time-wait),score:cost+(time-Math.min(rest,time-wait))*weight/60}})
 let best=need?stops.filter(x=>x.reason==='可行').sort((a,b)=>a.score-b.score)[0]:null
 return {stops,best,need}
}
// Deterministic FIFO model. Equal arrivals, alternating pickup / return included in lift occupancy.
function fleet([orders,n,lift,limit,peak],extra=0,delay=0){
 let robots=Array(n+extra).fill(0),elevator=0,done=[],queue=[]
 for(let i=0;i<orders;i++){
 let a=Math.floor(orders*peak/100),clock=i<a?i*15/a:15+(i-a)*45/(orders-a)
 let k=robots.indexOf(Math.min(...robots)),ready=Math.max(clock,robots[k])+1,start=Math.max(ready,elevator)
 queue.push(start-ready);elevator=start+lift/60;robots[k]=elevator+4;done.push(robots[k]-clock)
 }
 done.sort((x,y)=>x-y)
 return {p95:done[Math.ceil(.95*orders)-1],pass:100*done.filter(t=>t<=limit+1e-8).length/orders,wait:queue.reduce((x,y)=>x+y,0)/orders}
}
function extract(t){
 return [['时峰值',/(\d+)\s*单/,'单'],['设备',/(\d+)\s*台/,'台'],['交付时限',/(\d+)\s*分钟/,'分钟']].map(([key,re,u])=>({key,u,values:[...new Set(Array.from(t.matchAll(new RegExp(re,'g')),m=>Number(m[1])))]})).filter(x=>x.values.length)
}
if(typeof module!=='undefined')module.exports={fleet,route,extract}
