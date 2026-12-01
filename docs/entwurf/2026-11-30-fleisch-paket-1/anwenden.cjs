// Wendet entwurf.json auf eine Kopie oder das Projekt an. Aufruf: node anwenden.cjs <ordner> <entwurf.json>
// Schreibt jede JSON-Datei mit ihrer eigenen Einrückung (Stufen-Prüfung F2: mit falscher Einrückung gäbe es rund 3300 Diff-Zeilen).
const fs=require('fs');const W=process.argv[2];const E=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const rd=p=>JSON.parse(fs.readFileSync(W+'/'+p,'utf8'));// Einrückung wie in der Datei (Zeile 2), damit der Diff klein bleibt.
const einrueckung=p=>fs.readFileSync(W+'/'+p,'utf8').split('\n')[1].match(/^ */)[0].length;
const wr=(p,o)=>{const ind=einrueckung(p);fs.writeFileSync(W+'/'+p,JSON.stringify(o,null,ind)+'\n');};
// Katalog: nur diet
const kraw=fs.readFileSync(W+'/app/world-catalog.json','utf8');const c=JSON.parse(kraw);
for(const [id,d] of Object.entries(E.diet)){const t=c.find(x=>x.id===id);t.animal.diet=d;}
// Kartenzeilen (z. B. „Was frisst es?“), nur wenn der Entwurf sie ändert
for(const [id,z] of Object.entries(E.kartenText??{})){const t=c.find(x=>x.id===id);for(const [label,text] of Object.entries(z)){const f=t.facts.find(x=>x.label===label);if(!f)throw new Error(id+': keine Zeile '+label);f.text=text;}}
wr('app/world-catalog.json',c);
// Fallen
const F=rd('app/world-game-tier-fallen.json');
for(const [id,v] of Object.entries(E.nahrung)){for(const st of ['entdecker','profi'])if(v[st])F.nahrung[id][st]=v[st];}
if(E.pvnPlus)F.profiVorerstNicht.nahrung=[...F.profiVorerstNicht.nahrung,...E.pvnPlus].sort();
wr('app/world-game-tier-fallen.json',F);
// Auflösung
const A=rd('app/world-game-tier-aufloesung.json');for(const [id,v] of Object.entries(E.aufloesung))Object.assign(A.tiere[id],v);wr('app/world-game-tier-aufloesung.json',A);
// Tipp je Spiel (world-game-support.mjs), nur wenn der Entwurf ihn ändert
for(const [spiel,text] of Object.entries(E.tipp??{})){const p=W+'/app/world-game-support.mjs';let s=fs.readFileSync(p,'utf8');const re=new RegExp("(\\n "+spiel+":')[^']*(',)");if(!re.test(s))throw new Error('Tipp '+spiel+' nicht gefunden');s=s.replace(re,(m,a,b)=>a+text+b);fs.writeFileSync(p,s);}
// Forschungsdaten (content/research/animals.json), nur wenn der Entwurf sie ändert und die Datei in der Kopie liegt
const fp=W+'/content/research/animals.json';
if(E.forschung&&fs.existsSync(fp)){const R=rd('content/research/animals.json');for(const [id,v] of Object.entries(E.forschung)){const t=R.animals.find(x=>x.id===id);if(!t)throw new Error('Forschung: kein '+id);Object.assign(t,v);}wr('content/research/animals.json',R);}
// Alias
let h=fs.readFileSync(W+'/app/world-game-habitats.mjs','utf8');
const add=Object.entries(E.legacyFood).map(([id,a])=>`  '${id}':${JSON.stringify(a).replace(/"/g,"'")}`).join(',\n');
h=h.replace("  'animal-hedgehog':['Kleine wirbellose Tiere']\n","  'animal-hedgehog':['Kleine wirbellose Tiere'],\n"+add+"\n");fs.writeFileSync(W+'/app/world-game-habitats.mjs',h);
// Fixture
const fx=rd('tests/fixtures/welt-spiel-antworten.json');let neu=0;for(const id of Object.keys(E.diet)){const l=fx.spiele.food[id];if(!l.includes(E.diet[id])){l.push(E.diet[id]);neu++;}}wr('tests/fixtures/welt-spiel-antworten.json',fx);
let t=fs.readFileSync(W+'/tests/welt-spiel-antworten.test.mjs','utf8');t=t.replace(/food:(\d+)/,(m,n)=>'food:'+(+n+neu));fs.writeFileSync(W+'/tests/welt-spiel-antworten.test.mjs',t);
let r=fs.readFileSync(W+'/tests/ratemuster.test.mjs','utf8');r=r.replace(/  \/\/ „Verschiedene … Nahrung“[\s\S]*?'welt:food:profi': \['fleisch'\],\n/,'');fs.writeFileSync(W+'/tests/ratemuster.test.mjs',r);
console.log('angewendet, neue Fixture-Antworten',neu);
