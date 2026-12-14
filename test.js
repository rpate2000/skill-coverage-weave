const assert=require('node:assert/strict'), m=require('./model'),d=require('./demo.json');
const x={attrition:25,threshold:74,target:110,budget:45,gain:12,slots:2,team:8};
const tuple=r=>[r.staff,r.initial,r.final,r.training.length,r.unmet];
assert.deepEqual(tuple(m(x,d.weeks[519])),[743,2,12,35,0]);
const y={...x,attrition:50,team:1,threshold:86,target:8,slots:1,gain:15,budget:4};
assert.deepEqual(tuple(m(y,d.weeks[519])),[61,0,0,4,41]);
for(let w=508;w<=519;w++)for(const p of [x,y,{...x,budget:0},{...x,threshold:100,gain:0}]){
 let r=m(p,d.weeks[w]), seen=new Map();assert(r.training.length<=p.budget);
 for(const a of r.all){
   assert.equal(new Set([...a.on,...a.backup]).size,a.base+a.add);
   for(const id of [...a.on,...a.backup])seen.set(id,(seen.get(id)??0)+1);
 }
 assert([...seen.values()].every(n=>n<=p.slots));
 for(const t of r.training){assert(t.score<p.threshold&&t.score+p.gain>=p.threshold)}
}
console.log('48 scenarios: exact reference outcomes, training budget, capacity and eligibility passed');
