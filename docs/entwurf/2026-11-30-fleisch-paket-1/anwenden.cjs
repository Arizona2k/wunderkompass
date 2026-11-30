// Wendet entwurf.json auf eine Kopie an. Aufruf: node anwenden.cjs <kopie> <entwurf.json>
const fs=require('fs');const W=process.argv[2];const E=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const rd=p=>JSON.parse(fs.readFileSync(W+'/'+p,'utf8'));const wr=(p,o,ind)=>fs.writeFileSync(W+'/'+p,JSON.stringify(o,null,ind)+'\n');
// Katalog: nur diet
const kraw=fs.readFileSync(W+'/app/world-catalog.json','utf8');const c=JSON.parse(kraw);
for(const [id,d] of Object.entries(E.diet)){const t=c.find(x=>x.id===id);t.animal.diet=d;}
const ind=kraw.startsWith('[\n  ')?2:(kraw.startsWith('[\n ')?1:0);wr('app/world-catalog.json',c,ind||undefined);
// Fallen
const F=rd('app/world-game-tier-fallen.json');
for(const [id,v] of Object.entries(E.nahrung)){for(const st of ['entdecker','profi'])if(v[st])F.nahrung[id][st]=v[st];}
if(E.pvnPlus)F.profiVorerstNicht.nahrung=[...F.profiVorerstNicht.nahrung,...E.pvnPlus].sort();
wr('app/world-game-tier-fallen.json',F,1);
// Auflösung
const A=rd('app/world-game-tier-aufloesung.json');for(const [id,v] of Object.entries(E.aufloesung))Object.assign(A.tiere[id],v);wr('app/world-game-tier-aufloesung.json',A,1);
// Alias
let h=fs.readFileSync(W+'/app/world-game-habitats.mjs','utf8');
const add=Object.entries(E.legacyFood).map(([id,a])=>`  '${id}':${JSON.stringify(a).replace(/"/g,"'")}`).join(',\n');
h=h.replace("  'animal-hedgehog':['Kleine wirbellose Tiere']\n","  'animal-hedgehog':['Kleine wirbellose Tiere'],\n"+add+"\n");fs.writeFileSync(W+'/app/world-game-habitats.mjs',h);
// Fixture
const fx=rd('tests/fixtures/welt-spiel-antworten.json');let neu=0;for(const id of Object.keys(E.diet)){const l=fx.spiele.food[id];if(!l.includes(E.diet[id])){l.push(E.diet[id]);neu++;}}wr('tests/fixtures/welt-spiel-antworten.json',fx,1);
let t=fs.readFileSync(W+'/tests/welt-spiel-antworten.test.mjs','utf8');t=t.replace(/food:(\d+)/,(m,n)=>'food:'+(+n+neu));fs.writeFileSync(W+'/tests/welt-spiel-antworten.test.mjs',t);
let r=fs.readFileSync(W+'/tests/ratemuster.test.mjs','utf8');r=r.replace(/  \/\/ „Verschiedene … Nahrung“[\s\S]*?'welt:food:profi': \['fleisch'\],\n/,'');fs.writeFileSync(W+'/tests/ratemuster.test.mjs',r);
console.log('angewendet, neue Fixture-Antworten',neu);
