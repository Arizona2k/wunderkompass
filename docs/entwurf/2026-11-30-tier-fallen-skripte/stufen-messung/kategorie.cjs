// Kategorie-Ausschluss: Kann ein Kind mit Entdecker-Wissen (Pflanzen / Tiere / beides) die Profi-Aufgabe lösen?
const W=process.argv[2],st=process.argv[3]||'profi',fox=process.argv[4];
const c=require(W+'/app/world-catalog.json'),F=require(W+'/app/world-game-tier-fallen.json').nahrung;
const K={'Pflanzen':'P','Fleisch':'T','Bambus':'P','Vorwiegend Pflanzen':'M','Fisch und Meerestiere':'T','Krill':'T','Je nach Gruppe verschiedene Beutetiere':'T','Meerestiere':'T','Als erwachsenes Tier vor allem Pflanzen':'M','Eukalyptusblätter':'P','Nektar und Pollen':'P','Kleine Wassertiere':'T','Kleine Tiere im Plankton':'T','Insekten':'T','Gräser und andere Pflanzen':'P','Fische, Vögel und auch tote Tiere':'T','Ameisen und Termiten':'T','Blätter und andere Pflanzenteile':'P','Vor allem kleine Tiere':'M','Früchte, Blätter und auch Insekten':'M','Pflanzen und Rinde':'P','Vor allem wirbellose Bodentiere':'T','Verschiedene tierische und pflanzliche Nahrung':'M','Kleine wirbellose Tiere':'T','Vor allem kleine Säugetiere':'T','Vor allem kleine Fische':'T','Vor allem Pflanzen, auch kleine Tiere':'M','Vor allem Insekten':'T','Kleine Tiere':'T','Algen und Zooplankton':'M','Raupen: Seidenpflanzen; Falter: Nektar':'P','Pflanzliches Material':'P','Verschiedene wirbellose Meerestiere':'T','Krebse, Fische und andere kleine Meerestiere':'T','Kleine Beutetiere':'T','Mäuse, Würmer und Beeren':'M','Früchte, Nüsse und Krebse':'M'};
function combos(a,k){const r=[];const f=(s,i)=>{if(s.length===k){r.push(s);return}for(let j=i;j<a.length;j++)f([...s,a[j]],j+1)};f([],0);return r}
const k=st==='profi'?3:2;let sum=0,n=0;const rows=[];
for(const t of c.filter(x=>x.animal)){const r=t.animal.diet,L=F[t.id][st];if(!(r in K))console.log('FEHLT',r);for(const x of L)if(!(x in K))console.log('FEHLT',x);
 const cs=combos(L,k);let u=0;for(const cc of cs)if(cc.every(x=>K[x]!==K[r]))u++;const q=u/cs.length;sum+=q;n++;
 const fremd=L.filter(x=>K[x]!==K[r]).length;
 rows.push([String(Math.round(100*q)).padStart(4)+'%',K[r],(fremd+'/'+L.length).padStart(5),t.title,'|',r]);}
rows.sort((a,b)=>parseInt(b[0])-parseInt(a[0]));
console.log(rows.filter(r=>parseInt(r[0])>=50).map(r=>r.join(' ')).join('\n'));
console.log(st,'Mittel: richtige Antwort ist einzige ihrer Art (P/T/M):',(100*sum/n).toFixed(1)+'%', ' Tiere mit 100 %:',rows.filter(r=>r[0].trim()==='100%').length);
