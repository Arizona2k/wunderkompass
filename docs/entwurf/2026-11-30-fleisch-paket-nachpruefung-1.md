# Fleisch-Paket 1: Nachprüfung (Runde 2), 30.11.2026

Geprüft wird nur, was sich seit der ersten Runde geändert hat (Entscheidung in
[Prüfung 1](2026-11-30-fleisch-paket-pruefung-1.md), zweite Fassung in
[entwurf.json](2026-11-30-fleisch-paket-1/entwurf.json)). Die Berichte stehen im Wortlaut.

## Kinder

Bericht der `kinder-redaktion` (opus / high), eingegangen am 30.11.2026 gegen 18:27 Uhr.

### Nachprüfung kinder-redaktion, Runde 2: Fleisch-Paket 1

Geprüft habe ich nur die geänderten Stellen. Gelesen: `docs/fehler-nicht-wiederholen.md`, die Entscheidungstabelle in `docs/entwurf/2026-11-30-fleisch-paket-pruefung-1.md`, die zweite Fassung in `docs/entwurf/2026-11-30-fleisch-paket-1/entwurf.json` und die Messkopie (`fleisch-v5/app/` im Scratchpad). Dort habe ich die Karten von Löwe, Gepard, Tiger, Eisbär, Jaguar, Biene und Chamäleon gelesen, die `diet`-Besitzer aller Fallen, die anderen Auflösungen derselben Tiere und `worldGameWrongFeedback`. Die Grenzen im Test `tests/world-game-learning-copy.test.mjs` (Zeile 226 ff.) habe ich gegen meine Vorschläge geprüft. Geändert habe ich nichts.

#### Gesamteindruck: **gut**

Die neuen Auflösungen sind kurz, warm und klar gebaut (alle Sätze haben 5 bis 12 Wörter). Tiger und Jaguar nennen jetzt den Ort, das räumt die Fallen nachträglich auf. Drei Stellen sollten trotzdem noch geändert werden:

- **Tipp:** Er bringt das Wort „klein“ zurück, das in vielen Fallen steht (mein eigener Fehler aus Runde 1).
- **Jaguar:** Sein „Panzer“ greift die neue Antwort „Kaimane“ nicht auf.
- **Eisbär:** Die Falle „Fische“ trifft eine verbreitete Fehlvorstellung von Kindern, und die Auflösung räumt sie nicht auf.

Blockierend ist nichts.

#### Befunde

