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

Bericht des `stufen-pruefer` (opus/high), eingegangen 30.11.2026, 18:05 Uhr deutscher Zeit, im Wortlaut unverändert (nur die Überschriften eine Ebene tiefer):

### Stufen-Prüfung: Fleisch-Paket 1 (Raubtiere, „Wer frisst was?“)

Ich habe im Projekt nichts geändert. Gerechnet habe ich in eigenen Kopien von `32136b7` unter `/tmp/claude-0/-home-user-wunderkompass/7de6e109-9bac-548b-b14c-118353755f7d/scratchpad/stufen-fleisch/`: `basis`, `neu`, die vollen Kopien `voll-basis`, `voll-neu` und `voll-v4`, dazu mein Skript `kind-wasser.cjs`. Den Prüfbericht `…-pruefung-1.md` habe ich nicht gelesen.

#### 1. Gesamteindruck
Der Abstand zwischen den Stufen stimmt jetzt: Auf Entdecker heißt die Frage bei Raubtieren „Tier oder Pflanze?“, auf Profi „welche Beute in welchem Erdteil oder welcher Größe?“. Das ist ein deutlicher Sprung.
- Der wichtigste Gewinn: „Fleisch“ ist auf Profi weg (vorher richtig, sobald es dastand: 100 %), und kein Wort-Muster ist mehr übrig.
- Drei Profi-Listen bleiben fast auf Entdecker-Niveau: Gepard, Eisbär und Schleiereule. Für alle drei habe ich gemessene Ersatzlisten.
- Experte gibt es in den Welt-Spielen weiter nicht, Experte spielt Profi.

#### 2. Einstufung (Aufgabe `food:<tier>`)
- **Löwe:** Profi passt. Man muss den Erdteil kennen (Tapire) und die Beutegröße (kleine Antilopen). Ganz leicht wird es durch das bekannte Bild „Löwe jagt Zebras“, für 8 bis 10 Jahre ist das aber in Ordnung.
- **Gepard:** Profi nur mit Umbau (B1). Drei von vier Fallen kommen aus dem Meer.
- **Bengaltiger:** Profi passt. Er ist die beste der fünf Listen: alle Fallen sind Beute und nur über Erdteil oder Größe falsch.
- **Jaguar:** Profi passt. Viele Kinder halten ihn für ein Tier aus Afrika, das ist eine echte Wissensfrage.
- **Eisbär:** Profi nur mit Umbau (B2). Drei Fallen sind Savannen- oder Urwaldtiere, „Eisbär isst keine Zebras“ weiß schon ein Entdecker.
- **Schleiereule:** Profi nur mit Umbau (B3). Nach dem Entwurf bleibt nur „Vor allem kleine Fische“ als echte Falle übrig.
- **Papageitaucher:** Profi passt, knapp. „Vor allem Robben“ ist wegen der Größe fast Quatsch. Es ist aber die einzige Meeresfalle, die sicher falsch ist; Krill, Plankton und Meerestiere wären halb richtig.
- **Gartenkreuzspinne:** „Profi vorerst nicht“ (R7), Begründung unter Offen 1 in Abschnitt 3.
- **Entdecker bei den Pflanzenfressern** (Elefant, Giraffe, Känguru, Koala, Biene, Dromedar, Okapi): passt. „Zebras und Gnus“ bei der Giraffe oder „Vor allem Robben“ bei der Biene sind anschaulich und auf Entdecker erlaubt. „Tapire und Gürteltiere“ beim Okapi ist mit Vorlesen machbar, weil „Blätter und andere Pflanzenteile“ klar erkennbar ist.

#### 3. Befunde

**Zahlen nachgerechnet** (Punkt 1 des Auftrags)

Alle Kennzahlen des Autors stimmen:

| Kennzahl | Wert |
|---|---|
| Entdecker: einzige längste / einzige kürzeste | 27,0 / 14,7 % |
| Entdecker: Form einzigartig | 35,7 % |
| Profi: einzige längste / einzige kürzeste | 5,9 / 13,2 % |
| Profi: Form einzigartig | 26,5 % |
| Profi: ohne Fachwissen lösbar | 0 % |
| Profi: Wasser-Abkürzung | 7,4 % |
| Profi: höchste Nutzung eines Fallentexts (R6) | 8 (vorher 9) |
| Profi: Text ab 60 % richtig, wenn er dasteht | keiner |
| Immer längste oder kürzeste | keine neuen |

Bei den 18 Tieren, die der Entwurf ändert, stimmen auch die Werte je Tier, mit einer Ausnahme:

