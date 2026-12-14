# Stufen-Tabelle für 3b1: alte Werte → Entdecker, Profi, Experte

Bericht des `stufen-pruefer` vom 09.12.2026 (Stand `fd2ba32`, nichts geändert), Auftrag aus dem [Bauplan der Hülle](2026-12-09-huelle-bauplan.md), 3b1 Punkt 2: „die Werte für Labor, Reisen und Denkbausteine legt der `stufen-pruefer` vor dem Bau fest“. Entscheidungen von Claude stehen am Ende.

**Ergebnis vorweg:** Labor, Reisen und alle Denkbausteine lassen sich eins zu eins übersetzen: Leicht = Entdecker, Mittel = Profi, Schwer = Experte, bei Zahlen 0 = Entdecker, 1 = Profi, 2 = Experte. Klassik, Kreuz und quer und das Quiz bleiben, wie sie sind.

## 1. Gesamteindruck

- In allen fünf Familien mit eigener Stufe ist die Art der Aufgabe auf jeder Stufe deutlich anders:
  - Stufe 0 heißt erkennen.
  - Stufe 1 heißt vergleichen und erklären.
  - Stufe 2 heißt übertragen und Grenzen eines Modells prüfen.
- Die Schwäche liegt nicht in der Übersetzung, sondern im Inhalt: Stufe 2 lässt sich oft über ein Ratemuster lösen. Am stärksten bei den Reisen: Das Wort „nein“ steht dort in 52 von 80 Übertragen-Aufgaben in genau einer Antwort und ist jedes Mal richtig.
- Darum keine Lösung wie bei Klassik (Schwer = Profi). Dort gibt es einen Vorrat an Fragen. Hier hat jeder Ort genau eine Aufgabe je Stufe. Schwer = Profi hieße: zwei Aufgaben für Profi, keine für Experte. Die Ratemuster gehören in einen Inhalts-Schritt, nicht in die Tabelle.

## 2. Tabelle (Vorschlag für `app/kern/stufe.ts`)

