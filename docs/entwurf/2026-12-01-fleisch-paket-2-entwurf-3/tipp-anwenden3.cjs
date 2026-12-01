// Nr. 28 mit E4/E5: Futter-Tipp je Futterart (nur Profi und Experte) in app/world-game-support.mjs einer Kopie.
// Aufruf: node tipp-anwenden3.cjs <ordner> <entwurf-3.json> (Texte aus dem Feld „tipp“)
const fs=require('fs');const p=process.argv[2]+'/app/world-game-support.mjs';const T=JSON.parse(fs.readFileSync(process.argv[3],'utf8')).tipp;if(!T?.plant||!T?.mixed)throw new Error('tipp fehlt');let s=fs.readFileSync(p,'utf8');
const imp="import fallen from './world-game-fallen.json' with {type:'json'};\n";
if(!s.includes(imp))throw new Error('Import-Anker fehlt');
s=s.replace(imp,imp+"import futterDaten from './world-game-food-data.json' with {type:'json'};\n");
const anker="/** @type {Record<string,string>} */\nconst recordHints={";
if(!s.includes(anker))throw new Error('Anker recordHints fehlt');
s=s.replace(anker,`// Futter-Tipp je Futterart, nur auf Profi und Experte (Fleisch-Paket 2, Nr. 28): Dort gehören die Fallen meist zur
// Futterart der richtigen Antwort (R3), und der Größen-Tipp schob Pflanzenfresser zu „Nektar und Pollen“. Entdecker behält
// hints.food: Dort haben die Fallen fast immer eine andere Futterart, ein Tipp je Futterart verriete die Lösung.
// Tierfresser und Monarchfalter („stages“) behalten hints.food. Kein Tipp nennt eine Antwort.
const FUTTERART=new Map(futterDaten.entries.map(row=>[row.id,row.comparison]));
/** @type {Record<string,string>} */
const FUTTER_TIPP={
 plant:${JSON.stringify(T.plant).replace(/"/g,"'")},
 mixed:${JSON.stringify(T.mixed).replace(/"/g,"'")}
};
`+anker);
const alt=" return hints[game]??'Vergleiche alle Hinweise, bevor du dich entscheidest.';\n}";
if(!s.includes(alt))throw new Error('Anker hints fehlt');
s=s.replace(alt," if(game==='food'&&(stufe==='profi'||stufe==='experte')){const tipp=FUTTER_TIPP[FUTTERART.get(item.id)??''];if(tipp)return tipp;}\n"+alt);
fs.writeFileSync(p,s);console.log('Tipp eingebaut');
