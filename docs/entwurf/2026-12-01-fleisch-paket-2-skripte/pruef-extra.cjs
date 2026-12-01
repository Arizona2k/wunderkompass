// Zusatzprüfungen für den Entwurf: R5-Wörter auf Entdecker, Oberbegriffe je Liste, Bambus/Eukalyptus-Anteil, „Als erwachsenes …“,
// Wörter, die nur in der richtigen Antwort stehen (Profi, je Tier), Aufzählung als einzige Form (Entdecker). Aufruf: node pruef-extra.cjs <ordner>
const W=process.argv[2];const c=require(W+'/app/world-catalog.json'),FF=require(W+'/app/world-game-tier-fallen.json'),F=FF.nahrung;
const pvn=new Set(FF.profiVorerstNicht.nahrung);const tiere=c.filter(x=>x.animal);
function combos(a,k){const r=[];const f=(s,i)=>{if(s.length===k){r.push(s);return}for(let j=i;j<a.length;j++)f([...s,a[j]],j+1)};f([],0);return r}
const R5=/plankton|wirbellos|bodentiere|krill|raupen:/i;
const OBER=new Set(['Pflanzen','Pflanzliches Material','Blätter und andere Pflanzenteile','Gräser und andere Pflanzen','Vorwiegend Pflanzen','Als erwachsenes Tier vor allem Pflanzen','Gräser und kleine Pflanzen']);
let be=0,ae=0,aeL=0,r5=[],ober=[];
for(const t of tiere){const e=F[t.id].entdecker;if(e.includes('Als erwachsenes Tier vor allem Pflanzen'))aeL++;
 for(const x of e)if(R5.test(x))r5.push(t.id+': '+x);
 for(const st of ['entdecker','profi']){const n=F[t.id][st].filter(x=>OBER.has(x)).length;if(n>1&&(st==='entdecker'||!pvn.has(t.id)))ober.push(st+' '+t.id+': '+n);}
 const cs=combos(e,2);be+=cs.filter(cc=>cc.some(x=>x==='Bambus'||x==='Eukalyptusblätter')).length/cs.length;ae+=cs.filter(cc=>cc.includes('Als erwachsenes Tier vor allem Pflanzen')).length/cs.length;}
console.log('Entdecker-Aufgaben mit Bambus/Eukalyptus',(100*be/tiere.length).toFixed(1)+' %','| mit „Als erwachsenes …“',(100*ae/tiere.length).toFixed(1)+' %','| Listen mit „Als erwachsenes …“',aeL);
console.log('R5-Wörter auf Entdecker (Falle):',r5.join('; ')||'-');console.log('mehr als ein Pflanzen-Oberbegriff:',ober.join('; ')||'-');
// Wort nur in der richtigen Antwort (Profi, gespielt)
const woerter=s=>new Set(s.toLocaleLowerCase('de').split(/[^a-zäöüß]+/).filter(w=>w.length>=3&&!['und','auch','vor','allem','andere','als','tier','nach','je','vom','von'].includes(w)));
const nurRichtig=[];for(const t of tiere.filter(t=>!pvn.has(t.id))){const r=t.animal.diet,cs=combos(F[t.id].profi,3);const anteil={};
 for(const cc of cs){const wf=new Set(cc.flatMap(x=>[...woerter(x)]));for(const w of woerter(r))if(!wf.has(w))anteil[w]=(anteil[w]??0)+1/cs.length;}
 const hoch=Object.entries(anteil).filter(([,a])=>a>0.25);if(hoch.length)nurRichtig.push(t.id.replace('animal-','')+': '+hoch.map(([w,a])=>w+' '+Math.round(100*a)+'%').join(', '));}
console.log('Profi, Wort nur in der richtigen Antwort (über 25 % der Runden):');console.log(' '+nurRichtig.join('\n '));
// Aufzählung (Komma oder „und“) als einzige auf Entdecker
const liste=s=>/,| und /.test(s);const auf=[];for(const t of tiere){const r=t.animal.diet;if(!liste(r))continue;const cs=combos(F[t.id].entdecker,2);const a=cs.filter(cc=>cc.every(x=>!liste(x))).length/cs.length;if(a>0.34)auf.push(t.id.replace('animal-','')+' '+Math.round(100*a)+'%');}
console.log('Entdecker, richtige Antwort einzige Aufzählung über 33 %:',auf.join(', ')||'-');
