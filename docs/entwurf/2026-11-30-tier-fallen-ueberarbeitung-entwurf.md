## Tier-Spiele „Wer frisst was?“ (`food`) und „Tier & Lebensraum“ (`habitats`): Entwürfe zu den Punkten 1 bis 6

> Helferbericht (karten-autor, opus), von Claude unverändert gesichert. Entwurf bzw. Befund, noch nicht umgesetzt.

Der Entwurf ist fertig. Ich habe keine Projektdatei geändert. Nachgerechnet habe ich in einer Kopie: eine Kopie des Tier-Branches im Scratchpad (beim Chatwechsel verloren, nicht gesichert).

**Tests in der Kopie:** Nach dem Neuerzeugen der abgeleiteten Dateien (`scripts/export-content.mjs`) laufen 556 von 557 Unit-Tests. Der eine rote Test ist erwünscht: In `tests/ratemuster.test.mjs` muss `AUSNAHMEN['welt:food:profi'] = ['verschiedene']` gestrichen werden. Der Fund ist behoben, auch ohne Weg C.

**Noch nicht gelaufen:** `pnpm run check`, `learning-navigation` (Browser) und alle Prüfer. Nichts davon ist geprüft. Fakten, Sprache und Stufen prüfen danach fakten-pruefer, kinder-redaktion und stufen-pruefer.

---

## 1 und 2: Ratemuster und größerer Fallen-Vorrat

### Welchen Weg ich empfehle

**Weg A, empfohlen:** Nur Fallen aus dem vorhandenen Vorrat tauschen, kein Code.
- Jede Falle bleibt der genaue `diet`-Text eines anderen Tiers.
- Darum bleibt die gelobte Rückmeldung „Deine Antwort passt zu einem anderen Tier: X“ erhalten.

**Weg B, nicht empfohlen:** Eigene Fallentexte.
- Dafür müssten Code und der Test „nur Texte anderer Tiere“ geändert werden.
- Die Rückmeldung „passt zu einem anderen Tier“ fiele weg, und bei reinen Pflanzen- oder Fleischfressern hilft es kaum.

**Weg C, Option:** Kürzere richtige Antworten nur für Rotfuchs und Waschbär (Liste „Umformuliert“ unten).
- Nur so verschwindet das letzte große Längensignal bei Allesfressern.
- Kostet einen Alias, eine Code-Erweiterung, einen neuen `world-index` und `export:data`.

### Neue Enthaltungsregel (mein Vorschlag, bitte bestätigen)

**R2:** Ist die richtige Antwort ein allgemeines Pflanzenwort, kommt keine Falle mit einer bestimmten Pflanze, die das Tier fressen könnte.
- Allgemeine Pflanzenwörter: „Pflanzen“, „Vorwiegend Pflanzen“, „Gräser und andere Pflanzen“, „Blätter und andere Pflanzenteile“, „Pflanzliches Material“, „Pflanzen und Rinde“, „Vor allem Pflanzen …“, „Als erwachsenes Tier vor allem Pflanzen“.
- Bestimmte Pflanzen: Eukalyptusblätter, Bambus, Nektar und Pollen, Algen.
- Begründung: So wurde beim Elefanten schon mit Bambus entschieden.

Daneben gelten die alten Regeln:
- Eine Falle fliegt raus, wenn sie teilweise passt.
- Gestrichene Paare kommen nicht zurück.
- Neu: keine fast gleichen Antworten in derselben Liste, z. B. „Insekten“ neben „Vor allem Insekten“.

### Entwurf als JSON

Ersetzt nur die genannten Listen in `app/world-game-tier-fallen.json` → `nahrung`. Alle anderen Tiere und Stufen bleiben unverändert.

