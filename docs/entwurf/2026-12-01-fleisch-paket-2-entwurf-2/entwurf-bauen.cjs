// Erzeugt entwurf-2.json (Fleisch-Paket 2, Entwurf 2 nach der Entscheidung vom 01.12.2026). Nur Daten, keine Logik.
// Nummern in den Kommentaren = Zeilen der Entscheidungstabelle in docs/entwurf/2026-12-01-fleisch-paket-2-pruefung.md.
const fs=require('fs');
const BIBER='Rinde von Birke und Ahorn';
const E={
 diet:{
  'animal-giraffe':'Akazienblätter',
  'animal-north-american-beaver':BIBER, // Weg 1
  'animal-blue-whale':'Fast nur Krill' // Nr. 20
 },
 kartenText:{
  'animal-north-american-beaver':{'Nahrung':'Rinde und Zweige von Weide, Pappel, Birke und Ahorn, dazu Wasserpflanzen.'}, // Nr. 7
  'animal-giraffe':{'Was frisst es?':'Sie fressen Blätter und junge Zweige, oft von Akazien.'} // Nr. 12
 },
 quellen:{ // Nr. 5: Kartenquelle und animal-inquiries.json (sourceUrls)
  'animal-north-american-beaver':[{label:'University of Michigan · Animal Diversity Web · Nordamerikanischer Biber',url:'https://animaldiversity.org/accounts/Castor_canadensis/'}]
 },
 pvnMinus:['animal-giraffe','animal-giant-panda','animal-koala','animal-honey-bee','animal-north-american-beaver'],
 pvnPlus:['animal-platypus'], // Nr. 24
 nahrung:{
  // --- zurück auf Profi ---
  'animal-giraffe':{profi:['Bambus','Eukalyptusblätter',BIBER,'Ameisen und Termiten']}, // Nr. 1
  'animal-giant-panda':{entdecker:['Zebras und Gnus','Vor allem Insekten','Eukalyptusblätter'],profi:['Akazienblätter','Eukalyptusblätter','Nektar und Pollen','Fast nur Krill']}, // Nr. 29, 20
  'animal-koala':{profi:['Bambus','Ameisen und Termiten',BIBER,'Akazienblätter']}, // Nr. 2, 3
  'animal-honey-bee':{entdecker:['Vor allem Robben','Zebras und Gnus','Fische, Vögel und auch tote Tiere','Hirsche und Wildschweine'],profi:['Bambus','Eukalyptusblätter','Akazienblätter','Ameisen und Termiten']}, // Nr. 17, 23
  'animal-north-american-beaver':{entdecker:['Meerestiere','Hirsche und Wildschweine','Fische, Vögel und auch tote Tiere'],profi:['Nektar und Pollen','Eukalyptusblätter','Akazienblätter','Fische, Vögel und auch tote Tiere']}, // Nr. 16
  // --- Profi der Tierfresser ---
  'animal-lion':{entdecker:[BIBER,'Nektar und Pollen','Akazienblätter'],profi:['Kaimane und Gürteltiere','Muscheln vom Meeresboden','Vor allem kleine Fische','Akazienblätter']}, // Nr. 19, 27
  'animal-cheetah':{entdecker:['Eukalyptusblätter','Als erwachsenes Tier vor allem Pflanzen','Akazienblätter']}, // Profi wie test-live (Nr. 15)
  'animal-polar-bear':{profi:['Zebras und Gnus','Vor allem kleine Antilopen','Fast nur Krill','Vor allem kleine Fische']}, // Nr. 20
  'animal-blue-whale':{entdecker:['Bambus','Pflanzen','Eukalyptusblätter','Mäuse, Würmer und Beeren'],profi:['Vor allem Robben','Muscheln vom Meeresboden','Akazienblätter','Vor allem kleine Fische']}, // Nr. 20, 22; Z1: tote Falle „Insekten“ raus
  'animal-white-tailed-eagle':{entdecker:['Nektar und Pollen',BIBER,'Früchte, Blätter und auch Insekten'],profi:['Vor allem Insekten','Kleine Tiere im Plankton','Verschiedene wirbellose Meerestiere',BIBER]},
  'animal-walrus':{entdecker:['Nektar und Pollen',BIBER,'Akazienblätter'],profi:['Vor allem kleine Fische','Vor allem Insekten','Kleine Tiere im Plankton','Nektar und Pollen']}, // Nr. 18
  'animal-barn-owl':{entdecker:['Als erwachsenes Tier vor allem Pflanzen','Nektar und Pollen','Akazienblätter'],profi:['Vor allem Insekten','Hirsche und Wildschweine','Vor allem kleine Fische','Verschiedene wirbellose Meerestiere']}, // Nr. 25
  'animal-common-chameleon':{entdecker:['Eukalyptusblätter','Akazienblätter','Vor allem kleine Fische'],profi:['Vor allem kleine Säugetiere','Fische, Vögel und auch tote Tiere','Verschiedene wirbellose Meerestiere','Akazienblätter']},
  'animal-fire-salamander':{entdecker:['Eukalyptusblätter','Bambus',BIBER],profi:['Vor allem kleine Säugetiere','Fische, Vögel und auch tote Tiere','Fast nur Krill',BIBER]}, // Nr. 19; Z3: tote Falle „Meerestiere“ raus
  'animal-kingfisher':{entdecker:['Als erwachsenes Tier vor allem Pflanzen','Akazienblätter','Mäuse, Würmer und Beeren'],profi:['Muscheln vom Meeresboden','Fast nur Krill','Ameisen und Termiten','Vor allem kleine Säugetiere']}, // Nr. 4, 22
  'animal-short-beaked-echidna':{entdecker:[BIBER,'Eukalyptusblätter','Bambus','Früchte, Nüsse und Krebse'],profi:['Vor allem kleine Säugetiere','Fische, Vögel und auch tote Tiere','Fast nur Krill','Nektar und Pollen']}, // Nr. 24 (tote Fallen)
  'animal-whale-shark':{profi:['Vor allem kleine Säugetiere','Vor allem Robben','Muscheln vom Meeresboden','Nektar und Pollen']}, // Z2: tote Falle „Insekten“ raus
  'animal-african-savanna-elephant':{entdecker:['Zebras und Gnus','Insekten','Fisch und Meerestiere']}, // Z4: „Fisch und Meerestiere“ bleibt auf Entdecker auch Falle (Nr. 29)
  'animal-european-lobster':{profi:['Insekten','Vor allem kleine Säugetiere','Vor allem kleine Fische','Als erwachsenes Tier vor allem Pflanzen']}, // Nr. 26
  // --- „Profi vorerst nicht“, Profi-Liste bleibt für gespeicherte Runden ---
  'animal-platypus':{entdecker:[BIBER,'Bambus','Nektar und Pollen'],profi:['Ameisen und Termiten','Fast nur Krill','Vor allem kleine Säugetiere','Vorwiegend Pflanzen']}, // Nr. 24
  'animal-orca':{entdecker:['Eukalyptusblätter',BIBER,'Als erwachsenes Tier vor allem Pflanzen'],profi:['Fast nur Krill','Kleine Tiere im Plankton','Insekten','Ameisen und Termiten']},
  'animal-common-octopus':{entdecker:[BIBER,'Bambus','Nektar und Pollen']},
  'animal-axolotl':{entdecker:['Akazienblätter','Bambus',BIBER],profi:['Ameisen und Termiten','Vor allem kleine Säugetiere','Gräser und andere Pflanzen',BIBER]},
  'animal-garden-cross-spider':{profi:['Vor allem kleine Säugetiere','Fische, Vögel und auch tote Tiere','Fast nur Krill','Bambus']},
  'animal-meerkat':{entdecker:[BIBER,'Nektar und Pollen','Als erwachsenes Tier vor allem Pflanzen'],profi:['Meerestiere','Fast nur Krill','Kleine Wassertiere','Eukalyptusblätter']},
  'animal-ring-tailed-lemur':{entdecker:['Hirsche und Wildschweine','Krebse, Fische und andere kleine Meerestiere','Zebras und Gnus']},
  'animal-red-fox':{entdecker:['Zebras und Gnus','Nektar und Pollen','Als erwachsenes Tier vor allem Pflanzen'],profi:['Algen und Zooplankton','Ameisen und Termiten','Raupen: Seidenpflanzen; Falter: Nektar','Fast nur Krill']},
  'animal-raccoon':{entdecker:['Akazienblätter','Zebras und Gnus',BIBER],profi:['Algen und Zooplankton','Ameisen und Termiten','Fast nur Krill','Bambus']}, // Nr. 13
  'animal-hedgehog':{entdecker:['Nektar und Pollen','Akazienblätter',BIBER]}, // Nr. 14
  'animal-atlantic-puffin':{entdecker:['Als erwachsenes Tier vor allem Pflanzen','Nektar und Pollen',BIBER]},
  'animal-common-frog':{entdecker:['Nektar und Pollen','Bambus','Akazienblätter']},
  'animal-european-eel':{entdecker:['Vorwiegend Pflanzen',BIBER,'Bambus'],profi:['Ameisen und Termiten','Vor allem kleine Säugetiere','Vorwiegend Pflanzen',BIBER]}, // Nr. 19
  'animal-common-bottlenose-dolphin':{entdecker:[BIBER,'Nektar und Pollen','Bambus']}, // Nr. 19
  'animal-eastern-clown-anemonefish':{entdecker:['Vor allem kleine Säugetiere','Nektar und Pollen','Bambus']},
  'animal-short-snouted-seahorse':{profi:[BIBER,'Vor allem kleine Säugetiere','Vor allem Insekten','Ameisen und Termiten']}
 },
 aufloesung:{
  'animal-giraffe':{futter:'Akazien sind Bäume mit spitzen Dornen. Die Giraffe zupft ihre Blätter mit der langen Zunge ab. Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen.'}, // Nr. 9
  'animal-north-american-beaver':{futter:'Mit scharfen Zähnen nagt der Biber Rinde von Birke und Ahorn ab. Dazu frisst er Zweige und Wasserpflanzen. Für den Winter sammelt er Äste im Teich, als Vorrat unter dem Eis.'}, // Nr. 7, 10
  'animal-koala':{futter:'Der Koala frisst Eukalyptusblätter. Für die meisten Pflanzenfresser sind sie giftig. Sein Körper ist daran angepasst. Ab und zu frisst er etwas Erde. Das hilft wohl beim Verdauen.'}, // Nr. 8
  'animal-raccoon':{futter:'Mit seinen geschickten Vorderpfoten packt der Waschbär Früchte, Nüsse und Krebse. Er frisst auch Insekten, Fische und Vogeleier. In Städten wühlt er sogar im Müll.'} // Nr. 11
 },
 kat:{'Akazienblätter':'P',[BIBER]:'P','Fast nur Krill':'T'}
};
fs.writeFileSync(__dirname+'/entwurf-2.json',JSON.stringify(E,null,1)+'\n');
for(const [id,v] of Object.entries(E.aufloesung))console.log(id,v.futter.length,'Zeichen, Wörter je Satz',v.futter.split(/(?<=[.!?])\s+/).map(s=>s.split(/\s+/).length).join('/'));