| Nr. | Stelle | Befund | Vorschlag (genauer Wortlaut) |
|---|---|---|---|
| 1 | Jaguar, Antwort „Kaimane und Gürteltiere“ | Im Spiel geht das. „Gürteltiere“ zeigt durch „-tiere“, dass es um Tiere geht. Profi spielen Kinder ab 8, und beim Okapi auf Entdecker ist es nur eine Falle. | (keine Änderung im Spiel) |
| 1 | Jaguar, Kartenzeile „Was frisst es?“ | „Kaimane“ kennen 5- bis 7-Jährige kaum. Die Karte ist aber der Ort, an dem das Kind das Wort der richtigen Antwort lernt, und dort fehlt jede Erklärung. Bei „Wasserschweine“ denken Kinder an ein Schwein. Es ist aber ein Nagetier. Mit dem Meerschweinchen kommt ein Tier dazu, das Kinder kennen. „Kurzfassung vorlesen“ liest die Zeile mit, die Erklärung wird also auch vorgelesen. | „Sie fressen viele verschiedene Tiere, zum Beispiel Kaimane, Gürteltiere und Wasserschweine. Kaimane sind mit Krokodilen verwandt, Wasserschweine mit Meerschweinchen.“ (Satz 2 hat 8 Wörter. Prüfen muss das der `fakten-pruefer`.) Merken: „Hirsche und Wildschweine“ darf nie eine Falle beim Jaguar werden. Kinder lesen dann „Wasserschwein = Schwein“, und laut Fakten gehören Wildschweine ohnehin zu seiner Beute. Heute steht die Falle dort nicht. |
| 4/5 | „Als erwachsenes Tier vor allem Pflanzen“ (Gepard E, Eisbär E) | Lesbar: 6 bekannte Wörter, kein Komma, beim Vorlesen kein Problem. Für Kinder ab 8, die allein lesen, ist es eine zweizeilige Taste. Die Antwort fällt auf (39 Zeichen gegen 6 bis 26), ist aber falsch. Wer „die ausführliche Antwort stimmt“ rät, landet bei „Pflanzen“, und genau diese Unterscheidung lehrt Entdecker. Nach Kinderwissen stimmt sie nirgends halb. Die Rückmeldung „passt zu: Grüne Meeresschildkröte“ ist lehrreich. **Behalten.** | – |
| 4/21 | Gepard E, ganze Liste | Nr. 21 sagt: „der Gepard hat jetzt einen“ Pflanzen-Oberbegriff. Das stimmt nicht. „Gräser und andere Pflanzen“ und „Als erwachsenes Tier vor allem Pflanzen“ nennen beide „Pflanzen“. Das Kind sieht also wieder zweimal fast dasselbe, wie vorher mit „Vorwiegend Pflanzen“ (R4 nach Kinderlogik). Nicht blockierend, weil alle Fallen falsch sind. | „Gräser und andere Pflanzen“ ersetzen durch „Eukalyptusblätter“: `["Eukalyptusblätter","Als erwachsenes Tier vor allem Pflanzen","Bambus"]`. Längen und Form misst der `stufen-pruefer`. Ausweichtext: „Nektar und Pollen“, dann ist die Liste gleich der des Eisbären. |
| 11 | Biene E „Zebras und Gnus“ | Für Kleine in Ordnung. 5- bis 7-Jährige lachen darüber und fühlen sich nicht veralbert, und die Antwort ist eindeutig falsch. Zusammen mit „Vor allem Robben“ stehen aber zwei unsinnige Riesenbeuten in der Liste. In etwa der Hälfte der Runden erscheinen beide, dann ist die Aufgabe sehr leicht. Das war sie aber vorher schon („Biene und Blüte“). Die Falle ist besser als „Insekten“ (das Wort der eigenen Tiergruppe). Leicht verletzt ist Prüfpunkt 7 („Fallen sind plausibel“). **Behalten.** | Für Paket 2: Eine glaubhafte Falle wäre eine Wespen-Verwechslung, z. B. „Kleine Tiere“ (Grasfrosch). Das geht erst, wenn „Je nach Gruppe verschiedene Beutetiere“ wegfällt, sonst steht ein Unterbegriff neben einem Oberbegriff (R4). |
| 12 | Auflösung Löwe | Gut: 8, 9 und 8 Wörter, das Subjekt bleibt gleich. „kommen … auf die Beute zu“ ist Alltagssprache. Die Sätze wiederholen fast die Absätze 1 und 2 der Karte. Im Spiel festigt das, ein doppeltes Vorlesen entsteht nicht. | keine Änderung |
| 13 | Auflösung Gepard | Gut. „flink“ zeigt nebenbei, dass Antilopen Tiere sind, die laufen. | Kann: am Ende „Zähl mal mit!“ anhängen (163 Zeichen, keine zweite Zahl). Nicht „Zähl bis 20“, denn eine zweite Zahl verbietet der Test. |
| 14 | Auflösung Tiger | Satz 1 nennt Asien. Das räumt Zebras und Kaimane auf und auch die verbreitete Kinderannahme „Tiger leben in Afrika“. „Kehle“ kennen Kinder schlechter als „Hals“, und „Biss in die Kehle“ wirkt beim Vorlesen drastisch (Prüfpunkt 8). Nacken und Kehle gehören beide zum Hals. | Satz 3: „Dann packt er sie mit einem Biss in den Hals.“ (10 Wörter. Prüfen muss das der `fakten-pruefer`.) |
| 15 | Auflösung Jaguar | „Damit knackt er sogar harte Panzer“ steht ohne Tier im Satz. Kleine denken dabei an den Militär-Panzer; in Runde 1 hielt ich die Lesart für klar, das korrigiere ich hiermit. Die neue Antwort „Kaimane“ greift der Satz nicht auf: Dass Kaimanhaut ein „Panzer“ ist, verbindet kein Kind. | „Der Jaguar hat einen sehr kräftigen Biss. Damit beißt er sogar durch die harte Haut von Kaimanen. Er jagt in Amerika, oft nachts aus dem Versteck.“ (7, 10 und 9 Wörter, etwa 150 Zeichen. Kein Spieltier wird genannt. Beleg in der Kartenquelle WWF CH: „beisst … durch Krokodilhaut“.) Die Zuhause-Auflösung („Viele seiner Beutetiere leben auch am Wasser“) passt jetzt gut zu Kaimanen und Wasserschweinen. |
| 16 | Auflösung Chamäleon | Gut: 9, 8 und 6 Wörter, „schießt“ statt „schnellt“. „ruhig“ und „still“ stehen nah beieinander, das stört nicht. | keine Änderung |
| 18 | Tipp `food:` | (a) Satz 1 hat 17 Wörter. Das ist mein Vorschlag aus Runde 1, ich hatte nicht gezählt. (b) **„klein wie ein Krümel“ bringt das Wort „klein“ zurück.** Laut Kommentar in `world-game-support.mjs` Zeile 146 wurde „klein“ bewusst vermieden, weil es in vielen Fallen steht („Vor allem kleine Fische / Antilopen / Säugetiere“, „Kleine wirbellose Tiere“, „Kleine Tiere“). Ein Kind verbindet das Wort aus dem Tipp mit der Falle. | „Wie groß ist das Futter? Größer als du, so groß wie deine Hand oder wie ein Krümel? Große Tiere fressen nicht immer großes Futter. Lies jede Antwort bis zum Ende.“ (5, 12, 7 und 6 Wörter, verrät nichts. Die Profi-Denkfrage „Wie kommt dieses Tier an sein Futter?“ fragt etwas anderes, sie wiederholt sich also nicht.) |
| 17/5 | Eisbär P „Vor allem kleine Fische“ (alt) und Auflösung Eisbär (alt) | „Eisbären fangen Fische“ kennen viele Kinder aus Bilderbüchern und Zeichentrick. Das ist eine **Fehlvorstellung**, keine Lesart, die stimmt. Darum ist es eine gute Falle, anders als die Antilopen beim Löwen, die ja wirklich gejagt werden. Die Auflösung muss dann aber aufräumen, und das tut sie nicht. Dazu kommt: Nach der falschen Wahl steht „passt zu: Eisvogel“ (erster Treffer im Katalog). „Eis-vogel, Eis-bär“ bestärkt die Vorstellung eher. | „Auf dem Meereis wartet der Eisbär an Löchern, wo Robben Luft holen. Robben haben viel Fett, das gibt ihm viel Kraft. Fische fängt er nur selten.“ (12, 9 und 4 Wörter, etwa 145 Zeichen. Der Satz mit der Nase fällt weg. Ob „nur selten“ belegt ist, prüft der `fakten-pruefer`: SDZ nennt keine Fische, WWF schreibt „fast ausschließlich Robben“.) |
| 5 | übrige neue Listen | Löwe P, Gepard P, Tiger P, Jaguar P, Eisbär E, Elefant E, Känguru E und Okapi E: Nach Kinderwissen stimmt keine Falle halb. Beim Jaguar wirkt „Vor allem Robben“ glaubhaft, weil die Karte „schwimmen“ sagt, ist aber sicher falsch. Gut so. Hinweis an den `stufen-pruefer`: Beim Löwen P fallen nach Kinderlogik drei Fallen schnell weg (Muscheln und Fische wegen „Meer“, Insekten wegen „Krümel“). Mit dem Tipp „größer als du“ bleibt nur „Kaimane“ als Gegenspieler zu „Zebras“. | – |

#### Vorschlag für `more` („Mehr erfahren“)

Nichts. Die Erklärung von Kaiman und Wasserschwein gehört in die Futterzeile, weil sie das Wort der richtigen Antwort erklärt.

#### Unsicher

- Ob der Unit-Test `karten-inhalt` Länge oder Satzzahl einer Steckbrief-Zeile begrenzt (zweiter Satz beim Jaguar).
- Die Fakten zu meinen Vorschlägen: „mit Krokodilen verwandt“, „Wasserschweine mit Meerschweinchen“, „Biss in den Hals“, „Fische fängt er nur selten“.
- Länge und Form beim Gepard-Tausch habe ich nicht gemessen.

#### Ideen

1. **Fallen aus Fehlvorstellungen bewusst nutzen.** Anlass: Eisbär und Fische, Tiger in Afrika, Jaguar in Afrika. Solche Fallen sind die lehrreichsten, wenn die Auflösung aufräumt. Vorschlag: In `world-game-tier-fallen.json` werden solche Fallen markiert, z. B. `fehlvorstellung: {"animal-polar-bear": "Vor allem kleine Fische"}`. Ein Unit-Test prüft dann, dass die Futter-Auflösung des Tiers ein Schlüsselwort dazu enthält (hier „Fisch“). So bleibt keine Fehlvorstellung unaufgeräumt.
2. **Kurz-Erklärer für unbekannte Tiernamen in Antworten.** Anlass: In diesem Paket kommen Gnus, Tapire, Kaimane und Antilopen dazu, und 5- bis 7-Jährige kennen keins davon. Vorschlag: Nach der Runde (oder beim Tippen auf das Wort) erscheint ein Satz in Kinderworten, z. B. „Gnus: große Antilopen aus Afrika“, später auch mit Foto. Das lehrt Wörter, ohne die Karten zu verlängern.

#### Für meine Anleitung

