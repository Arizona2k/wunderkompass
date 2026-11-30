# Tier-PR: Spieltest am Rechner (11 Jahre, Profi), 30.11.2026

Helfer: `spieltester`. Kein Kindertest. Stand: Build von `8c5928b` (Kopie auf Port 4310). Bilder: `.qa-output/spieltester/tier-rechner/` (nicht in Git).

## Entscheidungen (Claude, 30.11.2026)

| Nr. | Fund | Entscheidung |
|---|---|---|
| Vorab | Der Server 4310 war um 14:54 kurz weg | Nicht dieser Spieltester: Der Spieltester am Handy hatte mit `pkill -f server.mjs` alle passenden Server beendet, auch diesen und den der Prüfkette; Claude hat ihn neu gestartet (PID 6080). Gegenmittel: Haken `prozess-waechter.mjs` (in diesem PR, nach der Schlussprüfung nachgeschärft). |
| 1 | Zwei Spiele mit fast gleichem Namen („Tierdetektiv“, „Tierdetektiv – neue Spuren“); der Auftrag nannte das falsche | Auftrag war ungenau (Claude): Aufträge nennen künftig den genauen Spielnamen (Anleitung `spieltester`). Ob es zwei Tierdetektive braucht: BACKLOG, Ideen-Sammlung, mit dem Design-Umbau. |
| 2 | „Fleisch“ immer richtig; Profi-Fallen wie Krill und Bambus bei Jaguar und Kreuzspinne sind ohne Wissen auszuschließen | „Fleisch“ ist bekannt und befristet (Fleisch-Paket). Die Ausschluss-Fallen kommen ins Fleisch-Paket: Fallen aus derselben Tiergruppe, Obergrenze, wie oft eine Falle vorkommt, dazu ein Unit-Test (Idee 1). Nicht in diesem PR: Die Fallen sind von drei Prüfern freigegeben und sicher falsch; „knifflig“ machen sie erst neue richtige Antworten der Raubtiere. |
| 3 | Lebensraum: „Arktis“ 21× Falle, „Antarktis“ beim Axolotl, „Korallenriff“ bei der Schleiereule | Ins nächste Lebensraum-Paket (BACKLOG), mit feineren Gruppen in `app/world-game-habitat-data.json`. Kaiserpinguin gegen „Arktis“ bleibt als gute Knobelfalle. |
| 4 | Spielende angeschnitten, kein sichtbarer Stempel | Steht im BACKLOG (Stempel am Spielende, Design „Kompass“). Nicht neu im Tier-PR. |
| 5 | Experte wählbar, aber leer | Steht im BACKLOG (Experte in den Welt-Spielen). Nicht neu. |
| 6 | Denkfrage immer derselbe Satz; „neue Spuren“ beschreibt das gewählte Tier, das hilft mehr | BACKLOG, Ideen-Sammlung (zusammen mit „Tipp und Denkfrage je Tiergruppe“). |
| 7 | „Ganz schön knifflig“ schon nach zwei Fehlern bei verschiedenen Aufgaben | So gewollt (Entscheidung 32 und 34, Teil B); „Nein, ich bleibe“ ist da. Keine Änderung. |
| 8 | Hover sieht aus wie „ausgewählt“ | Steht im BACKLOG (Design Schritt 7). Nicht neu. |
| 9 | Tümmler und Orca teilen Spuren | Nur Stichprobe, Orca kam nie als Falle beim Tümmler. Keine Änderung. |
| Fakten | Hummer, Walross, Eisbär, Meeresschildkröte, Känguru | Schon geprüft (`2026-11-25-tier-aufloesung-faktenpruefung-a.md` und Nachträge); „Grasland“ beim Roten Riesenkänguru stimmt. Keine Änderung. |
| Idee 1 | Unit-Test für Fallenqualität (Häufigkeit, Tiergruppe) | Ins Fleisch-Paket (BACKLOG). |
| Idee 2 | Nach „knifflig“ ein Link zur Entdeckerkarte des Tieres | BACKLOG, Ideen-Sammlung. |
| Anleitung 1 | Zufallsvorrat: erst ein Lese-Skript, dann Spielen mit Tabelle; Lesen und Spielen getrennt zählen | Übernommen in `.claude/agents/spieltester.md`. |
| Anleitung 2 | Nur Skripte, die sich selbst beenden; nie Prozesse beenden oder neu starten | Übernommen in `.claude/agents/spieltester.md`. |

