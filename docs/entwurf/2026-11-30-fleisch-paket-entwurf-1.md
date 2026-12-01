<!-- Bericht des karten-autor vom 30.11.2026, unverändert gesichert. Daten zum Einbau: 2026-11-30-fleisch-paket-1/entwurf.json (Aufruf: node anwenden.cjs <kopie> entwurf.json). Prüfberichte: 2026-11-30-fleisch-paket-pruefung-1.md -->

# Fleisch-Paket, Paket 1 „Raubtiere“ (`food`): Entwurf

Ich habe im Projekt nichts geändert und nichts selbst geprüft. Gerechnet habe ich in einer frischen Kopie von `HEAD`. Zu Beginn war das `ba60b17`, am Ende `a9fa367`; dazwischen kamen nur Unterlagen dazu, die Messwerte gelten also für beide Stände.

**Ergebnis:** Mit diesem Entwurf laufen alle 581 Unit-Tests ganz durch (`pnpm test`-Befehl, rund 12 s), auch `ratemuster` **ohne** die Ausnahme `'welt:food:profi': ['fleisch']`.

**Eine Abweichung vom Auftrag:** Für die Gartenkreuzspinne schlage ich keine neue Profi-Liste vor, sondern „Profi vorerst nicht“ (R7). Der Grund steht unter „Offen 1“, eine Ersatzliste gibt es dort auch.

Dateien in der Kopie:
- `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/fleisch-1/skripte/entwurf.json` (der ganze Entwurf als Daten)
- `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/fleisch-1/skripte/anwenden.cjs` (setzt ihn in eine Kopie ein)
- `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/fleisch-1/skripte/je-tier.cjs` (Messung je Tier)
- `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/fleisch-1/vorher.txt` und `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/fleisch-1/nachher.txt` (`messen-mit-r7.cjs` auf Basis und Entwurf)
- `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/fleisch-1/test-nachher.txt` (vollständiger Testlauf)

---

## 1. JSON (einbaufertig)

### 1a. `app/world-catalog.json`: nur `animal.diet`
```json
{"animal-lion":"Zebras und Gnus","animal-cheetah":"Vor allem kleine Antilopen","animal-bengal-tiger":"Hirsche und Wildschweine","animal-jaguar":"Tapire und Gürteltiere","animal-polar-bear":"Vor allem Robben"}
```
Die Kartenzeilen „Was frisst es?“ bleiben **unverändert**. Jede neue Antwort steht dort schon wörtlich oder als Auszug:
- Löwe: „zum Beispiel Zebras, Gnus und andere größere Tiere“
- Gepard: „vor allem kleinere Antilopen, außerdem Hasen und Vögel“
- Tiger: „vor allem mittelgroße und große Tiere, zum Beispiel Hirsche und Wildschweine“
- Jaguar: „zum Beispiel Hirsche, Tapire und Gürteltiere“
- Eisbär: „Vor allem Robben.“

Damit gibt es keine neue Kartenquelle und keine Änderung in `animal-inquiries.json`. Auch `content/research/animals.json` (`food_de`) passt schon.

**Warum der Jaguar „Tapire und Gürteltiere“ heißt, ohne „Hirsche“:** Tiger und Jaguar fressen beide Hirsche (WWF, SDZ). Mit „Hirsche“ wäre jede der beiden Antworten beim anderen Tier halb richtig.