1. **Alle Grenzen der Tier-Auflösungen nennen**, nicht nur 180 Zeichen und 13 Wörter je Satz. Der Test verbietet auch eine zweite Zahl und den Namen jedes anderen Spieltiers am Wortanfang (Liste `KURZ`, z. B. „Schildkröte“, „Hai“, „Fuchs“). Dazu: Eigene Vorschläge zähle ich vor dem Abschicken Wort für Wort nach, auch bei Tipps ohne Testgrenze (Fund: mein Tipp hatte 17 Wörter). Bei Tipps gleiche ich jedes Wort mit dem Kommentar über dem Tipp und mit den Fallen ab (Fund: „klein“).
2. **Ablauf nach einer Antwort festhalten:** Die Auflösung (`why`) erscheint nur nach der richtigen Antwort. Nach einer falschen Antwort kommt „Deine Antwort passt zu einem anderen Tier: <Tier>. Gesucht ist aber: <Tier>.“ mit der Denkfrage je Stufe (`app/world-game-support.mjs`, ab Zeile 224). <Tier> ist der erste Treffer im Katalog, wenn mehrere Tiere denselben Futtertext haben. Das kann zu Verwechslungen führen, z. B. „Eisvogel“ beim Eisbären.

## Fakten

Bericht des `fakten-pruefer` (opus / high), eingegangen am 30.11.2026 gegen 18:29 Uhr.

Fakten-Nachprüfung Runde 2 zum Fleisch-Paket 1, Tierspiel „Wer frisst was?“

Gelesen habe ich `docs/fehler-nicht-wiederholen.md`, meinen Bericht aus Runde 1, die Entscheidungstabelle, `docs/entwurf/2026-11-30-fleisch-paket-1/entwurf.json` und die Messkopie `fleisch-v5/app/` im Scratchpad (verglichen mit der Basis `fleisch-basis`). Geändert habe ich nichts. Meine Arbeitsdateien liegen im Scratchpad unter `fakten-r2/`.

**Kurz:** Ein Fund muss vor dem Einbau behoben werden: Die Eisbär-Falle „Muscheln vom Meeresboden“ (Nr. 6) stimmt halb. Das belegt die eigene Kartenquelle (WWF DE: „Schalentiere“), dazu eine Futterstudie (Muscheln im Kot der Eisbären). Den Satz bei WWF DE hatte ich in Runde 1 übersehen, weil ich beim Eisbär nur den Futterabsatz von SDZ gelesen habe. Alles andere stimmt, teils mit kleinen Einschränkungen. Dazu kommen zwei Nebenfunde: eine veraltete Jaguar-Zeile in `content/research/animals.json` und ein anderer Wortlaut beim Tiger zwischen Entwurf und Messkopie.

