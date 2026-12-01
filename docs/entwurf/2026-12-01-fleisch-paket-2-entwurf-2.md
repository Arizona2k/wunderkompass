# Fleisch-Paket 2, Entwurf 2: „Zurück auf Profi“ (Tierspiel `food`)

Helfer: `karten-autor` (opus/high), 01.12.2026. Bericht unverändert gesichert. Entwurf, Skripte und Messausgaben liegen in `docs/entwurf/2026-12-01-fleisch-paket-2-entwurf-2/` (aus dem Scratchpad übernommen; Kopien `neu/`, `basis/`, `weg2/`, `quellen/` nicht).

Im Projekt habe ich nichts geändert. Gearbeitet habe ich nur im Scratchpad unter `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2b/`. Basis ist `origin/test-live` 114e752; der Diff zum Arbeitsstand war leer.

**Ergebnis:** Weg 1 geht sauber auf. Giraffe, Panda, Koala, Biene und Biber spielen wieder Profi, das Schnabeltier geht auf „Profi vorerst nicht“. Auf der Messkopie laufen alle 583 Unit-Tests grün, auch mit eingebautem Tipp. Geprüft im Sinne der Prüfer ist noch nichts.

## Was gegenüber Entwurf 1 neu ist (Nummern der Entscheidungstabelle)

**Weg 1 und Biber**
- **Nr. 1, 2, 6:** Die Biber-Antwort heißt jetzt **„Rinde von Birke und Ahorn“** (vorher „Pflanzen und Rinde“). Dieser Text ist die dritte Pflanzenfalle bei Giraffe P und Koala P.
- **Nr. 5:** ADW Castor canadensis steht jetzt als Kartenquelle in `sources` und in `app/animal-inquiries.json` (`sourceUrls`).
- **Nr. 7:** Neue Biber-Kartenzeile ohne „Blätter“.
- **Nr. 10:** Biber-Auflösung mit Wintervorrat, ebenfalls ohne „Blätter“.

**Auflösungen und Kartenzeilen**
- **Nr. 8:** Koala-Auflösung im Wortlaut der Entscheidung.
- **Nr. 9:** Giraffe-Auflösung erklärt jetzt „Akazie“; der Kuh-Satz fällt weg.
- **Nr. 11:** Waschbär „packt“, ohne „aber“.
- **Nr. 12:** Giraffe-Kartenzeile ohne „Triebe“.

**Fallen**
- **Nr. 3:** Koala P: „Nektar und Pollen“ → „Ameisen und Termiten“.
- **Nr. 13:** Waschbär E bekommt „Zebras und Gnus“. Grund: ADW nennt Aas („Some raccoons eat carrion from roadkilled animals“), da wären „Hirsche und Wildschweine“ halb richtig. Längen sind gemessen: L 33 %.
- **Nr. 14:** Igel E: Akazienblätter, Nektar und Pollen, Biber-Text. Kein Oberbegriff, keine Teilmenge.
- **Nr. 15:** Gepard P zurück zur Liste aus Paket 1, also so wie auf test-live.
- **Nr. 16:** Biber E mit „Hirsche und Wildschweine“, nachgemessen. Biber E hat jetzt nur 3 Fallen (siehe Offen).
- **Nr. 17:** Biene E: „Kleine Tiere“ ist raus, „Zebras und Gnus“ ist drin.
- **Nr. 18:** Walross E ohne „Gräser und andere Pflanzen“.
- **Nr. 19:** Gelöst bei Löwe E, Feuersalamander E und Delfin E. Beim Aal E nicht gelöst; die Messung dazu steht unter Offen.
- **Nr. 20:** Blauwal-Antwort „Fast nur Krill“, Alias „Krill“. Alle sechs Fallen „Krill“ heißen jetzt „Fast nur Krill“: Eisbär P, Orca P, Spinne P, Erdmännchen P, Fuchs P, Waschbär P. Blauwal E: „Pflanzliches Material“ → „Pflanzen“.
- **Nr. 22:** Tausch: Blauwal P bekommt „Vor allem Robben“, Eisvogel P „Vor allem kleine Säugetiere“.
- **Nr. 23:** Biene P mit „Akazienblätter“ statt Biber-Text.
- **Nr. 24:** Schnabeltier auf „Profi vorerst nicht“. Beim Kurzschnabeligel P gibt es dafür zwei Tausche: „Kleine Wassertiere“ → „Fast nur Krill“ und „Früchte, Nüsse und Krebse“ → „Nektar und Pollen“. Beide alten Texte wären sonst tote Fallen.
- **Nr. 27:** Löwe P: „Insekten“ → „Akazienblätter“.
- **Nr. 29:** Panda E: „Fisch und Meerestiere“ → „Zebras und Gnus“.

