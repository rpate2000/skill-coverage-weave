function coverage(input, rows) {
  const { attrition, threshold, target, budget, gain, slots, team } = input;
  const people=rows.map((scores,p)=>({scores,p,team:p%8,home:Math.floor(p/8)%12}))
    .filter(p=>(team===8||p.team===team)&&((p.p*73+29)%101)*100>=attrition*101);
  const all=Array.from({length:12},(_,s)=>({s,base:0,add:0,on:[],backup:[],eligible:[]}));
  const remaining=new Map(people.map(p=>[p.p,slots]));
  for(const p of people) {
    for(let j=0;j<3;j++){
      const s=(p.home+j)%12;
      if(p.scores[s]>=threshold&&remaining.get(p.p)>0){
        all[s].base++;all[s].on.push(p.p);remaining.set(p.p,remaining.get(p.p)-1);
      }
    }
  }
  for(const a of all) a.eligible=people.filter(p=>!a.on.includes(p.p)&&p.scores[a.s]+gain>=threshold)
    .sort((a1,b)=>b.scores[a.s]-a1.scores[a.s]||a1.p-b.p);
  const training=[];
  while(true){
    const order=all.filter(a=>a.base+a.add<target).sort((a,b)=>a.base+a.add-b.base-b.add||a.s-b.s);
    let picked=false;
    for(const a of order){
      const p=a.eligible.find(p=>remaining.get(p.p)>0&&!a.backup.includes(p.p)&&training.length+(p.scores[a.s]<threshold?1:0)<=budget);
      if(!p)continue;
      if(p.scores[a.s]<threshold)training.push({person:p.p,skill:a.s,score:p.scores[a.s]});
      a.add++;a.backup.push(p.p);remaining.set(p.p,remaining.get(p.p)-1);picked=true;break;
    }
    if(!picked)break;
  }
  return {all,staff:people.length,training,initial:all.filter(x=>x.base>=target).length,final:all.filter(x=>x.base+x.add>=target).length,unmet:all.reduce((s,a)=>s+Math.max(0,target-a.base-a.add),0)};
}
if(typeof module==='object')module.exports=coverage;
