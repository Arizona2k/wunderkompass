import {readFileSync} from 'node:fs';
import {relative,resolve,sep} from 'node:path';
import type {Plugin} from 'vite';
import {arbeitsordner,ordnung,teileAbgleich} from '../scripts/css-reihenfolge.mjs';

// Abgleich der statischen CSS-Prüfung (scripts/css-reihenfolge.mjs, tests/css-reihenfolge.test.mjs) mit dem echten Build.
// Der Unit-Test liest den Importgraph selbst. Baute Vite anders (andere Auflösung, neues Plugin, anderer Chunk-Schnitt),
// wäre der Test blind. Darum liest der Build Vites Listen so, wie Vite die Stylesheets setzt (erst das CSS der
// importierten Chunks, dann das eigene, je Chunk in Modulreihenfolge): für die erste Seite gegen
// tests/fixtures/start-paket.json, für jeden nachgeladenen Teil gegen das Modell (`teileAbgleich`). Bei einer Abweichung
// hält der Build an.
type Teil={type:string;imports?:readonly string[];moduleIds?:readonly string[];isDynamicEntry?:boolean;facadeModuleId?:string|null};

const appPfad=(root:string,pfad:string)=>relative(root,pfad).split(sep).join('/');

// CSS-Dateien der App ab einem Chunk, in Vites Reihenfolge (tests/css-reihenfolge.test.mjs prüft das an einem Schein-Bundle).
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
   const datei=appPfad(root,pfad);
   if(!css.includes(datei))css.push(datei);
  }
 };
 besuche(einstieg);
 return css;
}

// Je nachgeladenem Teil der App (Datei, die `import('…')` lädt) das CSS, das Vite beim ersten Öffnen anhängt: was der
// Chunk und seine Importe mitbringen, ohne das schon geladene CSS der ersten Seite.
export function nachgeladenCss(bundle:Record<string,Teil>,root:string,start:readonly string[]):Map<string,string[]>{
 const teile=new Map<string,string[]>();
 for(const [datei,teil] of Object.entries(bundle)){
  const fassade=teil.facadeModuleId?.split('?')[0];
  if(teil.type!=='chunk'||!teil.isDynamicEntry||!fassade||fassade.startsWith('\0')||fassade.includes('/node_modules/'))continue;
  teile.set(appPfad(root,fassade),startCss(bundle,datei,root).filter(css=>!start.includes(css)));
 }
 return teile;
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
   const abweichungen=teileAbgleich(ordnung(arbeitsordner(root)),nachgeladenCss(bundle,root,css));
   if(abweichungen.length)this.error([
    'Nachgeladene Teile: Vite setzt das CSS anders, als scripts/css-reihenfolge.mjs annimmt (chunkModell).',
    ...abweichungen,
    'Erst das Modell angleichen: sonst sehen der Unit-Test, `--nachgeladen` und `--sieger` falsche Reihenfolgen.',
    // Schlussprüfung W, B1: Das Modell liest alle Code-Dateien, Vite nur, was ein Einstieg erreicht.
    'Lädt nur das Modell einen Teil nach, kann auch die Datei mit dem import() unbenutzt sein (von keinem Einstieg erreichbar): dann sie entfernen.',
   ].join('\n'));
  },
 };
}
