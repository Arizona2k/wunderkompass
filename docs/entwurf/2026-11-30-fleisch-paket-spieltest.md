# Fleisch-Paket 1: Spieltest „Wer frisst was?“ (spieltester, 30.11.2026)

Bericht des `spieltester` (sonnet / high) zum Build von `f8db84d` (lokal, Port 4190), eingegangen gegen 19:10 Uhr, im Wortlaut. Bilder und Notizen lagen im Scratchpad und sind nicht im Repository. Die Entscheidung steht am Ende.

### Spieltest „Wer frisst was?“ (Fleisch-Paket 1)

Alle Bilder und Notizen liegen in `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/spieltest-fleisch/`. Ich habe nichts im Repository geändert und nichts beendet.

#### 1. Auftrag
- **Spiel:** „Wer frisst was?“ (Tiere & Lebensräume, „Nahrung und Tiermerkmale verbinden“). Es ist nicht „Tier & Lebensraum“ und nicht „Tierdetektiv“. Weg: Spielen → Karte „Wer frisst was?“.
- **Gerät und Stand:** Rolle 1 am Rechner (1440 × 900, Maus), Rolle 2 am Handy (390 × 844, Touch). Stand `http://127.0.0.1:4190/`, Build von f8db84d. Der Build gehörte zu einem Branch, den ich nicht selbst geprüft habe.
- **Rolle 1:** 10 Jahre, allein, Stufe Profi.
- **Rolle 2:** 6 Jahre mit Elternteil, Stufe Entdecker.
- **Rolle 3 (Alias):** nicht geprüft, siehe Punkt 7.

#### 2. Ergebnis in einem Satz
Das Ziel von Rolle 1 ist erreicht: Löwe, Gepard, Bengaltiger, Jaguar und Eisbär kamen im Profi alle dran, spätestens in Runde 2 von 12 gelesenen Runden, und ich habe mehrere Runden bis zum Spielstempel gespielt. Rolle 2 ist teilweise erreicht: Gepard und Dromedar kamen in 3 Runden nicht dran. Beide habe ich danach über viele Entdecker-Runden gelesen.

#### 3. Ablauf (Auswahl)
1. Start → Spielen → „Wer frisst was?“. Der Einstieg ist klar. Das Spiel startet auf Entdecker, „Ändern“ führt zu Profi (1 Bild: `04-aendern.png`).
2. Profi hat 8 Aufgaben je Runde, Entdecker 5. „Neue Runde“ behält die Stufe.
3. Eisbär (Profi), absichtlich falsch mit „A Krill“: Rückmeldung „Noch nicht ganz … passt zu einem anderen Tier: Blauwal. Gesucht ist aber: Eisbär. Wie kommt dieses Tier an sein Futter?“ (`06-nach-antwort.png`). Der Text ist verständlich, die Antwort bleibt auswählbar.
4. Gepard (Profi), falsch mit „Vor allem Insekten“: Rückmeldung nennt das Europäische Chamäleon (`p-Gepard-falsch.png`). Danach richtig mit „Vor allem kleine Antilopen“ (`p-Gepard-richtig.png`), die Auflösung steht samt Knopf „Nächste Aufgabe“ (180 × 48 px) darunter.
5. Löwe (Profi), Tipp geöffnet und falsch mit „Muscheln vom Meeresboden“ (`q-loewe-tipp.png`, `q-loewe-knifflig.png`). Das Angebot „Ganz schön knifflig. Willst du eine Stufe leichter spielen?“ kam in meinen Durchläufen mehrmals, nach 1 bis 2 Fehlversuchen (Beispiele: Löwe A, Feuersalamander A, Chamäleon A). Beim zweiten Löwe-Lauf nach einem einzigen Fehlversuch nicht; woran das hängt, habe ich nicht geklärt.
6. Rolle 2 am Handy: 3 Runden Entdecker (15 Aufgaben), Bild `m-01-spiel.png`. Die Antwortflächen sind 362 × 56 px oder 362 × 80 px, „Nächste Aufgabe“ ist 180 × 48 px. Das ist alles über 44 px.
7. Dromedar und Gepard (Entdecker) habe ich mit Lese-Läufen nachgeholt: 14 Runden am Handy, 40 Runden am Rechner (Ergebnisse siehe Befund 6).

**Zählung:**
- Spiel-Handlungen: rund 80, also deutlich über die Grenze von 30, weil ich zwei Rollen mit Scripten gespielt habe.
- Lese-Klicks: mehrere hundert. Das waren Skripte, die der Reihe nach alle Antworten antippen, um Fallen, Tipps und Auflösungen zu lesen. Daraus kommt die Tabelle zu den 96 Aufgaben aus 12 Profi-Runden.
- Die Gesamtdauer lag unter 20 Minuten.

#### 4. Befunde

