import {readFileSync} from 'node:fs';
import {relative,resolve,sep} from 'node:path';
import type {Plugin} from 'vite';

// Abgleich der statischen CSS-Prüfung (scripts/css-reihenfolge.mjs, tests/css-reihenfolge.test.mjs) mit dem echten Build.
// Der Unit-Test liest den Importgraph selbst. Baute Vite das Startpaket anders (andere Auflösung, neues Plugin, anderer
// Chunk-Schnitt), wäre der Test blind. Darum liest der Build Vites Liste so, wie Vite die Stylesheets in index.html setzt
// (erst das CSS der importierten Chunks, dann das eigene, je Chunk in Modulreihenfolge), und hält bei einer Abweichung
// von tests/fixtures/start-paket.json an.
type Teil={type:string;imports?:readonly string[];moduleIds?:readonly string[]};

// CSS-Dateien der App im Startpaket, in Vites Reihenfolge (tests/css-reihenfolge.test.mjs prüft das an einem Schein-Bundle).
export function startCss(bundle:Record<string,Teil>,einstieg:string,root:string):string[]{
 const gesehen=new Set<string>(),css:string[]=[];
 const besuche=(datei:string)=>{
  const teil=bundle[datei];
  if(!teil||teil.type!=='chunk'||gesehen.has(datei))return;
  gesehen.add(datei);
  (teil.imports??[]).forEach(besuche);
  for(const id of teil.moduleIds??[]){
   const pfad=id.split('?')[0];
   if(!pfad.endsWith('.css')||pfad.startsWith('\0')||pfad.includes('/node_modules/'))continue;
   const datei=relative(root,pfad).split(sep).join('/');
   if(!css.includes(datei))css.push(datei);
  }
 };
 besuche(einstieg);
 return css;
}

export function startPaket():Plugin{
 const root=process.cwd();
 return {
  name:'start-paket',
  apply:'build',
  generateBundle(_,bundle){
   if(this.environment.name!=='client')return;
   const einstiege=Object.values(bundle).filter(teil=>teil.type==='chunk'&&teil.isEntry);
   if(einstiege.length!==1)this.error(`Startpaket: ${einstiege.length} Einstiege statt einem; scripts/css-reihenfolge.mjs kennt nur migration/main.tsx`);
   const css=startCss(bundle,einstiege[0].fileName,root);
   const fest:string[]=JSON.parse(readFileSync(resolve(root,'tests/fixtures/start-paket.json'),'utf8')).css;
   if(JSON.stringify(css)!==JSON.stringify(fest))this.error([
    'Startpaket: Vite setzt das CSS der ersten Seite anders als tests/fixtures/start-paket.json.',
    `Vite:    ${css.join(', ')}`,
    `Fixture: ${fest.join(', ')}`,
    'Zeigt `node scripts/css-reihenfolge.mjs` dieselbe Abweichung, ist eine Datei gewandert: Kandidaten ansehen, dann `--schreiben`.',
    'Sonst liest das Skript den Importgraph anders als Vite: erst das Skript angleichen, sonst ist der Unit-Test blind.',
   ].join('\n'));
  },
 };
}