### 1b. `app/world-game-tier-fallen.json`: geänderte Listen (nicht genannte Stufen bleiben, wie sie sind)
```json
{"nahrung": {
 "animal-lion": {"profi":["Tapire und Gürteltiere","Vor allem kleine Antilopen","Vor allem kleine Fische","Insekten"]},
 "animal-cheetah": {"entdecker":["Gräser und andere Pflanzen","Vorwiegend Pflanzen","Bambus"], "profi":["Tapire und Gürteltiere","Vor allem Robben","Vor allem kleine Fische","Verschiedene wirbellose Meerestiere"]},
 "animal-bengal-tiger": {"entdecker":["Blätter und andere Pflanzenteile","Bambus","Nektar und Pollen"], "profi":["Zebras und Gnus","Tapire und Gürteltiere","Vor allem Robben","Vor allem kleine Antilopen"]},
 "animal-jaguar": {"entdecker":["Gräser und andere Pflanzen","Eukalyptusblätter","Nektar und Pollen"], "profi":["Zebras und Gnus","Vor allem kleine Antilopen","Vor allem Robben","Kleine wirbellose Tiere"]},
 "animal-polar-bear": {"profi":["Zebras und Gnus","Vor allem kleine Antilopen","Tapire und Gürteltiere","Vor allem kleine Fische"]},
 "animal-atlantic-puffin": {"profi":["Ameisen und Termiten","Muscheln vom Meeresboden","Vor allem kleine Säugetiere","Vor allem Robben"]},
 "animal-barn-owl": {"profi":["Hirsche und Wildschweine","Vor allem kleine Fische","Muscheln vom Meeresboden","Als erwachsenes Tier vor allem Pflanzen"]},
 "animal-african-savanna-elephant": {"entdecker":["Zebras und Gnus","Insekten","Vor allem kleine Säugetiere"]},
 "animal-giraffe": {"entdecker":["Krebse, Fische und andere kleine Meerestiere","Insekten","Zebras und Gnus"]},
 "animal-red-kangaroo": {"entdecker":["Vor allem kleine Antilopen","Insekten","Fische, Vögel und auch tote Tiere"]},
 "animal-koala": {"entdecker":["Hirsche und Wildschweine","Kleine Tiere","Fische, Vögel und auch tote Tiere"], "profi":["Bambus","Algen und Zooplankton","Ameisen und Termiten","Hirsche und Wildschweine"]},
 "animal-honey-bee": {"entdecker":["Vor allem Robben","Insekten","Fische, Vögel und auch tote Tiere","Je nach Gruppe verschiedene Beutetiere"], "profi":["Eukalyptusblätter","Bambus","Algen und Zooplankton","Früchte, Blätter und auch Insekten"]},
 "animal-dromedary": {"entdecker":["Vor allem Robben","Vor allem Insekten","Vor allem kleine Säugetiere","Je nach Gruppe verschiedene Beutetiere"]},
 "animal-okapi": {"entdecker":["Tapire und Gürteltiere","Vor allem kleine Tiere","Krebse, Fische und andere kleine Meerestiere","Je nach Gruppe verschiedene Beutetiere"], "profi":["Eukalyptusblätter","Bambus","Algen und Zooplankton","Hirsche und Wildschweine"]},
 "animal-western-lowland-gorilla": {"profi":["Algen und Zooplankton","Eukalyptusblätter","Vor allem Robben","Fisch und Meerestiere"]},
 "animal-monarch-butterfly": {"entdecker":["Ameisen und Termiten","Kleine Wassertiere","Krebse, Fische und andere kleine Meerestiere","Je nach Gruppe verschiedene Beutetiere"]}
},
"profiVorerstNicht": {"nahrung": ["animal-african-savanna-elephant","animal-axolotl","animal-bornean-orangutan","animal-common-bottlenose-dolphin","animal-common-cuttlefish","animal-common-frog","animal-common-octopus","animal-dromedary","animal-eastern-clown-anemonefish","animal-emperor-penguin","animal-european-eel","animal-garden-cross-spider","animal-garden-snail","animal-giant-panda","animal-giraffe","animal-green-sea-turtle","animal-hedgehog","animal-honey-bee","animal-koala","animal-meerkat","animal-monarch-butterfly","animal-north-american-beaver","animal-okapi","animal-orca","animal-ostrich","animal-raccoon","animal-red-fox","animal-red-kangaroo","animal-ring-tailed-lemur","animal-short-snouted-seahorse","animal-western-lowland-gorilla"]}}
```
- „Profi vorerst nicht“ ist die alte Liste plus `animal-garden-cross-spider`.
- Die Profi-Liste der Spinne bleibt nach R7 **unverändert** stehen, damit gespeicherte Runden weiterlaufen.
- „Fleisch“ steht danach in keiner Liste mehr (nachgeprüft).
- Löwe Entdecker, Eisbär Entdecker, Chamäleon Profi und alle Spinnen-Listen bleiben unverändert.