**Tipp und Zahlen**
- **Nr. 28:** Futter-Tipp je Futterart, mit Text und Codevorschlag (unten).
- **Nr. 31:** Die Wort-Quote ist jetzt richtig berichtet (unter Zahlen).

**Zusätze, die nicht in der Tabelle stehen (Z1 bis Z4), alle durch Messen erzwungen**
- **Z1:** Blauwal P: Die tote Falle „Insekten“ fällt weg.
- **Z2:** Walhai P: Die tote Falle „Insekten“ wird „Vor allem Robben“.
- **Z3:** Feuersalamander P: Die tote Falle „Meerestiere“ wird zum Biber-Text.
- **Z4:** Elefant E: „Vor allem Robben“ → „Fisch und Meerestiere“. Grund: Nach Nr. 29 stand „Fisch und Meerestiere“ auf Entdecker nur noch als richtige Antwort, die Wort-Quote „fisch“ lag bei 100 %. Mit Z4 ist sie wieder bei 75 % wie auf test-live.

**Ausprobiert, aber nicht nötig:** Weg 2 habe ich nur als Rückfall gemessen (Zahlen unten).

## 1. Entwurf als JSON (einbaufertig)

Die Datei `entwurf-2.json` wendet `anwenden.cjs` an. Dieselben Daten, kompakt formatiert, liegen in `entwurf-2-kompakt.json`. Bei `nahrung` ersetzt jede Zeile die genannte Stufe vollständig; Stufen, die nicht genannt sind, bleiben wie auf test-live.