**Blockierend:** keine. Alles lief durch, Sackgassen gab es nicht.

**Wichtig:**
1. **Zu leicht (Profi), Löwe:**
   - In 6 von 6 Vorkommen ist „Zebras und Gnus“ die einzige große Landsäugetier-Beute. Die Fallen waren immer Muscheln, Kaimane und Gürteltiere, Insekten und kleine Fische.
   - Das lässt sich ohne Wissen raten. Ein echter Raubtier-Ablenker fehlt (z. B. „Hirsche und Wildschweine“).
   - Löwen fressen auch Antilopen, deshalb ist ein Verzicht auf „Antilopen“ als Falle richtig.
2. **Ratemuster, Gepard (Profi):**
   - Nur die richtige Antwort „Vor allem kleine Antilopen“ enthält „kleine“ (6 von 6). Die Fallen waren Robben, Kaimane und Gürteltiere, Insekten und Meerestiere.
   - Sie ist in 3 von 6 Fällen die längste Antwort.
   - Der Tipp („Wie groß ist das Futter? Größer als du, so groß wie deine Hand oder wie ein Krümel?“) schiebt zusätzlich zu „klein“.
   - Außerdem ist es die einzige Antwort mit Säugetier-Beute aus der Savanne.
   - Vorschlag: eine Falle mit „kleine“ (z. B. „kleine Säugetiere“ oder „kleine Fische“) und eine Savannen-Falle wie „Zebras und Gnus“. Beides kommt bei den anderen Tieren schon vor.
3. **Ratemuster über Fragen hinweg, Bengaltiger:**
   - Die Fallen sind genau die Antworten der anderen Raubtiere (Antilopen, Robben, Kaimane und Gürteltiere, Zebras und Gnus).
   - Kam dieselbe Runde mit Eisbär und Jaguar, bleibt „Hirsche und Wildschweine“ per Ausschluss übrig. Das trat in meinen Runden häufig auf, z. B. Runde 2, 4, 6.
   - Das ist teils gewollt, aber Aufgaben verraten einander.
   - Ähnlich verrät „Vor allem kleine Säugetiere“ sich über das ganze Spiel: In meinen 96 Aufgaben war es 35-mal falsch und 6-mal richtig (nur bei der Schleiereule). Wer ein paar Runden spielt, lernt „das ist fast immer falsch“.
4. **Der Futter-Tipp hilft bei den fünf Raubtieren nicht:**
   - Er lautet für alle gleich: „Wie groß ist das Futter? … Große Tiere fressen nicht immer großes Futter. Lies jede Antwort bis zum Ende.“
   - Für Löwe und Bengaltiger (große Beute) wirkt „nicht immer großes Futter“ eher in die falsche Richtung.
   - Der Tipp ist als neuer Futter-Tipp gemeldet. Ein Tipp je Tiergruppe (z. B. „Wo lebt das Tier?“ oder „Wer jagt wen?“) würde den Raubtieren helfen.

**Feinschliff:**
5. **Auflösungen nennen die richtige Antwort teils nicht:**
   - Bengaltiger: „große Tiere“, aber nicht „Hirsche und Wildschweine“.
   - Jaguar: nur Kaimane, „Gürteltiere“ fehlt.
   - Löwe: nur Zebras, „Gnus“ fehlt.
   - Wer nur geraten hat, bekommt so weniger Verknüpfung.
   - Gepard: „Kleine Antilopen sind flink …“ wiederholt die Antwort, und „Zähl mal mit!“ am Schluss fordert zu etwas auf, das die Seite nicht unterstützt (keine Uhr, kein Zähler). Ob die Zahl „etwa 20 Sekunden“ stimmt, kann ich nicht prüfen, das ist Sache des `fakten-pruefer`.
   - Neu gegenüber früher: Jede Auflösung sagt etwas Neues (Jagdweise), das ist gelungen.
6. **Fallen sind überwiegend sauber, eine Falle ist halb richtig:**
   - Eisbär (Profi): „Vor allem kleine Fische“ war in 5 von 5 Vorkommen Falle. Das ist die gute „halb richtig“-Falle nach Kinderwissen („Bären fischen“). Die Auflösung fängt sie auf: „Fische fängt er nur selten.“ Eisbär ist die beste Aufgabe der fünf.
   - Jaguar: „Zebras und Gnus“ in 6 von 6 als Falle, das ist eine gute Savannen-Falle (das Katzenbild). Die Auflösung erklärt „Amerika“.
   - Bengaltiger: „Vor allem kleine Antilopen“ als Falle ist für den Fakten-Prüfer zu bewerten. Ein Bengaltiger frisst gelegentlich auch Antilopen (Vermutung, nicht geprüft).