### 1c. `app/world-game-tier-aufloesung.json`
```json
{
 "animal-lion": {"futter": "Große Tiere wie Zebras schafft der Löwe, weil mehrere Löwinnen zusammen jagen. Sie schleichen sich von verschiedenen Seiten an. Manchmal stehlen Löwen anderen Jägern die Beute."},
 "animal-cheetah": {"futter": "Mit seinem Tempo erwischt der Gepard flinke, kleine Antilopen. Er schleicht sich erst nah heran. Dann rennt er los, aber nur etwa 20 Sekunden lang."},
 "animal-bengal-tiger": {"futter": "Der Tiger jagt am liebsten große Tiere. Er schleicht sich leise nah heran und sprintet dann kurz los. Mit einem Biss in den Nacken packt er die Beute."},
 "animal-jaguar": {"futter": "Der Jaguar lauert nachts auf Tiere, die am Boden leben. Er springt sie aus dem Versteck an. Sein Biss ist so kräftig, dass er sogar harte Panzer knackt."},
 "animal-polar-bear": {"futter": "Auf dem Meereis wartet der Eisbär an Löchern, wo Robben Luft holen. Seine feine Nase riecht eine Robbe sogar unter dem Schnee. Robben haben viel Fett, das gibt ihm viel Kraft."},
 "animal-common-chameleon": {"futter": "Insekten fängt das Chamäleon mit seiner klebrigen Zunge. Es wartet still, bis ein Insekt sich nicht mehr bewegt. Dann schnellt die Zunge weit heraus."},
 "animal-atlantic-puffin": {"zuhause": "Der Papageitaucher braucht beides: Land zum Brüten und Meer zum Fischen. An der Küste gräbt er Erdhöhlen, oft auf Inseln. Im Winter bleibt er draußen auf dem offenen Meer."}
}
```
- Länge in Zeichen: Löwe 176, Gepard 147, Tiger 150, Jaguar 152, Eisbär 175, Chamäleon 149, Papageitaucher 172.
- Kein Satz hat mehr als 12 Wörter, kein Text mehr als eine Zahl, und keiner nennt ein anderes Spieltier. Das hat der Test `world-game-learning-copy` in der Kopie bestätigt.
- Der erste Satz nennt immer ein Merkmal: gemeinsame Jagd, Tempo, große Beute, Lauern am Boden und Biss, Meereis, klebrige Zunge, Land und Meer.
- Beim Eisbären bleiben die Sätze 2 und 3 unverändert; nur der erste Satz, der die Antwort bloß wiederholte, ist neu.

### 1d. `app/world-game-habitats.mjs`, `compatibleLegacy.food`: anhängen
```js
  'animal-lion':['Fleisch'],
  'animal-cheetah':['Fleisch'],
  'animal-bengal-tiger':['Fleisch'],
  'animal-jaguar':['Fleisch'],
  'animal-polar-bear':['Fleisch']
```

### 1e. Tests und Liste der gespeicherten Antworten
- In `tests/fixtures/welt-spiel-antworten.json` unter `spiele.food` je die neue Antwort **anhängen**: `"animal-lion":["Fleisch","Zebras und Gnus"]`, `"animal-cheetah":["Fleisch","Vor allem kleine Antilopen"]`, `"animal-bengal-tiger":["Fleisch","Hirsche und Wildschweine"]`, `"animal-jaguar":["Fleisch","Tapire und Gürteltiere"]`, `"animal-polar-bear":["Fleisch","Vor allem Robben"]`. Das Feld `stand` pflegt Claude.
- In `tests/welt-spiel-antworten.test.mjs` die Mindestzahl ändern: `food:52` → `food:57`.
- In `tests/ratemuster.test.mjs` den Eintrag `'welt:food:profi': ['fleisch']` mit seinem Kommentarblock streichen.

---

## 2. Alt → neu je Tier

