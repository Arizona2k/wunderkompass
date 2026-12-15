import {bookGeneContent} from './book-gene-index.mjs';
import {natureContent} from './nature-content-index.mjs';
import {bookStatisticsContent} from './book-statistics-index.mjs';
import {bookDigitalContent} from './book-digital-index.mjs';
import {bookAstronomyContent} from './book-astronomy-index.mjs';
import {bookEcologyContent} from './book-ecology-index.mjs';
import {bookRetainedContent} from './book-retained-index.mjs';
import {bookCellContent} from './book-cell-index.mjs';
import {bookMechanicsContent} from './book-mechanics-index.mjs';
import {bookLightContent} from './book-light-index.mjs';
import {bookWaterContent} from './book-water-index.mjs';
import {bookParticleContent} from './book-particle-index.mjs';
import {bookHeatContent} from './book-heat-index.mjs';
import {bookMeasurementContent} from './book-measurement-index.mjs';
import {journeyContent} from './journey-content-index.mjs';
import {worldPhotoIndex,corePhotoIds} from './world-photo-index.mjs';
import {sourceConstant as constant} from './source-constant.mjs';
import {homeMediaCheck} from './home-media.mjs';
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import crypto from 'node:crypto';import ts from 'typescript';
worldPhotoIndex(process.argv.includes('--check'));
const measurement=bookMeasurementContent(process.argv.includes('--check'));
const heat=bookHeatContent(process.argv.includes('--check'));
const light=bookLightContent(process.argv.includes('--check'));
const water=bookWaterContent(process.argv.includes('--check'));
const particle=bookParticleContent(process.argv.includes('--check'));
const mechanics=bookMechanicsContent(process.argv.includes('--check'));
const cell=bookCellContent(process.argv.includes('--check'));
const gene=bookGeneContent(process.argv.includes('--check'));
const statistics=bookStatisticsContent(process.argv.includes('--check'));
const digital=bookDigitalContent(process.argv.includes('--check'));
const astronomy=bookAstronomyContent(process.argv.includes('--check'));
const ecology=bookEcologyContent(process.argv.includes('--check'));
const retained=bookRetainedContent(process.argv.includes('--check'));