```json
{
 "nahrung": {
  "animal-african-savanna-elephant": {"entdecker":["Vor allem kleine Fische","Ameisen und Termiten","Vor allem kleine Säugetiere","Kleine Beutetiere","Vor allem Insekten","Verschiedene tierische und pflanzliche Nahrung"],"profi":["Insekten","Kleine Tiere","Algen und Zooplankton","Vor allem kleine Fische","Verschiedene tierische und pflanzliche Nahrung","Kleine Beutetiere"]},
  "animal-lion": {"entdecker":["Eukalyptusblätter","Nektar und Pollen","Blätter und andere Pflanzenteile","Bambus","Algen und Zooplankton","Pflanzen"],"profi":["Insekten","Krill","Vor allem kleine Säugetiere","Kleine wirbellose Tiere","Kleine Wassertiere"]},
  "animal-cheetah": {"profi":["Krill","Kleine wirbellose Tiere","Meerestiere","Insekten","Pflanzen"]},
  "animal-bengal-tiger": {"profi":["Krill","Vor allem kleine Säugetiere","Kleine wirbellose Tiere","Insekten"]},
  "animal-giraffe": {"entdecker":["Fisch und Meerestiere","Vor allem kleine Säugetiere","Insekten","Kleine Tiere","Fleisch","Krebse, Fische und andere kleine Meerestiere","Kleine wirbellose Tiere"],"profi":["Insekten","Kleine Tiere","Je nach Gruppe verschiedene Beutetiere","Ameisen und Termiten"]},
  "animal-giant-panda": {"profi":["Eukalyptusblätter","Nektar und Pollen","Algen und Zooplankton","Krill"]},
  "animal-western-lowland-gorilla": {"profi":["Krebse, Fische und andere kleine Meerestiere","Fleisch","Fisch und Meerestiere","Vor allem kleine Fische"]},
  "animal-bornean-orangutan": {"profi":["Algen und Zooplankton","Vor allem kleine Fische","Meerestiere","Kleine Tiere im Plankton"]},
  "animal-polar-bear": {"entdecker":["Pflanzen und Rinde","Raupen: Seidenpflanzen; Falter: Nektar","Bambus","Eukalyptusblätter","Früchte, Blätter und auch Insekten","Vor allem Pflanzen, auch kleine Tiere"],"profi":["Krill","Vor allem wirbellose Bodentiere","Insekten","Ameisen und Termiten"]},
  "animal-emperor-penguin": {"profi":["Pflanzen und Rinde","Vor allem Pflanzen, auch kleine Tiere","Vor allem Insekten","Raupen: Seidenpflanzen; Falter: Nektar"]},
  "animal-blue-whale": {"profi":["Vor allem kleine Fische","Vor allem Insekten","Vor allem wirbellose Bodentiere","Ameisen und Termiten","Pflanzen"]},
  "animal-common-bottlenose-dolphin": {"profi":["Pflanzliches Material","Vor allem Insekten","Nektar und Pollen","Als erwachsenes Tier vor allem Pflanzen"]},
  "animal-orca": {"profi":["Als erwachsenes Tier vor allem Pflanzen","Raupen: Seidenpflanzen; Falter: Nektar","Krill","Algen und Zooplankton","Insekten"]},
  "animal-common-octopus": {"profi":["Ameisen und Termiten","Insekten","Vor allem kleine Säugetiere","Pflanzen"]},
  "animal-green-sea-turtle": {"profi":["Vor allem wirbellose Bodentiere","Vor allem kleine Fische","Nektar und Pollen","Raupen: Seidenpflanzen; Falter: Nektar","Vor allem kleine Säugetiere"]},
  "animal-red-kangaroo": {"entdecker":["Vor allem kleine Säugetiere","Kleine Tiere","Fische, Vögel und auch tote Tiere","Meerestiere","Ameisen und Termiten","Kleine wirbellose Tiere"],"profi":["Insekten","Ameisen und Termiten","Kleine Tiere","Verschiedene tierische und pflanzliche Nahrung"]},
  "animal-koala": {"entdecker":["Kleine Beutetiere","Fisch und Meerestiere","Vor allem kleine Säugetiere","Kleine wirbellose Tiere","Kleine Tiere im Plankton","Verschiedene tierische und pflanzliche Nahrung","Krebse, Fische und andere kleine Meerestiere"],"profi":["Bambus","Algen und Zooplankton","Ameisen und Termiten","Fleisch","Verschiedene tierische und pflanzliche Nahrung","Kleine Beutetiere"]},
  "animal-jaguar": {"entdecker":["Pflanzliches Material","Raupen: Seidenpflanzen; Falter: Nektar","Bambus","Eukalyptusblätter","Früchte, Blätter und auch Insekten","Pflanzen"],"profi":["Krill","Vor allem wirbellose Bodentiere","Vor allem Insekten","Ameisen und Termiten"]},
  "animal-garden-cross-spider": {"profi":["Kleine Tiere im Plankton","Meerestiere","Fische, Vögel und auch tote Tiere","Vor allem kleine Fische","Krill"]},
  "animal-dromedary": {"profi":["Ameisen und Termiten","Vor allem kleine Tiere","Vor allem wirbellose Bodentiere","Je nach Gruppe verschiedene Beutetiere"]},
  "animal-white-tailed-eagle": {"profi":["Vor allem kleine Säugetiere","Kleine wirbellose Tiere","Vor allem wirbellose Bodentiere","Als erwachsenes Tier vor allem Pflanzen","Früchte, Blätter und auch Insekten"]},
  "animal-short-beaked-echidna": {"profi":["Kleine Wassertiere","Vor allem kleine Fische","Fisch und Meerestiere","Krill","Kleine Tiere im Plankton"]},
  "animal-okapi": {"profi":["Nektar und Pollen","Algen und Zooplankton","Fleisch","Je nach Gruppe verschiedene Beutetiere","Fische, Vögel und auch tote Tiere"]},
  "animal-meerkat": {"profi":["Vor allem kleine Fische","Krebse, Fische und andere kleine Meerestiere","Verschiedene wirbellose Meerestiere","Eukalyptusblätter","Kleine Wassertiere"]},
  "animal-ring-tailed-lemur": {"profi":["Krebse, Fische und andere kleine Meerestiere","Verschiedene wirbellose Meerestiere","Vor allem kleine Fische","Algen und Zooplankton","Kleine Wassertiere"]},
  "animal-north-american-beaver": {"profi":["Nektar und Pollen","Fisch und Meerestiere","Vor allem kleine Fische","Kleine Wassertiere"]},
  "animal-walrus": {"profi":["Blätter und andere Pflanzenteile","Vor allem Insekten","Vor allem kleine Säugetiere","Als erwachsenes Tier vor allem Pflanzen"]},
  "animal-red-fox": {"profi":["Eukalyptusblätter","Nektar und Pollen","Raupen: Seidenpflanzen; Falter: Nektar","Bambus"]},
  "animal-raccoon": {"profi":["Algen und Zooplankton","Eukalyptusblätter","Bambus","Raupen: Seidenpflanzen; Falter: Nektar"]},
  "animal-hedgehog": {"profi":["Krebse, Fische und andere kleine Meerestiere","Kleine Wassertiere","Vor allem kleine Fische","Nektar und Pollen"]},
  "animal-barn-owl": {"profi":["Vor allem kleine Fische","Als erwachsenes Tier vor allem Pflanzen","Verschiedene wirbellose Meerestiere","Ameisen und Termiten","Kleine Wassertiere"]},
  "animal-kingfisher": {"profi":["Krill","Gräser und andere Pflanzen","Pflanzen und Rinde","Vor allem kleine Säugetiere"]},
  "animal-ostrich": {"profi":["Fische, Vögel und auch tote Tiere","Krebse, Fische und andere kleine Meerestiere","Vor allem kleine Fische","Verschiedene wirbellose Meerestiere"]},
  "animal-monarch-butterfly": {"profi":["Eukalyptusblätter","Bambus","Algen und Zooplankton","Je nach Gruppe verschiedene Beutetiere","Fische, Vögel und auch tote Tiere"]},
  "animal-garden-snail": {"profi":["Krill","Vor allem Insekten","Kleine Wassertiere","Fisch und Meerestiere"]},
  "animal-common-cuttlefish": {"profi":["Vor allem Insekten","Raupen: Seidenpflanzen; Falter: Nektar","Nektar und Pollen","Als erwachsenes Tier vor allem Pflanzen"]},
  "animal-short-snouted-seahorse": {"profi":["Vor allem kleine Fische","Insekten","Pflanzliches Material","Blätter und andere Pflanzenteile"]}
 }
}
```