| Tier | Richtige Antwort | Entdecker | Profi | Regel |
|---|---|---|---|---|
| Löwe | Fleisch → Zebras und Gnus | bleibt | Ameisen und Termiten, Krill, Früchte/Nüsse/Krebse → Tapire und Gürteltiere, Vor allem kleine Antilopen, Insekten | R1, R3 (4 von 4 gleiche Futterart), Spieltest: Krill weg. Robben und „Hirsche und Wildschweine“ sind bewusst **nicht** dabei: Namib-Löwen fressen Robben, Gir-Löwen in Indien jagen Hirsche und Wildschweine (Smithsonian nennt die Gir-Löwen). „Insekten“ (8 Zeichen) ist nur dabei, damit die richtige Antwort nicht immer die kürzeste ist. |
| Gepard | Fleisch → Vor allem kleine Antilopen | Eukalyptusblätter → Gräser und andere Pflanzen | Insekten, Plankton, Bambus → Tapire und Gürteltiere, Vor allem Robben, Verschiedene wirbellose Meerestiere | „Zebras und Gnus“ ist nicht dabei: Geparden reißen manchmal Jungtiere großer Huftiere (Smithsonian), das wäre halb richtig. Die lange Wasserfalle verhindert, dass die richtige Antwort immer die längste ist. R3: höchstens eine reine Wasserfalle. |
| Bengaltiger | Fleisch → Hirsche und Wildschweine | Eukalyptusblätter, Vorwiegend Pflanzen → Blätter und andere Pflanzenteile, Nektar und Pollen | alles neu: Beute der vier anderen Raubtiere | Alle Fallen derselben Gruppe, falsch über den Erdteil oder die Beutegröße. Vorher war die richtige Antwort auf Entdecker immer die längste. |
| Jaguar | Fleisch → Tapire und Gürteltiere | Pflanzliches Material, Bambus → Gräser und andere Pflanzen, Nektar und Pollen | Ameisen, Krill, Bambus → Zebras und Gnus, Vor allem kleine Antilopen, Vor allem Robben; „Kleine wirbellose Tiere“ bleibt | Spieltest am Rechner. Der Tiger-Text steht hier nicht (Hirsche). „Kleine wirbellose Tiere“ bleibt, weil es sonst auf Profi immer richtig wäre (Feuersalamander). |
| Eisbär | Fleisch → Vor allem Robben | bleibt | Ameisen, Krill, Nektar → Zebras und Gnus, Vor allem kleine Antilopen, Tapire und Gürteltiere; „Vor allem kleine Fische“ bleibt | Der Tiger-Text steht hier nicht: Laut SDZ fressen Eisbären auch Karibus, also Hirsche. |
| Gartenkreuzspinne | bleibt | bleibt | bleibt, Tier kommt auf „Profi vorerst nicht“ | R7, siehe Offen 1 |
| Chamäleon | bleibt | bleibt | bleibt (mitgeprüft: drei sicher falsche Fallen derselben Futterart; „Pflanzen und Rinde“ wurde schon früher entschieden) | neue Auflösung `futter` |
| Papageitaucher | bleibt | bleibt | Pflanzen und Rinde → Vor allem Robben | Fallen derselben Futterart; Pflanzen schließt man ohne Wissen aus. Neue Auflösung `zuhause`. |
| Schleiereule | bleibt | bleibt | Vor allem Insekten → Hirsche und Wildschweine | Bei keinem anderen Raubtier ist der Tiger-Text sicher falsch. Er braucht aber eine Profi-Liste, sonst wäre er immer richtig, wenn er dasteht. Säugetierjäger: klein oder groß? „Als erwachsenes …“ bleibt hier, sonst wäre die richtige Antwort immer die längste. |
| Weg A | – | Fleisch → Zebras und Gnus (Elefant, Giraffe), Vor allem kleine Antilopen (Känguru), Hirsche und Wildschweine (Koala), Vor allem Robben (Biene, Dromedar), Tapire und Gürteltiere (Okapi); Monarchfalter: gestrichen (4 bleiben) | Gorilla → Vor allem Robben, Koala → Hirsche und Wildschweine, Okapi → Hirsche und Wildschweine, Biene: gestrichen (4 bleiben) | R1. Bei Elefant, Giraffe und Känguru ist dazu je eine Falle weggefallen, damit „Pflanzen“ (8 Zeichen) nicht in der Hälfte der Aufgaben die kürzeste ist. „Fleisch“ (7) war die einzige kürzere Tierantwort; jetzt sind es 33 %. |

---

## 3. Quellen

Alle hier genannten Seiten habe ich in diesem Lauf selbst geöffnet, außer wo „nicht geöffnet“ steht.

