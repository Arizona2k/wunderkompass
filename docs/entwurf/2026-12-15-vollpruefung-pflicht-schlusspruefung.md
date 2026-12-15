# Werkzeug-PR #158: Schlussprüfung (Vollprüfung als Pflicht, Fehlerliste entlasten)

Helfer: `schluss-pruefer` (fable / high), 15.12.2026, Beginn 01:45 Uhr, vom Nutzungslimit unterbrochen, fertig 09:12 Uhr. Bericht wörtlich, nur die Überschriften eine Ebene tiefer gesetzt.

Geprüfter Kopf: fb8c007a. Beginn 15.12.2026, 01:45 Uhr; vom Nutzungslimit unterbrochen, Ende 09:12 Uhr (deutsche Zeit). Der Kopf wanderte während der Prüfung zweimal: dd622e96 und 434564c5 (heutiger Kopf, gleich PR-Kopf auf GitHub).

### 1. Ergebnis

Bereit mit kleinen Punkten: nichts blockiert den Merge, aber ein Widerspruch zwischen `/pruefen` und `CLAUDE.md` und ein paar ungenaue Sätze in PR-Text und CHANGELOG gehören vorher korrigiert. Beides sind reine Übertrags-Pfade und kosten keine neue Vollprüfung.

### 2. Befunde

**Blockiert den Merge:** nichts.

**Vor dem Merge beheben (nur Text):**

- **V1 – `/pruefen` widerspricht `CLAUDE.md` und der Fehlerliste.** `/home/user/wunderkompass/.claude/skills/pruefen/SKILL.md:19` sagt „einzelne lokale Läufe dieser Suiten entfallen“. Dagegen stehen drei Stellen, und keiner der beiden Helferberichte nennt den Widerspruch:
  - `CLAUDE.md`, Arbeitsablauf 4: „die betroffenen großen Suiten gleich laufen lassen“ (Nutzerregel vom 23. und 24.11.2026).
  - `docs/fehler-nicht-wiederholen.md:91`: „betroffene Suiten vor dem Commit“.
  - `/pruefen`, Zeile 14 im selben Schritt: eine neue oder geänderte `full`-Suite läuft vor dem Commit einmal.
  - Fall: Ein neuer Chat ändert die Frage einer Karte, die `core` prüft. Nach `CLAUDE.md` läuft `core` sofort lokal, nach Zeile 19 nicht. Dann zeigt sich das Rot erst nach rund 45 Minuten in der Vollprüfung und zählt nach heutigem Wortlaut als später Fund.
  - Vorschlag: Zeile 19 um einen Halbsatz ergänzen: Es entfallen nur die drei gestrichenen festen Zusatzläufe (Kartenaufbau, Startseite oder Fotos, Testhilfen); Arbeitsablauf 4 und Zeile 14 gelten weiter.
  - Derselbe Satz steht zu weit gefasst im PR-Text und im CHANGELOG („die Zusatzläufe für Suiten aus `full` fallen weg“).

- **V2 – PR-Text und CHANGELOG gegen Diff und Kopf.** PR-Text: `/tmp/claude-0/s/245646116875/scratchpad/pr-vp/text.md`, unverändert seit 01:38 Uhr.
  - „Alle GitHub-Anfragen des Wächters teilen sich eine Frist von 100 s“ gilt nur für Merge und Auto-Merge. Der Handstart fragt über `scripts/beleg.mjs` mit eigenen Fristen; der Kopfkommentar in `beleg-waechter.mjs:57` sagt es richtig.
  - CHANGELOG, Messwerte: „6 behoben mit 3 neuen Tests“ stimmt nicht mit e7915054 überein. Dort sind es ein neuer Test („Gesamtfrist nur kürzer …“), ein neuer Fall („der neueste fehlt hier, ein älterer passt“) und drei neue Gegenproben.
  - CHANGELOG, Messwerte: „beim Bau 3“ lässt den vierten Baufund aus (veraltete Gegenprobe `a5-pfad-fehlt`, behoben mit `anzahl: 2`). Die gleichartige `pr151-titel-merge` ist mitgezählt.
  - Der PR-Text beschreibt Stand e7915054. Es fehlen die Lehren in fünf weiteren Helfer-Anleitungen (`bild-recherche`, `fakten-pruefer`, `karten-autor`, `kinder-redaktion`, `stufen-pruefer`) und die Entscheidung der Textrunde Z3/Z4 aus dd622e96.
  - Die neue Zeile der Fehlerliste („Zustand gesetzt und neu geladen …“) steht im CHANGELOG, aber nicht im PR-Text.
  - Offene Kästchen lassen sich jetzt füllen:
    - Vollprüfung: Lauf 49427845849 auf 01c526f, alle sieben Gruppen grün.
    - Gegenproben, ehrlich benannt: volle Runde vor e7915054 mit 470 von 471, der eine behoben; danach nur Teilläufe (siehe Abschnitt 4).
  - Im CHANGELOG steht noch „`schluss-pruefer` folgt“. `STATUS.md:69` nennt als offen nur „späte Funde und Dauer“; der Wert muss also vor dem Merge hinein.

