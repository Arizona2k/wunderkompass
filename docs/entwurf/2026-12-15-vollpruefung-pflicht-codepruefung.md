# Werkzeug-PR #158: Code-Prüfung (Beleg-Wächter mit Vollprüfung, `beleg.mjs --start`, `gitDateien`)

Helfer: `code-pruefer` (opus / high), 15.12.2026, fertig gegen 01:15 Uhr. Bericht wörtlich, nur die Überschrift eine Ebene höher gesetzt.


**Geprüfte Stände:** Zu Beginn stand der Kopf auf `6e098fc3`. Währenddessen lief der Branch zweimal weiter, beide Male nur mit Unterlagen: `2b8c5815` (Higgsfield, BACKLOG/STATUS/Entwurf) und `35dc52d2` (STATUS). Meine Kopie lief auf `2b8c5815`: /tmp/claude-0/s/245646116875/scratchpad/cp158/kopie (angelegt mit `git archive`, danach `git init`). Im Hauptordner war `git status` vor und nach meinen Läufen leer.

### 1. Ergebnis
Mit kleinen Änderungen bereit. Ich habe keinen Weg gefunden, auf dem der Beleg-Wächter eine fehlende, rote, laufende, abgebrochene oder übersprungene Vollprüfung durchlässt. Vor dem Merge sind nur Text und Unterlagen nachzuziehen.

### 2. Befunde

**Blockierend:** keine.

**Vor dem Merge beheben**

**V1. PR-Text ist veraltet.** Der Text auf GitHub (Kopf `35dc52d2`, noch Entwurf) sagt unter „Folgt in diesem PR“: `/pruefen` und `/pr` nachführen, `CLAUDE.md` ändern, Fehlerliste kürzen. Das ist alles schon erledigt (b56bed93, 031abb8d).
- Es fehlen zwei Teile des PR: d7f0adb7 (`beleg.mjs --start` fragt die Build-Sperre) und `gitDateien` im Unterlagen-Test (dieser Test liest jetzt auch noch nicht vorgemerkte Dateien).
- Den Text-Wächter verletzt das nicht, er prüft nur die Form.
- Vorschlag: Abschnitte „Was ist fertig“ und „Prüfung“ auf den echten Inhalt bringen und den geprüften Commit nennen.

**V2. Nach dem Nachziehen von test-live braucht es eine neue Vollprüfung, aber `/pr` sagt nicht, dass man vorher nachziehen soll.**
- Die Branch-Regel von test-live verlangt einen aktuellen Branch. Lesend abgefragt mit `gh api repos/Arizona2k/wunderkompass/rules/branches/test-live`: `"strict_required_status_checks_policy": true`.
- Ist test-live mit App-Code weitergezogen, muss Claude es in den Branch holen. Danach zählt der frühere Handstart nicht mehr: `dateien(sha, kopf, false)` sieht die Dateien von test-live (`.claude/hooks/beleg-waechter.mjs:391`). Es braucht eine zweite Vollprüfung von rund 42 Minuten.
- Das ist absichtlich und steht als Grenze im Kopfkommentar (Zeilen 51–53). Weder `/pr` Schritt 5 noch `/pruefen` Schritt 2 sagen aber, dass man test-live vor dem Handstart holen soll.
- Vorschlag, ein Satz in `/pr` Schritt 5: „Vor dem Handstart prüfen: `git fetch origin test-live && git merge-base --is-ancestor origin/test-live HEAD`; sonst zuerst test-live in den Branch holen.“

**Klein**