**Die neuen Antworten:**
- **Löwe:** Smithsonian, https://www.nationalzoo.si.edu/animals/lion: „Lions primarily eat large animals that weigh from 100 to 1,000 pounds … such as zebra and wildebeest“. Gemeinsame Jagd: „several lions may stalk prey from different angles“; „Females … are the primary hunters“. Beute stehlen: „Lions also steal kills from hyenas, leopards and other predators“. Verbreitung: „lions now live only in Africa“, dazu die Gir-Löwen.
- **Gepard:** Smithsonian, https://nationalzoo.si.edu/animals/cheetah: „Cheetahs eat small antelope including springbok, steenbok, duikers, impala and gazelles, as well as the young of larger animals including warthog …“. Weiter: „creep within 100 yards … before the final acceleration“, „Full sprints last about 20 seconds“.
- **Tiger:** WWF, https://www.wwf.de/themen-projekte/artenlexikon/bengal-tiger: „Präferenz für große Beutetiere“, „Sambar-Hirsche … aber auch Wildschweine oder Gaur“, „Lauerjäger“, „kurzen, finalen Sprint“, „Biss in den Nacken oder in die Kehle“. Verbreitung: Bangladesch, Bhutan, Indien, Nepal.
- **Jaguar:** WWF Schweiz, https://www.wwf.ch/de/tierarten/jaguar-der-im-fliegen-jagt: „grosse Tiere wie Hirsche, Tapire oder Gürteltiere bevorzugt“, „Mittel- und Südamerika“. SDZ, https://animals.sandiegozoo.org/animals/jaguar: „tapirs“, „stalk and ambush their ground-dwelling prey at night“, kräftige Kiefer erlauben „hard-shelled reptiles like turtles“, „jaguars are all American“.
  - ⚠ „knackt sogar harte Panzer“: Die Quelle nennt Panzer von Reptilien. Dass das Wort beim Kind an Gürteltiere denken lässt, ist gewollt, für Gürteltiere selbst aber nicht eigens belegt.
- **Eisbär:** SDZ, https://animals.sandiegozoo.org/animals/polar-bear: „Ringed seals are a polar bear's main prey“, „remain motionless for hours above a seal's breathing hole“, Robben unter dem Schnee riechen, „high-calorie diet that seals provide“. Auch genannt: „caribou“. Deshalb steht der Tiger-Text nicht beim Eisbären.
- **Chamäleon:** ADW, https://animaldiversity.org/accounts/Chamaeleo_chamaeleon/: „insectivores, … 88 to 100% arthropods“, „wait until their prey is stationary“, „sit-and-wait predators“, „tongues … sticky“. Keine Wirbeltiere als Beute, also sind „Vor allem kleine Säugetiere“ und „Fische, Vögel …“ sicher falsch.
- **Papageitaucher:** Audubon, https://www.audubon.org/field-guide/bird/atlantic-puffin: „breeds in burrows and among rocks of sea islands“, „Both sexes help excavate“, „Outside of breeding season … well offshore“, „far from land on the open ocean“, Futter „Fish, crustaceans“. Wegen der Krebstiere bleiben Krill und Plankton dort als Falle weg.

**Neue Paare von Tier und Falle (warum sicher falsch):**
- Tiger, Jaguar, Eisbär gegen „Zebras und Gnus“: Zebras und Gnus leben nur in Afrika; das kommt aus der Smithsonian-Seite zum Löwen.
  - ⚠ Die Verbreitung von Zebras und Gnus selbst habe ich nicht eigens geöffnet.
- Löwe, Gepard, Tiger, Eisbär gegen „Tapire und Gürteltiere“: Der Jaguar-Lebensraum ist Amerika (SDZ, WWF CH).
  - ⚠ Dass es Gürteltiere nur in Amerika gibt und der Schabrackentapir außerhalb des Tigergebiets lebt (Myanmar bis Sumatra), habe ich nicht geöffnet.
- Jaguar, Eisbär gegen „Vor allem kleine Antilopen“:
  - ⚠ Dass es in Amerika und in der Arktis keine Antilopen gibt, habe ich nicht geöffnet (z. B. Britannica „antelope“ prüfen).
  - ⚠⚠ Beim **Löwen** und beim **Tiger** ist die Falle nur über „vor allem“ und „kleine“ falsch. Löwen fressen manchmal Impalas und Gazellen; im Tigergebiet gibt es kleine Antilopen (Hirschziegenantilope). Die Quellen sagen „primarily large animals“ (Löwe) und „Präferenz für große Beutetiere“ (Tiger). Dazu ein Grenzfall nach R2 nur mit Fachwissen: Gnus sind selbst Antilopen.
