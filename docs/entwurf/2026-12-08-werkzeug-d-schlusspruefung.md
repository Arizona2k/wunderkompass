# Schlussprüfung Werkzeug-PR D (PR #145)

Stand 08.12.2026. Helfer `schluss-pruefer` (fable, high; laut Protokoll so angekommen), geprüfter Kopf `399a6a85`, am Ende `4a8c5c24` mit ungesicherten Änderungen aus der [Technik-Prüfung alt gegen neu](2026-12-08-werkzeug-d-technik-alt-neu.md). Der Bericht steht wörtlich darunter, die Entscheidungen am Ende.

## Bericht

# Schlussprüfung Werkzeug-PR D „Weniger Papier, gleiche Strenge“ (PR #145)

**Stufe:** high. **Geprüfter Kopf:** 399a6a85a45362cbd557f93f2134b64292c33858, Basis `origin/test-live` (edb9a658).
**Kopf am Anfang:** 399a6a85. **Kopf am Ende** (08.12.2026, 16:34 Uhr deutscher Zeit): 4a8c5c243ddb392f04c836548b9467ac17021922, dazu ungesicherte Änderungen in 12 Dateien und der neue Bericht `/home/user/wunderkompass/docs/entwurf/2026-12-08-werkzeug-d-technik-alt-neu.md`.

## 1. Ergebnis

Bereit mit kleinen Punkten: nichts blockiert, drei Punkte gehören vor den Merge, davon einer inhaltlich (V1).

## 2. Befunde

### Blockierend
Keine.

### Vor dem Merge beheben

**V1. Ein offener Punkt mit bekannten Haken-Fehlalarmen und notierten Tricks steht nur noch im Verlauf.**
- **Was:** Der alte Punkt „Rest aus der Code-Prüfung zum Schluss von Werkzeug-PR E“ (Basis `BACKLOG.md:610`) ist in `/home/user/wunderkompass/docs/entwurf/2026-12-08-werkzeug-d-ideen-auswahl.md:195` als „Ü überholt“ eingeordnet. Grund dort: „neue Haken-Fälle nur nach echtem Vorfall“.
- **Warum das nicht passt:** Der Punkt enthält drei bekannte Fehlalarme und zwei bewusst notierte Tricks.
  - Fehlalarme: (2) Sicherungs-Haken nach `git worktree add --detach`, (6) Wächter für lange Prüfungen bei Text in Anführungszeichen, (7) `bash -c $'…'` mit `git`.
  - Tricks: (8) `git send-pack` und `url.<x>.insteadOf`.
  - Dazu (9) und (10) zum Schaltertest in der CI.
- **Regel dagegen:** `CLAUDE.md:133`, `docs/haken-proben.md:61` und `.claude/agents/schluss-pruefer.md:56` schicken Tricks „mit Grund ins BACKLOG“. Bei einem Fehlalarm wird der Haken verbessert.
- **Beleg:** Im `BACKLOG.md` am Kopf haben `send-pack`, `insteadOf`, `worktree add --detach`, `::notice::` und „Schalter-Abkürzungen“ je 0 Treffer.
- **Warum kein Test es merkt:** Die Tests bleiben nur über `ARCHIVE` und den Verlauf grün.
  - `docs/entwurf/2026-12-07-werkzeug-e-codepruefung-a.md`: Stichwort „Schalter-Abkürzungen beim Push“ steht nur noch im Verlauf.
  - `docs/entwurf/2026-12-07-werkzeug-e-codepruefung-b.md`: ebenso „Pfadschreibweisen“.
  - `docs/entwurf/2026-12-07-werkzeug-e-technik-spaeter-fund.md` ist nur noch im Verlauf verlinkt.
- **Vorschlag:** eine verdichtete Zeile unter „Technik und Prüfung“ („Haken: bekannte Fehlalarme und notierte Tricks“, mit den vier Berichtslinks) und Zeile 100 der Auswahl-Tabelle von Ü auf G.

