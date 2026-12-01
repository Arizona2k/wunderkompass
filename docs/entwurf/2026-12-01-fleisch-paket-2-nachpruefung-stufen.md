# Nachprüfung Fleisch-Paket 2, Entwurf 2: stufen

Helfer: `stufen-pruefer` (opus/high), 01.12.2026. Bericht unverändert gesichert; Entscheidungen folgen in der Entscheidungstabelle.

## Stufen-Nachprüfung: Fleisch-Paket 2, Entwurf 2 („Zurück auf Profi“, Tierspiel `food`)

Im Repository habe ich nichts geändert. Die Messkopie habe ich selbst gebaut: frisch aus `origin/test-live` (114e752), darauf `entwurf-2.json` mit `anwenden.cjs` und danach `tipp-anwenden.cjs`. Ordner: `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/stufen-np/` (`basis/`, `neu/`, Ausgaben in `out-basis/` und `out-neu/`, Varianten `v1/` bis `v3/`, eigenes Skript `skripte/mitte2.cjs`). Die gesicherte `entwurf-2.json` ist byte-gleich mit dem, was `entwurf-bauen.cjs` erzeugt. Auf meiner Kopie sind nach `export-content.mjs` alle 583 Unit-Tests grün.

### 1. Gesamteindruck
Weg 1 ist aus Stufensicht sauber. Profi hat wieder zwei Futterarten (16 Tiere fressen Tiere, 5 fressen Pflanzen), auf Profi gibt es nur noch 2 Fallen, die nie richtig sein können (beide beim Hummer), und kein Text oder Wort verrät die Lösung über ein Muster. Entdecker bleibt ein „Pflanze, Tier oder beides?“-Spiel und ist für 5- bis 7-Jährige machbar. Blockierendes habe ich nicht gefunden. Es bleiben ein Fund in der Nachbarschaft (Papageitaucher, gleicher Grund wie Nr. 22) und ein Wort im Pflanzen-Tipp.

### 2. Zahlen nachgerechnet
Alle Ausgaben des Autors stimmen Zeichen für Zeichen mit meinen überein: `r7`, `extra` und `nr30` für vorher und nachher, `je-tier` sowie Wasser auf Profi und Entdecker.

| Messung | test-live | Entwurf 2 | Zähler |
|---|---|---|---|
| Entdecker (48 Tiere), einzige längste / kürzeste / Form | 27,0 / 14,4 / 31,9 % | 22,6 / 13,9 / 19,4 % | bestätigt |
| Profi, gespielte Tiere | 17 | 21 | |
| Profi, einzige längste | 5,9 % | 8,3 % | 7 Tiere × 25 % (Gepard, Tiger, Biber, Walross, Schleiereule, Seeadler, Hummer) |
| Profi, einzige kürzeste | 11,8 % | 10,7 % | Panda 100 %, dazu 5 Tiere × 25 % (Löwe, Giraffe, Blauwal, Chamäleon, Feuersalamander) |
| Profi, einzige Form | 26,5 % | 11,9 % | 10 Tiere × 25 % |
| Fälle über der Grenze je Tier | 29 | 4 | Panda E und P mit K 100; Meeresschildkröte E und Sepia E mit L 100 (beide auf „Profi vorerst nicht“) |
| Fallen, die auf Profi nie richtig sind | 15 | 2 | Hummer: „Insekten“, „Als erwachsenes Tier vor allem Pflanzen“ |
| Profi-Aufgaben mit so einer Falle | 57,4 % | 4,8 % | |
| Wasser-Abkürzung Profi | 7,4 % (17 Tiere) | 3,6 % (21 Tiere) | echte Abnahme: 1,25 → 0,75 (5 → 3 Wassertiere je 25 %; Walhai, Papageitaucher, Hummer bleiben) |
| `kind-wasser` Profi | 12,5 % (6 Landtiere) | 5,0 % (10 Landtiere) | Zähler 0,75 → 0,5: Der Kurzschnabeligel fällt echt weg (25 → 0 %), der Rest ist Verdünnung durch den größeren Nenner |
| `kind-wasser` Entdecker | 9,7 % (24) | 9,0 % (24) | Zähler 2,33 → 2,17 |
| Wort-Quote Entdecker | raupen 100, wirbellose 100, fisch 75 % | dieselben drei, dazu vorwiegend 75 % (Anteil 5,6 %) | Bericht jetzt richtig; `ratemuster` bleibt grün |
| R6 (häufigster Fallentext auf Profi) | – | 7× (Akazienblätter, Vor allem kleine Säugetiere) | Grenze ist 8 |
| Text-Quote ab 60 % / Wort-Quote ab 70 % auf Profi | – | keine | |

