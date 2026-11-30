# Tierdetektiv: Fallen-Überarbeitung – Prüfung und Entscheidungen

Gehört zum eingefrorenen [Entwurf](2026-11-30-tier-fallen-ueberarbeitung-entwurf.md) (`karten-autor`). Die drei Prüfer lesen ihn unabhängig voneinander; ihre Berichte stehen hier unverändert. Claude entscheidet danach je Fund in der Tabelle unten.

## Fakten

(Bericht folgt)

## Kinder

> Helferbericht (kinder-redaktion, opus), von Claude unverändert gesichert. Befund, noch nicht umgesetzt.

#### Kinder-Redaktion: Tier-Fallen-Entwurf

Geprüft habe ich `/tmp/claude-0/-home-user-wunderkompass/85bd3235-f2d4-50d2-a34e-927efd2405a1/scratchpad/wt-tier/docs/entwurf/2026-11-30-tier-fallen-ueberarbeitung-entwurf.md`. Zum Vergleich habe ich gelesen: `app/world-game-tier-aufloesung.json`, `app/world-game-tier-fallen.json`, `app/world-game-support.mjs` (Zeile 225), `app/kern/stufe.ts` (Zeile 63–71) und die Karten von Grasfrosch und Erdmännchen in `app/world-catalog.json`. Ich habe nichts geändert.

##### Gesamteindruck: geht so, nah an gut

Die vier neuen Auflösungen passen jetzt zur Antwort. Das war der Kern des Spieltests, und die Idee beim Kaiserpinguin (Arktis gegen Antarktis) ist stark. Zwei Auflösungen haben beim Kürzen aber ihr bestes Kinderbild verloren: „länger, als du wach bist“ und „wie eine Sonnenbrille“. Bei den Fallen-Listen widerspricht der Entwurf an einigen Stellen seinen eigenen Regeln R2 und D. Außerdem gibt es Und-Fallen, deren eine Hälfte zum Tier passt.

##### Befunde

**1. Abschnitt 6, neue Auflösungen**

- **Elefant `futter`.** Problem: Der Vergleich „länger, als du wach bist“ fällt weg, dabei ist er genau der kindgerechte Zahlenvergleich (Prüfliste 9). Das „weil“ ist zudem nur gefolgert (⚠ im Entwurf). Eine Zwei-Satz-Grenze verlangt die Datei nicht: `bedeutung` erlaubt 180 Zeichen, und viele Auflösungen haben drei Sätze.
  Vorschlag (etwa 157 Zeichen, eine Zahl, „Pflanzen“ als Bezug zur Antwort, kein gefolgertes „weil“):
  > „Der Afrikanische Savannenelefant rupft mit dem Rüssel Gras und reißt Zweige ab. Pflanzen frisst er etwa 16 Stunden am Tag. Das ist länger, als du wach bist.“
- **Erdmännchen `zuhause`.**
  - „in Höhlen anderer Tiere“ ist mehrdeutig. Ein Kind fragt sich: Wohnen die anderen Tiere noch drin? Hat es sie geklaut? Ohne „oft“ klingt es außerdem so, als gäbe es nie eigene Höhlen.
  - „helfen dort gegen grelles Sonnenlicht“ ist blasser als das alte Bild.
  Vorschlag (etwa 156 Zeichen):
  > „Erdmännchen leben im trockenen, offenen Land. Sie wohnen in Höhlen, die oft andere Tiere gegraben haben. Dunkle Augenflecken wirken dort wie eine Sonnenbrille.“
  Mit zwei Sätzen: „Erdmännchen leben im trockenen, offenen Land, oft in Höhlen anderer Tiere. Ihre dunklen Augenflecken wirken dort wie eine Sonnenbrille.“
- **Kaiserpinguin `zuhause`.** Gut, denn auf Profi steht „Arktis“ als Falle (`world-game-tier-fallen.json`, lebensraum, Kaiserpinguin profi). Die Auflösung erklärt also genau die Verwechslung. Zwei Kleinigkeiten:
  - „bedeutet“ ist für Kinder steifer als „heißt“.
  - Das „und“ verbindet zwei Aussagen ohne Zusammenhang; ein „denn“ macht den Grund sichtbar.
  Vorschlag (etwa 137 Zeichen, 13 Wörter im zweiten Satz):
  > „Der Kaiserpinguin lebt ganz im Süden der Erde, in der Antarktis. Das Wort heißt „gegenüber der Arktis“, denn die Arktis liegt ganz im Norden.“
  Den Ersatz ohne Etymonline („brütet mitten im Winter“) finde ich schwächer, weil er die Verwechslung nicht auflöst.
