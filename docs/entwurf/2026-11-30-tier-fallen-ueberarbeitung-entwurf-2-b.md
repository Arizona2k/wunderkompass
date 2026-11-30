# Tier-Fallen, Entwurf 2, Paket B: „Wer frisst was?“ (`food`), 24 Tiere, dazu Weg C für Fuchs und Waschbär

Helfer: `karten-autor` (opus / high), 30.11.2026. Auftrag: Abschnitt „Entscheidung“ in der [Prüfung zu Entwurf 1](2026-11-30-tier-fallen-ueberarbeitung-pruefung.md) (R1 bis R8, Tabelle je Fund, Zeile „Weg C“). Paket A (die anderen 24 Tiere) und Paket C (Lebensraum, Texte) liegen in eigenen Dateien. Diese Datei wird nach dem Ablegen nicht mehr geändert; die Prüfer lesen genau sie.

Im Projektordner hat der Helfer nichts geändert. Gerechnet hat er in einer Kopie im Scratchpad (`paket-b/` mit `vorschlag.json`, `anwenden.cjs`, `messen.cjs`; nicht im Repository).

**Teilprüfung in dieser Kopie (Angabe des Helfers):** Paket B eingesetzt, Paket A noch mit alten Listen. Gelaufen sind `tier-fallen-muster`, `world-game-runde` und `ratemuster`: 30 Tests grün, 2 rot. Der R3-Test schlägt nur bei Tieren aus Paket A an; kein Tier aus Paket B ist rot. `ratemuster` ist nur im erwarteten Fall rot (`AUSNAHMEN['welt:food:profi'] = ['verschiedene']` muss raus); die neuen Wörter (Mäuse, Würmer, Beeren, Nüsse, Krebse) erzeugen keinen neuen Fund. Grün: Länge, R8, „Profi vorerst nicht“, Profi-Listen mit mindestens 4 Einträgen, „keine Falle zählt als richtig“. Geprüft hat das noch niemand.

**Was den Ausgang bestimmt:** Der Test verlangt auf Profi mindestens 4 Fallen und nach R3 davon mindestens 3 mit der Futterart der richtigen Antwort. Wer keine 3 ähnlichen, sicher falschen Fallen hat, kommt nach R7 auf „Profi vorerst nicht“. Das trifft 15 der 24 Tiere, mehr als die Entscheidung erwartet hat.

## 1. JSON

