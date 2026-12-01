<!-- Bericht des Helfers (Kinder-Redaktion) wie geliefert, 01.12.2026; Pfade im Scratchpad gelten nur in diesem Chat. -->

## Kinder-Redaktion: Nachprüfung Fleisch-Paket 2, Entwurf 3 (`food`), nur das Geänderte

Ich habe Folgendes gelesen: `docs/fehler-nicht-wiederholen.md` (Abschnitt „Texte“), Entwurf 3 mit JSON, Entwurf 2 (JSON, für die Profi-Listen), Entscheidungen 2 und meinen Bericht aus der Vorrunde. Dazu kamen `tipp-anwenden3.cjs` (der Tipp gilt nur auf Profi und Experte), `mess3/neu3-tipp.txt`, die Kommentare über `hints` in `app/world-game-support.mjs`, die Karten von Giraffe, Chamäleon, Waschbär, Papageitaucher und Walhai, alle Auflösungen der betroffenen Tiere und den Giraffen-Eintrag in `app/animal-inquiries.json`. Geändert habe ich nichts.

**Gesamteindruck: gut.** Die Auflösungen E1 und E2 sind gelöst, die Karte liest sich ohne doppelte „Zweige“, und die neuen Fallen sind für Kinder nicht irreführend. Einen Fund gibt es, und er geht auf meinen eigenen Vorschlag aus der Vorrunde zurück: Der Mischkost-Tipp (E5) spiegelt drei Antworten fast wörtlich.

### 1. E1 Giraffe `futter`: passt
- M1 ist gelöst: „die Blätter“ und „ihrer Zunge“ haben jetzt einen eindeutigen Bezug. 152 Zeichen, 6/10/7 Wörter, keine Zahl.
- Kann: Mit „Akazien sind Bäume …“ ist die Erklärung von „Akazie“ weggefallen. Ein Kleines erkennt nur noch an „Dornen“ und „Blätter“, dass es um eine Pflanze geht. Vorschlag: „In Afrika haben **Akazienbäume** spitze Dornen.“ Das ergibt 157 Zeichen. Ob „Bäume“ für Afrika allgemein genug stimmt, entscheidet der `fakten-pruefer`. Ohne sein Ja bleibt der Satz wie er ist, das ist tragbar.

### 2. E2 Biber, Satz 3: passt
- „versenkt“ kennen Kinder aus „Schiffe versenken“, und dort heißt es dasselbe. Damit ist K1 gelöst (die Äste klingen nicht mehr nach Herausfischen).
- 13 Wörter, genau an der Grenze, 174 Zeichen. „als Vorrat unter dem Eis“ bleibt etwas verkürzt, aber mit „Für den Winter“ davor ist es verständlich.

### 3. Tipps E4 und E5

**E4 Pflanzen-Tipp: passt.**
- Die Sätze haben 7, 8 und 6 Wörter. Es ist keine reine Ortsfrage mehr, und der Teil „oder welchen Teil davon“ funktioniert jetzt auch beim Panda.
- Gegen die Listen der 5 gespielten Tiere gelesen: Keine Falle wird gestützt, die nicht schon bekannt war. Bekannt ist der Koala mit „Akazienblätter“ (Offen 2). Bei der Biene zieht Akazienhonig zu „Akazienblätter“, das fängt „Lies jede Antwort bis zum Ende“ ab.
- Beim Panda zeigt „Was wächst dort, wo das Tier lebt?“ fast auf den Kartensatz „Dort wächst viel Bambus.“ Das ist Hilfe über die Karte, nennt die Antwort aber nicht. Weil der Panda ohnehin leicht ist, kann das so bleiben.
- Gegen „Profi vorerst nicht“ gelesen, falls diese Tiere zurückkommen:
  - „Welche Pflanze frisst es, oder welchen Teil davon?“ ist fast wörtlich „Blätter und andere **Pflanzenteile**“ (Okapi).
  - Fast wörtlich ist es auch „**Pflanzen**“ (Elefant, Känguru).
  - Der geplante Test E9 prüft nur, ob eine Antwort ganz im Tipp steht. Er findet das nicht, denn „pflanzen“ steckt nicht in „Pflanze frisst“.
  - Kann, um das schon jetzt auszuschließen: „Was wächst dort, wo das Tier lebt? **Was davon frisst es, und welchen Teil?** Lies jede Antwort bis zum Ende.“ (105 Zeichen, 7/7/6 Wörter, ohne den Wortstamm „pflanz“). Sonst reicht der Kommentar aus E9, er sollte dann aber die sechs Tiere ausdrücklich nennen.