```json
{
 "diet": {"animal-giraffe":"Akazienblätter","animal-north-american-beaver":"Rinde von Birke und Ahorn","animal-blue-whale":"Fast nur Krill"},
 "kartenText": {"animal-north-american-beaver":{"Nahrung":"Rinde und Zweige von Weide, Pappel, Birke und Ahorn, dazu Wasserpflanzen."},"animal-giraffe":{"Was frisst es?":"Sie fressen Blätter und junge Zweige, oft von Akazien."}},
 "quellen": {"animal-north-american-beaver":[{"label":"University of Michigan · Animal Diversity Web · Nordamerikanischer Biber","url":"https://animaldiversity.org/accounts/Castor_canadensis/"}]},
 "pvnMinus": ["animal-giraffe","animal-giant-panda","animal-koala","animal-honey-bee","animal-north-american-beaver"],
 "pvnPlus": ["animal-platypus"],
 "nahrung": {
  "animal-giraffe": {"profi":["Bambus","Eukalyptusblätter","Rinde von Birke und Ahorn","Ameisen und Termiten"]},
  "animal-giant-panda": {"entdecker":["Zebras und Gnus","Vor allem Insekten","Eukalyptusblätter"],"profi":["Akazienblätter","Eukalyptusblätter","Nektar und Pollen","Fast nur Krill"]},
  "animal-koala": {"profi":["Bambus","Ameisen und Termiten","Rinde von Birke und Ahorn","Akazienblätter"]},
  "animal-honey-bee": {"entdecker":["Vor allem Robben","Zebras und Gnus","Fische, Vögel und auch tote Tiere","Hirsche und Wildschweine"],"profi":["Bambus","Eukalyptusblätter","Akazienblätter","Ameisen und Termiten"]},
  "animal-north-american-beaver": {"entdecker":["Meerestiere","Hirsche und Wildschweine","Fische, Vögel und auch tote Tiere"],"profi":["Nektar und Pollen","Eukalyptusblätter","Akazienblätter","Fische, Vögel und auch tote Tiere"]},
  "animal-lion": {"entdecker":["Rinde von Birke und Ahorn","Nektar und Pollen","Akazienblätter"],"profi":["Kaimane und Gürteltiere","Muscheln vom Meeresboden","Vor allem kleine Fische","Akazienblätter"]},
  "animal-cheetah": {"entdecker":["Eukalyptusblätter","Als erwachsenes Tier vor allem Pflanzen","Akazienblätter"]},
  "animal-polar-bear": {"profi":["Zebras und Gnus","Vor allem kleine Antilopen","Fast nur Krill","Vor allem kleine Fische"]},
  "animal-blue-whale": {"entdecker":["Bambus","Pflanzen","Eukalyptusblätter","Mäuse, Würmer und Beeren"],"profi":["Vor allem Robben","Muscheln vom Meeresboden","Akazienblätter","Vor allem kleine Fische"]},
  "animal-white-tailed-eagle": {"entdecker":["Nektar und Pollen","Rinde von Birke und Ahorn","Früchte, Blätter und auch Insekten"],"profi":["Vor allem Insekten","Kleine Tiere im Plankton","Verschiedene wirbellose Meerestiere","Rinde von Birke und Ahorn"]},
  "animal-walrus": {"entdecker":["Nektar und Pollen","Rinde von Birke und Ahorn","Akazienblätter"],"profi":["Vor allem kleine Fische","Vor allem Insekten","Kleine Tiere im Plankton","Nektar und Pollen"]},
  "animal-barn-owl": {"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Nektar und Pollen","Akazienblätter"],"profi":["Vor allem Insekten","Hirsche und Wildschweine","Vor allem kleine Fische","Verschiedene wirbellose Meerestiere"]},
  "animal-common-chameleon": {"entdecker":["Eukalyptusblätter","Akazienblätter","Vor allem kleine Fische"],"profi":["Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere","Verschiedene wirbellose Meerestiere","Akazienblätter"]},
  "animal-fire-salamander": {"entdecker":["Eukalyptusblätter","Bambus","Rinde von Birke und Ahorn"],"profi":["Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere","Fast nur Krill","Rinde von Birke und Ahorn"]},
  "animal-kingfisher": {"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Akazienblätter","Mäuse, Würmer und Beeren"],"profi":["Muscheln vom Meeresboden","Fast nur Krill","Ameisen und Termiten","Vor allem kleine Säugetiere"]},
  "animal-short-beaked-echidna": {"entdecker":["Rinde von Birke und Ahorn","Eukalyptusblätter","Bambus","Früchte, Nüsse und Krebse"],"profi":["Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere","Fast nur Krill","Nektar und Pollen"]},
  "animal-whale-shark": {"profi":["Vor allem kleine Säugetiere","Vor allem Robben","Muscheln vom Meeresboden","Nektar und Pollen"]},
  "animal-african-savanna-elephant": {"entdecker":["Zebras und Gnus","Insekten","Fisch und Meerestiere"]},
  "animal-european-lobster": {"profi":["Insekten","Vor allem kleine Säugetiere","Vor allem kleine Fische","Als erwachsenes Tier vor allem Pflanzen"]},
  "animal-platypus": {"entdecker":["Rinde von Birke und Ahorn","Bambus","Nektar und Pollen"],"profi":["Ameisen und Termiten","Fast nur Krill","Vor allem kleine Säugetiere","Vorwiegend Pflanzen"]},
  "animal-orca": {"entdecker":["Eukalyptusblätter","Rinde von Birke und Ahorn","Als erwachsenes Tier vor allem Pflanzen"],"profi":["Fast nur Krill","Kleine Tiere im Plankton","Insekten","Ameisen und Termiten"]},
  "animal-common-octopus": {"entdecker":["Rinde von Birke und Ahorn","Bambus","Nektar und Pollen"]},
  "animal-axolotl": {"entdecker":["Akazienblätter","Bambus","Rinde von Birke und Ahorn"],"profi":["Ameisen und Termiten","Vor allem kleine Säugetiere","Gräser und andere Pflanzen","Rinde von Birke und Ahorn"]},
  "animal-garden-cross-spider": {"profi":["Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere","Fast nur Krill","Bambus"]},
  "animal-meerkat": {"entdecker":["Rinde von Birke und Ahorn","Nektar und Pollen","Als erwachsenes Tier vor allem Pflanzen"],"profi":["Meerestiere","Fast nur Krill","Kleine Wassertiere","Eukalyptusblätter"]},
  "animal-ring-tailed-lemur": {"entdecker":["Hirsche und Wildschweine","Krebse, Fische und andere kleine Meerestiere","Zebras und Gnus"]},
  "animal-red-fox": {"entdecker":["Zebras und Gnus","Nektar und Pollen","Als erwachsenes Tier vor allem Pflanzen"],"profi":["Algen und Zooplankton","Ameisen und Termiten","Raupen: Seidenpflanzen; Falter: Nektar","Fast nur Krill"]},
  "animal-raccoon": {"entdecker":["Akazienblätter","Zebras und Gnus","Rinde von Birke und Ahorn"],"profi":["Algen und Zooplankton","Ameisen und Termiten","Fast nur Krill","Bambus"]},
  "animal-hedgehog": {"entdecker":["Nektar und Pollen","Akazienblätter","Rinde von Birke und Ahorn"]},
  "animal-atlantic-puffin": {"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Nektar und Pollen","Rinde von Birke und Ahorn"]},
  "animal-common-frog": {"entdecker":["Nektar und Pollen","Bambus","Akazienblätter"]},
  "animal-european-eel": {"entdecker":["Vorwiegend Pflanzen","Rinde von Birke und Ahorn","Bambus"],"profi":["Ameisen und Termiten","Vor allem kleine Säugetiere","Vorwiegend Pflanzen","Rinde von Birke und Ahorn"]},
  "animal-common-bottlenose-dolphin": {"entdecker":["Rinde von Birke und Ahorn","Nektar und Pollen","Bambus"]},
  "animal-eastern-clown-anemonefish": {"entdecker":["Vor allem kleine Säugetiere","Nektar und Pollen","Bambus"]},
  "animal-short-snouted-seahorse": {"profi":["Rinde von Birke und Ahorn","Vor allem kleine Säugetiere","Vor allem Insekten","Ameisen und Termiten"]}
 },
 "aufloesung": {"animal-giraffe":{"futter":"Akazien sind Bäume mit spitzen Dornen. Die Giraffe zupft ihre Blätter mit der langen Zunge ab. Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen."},"animal-north-american-beaver":{"futter":"Mit scharfen Zähnen nagt der Biber Rinde von Birke und Ahorn ab. Dazu frisst er Zweige und Wasserpflanzen. Für den Winter sammelt er Äste im Teich, als Vorrat unter dem Eis."},"animal-koala":{"futter":"Der Koala frisst Eukalyptusblätter. Für die meisten Pflanzenfresser sind sie giftig. Sein Körper ist daran angepasst. Ab und zu frisst er etwas Erde. Das hilft wohl beim Verdauen."},"animal-raccoon":{"futter":"Mit seinen geschickten Vorderpfoten packt der Waschbär Früchte, Nüsse und Krebse. Er frisst auch Insekten, Fische und Vogeleier. In Städten wühlt er sogar im Müll."}},
 "kat": {"Akazienblätter":"P","Rinde von Birke und Ahorn":"P","Fast nur Krill":"T"}
}
```