Eigene Zusatzmessung (`mitte2.cjs`): Ein Kind streicht die einzige längste und die einzige kürzeste Antwort und rät unter dem Rest („Mitte-Strategie“).
- Entdecker (48 Tiere): 52,7 → **58,8 %** (Zufall 33,3 %).
- Profi: 39,0 % bei 17 Tieren → 38,3 % bei 21 Tieren (Zufall 25 %).
- Die einzige längste Antwort ist auf Profi zu 9,3 % richtig, die einzige kürzeste zu 11,3 %.

### 3. Einstufung (21 Profi-Tiere)
Wichtig zum Lesen: Im Spiel sieht das Kind nur den Tiernamen und das Bild, nicht die Karte. Dass die richtige Antwort fast wörtlich die Kartenzeile ist, gehört zur Bauart des Spiels (Erinnern plus ähnliche Fallen). Das werte ich nicht als „Wiederfinden“. Kartenzeile, Auflösung und Tipp habe ich gegen jede Falle gelesen, auch in Gegenrichtung (R2).

- **Echte Profi-Aufgabe:**
  - Tiger, Jaguar, Eisbär, Walross, Seeadler.
  - Giraffe: „Rinde von Birke und Ahorn“ ist nur über den Erdteil falsch, eine gute Verbindungsfalle; die Kartenzeile nennt keine Rinde.
  - Biber: Blätter- und Fisch-Irrtum als Fallen; Karte und Auflösung ohne „Blätter“, R2 sauber.
  - Blauwal: „Vor allem Robben“ passt für Kinder gut (Orca-Verwechslung).
  - Eisvogel: „Vor allem kleine Säugetiere“ (Antwort der Eule, Vogel gegen Vogel); „Fast nur Krill“ ist eine echte Wasserfalle.
  - Feuersalamander: „Rinde“ fängt den Irrtum „lebt unter Rinde, also frisst er sie“.
  - Chamäleon.
- **Fair, aber so leicht wie Entdecker:** Panda, Biene (angenommen, Nr. 33), Koala (Eukalyptus kennen viele Kinder), Löwe (alter Stand: alle Fallen fallen mit Entdecker-Wissen weg).
- **Profi nur knapp:**
  - Kurzschnabeligel: besser als vorher, keine Liste mehr ganz nass.
  - Walhai: „Vor allem Robben“ zählt in der Messung als Wasser-Abkürzung. Nach Kinderlogik ist es aber gut, denn ein Hai frisst für Kinder Robben. Die Messung übertreibt hier.
  - Hummer: Nr. 26.
  - Schleiereule: siehe K1.
  - Papageitaucher: siehe S1.
- **Entdecker:** passt.
  - Giraffe: „Akazienblätter“ steht nur neben Tierfallen, das „Blätter“ trägt die Antwort.
  - Biene und Biber haben nur Tierfallen.
  - Die häufigste Entdecker-Falle ist jetzt besser verteilt: Nektar und Pollen 24,1 %, Bambus 23,4 %, Rinde 20,5 %. Vorher stand Bambus in 36,2 % der Aufgaben.

### 4. Befunde

**Blockierend:** keine.

**Sollte**

- **S1. Papageitaucher P, „Vor allem Robben“** (`app/world-game-tier-fallen.json`, alter Stand). Robben neben einem Vogel von 25 bis 33 cm sind fast Quatsch, derselbe Grund wie Nr. 22 beim Eisvogel (Regel „Kein Bestandsschutz“).
  - Vorschlag: **„Fast nur Krill“**. Gemessen (v1, 21 Profi-Tiere):
    - Wasser-Abkürzung 3,6 → 2,4 % (Papageitaucher 25 → 0 %).
    - Profi-Form 11,9 → 13,1 %; Papageitaucher Form 25 % (an der Grenze, nicht darüber).
    - L/K unverändert, R6 „Fast nur Krill“ 6×.
    - Nach Kinderlogik eine echte Meeresfalle.
  - Der `fakten-pruefer` prüft „fast nur“: Papageitaucher fressen auch Krebstiere, wie der Eisvogel in Nr. 4.
  - Rückfall: **„Vor allem Insekten“** (v2): alle Zahlen unverändert, nur der Quatsch ist weg.
