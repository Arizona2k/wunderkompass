# Schlussprüfung, dritte Nachprüfung PR #144 (Delta `7a91d215..54068fb7`, Stufe high)

## 1. Ergebnis

**Bereit mit kleinen Punkten.** V1 ist an der Wurzel behoben, V2, V4 und V5 sind erledigt, V6 ist bis auf Sätze im PR-Text erledigt, und nichts blockiert. V3 ist nur halb behoben: Der neue Einzeiler in `/nach-merge` läuft an seiner Stelle im Ablauf wieder leer (N1).

## 2. Befunde

### Blockiert den Merge
Keine.

### Vor dem Merge beheben

**N1. `/nach-merge`, Schritt 1: `<merge>^1..<merge>` läuft, bevor der Merge-Commit lokal da ist.**
`/home/user/wunderkompass/.claude/skills/nach-merge/SKILL.md:10` (das `git fetch origin test-live` steht erst in Schritt 4, Zeile 16).
- Fall: Der Merge geschieht per `gh api … /merge` auf GitHub. Schritt 1 ruft dann `git rev-list <merge>^1..<merge>` auf, aber das Objekt fehlt lokal.
- Geprobt in einem Wegwerf-Repository ohne den Merge-Commit: `fatal: ambiguous argument …`, die Schleife läuft 0-mal. Die Liste der roten Läufe ist wieder leer, wie bei V3, nur mit einer Fehlermeldung davor.
- Mit dem Objekt stimmt der Bereich: am Merge von PR #143 liefert er 3 Commits (2 des PR plus Merge), `origin/test-live..<merge>` liefert 0.
- Vorschlag: in Schritt 1 vor dem Einzeiler `git fetch origin test-live` verlangen.
- Alternative ohne lokale Objekte: `gh api "repos/Arizona2k/wunderkompass/pulls/<n>/commits?per_page=100" --jq '.[].sha'` als Schleifenquelle. Geprobt: #143 liefert 2, #144 liefert 15 Commits.
- Die Änderung liegt in `.claude/`, der Beleg überträgt sich also.

**N2. PR-Text: drei Sätze passen noch nicht** (`/tmp/claude-0/s/904634017233/scratchpad/pr-text.md`, Stand 11:14 UTC).
- Zeile 69: „zwei Läufe mit früheren Fassungen … in WebKit“, aufgezählt sind jetzt drei (09:20, 09:44, 11:01 UTC).
- Zeile 75: „`tests/pass-umschreiben.test.mjs` unter Last 48 Läufe zu sechst grün“. Das ist die Zahl, die laut „Was daraus wurde“ (Frage 2) nicht belegbar ist. CHANGELOG und Zeile 65 nennen 30.
- Zeile 59: „allein in WebKit, viermal gleichzeitig: 100 von 100 grün“ stimmt (`v1-neu-1…8.log`, 4×12 und 4×13). Gefahren wurde aber der echte Schritt über `run.mjs` in zwei Durchgängen zu je vier, nicht `probe-goto.mjs`, wie dein Auftrag sagt. Im Text steht es richtig; bitte so lassen.

**N3. Messwerte im CHANGELOG zählen V6 nicht und sagen nicht, warum.**
`/home/user/wunderkompass/CHANGELOG.md:19`: „zweite Nachprüfung 5 (V1 … V5)“, der Bericht hat sechs Punkte „vor dem Merge“. Vorschlag: einen Halbsatz ergänzen („V6 war Nachführen des PR-Texts, kein Fund“) oder mitzählen (dann 31).

### Später / BACKLOG

