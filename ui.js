"use strict";
(async()=>{
const D=document,F=D.querySelector('#controls'),change=D.querySelector('#change'),plot=D.querySelector('#plot');
let data;
try{const r=await fetch('demo.json');if(!r.ok)throw Error();data=await r.json();}catch{change.textContent='Could not load the synthetic history. Serve this directory over HTTP and retry.';return}
const opts=(name,list)=>{F.elements[name].replaceChildren(...list.map(([value,label])=>new Option(label,value)))};
opts('week',Object.keys(data.weeks).reverse().map(w=>[w,'Week '+w]));
opts('team',[[8,'All teams'],...data.teams.map((t,i)=>[i,t])]);
const baseline=Object.fromEntries(new FormData(F));
let prior, current;
const stats=r=>r.final+'/12 workflows covered, '+r.unmet+' unfilled slots, '+r.training.length+' training seats used';
function render(setting){
 if(!F.checkValidity()){change.textContent='Enter values within the indicated ranges. Previous results are unchanged.';return}
 const args=Object.fromEntries([...new FormData(F)].map(([k,v])=>[k,+v]));
 current=coverage(args,data.weeks[args.week]);
 const r=current,max=Math.max(args.target,...r.all.map(a=>a.base+a.add));
 change.textContent=setting+' · Week '+args.week+' / '+(args.team===8?'All teams':data.teams[args.team])+(prior?' · Previous view: '+stats(prior):'')+' · Current: '+stats(r)+(prior&&stats(prior)===stats(r)?' · Key totals unchanged.':'');
 D.querySelector('#metrics').textContent=`${r.staff} available staff · ${r.initial}/12 workflows meet target before backup assignment · ${r.training.length}/${args.budget} training seats used`;
 plot.innerHTML=r.all.map(a=>`<div class="thread"><strong>${data.skills[a.s]}</strong><span class="bar" aria-hidden="true"><i style="width:${a.base/max*100}%"></i><i style="width:${a.add/max*100}%"></i><b style="left:${Math.min(99.5,args.target/max*100)}%"></b></span><span>${a.base} + ${a.add} / ${args.target}</span></div>`).join('');
 D.querySelector('#rows').innerHTML=r.training.length?r.training.map(t=>`<li>Person S-${t.person}: ${data.skills[t.skill]} (current score ${t.score})</li>`).join(''):'<li>No training assigned in this scenario.</li>';
 prior=r;
}
const names={week:'Scope: observation week',team:'Scope: team',attrition:'Attrition what-if',threshold:'Threshold what-if',target:'Coverage target what-if',budget:'Training budget what-if',gain:'Training effectiveness what-if',slots:'Assignment limit what-if'};
F.addEventListener('change',e=>render(names[e.target.name]+': '+(e.target.options?.[e.target.selectedIndex]?.text || e.target.value)));
F.addEventListener('reset',()=>setTimeout(()=>{for(const [name,value] of Object.entries(baseline)) F.elements[name].value=value; render('Reset to baseline');},0));F.addEventListener('submit',e=>e.preventDefault());
D.querySelector('#download').addEventListener('click',()=>{
 const csv=['synthetic_person,workflow,prior_score',...current.training.map(t=>`S-${t.person},${data.skills[t.skill]},${t.score}`)].join('\n');
 const a=D.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='training-seats.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
});
render('Baseline scenario');
})();
