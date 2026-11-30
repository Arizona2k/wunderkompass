# Tierdetektiv: Fallen-Überarbeitung – Prüfung und Entscheidungen

Gehört zum eingefrorenen [Entwurf](2026-11-30-tier-fallen-ueberarbeitung-entwurf.md) (`karten-autor`). Die drei Prüfer lesen ihn unabhängig voneinander; ihre Berichte stehen hier unverändert. Claude entscheidet danach je Fund in der Tabelle unten.

## Fakten

> Helferbericht (fakten-pruefer, Opus), von Claude unverändert gesichert. Befund, noch nicht umgesetzt.

#### Faktenprüfung: Entwurf Tier-Fallen (`/tmp/claude-0/-home-user-wunderkompass/85bd3235-f2d4-50d2-a34e-927efd2405a1/scratchpad/wt-tier/docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-entwurf.md`)

Kurzurteil: Fast alle neuen Fallen sind sicher falsch. Es gibt aber zwei Muster mit einer Hälfte, die stimmt (F1, F2), eine Falle beim Grasfrosch, die teilweise passt (F3), und zwei kleinere Textfunde (F4, F5). Ich habe keine Datei geändert.

##### Funde

**F1: Savannenelefant (E und P), Riesenkänguru (P), Koala (E und P), neue Falle „Verschiedene tierische und pflanzliche Nahrung“**
- **Was falsch ist:** Als ganze Aussage ist die Falle falsch. Die Hälfte „pflanzliche“ stimmt aber für alle drei Tiere. Das ist dasselbe Muster, mit dem der Entwurf beim Panda „Früchte, Blätter und auch Insekten“ als T (passt teilweise) streicht. Hier ist es umgekehrt: Die richtige Antwort „Pflanzen“ bzw. „Eukalyptusblätter“ steckt halb in der Falle. Bisher stand der Text in keiner einzigen Fallenliste (nachgezählt in `app/world-game-tier-fallen.json`).
- **Was frühere Prüfungen dazu sagen:** In `docs/entwurf/2026-11-25-tier-aufloesung-nachpruefung-entscheidungen.md`, Z. 32, steht: Bei so weiten Antworten „hilft Streichen nicht, die Antwort selbst muss genauer werden“ (BACKLOG 25).
- **Beleg:** WWF Deutschland, https://www.wwf.de/themen-projekte/artenlexikon/afrikanischer-savannenelefant: „Elefanten sind generalistische Pflanzenfresser.“ Taronga, https://www.taronga.org.au/wildlife-and-conservation/animals/detail/red-kangaroo: „Native grasses and small green vegetation.“
- **Vorschlag:** Streichen. Diese Falle stimmt bei jedem Tier zur Hälfte, denn jedes frisst Tiere oder Pflanzen. Das Längenmuster bei Fuchs und Waschbär löst darum nur Weg C (genauere richtige Antwort), nicht diese Falle.

**F2: Kaiserpinguin (P) und Eisbär (E), neue Falle „Vor allem Pflanzen, auch kleine Tiere“**
- **Was falsch ist:** Durch „vor allem Pflanzen“ ist die Aussage als Ganzes falsch. Aber beim Pinguin stimmt „auch kleine Tiere“ (Krill, Fische). Beim Eisbär nennt die Kartenquelle sogar Pflanzen als gelegentliches Futter.
- **Beleg:**
  - AAD, https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/: „They also eat other fish, Antarctic krill and some species of squid.“
  - SDZ, https://animals.sandiegozoo.org/animals/polar-bear: „While they will eat walrus, caribou, beached whales, grass, and seaweed … they dine primarily on seals.“
- **Vorschlag:** Beim Kaiserpinguin durch „Gräser und andere Pflanzen“ ersetzen. Beim Eisbär genügen die vorhandenen Pflanzenfallen („Bambus“, „Eukalyptusblätter“, „Pflanzen und Rinde“), die neue Falle entfällt.

**F3: Grasfrosch, Lebensraum P, neue Falle „Arktische Küsten und Meere“**
- **Was falsch ist:** Rana temporaria lebt bis nördlich des Polarkreises, auch an Küsten und auf Inseln in Nordnorwegen. Für ein kundiges Kind passt die Falle also teilweise.
- **Beleg:** Nilssen, Strann & Frivoll 1994, „Distribution of the common frog Rana temporaria L. in subarctic Norway“, Fauna Norvegica, https://ntnu.no/ojs/index.php/fauna_norvegica/article/view/6030. Ich habe nur die Zusammenfassung gelesen: Der Frosch kommt auf den meisten größeren Inseln Nordnorwegens vor.
- **Vorschlag:** „Küstennaher Meeresboden“. Das ist sicher falsch, denn der Frosch lebt nicht im Meer, und die Falle steht nicht schon auf Entdecker.
- **Auch kein Ersatz:** „Gebirge“ (der Grasfrosch lebt auch hoch in den Alpen), „Arktis“ (Polarkreis) und „Küsten und offenes Meer“, die Ersatzidee des Entwurfs (wieder „Küsten“).
- **Geprüft:** „Savannen und trockene offene Landschaften“ ist sachlich sicher falsch: Der Grasfrosch ist ein europäischer Frosch und braucht Feuchtigkeit. Ob ein Kind wegen „Gras“ trotzdem daran denkt, beurteilen kinder-redaktion und stufen-pruefer.

**F4: Erdmännchen, neue Auflösung `zuhause`: „… in Höhlen anderer Tiere.“**
- **Was falsch ist:** Ohne „meist“ ist das zu absolut. Erdmännchen graben auch selbst. Der alte Text hatte noch „Oft“.
- **Beleg:** SDZ, https://animals.sandiegozoo.org/animals/meerkat: „Although they are excellent diggers, meerkats usually live in burrows dug by other wildlife“.
- **Vorschlag:** „Erdmännchen wohnen im trockenen, offenen Land, meist in Höhlen anderer Tiere. Dunkle Flecken um die Augen helfen dort gegen grelles Sonnenlicht.“

**F5: Kaiserpinguin, neue Auflösung `zuhause`: „Antarktis bedeutet „gegenüber der Arktis““**
- **Urteil:** stimmt mit Einschränkung. Wörtlich heißt das griechische Wort „dem Norden gegenüber“. Das Hauptwort „Arktis“ entstand erst im 19. Jahrhundert. Für Kinder ist die Fassung vertretbar.
- **Zur Quelle:** Etymonline konnte ich nicht prüfen (Cloudflare-Sperre, auch per curl).
- **Beleg:** DWDS (Pfeifer, Etymologisches Wörterbuch), https://www.dwds.de/wb/Antarktis: „griech. antarktikós … ‘dem Norden gegenüber, südlich’“, aus „árktos ‘Bär(in)’“. Merriam-Webster, https://www.merriam-webster.com/dictionary/antarctic: „from anti- + arktikos arctic“.
- **Vorschlag:**
  - DWDS statt Etymonline nehmen. Die Seite ist deutsch, fachlich und frei lesbar.
  - Die neue Quelle muss auf die Karte (`sources`) und in `app/animal-inquiries.json` (`sourceUrls`). Dort fehlt sie heute.
  - Für den Text gibt es zwei Wege: so lassen, oder „Antarktis heißt „dem Norden gegenüber“, denn die Arktis liegt ganz im Norden.“
  - Die Ersatzfassung ohne neue Quelle stimmt: AAD: „Emperor penguins are the only animals that breed during the Antarctic winter.“

**Hinweis Quellenregel, Grasfrosch:** Der Entwurf nennt den Woodland Trust als Quelle. Er steht aber nicht auf der Karte, dort steht nur der Wildlife Trust. Frühere Berichte nannten ihn fälschlich „Kartenquelle“. Der neue Text braucht ihn nicht, denn der Wildlife Trust trägt alles (siehe unten). Darum nur den Wildlife Trust angeben, sonst müsste der Woodland Trust auf die Karte und in `animal-inquiries.json`.

**Kleinigkeit Zählung:** Unter „Folgen“ steht „13 Listen“ für „Flüsse & Seen“. Der Entwurf zählt dort aber 15 auf, und die Datei hat 15.

##### Geprüft und in Ordnung
- **Alle übrigen neuen Nahrungsfallen** sind sicher falsch. Das gilt für Löwe, Gepard, Tiger, Giraffe, Panda, Gorilla, Orang-Utan, Blauwal, Tümmler, Orca, Krake, Meeresschildkröte, Känguru (ohne F1), Jaguar, Spinne, Dromedar, Seeadler, Kurzschnabeligel, Okapi, Erdmännchen, Katta, Biber, Walross, Rotfuchs, Igel, Schleiereule, Eisvogel, Strauß, Monarchfalter, Weinbergschnecke, Sepia und Seepferdchen. Geprüft habe ich gegen die Futterfakten der Karten und diese Quellen:
  - SDZ: Elefant, Giraffe, Okapi, Strauß, Erdmännchen, Eisbär
  - Smithsonian: Panda, Biber („Beavers are herbivores“; „Fisch“ und „Kleine Wassertiere“ sind darum gute Fallen gegen einen verbreiteten Irrtum)
  - ADW: Waschbär, Fuchs, Dromedar
  - NHM: Schnecken
  - Taronga: Känguru
  - Seeadler, Walross, Orca, Tümmler, Schleiereule, Eisvogel, Sepia und Seepferdchen nur gegen die Futterfakten der Karte; dazu unten „Nicht geprüft“.
