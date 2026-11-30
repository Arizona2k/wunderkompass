# Tier-Fallen, Entwurf 2, Paket A: „Wer frisst was?“ (`food`), 24 Tiere

Helfer: `karten-autor` (opus / high), 30.11.2026. Auftrag: Abschnitt „Entscheidung“ in der [Prüfung zu Entwurf 1](2026-11-30-tier-fallen-ueberarbeitung-pruefung.md) (R1 bis R8, Tabelle je Fund). Paket B (die anderen 24 Tiere, Weg C) und Paket C (Lebensraum, Texte) liegen in eigenen Dateien. Diese Datei wird nach dem Ablegen nicht mehr geändert; die Prüfer lesen genau sie.

Im Projektordner hat der Helfer nichts geändert. Gerechnet hat er in einer Kopie im Scratchpad (`paket-a/` mit `paket-a.json`, `anwenden.cjs`, das auch Weg C für Fuchs und Waschbär in den Katalog der Kopie setzt, und `messen.cjs`; nicht im Repository). Nichts davon ist geprüft.

**Zuerst wichtig:** Wendet man R2 bis R5 streng an, kommen 13 der 24 Tiere auf „Profi vorerst nicht“, nicht nur die 6 erwarteten. Dazu kommen zwei Probleme, die über die Pakete hinweg gelten (Offen 1 und 2). Der Unit-Test `ratemuster` meldet dann in der Kopie die Wörter „fleisch“ (Profi) und „wirbellose“ (Entdecker).

## 1. JSON

Beim Einbau: Code und Test lesen `profiVorerstNicht` als `{"nahrung": [...]}` (`app/world-game-runde.ts` Z. 85, `tests/tier-fallen-muster.test.mjs` Z. 25). Unten steht die Liste so, wie der Auftrag sie verlangt.

