# Fleisch-Paket, Paket 1 „Raubtiere“: Prüfberichte

Geprüft wird `2026-11-30-fleisch-paket-entwurf-1.md` (Daten: `2026-11-30-fleisch-paket-1/entwurf.json`). Die Prüfer arbeiten gleichzeitig und unabhängig (`/textrunde`, Schritt 3). Ihre Berichte stehen hier unverändert, danach folgt die Entscheidungstabelle.

## Fakten

(läuft)

## Kinder

Bericht der `kinder-redaktion` (opus/high), eingegangen 30.11.2026, 18:00 Uhr deutscher Zeit, im Wortlaut unverändert (nur die Überschriften eine Ebene tiefer):

### Bericht kinder-redaktion: Fleisch-Paket, Entwurf 1

Geprüft habe ich `/home/user/wunderkompass/docs/entwurf/2026-11-30-fleisch-paket-entwurf-1.md`. Zum Vergleich habe ich die heutigen Listen in `app/world-game-tier-fallen.json`, die alten Auflösungen, den Tipp und die Denkfrage in `app/world-game-support.mjs` und die Regeln R1 bis R8 gelesen. Die Prüfdatei habe ich nicht gelesen. Geändert habe ich nichts.

#### 1. Gesamteindruck: **gut**, mit zwei Stellen, die vor dem Einbau geändert werden müssen

Die genaueren Antworten sind ein echter Gewinn: Mit „Zebras und Gnus“ oder „Vor allem Robben“ kann sich ein Kind etwas vorstellen, mit „Fleisch“ nicht. Auch die Rückmeldung „passt zu: Löwe“ lehrt so mehr.

Die Profi-Fallen sind fast alle nur über den Erdteil falsch. Zwei Auflösungen (Tiger, Jaguar) erklären aber nur, wie das Tier jagt. Ein Kind, das „Zebras und Gnus“ gewählt hat, liest „jagt große Tiere“ und denkt: „Zebras sind doch groß.“ Dazu kommt beim Löwen eine Falle, die nach Kinderbuch-Wissen halb stimmt.

#### 2. Befunde

**B1 · Löwe, Profi-Fallen: „Vor allem kleine Antilopen“ (blockierend: ja)**
- **Problem:** „Löwen jagen Antilopen“ steht in sehr vielen Kinderbüchern (dazu „König der Löwen“). Ein Kind mit diesem Wissen wählt die Falle und erfährt, sie gehöre zum Gepard. Falsch ist sie nur über „vor allem kleine“. Das ist genau der Fall „Fleisch stimmt halb“: Nach der Lesart des Kindes ist die Falle richtig. Der Autor markiert dieselbe Stelle als Fakten-Grenzfall (⚠⚠).
- **Vorschlag:** ersetzen durch „Vor allem Robben“. Die wenigen Namib-Löwen fallen über „vor allem“ heraus; das prüft der `fakten-pruefer`. Kein Kind verbindet Löwen mit Robben. Liste danach: `["Tapire und Gürteltiere","Vor allem Robben","Vor allem kleine Fische","Insekten"]`. Die richtige Antwort (15 Zeichen) ist weder die längste noch die kürzeste.
- **Ersatz:** „Vor allem kleine Säugetiere“; das bringt R6 auf 9.
- R8 muss danach neu gerechnet werden: „Antilopen“ steht dann in einer Profi-Liste weniger.
- Beim Tiger ist dieselbe Falle für Kinder unauffällig: Tiger und Antilopen kommen in Kinderbüchern kaum zusammen vor.

**B2 · Auflösungen Tiger und Jaguar erklären die Fallen nicht (blockierend: ja, aber schnell behoben)**
- **Problem:** Die Profi-Fallen sind über den Ort falsch (Zebras gibt es nur in Afrika, Tapire und Gürteltiere nur in Amerika). „Der Tiger jagt am liebsten große Tiere“ passt aber auch zu Zebras, Robben und Tapiren. „Tiere, die am Boden leben“ passt beim Jaguar auch zu Zebras und Antilopen. Das Kind lernt aus der Auflösung nicht, warum seine Wahl falsch war.
- Dazu schleichen drei von fünf Raubtieren in ihrer Auflösung (Löwe, Gepard, Tiger). Wer mehrere Runden spielt, liest immer dasselbe.
- **Vorschlag Tiger** (alle Sätze unter 12 Wörtern, etwa 160 Zeichen, keine Zahl): „Der Bengaltiger lebt in Asien und jagt am liebsten große Tiere. Er wartet gut versteckt, bis die Beute nah ist. Dann packt er sie mit einem Biss in den Nacken.“
  - Quelle WWF: Verbreitung, „Lauerjäger“, „Biss in den Nacken“.
  - So steht auch „Bengaltiger“ da wie in allen anderen Auflösungen, nicht nur „Tiger“. „sprintet“ fällt weg; „rennt“ wäre ohnehin kindgerechter.
