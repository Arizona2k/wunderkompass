// Ausschluss nur mit Projektdaten: Futtergruppe (world-game-food-data.json) und Lebensraumgruppe (world-game-habitat-data.json).
// Eine Falle gilt als "ohne Fachwissen weg", wenn ihr Tier eine andere Futtergruppe hat oder (gefragtes Tier land, Fallen-Tier water).
const W=process.argv[2];const c=require(W+'/app/world-catalog.json'),F=require(W+'/app/world-game-tier-fallen.json').nahrung;
const fg=new Map(require(W+'/app/world-game-food-data.json').entries.map(e=>[e.id,e.comparison])),hg=new Map(require(W+'/app/world-game-habitat-data.json').entries.map(e=>[e.id,e.comparison]));
const tiere=c.filter(x=>x.animal),besitzer=t=>tiere.filter(x=>x.animal.diet===t).map(x=>x.id);
function combos(a,k){const r=[];const f=(s,i)=>{if(s.length===k){r.push(s);return}for(let j=i;j<a.length;j++)f([...s,a[j]],j+1)};f([],0);return r}
let s=0,voll=[];for(const t of tiere){const L=F[t.id].profi;const weg=x=>besitzer(x).every(o=>fg.get(o)!==fg.get(t.id)||(hg.get(t.id)==='land'&&hg.get(o)==='water'));
 const cs=combos(L,3);const q=cs.filter(cc=>cc.every(weg)).length/cs.length;s+=q;if(q===1)voll.push(t.title);}
console.log(W.split('/').pop(),'Profi-Aufgaben ohne Fachwissen lösbar:',(100*s/tiere.length).toFixed(1)+'%','| immer:',voll.length,voll.join(', '));