7. **Entdecker, Dromedar und Gepard:**
   - Dromedar (4-mal in 40 Runden gesehen): „Gräser und andere Pflanzen“ / „Zebras und Gnus“ / „Vor allem kleine Antilopen“. Das ist machbar für Kleine, die Fallen sind Tiernamen. Die Rückmeldung bei falsch ist hier besonders gut: „Frisst dieses Tier Pflanzen, andere Tiere oder beides?“
   - Gepard (Entdecker): „Als erwachsenes Tier vor allem Pflanzen“ / „Eukalyptusblätter“ oder „Bambus“ / „Vor allem kleine Antilopen“. Für 6-Jährige zu leicht (Pflanzen gegen Tiere), die längste Antwort ist hier eine Falle. Der Wortlaut „Als erwachsenes Tier“ ist für 6-Jährige schwer zu lesen (kommt auch bei der Meeresschildkröte vor).
   - Dromedar tauchte in den ersten 3 Handy-Runden nicht auf, dafür selten insgesamt. Das ist für die Auslosung wohl unproblematisch, aber Kinder mit 1 bis 2 Runden sehen das Neue nicht.
8. **Handy, Entdecker:** Auf 390 × 844 sieht man nach dem Laden nur Frage, Bild, Tipp-Kasten und etwa 1,5 Antworten (`m-01-spiel.png`). Die Antworten beginnen erst auf Höhe der unteren Leiste. Ein Kind muss wegscrollen, bevor es antworten kann. Das gilt vermutlich für alle Quiz-Spiele, nicht nur dieses. Vorschlag: Bild kleiner oder Tipp erst nach dem ersten Fehlversuch.

#### 5. Was Spaß machte
- Die Rückmeldung bei einer falschen Antwort („passt zu einem anderen Tier: Gepard“) macht die Falle zu einem kleinen Lerneffekt.
- Die Auflösungen nach „Richtig!“ erzählen kurze, anschauliche Geschichten (Gepard: Anschleichen und Sprint, Eisbär: Atemlöcher im Eis, Jaguar: Biss durch Kaimanhaut).
- Gute Tierfotos mit Namensnennung. Die Aufgabe selbst ist schnell erfasst.

#### 6. Browser-Meldungen
Keine Konsolenfehler, keine Seitenfehler, keine gescheiterten Anfragen in allen Läufen.

#### 7. Nicht geprüft
- **Rolle 3, Alias „Fleisch“:** Über die Oberfläche lässt sich das nicht nachstellen. Die Antwort „Fleisch“ kommt nicht mehr vor, und ein Pass mit alter Antwort ließe sich nur mit einer selbst gebauten Datei oder direktem Eingriff erzeugen. Das ist laut Auftrag nicht erlaubt („nicht basteln“). Das braucht einen Unit-Test, keinen Spieltest.
- Ton und Vorlesen (Knöpfe sind da, ich höre nichts).
- Stufe Experte, nur Entdecker und Profi gespielt.
- Tablet, andere Browser, echte Geräte, Offline-Betrieb.
- Gepard und Dromedar am Handy mit Bild (Gepard kam in meinen Handy-Läufen nur als Textliste, Dromedar am Rechner).

#### Ideen
1. **Fallen-Mix ohne Schlüsselwörter:** Die Fallen der fünf Raubtiere könnten auch aus „Vor allem kleine Säugetiere“, „Hirsche und Wildschweine“ und „Zebras und Gnus“ gemischt werden, damit „klein“ und die Länge nichts mehr verraten. Im Profi tauchen die fünf Raubtiere sonst fast immer als gegenseitige Fallen auf. Beleg: Tabelle aus 96 Aufgaben (`log3.json`, Datei im Scratchpad-Ordner).
2. **Eine Frage pro Tiergruppe:** Ein kurzer Tipp-Satz je Gruppe („Wo lebt es?“ statt „Wie groß ist das Futter?“) würde bei Raubtieren und Wasserbewohnern helfen. Beleg: der Löwe-Tipp (`q-loewe-tipp.png`) passt nicht zur Aufgabe.

#### Für meine Anleitung
1. Vorlage-Skripte: In `scripts` oder in der Anleitung ein Muster, wie man ein Lese-Skript mit `node_modules` aus dem Projekt startet. ESM ignoriert `NODE_PATH`, ein Symlink `node_modules` im Scratchpad-Ordner löst das. Das hat mich Zeit gekostet.
2. Das Spiel „Wer frisst was?“ hat zufällig gezogene Aufgaben mit sehr ungleicher Häufigkeit (Dromedar 4 von ~200). Der Auftrag „bis X drankam“ braucht darum eine Obergrenze für Lese-Runden (zum Beispiel 40), und die Anleitung sollte sagen, dass Lese-Klicks bei Entdecker und Profi getrennt gezählt werden.
## Entscheidung

