# Fleisch-Paket 2 „Zurück auf Profi“ (`food`): Entwurf des karten-autor

> Abgelegt von Claude am 01.12.2026, unverändert. Die Skripte, `entwurf.json` und die Messwerte liegen als Kopie in
> `docs/entwurf/2026-12-01-fleisch-paket-2-skripte/` (die Pfade unten zeigen auf das Scratchpad des Chats, das verloren gehen kann).
> Prüfberichte: `docs/entwurf/2026-12-01-fleisch-paket-2-pruefung.md`.

Im Projekt habe ich nichts geändert. Gerechnet habe ich in frischen Kopien von `origin/test-live` = `114e752`, im Ordner `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2/`. Die Kopie `basis` blieb unverändert, die Kopie `neu` ist mit `anwenden.cjs` aus genau `entwurf.json` gebaut. Ich habe nichts selbst als „geprüft“ markiert. Fakten, Kindersprache und Stufen prüfen danach die drei Prüfer.

**Ergebnis in Kürze**
- **5 Pflanzenfresser kommen zurück auf Profi:** Giraffe, Großer Panda, Koala, Honigbiene und Biber. Profi spielt dann 22 statt 17 Tiere, davon fressen 17 Tiere und 5 Pflanzen.
- **Zwei richtige Antworten werden genauer:**
  - Giraffe: „Pflanzen“ → „Akazienblätter“
  - Biber: „Pflanzen und Rinde“ → „Rinde und Wasserpflanzen“
  - Beide alten Antworten bleiben über einen Alias richtig.
- **Je Tier über der Grenze:** 24 → 5 Fälle (gemessen über alle 48 Tiere auf Entdecker und die gespielten Profi-Tiere). Die übrigen 5 sind alter Stand und lassen sich mit den vorhandenen Texten nicht lösen (siehe „Offen“).
- **Unit-Tests:** Der ganze Lauf in der Messkopie ist grün, 583 von 583.
- **Weniger als bis zu 8 Tiere, mit Absicht:** Känguru, Dromedar, Okapi, Elefant, Kaiserpinguin und Großer Tümmler gingen nicht sauber. Die Gründe stehen unter „Offen“.

---

## 1. Entwurf (einbaufertig)

Die Daten liegen in `entwurf.json`. Eingebaut wird mit `node anwenden.cjs <ordner> entwurf.json`. Jede Datei behält ihre Einrückung.

### 1a. `app/world-catalog.json`
```json
{"diet":{"animal-giraffe":"Akazienblätter","animal-north-american-beaver":"Rinde und Wasserpflanzen"},
 "kartenText":{"animal-north-american-beaver":{"Nahrung":"Rinde, Blätter und Wasserpflanzen."}}}
```
- **Giraffe:** Die Kartenzeile bleibt („Blätter und Triebe, oft von Akazien“). Die neue Antwort steckt dort als Auszug schon drin.
- **Biber:** Neue Kartenzeile, damit Karte und Spielantwort zusammenpassen (vorher „Pflanzen und Rinde.“).
  - Ohne diese Zeile laufen die Tests genauso grün.
  - Mit ihr ändert sich ein Kartentext. Dann gilt CLAUDE.md: `core` und `offline-cold-full` laufen lassen.

### 1b. `app/world-game-tier-fallen.json`

Nicht genannte Stufen bleiben, wie sie sind.

`profiVorerstNicht.nahrung`: Diese 5 Tiere kommen heraus: `animal-giraffe`, `animal-giant-panda`, `animal-koala`, `animal-honey-bee`, `animal-north-american-beaver`. Danach stehen dort 26 Tiere.

