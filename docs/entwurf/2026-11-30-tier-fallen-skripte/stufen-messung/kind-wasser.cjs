// Kinderlogik: Fallen, die nach "Wasser/Meer" klingen, bei Landtieren. Aufruf: node kind-wasser.cjs <ordner> [stufe]
const W=process.argv[2],st=process.argv[3]||'profi';const c=require(W+'/app/world-catalog.json'),FF=require(W+'/app/world-game-tier-fallen.json'),F=FF.nahrung;
const hg=new Map(require(W+'/app/world-game-habitat-data.json').entries.map(e=>[e.id,e.comparison]));
const pvn=new Set(FF.profiVorerstNicht.nahrung);const tiere=c.filter(x=>x.animal&&(st==='entdecker'||!pvn.has(x.id)));
const nass=s=>/fisch|meer|robben|krill|plankton|muschel|wasser|krebs|algen|kaiman/i.test(s);
function combos(a,k){const r=[];const f=(s,i)=>{if(s.length===k){r.push(s);return}for(let j=i;j<a.length;j++)f([...s,a[j]],j+1)};f([],0);return r}
const k=st==='profi'?3:2;let summe=0,n=0;
for(const t of tiere){if(hg.get(t.id)!=='land'||nass(t.animal.diet))continue;n++;const l=F[t.id][st],cs=combos(l,k);
 const alleNass=cs.filter(cc=>cc.every(nass)).length/cs.length, nurEine=cs.filter(cc=>cc.filter(x=>!nass(x)).length<=1).length/cs.length;
 summe+=alleNass;const z=l.filter(nass);if(z.length>=2||alleNass>0)console.log(t.id.replace('animal-',''),`nass ${z.length}/${l.length}`,`alle Fallen nass ${(100*alleNass).toFixed(0)}%`,`hoechstens 1 trockene ${(100*nurEine).toFixed(0)}%`,'|',z.join('; '));}
console.log(`${st}: Landtiere mit trockener Antwort ${n}, Mittel "alle Fallen nass" ${(100*summe/n).toFixed(1)}%`);
