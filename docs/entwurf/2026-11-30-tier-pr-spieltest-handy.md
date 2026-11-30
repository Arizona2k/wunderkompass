# Spieltest Tier-PR: Handy, 8 Jahre (30.11.2026)

Helfer: `spieltester` (sonnet / high), Stand `8c5928b` (lokale Kopie des Builds). Spieltest in einer Rolle, kein Kindertest. Bilder lagen in `.qa-output/spieltester/tier-handy/` (nicht in Git). Bericht unverändert unten, darüber Claudes Entscheidungen.

## Entscheidungen (Claude)

| Fund | Entscheidung |
|---|---|
| Server-Unfall (`pkill -f server.mjs` traf auch die Prüfkette) | Neuer Haken `prozess-waechter.mjs` hält `pkill` und `killall` an; Lehre in `docs/fehler-nicht-wiederholen.md` und in der Anleitung des `spieltester` |
| 1 Ratemuster: „Fleisch“ auf Profi 4 von 8 | Bekannt und befristet (Ausnahme im Ratemuster-Test, im PR-Text genannt); das Fleisch-Paket ist der nächste PR |
| 1 Ratemuster Entdecker: einzige Aufzählung (Waschbär, Rotfuchs) | Entdecker darf leichter sein (gemessen: richtige Antwort in 25,2 % die einzige längste, vorher 35,5 % auf `test-live`, nachgemessen in der Schlussprüfung); BACKLOG: im Fleisch-Paket auch Aufzählungen als Fallen auf Entdecker prüfen |
| 2 Eisbär „Vor allem kleine Fische“ | Bleibt: „vor allem“ macht die Falle sicher falsch (Eisbären fressen vor allem Robben); geprüft von `fakten-pruefer` |
| 3 Auflösung wiederholt nur oder passt nicht (Waschbär, Löwe, Chamäleon, Gepard Futter; Papageitaucher Lebensraum) | Berechtigt. Kommt in die Textrunde des Fleisch-Pakets, das Löwe und Gepard ohnehin neu schreibt (BACKLOG) |
| 4 Denkfrage auf Entdecker immer gleich | Absicht (eine Denkfrage je Spiel und Stufe); Idee „Denkfrage je Tiergruppe“ ins BACKLOG; CHANGELOG-Satz „wiederholen sich nicht“ war missverständlich und heißt jetzt „fragen nicht dasselbe“ |
| 5 Tipp immer gleich | Idee „Tipp je Tiergruppe (Zähne, Maul, Schnabel)“ ins BACKLOG |
| 6 Antworten unter der Leiste bei der ersten Aufgabe, Profi mit Scrollen | Nicht neu in diesem PR; BACKLOG, Design „Kompass“ Schritt 2 |
| 7–10, 13 | Bekannt oder Absicht (Stufe gilt für alle Spiele, Stempel als Bild kommt mit Design „Kompass“); „Seeadler“ in „Küsten und Seen“ als Namenshinweis ins BACKLOG |

## Bericht

### Spieltest „Wer frisst was?“ und „Tier & Lebensraum“, 8 Jahre, allein, Handy

**Zu 14:54 Uhr (Server-Unfall):** Ja, das war ich. Ich habe `pkill -f server.mjs` ausgeführt, um meinen Treiber `server.mjs` neu zu starten, und das Muster traf auch alle `preview-server.mjs`-Prozesse. Danach habe ich versucht, den Server auf Port 4310 mit `QA_PORT=4310 QA_DIST=<scratchpad>/dist-spiel node tests/browser/preview-server.mjs` neu zu starten. Das schlug mit „Port already in use“ fehl, 4310 antwortete also schon wieder. Wer ihn wieder gestartet hat, weiß ich nicht. Zuletzt habe ich nur `kill 4387` für meinen eigenen Treiber ausgeführt. Mehr habe ich nicht beendet. Meinen Treiber habe ich am Ende nur mit seinem eigenen Befehl „quit“ beendet.

### 1. Auftrag
- **Rolle:** 8 Jahre, allein, liest flüssig, aber nicht gern lange.
- **Gerät:** Handy 390 × 844, Touch.
- **Stand:** `http://127.0.0.1:4310/`.
- **Ziel:**
  - „Wer frisst was?“ eine ganze Runde auf Entdecker, mit mindestens zwei falschen Antworten.
  - Dasselbe auf Profi.
  - „Tier & Lebensraum“ eine Runde auf Entdecker.