| Nr. | Stelle | Urteil | Beleg (URL) | Vorschlag |
|---|---|---|---|---|
| 1a | Jaguar, richtige Antwort „Kaimane und Gürteltiere“ | stimmt | Hayward u. a. 2016, https://www.frontiersin.org/articles/10.3389/fevo.2015.00148/full: „The species that appeared most frequently in their diet (16–21%) included capybara, wild pig, caiman, collared peccary, nine-banded armadillo …“; in Tabelle 2 sind Kaimane und Gürteltiere „~“, also gefressen, so oft es sie gibt. SDZ, https://animals.sandiegozoo.org/animals/jaguar: „eat spectacled caimans“. WWF CH, https://www.wwf.ch/de/tierarten/jaguar-der-im-fliegen-jagt: „grosse Tiere wie Hirsche, Tapire oder Gürteltiere bevorzugt“, Bildunterschrift „Ein Jaguar erbeutet einen Kaiman“. | keiner |
| 1b | Jaguar, Kartenzeile „… zum Beispiel Kaimane, Gürteltiere und Wasserschweine.“ | stimmt | SDZ: „more than 85 species, including peccaries, deer, tapirs, cattle, and capybaras“. Hayward 2016: „jaguars significantly preferred capybara“. Kaimane und Gürteltiere siehe 1a. „Wasserschwein“ ist der deutsche Name des Capybaras. | Für die `kinder-redaktion`: Wasserschweine sind Nagetiere und keine Schweine. Der Name kann Kinder an Schweine denken lassen. |
| 1c | Falle „Kaimane und Gürteltiere“ bei Löwe (P), Gepard (P), Bengaltiger (P), Okapi (E) | stimmt (sicher falsch) | Kaimane leben nur in Amerika. ADW, https://animaldiversity.org/accounts/Caiman_crocodilus/: „native to northern South America, Central America, and certain parts of the Caribbean … introduced into Florida, Cuba, and Puerto Rico“. Gürteltiere ebenso: SDZ, https://animals.sandiegozoo.org/animals/armadillo: „There are 20 armadillo species in the Americas“. Löwe, Gepard und Tiger leben in Afrika und Asien (Smithsonian, WWF DE). Das Okapi frisst Pflanzen (SDZ Okapi). | Behalten. Eine kleine Gefahr nach Kinderwissen besteht nur beim Tiger: In Indien sollen Tiger vereinzelt Krokodile töten. Das habe ich nicht mit einer Quelle geprüft. Keine Auflösung darf sagen „Tiger und Löwen fressen nie Krokodile“. Die Falle ist trotzdem doppelt falsch: Kaimane sind keine asiatischen Krokodile, und in Asien gibt es keine Gürteltiere. |
| 2 | Löwe P „Muscheln vom Meeresboden“ | stimmt (sicher falsch) | Smithsonian, https://www.nationalzoo.si.edu/animals/lion: „primarily eat large animals … In times of shortage … smaller animals, from rodents to reptiles.“ Kein Beleg für Muscheln, auch nicht bei den Küstenlöwen. | keiner |
| 3 | Gepard P „Vor allem Insekten“ | stimmt (sicher falsch) | Smithsonian, https://nationalzoo.si.edu/animals/cheetah: „small antelope … the young of larger animals … game birds and rabbits“. Hayward u. a. 2006, doi 10.1111/j.1469-7998.2006.00184.x (Abstract über Crossref): „body mass range of 23–56 kg … prey outside this range are generally avoided“. | keiner |
| 4a | Gepard E „Als erwachsenes Tier vor allem Pflanzen“ | stimmt (sicher falsch) | Smithsonian: „Cheetahs are carnivorous“. | keiner |
| 4b | Eisbär E „Als erwachsenes Tier vor allem Pflanzen“ | stimmt mit Einschränkung (falsch über „vor allem“) | WWF DE (Kartenquelle), https://www.wwf.de/themen-projekte/artenlexikon/eisbaer/: „in der eisfreien Zeit von Eiern, Seetang, Beeren und andere Pflanzenteile … dennoch auf die Robbenjagd … angewiesen“. SDZ: „grass, and seaweed, none of these have been shown to provide adequate and reliable nutrition“. Aber: Im Sommer an Land fressen Eisbären oft Pflanzen. Gormezano und Rockwell 2013, https://www.ebi.ac.uk/europepmc/webservices/rest/PMC3923008/fullTextXML (BMC Ecol 13:51): Pflanzen in rund 85 % der Kotproben an Land. Russell 1975, https://journalhosting.ucalgary.ca/index.php/arctic/article/download/65875/49789/186508: „Marine algae and grasses were the foods most often eaten by bears on the mainland“. | Behalten: Übers Jahr ist die Falle klar falsch, und daneben steht „Vor allem Robben“. Keine Falle ohne „vor allem“ wie „Gräser“, „Beeren“ oder „Seetang/Algen“ beim Eisbär, die wären halb richtig. |
| 5 / 6 | Eisbär P „Muscheln vom Meeresboden“ | **halb stimmend, raus** | WWF DE (Kartenquelle): „An Land umfasst das Beutespektrum der Eisbären selten auch Moschusochsen, Rentiere, kleine Nagetiere, Seevögel, Schalentiere und Fisch.“ Russell 1975 (Arctic 28:117–129, Link oben), S. 125: „Mussels (Mytilus edulis) and sea urchins … were common in James Bay scats … Bears possibly retrieve marine invertebrates by diving for them“, dazu „15 per cent of James Bay scats“. | Ersetzen. Sicher falsch wären „Eukalyptusblätter“ oder „Vor allem Insekten“. Insekten hat Russell nur in Spuren gefunden, darum nur mit „vor allem“. **Nie als Falle beim Eisbär:** Schalentiere/Muscheln/Krebse, Fisch ohne „vor allem“, Seetang/Algen (also auch „Algen und Zooplankton“), Beeren/Gras, Vögel/Eier, Rentiere (also „Hirsche und Wildschweine“), Aas/Wale, Insekten ohne „vor allem“, „Früchte, Blätter und auch Insekten“. |
| 8 | Papageitaucher P „Muscheln vom Meeresboden“ | stimmt mit Einschränkung (kein Beleg für Muscheln gefunden), **bleibt** | Harris u. a. 2015, Ibis 157:468, https://www.jenskjeld.info/artikler/N510740PP.pdf (Abstract, Wintermagen von 176 Vögeln): „20 species of fish, six species of crustacea and single species of polychaete, chaetognathid and squid“. Die „mollusks“ bei Audubon sind dort also Tintenfische, keine Muscheln. Audubon (Kartenquelle), https://www.audubon.org/field-guide/bird/atlantic-puffin: „does most foraging within 50 ft of the surface“. | Bleibt. Eine Studie mit Muscheln vom Meeresboden habe ich nicht gefunden (drei Suchen, eine Studie gelesen). Nie „Tintenfische“ oder „Weichtiere“ als Falle beim Papageitaucher. |
| 7a | Auflösung Löwe | stimmt | Smithsonian: „Females … are the primary hunters, although males will sometimes join“; „several lions may stalk prey from different angles“; „large animals … such as zebra“. | keiner („sogar“ ist vertretbar) |
| 7b | Auflösung Gepard | stimmt | Smithsonian: „the world’s fastest land mammal“; „creep within 100 yards … before the final acceleration. Full sprints last about 20 seconds.“ | keiner |
| 7c | Auflösung Bengaltiger | stimmt mit Einschränkung (Satz 2), nicht blockierend | WWF DE, https://www.wwf.de/themen-projekte/artenlexikon/bengal-tiger: Verbreitung „Indien, Nepal, Bhutan und Bangladesch“ (also Asien); „Präferenz für große bis mittelgroße Beutetiere“; „Lauerjäger … schleichen sie sich möglichst nah an ihre Beute heran“; „Biss in den Nacken oder in die Kehle“. Die Quelle beschreibt Anschleichen, nicht nur Warten. | Satz 2 so, dass Lauern und Anschleichen beide stimmen: „Er bleibt gut versteckt, bis er ganz nah an der Beute ist.“ **Nebenfund:** In entwurf.json steht „Biss in Nacken oder Kehle“, in der Messkopie (`world-game-tier-aufloesung.json`) „Biss in den Nacken oder in die Kehle“. Beides stimmt fachlich, aber eine Fassung muss gelten. |
| 7d | Auflösung Jaguar | stimmt | WWF CH: „Mit seinem starken Kiefer … beisst er durch Krokodilhaut oder durch Panzer von Süsswasserschildkröten“; „jagt vorwiegend im Schutz der Dunkelheit“; Verbreitung „vom Südwesten der USA übers Amazonasbecken“. SDZ: „large jaw muscles“, „stalk and ambush their ground-dwelling prey at night“, aber auch „hunt both day and night“, darum passt „oft nachts“. | keiner |
| 7e | Auflösung Chamäleon | stimmt | ADW, https://animaldiversity.org/accounts/Chamaeleo_chamaeleon/: „sit-and-wait predators“; „wait until their prey is stationary to catch them“; Zunge „sticky“, „about as long as their bodies … from relatively large distances“. | keiner |

**Nebenfund (Kein Bestandsschutz):** `content/research/animals.json`, Eintrag `jaguar`, Feld `food_de` (Zeile 1134) sagt noch „zum Beispiel Hirsche, Tapire und Gürteltiere“. Die Karte sagt künftig „Kaimane, Gürteltiere und Wasserschweine“. Ich habe im Code keinen Leser von `animals.json` gefunden (grep über app, scripts, tests, lib, components, build). Trotzdem sollte der Eintrag zur Karte passen, sonst zieht ein späterer Auftrag die alte Fassung wieder hervor.

**Quellenlage:** Die Kartenquellen (Smithsonian, WWF DE, WWF CH, SDZ, ADW, Audubon) tragen alle geprüften Antworten und Auflösungen. Beim Eisbär trägt die deutsche Kartenquelle WWF DE mehr Nebenfutter als SDZ, und genau dort steht der Ausschlussgrund für die Muschel-Falle. Als Gegenprobe sind Russell 1975 und Gormezano und Rockwell 2013 (Eisbär), Hayward 2016 (Jaguar), Hayward 2006 (Gepard) und Harris u. a. 2015 (Papageitaucher) stärker als Zoo-Seiten.

**Nicht geprüft:**

- Berichte über Tiger oder Löwen, die Krokodile töten: nicht gesucht. Das ist nur ein Hinweis zum Kinderwissen.
- Harris u. a. 2015: nur das Abstract. Das PDF lieferte nur die erste Seite als Text.
- Die Masterarbeit zur Svalbard-Kotstudie (munin.uit.no): nicht erreichbar (Proxy 502).
- PMC sperrt curl mit reCAPTCHA. Springer/BMC leitet auf eine Anmeldung um. Gormezano habe ich darum über Europe PMC gelesen.
- Ob „Kaimane und Gürteltiere“ für Kinder bekannte Wörter sind und ob die neuen Fallen Ratemuster bilden: nicht mein Fach (`kinder-redaktion`, `stufen-pruefer`).

