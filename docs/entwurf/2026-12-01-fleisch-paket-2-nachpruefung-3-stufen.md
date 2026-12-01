<!-- Bericht des Helfers (Stufen-Prüfer) wie geliefert, 01.12.2026; Pfade im Scratchpad gelten nur in diesem Chat. -->

## Stufen-Nachprüfung Fleisch-Paket 2, Entwurf 3 (Tierspiel `food`)

Im Repository habe ich nichts geändert. Meine Messkopie habe ich frisch aus `origin/test-live` (114e752) gebaut und darauf `entwurf-3.json` mit `anwenden3.cjs` und `tipp-anwenden3.cjs` angewendet: `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/stufen-np3/neu3`. Ausgaben liegen in `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/stufen-np3/out/`, die Varianten in den Ordnern `vInsekten`, `vKaefer`, `vKoalaPVN` und `vRinde` daneben.

Alle Ausgaben des Autors stimmen byte-gleich mit meinen überein: `r7`, `je-tier`, `extra`, `nr30`, `wasser-p`, `wasser-e` und `tipp`. Die Zahlen aus Entwurf 3 gelten also.

**Gesamteindruck:** Nichts blockiert. Profi bleibt fordernd: 21 Tiere spielen Profi, davon fressen 16 Tiere und 5 Pflanzen. Kein Fallentext und kein Wort ist auf Profi ab 60 % (Text) oder 70 % (Wort) richtig. Entdecker bleibt machbar, weil dort die Futterart entscheidet: 95,8 % der 48 Tiere sind ohne Wissen über die Art lösbar. Zwei Behauptungen der Entscheidungen sind so nicht haltbar: E12 und E10 in der jetzigen Form.

### 1. Offen 1, Waschbär Entdecker: „Eukalyptusblätter“ nehmen
- **Gemessen:** Waschbär E L/K/Form 100/0/33 % (vorher 33/0/0). Entdecker gesamt (48 Tiere): einzige längste 23,3 % statt 21,9 % mit dem alten Text.
- **Kein echtes Ratemuster, aus drei Gründen:**
  - Die Länge zeigt auf dieselbe Antwort wie der gewollte Denkweg „der Waschbär frisst alles“. „Früchte, Nüsse und Krebse“ ist die einzige gemischte Antwort, keine Falle hat dieselbe Futterart (0 von 3). Die Länge lässt also kein Kind mit falschem Denken gewinnen.
  - Wer immer die längste Antwort wählt, liegt auf Entdecker bei 23,3 % und damit unter dem Zufall von 33 %.
  - Die Annahme im Auftrag stimmt nicht: Der Waschbär kommt nicht in jeder Runde. Entdecker zieht 5 von 48 Tieren (`RUNDEN_GROESSE`, `app/world-game-runde.ts:14`), also kommt er in etwa jeder zehnten Runde, dazu bei Wiederholungen.
- **Warum F1 getauscht wurde:** Die Kinder-Redaktion fand in M2 einen Fehler bei der Fairness. Karte und Auflösung sagen „Wald, hohle Bäume, Nüsse vom Baum“, Kinder sagen „frisst alles“. „Rinde von Birke und Ahorn“ ist nach Kinderlogik also nicht deutlich falsch. Ein Kind mit richtigem Gedanken kann daran scheitern. Ein Fehler bei der Fairness wiegt schwerer als ein Längenmuster bei einem einzelnen Tier.
- **Hinnehmen:**
  - „Akazienblätter“ und „Eukalyptusblätter“ stehen zusammen in der Liste. Das ist R4 („Blätter“ doppelt), und in einer von drei Paarungen fällt die richtige Antwort dadurch auf.
  - Für dieselbe Paarung gibt es schon einen Vorgänger, Gepard E. Sie zeigt ebenfalls auf die richtige Antwort.
  - Alle drei Tiere mit „immer längste“ (Meeresschildkröte, Sepia, Waschbär) stehen auf „Profi vorerst nicht“.

### 2. Offen 3, Papageitaucher Profi: „Fast nur Krill“
- **„Fast nur Krill“ (Entwurf 3):**
  - Die einzige vorhandene Falle, die aus demselben Lebensraum kommt (Meer), nicht halb richtig ist und auf Profi nicht tot ist.
  - L/K/Form 0/0/25 %. Wasser-Abkürzung Profi 2,4 % (21 Tiere).
  - Die Aufgabe verlangt echtes Wissen. Viele Kinder kennen Bilder von Papageitauchern mit Fischen im Schnabel.
- **Rückfall „Vor allem Insekten“** (gemessen, `vInsekten`):
  - Steht neben „Ameisen und Termiten“. Das ist eine Teilmenge nach R4, also genau das Paar, das in H1 bei der Schleiereule abgelehnt wurde.
  - Drei von vier Fallen kommen dann vom Land. Die Wasser-Abkürzung steigt auf 3,6 %, der Papageitaucher allein auf 25 %.
