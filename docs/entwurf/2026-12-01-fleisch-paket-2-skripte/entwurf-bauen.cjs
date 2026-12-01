// Erzeugt entwurf.json (Fleisch-Paket 2). Nur Daten, keine Logik.
const fs=require('fs');
const E={
 diet:{
  'animal-giraffe':'Akazienblätter',
  'animal-north-american-beaver':'Rinde und Wasserpflanzen'
 },
 kartenText:{
  'animal-north-american-beaver':{'Nahrung':'Rinde, Blätter und Wasserpflanzen.'}
 },
 pvnMinus:['animal-giraffe','animal-giant-panda','animal-koala','animal-honey-bee','animal-north-american-beaver'],
 nahrung:{
  // --- zurück auf Profi (Pflanzenfresser) ---
  'animal-giraffe':{profi:['Bambus','Eukalyptusblätter','Rinde und Wasserpflanzen','Ameisen und Termiten']},
  'animal-giant-panda':{profi:['Akazienblätter','Eukalyptusblätter','Nektar und Pollen','Krill']},
  'animal-koala':{profi:['Bambus','Nektar und Pollen','Rinde und Wasserpflanzen','Akazienblätter']},
  'animal-honey-bee':{entdecker:['Vor allem Robben','Kleine Tiere','Fische, Vögel und auch tote Tiere','Hirsche und Wildschweine'],profi:['Bambus','Eukalyptusblätter','Rinde und Wasserpflanzen','Ameisen und Termiten']},
  'animal-north-american-beaver':{entdecker:['Kleine Beutetiere','Meerestiere','Käfer, Raupen und Würmer','Fische, Vögel und auch tote Tiere'],profi:['Nektar und Pollen','Eukalyptusblätter','Akazienblätter','Fische, Vögel und auch tote Tiere']},
  // --- Profi der Tierfresser: tote Pflanzenfallen und Funde aus Paket 1 ---
  'animal-cheetah':{entdecker:['Eukalyptusblätter','Als erwachsenes Tier vor allem Pflanzen','Akazienblätter'],profi:['Kaimane und Gürteltiere','Vor allem Robben','Kleine wirbellose Tiere','Verschiedene wirbellose Meerestiere']},
  'animal-blue-whale':{profi:['Vor allem kleine Säugetiere','Muscheln vom Meeresboden','Insekten','Vor allem kleine Fische']},
  'animal-white-tailed-eagle':{entdecker:['Nektar und Pollen','Rinde und Wasserpflanzen','Früchte, Blätter und auch Insekten'],profi:['Vor allem Insekten','Kleine Tiere im Plankton','Verschiedene wirbellose Meerestiere','Rinde und Wasserpflanzen']},
  'animal-walrus':{entdecker:['Nektar und Pollen','Akazienblätter','Früchte, Blätter und auch Insekten','Gräser und andere Pflanzen','Eukalyptusblätter'],profi:['Vor allem kleine Fische','Vor allem Insekten','Kleine Tiere im Plankton','Nektar und Pollen']},
  'animal-barn-owl':{entdecker:['Als erwachsenes Tier vor allem Pflanzen','Nektar und Pollen','Akazienblätter'],profi:['Vor allem Insekten','Hirsche und Wildschweine','Vor allem kleine Fische','Verschiedene wirbellose Meerestiere']},
  'animal-common-chameleon':{entdecker:['Eukalyptusblätter','Akazienblätter','Vor allem kleine Fische'],profi:['Vor allem kleine Säugetiere','Fische, Vögel und auch tote Tiere','Verschiedene wirbellose Meerestiere','Akazienblätter']},
  'animal-fire-salamander':{entdecker:['Eukalyptusblätter','Bambus','Blätter und andere Pflanzenteile','Rinde und Wasserpflanzen'],profi:['Vor allem kleine Säugetiere','Fische, Vögel und auch tote Tiere','Meerestiere','Rinde und Wasserpflanzen']},
  'animal-kingfisher':{entdecker:['Als erwachsenes Tier vor allem Pflanzen','Akazienblätter','Mäuse, Würmer und Beeren'],profi:['Muscheln vom Meeresboden','Krill','Ameisen und Termiten','Vor allem Robben']},
  'animal-platypus':{entdecker:['Rinde und Wasserpflanzen','Bambus','Nektar und Pollen'],profi:['Ameisen und Termiten','Vor allem Robben','Kaimane und Gürteltiere','Eukalyptusblätter']},
  // --- Entdecker: Text der alten Biber-Antwort ersetzen, „Als erwachsenes …“, Bambus/Eukalyptus senken, Listen über 33 % ---
  'animal-lion':{entdecker:['Pflanzen','Nektar und Pollen','Akazienblätter']},
  'animal-orca':{entdecker:['Eukalyptusblätter','Rinde und Wasserpflanzen','Als erwachsenes Tier vor allem Pflanzen']},
  'animal-common-octopus':{entdecker:['Rinde und Wasserpflanzen','Bambus','Nektar und Pollen']},
  'animal-axolotl':{entdecker:['Akazienblätter','Bambus','Rinde und Wasserpflanzen'],profi:['Ameisen und Termiten','Vor allem kleine Säugetiere','Gräser und andere Pflanzen','Rinde und Wasserpflanzen']},
  'animal-short-beaked-echidna':{entdecker:['Rinde und Wasserpflanzen','Eukalyptusblätter','Bambus','Früchte, Nüsse und Krebse']},
  'animal-meerkat':{entdecker:['Rinde und Wasserpflanzen','Nektar und Pollen','Als erwachsenes Tier vor allem Pflanzen']},
  'animal-ring-tailed-lemur':{entdecker:['Hirsche und Wildschweine','Krebse, Fische und andere kleine Meerestiere','Zebras und Gnus']},
  'animal-red-fox':{entdecker:['Zebras und Gnus','Nektar und Pollen','Als erwachsenes Tier vor allem Pflanzen']},
  'animal-raccoon':{entdecker:['Akazienblätter','Nektar und Pollen','Vor allem kleine Antilopen']},
  'animal-hedgehog':{entdecker:['Nektar und Pollen','Akazienblätter','Blätter und andere Pflanzenteile']},
  'animal-atlantic-puffin':{entdecker:['Als erwachsenes Tier vor allem Pflanzen','Nektar und Pollen','Rinde und Wasserpflanzen']},
  'animal-common-frog':{entdecker:['Nektar und Pollen','Bambus','Akazienblätter']},
  'animal-european-eel':{entdecker:['Vorwiegend Pflanzen','Rinde und Wasserpflanzen','Bambus'],profi:['Ameisen und Termiten','Vor allem kleine Säugetiere','Vorwiegend Pflanzen','Rinde und Wasserpflanzen']},
  'animal-common-bottlenose-dolphin':{entdecker:['Pflanzliches Material','Nektar und Pollen','Bambus']},
  'animal-eastern-clown-anemonefish':{entdecker:['Vor allem kleine Säugetiere','Nektar und Pollen','Bambus']},
  'animal-european-lobster':{profi:['Insekten','Vor allem kleine Säugetiere','Vor allem kleine Fische','Als erwachsenes Tier vor allem Pflanzen']},
  'animal-short-snouted-seahorse':{profi:['Rinde und Wasserpflanzen','Vor allem kleine Säugetiere','Vor allem Insekten','Ameisen und Termiten']}
 },
 aufloesung:{
  'animal-giraffe':{futter:'Mit der langen Zunge zupft die Giraffe Akazienblätter zwischen Dornen. Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen. Wie eine Kuh kaut sie ihr Futter später noch einmal.'},
  'animal-north-american-beaver':{futter:'Mit seinen scharfen Zähnen nagt der Biber Rinde von Ästen ab. Dazu frisst er Blätter und Wasserpflanzen. Für den Winter legt er Äste am Grund seines Teichs ab.'},
  'animal-koala':{futter:'Der Koala frisst Eukalyptusblätter, die für die meisten Pflanzenfresser giftig sind. Sein Körper verträgt das Gift. Ab und zu frisst er etwas Erde, das hilft beim Verdauen.'},
  'animal-raccoon':{futter:'Mit seinen geschickten Vorderpfoten greift der Waschbär Früchte, Nüsse und Krebse. Er frisst aber auch Insekten, Fische und Vogeleier. In Städten wühlt er sogar im Müll.'}
 },
 kat:{'Akazienblätter':'P','Rinde und Wasserpflanzen':'P'}
};
fs.writeFileSync(__dirname+'/entwurf.json',JSON.stringify(E,null,1)+'\n');
for(const [id,v] of Object.entries(E.aufloesung))console.log(id,v.futter.length,v.futter.split(/(?<=[.!?])\s+/).map(s=>s.split(/\s+/).length).join('/'));