```json
{"nahrung": {
  "animal-platypus": {"entdecker":["Vorwiegend Pflanzen","Bambus","Eukalyptusblätter","Nektar und Pollen"],"profi":["Ameisen und Termiten","Fisch und Meerestiere","Fleisch","Vorwiegend Pflanzen"]},
  "animal-short-beaked-echidna": {"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Eukalyptusblätter","Bambus","Früchte, Nüsse und Krebse"],"profi":["Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere","Kleine Wassertiere","Früchte, Nüsse und Krebse"]},
  "animal-okapi": {"entdecker":["Fleisch","Vor allem kleine Tiere","Krebse, Fische und andere kleine Meerestiere","Je nach Gruppe verschiedene Beutetiere"],"profi":["Eukalyptusblätter","Bambus","Algen und Zooplankton","Fleisch"]},
  "animal-meerkat": {"entdecker":["Bambus","Eukalyptusblätter","Nektar und Pollen","Als erwachsenes Tier vor allem Pflanzen"]},
  "animal-ring-tailed-lemur": {"entdecker":["Kleine Wassertiere","Krebse, Fische und andere kleine Meerestiere","Bambus","Vor allem kleine Säugetiere"]},
  "animal-north-american-beaver": {"entdecker":["Kleine Beutetiere","Meerestiere","Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere"],"profi":["Eukalyptusblätter","Bambus","Algen und Zooplankton","Vor allem kleine Fische"]},
  "animal-walrus": {"entdecker":["Nektar und Pollen","Bambus","Eukalyptusblätter","Als erwachsenes Tier vor allem Pflanzen","Früchte, Blätter und auch Insekten"],"profi":["Vor allem kleine Fische","Vor allem Insekten","Kleine Tiere im Plankton","Als erwachsenes Tier vor allem Pflanzen"]},
  "animal-red-fox": {"entdecker":["Bambus","Eukalyptusblätter","Nektar und Pollen","Als erwachsenes Tier vor allem Pflanzen","Krebse, Fische und andere kleine Meerestiere"]},
  "animal-raccoon": {"entdecker":["Bambus","Eukalyptusblätter","Nektar und Pollen","Vor allem kleine Säugetiere"]},
  "animal-hedgehog": {"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Nektar und Pollen","Eukalyptusblätter","Bambus","Blätter und andere Pflanzenteile"]},
  "animal-barn-owl": {"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Blätter und andere Pflanzenteile","Nektar und Pollen","Bambus","Früchte, Nüsse und Krebse"],"profi":["Vor allem Insekten","Vor allem kleine Fische","Vor allem wirbellose Bodentiere","Als erwachsenes Tier vor allem Pflanzen"]},
  "animal-kingfisher": {"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Bambus","Eukalyptusblätter","Mäuse, Würmer und Beeren"],"profi":["Vor allem wirbellose Bodentiere","Krill","Ameisen und Termiten","Mäuse, Würmer und Beeren"]},
  "animal-ostrich": {"entdecker":["Vor allem kleine Fische","Kleine Wassertiere","Krebse, Fische und andere kleine Meerestiere"]},
  "animal-atlantic-puffin": {"profi":["Ameisen und Termiten","Vor allem wirbellose Bodentiere","Vor allem kleine Säugetiere","Pflanzen und Rinde"]},
  "animal-common-chameleon": {"entdecker":["Eukalyptusblätter","Pflanzen und Rinde","Bambus","Mäuse, Würmer und Beeren"],"profi":["Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere","Verschiedene wirbellose Meerestiere","Pflanzen und Rinde"]},
  "animal-fire-salamander": {"entdecker":["Eukalyptusblätter","Bambus","Nektar und Pollen","Als erwachsenes Tier vor allem Pflanzen","Blätter und andere Pflanzenteile"],"profi":["Fleisch","Vor allem kleine Fische","Meerestiere","Pflanzen und Rinde"]},
  "animal-eastern-clown-anemonefish": {"entdecker":["Vor allem kleine Säugetiere","Bambus","Eukalyptusblätter"]},
  "animal-monarch-butterfly": {"entdecker":["Ameisen und Termiten","Fleisch","Kleine Wassertiere","Krebse, Fische und andere kleine Meerestiere","Je nach Gruppe verschiedene Beutetiere"]},
  "animal-garden-snail": {"entdecker":["Kleine Wassertiere","Vor allem kleine Säugetiere","Ameisen und Termiten"]},
  "animal-european-lobster": {"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Bambus","Eukalyptusblätter"],"profi":["Ameisen und Termiten","Vor allem kleine Säugetiere","Vor allem kleine Fische","Als erwachsenes Tier vor allem Pflanzen"]},
  "animal-common-frog": {"entdecker":["Nektar und Pollen","Bambus","Eukalyptusblätter","Pflanzen"]},
  "animal-short-snouted-seahorse": {"entdecker":["Nektar und Pollen","Pflanzen","Bambus","Eukalyptusblätter","Früchte, Blätter und auch Insekten"],"profi":["Pflanzen und Rinde","Vor allem kleine Säugetiere","Vor allem Insekten","Ameisen und Termiten"]}
 },
 "profiVorerstNicht": ["animal-okapi","animal-north-american-beaver","animal-garden-snail","animal-monarch-butterfly","animal-ring-tailed-lemur","animal-red-fox","animal-raccoon","animal-ostrich","animal-eastern-clown-anemonefish","animal-meerkat","animal-common-frog","animal-short-snouted-seahorse","animal-hedgehog","animal-european-eel","animal-common-cuttlefish"],
 "wegC": {"animal-red-fox":{"alt":"Verschiedene tierische und pflanzliche Nahrung","neu":"Mäuse, Würmer und Beeren","futter":null},"animal-raccoon":{"alt":"Verschiedene tierische und pflanzliche Nahrung","neu":"Früchte, Nüsse und Krebse","futter":null}}
}
```

- `profiVorerstNicht` gehört in `app/world-game-tier-fallen.json` unter `profiVorerstNicht.nahrung`.
- Für Okapi, Biber und Seepferdchen steht trotz „Profi vorerst nicht“ eine Profi-Liste drin, weil die Entscheidung dort ausdrücklich Fallen streicht. Jede Liste behält mindestens 4 Einträge.
- **Unverändert:** Aal (Entdecker ohne schwere Wörter, Profi bleibt nach R7); Sepia (Entdecker ohne schwere Wörter, Profi bleibt nach R7; die richtige Antwort mit 44 Zeichen ist der längste Text im ganzen Vorrat); Papageitaucher Entdecker (keine Regel verletzt).
- Die übrigen Profi-Listen der R7-Tiere bleiben, wie sie sind: Erdmännchen, Katta, Fuchs, Waschbär, Igel, Strauß, Monarchfalter, Weinbergschnecke, Grasfrosch, Clownfisch, Aal, Sepia.

