# Fleisch-Paket 2: Entscheidungen zu Entwurf 3

Stand: 01.12.2026. Grundlage: [Entwurf 3](2026-12-01-fleisch-paket-2-entwurf-3.md) und die drei Nachprüfungen ([Fakten](2026-12-01-fleisch-paket-2-nachpruefung-3-fakten.md), [Kinder-Redaktion](2026-12-01-fleisch-paket-2-nachpruefung-3-kinder.md), [Stufen](2026-12-01-fleisch-paket-2-nachpruefung-3-stufen.md)). Entschieden hat Claude (Ablauf `/textrunde`). Was hier nicht steht, gilt wie in [Entscheidungen 2](2026-12-01-fleisch-paket-2-entscheidungen-2.md) und Entwurf 3.

Kein Prüfer meldet etwas Blockierendes. Weg 1 bleibt: Giraffe, Panda, Koala, Biene und Biber kommen zurück auf Profi, das Schnabeltier geht auf „Profi vorerst nicht“. Profi spielen dann 21 Tiere (16 Fleisch- und Mischkost-Vergleich `animal`, 5 Pflanzenfresser).

## Fallen

| Nr. | Fund | Entscheidung | Grund |
|---|---|---|---|
| G1 | Entwurf Offen 1: Waschbär E „Eukalyptusblätter“ macht die richtige Antwort immer zur längsten (L 100 %). | **Annehmen.** | Stufen: Die Länge zeigt auf denselben Denkweg wie die Futterart („frisst alles“, einzige gemischte Antwort), lässt also kein falsch denkendes Kind gewinnen; „immer längste“ liegt auf Entdecker bei 23,3 %, unter dem Zufall; der Waschbär kommt in etwa jeder zehnten Runde. Der Fairness-Fehler, den F1 behebt („Rinde“ passt nach Kinderlogik zum Waldtier), wiegt schwerer. Fakten: sicher falsch (ADW nennt keine Blätter; Eukalyptus in Kalifornien nur gepflanzt). |
| G2 | Entwurf Offen 2: Koala P „Akazienblätter“ lässt sich nach Weg A nicht tauschen. | **Bleibt, als Restrisiko Nr. 32** mit dem Tipp als Grund. Steht in der Paarliste (G8) als `ausnahme`. | Fakten: Als Hauptfutter sicher falsch (Sullivan 2003: über 90 % fünf Eukalyptusarten, auch im Akazienland), als Spurenfutter nicht ausgeschlossen. Stufen: In der Kinderlogik gehört die Akazie zu Afrika (E1 verstärkt das), der Tipp führt nicht hin. Weg (b) (Koala zurück auf „Profi vorerst nicht“) macht „Eukalyptusblätter“ in vier Profi-Listen tot (6 tote Fallen, 20 % der Profi-Aufgaben) und lässt Profi mit genau 4 Pflanzenfressern an der Grenze von E7. |
| G3 | Fakten 2: Papageitaucher P „Fast nur Krill“ ist nicht sicher falsch. Hedd et al. 2010 (Isotope, Neufundland): Erwachsene fressen im Winter „largely zooplankton“; Krill gehört dazu. „Krill“ steht seit 30.11. auf „Nie als Falle beim Papageitaucher“ ([Prüfung 1](2026-11-30-fleisch-paket-pruefung-1.md), Zeile 115). | **„Fast nur Krill“ raus. Kein vierter Text:** Profi spielt beim Papageitaucher mit den drei übrigen Fallen „Ameisen und Termiten“, „Muscheln vom Meeresboden“, „Vor allem kleine Säugetiere“. | Der Rückfall „Vor allem Insekten“ ist fachlich sicher falsch, aber eine Obermenge von „Ameisen und Termiten“ (R4): In der Hälfte der Dreierwahlen stünden beide, und das Paar fällt zusammen weg. Genau dieses Paar hat H1 bei der Schleiereule abgelehnt. „Vor allem Robben“ (alter Stand) ist Größen-Quatsch (F3), „Käfer, Raupen und Würmer“ wäre tot (Besitzer Igel spielt kein Profi). Mit drei Fallen ist die Dreierwahl fest; die Code-Regel verlangt mindestens drei (`app/world-game-runde.ts`, `antworten`). Die Schwierigkeit bleibt wie vorher: Nach den Landfallen bleiben Muscheln und Fische, das braucht echtes Wissen. **Bedingung:** kurze Messung durch den `stufen-pruefer` (L/K/Form dieser einen Dreierwahl, Wasser-Abkürzung Profi). |
| G4 | F4 Panda P „Vor allem Robben“, F5 Walhai P „Kaimane und Gürteltiere“, F6 Chamäleon E „Vorwiegend Pflanzen“. | **Annehmen** wie in Entwurf 3. | Alle drei Prüfer: sicher falsch, für Kinder nicht irreführend. Walhai P (L und Form je 25 %, „Hinweisbündel“ in einer Dreierwahl) und Chamäleon E (R4 mit „Eukalyptusblätter“, wie Blauwal und Aal) sind an der Grenze, ein sauberer Ersatz fehlt. |

