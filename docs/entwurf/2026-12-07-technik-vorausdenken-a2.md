# Vorausdenken nach Werkzeug-PR A2 (technik-pruefer, 07.12.2026)

Auftrag: „Vorausdenken“ und „Vorausplanen“ (Punkte 9 und 10 seiner Anleitung) zu PR #139, Kopf `7d3ebb1`, gestartet während der CI des PR. Bericht wörtlich, nur die absoluten Pfade gekürzt und zwei Modellnamen durch „Bau-Modell“ ersetzt; was daraus wurde, steht am Ende.

**Ergebnis:** A2 ist technisch sauber. Die Zusagen aus meinem letzten Bericht sind alle angekommen. Teuer war in A2 nicht der Bau (rund 1½ h), sondern die Schleife aus Schlussprüfung und Nachprüfungen (rund 1 h, drei Läufe der Schlussprüfung, drei Prüfketten). Das lässt sich vor PR E billig abfangen.

## Zahlen nachgeprüft
- **Messwerte (CHANGELOG.md:17) stimmen:**
  - `schluss-pruefer` 15: V1–V3, K-a–K-e, N1–N4, Z1–Z3; K-f zählt mit Grund nicht.
  - `code-pruefer` 6: W1, W2, K1–K4.
  - Beim Bau 4; „26 alte Stellen“ sind 19 + 5 + 2.
- **Die 15 nach Art (Punkt 11):**
  - 11 Haken/Code: V1, V2, K-a–K-e, N1, N3, N4, Z3.
  - 1 Test: Z1.
  - 3 Text/Messwerte: V3, N2, Z2.
  - Davon alter Stand auf `test-live`: 2 (K-d, Z3).
  - **Erst durch Korrekturen entstanden: N1, N3, Z1 (und Z2).** 4 von 7 Funden der Nachprüfungen kamen also aus den Korrekturen selbst.
- **Gegen den `code-pruefer` zählen V1, V2 und K-d** (`git merge-base --is-ancestor 9e16f5db 8d129294` ist wahr, ohne Haken-Commit dazwischen). Die relativen Pfade standen schon in seinem Prüfstand: `beleg-waechter.mjs:191` und `push-waechter.mjs:232` auf `9e16f5db`. N1, N3 und Z1 zählen nicht gegen ihn.
- **Fehlalarm des Text-Wächters belegt:** In `.claude/hooks/text-waechter.mjs:78` gilt jedes zweite Vorkommen des Pfads als Schreiben.

## Vorschläge (drei)

**1. Haken-Probenmatrix „alt gegen neu“ als erster Schritt von PR E** (Frage 1)
- **Anlass:**
  - 7 der 11 Haken-Funde liegen auf einer einzigen Achse, dem Git-Umfeld: Unterordner, `-C`, `--git-dir`, `GIT_*`, `:(top)`. Das sind V1, V2, K-d, N1, N3, N4 und Z3.
  - Die Liste dieser Fälle steht nur in der Anleitung des `schluss-pruefer`, und dort als ein Absatz von rund 6 000 Zeichen (`.claude/agents/schluss-pruefer.md:34`).
  - In `.claude/agents/code-pruefer.md` fehlt sie: `grep -c` auf „Umlaut“, „Symlink“, „GIT_“ und „alt gegen neu“ ergibt jeweils 0. Gelernt wird also beim letzten Prüfer, nicht beim ersten.
- **Was sich ändert:**
  - (a) Ein Test erzeugt Fälle von selbst, als Erweiterung der BACKLOG-Idee 2 (`BACKLOG.md:571`, „Umschreibungen von selbst“). Gekreuzt werden: jeder Haken, der Git aufruft, mal Umfeld (Wurzel, Unterordner, Nebenordner, Symlink, `-C rel`, `--git-dir rel`, Vorsatz `GIT_DIR=`, `GIT_LITERAL_PATHSPECS=1`), mal „fremder Autor muss anhalten“ und „sauberer Commit geht durch“.
  - (b) Ein Skript `scripts/haken-vergleich.mjs` im Stil der Gegenproben, nicht in `pnpm test`. Es lässt alle Fälle gegen die Haken von `origin/test-live` und von HEAD laufen und meldet jeden Übergang von Exit 2 nach Exit 0 als Abschwächung. Das hätte N1 vor der Nachprüfung gezeigt.
  - (c) Die Fallliste aus Punkt 10 kommt in eine eigene Datei, die beide Prüfer lesen.
