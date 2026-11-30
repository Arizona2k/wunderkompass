# Tier-Fallen, Entwurf 2, Paket C: „Tier & Lebensraum“ (`habitats`) und die Texte

Helfer: `karten-autor` (opus / high), 30.11.2026. Auftrag: Abschnitt „Entscheidung“ in [Prüfung zu Entwurf 1](2026-11-30-tier-fallen-ueberarbeitung-pruefung.md) (R1 bis R8, Tabelle je Fund). Paket A und B (Futter-Fallen) liegen in eigenen Dateien. Diese Datei wird nach dem Ablegen nicht mehr geändert; die Prüfer lesen genau sie.

Im Projektordner hat der Helfer nichts geändert. Gerechnet und getestet hat er in einer Kopie im Scratchpad (`paket-c/`, mit Skripten `anwenden.cjs` und `texte.cjs`; nicht im Repository).

**Unit-Tests in der Kopie (Angabe des Helfers):** grün `ratemuster`, `world-game-habitat-semantics`, `world-game-learning-copy` (prüft die neuen Auflösungen), `world-selection-state`, `animal-learning`, `karten-inhalt` (mit den zwei neuen Quellen) und der Lebensraum-Teil von `tier-fallen-muster`. Rot, wie erwartet: zwei Futter-Tests in `tier-fallen-muster` (bis Paket A und B eingebaut sind) und `world-game-runde` Z. 295 (die Konstante `groesse` braucht den neuen Wortlaut der Denkfrage).

**Noch nicht geprüft:** `pnpm run check`, Browser-Tests, die drei Prüfer.

## 1. JSON