**Ideen**

1. **„Nie als Falle“-Liste je Tier mit Beleg** in `content/research/animals.json`, dazu ein Unit-Test. Das ist meine Idee 1 aus Runde 1, jetzt mit einem echten Fall: Der Eisbär-Satz bei WWF DE („Seevögel, Schalentiere und Fisch … Eier, Seetang, Beeren“) schließt auf einen Schlag rund zehn Fallentexte aus dem Vorrat aus. Ein Test hätte die Muschel-Falle von selbst rot gemacht.
2. **`food_de` in `animals.json` mit der Kartenzeile „Was frisst es?“ abgleichen** (Unit-Test) **oder das Feld streichen**, wenn es niemand liest. Anlass ist der Jaguar-Nebenfund oben.

**Für meine Anleitung**

1. Bei Nahrungsfallen **alle Kartenquellen des Tieres** lesen, nicht nur die erste, auch die deutsche, und dort den ganzen Ernährungsabschnitt mit „An Land … selten auch …“. „Schalentiere“ heißt Krebse **und** Weichtiere, betrifft also jede Muschel- oder Krebsfalle. Anlass: In Runde 1 hatte ich beim Eisbär nur SDZ gelesen und das „Schalentiere“ bei WWF DE übersehen.
2. Zugangswege: PMC sperrt curl (reCAPTCHA), dann `https://www.ebi.ac.uk/europepmc/webservices/rest/PMC<Nummer>/fullTextXML` nehmen. BMC/Springer leitet auf eine Anmeldung um. PDFs der Zeitschrift Arctic (journalhosting.ucalgary.ca) gehen mit curl. munin.uit.no ist über den Proxy nicht erreichbar.

## Stufen

Bericht des `stufen-pruefer` (opus / high), eingegangen am 30.11.2026 gegen 18:29 Uhr.

### Stufen-Nachprüfung Runde 2: Fleisch-Paket 1 („Wer frisst was?“)

Ich habe im Repository nichts geändert. Gerechnet habe ich mit `je-tier.cjs`, `messen-mit-r7.cjs` und `kind-wasser.cjs` auf `fleisch-basis` und `fleisch-v5`. Die Kopie `fleisch-v5` stimmt Liste für Liste mit `entwurf.json` überein. Eigene Hilfsdateien liegen nur im Scratchpad: `nie-richtig.cjs`, `kind-wasser-kaiman.cjs` und die Probe-Kopie `stufen-r2/`. Unit-Tests liefen nicht, weil die Messkopien nur `app/` und `tests/` haben.

#### 1. Gesamteindruck

Die zweite Fassung erreicht die Ziele je Tier: Jede gespielte Liste liegt bei höchstens 33 % (Entdecker) bzw. 25 % (Profi). Profi ist deutlich fordernder als die Basis, dort war „Fleisch“ immer richtig. Tiger, Jaguar und Eisbär sind jetzt gute Profi-Aufgaben. Löwe und Gepard hängen dagegen an einer einzigen echten Falle, „Kaimane und Gürteltiere“ (B1). Entdecker bleibt für 5- bis 7-Jährige machbar.

#### 2. Vorher-Werte gegen die Basis (Auftrag Punkt 2)

Alle Zahlen in Claudes Messtabelle habe ich gegen `fleisch-basis` und `fleisch-v5` nachgemessen. Sie stimmen:

- Entdecker: 25,2/15,8 → 26,3/14,7 %, Form 31,0 → 33,6 %
- Profi: 2,8/15,3 → 5,9/13,2 %, Form 26,4 → 26,5 %
- „Fleisch“ 100 % → kein Text ab 60 %
- höchste Nutzung eines Fallentexts (R6): 9 → 8

Auch die Werte in Nr. 2, 4, 5, 10 und 11 stimmen. Drei Abweichungen im Text:

- **„Darüber nur Altlasten (Dromedar, Okapi, …)“:** Okapi auf Entdecker liegt jetzt bei 17/17/17 (in der Basis Form 50 %), ist also nicht mehr darüber. Dromedar ist keine reine Altlast: Seine Liste wurde geändert („Fleisch“ → „Vor allem Robben“) und bleibt bei Form 100 %. Der Satz „alle geänderten Listen ≤ 33 %“ stimmt darum nicht.
- **„Landtiere, alle Fallen nach Meer: 5,6 → 3,6 %“:** Die Werte beziehen sich auf verschiedene Mengen, 9 Landtiere in der Basis und 7 in der neuen Fassung. Der Eisbär fällt heraus, weil seine eigene Antwort jetzt „Robben“ ist, die Spinne wegen „Profi vorerst nicht“. Das sollte dabeistehen (Fehlerliste, Zeile 56).
- **Nicht in der Tabelle:** Entdecker „alle Fallen nass“ steigt von 7,4 auf 8,7 %. Beim Monarchfalter geht es von 10 auf 17 %, weil „Fleisch“ aus seiner Liste fiel; der Strauß liegt als Altlast bei 100 %.

#### 3. Tabelle je Tier (L = einzige längste, K = einzige kürzeste, Form = einzige Form; Basis → neu)

| Tier | Stufe | vorher (Basis) | neu | Urteil | Vorschlag |
|---|---|---|---|---|---|
| Löwe | E | 0/33/0 | 33/0/33 | ok (L und Form fallen in dieselbe Runde) | – |
| Löwe | P | 0/25/25 | 0/25/25 | Zahlen ok, Denken schwach (B1) | vorerst lassen |
| Gepard | E | 0/33/0 | 0/0/33 | ok; Nr. 21 stimmt nicht (B3) | Liste lassen, Satz berichtigen |
| Gepard | P | 0/25/0 | 25/0/0 | Zahlen ok, Denken schwach (B1) | siehe B1 |
| Bengaltiger | E | 0/33/0 | 33/0/0 | ok | – |
| Bengaltiger | P | 0/25/0 | 25/0/0 | gut, echte Wissensfrage | – |
| Jaguar | E | 0/33/0 | 33/0/0 | ok | – |
| Jaguar | P | 0/0/0 | 0/0/25 | gut | – |
| Eisbär | E | 0/33/0 | 0/33/33 | ok | – |
| Eisbär | P | 0/25/25 | 0/25/0 | gut, mein B2 aus Runde 1 ist behoben: In jeder Runde steht eine Meeresfalle | – |
| Schleiereule | P | 25/0/0 | 25/0/0 | ok (E Altlast 30/10/60, Paket 2) | – |
| Papageitaucher | P | 0/0/25 | 0/0/0 | ok, „Robben“ ist über die Größe fast Quatsch (wie in Runde 1); E Altlast 60/0/100 | Paket 2 |
| Elefant | E | 0/17/17 | 0/33/33 | ok | – |
| Giraffe | E | 0/17/17 | 0/33/33 | ok | – |
| Känguru | E | 0/17/17 | 0/33/33 | ok | – |
| Koala | E | 33/0/0 | 0/33/33 | ok (P nicht gespielt: 0/25/25) | – |
| Honigbiene | E | 17/17/50 | 17/17/17 | besser | – |
| Dromedar | E | 17/17/100 | 17/17/100 | **Befund B2** | siehe B2 |
| Okapi | E | 17/17/50 | 17/17/17 | besser (P nicht gespielt: L 100 %, Altlast) | – |