- **Strauß, „Fische, Vögel und auch tote Tiere“:** in Ordnung. SDZ nennt „insects, snakes, lizards, or rodents“, aber weder Fische, Vögel noch Aas.
- **Alle Streichungen** sind sachlich unbedenklich. Streichen kann keinen Faktenfehler erzeugen.
- **Panda:** Die Streichung von „Früchte, Blätter und auch Insekten“ ist richtig (Kartenfakt „fast nur Bambus“).
- **Abschnitt 3, Grasfrosch `zuhause`:** stimmt. Wildlife Trusts, https://www.wildlifetrusts.org/wildlife-explorer/amphibians/common-frog: „rafts of spawn in ponds“, „feeding in woodland, gardens, hedgerows and tussocky grassland“, „In winter, they hibernate in pond mud or under log piles.“ Die Ersatzfassung stimmt auch.
- **Abschnitt 4, Elefant `futter`:** stimmt.
  - SDZ: „average of 16 hours per day eating“, „75 to 150 kilograms each day“.
  - Das „weil“ trägt WWF Deutschland: „relativ schnelle und unvollständige Verdauung … nur etwa 40 bis 50 Prozent der Nahrung“.
  - Zur Einordnung: WWF nennt „mehr als 17 Stunden“. „Etwa 16“ ist also eher vorsichtig.
- **Abschnitt 5, Denkfrage:** Sie enthält keine Sachaussage, fachlich gibt es keine Einwände.
- **Abschnitt 6:**
  - Axolotl „Seen und Kanäle“: richtig und genauer. SDZ: „inhabit still-water lakes … Xochimilco and Lake Chalco“, „Lake Xochimilco's canals“; die Seite nennt keine Flüsse.
  - „Seen und Kanäle“ ist als Falle in allen 15 Listen sicher falsch. Eisvogel, Schnabeltier, Aal und Biber sind nicht darunter, dort würde es teilweise passen.
  - Biene „Wiesen und Gärten“ ist in Ordnung.
- **Offen 4, Okapi und Biber „Nektar und Pollen“:** sicher falsch. SDZ Okapi: „leaves, twigs, fruits, and fungi“, „clay“. Smithsonian Biber: „leaves, woody stems and aquatic plants“. R2 sagt „die das Tier fressen könnte“, die Falle darf also bleiben.
- **Offen, Giraffe kaut Knochen:** belegt. National Geographic 2017, https://www.nationalgeographic.com/animals/article/giraffes-eat-skeletons-bones-spd: Giraffen kauen und lutschen Knochen, schlucken selten viel davon und lassen sie wieder fallen. Bredin et al. 2008, https://repository.up.ac.za/handle/2263/9767: Im Pansen wird Knochen kaum verdaut. Das ist Mineralsuche, kein Beutefang. Keine der neuen tierischen Fallen wird dadurch wahr. „Fleisch“ (E, schon vorhanden) bleibt vertretbar.
- **Offen, Dromedar frisst Fisch:** Die Kartenquelle ADW sagt nichts davon („herbivore“). Die Vorsicht im Entwurf schadet nicht, ist aber nicht belegt.
- **Waschbär, „Algen und Zooplankton“:** sicher falsch. ADW nennt Früchte, Nüsse, Mais, Krebse, Insekten, Frösche, Fische und Eier, aber weder Algen noch Plankton.
- **Weinbergschnecke:** „Vor allem Insekten“, „Krill“ und „Fisch und Meerestiere“ sind sicher falsch. Laut NHM fressen die meisten Schnecken totes oder verrottendes Pflanzenmaterial, einige Arten fressen andere Schnecken. Für die Gefleckte Weinbergschnecke sind weder Aas noch Insekten belegt.

##### Nicht geprüft
- **Seeadler, Walross, Orca, Tümmler, Schleiereule, Eisvogel, Sepia, Seepferdchen, Kurzschnabeligel, Löwe, Gepard, Tiger:** Die Quellenseiten habe ich nicht neu geöffnet. Bewertet habe ich nach den Futterfakten der Karten und meinem Fachwissen. Die neuen Fallen sind dort offensichtlich fremd (Pflanzen, Krill, Meerestiere bei Landtieren).
- **Weg C:** „Früchte, Nüsse und Krebse“ (Waschbär) deckt ADW. Bei „Mäuse, Würmer und Beeren“ (Fuchs) fand ich im ADW-Auszug Nagetiere, Insekten und Früchte, aber keine Würmer. Das ist nicht abschließend geprüft. Als Falle beim Elefanten wäre „Beeren“ ein T, denn er frisst Früchte.
- **Nicht mein Fach:** die 80-%- und Längenzählungen (Skripte nicht ausgeführt) sowie „Ganz schön knifflig“ im Code.
- **IUCN und AmphibiaWeb** zum Verbreitungsgebiet des Grasfroschs waren nicht erreichbar (AmphibiaWeb: 503).

##### Ideen
- **Regel D:** Die neue Regel D (fast gleiche Antworten) verletzt der Entwurf selbst. Bitte an den stufen-pruefer geben:
  - Elefant P: „Kleine Tiere“ neben „Kleine Beutetiere“.
  - Giraffe P und Känguru P: „Insekten“ neben „Ameisen und Termiten“.
  - Löwe E: „Pflanzen“ neben „Blätter und andere Pflanzenteile“.
  - Jaguar E: „Pflanzliches Material“ neben „Pflanzen“.
- **Fachwörter markieren:** „Kanäle“ (Kinder kennen es auch als Fernsehkanal), „Haltestrukturen“, „Zooplankton“, „wirbellos“.
- **„Raupen: Seidenpflanzen; Falter: Nektar“** als Falle beim Waschbär (neu) und beim Fuchs (alt): Ein Kind kann „Raupen“ als Futter lesen. Fuchs und Waschbär fressen Insekten (ADW), dann wirkt die Falle teilweise passend. Ich empfehle, sie bei Allesfressern nicht zu nehmen.

##### Für meine Anleitung
- **Zusammengesetzte Fallen** („tierisch und pflanzlich“, „vor allem X, auch Y“) immer in beide Richtungen prüfen: Steckt die richtige Antwort halb in der Falle? Das „vor allem“ macht eine Aussage falsch, aber nicht frei von einem Teil, der passt.
- **Ob eine Quelle auf der Karte steht**, immer in `app/world-catalog.json` (`sources`) und `app/animal-inquiries.json` (`sourceUrls`) nachsehen. Was frühere Berichte „Kartenquelle“ nennen, stimmt nicht immer (Woodland Trust).
- **Etymonline** ist hinter Cloudflare und lässt sich weder mit WebFetch noch mit curl prüfen. Für Wortherkunft DWDS (Pfeifer) nehmen.

## Kinder

> Helferbericht (kinder-redaktion, opus), von Claude unverändert gesichert. Befund, noch nicht umgesetzt.

#### Kinder-Redaktion: Tier-Fallen-Entwurf

Geprüft habe ich `/tmp/claude-0/-home-user-wunderkompass/85bd3235-f2d4-50d2-a34e-927efd2405a1/scratchpad/wt-tier/docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-entwurf.md`. Zum Vergleich habe ich gelesen: `app/world-game-tier-aufloesung.json`, `app/world-game-tier-fallen.json`, `app/world-game-support.mjs` (Zeile 225), `app/kern/stufe.ts` (Zeile 63–71) und die Karten von Grasfrosch und Erdmännchen in `app/world-catalog.json`. Ich habe nichts geändert.

##### Gesamteindruck: geht so, nah an gut

Die vier neuen Auflösungen passen jetzt zur Antwort. Das war der Kern des Spieltests, und die Idee beim Kaiserpinguin (Arktis gegen Antarktis) ist stark. Zwei Auflösungen haben beim Kürzen aber ihr bestes Kinderbild verloren: „länger, als du wach bist“ und „wie eine Sonnenbrille“. Bei den Fallen-Listen widerspricht der Entwurf an einigen Stellen seinen eigenen Regeln R2 und D. Außerdem gibt es Und-Fallen, deren eine Hälfte zum Tier passt.

##### Befunde

**1. Abschnitt 6, neue Auflösungen**

- **Elefant `futter`.** Problem: Der Vergleich „länger, als du wach bist“ fällt weg, dabei ist er genau der kindgerechte Zahlenvergleich (Prüfliste 9). Das „weil“ ist zudem nur gefolgert (⚠ im Entwurf). Eine Zwei-Satz-Grenze verlangt die Datei nicht: `bedeutung` erlaubt 180 Zeichen, und viele Auflösungen haben drei Sätze.
  Vorschlag (etwa 157 Zeichen, eine Zahl, „Pflanzen“ als Bezug zur Antwort, kein gefolgertes „weil“):
  > „Der Afrikanische Savannenelefant rupft mit dem Rüssel Gras und reißt Zweige ab. Pflanzen frisst er etwa 16 Stunden am Tag. Das ist länger, als du wach bist.“