**Länge der Auflösungen (Grenze 180 Zeichen)**

| Tier | Zeichen | Wörter je Satz |
|---|---|---|
| Giraffe | 151 | 6 / 10 / 7 |
| Biber | 173 | 12 / 6 / 13 |
| Koala | 179 | 4 / 7 / 5 / 7 / 5 |
| Waschbär | 163 | 11 / 7 / 7 |

Der Biber-Satz 3 hat 13 Wörter. Er steht so in der Entscheidung (Nr. 10).

**Was `anwenden.cjs` zusätzlich setzt**

Alias hinter dem Eisbär-Anker in `compatibleLegacy.food` (`app/world-game-habitats.mjs`):
```js
  'animal-giraffe':['Pflanzen'],
  'animal-north-american-beaver':['Pflanzen und Rinde'],
  'animal-blue-whale':['Krill']
```
- In `tests/fixtures/welt-spiel-antworten.json` kommen „Akazienblätter“, „Fast nur Krill“ und „Rinde von Birke und Ahorn“ hinten dazu.
- In `tests/welt-spiel-antworten.test.mjs` wird `food:57` zu `food:60`.
- `kat.json` bekommt die drei neuen Texte.
- Das Skript bricht ab bei doppelten oder unbekannten Fallentexten (Weg A), bei doppelter Quellen-URL und bei schon vorhandenem Alias-Schlüssel.

**Nr. 28: Futter-Tipp je Futterart** (gilt nur auf Profi und Experte; liegt in der Messkopie, Skript `tipp-anwenden.cjs`)

| Futterart | Tipp | Zeichen |
|---|---|---|
| plant | „Wo lebt das Tier, und was wächst dort? Welchen Teil der Pflanze frisst es? Lies jede Antwort bis zum Ende.“ | 106 |
| mixed | „Frisst das Tier mehr Pflanzen oder mehr Tiere? Wo sucht es sein Futter: im Wasser, am Boden oder auf Bäumen? Lies jede Antwort bis zum Ende.“ | 140 |