- Gepard, Tiger, Jaguar, Papageitaucher gegen „Vor allem Robben“: In ihren Lebensräumen kommen keine Robben vor, oder sie sind kein Hauptfutter.
  - ⚠ Am Südrand des alten Jaguar-Gebiets gibt es Seebären; über „vor allem“ ist die Falle trotzdem falsch.
- Löwe, Gepard gegen „Vor allem kleine Fische“: kein Hinweis auf Fisch in den Quellen. Beim Eisbären bleibt es wie schon früher geprüft.
- Gepard gegen „Verschiedene wirbellose Meerestiere“: Landtier.
- Jaguar gegen „Kleine wirbellose Tiere“: SDZ „most of a jaguar's prey is larger“.
- Löwe gegen „Insekten“: keine Insekten in der Quelle.
- Schleiereule gegen „Hirsche und Wildschweine“: BTO, https://www.bto.org/learn/about-birds/birdfacts/barn-owl, „specialist predator of small mammals, in particular voles, mice, shrews and small rats“. Die RSPB-Seite auf der Karte nennt kein Futter.
- Weg A (Pflanzenfresser auf Entdecker, Gorilla, Koala und Okapi auf Profi): Als Beleg dienen die Kartenzeilen, die der `fakten-pruefer` früher geprüft hat. Diese Seiten habe ich **nicht neu geöffnet**.
  - Beim Gorilla ist „Vor allem Robben“ sicher falsch, „Fleisch“ war dort wegen „gelegentlich kleine Wirbellose“ halb richtig.

**Fachwörter für die `kinder-redaktion`:**
- „Gnus“, „Tapire“, „Gürteltiere“, „Antilopen“: auf Entdecker als Fallen bei Elefant, Giraffe, Känguru und Okapi.
- „Kleine wirbellose Tiere“: nur Profi.
- „schafft“ (umgangssprachlich für „überwältigt“), „Erdhöhlen“, „Luft holen“.

**Tipp zum Spiel** („Ist das Futter so groß wie du, wie deine Hand oder wie ein Krümel? …“): unverändert. Ich habe ihn gegen alle neuen Listen gelesen. Kein Wort daraus steht in einer Antwort, und er hilft jetzt wirklich, etwa bei „kleine Antilopen“ gegen „Zebras und Gnus“. Zu einer falschen Antwort führt er nicht.

---

## 4. Zahlen aus der Endliste (R8)

Gemessen mit `messen-mit-r7.cjs` auf der Basis und auf dem Entwurf.

| | vorher | nachher |
|---|---|---|
| Entdecker: einzige längste / einzige kürzeste | 25,2 / 15,8 % | 27,0 / 14,7 % |
| Entdecker: Form einzigartig | 31,0 % | 35,7 % (siehe Offen 4) |
| Profi: Zahl der Tiere | 18 | 17 |
| Profi: einzige längste / einzige kürzeste | 2,8 / 15,3 % | 5,9 / 13,2 % |
| Profi: ohne Fachwissen lösbar | 0,0 % | 0,0 % |
| Profi: Wasser-Abkürzung | 6,9 % | 7,4 % (nur die Zahl der Tiere hat sich geändert) |
| Immer längste oder kürzeste | Entdecker: Panda, Blauwal, Meeresschildkröte, Sepia; Profi: Blauwal | gleich, keine neuen |

- **80-%-Grenze:**
  - Profi: Kein Text ist zu 60 % oder mehr richtig, wenn er dasteht (vorher „Fleisch“ 100 %). Der Ratemuster-Test findet auf Profi kein Wort mehr, auch nicht ab 3 % Anteil und 60 % Quote.
  - Entdecker: Die neuen Texte liegen bei 60 bis 66,7 % (Tapire 66,7 %; Antilopen sowie Hirsche/Wildschweine je 60 %; Zebras/Gnus und Robben darunter). Der höchste Wert ist der alte „Fisch und Meerestiere“ mit 75 %.
  - Im Wort-Test liegt „wirbellose“ unverändert bei n = 28 von 600, also 4,7 % (unter der Grenze von 5 %).
