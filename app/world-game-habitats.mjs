import data from './world-game-habitat-data.json' with {type:'json'};
const groups=new Map(data.entries.map(row=>[row.id,row.comparison]));
const DRY='Trockene Sandwüste fern von Gewässern',CANOPY='Baumkronen im tropischen Regenwald',REEF='Unter Wasser in einem warmen Korallenriff',ICE='Meereis der Antarktis';
// Compare habitats at the same question scope. Literal inequality cannot make
// Arctic coasts and the Arctic incompatible. Explicit groups also cover mixed
// water/land habitats; a future animal needs an individual review before use.
/** @param {string} id @returns {string[]} */
export function habitatDistractors(id){
 const group=groups.get(id);if(!group)throw Error('Habitat comparison not reviewed: '+id);
 if(group==='water')return[DRY,CANOPY];if(group==='water-edge')return[DRY,REEF];if(group==='land')return[REEF,ICE];throw Error('Invalid reviewed habitat group: '+id);
}
// Narrow, documented interpretation of already selected older answers. Keep
// original saved strings and IDs; never accept arbitrary fuzzy synonyms.
// Je Spiel getrennt: Eine alte Antwort zählt nur im Spiel, in dem sie früher richtig war.
// Tier-Fallen Entwurf 2 (30.11.2026): genauere richtige Antworten (Weg C) und „und“ statt „&“; ein alter Text gilt nur beim eigenen Tier als richtig (bei einem anderen Tier kann er Antwort oder Falle sein, z. B. „Kleine wirbellose Tiere“ beim Feuersalamander).
// Fleisch-Paket 1 (30.11.2026): Löwe, Gepard, Bengaltiger, Jaguar und Eisbär haben ihre echte Beute als Antwort; „Fleisch“ bleibt bei ihnen richtig (gespeicherte Antworten, tests/fixtures/welt-spiel-antworten.json).
/** @type {Record<string,Record<string,readonly string[]>>} */
const compatibleLegacy={
 habitats:{
  'animal-walrus':['Arktis'],
  'animal-orca':['Arktis','Antarktis'],
  'animal-blue-whale':['Antarktis'],
  'animal-honey-bee':['Wiesen & Gärten'],
  'animal-axolotl':['Flüsse & Seen'],
  'animal-common-frog':['Gewässer, Wälder und Gärten']
 },
 food:{
  'animal-red-fox':['Verschiedene tierische und pflanzliche Nahrung'],
  'animal-raccoon':['Verschiedene tierische und pflanzliche Nahrung'],
  'animal-walrus':['Vor allem wirbellose Bodentiere'],
  'animal-hedgehog':['Kleine wirbellose Tiere'],
  'animal-lion':['Fleisch'],
  'animal-cheetah':['Fleisch'],
  'animal-bengal-tiger':['Fleisch'],
  'animal-jaguar':['Fleisch'],
  'animal-polar-bear':['Fleisch'],
  'animal-giraffe':['Pflanzen'],
  'animal-north-american-beaver':['Pflanzen und Rinde'],
  'animal-blue-whale':['Krill']
 }
};
/** @param {string} game @param {{id:string,answers:string[],correct:number}} item @param {unknown} answer */
export function worldGameAnswerCorrect(game,item,answer){
 if(answer===item.answers[item.correct])return true;
 const alt=Object.hasOwn(compatibleLegacy,game)?compatibleLegacy[game]:undefined;
 return typeof answer==='string'&&alt!==undefined&&Object.hasOwn(alt,item.id)&&alt[item.id].includes(answer);
}
