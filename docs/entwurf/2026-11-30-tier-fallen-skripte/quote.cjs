const [root,art]=process.argv.slice(2);const fs=require('fs');
const cat=JSON.parse(fs.readFileSync(root+'/app/world-catalog.json'));const F=JSON.parse(fs.readFileSync(root+'/app/world-game-tier-fallen.json'))[art];
const topics=(cat.topics||cat).filter?((cat.topics||cat)):Object.values(cat);
const tiere=topics.filter(t=>t.animal&&F[t.id]);const feld=art==='nahrung'?'diet':'habitat';
for(const st of ['entdecker','profi']){const k=st==='profi'?3:2;const r={},d={};
 for(const t of tiere){const a=t.animal[feld];r[a]=(r[a]||0)+1;const l=F[t.id][st];for(const x of l)d[x]=(d[x]||0)+k/l.length;}
 const rows=[...new Set([...Object.keys(r),...Object.keys(d)])].map(x=>[x,(r[x]||0)/((r[x]||0)+(d[x]||0)),r[x]||0,(d[x]||0).toFixed(2)]).filter(x=>x[2]>0).sort((a,b)=>b[1]-a[1]);
 console.log('--',art,st,'(Anteil richtig, wenn gezeigt; nur Texte, die irgendwo richtig sind)');for(const x of rows)if(x[1]>=0.5)console.log((x[1]*100).toFixed(0).padStart(4)+'%  richtig '+x[2]+'  als Falle '+x[3]+'  '+x[0]);
 console.log('   über 80 %:',rows.filter(x=>x[1]>0.8).length,'von',rows.length);}