**V2. Der rote Pflicht-Check auf dem Zwischenstand fehlt im PR-Text und in den Messwerten.**
- **Was:** Auf ff92e1df ist „Required quality checks“ rot (Job 147553525081). Rot ist genau ein Test: „BACKLOG: Ideen-Sammlung mit höchstens 30 Ideen …“ (149 Ideen). Das passt zur Betreffzeile „(Zwischenstand, Tests rot)“.
- **Regel:** `/home/user/wunderkompass/.claude/skills/pruefen/SKILL.md:16` sagt: „Ein roter Lauf auf einem Zwischenstand ist ein später Fund … in den Messwerten zählen“.
- **Lücke:** Der PR-Text (Abschnitt „Prüfungen“) und `CHANGELOG.md:14` nennen ihn nicht.
- **Zusammenspiel:** Mit dem Entwurfs-PR ab dem ersten Commit trifft diese Regel jeden angekündigten roten Zwischenstand.
- **Vorschlag:** im PR-Text und unter „späte Funde“ mit Ursache nennen. Zu entscheiden: ob ein angekündigter roter Zwischenstand (derselbe Test rot wie angekündigt) genannt, aber nicht gezählt wird; dann als Satz in `/pruefen`, Schritt 2.
- **CI-Stand dazu:**
  - 399a6a85 und fbc2297b: alle drei Läufe durch den Folge-Push abgebrochen, also kein fertiger Lauf für den geprüften Kopf.
  - 4a8c5c24: Engine-Schnellprüfung Firefox und WebKit grün; der Pflicht-Check lief bei meiner letzten Abfrage noch.

**V3. Zahlen und Sätze am endgültigen Kopf neu zählen** (`/tmp/claude-0/s/609873593204/scratchpad/pr-text.md`, der Hauptteil steht so auf GitHub).
- **Fehlerliste:** Zeile 9 sagt „33 994 Bytes“. Das ist der Stand nach Schritt 1 (8bb492c1). Am Kopf 399a6a85 sind es 33 982, in der Arbeitskopie jetzt 34 272. Das liegt über dem alten Ziel „höchstens 34 000“ aus dem gestrichenen Punkt; `CHANGELOG.md` sagt „34,0 kB“, `BACKLOG.md:484` „auf 34 kB“.
- **Haken:** Zeile 17 sagt „Meldungstexte in drei Haken“. In `.claude/hooks/session-start.sh` ändert sich nur ein Kommentar.
- **Prüfkette:** Zeile 24 sagt „läuft“. Sie ist fertig; `node scripts/beleg.mjs HEAD` meldet „Prüfkette grün auf 399a6a8 (lokal), danach bis 4a8c5c2 nur Übertrags-Pfade (4 Dateien)“.
- **Beleg nach dem nächsten Commit:** Die ungesicherte Änderung an `/home/user/wunderkompass/.github/pull_request_template.md` ist kein Übertrags-Pfad (`scripts/beleg.mjs:45-48`). Der lokale Beleg trägt dann nicht mehr; es braucht den Pflicht-Check auf GitHub oder eine neue Prüfkette.
- **STATUS:** `/home/user/wunderkompass/STATUS.md:54` sagt „Messwerte offen: PR #144 (Dauer)“. Die Dauer steht inzwischen in `CHANGELOG.md:13`. Offen ist jetzt PR #145 („folgt“ in `CHANGELOG.md:14`), und STATUS sagt nicht, wer es nachträgt.

**Schon im Arbeitsstand behoben (deckt sich mit dem Technik-Bericht, von mir nur gelesen, nicht nachgeprüft):**
- `/sichern`, Schritt 4, gegen `CLAUDE.md:80` (Ideen des Nutzers).
- `.claude/agents/technik-pruefer.md:9` (alter Wortlaut der Markierung).
- Entwurfs-PR in `/pr`, Schritt 1: laut Arbeitsstand an PR #145 ausprobiert. Der Proxy nennt die Routen `POST …/ccr/ready_for_review` und `…/ccr/convert_to_draft` selbst (ein GET auf den Pfad listet sie). Der PR stand zuletzt auf `draft: true` und muss vor dem Merge bereit gestellt werden.

### Später