- **Erdmännchen `zuhause`.**
  - „in Höhlen anderer Tiere“ ist mehrdeutig. Ein Kind fragt sich: Wohnen die anderen Tiere noch drin? Hat es sie geklaut? Ohne „oft“ klingt es außerdem so, als gäbe es nie eigene Höhlen.
  - „helfen dort gegen grelles Sonnenlicht“ ist blasser als das alte Bild.
  Vorschlag (etwa 156 Zeichen):
  > „Erdmännchen leben im trockenen, offenen Land. Sie wohnen in Höhlen, die oft andere Tiere gegraben haben. Dunkle Augenflecken wirken dort wie eine Sonnenbrille.“
  Mit zwei Sätzen: „Erdmännchen leben im trockenen, offenen Land, oft in Höhlen anderer Tiere. Ihre dunklen Augenflecken wirken dort wie eine Sonnenbrille.“
- **Kaiserpinguin `zuhause`.** Gut, denn auf Profi steht „Arktis“ als Falle (`world-game-tier-fallen.json`, lebensraum, Kaiserpinguin profi). Die Auflösung erklärt also genau die Verwechslung. Zwei Kleinigkeiten:
  - „bedeutet“ ist für Kinder steifer als „heißt“.
  - Das „und“ verbindet zwei Aussagen ohne Zusammenhang; ein „denn“ macht den Grund sichtbar.
  Vorschlag (etwa 137 Zeichen, 13 Wörter im zweiten Satz):
  > „Der Kaiserpinguin lebt ganz im Süden der Erde, in der Antarktis. Das Wort heißt „gegenüber der Arktis“, denn die Arktis liegt ganz im Norden.“
  Den Ersatz ohne Etymonline („brütet mitten im Winter“) finde ich schwächer, weil er die Verwechslung nicht auflöst.
- **Grasfrosch `zuhause`.** Die Hauptfassung nehmen, mit 13 Wörtern liegt sie genau an der Grenze. Teich, Wald und Garten führen das Kind sichtbar zur Antwort „Gewässer, Wälder und Gärten“. Satz 1 doppelt sich zwar etwas mit der Karte (Intro „im Garten oder im Wald“, Absatz „laichen in Gewässern“), im Spiel ist das aber der gewollte Bezug. Der Wintersatz bringt das Neue. „Eier“ statt „Laich“ ist für Kleine verständlicher; das ist in Ordnung. Den Ersatz „braucht Wasser und Land“ würde ich nicht nehmen, weil er Wald und Garten nicht erklärt.
- **Axolotl `zuhause` (Folge von Punkt 4).** Wird die Antwort zu „Seen und Kanäle“, wiederholt die jetzige Auflösung („lebt in stillen Seen und Kanälen“) die Antwort nur. Sie erklärt das Wort „Kanal“ nicht, und das kennen Kinder anders (siehe Punkt 6).
  Vorschlag (etwa 150 Zeichen):
  > „Der Axolotl lebt in stillen Seen und in Kanälen, also gegrabenen Wasserwegen. Dort versteckt er sich zwischen Wasserpflanzen und im Schlamm am Grund.“
  ⚠ Für die Erklärung von „Kanal“ braucht es eine Quelle (z. B. Duden: „künstlich angelegter Wasserlauf“); das prüft der fakten-pruefer.

**2. Abschnitt 5, Denkfrage**

- Sie gilt nur für Profi und Experte. Für 5- bis 7-Jährige bleibt „Pflanzen, andere Tiere oder beides?“, und das passt.
- „Wo sucht dieses Tier sein Futter, und womit frisst es?“ ist kurz (9 Wörter), konkret und verrät nichts. Sie ist besser als die Frage nach der Größe. „Womit“ hilft bei Rüssel, Schnabel und Nagezähnen; bei Krill und Barten oder beim Seepferdchen wissen Kinder es meist nicht, dann trägt das „Wo“.
- Im Zusammenhang gelesen („… Gesucht ist aber: Großer Panda. Wo sucht dieses Tier …“) bezieht sich „dieses Tier“ klar auf das gesuchte Tier.
- Empfehlung: die Fassung des Entwurfs. Die BACKLOG-Fassung „Wo lebt dieses Tier, und womit frisst es?“ ist gleichwertig und etwas leichter, weil Kinder den Lebensraum aus dem anderen Spiel kennen. Beide sind in Ordnung.

**3. Abschnitt 3, Grasfrosch-Liste**

- Die Längen sind gut verteilt: 5, 26, 41, 29 und 26 Zeichen, die richtige Antwort hat 27. Die längste ist jetzt eine Falle.
- Was noch auffällt:
  - Nur die richtige Antwort ist eine Dreierliste mit Komma. Freie Dreier mit Komma, die nicht teilweise passen, gibt es im Vorrat kaum; hinnehmen.
  - Vier von fünf Fallen sind „weit weg“ (Wüste, Savanne, Korallenriff, Arktis). Das bewertet der stufen-pruefer.
  - **„Küsten mit Haltestrukturen“** versteht kein Kind, auch auf Entdecker steht es beim Grasfrosch. Ein Kind, das ein Wort nicht versteht, tippt es eher zufällig an oder schließt es blind aus. Vorschlag: beim Grasfrosch gegen „Felsiger Meeresboden“ tauschen. Auf Profi steht er dann zweimal in der Liste? Nein, nur auf Entdecker, auf Profi ist er frei. Größer: siehe Ideen.
- „Savannen und trockene offene Landschaften“ würde ich behalten. Das Wort „trocken“ ist eine faire Denkfalle für 8- bis 12-Jährige. Der Ersatz „Küsten und offenes Meer“ brächte das dritte „Küsten“ in dieselbe Liste.

**4. „&“ gegen „und“ und „Ganz schön knifflig“**

- **„und“ ist klar besser.**
  - 5- bis 7-Jährige kennen das Zeichen „&“ nicht.
  - Vorlesehilfen lesen es unterschiedlich oder lassen es aus.
  - Alle anderen Antworten schreiben „und“, darum fällt „&“ als Form auf.
- **Biene „Wiesen und Gärten“:** einverstanden.
- **Axolotl:** „Seen und Kanäle“ nur zusammen mit der Erklärung von „Kanal“ in der Auflösung (siehe oben). „Flüsse und Seen“ wäre wortgleich mit der Antwort des Schnabeltiers und sachlich schwächer.
- **Knifflig-Satz:** Der Text ist warm und beschämt nicht. Lassen. Das Problem ist der Zeitpunkt: Unter „Richtig!“ widerspricht er dem Erfolg, den das Kind gerade hatte. Empfehlung (a) aus dem Entwurf unterstütze ich aus Kindersicht: „leichter“ nur unter „Noch nicht ganz“, und bei richtiger zweiter Antwort verschwindet der Vorschlag.

**5. Umformuliert (alt → neu)**

- Biene: gut. Axolotl: siehe Punkt 4.
- **Weg C:** „Mäuse, Würmer und Beeren“ und „Früchte, Nüsse und Krebse“ sind viel kindgerechter als „Verschiedene tierische und pflanzliche Nahrung“: anschaulich und vorstellbar.
  - Sie sind genauso richtig, solange klar ist, dass es Beispiele sind. Kinder lesen Listen leicht als vollständig; die Auflösung kann „zum Beispiel“ nachreichen.
  - „Krebse“ kennen manche Kinder als Krankheit, die meisten als Meerestier. Beim Waschbären sind Flusskrebse gemeint. ⚠ Der fakten-pruefer soll prüfen, ob „Früchte, Nüsse und Frösche“ ginge. „Insekten“ geht nicht, weil die Falle „Insekten“ dann ganz in der richtigen Antwort steckt.
  - Auf halbe Überschneidungen achten: „Mäuse, Würmer und Beeren“ nie in die Liste der Schleiereule (sie frisst Mäuse) oder des Igels (Würmer), „Früchte, Nüsse und Krebse“ nie zu Hummer oder Krake.
- **Aus Kindersicht spricht für Weg C noch etwas, das im Entwurf fehlt:** Die Falle „Verschiedene tierische und pflanzliche Nahrung“ passt bei jedem Nicht-Allesfresser zur Hälfte. Siehe nächster Befund.

**Zusatz: Und-Fallen, deren eine Hälfte passt** (Regel „keine falsche Antwort halb in der richtigen“ und Regel T)

Kinder lesen „X und Y“ oft als „X oder Y“ und haken ab, sobald eine Hälfte stimmt. Beim Panda wurde „Früchte, Blätter und auch Insekten“ genau darum gestrichen. Dasselbe Muster steht neu hier:

- „Verschiedene tierische und pflanzliche Nahrung“ bei Elefant (Entdecker und Profi), Känguru (Profi) und Koala (Entdecker und Profi): Die Hälfte „pflanzliche Nahrung“ stimmt.
  - Auf Entdecker ist das noch vertretbar, weil die Denkfrage „beides“ ausdrücklich als eigene Gruppe nennt. Auf Profi fehlt diese Stütze.
  - Dazu ist „tierische Nahrung“ für 5- bis 7-Jährige abstrakt, und „tierisch“ kennen ältere Kinder als „sehr“.
  - Vorschlag: Weg C. Ohne Weg C die Falle nur auf Entdecker einsetzen.