- **S1. Die Falle gilt auch in Firefox; Fehlerliste und beide Anleitungen nennen nur WebKit.**
  - Mechanik an einer künstlichen Seite gemessen (offener `import()` vor `load`, je 3 Durchgänge, `/tmp/claude-0/s/904634017233/scratchpad/np3/A-*.log`): WebKit 3 von 3 und Firefox 3 von 3 hängen, Chromium 0 von 3. Ein offenes `fetch` hält `load` in keiner Engine auf (je 0 von 3).
  - Im echten Schritt fragt Firefox die Datei offenbar immer erst nach `load` an (0 von 100). Das ist Zeitverhalten, kein Schutz.
  - Das Hauptgegenmittel (`domcontentloaded`) deckt alle Engines.
  - Vorschlag: in `.claude/agents/code-pruefer.md` und `.claude/agents/schluss-pruefer.md` „in WebKit und Firefox“ schreiben. In der Fehlerliste höchstens „(Firefox ebenso)“, dort sind nur 26 Bytes frei.
- **S2. `tests/browser/foundation.mjs:103-105` (Suite `components`) hat denselben Bau wie V1.**
  - Die Suite hält `research-labs-*.js` fest und ruft dann `goto(base+'#labs')` bis `load`; freigegeben wird erst nach der Beobachtung.
  - Heute ungefährlich, weil die Suite `chromiumOnly` ist und Chromium `load` nicht aufhält.
  - Fällt `chromiumOnly` einmal weg, ist die Falle da. Ein Satz im Kommentar dort oder ein BACKLOG-Punkt reicht.

## 3. Antworten auf deine Fragen

**Frage 1: Ist V1 an der Wurzel behoben? Ja.**
- `tests/browser/spiel-auswahl.mjs:442` navigiert bis `domcontentloaded`. Die Wartehilfe reicht die Option durch (`scripts/seitenwechsel.mjs:156`), und `ready` und `bedienbar` hängen nicht an `load`.
- Beleg: 100 von 100 grün in WebKit, dazu `spiel-auswahl` grün in drei Engines um 11:05 bis 11:07 UTC. Die Testdatei ist seit 11:01:49 unverändert und gleich dem Kopf.
- Der rote WebKit-Lauf von 11:01:20 UTC fehlte in deiner Liste. Er lief noch auf der alten Fassung (Stapel `spiel-auswahl.mjs:440:16`, „waiting until load“, 65,4 s) und bestätigt V1 im echten Runner ohne meine Last. Die Meldung liegt nur in `/tmp/claude-0/s/904634017233/scratchpad/sa-webkit.log`.
- Die erste Dreierreihe (`sa-*.log`, 10:59 bis 11:01) lief damit ebenfalls auf dem alten Testcode. Beleg für die Korrektur ist nur die zweite (`sa2-*.log`).
- Weitere Stellen: alle 46 Treffer von `.route(` in `tests/browser` durchgesehen. Keine weitere scharfe Falle:

| Stelle | Warum ungefährlich |
|---|---|
| JSON-Dateien (`journey-content`, `journey-inquiries`, `book-*`, `portable-flows`, `reise-kapitel`) | werden per `fetch` geholt, das hält `load` nicht auf |
| `animal-learning.mjs:290` (`animals`, alle Engines) | `global-search` wird erst beim Öffnen der Suche angefragt, also nach `goto`; es gibt nur `lazy(()=>import("./global-search"))` in `app/earth-explorer.tsx:34`, kein Vorladen |
| `research.mjs:82`, `pass-atlas.mjs:47` | Route erst auf der geladenen Seite gesetzt, kein Seitenwechsel während des Haltens |
| `learning-navigation.mjs:197` | hält ein Bild fest 3 s und gibt selbst frei, kein Hängen |
| `globus-bedienung`, `world-photos`, `wissenskarte`, `discovery-central` | brechen ab oder beantworten selbst, halten nicht |
| `kern-huelle.mjs:277` | navigiert schon bis `domcontentloaded` |
| `foundation.mjs:105` | siehe S2 |

