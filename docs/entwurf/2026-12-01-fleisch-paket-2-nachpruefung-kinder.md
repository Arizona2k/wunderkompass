# Nachprüfung Fleisch-Paket 2, Entwurf 2: kinder

Helfer: `kinder-redaktion` (opus/high), 01.12.2026. Bericht unverändert gesichert; Entscheidungen folgen in der Entscheidungstabelle.

## Kinder-Redaktion: Nachprüfung Fleisch-Paket 2, Entwurf 2 (`food`)

Ich habe zuerst `docs/fehler-nicht-wiederholen.md`, die Entscheidung Nr. 1–33 und meinen ersten Bericht gelesen. Gelesen habe ich dann den Entwurf `/home/user/wunderkompass/docs/entwurf/2026-12-01-fleisch-paket-2-entwurf-2.md` mit `…/entwurf-2/entwurf-2.json`. Verglichen habe ich mit dem Stand von test-live: Fallen, alle drei Auflösungen je Tier, die Karten von Giraffe, Biber, Waschbär, Koala und Panda sowie Tipp und Denkfrage in `app/world-game-support.mjs`. Die Besitzer der Fallen habe ich über `animal.diet` bestimmt. Auf Profi gespielt sind 21 Tiere (alle außer denen in der neuen PVN-Liste). Geändert habe ich nichts. Zeichen habe ich von Hand gezählt.

### 1. Gesamteindruck: **gut** (Fallenlisten: **gut bis geht so**)
- Die vier Auflösungen sind kurz, warm und gut zum Vorlesen. „Akazie“ wird jetzt erklärt, „Vorrat“ ist bekannt.
- Die neuen Antworten sind verständlich. Ab etwa 7 kennen Kinder Birke und Ahorn aus dem Sachunterricht, und „…blätter“ macht „Akazienblätter“ auch ohne Bild lösbar.
- Meine Funde C1 bis C9 sind gelöst. Neu ist ein Fall: Beim Waschbär auf Entdecker ist der Biber-Text für Kinder plausibel. Dazu passt der Mischkost-Tipp nicht zu einer früheren Lehre.

### 2. Befunde

**Muss**

**M1 · Giraffe, Auflösung Satz 2: zweimal „ihre“ mit verschiedenem Bezug.**
- „Die Giraffe zupft **ihre** Blätter …“ meint die Akazien. Gleich danach meint „**Ihre** dicke, klebrige Spucke“ die Giraffe.
- Beim Vorlesen hört ein Kind „die Blätter der Giraffe“.
- Vorschlag: „Die Giraffe zupft **die** Blätter mit **ihrer** langen Zunge ab.“ Das ergibt 152 Zeichen, 10 Wörter.
- Kann dazu, mit Prüfung durch den `fakten-pruefer`: „… umhüllt verschluckte Dornen. So piksen sie nicht.“ Das ergibt 173 Zeichen. Nach der Quelle SDZ („coats any thorns“) ist das gemeint, aber nicht wörtlich belegt.

**M2 · Waschbär Entdecker: „Rinde von Birke und Ahorn“ ist nach Kinderlogik nicht „deutlich anders“.**
- Die eigene Karte sagt „Waschbären leben im Wald“ und „Früchte und Nüsse“. Die Zuhause-Auflösung sagt „klettert gut und schläft gern in hohlen Bäumen“ und „aus Nordamerika … nach Europa“.
- Birke und Ahorn wachsen genau dort. Anders als bei Giraffe und Koala schützt hier also kein Ort. Für Kinder gilt außerdem: „Der Waschbär frisst alles, sogar Müll.“
- Ein Kind denkt: „Er klettert auf Bäume und frisst Nüsse vom Baum. Dann frisst er vielleicht auch Rinde.“ Das Wort steht nicht wörtlich auf der Karte, aber der Oberbegriff „Bäume“ trägt es.
- Vorschlag (Weg A, nur Tausch):
  - „Rinde von Birke und Ahorn“ → „**Eukalyptusblätter**“. Das ist sicher falsch, Kinder kennen den Koala, und es ist keine Teilmenge.
  - Haken: Die richtige Antwort (25 Zeichen) wird dann die einzige längste. Längengleich ist nur „Kaimane und Gürteltiere“ (23 Zeichen). Dort sind beide Wörter für Kleine unbekannt, und so entsteht das Muster „unbekannte Fallen“.
  - Nicht nehmen: „Nektar und Pollen“, denn Kinder denken bei Waschbär an Bär, und Bären mögen Honig.