```json
"animal-giraffe":{"profi":["Bambus","Eukalyptusblätter","Rinde und Wasserpflanzen","Ameisen und Termiten"]},
"animal-giant-panda":{"profi":["Akazienblätter","Eukalyptusblätter","Nektar und Pollen","Krill"]},
"animal-koala":{"profi":["Bambus","Nektar und Pollen","Rinde und Wasserpflanzen","Akazienblätter"]},
"animal-honey-bee":{"entdecker":["Vor allem Robben","Kleine Tiere","Fische, Vögel und auch tote Tiere","Hirsche und Wildschweine"],"profi":["Bambus","Eukalyptusblätter","Rinde und Wasserpflanzen","Ameisen und Termiten"]},
"animal-north-american-beaver":{"entdecker":["Kleine Beutetiere","Meerestiere","Käfer, Raupen und Würmer","Fische, Vögel und auch tote Tiere"],"profi":["Nektar und Pollen","Eukalyptusblätter","Akazienblätter","Fische, Vögel und auch tote Tiere"]},
"animal-cheetah":{"entdecker":["Eukalyptusblätter","Als erwachsenes Tier vor allem Pflanzen","Akazienblätter"],"profi":["Kaimane und Gürteltiere","Vor allem Robben","Kleine wirbellose Tiere","Verschiedene wirbellose Meerestiere"]},
"animal-blue-whale":{"profi":["Vor allem kleine Säugetiere","Muscheln vom Meeresboden","Insekten","Vor allem kleine Fische"]},
"animal-white-tailed-eagle":{"entdecker":["Nektar und Pollen","Rinde und Wasserpflanzen","Früchte, Blätter und auch Insekten"],"profi":["Vor allem Insekten","Kleine Tiere im Plankton","Verschiedene wirbellose Meerestiere","Rinde und Wasserpflanzen"]},
"animal-walrus":{"entdecker":["Nektar und Pollen","Akazienblätter","Früchte, Blätter und auch Insekten","Gräser und andere Pflanzen","Eukalyptusblätter"],"profi":["Vor allem kleine Fische","Vor allem Insekten","Kleine Tiere im Plankton","Nektar und Pollen"]},
"animal-barn-owl":{"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Nektar und Pollen","Akazienblätter"],"profi":["Vor allem Insekten","Hirsche und Wildschweine","Vor allem kleine Fische","Verschiedene wirbellose Meerestiere"]},
"animal-common-chameleon":{"entdecker":["Eukalyptusblätter","Akazienblätter","Vor allem kleine Fische"],"profi":["Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere","Verschiedene wirbellose Meerestiere","Akazienblätter"]},
"animal-fire-salamander":{"entdecker":["Eukalyptusblätter","Bambus","Blätter und andere Pflanzenteile","Rinde und Wasserpflanzen"],"profi":["Vor allem kleine Säugetiere","Fische, Vögel und auch tote Tiere","Meerestiere","Rinde und Wasserpflanzen"]},
"animal-kingfisher":{"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Akazienblätter","Mäuse, Würmer und Beeren"],"profi":["Muscheln vom Meeresboden","Krill","Ameisen und Termiten","Vor allem Robben"]},
"animal-platypus":{"entdecker":["Rinde und Wasserpflanzen","Bambus","Nektar und Pollen"],"profi":["Ameisen und Termiten","Vor allem Robben","Kaimane und Gürteltiere","Eukalyptusblätter"]},
"animal-lion":{"entdecker":["Pflanzen","Nektar und Pollen","Akazienblätter"]},
"animal-orca":{"entdecker":["Eukalyptusblätter","Rinde und Wasserpflanzen","Als erwachsenes Tier vor allem Pflanzen"]},
"animal-common-octopus":{"entdecker":["Rinde und Wasserpflanzen","Bambus","Nektar und Pollen"]},
"animal-axolotl":{"entdecker":["Akazienblätter","Bambus","Rinde und Wasserpflanzen"],"profi":["Ameisen und Termiten","Vor allem kleine Säugetiere","Gräser und andere Pflanzen","Rinde und Wasserpflanzen"]},
"animal-short-beaked-echidna":{"entdecker":["Rinde und Wasserpflanzen","Eukalyptusblätter","Bambus","Früchte, Nüsse und Krebse"]},
"animal-meerkat":{"entdecker":["Rinde und Wasserpflanzen","Nektar und Pollen","Als erwachsenes Tier vor allem Pflanzen"]},
"animal-ring-tailed-lemur":{"entdecker":["Hirsche und Wildschweine","Krebse, Fische und andere kleine Meerestiere","Zebras und Gnus"]},
"animal-red-fox":{"entdecker":["Zebras und Gnus","Nektar und Pollen","Als erwachsenes Tier vor allem Pflanzen"]},
"animal-raccoon":{"entdecker":["Akazienblätter","Nektar und Pollen","Vor allem kleine Antilopen"]},
"animal-hedgehog":{"entdecker":["Nektar und Pollen","Akazienblätter","Blätter und andere Pflanzenteile"]},
"animal-atlantic-puffin":{"entdecker":["Als erwachsenes Tier vor allem Pflanzen","Nektar und Pollen","Rinde und Wasserpflanzen"]},
"animal-common-frog":{"entdecker":["Nektar und Pollen","Bambus","Akazienblätter"]},
"animal-european-eel":{"entdecker":["Vorwiegend Pflanzen","Rinde und Wasserpflanzen","Bambus"],"profi":["Ameisen und Termiten","Vor allem kleine Säugetiere","Vorwiegend Pflanzen","Rinde und Wasserpflanzen"]},
"animal-common-bottlenose-dolphin":{"entdecker":["Pflanzliches Material","Nektar und Pollen","Bambus"]},
"animal-eastern-clown-anemonefish":{"entdecker":["Vor allem kleine Säugetiere","Nektar und Pollen","Bambus"]},
"animal-european-lobster":{"profi":["Insekten","Vor allem kleine Säugetiere","Vor allem kleine Fische","Als erwachsenes Tier vor allem Pflanzen"]},
"animal-short-snouted-seahorse":{"profi":["Rinde und Wasserpflanzen","Vor allem kleine Säugetiere","Vor allem Insekten","Ameisen und Termiten"]}
```
- **„Pflanzen und Rinde“** ist danach kein Text eines Tieres mehr. Darum ist es aus allen 7 Listen ersetzt (Weg A). Das betrifft auch die Profi-Listen von Axolotl, Aal und Seepferdchen, die nicht gespielt werden.
- **„Pflanzen“** bleibt als Antwort des Elefanten erhalten.