```json
{
 "lebensraum": {
  "animal-lion": {"entdecker":["Küsten und offenes Meer","Seen und Kanäle","Felsiger Meeresboden","Antarktis","Korallenriffe mit Seeanemonen"]},
  "animal-emperor-penguin": {"profi":["Felsiger Meeresboden","Korallenriffe mit Seeanemonen","Seen und Kanäle","Gewässer, Wälder und Gärten","Arktis"]},
  "animal-blue-whale": {"profi":["Felsiger Meeresboden","Küsten mit Haltestrukturen","Korallenriffe mit Seeanemonen","Seen und Kanäle"]},
  "animal-common-bottlenose-dolphin": {"entdecker":["Wiesen und Gärten","Flüsse und Feuchtgebiete","Blütenreiche Landschaften","Regenwald","Offene Landschaften"],"profi":["Felsiger Meeresboden","Korallenriffe mit Seeanemonen","Flüsse und Seen","Antarktis"]},
  "animal-common-octopus": {"entdecker":["Grasland","Flussufer und Stillgewässer","Büsche und Bäume","Wiesen und Gärten","Wälder, Offenland und Siedlungen"]},
  "animal-green-sea-turtle": {"profi":["Flüsse und Seen","Antarktis","Grasland","Gebirge"]},
  "animal-axolotl": {"entdecker":["Trockene offene Landschaften","Regenwald","Gebirge","Wiesen und Gärten"],"profi":["Küsten und offenes Meer","Korallenriffe mit Seeanemonen","Antarktis","Felsiger Meeresboden"]},
  "animal-whale-shark": {"profi":["Felsiger Meeresboden","Antarktis","Seen und Kanäle","Savanne"]},
  "animal-garden-cross-spider": {"entdecker":["Arktische Küsten und Meere","Antarktis","Seen und Kanäle","Korallenriffe mit Seeanemonen","Felsiger Meeresboden"]},
  "animal-meerkat": {"profi":["Blütenreiche Landschaften","Wiesen und Gärten","Gebirge","Büsche und Bäume","Wald","Arktis"]},
  "animal-ring-tailed-lemur": {"entdecker":["Ozean","Felsiger Meeresboden","Korallenriffe mit Seeanemonen","Antarktis"]},
  "animal-walrus": {"profi":["Korallenriffe mit Seeanemonen","Seen und Kanäle","Antarktis","Savannen und trockene offene Landschaften"]},
  "animal-red-fox": {"entdecker":["Flüsse und Seen","Antarktis","Korallenriffe mit Seeanemonen","Felsiger Meeresboden"],"profi":["Regenwald","Flüsse und Seen","Antarktis","Korallenriffe mit Seeanemonen"]},
  "animal-ostrich": {"profi":["Wiesen und Gärten","Blütenreiche Landschaften","Wälder und Siedlungsräume","Büsche und Bäume","Gebirge","Arktis"]},
  "animal-atlantic-puffin": {"profi":["Felsiger Meeresboden","Korallenriffe mit Seeanemonen","Seen und Kanäle","Antarktis"]},
  "animal-common-frog": {"entdecker":["Felsiger Meeresboden","Korallenriffe mit Seeanemonen","Antarktis","Wüste"],"profi":["Küstennaher Meeresboden","Trockene offene Landschaften","Korallenriffe mit Seeanemonen","Ozean"]},
  "animal-garden-snail": {"entdecker":["Felsiger Meeresboden","Korallenriffe mit Seeanemonen","Küsten und offenes Meer","Flüsse und Seen","Antarktis"]},
  "animal-european-lobster": {"entdecker":["Offene Landschaften","Arktis","Trockene offene Landschaften","Blütenreiche Landschaften","Wiesen und Gärten"],"profi":["Korallenriffe mit Seeanemonen","Seen und Kanäle","Antarktis","Offene Landschaften"]},
  "animal-common-cuttlefish": {"profi":["Korallenriffe mit Seeanemonen","Antarktis","Flüsse und Seen","Hecken, Gärten und Waldränder"]},
  "animal-short-snouted-seahorse": {"profi":["Korallenriffe mit Seeanemonen","Flüsse und Seen","Antarktis","Gebirge"]}
 },
 "umbenannt": {"Wiesen & Gärten": "Wiesen und Gärten", "Flüsse & Seen": "Seen und Kanäle"},
 "neueAntworten": {
  "animal-honey-bee": {"alt": "Wiesen & Gärten", "neu": "Wiesen und Gärten"},
  "animal-axolotl": {"alt": "Flüsse & Seen", "neu": "Seen und Kanäle"}
 },
 "texte": [
  {"ort": "app/world-game-tier-aufloesung.json / tiere.animal-meerkat.zuhause", "neu": "Erdmännchen wohnen im trockenen, offenen Land, meist in Höhlen anderer Tiere. Dunkle Flecken um die Augen wirken dort wie eine Sonnenbrille.", "quelle": "San Diego Zoo Wildlife Alliance, Meerkat, https://animals.sandiegozoo.org/animals/meerkat"},
  {"ort": "app/world-game-tier-aufloesung.json / tiere.animal-emperor-penguin.zuhause", "neu": "Der Kaiserpinguin lebt ganz im Süden der Erde, in der Antarktis. Antarktis heißt „dem Norden gegenüber“, denn die Arktis liegt ganz im Norden.", "quelle": "AAD, https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/ ; DWDS (Pfeifer), https://www.dwds.de/wb/etymwb/Antarktis"},
  {"ort": "app/world-catalog.json / animal-emperor-penguin / sources (hinten anhängen)", "neu": "{\"label\":\"Antarktis – DWDS, Etymologisches Wörterbuch des Deutschen (Pfeifer)\",\"url\":\"https://www.dwds.de/wb/etymwb/Antarktis\"}", "quelle": "–"},
  {"ort": "app/animal-inquiries.json / entries[animal-emperor-penguin].sourceUrls (hinten anhängen)", "neu": "https://www.dwds.de/wb/etymwb/Antarktis", "quelle": "–"},
  {"ort": "app/world-game-tier-aufloesung.json / tiere.animal-african-savanna-elephant.futter", "neu": "Der Afrikanische Savannenelefant rupft mit dem Rüssel Gras und reißt Zweige ab. Er frisst etwa 16 Stunden am Tag, also länger, als du wach bist.", "quelle": "SDZ Elephant, https://animals.sandiegozoo.org/animals/elephant"},
  {"ort": "app/world-game-tier-aufloesung.json / tiere.animal-common-frog.zuhause", "neu": "Der Grasfrosch legt seine Eier in Teiche und jagt in Wald und Garten. Den Winter verbringt er ganz unten im Teich oder unter Holzstapeln.", "quelle": "The Wildlife Trusts, Common frog, https://www.wildlifetrusts.org/wildlife-explorer/amphibians/common-frog"},
  {"ort": "app/world-game-tier-aufloesung.json / tiere.animal-axolotl.zuhause (Vorschlag, Punkt 5)", "neu": "Der Axolotl lebt in stillen Seen und in Kanälen. Kanäle sind Wasserwege, die Menschen gegraben haben. Dort versteckt er sich zwischen Wasserpflanzen und im Schlamm.", "quelle": "DWDS „Kanal“, https://www.dwds.de/wb/Kanal ; Toronto Zoo, https://www.torontozoo.com/animals/Axolotl ; SDZ, https://animals.sandiegozoo.org/animals/axolotl"},
  {"ort": "app/world-catalog.json / animal-axolotl / sources (hinten anhängen)", "neu": "{\"label\":\"Kanal – DWDS, Digitales Wörterbuch der deutschen Sprache\",\"url\":\"https://www.dwds.de/wb/Kanal\"}", "quelle": "–"},
  {"ort": "app/animal-inquiries.json / entries[animal-axolotl].sourceUrls (hinten anhängen)", "neu": "https://www.dwds.de/wb/Kanal", "quelle": "–"},
  {"ort": "app/world-game-support.mjs / worldGameWrongFeedback, const schluss (Z. 225), Zweig Profi und Experte bei food", "neu": "Wie kommt dieses Tier an sein Futter?", "quelle": "keine Sachaussage"},
  {"ort": "app/world-game-support.mjs / const hints, Schlüssel food (Z. 144)", "neu": "Überlege: Wo und wie sucht dieses Tier sein Futter? Lies jede Antwort bis zum Ende.", "quelle": "keine Sachaussage"}
 ]
}
```