- **Grasfrosch `zuhause`.** Die Hauptfassung nehmen, mit 13 Wörtern liegt sie genau an der Grenze. Teich, Wald und Garten führen das Kind sichtbar zur Antwort „Gewässer, Wälder und Gärten“. Satz 1 doppelt sich zwar etwas mit der Karte (Intro „im Garten oder im Wald“, Absatz „laichen in Gewässern“), im Spiel ist das aber der gewollte Bezug. Der Wintersatz bringt das Neue. „Eier“ statt „Laich“ ist für Kleine verständlicher; das ist in Ordnung. Den Ersatz „braucht Wasser und Land“ würde ich nicht nehmen, weil er Wald und Garten nicht erklärt.
- **Axolotl `zuhause` (Folge von Punkt 4).** Wird die Antwort zu „Seen und Kanäle“, wiederholt die jetzige Auflösung („lebt in stillen Seen und Kanälen“) die Antwort nur. Sie erklärt das Wort „Kanal“ nicht, und das kennen Kinder anders (siehe Punkt 6).
  Vorschlag (etwa 150 Zeichen):
  > „Der Axolotl lebt in stillen Seen und in Kanälen, also gegrabenen Wasserwegen. Dort versteckt er sich zwischen Wasserpflanzen und im Schlamm am Grund.“
  ⚠ Für die Erklärung von „Kanal“ braucht es eine Quelle (z. B. Duden: „künstlich angelegter Wasserlauf“); das prüft der fakten-pruefer.

**2. Abschnitt 5, Denkfrage**

- Sie gilt nur für Profi und Experte. Für 5- bis 7-Jährige bleibt „Pflanzen, andere Tiere oder beides?“, und das passt.
- „Wo sucht dieses Tier sein Futter, und womit frisst es?“ ist kurz (9 Wörter), konkret und verrät nichts. Sie ist besser als die Frage nach der Größe. „Womit“ hilft bei Rüssel, Schnabel und Nagezähnen; bei Krill und Barten oder beim Seepferdchen wissen Kinder es meist nicht, dann trägt das „Wo“.
- Im Zusammenhang gelesen („… Gesucht ist aber: Großer Panda. Wo sucht dieses Tier …“) bezieht sich „dieses Tier“ klar auf das gesuchte Tier.
- Empfehlung: die Fassung des Entwurfs. Die BACKLOG-Fassung „Wo lebt dieses Tier, und womit frisst es?“ ist gleichwertig und etwas leichter, weil Kinder den Lebensraum aus dem anderen Spiel kennen. Beide sind in Ordnung.

**3. Abschnitt 3, Grasfrosch-Liste**

- Die Längen sind gut verteilt: 5, 26, 41, 29 und 26 Zeichen, die richtige Antwort hat 27. Die längste ist jetzt eine Falle.
- Was noch auffällt:
  - Nur die richtige Antwort ist eine Dreierliste mit Komma. Freie Dreier mit Komma, die nicht teilweise passen, gibt es im Vorrat kaum; hinnehmen.
  - Vier von fünf Fallen sind „weit weg“ (Wüste, Savanne, Korallenriff, Arktis). Das bewertet der stufen-pruefer.
  - **„Küsten mit Haltestrukturen“** versteht kein Kind, auch auf Entdecker steht es beim Grasfrosch. Ein Kind, das ein Wort nicht versteht, tippt es eher zufällig an oder schließt es blind aus. Vorschlag: beim Grasfrosch gegen „Felsiger Meeresboden“ tauschen. Auf Profi steht er dann zweimal in der Liste? Nein, nur auf Entdecker, auf Profi ist er frei. Größer: siehe Ideen.
- „Savannen und trockene offene Landschaften“ würde ich behalten. Das Wort „trocken“ ist eine faire Denkfalle für 8- bis 12-Jährige. Der Ersatz „Küsten und offenes Meer“ brächte das dritte „Küsten“ in dieselbe Liste.