**Frage 2: Fehlerliste und Archiv stimmen.**
- Alle sieben Archiv-Zeilen stehen Byte für Byte im Stand `7a91d215`, per Skript verglichen (`/tmp/claude-0/s/904634017233/scratchpad/np3/vergleich.mjs`).
- Die achte geänderte Zeile („Schließen läuft vor dem Start eines Kindes“) bekam nur „wohl“ (V5).
- Gekürzt wurden nur Anlässe; jedes Gegenmittel und jeder Testname steht weiter da.
- Der gestrichene Satz „Ebenso beim Zählen … auf das Ereignis warten“ ist im Archiv mit Grund vermerkt. Die Regel steht weiter in beiden Anleitungen (`code-pruefer` Punkt 4, `schluss-pruefer` Punkt 5).
- Die neue Zeile hat 494 Bytes. Die Liste hat 39 974 Bytes, 26 unter dem Deckel, wie im BACKLOG; die längste Zeile hat 977 Bytes mit Zeilenende.
- Die Zahlen passen zu den Protokollen: „5 von 100“ ist der echte Schritt (`last-schritt-neu-*.log`), „5 von 48“ im Code-Kommentar ist `schritt-kopf-*.log`.

**Frage 3: Nichts Neues, das blockiert.** Vor dem Merge nur N1 bis N3.

## 4. Geprüft und in Ordnung

- **V2:** Backticks stehen (`spiel-auswahl.mjs:558`); kein Test und keine Unterlage hängt am alten Wortlaut.
- **V4, V5:** Bytezahl im BACKLOG stimmt; „wahrscheinlich“ im CHANGELOG und „wohl“ in der Fehlerliste stehen.
- **K1:** `assert.ok(gleich > 0, …)` steht in `readyRuhigBeiSanftemRollen`, wie „Was daraus wurde“ sagt. Selbst gemessen: `scrollY` 109 px in Chromium, Firefox und WebKit (je 2 Durchgänge, Titel bei 17 px), der Abstand zur Null ist also groß.
- **K4:** Der Hinweis steht in `report.checks` und in der Konsole; es bleibt kein Fehlschlag, wie entschieden.
- **K2, K3:** nur Kommentare; die genannten Grenzen stehen auch im BACKLOG-Punkt „Gemeinsamer Leser für die Sperrklinken“.
- **BACKLOG:** Der gestrichene Punkt zur Fehlerzeile in `run.mjs` ist Satz für Satz im neuen Punkt „Runner sichert die Fehlermeldung selbst“ enthalten (Feld im Verlauf, Anlässe W2 und N3).
- **`/pruefen`:** Den Einzeiler mit `?per_page=100` habe ich wörtlich gefahren. Er läuft durch die Haken und nennt für die 15 Commits des Branch genau die zwei bekannten roten Läufe (`a74c82b6` WebKit, `b422dafb` Pflicht-Check). Im Delta ist kein neuer.
- **Protokoll seit 10:08 UTC:** 13 Zeilen, eine rot (11:01, siehe Frage 1); `commitAmEnde` nur beim Lauf der großen Suiten, wie von dir genannt.
- **Stand:** `app/`, `harness.mjs`, `run.mjs` und `seitenwechsel.mjs` sind seit `fbfec14a` unverändert. Nur PR #144 ist offen.
- **GitHub um 12:20 Uhr deutscher Zeit:** auf `54068fb7` Engine-Schnellprüfung WebKit grün, Firefox und Pflicht-Check laufen. Auf `fbfec14a` laufen von der Vollprüfung noch „chromium kern“ und „chromium rest“, die übrigen fünf Gruppen sind grün.
- **Suitennamen** aus PR-Text und Auftrag: `--liste` Exit 0 für `ci` und `full`.
- **Modellnamen:** keine im PR-Text.
- **Am Ende:** Kopf weiter `54068fb7`, Arbeitskopie sauber, kein Nebenordner. Mein Server (Port 4391, PID 2083, Build `np2/dist`) ist beendet; es läuft nur noch deiner (PID 31635).
- **Zeitfenster meiner Proben:** 11:16 bis 11:20 UTC, einzeln und mit `nice -n 19`, neben deinem `pnpm run check`. Dessen Protokoll zeigte um 12:20 Uhr 16 PASS und kein FAIL.