#### 4. Befunde

**B1. Löwe und Gepard auf Profi haben nur eine echte Falle** (mittel, nicht blockierend). Ich habe jede Falle von Hand eingeteilt. „K“ heißt: mit Entdecker-Wissen auszuschließen (Meer bei einem Landtier, krümelklein bei einer Großkatze, warm beim Eisbären). „W“ heißt: echtes Wissen nötig.

- Löwe: Muscheln, Fische und Insekten sind K, nur Kaimane ist W.
- Gepard: Robben, Meerestiere und „Vor allem Insekten“ (Größen-Tipp) sind K, nur Kaimane ist W.
- Folge: In 25 % der Runden fehlt „Kaimane“, dann ist die Aufgabe auf Entdecker-Niveau. Die Rückmeldung „passt zu: Jaguar“ bringt Kindern genau diese Verbindung bei. Danach sind beide Aufgaben immer auf Entdecker-Niveau.
- In Kinderlogik ist ein Kaiman ein Wassertier. Mit „kaiman“ in der Wortliste von `kind-wasser.cjs` klingen bei Löwe und Gepard je 3 von 4 Fallen nach Wasser, „alle Fallen nass“ je 25 %. Mein Ersatz aus Runde 1 („Vor allem Insekten“ für den Gepard) hat nur das Meer-Muster behoben, nicht das Entdecker-Niveau. Das korrigiere ich hiermit.
- Zum Vergleich: Tiger, Jaguar und Eisbär liegen bei 0 % solcher Runden, Eule und Papageitaucher wie in der Basis bei 25 %.
- Im Vorrat gibt es keinen sauberen Ersatz. Die einzigen Texte mit großer Landbeute sind die fünf neuen. Antilopen und Robben sind beim Löwen halb richtig, Hirsche auch (Gir-Löwen). Kurze Texte braucht der Löwe für K, sonst wäre „Zebras und Gnus“ immer die kürzeste Antwort.
- Möglichkeit nur nach Fakten-Prüfung: Gepard P „Vor allem Insekten“ → „Hirsche und Wildschweine“. Gemessen: L 25 / K 0 / Form 25, 0 % Runden auf Entdecker-Niveau, Profi-Quote von „Hirsche und Wildschweine“ 57 → 40 %. Ich rate eher ab: Die wieder angesiedelten Geparden in Kuno (Indien) jagen Axishirsche, und Smithsonian nennt Warzenschwein-Junge als Beute. Beides könnte nach Kinderwissen halb stimmen.
- **Empfehlung:** jetzt so lassen, ins BACKLOG eintragen (siehe Idee 2).

**B2. Dromedar Entdecker, Form 100 %, Liste in diesem Paket geändert** (klein, Kein Bestandsschutz). Alle Fallen beginnen mit „Vor allem“ oder sind „Je nach Gruppe …“. Dazu steht dort „Vor allem kleine Säugetiere“, ein Wort der eigenen Tiergruppe (Kinder B10).

- Vorschlag im Wortlaut: `["Zebras und Gnus","Vor allem Insekten","Krebse, Fische und andere kleine Meerestiere","Je nach Gruppe verschiedene Beutetiere"]`.
- Gemessen: L 17 / K 17 / Form 17. Entdecker gesamt: Form 33,6 → 31,9 %, L bleibt 26,3 %.
- Gleich gute Werte hätte „Fische, Vögel und auch tote Tiere“ statt „Krebse …“. Davon rate ich ab: Kamele kauen in kargen Wüsten Knochen, dann wäre „tote Tiere“ halb richtig (prüft der `fakten-pruefer`).
- „Je nach Gruppe …“ bleibt für Paket 2.

**B3. Entscheidung Nr. 21 stimmt beim Gepard nicht.** „Gräser und andere Pflanzen“ und „Als erwachsenes Tier vor allem Pflanzen“ sind nach Kinderlogik zwei Pflanzen-Oberbegriffe; geändert hat sich nur das Wort „Vorwiegend“.

- Andere Liste, gemessen: `["Eukalyptusblätter","Als erwachsenes Tier vor allem Pflanzen","Bambus"]` ergibt 33/0/33, Entdecker L gesamt 26,3 → 27,0 %.
- **Empfehlung:** die Liste lassen. Auf Entdecker ist „Tier oder Pflanze?“ das Lernziel, und die Längenwerte der jetzigen Liste sind besser. Den Satz in Nr. 21 berichtigen.

**B4. „Als erwachsenes Tier vor allem Pflanzen“ auf Entdecker** (Gepard, Eisbär). Beim Vorlesen hört ein Kind das Wort „Tier“. Beim Gepard ist die richtige Antwort „Antilopen“ ein unbekanntes Wort, die Falle wirkt dann wie die „Tier-Antwort“. Das ist nicht blockierend. Entscheiden müssen die `kinder-redaktion` und echte Kinder.

#### 5. Profi fordernd, Entdecker machbar (Auftrag Punkt 3)

- **Profi:** Kein Text liegt ab 60 %, es gibt kein Wort-Muster und keine reine Kategorie-Lösung (ohne Fachwissen lösbar 0 %, `kat.json` 0 %).
- Aufgaben mit mindestens einer nie richtigen Falle: 76,4 % → 57,4 %. Echte Fallen im Mittel: 2,21 → 2,34.
- Nie richtig ist bei den Raubtieren nur noch „Insekten“ beim Löwen, weil die Spinne auf „Profi vorerst nicht“ steht.
- Für 10- bis 12-Jährige gut: Tiger (Hirsche und Wildschweine erwartet kaum ein Kind), Jaguar (Erdteil), Eisbär (Robben, Muscheln, Fische). Schwach: Löwe und Gepard (B1).
- **Entdecker:** überall machbar, die richtige Antwort ist immer die einzige Tier-Antwort. Am schwächsten ist der Gepard: „Antilopen“ kennen viele Kinder nicht, sie lösen über Ausschluss (B4).

#### 6. Neue Ratemuster (Auftrag Punkt 4)