const root=process.cwd(),out=path.join(root,process.argv.includes('--check')?'.qa-output/content-check':'exports/content');fs.mkdirSync(out,{recursive:true});const cache=new Map();
function load(relative){let f=path.resolve(root,relative);if(!fs.existsSync(f)&&fs.existsSync(f+'.ts'))f+='.ts';if(!f.startsWith(path.join(root,'app')+path.sep))throw Error('Public data only');if(cache.has(f))return cache.get(f);if(f.endsWith('.json')){const v=JSON.parse(fs.readFileSync(f,'utf8'));cache.set(f,v);return v;}if(!['earth-data.ts','learning-data.ts','expanded-learning-data.ts','learning-overview.ts','quiz-data.ts','nature-data.ts','world-index.ts','solar-system-data.ts','planet-distances.ts'].includes(path.basename(f)))throw Error('Not a data module');const m={exports:{}};cache.set(f,m.exports);const js=ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;new vm.Script(js,{filename:f}).runInNewContext({module:m,exports:m.exports,require:s=>load(path.relative(root,path.resolve(path.dirname(f),s))),console},{timeout:6500});return m.exports;}
// Small generated Home projection of existing edges sharing a published route; no second editorial collection.
const canonicalTopics=JSON.parse(fs.readFileSync(path.join(root,'app/world-catalog.json'),'utf8'));
const graph=JSON.parse(fs.readFileSync(path.join(root,'app/world-connections.json'),'utf8')).connections;
const trails=constant('app/discovery-data.ts','DISCOVERY_CONNECTIONS'),trailIds=trails.map(t=>t.id);
if(new Set(trailIds).size!==trailIds.length)throw Error('Duplicate discovery trail');
const publishedIndex=JSON.parse(fs.readFileSync(path.join(root,'app/world-index.json'),'utf8')),publishedRoutes=constant('app/world-index.ts','WORLD_ROUTES');
// Die Startseite zeigt beide Karten einer Spur mit Bild; ohne Bild auf einer Seite bleibt die Verbindung nur auf der Wissenskarte.
// Mit dabei sind nur die Felder, die die Startseite liest (kind und checkedAt nicht: kleinere Startdatei).
const hasHomeMedia=homeMediaCheck();
const discoveryIndex=graph.flatMap(edge=>{
 const from=publishedIndex.find(t=>t.id===edge.fromId),to=publishedIndex.find(t=>t.id===edge.toId),curated=trails.find(t=>t.id===edge.id);
 const route=publishedRoutes.find(r=>r.id===curated?.routeId)??publishedRoutes.find(r=>r.topics.includes(edge.fromId)&&r.topics.includes(edge.toId));
 if(!from||!to||from.sensitive||to.sensitive||!route||!hasHomeMedia(from)||!hasHomeMedia(to))return [];
 return [{id:edge.id,fromId:edge.fromId,toId:edge.toId,why:edge.why,label:curated?.label??from.title+' & '+to.title,question:curated?.question??canonicalTopics.find(t=>t.id===from.id).question.prompt,routeId:route.id}];
});
for(const id of trailIds)if(discoveryIndex.filter(c=>c.id===id).length!==1)throw Error('Missing or ambiguous discovery connection '+id);
const discoveryIndexFile=path.join(root,'app/discovery-connections.json'),discoveryIndexText=JSON.stringify(discoveryIndex,null,2)+'\n';
if(process.argv.includes('--check')){if(fs.readFileSync(discoveryIndexFile,'utf8')!==discoveryIndexText)throw Error('Stale discovery connection projection');}
else fs.writeFileSync(discoveryIndexFile,discoveryIndexText);
// Reuse the existing lightweight metadata index, deriving photo questions from
// the canonical published article rather than keeping a second Home catalog.
const worldIndexFile=path.join(root,'app/world-index.json'),worldIndex=JSON.parse(fs.readFileSync(worldIndexFile,'utf8'));
const photoMetadata=JSON.parse(fs.readFileSync(path.join(root,'app/world-photos.json'),'utf8'));
const homeIndex=worldIndex.map(previous=>{
 const entry={...previous};delete entry.homeQuestion;delete entry.homePhoto;
 const topic=canonicalTopics.find(t=>t.id===entry.id);if(!topic)throw Error('Unknown canonical discovery topic '+entry.id);
 // The small overview/search projection follows the same canonical article.
 // Keep only metadata here; no duplicate paragraph or question collection.
 const metadata={id:topic.id,category:topic.category,title:topic.title,intro:topic.intro,aliases:topic.aliases,locations:topic.locations,image:topic.image,model:topic.model,group:topic.animal?.group,habitat:topic.animal?.habitat,date:topic.history?.date??topic.invention?.date,year:topic.history?.year??topic.invention?.year,field:topic.person?.field,lifespan:topic.person?.lifespan,sensitive:topic.history?.sensitive};
 for(const [field,value]of Object.entries(metadata)){if(value===undefined)delete entry[field];else entry[field]=value;}
 if(!entry.image||!photoMetadata[entry.image])return entry;
 // Fotodaten sofort für jede Karte mit Foto, auch heikle (seit PR #159 die Westerplatte). Ein Foto zeigen Kachel,
 // Kartenkopf und die Tagesentdeckung der Startseite (discoveryDay wählt aus allen Karten, auch heiklen, und
 // DiscoveryTopicMedia zeigt jedes image, vor der Zustimmung); das hängt an image, homePhoto macht es nur sofort
 // sichtbar. Die Startfrage bekommen nur Karten, die nicht heikel sind: Nur sie werden Startmotiv.
 const homePhoto=corePhotoIds.includes(entry.image)?undefined:photoMetadata[entry.image];
 if(entry.sensitive||topic.history?.sensitive)return {...entry,homePhoto};
 if(topic.image!==entry.image||typeof topic.question?.prompt!=='string'||!topic.question.prompt.trim())throw Error('Stale photo/question discovery metadata '+entry.id);
 return {...entry,homeQuestion:topic.question.prompt,homePhoto};
});
const homeIndexText=JSON.stringify(homeIndex,null,2)+'\n';
if(process.argv.includes('--check')){if(fs.readFileSync(worldIndexFile,'utf8')!==homeIndexText)throw Error('Stale canonical Home question projection');}
else fs.writeFileSync(worldIndexFile,homeIndexText);
const files=[];function write(name,value,sources){const b=JSON.stringify(value,null,2)+'\n';fs.writeFileSync(path.join(out,name),b);files.push({file:name,sources,entries:Array.isArray(value)?value.length:Object.keys(value).length,bytes:Buffer.byteLength(b),sha256:crypto.createHash('sha256').update(b).digest('hex')});}
write('people-illustrations.json',JSON.parse(fs.readFileSync('app/people-illustrations.json','utf8')).entries,['app/people-illustrations.json']);
write('people-inquiries.json',JSON.parse(fs.readFileSync('app/people-inquiries.json','utf8')).entries,['app/people-inquiries.json']);
write('animal-inquiries.json',JSON.parse(fs.readFileSync(path.join(root,'app/animal-inquiries.json'),'utf8')).entries,['app/animal-inquiries.json']);
const e=load('app/earth-data.ts'),l=load('app/learning-data.ts'),n=load('app/nature-data.ts'),w=load('app/world-index.ts');
const modelControls=Object.fromEntries(['water','geoscience','geology','habitats','landforms','coast','process'].map(family=>[family,constant('app/book-nature-'+family+'-figure.tsx','definitions')]));
const natureLearning=natureContent(process.argv.includes('--check'),{places:n.NATURE,words:l.GLOSSARY,modelControls});
write('nature-learning.json',Object.values(natureLearning),['app/nature-learning-content.json','app/nature-new-places.json','app/nature-data.ts','scripts/nature-content-index.mjs','app/nature-learning-index.json','app/nature-word-links.json','app/nature-place-links.json','app/nature-place-link-ids.json',...['water','geoscience','geology','habitats','landforms','coast','process'].map(family=>'app/book-nature-'+family+'-figure.tsx')]);
for(const [term,word] of Object.entries(measurement.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(word))throw Error('Measurement word projection mismatch '+term);
write('book-measurements.json',Object.entries(measurement.learning).map(([term,learning])=>({term,group:measurement.words[term][1],definition:measurement.words[term][2],...learning,sourceReadOn:measurement.sourceReadOn})),['app/book-measurement-content.json','app/book-measurement-integrity.json','app/book-measurement-word-index.json','app/book-measurement-topic-index.json','app/book-measure-math.mjs','app/book-measurement-validation.mjs','scripts/book-measurement-index.mjs']);
for(const [term,definition]of Object.entries(heat.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Heat word projection mismatch '+term);
for(const [question,definition]of Object.entries(heat.why))if(JSON.stringify(l.WHY_QUESTIONS.find(row=>row[0]===question))!==JSON.stringify(definition))throw Error('Heat why projection mismatch '+question);
write('book-heat.json',[...Object.entries(heat.learning).map(([term,learning])=>({kind:'word',term,definition:heat.words[term][2],...learning,sourceReadOn:heat.sourceReadOn})),...Object.entries(heat.whyLearning).map(([question,learning])=>({kind:'why',question,definition:heat.why[question][1],...learning,sourceReadOn:heat.sourceReadOn}))],['app/book-heat-content.json','app/book-heat-integrity.json','app/book-heat-index.json','app/book-heat-topic-index.json','app/book-heat-validation.mjs','scripts/book-heat-index.mjs']);
for(const [term,definition]of Object.entries(light.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Light word projection mismatch '+term);
for(const [question,definition]of Object.entries(light.why))if(JSON.stringify(l.WHY_QUESTIONS.find(row=>row[0]===question))!==JSON.stringify(definition))throw Error('Light why projection mismatch '+question);
write('book-light.json',[...Object.entries(light.learning).map(([term,learning])=>({kind:'word',term,definition:light.words[term][2],...learning,sourceReadOn:light.sourceReadOn})),...Object.entries(light.whyLearning).map(([question,learning])=>({kind:'why',question,definition:light.why[question][1],...learning,sourceReadOn:light.sourceReadOn}))],['app/book-light-content.json','app/book-light-integrity.json','app/book-light-index.json','app/book-light-topic-index.json','app/book-light-word-link-index.json','app/book-light-validation.mjs','scripts/book-light-index.mjs']);
for(const [term,definition]of Object.entries(water.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Water word projection mismatch '+term);
for(const [question,definition]of Object.entries(water.why))if(JSON.stringify(l.WHY_QUESTIONS.find(row=>row[0]===question))!==JSON.stringify(definition))throw Error('Water why projection mismatch '+question);
write('book-water.json',[...Object.entries(water.learning).map(([term,learning])=>({kind:'word',term,definition:water.words[term][2],...learning,sourceReadOn:water.sourceReadOn})),...Object.entries(water.whyLearning).map(([question,learning])=>({kind:'why',question,definition:water.why[question][1],...learning,sourceReadOn:water.sourceReadOn}))],['app/book-water-content.json','app/book-water-integrity.json','app/book-water-index.json','app/book-water-topic-index.json','app/book-water-word-link-index.json','app/book-water-validation.mjs','scripts/book-water-index.mjs']);

for(const [term,definition]of Object.entries(particle.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Particle word projection mismatch '+term);
write('book-particle.json',Object.entries(particle.learning).map(([term,learning])=>({kind:'word',term,definition:particle.words[term][2],...learning,sourceReadOn:particle.sourceReadOn})),['app/book-particle-content.json','app/book-particle-integrity.json','app/book-particle-index.json','app/book-particle-topic-index.json','app/book-particle-word-link-index.json','app/book-particle-validation.mjs','scripts/book-particle-index.mjs']);

for(const [term,definition]of Object.entries(mechanics.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Mechanics word projection mismatch '+term);
for(const [question,definition]of Object.entries(mechanics.why))if(JSON.stringify(l.WHY_QUESTIONS.find(row=>row[0]===question))!==JSON.stringify(definition))throw Error('Mechanics why projection mismatch '+question);
write('book-mechanics.json',[...Object.entries(mechanics.learning).map(([term,learning])=>({kind:'word',term,definition:mechanics.words[term][2],...learning,sourceReadOn:mechanics.sourceReadOn})),...Object.entries(mechanics.whyLearning).map(([whyQuestion,learning])=>({kind:'why',whyQuestion,definition:mechanics.why[whyQuestion][1],...learning,sourceReadOn:mechanics.sourceReadOn}))],['app/book-mechanics-content.json','app/book-mechanics-integrity.json','app/book-mechanics-index.json','app/book-mechanics-topic-index.json','app/book-mechanics-word-link-index.json','app/book-mechanics-validation.mjs','scripts/book-mechanics-index.mjs']);
write('book-cell.json',[...Object.entries(cell.learning).map(([term,learning])=>({kind:'word',term,definition:cell.words[term][2],...learning,sourceReadOn:cell.sourceReadOn})),...Object.entries(cell.whyLearning).map(([whyQuestion,learning])=>({kind:'why',whyQuestion,definition:cell.why[whyQuestion][1],...learning,sourceReadOn:cell.sourceReadOn}))],['app/book-cell-content.json','app/book-cell-integrity.json','app/book-cell-index.json','app/book-cell-topic-index.json','app/book-cell-word-link-index.json','app/book-cell-validation.mjs','scripts/book-cell-index.mjs']);
for(const [term,definition]of Object.entries(cell.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Cell word projection mismatch '+term);
for(const [question,definition]of Object.entries(cell.why))if(JSON.stringify(l.WHY_QUESTIONS.find(row=>row[0]===question))!==JSON.stringify(definition))throw Error('Cell why projection mismatch '+question);
for(const [term,definition]of Object.entries(gene.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Gene word projection mismatch '+term);
for(const [question,definition]of Object.entries(gene.why))if(JSON.stringify(l.WHY_QUESTIONS.find(row=>row[0]===question))!==JSON.stringify(definition))throw Error('Gene why projection mismatch '+question);
write('book-gene.json',[...Object.entries(gene.learning).map(([term,learning])=>({kind:'word',term,definition:gene.words[term][2],...learning,sourceReadOn:gene.sourceReadOn})),...Object.entries(gene.whyLearning).map(([whyQuestion,learning])=>({kind:'why',whyQuestion,definition:gene.why[whyQuestion][1],...learning,sourceReadOn:gene.sourceReadOn}))],['app/book-gene-content.json','app/book-gene-integrity.json','app/book-gene-index.json','app/book-gene-topic-index.json','app/book-gene-word-link-index.json','app/book-gene-validation.mjs','scripts/book-gene-index.mjs']);
write('book-statistics.json',[...Object.entries(statistics.learning).map(([term,learning])=>({kind:'word',term,definition:statistics.words[term][2],...learning,sourceReadOn:statistics.sourceReadOn})),...Object.entries(statistics.whyLearning).map(([whyQuestion,learning])=>({kind:'why',whyQuestion,definition:statistics.why[whyQuestion][1],...learning,sourceReadOn:statistics.sourceReadOn}))],['app/book-statistics-content.json','app/book-statistics-integrity.json','app/book-statistics-index.json','app/book-statistics-topic-index.json','app/book-statistics-word-link-index.json','app/book-statistics-validation.mjs','scripts/book-statistics-index.mjs']);
for(const [term,definition]of Object.entries(digital.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Digital word projection mismatch '+term);
for(const [question,definition]of Object.entries(digital.why))if(JSON.stringify(l.WHY_QUESTIONS.find(row=>row[0]===question))!==JSON.stringify(definition))throw Error('Digital why projection mismatch '+question);
write('book-digital.json',[...Object.entries(digital.learning).map(([term,learning])=>({kind:'word',term,definition:digital.words[term][2],...learning,sourceReadOn:digital.sourceReadOn})),...Object.entries(digital.whyLearning).map(([whyQuestion,learning])=>({kind:'why',whyQuestion,definition:digital.why[whyQuestion][1],...learning,sourceReadOn:digital.sourceReadOn}))],['app/book-digital-content.json','app/book-digital-integrity.json','app/book-digital-index.json','app/book-digital-topic-index.json','app/book-digital-word-link-index.json','app/book-digital-validation.mjs','scripts/book-digital-index.mjs']);
for(const [term,definition]of Object.entries(astronomy.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Astronomy word projection mismatch '+term);
for(const [question,definition]of Object.entries(astronomy.why))if(JSON.stringify(l.WHY_QUESTIONS.find(row=>row[0]===question))!==JSON.stringify(definition))throw Error('Astronomy why projection mismatch '+question);
for(const [term,definition]of Object.entries(ecology.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Ecology word projection mismatch '+term);
for(const [question,definition]of Object.entries(ecology.why))if(JSON.stringify(l.WHY_QUESTIONS.find(row=>row[0]===question))!==JSON.stringify(definition))throw Error('Ecology why projection mismatch '+question);
write('book-astronomy.json',[...Object.entries(astronomy.learning).map(([term,learning])=>({kind:'word',term,definition:astronomy.words[term][2],...learning,sourceReadOn:astronomy.sourceReadOn})),...Object.entries(astronomy.whyLearning).map(([whyQuestion,learning])=>({kind:'why',whyQuestion,definition:astronomy.why[whyQuestion][1],...learning,sourceReadOn:astronomy.sourceReadOn}))],['app/book-astronomy-content.json','app/book-astronomy-integrity.json','app/book-astronomy-index.json','app/book-astronomy-topic-index.json','app/book-astronomy-word-link-index.json','app/book-astronomy-validation.mjs','scripts/book-astronomy-index.mjs']);
write('book-ecology.json',[...Object.entries(ecology.learning).map(([term,learning])=>({kind:'word',term,definition:ecology.words[term][2],...learning,sourceReadOn:ecology.sourceReadOn})),...Object.entries(ecology.whyLearning).map(([whyQuestion,learning])=>({kind:'why',whyQuestion,definition:ecology.why[whyQuestion][1],...learning,sourceReadOn:ecology.sourceReadOn}))],['app/book-ecology-content.json','app/book-ecology-integrity.json','app/book-ecology-index.json','app/book-ecology-topic-index.json','app/book-ecology-word-link-index.json','app/book-ecology-validation.mjs','scripts/book-ecology-index.mjs']);
for(const [term,definition]of Object.entries(retained.words))if(JSON.stringify(l.GLOSSARY.find(row=>row[0]===term))!==JSON.stringify(definition))throw Error('Retained word projection mismatch '+term);
for(const [question,definition]of Object.entries(retained.why))if(JSON.stringify(l.WHY_QUESTIONS.find(row=>row[0]===question))!==JSON.stringify(definition))throw Error('Retained why projection mismatch '+question);
write('book-retained.json',[...Object.entries(retained.learning).map(([term,learning])=>({kind:'word',term,definition:retained.words[term][2],...learning})),...Object.entries(retained.whyLearning).map(([whyQuestion,learning])=>({kind:'why',whyQuestion,definition:retained.why[whyQuestion][1],...learning}))],['app/book-retained-content.json','app/book-retained-integrity.json','app/book-retained-index.json','app/book-retained-topic-index.json','app/book-retained-word-link-index.json','app/book-retained-validation.mjs','scripts/book-retained-index.mjs']);

for(const [f,k] of [['continents.json','CONTINENTS'],['oceans.json','OCEANS'],['orientation-lines.json','LINES'],['earth-layers.json','LAYERS'],['quiz-questions.json','QUESTIONS']])write(f,e[k],['app/earth-data.ts','app/learning-data.ts','app/quiz-data.ts']);
write('journey-inquiries.json',JSON.parse(fs.readFileSync('app/journey-inquiries.json','utf8')),['app/journey-inquiries.json']);write('journeys.json',journeyContent(process.argv.includes('--check')),['app/journey-content.json','app/journey-index.json','app/journey-sources.json','app/journey-content-validation.mjs','scripts/journey-content-index.mjs']);write('knowledge-words.json',l.GLOSSARY.map(([term,short,more])=>({term,short,more})),['app/learning-data.ts','app/expanded-learning-data.ts','app/book-measurement-word-index.json','app/book-heat-index.json','app/book-light-index.json','app/book-water-index.json','app/book-particle-index.json','app/book-mechanics-index.json','app/book-cell-index.json','app/book-gene-index.json','app/book-statistics-index.json','app/book-digital-index.json','app/book-astronomy-index.json','app/book-ecology-index.json','app/book-retained-index.json']);write('why-questions.json',l.WHY_QUESTIONS.map(([question,answer])=>({question,answer})),['app/learning-data.ts','app/expanded-learning-data.ts','app/book-heat-index.json','app/book-light-index.json','app/book-water-index.json','app/book-mechanics-index.json','app/book-cell-index.json','app/book-gene-index.json','app/book-statistics-index.json','app/book-digital-index.json','app/book-astronomy-index.json','app/book-ecology-index.json','app/book-retained-index.json']);write('earth-badges.json',l.BADGES,['app/learning-data.ts','app/learning-overview.ts']);
for(const [f,k] of [['nature-locations.json','NATURE'],['plate-locations.json','PLATE_POINTS'],['map-layers.json','MAP_LAYERS'],['climate-zones.json','CLIMATE_ZONES'],['continent-worlds.json','CONTINENT_WORLDS']])write(f,n[k],['app/nature-data.ts','app/plate-points.json',...(k==='NATURE'?['app/nature-new-places.json']:[])]);write('world-routes.json',w.WORLD_ROUTES,['app/world-index.ts']);write('world-categories.json',w.WORLD_CATEGORIES,['app/world-index.ts']);
for(const [s,f,k] of [['app/earth-explorer.tsx','globe-missions.json','MISSIONS'],['app/research-labs.tsx','laboratories.json','LABS'],['app/research-labs.tsx','home-experiments.json','EXPERIMENTS']])write(f,constant(s,k),[s]);
write('planets.json',load('app/solar-system-data.ts').PLANETS,['app/solar-system-data.ts','app/planet-distances.ts','app/planet-distance-source.json']);
for(const [s,f] of [['app/research-feedback.json','research-feedback.json'],['app/challenge-hints.json','challenge-hints.json'],['app/world-connections.json','world-connections.json'],['app/world-catalog.json','world-topics.json'],['app/world-index.json','world-index.json'],['app/game-index.json','games.json'],['app/world-photos.json','world-photo-metadata.json'],['app/journey-photos.json','journey-photo-metadata.json'],['app/country-metadata.json','country-metadata.json'],['app/capital-points.json','capital-locations.json'],['app/marine.json','marine-regions.json'],['public/world.json','world-geometry.geojson'],['public/geo-nature.json','nature-geometry.geojson'],['public/world/photo-credits.json','photo-credits.json']])write(f,JSON.parse(fs.readFileSync(path.join(root,s),'utf8')),[s,...(s==='app/world-connections.json'?['app/discovery-data.ts','app/discovery-connections.json']:[])]);
write('research-questions.json',constant('app/research-catalog.ts','RESEARCH_QUESTIONS'),['app/research-catalog.ts']);write('home-experiment-research.json',constant('app/research-catalog.ts','EXPERIMENT_RESEARCH'),['app/research-catalog.ts']);write('research-paths.json',constant('app/research-catalog.ts','RESEARCH_PATHS'),['app/research-catalog.ts']);
write('animal-illustrations.json',JSON.parse(fs.readFileSync(path.join(root,'app/animal-illustrations.json'),'utf8')).entries,['app/animal-illustrations.json']);
write('device-illustrations.json',JSON.parse(fs.readFileSync(path.join(root,'app/device-illustrations.json'),'utf8')).entries,['app/device-illustrations.json']);
const topics=JSON.parse(fs.readFileSync(path.join(root,'app/world-catalog.json'),'utf8'));write('science-model-index.json',topics.filter(t=>t.model).map(t=>({id:t.id,title:t.title,model:t.model})),['app/world-catalog.json']);
const summary={generatedAt:new Date().toISOString(),personalProgressIncluded:false,topics:topics.length,categories:Object.fromEntries([...new Set(topics.map(t=>t.category))].map(c=>[c,topics.filter(t=>t.category===c).length])),journeys:l.JOURNEYS.length,chapters:l.JOURNEYS.reduce((a,j)=>a+j.steps.length,0),quizQuestions:e.QUESTIONS.length,knowledgeWords:l.GLOSSARY.length,whyQuestions:l.WHY_QUESTIONS.length,routes:w.WORLD_ROUTES.length,files};fs.writeFileSync(path.join(out,'index.json'),JSON.stringify(summary,null,2)+'\n');console.log('EXPORTED',files.length,'content files;',summary.topics,'topics;',summary.chapters,'chapters.');