## 2. Je Tier: alt → neu (E = Entdecker, P = Profi)

| Tier | Änderung | Grund |
|---|---|---|
| Schnabeltier | E: −Raupen, +Nektar und Pollen. P: −Vor allem kleine Säugetiere, −Bambus; +Fleisch ⚠, +Vorwiegend Pflanzen | R5; R6 (Säugetiere stand in zu vielen Listen); „Vorwiegend Pflanzen“ gegen die 80-%-Grenze auf Profi |
| Kurzschnabeligel | E: −Raupen, −Algen und Zooplankton, +Früchte, Nüsse und Krebse. P: −Fisch und Meerestiere, −Krill, −Kleine Tiere im Plankton; +Fische, Vögel und auch tote Tiere, +Früchte, Nüsse und Krebse | R5; R3 (vorher 4 Wasser-Fallen); Weg-C-Text braucht Auftritte (80 %) |
| Okapi | E: −Krill, −Vor allem kleine Fische, −Meerestiere; +Krebse, Fische und andere kleine Meerestiere, +Je nach Gruppe … P: −Nektar und Pollen. **R7** | R5, Länge (vorher immer die längste); R2 (Entscheidung); R2 lässt bei „… Pflanzenteile“ keine ähnliche Pflanzenfalle zu |
| Erdmännchen | E: −Raupen, −Algen und Zooplankton; +Nektar und Pollen, +Als erwachsenes Tier vor allem Pflanzen. **R7** | R5; R2 (Oberbegriff „kleine Tiere“: jede Tierfalle ist ein Unterbegriff) |
| Katta | E: −Kleine Tiere im Plankton, −Raupen; +Krebse, Fische …, +Bambus, +Vor allem kleine Säugetiere. **R7** | R5; nur eine sicher falsche gemischte Falle (Algen und Zooplankton). Die anderen gemischten Texte passen zum Teil: Früchte bzw. Beeren isst er, „Vorwiegend Pflanzen“ stimmt sogar |
| Biber | E: −Krill, −Kleine Tiere im Plankton; +Fische, Vögel und auch tote Tiere. P: −Nektar und Pollen. **R7** | R5; R2 |
| Walross | E: −Blätter und andere Pflanzenteile, −Algen und Zooplankton; +Als erwachsenes Tier …, +Früchte, Blätter und auch Insekten. P: −Krill, −Vor allem kleine Säugetiere, −Ameisen und Termiten; +Vor allem kleine Fische, +Vor allem Insekten, +Als erwachsenes Tier … | R5, Länge; vorher immer die längste (31 Zeichen), jetzt 25 % |
| Rotfuchs | Weg C. E neu: −Raupen, −Krill, −Kleine Wassertiere, −Fisch und Meerestiere; +Eukalyptusblätter, +Nektar und Pollen, +Als erwachsenes Tier … ⚠, +Krebse, Fische … ⚠. **R7** | R5; Frösche passen zu „Kleine Wassertiere“. Profi hat nur zwei sicher falsche gemischte Fallen („Vorwiegend Pflanzen“ ⚠, „Algen und Zooplankton“). Eine vierte Falle bräuchte eine andere Futterart, und dann fällt der R3-Test durch |
| Waschbär | Weg C. E: −Raupen, −Kleine Tiere im Plankton; +Nektar und Pollen, +Vor allem kleine Säugetiere ⚠. **R7** | R5. Nur eine sicher falsche gemischte Falle; „Vorwiegend Pflanzen“ stimmt in manchen Gegenden (ADW) |
| Igel | E: −Pflanzen, −Algen und Zooplankton; +Als erwachsenes Tier …, +Blätter und andere Pflanzenteile. **R7** | R5, Länge (vorher immer die längste). Profi hat nur zwei ähnliche: Säugetiere und eine Wasser-Falle (R3). „Insekten“ und „Ameisen“ sind Unterbegriffe von „wirbellos“ (R2). „Fische, Vögel, tote Tiere“ und „Fleisch“ passen, weil Igel Aas und Eier fressen ⚠ |
| Schleiereule | E: −Gräser und andere Pflanzen, −Eukalyptusblätter, −Algen und Zooplankton; +Als erwachsenes Tier …, +Blätter und andere Pflanzenteile, +Früchte, Nüsse und Krebse. P: ganz neu (alt: Ameisen, Krill, Kleine Wassertiere, Fisch und Meerestiere, Plankton) | R5, Länge; R3 (vorher 4 Wasser-Fallen). Jetzt haben alle Profi-Antworten die Form „Vor allem …“ |
| Eisvogel | E: −Pflanzliches Material, −Raupen, −Algen und Zooplankton; +Als erwachsenes Tier …, +Mäuse, Würmer und Beeren. P: −Kleine Tiere im Plankton, −Vor allem kleine Säugetiere; +Vor allem wirbellose Bodentiere, +Mäuse, Würmer und Beeren | R5; R4 (Krill neben Plankton); R6; 80 % für den Weg-C-Text |
| Strauß | E: −Meerestiere, −Krill; +Kleine Wassertiere, +Krebse, Fische … **R7** | R5. Nur eine sicher falsche gemischte Falle. „Fische, Vögel und auch tote Tiere“ ist eine Tierfalle und passt darum nicht zu R3 |
| Papageitaucher | P: −Insekten, +Pflanzen und Rinde | R4 („Insekten“ neben „Ameisen und Termiten“) |
| Chamäleon | E: −Raupen, −Algen und Zooplankton; +Mäuse, Würmer und Beeren. P: −Kleine Wassertiere, −Krebse, Fische …, −Krill; +Fische, Vögel und auch tote Tiere, +Verschiedene wirbellose Meerestiere, +Pflanzen und Rinde | R5; R3 (vorher 3 Wasser-Fallen); 80 % für die Antwort des Hummers auf Profi |
| Feuersalamander | E: −Raupen, −Pflanzen und Rinde; +Nektar und Pollen, +Als erwachsenes Tier …, +Blätter und andere Pflanzenteile. P: −Vor allem kleine Säugetiere, −Fisch und Meerestiere; +Fleisch ⚠, +Meerestiere | R5, Länge; R4 („kleine Fische“ neben „Fisch und Meerestiere“); R6 |
| Grasfrosch | E: +Pflanzen. **R7** | 80 % für „Pflanzen“ (die Falle stand vorher nur beim Igel); R2 (Oberbegriff „Kleine Tiere“) |
| Clownfisch | E: −Raupen. **R7** | R5. Nur eine gemischte Falle (Früchte, Blätter und auch Insekten). Krebse und Würmer passen zum Teil (Ruderfußkrebse im Zooplankton), „Vorwiegend Pflanzen“ ist unsicher |
| Monarchfalter | E: −Krill, −Kleine Beutetiere; +Krebse, Fische …, +Je nach Gruppe … **R7** | R5, R4, Länge (vorher immer die längste). Auf Profi ist „stages“ eine eigene Futterart; kein anderer Text gehört dazu |
| Weinbergschnecke | E: −Krill, −Kleine Tiere im Plankton. **R7** | R5; R2 |
| Hummer | E: −Raupen. P: −Vor allem Insekten, +Vor allem kleine Fische | R5; R4 |
| Sepia | unverändert, **R7** | Die einzige mögliche Liste hätte „Vor allem Insekten“ neben „Ameisen und Termiten“ (R4); sonst gibt es nur zwei ähnliche Fallen |
| Seepferdchen | E: −Vorwiegend Pflanzen, +Pflanzen. P: −Vor allem kleine Fische, +Pflanzen und Rinde (nur für gespeicherte Runden). **R7** | Entscheidung (R2), dazu mindestens 4 Einträge; R2 (Oberbegriff „Beutetiere“) |
| Aal | unverändert, **R7** | Nur „Ameisen“ und „Säugetiere“ sind sicher falsch. Laut Karte frisst er Krebse, Muscheln, Fische, Larven, Würmer und Aas |