- **Kosten:** rund 2 h in E, Testdauer unter 10 s, wenn die Fälle wie in Idee 2 im selben Prozess laufen. Gespart wird vermutlich eine bis zwei Runden der Schlussprüfung je Haken-PR. Eine Runde mit dem stärksten Modell kostet laut Listenpreis doppelt so viel wie eine mit dem Bau-Modell.
- **Abraten:**
  - Vom vollständigen Shell-Leser.
  - Von einer weiteren Prüfrunde.
  - Von `xhigh` für den `code-pruefer`: Die Messung an A1 zeigte, dass die Anleitung half, nicht die Stufe.
  - Nebenbefund: Zwei Regeln widersprechen sich. Die Modell-Prüfung sagt „Neu gemessen wird, wenn er wieder etwas übersieht, das schon in seinem Prüfstand steckte“ (`docs/entwurf/2026-12-07-modell-pruefung-helfer.md:91`). `CLAUDE.md` und der Einsatzplan (`docs/helfer-einsatzplan.md:8`) sagen dagegen „zweimal Gleichartiges“. Die zwei Lücken des `code-pruefer` (A1 B2: Workflow-Test prüfte nur Namen; A2: Git-Umfeld) sind nicht gleichartig. Empfehlung: dem Wortlaut von `CLAUDE.md` folgen, also jetzt kein Nachlauf, erst die Anleitung schärfen.

**2. Gegenproben-Dateien in den Übertrag aufnehmen** (klein, sofort in E)
- **Anlass:**
  - `uebertragbar` (`scripts/beleg.mjs:41-43`) kennt `tests/gegenproben/` und `tests/fixtures/gegenproben-kennungen.json` nicht.
  - Der Diff `8d129294..f21803ad` berührt sonst nur übertragbare Pfade (`.claude/`, `tests/haken.test.mjs`, Unterlagen). Trotzdem liefen Prüfketten auf `8d129294`, `0044a433` und `f21803ad` (`zeiten-verlauf.jsonl`), je rund 12 Minuten (f21803ad: Commit 11:37 UTC, WebKit fertig 11:49 UTC).
  - Der Lauf auf `0044a433` trägt dazu `commitAmEnde …+geändert` und taugt nicht als Beleg.
  - Keine Browser-Suite liest diese Dateien: `tests/browser` liest nur sechs andere Fixtures.
- **Was sich ändert:** genau diese Pfade (dazu `tests/fixtures/unterlagen-altberichte.json`) in `uebertragbar`, ein Testfall, und die Liste in der Fehlerliste (Eintrag „Beleg-Lauf auf einem älteren Commit“, Zeile 78) nachführen.
- **Kosten:** rund 15 Minuten. In E bringt fast jede Haken-Korrektur eine Gegenprobe mit, das spart dann etwa 12 Minuten je Runde.
- **Sicherheit:** Typen, Lint und Unit-Tests auf dem Kopf prüfen weiter der Pflicht-Check und jetzt auch der Push-Wächter.
- **Abraten:** von ganz `tests/fixtures/` (Browser-Suiten lesen zum Beispiel `welt-spiel-antworten.json`) und von `scripts/`.

**3. Fehlerliste vor B1 kürzen, nicht erst in D**
- **Anlass:**
  - `docs/fehler-nicht-wiederholen.md` hat jetzt 60 101 Bytes. Am 03.12. waren es 52 520, auf `test-live` sind es 56 461; A2 bringt 3,6 kB dazu.
  - Das Lese-Werkzeug brach diesmal schon bei Zeile 78 von 112 ab („30156 tokens, cap 25000“), am 03.12. erst bei 85. Dahinter steht der ganze Rest von „Tests und Abläufe“.
  - In A2 lasen fünf Helferläufe die Liste, je rund 30 000 Token.
  - Bis D kommen noch E, B1, B2 und C. In diesem Tempo wären es dann etwa 75 kB.
- **Was sich ändert:** Der Teil „Fehlerliste kürzen und deckeln“ (Bauplan, D-Zeile) zieht ans Ende von E oder in einen kleinen PR vor B1. Er braucht den Blick des Nutzers nicht, den braucht nur die kürzere `CLAUDE.md`. Je Eintrag eine Zeile, der Verlauf ins Archiv, Abschnitte nach Fach, ein Deckel von etwa 40 kB als Unit-Test.
- **Kosten:** 1 bis 2 h, mit `schluss-pruefer`, weil ein Test dazukommt. Danach spart jeder Helferlauf rund 10 000 Token.
- **Abraten:** ein Gegenmittel oder einen Test zu streichen, oder die Liste auf viele Dateien zu verteilen, die erst gefunden werden müssen.

