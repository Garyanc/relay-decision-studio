const sim=require('./replay'),assert=require('node:assert/strict')
let n=0
for(let nav of [10,15,30,42])for(let call of [10,20,30,50])for(let expiry of [22,44,64])for(let margin of [0,4,8])for(let cancel of [true,false])for(let quiet of [true,false]){
 const s=sim({nav,call,expiry,margin,cancel,quiet})
 assert.equal(s.late,0);assert.ok(s.played<=24)
 for(let {t,state} of s.track){
 if(state==='讲解')assert.ok(t>=8&&t<expiry&&!quiet&&(!cancel||t<20)&&!(t>=call&&t<call+13))
 if(t>=54&&t<59||t>=nav&&t<nav+6)assert.equal(state,'导航')
 }
 n++
}
assert.equal(sim({expiry:31,policy:'baseline'}).late,16)
assert.equal(sim({expiry:31}).played,1)
console.log(n+' combinations passed')
