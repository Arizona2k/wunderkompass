import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';

export function measureBuild(dir){
 const manifest=JSON.parse(fs.readFileSync(path.join(dir,'.vite/manifest.json'),'utf8'));
 const visited=new Set(),js=new Set(),css=new Set();
 function visit(key){if(visited.has(key))return;visited.add(key);const m=manifest[key];if(!m)throw Error('Missing manifest import: '+key);js.add(m.file);for(const c of m.css??[])css.add(c);for(const i of m.imports??[])visit(i);}
 const entries=Object.keys(manifest).filter(k=>manifest[k].isEntry);if(entries.length!==1)throw Error('Expected exactly one application entry');visit(entries[0]);
 const size=(files,gzip=false)=>[...files].reduce((total,f)=>{const data=fs.readFileSync(path.join(dir,f));return total+(gzip?gzipSync(data).length:data.length);},0);
 const allJs=fs.readdirSync(path.join(dir,'assets')).filter(f=>f.endsWith('.js')).map(f=>'assets/'+f);
 const journeyData=fs.readdirSync(path.join(dir,'assets')).filter(f=>/^journey-inquiries-.*\.json$/.test(f)).map(f=>'assets/'+f);if(journeyData.length!==1)throw Error('One current journey inquiry payload required');
 // Schriften (Bauplan Schritt 2, E6): genau sechs Dateien, sonst gälte ein fehlendes url() als bestanden (Vite warnt nur).
 // Start = die drei latin-Dateien (Textschrift 500 und 700, Bricolage); latin-ext lädt nur bei Bedarf.
 const fonts=fs.readdirSync(path.join(dir,'assets')).filter(f=>f.endsWith('.woff2')).map(f=>'assets/'+f);if(fonts.length!==6)throw Error('Genau sechs Schriftdateien erwartet, gefunden: '+fonts.length);
 const startFonts=fonts.filter(f=>/^assets\/(wk-text|bricolage-grotesque)-latin-(?!ext)/.test(f));if(startFonts.length!==3)throw Error('Genau drei Start-Schriftdateien erwartet, gefunden: '+startFonts.length);
 return {fontBytes:size(fonts),fontBytesStart:size(startFonts),journeyInquiryBytes:size(journeyData),journeyInquiryGzipBytes:size(journeyData,true),entryJsBytes:size(js),entryJsGzipBytes:size(js,true),entryCssBytes:size(css),entryCssGzipBytes:size(css,true),totalJsBytes:size(allJs),totalJsGzipBytes:size(allJs,true),largestJsBytes:Math.max(...allJs.map(f=>fs.statSync(path.join(dir,f)).size)),worldGeometryBytes:fs.statSync(path.join(dir,'world.json')).size,entryFiles:[...js],cssFiles:[...css]};
}
export function violations(metrics,budgets){return Object.entries(budgets).filter(([key,max])=>!Number.isFinite(metrics[key])||metrics[key]>max).map(([key,max])=>({metric:key,actual:metrics[key],maximum:max}));}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const budgets=JSON.parse(fs.readFileSync('performance-budgets.json','utf8'));
 const metrics=measureBuild('dist'),failures=violations(metrics,budgets.build);
 fs.mkdirSync('.qa-output',{recursive:true});fs.writeFileSync('.qa-output/performance-build.json',JSON.stringify({status:failures.length?'failed':'passed',metrics,budgets:budgets.build,failures},null,2)+'\n');
 console.log('Performance build budgets',JSON.stringify(metrics));
 if(failures.length){console.error('Performance budget exceeded',failures);process.exitCode=1;}
}