**Für Claude beim Einbau:**
- `compatibleLegacy` in `app/world-game-habitats.mjs` ergänzen: `'animal-honey-bee':['Wiesen & Gärten'], 'animal-axolotl':['Flüsse & Seen']`. Nach dem Einbau steht keiner der beiden Texte mehr in einer Fallenliste. Der Test „keine Tier-Falle wird als richtig gewertet“ ist in der Kopie grün.
- In Fallenlisten wird aus „Flüsse & Seen“ nicht immer „Seen und Kanäle“:
  - „Flüsse und Seen“, also der Wortlaut der alten, schon geprüften Falle, kommt bei Rotfuchs (Entdecker und Profi), Weinbergschnecke (Entdecker), Tümmler, Meeresschildkröte, Sepia und Seepferdchen (je Profi).
  - Überall sonst steht „Seen und Kanäle“.
- `app/world-game-support.mjs` Z. 224: Der Kommentar „fragt Profi nach Größe und Ort“ muss mit.
- Weitere Tests und Dateien: `tests/world-game-runde.test.mjs` Z. 295 (`groesse`); `tests/browser/learning-navigation.mjs` Z. 155–162 (der Axolotl gehört nicht mehr zu „Flüsse und Seen“); `world-index` und `exports/content` neu erzeugen.
- `tests/fixtures/baseline-topics.json` mit „Flüsse & Seen“ bleibt, wie es ist. Der Test liest daraus nur ID und Kategorie.

## 2. Änderungen mit Grund