## Bericht des Helfers


Kein Kindertest, Werkzeugbeobachtung durch den `spieltester`.

### Vorab: Server 4310 und 14:54 (deutsche Zeit)
- **Ich habe keinen Befehl zum Beenden oder Neustarten eines Servers ausgeführt.** Das gilt für `kill`, `pkill`, `killall` und jeden Neustart von `preview-server.mjs`.
- **Einzige Berührung mit Prozessen:** zwei lesende Aufrufe `ps aux | grep …` und `ss -ltn`. Beendet habe ich nichts.
- **Der Versuch, einen eigenen Server zu starten:** Ich wollte `nohup node .qa-output/spieltester/tier-rechner/srv.mjs &` starten. Das war ein kleiner HTTP-Befehlsserver auf Port 4411, kein Server für `dist/`. Die Berechtigungsprüfung hat den Befehl vor dem Ausführen abgelehnt, es lief nie etwas davon. Danach habe ich nur Skripte benutzt, die sich nach jedem Lauf selbst beenden.
- **Beobachtung um 13:54:24 UTC (= 14:54 deutsche Zeit):**
  - Mein Skript bekam auf `http://127.0.0.1:4310/` `ERR_CONNECTION_REFUSED`, im Log als „Anfrage gescheitert“ (Datei `b.mjs`).
  - Ich habe `sleep 5` und `sleep 20` gewartet und mit `curl` geprüft. Danach kam wieder 200.
  - In `ps` stand danach ein neuer `preview-server.mjs` (PID 6080, gestartet 13:54). Der ist nicht von mir.

### 1. Auftrag
- **Rolle:** 11 Jahre, allein, will es schwer, überlegt.
- **Gerät:** Rechner 1280 × 800, Maus und Tastatur, Chromium.
- **Stand:** http://127.0.0.1:4310/ (Kopie des Builds).
- **Spiele wirklich gespielt:**
  - „Tierdetektiv“ (ohne Stufenwahl) und, weil ich dort kein Profi fand, zusätzlich „Tierdetektiv – neue Spuren“ auf Profi (8 Aufgaben).
  - „Wer frisst was?“ auf Profi.
  - „Tier & Lebensraum“ auf Experte, eine Frage.
- **Skripte und Bilder:** `.qa-output/spieltester/tier-rechner/` (52 Bilder).

### 2. Ergebnis in einem Satz
Alle drei Runden bis zum Spielende gespielt, mit absichtlich falschen Antworten, „Zurück“ (Stand blieb) und Tastaturbedienung. Keine Sackgasse, keine Browser-Fehler. Beim „Tierdetektiv“ fehlt die Stufe Profi (siehe Befund 1).

**Handlungen:**
- In den letzten, vollständigen Läufen **79**: Tierdetektiv 15, neue Spuren 20, Wer frisst was 26, Experte und Tastatur 9, Stufen-Vorschlag 9.
- Dazu rund 380 „Neue Runde“-Klicks, nur um die Fragenvorräte zu lesen. Die Aufgaben kommen aus großen Vorräten (siehe unten), ein Nachspielen eines Laufs ist darum nicht möglich.
- Dazu etwa 10 abgebrochene Läufe, weil mein Skript die Frage nicht kannte.
- Das Richtmaß von 45 ist deutlich überschritten.

### 3. Ablauf
1. **Spielplatz öffnen.**
   - Navigation „Spielen“. 31 Angebote, die Kacheln sind Knöpfe. Bild `01-spielplatz.png`.
   - Mit der Kachel „Tierdetektiv“ öffnet sich das Spiel. Es hat 5 Aufgaben mit je 3 Antworten und **keine** Stufenwahl (Bild `02-td-start.png`).