- **„Kaimane und Gürteltiere“ beim Jaguar:** kein Ratemuster, sondern genau die gewollte Verbindung (Jaguar lebt in Amerika, Kaimane leben in Amerika; S5 Nr. 1). Profi-Quote 30,8 %. Das Problem liegt umgekehrt bei Löwe und Gepard (B1).
- **„Hirsche und Wildschweine“:** Profi-Quote 57 %, knapp unter 60. Als Falle steht der Text nur bei der Eule, wo er über die Größe sofort wegfällt. Ein Kind sieht ihn also nur beim Tiger als ernste Möglichkeit. Bei jeder anderen Großkatze wäre er halb richtig, darum bleibt es so.
- **Geschlossene Raubtier-Gruppe:** Die Fallen des Tigers sind 4 von 4 Antworten anderer Raubtiere, beim Jaguar 3, bei Eisbär und Gepard 2, beim Löwen 1. Mit „passt zu: …“ lösen Kinder nach ein, zwei Runden durch Erinnern. Das ist so gewollt (Weg A). In einer Runde kommen im Mittel nur etwa 2,4 dieser Tiere vor, das ist vertretbar.
- **Entdecker, neu ab 60 %:** „Vor allem kleine Antilopen“ 100 %, „Vorwiegend Pflanzen“ 66,7 %, „Kaimane …“ 66,7 %, „Vor allem kleine Fische“ 63,2 %. Alle liegen unter der Wortschwelle des Unit-Tests (Anteil unter 5 %). Auf Entdecker unkritisch.
- **Nicht neu:** Alle fünf richtigen Antworten stehen fast wörtlich in der Kartenzeile „Was frisst es?“. Das Spiel fragt Erinnerung ab, wie bei allen Tieren. Für Experte bräuchte es eine Denkfrage (Idee 2).

#### 7. Unsicher

- Ob 8- bis 12-Jährige „Kaimane“ kennen und als Wassertier lesen, entscheidet über B1. Ein unbekanntes Wort wäre eine neutrale Falle. Das können nur echte Kinder klären.
- Die Fakten zu den Ersatztexten in B1 (Hirsche beim Gepard) und B2 (Krebse beim Dromedar, gegen „tote Tiere“) prüft der `fakten-pruefer`.
- Die K/W-Einteilung in B1 ist meine Einschätzung, keine Messung aus Projektdaten.

#### Ideen

1. **„Entdecker-Wissen“-Merkmale in `kat.json`:** je Text Meer, winzig, groß, Erdteil, dazu eine Messung „Profi-Runden, die mit Entdecker-Wissen lösbar sind“ je Tier. Sie würde Tiere melden, die nur eine echte Falle haben. Anlass: B1 sieht keines der Skripte, weil sie nur Futterart und Lebensraum des Besitzers kennen.
2. **Umgekehrte Frage für Profi oder Experte bei Raubtieren:** „Wer frisst Kaimane und Gürteltiere?“, Antworten Jaguar, Löwe, Bengaltiger, Gepard. Lösbar nur über den Erdteil (S5 Nr. 1, zwei Tatsachen verbinden). Das Problem mit halb richtigen Fallen fällt weg, weil nur ein Tier in Amerika lebt. Löwe und Gepard bekämen so eine echte Knobelaufgabe ohne neue Texte.

#### Für meine Anleitung

1. Die Wortliste in `kind-wasser.cjs` gegen neue Texte lesen. Hier fehlte „Kaiman“, und ein Kaiman ist für Kinder ein Wassertier. Neue Antworttexte sollte ich immer auch von Hand als „mit Entdecker-Wissen auszuschließen“ oder „echtes Wissen nötig“ einteilen.
2. Sätze in Entscheidungstabellen („höchstens ein Oberbegriff“, „alle geänderten Listen ≤ 33 %“, „nur Altlasten“) gegen die Listen nachmessen. Dazu gehören auch Tiere, die die Tabelle auf „Paket 2“ schiebt, deren Liste das Paket aber trotzdem ändert (hier Dromedar).

## Entscheidung

Claude, 30.11.2026 gegen 18:50 Uhr. Umgesetzt mit [entscheidung-2.cjs](2026-11-30-fleisch-paket-1/entscheidung-2.cjs)
(zweite Fassung → dritte Fassung). Gemessen auf einer frischen Kopie, die `anwenden.cjs` aus dem Projekt und der dritten
Fassung gebaut hat (nicht auf einer älteren Messkopie, siehe Nr. 4).

