# Fleisch-Paket 1: Nachprüfung 2 (letzte Runde), 30.11.2026

Geprüft wird nur, was die [Entscheidung zur Nachprüfung 1](2026-11-30-fleisch-paket-nachpruefung-1.md#entscheidung)
geändert hat (dritte Fassung in [entwurf.json](2026-11-30-fleisch-paket-1/entwurf.json), gebaut mit
[entscheidung-2.cjs](2026-11-30-fleisch-paket-1/entscheidung-2.cjs)). Nach `/textrunde` ist das die letzte Runde; was
danach offen ist, entscheidet Claude. Die Berichte stehen im Wortlaut.

## Kinder

Bericht der `kinder-redaktion` (opus / high), eingegangen am 30.11.2026 gegen 18:42 Uhr.

### Nachprüfung 2 (kinder-redaktion): Fleisch-Paket 1

Ich habe nichts geändert. Gelesen habe ich `docs/fehler-nicht-wiederholen.md`, meinen Bericht aus Runde 2 und die „Entscheidung“ in `docs/entwurf/2026-11-30-fleisch-paket-nachpruefung-1.md`. In der Kopie `fleisch-v6/app/` (Scratchpad) habe ich gelesen: Fallen, Auflösungen, den Tipp `food:` mit der Denkfrage `schluss`, die Karten von Eisbär, Dromedar und Walhai sowie die Liste `KURZ`.

**Gesamteindruck: gut.** Nichts blockiert. Alle vier Stellen kann man so einbauen. Zwei Punkte melde ich als nicht blockierend: eine Teilmenge bei Kindern, die „Plankton“ nicht kennen, und den Oberbegriff in der Dromedar-Liste.

| Nr. | Befund | Vorschlag (Wortlaut) |
|---|---|---|
| 1 | **Lesbar ab 8:** ja. Die Taste hat vier kurze Wörter. Viele Kinder kennen „Plankton“ aus „SpongeBob“, dort ist Plankton ein winziges Wesen im Meer. Das passt ungefähr. Wer das Wort nicht kennt, liest trotzdem „kleine Tiere im …“, und mehr braucht die Falle nicht. Nach einer falschen Wahl steht „passt zu: Walhai“. Das ist lehrreich: Ein riesiges Tier frisst Winziges, genau wie im Tipp („nicht immer großes Futter“). **Halb richtig nach Kinderwissen:** nein. Kinder sehen Eisbären mit Robben oder Fischen, nicht mit Plankton. Die Fehlvorstellung „Fische“ steht in der eigenen Falle, und die Auflösung räumt sie jetzt auf („Fische fängt er nur selten“). **Ist es schlimm, wenn Kinder „Plankton“ nicht kennen?** Nein. **Nicht blockierend:** (a) Wer „Plankton“ nicht kennt, liest „Kleine Tiere“. Dann steckt „Vor allem kleine Fische“ in dieser Falle (R4 nach Kinderlesart). Beide sind falsch, also wird keine Antwort halb richtig. Es macht das Ausschließen nur etwas leichter. (b) Drei von vier Fallen enthalten jetzt „klein“ (Antilopen, Plankton, Fische). Das Wort, das wir im Tipp extra vermeiden, wird so zu einem Muster: Nur „Zebras“ und „Robben“ sind „groß“, und Zebras fallen über Afrika weg. Ob das Muster trägt, misst der `stufen-pruefer` (K oder W). Umformulieren geht nicht, die Falle ist der wörtliche Futtertext des Walhais. | Behalten. Falls der `stufen-pruefer` (b) als Muster misst, nicht „Plankton“ tauschen, sondern „Vor allem kleine Antilopen“ gegen eine große, sicher falsche Landbeute ohne „klein“. Das geht erst nach Fakten- und Längenprüfung, darum kein Wortlaut von mir. |
| 4 | Satz 2 „Er bleibt gut versteckt, bis er ganz nah an der Beute ist.“ hat 12 Wörter, und beide Male meint „er“ den Tiger. „bis“ ist ein einfacher Nebensatz. Kinder verstehen beides: Er lauert, und er schleicht sich versteckt heran. Gut ist auch, dass der Satz nicht das „schleicht sich … heran“ aus der Gepard-Auflösung wiederholt. Der ganze Text: 11/12/10 Wörter, 168 Zeichen, eine Zahl (keine), kein anderer Spieltier-Name. „Biss in den Hals“ ist nicht drastisch. „Versteck“ steht auch in der Zuhause-Auflösung des Tigers („findet im Wald Verstecke“). Das ist ein anderes Spiel und festigt eher. | keine Änderung |
| 7 | Gepard E: Zwei Pflanzen-Oberbegriffe gibt es nicht mehr. Nach einer falschen Wahl kommen „passt zu: Koala“ und „passt zu: Großer Panda“, beides bekannte Tiere, das ist lehrreich. „Eukalyptusblätter“ ist für Kinder ab 8, die allein lesen, ein langes Wort (6 Silben), aber gut zu entziffern. Auf Entdecker liest meist ein Elternteil vor. Nach Kinderwissen stimmt keine Falle halb. | keine Änderung |
| 8 | Dromedar E: Ich habe gegen die eigene Karte gelesen (Absätze, Futterzeile „Gräser und andere Pflanzen“, `more`). Dort stehen weder „Gruppe“ noch „Insekten“ noch „kleine Tiere“. Keine Falle stimmt nach Kinderlogik halb: Meer gegen Wüste, Zebras gegen ein Tier, das als Haustier gehalten wird. Die Denkfrage „Pflanzen, andere Tiere oder beides?“ führt sauber zur einzigen Pflanzen-Antwort. Die längste Taste („Krebse, Fische …“) ist falsch, das ist gut. **Nicht blockierend:** „Je nach Gruppe verschiedene Beutetiere“ ist der Oberbegriff der drei anderen Fallen (R4, dieselbe Regel wie bei meinem Biene-Hinweis aus Runde 2). Für 5- bis 7-Jährige ist „Je nach Gruppe“ außerdem unklar: Gruppe wovon? Das Wort „-tiere“ zeigt immerhin, dass es eine Tier-Antwort ist, darum schadet es auf Entdecker kaum. | Jetzt behalten. In Paket 2 „Je nach Gruppe verschiedene Beutetiere“ beim Dromedar zusammen mit der Biene tauschen. Bitte ins BACKLOG: „Dromedar E und Biene E: Oberbegriff ‚Je nach Gruppe …‘ steht neben eigenen Unterbegriffen (R4).“ |

**Im Zusammenhang gegengelesen (übernommene Stellen):** Der Tipp und die Profi-Denkfrage wiederholen sich nicht. Der Tipp-Satz „Große Tiere fressen nicht immer großes Futter“ lenkt beim Eisbären bewusst Richtung Plankton. Das ist ehrlich („nicht immer“) und macht die Falle zu echtem Wissen, also kein Fehler. Die Auflösungen von Jaguar, Eisbär und Gepard („Zähl mal mit!“) beißen sich mit keiner neuen Falle.

**Nebenfund (Kein Bestandsschutz), Karte `animal-whale-shark`:** Die Futterzeile „Kleine Tiere im Plankton“ wird vorgelesen. Erklärt wird „Plankton“ aber erst in `more`, und Absatz 1 sagt nur „winzige Nahrungsteilchen“. Kinder, die nach „passt zu: Walhai“ auf die Karte schauen, finden die Erklärung also nicht oben. Vorschlag für `paragraphs[0]`, Satz 2: „Mit seinem großen Maul sammelt er Plankton. Das sind winzige Lebewesen, die im Wasser treiben.“ (7 und 8 Wörter). Dann `more[0]` kürzen auf „Ein großes Tier kann von sehr kleiner Nahrung leben.“ Die Fakten prüft der `fakten-pruefer` (sie entsprechen dem heutigen `more`-Satz).

**Unsicher:** Ob das „klein“-Muster beim Eisbär P (Nr. 1 b) messbar ist, weiß ich nicht. Das kann nur der `stufen-pruefer` messen. Ob Kinder nach der Nahrungskette auf der Seite (Phytoplankton, Krill, Blauwal) „über Ecken“ denken (Robbe frisst Fisch, Fisch frisst Plankton), halte ich für selten, ich kann es aber nicht belegen.

#### Ideen

1. **Oberbegriff-Fallen markieren und testen.** Anlass: „Je nach Gruppe verschiedene Beutetiere“ (Dromedar, früher Biene) und „Kleine Tiere“ sind Oberbegriffe. R4 prüft bisher kein Test. Vorschlag: eine kleine Liste `oberbegriffe` in `app/world-game-tier-fallen.json` (z. B. „Je nach Gruppe verschiedene Beutetiere“: Tier, „Kleine Tiere“: Tier) und ein Unit-Test. Er schlägt an, wenn eine Liste neben einem Oberbegriff noch eine Falle derselben Art führt.
2. **Unbekannte Wörter aus Futtertexten auf der Besitzer-Karte oben erklären.** Anlass: „Plankton“ (Walhai) wird erst in `more` erklärt, „Kaimane“ wurde erst in dieser Runde erklärt. Vorschlag: Jedes Fremdwort in einer Futterzeile (`animal.diet`) wird in den `paragraphs` derselben Karte erklärt, weil „passt zu: <Tier>“ Kinder genau dorthin schickt. Einmal alle Futterzeilen durchsehen (rund 60), das passt gut in Paket 2.

#### Für meine Anleitung

1. **Fallen sind wörtliche Futtertexte anderer Tiere.** Man kann sie nur tauschen, nicht umformulieren (sonst stimmt „passt zu: <Tier>“ nicht mehr). Das fehlte in der Anleitung. Ohne den Satz schlägt man leicht Umformulierungen vor, die nicht gehen.
2. **R4 auch in der Lesart „Wort unbekannt“ prüfen:** Ein Fachwort, das Kinder nicht kennen, fällt beim Lesen weg („Kleine Tiere im Plankton“ wird zu „Kleine Tiere“). Danach prüfen, ob eine andere Falle in der Liste jetzt eine Teilmenge ist. Dazu zählen, wie oft ein Wort, das der Tipp bewusst vermeidet (z. B. „klein“), in einer einzelnen Liste vorkommt.

## Fakten

Bericht des `fakten-pruefer` (opus / high), eingegangen am 30.11.2026 gegen 18:45 Uhr.

Fakten-Nachprüfung 2 (letzte Runde) zum Fleisch-Paket 1, Tierspiel „Wer frisst was?“

Gelesen habe ich `docs/fehler-nicht-wiederholen.md`, meinen Bericht aus Runde 2 und die Entscheidung in `/home/user/wunderkompass/docs/entwurf/2026-11-30-fleisch-paket-nachpruefung-1.md` sowie die Messkopie `fleisch-v6`. Geändert habe ich nichts. Meine Arbeitsdateien liegen unter `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/fakten-r3/`.

**Kurz:** Es gibt einen blockierenden Fund. Beim Dromedar stimmt die Falle „Krebse, Fische und andere kleine Meerestiere“ halb, und das belegt seine eigene Kartenquelle (SDZ: „they even eat fish“). Die Knochen aus dem Hinweis der Stufen-Prüfung betreffen dagegen keine Falle. Alle anderen geprüften Stellen stimmen.

**1. Eisbär P „Kleine Tiere im Plankton“**
- **Urteil:** stimmt, die Falle ist sicher falsch. Ich finde sie auch nach Kinderwissen nirgends halb wahr.
- **Beleg:**
  - WWF DE (ganze Seite gelesen), https://www.wwf.de/themen-projekte/artenlexikon/eisbaer/: Das ganze Nebenfutter heißt dort „An Land … selten auch Moschusochsen, Rentiere, kleine Nagetiere, Seevögel, Schalentiere und Fisch … Eiern, Seetang, Beeren und andere Pflanzenteile sowie Müll“, dazu Aas von Walen. Plankton, Krill, Quallen und Zooplankton kommen auf der Seite nicht vor.
  - SDZ, https://animals.sandiegozoo.org/animals/polar-bear: „eat just about anything, if they have the opportunity … walrus, caribou, beached whales, grass, and seaweed“. Auch hier gibt es kein Plankton.
  - Russell 1975, https://journalhosting.ucalgary.ca/index.php/arctic/article/download/65875/49789/186508, S. 125: Unter den Meerestieren stehen nur Tiere vom Boden: „Mussels … sea urchins … tunicates (Ascidiacea)“. Keine Krebschen und keine Quallen.
  - Gormezano und Rockwell 2013, BMC Ecol, https://www.ebi.ac.uk/europepmc/webservices/rest/PMC3923008/fullTextXML: kein Plankton. Ihre zweite Studie, Ecol Evol 2013 (https://www.ebi.ac.uk/europepmc/webservices/rest/PMC3797495/fullTextXML), nennt als Meerestiere nur „Asteroidea (sea stars) 1 … Mytilus edulis 4“.
  - Eine Suche nach Zooplankton, Flohkrebsen und Quallen bei Eisbären ergab keinen Treffer.
- Die Falle gehört dem Walhai (Kartenzeile „Kleine Tiere im Plankton“). Auch in dieser Bedeutung (Krill, Fischeier, winzige Tiere im Wasser) frisst der Eisbär nichts davon.
- **Vorschlag:** keiner.

**4. Bengaltiger-Auflösung**
- **Urteil:** stimmt.
- **Beleg:** WWF DE, https://www.wwf.de/themen-projekte/artenlexikon/bengal-tiger: „Biss in den Nacken oder in die Kehle des Beutetieres“. Duden: Nacken ist „hinterer Teil des Halses“ (https://www.duden.de/rechtschreibung/Nacken), Kehle ist der „vordere … Teil des Halses“ (https://www.duden.de/rechtschreibung/Kehle). „Hals“ deckt also beides.
- Satz 2 „Er bleibt gut versteckt, bis er ganz nah an der Beute ist.“ passt zu WWF: „auf ausreichend Deckung angewiesen … schleichen sie sich möglichst nah an ihre Beute heran“. Den „kurzen, finalen Sprint“ lässt der Text weg. Das ist erlaubt verkürzt und macht nichts falsch.
- Satz 1 passt auch, WWF: „Präferenz für große Beutetiere“.
- **Vorschlag:** keiner.

**5. Eisbär-Auflösung „Fische fängt er nur selten.“**
- **Urteil:** stimmt.
- **Beleg:**
  - WWF DE (Kartenquelle) zählt Fisch zu „selten auch“.
  - Russell 1975: „Remains of fish were found in one scat. Only in Labrador have polar bears been known to consume fish in quantity“ (das ist eine Beobachtung von 1778).
  - Gormezano und Rockwell 2013 (Ecol Evol): Fisch in 2 Kotproben, 0,3 %.
  - Einzelne Eisbären können durchaus fischen (Dyck und Romberg 2007, dort zitiert). „Nur selten“ ist darum genau richtig, „nie“ wäre falsch.
- Die Sätze 1 und 2 decken sich mit WWF („Löcher … bis ein Beutetier zum Luftholen auftaucht“, „besonders fetthaltigen Beutetieren“) und SDZ.
- **Vorschlag:** keiner.

**6. Jaguar-Kartenzeile „Kaimane sind mit Krokodilen verwandt, Wasserschweine mit Meerschweinchen.“**
- **Urteil:** stimmt.
- **Beleg:**
  - Wikipedia DE, https://de.wikipedia.org/wiki/Kaimane: „Die Kaimane (Caimaninae) sind eine Unterfamilie der Alligatoren (Alligatoridae) innerhalb der Krokodile (Crocodylia).“ Für Kaimane ist „verwandt“ also eher zurückhaltend, aber nicht falsch.
  - SDZ (https://animals.sandiegozoo.org/animals/capybara): „the capybara is a rodent, closely related to cavies and guinea pigs“.
  - ADW (https://animaldiversity.org/accounts/Hydrochoerus_hydrochaeris/): „Family Caviidae“.
- Eine Fehlvorstellung entsteht nicht. Der Satz räumt sogar die Fehlvorstellung „Wasserschwein = Schwein“ auf.
- **Vorschlag:** keiner.

**7. Gepard E „Eukalyptusblätter“**
- **Urteil:** stimmt, die Falle ist sicher falsch.
- **Beleg:** Smithsonian, https://nationalzoo.si.edu/animals/cheetah: „Cheetahs are carnivorous“.
- **Vorschlag:** keiner.

**8. Dromedar E-Fallen**
- **„Zebras und Gnus“:** stimmt, sicher falsch. ADW, https://animaldiversity.org/accounts/Camelus_dromedarius/: „Dromedaries are herbivorous“. Wenn Kamele Knochen kauen, wie die Stufen-Prüfung anmerkte, ist das kein Fressen von Zebras. In beiden Kartenquellen steht dazu nichts.
- **„Vor allem Insekten“:** stimmt, sicher falsch (ADW wie oben, „Primary Diet: herbivore“).
- **„Je nach Gruppe verschiedene Beutetiere“:** stimmt, sicher falsch. Das Dromedar jagt keine Beute.
- **„Krebse, Fische und andere kleine Meerestiere“: halb stimmend, muss raus (blockierend).**
  - Beleg: SDZ (Kartenquelle des Dromedars), https://animals.sandiegozoo.org/animals/camel, Abschnitt „Habitat and Diet“: „These tough but flexible lips can break off and eat vegetation such as thorns or salty plants; they even eat fish.“
  - Gegenprobe: An den Küsten Omans und Jemens füttert man Kamele seit Jahrhunderten mit getrockneten Sardinen. Das berichten Ibn Battuta und Worthington 1946 (https://fishconsult.org/?p=8952: „foddered to a large extent on dried sardines“) und Oman Observer (https://www.omanobserver.om/article/60894/Features/camel-milk-superfood). Diese drei sind nur Berichte, aber die Kartenquelle allein reicht schon.
  - Der Satz in der Entscheidung (Nr. 8) „Alle Fallen sind beim Pflanzenfresser Dromedar sicher falsch“ stimmt darum nicht.
- **Vorschlag:** Ersetzen durch **„Vor allem Robben“**. Die Falle ist sicher falsch, bleibt eine Meeres-Falle und ist „deutlich anders“. Ersatz zweiter Wahl: **„Kaimane und Gürteltiere“**. „Ameisen und Termiten“ wäre auch sicher falsch, stünde aber neben „Vor allem Insekten“ (zweimal Insekten). Die Messwerte prüft der `stufen-pruefer`.
- **Beim Dromedar nie als Falle:** alles mit Fisch („Fische, Vögel und auch tote Tiere“, „Fisch und Meerestiere“, „Vor allem kleine Fische“ nur mit Vorsicht), außerdem alles mit Pflanzen ohne „vor allem“.

**Nebenhinweis (Kein Bestandsschutz, nicht im Auftrag, nicht fertig geprüft):** Dromedar P hat „Eukalyptusblätter“ und „Algen und Zooplankton“. Verwilderte Dromedare in Australien fressen laut Berichten über 80 % der Pflanzenarten vor Ort (https://www.agric.wa.gov.au/pest-mammals/feral-camel, laut Suchtreffer). Ob Eukalyptus dazugehört, habe ich nicht belegt. Für Seetang bei Kamelen an der Küste habe ich nicht gesucht. Beides sollte in Paket 2 kurz geprüft werden.

**Quellenlage:** Die Kartenquellen (WWF DE, SDZ, ADW, Smithsonian) tragen alle geprüften Auflösungen. Den Ausschlussgrund beim Dromedar liefert die eigene Kartenquelle SDZ. Beim Eisbär sind Russell 1975 und die beiden Gormezano-Studien stärker als die Zoo-Seiten.

**Nicht geprüft:**
- Knochenkauen bei Kamelen mit einer Quelle: nicht gesucht, weil es keine Falle betrifft.
- Eukalyptus und Seetang beim Dromedar: siehe Nebenhinweis.
- Ob „Hals“ und „Plankton“ für Kinder verständlich sind: Fach der `kinder-redaktion`.

**Ideen**
1. **Fallen von selbst gegen den Text der Kartenquellen abgleichen:** ein Skript, das die Kartenquellen jedes Tieres als Text zwischenspeichert und die Hauptwörter jeder Falle (fish/Fisch, crab/Krebs, insect/Insekt, seal/Robbe, plankton …) darin sucht. Ein Treffer heißt: Ein Mensch muss draufschauen. Anlass: Das „they even eat fish“ beim Dromedar stand in der Kartenquelle und ging durch eine Entscheidungsrunde. Ein Wortabgleich hätte es gefunden.
2. **Dromedar-Kartenzeile „Nahrung: Gräser und andere Pflanzen“ prüfen.** ADW: „Dromedaries primarily browse, with shrubs and forbs composing up to 70% of their diet“, außerdem müsse ein Drittel salzige Pflanzen sein. Die Zeile stellt Gras voran, obwohl Sträucher die Hauptsache sind. Ein Vorschlag zur Prüfung durch die `kinder-redaktion`: „Vor allem Sträucher, dazu Gräser und salzige Pflanzen.“

**Für meine Anleitung**
1. **Auch beim reinen Pflanzenfresser** den ganzen Futterabsatz der Kartenquellen nach Tierfutter durchsuchen („even eat“, „also eat“, „occasionally“). Ein „ist Pflanzenfresser, also sind alle Tier-Fallen sicher falsch“ ist kein Beleg. Anlass: SDZ Kamel, „they even eat fish“.
2. **Eigentümer einer Falle schnell finden:** Den Fallentext in `app/world-catalog.json` suchen (Feld `diet` oder Kartenzeile „Was frisst es?“ / „Nahrung“). So lässt sich die Falle nach Weg A in ihrer eigenen Bedeutung lesen („Kleine Tiere im Plankton“ gehört dem Walhai, „Krebse, Fische und andere kleine Meerestiere“ dem Gemeinen Tintenfisch).

Quellen:
- https://www.wwf.de/themen-projekte/artenlexikon/eisbaer/
- https://animals.sandiegozoo.org/animals/polar-bear
- https://journalhosting.ucalgary.ca/index.php/arctic/article/download/65875/49789/186508
- https://pmc.ncbi.nlm.nih.gov/articles/PMC3923008 (gelesen über Europe PMC)
- https://pmc.ncbi.nlm.nih.gov/articles/PMC3797495 (gelesen über Europe PMC)
- https://www.wwf.de/themen-projekte/artenlexikon/bengal-tiger
- https://www.duden.de/rechtschreibung/Nacken
- https://www.duden.de/rechtschreibung/Kehle
- https://de.wikipedia.org/wiki/Kaimane
- https://animals.sandiegozoo.org/animals/capybara
- https://animaldiversity.org/accounts/Hydrochoerus_hydrochaeris/
- https://nationalzoo.si.edu/animals/cheetah
- https://animaldiversity.org/accounts/Camelus_dromedarius/
- https://animals.sandiegozoo.org/animals/camel
- https://fishconsult.org/?p=8952
- https://www.omanobserver.om/article/60894/Features/camel-milk-superfood
- https://theculturetrip.com/asia/oman/articles/experience-eating-local-dhofar-oman
- https://www.agric.wa.gov.au/pest-mammals/feral-camel

## Stufen

Bericht des `stufen-pruefer` (opus / high), eingegangen am 30.11.2026 gegen 18:43 Uhr.

### Stufen-Nachprüfung 2 (letzte Runde): Fleisch-Paket 1, „Wer frisst was?“

Im Repository habe ich nichts geändert. Gemessen habe ich mit `messen-mit-r7.cjs`, `je-tier.cjs` und `kind-wasser.cjs` (mit „kaiman“) auf `fleisch-basis`, `fleisch-v5` und `fleisch-v6`. Die Kopie `fleisch-v6` stimmt Liste für Liste und bei jedem `diet` mit `entwurf.json` überein, ich habe 0 Abweichungen gefunden. Meine eigenen Dateien liegen nur im Scratchpad:
- Probe-Kopie: `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/stufen-r3/` (Eisbär P mit „Krill“)
- Skript: `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/klein-muster.cjs` (findet die Antwort, der als einziger ein Wort fehlt, das alle Fallen haben)

#### Kurz
Alle deine Zahlen stimmen. Beim Eisbären auf Profi rate ich, „Kleine Tiere im Plankton“ durch **„Krill“** zu ersetzen. Die Plankton-Falle schließen Kinder eher über die Größe aus (K). Außerdem bringt sie ein neues Wortmuster mit „klein“. Mit „Krill“ ist beides weg, und die Längen werden besser (0/0/0). Blockierend ist nichts.

#### 1. Eisbär Profi: Einteilung der Fallen

| Falle | Einteilung | Begründung |
|---|---|---|
| Zebras und Gnus | K | Warm und Afrika gegen Eis, das wissen auch Entdecker. |
| Vor allem kleine Antilopen | K | Savanne. Wer „Antilope“ nicht kennt, rät, schließt aber nichts falsch aus. |
| Vor allem kleine Fische | W | Echte Fehlvorstellung („Eisbären fangen Fische“), die Auflösung räumt sie jetzt auf. |
| Kleine Tiere im Plankton | **eher K** | siehe unten |

**Warum Plankton eher K ist:** Ohne Tipp liest ein Kind „Kleine Tiere im Plankton“ als krümelgroßes Futter. Der Eisbär ist für Kinder ein großer Jäger mit Zähnen und Pranken, damit fällt die Antwort weg. Der Satz „Große Tiere fressen nicht immer großes Futter“ macht sie nur für Kinder glaubhaft, die den Tipp öffnen. Auf Profi erscheint er aber nur auf Wunsch (`worldGameHint`, gleicher Text für alle Stufen). Deine Begründung in Nr. 1 („darum nicht über die Größe auszuschließen“) gilt also nur mit geöffnetem Tipp. Zum Vergleich: „Muscheln“ in v5 war W.

**Entdecker-Niveau:** In der Runde {Zebras, Antilopen, Plankton} ist Plankton die einzige Falle, die Wissen bräuchte. Das sind **25 %** der Eisbär-Profi-Runden (v5: 0 %). Der Eisbär liegt damit wie Löwe und Gepard (B1).

**Neues Ratemuster:** Drei von vier Fallen enthalten jetzt „klein“ (Antilopen, Plankton, Fische). In der Runde {Antilopen, Plankton, Fische} ist „Vor allem Robben“ die einzige Antwort ohne „klein“, das sind wieder 25 %. Gemessen über alle Profi-Runden mit Auffälligkeit dieser Art: 2,9 % in v5, 4,4 % in v6. Neu ist nur der Eisbär, Walross und Hummer („allem“) waren schon vorher da. Zusammen hat damit bis zu die Hälfte der Eisbär-Runden eine Abkürzung.

**Bessere Meeres-Falle:** Vorschlag im Wortlaut: `["Zebras und Gnus","Vor allem kleine Antilopen","Krill","Vor allem kleine Fische"]`

Gemessen in `stufen-r3`:
- Eisbär P: L 0 / K 0 / Form 0 (vorher 0/25/0).
- In jeder Runde steht eine Meeres-Falle („Krill“ oder „Fische“).
- „Robben“ ist nie mehr die einzige Antwort ohne „klein“.
- Profi gesamt: kürzeste 13,2 → 11,8 %, L und Form unverändert. Krill wird 3× genutzt (höchste Nutzung bleibt 8), Kinderlogik Wasser bleibt bei 12,5 %.

Krill ist W, auch für Kinder, die das Wort kennen: Sie verbinden es mit Eis, Pinguinen und Walen. Der Kommentar über dem Tipp (`app/world-game-support.mjs`, über `food:`) belegt das: „am Meer, auf dem Eis“ führte Kinder beim Eisbären zu Krill. Wer das Wort nicht kennt, kann es nicht ausschließen.

Dein Einwand („zu kurz“) wiegt aus meiner Sicht leichter. Dass die richtige Antwort nie die kürzeste ist, nutzt kein Kind als Regel. Dagegen ist „große Antwort fürs große Tier“ eine echte Kinderregel. Krill steht nicht in der Fakten-Liste „Nie als Falle“. In der Basis stand Krill schon bei Eisbär P. Die Fakten-Kurzprüfung braucht es trotzdem (Eisbär und Krill).

Die anderen Meeres-Texte im Vorrat scheiden aus, so wie du schreibst. „Meerestiere“, „Kleine Wassertiere“ und „Fisch und Meerestiere“ stehen nicht wörtlich in der Fakten-Liste. Sie stimmen aber halb, denn auch Robben und Fische sind Meeres- und Wassertiere (R4).

#### 2. Nachmessung der Gesamtwerte und je Tier

| Wert | deine Zahl | gemessen |
|---|---|---|
| Entdecker L/K/Form, Basis → v5 → v6 | 25,2 → 26,3 → 27,0 / 15,8 → 14,7 → 14,7 / 31,0 → 33,6 → 31,9 | stimmt |
| Profi L/K/Form | 2,8 → 5,9 → 5,9 / 15,3 → 13,2 → 13,2 / 26,4 → 26,5 → 26,5 | stimmt |
| Profi: kein Text ab 60 %; höchste Nutzung | 9 → 8 → 8 | stimmt |
| Wasser Profi / Entdecker, v5 = v6 | 12,5 / 9,7 | stimmt |
| Gepard E | 33/0/33 | stimmt |
| Dromedar E | 17/17/17 | stimmt |
| Eisbär P | 0/25/0, „wie vorher“ | stimmt |

Zwei Sätze sollten ergänzt werden (Fehlerliste, Zeile 56):
- **Profi-Menge nennen:** Basis 18 gespielte Tiere, v5 und v6 17 (die Spinne ist „Profi vorerst nicht“).
- **Wasser-Zeile ohne Vorher-Wert:** Gegen die Basis ist das ein Anstieg. Vorschlag: „Kinderlogik Wasser (mit „kaiman“): Profi 5,6 % (9 Landtiere) → 12,5 % (6 Landtiere), Entdecker 7,4 % (26) → 9,7 % (24). Der Anstieg kommt vom Gepard P (25 %) und auf Entdecker von Biene, Okapi und Monarchfalter (je 17 %).“
  - Profi in Summen gerechnet: Basis Löwe und Ameisenigel, zusammen 50 Punkte auf 9 Tiere. v6 Löwe, Gepard und Ameisenigel, zusammen 75 Punkte auf 6 Tiere.
  - Jaguar, Eisbär und Spinne fallen aus der Menge.

Achtung beim Nachmessen: `laenge.cjs` beachtet „Profi vorerst nicht“ **nicht**. Es zeigt für die Basis Profi 22,9 % statt 2,8 %. Die Gesamtwerte stammen richtig aus `messen-mit-r7.cjs`.

#### Tabelle je Tier (L/K/Form in %)

| Tier | Stufe | vorher | neu | Urteil | Vorschlag |
|---|---|---|---|---|---|
| Eisbär | P | 0/25/0 (v5, Muscheln) | 0/25/0 | Zahlen gleich. Plankton eher K: 25 % Runden auf Entdecker-Niveau, 25 % mit dem „klein“-Muster | `["Zebras und Gnus","Vor allem kleine Antilopen","Krill","Vor allem kleine Fische"]` → 0/0/0 |
| Gepard | E | 0/0/33 (v5) | 33/0/33 | ok. Längste und einzige Form fallen in dieselbe Runde, beide Pflanzenfallen sind jetzt konkrete Pflanzen | – |
| Dromedar | E | 17/17/100 | 17/17/17 | gut. Alle Fallen sind beim Pflanzenfresser sicher falsch, kein Wort der eigenen Tiergruppe mehr | – |

#### 3. Neue Ratemuster durch die drei Listen
- **Eisbär P:** das „klein“-Muster (oben). Es ist das einzige neue.
- **Gepard E und Dromedar E:** keine neuen Muster. „Zebras und Gnus“ kommt auf Entdecker jetzt 1× richtig (Löwe) und 2× als Falle vor (Biene, Dromedar), Quote etwa 50 %. Unkritisch.

#### Unsicher
- Ob 8- bis 10-Jährige „Plankton“ ohne Tipp über die Größe ausschließen und ob sie „Krill“ kennen, ist meine Einschätzung und keine Messung. Klären können das nur echte Kinder.
- Eisbär und Krill (Fakten), und ob Krill überhaupt in der Arktis vorkommt, prüft der `fakten-pruefer`.

#### Ideen
1. **Untere Grenze für Längen auf Profi.** Die richtige Antwort ist nur in 5,9 % der Runden die einzige längste und in 13,2 % die einzige kürzeste, Zufall wären je etwa 25 %. In rund 81 % der Runden liegt sie also in der Mitte. Ein Kind, das die längste und die kürzeste streicht, trifft dann mit etwa 40 % statt 25 %. Das Muster stand schon in der Basis (2,8/15,3). Vorschlag: In `tests/tier-fallen-muster.test.mjs` zusätzlich eine untere Grenze (z. B. je mindestens 10 %), oder den Anteil „richtige liegt in der Mitte“ messen.
2. **Messung für die Antwort ohne das gemeinsame Fallenwort** (`klein-muster.cjs`) in `messen-mit-r7.cjs` aufnehmen. Anlass: Das „klein“-Muster beim Eisbären hat keines der vorhandenen Skripte gesehen, weil die Wort-Quote nur Wörter zählt, die in einer einzigen Antwort stehen.

#### Für meine Anleitung
1. Tipps erscheinen auf Profi und Experte nur auf Wunsch (`worldGameHint` in `app/world-game-support.mjs`). Bei der K/W-Einteilung nicht annehmen, dass ein Kind den Tipp gelesen hat.
2. Gesamtwerte nur mit `messen-mit-r7.cjs` messen, denn `laenge.cjs` beachtet „Profi vorerst nicht“ nicht. Bei Mittelwerten immer die Basis und die Menge (Zahl der Tiere) mitnennen, auch bei `kind-wasser.cjs`.

## Entscheidung

Claude, 30.11.2026, nach allen drei Berichten. Es gibt keine weitere Runde. Gebaut wird die vierte Fassung mit
[entscheidung-3.cjs](2026-11-30-fleisch-paket-1/entscheidung-3.cjs) aus der dritten (Commit `e927573`), gemessen auf einer
frischen Kopie, die nur mit `anwenden.cjs` aus dieser Fassung gebaut ist.

| Nr. | Befund | Entscheidung | Grund und Messung |
|---|---|---|---|
| 1 | Stufen Nr. 1, Kinder Nr. 1 (b): Eisbär P „Kleine Tiere im Plankton“ ist ohne Tipp eher K, und drei von vier Fallen hätten „klein“ | **„Krill“** statt „Kleine Tiere im Plankton“ | Der Tipp erscheint auf Profi nur auf Wunsch, die Begründung aus Nachprüfung 1 trug also nicht. Krill ist W und bricht das „klein“-Muster. Fakten: Auch Krill und Plankton frisst der Eisbär nicht (WWF DE, SDZ, Russell 1975, Gormezano und Rockwell 2013). Eisbär P 0/25/0 → **0/0/0**. Der Tausch der Antilopen (Kinder-Vorschlag) ist damit nicht nötig. |
| 2 | Fakten Nr. 8, **blockierend**: Dromedar E „Krebse, Fische und andere kleine Meerestiere“ stimmt halb (SDZ: „they even eat fish“) | **raus**, Liste neu: `["Zebras und Gnus","Ameisen und Termiten","Vor allem kleine Antilopen","Je nach Gruppe verschiedene Beutetiere"]` | Ein einzelner Tausch reicht nicht. Gemessen: „Vor allem Robben“ 50/0/50, „Kaimane und Gürteltiere“ 50/0/17, „Vor allem kleine Säugetiere“ 17/17/50 (und das ist ein Wort der eigenen Tiergruppe, Stufen B2 in Runde 1). Die richtige Antwort ist 26 Zeichen lang und eine Aufzählung. Darum eine Falle, die so lang ist („Vor allem kleine Antilopen“, 26), und eine Aufzählung statt „Vor allem Insekten“ („Ameisen und Termiten“, laut Fakten Nr. 8 sicher falsch). Dromedar E 17/17/17 → **17/0/17**. Dass die Antilopen sicher falsch sind, stütze ich auf die Fakten-Lesung beider Kartenquellen (ADW „herbivorous“, SDZ nennt als Tierfutter nur Fisch); eigens geprüft hat das der `fakten-pruefer` nicht. Nebenwirkung: „Vor allem kleine Antilopen“ steht auf Entdecker nicht mehr nur als richtige Antwort (Text-Quote 100 % → 66,7 %). |
| 3 | Kinder Nr. 8: „Je nach Gruppe verschiedene Beutetiere“ ist beim Dromedar der Oberbegriff der anderen Fallen (R4) | bleibt bis Paket 2 | Wie bei der Biene. Sie wird in Paket 2 zusammen getauscht; dabei darauf achten, dass sie die einzige lange Falle ohne Aufzählung ist (Messung oben). |
| 4 | Kinder-Nebenfund: Walhai-Karte erklärt „Plankton“ erst in `more` | Paket 2 | Gehört zur Kinder-Idee 2 (Fremdwörter aus Futterzeilen oben auf der Besitzer-Karte erklären), einmal für alle rund 60 Futterzeilen. |
| 5 | Fakten-Nebenhinweis: Dromedar P „Eukalyptusblätter“ und „Algen und Zooplankton“ | Paket 2 | Das Dromedar steht auf Profi in „Profi vorerst nicht“, kein Kind sieht die Liste heute. Erst prüfen, wenn es zurück auf Profi kommt. |
| 6 | Fakten-Idee 2: Dromedar-Kartenzeile „Gräser und andere Pflanzen“ stellt Gras voran | Paket 2, mit `kinder-redaktion` | Eine neue Futterzeile ändert die richtige Antwort, „passt zu: Dromedar“ in anderen Listen und alle Längen. Nur zusammen mit einer neuen Messung. |
| 7 | Satz in der Entscheidung zur Nachprüfung 1, Nr. 8: „Alle Fallen sind beim Pflanzenfresser Dromedar sicher falsch.“ | **berichtigt** | Er war falsch (Fakten Nr. 8). Dort steht jetzt ein Verweis hierher. |
| 8 | Stufen: Gesamtwerte ohne Menge und Wasser-Zeile ohne Vorher-Wert | übernommen | siehe „Gesamtwerte“ |

### Gesamtwerte der vierten Fassung

Gemessen mit `messen-mit-r7.cjs` (nicht mit `laenge.cjs`, das „Profi vorerst nicht“ nicht beachtet) und `kind-wasser.cjs`.

- **Entdecker** (48 Tiere): einzige längste 25,2 % (Basis) → 27,0 %, einzige kürzeste 15,8 % → 14,4 %, Form einzig 31,0 % → 31,9 %.
- **Profi** (Basis 18 gespielte Tiere, jetzt 17, die Spinne steht in „Profi vorerst nicht“): einzige längste 2,8 % → 5,9 %, einzige kürzeste 15,3 % → 11,8 %, Form einzig 26,4 % → 26,5 %. Kein Text ist ab 60 % richtig, wenn er dasteht. Höchste Nutzung eines Fallentexts 9 → 8.
- **Kinderlogik Wasser** (mit „kaiman“): Profi 5,6 % (9 Landtiere) → 12,5 % (6 Landtiere), Entdecker 7,4 % (26) → 9,7 % (24). Der Anstieg kommt vom Gepard P (25 %) und auf Entdecker von Biene, Okapi und Monarchfalter (je 17 %).
- **Je Tier:** Eisbär P 0/0/0, Dromedar E 17/0/17, Gepard E 33/0/33 (unverändert). Alle Werte je Tier halten 33 % (Entdecker) und 25 % (Profi).
- **Tests auf der Messkopie** (Teilprüfung): `tier-fallen-muster`, `world-game-learning-copy`, `welt-spiel-antworten`, `world-game-habitat-semantics`, `world-game-runde`, `ratemuster`: 65 von 65 bestanden. Die ganze Prüfkette läuft nach dem Einbau.

### Lehren (kommen in die Anleitungen und nach `docs/fehler-nicht-wiederholen.md`)

- **Pflanzenfresser heißt nicht „alle Tier-Fallen sicher falsch“** (Fakten): Den ganzen Futterabsatz der Kartenquellen nach „even eat“, „also eat“, „occasionally“ durchsuchen (`fakten-pruefer`). Beim Tausch einer Falle prüft Claude zuerst die Gegenstimmen aus früheren Runden (hier: „Säugetiere“ beim Dromedar, Stufen B2), bevor ein Kandidat gemessen wird.
- **K/W ohne Tipp** (Stufen): Auf Profi steht der Tipp nur auf Wunsch. Eine Begründung, die den Tipp voraussetzt, trägt nicht.
- **Muster über ein gemeinsames Fallenwort** (Stufen, Kinder): Ein Wort in fast allen Fallen (hier „klein“) macht die eine Antwort ohne das Wort auffällig. Das zählt kein Skript; bis es eines gibt, zählt die `kinder-redaktion` solche Wörter je Liste.
- **Ein Tausch ändert Längen und Formen** (Claude): Wer eine lange Aufzählung entfernt, misst vor der Entscheidung je Tier, nicht danach.