2. **Tierdetektiv ganze Runde.**
   - Aufgabe 2: falsche Antwort Faultier („Noch nicht ganz. Versuch es noch einmal!“, sonst nichts). Bei Aufgabe 3 das gleiche mit Pinguine. Dann jeweils richtig, mit Erklärungssatz.
   - Die „Lernhilfe“ zeigt einen allgemeinen Satz („Lies die Hinweise einzeln. Welches Tier passt zum Lebensraum UND zu den Eigenschaften?“) und einen Knopf „Nächster Hinweis“ (`02-hilfe.png`).
   - Ende: „Abenteuer geschafft! … Stempel im Entdeckerpass“ (`09-ende.png`).
3. **„Tierdetektiv – neue Spuren“.**
   - „Ändern“ → Profi, 8 Aufgaben mit je 4 Antworten.
   - Ganze Runde, Ende: „Eine ganze Runde gelöst! … Spielstempel“ (`02-ns-ende.png`).
   - Eine falsche Antwort (Walross-Aufgabe, Bild `02-ns-falsch.png`).
4. **„Wer frisst was?“ auf Profi.**
   - Ganze Runde mit 4 falschen Antworten (`02-wfw-falsch.png`).
   - Mitten in der Runde (Aufgabe 4) „Alle Spiele“ und wieder hinein: **Aufgabe 4 von 8 mit derselben Frage blieb** (`03-wfw-zurueck.png`, `04-wfw-wieder.png`).
   - Ende `05-wfw-ende.png`.
5. **Zwei falsche Antworten bei verschiedenen Aufgaben** (Bild `02-knifflig-nach-falsch.png`): „Ganz schön knifflig. Willst du eine Stufe leichter spielen?“ mit „Ja, leichter spielen“ und „Nein, ich bleibe“. „Nein“ schließt es, die Frage bleibt.
6. **„Tier & Lebensraum“ auf Experte.**
   - Es steht „Experten-Aufgaben gibt es hier noch nicht. Du spielst Profi.“ (`01-tl-experte.png`).
   - Nur mit der Tastatur: Tab ×4, Enter auf A. Der Fokusrahmen (3 px, türkis) ist auf allen Knöpfen und auf der Antwort nach Enter voll sichtbar (`02-fokus-antwort.png`, `03-fokus-nach-enter.png`).
   - Reihenfolge: „Zu schwer?“, „Vorlesen“, „Brauchst du einen Tipp?“, dann A. Alle Tippflächen mindestens 44 hoch (Antworten 58, „Ändern“ 48, Zurück-Knopf 48).

### 4. Befunde

#### Blockierend
Keine.

#### Wichtig
1. **Auftrag und Spiel passen nicht (Verwirrend).**
   - „Tierdetektiv“ hat weder Stufe noch 8 Fragen, nur 5 feste Entdecker-Aufgaben mit 3 Antworten.
   - Profi (8 Fragen) gibt es nur in „Tierdetektiv – neue Spuren“. Beide stehen auf dem Spielplatz direkt nebeneinander mit fast gleichem Namen.
   - Das Entdecker-Spiel „Tierdetektiv“ ist für eine 11-Jährige sehr leicht (Bambus → Panda, Höcker → Dromedar, Riff → Korallen, Fallen wie Faultier oder Pinguine).
   - Vorschlag: Tierdetektiv-Aufträge immer mit genauem Namen formulieren. Außerdem prüfen, ob zwei so ähnlich heißende Spiele nötig sind.
