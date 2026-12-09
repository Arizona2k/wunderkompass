# Nachprüfung der Schlussprüfung zu PR #150, Kopf 2daec8f0 (09.12.2026)

Helfer: `schluss-pruefer`, laut Protokoll mit dem Modell aus seiner Kopfzeile, Stufe high; 09.12.2026, 09:28 bis 09:40 Uhr deutscher Zeit. Geprüft: `git diff 55de01da 2daec8f0`, PR-Text (Scratchpad), Check-Läufe aller neun Commits. Nur Unit-Tests und Werkzeug-Aufrufe, kein Build, kein Browser-Lauf. Vorher: [Schlussprüfung](2026-12-09-css-pruefung-schlusspruefung.md). Bericht ungekürzt, Pfade auf den Scratchpad gekürzt (Proben gehen mit dem Chat verloren; ihre Ergebnisse stehen hier).

## 1. Ergebnis

**Bereit mit kleinen Punkten:** Nichts blockiert. V1 bis V4 und K1 bis K3 sind richtig behoben und bringen keinen neuen Fehler. Vor dem Merge bleiben vier billige Textpunkte (T1 bis T4); T3 betrifft den Kopf, der gerade wandert.

## 2. Befunde

### Blockiert den Merge

Nichts.

**S1 (roter Firefox-Lauf): Die Einordnung ist ehrlich und reicht für das stehende „ok“.** Bedingung: Der PR-Text sagt wörtlich „Ursache ungeklärt“, falls der `technik-pruefer` sie nicht findet (T2).

- Die CI auf 2daec8f0 ist grün: Engine-Schnellprüfung firefox (Job 148152567646, 08:23:40 bis 08:32:31 UTC), webkit und Pflicht-Check.
- Derselbe gebaute Stand lief vorher zweimal grün. Die Firefox-Jobs auf 0c05dd35 (148130872061, 148129602282) und der rote Job auf 55de01da prüften alle `assets/index-D2Otg7TK.js` mit „Firefox 159.0 (playwright firefox v1572)“. Der rote Lauf kommt also nicht aus dem Delta.
- Der Firefox-Bau ist nicht neu. In den gesammelten Logs steht v1572 seit dem 21.11.2026 in 17 Firefox-Jobs; nur der eine trägt die Meldung.
- React-Fehler #520 heißt laut `react-dom-client.development.js`: React hat sich erholt und synchron neu gezeichnet. Ein Kind sähe die Suche normal. „React erholte sich“ in der Fehlerliste stimmt.
- Lokal 6 einzeln und 12 bei vier gleichzeitig grün; in `zeiten-verlauf.jsonl` und im Scratchpad nachgezählt.
- `app/` unterscheidet sich von `test-live` nur in `science-diagram.css` und `science-diagram.tsx`; die Suche ist seit PR #100 unverändert.
- **Wann es nicht mehr reicht:** Findet der `technik-pruefer` eine Ursache im App-Code, oder kommt die Meldung auf dem nächsten Kopf wieder, ist das kein Merge mit stehendem „ok“.

### Vor dem Merge beheben (alles Text)

**T1: „in unter 1 s“ ist nicht belegt.**
- Stellen: PR-Text, erster Absatz; `CHANGELOG.md:3`.
- Gemessen neben der Prüfkette, fünf Läufe: 0,96 bis 1,26 s (`duration_ms`). Die Summe der 19 Testzeiten allein war 1,00 s.
- `BACKLOG.md`, der Bericht und Punkt 2 im PR-Text sagen schon „rund 1 s“.
- Vorschlag: an beiden Stellen „in rund 1 s“. „Unter 1 s“ nur, wenn die Messung ohne Last samt Prozessstart klar darunter bleibt.

**T2: Der Absatz „Rot“ im PR-Text nennt die Ursache nicht „ungeklärt“.**
- Fehlerliste und BACKLOG sagen es, der PR-Text nicht.
- Vorschlag: „Ursache ungeklärt“ ergänzen, dazu einen Beleg-Satz: „Derselbe gebaute Stand (`index-D2Otg7TK.js`) lief mit demselben Firefox 159.0 auf 0c05dd35 zweimal grün und auf 2daec8f0 wieder grün.“
- Der BACKLOG-Punkt „Firefox: too much recursion“ verlangt, die Firefox-Version zu notieren. Sie steht fest: 159.0, Playwright-Bau v1572.

