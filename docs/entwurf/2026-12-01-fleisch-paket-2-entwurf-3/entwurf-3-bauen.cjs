// Erzeugt entwurf-3.json (Fleisch-Paket 2, Entwurf 3) aus entwurf-2.json und den Entscheidungen
// docs/entwurf/2026-12-01-fleisch-paket-2-entscheidungen-2.md (E1, E2, E4, E5, E6, F1 bis F6). Nur Daten, keine Logik.
const fs=require('fs');
const E=JSON.parse(fs.readFileSync(__dirname+'/entwurf-2.json','utf8'));
const ersetze=(liste,alt,neu)=>{const i=liste.indexOf(alt);if(i<0)throw new Error('nicht in der Liste: '+alt);if(liste.includes(neu))throw new Error('schon in der Liste: '+neu);liste[i]=neu;};
// E1, E2: Auflösungen
E.aufloesung['animal-giraffe'].futter='In Afrika haben Akazien spitze Dornen. Die Giraffe zupft die Blätter mit ihrer langen Zunge ab. Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen.';
E.aufloesung['animal-north-american-beaver'].futter='Mit scharfen Zähnen nagt der Biber Rinde von Birke und Ahorn ab. Dazu frisst er Zweige und Wasserpflanzen. Für den Winter versenkt er Äste im Teich, als Vorrat unter dem Eis.';
// E4, E5: Futter-Tipp je Futterart (nur Profi und Experte)
E.tipp={
 plant:'Was wächst dort, wo das Tier lebt? Welche Pflanze frisst es, oder welchen Teil davon? Lies jede Antwort bis zum Ende.',
 mixed:'Frisst das Tier mehr Pflanzen oder mehr Tiere? Passen alle Teile einer Antwort zu ihm? Lies jede Antwort bis zum Ende.'
};
// E6: Kartenabsatz der Giraffe (paragraphs; app/animal-inquiries.json zitiert die Absätze wörtlich, Test animal-learning)
E.kartenAbsatz={'animal-giraffe':[{alt:'Mit der langen Zunge erreichen sie Blätter zwischen dornigen Zweigen.',neu:'Mit der langen Zunge erreichen sie Blätter zwischen spitzen Dornen.'}]};
// F1: Waschbär E, Biber-Text raus (Kinder M2). Kein lebender Text ab 25 Zeichen ist beim Waschbär sicher falsch (siehe Bericht).
ersetze(E.nahrung['animal-raccoon'].entdecker,'Rinde von Birke und Ahorn','Eukalyptusblätter');
// F2: Koala P bleibt (kein vorhandener Text passt, siehe Bericht, Offen).
// F3: Papageitaucher P „Vor allem Robben“ → „Fast nur Krill“ (Liste stand nicht in Entwurf 2, hier aus test-live)
E.nahrung['animal-atlantic-puffin'].profi=['Ameisen und Termiten','Muscheln vom Meeresboden','Vor allem kleine Säugetiere','Fast nur Krill'];
// F4: Panda P „Fast nur Krill“ → „Vor allem Robben“
ersetze(E.nahrung['animal-giant-panda'].profi,'Fast nur Krill','Vor allem Robben');
// F5: Walhai P „Vor allem kleine Säugetiere“ → „Kaimane und Gürteltiere“
ersetze(E.nahrung['animal-whale-shark'].profi,'Vor allem kleine Säugetiere','Kaimane und Gürteltiere');
// F6: Chamäleon E „Akazienblätter“ → „Vorwiegend Pflanzen“
ersetze(E.nahrung['animal-common-chameleon'].entdecker,'Akazienblätter','Vorwiegend Pflanzen');
fs.writeFileSync(__dirname+'/entwurf-3.json',JSON.stringify(E,null,1)+'\n');
for(const [id,v] of Object.entries(E.aufloesung))console.log(id,v.futter.length,'Zeichen, Wörter je Satz',v.futter.split(/(?<=[.!?])\s+/).map(s=>s.split(/\s+/).length).join('/'));
for(const [k,v] of Object.entries(E.tipp))console.log('Tipp',k,v.length,'Zeichen');