- **S2. Pflanzen-Tipp (Nr. 28), Satz 2.** „Welchen Teil der Pflanze frisst es?“ schiebt beim Panda weg von „Bambus“ (eine ganze Pflanze) hin zu „…blätter“ oder „Nektar und Pollen“ (Pflanzenteile).
  - Vorschlag: „Wo lebt das Tier, und was wächst dort? **Welche Pflanze frisst es, oder welchen Teil davon?** Lies jede Antwort bis zum Ende.“
  - Für alle fünf Pflanzenfresser durchgelesen: Panda (Bambus), Giraffe (Akazie, Blätter), Koala (Eukalyptus, Blätter), Biber (Birke und Ahorn, Rinde), Biene (Blüte, Nektar). Keine Antwort steht wörtlich darin. Den Wortlaut prüft die `kinder-redaktion`.
- **S3. Test „kein Alias als Falle beim eigenen Tier“** (Idee 2 des Autors, Offen 2) zu den Tests aus Nr. 30 nehmen. „Pflanzen“ ist jetzt Alias der Giraffe und nach Weg A zugleich eine erlaubte Falle für jedes Tier. Landet der Text je in der Giraffen-Liste, zählt eine Falle als richtig. Der Test kostet eine Zeile.

**Kann**

- **K1. Schleiereule P, „Hirsche und Wildschweine“** (alter Stand): derselbe Größen-Quatsch. Einen sauberen Ersatz gibt es nicht:
  - „Ameisen und Termiten“ stünde als Teilmenge neben „Vor allem Insekten“ (R4).
  - „Fast nur Krill“ und „Plankton“ würden die Liste dreimal nass machen (alle Fallen nass in 25 % der Runden).
  - Darum hinnehmen und in der Entscheidung begründen (wie Nr. 25), damit es nicht nach Willkür gegenüber Nr. 22 aussieht.
- **K2. Offen 3 und 4 („vorwiegend“ 75 %).** Ein gemessener Weg: Chamäleon E „Akazienblätter“ → „Vorwiegend Pflanzen“ (v3).
  - „vorwiegend“ fällt unter 70 % (2 richtig gegen 1,33 falsch = 60 %).
  - Entdecker-Gesamtwerte L/K/Form 21,9 / 14,6 / 18,7 %.
  - Chamäleon E: L 33 → 0, K 0 → 33, Form 33 → 0 %.
  - Die Überschneidung Entdecker/Profi beim Chamäleon fällt weg.
  - Nur, wenn die `kinder-redaktion` das Wort auf Entdecker zulässt. Sonst ist der Weg des Autors vertretbar (Anteil unter 5 %, Test grün).
- **K3. Mitte-Strategie auf Entdecker steigt auf 58,8 %.** Nicht blockierend: Auf Entdecker entscheidet die Futterart (95,8 % ohne Fachwissen über die Art lösbar), nicht die Länge. Den Trend beim BACKLOG-Punkt „Band um den Zufall“ mitführen.

### 5. Punkte „Offen“ im Entwurfsbericht
1. **Panda ohne Biber-Text:** vertretbar und richtig. Birke und Ahorn wachsen im Panda-Gebiet, die SDZG-Quelle nennt Rinde. Kein Stufenverlust, weil der Panda ohnehin leicht ist.
2. **Blauwal E „Pflanzen“ neben Bambus und Eukalyptus:** Auf Entdecker unschädlich, die Antwort ist dort ohnehin die einzige aus einer anderen Futterart. Den Alias-Fall deckt S3 ab.
3. **und 4. („vorwiegend“):** vertretbar; Alternative K2.
4. **Biber E mit 3 Fallen:** in Ordnung (3 Paarungen, Reihenfolge gemischt), besser als L 50 %.
5. **Hummer:** behalten. „Insekten“ kam nur gegen Form 100 % hinein; jeder lebende Ersatz mit einfacher Form ist halb richtig (Krill, Muscheln, wirbellose) oder bricht R3. Die genauere Antwort bleibt im BACKLOG.
6. **Panda K 100 %:** hinnehmen wie in Nr. 20; Bambus kennt jedes Kind.
7. **Tipp:** Weg in Ordnung, dazu S2. Für Rückkehrer mit Oberbegriff als Antwort (Elefant und Känguru „Pflanzen“, Dromedar, Schnecke, Meeresschildkröte) führt die Teil-Frage in die Irre. Neben `FUTTER_TIPP` einen Kommentar setzen: „geprüft gegen die Antworten von Giraffe, Panda, Koala, Biene, Biber; bei Rückkehr eines Pflanzenfressers neu lesen“. Besser als Test: die Idee 1 des Autors, Tipp gegen alle Antworten der eigenen Futterart, auch auf „Profi vorerst nicht“.