Dieselbe Datei liegt auch hier: `docs/entwurf/2026-11-30-tier-fallen-skripte/entwurf-nahrung.json`

### Was je Tier wegfällt und dazukommt

**Abkürzungen für die Gründe beim Streichen:**

| Kürzel | Bedeutung |
|---|---|
| T | passt teilweise |
| R2 | Regel oben |
| L | Länge oder Form ausgleichen; die Falle war sachlich in Ordnung |
| V | Vorrat ausgleichen, weil die Falle zu oft vorkam |
| D | fast gleich mit einer anderen Antwort derselben Liste |

**Neue Fallen** sind „sicher falsch“, weil die Kartenquelle in der letzten Spalte ein anderes Futter nennt.

| Tier (richtig) | Stufe | weg (Grund) | neu | sicher falsch, weil (Quelle) |
|---|---|---|---|---|
| Savannenelefant („Pflanzen“) | E | – | Verschiedene tierische und pflanzliche Nahrung | frisst nur Pflanzen: „Gras, Blätter, Zweige, Früchte und Rinde“ (Karten-Fakt; San Diego Zoo: „all types of vegetation“) |
| Savannenelefant | P | Eukalyptusblätter (Spieltest Punkt 4; R2) ⚠, Nektar und Pollen (R2: SDZ nennt „flowering plants“) ⚠ | Insekten, Kleine Tiere, Verschiedene tierische und pflanzliche Nahrung, Kleine Beutetiere | wie oben (SDZ, WWF) |
| Löwe („Fleisch“) | E | – | Pflanzen | große Tiere wie Zebras und Gnus (Smithsonian NZ) |
| Löwe | P | Vor allem Insekten, Ameisen und Termiten (V) | Insekten, Krill | wie oben |
| Gepard | P | Kleine Tiere im Plankton (L) | Kleine wirbellose Tiere, Pflanzen | Antilopen, Hasen, Vögel (Smithsonian NZ) |
| Bengaltiger | P | Kleine Tiere im Plankton, Ameisen und Termiten (V, L) | – | Hirsche, Wildschweine (WWF) |
| Giraffe („Pflanzen“) | E | – | Krebse, Fische …, Kleine wirbellose Tiere | Blätter, Triebe, Akazien (SDZ) ⚠ Knochenkauen siehe Offen |
| Giraffe | P | Eukalyptusblätter, Bambus (R2), Algen und Zooplankton (R2) | Insekten, Kleine Tiere, Je nach Gruppe verschiedene Beutetiere | wie oben |
| Großer Panda („Bambus“) | P | Früchte, Blätter und auch Insekten (T: frisst „fast nur“ Bambus) ⚠ | Krill | Smithsonian NZ |
| Gorilla („Vorwiegend Pflanzen“) | P | Algen und Zooplankton, Eukalyptusblätter (R2) | Krebse, Fische …, Vor allem kleine Fische | Blätter, Stängel, Früchte, „gelegentlich kleine Wirbellose“ an Land (Smithsonian NZ) |
| Orang-Utan („Vorwiegend Pflanzen“) | P | Eukalyptusblätter (R2) | Kleine Tiere im Plankton | Früchte, Blätter, Rinde, Insekten (WWF, SDZ) |
| Eisbär („Fleisch“) | E | – | Vor allem Pflanzen, auch kleine Tiere | „vor allem Robben“ (SDZ) |
| Eisbär | P | Kleine Tiere im Plankton (L) | – | wie oben |
| Kaiserpinguin („Fisch und Meerestiere“) | P | Ameisen und Termiten, Vor allem kleine Säugetiere (V) | Pflanzen und Rinde, Vor allem Pflanzen, auch kleine Tiere | Fisch, Krill, Tintenfisch (AAD) |
| Blauwal („Krill“) | P | Vor allem kleine Säugetiere (V) | Pflanzen | „fast nur Krill“ (NOAA) |
| Großer Tümmler | P | Vor allem kleine Säugetiere (V) | Nektar und Pollen (dazu eine Antwort mit „und“, damit die richtige nicht die einzige ist) | Fische, Tintenfische, Krebstiere (NOAA) |
| Orca („Je nach Gruppe …“) | P | Kleine Tiere im Plankton, Ameisen und Termiten (L) | Als erwachsenes Tier vor allem Pflanzen, Raupen …, Algen und Zooplankton | Fische oder Robben (NOAA) |
| Krake („Meerestiere“) | P | Als erwachsenes Tier vor allem Pflanzen (Tausch gegen kürzeres Pflanzenwort, Vorrat) | Pflanzen | Krebse, Muscheln, Schnecken, Fische (Aquarium La Rochelle) |
| Grüne Meeresschildkröte | P | Eukalyptusblätter (R2) | Raupen …, Vor allem kleine Säugetiere | Seegras, Algen; Jungtiere auch kleine Tiere (NOAA) |
| Riesenkänguru („Pflanzen“) | E | – | Kleine wirbellose Tiere | Gräser, kleine grüne Pflanzen (Taronga) |
| Riesenkänguru | P | Bambus, Eukalyptusblätter, Nektar und Pollen, Algen und Zooplankton (alle R2) | Insekten, Ameisen und Termiten, Kleine Tiere, Verschiedene tierische und pflanzliche Nahrung | wie oben |
| Koala („Eukalyptusblätter“) | E | – | Verschiedene tierische …, Krebse, Fische … | „hauptsächlich Eukalyptusblätter“ (SDZ) |
| Koala | P | – | Verschiedene tierische …, Kleine Beutetiere | wie oben |
| Jaguar | E | – | Pflanzen | Hirsche, Tapire, Gürteltiere (SDZ) |
| Jaguar | P | Kleine Tiere im Plankton (L) | – | wie oben |
| Gartenkreuzspinne („Insekten“) | P | Vor allem kleine Säugetiere (V) | Vor allem kleine Fische | Wildlife Trusts |
| Dromedar („Gräser und andere Pflanzen“) | P | Eukalyptusblätter, Bambus, Algen und Zooplankton (R2) | Ameisen und Termiten, Vor allem wirbellose Bodentiere, Je nach Gruppe … | ADW, SDZ ⚠ Kamele fressen notfalls Fisch, darum alle neuen Fallen mit „vor allem“ oder Insekten |
| Seeadler | P | Krill, Kleine Tiere im Plankton, Ameisen und Termiten, Vor allem Insekten (L, V) | Vor allem wirbellose Bodentiere, Als erwachsenes Tier vor allem Pflanzen, Früchte, Blätter und auch Insekten | Fische, Vögel, Aas (RSPB, NABU) |
| Kurzschnabeligel | P | Vor allem kleine Säugetiere (V) | Vor allem kleine Fische | Australian Museum |
| Okapi („Blätter und andere Pflanzenteile“) | P | Eukalyptusblätter, Bambus (R2) ⚠ | Je nach Gruppe …, Fische, Vögel und auch tote Tiere | SDZ |
| Erdmännchen („Vor allem kleine Tiere“) | P | Meerestiere, Krill (L) | Vor allem kleine Fische, Krebse, Fische …, Verschiedene wirbellose Meerestiere | Insekten, Spinnen, Skorpione, Wurzeln, Melonen; keine Meerestiere (SDZ, Wüste) |
| Katta | P | Eukalyptusblätter (R2), Kleine Tiere im Plankton (L) | Krebse, Fische …, Verschiedene wirbellose Meerestiere, Vor allem kleine Fische | Smithsonian NZ |
| Biber („Pflanzen und Rinde“) | P | Eukalyptusblätter, Bambus, Algen und Zooplankton (R2) ⚠ | Fisch und Meerestiere, Kleine Wassertiere | Smithsonian NZ |
| Walross („Vor allem wirbellose Bodentiere“) | P | Krill, Kleine Tiere im Plankton, Ameisen und Termiten (L) | Blätter und andere Pflanzenteile, Als erwachsenes Tier vor allem Pflanzen | Muscheln am Meeresboden (FWS, MMC) ⚠ „Vor allem kleine Säugetiere“ bleibt; Walrosse fressen selten Robben, „vor allem“ macht es falsch |
| Rotfuchs („Verschiedene tierische und pflanzliche Nahrung“) | P | Ameisen und Termiten (T: frisst Insekten), Algen und Zooplankton, Krill (L) | Eukalyptusblätter, Nektar und Pollen, Bambus | ADW |
| Waschbär (wie Fuchs) | P | Ameisen und Termiten (T), Krill (L) | Eukalyptusblätter, Raupen … | ADW ⚠ „Algen und Zooplankton“ bleibt (alt) |
| Igel („Kleine wirbellose Tiere“) | P | Vor allem kleine Säugetiere (V) | Vor allem kleine Fische | Wildlife Trusts |
| Schleiereule („Vor allem kleine Säugetiere“) | P | Krill, Fisch und Meerestiere, Kleine Tiere im Plankton (L) | Vor allem kleine Fische, Als erwachsenes Tier vor allem Pflanzen, Verschiedene wirbellose Meerestiere | BTO, RSPB |
| Eisvogel („Vor allem kleine Fische“) | P | Ameisen und Termiten, Kleine Tiere im Plankton (L) | Gräser und andere Pflanzen, Pflanzen und Rinde | RSPB, BTO |
| Strauß („Vor allem Pflanzen, auch kleine Tiere“) | P | Algen und Zooplankton, Eukalyptusblätter, Bambus (R2), Meerestiere (D) | Fische, Vögel und auch tote Tiere ⚠, Krebse, Fische …, Vor allem kleine Fische, Verschiedene wirbellose Meerestiere | SDZ |
| Monarchfalter | P | Ameisen und Termiten (V) | Je nach Gruppe …, Fische, Vögel und auch tote Tiere | FWS |
| Weinbergschnecke („Pflanzliches Material“) | P | Eukalyptusblätter, Bambus, Nektar und Pollen (R2), Algen und Zooplankton (R2, T: Schnecken raspeln Algen) ⚠ | Krill, Vor allem Insekten, Kleine Wassertiere, Fisch und Meerestiere | NHM |
| Sepia | P | Ameisen und Termiten, Vor allem kleine Säugetiere (V) | Raupen …, Nektar und Pollen | Wildlife Trusts, MarLIN |
| Seepferdchen („Kleine Beutetiere“) | P | Vor allem kleine Säugetiere, Vor allem Insekten, Ameisen und Termiten (V) | Insekten, Pflanzliches Material, Blätter und andere Pflanzenteile | Wildlife Trusts, MarLIN |