- **A1. Eisbär Entdecker, Form einzigartig: 0 % → 100 %** (nicht blockierend). Der Entwurf sagt „unverändert seit vorher“, das stimmt nicht. Gegen die Basis gemessen lag der Wert bei 0 %, denn „Fleisch“ hatte dieselbe Form wie „Bambus“. Jetzt ist „Vor allem Robben“ die einzige Antwort mit „Vor allem“.
  - Vorschlag: In der Entdecker-Liste „Eukalyptusblätter“ durch **„Vorwiegend Pflanzen“** ersetzen. Gemessen: L 0 / K 33 / Form 33 %, Entdecker gesamt Form 35,7 → 34,3 %.
  - Das ist dieselbe „vor allem“-Logik, mit der der Entwurf beim Löwen „Vor allem kleine Antilopen“ zulässt. Der `fakten-pruefer` muss es aber bestätigen (SDZ: Eisbären fressen auch Gras und Seetang).
  - Ausweichtext: „Vor allem Insekten“, gleiche Werte.
- **Nebenbei:** Auf Entdecker liegt „Vor allem kleine Fische“ neu bei 63,2 % („richtig, wenn es dasteht“), weil der Elefant diese Falle verliert. Der Entwurf nennt das nicht. Es bleibt unter 80 %.

**Neue Profi-Listen**

- **B1. Gepard Profi: „Wasser-Abkürzung“ in Kinderlogik** (nicht blockierend, aber gegen den Sinn von R3).
  - Gemessen: 3 von 4 Fallen klingen nach Meer: „Vor allem Robben“, „Vor allem kleine Fische“, „Verschiedene wirbellose Meerestiere“.
  - In jeder Runde stehen mindestens zwei davon da. In 25 % der Runden kommen alle drei Fallen aus dem Meer; dann reicht „Gepard lebt an Land“, also Entdecker-Wissen.
  - Vorher waren es 2 von 4 und 0 %. Das Messskript sieht das nicht, weil der Eisbär (Robben) in den Daten als Landtier gilt.
  - Vorschlag: „Vor allem kleine Fische“ durch **„Vor allem Insekten“** ersetzen, also `["Tapire und Gürteltiere","Vor allem Robben","Vor allem Insekten","Verschiedene wirbellose Meerestiere"]`.
  - Gemessen: L 25 / K 0 / Form 0 %, 4 von 4 gleiche Futterart, nur noch 2 von 4 aus dem Meer und nie alle drei. R6: „Vor allem kleine Fische“ 6 → 5, „Vor allem Insekten“ 2 → 3.
  - Fakten: Smithsonian nennt Antilopen, Hasen und Vögel, keine Insekten. Der `fakten-pruefer` muss es bestätigen.
- **B2. Eisbär Profi zu leicht** (nicht blockierend).
  - „Zebras und Gnus“, „Vor allem kleine Antilopen“ und „Tapire und Gürteltiere“ schließt jedes Kind über „kalt gegen warm“ aus. In 25 % der Runden fehlt „Vor allem kleine Fische“, die einzige echte Falle; dann ist die Aufgabe auf Entdecker-Niveau.
  - Vorschlag: „Tapire und Gürteltiere“ durch **„Muscheln vom Meeresboden“** ersetzen (Walross, gleiche Gegend und gleiches Meer): `["Zebras und Gnus","Vor allem kleine Antilopen","Muscheln vom Meeresboden","Vor allem kleine Fische"]`.
  - Gemessen: L 0 / K 25 / Form 0 %, kein Text ab 60 %. R6: Muscheln 5 → 6, Tapire 4 → 3.
  - Der `fakten-pruefer` prüft, ob Muscheln beim Eisbären sicher falsch sind (SDZ nennt nur das Walross selbst).
- **B3. Schleiereule Profi: Die beste Falle fiel weg** (nicht blockierend).
  - Statt „Vor allem Insekten“ steht jetzt „Hirsche und Wildschweine“. Eine Eule, die Hirsche frisst, ist über die Größe fast Quatsch, und der Tipp („so groß wie du?“) räumt sie sofort ab.
  - Übrig bleiben „Muscheln vom Meeresboden“ (Meer, die Eule lebt an Land), „Als erwachsenes Tier vor allem Pflanzen“ (auf Profi nie richtig) und als einzige echte Falle „Vor allem kleine Fische“.
  - Vorschlag: „Muscheln vom Meeresboden“ statt „Vor allem Insekten“ streichen: `["Vor allem Insekten","Hirsche und Wildschweine","Vor allem kleine Fische","Als erwachsenes Tier vor allem Pflanzen"]`.
  - Gemessen: L 25 / K 0 / Form 0 %. Der Tiger-Text behält seinen einzigen Platz auf Profi und bleibt unter 60 % (57 %). Keine Fallen mehr aus dem Meer. „Vor allem Insekten“ war schon in der Basis bei der Eule und wurde damals geprüft.