## 3. Quellen und ⚠

**Weg C**
- **Fuchs:** Mäuse: ADW, Vulpes vulpes, https://animaldiversity.org/accounts/Vulpes_vulpes/ („They mostly eat rodents …“, „characteristic manner of hunting mice“). Würmer und Beeren: The Wildlife Trusts, Red fox, https://www.wildlifetrusts.org/wildlife-explorer/mammals/red-fox („small mammals, birds, frogs, worms as well as berries and fruit“). **Diese Quelle ist neu auf der Karte und muss auch in `app/animal-inquiries.json` (`sourceUrls`) stehen.**
- **Waschbär:** Früchte, Nüsse und Krebse belegt ADW, Procyon lotor, https://animaldiversity.org/accounts/Procyon_lotor/ (Früchte und Nüsse, „crayfish“).
- **Auflösung `futter`, beide passen (null):** Fuchs: Der Text nennt schon Mäuse, Würmer, Käfer, Beeren und Obst (Quellen aus der Endfassung vom 25.11.). Waschbär: Der Text nennt Früchte, Nüsse und Eicheln, dazu Krebse, Fische und Insekten. Beide Listen zeigen dem Kind, dass die Antwort nur Beispiele nennt (Hinweis der Kinder-Redaktion).

**Neue Paare mit Begründung** (Quelle ist die Kartenquelle, wenn nichts anderes dasteht):
- **Schnabeltier:** „Fleisch“ ⚠ und „Vorwiegend Pflanzen“. SDZ, https://animals.sandiegozoo.org/animals/platypus, nennt nur Wirbellose: Larven, Süßwassergarnelen, Krebse, Würmer; keine Fische. ⚠ Ist „Fleisch“ für Wirbellosen-Fresser sicher falsch? Im Alltag heißt es „Fleisch oder Fisch“.
- **Kurzschnabeligel:** „Fische, Vögel und auch tote Tiere“ und „Früchte, Nüsse und Krebse“. Laut Australian Museum frisst er Ameisen und Termiten, dazu Larven und Würmer.
- **Okapi:** „Krebse, Fische …“ und „Je nach Gruppe …“. Laut SDZ Pflanzenfresser.
- **Erdmännchen:** „Nektar und Pollen“ und „Als erwachsenes Tier vor allem Pflanzen“. Laut SDZ vor allem Insekten und Skorpione.
- **Katta:** „Krebse, Fische …“, „Bambus“ ⚠ und „Säugetiere“. Smithsonian nennt Früchte, Blätter, Blüten, Rinde und Saft. ⚠ Bambus ist kein Blatt, darum gilt R2 nicht. Bitte trotzdem prüfen.
- **Biber:** „Fische, Vögel …“. Smithsonian: „Beavers are herbivores“.
- **Walross:** Entdecker „Als erwachsenes Tier …“ und „Früchte, Blätter und auch Insekten“; Profi „Vor allem kleine Fische“, „Vor allem Insekten“ ⚠ und „Als erwachsenes Tier …“. Laut FWS und MMC frisst es Muscheln und Würmer am Grund. ⚠ Kinder lesen „Bodentiere“ als Tiere aus der Erde; dann wirkt „Insekten“ wie ein Unterbegriff.
- **Fuchs:** „Als erwachsenes Tier vor allem Pflanzen“ ⚠, belegt durch NPS, https://www.nps.gov/articles/red-fox.htm („Small mammals … make up the bulk of the diet“). „Krebse, Fische …“ ⚠: ADW, Wildlife Trusts und NPS nennen weder Fisch noch Krebse oder Meerestiere; an Küsten nicht ganz ausgeschlossen.
- **Waschbär:** „Nektar und Pollen“ und „Vor allem kleine Säugetiere“ ⚠. Laut ADW frisst er mehr Wirbellose als Wirbeltiere; Nagetiere kommen vor, falsch macht die Falle erst das „vor allem“.
- **Igel:** „Als erwachsenes Tier …“ und „Blätter und andere Pflanzenteile“. Laut Wildlife Trusts frisst er Wirbellose.
- **Schleiereule:** Entdecker „Als erwachsenes Tier …“, „Blätter …“ und „Früchte, Nüsse und Krebse“; Profi „Vor allem Insekten“, „Vor allem kleine Fische“ und „Vor allem wirbellose Bodentiere“. BTO und RSPB nennen vor allem Wühlmäuse, Mäuse und Spitzmäuse.
- **Eisvogel:** „Als erwachsenes Tier …“, „Mäuse, Würmer und Beeren“ und „Vor allem wirbellose Bodentiere“. RSPB und BTO nennen Fisch und Wasserinsekten.
- **Strauß:** „Kleine Wassertiere“ und „Krebse, Fische …“. SDZ nennt Pflanzen, Insekten, Eidechsen und Nagetiere.
- **Papageitaucher:** „Pflanzen und Rinde“. Audubon, https://www.audubon.org/field-guide/bird/atlantic-puffin, nennt Fisch, Krebstiere, Weichtiere und Meereswürmer; darum **nicht** „Mäuse, Würmer …“.
- **Chamäleon:** „Mäuse, Würmer und Beeren“, „Fische, Vögel …“, „Verschiedene wirbellose Meerestiere“ und „Pflanzen und Rinde“. ADW, https://animaldiversity.org/accounts/Chamaeleo_chamaeleon/: „88 to 100% arthropods“; Vögel, Wirbeltiere und Aas nennt die Seite nicht.
- **Feuersalamander:** „Nektar und Pollen“, „Als erwachsenes Tier …“, „Blätter …“, „Fleisch“ ⚠ und „Meerestiere“. Laut NABU und LfU Würmer, Asseln und Insekten.
- **Grasfrosch und Seepferdchen:** „Pflanzen“, beim Seepferdchen auch „Pflanzen und Rinde“. Wildlife Trusts: Fliegen und Würmer; winzige Krebstiere.
- **Monarchfalter:** „Krebse, Fische …“ und „Je nach Gruppe …“. FWS: Seidenpflanze und Nektar.
- **Hummer:** „Vor allem kleine Fische“. Wildlife Trusts, https://www.wildlifetrusts.org/wildlife-explorer/marine/crustaceans/lobster: „molluscs, sea urchins and other smaller crustaceans“; Fisch nennt die Seite nicht.