**Unverändert:** Koala Entdecker/Profi bekommen nur Ergänzungen. Gar nicht angefasst sind Biene, Axolotl, Walhai, Schnabeltier, Papageitaucher, Chamäleon, Feuersalamander, Grasfrosch (Nahrung), Clownfisch, Aal und Hummer.

---

## 3: Grasfrosch, Lebensraum

**Profi-Liste** (`lebensraum["animal-common-frog"].profi`):

```json
["Wüste","Küsten mit Haltestrukturen","Savannen und trockene offene Landschaften","Korallenriffe mit Seeanemonen","Arktische Küsten und Meere"]
```

| Alt | Neu |
|---|---|
| Regenwald, Savanne, Wüste, Küsten mit Haltestrukturen | Liste oben |

- **Gestrichen:**
  - „Regenwald“: T ⚠, denn „Wälder“ steht in der Antwort; so ist es auch beim Feuersalamander entschieden.
  - „Savanne“: Ein Kind denkt bei „Grasfrosch“ an Gras und bei „Savanne“ an Grasland. Das ist zweideutig, wie das gestrichene „Blütenreiche Landschaften“.
- **Neu:** Die neuen Fallen sind sicher falsch. Der Grasfrosch braucht Teiche und feuchtes Land und lebt in Europa.
  - Quelle: The Wildlife Trusts, „breeding in ponds … woodland, gardens, hedgerows and tussocky grassland“.
  - „Savannen und trockene offene Landschaften“ ⚠ schließt das Wort „trocken“ aus. Bitte prüfen, ob es dem Kind trotzdem zu nah an „Grasland“ ist; sonst „Küsten und offenes Meer“ nehmen.