- **Vorschlag Jaguar** (etwa 125 Zeichen): „Der Jaguar hat einen sehr kräftigen Biss. Damit knackt er sogar harte Panzer. Er jagt in Amerika, oft nachts aus dem Versteck.“
  - Der erste Satz nennt jetzt das Merkmal, das zu Gürteltieren führt. „Tiere, die am Boden leben“ (ein Nebensatz mit unklarem Merkmal) fällt weg.
  - Quellen: SDZ („all American“, „at night“, „ambush“, kräftige Kiefer).
  - „Panzer“ ist für Gürteltiere nicht eigens belegt (Hinweis des Autors), das entscheidet der `fakten-pruefer`. „Schildkröte“ darf nicht stehen, weil die Meeresschildkröte ein Spieltier ist.

**B3 · Auflösung Löwe (blockierend: nein, dringend empfohlen)**
- **Problem:** „Große Tiere wie Zebras schafft der Löwe, weil …“ beginnt mit dem Objekt; das ist für 5- bis 7-Jährige beim Vorlesen schwer. „schafft“ kann ein Kind als „schafft weg“ lesen. Außerdem springt das Subjekt vom Löwen zu den Löwinnen.
- **Vorschlag** (etwa 143 Zeichen, eine Gruppe von Löwinnen als Merkmal zuerst): „Bei Löwen jagen meist die Löwinnen, oft gemeinsam. Sie schleichen sich von verschiedenen Seiten an. So fangen sie sogar große Tiere wie Zebras.“
  - Der Satz vom Beutestehlen fällt aus Platzgründen weg; er steht schon in der alten Auflösung.
  - Quelle Smithsonian: „Females … primary hunters“, „several lions … from different angles“.

**B4 · Auflösung Gepard: das Wort „Antilopen“ wird nicht erklärt (nein)**
- **Problem:** Auf Entdecker ist „Vor allem kleine Antilopen“ die richtige Antwort. Viele 5- bis 7-Jährige kennen das Wort nicht und finden die Antwort nur, weil sie die übrigen ausschließen. Die Auflösung sollte darum zeigen, dass Antilopen flinke Tiere sind.
- **Vorschlag** (etwa 150 Zeichen, eine Zahl): „Kleine Antilopen sind flink, aber der Gepard ist noch schneller. Er schleicht sich erst nah heran. Dann rennt er los, doch nur etwa 20 Sekunden lang.“

**B5 · Auflösung Chamäleon (nein)**
- **Problem:** Auch hier steht das Objekt vorn („Insekten fängt das Chamäleon …“). „schnellt“ ist ein Wort aus Büchern, kaum aus der Kindersprache.
- **Vorschlag:** „Das Chamäleon fängt Insekten mit seiner klebrigen Zunge. Es wartet, bis ein Insekt sich nicht mehr bewegt. Dann schießt die Zunge weit heraus.“

**B6 · Eisbär und Papageitaucher (nein, sind in Ordnung)**
- „Luft holen“ ist gut: Kinder erfahren nebenbei, dass Robben atmen müssen. „wo“ als Bezugswort ist kindgerecht. „Meereis“ verstehen Kinder aus den Wortteilen.
- „Erdhöhlen“ verstehen Kinder. Etwas leichter wäre: „An der Küste gräbt er Höhlen in die Erde, oft auf Inseln.“ Das ist kein Muss.

**B7 · Fachwörter auf Entdecker (Frage 2; nein)**
- Unbekannte Wörter schaden in einer Falle kaum, wenn ein bekanntes Wort daneben steht und sie als Tier erkennbar macht:
  - „Zebras und Gnus“: Zebras kennt jedes Kind.
  - „Tapire und Gürteltiere“: Das Wort „-tiere“ verrät es.
  - „Hirsche und Wildschweine“ und „Robben“ kennen Kinder.
- Die Rückmeldung „passt zu: Löwe/Jaguar“ lehrt dann das neue Wort.
- **Ausnahme Känguru:** In „Vor allem kleine Antilopen“ steht nichts Bekanntes daneben. Ein 5-Jähriger kann „Antilopen“ für etwas Essbares aus Pflanzen halten, dann stehen zwei „Pflanzen“ zur Wahl.
  - **Vorschlag:** beim Känguru stattdessen „Hirsche und Wildschweine“ (Liste `["Hirsche und Wildschweine","Insekten","Fische, Vögel und auch tote Tiere"]`). Das ist keine Teilmenge einer anderen Falle, und die Länge ist fast gleich (24 statt 26 Zeichen).
