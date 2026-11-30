const W=process.argv[2];const c=require(W+'/app/world-catalog.json'),F=require(W+'/app/world-game-tier-fallen.json').nahrung;
const tiere=c.filter(x=>x.animal),N=tiere.length,e={},rr={};
for(const t of tiere){rr[t.animal.diet]=(rr[t.animal.diet]||0)+1;const L=F[t.id].profi;for(const x of L)e[x]=(e[x]||0)+3/L.length;}
const rows=Object.entries(e).map(([x,v])=>[x,8*v/N,8*(rr[x]||0)/N]).sort((a,b)=>b[1]-a[1]);
console.log('Erwartet je Profi-Runde (8 Aufgaben): als Falle / als richtige');
for(const r of rows.slice(0,12))console.log(r[1].toFixed(2).padStart(5),' / ',r[2].toFixed(2),' ',r[0]);
console.log('verschiedene Fallen-Texte auf Profi:',rows.length,' Summe Top-6 je Runde:',rows.slice(0,6).reduce((s,r)=>s+r[1],0).toFixed(1),'von 24 Fallen');
