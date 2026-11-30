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

(Bericht folgt.)

## Stufen

(Bericht folgt.)

## Entscheidung

(Folgt, wenn alle drei Berichte da sind.)