**Klein / BACKLOG:**

- **K1 – Stopp-Meldung nennt keinen laufenden Handstart** (`beleg-waechter.mjs:383` und `:416`). Um 01:50 Uhr lief der Handstart auf 01c526f. Der Wächter meldete für add06f0 trotzdem „fehlt: alle 7 Gruppen … Bitte von Hand starten“, weil die Abfrage nur `status=success` holt. So droht ein unnötiger zweiter Handstart. Vorschlag unter Ideen.
- **K2 – „rund 42 Minuten“** (`/pruefen`, Zeile 19): Dieser Handstart brauchte 48 min 46 s (00:18:42 bis 01:07:28 UTC), am längsten war Chromium `rest`. Besser „rund 45 bis 50 Minuten“, bis die Gruppe geteilt ist (steht schon im BACKLOG).
- **K3 – gebrochener Wert in `WK_BELEG_FRIST_MS`** (z. B. `600.5`): `execFileSync` lehnt den Wert ab (`ERR_OUT_OF_RANGE`, gemessen). Der Wächter hält dann an, aber mit der irreführenden Meldung „Den PR konnte ich … nicht nachfragen“. Das betrifft nur die Testvariable und fällt auf die strenge Seite. Vorsicht bei einer Korrektur: Abrunden der Restzeit ergäbe 0, und 0 heißt „ohne Frist“; wenn, dann in `gesamtfrist` aufrunden (nicht geprobt).
- **K4 – möglicher Fehlalarm des Beleg-Wächters an meiner eigenen Probe.** Ein Befehl mit `$(( ($(date +%s%N)-a)/1000000 ))` und dem Wort „Merge“ in einem `echo` wurde angehalten („Das Programm steht erst zur Laufzeit fest“). Ob der alte Haken das auch tat, habe ich nicht gemessen. Es ist keine Alltagsform aus den Kurzbefehlen; als Kandidat für die Matrix ins BACKLOG.
- **K5 – Zeittest „Gesamtfrist begrenzt jeden Aufruf an GitHub“** (`tests/haken.test.mjs:1827`): Er hängt an 600 ms zwischen Beginn und erstem `gh`-Aufruf. Unter Last (sechs gleichzeitig, 30 Läufe) war er 30-mal grün. Nur als Notiz, falls er in der CI einmal rot wird.

### 3. Fragen