- „Vorwiegend“ (Gepard, Entdecker) kennen 5- bis 7-Jährige nicht. Der Text gehört zum Gorilla und wird in Paket 2 ersetzt.

**B8 · Jaguar Profi: „Kleine wirbellose Tiere“ neben „Tapire und Gürteltiere“ (Frage 3, Offen 3; nein)**
- Die Gefahr ist klein. Im Sachunterricht lernen 8- bis 10-Jährige „wirbellos“ an Würmern, Schnecken, Insekten und Krebsen. Ein Kind könnte zwar „Panzer, also wirbellos“ denken.
- Wer aber weiß, dass Jaguare Gürteltiere fressen, nimmt die Antwort, in der das Gürteltier ausdrücklich steht, nicht den Oberbegriff. Wer es nicht weiß, sieht keine Teilmenge.
- Die Falle bleibt nach den Lesarten von Autor und Kind falsch. Laut Autor ist sie dort ohnehin nötig, weil sie sonst auf Profi immer richtig wäre (Feuersalamander). Behalten.

**B9 · Tipp „Ist das Futter so groß wie du, wie deine Hand oder wie ein Krümel?“ (Frage 4; nein)**
- Er passt und verrät nichts. Auf Entdecker hilft er gut: Zebras sind riesig, und „Große Tiere fressen nicht immer großes Futter“ schiebt beim Elefanten von den Zebras weg.
- **Lücke:** Jetzt ist die richtige Antwort oft größer als das Kind (Zebras, Robben, Tapire), dafür hat der Tipp keine Stufe.
  - **Vorschlag:** „Überlege: Ist das Futter größer als du, so groß wie deine Hand oder klein wie ein Krümel? Große Tiere fressen nicht immer großes Futter. Lies jede Antwort bis zum Ende.“ (etwa 160 Zeichen, nennt keine Antwort).
  - „Lies jede Antwort bis zum Ende“ passt jetzt besonders gut zu den vielen „Vor allem …“.
- **Einschränkung:** Bei den Profi-Listen der Raubtiere hilft die Größe wenig, weil fast alle Fallen große Tiere sind. Die Denkfrage „Wie kommt dieses Tier an sein Futter?“ hilft dort auch nicht (siehe Ideen).

**B10 · Teilmengen nach Kinderlogik (R4) und Wörter von der eigenen Karte (nein, teils neu)**
- **Neu, Entdecker bei Gepard, Tiger und Jaguar:** Ein Oberbegriff steht neben einem Unterbegriff, aus Kindersicht fast gleich:
  - „Gräser und andere Pflanzen“ und „Vorwiegend Pflanzen“ neben „Bambus“ (Gepard)
  - „Blätter und andere Pflanzenteile“ neben „Bambus“ und „Nektar und Pollen“ (Tiger)
  - „Gräser und andere Pflanzen“ neben „Eukalyptusblätter“ (Jaguar)
- Alle sind falsch, darum stimmt keine halb. Das Kind sieht aber „zwei gleiche Pflanzen und eine Tierantwort“. Auf Entdecker schadet das wenig, weil Pflanze gegen Tier ohnehin das Lernziel ist. Es verstößt aber wörtlich gegen R4.
  - **Vorschlag:** je Liste höchstens einen Pflanzen-Oberbegriff, z. B. Tiger `["Eukalyptusblätter","Bambus","Nektar und Pollen"]`. Dabei die Längen- und Formgründe des Autors gegen R4 abwägen; das entscheidet der `stufen-pruefer`.
- **Muster, Wörter von der eigenen Karte:**
  - „Vor allem kleine Säugetiere“ bleibt auf Entdecker bei Elefant und Dromedar. Auf beiden Karten steht „Tiergruppe: Säugetiere“. Gorilla und Orang-Utan haben das unverändert auch.
  - „Insekten“ steht als Falle bei der Honigbiene, deren Karte „Insekten“ als Tiergruppe nennt.
  - Ein kleines Kind sucht ein bekanntes Wort und findet es auf der Karte; die Falle wirkt dann halb richtig, wie bei Orang-Utan und Gorilla.
  - **Vorschlag Elefant:** „Vor allem kleine Säugetiere“ → „Vor allem Robben“ oder „Fische, Vögel und auch tote Tiere“.
  - **Vorschlag Biene:** „Insekten“ → „Käfer, Raupen und Würmer“. Das ist keine Teilmenge einer anderen Falle in der Liste.
  - Dromedar, Gorilla und Orang-Utan in Paket 2.