```json
{"nahrung":{"animal-african-savanna-elephant":{"entdecker":["Fleisch","Insekten","Vor allem kleine Fische","Vor allem kleine Säugetiere"]},"animal-lion":{"entdecker":["Pflanzen","Nektar und Pollen","Bambus"],"profi":["Ameisen und Termiten","Vor allem kleine Fische","Krill","Früchte, Nüsse und Krebse"]},"animal-cheetah":{"entdecker":["Eukalyptusblätter","Vorwiegend Pflanzen","Bambus"],"profi":["Insekten","Vor allem kleine Fische","Kleine Tiere im Plankton","Bambus"]},"animal-bengal-tiger":{"entdecker":["Eukalyptusblätter","Bambus","Vorwiegend Pflanzen"],"profi":["Vor allem Insekten","Vor allem kleine Fische","Kleine Tiere im Plankton","Bambus"]},"animal-giraffe":{"entdecker":["Krebse, Fische und andere kleine Meerestiere","Vor allem kleine Säugetiere","Insekten","Fleisch"]},"animal-giant-panda":{"entdecker":["Fisch und Meerestiere","Vor allem Insekten","Eukalyptusblätter"]},"animal-western-lowland-gorilla":{"entdecker":["Fleisch","Fisch und Meerestiere","Vor allem kleine Säugetiere"]},"animal-bornean-orangutan":{"entdecker":["Vor allem kleine Fische","Fleisch","Vor allem kleine Säugetiere"]},"animal-polar-bear":{"entdecker":["Pflanzen und Rinde","Bambus","Eukalyptusblätter"],"profi":["Ameisen und Termiten","Vor allem kleine Fische","Krill","Nektar und Pollen"]},"animal-emperor-penguin":{"entdecker":["Gräser und andere Pflanzen","Bambus","Eukalyptusblätter"],"profi":["Vor allem kleine Säugetiere","Ameisen und Termiten","Vor allem wirbellose Bodentiere","Mäuse, Würmer und Beeren"]},"animal-blue-whale":{"entdecker":["Bambus","Pflanzliches Material","Eukalyptusblätter","Mäuse, Würmer und Beeren"],"profi":["Fische, Vögel und auch tote Tiere","Vor allem wirbellose Bodentiere","Insekten","Pflanzen"]},"animal-common-bottlenose-dolphin":{"entdecker":["Pflanzliches Material","Eukalyptusblätter","Bambus"],"profi":["Vor allem kleine Säugetiere","Vor allem Insekten","Vor allem wirbellose Bodentiere","Pflanzliches Material"]},"animal-orca":{"entdecker":["Eukalyptusblätter","Bambus","Als erwachsenes Tier vor allem Pflanzen"]},"animal-green-sea-turtle":{"entdecker":["Vor allem kleine Säugetiere","Insekten","Fische, Vögel und auch tote Tiere"]},"animal-red-kangaroo":{"entdecker":["Fleisch","Insekten","Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere"]},"animal-koala":{"entdecker":["Fleisch","Kleine Tiere","Früchte, Nüsse und Krebse"]},"animal-jaguar":{"entdecker":["Pflanzliches Material","Bambus","Eukalyptusblätter"],"profi":["Ameisen und Termiten","Kleine wirbellose Tiere","Krill","Bambus"]},"animal-honey-bee":{"entdecker":["Fleisch","Insekten","Fische, Vögel und auch tote Tiere","Je nach Gruppe verschiedene Beutetiere"]},"animal-whale-shark":{"entdecker":["Bambus","Gräser und andere Pflanzen","Mäuse, Würmer und Beeren"],"profi":["Vor allem kleine Säugetiere","Insekten","Vor allem wirbellose Bodentiere","Nektar und Pollen"]},"animal-garden-cross-spider":{"entdecker":["Eukalyptusblätter","Bambus","Früchte, Nüsse und Krebse"],"profi":["Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere","Krill","Bambus"]},"animal-dromedary":{"entdecker":["Fleisch","Vor allem Insekten","Vor allem kleine Säugetiere","Je nach Gruppe verschiedene Beutetiere"]},"animal-white-tailed-eagle":{"entdecker":["Nektar und Pollen","Bambus","Früchte, Blätter und auch Insekten","Als erwachsenes Tier vor allem Pflanzen"],"profi":["Vor allem Insekten","Kleine Tiere im Plankton","Verschiedene wirbellose Meerestiere","Als erwachsenes Tier vor allem Pflanzen"]}},
"profiVorerstNicht":["animal-african-savanna-elephant","animal-giraffe","animal-red-kangaroo","animal-dromedary","animal-western-lowland-gorilla","animal-bornean-orangutan","animal-giant-panda","animal-koala","animal-honey-bee","animal-green-sea-turtle","animal-common-octopus","animal-orca","animal-axolotl"]}
```

Die Profi-Listen der 13 Tiere auf „Profi vorerst nicht“ bleiben unverändert stehen, alle haben mindestens 4 Einträge (Test in `world-game-runde`). Krake und Axolotl: Entdecker unverändert, weil dort kein Verstoß gegen R2 bis R5 vorliegt.

## 2. Alt → neu je Tier

So hat der Helfer R4 angewendet (vom `stufen-pruefer` bestätigen lassen):
- **Nicht in eine Liste:** zwei Fallen mit demselben Kernwort (Pflanz-, Blätter, Insekt, Fisch, Meerestiere, wirbellos, Plankton, Krebs, Früchte) und Teilmengen, die Kinder aus dem Alltag kennen (Ameisen gehören zu den Insekten; Fische zu den Meerestieren; Insekten, Krill und kleine Fische zu „Kleine Tiere“, „Vor allem kleine Tiere“ und „Kleine Beutetiere“).
- **Auf Entdecker erlaubt:** eine bestimmte Pflanze neben einem allgemeinen Pflanzenwort (z. B. Bambus neben „Vorwiegend Pflanzen“). Die Prüfer haben das nicht bemängelt, und für Tierfresser sind dort alle Pflanzen deutlich falsch.
- **Auf Profi streng:** auch Teilmengen, die nur mit Fachwissen auffallen, sind markiert (⚠).