### 2. Ergebnis
Das Ziel ist erreicht. Alle drei Runden liefen bis „Eine ganze Runde gelöst!“, ohne Sackgasse.

Ich habe etwa 55 Handlungen gebraucht, das ist mehr als die genannten rund 45. Jede Aufgabe kostet zwei Handlungen (Antwort und „Nächste Aufgabe“), und die Runden haben 5, 8 und 5 Aufgaben.

### 3. Ablauf
Bilder liegen in `/home/user/wunderkompass/.qa-output/spieltester/tier-handy/` (Nummer vorn).

1. **Start → Spielen → „Wer frisst was?“.** Die Karte steht weit unten in der Liste mit 31 Spielen, das Kind muss lange scrollen (`01-wfw-offen.png`). Auf der Karte steht kein „3 Stufen zur Wahl“, im Spiel gibt es aber die Stufenwahl.
2. **Entdecker.** Alle fünf Aufgaben liefen durch (`02` bis `12`).
   - **Zwei falsche Antworten** bei Orca (A) und Waschbär (B und C), dazu bei Biber (B) und Gepard (A).
   - **Tipp** gelesen bei Orca und Rotfuchs.
   - **Spielende:** Das Fenster „Eine ganze Runde gelöst!“ zeigt nur Haken, Text und den Knopf „Zu einer passenden Entdeckerkarte“ (`12-ende1.png`).
3. **Stufe wechseln.** „Ändern“ öffnet „Welche Stufe willst du spielen?“ (`14-stufe.png`). Ich habe „Profi“ gewählt.
4. **Profi.** Alle acht Aufgaben liefen durch. Bei Jaguar habe ich eine falsche Antwort gegeben (`17-jaguar-falsch.png`). Am Ende kam der Spielstempel (`19-ende2.png`).
5. **„Tier & Lebensraum“.** Die Stufe stand noch auf Profi. Ich habe über „Zu schwer? Zurück zu Entdecker“ gewechselt (`21`). Bei Seeadler habe ich einmal falsch getippt, dann lief die Runde bis zum Stempel durch (`22` bis `24`).

### 4. Befunde

#### Blockierend
Keine.

#### Wichtig
1. **Ratemuster bei „Wer frisst was?“ (Verwirrend und Zu leicht).** Die richtige Antwort lässt sich oft an ihrer Form erkennen.
   - **Entdecker:**
     - Waschbär: „Früchte, Nüsse und Krebse“. Das ist die längste Antwort und eine Aufzählung, die beiden anderen sind kurz.
     - Rotfuchs: „Mäuse, Würmer und Beeren“. Ebenfalls die einzige Aufzählung.
     - Orca: „Je nach Gruppe verschiedene Beutetiere“. Das ist die einzige Antwort mit „Je nach“.
     - Gepard: „Fleisch“. Das Bild zeigt eine Raubkatze, die beiden anderen Antworten sind Pflanzen.
     - Biber: „Pflanzen und Rinde“. Die richtige Antwort ist hier nicht die längste, sie wird eher durch „kleine Beutetiere“ und „Fische, Vögel“ klar.
   - **Profi:**
     - „Fleisch“ ist bei Eisbär, Löwe, Tiger und Jaguar die richtige Antwort, also in vier von acht Aufgaben. Wer „Fleisch“ sieht und eine Raubkatze erkennt, tippt es immer.
     - Die Fallen wiederholen sich ständig: „Krill“, „Vor allem kleine Fische“, „Ameisen und Termiten“, „Muscheln vom Meeresboden“, „Bambus“, „Nektar und Pollen“, „Als erwachsenes Tier vor allem Pflanzen“.
     - Sie sind für ein Kind leicht auszuschließen, weil sie zum Bild nicht passen. Auf Profi ist die Runde damit kaum „etwas kniffliger“.
   - **Vorschlag:** Auf Profi mehr Aufgaben mit Fallen, die für das gezeigte Tier halb glaubwürdig sind, und Aufgaben mit anderer Auflösung, zum Beispiel Allesfresser, Kleinstierfresser oder Aasfresser. „Fleisch“ nicht in jeder zweiten Aufgabe als richtige Antwort verwenden.