- Tierfresser und `stages` (Monarchfalter) behalten den heutigen Tipp `hints.food`.
- Entdecker und `stufe` undefined behalten ihn auch. Auf Entdecker haben die Fallen fast immer eine andere Futterart; ein Tipp je Futterart verriete dort die Lösung. So bleiben auch die Browser-Aufrufe `worldGameHint(game,q,'entdecker')` und `worldGameHint(game,q)` unverändert.
- **Eigenfund:** Meine erste Fassung hatte „welche Pflanzen wachsen dort“. „Pflanzen“ ist wörtlich die Antwort von Elefant und Känguru; beide stehen zurzeit auf „Profi vorerst nicht“. Darum steht jetzt „was wächst dort“. Gegengeprüft: Kein Tipp enthält eine `diet` seiner Futterart wörtlich.
- `world-games.tsx` übergibt `gespielt`. Experte wird über `weltSpielStufe` zu Profi.

```js
import futterDaten from './world-game-food-data.json' with {type:'json'};
const FUTTERART=new Map(futterDaten.entries.map(row=>[row.id,row.comparison]));
const FUTTER_TIPP={plant:'…', mixed:'…'};
// in worldGameHint, direkt vor `return hints[game]??…`:
 if(game==='food'&&(stufe==='profi'||stufe==='experte')){const tipp=FUTTER_TIPP[FUTTERART.get(item.id)??''];if(tipp)return tipp;}
```

## 2. Quellen (⚠ = bitte besonders prüfen)

**Biber-Antwort und Kartenzeile**
- ADW Castor canadensis, https://animaldiversity.org/accounts/Castor_canadensis/: „eat bark and cambium … favorites include willow, maple, poplar, beech, birch, alder, and aspen“, „water vegetation“, „Logs and twigs are often stored underwater for winter feeding“.
- Smithsonian, https://www.nationalzoo.si.edu/animals/beaver: „poplar, aspen, willow, birch and maple“, „woody stems and aquatic plants“, Äste als Vorrat am Teichgrund.

**Warum Birke und Ahorn, nicht Weide oder Pappel**
- Weide und Pappel gibt es auch in Afrika (Salix mucronata; Populus ilicifolia am Tana in Kenia).
- Buche ist auch nicht sicher: Nothofagus heißt in Australien „southern beech“.
- ⚠ Dass Birke (Betula) und Ahorn (Acer) in Afrika südlich der Sahara und in Australien nicht heimisch sind, habe ich aus allgemeinem Wissen, ohne eigene Quelle. Restrisiko: gepflanzte Bäume in Gärten.

**Giraffe und Koala fressen Rinde allgemein**
- ⚠ Die Falle „Rinde von Birke und Ahorn“ ist bei beiden nur über die Baumart falsch.
- Giraffe: SDZG Fact Sheet, https://ielc.libguides.com/sdzg/factsheets/giraffes/diet: „Eat seeds, pods, acacia bark, flowers“.
- Koala: https://ielc.libguides.com/sdzg/factsheets/koala/diet: „occasionally bark“.

**Panda (darum ohne Biber-Text)**
- ⚠ https://ielc.libguides.com/sdzg/factsheets/giantpanda/diet: „Consume leaves, stems, roots, fruits, and barks in very small amounts“. Dazu Aas und Knochen, etwa von Wildschweinen. Darum stehen beim Panda weder der Biber-Text noch „Hirsche und Wildschweine“.

**„Unter dem Eis“**
- ⚠ Weder ADW noch Smithsonian sagen „unter dem Eis“ wörtlich. Belegt sind nur „underwater for winter“ und der Vorrat am Teichgrund. Der Satz stand schon in der geprüften alten Fassung (Nr. 10).

**Giraffe: Auflösung und Kartenzeile**
- SDZ, https://animals.sandiegozoo.org/animals/giraffe: Akazienblätter als Lieblingsfutter, Zunge um die Dornen, „thick, sticky saliva that coats any thorns they might swallow“.
- Columbus Zoo, https://www.columbuszoo.org/animals/giraffe: „thorny acacia trees“.
- SDZG, siehe oben: Blätter und junge Zweige.

**Koala-Auflösung**
- SDZ, https://animals.sandiegozoo.org/animals/koala: „Most herbivores can’t tolerate eucalypts … coadapted“, „a little dirt … to help them digest“.
- „wohl“ steht da, weil der Grund nicht erforscht ist.