- **Ergebnis:** einzige längste vorher 100 %, jetzt 10 %; Form einzig vorher 100 %, jetzt 10 %.

**Auflösung `zuhause`, neu** (137 Zeichen, 13/11 Wörter, Texttest grün):

> „Der Grasfrosch legt seine Eier in Teiche und jagt in Wald und Garten. Den Winter verbringt er ganz unten im Teich oder unter Holzstapeln.“

- Alt stand dort „Wiesen mit hohem Gras“. Das passte nicht zur Antwort „Gewässer, Wälder und Gärten“; das war der Befund im Spieltest.
- ⚠ Grundsatz 5: Satz 1 berührt das Rätsel („Laich im Gewässer“, „Gärten und Wäldern“), aber nicht wörtlich.
- Ersatz, falls kinder-redaktion das ablehnt: „Der Grasfrosch braucht Wasser und Land. Den Winter verbringt er ganz unten im Teich oder unter Holzstapeln.“

Quellen:
- Wildlife Trusts, Common frog: https://www.wildlifetrusts.org/wildlife-explorer/amphibians/common-frog
- Woodland Trust: https://woodlandtrust.org.uk/trees-woods-and-wildlife/animals/reptiles-and-amphibians/common-frog/ („gardens, meadows and woodland“; „mud at the bottom of ponds … under piles of logs“)

## 4: Savannenelefant

- „Eukalyptusblätter“ und „Nektar und Pollen“ fallen raus (R2; SDZ: „flowering plants“).
- Neu: „Insekten“, „Kleine Tiere“, „Kleine Beutetiere“, „Verschiedene tierische und pflanzliche Nahrung“.
- Alle neuen Fallen sind sicher falsch, weil der Elefant nur Pflanzen frisst.
- „Pflanzen“ (8 Zeichen) ist nicht mehr die einzige kürzeste, weil „Insekten“ gleich lang ist. Vorher waren es 100 %, jetzt 25 %.

**Auflösung `futter`, neu** (148 Zeichen, 12/13 Wörter, Texttest grün):

> „Der Afrikanische Savannenelefant rupft mit dem Rüssel Gras und reißt Zweige ab. Weil er so viele Pflanzen braucht, frisst er etwa 16 Stunden am Tag.“

- ⚠ Das „weil“ ist gefolgert aus SDZ: „75 to 150 kilograms each day“ und „16 hours per day eating“.
- Der Vergleich „länger, als du wach bist“ fällt weg.

## 5: Denkfrage nach falscher Antwort („Wer frisst was?“)

Stelle: `app/world-game-support.mjs`, `worldGameWrongFeedback`, Konstante `schluss`, Zeilen ca. 213–223.

| Stufe | Alt | Neu |
|---|---|---|
| Profi und Experte | „Wie groß ist dieses Tier, und wo lebt es?“ | „Wo sucht dieses Tier sein Futter, und womit frisst es?“ |
| Entdecker | „Frisst dieses Tier Pflanzen, andere Tiere oder beides?“ | bleibt |
| habitats | „Wo findet dieses Tier Futter und Schutz?“ | bleibt |

- Grund: Größe hilft beim Futter kaum. Ort und Werkzeug (Rüssel, Schnabel, Zähne, Barten) führen zur Antwort, ohne sie zu verraten.
- Ersatz, die BACKLOG-Fassung: „Wo lebt dieses Tier, und womit frisst es?“
- Der Test prüft den Wortlaut: `tests/world-game-runde.test.mjs`, ca. Zeilen 262–268. Er muss angepasst werden.

## 6: Auflösungen, Schreibweise „&“ und „Ganz schön knifflig“

### Neue Auflösungen

Alle in `app/world-game-tier-aufloesung.json`, je höchstens zwei Sätze; der Texttest `world-game-learning-copy` lief in der Kopie mit 19 von 19 grün.
- Grasfrosch `zuhause`: siehe Punkt 3.
- Elefant `futter`: siehe Punkt 4.
- Erdmännchen `zuhause` (137 Zeichen):
  > „Erdmännchen wohnen im trockenen, offenen Land in Höhlen anderer Tiere. Dunkle Flecken um die Augen helfen dort gegen grelles Sonnenlicht.“
  - Jetzt passt der Text zur Antwort „Trockene offene Landschaften“.
  - Quelle: SDZ Meerkat, https://animals.sandiegozoo.org/animals/meerkat („arid … Kalahari Desert“, „burrows dug by other wildlife“, „Dark patches around their eyes cut down on the sun's glare“).
