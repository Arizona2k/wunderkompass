// Probe der vier Tests aus Nr. 30 (Entscheidung Fleisch-Paket 2) auf einer Kopie. Aufruf: node probe-nr30.cjs <ordner>
// Nur zählen, keine Testdatei: Mindestzahl, Futterarten der gespielten Profi-Tiere, PVN-Liste, tote Fallen auf Profi.
const W=process.argv[2];const c=require(W+'/app/world-catalog.json'),FF=require(W+'/app/world-game-tier-fallen.json');
const fg=new Map(require(W+'/app/world-game-food-data.json').entries.map(e=>[e.id,e.comparison]));
const tiere=c.filter(x=>x.animal),pvn=new Set(FF.profiVorerstNicht.nahrung),gesp=tiere.filter(t=>!pvn.has(t.id));const RUNDE_PROFI=8;
console.log(`1. Mindestzahl: ${tiere.length} Tiere − ${pvn.size} PVN = ${gesp.length} gespielt; verlangt ≥ ${2*RUNDE_PROFI}: ${gesp.length>=2*RUNDE_PROFI?'ok':'ROT'}`);
const art={};for(const t of gesp)(art[fg.get(t.id)]??=[]).push(t.id.replace('animal-',''));
const klassen=Object.entries(art).filter(([,l])=>l.length>=4);
console.log('2. Futterarten (gespielt):',Object.entries(art).map(([k,l])=>k+' '+l.length).join(', '),`→ Klassen mit ≥ 4: ${klassen.length} ${klassen.length>=2?'ok':'ROT'} | mit ≥ 3: ${Object.values(art).filter(l=>l.length>=3).length}`);
for(const [k,l] of Object.entries(art))console.log('   '+k+': '+l.join(', '));
console.log(`3. PVN (${pvn.size}):`,[...pvn].join(', '));
const tot=[];for(const t of gesp)for(const x of FF.nahrung[t.id].profi){const b=tiere.filter(o=>o.animal.diet===x);if(!b.some(o=>!pvn.has(o.id)))tot.push(t.id.replace('animal-','')+': '+x+' (Besitzer: '+b.map(o=>o.id.replace('animal-','')).join(', ')+')');}
console.log(`4. Tote Fallen auf Profi: ${tot.length}`);for(const x of tot)console.log('   '+x);
// Anteil der Profi-Aufgaben (gespielte Tiere, alle 3er-Sätze) mit mindestens einer toten Falle
function combos(a,k){const r=[];const f=(s,i)=>{if(s.length===k){r.push(s);return}for(let j=i;j<a.length;j++)f([...s,a[j]],j+1)};f([],0);return r}
let s=0;for(const t of gesp){const cs=combos(FF.nahrung[t.id].profi,3);s+=cs.filter(cc=>cc.some(x=>!tiere.some(o=>o.animal.diet===x&&!pvn.has(o.id)))).length/cs.length;}
console.log(`   Profi-Aufgaben mit mindestens einer toten Falle: ${(100*s/gesp.length).toFixed(1)} %`);