### 1c. `app/world-game-tier-aufloesung.json` (Feld `futter`)
```json
{"animal-giraffe":{"futter":"Mit der langen Zunge zupft die Giraffe Akazienblätter zwischen Dornen. Ihre dicke, klebrige Spucke umhüllt verschluckte Dornen. Wie eine Kuh kaut sie ihr Futter später noch einmal."},
 "animal-north-american-beaver":{"futter":"Mit seinen scharfen Zähnen nagt der Biber Rinde von Ästen ab. Dazu frisst er Blätter und Wasserpflanzen. Für den Winter legt er Äste am Grund seines Teichs ab."},
 "animal-koala":{"futter":"Der Koala frisst Eukalyptusblätter, die für die meisten Pflanzenfresser giftig sind. Sein Körper verträgt das Gift. Ab und zu frisst er etwas Erde, das hilft beim Verdauen."},
 "animal-raccoon":{"futter":"Mit seinen geschickten Vorderpfoten greift der Waschbär Früchte, Nüsse und Krebse. Er frisst aber auch Insekten, Fische und Vogeleier. In Städten wühlt er sogar im Müll."}}
```

| Tier | Zeichen | Wörter je Satz |
|---|---|---|
| Giraffe | 180 (genau an der Grenze) | 10/7/10 |
| Biber | 159 | 11/6/11 |
| Koala | 172 | 11/5/11 |
| Waschbär | 169 | 11/8/7 |

- Der erste Satz nennt immer ein Merkmal und das Futter aus der richtigen Antwort: Zunge zwischen Dornen, Nagezähne, Gift-Anpassung, geschickte Pfoten.
- **Waschbär (Auftrag Punkt 4):** Der alte erste Satz wiederholte nur die Antwort.
- Der Test `world-game-learning-copy` ist grün: kein anderer Tiername, kein Satz aus dem Tier-Rätsel, höchstens eine Zahl.

