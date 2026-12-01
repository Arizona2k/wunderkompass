// Entscheidungen zur Nachprüfung (Abschnitt „Entscheidung“ in ../2026-11-30-fleisch-paket-nachpruefung-1.md).
// Baut aus der zweiten Fassung (git show 1348294:docs/entwurf/2026-11-30-fleisch-paket-1/entwurf.json > alt.json) die dritte. Aufruf: node entscheidung-2.cjs <alt.json> <neu.json>
const fs=require('fs');
const E=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const tausch=(liste,alt,neu)=>{const i=liste.indexOf(alt);if(i<0)throw new Error('fehlt: '+alt+' in '+liste);liste[i]=neu;};
// Fakten Nr. 5/6: „Muscheln vom Meeresboden“ stimmt beim Eisbären halb (WWF DE: „Schalentiere“). Ersatz bleibt eine
// Meeres-Falle, damit in jeder Profi-Runde eine steht (Stufen Runde 1, B2).
tausch(E.nahrung['animal-polar-bear'].profi,'Muscheln vom Meeresboden','Kleine Tiere im Plankton');
// Kinder Nr. 4/21 gegen Stufen B3: Gepard Entdecker ohne zweiten Pflanzen-Oberbegriff.
tausch(E.nahrung['animal-cheetah'].entdecker,'Gräser und andere Pflanzen','Eukalyptusblätter');
// Stufen B2: Dromedar Entdecker ohne Form 100 % und ohne Wort der eigenen Tiergruppe.
E.nahrung['animal-dromedary'].entdecker=['Zebras und Gnus','Vor allem Insekten','Krebse, Fische und andere kleine Meerestiere','Je nach Gruppe verschiedene Beutetiere'];
// Auflösungen
const A=E.aufloesung;
A['animal-cheetah'].futter='Kleine Antilopen sind flink, aber der Gepard ist noch schneller. Er schleicht sich erst nah heran. Dann rennt er los, doch nur etwa 20 Sekunden lang. Zähl mal mit!';
A['animal-bengal-tiger'].futter='Der Bengaltiger lebt in Asien und jagt am liebsten große Tiere. Er bleibt gut versteckt, bis er ganz nah an der Beute ist. Dann packt er sie mit einem Biss in den Hals.';
A['animal-jaguar'].futter='Der Jaguar hat einen sehr kräftigen Biss. Damit beißt er sogar durch die harte Haut von Kaimanen. Er jagt in Amerika, oft nachts aus dem Versteck.';
A['animal-polar-bear'].futter='Auf dem Meereis wartet der Eisbär an Löchern, wo Robben Luft holen. Robben haben viel Fett, das gibt ihm viel Kraft. Fische fängt er nur selten.';
// Kinder Nr. 1: Kartenzeile erklärt die zwei unbekannten Wörter der richtigen Antwort.
const futterJaguar='Sie fressen viele verschiedene Tiere, zum Beispiel Kaimane, Gürteltiere und Wasserschweine. Kaimane sind mit Krokodilen verwandt, Wasserschweine mit Meerschweinchen.';
E.kartenText['animal-jaguar']['Was frisst es?']=futterJaguar;
// Fakten-Nebenfund: Forschungsdaten an die Karte angleichen.
E.forschung={'jaguar':{food_de:futterJaguar}};
// Kinder Nr. 18: Tipp ohne „klein“ (steht in vielen Fallen).
E.tipp.food='Wie groß ist das Futter? Größer als du, so groß wie deine Hand oder wie ein Krümel? Große Tiere fressen nicht immer großes Futter. Lies jede Antwort bis zum Ende.';
fs.writeFileSync(process.argv[3],JSON.stringify(E,null,1)+'\n');