| Liste | Änderung | Grund |
|---|---|---|
| Grasfrosch E | „Küsten mit Haltestrukturen“ raus. „Antarktis“ und „Felsiger Meeresboden“ bleiben. „Ozean“ wandert nach P, „Wüste“ kommt aus P herein. | R5. Die Vorgabe „gegen Felsiger Meeresboden tauschen“ ging nicht, denn der Text stand schon in der Liste (Offen 1). |
| Grasfrosch P | Neu: Küstennaher Meeresboden (Sepia), Trockene offene Landschaften (Erdmännchen), Korallenriffe mit Seeanemonen (Clownfisch), Ozean (vier Meerestiere). Raus: Regenwald, Savanne, Wüste, Küsten mit Haltestrukturen. | F3: Süßwasser gegen Meer, feucht gegen trocken. Nur „Korallenriffe“ steht auch auf E. Nicht beide „…Meeresboden“ (R4), nicht „Wüste“ neben „Trockene offene Landschaften“ (R4, Teilmenge). „Ozean“ statt „Antarktis“, weil das zur Frage Süßwasser oder Meer passt und R6 schont (Ozean 4 Listen, Antarktis 20). |
| Katta E | „Küsten mit Haltestrukturen“ → „Felsiger Meeresboden“ | R5 (Kinder: „versteht kein Kind“). Das ist die zweite und letzte Entdecker-Liste mit dem Wort. |
| Axolotl P | Raus: „Ozean“, „Küste“. Neu: „Küsten und offenes Meer“ (Papageitaucher). | Folge der Umbenennung: Mit „Seen und Kanäle“ wäre die richtige Antwort die einzige mit „und“ gewesen (Form einzig 0 → 100 %). Jetzt 25 %. „Ozean“ und „Küste“ fliegen raus, weil sie fast gleich mit „Küsten und offenes Meer“ wären (R4). |
| Löwe E, Spinne E und 6 Profi-Listen (Pinguin, Blauwal, Walhai, Walross, Papageitaucher, Hummer) | „Flüsse & Seen“ → „Seen und Kanäle“ | Umbenennung. Nur Tiere vom offenen Meer, vom Polarmeer oder vom tiefen Meeresboden, wo Kanäle sicher nicht passen. |
| Rotfuchs E und P, Schnecke E, Tümmler P, Schildkröte P, Sepia P, Seepferdchen P | „Flüsse & Seen“ → „Flüsse und Seen“ | R6. Außerdem: Küstentiere und Tümmler kommen in Lagunen und Kanälen vor, und in Städten gibt es Kanäle. Da ist der alte, geprüfte Wortlaut sicherer. |
| Delfin E, Krake E, Axolotl E, Hummer E, Erdmännchen P, Strauß P | „Wiesen & Gärten“ → „Wiesen und Gärten“ | „und“ statt „&“ (entschieden). In keiner Liste stehen danach beide Schreibweisen. |
| Biene, Axolotl `habitat` | siehe `neueAntworten` | entschieden (Fakten: genauer) |
| Fünf Auflösungen, Denkfrage, Tipp | Wortlaut wie in der Entscheidungstabelle, nur Axolotl neu (Punkt 5) | F4, F5, Kinder, Stufen |

**Zu Punkt 5, Axolotl:** Ja, die Auflösung soll „Kanal“ erklären. Die heutige Fassung wiederholt nur die Antwort, und Kinder kennen „Kanal“ als Fernseh-, YouTube- oder Abwasserkanal. Vorschlag im JSON: 164 Zeichen, drei Sätze mit 9, 7 und 9 Wörtern, keine Zahl. Der Satz „So wird er nicht so leicht gefressen“ fällt weg. Den Satz mit Wasserpflanzen und Schlamm hat der Helfer aus der geprüften Fassung vom 25.11. übernommen.

**Zu Punkt 6, Filter:** Es ändert sich nur eine Bezeichnung. Neu kommt „Seen und Kanäle“ (nur der Axolotl); das entsteht von selbst aus dem Katalog. „Flüsse und Seen“ zeigt danach nur noch das Schnabeltier, „Wiesen und Gärten“ weiter Biene und Spinne. `habitatFilterLabel` kann bleiben, wie es ist: Beide Zeilen fangen nur noch alte gespeicherte Filterwerte auf. Der Unit-Test `world-selection-state` bleibt grün.

**Pflichtsätze:** Alle neuen Texte gegen den Test `world-game-learning-copy` gerechnet (in der Kopie grün): höchstens 180 Zeichen, höchstens 13 Wörter je Satz, eine Zahl; kein anderes Spieltier, kein Rätselsatz. Der Tipp hat 83 Zeichen, nennt keine Antwort und passt zu keiner Falle.

## 3. Quellen und ⚠ für den fakten-pruefer