**4. „&“ gegen „und“ und „Ganz schön knifflig“**

- **„und“ ist klar besser.**
  - 5- bis 7-Jährige kennen das Zeichen „&“ nicht.
  - Vorlesehilfen lesen es unterschiedlich oder lassen es aus.
  - Alle anderen Antworten schreiben „und“, darum fällt „&“ als Form auf.
- **Biene „Wiesen und Gärten“:** einverstanden.
- **Axolotl:** „Seen und Kanäle“ nur zusammen mit der Erklärung von „Kanal“ in der Auflösung (siehe oben). „Flüsse und Seen“ wäre wortgleich mit der Antwort des Schnabeltiers und sachlich schwächer.
- **Knifflig-Satz:** Der Text ist warm und beschämt nicht. Lassen. Das Problem ist der Zeitpunkt: Unter „Richtig!“ widerspricht er dem Erfolg, den das Kind gerade hatte. Empfehlung (a) aus dem Entwurf unterstütze ich aus Kindersicht: „leichter“ nur unter „Noch nicht ganz“, und bei richtiger zweiter Antwort verschwindet der Vorschlag.

**5. Umformuliert (alt → neu)**

- Biene: gut. Axolotl: siehe Punkt 4.
- **Weg C:** „Mäuse, Würmer und Beeren“ und „Früchte, Nüsse und Krebse“ sind viel kindgerechter als „Verschiedene tierische und pflanzliche Nahrung“: anschaulich und vorstellbar.
  - Sie sind genauso richtig, solange klar ist, dass es Beispiele sind. Kinder lesen Listen leicht als vollständig; die Auflösung kann „zum Beispiel“ nachreichen.
  - „Krebse“ kennen manche Kinder als Krankheit, die meisten als Meerestier. Beim Waschbären sind Flusskrebse gemeint. ⚠ Der fakten-pruefer soll prüfen, ob „Früchte, Nüsse und Frösche“ ginge. „Insekten“ geht nicht, weil die Falle „Insekten“ dann ganz in der richtigen Antwort steckt.
  - Auf halbe Überschneidungen achten: „Mäuse, Würmer und Beeren“ nie in die Liste der Schleiereule (sie frisst Mäuse) oder des Igels (Würmer), „Früchte, Nüsse und Krebse“ nie zu Hummer oder Krake.
- **Aus Kindersicht spricht für Weg C noch etwas, das im Entwurf fehlt:** Die Falle „Verschiedene tierische und pflanzliche Nahrung“ passt bei jedem Nicht-Allesfresser zur Hälfte. Siehe nächster Befund.

**Zusatz: Und-Fallen, deren eine Hälfte passt** (Regel „keine falsche Antwort halb in der richtigen“ und Regel T)

Kinder lesen „X und Y“ oft als „X oder Y“ und haken ab, sobald eine Hälfte stimmt. Beim Panda wurde „Früchte, Blätter und auch Insekten“ genau darum gestrichen. Dasselbe Muster steht neu hier:

- „Verschiedene tierische und pflanzliche Nahrung“ bei Elefant (Entdecker und Profi), Känguru (Profi) und Koala (Entdecker und Profi): Die Hälfte „pflanzliche Nahrung“ stimmt.
  - Auf Entdecker ist das noch vertretbar, weil die Denkfrage „beides“ ausdrücklich als eigene Gruppe nennt. Auf Profi fehlt diese Stütze.
  - Dazu ist „tierische Nahrung“ für 5- bis 7-Jährige abstrakt, und „tierisch“ kennen ältere Kinder als „sehr“.
  - Vorschlag: Weg C. Ohne Weg C die Falle nur auf Entdecker einsetzen.
- „Vor allem Pflanzen, auch kleine Tiere“ beim Kaiserpinguin (Profi): Er frisst kleine Tiere wie Krill und Fischchen. Vorschlag: gegen „Gräser und andere Pflanzen“ tauschen.
- „Algen und Zooplankton“ bei Elefant (Profi), Orang-Utan (Profi) und Okapi (Profi): Für Kinder sind Algen Pflanzen. Das widerspricht R2, die Algen ausdrücklich nennt und bei Giraffe, Känguru, Dromedar, Biber, Strauß und Gorilla danach gestrichen hat. Vorschlag: dort auch streichen; Ersatz beim Elefanten „Fleisch“, beim Orang-Utan „Fische, Vögel und auch tote Tiere“.
- „Vor allem kleine Säugetiere“ bei Löwe und Tiger (Profi): Ein Kind weiß, dass der Löwe Säugetiere frisst; falsch macht es nur das Wort „kleine“. Das sollen fakten-pruefer und stufen-pruefer entscheiden. Für Kinder ist es grenzwertig.