### 1d. Alias und Tests
- **`app/world-game-habitats.mjs`, `compatibleLegacy.food`:** hinter `'animal-polar-bear':['Fleisch']` anhängen:
  - `'animal-giraffe':['Pflanzen']`
  - `'animal-north-american-beaver':['Pflanzen und Rinde']`
- **`tests/fixtures/welt-spiel-antworten.json`:** bei Giraffe „Akazienblätter“ anhängen, beim Biber „Rinde und Wasserpflanzen“. Die alten Antworten bleiben stehen.
- **`tests/welt-spiel-antworten.test.mjs`:** `food:57` → `food:59`.
- **`docs/entwurf/2026-11-30-tier-fallen-skripte/stufen-messung/kat.json`:** `"Akazienblätter":"P"` und `"Rinde und Wasserpflanzen":"P"`.

### 1e. Dateien
- `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2/skripte/entwurf.json`
- `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2/skripte/anwenden.cjs`: bricht ab, wenn ein Tier, der Alias-Anker oder eine alte Antwort in der Liste fehlt. Lint ist sauber.
- `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2/skripte/entwurf-bauen.cjs`: erzeugt `entwurf.json`.
- `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2/skripte/messkopie.sh`: baut die Messkopie frisch aus `114e752`.
- `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2/skripte/pruef-extra.cjs`: neues Messskript für Bambus/Eukalyptus-Anteil, R5-Wörter, Oberbegriffe je Liste, Wort nur in der richtigen Antwort und Aufzählung als einzige Form.
- `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/fleisch-2/mess/messen-mit-r7.cjs`: Kopie, die `kat.json` aus der gemessenen Kopie liest (siehe „Für meine Anleitung“).
- **Messwerte** im selben Ordner `fleisch-2/`, je als `vorher-…` und `nachher-…`: `-r7.txt`, `-je-tier.txt`, `-wasser-p.txt`, `-wasser-e.txt`, `-extra.txt`, dazu `test-vorher.txt` und `test-nachher.txt`.

---

## 2. Quellen

Die Kartenquellen habe ich in diesem Lauf selbst geöffnet, als Text gelesen und darin gesucht. Neue Kartenquellen gibt es keine, also ändert sich `app/animal-inquiries.json` nicht. Gegenproben außerhalb der Karte sind eigens markiert.

**Neue richtige Antworten und Auflösungen**
- **Giraffe:**
  - SDZ, https://animals.sandiegozoo.org/animals/giraffe: „Their favorite leaves are from acacia trees“, „use their 18-inch … tongue and prehensile lips to reach around the thorns“, „thick, sticky saliva that coats any thorns“, „ruminants … chewing their cud“.
  - Columbus Zoo, https://www.columbuszoo.org/animals/giraffe: „favorite leaves are from thorny acacia trees“.
- **Biber:**
  - Smithsonian, https://www.nationalzoo.si.edu/animals/beaver: „herbivores, eating leaves, woody stems and aquatic plants“, „incisors … self-sharpening“, „branches they have stored on the muddy pond floor“.
  - ⚠ „Rinde“ steht nicht wörtlich da, nur „woody stems“. Die alte Kartenzeile und die alte Auflösung nannten Rinde schon.
- **Koala:** SDZ, https://animals.sandiegozoo.org/animals/koala: „Koalas eat only eucalypt leaves“, „Most herbivores can’t tolerate eucalypts … koalas … coadapted to be able to ingest these toxins“.
- **Waschbär:** ADW, https://animaldiversity.org/accounts/Procyon_lotor/: „omnivorous and opportunistic“, „fruits to nuts … acorns“, „Crayfish, insects, rodents, frogs, fish, and bird eggs“, „pick up food with their front paws“, „trash“.
- **Panda:**
  - WWF DE, https://www.wwf.de/themen-projekte/artenlexikon/grosser-panda/: „zu 99 Prozent von Bambus“, „nur gelegentlich … Blätter, Zweige und Wurzeln anderer Pflanzen oder Nagetiere und kleine Huftiere“.
  - Smithsonian, https://www.nationalzoo.si.edu/animals/giant-panda.