- Kaiserpinguin `zuhause` (144 Zeichen):
  > „Der Kaiserpinguin lebt ganz im Süden der Erde, in der Antarktis. Antarktis bedeutet „gegenüber der Arktis“, und die Arktis liegt ganz im Norden.“
  - ⚠ Grundsatz 5: Die Antwort „Antarktis“ wird genannt. Das ist gewollt, weil der Spieltest die fehlende Verbindung zur Antwort bemängelt hat.
  - ⚠ Neue Quelle Etymonline „Antarctic“, https://www.etymonline.com/word/Antarctic. Sie muss auf die Karte **und** in `app/animal-inquiries.json`.
  - AAD-Quelle für „Süden“ und „breed … around the Antarctic continent“: https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/
  - Möglicher Ersatz ohne neue Quelle: „Der Kaiserpinguin lebt ganz im Süden der Erde, auf dem Eis der Antarktis. Dort brütet er sogar mitten im Winter.“ ⚠ Den Winter-Teil müsste der fakten-pruefer gegen die AAD-Seite prüfen.

### Schreibweise „&“

**Empfehlung:**
- Honigbiene `habitat`: „Wiesen & Gärten“ → „Wiesen und Gärten“. Damit hat die Biene dieselbe richtige Antwort wie die Gartenkreuzspinne; das geht, denn „Pflanzen“ ist bei drei Tieren richtig.
- Axolotl `habitat`: „Flüsse & Seen“ → **„Seen und Kanäle“**.
  - Das ist sachlich genauer.
  - Quelle SDZ Axolotl, https://animals.sandiegozoo.org/animals/axolotl: „inhabit still-water lakes … Lake Xochimilco and Lake Chalco“, „Lake Xochimilco's canals“. Die Seite nennt keine Flüsse.
  - Der Karten-Intro sagt schon „Gewässern und Kanälen von Xochimilco“.
  - Weniger Folgen hätte „Flüsse und Seen“ ⚠, das ist aber sachlich schwächer.

**Folgen:**
- In allen Listen „Wiesen & Gärten“ → „Wiesen und Gärten“ (Delfin E, Krake E, Axolotl E, Erdmännchen P, Strauß P, Hummer E).
- In allen Listen „Flüsse & Seen“ → „Seen und Kanäle“ (13 Listen: Löwe E, Kaiserpinguin P, Blauwal P, Delfin P, Meeresschildkröte P, Walhai P, Spinne E, Walross P, Rotfuchs E und P, Papageitaucher P, Schnecke E, Hummer P, Sepia P, Seepferdchen P).
  - Das habe ich in der Kopie so angewendet: keine Doppelungen in einer Liste, Unit-Tests grün.
  - Biene und Spinne haben die Wiesen-Antwort in keiner eigenen Liste.
- `compatibleLegacy` in `app/world-game-habitats.mjs` ergänzen: `'animal-honey-bee':['Wiesen & Gärten'], 'animal-axolotl':['Flüsse & Seen']`.
- `habitatFilterLabel` in `app/world-selection-state.mjs` kann zur Sicherheit bleiben.
- Bei „Seen und Kanäle“ schlägt der Browser-Test `tests/browser/learning-navigation.mjs` Z. 155–162 fehl, denn `mustInclude` erwartet den Axolotl unter „Flüsse und Seen“. Dazu entsteht eine neue Filtergruppe mit einem Tier. Den Test anpassen oder vereinfachen und dann laufen lassen.
- `world-index` und `exports/content` neu erzeugen. Ohne das schlagen in der Kopie 5 Tests fehl; danach sind sie grün.

### „Ganz schön knifflig …“ (Stelle im Code, welcher Satz wann kommt)

**Text:**
- `app/kern/stufe.ts`, Zeile 70 (`stufenVorschlag`).
- „Ganz schön knifflig. Willst du eine Stufe leichter spielen?“ kommt, wenn die **letzten zwei ersten Antworten** auf dieser Stufe falsch waren.
- „Das war leicht für dich. Willst du X probieren?“ kommt nach **drei richtigen ersten Antworten** hintereinander.
- Höchstens einmal je Runde.

**Ursache 1, schon nach der ersten falschen Antwort:**
- `app/kern/stufen-vorschlag.tsx`, Zeile 8: `let folge = leereFolge();` ist eine Modul-Variable.
- Die Antworten aus „Wer frisst was?“ zählen in „Tier & Lebensraum“ und in neuen Runden mit. Der Rundenschlüssel (`'world:'+id+':'+ids`) verhindert nur einen zweiten Vorschlag, nicht das Mitzählen.

**Ursache 2, auch unter „Richtig!“:**
- `merke` zählt nur die erste Antwort je Aufgabe.
- Der Vorschlag wird bei der zweiten Antwort nicht geschlossen; `schliessen` gibt es nur bei „Nächste Aufgabe“, „Neue Runde“ und „Nein“.
- Gezeigt wird er in `app/world-games.tsx`, Zeile 64 (`{vorschlag&&<StufenVorschlagHinweis …/>}` im Rückmeldungskasten).

**Empfehlung:**
- (a) Den Vorschlag „leichter“ nur unter „Noch nicht ganz“ zeigen, „schwerer“ nur unter „Richtig!“. Zum Beispiel: Bedingung `vorschlag&&(vorschlag.richtung==='leichter')!==right`, oder bei richtiger Folgeantwort `schliessen()`.
  - Gilt gleich in `app/world-games.tsx` (57/64), `app/knowledge-challenge-game.tsx` (30/39), `app/classic-reason-game.tsx` (31/39) und `app/kern/karte/wissenskarte.tsx` (112/244).
- (b) In Spielen die Folge bei Spiel- oder Rundenwechsel neu beginnen, z. B. mit einer Option im Hook, die bei neuem `runde` die `antworten` leert. Auf Karten nicht; dort ist das Zählen über mehrere Karten gewollt.
- Den Text würde ich lassen.
- Alle Wege (Zurück, Neuladen, Stufenwechsel) prüft der code-pruefer. Die Folge liegt nie im Pass, darum geht nichts verloren.

---

## Gespeicherte Runden