- „Vor allem Pflanzen, auch kleine Tiere“ beim Kaiserpinguin (Profi): Er frisst kleine Tiere wie Krill und Fischchen. Vorschlag: gegen „Gräser und andere Pflanzen“ tauschen.
- „Algen und Zooplankton“ bei Elefant (Profi), Orang-Utan (Profi) und Okapi (Profi): Für Kinder sind Algen Pflanzen. Das widerspricht R2, die Algen ausdrücklich nennt und bei Giraffe, Känguru, Dromedar, Biber, Strauß und Gorilla danach gestrichen hat. Vorschlag: dort auch streichen; Ersatz beim Elefanten „Fleisch“, beim Orang-Utan „Fische, Vögel und auch tote Tiere“.
- „Vor allem kleine Säugetiere“ bei Löwe und Tiger (Profi): Ein Kind weiß, dass der Löwe Säugetiere frisst; falsch macht es nur das Wort „kleine“. Das sollen fakten-pruefer und stufen-pruefer entscheiden. Für Kinder ist es grenzwertig.

**Zusatz: Verstöße gegen die eigene Regel D (fast gleiche Antworten in einer Liste)**

- Löwe E: „Pflanzen“ und „Blätter und andere Pflanzenteile“. „Pflanzen“ ist neu, der Verstoß entsteht also erst durch den Entwurf.
- Jaguar E: „Pflanzen“ und „Pflanzliches Material“.
- Seepferdchen P: „Pflanzliches Material“ und „Blätter und andere Pflanzenteile“.
- Giraffe E und Känguru E: „Kleine Tiere“ und „Kleine wirbellose Tiere“. Bei der Giraffe zusätzlich „Fisch und Meerestiere“ und „Krebse, Fische und andere kleine Meerestiere“.
- Elefant P: „Kleine Tiere“ und „Kleine Beutetiere“.
- Seeadler P: „Kleine wirbellose Tiere“ und „Vor allem wirbellose Bodentiere“.
- Koala E: dreimal „Kleine …“.
- Dazu Teilmengen: „Insekten“ neben „Ameisen und Termiten“ (Eisbär P, Giraffe P, Känguru P; Jaguar P mit „Vor allem Insekten“). Ein 10-Jähriger schließt dann: „Ameisen sind Insekten, also sind beide falsch.“
- Vorschlag: je Liste eines der beiden Wörter streichen. Die Zählung danach neu rechnen.

**6. Wörter in den Fallen-Listen, die Kinder anders oder gar nicht kennen** (eigens markiert)

| Wort | Wie Kinder es kennen | Vorschlag |
|---|---|---|
| **„Zooplankton“, „Plankton“** | „Plankton“ ist für viele die Figur aus SpongeBob; „Zoo-“ klingt nach Tierpark | Auf Entdecker nicht als Falle: Löwe E „Algen und Zooplankton“ gegen „Gräser und andere Pflanzen“ tauschen, Koala E „Kleine Tiere im Plankton“ gegen „Fische, Vögel und auch tote Tiere“. Auf Profi lassen. |
| **„Algen“** | Für Kinder sind Algen „Pflanzen im Wasser“ | Nie als Falle, wenn die richtige Antwort ein Pflanzenwort ist (R2 konsequent anwenden, siehe oben) |
| **„wirbellos“** | Unbekannt für 5 bis 7, bekannt ab Sachunterricht Klasse 3/4 | Erklärt wird es nur in den Auflösungen von Igel und Walross, also erst nach einer richtigen Antwort bei diesen Tieren. Auf Entdecker als Falle sparsam einsetzen und nie neben „Kleine Tiere“. |
| **„Bodentiere“** | „Boden“ ist für Kinder der Erdboden, nicht der Meeresboden | Als Falle in Ordnung. Zur richtigen Antwort beim Walross siehe Ideen. |
| **„Krill“** | Unbekannt für 5 bis 7, ab 8 aus Tierfilmen teils bekannt | Nur auf Profi, das passt. Prüfen, ob die Auflösung `futter` beim Blauwal Krill erklärt. |
| **„Raupen: Seidenpflanzen; Falter: Nektar“** | Doppelpunkt und Semikolon sind schwer zu lesen und vorzulesen und fallen durch ihre Form auf | Nicht auf Entdecker: bei Eisbär E und Jaguar E gegen „Gräser und andere Pflanzen“ tauschen |
| **„Pflanzliches Material“** | „Material“ kennen Kinder als Bastelmaterial | Hinnehmen |
| **„Je nach Gruppe verschiedene Beutetiere“** | „Gruppe“ ist ohne Wissen über Orcas leer | Hinnehmen, weil es als Falle bei Pflanzenfressern klar falsch ist |
| **„Kanal“** (Axolotl, neu) | YouTube-Kanal, Fernsehkanal, Abwasserkanal | In der Auflösung erklären (siehe oben) |
| **„Haltestrukturen“** (Seepferdchen) | Versteht kein Kind | Siehe Ideen |
| **„Krebse“** (Weg C) | Auch als Krankheit bekannt | Siehe Punkt 5 |

##### Vorschlag für `more` („Mehr erfahren“)

Entfällt. Der Entwurf ändert keine Karten außer den Antwortfeldern von Biene und Axolotl.

##### Unsicher

- Ob meine Tauschvorschläge die 80-%-Grenze und die Längenquoten halten, habe ich nicht nachgerechnet; die Skripte habe ich nicht laufen lassen. Vor allem gilt das für das Streichen von „Verschiedene …“ auf Profi und von „Kleine wirbellose Tiere“ auf Entdecker. Beide wurden eingesetzt, um Quoten über 80 % zu senken.
- Den Sachgehalt prüft der fakten-pruefer: „gegrabene Wasserwege“ (Xochimilco), „Frösche“ als Waschbär-Futter, ob der Grasfrosch „in Wald und Garten jagt“ (Woodland Trust nennt Garten und Wald als Lebensraum, ob dort auch „jagen“ steht, habe ich nicht gelesen) und Etymonline für die Antarktis.
- Ob „länger, als du wach bist“ für 12- bis 14-Jährige noch stimmt: Sie sind oft 15 bis 16 Stunden wach. Der Satz stammt aus der alten, geprüften Fassung.
- Das Ausreißer-Muster beim Erdmännchen P und beim Katta P: Vier Wasser-Fallen stehen gegen eine Land-Antwort, und die richtige ist dann die einzige „andere“. Das bewertet der stufen-pruefer, mir fiel es beim Lesen auf.

##### Ideen

- **Seepferdchen `habitat`** „Küsten mit Haltestrukturen“ später in ein Kinderwort umbenennen, z. B. „Seegras im flachen Meer“ (mit Alias in `compatibleLegacy`; Quelle MarLIN bzw. Wildlife Trusts prüfen). Die Auflösung sagt schon „zwischen Seegras und Algen“.
- **Walross `diet`** „Vor allem wirbellose Bodentiere“ später als „Vor allem Muscheln vom Meeresboden“ (Alias wie bei Weg C). Die Auflösung nennt ohnehin Muscheln.
- Spieltitel „Tier & Lebensraum“: Wird „&“ in den Antworten abgeschafft, wäre „Tier und Lebensraum“ einheitlich. Niedrige Priorität, weil der Titel vermutlich in Tests steht.
- Kaiserpinguin: Den Knaller „Arktis kommt vom griechischen Wort für Bär“ bitte **nicht** einbauen. Kinder schließen daraus fälschlich „wegen der Eisbären“; gemeint ist das Sternbild.

##### Für meine Anleitung

- Beim Kürzen einer Auflösung den kindgerechten Vergleich zuerst behalten (Prüfliste 9) und lieber einen Füllsatz streichen. Eine Grenze von „zwei Sätzen“ gibt es in `world-game-tier-aufloesung.json` nicht; dort gelten 180 Zeichen und 13 Wörter je Satz.
- Und-Fallen gelten als „teilweise passend“ (T), sobald eine Hälfte allein zum Tier passt. Kinder lesen „und“ wie „oder“.
- R2 auf **alle** Pflanzen-Teilwörter in Fallen anwenden, also auch auf „Algen“ in „Algen und Zooplankton“, nicht nur auf ganze Pflanzen-Fallen.
- Regel D nach dem Tausch maschinell gegen jede ganze Liste prüfen: gleiches Kernwort wie „Pflanz-“, „Kleine … Tiere“ oder „wirbellos“, und Teilmengen wie Insekten und Ameisen.
- Liste der Wörter, die Kinder anders kennen, für alle Helfer: Plankton (SpongeBob), Kanal (YouTube, Abwasser), Krebs (Krankheit), Algen (= Pflanzen), Boden (Erdboden), Material (Basteln), tierisch (= „sehr“). Dazu unbekannt für 5 bis 7: wirbellos, Krill, Haltestrukturen.
- Wird eine richtige Antwort umbenannt, die zugehörige Auflösung mitlesen, damit sie das neue Wort erklärt und nicht nur wiederholt (Axolotl).