**T3: Der Kopf wandert; „Auf dem Kopf 2daec8f0“ gilt dann nicht mehr.**
- Seit 08:36 UTC ist die Arbeitskopie geändert: `tests/css-reihenfolge.test.mjs` (zwei neue Zusicherungen), `.claude/agents/code-pruefer.md`, `BACKLOG.md`, `CHANGELOG.md`, `STATUS.md`, Bericht, Bauplan und neu `docs/entwurf/2026-12-09-css-pruefung-code-nachpruefung-2.md`.
- Der nächste Commit ändert also eine Testdatei, er ist kein reiner Unterlagen-Commit. Prüfkette und CI müssen für den neuen Kopf belegt sein (`node scripts/beleg.mjs HEAD`).
- Im PR-Text nachziehen: die Zeile „Auf dem Kopf …“, die Gegenproben-Zeile und den Übertrag der Vollprüfung.
- Messwerte nachziehen: Der CHANGELOG sagt „`code-pruefer` 16 in zwei Runden“, der PR-Text „drei Runden“. Dazu kommen die Funde der dritten Runde und dieser Nachprüfung.
- Diese Änderungen der Arbeitskopie habe ich nur gesehen, nicht geprüft. Der Test ist dort 19/19 grün.

**T4: Der Stresslauf-Satz verschweigt eine spätere Änderung am Test.**
- PR-Text: „Danach änderte sich an der App nur `build/start-paket.ts`“.
- Seit c943ddc7 änderte sich auch `tests/browser/wissenskarte.mjs` (9d201f7f, Schritt `legendeInTagesentdeckung`). Diesen Schritt hat der Stresslauf in der jetzigen Fassung nicht gesehen.
- Ein Rennen sehe ich dort nicht: `dailyWorld` kommt synchron aus `WORLD_INDEX` (`app/earth-explorer.tsx:277`), es gibt keinen Ersatz-Zustand.
- Vorschlag: Halbsatz „und der Schritt `legendeInTagesentdeckung` in `wissenskarte` (ohne Bremse grün in Prüfkette, CI und Vollprüfung)“.

### Später / BACKLOG

**N1: Dritte Lückenklasse der Paarsuche, nirgends als Grenze genannt.**
- Fall: Schluss-Teil nur mit Element gegen Schluss-Teil nur mit Klasse. `gleichstaende('.x p{margin:0}', 'section .lead{margin:8px}')` liefert `[]`, auch wenn es `<p className="lead">` gibt. Geprobt in beiden Richtungen.
- Umfang über alle Dateipaare nach den eigenen Filtern des Werkzeugs: 79 Paare. Fast alle hängen an drei Regeln in `globals.css` (`.journey-outline li .active`, `.experiment-card summary .success-inline`, `.world-short>p+.world-facts`).
- Nach Durchsicht der Selektoren und des Markups der drei Klassen ist keins echt.
- Vorschlag: jetzt eine Zeile im BACKLOG-Punkt „Lücken der Paarsuche“ und im Bericht unter „Grenzen“. Die Zeile im Kopf von `scripts/css-reihenfolge.mjs` kann mit W kommen.

**N2: Zwei eigene Mutationen an der V1-Korrektur bleiben grün.**
- M7 macht die Suche leiser: `!a.schluss.element &&` vor der Bedingung von `ohneSchluessel`. Dann fehlt `button.a` gegen `div .b`; am Kopf wird das Paar gemeldet. Heute hängt kein echtes Paar daran (0 von 32).
  - Vorschlag: Zusicherung `gleichstaende(regeln('button.a{color:red}','a.css'), regeln('div .b{color:blue}','b.css')).length === 1`.
- M6 macht sie lauter: die `zusammen`-Bedingung in `ohneSchluessel` durch `true` ersetzt. Dann wird `.x .a` gegen `.y .b` gemeldet, wenn nur `x` und `y` zusammenstehen.
  - Vorschlag: dieser Fall mit erwartetem `[]`.

**N3:** `BACKLOG.md`, „Gegenprobe der Probe als Skript“: „rund 460 Fälle, je rund 16 s“ liest sich wie 16 s je Fall. Gemeint sind zwei Läufe (256 und 206 Fälle) von je rund 16 s.

**N4:** `BACKLOG.md`, „die frühere Zahl 114 galt vor der Schlussprüfung“: 114 war der Stand c943ddc7; auf 55de01da waren es 138.

**N5:** `CHANGELOG.md` nennt für die Fehlerliste nur „auf 33 998 Bytes“. Der Endstand ist 34 628. Der Eintrag hat 2036 von 2500 Bytes, die Zahl passt hinein.