Vom Helfer am 30.11. geöffnet und gelesen:
- **SDZ Erdmännchen:** „usually live in burrows dug by other wildlife“, „Dark patches around their eyes cut down on the sun's glare“, „arid … Kalahari“.
- **SDZ Elefant:** „16 hours per day eating“.
- **AAD Kaiserpinguin:** „breed in colonies scattered around the Antarctic continent“.
- **DWDS, https://www.dwds.de/wb/etymwb/Antarktis:** „griech. antarktikós … ‘dem Norden gegenüber, südlich’“.
- **DWDS, https://www.dwds.de/wb/Kanal:** „künstlicher Wasserlauf“, „Wassergraben“.
- **Toronto Zoo Axolotl:** „shallow lagoons and canals of Lake Xochimilco“.
- **Wildlife Trusts Grasfrosch:** curl bekam 403, WebFetch ging. Zitate: „rafts of spawn in ponds“, „feeding in woodland, gardens, hedgerows and tussocky grassland“, „hibernate in pond mud or under log piles“.

Besonders prüfen:
- ⚠ **„Antarktis heißt …“:** Gemeint ist das griechische Eigenschaftswort. Das Hauptwort ist erst aus dem 19. Jahrhundert. Der fakten-pruefer nannte das schon „vertretbar“.
- ⚠ **„Kanäle sind Wasserwege, die Menschen gegraben haben“:** DWDS sagt „künstlich“. Ist „gegraben“ genau genug?
- ⚠ **Tümmler und Meeresschildkröte Profi, „Flüsse und Seen“:** Der Wortlaut ist alt, aber Tümmler schwimmen zuweilen in Flussmündungen. Absichtlich nicht gegen „Seen und Kanäle“ getauscht (Kanäle in Lagunen).
- ⚠ **Grasfrosch, „Trockene offene Landschaften“:** Ist das Kindern zu nah an „Gras“? (kinder-redaktion)
- ⚠ **Grasfrosch, „Ozean“ und „Küstennaher Meeresboden“ gegen „Gewässer“:** Sprachlich ist auch ein Meer ein Gewässer. Steckt die Falle für ein kundiges Kind halb in der richtigen Antwort? „Ozean“ stand schon auf der alten Entdecker-Liste. (stufen-pruefer und kinder-redaktion)
- **Fachwörter, eigens markiert:** „Kanal/Kanäle“ (auch auf Entdecker, Löwe und Spinne), „Seeanemonen“, „Meeresboden“ (alt) und „Gewässer“ (für 5-Jährige abstrakt, alt).

## 4. Zahlen

Aus der Endliste gerechnet, mit `laenge.cjs`, `analyse.cjs` und `quote.cjs` sowie mit `laengenMuster` aus `tier-fallen-muster`; beide Rechnungen ergeben dieselben Werte.

| Lebensraum | vorher | nachher | Testgrenze |
|---|---|---|---|
| E längste / kürzeste | 28,8 / 38,2 % | 28,5 / 38,2 % | 40 % |
| P längste / kürzeste | 24,8 / 23,9 % | 22,5 / **24,4 %** | 25 % |
| P Form einzig | 23,1 % | 19,7 % | – |
| P ohne Fachwissen (Gruppen land, water, water-edge) | 13,5 % | 13,5 % | – |

**Je Liste** (längste / kürzeste, in Klammern Form einzig):
- Grasfrosch E: 60/0 → 50/0.
- Grasfrosch P: 100/0 → 0/0. Form einzig bleibt 100 %, denn nur die richtige Antwort hat ein Komma.
- Axolotl E: 17/17. Axolotl P: 10/0 (0) → 0/25 (25).
- Listen mit „Seen und Kanäle“: Löwe E 0/100 (alt, „Savanne“), Spinne E 10/30, Pinguin P 0/40; Blauwal P und Walhai P 0/100 (alt, „Ozean“), Walross P 0/0, Papageitaucher P 25/0, Hummer P 25/0. Bei allen außer dem Axolotl hat sich durch den Tausch nichts verändert.

**Wie oft ein Text richtig ist, wenn er dasteht** (Grenze 80 %): „Seen und Kanäle“ E 56 %, P unter 50 %. Über 80 % liegen auf E 3 von 36 Texten (vorher 2 von 37), auf P 5 von 36 (vorher 5 von 37). Der neue Fall auf E ist „Küsten mit Haltestrukturen“ (Offen 2).