## 5. Nicht geprüft

- Das Ergebnis von `pnpm run check` auf `54068fb7` sowie die Engine-Schnellprüfung Firefox und der Pflicht-Check dort; alle drei liefen noch.
- Die zwei offenen Gruppen der Vollprüfung auf `fbfec14a`.
- Den PR-Text als Ganzes, wie vereinbart; nur die Zeilen zu roten Läufen, Zahlen, Modell- und Suitennamen.
- Ob die Kapitel- und Buchdateien wirklich per `fetch` kommen, habe ich nicht im App-Code nachgelesen. Ich schließe es aus dem Dateinamen `assets/…json` und daraus, dass diese Suiten seit Langem grün sind.
- Die zwei neuen Berichte in `docs/entwurf/` habe ich nur überflogen; „Was daraus wurde“ habe ich gegen den Diff gelesen.

## Ideen

1. **Sperrklinke gegen die Falle selbst.** Ein kleiner Unit-Test wie `tests/browser-tasten.test.mjs`: Steht in einer Funktion ein `route(` mit `await` auf ein Versprechen vor `route.continue()`, und folgt ein `goto(`/`reload(` ohne `waitUntil`, hält er an; die heutigen ungefährlichen Stellen kommen in eine Liste, die nur sinkt. Anlass: Die Regel steht jetzt nur in zwei Anleitungen, und `foundation.mjs:105` zeigt, dass der Bau schon ein zweites Mal vorkommt. Nach der Haken-Regel vom 07.12. eher BACKLOG, zusammen mit dem „Gemeinsamen Leser“.
2. Keine weitere.

## Für meine Anleitung

1. Zum neuen Satz in Punkt 5 („probst du ihn allein viermal gleichzeitig in WebKit“): „und Firefox“ ergänzen, dazu die schnelle Mechanik-Probe an einer künstlichen Seite (offener `import()` gegen offenes `fetch` vor `load`, je Engine). Sie trennt in einer halben Minute und ohne Last „hält `load` auf“ von „kam nur nie früh genug“. Gemessen am 08.12.: `import()` hält in WebKit und Firefox auf, in Chromium nicht; `fetch` nirgends.
2. Bei geänderten Kurzbefehlen jeden neuen Befehl an seiner Stelle im Ablauf proben: Was ist in diesem Schritt lokal schon da (geholte Commits, gebaute Dateien)? Anlass: N1, der Bereich stimmte, aber der Merge-Commit wird erst drei Schritte später geholt.

## Was daraus wurde

- N1: übernommen in `.claude/skills/nach-merge/SKILL.md` („pulls/<n>/commits?per_page=100“): Die Commits des PR kommen von GitHub, so braucht Schritt 1 keinen lokalen Merge-Commit (die Alternative aus dem Befund).
- N2: PR-Text berichtigt (drei frühere Läufe, die unbelegte Zahl 48 gestrichen, die Probe über `run.mjs` bleibt so beschrieben).
- N3: Messwerte im CHANGELOG sagen, dass V6 Nachführen war; N1 zählt mit (zusammen 31), N2 und N3 nicht.
- S1: übernommen in `.claude/agents/code-pruefer.md` und `.claude/agents/schluss-pruefer.md` („in WebKit und Firefox“), in der Fehlerliste „in WebKit und Firefox proben“ (12 Bytes, 14 bleiben frei).
- S2: übernommen in `BACKLOG.md` („Sperrklinke gegen festgehaltene Anfragen vor `goto`“) und als Satz in `.claude/agents/code-pruefer.md` („allein in Chromium läuft“).
- Idee 1: übernommen in `BACKLOG.md` („Sperrklinke gegen festgehaltene Anfragen vor `goto`“).
- Idee 2: keine (der Bericht nennt keine zweite).
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/schluss-pruefer.md` („Mechanik-Probe an einer künstlichen Seite“, „Geänderte Kurzbefehle probst du an ihrer Stelle im Ablauf“).