2. **Fall „Vor allem kleine Fische“ beim Eisbär (Profi, `16-eisbaer.png`).** Richtig ist „Fleisch“, und die Erklärung nennt Robben. „Vor allem kleine Fische“ ist als Falle für Bären nicht völlig falsch, denn Bären fressen auch Fisch. Der Satz „Er frisst meistens Robben“ hilft dem Kind nicht, wenn es Fisch statt Fleisch gewählt hat.

3. **Erklärung nach „Richtig!“ sagt nicht immer „warum“.** Verständlich und kurz genug ist sie fast immer, bei Orca, Walhai, Seeadler und Feuersalamander ist sie dazu gut. Bei anderen wiederholt sie nur die Antwort oder gehört nicht zur Frage.
   - **Wiederholt die Antwort:**
     - Waschbär: „Der Waschbär frisst Früchte, Nüsse und Eicheln, aber auch Krebse, Fische und Insekten.“ Der Satz nennt nur die Antwort in anderen Worten.
     - Löwe auf Profi: „Der Löwe frisst Fleisch. Meist jagen die Weibchen …“
     - Chamäleon: „Das Chamäleon frisst vor allem Insekten.“
   - **Passt nicht zur Frage:**
     - Papageitaucher bei „Lebensraum“: „… Nur zur Brutzeit ist sein Schnabel so bunt. Im Winter sieht er viel grauer aus.“ Das erklärt nicht, warum Küsten und Meer stimmen.
     - Gepard: Die Erklärung beschreibt die Jagd, das Wort „Fleisch“ kommt nicht vor.
   - **Länge:** Orca und Rotfuchs haben drei Sätze und werden für ein Kind, das nicht gern liest, lang.
   - **Vorschlag:** Der erste Satz sagt immer, warum die Antwort stimmt, und nennt dazu ein Merkmal, zum Beispiel Zähne, Maul oder Lebensraum. Höchstens zwei bis drei kurze Sätze.

#### Feinschliff
4. **Denkfrage nach falscher Antwort (positiv, mit einem Haken).**
   - **Text:** „Deine Antwort passt zu einem anderen Tier: Grüne Meeresschildkröte. Gesucht ist aber: Orca. Frisst dieses Tier Pflanzen, andere Tiere oder beides?“
   - **Klar und freundlich:** Ja, nicht beschämend. Sie steht sichtbar direkt unter den Antworten, ohne Scrollen (`02-orca-falsch.png`).
   - **Haken 1:** Auf Entdecker ist die Denkfrage in jeder falschen Antwort wörtlich dieselbe: „Frisst dieses Tier Pflanzen, andere Tiere oder beides?“ Bei Waschbär hat sie zweimal hintereinander denselben Wortlaut (nur der andere Tiername). Das wirkt automatisch.
   - **Haken 2:** Auf Profi ist es eine andere Denkfrage („Wie kommt dieses Tier an sein Futter?“), das ist besser. Bei Jaguar hilft sie aber kaum.
   - **Haken 3:** Manche genannten Tiere kennt ein 8-jähriges Kind nicht, zum Beispiel „Kurzschnabeligel“.

5. **Tipp zur Größe des Futters.** Der Text ist „Überlege: Ist das Futter so groß wie du, wie deine Hand oder wie ein Krümel? Große Tiere fressen nicht immer großes Futter. Lies jede Antwort bis zum Ende.“
   - Er ist bei jedem Tier derselbe, auch beim Rotfuchs. Dort hilft er nicht, denn alle Antworten wären „kleine Sachen“.
   - Bei „Fleisch“, „Krill“ oder „Pflanzen“ passt „wie deine Hand“ nicht, die Antworten nennen keine Größe.
   - Ein Hinweis je Tier würde mehr helfen, zum Beispiel „Orcas jagen als Familie“.
   - Der Satz „Lies jede Antwort bis zum Ende“ ist gut.

6. **Antworten unter der Leiste.** Beim Start der ersten Aufgabe liegen die Antworten B und C unter der Tableiste (Katta, `01-wfw-offen.png`). Beim Blauwal scrollte die Seite zufällig auf 88 und alles war sichtbar. Bei späteren Aufgaben (`06-f3-neu.png`) waren Frage, Bild und alle drei Antworten ohne Scrollen sichtbar. Auf Profi (4 Antworten, `15-profi1.png`) sind die Antworten erst nach Scrollen erreichbar, weil „Zu schwer? Zurück zu Entdecker“ zusätzlich Platz braucht.

