// Fleisch-Paket 2: wendet entwurf.json auf eine Kopie an. Aufruf: node anwenden.cjs <ordner> <entwurf.json>
// Grundlage: anwenden.cjs aus Paket 1. Jede JSON-Datei behält ihre eigene Einrückung (Stufen-Prüfung F2, Paket 1).
const fs=require('fs');const W=process.argv[2];const E=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const rd=p=>JSON.parse(fs.readFileSync(W+'/'+p,'utf8'));
const einrueckung=p=>fs.readFileSync(W+'/'+p,'utf8').split('\n')[1].match(/^ */)[0].length;
const wr=(p,o)=>{const ind=einrueckung(p);fs.writeFileSync(W+'/'+p,JSON.stringify(o,null,ind)+'\n');};
// 1. Katalog: diet und (nur wenn angegeben) Kartenzeilen
const c=rd('app/world-catalog.json');const alt={};
for(const [id,d] of Object.entries(E.diet)){const t=c.find(x=>x.id===id);if(!t)throw new Error('kein Tier '+id);alt[id]=t.animal.diet;t.animal.diet=d;}
for(const [id,z] of Object.entries(E.kartenText??{})){const t=c.find(x=>x.id===id);for(const [label,text] of Object.entries(z)){const f=t.facts.find(x=>x.label===label);if(!f)throw new Error(id+': keine Zeile '+label);f.text=text;}}
wr('app/world-catalog.json',c);
// 2. Fallen: einzelne Stufen ersetzen; „Profi vorerst nicht“ verkleinern
const F=rd('app/world-game-tier-fallen.json');
for(const [id,v] of Object.entries(E.nahrung)){if(!F.nahrung[id])throw new Error('keine Fallen '+id);for(const st of ['entdecker','profi'])if(v[st])F.nahrung[id][st]=v[st];}
const vorher=F.profiVorerstNicht.nahrung.length;
F.profiVorerstNicht.nahrung=F.profiVorerstNicht.nahrung.filter(id=>!(E.pvnMinus??[]).includes(id));
if(vorher-F.profiVorerstNicht.nahrung.length!==(E.pvnMinus??[]).length)throw new Error('pvnMinus: Tier stand nicht in der Liste');
wr('app/world-game-tier-fallen.json',F);
// 3. Auflösungen
const A=rd('app/world-game-tier-aufloesung.json');for(const [id,v] of Object.entries(E.aufloesung))Object.assign(A.tiere[id],v);wr('app/world-game-tier-aufloesung.json',A);
// 4. Alias: alte richtige Antwort bleibt richtig (compatibleLegacy.food), hinten anhängen
let h=fs.readFileSync(W+'/app/world-game-habitats.mjs','utf8');
const anker="  'animal-polar-bear':['Fleisch']\n";if(!h.includes(anker))throw new Error('Anker in compatibleLegacy.food fehlt');
const add=Object.keys(E.diet).map(id=>`  '${id}':['${alt[id].replace(/'/g,"\\'")}']`).join(',\n');
h=h.replace(anker,"  'animal-polar-bear':['Fleisch'],\n"+add+"\n");fs.writeFileSync(W+'/app/world-game-habitats.mjs',h);
// 5. Antwortliste wächst nur; Mindestzahl im Test mitziehen
const fx=rd('tests/fixtures/welt-spiel-antworten.json');let neu=0;
for(const [id,d] of Object.entries(E.diet)){const l=fx.spiele.food[id];if(!l.includes(alt[id]))throw new Error('alte Antwort fehlt in der Liste: '+id);if(!l.includes(d)){l.push(d);neu++;}}
wr('tests/fixtures/welt-spiel-antworten.json',fx);
let t=fs.readFileSync(W+'/tests/welt-spiel-antworten.test.mjs','utf8');t=t.replace(/food:(\d+)/,(m,n)=>'food:'+(+n+neu));fs.writeFileSync(W+'/tests/welt-spiel-antworten.test.mjs',t);
// 6. Neue Texte in kat.json der Messskripte (T Tier, P Pflanze, M gemischt)
const kp='docs/entwurf/2026-11-30-tier-fallen-skripte/stufen-messung/kat.json';
if(E.kat&&fs.existsSync(W+'/'+kp)){const K=rd(kp);Object.assign(K,E.kat);wr(kp,K);}
console.log('angewendet: diet',Object.keys(E.diet).length,'Listen',Object.keys(E.nahrung).length,'aus PVN',(E.pvnMinus??[]).length,'neue Antworten',neu);
