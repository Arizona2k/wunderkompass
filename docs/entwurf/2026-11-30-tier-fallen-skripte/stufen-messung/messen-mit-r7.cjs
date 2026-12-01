// Messung Tier-Fallen Futter, beachtet "Profi vorerst nicht". Aufruf: node messen-mit-r7.cjs <ordner>; kat.json liegt neben dem Skript (in einer Messkopie den ganzen Ordner mitkopieren) oder steht in KAT=<pfad>.
const W=process.argv[2];const c=require(W+'/app/world-catalog.json'),FF=require(W+'/app/world-game-tier-fallen.json'),F=FF.nahrung;
const fg=new Map(require(W+'/app/world-game-food-data.json').entries.map(e=>[e.id,e.comparison])),hg=new Map(require(W+'/app/world-game-habitat-data.json').entries.map(e=>[e.id,e.comparison]));
const pvn=new Set(FF.profiVorerstNicht?.nahrung??[]);const tiere=c.filter(x=>x.animal);
const K=require(process.env.KAT || __dirname+'/kat.json');
// Unbekannte Texte würden alle als dieselbe Art zählen (Stufen-Prüfung Fleisch-Paket 1): dann abbrechen.
const unbekannt=[...new Set(Object.values(F).flatMap(v=>[...v.entdecker,...v.profi]).concat(tiere.map(t=>t.animal.diet)))].filter(x=>!(x in K));
if(unbekannt.length){console.error('Texte fehlen in kat.json (T Tier, P Pflanze, M gemischt):',unbekannt);process.exit(1);}
function combos(a,k){const r=[];const f=(s,i)=>{if(s.length===k){r.push(s);return}for(let j=i;j<a.length;j++)f([...s,a[j]],j+1)};f([],0);return r}
const besitzer=x=>tiere.filter(o=>o.animal.diet===x);
const andereArt=(t,x)=>besitzer(x).every(o=>fg.get(o.id)!==fg.get(t.id));
const nurWasser=(t,x)=>hg.get(t.id)==='land'&&besitzer(x).every(o=>hg.get(o.id)==='water');
const nurLand=(t,x)=>hg.get(t.id)==='water'&&besitzer(x).every(o=>hg.get(o.id)==='land');
const form=s=>/^(Vor allem|Vorwiegend|Als erwachsenes)/.test(s)?'va':(/,| und /.test(s)?'liste':'einfach');
const woerter=s=>new Set(s.toLocaleLowerCase('de').split(/[^a-zäöüß]+/).filter(w=>w.length>=3&&!['und','auch','vor','allem','andere','als','tier','nach','je'].includes(w)));
const pct=x=>(100*x).toFixed(1)+'%';
for(const st of ['entdecker','profi']){
 const k=st==='profi'?3:2;const gesp=tiere.filter(t=>st==='entdecker'||!pvn.has(t.id));
 let L=0,Ku=0,Fo=0,OF=0,OFw=0,OFk=0;const immer=[],text={},wort={};const wasserAbk=[];
 for(const t of gesp){const r=t.animal.diet,cs=combos(F[t.id][st],k);let l=0,ku=0,fo=0,of=0,ofw=0,ofk=0;
  for(const cc of cs){const a=[r,...cc].map(x=>x.length),m=Math.max(...a),mi=Math.min(...a);
   if(r.length===m&&a.filter(x=>x===m).length===1)l++;if(r.length===mi&&a.filter(x=>x===mi).length===1)ku++;
   if(cc.every(x=>form(x)!==form(r)))fo++;
   if(cc.every(x=>andereArt(t,x)||nurWasser(t,x)))of++;
   if(cc.every(x=>andereArt(t,x)||nurWasser(t,x)||nurLand(t,x)))ofw++;
   if(cc.every(x=>K[x]!==K[r]))ofk++;
   // Wörter: in genau einer gezeigten Antwort
   const sh=[r,...cc],je=sh.map(woerter),alle=new Set(je.flatMap(w=>[...w]));
   for(const w of alle){const mit=sh.filter((_,i)=>je[i].has(w));if(mit.length!==1)continue;wort[w]??={n:0,r:0};wort[w].n+=1/cs.length;if(mit[0]===r)wort[w].r+=1/cs.length;}
  }
  const n=cs.length;L+=l/n;Ku+=ku/n;Fo+=fo/n;OF+=of/n;OFw+=ofw/n;OFk+=ofk/n;
  if(l===n)immer.push('immer längste: '+t.id);if(ku===n)immer.push('immer kürzeste: '+t.id);
  if(hg.get(t.id)==='water'&&st==='profi'&&ofw/n>of/n)wasserAbk.push(t.id.replace('animal-','')+' '+pct(ofw/n));
  text[r]??={r:0,f:0};text[r].r+=1;for(const x of F[t.id][st]){text[x]??={r:0,f:0};text[x].f+=k/F[t.id][st].length;}
 }
 const N=gesp.length;
 console.log(`\n== ${st} (${N} Tiere) längste ${pct(L/N)} kürzeste ${pct(Ku/N)} Form-einzig ${pct(Fo/N)} | ohneFW(Test) ${pct(OF/N)} | +Wasser-Abk ${pct(OFw/N)} | kat.json ${pct(OFk/N)}`);
 console.log(immer.join('\n'));if(st==='profi')console.log('Wasser-Abk. (Wassertiere):',wasserAbk.join(', ')||'-');
 console.log('Text-Quote (richtig, wenn er dasteht), ab 60 %:');
 for(const [x,v] of Object.entries(text).sort((a,b)=>b[1].r/(b[1].r+b[1].f)-a[1].r/(a[1].r+a[1].f))){const q=v.r/(v.r+v.f);if(q>=0.6)console.log('  ',pct(q),'r',v.r,'f',v.f.toFixed(2),x);}
 console.log('Wort-Quote (Wort nur in einer Antwort), Anteil>=3 %, Quote>=70 %:');
 for(const [w,v] of Object.entries(wort).sort((a,b)=>b[1].r/b[1].n-a[1].r/a[1].n)){const q=v.r/v.n,ant=v.n/N;if(q>=0.7&&ant>=0.03)console.log('  ',pct(q),'Anteil',pct(ant),w);}
}
// Nutzung je Fallentext in gespielten Profi-Listen
const nutz={};for(const t of tiere.filter(t=>!pvn.has(t.id)))for(const x of F[t.id].profi)nutz[x]=(nutz[x]??0)+1;
console.log('\nNutzung je Fallentext (gespielte Profi-Listen):');console.log(Object.entries(nutz).sort((a,b)=>b[1]-a[1]).map(([x,n])=>n+'× '+x).join('\n'));
// Überschneidung E/P
let ue=[];for(const t of tiere.filter(t=>!pvn.has(t.id))){const s=F[t.id].entdecker.filter(x=>F[t.id].profi.includes(x));if(s.length)ue.push(t.id.replace('animal-','')+': '+s.join(', '));}
console.log('\nÜberschneidung E/P (gespielt):',ue.join(' | ')||'-');
