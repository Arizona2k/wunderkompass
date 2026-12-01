// Fleisch-Paket 2, Entwurf 3: wendet entwurf-3.json auf eine Kopie an. Aufruf: node anwenden3.cjs <ordner> <entwurf-3.json>
// Neu gegenüber Entwurf 2: kartenAbsatz (paragraphs, alt → neu; dieselbe Änderung in animal-inquiries.json evidence,
// weil der Test animal-learning dort die Absätze wörtlich verlangt).
// Grundlage: anwenden.cjs aus Entwurf 1. Neu: Kartenquellen (auch app/animal-inquiries.json), Kartenzeilen mit beliebigem
// Label, „Profi vorerst nicht“ auch erweitern (pvnPlus, alphabetisch), Abbruch bei unbekannten oder doppelten Fallentexten.
// Jede JSON-Datei behält ihre eigene Einrückung (Stufen-Prüfung F2, Paket 1).
const fs=require('fs');const W=process.argv[2];const E=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const rd=p=>JSON.parse(fs.readFileSync(W+'/'+p,'utf8'));
const einrueckung=p=>fs.readFileSync(W+'/'+p,'utf8').split('\n')[1].match(/^ */)[0].length;
const wr=(p,o)=>{const ind=einrueckung(p);fs.writeFileSync(W+'/'+p,JSON.stringify(o,null,ind)+'\n');};
// 1. Katalog: diet, Kartenzeilen, Kartenquellen
const c=rd('app/world-catalog.json');const alt={};const tier=id=>{const t=c.find(x=>x.id===id);if(!t)throw new Error('kein Tier '+id);return t;};
for(const [id,d] of Object.entries(E.diet)){const t=tier(id);alt[id]=t.animal.diet;t.animal.diet=d;}
for(const [id,z] of Object.entries(E.kartenText??{})){const t=tier(id);for(const [label,text] of Object.entries(z)){const f=t.facts.find(x=>x.label===label);if(!f)throw new Error(id+': keine Zeile '+label);f.text=text;}}
for(const [id,qs] of Object.entries(E.quellen??{})){const t=tier(id);for(const q of qs){if(t.sources.some(s=>s.url===q.url))throw new Error(id+': Quelle schon da '+q.url);t.sources.push(q);}}
const absatzGeaendert=[];
for(const [id,l] of Object.entries(E.kartenAbsatz??{})){const t=tier(id);for(const {alt:a,neu:n} of l){const i=t.paragraphs.indexOf(a);if(i<0)throw new Error(id+': kein Absatz „'+a+'“');t.paragraphs[i]=n;absatzGeaendert.push([id,a,n]);}}
wr('app/world-catalog.json',c);
if(absatzGeaendert.length){const I=rd('app/animal-inquiries.json');for(const [id,a,n] of absatzGeaendert){const e=I.entries.find(x=>x.id===id);const ev=e?.evidence.find(x=>x.text===a);if(!ev)throw new Error(id+': kein evidence-Text „'+a+'“');ev.text=n;}wr('app/animal-inquiries.json',I);}
// 1b. Neue Kartenquelle auch in animal-inquiries.json (Unit-Test animal-learning: sourceUrls gleich den Kartenquellen)
if(E.quellen){const I=rd('app/animal-inquiries.json');for(const [id,qs] of Object.entries(E.quellen)){const e=I.entries.find(x=>x.id===id);if(!e)throw new Error('kein Inquiry-Eintrag '+id);for(const q of qs)e.sourceUrls.push(q.url);}wr('app/animal-inquiries.json',I);}
// 2. Fallen: einzelne Stufen ersetzen; „Profi vorerst nicht“ anpassen
const F=rd('app/world-game-tier-fallen.json');
for(const [id,v] of Object.entries(E.nahrung)){if(!F.nahrung[id])throw new Error('keine Fallen '+id);for(const st of ['entdecker','profi'])if(v[st])F.nahrung[id][st]=v[st];}
const vorher=F.profiVorerstNicht.nahrung.length;
F.profiVorerstNicht.nahrung=F.profiVorerstNicht.nahrung.filter(id=>!(E.pvnMinus??[]).includes(id));
if(vorher-F.profiVorerstNicht.nahrung.length!==(E.pvnMinus??[]).length)throw new Error('pvnMinus: Tier stand nicht in der Liste');
for(const id of E.pvnPlus??[]){if(F.profiVorerstNicht.nahrung.includes(id))throw new Error('pvnPlus: schon in der Liste '+id);F.profiVorerstNicht.nahrung.push(id);}
F.profiVorerstNicht.nahrung.sort();
// Jeder Fallentext muss die Antwort eines anderen Tiers sein (Weg A), keine Liste doppelt
const texte=new Set(c.filter(x=>x.animal).map(x=>x.animal.diet));
for(const [id,v] of Object.entries(F.nahrung))for(const st of ['entdecker','profi']){const l=v[st];if(new Set(l).size!==l.length)throw new Error(id+' '+st+': doppelt');for(const x of l)if(!texts(x))throw new Error(id+' '+st+': kein Tiertext „'+x+'“');}
function texts(x){return texte.has(x);}
wr('app/world-game-tier-fallen.json',F);
// 3. Auflösungen
const A=rd('app/world-game-tier-aufloesung.json');for(const [id,v] of Object.entries(E.aufloesung))Object.assign(A.tiere[id],v);wr('app/world-game-tier-aufloesung.json',A);
// 4. Alias: alte richtige Antwort bleibt richtig (compatibleLegacy.food), hinten anhängen
let h=fs.readFileSync(W+'/app/world-game-habitats.mjs','utf8');
const anker="  'animal-polar-bear':['Fleisch']\n";if(!h.includes(anker))throw new Error('Anker in compatibleLegacy.food fehlt');
for(const id of Object.keys(E.diet))if(h.includes("  '"+id+"':[")&&h.indexOf("  '"+id+"':[",h.indexOf(' food:{'))>0)throw new Error('Alias-Schlüssel gibt es in food schon: '+id);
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
console.log('Absätze',absatzGeaendert.length);console.log('angewendet: diet',Object.keys(E.diet).length,'Listen',Object.keys(E.nahrung).length,'aus PVN',(E.pvnMinus??[]).length,'in PVN',(E.pvnPlus??[]).length,'neue Antworten',neu,'neue Quellen',Object.values(E.quellen??{}).flat().length);