**Alte richtige Antworten (für den Alias):** Fuchs und Waschbär hatten beide wörtlich „Verschiedene tierische und pflanzliche Nahrung“. Der Text steht in keiner Fallenliste.

## 4. Zahlen (R8, aus der Endliste)

| Tier | E: richtige Antwort einzige längste / kürzeste | P: gleiche Futterart; Wasser-Fallen bei Landtieren; einzige längste / kürzeste; ohne Fachwissen lösbar |
|---|---|---|
| Schnabeltier | 50 / 0 % | 3/4; –; 0 / 25 %; 0 % |
| Kurzschnabeligel | 17 / 17 | 3/4; 1; 0 / 25; 0 |
| Walross | 30 / 10 | 3/4; –; 25 / 0; 0 |
| Schleiereule | 30 / 10 | 3/4; 1; 0 / 0; 0 |
| Eisvogel | 17 / 17 | 3/4; –; 0 / 0; 0 |
| Papageitaucher | 60 / 0 (unverändert) | 3/4; –; 0 / 0; 0 |
| Chamäleon | 17 / 0 | 3/4; 1; 0 / 25; 0 |
| Feuersalamander | 30 / 10 | 3/4; –; 25 / 0; 0 |
| Hummer | 33 / 0 | 3/4; –; 25 / 0; 0 |
| R7-Tiere, nur Entdecker | Okapi 17/17, Erdmännchen 50/0, Katta 50/0, Biber 17/17, Fuchs 30/10, Waschbär 50/0 (vorher 100), Igel 30/10, Strauß 33/0, Grasfrosch 17/17, Clownfisch 33/0, Aal 50/0, Monarchfalter 30/0, Schnecke 33/0, Sepia 100/0 (geht nicht anders), Seepferdchen 10/0 | – |