**K1. Zwei Zweige der Gesamtfrist sind nicht getestet** (eigene Mutationen in der Kopie, Beleg-Tests blieben grün):
- `pruefen` (Zeile 493): Aus `Math.min(kuerzer, FRIST)` wird `kuerzer`. Dann könnte `WK_BELEG_FRIST_MS` die Frist verlängern. Der Kommentar über dem Test sagt aber, dass verlängern nicht geht.
- `frist` (Zeile 120): Ohne die Zeile `if (rest <= 0) stopp(…)` wird bei einer Restzeit von genau 0 die Frist `timeout: 0`. Für `execFileSync` heißt das: keine Frist. Ein hängendes `gh` könnte den Haken dann über 120 s bringen, und Claude Code ließe den Befehl still durch.
- Vorschlag:
  - Fall `WK_BELEG_FRIST_MS: '999999'` mit `WK_GH_SCHLAF`: Er misst, dass der Wächter spätestens nach der Einzelfrist von 15 s anhält, nicht später.
  - Fall `WK_BELEG_FRIST_MS: '1'`: Er erwartet die Meldung „braucht länger als“.
  - Für beide je eine Gegenprobe.

**K2. Ein neuer Helferbericht macht `pnpm test` jetzt sofort rot, schon vor `git add`.**
- Gemessen in der Kopie: Eine nicht vorgemerkte Datei `docs/entwurf/…-probe-frischer-bericht.md` mit „## Ideen“, aber ohne „Was daraus wurde“, macht den Test „Berichte: jeder Vorschlag … steht in ‚Was daraus wurde‘“ rot.
- Das ist gewollt. Die Folge: Sichert Claude einen Bericht (CLAUDE.md: „sofort als Datei“), während eine Prüfkette ihre Unit-Tests ausführt, wird die Kette rot und liefert keinen Beleg.
- Vorschlag, ein Satz in `/pruefen` Schritt 6: Beim Sichern gleich „## Was daraus wurde“ mit „Idee 1–n: offen“ anlegen. Der Test nimmt „offen“ an (fester Fall Zeile 510).

**K3. Testlücke: Der neueste Handstart fehlt lokal, ein älterer passt.**
- Mutation `continue` → `break` nach `hinweise.push(\`… fehlt hier …\`)` (Zeile 386–387) blieb grün.
- Der Test „neuester zuerst“ prüft nur die umgekehrte Reihenfolge (fehlender Stand mit id 30, S mit id 60).
- Die Folge wäre nur ein falsches Anhalten, kein Durchlassen. Vorschlag: `runs(start(weg, 70), start(S, 60))` soll Exit 0 ergeben.

**K4. Kopfkommentar widerspricht dem Code** (`.claude/hooks/beleg-waechter.mjs:50`).
- Dort steht „es zählen die Läufe ihres Commits, nicht das Ergebnis des Workflows“.
- Der Code filtert aber zuerst nach erfolgreichem Workflow (`status=success`, Zeile 371 und 380). Danach zählen zusätzlich die Läufe des Commits.
- Folge: Ein Handstart mit sieben grünen Gruppen, aber einer roten Engine-Schnellprüfung im selben Lauf zählt nicht.
- Vorschlag: „es zählen nur erfolgreiche Handstarte, und von ihnen die Läufe ihres Commits“.

**K5. Die Wörter für „reiner Übertrags-PR“ stimmen nicht ganz mit `uebertragbar` überein.**
- `CLAUDE.md` und die Haken-Meldung sagen „Unterlagen, Anleitungen, Unit-Tests“ bzw. „mehr als Unterlagen“.
- `uebertragbar` lässt aber auch frei: `.claude/hooks/*` und `settings.json`, `tests/gegenproben/*.mjs`, `tests/haken/*.mjs`, `scripts/haken-vergleich.mjs` und zwei Fixtures.
- Ein reiner Haken-PR braucht also keine Vollprüfung. Das ist richtig, weil Browser-Suiten diese Dateien nicht lesen (geprüft per grep). Die Wörter sollten das aber sagen, z. B. „Unterlagen, Anleitungen, Haken, Unit-Tests (`uebertragbar` in `scripts/beleg.mjs`)“.

**K6. `VOLL_GRUPPEN` steht fest in `tests/haken.test.mjs:1377`.**
- Jede Umverteilung in `tests/browser/shards.mjs` macht die Beleg-Tests rot, ohne dass dort ein Hinweis steht.
- Vorschlag: im Test aus `SHARDS`/`shardsOf` ableiten. M12/M13 zeigen, dass der Schutz gegen falsches Ableiten im Haken trotzdem bleibt, denn der Name wird dabei mitgeprüft. Oder im Kopf von `shards.mjs` auf den Test verweisen.

