const fs=require('fs');const [,,P,variante]=process.argv;
const f=JSON.parse(fs.readFileSync(P+'/app/world-game-tier-fallen.json','utf8'));
const neu=require('./neu-nahrung.cjs');
for(const [id,l] of Object.entries(neu))f.nahrung[id].profi=l;
const lr=require('./neu-lebensraum.cjs');for(const [id,v] of Object.entries(lr))for(const s of Object.keys(v))f.lebensraum[id][s]=v[s];
fs.writeFileSync(P+'/app/world-game-tier-fallen.json',JSON.stringify(f,null,1)+'\n');
if(variante==='kurz'){const c=JSON.parse(fs.readFileSync(P+'/app/world-catalog.json','utf8'));for(const t of c){if(t.id==='animal-red-fox')t.animal.diet='Mäuse, Würmer und Beeren';if(t.id==='animal-raccoon')t.animal.diet='Früchte, Nüsse und Krebse';}fs.writeFileSync(P+'/app/world-catalog.json',JSON.stringify(c,null,2)+'\n');}
console.log('ok');