## Texte

| Nr. | Fund | Entscheidung | Grund |
|---|---|---|---|
| G5 | E1 Giraffe `futter`: Fakten schlägt „mit Zunge und Lippen“ vor (genauer), Kinder „Akazienbäume“ (erklärt das Wort). | **Bleibt wie in Entwurf 3.** | Beide Prüfer nennen den Satz richtig und tragbar; jede der beiden Änderungen bräuchte eine neue Nachprüfung (Lippen: Länge und Doppelbild mit E6; „Akazienbäume“: in Afrika auch Sträucher). |
| G6 | E4 Pflanzen-Tipp: Das Wort „Pflanze“ spiegelt die Antworten „Pflanzen“ (Elefant, Känguru) und „Blätter und andere Pflanzenteile“ (Okapi); der Test E9 ist nur wegen eines Buchstabens grün (Kinder, Stufen). | **Tipp `plant`: „Was wächst dort, wo das Tier lebt? Was davon frisst es, und welchen Teil? Lies jede Antwort bis zum Ende.“** (105 Zeichen, 7/7/6 Wörter) | Vorschlag der Kinder-Redaktion, ohne den Wortstamm „pflanz“; Panda und Biene behalten den Teil-Gedanken aus E4. **Bedingung:** Der `stufen-pruefer` liest ihn gegen die fünf gespielten Pflanzenfresser (mit G3 in einem Auftrag). |
| G7 | E5 Mischkost-Tipp: „Frisst das Tier mehr Pflanzen oder mehr Tiere?“ verrät beim Strauß („Vor allem Pflanzen, auch kleine Tiere“), bei Gorilla und Orang-Utan („Vorwiegend Pflanzen“) fast die Antwort (Kinder, Stufen). Der Fehler kam aus dem eigenen Vorschlag der Kinder-Redaktion in der Vorrunde. | **Tipp `mixed`: „Was frisst das Tier alles? Passt jeder Teil einer Antwort zu ihm? Lies jede Antwort bis zum Ende.“** (97 Zeichen, 5/7/6 Wörter) | Kein Futterwort im Tipp. Zurzeit spielt kein Mischfresser Profi; kommt einer zurück, wird der Tipp gegen seine Antwort neu gelesen (Kommentar neben `FUTTER_TIPP`). |
| G8 | E6 Nachbarstelle: `app/animal-inquiries.json` (Giraffe) fragt „zwischen Zweigen“, der Beleg sagt jetzt „Dornen“. | **„Zweigen“ → „Dornen“** in Frage, beiden Rückmeldungen und Hinweis; dazu die Frage „Was hilft beim Fressen zwischen Dornen?“ statt „Was unterstützt das Fressen …“. **Antworttexte bleiben** (im Pass gespeichert, `tests/animal-learning.test.mjs`). | Autor und Kinder-Redaktion; fachlich unbedenklich (Fakten 4). Der übrige erwachsene Ton der Datei kommt in eine eigene Textrunde (BACKLOG, Ideen-Sammlung, „Aus Nachprüfung 3“). |

## Tests und Code (Einbau-PR)