## Stufen

> Helferbericht (stufen-pruefer, Opus), von Claude unverändert gesichert. Befund, noch nicht umgesetzt.

### Stufen-Prüfung: Tier-Fallen überarbeiten (Entwurf vom 30.11.2026)

Geprüft habe ich `docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-entwurf.md` auf dem Branch `claude/tier-aufloesung-vorbereitung`. Projektdateien habe ich nicht geändert. Nachgerechnet habe ich in drei Kopien im Scratchpad: vorher, Entwurf mit Weg A, Entwurf mit Weg C. Meine Messskripte liegen in `/tmp/claude-0/-home-user-wunderkompass/85bd3235-f2d4-50d2-a34e-927efd2405a1/scratchpad/stufen-skripte/` (`ausschluss-daten.cjs`, `ausschluss.cjs`, `kategorie.cjs`, `laenge.cjs`, `vorrat.cjs`). Sie gehen beim Chatwechsel verloren; sichere sie, wenn du sie behalten willst.

#### Gesamteindruck

Das sichtbare Längen- und Formmuster löst der Entwurf größtenteils, und die halb richtige Elefanten-Falle ist weg. Bezahlt wird das aber mit einer neuen Abkürzung, die die Zählung des Entwurfs nicht misst: Viele neue Profi-Fallen gehören zu einer anderen Futterart (Pflanzen statt Tiere) oder zum Meer, obwohl das Tier an Land lebt. Mit reinem Entdecker-Wissen („Pflanzen, Tiere oder beides?“, „Land oder Wasser?“) lassen sich danach mehr Profi-Aufgaben lösen als vorher. Profi rückt also näher an Entdecker. Entdecker selbst bleibt gut machbar.

#### Zählung gegengeprüft

- Die Entwurf-JSON stimmt genau mit dem Ergebnis der Skripte überein (`anwenden.cjs` plus `zusatz.cjs`): keine Abweichung.
- `tests/ratemuster.test.mjs` schlägt nur an der Ausnahme `welt:food:profi` fehl, wie angekündigt. Die 45-%-Prüfung in `tests/world-game-runde.test.mjs` ist grün. Die übrigen Unit-Tests habe ich nicht laufen lassen.
- Bestätigt sind:
  - Nahrung Profi einzige längste / kürzeste / Form: 30,9 / 18,9 / 24,6 % vorher, 12,3 / 13,4 / 11,8 % mit Weg A, 9,7 / 13,3 / 8,0 % mit Weg C.
  - Bei der 80-%-Grenze nachher „0 von 35“ auf Entdecker und Profi.
  - Lebensraum Profi 24,8 → 22,9 % längste. Grasfrosch 10 % längste.
- **Drei Abweichungen:**
  - **Savannenelefant Profi, „einzige kürzeste“: 50 %, nicht 25 %.** Die 25 % gelten für die Vierer-Liste vor `zusatz.cjs`. In der Endliste mit 6 Fallen ist „Pflanzen“ (8 Zeichen) die einzige kürzeste, sobald „Insekten“ nicht gezogen wird: 10 von 20 Ziehungen.
  - „Fleisch“ auf Profi: 67 % statt 65 %.
  - „Eukalyptusblätter“ steht in 6 Profi-Listen, nicht in 7.

#### 1. Löst der Entwurf die Funde (1) bis (5)?

**(1) Ratemuster nach Länge und Form: zum größten Teil.**
- Orca, Strauß und Katta sind gelöst: einzige längste 100 % → 10 / 25 / 10 %.
- **Der Spieltest-Fall Waschbär ist ohne Weg C nicht gelöst.** Rotfuchs und Waschbär bleiben bei 100 % längste und 100 % Form. Dazu ist ihre richtige Antwort jetzt die einzige mit Tieren, denn die Fallen sind nur noch Pflanzen. Ein Kind, das weiß „der Fuchs frisst Mäuse“, löst es also auch ohne Längentrick.
- Meeresschildkröte und Sepia bleiben bei 100 % längste, der Blauwal bei 100 % kürzeste. Das sind nur drei von 48 Tieren; damit kann man leben.
- **Neue Abkürzung, nicht gezählt:** Ich habe gemessen, wie oft alle drei gezogenen Profi-Fallen schon mit Entdecker-Wissen wegfallen. Grundlage sind nur Projektdaten: die Futtergruppe aus `app/world-game-food-data.json` und die Lebensraumgruppe aus `app/world-game-habitat-data.json`.
  - **Vorher 21,8 % der Profi-Aufgaben, nachher 34,1 %, mit Weg C 34,6 %.**
  - Immer so lösbar sind vorher 8 Tiere, nachher 12: Elefant, Giraffe, Gorilla, Orang-Utan, Känguru, Dromedar, Katta, Rotfuchs, Waschbär, Strauß, Monarchfalter, Weinbergschnecke.
  - Meine feinere Einteilung, die auch Kurzschnabeligel, Igel und Erdmännchen mitzählt, kommt auf 20,3 → 37,7 % und 7 → 14 Tiere.
- **Ursache:**
  - 67 neue Profi-Fallen gehören zu einer anderen Futterart als die richtige Antwort.
  - Im Mittel gehören je Profi-Aufgabe vorher 1,03 und nachher 1,59 der 3 gezogenen Fallen zu einer anderen Futterart.
  - Aufgaben mit mindestens zwei Fallen derselben Art: 67 % → 46 %.
  - Beispiele: Kaiserpinguin bekommt „Pflanzen und Rinde“. Walross, Schleiereule und Seeadler bekommen „Als erwachsenes Tier vor allem Pflanzen“. Eisvogel bekommt „Gräser und andere Pflanzen“. Erdmännchen, Katta, Strauß und Igel bekommen fast nur Meeresfutter.

**(2) Fallen-Vorrat: besser, aber nicht genug.**
- Je Profi-Runde mit 24 gezeigten Fallen stammen nachher 9,7 statt 13,0 aus den sechs häufigsten Texten. Verschiedene Fallen-Texte gibt es 35 statt 27.
- „Vor allem kleine Säugetiere“ steht aber in 17 Profi-Listen. Das sind im Schnitt 2,05 Mal je Runde, und richtig ist der Text dann nur in 7 % der Fälle. Ähnlich „Ameisen und Termiten“ (16 Listen) und „Vor allem kleine Fische“ (16).
- Die BACKLOG-Vorgabe „höchstens etwa 8 Profi-Listen je Text“ (Punkt 25) ist nicht erreicht.

**(3) Grasfrosch, Lebensraum: Länge gelöst, aber kein Abstand zu Entdecker.**
- 2 der 5 Profi-Fallen stehen wörtlich auch in der Entdecker-Liste: „Küsten mit Haltestrukturen“ und „Korallenriffe mit Seeanemonen“.
- Alle 5 fallen mit „Frosch braucht Süßwasser und feuchtes Land“ weg.
- „Savanne“ wird gestrichen, weil ein Kind bei Grasfrosch an Grasland denkt. Danach kommt aber „Savannen und trockene …“ neu dazu. Die Begründung widerspricht sich.

**(4) Savannenelefant: halb richtig weg, aber jetzt Entdecker-leicht.**
- Alle 6 Profi-Fallen sind Tiere oder gemischte Kost. Ein Kind, das weiß „der Elefant frisst Pflanzen“, wählt die einzige reine Pflanzen-Antwort.
- „Pflanzen“ ist zu 50 % die einzige kürzeste (siehe Zählung).

**(5) Denkfrage: besser als „Wie groß?“, aber doppelt.**
- Der Tipp zu „Wer frisst was?“ (`app/world-game-support.mjs`, `hints.food`) fragt schon: „Wo und wie sucht dieses Tier sein Futter?“. Nach einer falschen Antwort käme dieselbe Frage noch einmal.
- „Womit frisst es?“ beantworten Kinder leicht mit „mit dem Maul“; das hilft nicht weiter.
- **Vorschlag:** „Wie kommt dieses Tier an sein Futter?“. Das ist ein Gedanke, kommt nicht im Tipp vor, führt zu jagen, filtern, rupfen oder graben und verrät nichts. Den Wortlaut prüft die `kinder-redaktion`.

**Zusätzlich: Ein Pflichtsatz ist verletzt.**
- Der Tipp sagt: „Manchmal frisst ein junges Tier etwas anderes als ein großes.“ Das passt zur Falle „Als erwachsenes Tier vor allem Pflanzen“.
- Diese Falle steht nachher in 7 Profi-Listen statt in 4: Tümmler, Orca, Seeadler, Walross, Schleiereule, Hummer, Sepia. Der Tipp lenkt dort zur falschen Antwort.
- **Vorschlag:** Den Satz mit dem jungen Tier im Tipp streichen, also „Überlege: Wo und wie sucht dieses Tier sein Futter? Lies jede Antwort bis zum Ende.“ Oder die Falle aus den neuen Listen wieder herausnehmen.