- **S1. Vier Verweise „BACKLOG, „…““ zeigen auf Einträge, die nur noch im Verlauf stehen.**
  - `/home/user/wunderkompass/STATUS.md:61` und `/home/user/wunderkompass/scripts/ci-systempakete.sh:18` („Paketspiegel: hängende Einzelpakete“).
  - `/home/user/wunderkompass/tests/browser-tasten.test.mjs:1` („Tastendruck nur auf ein ruhiges Ziel“).
  - `/home/user/wunderkompass/tests/haken.test.mjs:208` („Prozess-Wächter, selten“).
  - `ci-systempakete.sh` nicht in diesem PR anfassen: nicht übertragbar und Eingabe des Cache-Schlüssels. Die drei anderen sind übertragbar.
- **S2. Ein Teilsatz des gestrichenen Punkts „Weniger Papier“ fehlt.** Der alte Punkt verlangte „10 von 10“ in `/pruefen`, `/nach-merge` und als Zeile im PR-Text. `/pruefen:35` und die PR-Vorlage (Zeile 13) haben es, `/nach-merge` nicht, und der PR-Text von #145 hat die Zeile nicht. Die Erledigt-Zeile `BACKLOG.md:484` sagt dazu nichts.
- **S3. Der Deckel hat wenig Spiel und einen Ausweichort** (`tests/unterlagen.test.mjs:211-235`).
  - Heute stehen 5 Zeilen ohne „- “ (Kopf und vier Gruppen), erlaubt sind 6. Genau eine Idee als fetter Absatz ginge durch.
  - „Technik und Prüfung“ (`BACKLOG.md:386-518`) ist ohne Deckel und nahm die 24 geplanten Punkte auf. Der BACKLOG hat weiter 235 kB.
  - `changelogFunde` zählt je `## `-Überschrift: ein in zwei Überschriften geteilter Eintrag ginge durch (Trick).
- **S4. Beschriftung der Messwerte.** `CHANGELOG.md:14` sagt „Funde vor dem Merge“ (im CHANGELOG 5-mal so, 23-mal „Funde vor dem PR“); `CLAUDE.md`, Arbeitsablauf 7, sagt „Funde vor dem PR“. Mit dem frühen Entwurfs-PR passt „vor dem PR“ nicht mehr; ein Wortlaut für beide.
- **S5. „Verlauf zählt als verlinkt“ gemessen** (Code-Prüfung S3, Entscheidung „bleibt so“). 10 von 45 Berichten mit „BACKLOG“ in der Entscheidungstabelle sind nur noch über den Verlauf verlinkt. 7 Stichwörter sind nur über `ARCHIVE` grün, alle über `BACKLOG.md` → Verlauf, keines über die Fehlerliste. V1 ist der Fall, den das verdeckt; die übrigen sind erledigt, doppelt oder bewusst abgewählt.

## 3. Fragen

1. **Bekannte Testlücken im Verlauf:** Sollen Testlücken aus Befunden (keine Ideen) im BACKLOG bleiben? Beispiele mit Klasse „K, nicht in 30“: der Browserfall „Zurück mit altem Lebensraum-Filter“ (Code-Prüfung Tier-PR, W3; schützt alte Filterstände in `history.state`) und die Paketcache-Punkte 14 bis 16. Klären: die Zeilen „Ü“ und „K nicht in 30“ der Auswahl-Tabelle durchsehen, die aus einer Entscheidung zu einem Befund stammen.
2. **Messwerte aus dem Bauplan** („Prüfrunden“, „Helferaufträge nach Modell“, Zeile 78 der Auswahl „Ü“): laut Technik-Bericht „bleibt so“ (Bauplan, Zeile D schlank). `docs/entwurf/2026-12-07-modell-pruefung-helfer.md:80` sagt weiter „kommt mit PR D“. Reicht der Vermerk in der Liste alt → neu?

## 4. Geprüft und in Ordnung