- Messen und entscheiden muss der `stufen-pruefer`.

**M3 · Mischkost-Tipp (Nr. 28) wiederholt eine verworfene Ortsfrage.**
- Der Tipp lautet: „Wo sucht es sein Futter: im Wasser, am Boden oder auf Bäumen?“ Der Kommentar über `hints` in `app/world-game-support.mjs` (Zeile 144 f.) sagt ausdrücklich: „Nicht nach dem Ort“. Beim Biber führte eine Ortsfrage zu Fisch.
- Beim Waschbär auf Profi (Entwurfsliste) zeigt jeder Ort auf eine Falle: Wasser auf „Algen und Zooplankton“ und „Fast nur Krill“, Boden auf „Ameisen und Termiten“.
- Die Frage liegt außerdem nah an der Profi-Denkfrage „Wie kommt dieses Tier an sein Futter?“ (Fund vom 30.11.2026: Tipp und Denkfrage nicht doppelt).
- Heute spielt kein Mischkost-Tier auf Profi, der Text wäre also vorerst tot. Er sollte aber nicht mit einem bekannten Fehler eingebaut werden.
- Vorschlag (118 Zeichen): „Frisst das Tier mehr Pflanzen oder mehr Tiere? Passen alle Teile einer Antwort zu ihm? Lies jede Antwort bis zum Ende.“

**Kann**

**K1 · Biber, Auflösung Satz 3** (13 Wörter, genau an der Grenze).
- „sammelt er Äste im Teich“ klingt, als fische er Äste heraus. Der Nachsatz „als Vorrat unter dem Eis“ ist für 6-Jährige verkürzt.
- Vorschlag A, zwei Sätze mit 8 und 7 Wörtern (178 Zeichen): „Im Herbst legt er Äste in den Teich. Das ist sein Vorrat unter dem Eis.“ Ob „Herbst“ stimmt, prüft der `fakten-pruefer`; die Quelle sagt „for winter“.
- Vorschlag B, nur ein Wort anders (174 Zeichen): „Für den Winter **versenkt** er Äste im Teich, als Vorrat unter dem Eis.“

**K2 · Koala, Auflösung Satz 3:** „Sein Körper ist daran angepasst.“
- „angepasst“ ist abstrakt, und „daran“ zeigt unklar auf Blätter oder Gift.
- Vorschlag in gleicher Länge (179 Zeichen): „Sein Körper kommt damit zurecht.“ Nur wenn der `fakten-pruefer` das nicht wieder zu absolut findet (wie „verträgt“). Sonst so lassen.

**K3 · Pflanzen-Tipp:** Die Pflanze zuerst nennen, damit „Wo lebt das Tier?“ nicht allein als Ortsfrage wirkt (beim Biber: Wasser, also Fisch).
- Vorschlag (102 Zeichen): „Was wächst dort, wo das Tier lebt? Welchen Teil der Pflanze frisst es? Lies jede Antwort bis zum Ende.“
- Sonst ist der Tipp verständlich und verrät nichts. Dass „Welchen Teil der Pflanze“ die eine Tierfalle je Liste ausschließt, ist Hilfe, nicht die Lösung.
- Für Giraffe und Koala (Birke und Ahorn wachsen nicht in Afrika oder Australien) ist der Ort genau der richtige Gedanke.