- **Biene:** Zoo Frankfurt, https://www.zoo-frankfurt.de/de/tiere-von-a-z-detailansicht/animal/tiere-von-a-z-detailansicht/honigbiene-europaeische-westliche: „Die Nahrung der erwachsenen Honigbienen besteht aus Nektar und Pollen.“

**Fallen: warum sicher falsch, mit ⚠ für den `fakten-pruefer`**
- **Giraffe P**
  - Bambus: keine Quelle nennt Bambus.
  - ⚠ Eukalyptusblätter: Eukalyptus kommt nicht aus Afrika. Ich habe aber keinen Beleg gefunden, ob Giraffen an Plantagen Eukalyptus fressen (Suche ohne Treffer).
  - ⚠ Rinde und Wasserpflanzen: Ob Giraffen Rinde fressen, habe ich nicht belegt.
  - **„Nektar und Pollen“ habe ich bewusst nicht genommen.** Laut Suchtreffer fressen Giraffen im Kruger-Park große Mengen Blüten (etwa 85 % der erreichbaren). Die Studie habe ich nicht geöffnet.
  - Ersatz, falls Rinde wegfällt: Es gibt keinen dritten sauberen Pflanzentext, dann gilt R7.
- **Panda P:** Akazienblätter, Eukalyptusblätter, Nektar und Pollen sind sicher falsch (WWF: 99 % Bambus, Lebensraum Bergwälder Chinas). Krill ist ein Meerestier.
  - Krill ist nur dabei, weil sonst „Bambus“ (6 Zeichen) immer die kürzeste Antwort wäre. Kein anderer Text ist so kurz.
- **Koala P:** Bambus, Nektar und Pollen, Rinde und Wasserpflanzen: SDZ „only eucalypt leaves“.
  - ⚠ Akazienblätter: Laut SDZ falsch. Ob Koalas in Australien gelegentlich an Akazien (Wattles) fressen, prüfen.
  - Gemessener Ersatz: „Hirsche und Wildschweine“, Werte 0/0/25.
- **Biene P:** Bambus, Eukalyptusblätter und Rinde und Wasserpflanzen sind Pflanzenteile, keine Blüten-Nahrung. Ameisen und Termiten: Bienen fressen keine Tiere.
  - Akazienblätter nicht, wegen „Akazienhonig“.