**Waschbär (Auflösung und Nr. 13)**
- ADW Procyon lotor, https://animaldiversity.org/accounts/Procyon_lotor/: „fruits to nuts“, „Crayfish, insects, rodents, frogs, fish, and bird eggs“, Vorderpfoten, „trash“, „carrion from roadkilled animals“.
- ⚠ „Zebras und Gnus“ ist nur über Afrika sicher falsch.

**Blauwal (Nr. 20, 22)**
- ADW Balaenoptera musculus: „principally krill“, dazu kleine Fische. „Fast nur Krill“ steht schon auf der Karte.
- „Vor allem Robben“ ist falsch: Wale filtern Plankton.

**Eisvogel (Nr. 4, 22)**
- ADW Alcedo atthis: Futter „fish, insects, aquatic crustaceans, other marine invertebrates“, keine Säugetiere.
- ⚠ Eisvogel P „Muscheln vom Meeresboden“ (schon auf test-live): ADW nennt „other marine invertebrates“. Falsch bleibt die Falle nur über „vom Meeresboden“; Eisvögel tauchen flach.

**Kurzschnabeligel (Nr. 24)**
- ADW und SDZG, https://ielc.libguides.com/sdzg/factsheets/short-beaked-echidna/diet: Ameisen, Termiten, Wirbellose am Boden.
- „Fast nur Krill“ und „Nektar und Pollen“ sind darum sicher falsch.

**Biene (Nr. 23)**
- Zoo Frankfurt (Quelle aus Entwurf 1): Nektar und Pollen.
- ADW Apis mellifera: „feed on pollen and nectar … also eat honey“.
- Fressen keine Blätter; darum ist „Akazienblätter“ sicher falsch.

**Löwe (Nr. 27)**
- „Akazienblätter“ gehört der Giraffe und ist ein reiner Pflanzentext. Die Quelle aus Entwurf 1 gilt weiter.

**Tipp (Nr. 28)**
- ⚠ Der Pflanzen-Tipp „Wo lebt das Tier …“ kann bei zwei Fallen kippen:
  - Akazien (Wattle) wachsen auch in Australien. Für den Koala trägt „Akazienblätter“ dann nur noch über „Blätter“ und den Futterwechsel.
  - Eukalyptus steht in China in Plantagen. Das betrifft den Panda P. Ein Beleg fehlt; das Restrisiko ist in Nr. 32 schon angenommen.

**Restrisiken aus Nr. 32** gelten unverändert.

## 3. Umformuliert (mit Alias)

| Tier | alt | neu | Alias |
|---|---|---|---|
| `animal-giraffe` | „Pflanzen“ | „Akazienblätter“ | „Pflanzen“ |
| `animal-north-american-beaver` | „Pflanzen und Rinde“ | „Rinde von Birke und Ahorn“ | „Pflanzen und Rinde“ |
| `animal-blue-whale` | „Krill“ | „Fast nur Krill“ | „Krill“ |

- Fallentexte, Auflösungen, Kartenzeilen und der Tipp werden nicht gespeichert; sie brauchen keinen Alias.
- Gespeicherte Antwort-Reihenfolgen der geänderten Listen fallen bei `validWorldGameOrder` auf neu gezogene Reihenfolgen zurück. Nichts geht verloren.

## 4. Zahlen

Gemessen auf der Messkopie mit `mess/messen-mit-r7.cjs`, `je-tier.cjs`, `pruef-extra.cjs`, `kind-wasser.cjs`, `probe-nr30.cjs` und `ueber.cjs`. Alle Zahlen sind nachgezählt, keine geschätzt.

**Grundwerte**

| Messung | test-live | Entwurf 1 | Entwurf 2 |
|---|---|---|---|
| Entdecker (48 Tiere): einzige längste / kürzeste / Form | 27,0 / 14,4 / 31,9 % | 22,2 / 15,5 / 22,4 % | **22,6 / 13,9 / 19,4 %** |
| Profi, gespielte Tiere | 17 | 22 | **21** |
| Profi: einzige längste / kürzeste / Form | 5,9 / 11,8 / 26,5 % | 9,1 / 11,4 / 11,4 % | **8,3 / 10,7 / 11,9 %** |
| Profi ohne Fachwissen lösbar | 0 % | 0 % | 0 % |
| Profi über die Wasser-Abkürzung | 7,4 % | 8,0 % | **3,6 %** |

**Grenzen je Tier und tote Fallen**

