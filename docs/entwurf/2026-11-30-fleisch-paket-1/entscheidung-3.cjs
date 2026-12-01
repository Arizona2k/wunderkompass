// Entscheidungen zur Nachprüfung 2 (Abschnitt „Entscheidung“ in ../2026-11-30-fleisch-paket-nachpruefung-2.md).
// Baut aus der dritten Fassung (git show e927573:docs/entwurf/2026-11-30-fleisch-paket-1/entwurf.json > alt.json) die vierte. Aufruf: node entscheidung-3.cjs <alt.json> <neu.json>
const fs=require('fs');
const E=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const tausch=(liste,alt,neu)=>{const i=liste.indexOf(alt);if(i<0)throw new Error('fehlt: '+alt+' in '+liste);liste[i]=neu;};
// Stufen Nr. 1: „Kleine Tiere im Plankton“ schließen Kinder ohne Tipp über die Größe aus (K), und drei von vier
// Fallen hätten „klein“. „Krill“ ist eine Meeres-Falle mit echtem Wissen (W), Eisbär P danach 0/0/0.
tausch(E.nahrung['animal-polar-bear'].profi,'Kleine Tiere im Plankton','Krill');
// Fakten Nr. 8 (blockierend): Das Dromedar frisst laut eigener Kartenquelle sogar Fisch (SDZ). Ohne die lange
// Krebs-Falle wäre „Gräser und andere Pflanzen“ in der Hälfte der Runden die längste oder die einzige Liste. Darum
// zwei Tausche: eine lange Falle („Vor allem kleine Antilopen“, so lang wie die richtige Antwort; nicht „Vor allem
// kleine Säugetiere“, das ist ein Wort der eigenen Tiergruppe, Stufen B2 in Runde 1) und eine Liste statt „Vor allem“
// („Ameisen und Termiten“, sicher falsch laut Fakten Nr. 8, ohne zweimal Insekten). Dromedar E danach 17/0/17.
tausch(E.nahrung['animal-dromedary'].entdecker,'Krebse, Fische und andere kleine Meerestiere','Vor allem kleine Antilopen');
tausch(E.nahrung['animal-dromedary'].entdecker,'Vor allem Insekten','Ameisen und Termiten');
fs.writeFileSync(process.argv[3],JSON.stringify(E,null,1)+'\n');