2. **„Wer frisst was?“: „Fleisch“ ist ein sicherer Treffer, und Fallen sind oft ohne Wissen auszuschließen.**
   - Vorrat gelesen: 90 Neustarts, 18 Tiere, 88 verschiedene Antwortsätze.
   - **„Fleisch“ steht in 31 von 88 Sätzen (35 %), immer richtig, nie als Falle.** Es gehört zu Löwe, Gepard, Jaguar, Eisbär, Bengaltiger.
   - Es ist außerdem in 18 Sätzen die kürzeste Antwort. Wer „Fleisch“ sieht, kann blind tippen.
   - Das ist so gewollt (Auftrag). Gezählt trägt es aber ein Drittel der Aufgaben.
   - **Fallenvorrat klein und teils absurd:**
     - „Vor allem kleine Fische“ ist 30× falsch, „Vor allem kleine Säugetiere“ 24×, „Ameisen und Termiten“ 23×, „Krill“ 22× (nur beim Blauwal richtig), „Bambus“ 18× (nie richtig).
     - Beispiele: Gartenkreuzspinne mit Krill, Bambus und „kleine Säugetiere“ (nur „Insekten“ ist denkbar); Jaguar mit Krill, Bambus und „Ameisen“ (Bild `01-knifflig-nach-falsch.png`).
     - Das sind keine „ähnlich und kniffligen“ Fallen, sondern Ausschlussraten.
   - Vorschlag: Fallen nach Tiergruppe wählen (Raubtier gegen Allesfresser, Fisch fressende Vögel gegen Greifvogel, Plankton gegen Krill-Frager). Auch Fälle wie Eisvogel gegen Papageitaucher nutzen.
3. **„Tier & Lebensraum“: zu viele offensichtliche Fallen und eine kleine Wiederholungsgefahr.**
   - 60 Antwortsätze, 36 Tiere.
   - „Arktis“ ist 21× falsch und nur beim Eisbär richtig. „Antarktis“ steht 11× als Falle, oft bei Tieren, bei denen niemand sie wählt (Axolotl, Krake, Biber, Tümmler). „Korallenriffe mit Seeanemonen“ steht 15× als Falle, auch bei Schleiereule, Honigbiene und Jaguar.
   - Die richtige Antwort ist mit 12 von 60 nicht auffällig die längste (Zufall wäre etwa 15). Mehrwort-Antworten sind aber etwas häufiger richtig: 32 von 60 richtigen Antworten haben mehr als ein Wort, bei den Fallen weniger.
   - Gut und knifflig sind zum Beispiel: Kaiserpinguin (Arktis), Chamäleon (Regenwald gegen „Büsche und Bäume“), Clownfisch (Felsiger Meeresboden gegen Riff), Känguru (Grasland), Okapi.
   - Möglich halb richtige Fälle: Dromedar mit „Büsche und Bäume“, Seeadler mit „Felsiger Meeresboden“ oder Küste, Honigbiene mit „Blütenreiche Landschaften“ (nicht zusammen mit „Wiesen und Gärten“ gesehen, aber derselbe Vorrat könnte sie zusammenwürfeln).
4. **Spielende bei „Eine ganze Runde gelöst!“ (Sieht falsch aus).**
   - Die Seite ist nach unten gerollt. Die Überschrift und das Häkchen sind oben angeschnitten. „Alle Spiele“, „Neue Runde“ und die Stufe sind weg, darunter ist viel Leere (`02-ns-ende.png`, `05-wfw-ende.png`).
   - Einen echten Stempel sieht man nicht, nur den Text „Spielstempel bleibt …“.
   - Der Tierdetektiv hat ein ordentliches Ende mit Pokal (`09-ende.png`).
   - Vorschlag: gleicher Baustein wie beim Tierdetektiv, oben angeheftet, mit sichtbarem Stempel.
5. **Experte ist wählbar, aber leer.**
   - „Stufe: Experte. Experten-Aufgaben gibt es hier noch nicht. Du spielst Profi.“ und gleichzeitig „Zu schwer? Zurück zu Entdecker“ (`01-tl-experte.png`).
   - Für „will es schwer“ ist das enttäuschend und die Stufe sieht wählbar aus. Vorschlag: Experte ausgrauen oder ausblenden, wo es noch keine Aufgaben gibt.