**K4 · Panda Profi: „Fast nur Krill“** neben der eigenen Kartenzeile „Sie fressen **fast nur** Bambus.“
- In der Lesart „Wort unbekannt“ (Krill) bleibt „Fast nur …“ übrig. Das ist dieselbe Form wie auf der eigenen Karte, und ein Kleines rät „vielleicht eine Bambus-Art“.
- Wegen der berühmten Antwort „Bambus“ ist das Gewicht gering.
- Tausch: → „Muscheln vom Meeresboden“ oder „Vor allem Robben“ (der Panda ist ein Bär wie der Eisbär: eine schöne Falle, die sicher falsch ist). Die Länge misst der `stufen-pruefer`.

**K5 · Walhai Profi (alter Stand in der Nähe, kein Bestandsschutz):** „Vor allem kleine Säugetiere“.
- In der Lesart „Plankton unbekannt“ wird die richtige Antwort „Kleine Tiere im Plankton“ zu „Kleine Tiere“. Die Falle steckt dann halb in der richtigen Antwort.
- Neben Z2 „Vor allem Robben“ kommt R4 nach Kinderlogik dazu, denn Robben sind Säugetiere.
- Tausch: „Vor allem kleine Säugetiere“ → „Kaimane und Gürteltiere“. Z2 selbst ist gut: „Haie fressen Robben“ ist ein echter Kinder-Irrtum.
- Dasselbe „kleine“-Muster in alter Form gibt es beim Feuersalamander Profi; dort trennt der Größen-Tipp.

**K6 · Giraffen-Karte:**
- Die Kurzfassung liest nacheinander „… Blätter zwischen dornigen **Zweigen**“ und „Sie fressen Blätter und junge **Zweige**, oft von Akazien.“
- Vorschlag für den Absatz: „Mit der langen Zunge erreichen sie Blätter zwischen spitzen Dornen.“ Die neue Kartenzeile selbst ist gut, „Triebe“ ist weg.

**K7 · Nicht in der Entscheidungstabelle:** Mein Fund C10 aus der ersten Prüfung ist noch offen.
- Seeadler Profi: Bei unbekanntem „wirbellose“ wird „Verschiedene wirbellose Meerestiere“ zu „Verschiedene Meerestiere“, und das umfasst die Fische der richtigen Antwort.
- Walross Profi: „Kleine Tiere im Plankton“ wird zu „Kleine Tiere“, und das umfasst Muscheln und Würmer.
- Bitte bewusst entscheiden oder ins BACKLOG.

**Geprüft, in Ordnung (hinnehmen)**
- **Biber-Kartenzeile:** „Rinde und Zweige von Weide, Pappel, Birke und Ahorn, dazu Wasserpflanzen.“ Verständlich, 11 Wörter, ohne „Blätter“. Die Liste von vier Bäumen ist gerade noch gut.
- **Biber Profi:** Auf der Karte und in der Auflösung steht kein „Blätter“ mehr. Die Detektiv-Auflösung „fällt Bäume“ zieht leicht zu Akazie und Eukalyptus; „…blätter“ und die Tipp-Frage „Welchen Teil?“ trennen das sauber.
- **Waschbär-Auflösung:** gut, sie greift „Vorderpfoten“ von der Karte auf.
- **„Fast nur Krill“:** verständlich, „fast nur“ kennen Kinder.
- **Panda Entdecker „Zebras und Gnus“:** absurd, aber sicher falsch und eher lustig. Nicht verwirrend.
- **Blauwal Entdecker „Pflanzen“ und Aal Entdecker „Vorwiegend Pflanzen“** neben „Bambus“: Der Oberbegriff macht das Ausschließen nur leichter (alle Pflanzentexte fallen gemeinsam weg). Er führt kein Kind zu einer falschen Antwort. Auf Entdecker tragbar; beim Aal wegen der Wort-Quote ohnehin besser so.
- **Koala Profi und Giraffe Profi „Rinde von Birke und Ahorn“:** Wer Birke und Ahorn nicht kennt, liest nur „Rinde“, und das ist halb richtig. Die Koala-Zuhause-Auflösung sagt sogar „Krallen … in die Rinde“. Tragbar, weil die richtige Antwort berühmt ist und der Tipp auf den Ort zeigt (Entscheidung Weg 1).
- **Feuersalamander** („versteckt sich unter Holz“) und **Kurzschnabeligel** („hohle Baumstämme“) mit dem Biber-Text: Ort ist nicht gleich Futter. Plausibel und sicher falsch, also gute Fallen.
- **Doppeltes:** kein Text kommt zweimal in einer Liste vor, und es gibt keine wörtliche Teilmenge.

