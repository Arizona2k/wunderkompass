const W=process.argv[2], fallenPath=process.argv[3]||W+'/app/world-game-tier-fallen.json', art=process.argv[4]||'nahrung';
const c=require(W+'/app/world-catalog.json'),f=require(fallenPath);
const feld=art==='nahrung'?'diet':'habitat';
const tiere=c.filter(x=>x.animal);
const MARK=/\b(auch|vor allem|vorwiegend|je nach|verschiedene|als erwachsenes)\b/i;
const form=s=>MARK.test(s)?'misch':(/,| und |;/.test(s)?'paar':'eins');
function combos(a,k){const r=[];const f=(s,i)=>{if(s.length===k){r.push(s);return}for(let j=i;j<a.length;j++)f([...s,a[j]],j+1)};f([],0);return r}
let tot={n:0,lang:0,kurz:0,formEinzig:0};const use={};
const rows=[];
for(const t of tiere){const r=t.animal[feld],L=f[art][t.id].profi;for(const x of L)use[x]=(use[x]||0)+1;
 let n=0,lang=0,kurz=0,fe=0;
 for(const k of combos(L,3)){const a=[r,...k],len=a.map(x=>x.length),m=Math.max(...len),mi=Math.min(...len);n++;
  if(r.length===m&&len.filter(x=>x===m).length===1)lang++;if(r.length===mi&&len.filter(x=>x===mi).length===1)kurz++;
  const fr=form(r);if(fr!=='eins'&&k.every(x=>form(x)!==fr))fe++;}
 tot.n+=n;tot.lang+=lang/n;tot.kurz+=kurz/n;tot.formEinzig+=fe/n;
 rows.push([t.title.padEnd(30),form(r).padEnd(5),String(Math.round(100*lang/n)).padStart(4)+'% lang',String(Math.round(100*kurz/n)).padStart(4)+'% kurz',String(Math.round(100*fe/n)).padStart(4)+'% formEinzig','|',r].join(' '));}
console.log(rows.join('\n'));
const N=tiere.length;console.log('\nMittel je Tier: lang',(100*tot.lang/N).toFixed(1)+'%','kurz',(100*tot.kurz/N).toFixed(1)+'%','Form einzig',(100*tot.formEinzig/N).toFixed(1)+'%');
console.log('\nProfi-Nutzung je Falle:');console.log(Object.entries(use).sort((a,b)=>b[1]-a[1]).map(([k,v])=>v+'  '+k).join('\n'));