#### Feinschliff
6. **Denkfrage immer derselbe Satz.**
   - „Wie kommt dieses Tier an sein Futter?“ (Wer frisst was) und „Wo findet dieses Tier Futter und Schutz?“ (Tier & Lebensraum).
   - Sie passen jetzt zur Frage. Für eine 11-Jährige ist die Rückmeldung „Deine Antwort passt zu einem anderen Tier: X. Gesucht ist aber: Y“ die eigentliche Hilfe, die Denkfrage dazu ist mild und ohne neuen Hinweis.
   - In „neue Spuren“ heißt es stattdessen „Du hast … gewählt. Zuhause: … Futter: … Passt dein Tier zu jedem Satz im Rätsel?“. Das ist stärker, weil es konkret das gewählte Tier beschreibt, und passt gut zu Profi.
7. **„Ganz schön knifflig“ erscheint schon nach der zweiten falschen Antwort bei verschiedenen Aufgaben.**
   - Für Profi bei einer 11-Jährigen früh, mit „Nein, ich bleibe“ aber harmlos.
   - Zwei Fehler bei **derselben** Aufgabe lösen es nicht aus (zweimal geprüft). Das ist erwartbar, aber die Regel wird für Kinder nicht erklärt.
8. **Hover-Farbe:** Nach Mausklick auf eine falsche Antwort stand eine andere Antwort (Walross, „C“) in derselben türkisen Hervorhebung wie „ausgewählt“ (`02-ns-falsch.png`). Vermutlich Maus-Hover nach dem Scrollen, aber es sah kurz wie „richtig“ aus.
9. **Spuren im Tierdetektiv:** Die Spuren passen zu den Tieren. „Eine Spur, die zwei Tiere zugleich beschreibt“ habe ich in den Entdecker-Aufgaben nicht gesehen. In „neue Spuren“ fiel mir das Paar Tümmler/Orca auf (beide Klicklaute und Echo, Gruppe trennt sich). Orca stand in meinen Ziehungen nie als Option bei der Tümmler-Frage (8 Ziehungen), das ist aber nur eine Stichprobe.

### Fragen mit Antworten
- **Vollständig mit Optionssätzen:**
  - `wfw-pool.txt` (Wer frisst was, 18 Tiere, alle gesehenen Optionssätze)
  - `tl-pool.txt` (Tier & Lebensraum, 36 Tiere)
  - `ns-pool-voll.txt` (neue Spuren, 46 Fragen)
- **Tierdetektiv (alle 5, immer 3 Antworten), meine Wahl in Klammern:**
  - Bambus, Bergwälder Chinas: Faultier / Dromedar / **Panda** (erst Faultier, falsch).
  - Norden, Meereis: **Eisbär** / Kaiserpinguin / Känguru.
  - Höcker, trocken: Eisbär / **Dromedar** / Panda.
  - Beuteltier, Hinterbeine, hüpfen: Panda / **Känguru** / Giraffe.
  - Riff: **Korallen** / Algen / Pinguine (erst Pinguine, falsch).
- **neue Spuren, gespielte Runde, jeweils richtig:**
  - Fingerknöchel, Gruppe: Eisbär / Erdmännchen / **Flachlandgorilla** / Walross.
  - Antarktis, Ei auf den Füßen: **Kaiserpinguin** / Eisvogel / Papageitaucher / Schleiereule.
  - Meereis, Arktis: Löwe / Bengaltiger / **Eisbär** / Rotfuchs.
  - Orange-weiß, Seeanemonen: Meeresschildkröte / Grasfrosch / **Clownfisch** / Axolotl.
  - Kongo, gestreifte Beine: Gorilla / Blauwal / Rotfuchs / **Okapi**.
  - Mangusten, Wache: Löwe / Blauwal / Giraffe / **Erdmännchen**.
  - Mäuse, Gesichtsschleier: Seeadler / **Schleiereule** / Eisvogel / Papageitaucher.
  - Eier, Milch, weicher Schnabel: Elefant / **Schnabeltier** / Löwe / Giraffe.