- **Biber P**
  - Nektar und Pollen: Smithsonian.
  - ⚠ Eukalyptusblätter: In Nordamerika nicht heimisch. Eine Suche nach Bibern und Eukalyptus in Kalifornien brachte keinen Treffer.
  - ⚠ Akazienblätter: In Deutschland heißt die Robinie umgangssprachlich „Akazie“. Prüfen, ob Biber Robinien fressen.
  - Fische, Vögel und auch tote Tiere: Smithsonian „herbivores“.
  - **„Bambus“ ist raus.** Eine Übersicht des Grand Canyon Trust nennt *Arundinaria tecta* (Rohrbambus) als Biberfutter im Osten der USA (https://www.grandcanyontrust.org/resources/what-do-beaver-eat, nur als Suchtreffer gelesen).
  - Fallen beide ⚠ weg, kommt der Biber zurück auf R7. Dann fehlt „Rinde und Wasserpflanzen“ als lebendige Falle in 5 Profi-Listen.
- **Schnabeltier P:** Ameisen und Termiten, Vor allem Robben, Kaimane und Gürteltiere, Eukalyptusblätter.
  - Gegenprobe ADW, https://animaldiversity.org/accounts/Ornithorhynchus_anatinus/: „also eat shrimp, fish eggs, and small fish“, „molluscivore“.
  - Darum sind **„Krill“** (Garnelen), **„Vor allem kleine Fische“** und **„Muscheln vom Meeresboden“** beim Schnabeltier halb richtig.
  - Krill steht heute dort (alter Stand). Der BACKLOG-Vorschlag „Muscheln“ fällt damit auch weg.
- **Gepard P „Kleine wirbellose Tiere“:** Smithsonian nennt Antilopen, Hasen und Vögel, keine Wirbellosen (https://nationalzoo.si.edu/animals/cheetah).
- **Blauwal P**
  - ⚠ „Vor allem kleine Fische“: Laut Kartenzeile frisst der Blauwal „fast nur Krill“.
  - Die NOAA-Seite ließ sich als Text nicht lesen (sie lädt per Skript).
- **Chamäleon P/E „Akazienblätter“:** ADW, https://animaldiversity.org/accounts/Chamaeleo_chamaeleon/: „88 to 100% arthropods“.
- **Eisvogel P „Vor allem Robben“:** passt nicht zur Größe, sicher falsch.
  - ⚠ „Krill“ (alter Stand): Ob ein Süßwasservogel nach Kinderlogik „Krebschen“ frisst, wie beim Schnabeltier.
- **Schleiereule P „Verschiedene wirbellose Meerestiere“:** BTO, https://www.bto.org/learn/about-birds/birdfacts/barn-owl: kleine Säugetiere.
- **Hummer P „Insekten“:** Er lebt im Meer.
- **Entdecker:** Bei reinen Tierfressern habe ich nur Pflanzentexte gesetzt, bei Pflanzenfressern nur Tiertexte.
  - ⚠ „Rinde und Wasserpflanzen“ bei Axolotl, Aal, Schnabeltier und Krake: Sie fressen nur nebenbei Pflanzen.
  - ⚠ Erdmännchen: den ganzen Futterabsatz der Kartenquelle lesen.
  - ⚠ Igel „Blätter und andere Pflanzenteile“: alter Stand.
- **Warum das Känguru nicht zurückkommt:** ADW, https://animaldiversity.org/accounts/Macropus_rufus/: „Plant Foods: leaves, wood, bark, or stems“. Damit wäre „Rinde …“ halb richtig. „Bambus“ ist ein Gras (R2). Akazien (Mulga) und Salzbusch sind unsicher.

**Fachwörter für die `kinder-redaktion`**
- „Akazie“: viele Kinder kennen sie nur als Robinie im Park oder vom Akazienhonig.
- „Wasserpflanzen“, „Rinde“.
- „Antilopen“ in der Entdecker-Liste des Waschbären. In Paket 1 war das Wort beim Känguru als unbekannt markiert. Ausweichtext wäre „Kaimane und Gürteltiere“, aber Waschbären fressen Eier von Alligatoren, darum habe ich es nicht genommen.
- „Kaimane“ und „Termiten“ (Profi).
- „wirbellose“ (nur Profi).
- „Krebse“ in der Waschbär-Auflösung (auch eine Krankheit).

## 3. Umformuliert (alt → neu, Alias nötig)
- `food` / `animal-giraffe`: „Pflanzen“ → „Akazienblätter“
- `food` / `animal-north-american-beaver`: „Pflanzen und Rinde“ → „Rinde und Wasserpflanzen“
- Auflösungen (nicht gespeichert, ohne Alias): Giraffe, Biber, Koala, Waschbär, siehe 1c.

## 4. Zahlen (vorher = Basis `114e752`, nachher = Messkopie aus `entwurf.json`)

| Wert | vorher | nachher |
|---|---|---|
| Entdecker (48 Tiere): einzige längste / kürzeste / Form | 27,0 / 14,4 / 31,9 % | 22,2 / 15,5 / 22,4 % |
| Profi: gespielte Tiere | 17 (alle Tierfresser) | 22 (17 Tierfresser, 5 Pflanzenfresser) |
| Profi: einzige längste / kürzeste / Form | 5,9 / 11,8 / 26,5 % | 9,1 / 11,4 / 11,4 % |
| Profi: ohne Fachwissen lösbar | 0 % | 0 % |
| Profi: ein Text ab 60 % richtig, wenn er dasteht | keiner | keiner (neue Pflanzentexte 21–31 %) |
| Profi: höchste Nutzung eines Fallentexts | 8 | 7 |
| Wort-Quote ab 70 % | Entdecker: „raupen“, „wirbellose“, „fisch“ | keine |
| Je Tier über 33 % (Entdecker) / 25 % (Profi, gespielt) | 24 Fälle | 5 Fälle |
| Entdecker-Aufgaben mit Bambus oder Eukalyptus | 56,0 % | 36,3 % |
| Entdecker-Listen mit „Als erwachsenes …“ | 13 (14,1 % der Aufgaben) | 9 (12,5 %) |
| Richtige Antwort ist die einzige Aufzählung (Entdecker, über 33 %) | 7 Tiere | 0 Tiere |
| Listen mit mehr als einem Pflanzen-Oberbegriff | 3 | 0 |
| Kinderlogik Wasser, Profi (`kind-wasser.cjs`) | 12,5 % (6 Landtiere) | 7,5 % (10 Landtiere) |
| Kinderlogik Wasser, Entdecker | 9,7 % (24 Landtiere) | 9,7 % (24 Landtiere) |
| Profi: Wasser-Abkürzung nach Projektdaten | 7,4 % (17 Tiere) | 8,0 % (22 Tiere) |

- **Die fünf Fälle über der Grenze,** alle alter Stand:
  - Panda E und Blauwal E: immer die kürzeste
  - Blauwal P: immer die kürzeste (B6)
  - Meeresschildkröte E und Sepia E: immer die längste
- **Profi je Pflanzenfresser** (L/K/Form):
  - Giraffe 0/25/0, Panda 0/25/0, Koala 0/0/0, Biene 0/0/0, Biber 25/0/0
  - Alle mit mindestens 3 von 4 Fallen derselben Futterart.
- **Wasser-Abkürzung nach Projektdaten:** Der Anstieg kommt nur vom Schnabeltier (100 %). Robben und Kaimane gehören in den Daten Landtieren (Eisbär, Jaguar). Nach Kinderlogik steht in jeder Runde eine „nasse“ Falle. Jede andere Meeresfalle ist beim Schnabeltier halb richtig.
- **Neun Listen aus N6:** Papageitaucher, Krake, Axolotl, Schnabeltier, Erdmännchen, Katta, Rotfuchs, Waschbär und Aal liegen jetzt alle bei höchstens 33 %.
- **Gesamtwerte** kommen aus `messen-mit-r7.cjs`, die Werte je Tier aus `je-tier.cjs`. Gemessen ist immer auf Kopien, die `anwenden.cjs` gebaut hat.

**Unit-Tests:**
- In der Messkopie lief zuerst `node scripts/export-content.mjs`, dann `node --import ./scripts/test-runtime.mjs --test tests/*.test.mjs`: **583 von 583 grün**, Basis ebenso 583 von 583.
- Dazu gehören `ratemuster`, `tier-fallen-muster` (R3, R8, Längen), `world-game-runde` (Weg A, „Profi vorerst nicht“, keine Falle als richtig gewertet), `welt-spiel-antworten`, `world-game-learning-copy` und `animal-learning`.
- Browser-Suiten und die Prüfkette sind nicht gelaufen.

## 5. Offen
1. **Blauwal Profi (B6), nicht gelöst.** Kürzer als „Krill“ ist kein Text. Lösbar nur mit einer neuen Antwort (z. B. „Fast nur Krill“, steht so in der Kartenzeile). Dann verschwindet aber „Krill“ als Text, und der Panda verliert seine einzige kurze Falle. Panda und B6 schließen sich heute gegenseitig aus. Ich habe den Panda gewählt (Rangfolge: Punkt 1 vor Punkt 3).
2. **Löwe Profi, nicht gelöst.** Im Vorrat von Weg A gibt es keine weitere große Landbeute, die beim Löwen sicher falsch ist. Antilopen, Robben und Hirsche sind abgelehnt. Vorschlag aus Paket 1 bleibt: die umgekehrte Frage „Wer frisst Kaimane und Gürteltiere?“.
3. **Gepard Profi „kleine“:** gelöst über „Kleine wirbellose Tiere“. „kleine“ steht jetzt nur noch in 25 % der Runden allein in der richtigen Antwort, vorher in 100 %.
4. **Nicht zurück auf Profi:**
   - Känguru: siehe Quellen.
   - Dromedar: nur zwei sicher falsche Pflanzentexte, Akazien, Gräser und Eukalyptus sind halb richtig.
   - Okapi: Jede Blätter-Falle verstößt gegen R2.
   - Elefant: frisst fast alles.
   - Kaiserpinguin und Großer Tümmler: Die genauere Antwort aus der Kartenzeile ginge. Es gibt aber nur zwei sicher falsche Meeresfallen, alle anderen enthalten Fisch, Krill oder Tintenfisch.
5. **Fallen, die auf Profi nie richtig sind** (Besitzer alle auf „Profi vorerst nicht“), bleiben:
   - „Insekten“: 4 Listen, beim Hummer neu, nur damit die Form nicht 100 % ist
   - „Als erwachsenes Tier vor allem Pflanzen“: Hummer, nötig für die Länge
   - „Meerestiere“: Feuersalamander
   - „Früchte, Nüsse und Krebse“: Kurzschnabeligel
   - Ohne neuen Text oder weitere Rückkehrer geht es nicht besser.
6. **„Je nach Gruppe verschiedene Beutetiere“** bleibt beim Dromedar und Okapi auf Entdecker. Es ist dort die einzige lange Tierfalle; ohne sie wäre die richtige Antwort in 50 % der Runden die längste.
7. **„Als erwachsenes …“** steht noch in 9 Entdecker-Listen. Wo die richtige Antwort mit „Vor allem“ beginnt (Gepard, Eisbär, Erdmännchen, Schleiereule, Eisvogel, Papageitaucher), ist es die einzige Pflanzenfalle derselben Form. „Vorwiegend Pflanzen“ hatte die Kinder-Redaktion abgelehnt.
8. **Gespeicherte Runden:** Alte Reihenfolgen, in denen eine jetzt gestrichene Falle steht, werden ungültig und neu gezogen. Das ist derselbe Weg wie in Paket 1 und bitte für den `code-pruefer`. Alte Giraffen- und Biber-Antworten bleiben über den Alias richtig.
9. **Der Futter-Tipp** („Wie groß ist das Futter? …“) passt bei Pflanzenfressern kaum, führt aber zu keiner falschen Antwort. Das gehört zur Idee „Tipp je Tiergruppe“.

## Ideen
1. **Test „keine tote Falle auf Profi“.** Er meldet einen Fallentext in einer gespielten Profi-Liste, dessen Besitzer alle auf „Profi vorerst nicht“ stehen. Dazu die Untergrenze aus dem BACKLOG: mindestens 16 Tiere und mindestens zwei Futterarten. Anlass: „Insekten“ ist auf Profi in 4 Listen nie richtig und fiel erst beim Nachzählen auf. Ein Kind lernt so „das ist immer falsch“.
2. **Wasser-Abkürzung bei Wassertieren nach Kinderlogik messen**, so wie es `kind-wasser.cjs` schon für Landtiere macht. Anlass: Beim Schnabeltier zeigt `messen-mit-r7.cjs` 100 %, weil Robben und Kaimane in den Daten Landtieren gehören. Nach Kinderlogik steht in jeder Runde eine „nasse“ Falle.

## Für meine Anleitung
1. **ADW „Food Habits“ samt Kategorien lesen** („Animal Foods“, „Plant Foods“), auch wenn ADW keine Kartenquelle ist. Hier fand das zwei Fehler, die die Zoo-Seiten nicht zeigten: Das Schnabeltier frisst Fisch und Muscheln, das Känguru Rinde.
2. **`messen-mit-r7.cjs` liest `kat.json` über einen festen Pfad aus dem Hauptordner** (`/home/user/wunderkompass/...`). Auf einer Messkopie sieht es neue Texte darum nicht und bricht ab. Vorschlag: den Pfad relativ zum gemessenen Ordner bauen. Meine Kopie unter `fleisch-2/mess/` macht das schon so.