- **Gestrichene Fallen:**
  - `validWorldGameOrder` (`app/world-game-bank.ts`) erklärt eine gespeicherte Reihenfolge mit einer Falle, die nicht mehr in der Liste steht, für ungültig.
  - `restoreWorldGameOrders` zieht nur diese Aufgabe neu.
  - Eine gespeicherte Auswahl, die nicht mehr angeboten wird, zeigt den vorhandenen Hinweis „Deine frühere Auswahl … gehört nicht mehr …“.
  - Fortschritt, Stempel und `geschafft` bleiben.
- **Umbenannte richtige Antworten** (Biene, Axolotl, bei Weg C Fuchs und Waschbär) brauchen einen Alias in `compatibleLegacy`.
  - Für Nahrung (nur Weg C) muss `worldGameAnswerCorrect` erweitert werden, denn es wertet Altantworten bisher nur bei `game==='habitats'`.
- `tests/fixtures/gespeicherte-antworten*.json` enthalten keine Antworten aus `food` oder `habitats`. Keine Fixture ist betroffen.
- Ein Browser-Test mit einem alten Spielstand (gestrichene Falle plus umbenannte Lebensraum-Antwort) wäre gut. Ich habe ihn nicht geschrieben und nicht laufen lassen.

---

## Zählung

**Anteil „richtig, wenn gezeigt“ je ganzer Antwort** (Grenze 80 %): erwartet über alle Ziehungen, nur Texte, die irgendwo richtig sind. Skript: `docs/entwurf/2026-11-30-tier-fallen-skripte/quote.cjs`

| Gruppe | vorher über 80 % | nachher über 80 % |
|---|---|---|
| Nahrung Entdecker | 5 von 35 (u. a. „Verschiedene tierische und pflanzliche Nahrung“ 100 %, „Pflanzen“ 88 %, „Kleine wirbellose Tiere“ 83 %) | **0 von 35** |
| Nahrung Profi | 8 von 35 (u. a. „Pflanzen“, „Kleine Tiere“, „Kleine Beutetiere“, „Verschiedene …“ je 100 %) | **0 von 35** (höchste: „Vorwiegend Pflanzen“ 73 %, „Fleisch“ 65 %) |
| Lebensraum Entdecker | 2 von 37 | 2 von 36 (nicht im Auftrag, siehe Offen) |
| Lebensraum Profi | 5 von 37 | 5 von 36 (siehe Offen) |

**Einzige längste und einzige kürzeste:** Mittel je Tier über alle 3er-Ziehungen auf Profi. Skript: `docs/entwurf/2026-11-30-tier-fallen-skripte/analyse.cjs`

| Gruppe | einzige längste | einzige kürzeste | Form einzig |
|---|---|---|---|
| Nahrung Profi vorher | 30,9 % | 18,9 % | 24,6 % |
| Nahrung Profi nachher (Weg A) | **12,3 %** | **13,4 %** | **11,8 %** |
| Nahrung Profi mit Weg C | 9,7 % | 13,3 % | 8,0 % |
| Lebensraum Profi vorher | 24,8 % | 23,9 % | 23,1 % |
| Lebensraum Profi nachher (nur Grasfrosch) | 22,9 % | 23,9 % | 21,3 % |

- Die 45 %-Grenze in `tests/world-game-runde.test.mjs` ist grün.
- **Bleiben 100 % (ohne Weg C):**
  - Rotfuchs und Waschbär (längste und Form): Der Text ist mit 46 Zeichen der längste im Vorrat.
  - Meeresschildkröte (39): Nur 44er- und 46er-Texte wären länger, und die passen teilweise.
  - Sepia (44).
  - Blauwal (kürzeste): „Krill“ ist der kürzeste Text im Vorrat.
- **Nutzung je Falle auf Profi:**

| Falle | vorher | nachher |
|---|---|---|
| Ameisen und Termiten | 26 | 16 |
| Vor allem kleine Säugetiere | 24 | 17 |
| Algen und Zooplankton | 17 | 10 |
| Eukalyptusblätter | 16 | 7 |
| Krill | 15 | 12 |
| Bambus | 13 | 7 |
| Plankton | 12 | 3 |

  Danach folgt „Vor allem kleine Fische“ mit 16.

---

## Quellen und ⚠ für den fakten-pruefer

**Karten-Quellen**, aus `app/world-catalog.json`, nichts Neues außer Etymonline:
- SDZ: Elefant, Giraffe, Koala, Eisbär, Okapi, Erdmännchen, Strauß, Axolotl
- Smithsonian NZ: Löwe, Gepard, Panda, Gorilla, Katta, Biber
- WWF: Tiger, Orang-Utan
- NOAA: Blauwal, Tümmler, Orca, Meeresschildkröte
- AAD: Kaiserpinguin
- Taronga: Känguru
- ADW: Rotfuchs, Waschbär, Dromedar
- RSPB, BTO, NABU: Seeadler, Schleiereule, Eisvogel
- FWS: Monarchfalter, Walross
- Wildlife Trusts: Grasfrosch, Igel, Spinne, Sepia, Seepferdchen
- MarLIN: Sepia, Seepferdchen
- NHM: Weinbergschnecke
- Australian Museum: Kurzschnabeligel
- Aquarium La Rochelle: Krake

**Besonders prüfen (⚠):**
- R2-Streichungen allgemein (Elefant, Giraffe, Känguru, Dromedar, Okapi, Biber, Strauß, Gorilla, Orang-Utan, Katta, Meeresschildkröte, Weinbergschnecke).
- Panda: „Früchte, Blätter und auch Insekten“ gestrichen.
- Giraffe: Neue Fallen sind tierisch. Giraffen kauen manchmal Knochen; „Fleisch“ als Falle war hier schon gestrichen.
- Walross und Seeadler: „Vor allem kleine Säugetiere“ bleibt; das „vor allem“ trägt die Aussage.
- Strauß: „Fische, Vögel und auch tote Tiere“.
- Waschbär: „Algen und Zooplankton“ bleibt.
- Weinbergschnecke: „Krill“ und „Fisch und Meerestiere“ sind sicher falsch. Bitte zusätzlich prüfen, ob Schnecken Aas oder Insekten fressen; darum steht dort nur „Vor allem Insekten“.
- Grasfrosch: „Savannen und trockene offene Landschaften“.
- Kaiserpinguin: Etymonline als neue Quelle.
- Elefant: das gefolgerte „weil“.