**Nutzung je Fallentext in gespielten Profi-Listen von Paket B (R6 ≤ 4: eingehalten):** je 4: Ameisen und Termiten, Vor allem kleine Säugetiere, Vor allem kleine Fische; je 3: Als erwachsenes Tier vor allem Pflanzen, Vor allem wirbellose Bodentiere, Pflanzen und Rinde; je 2: Fleisch, Fische, Vögel und auch tote Tiere, Vor allem Insekten; je 1: alle übrigen.

**Gesamtwerte (Paket A noch mit alten Listen, nur zur Orientierung):** Profi einzige längste 15,2 %, einzige kürzeste 23,3 %; Entdecker 25,6 % und 23,7 %; ohne Fachwissen lösbar (Unit-Test) 8,8 %; `ausschluss-daten.cjs` zählt die R7-Tiere mit und kommt auf 19,6 %.

**80-%-Grenze nach den Änderungen:** Entdecker noch über 80 %: „Vor allem Pflanzen, auch kleine Tiere“ (100 %, war schon vorher so) und „Kleine wirbellose Tiere“ (83 %, wie vorher). Profi noch über 80 %: „Pflanzen“ und „Je nach Gruppe …“ (beides schon vorher so, gehört zu Tieren aus Paket A). Neu gelöst: „Krebse, Fische …“ auf Entdecker, „Verschiedene wirbellose Meerestiere“ auf Profi. Die zwei Weg-C-Texte haben je 2 Auftritte auf Entdecker und je 1 auf Profi.