- **„Käfer, Raupen und Würmer“** (`vKaefer`) scheidet aus: Der Text ist auf Profi tot, weil sein Besitzer, der Igel, auf „Profi vorerst nicht“ steht. Die toten Fallen steigen von 2 auf 3, der Anteil der Profi-Aufgaben mit toter Falle von 4,8 auf 8,3 %.
- **Empfehlung:** Krill. Lehnt der `fakten-pruefer` Krill ab, nehmt „Vor allem Insekten“ und begründet den R4-Verstoß ausdrücklich gegenüber H1.

### 3. Walhai Profi (L 25 %) und Papageitaucher Profi (Form 25 %): an der Grenze, keine Ratemuster
- **Walhai:**
  - Alle drei Hinweise bündeln sich in derselben Dreierwahl, nämlich der ohne „Muscheln vom Meeresboden“. Dort ist die richtige Antwort die einzige längste (24 gegen 23, 16 und 17 Zeichen), die einzige einfache Form und die einzige mit einem Besitzer aus dem Wasser.
  - „kleine“ steht in jeder Dreierwahl nur in der richtigen Antwort. Auf Profi steht „kleine“ aber in vielen Fallen („Vor allem kleine Fische“ 6×, „Vor allem kleine Säugetiere“ 6×), es ist also kein Wort, das allgemein verrät.
  - Die Wasser-Abkürzung übertreibt: Robben gehören für Kinder ans Meer.
  - Ein sauberer Ersatz mit mindestens 24 Zeichen fehlt. Die vorhandenen Texte sind halb richtig („wirbellose Meerestiere“, „Fische, Vögel …“) oder Unsinn. Darum hinnehmen.
  - „Kaimane und Gürteltiere“ ist eine schwache Falle, weil Gürteltiere an Land leben. Das gleicht aber nur „kleine Säugetiere“ aus, das vorher auch schon schwach war. Der Walhai bleibt eine knappe Profi-Aufgabe wie bisher.
- **Papageitaucher:** Die Form zählt nur, weil das Skript „Fast nur …“ als andere Form wertet als „Vor allem …“. Für Kinder sind beide gleich gebaute Mengenangaben. Das wirkliche Muster liegt unter 25 %.

### 4. Offen 2, Koala Profi mit „Akazienblätter“: Weg (a) behalten
- **Fair:**
  - Nach dem Pflanzen-Tipp bleiben drei Pflanzen. In der Kinderlogik gehört die Akazie zu Afrika, und das verstärkt E1 („In Afrika haben Akazien spitze Dornen“) sogar noch.
  - Der Tipp führt also nicht zur Akazie. Nur ein Kind, das Akazien in Australien kennt, steht vor einer 50:50-Wahl. Das ist selten.
- **Fordernd:** Kaum. Koala gehört zu Eukalyptus, das wissen die meisten Kinder. Die Aufgabe ist so leicht wie Entdecker, wie schon in der Vorrunde.
- **Weg (b) ist deutlich schlechter** (gemessen, `vKoalaPVN`):
  - „Eukalyptusblätter“ wird in 4 Profi-Listen tot. Das macht 6 tote Fallen.
  - 20,0 % der Profi-Aufgaben hätten dann eine tote Falle, statt 4,8 %.
  - Profi hätte nur noch 4 Pflanzenfresser, genau die Grenze von E7.
- Das Restrisiko bei den Fakten entscheidet der `fakten-pruefer`.

### 5. Tipps E4 und E5
- **Gespielte Pflanzenfresser:** Ich habe den Tipp für alle fünf durchgelesen.
  - Giraffe, Biber und Panda: führt hin.
  - Biene: „welchen Teil davon“ holt das Kind von „Akazienhonig“ zurück.
  - Koala: siehe Punkt 4.
  - Keine Antwort steht wörtlich im Tipp. Der Tipp verrät die Futterart, danach bleiben drei Pflanzen, und die trennt nur das Denken in Erdteilen und Pflanzenteilen. Das ist gut.
- **Tiere auf „Profi vorerst nicht“** (nur in gespeicherten Profi-Runden):
  - Elefant und Känguru haben die Antwort „Pflanzen“. Sie ist die einzige Antwort mit dem Tipp-Wort „Pflanze“, und das Echo lenkt stark hin. Dass E9 hier grün ist, hängt an einem einzigen Buchstaben (Pflanze, Pflanzen).
  - Beim Strauß fragt der Mischkost-Tipp „mehr Pflanzen oder mehr Tiere?“, und seine Antwort lautet „Vor allem Pflanzen, auch kleine Tiere“. Der Tipp verrät sie damit fast. Bei Gorilla und Orang-Utan („Vorwiegend Pflanzen“) gilt dasselbe in schwächerer Form.