## Frage 2: Ist die Entscheidungstabelle vom 03.12. angekommen?
Ja, alle Zeilen:
- **1:** `CLAUDE.md:43` (Job wiederholen).
- **2a:** Die neuen Zeilen liest der Beleg-Wächter lokal mit `git diff`.
- **2b:** Frist 150 s mit Exit 2; dass Claude Code nach Ablauf der Frist still durchlässt, ist geprobt und steht auch im Kommentar in `beleg-waechter.mjs:49`.
- **2c:** gemessen, 514 bis 554 ms.
- **3:** `scripts/gegenprobe.mjs` mit 134 Kennungen.
- **4:** gebaut und live belegt. Die Jobs von Lauf 47814521066 melden „Paketcache 20261129.29.1: über das Netz“. Damit kommt `ImageVersion` an; die Frage des `schluss-pruefer` zu `sudo -E` ist geklärt. Dieser Lauf zeigte nebenbei wieder das Rennen aus A1: Der Cache wurde im selben Push erst angelegt.
- **5:** Teil 3 des Unterlagen-Tests ist gebaut, meine zwei Sätze stehen in meiner Anleitung.
- **6:** nur als Zeile in D, die Lage wird schlechter (Vorschlag 3).
- **7:** in der B1-Zeile.
- **Idee 1:** `BACKLOG.md:460`. **Idee 2:** `/pruefen`, Schritt 5.

## Frage 3: Vorausplanen
**PR E**
- **Umfang:** E ist groß, über 20 Punkte an fünf Haken (Bauplan-Zeile E, `BACKLOG.md:554-571`). A2 brauchte für fünf Teile drei Runden.
- **Reihenfolge:**
  1. Reine Prüffunktionen und die Matrix (Vorschlag 1).
  2. Eine gemeinsame Git-Hilfe für Wurzel, Repository und `GIT_*`: deckt Idee 1, Idee 3, N3, N4 und Z3 ab.
  3. Die Lücken im Leser (`cd`, `$(which git)`, Heredoc, Formen von `run.mjs`, D4) als erzeugte Fälle.
  4. Zuletzt die kleinen Punkte (K-a, K-b, K-c, K-e, die Meldung beim Fehlalarm, `session-start`).
- **Umbau absichern:** Der Umbau auf Prüffunktionen ändert alle Bash-Wächter. Der Abgleich „alt gegen neu“ ist genau der Schutz dafür.
- **Vor K-b proben:** Schickt Claude Code einem Haken beim Abbruch SIGTERM? Das lässt sich mit `claude -p` und einem Probe-Haken klären, wie schon die Probe zur Frist. Sonst bleibt der Satz eine Annahme.
- **Laufzeit messen:** `haken.test.mjs` vorher und nachher messen. Seit A2 läuft `pnpm test` bei jedem Push mit (gemessen rund 30 s, Frist 150 s).
- **Messwerte nachtragen:** A2 begann nach dem Merge von #138 um 08:59 UTC, der erste Commit kam um 09:12, der PR öffnete um 11:53 UTC.

**B1**
- **`auditUiView` in den CI-Satz:**
  - Die Hilfe tippt in ein Auswahlfeld und drückt `ArrowDown`. Das ist ein Tastaturweg, der `tasteAuf` braucht.
  - Bisher lief sie nur in Chromium. In der Engine-Schnellprüfung stoppt ein seltener Wackelfehler jeden Merge, weil der Beleg-Wächter bei rotem Lauf anhält. Ein Beispiel ist „Suche: Getipptes war einmal weg“ (`BACKLOG.md:416`, zweimal in einer Woche).
  - Darum `tasteAuf` zuerst bauen, dann vor dem Umzug je Engine etwa 10 Läufe, dazu `QA_FRAME_DELAY_MS=150`. Ein einzelner Lauf, wie im BACKLOG steht, schätzt keine Häufigkeit.
- **Zeitgrenzen:** Luft genug. Pflicht-Check rund 10 von 30 Minuten, Engines rund 8 bis 9 von 35 (vier Läufe nachgemessen).
- **`passSchliessen`:** betrifft 13 Dateien in `tests/browser`, darunter Suiten der Vollprüfung. Jede geänderte Suite des Satzes `full` muss vor dem Commit einmal laufen, die Namen vorher mit `--liste` prüfen. Danach den Handstart der Vollprüfung wie geplant.
- **Pakete-PR:** Der erste Lauf verfehlt den Cache sicher. Heute trat das Nachpushen der PR-Nummer den abgebrochenen ersten Lauf los, und dieser legte den Cache für den zweiten an.

## Geprüft und in Ordnung
- Fehlerliste ganz gelesen, in zwei Teilen.
- Beide A2-Berichte, Bauplan, STATUS, CHANGELOG, BACKLOG-Abschnitte zu E und B1, mein Bericht vom 03.12., die Modell-Prüfung.
- Commit-Zeiten, Laufprotokoll, Jobs und Hinweise der Läufe 47814521066/62, 47814993409/01 sowie vier älterer Quality-Läufe.

