const [W,st,art]=process.argv.slice(2);const c=require(W+'/app/world-catalog.json'),F=require(W+'/app/world-game-tier-fallen.json')[art||'nahrung'];
const feld=(art||'nahrung')==='nahrung'?'diet':'habitat',k=st==='profi'?3:2;
function combos(a,k){const r=[];const f=(s,i)=>{if(s.length===k){r.push(s);return}for(let j=i;j<a.length;j++)f([...s,a[j]],j+1)};f([],0);return r}
let L=0,Ku=0,n=0;const out=[];
for(const t of c.filter(x=>x.animal)){const r=t.animal[feld],cs=combos(F[t.id][st],k);let l=0,ku=0;
 for(const cc of cs){const a=[r,...cc].map(x=>x.length),m=Math.max(...a),mi=Math.min(...a);if(r.length===m&&a.filter(x=>x===m).length===1)l++;if(r.length===mi&&a.filter(x=>x===mi).length===1)ku++;}
 L+=l/cs.length;Ku+=ku/cs.length;n++;if(l===cs.length||ku===cs.length)out.push((l===cs.length?'immer längste ':'immer kürzeste')+' '+t.title+' | '+r);}
console.log(out.join('\n'));console.log(art||'nahrung',st,'Mittel längste',(100*L/n).toFixed(1)+'%','kürzeste',(100*Ku/n).toFixed(1)+'%','| Tiere immer längste/kürzeste:',out.length);
