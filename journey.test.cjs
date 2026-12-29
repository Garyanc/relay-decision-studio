const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
let context={};vm.runInNewContext(['scenarios.js','journey.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),context)
const j=context.journey
assert.equal(j()[1].finish,44);assert.equal(j('B',1)[1].finish,44);assert.equal(j('B',2)[1].finish,32.7)
for(let d=0;d<=20;d++)for(let c=0;c<3;c++)for(let s of j('B',c,d)){
assert.ok(s.finish>=s.checkin+5);assert.equal(s.checkin,s.arrival+3);assert.ok(s.liftWait>=0&&s.robotWait>=-1e-7)
assert.ok(s.finish<=j('B',c,d+1).find(x=>x.name===s.name).finish+1e-6)
}
console.log('189 station / fleet / delay scenarios passed')