#### 2. Passen die Stufen?

- **Entdecker passt.** Die geänderten Listen (Elefant, Löwe, Giraffe, Eisbär, Känguru, Koala, Jaguar) stellen klar Pflanzen gegen Tiere. Das ist genau die Entdecker-Frage „Pflanzen, andere Tiere oder beides?“. Kein Zeitdruck, keine Wertung.
  - Klein: Beim Elefanten ist „Pflanzen“ auf Entdecker immer die kürzeste Antwort (alle Fallen haben mindestens 17 Zeichen), schon vorher. Wer mag, nimmt „Fleisch“ und „Krill“ in die Liste; dann sind es noch 54 %.
- **Profi ist nachher bei rund einem Drittel der Aufgaben nicht fordernder als Entdecker** (Zahlen oben). Die übrigen Profi-Fallen sind meist sicher falsch.

#### Befunde je Tier

**Savannenelefant, Giraffe, Rotes Riesenkänguru, Dromedar, Weinbergschnecke, Gorilla, Orang-Utan (Profi)**
- Problem: Nach R2 gibt es zu einem allgemeinen Pflanzenwort keine ähnliche, sicher falsche Pflanzen-Falle mehr. Alle Fallen sind Tiere, also lösbar mit „frisst Pflanzen“.
- Beleg: Dort lösen 100 % der Profi-Ziehungen sich mit Entdecker-Wissen. Bei der Weinbergschnecke kommen dazu „Krill“ und „Fisch und Meerestiere“; für eine Gartenschnecke ist das auf Profi fast eine Quatsch-Antwort.
- Vorschlag: Keine Füllfallen einer anderen Art einbauen. Stattdessen spielt Profi diese Tiere vorerst nicht (siehe Empfehlung), und als nächstes Paket bekommen sie eine genauere richtige Antwort.

**Rotfuchs, Waschbär (Profi)**
- Problem: Mit Weg A sind es nur Pflanzen-Fallen. Die richtige Antwort ist die längste, hat als einzige die Form „verschiedene“ und nennt als einzige Tiere.
- Beleg: 100 / 100 / 100 %. Weg C senkt die Länge auf 25 % und die Form auf 0 %, aber die Futterart bleibt bei 100 %, denn die Fallen-Listen bleiben gleich.
- Vorschlag: Weg C, dazu mindestens zwei Fallen mit gemischter Kost, die sicher falsch sind.
  - Für den Fuchs käme „Vor allem Pflanzen, auch kleine Tiere“ in Frage, wenn der `fakten-pruefer` bestätigt, dass Füchse vor allem Tiere fressen.
  - Für den Waschbär (Lebensraumgruppe „water-edge“) bleibt „Algen und Zooplankton“, dazu „Als erwachsenes Tier vor allem Pflanzen“, falls der `fakten-pruefer` es als sicher falsch bestätigt.
  - Ohne solche Fallen bleiben die zwei Aufgaben auf Entdecker-Niveau.

**Kaiserpinguin (Profi)**
- Problem: Neu sind „Pflanzen und Rinde“ und „Vor allem Pflanzen, auch kleine Tiere“; gestrichen sind die Tier-Fallen. Ein Pinguin, der Rinde frisst, ist auf Profi fast Quatsch.
- Beleg: Gesucht ist „Fisch und Meerestiere“; zwei der vier Fallen fallen mit „Pflanzen oder Tiere?“ weg.
- Vorschlag: `["Vor allem wirbellose Bodentiere","Vor allem kleine Säugetiere","Ameisen und Termiten","Vor allem Pflanzen, auch kleine Tiere"]`. Gerechnet: 0 % längste, 25 % kürzeste, 25 % Form einzig. Den `fakten-pruefer` fragen, ob „wirbellose Bodentiere“ sicher falsch ist.

**Walross (Profi)**
- Problem: Zwei Pflanzen-Fallen ersetzen Tier-Fallen.
- Vorschlag: `["Vor allem kleine Säugetiere","Vor allem kleine Fische","Kleine Tiere im Plankton","Je nach Gruppe verschiedene Beutetiere","Krill","Als erwachsenes Tier vor allem Pflanzen"]`. Gerechnet: 20 % längste, 0 % kürzeste, 0 % Form einzig, nur eine Falle anderer Art. Den `fakten-pruefer` fragen, ob „Je nach Gruppe …“ beim Walross sicher falsch ist.

**Seeadler, Schleiereule, Eisvogel, Sepia, Seepferdchen, Großer Tümmler, Orca (Profi)**
- Problem: Neue Pflanzen-Fallen ersetzen Tier-Fallen, die zum Teil nur wegen der Länge gestrichen wurden (Kürzel L).
- Beleg: 1 bis 3 neue Fallen anderer Art je Tier (Liste aus meinem Skript).
- Vorschlag: Je Liste höchstens eine Falle anderer Art, sonst lange Tier-Fallen nehmen, etwa „Verschiedene wirbellose Meerestiere“ (35 Zeichen) oder „Vor allem wirbellose Bodentiere“ (31 Zeichen), soweit der `fakten-pruefer` sie je Tier für sicher falsch hält.

**Erdmännchen, Katta, Strauß, Igel, Kurzschnabeligel (Profi)**
- Problem: Diese Landtiere bekommen fast nur Meeresfutter als Fallen. „Lebt nicht am Meer“ reicht zur Lösung.
- Beleg: 4 bis 5 von 5 Fallen sind Meeresfutter. Wenn man den Lebensraum mitzählt, ist jede Ziehung ohne Fachwissen lösbar.
- Vorschlag: Je Liste höchstens eine Falle, die ein Landtier schon über „Land oder Wasser?“ ausschließt.

**Seepferdchen, Profi („Kleine Beutetiere“)**
- Problem: „Vor allem kleine Fische“ ist in Kinderlogik ein Unterbegriff von „Beutetiere“. Das ist dasselbe Halb-richtig-Problem wie R2, nur auf der Tierseite.
- Vorschlag: Die Falle streichen. Den `fakten-pruefer` fragen, ob Seepferdchen kleine Fischlarven fressen.

**Okapi, Biber, Profi („Nektar und Pollen“ bleibt, Offen 4)**
- Problem: Das Okapi hat „… andere Pflanzenteile“ und der Biber „Pflanzen …“ in der richtigen Antwort. In Kinderlogik sind Nektar und Pollen Pflanzenteile.
- Vorschlag: Nach R2 streichen.

**Strauß, Profi: „Fische, Vögel und auch tote Tiere“**
- Für die Stufe ist das eine gute, ähnliche Falle (lang, gemischte Form). Sie darf nur bleiben, wenn der `fakten-pruefer` bestätigt, dass Strauße kein Aas fressen.

**Grasfrosch, Lebensraum Profi**
- Vorschlag: `["Küsten und offenes Meer","Küstennaher Meeresboden","Trockene offene Landschaften","Korallenriffe mit Seeanemonen","Arktische Küsten und Meere"]`.
  - Damit fragt Profi nach „Süßwasser oder Meer?“ und „feucht oder trocken?“. Das ist echtes Profi-Wissen über Amphibien.
  - Gerechnet: 10 % längste, 0 % kürzeste, 10 % Form einzig. Mit der Entdecker-Liste teilt sie nur noch eine Falle.
  - Dass „trocken“ nah genug an „Grasland“ ist, prüfen `fakten-pruefer` und `kinder-redaktion`, wie der Entwurf schon schreibt.

**Lebensraum Profi allgemein**
- Mit Umbenennung kommt „Seen und Kanäle“ in 13 Listen vor und ist beim Zeigen nur zu 11 % richtig. Der Text wird also eine neue Dauerfalle. Gehört ins nächste Lebensraum-Paket (Offen 5); dem stimme ich zu.

#### 3. Empfehlung zu Weg A, Weg C und R2

- **Weg A nur mit einer Korrekturrunde.** Längenmuster abzubauen ist richtig. Fallen einer anderen Art nur einzubauen, um eine Kennzahl zu senken, macht Profi aber zu Entdecker. **Neue Regel R3** (bitte bestätigen): „Auf Profi gehören mindestens zwei Drittel der Fallen einer Liste zur Futterart der richtigen Antwort (Pflanzen, Tiere oder beides). Höchstens eine Falle darf ein Landtier schon über ‚lebt nicht im Wasser‘ ausschließen.“
- **Wo R2 und R3 nicht zusammen gehen** (allgemeine richtige Antworten): Profi spielt diese Tiere vorerst nicht. So schlägt es BACKLOG Punkt 25 schon vor: „Profi lässt Tiere mit weniger als 3 ähnlichen Fallen weg“.
  - Es bleiben rund 34 bis 36 Tiere. Das reicht für mehr als vier Profi-Runden à 8 ohne Wiederholung.
  - Nebeneffekt: „Pflanzen“ kommt auf Profi dann nicht mehr als richtige Antwort, und die Füllfallen „Pflanzen“ bei Gepard, Blauwal und Krake sowie „Verschiedene …“ bei Elefant, Koala und Känguru werden unnötig.
  - Alle Wege prüft der `code-pruefer`:
    - neue Runde (Profi-Vorrat in `neueWeltRunde` filtern);
    - Wiederholung (`waehleAufgaben`);
    - alte gespeicherte Profi-Runden mit solchen Tieren (`rundenAntworten` findet weiter eine Liste, sie laufen also weiter);
    - Stufenwechsel mitten in der Runde (die Runde behält ihre Stufe).
