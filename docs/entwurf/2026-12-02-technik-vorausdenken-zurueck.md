# Technik-Prüfung „Vorausdenken“ zu „Zurück im Spiel und ruhige Kacheln“

> Bericht des `technik-pruefer` (opus / high), Lauf „Vorausdenken“ vom 02.12.2026, Stand `7a19019`, von Claude unverändert gesichert. Was daraus wurde, steht am Ende.

### 1. Ergebnis
Die Entscheidungen aus meinem letzten Bericht sind alle angekommen. In diesem PR endeten 23 der 59 Läufe im Protokoll rot. Von 96 Minuten Wartezeit auf rote Läufe fallen 86 auf drei rote Läufe der Vollprüfungs-Suiten. Zwei davon waren `journeys`, die als Einzige die Pass-Wege aus `audit-ui.mjs` prüft. Diese Wege in den CI-Satz zu holen, ist der größte Hebel.

### 2. Befunde

**Dringend:** keine.

**Bald**

- **B1. Der laufende große Lauf belegt den Kopf `7a19019` nicht von selbst.**
  - Laufender Lauf: PID 7721, gestartet 12:31 UTC auf `318d076+geändert` (Build `dist-f1`). Um 13:31 UTC lief er seit 60 Minuten, ohne `--jobs`.
  - Danach kamen zwei Commits: `5a93f94` (zwei App-Dateien) und `7a19019`. `7a19019` ändert `tests/browser/harness.mjs` (nur `passSchliessen` hinzugefügt) und `spiel-auswahl.mjs`.
  - Die Zeile im Protokoll wird also `commit` mit „+geändert“ und ein `commitAmEnde` tragen. Nach der Regel in `tests/browser/run.mjs:179-183` belegt sie damit keinen Commit.
  - Vorschlag: Im PR-Text den Übertrag ausdrücklich begründen, wie in Nachprüfung 2, P2 vereinbart:
    - `diff -rq dist dist-f1` nach `pnpm run check` auf dem Kopf ist leer;
    - die Harness-Änderung ist nur ein Zusatz;
    - `spiel-auswahl` gehört zum CI-Satz und läuft in der Prüfkette mit.
  - Das macht künftig `belege.mjs` von selbst (Werkbank, „Prüfwahl nach Diff“).

- **B2. Zahlen im Auftrag weichen vom Protokoll ab.**
  - `journeys` lief rot zweimal nur rund 16 Minuten (958 s und 923 s, Zeilen 47 und 48).
  - Grün dauert sie in der CI 1873 s, also 31 Minuten (Artefakt `zeiten-chromium-reisen`, Lauf 46653912166). Die „rund 44 Minuten“ sind der laufende Lauf, verlangsamt durch die Proben des Schlussprüfers daneben.
  - Rote Zeilen sind es 23 von 59, nicht 24. Das bitte so in PR-Text und CHANGELOG.

- **B3. Die Ideen-Sammlung hat 108 Spiegelstriche, der geplante Deckel liegt bei 30.**
  - Dieser PR brachte allein rund 15 neue Ideen und 980 Zeilen in `docs/`, in 8 Dateien.
  - Der Eintrag „Ideen-Sammlung mit Deckel“ im Werkzeug-PR (`BACKLOG.md:520`) ist bisher nur ein Vorsatz.
  - Nach seiner eigenen Regel „Neue Regel nur mit Prüfung“ fehlt dort ein Unit-Test, der die Einträge unter „## Ideen-Sammlung“ zählt.

**Klein**