**K7 (Frage). Gelten Funde der Pflicht-Vollprüfung als „später Fund“?**
- `/pruefen` Schritt 2 strich die gezielten lokalen Läufe `--suite full core offline-cold-full` (Karten) und `home home-visits animals` (Startseite, Fotos).
- Nach `CLAUDE.md`, Arbeitsablauf 7, zählt aber jeder Fund „erst in der CI, der Vollprüfung“ als später Fund und zieht jedes Mal den `technik-pruefer` nach sich.
- Mit einer Vollprüfung als festem Schritt vor dem Merge wird das häufiger. Bitte entscheiden: die Bestimmung anpassen oder die gezielten lokalen Läufe behalten.

### 3. Geprüft und in Ordnung

**Durchlassen, Fall für Fall:**
- Rot, abgebrochen oder laufend auf dem Kopf: hält schon `pruefeLaeufe` an.
- Fehlende oder übersprungene Gruppe: `fehltAuf` verlangt `conclusion === 'success'`.
- Roter, laufender oder abgebrochener Handstart: Filter in der API-Abfrage und Zeile 380.
- Vorgänger mit anderem App-Code: Baumvergleich ohne Übertrags-Pfade.
- Seitenzweig mit gleichem Code zählt, und das ist richtig.
- Doppelte Stände und der Kopf selbst zählen nicht mit.
- Höchstens zwei Vorgänger werden befragt.

**Vergleich mit zwei und drei Punkten:**
- Drei Punkte ab `pr.base.sha` sind richtig für die Frage „Was ändert der PR?“. Eine weitergezogene Basis macht so keinen Unterlagen-PR zum Code-PR (Fall B2 im Test).
- Zwei Punkte sind richtig für „gleicher Code wie der Vorgänger“.
- Nach dem Nachziehen von test-live hält der Wächter an (Absicht, siehe V2).
- Dass GitHub `base.sha` bei jedem Push aktualisiert, ist eine Annahme, nicht gemessen. Wäre es nicht so, hielte der Wächter nur strenger an.

**Namen gegen echte GitHub-Daten (nur lesend):**
- Handstart `a44d2d03` (Lauf 49362530769) hat genau die sieben Namen „Vollprüfung (chromium reisen)“ … „Vollprüfung (webkit rest)“.
- Die PR-Suite hat dazu den übersprungenen Lauf „Vollprüfung (${{ matrix.browser }} ${{ matrix.shard }})“.
- Das passt zu den erwarteten Namen und zum Test. Der Workflow hat keine `concurrency`-Gruppe.

**GitHub-Fehler und Zeitüberschreitung:**
- Jede Abfrage (PR, Läufe, Handstarte), kaputtes JSON und jedes Zeitende führen zum Anhalten.
- `Halt` aus `frist()` wird überall weitergereicht. M7, M8 und M10 (`Halt` geschluckt) halten weiter an und sind daher gleichwertig.
- Höchstens acht Anfragen an GitHub, richtig gezählt.

**Tests in der Kopie:**
- Beleg-Wächter-Tests grün; ebenso `tests/haken.test.mjs` ganz, `tests/gegenproben.test.mjs`, `tests/browser-shards.test.mjs` und `tests/test-runtime.test.mjs` (41/41).
- Die beiden neuen Beleg-Tests liefen 20-mal unter Last (`xargs -P6`), alle 20 grün.

**Gegenproben von Hand** (kein `gegenprobe.mjs`, wie im Auftrag):
- Alle neun `vp-*` werden vom gedachten Test rot.
- Die drei `e2-sperre-*` und zusätzlich „Exit 0 statt 1“ werden in `tests/lauf-sperre.test.mjs` rot.
- Eigene Mutationen: M4 (Vorgänger mit drei Punkten), M5 (ohne `gesehen`), M6 (ohne Sortierung), M12/M13 (Gruppen falsch abgeleitet) alle rot. Die Lücken stehen unter K1 und K3.

