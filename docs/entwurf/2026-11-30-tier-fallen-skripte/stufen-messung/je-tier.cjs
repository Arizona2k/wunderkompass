// Je Tier: Länge/Form je Stufe. Aufruf: node je-tier.cjs <ordner> [ids...]
const W=process.argv[2];const c=require(W+'/app/world-catalog.json'),FF=require(W+'/app/world-game-tier-fallen.json'),F=FF.nahrung;
const fg=new Map(require(W+'/app/world-game-food-data.json').entries.map(e=>[e.id,e.comparison])),hg=new Map(require(W+'/app/world-game-habitat-data.json').entries.map(e=>[e.id,e.comparison]));
const pvn=new Set(FF.profiVorerstNicht.nahrung);const tiere=c.filter(x=>x.animal);
const ids=process.argv.slice(3);const form=s=>/^(Vor allem|Vorwiegend|Als erwachsenes)/.test(s)?'va':(/,| und /.test(s)?'liste':'einfach');
function combos(a,k){const r=[];const f=(s,i)=>{if(s.length===k){r.push(s);return}for(let j=i;j<a.length;j++)f([...s,a[j]],j+1)};f([],0);return r}
const besitzer=x=>tiere.filter(o=>o.animal.diet===x);
for(const t of tiere.filter(t=>!ids.length||ids.includes(t.id))){const r=t.animal.diet;let out=t.id.replace('animal-','')+(pvn.has(t.id)?' [PVN]':'')+' „'+r+'“';
 for(const st of ['entdecker','profi']){const k=st==='profi'?3:2,cs=combos(F[t.id][st],k);let l=0,ku=0,fo=0;
  for(const cc of cs){const a=[r,...cc].map(x=>x.length),m=Math.max(...a),mi=Math.min(...a);if(r.length===m&&a.filter(x=>x===m).length===1)l++;if(r.length===mi&&a.filter(x=>x===mi).length===1)ku++;if(cc.every(x=>form(x)!==form(r)))fo++;}
  const gleich=F[t.id][st].filter(x=>!besitzer(x).every(o=>fg.get(o.id)!==fg.get(t.id))).length;
  out+=`\n   ${st}: L ${(100*l/cs.length).toFixed(0)}% K ${(100*ku/cs.length).toFixed(0)}% Form-einzig ${(100*fo/cs.length).toFixed(0)}% gleiche Art ${gleich}/${F[t.id][st].length}`;}
 console.log(out);}