**E5 Mischkost-Tipp: ändern.**
- Alle 7 Mischfresser stehen auf „Profi vorerst nicht“. Drei davon spiegelt die erste Frage „Frisst das Tier mehr Pflanzen oder mehr Tiere?“ fast wörtlich:
  - Strauß „Vor allem Pflanzen, auch kleine Tiere“: Das ist genau die Antwort auf diese Frage.
  - Gorilla und Orang-Utan „Vorwiegend Pflanzen“ (vorwiegend heißt mehr).
- Unter Fallen aus Listen („Früchte, Nüsse und Krebse“) wäre damit nur die richtige Antwort so geformt, dass sie auf die Tipp-Frage passt.
- Der Satz in E12 („Kein Mischfresser hat ‚Pflanzen‘ als Antwort“) stimmt heute nicht: Drei Antworten enthalten das Wort. Der Test aus E9 findet das nicht.
- Vorschlag: „**Was frisst das Tier alles?** Passt jeder Teil einer Antwort zu ihm? Lies jede Antwort bis zum Ende.“ (97 Zeichen, 5/7/6 Wörter). Damit ist kein Futterwort im Tipp.
- Restrisiko: „alles“ und „jeder Teil“ deuten auf Listen. Für Gorilla und Orang-Utan mit „Vorwiegend Pflanzen“ wäre das wieder neu zu lesen, wenn sie auf Profi zurückkommen. Das deckt der E9-Kommentar ab.
- Dazu E9 und E12 schärfen: Neben dem ganzen Text auch gleiche Wortstämme prüfen (die ersten 6 Buchstaben, „pflanz“, „tiere“). Das kann gegen die Antworten der eigenen Futterart laufen, auch bei Tieren auf „Profi vorerst nicht“, wenn E4 ohne „Pflanze“ kommt.

### 4. E6 Kartensatz und Offen 5 (`animal-inquiries.json`): passt
- Der Kartensatz ist gut: 10 Wörter, „sie“ bezieht sich klar auf „Giraffen“. Die Kurzfassung liest jetzt „Dornen“ und dann „Blätter und junge Zweige“, nichts doppelt.
- Die Inquiry kann nur „Zweigen“ → „Dornen“ tauschen, wie der Autor vorschlägt. Das ist stimmig mit dem neuen Beleg, und der Hinweis nennt die Antwort weiter nicht.
- Die Antworttexte bleiben, wie vom Autor vorgeschlagen. Das ist auch nötig: `tests/animal-learning.test.mjs`, Zeile 28 speichert sie als Antwort im Pass.
- Kann, ein Wort kindgerechter: Frage „Was **hilft beim** Fressen zwischen Dornen?“ statt „Was unterstützt das Fressen …“. Die Frage bleibt in der Datei einmalig, ich habe nachgesehen.
- Der Rest des Eintrags ist alter, erwachsener Ton („beschreibt eine Strecke“, „erfüllen dabei welche Aufgabe“, Passiv). Rückmeldung 2 ist immer „Antwort + Rückmeldung 1“. Das gilt für die ganze Datei (beim Panda genauso) und gehört nicht in dieses Paket, siehe Ideen.
- `animal-detective-clues.json` („zwischen dornigen Zweigen“) kann bleiben. Dass der Wortlaut leicht abweicht, schadet dem Rätsel nicht.

### 5. Offen 6 („spitze Dornen“, „lange Zunge“ in E1 und E6): passt
- Die Texte stehen an verschiedenen Orten. Die Kurzfassung liest die Spiel-Auflösung nicht, also hört ein Kind nichts zweimal am Stück.
- Das Wiedererkennen zwischen Karte und Spiel ist eher Hilfe. E1 bringt trotzdem etwas Neues (Spucke umhüllt Dornen).
- Insgesamt kommt „Zunge“ bei der Giraffe viermal vor (Rätsel, Detektiv-Auflösung „dunkle Zunge“, Futter, Karte), jedes Mal mit einer anderen Tatsache. Das ist tragbar.