**`beleg.mjs --start`:**
- Es hält mit Exit 1 an, bevor die Startdatei geschrieben wird. Den Startpunkt einer laufenden Kette überschreibt es so nicht mehr; vorher tat das eine zweite Kette.
- Im Nebenordner gehören `--show-toplevel` und `ORDNER` der Sperre zum selben Ordner, also kein falsches Anhalten.
- `QA_DIST` als Symlink auf `dist/` sperrt; eine Kopie sperrt nicht, und das ist richtig.

**Probe neben der laufenden Prüfkette** (Hauptordner, Kopf `35dc52d2`):
- Die echte Marke `.qa-output/laeufe/25539.json` (Lauf seit 00:04:04 UTC) war vor und nach `tests/lauf-sperre.test.mjs` unverändert da.
- Die Marke des Tests war danach weg. Er sperrt nur `dist/` seines Wegwerf-Repositorys.
- `sperrgrund(dist, { wer: 'Prüfkette' })` meldet richtig „Prüfkette angehalten: … dist/ (PID 25539 …) … dann neu starten.“

**Unterlagen-Test im Hauptordner:** 18/18 grün. `gitDateien` hat einen festen Fall: neu, ignoriert, gelöscht, außerhalb des Ordners. Die CI hat nur Committetes. Ein Link auf eine nicht vorgemerkte Datei ist lokal grün, aber die Unit-Tests des Push-Wächters im Stand des Commits halten ihn an.

**Wortlaut:** `CLAUDE.md` (stehendes „ok“, CI, Haken-Tabelle), `/pr` 5 und 7, `/pruefen` 2, `/textrunde` 7, PR-Vorlage und Stopp-Meldung stimmen in der Sache überein (Pflicht außer bei Übertrags-PRs, `/pr` Schritt 5). Ausnahme: der Wortlaut unter K5.

**Fehlerliste, Stichprobe:** Die gestrichenen Einzelheiten zu Haken und CI stehen jetzt in `docs/haken-proben.md`, in `technik-pruefer.md`, im Kopf von `tests/ci-systempakete.test.mjs`, in `tests/test-runtime.test.mjs`, in `/pr` 6 und in `/weiter`. „In der CI nur melden“ steckt als `inCI` in `tests/haken-schalter.test.mjs`. Das Beispiel `node --check tests/browser/run.mjs` ist ganz entfallen; nur eine Anekdote.

**Übertrags-Pfade:** Keine Browser-Suite, App-Datei oder Build-Datei liest `docs/`, `.claude/`, Markdown der obersten Ebene oder `tests/*.test.mjs` (grep).

### 4. Nicht geprüft
- Der ganze Unit-Satz lief nicht (Auftrag: nur einzelne Dateien).
- Kein `scripts/haken-vergleich.mjs`: `erkennen` ist unverändert, nur `fundPruefen` wuchs.
- Kein `gegenprobe.mjs`, kein Build, kein Browser-Lauf.
- Die Kürzung der Fehlerliste nur als Stichprobe; der Vollvergleich gehört zum `technik-pruefer`.
- Wie GitHub `base.sha` nach Pushes setzt: Annahme, nicht gemessen.