7. **„Zu schwer? Zurück zu Entdecker“ steht dauerhaft auf Profi,** auch direkt nach einer richtigen Antwort und vor der ersten Antwort. Es ist kein Vorschlag, der zur Antwort passt, sondern ein fester Link. Ein „Ganz schön knifflig“-Vorschlag erschien in meiner Runde nicht, ich habe nur eine falsche Antwort auf Profi gegeben. Die Gegenrichtung stimmt: Nach der richtigen Antwort beim Walhai („Ozean“, eine Antwort, ein Treffer) kam „Das war leicht für dich. Willst du Profi probieren?“ mit „Ja, Profi probieren“ und „Nein, ich bleibe“. Das passt zur Antwort.

8. **Stufe bleibt beim Spielwechsel auf Profi.** „Tier & Lebensraum“ startete auf Profi, weil ich im anderen Spiel gewechselt hatte. Ein Kind merkt das oft nicht sofort. Die Stufenzeile „Stufe: Profi“ steht aber oben, das reicht.

9. **Stempel am Rundenende** (`12-ende1.png`): Es gibt nur einen grünen Haken, den Text „Eine ganze Runde gelöst!“ und einen Knopf, aber keinen sichtbaren „Stempel“ (Kompass). „Spielstempel“ steht nur als Wort im Text. Das ist unverändert gegenüber dem früheren Befund.

10. **Das Fenster „Eine ganze Runde gelöst!“ bleibt beim Öffnen von „Ändern“** unter der Stufenwahl stehen (`14-stufe.png`). Das ist kein Fehler, wirkt aber überladen.

11. **Tippflächen:** Alle Antworten sind 362 × 56 oder 362 × 80 px, „Nächste Aufgabe“ 180 × 48, „Ändern“ 81 × 48. Nichts ist zu klein.

12. **Abgeschnitten:** Nichts abgeschnitten. Frage und Bild stehen nach „Nächste Aufgabe“ zuverlässig im Bild.

13. **Fallen für „auch irgendwie richtig“.** Bei Tieren war mir keine Falle komplett falsch gestellt, aber halb plausibel waren:
    - „Regenwald“ bei Katta auf Profi (Madagaskar hat Regenwald).
    - „Vor allem kleine Fische“ beim Eisbär (siehe 2).
    - „Früchte, Blätter und auch Insekten“ passt zum Katta, aber „Als erwachsenes Tier vor allem Pflanzen“ und „Pflanzliches Material“ sind als Falle für Allesfresser zu ungenau.

#### Auf Profi keine sehr allgemeinen Antworten
Als richtige Antwort kam kein „Pflanzen“ oder „Vorwiegend Pflanzen“ vor, nur als Falle (Blauwal: „Pflanzen“). Als richtige Antworten gab es auf Profi „Fleisch“ (4-mal), „Krill“, „Vor allem Insekten“, „Kleine Tiere im Plankton“ und „Vor allem kleine Fische“. „Fleisch“ ist selbst sehr allgemein und taucht auffällig oft auf (siehe Befund 1).

### 5. Alle gesehenen Fragen und Antworten
Frage immer: „Welche Beschreibung passt zur Nahrung? Tier: …“ bzw. „Welcher Lebensraum passt in freier Natur? Tier: …“. Meine Wahl in Klammern, richtige Antwort mit Stern.

**Wer frisst was?, Entdecker (5 Aufgaben)**
1. Orca: A Als erwachsenes Tier vor allem Pflanzen (falsch gewählt), B Je nach Gruppe verschiedene Beutetiere (richtig*), C Bambus.
2. Waschbär: A Früchte, Nüsse und Krebse (richtig*), B Eukalyptusblätter (falsch gewählt), C Nektar und Pollen (falsch gewählt).
3. Rotfuchs: A Mäuse, Würmer und Beeren (richtig*), B Nektar und Pollen, C Als erwachsenes Tier vor allem Pflanzen (falsch gewählt).
4. Nordamerikanischer Biber: A Kleine Beutetiere, B Fische, Vögel und auch tote Tiere (falsch gewählt), C Pflanzen und Rinde (richtig*).
5. Gepard: A Bambus (falsch gewählt), B Fleisch (richtig*), C Vorwiegend Pflanzen.