- **K1.** `CLAUDE.md:58`: Die Zeile zu `pnpm run build` nennt „Größenbudget“, nicht die neue Hover-Prüfung (`package.json` ruft `scripts/hover-pruefung.mjs` auf).
- **K2.** Der Absatz „Seitenwechsel im Test“ in `CLAUDE.md` nennt `dialogSchliessen`, aber nicht `passSchliessen`. Die Fehlerliste nennt `passSchliessen` als stärkeres Gegenmittel. Beides kann mit der Kürzung im Werkzeug-PR erledigt werden.
- **K3. CI-Luft reicht für die gewachsene `spiel-auswahl`** (lokal von 20 s auf 45 bis 60 s je Engine).
  - Pflicht-Check: höchstens 10,9 von 30 Minuten.
  - Engine-Schnellprüfung: höchstens 14,1 von 35 Minuten; WebKit 46736611759, davon 5,7 Minuten Installation.
  - Schritt „CI-Satz“ in Firefox und WebKit: 6,9 bis 8,3 Minuten (letzte sechs PR-Läufe).

### Ankunft der Entscheidungen aus `2026-12-01-technik-vorausdenken-fleisch2.md` (Auftrag 1)

| Zeile | Angekommen? | Beleg |
|---|---|---|
| B1 „21 statt 17“ | ja | STATUS, PR #133 |
| B2 Sperrklinke | ja, stärker als zugesagt | Grenze 26 statt „höchstens 27“, dazu `SPIELT_PROFI` und `PAUSE_MIT_GRUND` in `tests/tier-futter-profi.test.mjs:17-35` |
| B3 BACKLOG und Fehlerliste | ja | Prüfwahl (`BACKLOG.md:522`), Wächter für Modell- und Suitennamen (`:523`), Unterlagen-Wächter samt Idee 1 (`:527`), Fallen-Vorrat (`:521`); Fehlerliste Zeile 93 |
| K1 STATUS #132 | ja | erledigt, kein Treffer mehr |
| K2 Zahl der Runden | ja | in der Fallen-Werkbank |
| K3, K4 | ja | `BACKLOG.md:529-530` |
| Vorschlag 4 `spieltester` | ja | `spieltester.md` Punkt 5; im Spieltest dieses PR auch benutzt |
| Vorschlag 5 | ja | dieser PR; Stufennamen in `BACKLOG.md:264` und `STATUS.md:49` |
| „Für seine Anleitung“ 1 und 2 | ja | in meiner Anleitung, Punkte 9 und 2 |

### Vorausdenken: drei Vorschläge (Auftrag 2)

**V1. `auditUiView` als eigene Suite im CI-Satz, in allen Engines** (in den Werkzeug-PR, Teil „Prüfwahl“)
- **Anlass:**
  - Zeile 47: `journeys` rot nach 958 s, weil `audit-ui.mjs` noch `#games` erwartete.
  - Zeile 48: wieder rot nach 923 s, wegen F1 (Fokus auf `<body>`).
  - Beides prüft nur `journeys`: Satz `full`, nur Chromium, der Aufruf steht spät in der Suite (`tests/browser/journeys.mjs:293`).
  - `auditUiView` nimmt schon `engine` als Parameter und braucht kein CDP.
- **Steht schon da, aber zu eng:** nur in der Ideen-Sammlung (`BACKLOG.md:472`), nicht im Werkzeug-PR, und nur für die Pass-Navigation („rund 40 s“).
- **Was fehlt:**
  - die ganze `auditUiView`: Hilfe-Rückkehr, Ersatz-Globus, Ländernamen, Pass-Navigation, Pass bleibt erhalten;
  - `journeys` ruft sie danach nicht mehr auf, damit nichts doppelt läuft;
  - vorher je ein Lauf in Firefox und WebKit (Tippen mit `hasTouch` bei 320 px) und die gemessene Dauer.
- **Kosten:** etwa 1 Stunde plus je ein Lauf je Engine. In der CI je Job etwa 1 bis 2 Minuten mehr; die Puffer oben bleiben über 50 %. `journeys` wird um ebenso viel kürzer.
- **Abgeraten:** `journeys` ganz in den CI-Satz; eine große neue Suite „alle Wege“.