- **B1 bis B3 zusammen gemessen** (Kopie `voll-v4`):
  - Profi-Kennzahlen gleich gut wie im Entwurf: L 5,9 / K 13,2 %, Text-Quote ohne Befund, höchste Nutzung 8.
  - Mittel „alle Fallen aus dem Meer“ bei Landtieren: 7,1 → 3,6 %.
  - Alle 581 Unit-Tests grün, auch `ratemuster` ohne die Ausnahme.
- **B4. „Vor allem kleine Antilopen“ bei Löwe und Tiger** (Punkt 2 des Auftrags, nicht blockierend).
  - Für 10- bis 12-Jährige fair, weil die richtige Antwort daneben deutlich besser passt. Die Auflösung des Löwen („Große Tiere wie Zebras …“) und der Tipp zur Größe tragen den Unterschied.
  - Spitzfindig ist es nur für Kinder, die wissen, dass Gnus Antilopen sind. Dieser Fall ist selten; R2 bleibt beim `fakten-pruefer`.
  - Nicht einheitlich: Beim Löwen streicht der Entwurf „Vor allem Robben“ wegen der Namib-Löwen, lässt aber „Vor allem kleine Antilopen“ zu, obwohl beides nur über „vor allem“ falsch ist. Bitte einheitlich entscheiden. Die Liste würde ich lassen; jede Alternative bringt wieder Fallen aus dem Meer.
  - Längen, Form und Wörter verraten nichts: „und“ als einzige 19 %, „Vor allem“ als einzige 19 %, „kleine“ als einzige 29 %. Bei vier Antworten liegt Raten bei 25 %.

**Entdecker** (Punkt 3 des Auftrags)

- **C1. Kein neues Ratemuster.**
  - Antworten mit Beutetieren sind auf Entdecker in 55 % richtig, wenn sie dastehen (19 % der Aufgaben). Das folgt genau der Futterart, wie auf Entdecker gewollt.
  - Auf Profi ist eine Beute-Antwort, die als einzige dasteht, immer falsch (0 %). Das betrifft aber nur 9 % der Aufgaben, nämlich Papageitaucher und Eule, wo sie ohnehin über die Größe auffällt.
- **C2. Kein Bestandsschutz** (nicht blockierend, alter Stand): Diese Tiere lagen schon vorher über 33 % je Tier.
  - Papageitaucher: L 60 %, Form 100 %
  - Schleiereule: Form 60 %
  - Dromedar: Form 100 %
  - Biene: Form 50 %
  - dazu Meeresschildkröte, Sepia, Panda und Blauwal (immer längste oder kürzeste)
  - Gehört zu Paket 2.

**Offen 1: Spinne** (Punkt 4 des Auftrags)
- **D1. R7 ist richtig, ich empfehle es.**
  - Die Ersatzliste des Autors wäre schlechter: „Insekten“ (8 Zeichen) wäre in jeder Aufgabe die kürzeste Antwort (100 %).
  - Dazu klingen alle vier Fallen nach Wasser: Fische, Wassertiere, Krebse. „Insekten“ wäre dann immer die einzige Antwort ohne Wasser.
- **Preis von R7:** „Insekten“ ist auf Profi jetzt nie richtig. Es steht in 3 Listen (Löwe, Blauwal, Walhai), dort aber überall schon über Größe oder Land und Wasser leicht auszuschließen. Kein zusätzlicher Verlust.
- **Später (Weg C):** eine genauere Spinnen-Antwort. Die Karte nennt nur „Insekt im Netz“; eine Quelle für einzelne Beutetiere fehlt dort.

**Profi mit 17 Tieren** (Punkt 5 des Auftrags)
- **E1. Reicht knapp, nur 1 Tier Reserve** über den 16 des Tests „vorige Runde kommt nicht gleich wieder“ (8 je Runde). Kommt vor der Rückkehr der Pflanzenfresser auch nur ein weiteres Tier auf R7, wird der Test rot.
- **Abwechslung:** Nach zwei Profi-Runden hat ein Kind fast alle 17 Tiere gesehen.
- **Futterarten auf Profi:** Alle 17 Tiere fressen Tiere, keines Pflanzen, keines beides. Darum ist auf Profi jede Falle mit Pflanzen nie richtig: „Als erwachsenes Tier vor allem Pflanzen“ (4×), „Pflanzen und Rinde“ (2×), „Pflanzen“, „Vorwiegend Pflanzen“, „Nektar und Pollen“, „Früchte, Nüsse und Krebse“, „Mäuse, Würmer und Beeren“, dazu jetzt „Insekten“ (3×).
- **Anteil der Profi-Aufgaben mit mindestens einer nie richtigen Falle:** vorher 76,4 %, jetzt 57,4 %; im Mittel 2,34 echte Fallen statt 2,21. Das ist besser, aber Paket 2 sollte zuerst Pflanzenfresser auf Profi zurückbringen.

