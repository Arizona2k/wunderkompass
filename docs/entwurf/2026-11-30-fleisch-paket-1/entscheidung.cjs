// Entscheidungen zu den drei Prüfberichten (Abschnitt „Entscheidung“ in ../2026-11-30-fleisch-paket-pruefung-1.md).
// Baut aus dem ersten Entwurf (git show 32136b7:docs/entwurf/2026-11-30-fleisch-paket-1/entwurf.json > alt.json)
// die zweite Fassung. Aufruf: node entscheidung.cjs <alt.json> <neu.json>
const fs=require('fs');
const E=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const tausch=(liste,alt,neu)=>{const i=liste.indexOf(alt);if(i<0)throw new Error('fehlt: '+alt+' in '+liste);liste[i]=neu;};
// Fakten B1: Jaguar
E.diet['animal-jaguar']='Kaimane und Gürteltiere';
for(const v of Object.values(E.nahrung))for(const st of ['entdecker','profi'])if(v[st])v[st]=v[st].map(x=>x==='Tapire und Gürteltiere'?'Kaimane und Gürteltiere':x);
E.legacyFood['animal-jaguar']=['Fleisch'];
E.kartenText={'animal-jaguar':{'Was frisst es?':'Sie fressen viele verschiedene Tiere, zum Beispiel Kaimane, Gürteltiere und Wasserschweine.'}};
// KR B1: Löwe Profi
tausch(E.nahrung['animal-lion'].profi,'Vor allem kleine Antilopen','Muscheln vom Meeresboden');
// Stufen B1: Gepard Profi; KR B7/B10: Gepard Entdecker ohne „Vorwiegend“
tausch(E.nahrung['animal-cheetah'].profi,'Vor allem kleine Fische','Vor allem Insekten');
tausch(E.nahrung['animal-cheetah'].entdecker,'Vorwiegend Pflanzen','Als erwachsenes Tier vor allem Pflanzen');
// Stufen A1 und B2: Eisbär
tausch(E.nahrung['animal-polar-bear'].entdecker,'Eukalyptusblätter','Als erwachsenes Tier vor allem Pflanzen');
tausch(E.nahrung['animal-polar-bear'].profi,'Kaimane und Gürteltiere','Muscheln vom Meeresboden');
// Stufen B3: Schleiereule Profi
E.nahrung['animal-barn-owl'].profi=['Vor allem Insekten','Hirsche und Wildschweine','Vor allem kleine Fische','Als erwachsenes Tier vor allem Pflanzen'];
// KR B7: Känguru, KR B10: Elefant, Biene
tausch(E.nahrung['animal-red-kangaroo'].entdecker,'Vor allem kleine Antilopen','Hirsche und Wildschweine');
tausch(E.nahrung['animal-african-savanna-elephant'].entdecker,'Vor allem kleine Säugetiere','Vor allem Robben');
tausch(E.nahrung['animal-honey-bee'].entdecker,'Insekten','Zebras und Gnus');
// Auflösungen
const A=E.aufloesung;
A['animal-lion'].futter='Bei Löwen jagen meist die Löwinnen, oft gemeinsam. Sie kommen von mehreren Seiten auf die Beute zu. So fangen sie sogar große Tiere wie Zebras.';
A['animal-cheetah'].futter='Kleine Antilopen sind flink, aber der Gepard ist noch schneller. Er schleicht sich erst nah heran. Dann rennt er los, doch nur etwa 20 Sekunden lang.';
A['animal-bengal-tiger'].futter='Der Bengaltiger lebt in Asien und jagt am liebsten große Tiere. Er wartet gut versteckt, bis die Beute nah ist. Dann packt er sie mit einem Biss in Nacken oder Kehle.';
A['animal-jaguar'].futter='Der Jaguar hat einen sehr kräftigen Biss. Damit knackt er sogar harte Panzer. Er jagt in Amerika, oft nachts aus dem Versteck.';
A['animal-common-chameleon'].futter='Das Chamäleon fängt Insekten mit seiner klebrigen Zunge. Es wartet ruhig, bis ein Insekt still sitzt. Dann schießt die Zunge weit heraus.';
// KR B9: Tipp
E.tipp={food:'Überlege: Ist das Futter größer als du, so groß wie deine Hand oder klein wie ein Krümel? Große Tiere fressen nicht immer großes Futter. Lies jede Antwort bis zum Ende.'};
fs.writeFileSync(process.argv[3],JSON.stringify(E,null,1)+'\n');