### Ideen
1. **Der Wächter warnt schon beim Handstart, wenn test-live fehlt.** Enthält der gepushte Kopf `origin/test-live` nicht (`merge-base --is-ancestor`), meldet der Wächter vor dem Handstart, dass der Merge wegen der strengen Branch-Regel ohnehin einen neuen Kopf braucht. Nutzen: spart je Fall eine Vollprüfung von rund 42 Minuten und Limit. Anlass: V2, Branch-Regel `strict: true`.
2. **Laufmarken atomar schreiben.** `markeSetzen` schreibt in eine Zwischendatei und benennt sie dann um. `laufendeLaeufe` räumt nicht lesbare Marken erst nach ein paar Sekunden weg. Nutzen: Jetzt lesen mehr Stellen den Ordner (`--start`, Beleg-Tests in `haken.test.mjs`, der neue Sperr-Test). Erwischt ein Leser eine halb geschriebene Marke eines lebenden Laufs, löscht er sie. Ein Build könnte dann `dist/` unter einem laufenden Beleg-Lauf neu bauen. Das ist der Fehler, gegen den die Sperre gebaut wurde. Belegt nur aus dem Code (`writeFileSync` überschreibt die Datei, `JSON.parse` scheitert, `rmSync`); den Wettlauf habe ich nicht gemessen.

### Für meine Anleitung
1. Bei Haken, die Check-Namen oder Workflow-Läufe auswerten: die erwarteten Namen und Felder an einem echten Lauf lesend nachprüfen (`commits/<sha>/check-runs?filter=latest`, `actions/workflows/<datei>/runs?event=workflow_dispatch&status=success`). Dazu den Merge-Weg mit der echten Branch-Regel durchspielen (`strict_required_status_checks_policy`: Nachziehen der Basis gibt einen neuen Kopf, der Belege oder Übertrag entwerten kann).
2. Tests, die das echte `scripts/beleg.mjs` oder `scripts/lauf-sperre.mjs` starten, schreiben und räumen im echten `.qa-output/laeufe` des Ordners, aus dem das Skript stammt. Läuft gleichzeitig eine Prüfkette, vor und nach der Probe `ls -l .qa-output/laeufe` notieren: So ist belegt, dass keine echte Marke verschwand.

## Was daraus wurde

- V1: Der PR-Text ist am 15.12.2026 um 01:40 Uhr auf den Stand e7915054 neu geschrieben (alle Teile des PR, 15 Gegenproben, Häkchen nach Stand).
- V2: übernommen in `.claude/skills/pr/SKILL.md` („zuerst nachziehen“).
- K1: übernommen in `tests/haken.test.mjs` („Gesamtfrist nur kürzer“), als Test der ausgelagerten Fristrechnung in `.claude/hooks/beleg-waechter.mjs` („export function gesamtfrist“): Über den ganzen Haken bräuchte der Test über 100 s oder hinge an einer Millisekunde. Gegenproben in `tests/gegenproben/haken.mjs` („vp-frist-verlaengerbar“, „vp-frist-null-ohne-halt“).
- K2: übernommen in `.claude/skills/pruefen/SKILL.md` („Den Abschnitt gleich beim Sichern anlegen“).
- K3: übernommen in `tests/haken.test.mjs` („der neueste fehlt hier, ein älterer passt“), Gegenprobe in `tests/gegenproben/haken.mjs` („vp-fehlender-stand-bricht-ab“).
- K4: übernommen in `.claude/hooks/beleg-waechter.mjs` („nur erfolgreiche Handstarte und von ihnen die Läufe ihres Commits“).
- K5: übernommen in `CLAUDE.md` („Unterlagen, Anleitungen, Haken und Unit-Tests“) und in den Meldungen von `.claude/hooks/beleg-waechter.mjs` („mehr als Übertrags-Pfade“).
- K6: übernommen in `tests/haken.test.mjs` („Object.keys(SHARDS)“); dass `quality.yml` dieselben Gruppen startet, prüft schon `tests/browser-shards.test.mjs`.
- K7: Frage an den Nutzer, zusammen mit V2 der Technik-Prüfung (steht in `STATUS.md`).
- Idee 1: übernommen in `BACKLOG.md` („Warnung beim Handstart ohne“).
- Idee 2: übernommen in `BACKLOG.md` („Laufmarken atomar schreiben“).
- Für meine Anleitung 1: übernommen in `.claude/agents/code-pruefer.md` („Felder an einem echten Lauf nach“).
- Für meine Anleitung 2: übernommen in `.claude/agents/code-pruefer.md` („vor und nach der Probe“).