- **Weg C: ja** für Rotfuchs und Waschbär.
  - Begründung: Nur so verschwindet das Längenmuster bei Waschbär, einem Fall aus dem Spieltest. „Mäuse, Würmer und Beeren“ kann sich ein Kind von 6 Jahren vorstellen, „verschiedene tierische und pflanzliche Nahrung“ nicht. Das ist auch auf Entdecker ein Gewinn.
  - Bedingungen:
    - Alias für `food` in `worldGameAnswerCorrect`;
    - die zwei fehlenden Ergänzungen gegen die 80 %: „Früchte, Nüsse und Krebse“ bei Koala Profi, „Mäuse, Würmer und Beeren“ bei Blauwal Entdecker; nachgerechnet, ohne sie bleibt je 1 von 36 über 80 %;
    - „Mäuse, Würmer und Beeren“ nicht als Falle bei Pflanzenfressern mit allgemeiner Antwort (Elefant), wegen „Beeren“;
    - die gemischten Fallen von oben, sonst bleibt die Futterart als Abkürzung.
- **R2: ja, aber in beide Richtungen.** Vorschlag im Wortlaut: „Steht in der richtigen Antwort ein Oberbegriff (Pflanzen, Pflanzenteile, Blätter, Tiere, Beutetiere, Meerestiere), kommt keine Falle, die nur aus Unterbegriffen davon besteht. Das gilt auch dann, wenn das Tier sie in Wirklichkeit nicht frisst.“
  - Eine halb richtige Falle bestraft Wissen, das ist schlimmer als „zu leicht“.
  - Die Folge muss man aber offen sagen: Eine allgemeine richtige Antwort kann auf Profi keine ähnliche Falle tragen.
  - Darum als nächstes Paket genauere richtige Antworten für Elefant, Giraffe, Känguru, Dromedar, Weinbergschnecke, Gorilla, Orang-Utan, Erdmännchen und Strauß (wie Weg C). Den Inhalt prüft der `fakten-pruefer`.

#### 4. Gespeicherte Runden

Es geht nichts verloren. Das habe ich im Code nachgelesen (`app/world-game-bank.ts`, `app/world-games.tsx`, `app/world-game-habitats.mjs`):
- Eine gespeicherte Reihenfolge mit einer gestrichenen Falle ist ungültig. `restoreWorldGameOrders` ersetzt nur die Reihenfolge dieser Aufgabe.
- Gespeichert ist nur die Antwort der aktuellen Aufgabe (`roundAnswer`). War sie eine gestrichene Falle, erscheint „Deine frühere Auswahl … gehört nicht mehr …“, und das Kind wählt neu.
- Wiederholungseinträge, `geschafft`, `done` und der Stempel bleiben.
- **Weg C ohne Alias:** Eine früher *richtige* Fuchs-Antwort zeigt fälschlich „gehört nicht mehr“. Mit Alias kommt „passt fachlich“, und die Wiederholung wird auf richtig gesetzt.
- Biene und Axolotl laufen über `compatibleLegacy`, das gilt schon für `habitats`.
- `tests/fixtures/gespeicherte-antworten*.json` enthalten nur Kartenfragen, keine Antworten aus den Tierspielen. Das habe ich mit `grep` bestätigt.

#### „Ganz schön knifflig“

- Den Punkten (a) und (b) des Entwurfs stimme ich zu.
- Dazu kommt ein Fund in `app/kern/stufe.ts` (`mitErsterAntwort`): `gezaehlt` merkt sich die Tier-ID ohne Spielnamen und wird nie geleert. Ein Tier, das in „Wer frisst was?“ schon dran war, zählt in „Tier & Lebensraum“ und in späteren Runden nicht mehr mit. Vorschläge werden dann immer seltener.
- (b) muss darum auch `gezaehlt` leeren, oder der Schlüssel heißt `spiel + ':' + id`. Das prüft der `code-pruefer`.

#### Lücken (Experte)

Die Tierspiele haben keine Experten-Aufgaben; Experte spielt dort Profi. Passend aus S5:
- **Art 1 (Übertragen):** „Ein Tier hat Barten statt Zähnen. Was frisst es wohl?“
- **Art 3 (Reihenfolge):** „Algen → Krill → Blauwal“ ordnen.
- **Art 2 (Fast richtig):** „Der Koala frisst Bambus und schläft viel.“ Welches Wort ist falsch?

Stoff dafür liefern die Auflösungen (BACKLOG Punkt 30). Jede Aussage braucht eine Quelle.

#### Unsicher

- Ob 10- bis 12-Jährige die Futterart-Abkürzung wirklich so nutzen wie die Länge, zeigt nur ihre Rückmeldung. Meine Messung zeigt nur, dass es möglich ist.
- Die Zuordnung der Tiere zu Land und Wasser übernimmt meine Messung aus den Projektdaten. Sind dort Tiere falsch eingeteilt (etwa Waschbär „water-edge“), verschieben sich die Zahlen leicht.
- Ob die von mir vorgeschlagenen Fallen sicher falsch sind (wirbellose Bodentiere beim Pinguin, „Je nach Gruppe“ beim Walross, „Vor allem Pflanzen“ beim Fuchs, „trocken“ beim Grasfrosch, Fischlarven beim Seepferdchen), entscheidet der `fakten-pruefer`.

#### Ideen

- Profi bei „Wer frisst was?“ einmal umgedreht stellen: „Was frisst dieses Tier *nicht*?“ Dann sind ähnliche Antworten bei Allesfressern leicht zu finden. Das ist ein eigener Entwurf.
- Das Futter auf Profi über den Körper erschließen lassen („Schnabel wie ein Speer“, „Barten“). Das passt zur neuen Denkfrage.

#### Für meine Anleitung

- **Futterart und Lebensraum immer mitmessen**, nicht nur Länge und Form. Beides liegt schon in den Projektdaten (`app/world-game-food-data.json`, `app/world-game-habitat-data.json`), daraus ginge auch ein Unit-Test: „Anteil der Profi-Aufgaben, die ohne Fachwissen lösbar sind, ≤ X %“. Mein Skript `ausschluss-daten.cjs` kann die Vorlage sein.
- Bei jedem Fallentausch Folgendes rechnen:
  - einzige längste, einzige kürzeste, Form;
  - lösbar mit Entdecker-Wissen;
  - Nutzung je Text (höchstens etwa 8 Profi-Listen);
  - Überschneidung zwischen Entdecker- und Profi-Liste.
- Tipps immer gegen die *neuen* Fallen lesen, nicht nur gegen die richtige Antwort; der Tipp mit dem jungen Tier ist der Beleg.
- Zahlen im Bericht aus der Endliste rechnen, nicht aus einer Zwischenstufe; die Elefanten-Zahl ist der Beleg.

## Entscheidung

Claude, 30.11.2026, nach allen drei Berichten. Kurz: Weg A bleibt, aber die neuen Profi-Fallen machen das Spiel über die Futterart wieder leicht (`stufen-pruefer`: ohne Fachwissen lösbar 21,8 % → 34,1 %). Das wäre schlechter als vorher. Darum eine zweite Runde des `karten-autor` nach den Regeln unten (Entwurf 2, nur die geänderten Stellen), dann lesen die drei Prüfer nur diese Stellen.

### Regeln für Entwurf 2