Claude, 30.11.2026, gegen 19:12 Uhr. Kein Befund ist blockierend. Für Paket 1 ändert sich nichts mehr: Die Fallen der Raubtiere sind durch Weg A an den Vorrat gebunden (jede Falle ist wörtlich die richtige Antwort eines anderen Tieres). Paket 2 bringt neue richtige Antworten und damit neue Fallen. Ein weiterer Tausch jetzt bräuchte eine vierte Prüfrunde für eine Liste, die Paket 2 ohnehin neu mischt.

| Nr. | Befund | Entscheidung | Grund |
|---|---|---|---|
| 1 | Löwe P: „Zebras und Gnus“ ist die einzige große Landbeute | **Paket 2** | Schon bekannt (Nachprüfung 1, Nr. 9, Stufen B1). „Hirsche und Wildschweine“ stimmt beim Löwen halb: Asiatische Löwen im Gir-Wald jagen Axishirsche und Wildschweine. Gesucht ist eine Falle, die sicher falsch ist und trotzdem nach großer Landbeute klingt. |
| 2 | Gepard P: Nur die richtige Antwort enthält „kleine“ (die Fallen bestätigt: Kaimane und Gürteltiere, Robben, Insekten, wirbellose Meerestiere) | **Paket 2** | Neu ist das Muster „das einzige Wort ‚klein‘“, die Umkehrung der Lehre aus Nachprüfung 2. „Zebras und Gnus“ stimmt beim Gepard halb (Männchen-Gruppen jagen Gnus), „Vor allem kleine Säugetiere“ auch (Hasen). Kommt als Prüfpunkt in den Auftrag für Paket 2: Wörter, die nur in der richtigen Antwort stehen. |
| 3 | Antworten verraten einander über die Runde (Bengaltiger per Ausschluss, „Vor allem kleine Säugetiere“ 35-mal falsch, 6-mal richtig) | **Paket 2 und Ideen-Sammlung** | Folge von Weg A. Passt zur Idee „Obergrenze, in wie vielen Listen eine Falle steht“ (Spieltest am Rechner, Tier-PR); dazu jetzt die Zahl aus 96 Aufgaben. |
| 4 | Der Futter-Tipp hilft bei großer Beute nicht | **Paket 2** | Schon bekannt (kinder-redaktion, Idee 2; Ideen-Sammlung „Tipp und Denkfrage je Tiergruppe“). |
| 5 | Auflösungen nennen nicht die ganze richtige Antwort; Gepard „Zähl mal mit!“ | **so gelassen**, Hinweis für Paket 2 | Die Auflösung erscheint nur nach „Richtig!“, die gewählte Antwort ist dann markiert. „Zähl mal mit!“ ist eine bewusste Einladung zum Mitzählen bis 20 (Nachprüfung 1, Nr. 10), dafür braucht es keine Uhr. Die 20 Sekunden deckt die Kartenquelle (Faktenprüfung, Prüfung 1). Für Paket 2: Wo es kurz geht, nennt die Auflösung die Beute aus der richtigen Antwort. |
| 6 | Bengaltiger P „Vor allem kleine Antilopen“ | **bleibt** | In Runde 1 von Fakten, Kinder und Stufen geprüft: über „vor allem kleine“ sicher falsch (Prüfung 1, Abschnitt „Entscheidung“). |
| 7 | Gepard auf Entdecker leicht (Pflanze gegen Tier), „Als erwachsenes Tier …“ schwer zu lesen | **so gelassen**, Paket 2 | Auf Entdecker ist „Tier oder Pflanze?“ die gewollte Frage. Die lange Falle steht schon im Plan für Paket 2 (11 Entdecker-Listen). |
| 8 | Handy: Antworten erst unter der unteren Leiste | **schon im BACKLOG** | Eintrag „Antworten auf dem Handy unter der Leiste“ (Spieltest Tier-PR). Gehört zum Spielbrett im Design-Umbau. |
| – | „Ganz schön knifflig“ mal nach einem, mal nach zwei Fehlversuchen | **kein Fehler** | Der Vorschlag kommt, wenn die letzten zwei Antworten der Runde falsch waren (`app/kern/stufe.ts:81`), also auch über zwei Aufgaben hinweg. |
| – | Rolle 3 (alte Antwort „Fleisch“) nicht im Browser prüfbar | **durch Unit-Test gedeckt** | Neuer Test in `tests/welt-spiel-antworten.test.mjs`: Für jede gespeicherte alte Antwort zeigt die Runde nach dem Laden die heutige richtige Antwort, und die alte Wahl bleibt richtig. |

**Für die Anleitung des `spieltester`** übernommen: Lese-Skripte mit einem `node_modules`-Symlink im eigenen Scratchpad-Ordner starten (ESM liest `NODE_PATH` nicht); bei zufällig gezogenen Aufgaben eine Obergrenze für Lese-Runden setzen und Lese-Klicks je Stufe getrennt zählen.