**Tests** (Punkt 6 des Auftrags)
- **F1.** `node --import ./scripts/test-runtime.mjs --test "tests/*.test.mjs"` in der vollen Kopie nach `export-content.mjs`: **581 von 581 grün**. Dazu gehören `ratemuster` ohne die Ausnahme (die Ausnahme ist nachweislich entfernt), `tier-fallen-muster`, `world-game-runde` mit dem Test „vorige Runde“ und `welt-spiel-antworten`. Mit B1 bis B3 (`voll-v4`) ebenfalls 581 von 581 grün.
  - Ein erster Lauf in einer Teilkopie ohne Bilder hatte 15 Fehler. Das lag nur an fehlenden Dateien in der Kopie, nicht am Inhalt.
- **F2. Für den Einbau** (Code, nicht Schwierigkeit): `anwenden.cjs` schreibt `world-game-tier-fallen.json` und `world-game-tier-aufloesung.json` mit 1 statt 2 Leerzeichen Einrückung. Das ergibt rund 3300 Diff-Zeilen statt weniger als 100. Beim Einbau mit 2 Leerzeichen schreiben.

#### 4. Lücken
- „Wer frisst was?“ hat keine Experten-Aufgaben (Experte = Profi, E3). Die fünf neuen Antworten machen S5 Nr. 1 („zwei Tatsachen verbinden“) ohne neue Texte möglich. Zum Beispiel: „Der Jaguar jagt in Südamerika. Welche Beute findet er dort?“ mit den Fallen der anderen Raubtiere. Dabei verbindet das Kind Erdteil und Beute, und die Lösung steht nicht in einem Satz der Karte.
- Profi ist bei Säugetieren nur mit Raubtieren gefüllt. Für Pflanzenfresser auf Profi fehlen genauere Antworten (Paket 2).

#### 5. Unsicher
- Wie viele 10- bis 12-Jährige „Gnus sind Antilopen“ oder „Antilopen gibt es auch in Indien“ wissen und dadurch an „Vor allem kleine Antilopen“ hängen bleiben, kann nur die Rückmeldung echter Kinder zeigen.
- Ob Fünfjährige an „Tapire“ oder „Gnus“ beim Vorlesen stocken, beurteilt die `kinder-redaktion`.
- Die sachliche Seite meiner Ersatztexte (Gepard und Insekten, Eisbär und Muscheln, Eisbär „Vorwiegend Pflanzen“) muss der `fakten-pruefer` prüfen.

#### Ideen
1. **Kinderlogik-Messung für „Fallen aus dem Meer“ bei Landtieren ins Messskript** (Anlass B1). `messen-mit-r7.cjs` zählt eine Falle nur als Wasser, wenn ihr Besitzer ein Wassertier ist. Robben (Eisbär) oder Fische (Eisvogel) fallen so durch, obwohl Kinder sie mit „Meer“ verbinden. Mein `kind-wasser.cjs` (Wörter wie Fisch, Meer, Robben, Krill, Plankton, Muschel, Wasser, Krebs, Algen) fand den Gepard sofort. Als Unit-Test: „höchstens 2 von 4 Fallen aus dem Meer bei Landtieren auf Profi“.
2. **Denkfrage nach falscher Antwort bei Raubtieren** (unterstützt Idee 2 des Autors, mit Vorbehalt). „Wie kommt dieses Tier an sein Futter?“ passt nicht zu Fallen, die über den Erdteil falsch sind. Besser für Beutetexte: „Lebt diese Beute dort, wo dein Tier jagt?“, nur wenn die gewählte Falle ein Beutetext ist. Keine allgemeine Frage nach dem Ort: Beim Eisbären führt „Wo lebt es?“ zu Fischen (früherer Fund).

#### Für meine Anleitung
1. „Vorher“-Werte je Tier immer gegen die Basis messen (`je-tier.cjs` auf beiden Kopien), nicht aus dem Entwurf übernehmen. Hier stimmte „unverändert“ beim Eisbären nicht (Form 0 → 100 %).
2. `kat.json` kennt die neuen Texte nicht (Zebras, Antilopen, Hirsche, Tapire, Robben). Die Spalte „kat.json“ in `messen-mit-r7.cjs` behandelt sie darum alle als dieselbe Art. Satz in der Anleitung: „Neue Antworttexte vor dem Messen in `kat.json` eintragen“, oder das Skript bricht bei unbekannten Texten ab.

## Entscheidung

(folgt)