---

## Umformuliert (alt → neu)

| Tier, Feld | alt | neu |
|---|---|---|
| Honigbiene `habitat` | „Wiesen & Gärten“ | „Wiesen und Gärten“ |
| Axolotl `habitat` | „Flüsse & Seen“ | „Seen und Kanäle“ (oder „Flüsse und Seen“) |
| nur Weg C: Rotfuchs `diet` | „Verschiedene tierische und pflanzliche Nahrung“ | „Mäuse, Würmer und Beeren“ ⚠ ADW prüfen |
| nur Weg C: Waschbär `diet` | „Verschiedene tierische und pflanzliche Nahrung“ | „Früchte, Nüsse und Krebse“ ⚠ ADW prüfen |

Zu Weg C:
- Die neu ergänzten Fallen „Verschiedene tierische …“ werden ersetzt:
  - Elefant, Koala, Känguru (Profi) bekommen „Mäuse, Würmer und Beeren“, aber nur, wenn die Beeren beim Elefanten nicht teilweise passen; sonst Koala und Blauwal.
  - Gepard und Koala (Entdecker) bekommen „Früchte, Nüsse und Krebse“, Koala (Profi) zusätzlich.
- In der Kopie gerechnet: Fuchs und Waschbär kommen auf 25 % längste und 0 % Form, alle Unit-Tests bis auf die Ausnahme grün. Für 80 % fehlen dann noch zwei Ergänzungen: „Früchte …“ bei Koala Profi, „Mäuse …“ bei Blauwal Entdecker.
- Prüfen, ob der Text in den Karten-Fakten oder in der Tierdetektiv-Rückmeldung wörtlich vorkommt.

---

## Offen

1. R2 als Regel bestätigen. Sie macht einige Profi-Listen etwas leichter. Präzedenz: „im Zweifel raus“.
2. Weg C ja oder nein. Ohne Weg C bleiben Fuchs und Waschbär beim Längenmuster auf 100 %.
3. Rotfuchs und Waschbär auf Profi haben nur Pflanzen-Fallen. Die richtige Antwort ist die einzige mit Tieren. Das soll der stufen-pruefer bewerten; Weg C löst es mit.
4. Okapi und Biber behalten „Nektar und Pollen“, weil N15 das behalten hat. Nach R2 müsste es eigentlich raus ⚠. Das entscheidet der fakten-pruefer.
5. Lebensraum: Weitere Tiere mit dem Grasfrosch-Muster (100 % längste oder Form) sind Kurzschnabeligel, Katta, Rotfuchs, Igel, Strauß, Feuersalamander, Weinbergschnecke, Erdmännchen und Monarchfalter. Einzige kürzeste: Tiger, Blauwal, Tümmler, Orca, Krake, Schildkröte, Koala, Walhai, Dromedar.
   - Dazu sind „Küsten und Seen“, „Wälder und offene Landschaften“, „Flüsse und Feuchtgebiete“, „Wälder, Offenland und Siedlungen“ und „Feuchte Wälder und Larvengewässer“ auf Profi nie eine Falle. Darum sind sie zu 100 % richtig, wenn sie erscheinen.
   - Mein Vorschlag: das als nächstes Paket.
6. Fast gleiche Paare, die es schon vorher gab: Lebensraum „Arktis“ und „Antarktis“, „Trockene offene Landschaften“ und „Offene Landschaften“, „Wald“ und „Regenwald“; Nahrung beim Aal „Vorwiegend Pflanzen“ und „Pflanzen und Rinde“. Beim Löwen auf Entdecker stehen „Pflanzen“ und „Blätter und andere Pflanzenteile“ nebeneinander.
7. Sepia Profi zeigt „Raupen: …; Falter: Nektar“ und „Nektar und Pollen“ zusammen. Das ist kein Fehler, aber zweimal „Nektar“.
8. Grasfrosch Nahrung „Kleine Tiere“ (BACKLOG) habe ich nicht angefasst.

---

**Dateien:**
- Entwurf-JSON: `docs/entwurf/2026-11-30-tier-fallen-skripte/entwurf-nahrung.json`
- Skripte im selben Ordner: `neu-nahrung.cjs`, `neu-lebensraum.cjs`, `zusatz.cjs`, `anwenden.cjs`, `analyse.cjs`, `quote.cjs`
- Kopie mit allem angewendet: eine Kopie des Tier-Branches im Scratchpad (beim Chatwechsel verloren, nicht gesichert)

**Anzupassende Projektdateien:**
- `app/world-game-tier-fallen.json`
- `app/world-game-tier-aufloesung.json`
- `app/world-catalog.json` (Biene, Axolotl)
- `app/world-game-habitats.mjs` (Alias)
- `app/world-game-support.mjs` (Denkfrage)
- `tests/ratemuster.test.mjs` (Ausnahme streichen)
- `tests/world-game-runde.test.mjs` (Denkfrage)
- `tests/browser/learning-navigation.mjs` (nur bei „Seen und Kanäle“)
- `app/kern/stufen-vorschlag.tsx` und die vier Verwender (Knifflig)
- `app/animal-inquiries.json` (Etymonline, falls genommen)
- `app/world-index.json` und `exports/content` neu erzeugen

Alle Pfade beziehen sich auf den Branch `claude/tier-aufloesung-vorbereitung`. Die Skripte zum Nachrechnen liegen in `docs/entwurf/2026-11-30-tier-fallen-skripte/`.