**V2. „Wer prüft das?“ als Befehl** (Ergänzung zum vorhandenen Eintrag „Prüfwahl nach Diff“, `BACKLOG.md:522`)
- **Anlass:** Die Regel in `CLAUDE.md` Punkt 4 („alle betroffenen Tests suchen, nach Wortlaut und Auslöser“) und die neue Fehlerlisten-Zeile „Alte Adresse in einem Test der Vollprüfung übersehen“ haben als Gegenmittel nur ein `grep` als Vorsatz. Im Protokoll:
  - Zeilen 1 bis 10: Tests nach dem Adresswechsel angepasst, erst 5 Suiten rot, dann 2, 1, 1, 1;
  - Zeile 14: `playground` rot in einem 19-Minuten-Lauf;
  - Zeile 47: `journeys` rot über die Hilfsdatei `audit-ui.mjs`.
- **Was am Eintrag fehlt:** Er ordnet nur App-Pfade Suiten zu. Es fehlt:
  - (a) Hilfsdatei → Suite über die Importe in `tests/browser/`. Das „Nicht: Import-Graph“ dort meint die App; für Testdateien ist der Graph klein und genau.
  - (b) eine Textsuche, z. B. `run.mjs --liste --enthaelt "'#games'"`, die Suite, Satz und Engines nennt.
- **Unit-Test mit festem Fall:** `'#games'` findet `journeys` (über `audit-ui.mjs`), `kern-huelle` und `spiel-auswahl`.
- **Kosten:** etwa 1 Stunde.
- **Abgeraten:** gefundene `full`-Suiten von selbst starten.

**V3. Unit-Tests vor dem Push** (neu, nicht im Werkzeug-PR; dort unter Haken eintragen)
- **Anlass:** K1 der zweiten Code-Prüfung.
  - `pnpm test` war rot (`tests/linkwaechter.test.mjs:120`) von Push `6818c18` (09:46 UTC) bis `cc6b1b0` (10:36 UTC), das sind 7 Pushes.
  - Gefunden hat es erst ein Opus-Helfer; der Pflicht-Check wäre rot geworden.
  - Das ist der dritte Fall dieser Art nach „Kartentext geändert, Exporte vergessen“ und „Nur betroffene Unit-Tests“. Die Gegenmittel dort sind Vorsätze.
- **Was sich ändert:** Der Push-Wächter lässt `pnpm test` laufen, wenn ungepushte Commits etwas außerhalb von `docs/` und `*.md` ändern. Je Tree-SHA nur einmal, das Ergebnis wird in `.qa-output/` gemerkt.
- **Kosten:** 16 bis 20 s je Push mit Code. In diesem PR waren das etwa 8 von 21 Pushes, also rund 2,5 Minuten.
- **Vorher klären:** Frage 1 aus `BACKLOG.md:542`: Lässt ein Haken, der seine Frist überschreitet, den Push durch?
- **Abgeraten:** nur „betroffene“ Unit-Tests (Fehlerliste); Browser-Suiten im Haken.

### Zeit in Nachprüfungen und Wiederholungen (Auftrag 3, aus `.qa-output/browser/zeiten-verlauf.jsonl`)

- **Rahmen:** Branch ab 09:25 UTC (Reflog), Stand 13:31 UTC, noch kein PR. Geplant waren 3 bis 4 Stunden (STATUS).
- **Protokoll 09:46 bis 13:24 UTC:** 59 Zeilen, zusammen 153 Minuten Laufzeit, 127 Minuten Wandzeit mit mindestens einem Lauf. Dazu kommt der laufende große Lauf (bis 13:31 UTC schon 60 Minuten).
- **Rote Zeilen:** 23, zusammen 104 Minuten, 96 Minuten Wandzeit.

| Art | Zeilen | Minuten |
|---|---|---|
| Rote Läufe der Vollprüfungs-Suiten | 14 (`playground`, Testumbau, 10:11–10:30), 47 (`journeys`, alte Adresse, 11:12–12:00), 48 (`journeys`, F1, 12:01–12:19) | 19 + 48 + 19 = 86 |
| Gegenproben, geplant rot | 19, 21, 29, 30, 34–36, 40, 43, 49, 59 | 10 |
| Testumbau im CI-Satz | 1–10 | 8 |