**Nutzung je Fallentext, Profi-Listen (R6):** „Seen und Kanäle“ 6 (Pinguin, Blauwal, Walhai, Walross, Papageitaucher, Hummer); „Flüsse und Seen“ 3 → 8; „Wiesen und Gärten“ 4. Auf Entdecker: „Seen und Kanäle“ 2, „Flüsse und Seen“ 6, „Wiesen und Gärten“ 7. Weiter über 8, nicht Teil des Auftrags: Antarktis 20, Arktis 19, Korallenriffe 19, Regenwald 18, Blütenreiche Landschaften 18, Felsiger Meeresboden 13, Wüste 11, Trockene offene Landschaften 9. Der Grasfrosch hebt „Korallenriffe“ und „Trockene offene“ um je 1 (mit Weg A und den Verboten aus F3 bleiben kaum andere Texte); Regenwald und Wüste sinken um je 1.

## 5. Offen

1. **Vorgabe zu Grasfrosch E nicht machbar:** Die Tabelle sagt „Küsten mit Haltestrukturen gegen Felsiger Meeresboden“, aber „Felsiger Meeresboden“ stand schon in der Liste. Darum nur gestrichen und dafür Wüste und Ozean zwischen E und P getauscht.
2. **R5 gegen die 80-%-Regel:** Weil „Küsten mit Haltestrukturen“ auf Entdecker nirgends mehr Falle ist, ist die Antwort des Seepferdchens dort zu 100 % richtig, wenn sie dasteht. Der Wort-Test merkt das nicht (unter 5 % der Aufgaben). Das löst nur ein Kinderwort für das Seepferdchen (Ideen).
3. **P kürzeste 24,4 % liegt knapp unter der Grenze von 25 %.** Plus 0,5 Punkte kommen von der Axolotl-Liste. Die Alternative mit „Ozean“ als fünftem Eintrag ist fast gleich mit „offenes Meer“ (R4).
4. **Fast gleiche Paare, die kein Prüfbericht nennt, nicht korrigiert:** „Wüste“ neben „Trockene offene Landschaften“ in 10 Listen; „Trockene offene Landschaften“ neben „Offene Landschaften“ in 5; „Arktis“ neben „Antarktis“ in 3; „Wald“ neben „Regenwald“ in 2. Gehört zum nächsten Lebensraum-Paket, zusammen mit R6 für die Texte oben.
5. **Elefant `futter`:** In der Datei steht schon die alte Fassung mit drei Sätzen und gleichem Inhalt. Der Wortlaut aus der Tabelle verbindet nur die Sätze. Beides geht.
6. **Denkfrage „Wie kommt dieses Tier an sein Futter?“ und Tipp „Wo und wie sucht dieses Tier sein Futter?“** klingen beide nach „wie … Futter“. Die kinder-redaktion soll lesen, ob das stört. Falls ja, als Tipp: „Überlege: Wo lebt dieses Tier, und was findet es dort? Lies jede Antwort bis zum Ende.“

## Ideen

1. **Seepferdchen:** `habitat` „Küsten mit Haltestrukturen“ in ein Kinderwort umbenennen, mit Alias in `compatibleLegacy`. Das löst Offen 2 und den Fund der Kinder-Redaktion. Eine Quelle für das neue Wort (Wildlife Trusts oder MarLIN) muss erst gesucht werden.
2. **`tier-fallen-muster`, Längentest aufteilen:** je Art ein eigener Test. Heute läuft die Schleife Nahrung vor Lebensraum, und das erste `assert` bricht ab; solange das Futter rot ist, prüft der Test den Lebensraum gar nicht. Dazu passt eine Vorrats-Prüfung für den Lebensraum (höchstens etwa 8 Profi-Listen je Text, als Liste von Ausnahmen, die nur schrumpfen darf).

## Für meine Anleitung

1. Vor jedem Tausch, den eine Entscheidung vorgibt, prüfen, ob das Ziel schon in der Liste steht oder neue fast gleiche Paare entstehen. Dann eine Lösung liefern und die Abweichung melden (Grasfrosch E).
2. Unit-Tests in einer Kopie laufen nur mit `node --import ./scripts/test-runtime.mjs --test …` (wegen der `.ts`-Imports) und mit verlinktem `node_modules`. Das in die Anleitung, damit Zahlen und Tests ohne Änderung am Projekt nachweisbar sind.