- **Alt und mit „Fleisch“ nicht behoben:**
  - Monarchfalter: „Kleine Wassertiere“ neben „Krebse, Fische und andere kleine Meerestiere“; aus Kindersicht sind Meerestiere eine Art Wassertiere.
  - Okapi: „Vor allem kleine Tiere“ und „Je nach Gruppe verschiedene Beutetiere“ umfassen aus Kindersicht alle anderen Fallen, auch die neuen „Tapire und Gürteltiere“.
  - Beide in Paket 2. „Je nach Gruppe …“ ist auf Entdecker zu abstrakt (das sagt auch der Autor).
- **Gepard Profi:** „Vor allem Robben“, „Vor allem kleine Fische“ und „Verschiedene wirbellose Meerestiere“ sind für Kinder alle Wassertiere. Mit „Gepard lebt nicht am Meer“ fallen damit drei von vier weg. Das ist R3 nach Kinderlogik; an den `stufen-pruefer`.
  - „Vor allem kleine Fische“ ist bei Katzen dagegen eine gute Falle („Katzen mögen Fisch“).
- **Schleiereule Profi:** „Hirsche und Wildschweine“ neben der richtigen Antwort „Vor allem kleine Säugetiere“ ist für Kinder nur über „kleine“ getrennt. Eine Eule, die Hirsche frisst, ist komisch und schnell ausgeschlossen, also eher zu leicht als verwirrend. Eine Frage für den `stufen-pruefer`.
- Gorilla, Koala, Okapi und Biene stehen auf „Profi vorerst nicht“. Ihre Profi-Listen (z. B. Gorilla mit „Vor allem Robben“ neben „Fisch und Meerestiere“) betreffen nur gespeicherte Runden.

#### 3. Vorschlag für „Mehr erfahren“

Entfällt: Der Entwurf ändert keine Kartentexte. Die Zeilen „Was frisst es?“ bleiben. Der Satz vom Beutestehlen beim Löwen steht in der alten Auflösung und muss nicht in die neue.

#### 4. Unsicher

- Ob die Auflösung nach jeder Antwort erscheint oder nur nach einer falschen. B2 wiegt schwerer, wenn sie gerade nach einer falschen Wahl kommt.
- Ob Kinder das Wort „Panzer“ beim Jaguar zuerst mit Schildkröte und Gürteltier verbinden oder mit dem Militär-Panzer. Im Satz mit „Biss“ und „knackt“ halte ich die Tier-Lesart für klar.
- Die Fakten: Namib-Löwen und Robben, Antilopen im Tigergebiet, Panzer bei Gürteltieren, Asien-Tapir. Das prüft der `fakten-pruefer`.
- Die Zahlen nach R8 nach meinen Tauschvorschlägen (Löwe, Känguru, Elefant, Biene) habe ich nicht gerechnet.

#### Ideen

1. **Profi-Denkfrage bei Tierfressern nach dem Ort.**
   - **Anlass:** In diesem Paket sind die Profi-Fallen fast alle nur über den Erdteil falsch. „Wie kommt dieses Tier an sein Futter?“ führt dort ins Leere (B2, B9).
   - **Vorschlag in Kinderworten:** „Wo lebt dieses Tier? Gibt es dort diese Beute?“ Der Autor hat dieselbe Idee (seine Idee 2). Nur für Profi und Experte, wenn die richtige Antwort Tiere nennt, weil Pflanzenfresser-Fallen über die Futterart falsch sind.
2. **Unit-Test „Wort der eigenen Tiergruppe in der Falle“.**
   - **Anlass:** B10: „Säugetiere“ bei Elefant und Dromedar, „Insekten“ bei der Biene; dazu die Lehre von Orang-Utan und Gorilla.
   - **Vorschlag:** Der Test meldet jede Futter-Falle, die das `animal.group` des gefragten Tiers enthält (Säugetiere, Insekten, Fische, Vögel …), außer sie steht in einer geprüften Ausnahmeliste. Das fängt die häufigste Halb-richtig-Falle nach Kinderlogik von selbst.

#### Für meine Anleitung

1. **Unveränderte Listen mitlesen:** Entwürfe zu Tier-Fallen zeigen oft nur die geänderten Listen. Für R4 und die Kinderlogik muss ich immer auch die unveränderten Listen desselben Tiers in `app/world-game-tier-fallen.json` lesen (hier Entdecker bei Löwe und Eisbär) und dazu die Karte (`animal.group`).
2. **Auflösungen gegen die Fallen lesen:** Eine Auflösung muss zu den Fallen passen, die das Tier wirklich hat. Sind die Fallen über den Erdteil falsch, muss die Auflösung den Ort nennen, nicht nur die Jagdweise. Dazu fehlt in der Anleitung, wann die Auflösung erscheint (nach jeder Antwort oder nur nach einer falschen), damit ich ihr Gewicht einschätzen kann.

## Stufen

(läuft)

## Entscheidung

(folgt)