### 6. Futter-Tipps (Nr. 28)
- **Zu leicht?** Nein.
  - Der Pflanzen-Tipp verrät die Futterart. Damit fällt je Liste die eine Falle aus einer anderen Futterart weg: bei Giraffe, Koala und Biene „Ameisen und Termiten“, beim Panda „Fast nur Krill“, beim Biber „Fische, Vögel und auch tote Tiere“.
  - Übrig bleiben drei Pflanzenfallen, und die trennt nur das Denken in Erdteilen (Akazie und Afrika, Eukalyptus und Australien, Birke und Ahorn im Norden). Das ist genau der Denkschritt, den Profi lehren soll.
  - Ein Tipp nach dem Ort ohne Pflanzen-Vorgabe würde den Biber wieder zu Fisch schieben; das war schon einmal ein Fund (Kommentar zu `hints.food`). Darum ist die Vorgabe „frisst Pflanzen“ hier richtig.
- **In die Irre?**
  - Nur beim Panda (S2) und bei künftigen Rückkehrern mit Oberbegriff (Offen 8).
  - Koala: Akazien wachsen auch in Australien. Der Tipp entscheidet dann nicht zwischen Eukalyptus und Akazie, er führt aber auch nicht weg; die meisten Kinder wissen das nicht.
  - Biene: Kinder kennen „Akazienhonig“, Satz 2 („Teil der Pflanze“) holt sie zurück. Das gilt auch mit der Fassung aus S2.
- **Gemischter Tipp:** Zurzeit spielt kein Tier mit gemischtem Futter auf Profi. Für Rückkehrer (Gorilla, Orang-Utan, Strauß, Fuchs, Waschbär, Katta, Clownfisch) fragt er nach der entscheidenden Wissensfrage, ohne eine Antwort zu nennen. In Ordnung.
- **Entdecker:** behält den Größen-Tipp. Gegen Giraffe E, Biber E und Biene E gelesen: Er führt jedes Mal weg von den großen Tierfallen. Gut.

### 7. Lücken
Experte spielt im Tierspiel weiter Profi. Gerade der Pflanzen-Tipp zeigt die passende Experten-Aufgabe nach S5 („Verbinden“): „Eukalyptus wächst fast nur in Australien. Welches Tier könnte ihn fressen?“ (Koala, Giraffe, Panda, Biber). Sie ist schon im BACKLOG.

### 8. Unsicher
- Meine Größen- und Nass-Urteile nach Kinderlogik sind grob und von mir.
- Ob 8- bis 10-Jährige wissen, dass Birke und Ahorn in Afrika und Australien nicht wachsen (Giraffe P, Koala P), und ob sie die Mitte-Strategie nutzen, zeigt nur ihre Rückmeldung.
- Die Sachfrage zu S1 (Papageitaucher und Krill) gehört zum `fakten-pruefer`.

### Ideen
1. **Prüfung auf „Größen-Quatsch“** als Messskript oder Test: eine kleine Liste kleiner Profi-Tiere (Eisvogel, Papageitaucher, Schleiereule, Chamäleon, Feuersalamander, Biene, Kurzschnabeligel) gegen große Beutetexte (Robben, Zebras und Gnus, Hirsche und Wildschweine, Kaimane und Gürteltiere, Antilopen). Anlass: Nr. 22 löste nur den Eisvogel; dasselbe Muster steckt noch beim Papageitaucher und bei der Schleiereule, und `messen-mit-r7.cjs` sieht es nicht.
2. **Messung „mit Tipp“:** `messen-mit-r7.cjs` könnte für Profi zusätzlich rechnen, was übrig bleibt, wenn der Tipp die Futterart verrät (die Falle aus der anderen Futterart fällt weg), und Listen mit dann höchstens einer echten Falle melden. Anlass: Mit Futter-Tipps je Art wird der Tipp Teil der Schwierigkeit; heute misst niemand, wie leicht eine Aufgabe mit Tipp wird.

### Für meine Anleitung
1. **Prüfpunkt 3 („Wiederfinden“) für Tierspiele genauer fassen:** Dort sieht das Kind während der Frage nur Namen, Bild und auf Wunsch den Tipp; die Kartenzeile ist absichtlich die Antwort. Zu prüfen ist, was in der Frage sichtbar ist, dazu Tipp und Auflösung derselben Runde, nicht die Karte selbst. Sonst wäre jede Profi-Futterfrage ein Befund.
2. **In Prüfpunkt 5 ergänzen:** „Bei jedem Tausch in Tierlisten Größen-Quatsch prüfen (kleines Tier gegen große Beute; Anlass Nr. 22 Eisvogel, Nachbarfunde Papageitaucher und Schleiereule).“ Dazu ein Hinweis für das Arbeiten im Scratchpad: Löschbefehle mit Variablen nur als `"${S:?}"/…` schreiben, sonst hält der Sicherheitscheck an.