## 5. Offen

1. **R5 gegen die 80-%-Grenze, ein grundsätzlicher Widerspruch.** Nimmt auch Paket A Krill, Plankton, Zooplankton, wirbellos, Bodentiere und „Raupen“ aus allen Entdecker-Listen, dann sind diese Antworten auf Entdecker immer richtig, wenn sie erscheinen. Ein Kind lernt dann: Das fremde Wort ist die Lösung. Betroffen: Blauwal, Walhai, Clownfisch, Monarchfalter, Walross, Hummer, Igel, Feuersalamander. Claude entscheidet: hinnehmen oder die richtigen Antworten selbst kindgerechter machen (wie die Idee „Muscheln vom Meeresboden“).
2. **R4 auf Entdecker:** Gestrichen nur Gleichbedeutendes und Oberbegriffe neben Allgemeinem („Pflanzen“ neben „Pflanz…“, „Kleine …“ zweimal). Erlaubt: zwei verschiedene Pflanzensätze („Als erwachsenes Tier vor allem Pflanzen“ neben „Blätter und andere Pflanzenteile“ bei Igel, Eule, Salamander) und das doppelte „Fische“ beim Strauß; sonst ist die richtige Antwort meist immer die längste. Bitte von der `kinder-redaktion` lesen lassen.
3. **Bodentiere neben Ameisen oder Insekten** (Eule, Eisvogel, Papageitaucher): galt in Entwurf 1 nicht als R4; Kinder lesen „Boden“ aber als Erde (`stufen-pruefer`).
4. **Viele R7-Tiere (15 von 24):** Zusammen mit Paket A könnten weit weniger als die erwarteten 34 bis 36 Tiere auf Profi bleiben; der Test „genug Tiere für eine Runde“ ist noch grün. Für den Waschbären (Fall aus dem Spieltest) gibt es keine zweite sicher falsche gemischte Falle; er spielt Profi erst mit genaueren richtigen Antworten wieder.
5. **Kartenzeile „Nahrung“** bei Fuchs und Waschbär sagt noch „Verschiedene tierische und pflanzliche Nahrung.“ Sie stimmt, weicht aber jetzt von der Spielantwort ab. Claude entscheidet.
6. Ob „Fleisch“ bei Wirbellosen-Fressern (Schnabeltier, Salamander) sicher falsch ist, entscheidet der `fakten-pruefer`.
7. **„Pflanzen“ auf Entdecker liegt jetzt bei 77 %**; mit einem Auftritt mehr wäre es wieder über 80 %. Paket A sollte „Pflanzen“ nicht aus Entdecker-Listen nehmen.

## Ideen

1. Die Futterart „stages“ (nur Monarchfalter) könnte im Test als „Pflanzen“ zählen (Raupe und Falter fressen beide Pflanzen). Dann ließe sich eine Profi-Liste mit sicher falschen Pflanzen bauen (Eukalyptus, Bambus).
2. Ein kleines Prüfskript für R4, das die Kernwörter vergleicht (Pflanz-, Kleine … Tiere, wirbellos, Insekt/Ameise, Fisch/Meer) und für jede Liste Paare meldet (Vorschlag auch der `kinder-redaktion`).

## Für meine Anleitung

1. **Zuerst die Testgrenzen lesen:** Profi-Listen brauchen mindestens 4 Einträge, und nach R3 müssen davon 3 die gleiche Futterart haben (`tests/world-game-runde.test.mjs`, `tier-fallen-muster`). Eine 3er-Liste mit 2 ähnlichen Fallen ist darum nie möglich. Das stand nicht im Auftrag.
2. **Nach jedem Streichen die 80-%-Grenze neu rechnen:** Eine Falle, die nur einmal vorkam (hier „Pflanzen“ beim Igel, „Vor allem kleine Tiere“ beim Okapi), macht eine fremde Antwort sonst zu 100 % richtig.