| Nr. | Fund | Entscheidung | Grund |
|---|---|---|---|
| 1 | Fakten 5/6: Eisbär P „Muscheln vom Meeresboden“ stimmt halb (WWF DE „Schalentiere“, Russell 1975) | **ersetzt durch „Kleine Tiere im Plankton“** | Es muss eine Meeres-Falle bleiben, sonst gibt es Runden, in denen „Robben“ die einzige Meeres-Antwort ist (Stufen Runde 1, B2). Alle anderen Meeres-Texte im Vorrat stimmen beim Eisbären halb (Fakten-Liste „Nie als Falle“) oder sind zu kurz („Krill“, dann wäre die richtige Antwort nie die kürzeste, die Falle aber in 75 % der Runden). Gemessen: Eisbär P L 0 / K 25 / Form 0 wie vorher, Profi gesamt unverändert. Der Tipp sagt „Große Tiere fressen nicht immer großes Futter“ (Blauwal, Walhai), darum ist die Falle nicht über die Größe auszuschließen. Ob Kinder das so lesen, prüft der `stufen-pruefer` nach. Fakten-Kurzprüfung nötig. |
| 2 | Kinder 18: Tipp bringt „klein“ zurück, Satz 1 hat 17 Wörter | **Wortlaut der Kinder-Redaktion** | „Wie groß ist das Futter? Größer als du, so groß wie deine Hand oder wie ein Krümel? Große Tiere fressen nicht immer großes Futter. Lies jede Antwort bis zum Ende.“ Kein „klein“ mehr, längster Satz 12 Wörter. |
| 3 | Kinder 15: Jaguar „knackt harte Panzer“ | **Wortlaut der Kinder-Redaktion** | „… Damit beißt er sogar durch die harte Haut von Kaimanen. …“ Greift die richtige Antwort auf; Beleg WWF CH „beisst … durch Krokodilhaut“ (Fakten 7d). 146 Zeichen, Sätze 7/10/9 Wörter. |
| 4 | Fakten 7c: Tiger Satz 2 „wartet“ zu eng; Kinder 14: „Kehle“ drastisch; Nebenfund: Entwurf und Messkopie hatten verschiedene Fassungen | **Satz 2 nach Fakten, Satz 3 nach Kinder-Redaktion** | „Der Bengaltiger lebt in Asien und jagt am liebsten große Tiere. Er bleibt gut versteckt, bis er ganz nah an der Beute ist. Dann packt er sie mit einem Biss in den Hals.“ Nacken und Kehle gehören beide zum Hals, die Aussage bleibt richtig (WWF DE). 168 Zeichen. Die Messkopie `fleisch-v5` war mit einem älteren Skript gebaut; ab jetzt misst Claude nur auf Kopien, die `anwenden.cjs` aus dem Entwurf baut (Lehre unten). |
| 5 | Kinder 17/5: Eisbär-Auflösung räumt die Fehlvorstellung „Eisbären fangen Fische“ nicht auf | **Wortlaut der Kinder-Redaktion** | „Auf dem Meereis wartet der Eisbär an Löchern, wo Robben Luft holen. Robben haben viel Fett, das gibt ihm viel Kraft. Fische fängt er nur selten.“ Beleg: WWF DE nennt Fisch unter „selten auch“ (Fakten 5/6). Der Nasen-Satz fällt weg. 144 Zeichen. |
| 6 | Kinder 1: Jaguar-Kartenzeile erklärt „Kaimane“ und „Wasserschweine“ nicht | **zweiter Satz übernommen** | „Kaimane sind mit Krokodilen verwandt, Wasserschweine mit Meerschweinchen.“ Kaimane gehören zu den Alligatoren (Krokodile im weiteren Sinn), Wasserschweine zur Familie der Meerschweinchen. Offener Teil der Karte 80 von höchstens 140 Wörtern. Fakten-Kurzprüfung nötig. |
| 7 | Kinder 4/21 gegen Stufen B3: Gepard E hat zwei Pflanzen-Oberbegriffe | **getauscht: „Gräser und andere Pflanzen“ → „Eukalyptusblätter“** | Das war schon die Absicht von Nr. 21 in Runde 1; der Satz dort („der Gepard hat jetzt einen“) war falsch, weil nur „Vorwiegend“ wegfiel (Stufen B3, Kinder 4/21). Die Längenwerte bleiben in den Grenzen: Gepard E L 33 / K 0 / Form 33, Entdecker gesamt L 26,3 → 27,0 % (gemessen, wie der `stufen-pruefer` vorausgesagt hat). Ein konkretes Futter ist für Kinder anschaulicher als ein zweiter Oberbegriff. |
| 8 | Stufen B2: Dromedar E Form 100 %, „Vor allem kleine Säugetiere“ ist ein Wort der eigenen Tiergruppe | **Vorschlag der Stufen-Prüfung** | `["Zebras und Gnus","Vor allem Insekten","Krebse, Fische und andere kleine Meerestiere","Je nach Gruppe verschiedene Beutetiere"]`. Gemessen: L 17 / K 17 / Form 17; Entdecker gesamt Form 33,6 → 31,9 %. ~~Alle Fallen sind beim Pflanzenfresser Dromedar sicher falsch.~~ Berichtigt: Die Krebs-Falle stimmt halb, das Dromedar frisst laut SDZ sogar Fisch ([Nachprüfung 2, Nr. 2](2026-11-30-fleisch-paket-nachpruefung-2.md#entscheidung)). „Je nach Gruppe …“ bleibt bis Paket 2. |
| 9 | Stufen B1: Löwe und Gepard P haben nur eine Falle, die echtes Wissen braucht | **so gelassen, ins BACKLOG** | Im Vorrat gibt es keinen sauberen Ersatz (Hirsche beim Gepard könnten halb stimmen: Kuno, Warzenschwein-Junge). Die Lösung ist eine andere Frage (Stufen-Idee 2, „Wer frisst Kaimane und Gürteltiere?“), nicht noch ein Fallentext. |
| 10 | Kinder 13: Gepard „Zähl mal mit!“ | **übernommen** | Lädt zum Mitmachen ein (Qualitätsmaßstab: ausprobieren statt lesen), keine zweite Zahl, 163 Zeichen. |
| 11 | Fakten-Nebenfund: `content/research/animals.json`, jaguar, `food_de` veraltet | **an die Karte angeglichen** | `anwenden.cjs` schreibt das Feld jetzt mit (`forschung` im Entwurf). Abgleich als Test oder Streichen des Felds: BACKLOG (Fakten-Idee 2). |
| 12 | Kinder 4/5, Stufen B4: „Als erwachsenes Tier vor allem Pflanzen“ auf Entdecker | **behalten** | Beide Prüfer sehen keinen Fehler; Stufen B4 ist eine offene Frage an echte Kinder. |
| 13 | Kinder 11: Biene E „Zebras und Gnus“ | **behalten**, glaubhaftere Falle in Paket 2 | wie Kinder-Redaktion |
| 14 | Stufen Abschnitt 2: drei Sätze in der Entscheidungstabelle stimmen nicht („nur Altlasten“, „alle geänderten Listen ≤ 33 %“, Landtiere 5,6 → 3,6 % mit verschiedenen Mengen) | **hier berichtigt** | Okapi E liegt jetzt bei 17/17/17; Dromedar war keine reine Altlast (jetzt 17/17/17, Nr. 8); der Wert „Landtiere, alle Fallen nach Meer“ zählt in der Basis 9, in der neuen Fassung 7 Landtiere (Eisbär und Spinne fallen heraus). |

**Gesamtwerte der dritten Fassung** (Basis → zweite → dritte Fassung):

- Entdecker: längste 25,2 → 26,3 → 27,0 %, kürzeste 15,8 → 14,7 → 14,7 %, Form 31,0 → 33,6 → 31,9 %.
- Profi: längste 2,8 → 5,9 → 5,9 %, kürzeste 15,3 → 13,2 → 13,2 %, Form 26,4 → 26,5 → 26,5 %; kein Text ab 60 %; höchste Nutzung eines Fallentexts 9 → 8 → 8.
- Kinderlogik Wasser (mit „Kaiman“ in der Wortliste): Profi 12,5 %, Entdecker 9,7 %, in der zweiten und dritten Fassung gleich.

**Nachprüfung 2** (letzte Runde nach `/textrunde`, nur Geändertes):

- `fakten-pruefer`: Nr. 1 (Plankton beim Eisbären), Nr. 4 Satz 3 („Hals“), Nr. 5 („nur selten“), Nr. 6 (Kaimane/Krokodile, Wasserschweine/Meerschweinchen), Nr. 8 (Dromedar-Fallen).
- `kinder-redaktion`: Nr. 1 (neue Falle), Nr. 4 Satz 2 (Wortlaut der Fakten-Prüfung), Nr. 7 und Nr. 8 (neue Listen).
- `stufen-pruefer`: Nr. 1 (K oder W?) und die Messwerte oben.

Was danach noch offen ist, entscheidet Claude ohne weitere Runde.

**Lehren** (kommen beim Einbau in die Anleitungen und nach `docs/fehler-nicht-wiederholen.md`):

- Messkopien nur mit `anwenden.cjs` aus dem gültigen Entwurf bauen (Nr. 4).
- Sätze einer Entscheidungstabelle über Listen werden nachgemessen, bevor sie dastehen (Nr. 7, Nr. 14).
- Bei Nahrungsfallen alle Kartenquellen des Tieres lesen, auch die deutsche (Fakten, „Für meine Anleitung“ 1).
- Wortliste von `kind-wasser.cjs` gegen neue Texte lesen (Stufen, „Für meine Anleitung“ 1; „kaiman“ fehlte).
- Eigene Vorschläge Wort für Wort zählen und gegen die Fallen lesen (Kinder, „Für meine Anleitung“ 1).