- **R6, Nutzung je Fallentext in gespielten Profi-Listen:** höchstens 8× („Vor allem kleine Säugetiere“, vorher 9). Die neuen Texte: Tapire 4, Antilopen 4, Robben 4, Zebras 3, Hirsche 1.
- **Je Tier, Profi (einzige längste / einzige kürzeste):**
  - Löwe 0 / 25 %, Gepard 25 / 0 %, Tiger 25 / 0 %, Jaguar 0 / 0 %, Eisbär 0 / 25 %
  - Papageitaucher 0 / 0 %, Schleiereule 25 / 0 %
  - Alle mit 4 von 4 Fallen derselben Futterart, die Schleiereule mit 3 von 4.
- **Entdecker je Tier:** Bei allen geänderten Tieren höchstens 33 %. Ausnahme ist der Eisbär mit „Form einzigartig 100 %“, unverändert seit vorher.
- **Unit-Tests:** `node --import ./scripts/test-runtime.mjs --test "tests/*.test.mjs"` lief ganz durch: 581 Tests, alle grün (Basis ebenfalls 581 grün). Davor lief `scripts/export-content.mjs` in der Kopie. Dazu gehören auch `ratemuster` ohne die Ausnahme, `tier-fallen-muster`, `world-game-runde`, `world-game-learning-copy`, `welt-spiel-antworten`, `gespeicherte-antworten` und `animal-learning`.
- **Nicht gelaufen:** Browser-Suiten und die Prüfkette (`pnpm run check`).

---

## 5. Offen

1. **Gartenkreuzspinne auf R7 statt neuer Liste (Abweichung vom Auftrag).**
   - Die richtige Antwort „Insekten“ hat 8 Zeichen. Kürzer oder gleich lang sind nur „Krill“, „Bambus“ und „Pflanzen“; die ersten beiden soll der Auftrag ja gerade loswerden.
   - ⚠ „Pflanzen“ wäre halb richtig: Junge Radnetzspinnen fressen Pollen. Das weiß ich aus dem Gedächtnis (Eggs und Sanders 2013), die Studie habe ich nicht geöffnet.
   - Ohne eine kurze Falle ist „Insekten“ in **jeder** Profi-Aufgabe die kürzeste Antwort (gemessen: 100 %).
   - Fallen derselben Gruppe, die nicht halb stimmen, gibt es nur aus dem Wasser oder mit Wirbeltieren; R2 verbietet die Insekten-Teilmengen.
   - Ersatz, falls Claude die Spinne auf Profi lassen will: `["Fische, Vögel und auch tote Tiere","Vor allem kleine Fische","Kleine Wassertiere","Früchte, Nüsse und Krebse"]`. Sie hält R3 ein (3 von 4 gleiche Futterart, eine reine Wasserfalle) und sieht nach Spinnen-Mythen aus (Vogelspinne, Fischerspinne, Wasserspinne). Dann bleibt aber „immer kürzeste“ stehen, und „Früchte, Nüsse und Krebse“ steht auch in ihrer Entdecker-Liste.
   - Profi hat dann 17 Tiere. Der Test „die vorige Runde kommt nicht gleich wieder“ braucht mindestens 16; Paket 2 sollte Tiere zurückbringen.
2. **Gespeicherte Runden (für den `code-pruefer`):**
   - Alte Reihenfolgen der fünf Raubtiere enthalten „Fleisch“, aber nicht die neue richtige Antwort. `validWorldGameOrder` erklärt sie deshalb für ungültig und setzt den festen Satz ein.
   - Ein gespeichertes `roundAnswer` „Fleisch“ zählt über den Alias als richtig, steht aber nicht mehr unter den Antworten. Das ist derselbe Weg wie bei Weg C (Fuchs, Waschbär); bitte prüfen, was das Kind dann sieht.
   - Ebenso werden gespeicherte Reihenfolgen ungültig, in denen jetzt gestrichene Fallen stehen:
     - „Fleisch“ in allen 12 Listen
     - Elefant: „Vor allem kleine Fische“
     - Giraffe und Känguru: „Vor allem kleine Säugetiere“
     - die Fallen, die ich in den Listen der Raubtiere, des Papageitauchers und der Schleiereule ersetzt habe
3. **Grenzfälle für die Prüfer:**
   - ⚠⚠ „Vor allem kleine Antilopen“ bei Löwe und Tiger (siehe Quellen).
   - Gnus sind Antilopen (Fachwissen, R2).
   - Beim Jaguar könnten Kinder „Gürteltier mit Panzer“ für „wirbellos“ halten, wenn „Kleine wirbellose Tiere“ als Falle dasteht. Das soll die `kinder-redaktion` beurteilen.