| Tier | Entdecker: weg → neu | Profi: weg → neu | Grund |
|---|---|---|---|
| Savannenelefant | Ameisen und Termiten, Kleine Beutetiere, Vor allem Insekten → Fleisch, Insekten | unverändert, „Profi vorerst nicht“ | E: Auftrag „Fleisch + kurzes Wort“, R4. P: R2/R3, keine Pflanzen- oder Mischfalle ist sicher falsch (R7) |
| Löwe | Eukalyptusblätter, Blätter und andere Pflanzenteile, Algen und Zooplankton → Pflanzen | Vor allem kleine Säugetiere, Vor allem Insekten, Kleine wirbellose Tiere, Kleine Wassertiere → Vor allem kleine Fische, Krill, Früchte, Nüsse und Krebse | E: R5, R4 (Blätter doppelt), „Pflanzen“ gegen die 88 %. P: „kleine Säugetiere“ stimmt halb (Kinder), R4, R6, Länge |
| Gepard | Raupen …, Früchte, Blätter und auch Insekten → – | Krill, Meerestiere → Vor allem kleine Fische, Bambus | E: R5, R4. P: R3 (vorher 3 Wasserfallen) |
| Bengaltiger | wie Gepard | Krill, Vor allem kleine Säugetiere, Kleine wirbellose Tiere, Insekten, Ameisen und Termiten → Vor allem Insekten, Vor allem kleine Fische, Bambus | R3, R4, R6, halb richtig |
| Giraffe | Fisch und Meerestiere, Kleine Tiere → Krebse, Fische und andere kleine Meerestiere | unverändert, „Profi vorerst nicht“ | R4; „Krebse, Fische …“ gegen die 100 % auf Entdecker |
| Großer Panda | Vor allem wirbellose Bodentiere, Kleine Tiere im Plankton → Fisch und Meerestiere, Vor allem Insekten | unverändert, „Profi vorerst nicht“ | E: R5. P: nur 2 Pflanzenfallen ohne Bambus-Oberbegriff (Eukalyptusblätter, Nektar und Pollen), R3 geht nicht auf |
| Gorilla | Raupen …, Kleine Tiere im Plankton, Kleine Wassertiere → Vor allem kleine Säugetiere | unverändert, „Profi vorerst nicht“ | E: R5, R4. P: jede Mischfalle stimmt halb (Früchte, Beeren, Insekten), R7 |
| Orang-Utan | Meerestiere, Kleine Tiere im Plankton, Kleine Wassertiere → Fleisch, Vor allem kleine Säugetiere | unverändert, „Profi vorerst nicht“ | wie Gorilla |
| Eisbär | Raupen …, Früchte, Blätter und auch Insekten → – | Kleine Tiere im Plankton, Vor allem wirbellose Bodentiere, Insekten → Vor allem kleine Fische, Nektar und Pollen | E: R5; Früchte stimmen halb, denn Eisbären fressen Beeren ⚠. P: R3 (vorher 3 Wasserfallen), R4 |
| Kaiserpinguin | Raupen …, Früchte, Blätter und auch Insekten → – | Vor allem Insekten, Raupen … → Vor allem wirbellose Bodentiere ⚠, Mäuse, Würmer und Beeren | R4 (zweimal Insekten), R3, F2. Keine Pflanzenfalle |
| Blauwal | Raupen …, Früchte, Blätter … → Mäuse, Würmer und Beeren | Vor allem kleine Fische, Vor allem Insekten, Vor allem kleine Säugetiere, Ameisen und Termiten → Fische, Vögel und auch tote Tiere, Insekten, Pflanzen | E: R5, R4, Bedingung des `stufen-pruefer` (80 %). P: R4, R6 |
| Großer Tümmler | Raupen …, Früchte, Blätter … → – | Als erwachsenes Tier vor allem Pflanzen → Vor allem wirbellose Bodentiere ⚠ | R3 (vorher 2 von 4 Pflanzen) |
| Orca | Pflanzliches Material, Raupen …, Früchte, Blätter … → Als erwachsenes Tier vor allem Pflanzen | unverändert, „Profi vorerst nicht“ | E: R5, R4, Länge. P: „verschiedene Beutetiere“ ist Oberbegriff jeder Tierfalle (R2), Offen 4 |
| Krake | unverändert | unverändert, „Profi vorerst nicht“ | „Meerestiere“: jede Meeresfalle fällt unter R2, „Kleine wirbellose Tiere“ stimmt sogar. Sicher falsch bleiben nur 2 Tierfallen |
| Meeresschildkröte | Bambus → Fische, Vögel und auch tote Tiere ⚠ | unverändert, „Profi vorerst nicht“ | R2: Bambus gehört zu „Pflanzen“. P: jede Pflanzen- oder Mischfalle fällt unter R2 |
| Riesenkänguru | Kleine Tiere, Meerestiere, Ameisen und Termiten → Fleisch, Insekten | unverändert, „Profi vorerst nicht“ | R4, Länge (Pflanzen) |
| Koala | Kleine Beutetiere, Fisch und Meerestiere, Vor allem kleine Säugetiere, Kleine wirbellose Tiere, Kleine Tiere im Plankton → Fleisch, Kleine Tiere, Früchte, Nüsse und Krebse | unverändert, „Profi vorerst nicht“ | E: R5, R4 (dreimal „Kleine“), 80 %. P: wie Panda, nur Bambus und Nektar sind sicher falsch und ähnlich |
| Jaguar | Raupen …, Früchte, Blätter … → – | Kleine Tiere im Plankton, Vor allem wirbellose Bodentiere, Vor allem Insekten → Kleine wirbellose Tiere ⚠, Bambus | R3, R4 (Insekten doppelt). Ohne Fisch, Wassertiere, Vögel (frisst sie) |
| Honigbiene | Verschiedene wirbellose Meerestiere, Krill → Fleisch | unverändert, „Profi vorerst nicht“ | E: R5. P: nur Eukalyptusblätter und Bambus sind ähnlich und sicher falsch; Pflanzliches Material, Blätter …, Raupen … stimmen halb |
| Axolotl | unverändert | unverändert, „Profi vorerst nicht“ | „Kleine Wassertiere“: fast jede Tierfalle stimmt halb (Würmer, Larven, Krebse, kleine Fische). Sicher falsch bleiben nur Ameisen und Termiten und Vor allem kleine Säugetiere |
| Walhai | Eukalyptusblätter, Nektar und Pollen, Früchte, Blätter … → Gräser und andere Pflanzen, Mäuse, Würmer und Beeren | Ameisen und Termiten → Vor allem wirbellose Bodentiere ⚠ | E: R4, Länge (vorher immer die längste). P: R4 |
| Gartenkreuzspinne | Algen und Zooplankton → Früchte, Nüsse und Krebse | Kleine Tiere im Plankton, Meerestiere → Bambus | R5, R3 (vorher 3 Wasserfallen) |
| Dromedar | Krill → Vor allem Insekten | unverändert, „Profi vorerst nicht“ | R5; „Vor allem Insekten“ (Chamäleon) war sonst auf Entdecker nie Falle |
| Seeadler | Gräser und andere Pflanzen, Eukalyptusblätter → Als erwachsenes Tier vor allem Pflanzen | Krill, Vor allem kleine Säugetiere, Ameisen und Termiten, Kleine wirbellose Tiere → Verschiedene wirbellose Meerestiere, Als erwachsenes Tier vor allem Pflanzen | E: R4 (Blätter doppelt), Länge. P: Säugetiere stimmt halb (RSPB: Säugetiere), R4, R6 |