| Nr. | Regel | Grund |
|---|---|---|
| R1 | Weg A: Fallen sind genaue Antworttexte anderer Tiere (kein Weg B). | Rückmeldung „passt zu einem anderen Tier“ bleibt; alle drei einverstanden. |
| R2 | In beide Richtungen: Steht in der richtigen Antwort ein Oberbegriff (Pflanzen, Pflanzenteile, Blätter, Tiere, Beutetiere, Meerestiere), kommt keine Falle, die nur aus Unterbegriffen davon besteht, auch wenn das Tier sie in Wirklichkeit nicht frisst. Gemischte Fallen mit einer Hälfte, die stimmt („Verschiedene tierische und pflanzliche Nahrung“ bei Pflanzenfressern, „Vor allem Pflanzen, auch kleine Tiere“ bei Tierfressern), sind teilweise passend und fliegen raus. | Fakten F1, F2; Stufen R2; Kinder „Und-Fallen“. Eine halb richtige Falle bestraft Wissen. |
| R3 | Profi: Mindestens zwei Drittel der Fallen einer Liste gehören zur Futterart der richtigen Antwort (Pflanzen, Tiere oder beides). Höchstens eine Falle darf ein Landtier schon über „lebt nicht im Wasser“ ausschließen. | Stufen, Hauptbefund. |
| R4 | Keine fast gleichen Antworten in einer Liste, auch keine Teilmengen („Insekten“ neben „Ameisen und Termiten“, „Kleine Tiere“ neben „Kleine Beutetiere“, „Pflanzen“ neben „Blätter und andere Pflanzenteile“, „Pflanzliches Material“ neben „Pflanzen“). | Regel D des Entwurfs; Kinder und Fakten fanden Verstöße. |
| R5 | Entdecker-Listen ohne schwere Wörter: Plankton, Zooplankton, wirbellos, Bodentiere, Krill, Haltestrukturen, „Raupen: …; Falter: …“. „Raupen: …“ auch nicht bei Allesfressern. | Kinder, Wortliste; Fakten, Ideen. |
| R6 | Vorrat: Ziel höchstens etwa 8 Profi-Listen je Fallentext („Vor allem kleine Säugetiere“ steht in 17, „Ameisen und Termiten“ und „Vor allem kleine Fische“ in 16, „Seen und Kanäle“ käme auf 13). Wo R2 bis R5 das nicht zulassen, die Stelle nennen. | Stufen (2); BACKLOG 25. |
| R7 | Geht eine Profi-Liste mit R2 bis R4 nicht mit mindestens 3 ähnlichen, sicher falschen Fallen auf, kommt das Tier auf die Liste „Profi vorerst nicht“ (eigene Liste in `app/world-game-tier-fallen.json`). Seine alte Profi-Liste bleibt mit mindestens 3 Einträgen stehen, damit gespeicherte Profi-Runden weiterlaufen. | Stufen, Empfehlung 3; BACKLOG 25 („Profi lässt Tiere mit weniger als 3 ähnlichen Fallen weg“). |
| R8 | Zahlen immer aus der Endliste rechnen, mit den Messskripten des `stufen-pruefer` (`2026-11-30-tier-fallen-skripte/stufen-messung/`): einzige längste, einzige kürzeste, Form, ohne Fachwissen lösbar, Nutzung je Text, Überschneidung Entdecker/Profi. Ziel: ohne Fachwissen lösbar höchstens so viel wie vorher (21,8 %), besser weniger. | Stufen, Zählung (Elefant 50 % statt 25 %). |

### Entscheidungen je Fund

| Fund | Entscheidung |
|---|---|
| Weg C (Fuchs, Waschbär) | **Ja.** Fuchs „Mäuse, Würmer und Beeren“ (Quelle für Würmer nötig, Fakten: im ADW-Auszug nicht gefunden), Waschbär „Früchte, Nüsse und Krebse“ (ADW). Dazu Alias in `worldGameAnswerCorrect` für `food`, die zwei Ergänzungen gegen die 80-%-Grenze (Stufen) und mindestens zwei sicher falsche gemischte Fallen; sonst gilt R7. „Mäuse, Würmer und Beeren“ nicht als Falle bei Pflanzenfressern (Beeren). |
| F1 „Verschiedene tierische und pflanzliche Nahrung“ als neue Falle | Streichen (R2). |
| F2 Kaiserpinguin, Eisbär „Vor allem Pflanzen, auch kleine Tiere“ | Streichen (R2). Beim Pinguin nicht „Gräser und andere Pflanzen“ (verstößt gegen R3), sondern Tier-Fallen, die sicher falsch sind; die Vorschläge des `stufen-pruefer` („Vor allem wirbellose Bodentiere“ u. a.) prüft der `fakten-pruefer` (Pinguine fressen Krill und Tintenfische, also Wirbellose). |
| F3 Grasfrosch Lebensraum Profi | „Arktische Küsten und Meere“, „Küsten …“, „Gebirge“, „Savannen …“ und „Regenwald“ nicht. Neu aus dem Vorrat: Süßwasser gegen Meer und feucht gegen trocken, z. B. „Küstennaher Meeresboden“, „Felsiger Meeresboden“ (Kinder), „Trockene offene Landschaften“ (Stufen; Fakten prüft, Kinder prüft die Nähe zu „Gras“). Höchstens eine Falle auch in der Entdecker-Liste. Auf Entdecker „Küsten mit Haltestrukturen“ gegen „Felsiger Meeresboden“ (Kinder, R5). |
| F4 Erdmännchen `zuhause` | „Erdmännchen wohnen im trockenen, offenen Land, meist in Höhlen anderer Tiere. Dunkle Flecken um die Augen wirken dort wie eine Sonnenbrille.“ (Fakten „meist“, Kinder „Sonnenbrille“; zwei Sätze.) |
| F5 Kaiserpinguin `zuhause` | „Der Kaiserpinguin lebt ganz im Süden der Erde, in der Antarktis. Antarktis heißt „dem Norden gegenüber“, denn die Arktis liegt ganz im Norden.“ Quelle DWDS (Pfeifer) statt Etymonline, auf der Karte (`sources`) und in `app/animal-inquiries.json` (`sourceUrls`). |
| Elefant `futter` | „Der Afrikanische Savannenelefant rupft mit dem Rüssel Gras und reißt Zweige ab. Er frisst etwa 16 Stunden am Tag, also länger, als du wach bist.“ (Kinder: Vergleich zurück; zwei Sätze; das gefolgerte „weil“ fällt weg.) |
| Elefant Fallen | Profi nach R2 bis R4, sonst R7. Entdecker: „Fleisch“ und „Krill“ in die Liste (Stufen, Klein), damit „Pflanzen“ nicht immer die kürzeste ist; „Krill“ nur, wenn R5 es auf Entdecker zulässt, sonst ein anderes kurzes Wort. |
| Grasfrosch `zuhause` | Hauptfassung des Entwurfs. Quelle nur Wildlife Trusts (Fakten: Woodland Trust steht nicht auf der Karte und wird nicht gebraucht). |
| Denkfrage Profi und Experte | „Wie kommt dieses Tier an sein Futter?“ (Stufen: die Fassung des Entwurfs wiederholt den Tipp, und „Womit frisst es?“ führt zu „mit dem Maul“). Die `kinder-redaktion` liest den Wortlaut nach. |
| Tipp „Wer frisst was?“ | Den Satz „Manchmal frisst ein junges Tier etwas anderes als ein großes.“ streichen (Stufen: er lenkt zur Falle „Als erwachsenes Tier vor allem Pflanzen“). |
| Okapi, Biber „Nektar und Pollen“; Seepferdchen „Vor allem kleine Fische“ | Streichen (R2 in beide Richtungen; Stufen). |
| Strauß „Fische, Vögel und auch tote Tiere“ | Bleibt, wenn es nach R3 passt (Fakten: sicher falsch). |
| Erdmännchen, Katta, Strauß, Igel, Kurzschnabeligel: fast nur Meeresfutter | R3, zweiter Satz. |
| „Seen und Kanäle“ (Axolotl) | Ja (Fakten: genauer). Als Falle nach R6 in weniger Listen. „Kanal“ erklärt die Auflösung des Axolotls, falls sie es braucht (Kinder), mit Quelle. |
| Biene „Wiesen und Gärten“, „und“ statt „&“ | Ja. |
| „Ganz schön knifflig“ | (a) „leichter“ nur unter „Noch nicht ganz“, „schwerer“ nur unter „Richtig!“ (Kinder, Stufen). (b) In Spielen beginnt die Folge bei Spiel- oder Rundenwechsel neu, und `gezaehlt` in `app/kern/stufe.ts` merkt sich `spiel:id` oder wird mit geleert (neuer Fund des `stufen-pruefer`). Der `code-pruefer` prüft alle Wege. |
| Zählfehler im Entwurf („13 Listen“, Elefant 25 %, „Fleisch“ 65 %, „Eukalyptusblätter“ 7) | Erledigt mit R8. |
| Experten-Aufgaben für Tierspiele, umgedrehte Frage „Was frisst es nicht?“ | Ideen, ins BACKLOG (Punkt 30), nicht in diesen PR. |
| Genauere richtige Antworten für Pflanzenfresser (Elefant, Giraffe, Känguru, Dromedar, Weinbergschnecke, Gorilla, Orang-Utan, Erdmännchen, Strauß) | Nächstes Paket nach dem Tier-PR (wie Weg C, mit Alias); danach kommen diese Tiere wieder auf Profi. Ins BACKLOG. |

### Code im Tier-PR (Claude baut, `code-pruefer` prüft)

- Liste „Profi vorerst nicht“ (R7): `neueWeltRunde` lässt diese Tiere bei Profi und Experte aus dem Vorrat. Wege: neue Runde (nicht gezogen), Wiederholung (`waehleAufgaben` bekommt nur den gefilterten Vorrat; ein Wiederholungseintrag wartet auf eine Entdecker-Runde), gespeicherte Profi-Runde mit so einem Tier (Reihenfolge gültig oder neu gezogen aus der stehen gebliebenen Profi-Liste), Stufenwechsel mitten in der Runde (die Runde behält ihre Stufe), Neuladen und Zurück (gespeicherter Stand).
- Alias für Nahrung (Weg C), „und“-Umbenennungen in `compatibleLegacy`.
- „Ganz schön knifflig“ (a) und (b).
- Unit-Test gegen Ratemuster nach Länge, Vorrat und Futterart (Vorausdenken B2, Messskripte des `stufen-pruefer`), vor dem Einbau der Fallen.
