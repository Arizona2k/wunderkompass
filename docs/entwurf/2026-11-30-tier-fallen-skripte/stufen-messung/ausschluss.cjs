// Ausschluss mit Entdecker-Wissen: (a) Pflanzen/Tiere/beides, (b) Landtier -> keine Wasser- oder Meeresnahrung.
const W=process.argv[2],st=process.argv[3]||'profi';
const c=require(W+'/app/world-catalog.json'),F=require(W+'/app/world-game-tier-fallen.json').nahrung;
const K=require('./kat.json');
const WASSER=new Set(['Krill','Meerestiere','Fisch und Meerestiere','Krebse, Fische und andere kleine Meerestiere','Verschiedene wirbellose Meerestiere','Kleine Tiere im Plankton','Algen und Zooplankton','Kleine Wassertiere','Vor allem kleine Fische']);
const LAND=new Set(['animal-african-savanna-elephant','animal-lion','animal-cheetah','animal-bengal-tiger','animal-giraffe','animal-giant-panda','animal-western-lowland-gorilla','animal-bornean-orangutan','animal-red-kangaroo','animal-koala','animal-jaguar','animal-honey-bee','animal-garden-cross-spider','animal-dromedary','animal-short-beaked-echidna','animal-okapi','animal-meerkat','animal-ring-tailed-lemur','animal-hedgehog','animal-barn-owl','animal-ostrich','animal-common-chameleon','animal-fire-salamander','animal-monarch-butterfly','animal-garden-snail','animal-red-fox']);
function combos(a,k){const r=[];const f=(s,i)=>{if(s.length===k){r.push(s);return}for(let j=i;j<a.length;j++)f([...s,a[j]],j+1)};f([],0);return r}
const k=st==='profi'?3:2;let sum=0,n=0;const rows=[];const ids=new Set(c.filter(x=>x.animal).map(x=>x.id));
for(const id of LAND)if(!ids.has(id))console.log('ID?',id);
for(const t of c.filter(x=>x.animal)){const r=t.animal.diet,L=F[t.id][st];
 const weg=x=>K[x]!==K[r]||(LAND.has(t.id)&&WASSER.has(x));
 const cs=combos(L,k);let u=0;for(const cc of cs)if(cc.every(weg))u++;const q=u/cs.length;sum+=q;n++;
 rows.push([String(Math.round(100*q)).padStart(4)+'%',(L.filter(weg).length+'/'+L.length).padStart(5),t.title,'|',r,'| bleibt:',L.filter(x=>!weg(x)).join(' / ')||'-']);}
rows.sort((a,b)=>parseInt(b[0])-parseInt(a[0]));
console.log(rows.filter(r=>parseInt(r[0])>=50).map(r=>r.join(' ')).join('\n'));
console.log(st,'Mittel: ohne Fachwissen lösbar:',(100*sum/n).toFixed(1)+'%','  Tiere mit 100 %:',rows.filter(r=>r[0].trim()==='100%').length,'von',n);
