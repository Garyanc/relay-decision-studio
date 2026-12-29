const engine=typeof module==='undefined'?{route,fleet}:require('./scenarios.js')
function tripPlan([soc,rate,weight,meal,queue,risk,threshold,deadline],closed='无'){
 const x=engine.route([soc,rate,15,weight,queue,meal])
 const options=x.stops.map(s=>{
  const stop=s.time+meal-s.overlap,late=stop+risk,slack=deadline-late
  const can=s.name!==closed&&s.reason==='可行'
  const reserve=(soc*.75-rate*s.km/100)/.75
  return {...s,stop,late,slack,can,reserve}
 })
 const viable=options.filter(t=>t.can&&t.slack>=-1e-8).sort((a,b)=>a.score-b.score)
 const plan=viable[0],backup=viable[1],old=viable.find(s=>s.name==='C')
 const stay=old&&plan!==old&&old.score-plan.score<threshold
 const pick=stay?old:plan
 return {options,pick,backup:stay?plan:backup,stay:!!stay,saved:old?old.score-plan.score:null,need:x.need}
}
function business(p){
 let [orders,n,lift,limit,peak,price,service,site,fail,mttr,loss,manual,daily,util,spares]=p
 let investment=price*(n+spares)+site,month=service*(n+spares)+loss+fail*mttr*manual
 let cost=investment+month*36,benefit=daily*30*manual*util/100,margin=benefit-month
 let normal=engine.fleet(p),down=engine.fleet([orders,n-1+Math.min(1,spares),lift,limit,peak])
 return {investment,month,cost,benefit,net:benefit*36-cost,months:margin>0?investment/margin:null,breakEven:(cost/36)/(30*manual*daily)*100,normal,down,availability:Math.max(0,1-fail*mttr/(n*30*12))*100}
}
if(typeof module!=='undefined')module.exports={business,tripPlan}