4. **Entdecker, Form einzigartig 31 → 35,7 %:** Gepard und Eisbär haben eine „Vor allem …“-Antwort. Eine Pflanzenfalle in derselben Form, die beim Eisbären sicher falsch ist, gibt es nicht; er frisst Gras und Seetang (SDZ). Beim Gepard habe ich „Vorwiegend Pflanzen“ wieder aufgenommen (33 %). Der Rest gehört zu Paket 2.
5. **Für Paket 2:**
   - Elefant, Giraffe und Känguru haben jetzt Entdecker-Listen mit nur 3 Einträgen, wegen der Länge von „Pflanzen“. Mit genaueren Antworten (z. B. Giraffe „Akazienblätter“) neu bauen.
   - „Als erwachsenes Tier vor allem Pflanzen“ steht weiter auf Profi bei der Schleiereule; ich habe sie wegen der Länge gelassen.
   - „Pflanzen und Rinde“ steht weiter beim Chamäleon auf Profi.
   - Dromedar: „Je nach Gruppe …“ ist für Kleine zu abstrakt.
   - Bambus und Eukalyptus bei den Raubtieren auf Entdecker sind weniger geworden, aber nicht weg.
6. **Spuren im Tierdetektiv:** „Tierdetektiv – neue Spuren“ zeigt auf Profi „Futter: <diet>“, künftig z. B. „Futter: Zebras und Gnus.“ Das liest sich gut, die Tests sind grün; Code ändert sich dort nicht.

## Ideen

1. **Unit-Test „gleicher Erdteil“ für Futter-Fallen bei Tierfressern.**
   - Anlass: Meine Ausschlüsse folgen fast alle der Verbreitung. Zwischen Löwe und Gepard (beide Afrika) wäre „Zebras und Gnus“ halb richtig; Gir-Löwen und Namib-Löwen fressen Hirsche, Wildschweine und Robben.
   - Vorschlag: Steht auf Profi eine Falle, deren Besitzer dasselbe `animal.continent` hat wie das gefragte Tier, verlangt der Test einen Eintrag in einer geprüften Ausnahmeliste.
   - Nutzen: Das fängt halb richtige Fallen schon beim Einbau, auch im kommenden Lebensraum-Paket.
2. **Experten-Übertragung ist jetzt ohne neue Texte möglich.**
   - Die fünf Raubtier-Antworten und ihre Erdteile ergeben die Aufgabe aus dem BACKLOG („Wo jagt dieses Tier, und welche Beute gibt es dort?“) direkt aus vorhandenen, geprüften Daten.
   - Dazu könnte die Profi-Denkfrage bei Raubtieren „Lebt diese Beute dort, wo das Tier jagt?“ heißen. Die heutige Frage „Wie kommt dieses Tier an sein Futter?“ passt schlecht zu Fallen, die über den Erdteil falsch sind.

## Für meine Anleitung

1. Die Messung je Tier fehlt bei den Messskripten. `messen-mit-r7.cjs` meldet nur „immer längste/kürzeste“, nicht Fälle mit 50 %. Erst mein `je-tier.cjs` zeigte die neuen 50- und 100-%-Fälle (Pflanzen, Biene, Spinne, Schleiereule). Vorschlag: das Skript in `docs/entwurf/2026-11-30-tier-fallen-skripte/stufen-messung/` aufnehmen und in der Anleitung „je Tier höchstens 33 % auf Entdecker und 25 % auf Profi“ als Ziel nennen.
2. Ein Satz zu kurzen Antworten: „Hat die richtige Antwort höchstens 8 Zeichen (Insekten, Pflanzen), gibt es nur Krill, Bambus und Pflanzen als kürzere Fallen. Vor dem Schreiben prüfen, ob R7 der ehrliche Weg ist.“ Außerdem: Jede Falle, die man streicht, kann bei einem anderen Tier die einzige Profi-Liste eines Textes sein. Hier wäre „Kleine wirbellose Tiere“ ohne den Jaguar auf Profi zu 100 % richtig gewesen. Nach jedem Streichen die Text-Quote neu rechnen.