- **neue Spuren, falsche Antwort in einem früheren Lauf:** Tastborsten, Stoßzähne: Biber (falsch) / Orca / **Walross** / Waschbär.
- **Wer frisst was, Profi, 8 Aufgaben:**
  - Kurzschnabeligel: **Ameisen und Termiten**.
  - Seeadler: erst „Kleine Tiere im Plankton“ (falsch, passt zum Walhai), dann **„Fische, Vögel und auch tote Tiere“**.
  - Schleiereule: erst „Muscheln“ (Walross), dann **„Vor allem kleine Säugetiere“**.
  - Feuersalamander: **Kleine wirbellose Tiere** (mit „Meerestiere“ als Falle).
  - Eisvogel: **Vor allem kleine Fische**.
  - Löwe: erst „Vor allem kleine Fische“ (Eisvogel), dann **Fleisch**.
  - Papageitaucher: **Vor allem kleine Fische**.
  - Walross: erst „Vor allem kleine Fische“ (Eisvogel), dann **Muscheln vom Meeresboden**.
- **Tier & Lebensraum, Experte (Anzeige Profi):**
  - Weinbergschnecke: Felsiger Meeresboden (falsch, passt zum Hummer) / Wüste / Regenwald / **Gärten, Hecken und andere Verstecke**.
  - Die richtige Antwort ist hier die einzige Mehrwort-Antwort und die längste. Das Muster ist dort vorhanden, gilt aber nicht für den ganzen Vorrat (siehe Befund 3).

### Rückmeldungen fachlich (nur Eindruck, kein Faktencheck)
- **Auflösung nach „Richtig!“:** Sie erklärt das Wie (Eisbär-Noppen „wie Stoppersocken“, Seeadler greift Fische dicht unter der Wasseroberfläche, Papageitaucher trägt viele Fische nebeneinander, Walross saugt das Weiche aus der Muschel, Gewölle der Schleiereule). Ich sehe sie als anspruchsvoll genug für eine 11-Jährige, aber nicht kindisch.
- **Auflösungen mit Fun-Fact ohne direkten Antwortbezug:** zum Beispiel Panda („Junges leicht wie eine Tafel Schokolade“), Erdmännchen-Warnrufe (passt zur Frage gut).
- **Zum Prüfen durch `fakten-pruefer`:**
  - Hummer „im Meer tiefblau“.
  - Walross „bei Streit gibt meist das Tier mit kleineren Stoßzähnen nach“.
  - Eisbär „Noppen und steifes Fell“.
  - Meeresschildkröte „Name vom grünlichen Fett“.
  - Känguru-Fallen: „Grasland“ als richtige Antwort für das Rote Riesenkänguru, „Küste“ für Meeresschildkröte und Krake.

### Was Spaß machte
- „Deine Antwort passt zu einem anderen Tier: Walhai“ macht aus dem Fehler ein bekanntes Tier.
- Kaiserpinguin gegen „Arktis“, Chamäleon gegen „Regenwald“: echte Knobelfragen.
- Der Stufen-Vorschlag hat „Nein, ich bleibe“, ohne Zwang.
- „Zurück“ mitten in der Runde ist sicher: Frage und Aufgabennummer blieben (auch auf dem Spielplatz steht „Runde fortsetzen“).
- Sofortige Rückmeldung, der Fokus springt auf „Nächste Aufgabe“, der Tastaturrahmen ist deutlich.

### Browser-Meldungen
Keine Konsolenfehler, keine Seitenfehler in allen gespeicherten Läufen. Eine einzige gescheiterte Anfrage: die oben beschriebene Verbindungsverweigerung auf `http://127.0.0.1:4310/` um 13:54:24 UTC (die Ursache war der Server, nicht die Seite).