| Nr. | Entscheidung |
|---|---|
| E7 | Bleibt: mindestens 16 Tiere auf Profi, mindestens zwei Futterarten mit je mindestens 4 Tieren; gezählt nach `comparison` in `app/world-game-food-data.json`, ohne „Profi vorerst nicht“. |
| E8 | Bleibt, über die öffentliche Funktion (Stufen 6): Für jede Falle jedes Tiers auf jeder Stufe liefert `worldGameAnswerCorrect(spiel, frage, falle)` `false`, für `food` und `habitats`. Deckt Alias und richtige Antwort zugleich ab. |
| E9 | **Geschärft zum Test „Tipp-Echo“** (Stufen Idee 1, Kinder 3): Ein Wortstamm aus dem Tipp (erste 6 Buchstaben jedes Worts ab 5 Buchstaben) darf in der richtigen Antwort nur stehen, wenn er auch in einer Falle derselben Liste steht. Für alle Tiere der Futterart, auch auf „Profi vorerst nicht“, mit Ausnahmeliste samt Grund. Gilt für `FUTTER_TIPP` und `hints.food`. Dazu ein Kommentar neben `FUTTER_TIPP`: Kommt ein Mischfresser mit „Pflanzen“ oder „Tiere“ in der Antwort (Strauß, Gorilla, Orang-Utan) oder ein Pflanzenfresser mit Oberbegriff (Elefant, Känguru, Okapi) zurück auf Profi, Tipp und Antwort neu lesen. |
| E10 | **Statt der Erdteil-Regel eine Paarliste** (Fakten Idee 1, Stufen 6): Für jedes Paar aus gespieltem Profi-Pflanzenfresser und Pflanzen-Falle auf Profi (heute 5 × 3 = 15) steht im Test ein Grund aus `erdteil`, `lebensraum`, `pflanzenteil` oder `ausnahme` mit einem kurzen Satz; bei `ausnahme` mit Quelle und Nummer der Entscheidung (Koala × „Akazienblätter“: Nr. 32). Rot, wenn ein Paar keinen Eintrag hat (neue Falle, Rückkehr auf Profi) oder ein Eintrag zu keinem Paar mehr gehört. Begründung: Bambus und Akazie sind auf vier Erdteilen heimisch, eine Erdteil-Regel schlägt falsch an oder übersieht Fälle. Die Gründe prüft der `fakten-pruefer` beim Einbau, nicht der Test. |
| E11 | Bleibt (nur Unterlage). |
| E12 | **Gestrichen.** Die Aussage „Kein Mischfresser hat ‚Pflanzen‘ als Antwort“ war falsch (Strauß, Gorilla, Orang-Utan). Den Fall decken jetzt G7 und das Tipp-Echo (E9). |
| G9 | **Neuer Test „Nie als Falle“** (Fakten Idee 2; zieht die BACKLOG-Idee vor, weil „Krill“ beim Papageitaucher zum dritten Mal wiederkam): eine Liste je Tier und Spiel mit Wort und Beleg in `tests/fixtures/nie-als-falle.json`; kein Fallentext des Tiers auf irgendeiner Stufe enthält ein Wort seiner Liste (ohne Groß- und Kleinschreibung). Gefüllt aus allen „Nie als Falle beim …“-Stellen der Prüfberichte in `docs/entwurf/` (mindestens Papageitaucher: Würmer, Krill, Plankton, wirbellose Meerestiere) und den Fällen aus `docs/fehler-nicht-wiederholen.md`. Gegenprobe: „Fast nur Krill“ beim Papageitaucher macht ihn rot. Die Lehre steht dann als Test, nicht nur als Satz in einer Anleitung. |

## Hinnehmen, mit Grund

| Nr. | Fund | Grund |
|---|---|---|
| H5 | Walhai P: Einzig-längste, einzige Form und einziger Wasserbesitzer fallen in einer Dreierwahl zusammen (Stufen 3). | Kein Ersatz mit mindestens 24 Zeichen, der nicht halb richtig ist. Messung „Hinweisbündel“ als Idee ins BACKLOG (steht dort schon). |
| H6 | Papageitaucher P: „Fast nur …“ und „Vor allem …“ zählt das Skript als verschiedene Formen (Stufen 3). | Mit G3 entfällt „Fast nur Krill“; die Frage stellt sich dort nicht mehr. Für das Messskript notiert. |
| H7 | „Spitze Dornen“ und „lange Zunge“ in E1 und E6 (Kinder 5). | Verschiedene Orte, das Wiedererkennen hilft eher. |

## Nächste Schritte

1. **`stufen-pruefer`, nur G3 und G6:** Papageitaucher P mit drei Fallen (L/K/Form, Wasser-Abkürzung Profi, Profi-Gesamtwerte) und der neue Pflanzen-Tipp gegen die fünf gespielten Pflanzenfresser; kurz G7 gegen die sieben Mischfresser.
2. **Einbau** als eigener PR nach dem Schriften-PR: Entwurf 2 plus Entwurf 3 plus diese Entscheidungen, Tests E7 bis E10 und G9, Alias-Test.
3. **`fakten-pruefer`** beim Einbau: Gründe der Paarliste (E10) und Belege der Liste „Nie als Falle“ (G9).
4. Prüfung: `pnpm run check` (prüft auch alle Karten auf Wortbrüche), danach `node tests/browser/run.mjs --suite full core offline-cold-full`; `pnpm run export:data`, weil sich ein Kartenabsatz ändert (E6).

## Für die Anleitungen (übernommen am 01.12.2026)

- `karten-autor`: Tier-Absätze stehen wörtlich auch in `app/animal-inquiries.json` (`evidence[].text`); vor einem Ersatz die „Nie als Falle“-Stellen durchsuchen und nachsehen, ob es einen lebenden Text in der nötigen Länge gibt.
- `fakten-pruefer`: Quellen für Pflanzenverbreitung, die gehen und die gesperrt sind; bei Tieren mit wechselnder Kost Jahreszeit und Alter getrennt prüfen, „poorly known“ heißt „nicht sicher falsch“.
- `kinder-redaktion`: Tipps auch auf Spiegel-Formen und gleiche Wortstämme prüfen, immer auch gegen „Profi vorerst nicht“; bei geänderten Kartenabsätzen die Stellen in `animal-inquiries.json` und `animal-detective-clues.json` mitlesen.
- `stufen-pruefer`: Rundengröße (Entdecker 5, Profi 8) zum Gewichten einzelner Tiere; R4 steht in `2026-11-30-tier-fallen-ueberarbeitung-entwurf-2-a.md`, Abschnitt 2; Messskript mit `KAT=` auf Messkopien.
