// Ergänzungen gegen Texte, die (fast) nur als richtige Antwort vorkommen
const fs=require('fs');const p=process.argv[2]+'/app/world-game-tier-fallen.json';const j=JSON.parse(fs.readFileSync(p));const N=j.nahrung;
const add=(id,st,...x)=>{for(const t of x){if(N[id][st].includes(t))throw new Error('doppelt '+id+t);N[id][st].push(t);}};
const V='Mäuse, Würmer und Beeren';
add('animal-african-savanna-elephant','profi','Kleine Beutetiere');
add('animal-koala','profi',V,'Kleine Beutetiere');
add('animal-blue-whale','profi','Früchte, Nüsse und Krebse'.replace('Krebse','Beeren')==''?'':'Mäuse, Würmer und Beeren');
add('animal-blue-whale','profi','Pflanzen');
add('animal-common-octopus','profi','Pflanzen');
add('animal-common-cuttlefish','profi','Pflanzen');
add('animal-lion','entdecker','Pflanzen');
add('animal-jaguar','entdecker','Pflanzen');
add('animal-koala','entdecker','Früchte, Nüsse und Krebse','Krebse, Fische und andere kleine Meerestiere');
add('animal-cheetah','entdecker','Früchte, Nüsse und Krebse');
add('animal-cheetah','entdecker','Vor allem Pflanzen, auch kleine Tiere');
add('animal-polar-bear','entdecker','Vor allem Pflanzen, auch kleine Tiere');
add('animal-giraffe','entdecker','Krebse, Fische und andere kleine Meerestiere','Kleine wirbellose Tiere');
add('animal-red-kangaroo','entdecker','Kleine wirbellose Tiere');
fs.writeFileSync(p,JSON.stringify(j,null,2)+'\n');console.log('zusatz ok');