- **Fehlerliste** ganz gelesen (118 Zeilen) und alt gegen neu abgeglichen: 84 → 75 Einträge, kein Gegenmittel und kein Test fehlt; die alten Zeilen stehen im Archiv.
- **Kopf von `tests/browser/harness.mjs`** (Regeln 1 bis 10): alle genannten Hilfen gibt es als Export.
- **Alte Ideen-Sammlung** Zeile für Zeile gegen den Verlauf: wörtlich da, nur die Link-Pfade sind umgerechnet (auch die eine Zeile, die zuerst abwich). 149 Striche, 29 Ideen und 108 kB stimmen.
- **Geplantes und Nutzerwünsche:** 63 alte Zeilen stehen wörtlich vorn im BACKLOG; alle 18 alten Zeilen mit „Nutzer“ sind dort oder begründet erledigt.
- **Gegenproben:** `node scripts/gegenprobe.mjs unterlagen` ganz, 57 von 57 erkannt, dreimal unverändert grün (Protokoll `/tmp/claude-0/s/609873593204/scratchpad/schluss-d/gp-alle.log`).
- **Haken-Vergleich:** 2153 Fälle, keine Abschwächung. Am geprüften Kopf ändern sich in den Haken nur Meldungstexte und ein Kommentar.
- **Befehle aus `/pr`:** zwölf Befehle gehen durch die fünf Bash-Haken. Die Gegenfälle `gh pr merge` und Titel auf der Befehlszeile halten an.
- **Prüfkette:** 723 von 723 Unit-Tests, 26 Suiten Chromium und 2 WebKit grün, keine rote Zeile in `zeiten-verlauf.jsonl`. `gebaut` 15:18:16 UTC liegt vor den zwei Unterlagen-Commits; `commitAmEnde` zeigt nur diese.
- **Check-Läufe:** 8bb492c1 und a94e1d0b ganz grün.
- **Code-Dateien:** nur Kommentare geändert. Entfernte Zeilen in `tests/unterlagen.test.mjs` und den Gegenproben durchgesehen: keine gelöschte Zusicherung.
- **Sonst:** kein Modellname im PR-Text, kein neuer Platzhalter `#NNN`, kein anderer offener PR.

## 5. Nicht geprüft

- **Regel für Regel alt gegen neu:** macht der `technik-pruefer`.
- **Ungesicherte Änderungen des Auftraggebers** (12 Dateien, dazu der Technik-Bericht mit „Was daraus wurde“): nur gelesen. Gegenproben und Haken-Vergleich liefen auf der Arbeitskopie, während sie sich änderte (15:29 bis 15:33 UTC); welcher Stand genau, ist nicht gesichert.
- **Commits fbc2297b und 4a8c5c24:** nur überflogen (Unterlagen).
- **`ready_for_review`:** die Wirkung habe ich nicht selbst ausgelöst.
- **`pnpm test`** auf dem endgültigen Kopf und der laufende Pflicht-Check auf 4a8c5c24.

## Ideen

1. **Archiv-Treffer sichtbar machen:** Der Test „Berichte: jeder Vorschlag …“ gibt per `t.diagnostic` aus, welche Stichwörter nur noch im Archiv stehen und welche Berichte nur über den Verlauf verlinkt sind (heute 7 und 10). Bei einem Umzug sieht man so sofort, welche „übernommen“-Zeilen ihr Ziel im BACKLOG verloren haben. Anlass V1, etwa sechs Zeilen.
2. **Verweise `BACKLOG, „Titel“` als Test:** In `tests/`, `scripts/`, `STATUS.md` und `.claude/` muss der Titel in `BACKLOG.md` stehen, sonst heißt es „Verlauf“. Anlass S1: vier veraltete Verweise, obwohl die Auswahl drei andere von Hand fand. Passt zum neuen BACKLOG-Punkt „Verweise als Test“.

## Für meine Anleitung

1. Bei Aufräum-PRs am BACKLOG auch die ins Archiv verschobenen Punkte der Klassen „überholt“ und „doppelt“ Satz für Satz lesen, ihre Kennwörter (Befehle in Backticks) im neuen BACKLOG suchen und messen, welche „übernommen“-Stichwörter nur über ein Archiv grün sind.
2. Unbekannte Proxy-Pfade lesend klären: Ein GET auf `…/pulls/<n>/ccr/<irgendwas>` antwortet mit 404 und der Liste aller Routen des Proxys; so lässt sich ein Endpunkt belegen, ohne etwas zu schreiben.