- **Weitere Zahlen:**
  - Nachprüfen einzelner Schritte in Firefox und WebKit: 20 Einzelläufe, 19 Minuten, alle grün.
  - `spiel-auswahl` allein: 29 Läufe, 20 Minuten, davon 13 rot.
  - `pnpm run check` lief einmal (10:57–11:06), auf einem Stand mit ungesicherten Änderungen, also ohne Beleg.
- **Helfer:** 3 Runden des `schluss-pruefer` und 2 des `code-pruefer`. Ihre Dauer steht nicht im Protokoll; die Runden des Schlussprüfers liegen zwischen dem Push um 11:05 und etwa 13:15 UTC.
- **Der eine Hebel: V1.**
  - Beide `journeys`-Funde wären in der Prüfkette um 10:57 nach 1 bis 2 Minuten rot gewesen, vor der Schlussprüfung.
  - Damit entfiele Zeile 48 (19 Minuten), F1 wäre vor der Schlussprüfung behoben worden (Nachprüfung 1 müsste es nicht aufspüren), und Zeile 47 wäre gleich grün gewesen.
  - Der letzte große Lauf wäre wegen B1/B2 (`132ef0c`, App) trotzdem nötig gewesen. Er hätte aber gegen 11:45 statt 12:31 UTC beginnen können, rund 45 Minuten früher. Ehrlich: Der letzte Lauf wäre damit nicht gespart.
- **Nach reinen Minuten gleich groß:** `--jobs 2` für die großen lokalen Läufe (Idee 1).

### 3. Geprüft und in Ordnung
- Der Diff gegen `origin/test-live` (54 Dateien) und alle 22 Commits: App-Dateien je Commit, Push-Verlauf im Reflog.
- Die Ergänzungen der Fehlerliste: sieben neue Zeilen, zwei verschärfte. Die Gegenmittel sind meist Tests (`spielAusDialog`, `stufenwechselNachFertigerRunde`, `wissenVertiefenNachLaden`, `passSchliessen`); nur die Zeile zur alten Adresse ist ein reiner Vorsatz (V2).
- `--liste` in `run.mjs`; Fall im Wächter für lange Prüfungen in `tests/haken.test.mjs`.
- Keine `'#games'`-Erwartung mehr in `full`-Dateien außer `kern-huelle` und `spiel-auswahl` (beide CI-Satz). `rundgang.mjs` nutzen nur `kontrast` und `umbruch`, beide CI-Satz.
- Modell und Stufe in `.claude/agents/*.md` passen zur Helfer-Tabelle und zu `docs/helfer-einsatzplan.md`.
- **Funde des `schluss-pruefer` nach Art:**
  - App: 2 (B1, F1);
  - Test und Abdeckung: 4 (B2, T1, zwei Tabs, „Pass laden“ ohne Suite);
  - PR-Text, Beleg und Unterlagen: 8 (U1–U4, P1–P4).
  - Er bleibt bei fable/high, weil er weiter App-Fehler findet.
- **`code-pruefer`:** In Runde 2 fand er K1 (rote Unit-Tests) und W1 (sichtbarer Fehler), bei der Plan-Prüfung S3 (falsche Suitennamen). Stufe passt.
- **`spieltester`:** keine Fehler aus diesem PR, nur Randfunde, die ins BACKLOG gingen. Stufe passt; er hat die Wege auf Handy-Nachbildungen bestätigt.

### 4. Nicht geprüft
- `pnpm outdated` und `pnpm audit --prod` habe ich diesmal nicht laufen lassen; der Stand vom 01.12.2026 steht in `BACKLOG.md:530`.
- Das Ergebnis des laufenden großen Laufs und die CI dieses PR: Er ist noch nicht angelegt.
- Ob `auditUiView` in Firefox und WebKit grün läuft: Ich durfte keine Browser-Suiten starten.
- Die Dauer der Helfer-Runden: Sie steht nicht im Protokoll.