### 3. Vorschlag für `more` („Mehr erfahren“)
Entfällt für dieses Paket. Die Biber- und die Waschbär-Karte bleiben sehr erwachsen („Maß und Messrichtung“, „Barriere … Aufenthaltsraum“); das steht schon im BACKLOG.

### 4. Unsicher
- Ab welchem Alter Kinder Birke und Ahorn beim Namen kennen. Meine Schätzung: ab 2. Klasse, Kleine eher nicht.
- Panda und „Welchen Teil der Pflanze?“: Ein Kind denkt vielleicht an Bambusblätter, und das zieht zu den beiden „…blätter“-Fallen. Wegen „Bambus“ wohl folgenlos.
- Biene Profi: Kinder kennen „Akazie“ gerade vom Akazienhonig. Nur „…blätter“ macht die Falle falsch, dafür hilft „Lies jede Antwort bis zum Ende“.
- Fakten: „Herbst“ (K1), „zurecht“ (K2), „piksen“ (M1).

### Ideen
1. **Eine Futterzeile für alle Tierkarten.**
   - 27 Karten haben „Nahrung:“ mit Stichworten (aus `enrich_world.py`), 20 Karten „Was frisst es?:“ mit einem Satz.
   - Die Kurzfassung liest beide Formen. Anlass: Der Biber bekommt jetzt eine lange Stichwortzeile, die Giraffe einen Satz.
   - Vorschlag: alle auf „Was frisst es?“ mit kurzem Satz, dazu ein Test. Vorher prüfen, welche Tests und Skripte nach dem Wortlaut der Zeile suchen (`kartenText` im Entwurf tut das).
2. **Abwechslung messen.**
   - Auf Entdecker steht „Rinde von Birke und Ahorn“ nach dem Entwurf in 15 von 48 Listen, „Akazienblätter“ in 10 und „Zebras und Gnus“ in 8. Richtig ist jeder Text nur einmal.
   - Wer oft spielt, sieht vor allem den Biber-Text immer wieder; die Eintönigkeit verschiebt sich von „Bambus“ und „Eukalyptus“ dorthin.
   - Vorschlag: eine Obergrenze je Fallentext und Stufe als Messwert für den `stufen-pruefer`.

### Für meine Anleitung
1. **Neue Tipps zuerst gegen die Kommentare über `hints` und `schluss` in `app/world-game-support.mjs` lesen.** Dort stehen frühere Ablehnungen („Nicht nach dem Ort“). Dazu der Satz: Die Futterart je Tier (`comparison`) steht in `app/world-game-food-data.json`, und seit Paket 2 hängt der Profi-Tipp daran. Auch Tipps für Futterarten, die gerade nicht auf Profi spielen, werden geprüft.
2. **Die Regel „Falle gegen die eigene Karte lesen“ erweitern:** nicht nur gleiche Wörter, auch Oberbegriffe („Wald“, „Bäume“, „klettert“ gegen „Birke und Ahorn“ beim Waschbär) und gleiche Satzformen („fast nur Bambus“ gegen „Fast nur Krill“ in der Lesart „Wort unbekannt“).