**Zusatz: Verstöße gegen die eigene Regel D (fast gleiche Antworten in einer Liste)**

- Löwe E: „Pflanzen“ und „Blätter und andere Pflanzenteile“. „Pflanzen“ ist neu, der Verstoß entsteht also erst durch den Entwurf.
- Jaguar E: „Pflanzen“ und „Pflanzliches Material“.
- Seepferdchen P: „Pflanzliches Material“ und „Blätter und andere Pflanzenteile“.
- Giraffe E und Känguru E: „Kleine Tiere“ und „Kleine wirbellose Tiere“. Bei der Giraffe zusätzlich „Fisch und Meerestiere“ und „Krebse, Fische und andere kleine Meerestiere“.
- Elefant P: „Kleine Tiere“ und „Kleine Beutetiere“.
- Seeadler P: „Kleine wirbellose Tiere“ und „Vor allem wirbellose Bodentiere“.
- Koala E: dreimal „Kleine …“.
- Dazu Teilmengen: „Insekten“ neben „Ameisen und Termiten“ (Eisbär P, Giraffe P, Känguru P; Jaguar P mit „Vor allem Insekten“). Ein 10-Jähriger schließt dann: „Ameisen sind Insekten, also sind beide falsch.“
- Vorschlag: je Liste eines der beiden Wörter streichen. Die Zählung danach neu rechnen.

**6. Wörter in den Fallen-Listen, die Kinder anders oder gar nicht kennen** (eigens markiert)

| Wort | Wie Kinder es kennen | Vorschlag |
|---|---|---|
| **„Zooplankton“, „Plankton“** | „Plankton“ ist für viele die Figur aus SpongeBob; „Zoo-“ klingt nach Tierpark | Auf Entdecker nicht als Falle: Löwe E „Algen und Zooplankton“ gegen „Gräser und andere Pflanzen“ tauschen, Koala E „Kleine Tiere im Plankton“ gegen „Fische, Vögel und auch tote Tiere“. Auf Profi lassen. |
| **„Algen“** | Für Kinder sind Algen „Pflanzen im Wasser“ | Nie als Falle, wenn die richtige Antwort ein Pflanzenwort ist (R2 konsequent anwenden, siehe oben) |
| **„wirbellos“** | Unbekannt für 5 bis 7, bekannt ab Sachunterricht Klasse 3/4 | Erklärt wird es nur in den Auflösungen von Igel und Walross, also erst nach einer richtigen Antwort bei diesen Tieren. Auf Entdecker als Falle sparsam einsetzen und nie neben „Kleine Tiere“. |
| **„Bodentiere“** | „Boden“ ist für Kinder der Erdboden, nicht der Meeresboden | Als Falle in Ordnung. Zur richtigen Antwort beim Walross siehe Ideen. |
| **„Krill“** | Unbekannt für 5 bis 7, ab 8 aus Tierfilmen teils bekannt | Nur auf Profi, das passt. Prüfen, ob die Auflösung `futter` beim Blauwal Krill erklärt. |
| **„Raupen: Seidenpflanzen; Falter: Nektar“** | Doppelpunkt und Semikolon sind schwer zu lesen und vorzulesen und fallen durch ihre Form auf | Nicht auf Entdecker: bei Eisbär E und Jaguar E gegen „Gräser und andere Pflanzen“ tauschen |
| **„Pflanzliches Material“** | „Material“ kennen Kinder als Bastelmaterial | Hinnehmen |
| **„Je nach Gruppe verschiedene Beutetiere“** | „Gruppe“ ist ohne Wissen über Orcas leer | Hinnehmen, weil es als Falle bei Pflanzenfressern klar falsch ist |
| **„Kanal“** (Axolotl, neu) | YouTube-Kanal, Fernsehkanal, Abwasserkanal | In der Auflösung erklären (siehe oben) |
| **„Haltestrukturen“** (Seepferdchen) | Versteht kein Kind | Siehe Ideen |
| **„Krebse“** (Weg C) | Auch als Krankheit bekannt | Siehe Punkt 5 |