### Ideen
1. **`--jobs 2` für die großen lokalen Läufe, längste Suite zuerst** (Reihenfolge aus `zeiten-verlauf.jsonl`).
   - Zeile 47 lief ohne `--jobs` (eine Suite nach der anderen) 48 Minuten, der laufende Lauf über 60 Minuten.
   - Zeile 14 lief mit `--jobs 3` ohne Verlangsamung (`core` 1154 s gegen 1185 s allein).
   - Ersparnis etwa 25 bis 35 Minuten je großem Lauf. Nicht gleichzeitig mit `pnpm run check`.
2. **Build-Kennung im Laufprotokoll:** `gebaut` ist heute nur die Dateizeit. „Byte-gleich“ (P2) musste von Hand mit `diff -rq` belegt werden. Ein Feld mit der Kennung aus `build/learning-fingerprint.mjs` je Zeile ließe den Beleg das selbst vergleichen. Im BACKLOG steht nur der Vergleich (`:546`), nicht das Feld.

### Für meine Anleitung
1. Punkt 2 oder 9: Die Startzeit eines Laufs steht nicht im Protokoll. Man rechnet sie aus `fertig` minus `sekunden`; `gebaut` ist die Bauzeit von `dist/`. Ohne diesen Satz verwechselt man leicht Bauzeit und Start.
2. Punkt 9: Zahlen aus dem Auftrag (hier „rund 44 Minuten“, „24 rote Zeilen“) immer gegen das Protokoll halten, bevor sie in den Bericht kommen.

## Was daraus wurde (Claude, 02.12.2026)

| Fund | Entscheidung | Wo |
|---|---|---|
| B1 großer Lauf belegt den Kopf nicht von selbst | PR-Text begründet den Übertrag: `diff -rq` des Builds aus `pnpm run check` gegen `dist-f1` leer; die neue Hilfe in `harness.mjs` ist nur ein Zusatz, den nur `spiel-auswahl` nutzt; `spiel-auswahl` läuft in der Prüfkette mit | PR-Text |
| B2 Zahlen im Auftrag | die Zahlen aus dem Protokoll gelten (23 von 59 rot, `journeys` grün in der CI rund 31 Minuten); so in PR-Text und CHANGELOG | PR-Text, CHANGELOG |
| B3 Ideen-Sammlung ohne Deckel-Test | Unit-Test, der die Einträge zählt, zum Eintrag „Ideen-Sammlung mit Deckel“ | BACKLOG, Werkzeug-PR |
| K1 Hover-Prüfung fehlt bei `pnpm run build` | ergänzt | `CLAUDE.md`, Befehle |
| K2 `passSchliessen` fehlt in „Seitenwechsel im Test“ | ergänzt | `CLAUDE.md` |
| K3 CI-Luft | zur Kenntnis, reicht | – |
| V1 `auditUiView` als Suite im Satz `ci` | in den Werkzeug-PR, ersetzt die engere Idee in der Ideen-Sammlung | BACKLOG, Werkzeug-PR |
| V2 „Wer prüft das?“ | Ergänzung (a) und (b) mit Unit-Test zum Eintrag „Prüfwahl nach Diff“ | BACKLOG, Werkzeug-PR |
| V3 Unit-Tests vor dem Push | in den Werkzeug-PR, Frage zur Frist vorher klären | BACKLOG, Werkzeug-PR |
| Idee 1 `--jobs 2` | in den Werkzeug-PR (Satz in `CLAUDE.md` und `/pruefen`) | BACKLOG, Werkzeug-PR |
| Idee 2 Build-Kennung im Protokoll | in den Werkzeug-PR, zusammen mit `belege.mjs` | BACKLOG, Werkzeug-PR |
| Für meine Anleitung 1 und 2 | übernommen | `.claude/agents/technik-pruefer.md`, Punkt 9 |