**Wer frisst was?, Profi (8 Aufgaben)**
1. Eisbär: A Nektar und Pollen, B Fleisch*, C Krill, D Vor allem kleine Fische.
2. Blauwal: A Krill*, B Insekten, C Pflanzen, D Muscheln vom Meeresboden.
3. Löwe: A Fleisch*, B Ameisen und Termiten, C Vor allem kleine Fische, D Krill.
4. Europäisches Chamäleon: A Pflanzen und Rinde, B Fische, Vögel und auch tote Tiere, C Vor allem Insekten*, D Verschiedene wirbellose Meerestiere.
5. Bengaltiger: A Fleisch*, B Kleine Tiere im Plankton, C Bambus, D Vor allem kleine Fische.
6. Jaguar: A Bambus, B Kleine wirbellose Tiere, C Ameisen und Termiten (falsch gewählt), D Fleisch*.
7. Walhai: A Kleine Tiere im Plankton*, B Vor allem kleine Säugetiere, C Insekten, D Muscheln vom Meeresboden.
8. Eisvogel: A Krill, B Vor allem kleine Fische*, C Ameisen und Termiten, D Muscheln vom Meeresboden.

**Tier & Lebensraum (die erste Aufgabe, Katta, war noch auf Profi, daher nur angesehen; danach Entdecker, 5 Aufgaben)**
- Katta (Profi, nur angesehen): A Blütenreiche Landschaften, B Regenwald, C Offene Wälder und trockene Landschaften (vermutlich richtig), D Ozean.
- Seeadler: A Küsten und Seen*, B Gärten, Hecken und andere Verstecke, C Savannen und trockene offene Landschaften (falsch gewählt).
- Papageitaucher: A Offene Landschaften, B Küsten und offenes Meer*, C Wüste.
- Löwe: A Savanne*, B Antarktis, C Korallenriffe mit Seeanemonen.
- Walhai: A Gebirge, B Büsche und Bäume, C Ozean*.
- Feuersalamander: A Arktis, B Küsten und offenes Meer, C Feuchte Wälder und Larvengewässer*.

**Ratemuster in „Tier & Lebensraum“:**
- Seeadler: Das Wort „Seeadler“ steckt in „Küsten und Seen“.
- Feuersalamander: Die richtige Antwort ist die längste, und „Arktis“ und „Meer“ sind offensichtlich falsch.
- Löwe und Walhai: Die Fallen („Antarktis“, „Korallenriffe“, „Gebirge“) sind sehr leicht auszuschließen.
- Wie beim Futter-Spiel wiederholt sich „Küsten und offenes Meer“ als Falle.

### 6. Was Spaß machte
- Die falsche Antwort wird nicht als Fehler bestraft, sondern als „passt zu einem anderen Tier“ erklärt. Das ist freundlich und regt zum Nachdenken an.
- Die Erklärungen von Orca (Familien jagen verschieden), Eisvogel (Fischkopf zuerst, „keine Flosse im Hals“), Walhai (Sieb), Eisbär (Nase riecht Robbe unter Schnee) und Feuersalamander (Haut darf nicht austrocknen) sind spannend und merkbar.
- Fotos mit Namen, große Antworten und das Haken- und Kreuz-Feedback sind klar.
- Der Vorschlag „Das war leicht für dich. Willst du Profi probieren?“ passt zum Moment.

### 7. Browser-Meldungen
Keine Konsolenfehler, keine Seitenfehler, keine gescheiterten Anfragen (im Skriptlog `treiber.log` stehen nur die Bildpfade).

### 8. Nicht geprüft
- Ton und Vorlesen (nur Knöpfe gesehen).
- „Tier & Lebensraum“ nur auf Entdecker, nicht auf Profi und Experte.
- „Wer frisst was?“ nicht auf Experte.
- Das „Ganz schön knifflig“-Fenster ist nicht erschienen, ich habe auf Profi nur eine falsche Antwort gegeben.
- Das alte Spiel „Tierdetektiv“ und das Spiel „Tierdetektiv – neue Spuren“ habe ich nicht gespielt.
- Die Tipp-Funktion in „Tier & Lebensraum“ habe ich nicht aufgemacht.
- Pflanzenfresser auf Profi: Meine Runde hatte keine, das Spiel mischt zufällig, in anderen Runden kann es welche geben.
- Andere Geräte und Browser, Offline.
- Der Stand läuft auf dem lokalen Build (Kopie auf Port 4310).