| Messung | test-live | Entwurf 1 | Entwurf 2 |
|---|---|---|---|
| Fälle über der Grenze je Tier | 29 | 5 | **4** |
| Tote Fallen auf Profi | 15 | – | **2** (Hummer, Nr. 26) |
| Profi-Aufgaben mit toter Falle | 57,4 % | – | **4,8 %** |
| R6 (häufigster Fallentext auf Profi) | – | 7 | 7× (Akazienblätter, Vor allem kleine Säugetiere) |

Die 4 Fälle über der Grenze in Entwurf 2:
- Panda E und P: K 100 %. Das ist der Preis von Nr. 20; „Bambus“ ist kurz.
- Meeresschildkröte E und Sepia E: L 100 %, alter Stand, beide auf „Profi vorerst nicht“.

**Je Tier (L/K/Form in %)**

| Tier | Entdecker | Profi |
|---|---|---|
| Giraffe | 0/33/33 | 0/25/0 |
| Koala | 0/33/33 | 0/0/0 |
| Biene | 17/17/0 | 0/0/25 |
| Biber | 33/0/0 | 25/0/0 |
| Blauwal | 17/17/0 | 0/25/0 |
| Kurzschnabeligel | 17/17/17 | 0/0/0 |
| Walross | 33/0/33 | 25/0/25 |
| Löwe | 0/33/0 | 0/25/25 |
| Eisvogel | 0/33/33 | 0/0/25 |

Waschbär E 33/0/0 und Igel E 33/0/0; Profi spielen beide nicht.

**Wort-Quote Entdecker (Nr. 31, richtig berichtet)**
- test-live: raupen 100 % (Anteil 4,2 %), wirbellose 100 % (4,2 %), fisch 75 % (5,6 %).
- Entwurf 2: dieselben drei, dazu neu **vorwiegend 75 % (5,6 %)**.
- Auf Profi gibt es keine Wort-Quote. `ratemuster` bleibt grün: nichts liegt bei Anteil ≥ 5 % und Quote ≥ 80 % zugleich.

**Zusatzmessungen**

| Messung | test-live | Entwurf 2 |
|---|---|---|
| Entdecker-Aufgaben mit Bambus oder Eukalyptus | 56,0 % | 35,8 % |
| Listen mit „Als erwachsenes …“ | 13 | 9 |
| Listen mit mehr als einem Pflanzen-Oberbegriff | 3 | 0 |
| kind-wasser Profi | 12,5 % bei 6 Landtieren | 5,0 % bei 10 |
| kind-wasser Entdecker | 9,7 % | 9,0 % |

**Probe der Tests aus Nr. 30**

| Test | Ergebnis |
|---|---|
| Mindestzahl | 21 gespielt, verlangt ≥ 16: ok |
| Futterarten | animal 16, plant 5: zwei Klassen mit ≥ 4, ok |
| Liste „Profi vorerst nicht“ | 27 IDs |
| Tote Fallen | 2 (Hummer: „Insekten“, „Als erwachsenes Tier vor allem Pflanzen“) |

**Unit-Tests auf der Messkopie** (nach `node scripts/export-content.mjs`)
- `neu`: 583/583 mit Entwurf und Tipp, gelaufen nach frischem Neuaufbau mit `messkopie.sh`.
- `basis`: 583/583.

**Weg 2 als Rückfall** (Giraffe und Koala weiter auf „Profi vorerst nicht“, Listen sonst wie Entwurf 2)
- 19 Tiere gespielt, Futterart plant nur 3. Das braucht die Testvariante „je ≥ 3“.
- 11 tote Fallen, 32,9 % der Profi-Aufgaben haben eine.
- Profi L/K/Form 9,2/10,5/13,2 %.
- So nicht einbaufertig: Weg 2 bräuchte überarbeitete Listen.

## 5. Offen