##### Vorschlag für `more` („Mehr erfahren“)

Entfällt. Der Entwurf ändert keine Karten außer den Antwortfeldern von Biene und Axolotl.

##### Unsicher

- Ob meine Tauschvorschläge die 80-%-Grenze und die Längenquoten halten, habe ich nicht nachgerechnet; die Skripte habe ich nicht laufen lassen. Vor allem gilt das für das Streichen von „Verschiedene …“ auf Profi und von „Kleine wirbellose Tiere“ auf Entdecker. Beide wurden eingesetzt, um Quoten über 80 % zu senken.
- Den Sachgehalt prüft der fakten-pruefer: „gegrabene Wasserwege“ (Xochimilco), „Frösche“ als Waschbär-Futter, ob der Grasfrosch „in Wald und Garten jagt“ (Woodland Trust nennt Garten und Wald als Lebensraum, ob dort auch „jagen“ steht, habe ich nicht gelesen) und Etymonline für die Antarktis.
- Ob „länger, als du wach bist“ für 12- bis 14-Jährige noch stimmt: Sie sind oft 15 bis 16 Stunden wach. Der Satz stammt aus der alten, geprüften Fassung.
- Das Ausreißer-Muster beim Erdmännchen P und beim Katta P: Vier Wasser-Fallen stehen gegen eine Land-Antwort, und die richtige ist dann die einzige „andere“. Das bewertet der stufen-pruefer, mir fiel es beim Lesen auf.

##### Ideen

- **Seepferdchen `habitat`** „Küsten mit Haltestrukturen“ später in ein Kinderwort umbenennen, z. B. „Seegras im flachen Meer“ (mit Alias in `compatibleLegacy`; Quelle MarLIN bzw. Wildlife Trusts prüfen). Die Auflösung sagt schon „zwischen Seegras und Algen“.
- **Walross `diet`** „Vor allem wirbellose Bodentiere“ später als „Vor allem Muscheln vom Meeresboden“ (Alias wie bei Weg C). Die Auflösung nennt ohnehin Muscheln.
- Spieltitel „Tier & Lebensraum“: Wird „&“ in den Antworten abgeschafft, wäre „Tier und Lebensraum“ einheitlich. Niedrige Priorität, weil der Titel vermutlich in Tests steht.
- Kaiserpinguin: Den Knaller „Arktis kommt vom griechischen Wort für Bär“ bitte **nicht** einbauen. Kinder schließen daraus fälschlich „wegen der Eisbären“; gemeint ist das Sternbild.

##### Für meine Anleitung

- Beim Kürzen einer Auflösung den kindgerechten Vergleich zuerst behalten (Prüfliste 9) und lieber einen Füllsatz streichen. Eine Grenze von „zwei Sätzen“ gibt es in `world-game-tier-aufloesung.json` nicht; dort gelten 180 Zeichen und 13 Wörter je Satz.
- Und-Fallen gelten als „teilweise passend“ (T), sobald eine Hälfte allein zum Tier passt. Kinder lesen „und“ wie „oder“.
- R2 auf **alle** Pflanzen-Teilwörter in Fallen anwenden, also auch auf „Algen“ in „Algen und Zooplankton“, nicht nur auf ganze Pflanzen-Fallen.
- Regel D nach dem Tausch maschinell gegen jede ganze Liste prüfen: gleiches Kernwort wie „Pflanz-“, „Kleine … Tiere“ oder „wirbellos“, und Teilmengen wie Insekten und Ameisen.
- Liste der Wörter, die Kinder anders kennen, für alle Helfer: Plankton (SpongeBob), Kanal (YouTube, Abwasser), Krebs (Krankheit), Algen (= Pflanzen), Boden (Erdboden), Material (Basteln), tierisch (= „sehr“). Dazu unbekannt für 5 bis 7: wirbellos, Krill, Haltestrukturen.
- Wird eine richtige Antwort umbenannt, die zugehörige Auflösung mitlesen, damit sie das neue Wort erklärt und nicht nur wiederholt (Axolotl).

## Stufen

(Bericht folgt)

## Entscheidung

(folgt, wenn alle drei Berichte da sind)