## 3. Fragen

- **F1 (Hinweis für den `technik-pruefer`, nur teils belegt):** Wo entsteht „too much recursion“ an einer Regex?
  - Gelesen habe ich die öffentliche Firefox-Quelle von heute, nicht den Playwright-Bau 159.
  - Dort entsteht die Meldung beim ersten Übersetzen (Stapelprüfungen in `CompilePattern`, `js/src/irregexp/RegExpAPI.cpp`) oder verzögert aus der Ausführung (`maybeReportDelayedOverRecursed`, `js/src/vm/RegExpObject.cpp`).
  - Zu viele Unterbrechungen geben dort „regexp timed out“, nicht diese Meldung.
  - „Beim ersten Suchen“ passt zum ersten Übersetzen der sieben Ausdrücke in `foldSearch`.
  - Klärung: in Firefox den ersten Aufruf von `foldSearch` in frischem Kontext bei tiefem Stapel und knappem Speicher wiederholen.
- **F2:** Zählt der Beleg der laufenden Prüfkette für 2daec8f0, obwohl sich die Arbeitskopie währenddessen änderte? Der Chromium-Lauf trägt `commit` 2daec8f0 ohne „+geändert“ und denselben `commitAmEnde`. Klärung nach `EXIT`: `node scripts/beleg.mjs HEAD`.

## 4. Geprüft und in Ordnung

- **V1:** Nachgezählt ohne den Index des Werkzeugs: 160 gemeldete Paare (128 + 32), kein Paar zweier Klassen am selben Element fehlt mehr.
- **Zahlen selbst gemessen:** Rückblicke 5 und 4 Paare; Lernreisen fest 40 Regelpaare in 3 Dateipaaren (keine der drei Kopfzeilen ist „Nicht verglichen“); Hilfe fest 21 mit den 7 Paaren an der Dialogbox; `--nachgeladen` 6; ohne Klassenfilter 1987 und 6436.
- **Die vier neuen nachgeladenen Paare:** am Markup nachgelesen (`app/book-study.tsx`, `app/book-mechanics-figure.tsx`, `app/kern/karte/wissenskarte.tsx`, `app/learning-journeys.tsx`). Die Einordnung „kein echter Konflikt“ ist plausibel.
- **V2:** Neue Datei vor und hinter `globals.css` und der Fall „`@import` wird eigenes Modul“ (`kern.css`) nennen die Zeile „Nicht verglichen …“. Rückblicke, jetziger Stand und `--alt origin/test-live` bleiben ohne sie.
- **V3, V4:** 78 → 72 Einträge, mit dem neuen 73; 34 628 Bytes; keine Zeile über 1000 Bytes (Zeile 66: 506, Zeile 100: 512).
- **K1, K2:** Die Fälle `NOT` und `or` werden mit der jeweiligen Mutation rot. **K3:** Zahlen stimmen bis auf N4.
- **Tests:** `tests/css-reihenfolge.test.mjs` 19/19. `node scripts/gegenprobe.mjs css-reihenfolge` 36 Einträge, 0 Lücken (eigener Lauf auf dem committeten Stand, 23 s). `tests/unterlagen.test.mjs` und `tests/gegenproben.test.mjs` 22/22.
- **F2 der ersten Prüfung (Übertrag):** `git diff --name-only 0c05dd35 2daec8f0` zeigt nur `scripts/css-reihenfolge.mjs`, drei Dateien unter `tests/` (Unit-Test, Gegenproben, Kennungen), zwei Helfer-Anleitungen und Unterlagen. Keine Browser-Suite liest davon. Alle sieben Gruppen von Lauf 48253926880 sind grün. Der Satz stimmt; „Helfer-Anleitungen“ könnte dazu.
- **Übriger PR-Text:** Suitennamen gültig (`--liste`, Exit 0); keine Modellnamen; 113 Gegenproben mit 0 Lücken; Messwerte 7 + 16 + 2 + 8 = 33.
- **Regeln:** Check-Läufe aller neun Commits: rot ist nur der bekannte Firefox-Lauf auf 55de01da. `git diff --check` leer. CHANGELOG-Eintrag 2036 Bytes.

## 5. Nicht geprüft