## Was daraus wurde

Stand 08.12.2026, Werkzeug-PR D (PR #145).

| Befund oder Vorschlag | Entscheidung |
|---|---|
| V1 (Haken-Punkt nur im Verlauf) | Behoben: neuer Punkt „Haken: bekannte Lücken, Fehlalarme und notierte Tricks“ unter „Technik und Prüfung“ in `BACKLOG.md`, mit allen zehn Teilen und den vier Berichtslinks. Die Auswahl-Tabelle bleibt wörtlich; die Korrektur steht in ihrem Abschnitt „Was daraus wurde“. |
| V2 (roter Zwischenstand) | Behoben: `ff92e1df` steht mit Ursache im PR-Text und unter „späte Funde“ im CHANGELOG. Entschieden: Ein angekündigter roter Zwischenstand wird genannt, aber nicht gezählt, sonst bestrafte die Zählung das Sichern; der Satz steht in `/pruefen`, Schritt 2. |
| V3 (Zahlen am Kopf) | Behoben: Fehlerliste 34 272 Bytes (PR-Text, CHANGELOG „34,3 kB“), Meldungstexte in zwei Haken und ein Kommentar in `session-start.sh`, Prüfkette und Pflicht-Check richtig benannt; `STATUS.md` nennt die offenen Messwerte von PR #145. Das alte Ziel „höchstens 34 000 Bytes“ gilt nicht mehr; es zählt der Deckel von 40 000 Bytes im Test. |
| S1 (vier Verweise) | Drei behoben (`STATUS.md`, `tests/browser-tasten.test.mjs`, `tests/haken.test.mjs` nennen den Verlauf); `scripts/ci-systempakete.sh` kommt in den Playwright-PR, weil die Datei in den Schlüssel des Paketcaches eingeht. |
| S2 („10 von 10“) | Behoben im PR-Text (Checkliste der Vorlage). In `/nach-merge` nicht: „10 von 10“ gilt vor dem Merge und steht in `/pr`, Schritt 7, in `/pruefen` und in der PR-Vorlage. |
| S3 (Deckel mit wenig Spiel) | BACKLOG, Punkt „Markdown-Lesen der Deckel-Tests vereinheitlichen“. |
| S4 (Beschriftung der Messwerte) | Behoben: `CLAUDE.md`, Arbeitsablauf 7, sagt jetzt „Funde vor dem Merge“, die Liste alt → neu nennt es. |
| S5 (Verlauf zählt als verlinkt) | Bleibt so (Code-Prüfung S3); sichtbar machen soll es Idee 1. |
| Frage 1 (Testlücken im Verlauf) | Durchgesehen: die drei Ü-Zeilen und die elf K-Zeilen außerhalb der 30. Zurück ins BACKLOG als Punkt „Bei Anlass: Lücken aus Befunden“: Browserfall „Zurück mit altem Lebensraum-Filter“, die drei Paketcache-Punkte und `brauchtNeueRunde`. Ruhe-Warten, Prüfsumme bei „unbekannt“, Themeninseln, Pass-Seite, Tierpfad und Begleitfigur sind Ideen und bleiben im Verlauf; Ü 78 und 103 bleiben überholt. |
| Frage 2 (Messwerte aus dem Bauplan) | Nachtrag in `docs/entwurf/2026-12-07-modell-pruefung-helfer.md`: entfiel mit der schlanken Fassung von D. |
| Ideen 1 und 2 | BACKLOG, Punkt „Verweise als Test“ erweitert: Diagnose der Archiv-Treffer und Verweise „BACKLOG, „Titel““. |
| Für meine Anleitung 1 und 2 | Übernommen in `.claude/agents/schluss-pruefer.md`: „ins Archiv verschobenen Punkte der Klassen“ und „Unbekannte GitHub-Pfade lesend klären“. |