- **Veraltete `pr.base.sha`:** Liefert GitHub nach einem Merge von `test-live` in den Branch noch die alte Basis, zählt `basis...kopf` fremde Code-Änderungen mit, und ein reiner Übertrags-PR bräuchte eine Vollprüfung. Das wäre die strenge Seite und betrifft auch die Platzhalter-Prüfung. Ich konnte es nicht klären: Bei allen elf geprüften PRs (#144 bis #157) war die Basis schon beim Öffnen die Spitze. Weg: beim nächsten PR, bei dem `test-live` nach dem Öffnen wandert, `pulls/<n> --jq .base.sha` gegen `git merge-base` halten.
- **Stresslauf und Rauchtest** (`/pruefen`, Schritte 3 und 4, „vor jedem PR“) stehen weder im Protokoll noch in deiner Liste. Bei einem reinen Werkzeug-PR ohne App- und Browser-Test-Änderung ist das vertretbar. Dann sollte der PR-Text es sagen oder `/pruefen` die Ausnahme nennen.
- **Volle Gegenproben-Runde auf dem Endstand:** Sie lief nur vor e7915054. Wenn du das Kästchen ohne Einschränkung abhaken willst, einmal `node scripts/gegenprobe.mjs --betroffen origin/test-live` im Hintergrund (rund 14 Minuten).

### 4. Geprüft und in Ordnung

- **Später Code-Commit e7915054 am Haken:** Zeile für Zeile gelesen. Er lagert die Fristrechnung in `gesamtfrist` und `fristBis` aus und ändert sonst nur Meldungstexte und Kommentare; die Logik ist gleich.
  - Auf dem Kopf erkannt: alle 12 `vp-*`-Gegenproben, die vier geänderten (`a4-merge-ungeprueft`, `a4-auto-merge-ungeprueft`, `pr151-titel-merge`, `pr151-titel-auto-merge`) und die drei in `lauf-sperre`. Das sind 19 von 19.
  - `tests/gegenproben.test.mjs` ist auf dem Kopf grün, jeder Eintrag passt also noch.
- **Haken-Vergleich:** `node scripts/haken-vergleich.mjs` mit 2153 Fällen, alt `origin/test-live` gegen neu: „Keine Abschwächung“.
- **Unit-Tests:**
  - Haken, Haken-Proben, Schalter, Lauf-Sperre, Unterlagen, Gegenproben, `ci-systempakete` und `test-runtime`: 97 Tests, 96 grün.
  - Das eine Rot lag an deiner ungesicherten Arbeitskopie um 02:01 Uhr (Stichwort „Bd. 2, 1744“ in der Z4-Prüfung). In dd622e96 ist es behoben.
  - Auf 434564c5 sind Unterlagen und Gegenproben-Test mit 23 von 23 grün.
- **Wächter lesend gegen das echte GitHub** (`/tmp/claude-0/s/245646116875/scratchpad/sp158/probe-klar.mjs` ruft nur `pruefen` auf, gesendet wurde nichts):
  - Vor der Vollprüfung: Merge und Auto-Merge angehalten, mit den richtigen Gründen (laufende Läufe; „fehlt: alle 7 Gruppen“ samt den drei Nicht-Übertrags-Dateien).
  - Während der Vollprüfung: „läuft noch“ für die offenen Gruppen auf 01c526f.
  - Nach der Vollprüfung: Merge für add06f05, fb8c007a und den heutigen Kopf 434564c5 sowie Auto-Merge gehen durch (Exit 0). Der Weg über den früheren Handstart ist damit am echten Lauf belegt.
- **`CLAUDE.md:30` gegen `uebertragbar` und den Wächter:** passt genau.
  - Frei bleibt nur ein PR, dessen Diff zur Basis ganz in `uebertragbar` liegt.
  - Sonst verlangt der Wächter sieben grüne Gruppen auf dem Kopf oder auf höchstens zwei früheren erfolgreichen Handstarten, nach Inhalt verglichen.
  - `.github/`, übrige `scripts/`, `tests/browser/` und `package.json` verlangen die Vollprüfung.
  - Die Jobnamen stimmen mit GitHub überein; der übersprungene Lauf bei PR-Ereignissen trägt den Vorlagen-Namen und stört nicht.
  - Die Branch-Regel ist streng (`strict_required_status_checks_policy: true`); der Satz in `/pr`, Schritt 5, stimmt.
- **Kurzbefehle als neuer Chat:** Die Befehle aus `/pr`, Schritt 5 (Nachziehen, `merge-base --is-ancestor`, Lauf finden), gingen durch alle fünf Bash-Wächter ohne Fehlalarm.
  - `/weiter`, `/nach-merge`, `/sichern` und `/vorschau` tragen keinen alten Wortlaut.
  - Die Regel zu `pnpm run export:data` blieb beim Streichen erhalten.
  - Suitennamen mit `--liste` geprüft (Exit 0).
- **GitHub:** Alle 15 Commits mit Check-Läufen sind grün, auch die Zwischenstände e7915054, 7f68133c und d440c930 sowie dd622e96 und 434564c5. f9381016 entstand vor dem Öffnen und hat keine Läufe. Kein roter Lauf, kein später Fund.
- **Beleg und Protokoll:** `node scripts/beleg.mjs HEAD` meldet „grün auf 6e098fc, danach bis 434564c nur Übertrags-Pfade (31 Dateien)“. Im Zeitprotokoll steht keine rote Zeile; der Bau des Beleg-Laufs entstand vor den Commits, die während des Laufs kamen.
- **Die zwei neuen Commits:** Sie berühren den Werkzeug-Teil nicht. Keine Datei unter Haken, Kurzbefehlen, `scripts/`, `tests/` oder `.github/`, nicht `CLAUDE.md`, `STATUS.md`, `CHANGELOG.md` oder die Fehlerliste; der BACKLOG-Abschnitt „Nächster Werkzeug-PR“ ist unverändert. Geändert sind fünf Inhalts-Helfer, zwei Inhaltspunkte im BACKLOG und Unterlagen.
- **Fehlerliste:** 39 993 Bytes an der Basis, 37 859 jetzt, selbst gemessen. 13 gestrichene Stichwörter fand ich an ihren Zielorten.
- **BACKLOG:** Die fünf gestrichenen Punkte Satz für Satz gegen den Diff gehalten; nichts ging verloren.
- **Regeln:** keine Modellnamen in Betreffzeilen, Titel und PR-Text; Autor und Committer stimmen; keine Zugangsdaten in den neuen Unterlagen; `.qa-output/laeufe` ist leer.

### 5. Nicht geprüft

- Die Inhalte der Unterlagen zu Z3/Z4 und Higgsfield (nur überflogen). Die Nutzerzitate zur Higgsfield-Ausnahme von „Kostenlos“ kann ich nicht nachprüfen.
- Die Texte der neuen Lehren in den fünf Helfer-Anleitungen aus dd622e96 habe ich nur eingeordnet, nicht inhaltlich geprüft.
- Deine Arbeitskopie hat eine ungesicherte Änderung in `docs/entwurf/2026-12-15-higgsfield-design-bilder.md`.
- Der Handstart-Zweig des Wächters lief nicht gegen das echte GitHub, und es gab keinen echten Merge.
- „Test-Seite auf 369fd6a gebaut“ (Vercel) habe ich nicht nachgesehen.
- Zwei Dinge aus meiner eigenen Arbeit: Meine erste Probe-Fassung (`probe-waechter.mjs`) setzte das Wort „merge“ unnötig aus Teilen zusammen; alle Ergebnisse oben stammen aus der Klarschrift-Fassung. Ein Aufräum-`rm` im Scratchpad hat die Sicherheitsprüfung abgelehnt; es wurde nichts gelöscht, und im Repository habe ich nichts geändert.

### Ideen

1. **Laufende Handstarte in der Stopp-Meldung** (Anlass K1): Die Abfrage der Handstarte ohne `status=success` holen und bei einem laufenden Start auf einem passenden Stand melden „Vollprüfung läuft noch auf <sha>, abwarten“ statt „bitte von Hand starten“. Das spart je Fall einen zweiten Lauf von knapp 50 Minuten.
2. **Jobnamen der Vollprüfung festhalten:** Soweit ich sah, hält kein Test den Namen `Vollprüfung (<Browser> <Gruppe>)` aus `quality.yml` gegen die Form, die der Wächter erwartet. Seit e7915054 leitet auch der Test die Gruppen aus `shards.mjs` ab. Nach einer Umbenennung hielte der Wächter jeden Merge an, und kein Test würde vorher rot.

### Für meine Anleitung

1. Bei Haken, die GitHub-Läufe auswerten: den echten `pruefen` lesend zu drei Zeiten proben (vor, während und nach dem Handstart). Im Vordergrund ist `sleep` gesperrt; gewartet wird mit einer Abfrage-Schleife im Hintergrund und `timeout <s> tail --pid=<eigene PID> -f /dev/null`. Scratchpad-Ordner immer neu anlegen, nie `rm` mit einer Variablen.
2. Streicht ein PR Zusatzläufe oder Pflichten aus einem Kurzbefehl, die Gegenstücke in `CLAUDE.md` (Arbeitsablauf 4) und in der Fehlerliste nach den Kennwörtern suchen („laufen lassen“, „vor dem Commit“). Hier widersprachen sich danach drei Stellen.

Ausgaben meiner Proben liegen in `/tmp/claude-0/s/245646116875/scratchpad/sp158/`, dazu `/tmp/claude-0/s/245646116875/scratchpad/sp158-gegenprobe.log` und `/tmp/claude-0/s/245646116875/scratchpad/sp158-checks-ende.txt`.

## Was daraus wurde

- V1: übernommen in `.claude/skills/pruefen/SKILL.md` („Darum entfallen nur die festen Zusatzläufe nach Kartenaufbau und nach Startseite oder Fotos“); PR-Text und CHANGELOG sagen es ebenso.
- V2: PR-Text und CHANGELOG berichtigt (Frist nur für Merge und Auto-Merge, Messwerte, fünf Anleitungen, Z3/Z4, neue Zeile der Fehlerliste, Häkchen).
- K1: übernommen in `BACKLOG.md` („Laufende Handstarte in der Stopp-Meldung“), zusammen mit Idee 1.
- K2: übernommen in `.claude/skills/pruefen/SKILL.md` („rund 45 bis 50 Minuten“).
- K3: übernommen in `BACKLOG.md` („Gebrochener Wert in“).
- K4: übernommen in `BACKLOG.md` („Rechenausdruck mit“).
- K5: nicht übernommen; der Test war unter Last 30 von 30 grün, erst bei einem roten CI-Lauf wieder ansehen.
- Frage Basis: übernommen in `BACKLOG.md` („Veraltete Basis nach dem Nachziehen“).
- Frage Stresslauf und Rauchtest: beide nachgeholt auf dem Endstand (Ergebnis im PR-Text), keine Ausnahme in `/pruefen`.
- Frage Gegenproben: volle Runde `--betroffen origin/test-live` auf dem Endstand nachgeholt (Ergebnis im PR-Text).
- Idee 1: übernommen in `BACKLOG.md` („Laufende Handstarte in der Stopp-Meldung“).
- Idee 2: übernommen in `BACKLOG.md` („Jobnamen der Vollprüfung festhalten“).
- Für meine Anleitung 1: übernommen in `.claude/agents/schluss-pruefer.md` („zu drei Zeiten“).
- Für meine Anleitung 2: übernommen in `.claude/agents/schluss-pruefer.md` („Streicht ein PR Pflichten aus einem Kurzbefehl“).