### Frühere Funde (`docs/entwurf/2026-11-25-tier-aufloesung-spieltest-rechner.md`)
| Nr. | Fund (früher) | Heute |
|---|---|---|
| 1 | Mischkost-Antwort ist die längste | **behoben**: Orca, Strauß, Katta, Waschbär stehen nicht mehr im Vorrat von „Wer frisst was?“. Richtig = eindeutig längste nur in 3 von 88 Sätzen. Neu: „Fleisch“ in 35 % (bewusst). |
| 2 | Kleiner Fallenvorrat, Ausschlusstrick | **nicht behoben**, nur teilweise besser (Befund 2). |
| 3 | Grasfrosch längste Antwort | **behoben**: „Teiche, Wälder und Gärten“ (25) ist nicht die längste (28). Auflösung gegen Antwort nicht geprüft. |
| 4 | Elefant/Eukalyptus halb richtig | **in der Stichprobe nicht mehr zu sehen**: „Eukalyptusblätter“ als Falle kam nicht mehr vor, der Elefant stand in Wer frisst was nicht im Vorrat. |
| 5 | Denkfrage passt nicht | **behoben** in „Wer frisst was“ (jetzt Futterfrage). In Tier & Lebensraum unverändert (passt). |
| 6 | Auflösung Elefant, Erdmännchen, Kaiserpinguin ohne Bezug | **teils**: Erdmännchen (Warnrufe) und Kaiserpinguin (Ei, Gruppe) jetzt mit Bezug zur Spur. Elefant nicht gesehen. |
| 7 | „&“ gegen „und“ | **behoben** (keine „&“-Antwort gesehen). |
| 8 | „Ganz schön knifflig“ nach „Richtig!“ | **behoben**: erscheint nur nach falscher Antwort. |
| 9 | Spielende angeschnitten | **nicht behoben** (Befund 4). |
| 10 | Experte ohne Aufgaben | **nicht behoben** (Befund 5). |
| 11 | Fokusrahmen | weiter in Ordnung. |

### Nicht geprüft
Ton und Vorlesen, der Inhalt von „Nächster Hinweis“ und „Brauchst du einen Tipp?“, Handy und Tablet, Firefox und WebKit, Offline, Bildschirmleser, Quellenprüfung der Auflösungen, alle Tiere (nur Stichproben aus den Vorräten), Tierdetektiv-Spuren im Spielplatz-Filter, Neuladen mitten in der Runde.

### Ideen
1. **Eigener Test für Fallenqualität:** Eine Unit-Prüfung, die je Aufgabe zählt, wie oft eine Falle in anderen Fragen auftaucht (Obergrenze) und ob die Falle zur selben Tiergruppe wie das Tier gehört (z. B. Raubtier gegen Raubtier). Anlass: Befunde 2 und 3, „Bambus“ 18× nie richtig, „Arktis“ 21× falsch, bei „Krill“ steht 22× gegen 6×.
2. **Lernpfad bei Raten:** Nach zwei Fehlern in verschiedenen Aufgaben führt „Ganz schön knifflig“ zu einer leichteren Stufe. Besser wäre zusätzlich ein Link zur passenden Entdeckerkarte des Tieres (der Knopf „Zu einer passenden Entdeckerkarte“ steht nur am Ende der Runde).

### Für meine Anleitung
1. **Zufallsvorrat statt festem Stand:** Aufgaben kommen aus Vorräten von 18 bis 46 Fragen, Antworten sind pro Start neu gezogen. „Spiel die Schritte neu ab“ funktioniert deshalb nicht. Besser: ein kleines Lese-Skript, das viele Male „Neue Runde“ drückt und alle Aufgaben und Optionssätze sammelt (nur Auslesen, kein Spielen), dann ein Spiel-Skript mit einer Tabelle „Frage-Stichwort → Antwort“. Das Handlungslimit gilt dann nur für das eigentliche Spielen. Außerdem im Auftrag Handlungen für Lesen und Spielen getrennt erlauben.
2. **Keine dauerhaften Hilfsserver, keine fremden Prozesse:** Ein Hintergrund-Skript mit HTTP-Befehlsport (wie im früheren Bericht, `srv.mjs`) wird von der Berechtigungsprüfung abgelehnt. Diese Zeile fehlt: „Nur Skripte, die sich selbst beenden. Nie Prozesse beenden oder neu starten, auch nicht den eigenen Vorschauserver.“