### 6. Chamäleon Entdecker „Vorwiegend Pflanzen“: passt, auf Entdecker tragbar
- „ins dichte Laub“ steht in der Zuhause-Auflösung, die man nur nach einer richtigen Antwort im Lebensraum-Spiel sieht, und es geht dort ums Schlafen. Das zieht kaum.
- Etwas stärker ziehen die Kartenzeile „Büsche und Bäume“ und Echsen, die Kinder als Pflanzenfresser kennen (Leguan).
- Dagegen stehen die Futterzeile „Vor allem Insekten“, die Detektiv-Auflösung „fängt Beute“ und die Entdecker-Denkfrage „Pflanzen, andere Tiere oder beides?“.
- Gut: „Vorwiegend Pflanzen“ und „Vor allem Insekten“ haben dieselbe Form, die Falle verrät sich also nicht über die Form.
- Formal R4: „Eukalyptusblätter“ ist eine Teilmenge von „Pflanzen“. Beide Pflanzen-Fallen fallen damit zusammen weg. Das ist dasselbe Muster wie bei Blauwal und Aal auf Entdecker, das ich schon als tragbar beurteilt habe.
- Wort: „vorwiegend“ kennen 5- bis 7-Jährige meist nicht. In der Lesart „Wort unbekannt“ bleibt „Pflanzen“ übrig, das ist weiter sicher falsch.

### 7. Neue Fallen (Weg A): nichts irreführend
- **Waschbär E „Eukalyptusblätter“:** sicher falsch, Kinder kennen den Koala. Mit zwei „…blätter“-Fallen und „Zebras und Gnus“ ist die Liste sehr leicht und die richtige Antwort immer die längste. Das misst der `stufen-pruefer`.
- **Panda P „Vor allem Robben“:** eine schöne Falle (der Panda ist ein Bär wie der Eisbär), sicher falsch, K4 ist gelöst.
- **Walhai P „Kaimane und Gürteltiere“:** passt nicht zu „winzige Nahrungsteilchen“ auf der Karte. Ein Muster „unbekannte Wörter“ entsteht nicht, denn auch die richtige Antwort hat ein unbekanntes Wort („Plankton“). K5 ist gelöst.
- **Papageitaucher P „Fast nur Krill“:** für Kinder nicht irreführend. „Krill“ ist auf Profi oft unbekannt, die Falle bleibt dann „Fast nur …“ und keine Teilmenge. Ob „fast nur“ stimmt, entscheidet der `fakten-pruefer` (Audubon).

**Wörter, die Kinder anders kennen könnten:** „versenkt“ (aus dem Spiel, gleiche Bedeutung, gut), „Dornen“ (Rosen, passt), „Laub“ (passt), „vorwiegend“ (unbekannt, siehe oben), „Krill“ und „Kaimane“ (unbekannt, auf Profi tragbar).

### Vorschlag für `more`
Entfällt für dieses Paket.

### Unsicher
- Ob „Akazienbäume“ für Afrika stimmt (`fakten-pruefer`).
- Ob Kinder bei „Was frisst das Tier alles?“ eine Liste als Antwort erwarten. Dazu wäre der `stufen-pruefer` hilfreich, sobald ein Mischfresser auf Profi kommt.

### Ideen
1. **`app/animal-inquiries.json` in eine eigene Textrunde.**
   - Anlass ist der Giraffen-Eintrag, beim Panda ist es genauso: erwachsener Ton („Messrichtungen … getrennt beschreiben“, „beschreibt eine Strecke“, „erfüllen dabei welche Aufgabe“).
   - Rückmeldung 2 wiederholt immer Antwort und Rückmeldung 1, das klingt nach einem erzeugten Muster.
   - Die Antworttexte bleiben wegen des Passes, nur Fragen, Rückmeldungen und Hinweise werden neu geschrieben. Das gehört ins BACKLOG.
2. **Ein guter Vergleich geht verloren.** Die alte Futter-Auflösung der Giraffe hatte „Wie eine Kuh kaut sie ihr Futter später noch einmal“. E1 ersetzt sie. Der Satz könnte, nach Prüfung durch den `fakten-pruefer`, in `more` oder `surprise` der Giraffen-Karte wandern; dort steht heute nur Erwachsenes zum Schutz.

### Für meine Anleitung
1. Tipps nicht nur auf wörtliches Enthalten prüfen, sondern auch auf **Spiegel-Formen**: Eine Frage „mehr A oder mehr B?“ gegen Antworten wie „Vor allem A“ oder „Vorwiegend A“, und gleiche Wortstämme („Pflanze“ gegen „Pflanzen“ und „Pflanzenteile“). Das gilt immer auch für Tiere auf „Profi vorerst nicht“. Anlass: E5, mein eigener Vorschlag aus der Vorrunde.
2. Wird ein Kartenabsatz eines Tiers geändert, die Stellen mitlesen, die ihn aufgreifen: `app/animal-inquiries.json` (Beleg wörtlich; Frage, Rückmeldung und Hinweis nehmen den Wortlaut auf; Antworttexte sind im Pass gespeichert und bleiben) und `app/animal-detective-clues.json` (der Rätselsatz).