### 9. Stand der Funde aus dem früheren Bericht
Der frühere Bericht galt dem alten Spiel „Tierdetektiv“ (`app/advanced-games.tsx`), nicht den hier gespielten Spielen. Meine Antworten gelten darum nur für die Teile, die ich vergleichen kann.

| Früherer Fund | Jetzt |
|---|---|
| 1. Rückmeldung im Tierdetektiv nicht im Bild | In „Wer frisst was?“ und „Tier & Lebensraum“ ist die Rückmeldung nach jeder Antwort sichtbar, auch auf Profi (`02`, `03`, `17`), und „Nächste Aufgabe“ liegt über der Leiste. Das alte Spiel „Tierdetektiv“ habe ich nicht erneut gespielt. |
| 2. Keine Denkfrage nach falschen Antworten | In diesen Spielen behoben: Es gibt „Deine Antwort passt zu einem anderen Tier: …“ mit Denkfrage (siehe Befund 4). Im Tierdetektiv ungeprüft. |
| 3. Lernhilfe mit „Lebensraum“ und „Eigenschaften“ | In diesen Spielen gibt es stattdessen den Tipp zur Futtergröße. Der Satz ist kindgerecht, aber immer derselbe (Befund 5). Im Tierdetektiv ungeprüft. |
| 4. Auflösung nur alter Satz, kein „warum“ | Teilweise behoben: Orca, Walhai, Eisvogel, Seeadler und Feuersalamander erklären ein Warum. Waschbär, Löwe, Chamäleon und Papageitaucher noch nicht (Befund 3). |
| 5. Text der neuen Aufgabe oben abgeschnitten | Behoben: Frage und Aufgabenzeile stehen nach „Nächste Aufgabe“ vollständig im Bild (`06`, `08`, `10`). |
| 6. Spielende, halb abgeschnittene Überschrift, nur Haken statt Stempel | Überschrift nicht mehr abgeschnitten, das Ende steht oben (`scrollY 0`). Der Stempel ist unverändert nur ein Haken mit Text (Befund 9). |
| 7. Ratemuster | Weiter vorhanden in diesen Spielen (Befund 1). |
| 8. Tippflächen | Weiter in Ordnung. |
| 9. „Was ist neu?“ | Nicht geprüft. |

### 10. Ideen
1. **Fallen aus echten Verwechslungen bauen.** Die Denkfrage nennt jetzt das Tier, zu dem die Antwort gehört. Gleiches könnte für die Falle gelten: Statt „Bambus“ bei Gepard eine Falle, die ein Kind wirklich verwechselt (zum Beispiel „Aas und Reste“). Dann trägt die Denkfrage mehr. Beleg: Befund 1, auf Profi kaum Verwechslungsgefahr.
2. **Tipp je Tiergruppe.** Der Tipp zur Futtergröße ist generisch. Ein Tipp mit dem Körperbau (Zähne, Maul, Schnabel) wäre für Fleischfresser, Filtrierer und Insektenfresser hilfreicher. Beleg: Befund 5.

### 11. Für meine Anleitung
1. **Nie mit `pkill -f` oder `killall` über Dateinamen beenden.** Das Muster kann fremde Prozesse treffen (hier `preview-server.mjs`). Eigene Prozesse nur über die gemerkte PID beenden, am besten mit eigenem Namen, zum Beispiel `treiber-<auftrag>.mjs`, und per Befehl „quit“ im Skript selbst. Dieser Satz sollte in die Anleitung.
2. **Wie man ein Skript über mehrere Schritte laufen lässt.** Die Anleitung sagt „spiel die Schritte neu ab“, bei Spielen mit zufälligen Aufgaben (hier gemischt) geht das nicht, weil die Reihenfolge sich ändert. Besser: ein einziger Treiber-Prozess, der Befehle aus einer Datei liest und den Browser offen hält (hier `/home/user/wunderkompass/.qa-output/spieltester/tier-handy/treiber.mjs` mit `run.sh` und `z.sh`). Die Dateien liegen im Auftragsordner und können als Vorlage dienen.
