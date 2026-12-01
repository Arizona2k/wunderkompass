// Prüft die Futter-Tipps gegen alle diet ihrer Futterart (auch „Profi vorerst nicht“), ohne Groß- und Kleinschreibung.
// a) wörtlich (Plan E9): steht eine Antwort ganz im Tipp?  b) Wortstämme (nur zur Info): teilt der Tipp ein Wort (ab 4 Buchstaben, Stamm 6) mit einer Antwort?
// Aufruf: node tipp-pruefen.cjs <ordner> <entwurf-3.json>
const fs=require('fs');const W=process.argv[2];const T=JSON.parse(fs.readFileSync(process.argv[3],'utf8')).tipp;
const c=require(W+'/app/world-catalog.json');const fg=new Map(require(W+'/app/world-game-food-data.json').entries.map(e=>[e.id,e.comparison]));
const pvn=new Set(require(W+'/app/world-game-tier-fallen.json').profiVorerstNicht.nahrung);
const sup=fs.readFileSync(W+'/app/world-game-support.mjs','utf8');const food=sup.match(/ food:'([^']*)'/)[1];
const tipps={plant:T.plant,mixed:T.mixed,'hints.food (alle)':food};
const woerter=s=>s.toLocaleLowerCase('de').split(/[^a-zäöüß]+/).filter(w=>w.length>=4);
for(const [art,tipp] of Object.entries(tipps)){const tiere=c.filter(t=>t.animal&&(art.startsWith('hints')||fg.get(t.id)===art));
 console.log(`\n${art}: „${tipp}“ (${tipp.length} Zeichen) gegen ${tiere.length} Tiere (davon ${tiere.filter(t=>pvn.has(t.id)).length} PVN)`);
 const tl=tipp.toLocaleLowerCase('de');let n=0;
 for(const t of tiere){const d=t.animal.diet;const wort=tl.includes(d.toLocaleLowerCase('de'));
  const stamm=woerter(d).filter(w=>woerter(tipp).some(x=>x.slice(0,6)===w.slice(0,6)));
  if(wort)n++;console.log(`  ${wort?'WÖRTLICH ':'ok       '} ${t.id.replace('animal-','')}${pvn.has(t.id)?' [PVN]':''}: „${d}“${stamm.length?'  | gleicher Wortstamm: '+stamm.join(', '):''}`);}
 console.log(`  → wörtlich enthalten: ${n}`);}