## Nicht geprüft
- **CI auf `7d3ebb1`:** lief noch, Hinweise darum leer. Ob die Jobs jetzt aus dem Cache kommen, ist offen.
- **Rechenweg:** Den Vergleich und die Matrix aus Vorschlag 1 habe ich nicht geprobt, das ist eine Schätzung.
- **Signal beim Abbruch:** ob Claude Code SIGTERM schickt, nicht geprobt.
- **Pakete:** `pnpm outdated` und `pnpm audit`, nicht im Auftrag.
- **Caches:** Belegung nicht geprüft (Proxy 403).

## Ideen
1. **Code-Prüfung am Unterbau mitten in E:** Der `code-pruefer` prüft Matrix, Prüffunktionen und Git-Hilfe, bevor die Lücken darauf gebaut werden. Ein Lauf mit dem Bau-Modell ist billiger als eine weitere Runde der Schlussprüfung.
2. **Messwert „Folgefunde“ in D:** zählen, was erst durch eine Korrektur entstand (in A2: N1, N3, Z1, Z2). Das zeigt, ob Korrekturen vor der Nachprüfung eine eigene Gegenprobe brauchen.

## Für meine Anleitung
1. Punkte 8 und 10: Bei jedem PR nachsehen, ob er neue Pfade einführt, die `uebertragbar` in `scripts/beleg.mjs` nicht kennt, und an den Commits in `zeiten-verlauf.jsonl` zählen, ob deswegen Prüfketten doppelt liefen. Diesen Fund hatte ich nur zufällig.
2. Punkt 11: Funde nach Art zusätzlich trennen in „im PR entstanden“, „durch eine Korrektur entstanden“ und „alter Stand auf `test-live`“. Geprüft wird mit `git show origin/test-live:<datei>` oder dem Haken von `test-live`.

## Was daraus wurde

Entschieden am 07.12.2026: Vorschlag 3 und die Frage zum `spieltester` vom Nutzer (beide „ja“, im Chat), der Rest von Claude (stehendes „ok“).

| Vorschlag | Entscheidung |
|---|---|
| 1. Haken-Probenmatrix „alt gegen neu“ | **übernommen** als erster großer Schritt von PR E in `BACKLOG.md`: „Haken-Probenmatrix“ (Matrix im Test, `scripts/haken-vergleich.mjs` gegen die Haken von `origin/test-live`, Fallliste in einer eigenen Datei für `code-pruefer` und `schluss-pruefer`). Davon abgeraten (voller Shell-Leser, weitere Prüfrunde, `xhigh` für den `code-pruefer`): gefolgt. |
| Nebenbefund: Regel für einen Nachlauf des `code-pruefer` | **gefolgt:** Es gilt der Wortlaut von `CLAUDE.md` („zweimal Gleichartiges“). Kein Nachlauf jetzt; seine Anleitung bekommt in E die Fallliste aus Vorschlag 1. |
| 2. Gegenproben-Dateien in den Übertrag | **BACKLOG**, als erster kleiner Schritt von PR E (Änderung an `scripts/beleg.mjs` mit Testfall, darum nicht mehr in A2). |
| 3. Fehlerliste vor B1 kürzen | **übernommen** auf Entscheidung des Nutzers in den Bauplan (`docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md`), Zeile E: „Fehlerliste kürzen und deckeln“ ans Ende von E; die Zeile D verweist darauf. |
| Vorausplanen E (Reihenfolge, SIGTERM-Probe vor K-b, Laufzeit messen) | **BACKLOG**, beim Eintrag „Aus der Schlussprüfung von Werkzeug-PR A2“. |
| Vorausplanen B1 (`auditUiView` erst nach `tasteAuf`, Wiederholungsläufe) | **übernommen** in den Bauplan (`docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md`), Zeile B1: „je Engine etwa 10 Läufen“. |
| Messwerte nachtragen (Beginn von A2) | **übernommen** in `STATUS.md`: „Beginn 08:59 UTC“; PR E trägt die Dauer im CHANGELOG nach. |
| Idee 1: Code-Prüfung am Unterbau mitten in E | **BACKLOG**, in der Reihenfolge für PR E. |
| Idee 2: Messwert „Folgefunde“ | **übernommen** in den Bauplan (`docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md`), Zeile D: „Folgefunde“. |
| Für meine Anleitung 1 | **übernommen** in `.claude/agents/technik-pruefer.md`: „Prüfketten doppelt liefen“. |
| Für meine Anleitung 2 | **übernommen** in `.claude/agents/technik-pruefer.md`: „durch eine Korrektur entstanden“. |