## 3. Quellen und ⚠ (je neues Paar)

Neue Webseiten hat der Helfer in dieser Runde nicht geöffnet. Beleg ist jeweils der Kartenfakt „Was frisst es?“ in `app/world-catalog.json` und die Kartenquelle. Seiten, die der `fakten-pruefer` schon geprüft hat, sind mit (F) markiert.

**Profi:**
- **Löwe** (Fakt „Zebras, Gnus und andere größere Tiere“; Smithsonian https://www.nationalzoo.si.edu/animals/lion): Kleine Fische, Krill, Früchte/Nüsse/Krebse kommen nicht vor. ⚠ Krill ist ein Krebstier; die Überlappung mit „Krebse“ fällt nur mit Fachwissen auf.
- **Gepard** („vor allem kleinere Antilopen, außerdem Hasen und Vögel“; https://nationalzoo.si.edu/animals/cheetah): Kleine Fische und Bambus kommen nicht vor.
- **Bengaltiger** („vor allem mittelgroße und große Tiere, Hirsche, Wildschweine“; https://www.wwf.de/themen-projekte/artenlexikon/bengal-tiger): Vor allem Insekten, Vor allem kleine Fische, Bambus. ⚠ Tiger in den Sundarbans fressen auch Fische; falsch macht die Falle erst „vor allem“.
- **Eisbär** („Vor allem Robben“; SDZ https://animals.sandiegozoo.org/animals/polar-bear (F)): Vor allem kleine Fische, Nektar und Pollen.
- **Kaiserpinguin** („Fische, Krill und Tintenfische“; AAD https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/ (F)): ⚠ „Vor allem wirbellose Bodentiere“. Krill und Tintenfische sind wirbellos, leben aber nicht am Boden; falsch machen die Falle „vor allem“ und „Boden“. Bitte prüfen, ob Kaiserpinguine am Meeresboden jagen. „Mäuse, Würmer und Beeren“: nichts davon frisst er.
- **Blauwal** („fast nur Krill“; NOAA https://www.fisheries.noaa.gov/species/blue-whale): Fische, Vögel und auch tote Tiere, Insekten, Pflanzen sind sicher falsch.
- **Großer Tümmler** („Fische, Tintenfische und Krebstiere“; NOAA https://www.fisheries.noaa.gov/species/common-bottlenose-dolphin): ⚠⚠ „Vor allem wirbellose Bodentiere“. Krebstiere vom Boden fressen Tümmler wirklich; falsch macht es nur „vor allem“. Hält der `fakten-pruefer` das nicht für sicher falsch, kommt der Tümmler auf „Profi vorerst nicht“ (dann gibt es keine dritte Falle derselben Futterart).
- **Jaguar** („Hirsche, Tapire und Gürteltiere“; SDZ https://animals.sandiegozoo.org/animals/jaguar): „Kleine wirbellose Tiere“ ist sicher falsch. ⚠ Stufen: Ameisen und Krill sind auch wirbellos. Diese Teilmenge sieht nur, wer das Wort kennt. Wird das nicht hingenommen, kommt der Jaguar auf „Profi vorerst nicht“.
- **Walhai** („Kleine Tiere im Plankton“, „sammelt winzige Nahrungsteilchen“; Georgia Aquarium https://www.georgiaaquarium.org/animal/whale-shark/): ⚠ „Vor allem wirbellose Bodentiere“. Er filtert im freien Wasser, nicht am Boden.
- **Gartenkreuzspinne** (Wildlife Trusts https://www.wildlifetrusts.org/wildlife-explorer/invertebrates/spiders/garden-spider): Bambus ist sicher falsch. Nektar und Pollen sowie „Pflanzen“ bewusst nicht genommen: ⚠ Junge Radnetzspinnen fressen Pollen aus dem Netz (Fachwissen, nicht belegt).
- **Seeadler** (Fische, Vögel, Aas; NABU https://www.nabu.de/tiere-und-pflanzen/voegel/portraets/seeadler/): ⚠ „Verschiedene wirbellose Meerestiere“. Als Hauptfutter ist es falsch; ob er gelegentlich Krebse frisst, bitte prüfen. „Als erwachsenes Tier vor allem Pflanzen“ ist sicher falsch.

**Entdecker** (neu, alle als Futter deutlich falsch):
- **Elefant:** Fleisch, Insekten (WWF https://www.wwf.de/themen-projekte/artenlexikon/afrikanischer-savannenelefant: „generalistische Pflanzenfresser“ (F)).
- **Löwe:** Pflanzen.
- **Giraffe:** Krebse/Fische/Meerestiere (SDZ (F); das Kauen von Knochen ändert daran nichts, Fakten).
- **Panda:** Fisch und Meerestiere, Vor allem Insekten (Smithsonian https://www.nationalzoo.si.edu/animals/giant-panda). „Fleisch“ bewusst nicht: Pandas fressen selten kleine Nager.
- **Gorilla:** Vor allem kleine Säugetiere (Smithsonian).
- **Orang-Utan:** Fleisch, Vor allem kleine Säugetiere (SDZ https://animals.sandiegozoo.org/animals/orangutan) ⚠. Orang-Utans fressen selten kleine Wirbeltiere; falsch macht es „vor allem“ bzw. dass es nicht das Hauptfutter ist.
- **Blauwal, Walhai:** Mäuse, Würmer und Beeren; Walhai dazu Gräser und andere Pflanzen.
- **Orca, Seeadler:** Als erwachsenes Tier vor allem Pflanzen.
- **Meeresschildkröte:** ⚠ „Fische, Vögel und auch tote Tiere“. Die Karte sagt: „Junge Tiere fressen auch kleine Tiere.“ NOAA (https://www.fisheries.noaa.gov/species/green-turtle) nennt nach Wissen des Helfers Krebse, Quallen und Schwämme, keine Fische; bitte prüfen. Ersatz: „Ameisen und Termiten“ statt „Insekten“ und „Fische …“.
- **Känguru:** Fleisch, Insekten (Taronga (F)).
- **Koala:** Fleisch, Kleine Tiere, Früchte/Nüsse/Krebse (SDZ https://animals.sandiegozoo.org/animals/koala).
- **Biene:** Fleisch (NC Zoo https://www.nczoo.org/wildlife/animals/honey-bee).
- **Spinne:** Früchte/Nüsse/Krebse.
- **Dromedar:** Vor allem Insekten (ADW https://animaldiversity.org/accounts/Camelus_dromedarius/: herbivore (F)).

**Fachwörter**, die Kinder anders kennen (Liste der Kinder-Redaktion):
- „Krebse“: als Krankheit bekannt; neu bei Löwe P, Koala E, Spinne E.
- „Bodentiere“: Kinder denken an den Erdboden; bei Pinguin, Tümmler und Walhai P. Kinder könnten „Würmer“ (in „Mäuse, Würmer und Beeren“) und „Bodentiere“ beim Pinguin für ähnlich halten ⚠.
- „Plankton“, „Krill“: nur auf Profi.

## 4. Zahlen je Tier (aus der Endliste, R8)

Spalten: **gleich** = Fallen mit derselben Futterart; **Wasser** = Fallen derselben Art nur von Wassertieren (zählt nur bei Landtieren); **weg** = Fallen, die ohne Fachwissen wegfallen; **ohne FW** = Anteil der Profi-Aufgaben, die ohne Fachwissen lösbar sind; **L/K** = einzige längste bzw. kürzeste; **Wasser-Abk.** = neue Messung, spiegelt R3 für Wassertiere: alle drei gezogenen Fallen sind Pflanzen oder Landtier-Futter.

| Tier | Profi: gleich / Wasser / weg / ohne FW / L / K / Wasser-Abk. | Entdecker L / K |
|---|---|---|
| Löwe | 3 von 4 / 1 / 2 / 0 % / 0 % / 25 % / 0 % | 0 / 33 % |
| Gepard | 3 von 4 / 1 / 2 / 0 / 0 / 25 / 0 | 0 / 33 |
| Bengaltiger | 3 von 4 / 1 / 2 / 0 / 0 / 25 / 0 | 0 / 33 |
| Eisbär | 3 von 4 / 1 / 2 / 0 / 0 / 25 / 0 | 0 / 33 |
| Jaguar | 3 von 4 / 1 / 2 / 0 / 0 / 0 / 0 | 0 / 33 |
| Gartenkreuzspinne | 3 von 4 / 1 / 2 / 0 / 0 / 0 / 0 | 0 / 33 |
| Kaiserpinguin | 3 von 4 / – / 1 / 0 / 0 / 25 / **25 %** | 33 / 0 |
| Großer Tümmler | 3 von 4 / – / 1 / 0 / 0 / 0 / **25 %** | 33 / 0 |
| Walhai | 3 von 4 / – / 1 / 0 / 0 / 0 / **25 %** | 0 / 0 |
| Blauwal | 3 von 4 / – / 1 / 0 / 0 / **100 %** / 0 | 0 / **100 %** |
| Seeadler | 3 von 4 / – / 1 / 0 / 0 / 0 / 0 | 17 / 17 |

Tiere auf „Profi vorerst nicht“, nur Entdecker L / K: Elefant 0 / 17, Giraffe 0 / 17, Känguru 0 / 17, Dromedar 17 / 17; Gorilla 0 / 33, Orang-Utan 0 / 33; Panda 0 / **100** (Bambus ist auf Entdecker immer die kürzeste, nur „Krill“ wäre kürzer, R5); Koala 33 / 0, Biene 17 / 17, Orca 33 / 0, Krake 0 / 50 (unverändert), Axolotl 50 / 0 (unverändert); Meeresschildkröte **100** / 0 (nur „Krebse, Fische …“ wäre länger, das stimmt halb).

Blauwal: „Krill“ ist der kürzeste Text im ganzen Vorrat, das lässt sich nicht ändern.

**Nutzung je Fallentext in den gespielten Profi-Listen von Paket A (R6, höchstens 4):**
- 4×: Ameisen und Termiten, Vor allem kleine Fische, Krill, Bambus, Vor allem kleine Säugetiere, Vor allem wirbellose Bodentiere
- 3×: Insekten, Vor allem Insekten, Kleine Tiere im Plankton
- 2×: Nektar und Pollen, Fische, Vögel und auch tote Tiere
- 1×: Früchte, Nüsse und Krebse; Mäuse, Würmer und Beeren; Pflanzen; Pflanzliches Material; Kleine wirbellose Tiere; Verschiedene wirbellose Meerestiere; Als erwachsenes Tier vor allem Pflanzen

**Gesamtwerte in der Kopie** (die 24 Tiere von Paket B noch mit alten Listen, also nur ein Zwischenwert): ohne Fachwissen lösbar 21,6 % (Test bis 21,8 % ✔); Entdecker längste 32,0 %, kürzeste 16,0 % ✔; Profi längste 28,1 % ✖ (liegt nur an Paket B, die Tiere von Paket A liegen alle bei 0 %); R3-Test rot nur beim Kurzschnabeligel (Paket B); `ratemuster` rot (Offen 1 und 2).

## 5. Offen

1. **„Fleisch“ ist auf Profi fast immer richtig** (betrifft alle Pakete). Fünf Tiere aus Paket A haben „Fleisch“ als richtige Antwort und spielen Profi. Als Falle stand „Fleisch“ aber in Pflanzenfresser-Listen (Gorilla, Koala, Biene), und die kommen jetzt auf „Profi vorerst nicht“. Quote in der Kopie: 89 %; der Test `ratemuster` meldet das Wort „fleisch“. Bei Tierfressern stimmt die Falle halb, denn in der Schule lernen Kinder „Fleischfresser“. Gegenmittel: Paket B nimmt „Fleisch“ in mindestens 2 gespielte Profi-Listen mit 4 Fallen auf, z. B. Monarchfalter und Katta; dann 77 %. Dauerhaft hilft Idee 1.
2. **R5 widerspricht der 80-%-Regel.** Drei Antworten mit „wirbellos“ dürfen auf Entdecker nie Falle sein: Igel und Feuersalamander „Kleine wirbellose Tiere“, Walross „… Bodentiere“, Hummer „Verschiedene wirbellose Meerestiere“ (alle Paket B). Folge: Erscheinen sie, sind sie immer richtig (etwa 8 % der Entdecker-Aufgaben; `ratemuster` meldet „wirbellose“). Vorher standen sie als Falle bei Koala, Panda und Biene; R5 hat sie dort gestrichen. Weg: genauere Kinder-Antworten für diese Tiere (Idee der Kinder-Redaktion, z. B. Walross „Vor allem Muscheln vom Meeresboden“) oder eine Ausnahme von R5 bis dahin (entscheidet Claude). Genauso ohne Ort: „Vor allem Pflanzen, auch kleine Tiere“ (Strauß) stimmt bei jedem Tier zur Hälfte und ist darum auf Entdecker und Profi zu 100 % richtig. Auf Profi gilt dasselbe für „Kleine Tiere“, „Vor allem kleine Tiere“ und „Kleine Beutetiere“ (Paket B): Bei Tierfressern stimmen sie halb, Pflanzenfresser spielen nicht mehr Profi.
3. **Hängt an Weg C:** Löwe P und Pinguin P brauchen „Früchte, Nüsse und Krebse“ bzw. „Mäuse, Würmer und Beeren“. Fällt Weg C, nimmt der Löwe „Vorwiegend Pflanzen“; der Pinguin kommt auf „Profi vorerst nicht“. Je Text gibt es in Paket A nur eine Profi-Liste; das genügt für die 80-%-Grenze nur, wenn Fuchs und Waschbär Profi spielen.
4. **Grenzfälle bei R2:** Orca („verschiedene Beutetiere“: streng genommen ist jede Tierfalle ein Unterbegriff) auf „Profi vorerst nicht“. Tümmler und Jaguar hängen an den ⚠ oben; wird beides hingenommen, bleiben sie auf Profi, sonst kommen sie auch auf die Liste.
5. **Wassertiere:** Bei Pinguin, Tümmler und Walhai sind in 25 % der Profi-Aufgaben alle drei Fallen Landtier-Futter oder Pflanzen. R3 und der Test sehen das nur bei Landtieren (Idee 2).
6. **Profi wird kleiner.** In Paket A bleiben 11 von 24 Tieren auf Profi. Mit Paket B vermutlich 22 bis 26 von 48, also weniger als die 34 bis 36, die der `stufen-pruefer` geschätzt hat. Der Test verlangt nur mindestens 8; Kinder sehen auf Profi dann öfter dieselben Tiere.

## Ideen

1. **Genauere richtige Antworten aus den Kartenfakten, auch für Fleischfresser.** Fleischfresser: Löwe „Zebras, Gnus und andere große Tiere“, Eisbär „Vor allem Robben“, Gepard „Antilopen, Hasen und Vögel“, Tiger „Hirsche und Wildschweine“, Jaguar „Hirsche, Tapire und Gürteltiere“ (fast wörtlich unter „Was frisst es?“ auf den Karten; beim Einbau braucht es einen Alias wie bei Weg C). Pflanzenfresser: z. B. Giraffe „Akazienblätter“. Das löst Offen 1 (fünfmal dieselbe Antwort „Fleisch“) und bringt ähnliche, sicher falsche Fallen für Panda, Koala und Biene (heute gibt es im Vorrat nur drei bestimmte Pflanzenfallen).
2. **R3 im Test auch für Wassertiere messen.** Zu `nurWasser` käme `nurLand`, wenn das gefragte Tier im Wasser lebt (Wasser-Abk. oben).

## Für meine Anleitung

1. Für die Messkopie nach R8 reichen `app`, `tests` und `package.json` nicht. Der Test `ratemuster` braucht `--import ./scripts/test-runtime.mjs`, `components`, `lib` und `node_modules` (Verweis), sonst `ERR_MODULE_NOT_FOUND`. `quote.cjs` beachtet „Profi vorerst nicht“ nicht; die Quote hat der Helfer im eigenen Skript nachgerechnet.
2. Zu den Fallenregeln gehört: „Allgemeine Antworten (Fleisch, Pflanzen, Kleine Tiere, Beutetiere) lassen sich nur von Tieren der anderen Futterart als Falle tragen. Wer Tiere aus Profi herausnimmt, prüft, ob ihre Fallentexte dann noch irgendwo als Falle vorkommen.“ Kinder lernen „Fleischfresser“ als Gruppe, darum stimmt „Fleisch“ bei jedem Tierfresser halb.