- **E12 ist falsch:** Dort steht „Kein Mischfresser hat ‚Pflanzen‘ als Antwort“. Gorilla, Orang-Utan und Strauß haben „Pflanzen“ in ihrer Antwort. E9 prüft nur, ob eine Antwort im Tipp steht, nicht ob ein Tipp-Wort in der Antwort steht.
- **Vorschlag:** Den Kommentar neben `FUTTER_TIPP` erweitern: „Mischfresser mit ‚Pflanzen‘ oder ‚Tiere‘ in der Antwort (Strauß, Gorilla, Orang-Utan) und Pflanzenfresser mit Oberbegriff (Elefant, Känguru): vor einer Rückkehr auf Profi Tipp oder Antwort neu fassen.“ Dazu Idee 1 als Test.

### 6. Tests E7 bis E10
- **E7:** Prüfbar, so lassen. Zählen nach `comparison` in `world-game-food-data.json`, ohne Tiere auf „Profi vorerst nicht“, nur Listen mit mindestens 3 Profi-Fallen.
- **E8:** Prüfbar. Besser über die öffentliche Funktion `worldGameAnswerCorrect('food', item, falle)` (`app/world-game-habitats.mjs:40`): Für jede Falle auf jeder Stufe muss sie `false` liefern.
  - `compatibleLegacy` ist nicht exportiert. Die Funktion deckt Alias und richtige Antwort zugleich ab, für `habitats` gleich mit.
  - Beispiel: Der Alias des Igels ist „Kleine wirbellose Tiere“.
- **E9:** Prüfbar, aber schwach (siehe Punkt 5). Ergänzen durch Idee 1.
- **E10 als Vergleich mit dem Erdteil: abraten.**
  - Der Test wird rot, obwohl die Aufgaben fachlich vertretbar sind: Bambus wächst auch in Afrika, Akazien auch in Australien.
  - Einträge wie „Mehrere Kontinente“ (Biene, Walhai) lassen sich keinem Erdteil zuordnen.
  - Bei der Biene sind die Fallen gar nicht über den Ort falsch, sondern über den Pflanzenteil („…blätter“).
- **E10, prüfbare Form: Begründungspflicht.**
  - Eine feste Tabelle im Test für jedes Paar aus gespieltem Profi-Pflanzenfresser und Pflanzenfalle, heute 5 × 3 = 15 Paare.
  - Je Paar ein Grund aus {`erdteil`, `lebensraum`, `pflanzenteil`, `ausnahme`} plus ein kurzer Satz. Bei `ausnahme` dazu Quelle und Nummer der Entscheidung.
  - Beispiele: Koala × Akazienblätter = `ausnahme`, Nr. 32. Giraffe × Bambus = `lebensraum` (Bergbambus, nicht Savanne). Biene × Eukalyptusblätter = `pflanzenteil`.
  - Der Test wird rot, wenn ein Paar ohne Eintrag ist (neue Falle oder Rückkehr auf Profi) oder ein Eintrag zu keinem echten Paar mehr gehört.
  - Ob die Gründe stimmen, prüft der `fakten-pruefer`, nicht der Test. F2 hätte er trotzdem erzwungen: Die Akazie beim Koala hätte einen Grund gebraucht.

### Unsicher
- Ob Kinder von 8 bis 12 Akazien mit Afrika verbinden und ob Kinder von 5 bis 7 bei zwei „…blätter“-Fallen die andere Antwort wählen, zeigt nur ihre Rückmeldung.
- Kinderlogik bei Kaimanen und Robben als Wassertiere: mein Urteil.

### Ideen
1. **Test „Tipp-Echo“:** Ein Wortstamm (ab 5 Buchstaben) aus dem Tipp darf in der richtigen Antwort nur stehen, wenn er auch in einer Falle derselben Liste steht. Das gilt für alle Tiere der Futterart, auch auf „Profi vorerst nicht“, mit Ausnahmeliste. Anlass: E9 ist bei „Pflanze“ und „Pflanzen“ nur zufällig grün, und E12 hat sich geirrt.
2. **Messung „Hinweisbündel“:** Je Dreierwahl zählen, ob einzige längste, einzige Form und Wasser-Abkürzung zusammenfallen. Anlass: Beim Walhai liegt jeder Wert für sich bei 25 %, also auf der Grenze, aber alle drei liegen in derselben Dreierwahl. Werte je Tier verdecken das.

### Für meine Anleitung
1. `messen-mit-r7.cjs` auf `test-live` liest `kat.json` aus dem festen Pfad `/home/user/wunderkompass/…`. Auf einer Messkopie meldet es deshalb fehlende Texte, obwohl die `kat.json` der Kopie sie hat. Nehmen: die Fassung aus `docs/entwurf/2026-12-01-fleisch-paket-2-entwurf-2/mess/` oder die aus dem Arbeitsordner mit `KAT=`.
2. **Zwei Ergänzungen:**
   - Entdecker zieht 5 und Profi 8 Tiere je Runde (`RUNDEN_GROESSE`, `app/world-game-runde.ts`). Das braucht man, um Muster einzelner Tiere zu gewichten.
   - Die Kernwort-Regel R4 („Blätter“, Insekten und Ameisen …) steht in `2026-11-30-tier-fallen-ueberarbeitung-entwurf-2-a.md`, Abschnitt 2, nicht in der Prüfdatei, auf die die Anleitung verweist.