- Das Ende der Prüfkette. Um 09:37 Uhr war Chromium fertig (26 Suiten, kein FAIL), die WebKit-Kurzprüfung lief.
- Die Platzhalter `PRUEFKETTE`, `CIKOPF` und `TECHNIK`; der Bericht der dritten Code-Runde; die Änderungen der Arbeitskopie (T3).
- Die Zahl „`technik-pruefer` 7“ in den Messwerten.
- Die Ursache des Firefox-Falls.
- Eigene Browser-Läufe gab es nicht; der Stresslauf ist nicht wiederholt.

## Ideen

1. **`--zahlen` für das Werkzeug (mit W):** ein Aufruf, der Rückblicke, „Lernreisen fest“, „Hilfe fest“ und `--nachgeladen` in einem Zug ausgibt. Die Zahlen stehen in Bericht, BACKLOG, Bauplan und PR-Text und wurden heute dreimal von Hand nachgezogen; N4 ist so ein Rest.
2. **Roter Browser-Job nennt Bau und Engine:** Der Runner schreibt bei „Browserfehler während der Suite“ die Kennung des Builds (`assets/index-*.js`) und die Engine-Version in die Fehlermeldung. Dann ist „lief derselbe Stand schon grün?“ ohne drei Job-Logs beantwortet.

## Für meine Anleitung

1. Bei einem roten Engine-Lauf auf einem Zwischenstand: Bau-Kennung (`assets/index-*.js`) und Engine-Zeile („Firefox … (playwright firefox v…)“) des roten Jobs gegen die grünen Jobs davor und danach halten. Gleicher Bau und gleiche Engine grün heißt: nicht aus dem Delta.
2. Beim Auszählen „ohne den eigenen Index“ keine eigene Vorbedingung setzen. Jeden ausgeschlossenen Zweig mit Zahl ausgeben. Anlass: Meine erste Probe verlangte auf beiden Seiten eine Klasse und zählte „Element gegen Klasse“ (N1) darum nicht.

## Was daraus wurde

- **S1:** Die Ursache fand der `technik-pruefer` sehr wahrscheinlich in Firefox selbst ([Technik-Prüfung](2026-12-09-pr150-spaeter-fund-technik.md), B1), nicht im App-Code; gemergt wird erst nach grüner CI auf dem neuen Kopf.
- **T1:** behoben in CHANGELOG und PR-Text (rund 1 s).
- **T2:** behoben im PR-Text: wahrscheinliche Ursache Firefox-Bug 2096645, ausdrücklich nicht belegt; dazu der Satz zum gleichen Bau und Firefox 159.0 (v1572), die Version auch im BACKLOG.
- **T3:** behoben: Abschnitt Prüfung im PR-Text für den neuen Kopf neu geschrieben, Beleg mit `node scripts/beleg.mjs HEAD` geprüft, Messwerte neu gezählt (47).
- **T4:** behoben im PR-Text (Halbsatz zum Schritt `legendeInTagesentdeckung`).
- **N1:** Grenze im [Bericht](2026-12-09-css-pruefung.md) und im BACKLOG-Punkt zu den Lücken der Paarsuche ergänzt (79 Paare über alle Dateipaare, keins echt); die Zeile im Kopf von `scripts/css-reihenfolge.mjs` kommt mit W.
- **N2:** behoben: beide Fälle als Zusicherungen im Test der zwei Klassen am selben Element und als Gegenproben `css-paar-element-nur-eine-seite` und `css-paar-nur-vorfahren-zusammen`; `node scripts/gegenprobe.mjs css-reihenfolge`: 0 Lücken von 38, beide beim erwarteten Test erkannt (die Gegenrichtung kam in der vierten Code-Runde dazu).
- **N3:** behoben im BACKLOG (zwei Läufe mit 256 und 206 Fällen).
- **N4:** war schon behoben (zweite Code-Nachprüfung, Befund 4).
- **N5:** behoben im CHANGELOG; nach dem Umschreiben der Zeile 100 hat die Fehlerliste 34 800 Bytes.
- **F1:** beantwortet in der Technik-Prüfung: ein Wettlauf um die Stapelgrenze in Firefox, kein Stapelende im Regex.
- **F2:** ja: Nach dem Ende der Prüfkette meldete `node scripts/beleg.mjs HEAD` grün auf 2daec8f0 und danach nur Übertrags-Pfade.
- **Idee 1:** im BACKLOG als eigener Punkt unter W („`--zahlen` für das Werkzeug“).
- **Idee 2:** im BACKLOG beim Firefox-Punkt („nennt jeder rote Browser-Job Bau-Kennung“; mit W).
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/schluss-pruefer.md` („Roter Engine-Lauf auf einem Zwischenstand“, „Setz dabei keine eigene Vorbedingung“).