| Familie | Speicherschlüssel | Wert | Stufe | Begründung mit Beleg | Sicherheit |
|---|---|---|---|---|---|
| Gemeinsame Stufe | `gameSessions['kern:stufe'].stufe` | entdecker/profi/experte | wie gespeichert | `stufe.ts:7`, `:20-23` | sicher |
| Quiz | `settings.difficulty`, `quizSession.difficulty` | easy, normal | Entdecker | `leseStufe` (`stufe.ts:27`). `easy` zeigt nur 2 Antworten (`earth-explorer.tsx:312`) | sicher |
| Quiz | dieselben | tricky | Profi | `makeQuiz` (`earth-data.ts:151-154`) sortiert nur Warum- und Wie-Fragen nach vorn, gleiche 3 Antworten. Kaum mehr als Profi, keinesfalls Experte. Bestätigt. | sicher |
| Kreuz und quer | Frage: `difficulty`/`level` | easy / sonst | Entdecker / `level ?? profi` | `stufeDerFrage` (`knowledge-challenge.ts:43`), unverändert übernehmbar | sicher |
| Kreuz und quer | Runde `challenge.difficulty` | easy/medium/hard | Entdecker/Profi/**Profi** | `ALTE_STUFE` in `knowledge-challenge.ts` (direkt unter `EXPERTEN_HINWEIS`). Diese **vierte** Übersetzung nennt der Bauplan nicht, sie muss mit in die Tabelle. | sicher |
| Klassik | Runde `learningRound.level`, Frage `level` | easy / medium, hard | Entdecker / Profi | `klassikStufe`, `rundenStufe` (`classic-learning.ts:21`, `:28`), unverändert | sicher |
| Welt-Spiele | `world:<spiel>`.`stufe` | schon Stufen-Namen | wie gespeichert | `world-games.tsx:52`. Braucht keine Übersetzung, gehört aber in die Bestandsliste (3b1.3). **Fehlt im Bauplan.** | sicher |
| Labor | `lab:<id>`.`researchLevel` | easy | Entdecker | `lab.q` (`research-labs.tsx:22-32`), z. B. „Welche Schicht ist flüssig?“. Erkennen, 3 Antworten. | sicher |
| Labor | dito | medium | Profi | z. B. Vulkan „Ist das ein fairer Test?“, Mond „erstes Viertel = die Hälfte“. Vergleichen und erklären. Aber: nur 3 Antworten, Quatsch-Fallen in rund 9 von 11 („Sie sind alle Monde der Erde“), richtige Antwort in 10 von 11 die längste. | sicher (Art), Inhalt nachbessern |
| Labor | dito | hard | **Experte** | Alle 11 sind Übertragen oder Modellgrenze. 5 von 11 sind echte Knobelei: Jahreszeiten (Achse aus), Mond (3D-Bahnneigung), Welt-Uhren (Datumsgrenze), Sonnensystem (Maßstab), Erdbeben (Untergrund). Die anderen 6 lassen sich raten: Richtige Antwort in 10 von 11 die **kürzeste**, „nein“ 7 von 7 nach der Ratemuster-Regel. | Abwägung, Tendenz sicher |
| Reisen | `journey:<id>`.`chapter:N:level` | 0 | Entdecker | 80 Kapitel in 16 Reisen (je 5, aus `journey-inquiries.json` gezählt). Stufe 0 ist erkennen, z. B. „Wer ist der Stern …?“ | sicher |
| Reisen | dito | 1 | Profi | „Warum …?“ und vergleichen. Aber: in 16 von 16 Stichproben-Kapiteln mindestens eine Quatsch-Falle („Immer auf dem Mond“, „Mit der Flaggenfarbe“). Teils fragt Stufe 1 dieselbe Tatsache wie Stufe 0 (`quakes:1`). | Abwägung |
| Reisen | dito | 2 | **Experte** | Die Art passt (Übertragen, S5 Art 1). Echte Knobelei nur in 6 von 16 Stichproben (`inside:1`, `countries:4`, `moon:2`, `navigation:3`, `landscapes:4`, mit Abstrichen `quakes:1`). Ratemuster: 60 von 80 haben Ja/Nein-Antworten, „Nein“ richtig in 54. Die einzige Nein-Antwort ist in 52 von 80 richtig. Die Frage ist im Mittel 13,3 Wörter lang, auf Stufe 1 nur 7,3. | Abwägung |
| Forscherblick | `topic:<id>`.`scienceThinkingLevel` | 0 / 1 / 2 | Entdecker / Profi / Experte | 25 Karten. Stufe 1 und 2 passen (Drehmoment, Formel ohne Masse, Modellgrenzen). Stufe 0 ist **zu schwer**: mindestens 5 von 25 brauchen ein Verhältnis oder eine Rechnung (Pendel 0,5 m gegen 2 m mit Wurzel, Hebel, Resonanz, Auftrieb über Dichte, Druck in N/m²), 4 weitere hängen an Fachwörtern (Fusion, Ionenschweif). | 0: Abwägung; 1, 2: sicher |
| Personen-Belege | `topic:<id>`.`peopleEvidenceLevel` | 0 / 1 / 2 | Entdecker / Profi / Experte | 36 Karten, Stufe passt (z. B. Darwin: „Kreise = Nachkommen“, dann „Anteil von ½ auf ¾“, dann „mehrere Mechanismen“). Ratemuster auf Stufe 2: richtige Antwort in 32 von 36 die längste. Verräterische Wörter: „passende“ 7/7, „zusätzliche“ 5/5, „belege“ 5/5. | sicher (Art), Inhalt nachbessern |
| Tier-Werkstatt | `topic:<id>`.`animalInquiryLevel` | 0 | Entdecker | Belege aufklappen, keine bewertete Frage, gut zum Vorlesen | sicher |
| Tier-Werkstatt | dito | 1 | Profi | **Nur 2 Antworten**. In 33 von 48 Aufgaben enthält die Falle ein Übertreibungswort (Wortliste: nur, immer, jede …). | Abwägung |
| Tier-Werkstatt | dito | 2 | Experte | Die Art passt (Übertragen). Aber 2 Antworten, „nein“ 19 von 20, richtige Antwort in 31 von 48 die längste, Falle in 44 von 48 eine Verallgemeinerung („Ein Beispiel beweist …“). | Abwägung |
| Bronze-Fundkarten | `topic:history-bronze`.`bronzeEvidenceLevel` | 0 / 1 / 2 | Entdecker / Profi / Experte | Offene Aufgabe, keine Bewertung. Karten vergleichen, dann Stoff und Alter trennen, dann Gegenbeispiel zu „jeder Gegenstand“ (echtes Experten-Denken). | sicher |
| history-evidence (Khipu, Mohenjo-daro) | **nicht gespeichert** (`useState`, `history-evidence.tsx:25`) | – | – | Kein Altwert. Inhalt passt zu E/P/X. Bekommt der Baustein in 3b1 einen Speicherplatz, ist das ein **neues** Feld und gehört in die Bestandsliste. | sicher |
| Draußen | `lockLevel`, `storyStage` (0–5, `erfindung-geschichte.tsx:14`), `cycleStep`, `buildingStructure` | – | keine Stufe | Das sind Schritte in einem Rätsel oder Modell, keine Stufen | sicher |

- **Umkehrung** für Frage 5 (b): Ein neuer Ort startet mit der gemeinsamen Stufe. Entdecker → `easy`/0, Profi → `medium`/1, Experte → `hard`/2.
- Unbekannte Werte fallen schon heute auf `easy`/0 zurück (`restoreModelValue`), also auf Entdecker.

## 3. Folgen

- **Für Kinder:**
  - Wer früher „Schwer“ oder „Übertragen“ gewählt hat, sieht künftig „Experte“ und dieselbe Aufgabe. Die Antwort bleibt markiert, der Stempel auch.
  - Mit Schwer = Profi (Weg wie bei Klassik) hätte Profi an jedem Ort zwei Aufgaben. Dann wäre unklar, welche erscheint, und Experte wäre leer.
- **Für den Pass:** Nichts wird umgeschrieben, die Tabelle übersetzt nur beim Lesen.
  - Die Antwortschlüssel bleiben roh: `answer` auf Leicht, `researchAnswer-medium|hard`, `chapter:N:answer:L`, `taskRevision:L`, `peopleEvidenceAnswer:<age>`, `animalInquiryAnswer:<level>`, `scienceThinkingAnswer:<stage-id>`.
  - `StufenWahl` muss beim Schreiben den rohen Altwert zurückschreiben.

## 4. Experte ohne eigene Aufgaben (Satz `nochNichtSatz`)

- Quiz: keine Experten-Aufgaben.
- Klassik „Wer lebt wo?“ (`habitats`): 0 Experten-Fragen (Detektiv: 6, also ≥ 4).
- Kreuz und quer hat nur wenige (4 eingestufte im Katalog), dort steht schon der `EXPERTEN_HINWEIS`.
- Labor, Reisen und alle Denkbausteine haben auf jedem Ort eine Experten-Aufgabe (11, 80, 25, 36, 48, 1, 2). Bei vielen davon ist die Lösung aber nur geraten (siehe oben).

## 5. Befunde

1. **Reisen, Stufe 2** (`app/journey-inquiries.json`, `tasks[2]`): Die einzige Nein-Antwort ist in 52 von 80 richtig.
   - Vorschlag: Eine Falle beginnt mit „Nein, weil …“ und nennt einen falschen Grund.
   - Beispiel `weather:3`: „Nein, ein einzelner Tag sagt wenig über viele Jahre“ (richtig) / „Nein, weil Thermometer im Winter ungenau messen“ / „Ja, wenn es der kälteste Tag seit zehn Jahren ist“.
2. **Labor Schwer** (`app/research-catalog.ts`, `hard`): Richtige Antwort in 10 von 11 die kürzeste, „Nein“ 7 von 7.
   - Beispiel `depth`: Die Falle „Ja, wenn beide Orte gleich weit …“ ersetzen durch „Nein, weil die Kruste unter Ozeanen dicker ist als unter Kontinenten“. Das ist falsch, denn sie ist dünner, und verlangt Wissen statt Raten.
   - Beispiel `clocks`: „Nein, dafür reicht schon die Zeitzone ohne Datum“ als Falle (Sommerzeit hängt vom Datum ab).
3. **Labor Mittel und Reisen Stufe 1:** nur 3 Antworten, dazu Quatsch-Fallen. Das widerspricht dem Profi-Maßstab (4 Antworten, keine Quatsch-Fallen).
4. **Tier-Werkstatt** (`app/animal-inquiries.json`): Stufe 1 und 2 haben nur 2 Antworten (50 % Ratechance), die Falle ist fast immer eine Verallgemeinerung.
   - Vorschlag: eine dritte Antwort „Nein, weil <falscher, aber naheliegender Grund>“, z. B. Tiger: „Nein, weil das Foto im Zoo entstanden sein könnte“.
5. **Personen-Belege Stufe 2** (`app/people-inquiries.json`, `tasks[2]`): Richtige Antwort in 32 von 36 die längste.
   - Die richtige Antwort kürzen, z. B. Leavitt: „Sternart, Kalibrierung und Abschwächung prüfen“.
   - Die Wörter „vorsichtig“, „sorgfältig“, „tragfähig“ in den Fragen (14 von 36) verraten die vorsichtige Antwort.
6. **Forscherblick Stufe 0:** für Entdecker zu schwer (5 von 25 brauchen eine Rechnung oder ein Verhältnis). Diese Aufgaben in einem Inhalts-Schritt vereinfachen, nicht über die Tabelle.
7. **Altersangaben auf den Knöpfen** (`people-evidence.tsx:15`, `animal-inquiry.tsx:26`): „Etwa 6–8 Jahre“ widerspricht S1 und kann ein großes Kind beschämen. 3b1 muss sie entfernen, Tests danach suchen.

## 6. Unsicher

- **Zwei Stufenzeilen auf einer Karte:** Alle Denkbausteine sitzen auf Wissenskarten (`kern/karte/bausteine.tsx`). Mit (b) kann oben „Profi“ stehen und in der Werkstatt „Entdecker“. Ob Kinder das verwirrt, zeigt nur ihre Rückmeldung. Beim `spieltester` gezielt prüfen.
- **Was ist bei Reisen ein „Ort“?** Gespeichert wird je Kapitel. Mit (b) startet jedes neue Kapitel wieder mit der gemeinsamen Stufe, auch wenn das Kind im Kapitel davor gewechselt hat. Heute startet jedes Kapitel auf 0. Der Helfer empfiehlt „Ort = Reise“.
- Ob Stufe 2 Zehn- bis Zwölfjährigen Spaß macht, kann der Helfer nicht beurteilen. Seine Zahlen beschreiben nur, wie leicht sich raten lässt.

## Ideen des Helfers

1. **Ratemuster-Test auf Labore, Reisen und Denkbausteine ausdehnen.** Ausnahmen-Liste wie heute, die nur schrumpfen darf.
   - Heute deckt `tests/ratemuster.test.mjs` nur Welt-Spiele, Kreuz und quer und Klassik ab.
   - Mit derselben Regel nachgemessen: „nein“ 52/52 auf Reisen Stufe 2, 7/7 im Labor auf Schwer, 19/20 in der Tier-Werkstatt Stufe 2; „passende“ 7/7 bei Personen Stufe 2.
   - Dazu eine Prüfung „richtige Antwort am längsten oder am kürzesten“ je Stufe (Labor Schwer 10 von 11 am kürzesten).
2. **Inhalts-Paket „Experte ehrlich machen“ nach 3b1** (BACKLOG): je Familie die Fallen nach Befund 1 und 2 umbauen, bei den Reisen zuerst die 52 Nein-Aufgaben. Nutzen: Experte wird zur Knobelei statt zum Erkennen eines Musters.

## Für seine Anleitung

1. Unter „Wo die Inhalte liegen“ fehlt einiges:
   - Reise-Aufgaben stehen in `app/journey-inquiries.json`, nicht in `learning-data.ts`.
   - Laborfragen auf Leicht stehen als `q` in `app/research-labs.tsx`, Mittel und Schwer in `research-catalog.ts`.
   - Die Denkbausteine liegen in `science-thinking.json`, `people-inquiries.json`, `animal-inquiries.json`, `bronze-evidence.tsx` und `history-evidence.tsx`.
   - Ein Hinweis fehlt: TS-Dateien ohne Importe lassen sich mit `node --input-type=module -e 'await import(…)'` lesen.
2. Unter Ratemuster ergänzen:
   - „die **kürzeste** Antwort“;
   - „die einzige Antwort mit abweichendem Ja/Nein“;
   - die Regel aus `tests/ratemuster.test.mjs` (`verraeterischeWoerter`) als Messweg.

## Entscheidungen von Claude (09.12.2026)

- **Tabelle übernommen**, wie vorgeschlagen: Labor, Reisen und Denkbausteine eins zu eins (Leicht/0 = Entdecker, Mittel/1 = Profi, Schwer/2 = Experte); Klassik und Kreuz und quer bleiben bei Schwer = Profi; Quiz `tricky` = Profi. Die vierte Übersetzung (`ALTE_STUFE` in Kreuz und quer) und die Welt-Spiele kommen mit in die Tabelle und die Bestandsliste (3b1.2 und 3b1.3); der Bauplan wird beim Bau von 3b1 nachgeführt.
- **„Ort“ bei Reisen = Reise** (Empfehlung des Helfers): Ein neues Kapitel übernimmt die Stufe, die das Kind in dieser Reise zuletzt gewählt hat; erst eine neue Reise startet mit der gemeinsamen Stufe. Kapitel, die schon eine eigene Stufe gespeichert haben, behalten sie.
- **Altersangaben auf den Knöpfen** (Befund 7) entfernt 3b1, weil der Baustein ohnehin nur noch Entdecker, Profi und Experte zeigt.
- **Ratemuster und Inhalte** (Befunde 1 bis 6, Idee 1 und 2) gehören nicht in die Tabelle, sondern in ein eigenes Inhalts-Paket „Experte ehrlich machen“ nach 3b1; Eintrag im BACKLOG beim nächsten Nachführen.
- **Anleitung des `stufen-pruefer`:** die Ergänzungen kommen im Werkzeug-PR W mit hinein.

## Was daraus wurde

- Idee 1 und 2: im BACKLOG seit PR #151 (Inhalts-Paket „Experte ehrlich machen“ nach 3b1; die Ausdehnung des Ratemuster-Tests kommt dort zuerst).
- Für meine Anleitung 1 und 2: übernommen in PR #151 (`.claude/agents/stufen-pruefer.md`, „Wo die Inhalte liegen“ und Prüfliste Punkt 4).