1. **Panda ohne Biber-Text.** Das weicht vom Satz der Entscheidung ab („bei Panda sicher falsch“). SDZG nennt „barks in very small amounts“, und Birke und Ahorn wachsen im Panda-Gebiet. Darum habe ich den Text beim Panda nicht genommen.
2. **Blauwal E „Pflanzen“:** Ein Oberbegriff neben „Bambus“ und „Eukalyptusblätter“, wie Nr. 20 es vorgibt. Das ist dasselbe Muster wie in Nr. 19. Zudem ist „Pflanzen“ jetzt ein Alias der Giraffe; er darf darum nie in die Giraffen-Liste.
3. **Aal E behält „Vorwiegend Pflanzen“ neben „Bambus“** (Nr. 19 nicht gelöst). Gemessen: Jeder Ersatz (Akazienblätter, Nektar und Pollen, Eukalyptusblätter) hebt die Wort-Quote „vorwiegend“ auf Entdecker von 75 % auf 100 %; das Wort stünde dann nur noch bei richtigen Antworten.
4. **„vorwiegend“ 75 % auf Entdecker:** Es fehlt eine weitere Falle mit „Vorwiegend“. Eine Neuaufnahme habe ich nicht gemacht, weil Kinder den Text früher abgelehnt hatten.
5. **Biber E hat nur 3 Fallen.** Mit 4 läge L bei 50 %.
6. **Hummer P behält 2 tote Fallen** (Nr. 26, BACKLOG).
7. **Panda K 100 % auf Entdecker und Profi:** „Bambus“ ist immer die kürzeste Antwort. In Nr. 20 angenommen.
8. **Tipp:** Auf Entdecker bleibt er unverändert. Kommen Känguru oder Elefant (Antwort „Pflanzen“) zurück auf Profi, führt die Frage „Welchen Teil der Pflanze …“ in die Irre; dann den Tipp neu fassen.
9. **Nachprüfung durch den `fakten-pruefer`:** Weg 1 mit Birke und Ahorn, außerdem Nr. 13, 22, 27, 29, Z2 („Vor allem Robben“ beim Walhai) und Z3 (Biber-Text beim Feuersalamander).

## Ideen

1. **Test „Tipp enthält keine richtige Antwort“ fürs Tierspiel.** Er prüft jeden Text aus `FUTTER_TIPP` und `hints.food` gegen alle `diet` der eigenen Futterart, ohne Groß- und Kleinschreibung. Anlass: mein eigener Fund „welche Pflanzen“ = Antwort von Elefant und Känguru. Ein einzeiliger Test hätte ihn gefangen, Regel 3 steht bisher nur als Satz.
2. **Test „Kein Alias als Falle beim eigenen Tier“.** Kein Text aus `compatibleLegacy.food[id]` darf in `nahrung[id]` stehen, sonst zählt die Falle als richtig. Anlass: Der Giraffen-Alias „Pflanzen“ ist zugleich die `diet` von Elefant und Känguru, also nach Weg A eine erlaubte Falle für jedes Tier.

## Für meine Anleitung

1. Bei „Zahlen in einer Kopie“ fehlt, dass `messen-mit-r7.cjs` die Datei `docs/entwurf/2026-11-30-tier-fallen-skripte/stufen-messung/kat.json` aus der Kopie liest. Die Ordnerliste (`app`, `tests`, `scripts` …) muss dieses `docs`-Stück mit einschließen, sonst bricht die Messung ab.
2. Zum Pflichtsatz „Kein Tipp enthält die richtige Antwort wörtlich“ ergänzen: Tipps, die für mehrere Tiere gelten, gegen alle Antworten dieser Gruppe prüfen, auch gegen Tiere auf „Profi vorerst nicht“, weil sie zurückkommen können.

## Dateien

Alle unter `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2b/`:

- **Entwurf**
  - `entwurf-2.json`
  - `entwurf-2-kompakt.json` (gleicher Inhalt)
- **Skripte**
  - `entwurf-bauen.cjs`
  - `anwenden.cjs`
  - `tipp-anwenden.cjs`
  - `messkopie.sh` (baut `neu/` frisch aus origin/test-live, mit Entwurf und Tipp)
  - `probe-nr30.cjs`
  - `ueber.cjs`
  - `mess/messen-mit-r7.cjs` (Pfad zu kat.json jetzt relativ), `mess/je-tier.cjs`, `mess/kind-wasser.cjs`
  - `pruef-extra.cjs`
- **Messausgaben**
  - test-live: `vorher-r7.txt`, `vorher-je-tier.txt`, `vorher-extra.txt`, `vorher-wasser-p.txt`, `vorher-wasser-e.txt`, `vorher-nr30.txt`
  - Entwurf 2: dieselben Dateien als `nachher-*.txt`
  - Weg 2: `weg2-r7.txt`, `weg2-je-tier.txt`, `weg2-nr30.txt`
  - Entwurf 1: `alt/mess-1/`
  - Unit-Tests: `test-vorher.txt`, `test-nachher.txt`, `test-nachher-tipp.txt`
- **Kopien**
  - `neu/` (Messkopie)
  - `basis/` (test-live)
  - `weg2/` (nur `app` und kat.json)
  - `quellen/` (geladenes HTML)
