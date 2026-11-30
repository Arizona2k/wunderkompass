**Ergebnis:** PR #120 hat einen offenen Pflichtpunkt: Die Vollprüfung auf GitHub fehlt noch, die der freigegebene Design-Entwurf nach Schritt 1 verlangt. Von den acht Automatisierungen lohnen sich fünf sofort, drei nur in anderer Form; zwei Haken der Cloud-Umgebung decken die Punkte 4 bis 6 nur zum Teil ab.

> Helferbericht (technik-pruefer, Sonnet/Opus laut Kopfzeile), von Claude unverändert gesichert. Entwurf bzw. Befund, noch nicht umgesetzt.

Gelesen habe ich die neue Anleitung, `CLAUDE.md`, die Fehlerliste, den Einsatzplan und die Übergabe im Worktree `wt-tier` (Stand 1219934). Den Hauptordner habe ich auf d860a61 geprüft. Geändert habe ich nichts. Gemessen habe ich nur Unit-Tests, keine Builds und keine Browser-Tests.

## Befunde

### Dringend

**D1. Vollprüfung nach Schritt 1 nie gelaufen.**
- Fundstelle: `docs/entwurf/2026-11-25-design-umbau.md:31` und `:48` („Nach Schritt 1, 2 und 6 … CI-Vollprüfung von Hand“).
- Beleg: Der letzte von Hand gestartete Lauf ist 45396741252 vom 24.11. auf c84d1e2. Für `claude/gracious-hypatia-a2jweq` gibt es keinen. Auch `STATUS.md:36` und die Übergabe (Zeile 15) nennen den Schritt nicht. Firefox und WebKit haben also nur den CI-Satz gesehen, obwohl Farben und Knöpfe auf jeder Seite neu sind.
- Vorschlag: Vor dem Auto-Merge von #120 die Vollprüfung auf d860a61 starten, gleichzeitig mit der Fable-Nachprüfung. Das dauert rund 40 Minuten und braucht keine Zeit im Container.

**D2. Die Suite `challenge` fehlt in der Liste für den Tier-PR.**
- Fundstelle: Übergabe Zeile 25 (`core offline-cold-full playground animals`).
- Beleg: Der Tier-Branch ändert `app/challenge-hints.json` (Clownfisch-Hinweis). Die Suite `challenge` (`tests/browser/challenge-hints.mjs`) gibt es nur in der Vollprüfung. Bei PR #113 lief sie nach Hinweis-Änderungen mit.
- Vorschlag: `challenge` in die Liste und in den PR-Text aufnehmen.

### Bald

**B1. Zeiten-Dateien taugen nicht als Beleg für „grün“.**
- Fundstelle: `tests/browser/run.mjs:151-155`.
- Beleg:
  - Die Datei heißt nur nach Stufe und Browser und wird bei jedem Lauf überschrieben.
  - Sie enthält weder Commit noch Uhrzeit.
  - Heute steht in `zeiten-full-chromium.json` nur noch `journeys`. Die Belege für `core` und `offline-cold-full` auf cb01af3 sind weg.
  - `zeiten-ci-firefox.json` enthält nur `wissenskarte`.
  - Die Regel in der Fehlerliste (Zeile 40: „grün nur mit `zeiten-*.json` für genau diesen Commit“) lässt sich so gar nicht prüfen.
- Vorschlag: In die Datei `commit` (HEAD, mit Kennzeichen für ungesicherte Änderungen), `fertig` (Zeitpunkt) und die Suitenliste schreiben. Zusätzlich eine Zeile an `.qa-output/browser/zeiten-verlauf.jsonl` anhängen. Aufwand etwa 30 Minuten.

**B2. Ratemuster nach Länge und Fallen aus kleinem Vorrat prüft kein Test.**
- Fundstelle: `tests/ratemuster.test.mjs:18-31` prüft nur verräterische Wörter.
- Beleg: Der Spieltest am Rechner (Übergabe Zeile 23, Punkte 1 bis 4) fand beides, nachdem `stufen-pruefer` (opus) drei Runden gelesen hatte.
- Vorschlag: Zwei Prüfungen je Spielgruppe und Stufe:
  - Die richtige Antwort ist höchstens in rund 40 % der Aufgaben deutlich die längste (mindestens 1,4-mal so lang wie die zweitlängste).
  - Keine Falle kommt in mehr als etwa 15 % der Aufgaben eines Spiels vor.
  - Dazu eine Zeile in der Fehlerliste.
  - Wovon ich abrate: eine harte Grenze je einzelner Aufgabe, denn manche richtige Antwort ist zu Recht lang.
  - Am besten vor den Fallen-Korrekturen im Tier-PR bauen, dann prüft der Test sie gleich mit.

**B3. `no-news` braucht 72 s für einen Schutz, der nicht von der Breite abhängt.**
- Fundstelle: `tests/browser/no-news.mjs:5,13`.
- Beleg: Die Suite wiederholt denselben Ablauf 14-mal (7 Breiten, je normal und groß). Laut `zeiten-ci-chromium.json` sind das 72 s, die drittlängste Suite im CI-Satz. Sie läuft bei jedem PR dreimal (Chromium, Firefox, WebKit).
- Vorschlag: Nur noch 320 px mit großer Schrift und 1440 px mit normaler. Die alten `#news`-Links, der Pass und das Neuladen bleiben geprüft. Das spart rund 60 s je Engine.

**B4. Arbeitsweise und Inhalt getrennt mergen.**
- Beleg:
  - Im Hauptordner fehlt `schluss-pruefer`.
  - `design-pruefer`, `ideen-scout` und `technik-pruefer` laufen dort noch mit sonnet (die Kopfzeilen unterscheiden sich vom Einsatzplan).
  - Die Übergabe (Zeile 29) muss Anleitungen darum von Hand mitgeben.
  - Beim Cherry-Pick stehen Konflikte in `CLAUDE.md` an (Zeile 24; die Zeile `test:browser` unterscheidet sich schon).
- Vorschlag: Direkt nach #120 einen kleinen Unterlagen-PR mit `CLAUDE.md`, `.claude/agents/`, `docs/fehler-nicht-wiederholen.md` und `docs/helfer-einsatzplan.md` (einmal mit `git checkout <tier> -- …` übernehmen). Der braucht keine Fable-Prüfung. Danach laden alle Helfer schon beim Tier-PR richtig. Haken und Kurzbefehle kommen als eigener Werkzeug-PR mit `schluss-pruefer`.

### Klein

- **K1.** Tier-Branch `STATUS.md:46`: „`technik-pruefer`: gerade nichts (nur nach einem späten Fund)“ widerspricht der neuen Regel „nach jedem Merge Vorausdenken“ und dem Einsatzplan, Zeile 25.
- **K2.** `package.json:22-23`: `typecheck:fast` und `lint:fast` nutzt niemand, und sie stehen in keiner Unterlage. Löschen.
- **K3.** Die Unit-Tests brauchen 13,5 s. Davon gehen 9,0 s allein auf `tests/browser-warten.test.mjs` (echte Wartezeiten), und dieser Test bestimmt die Gesamtdauer. Mit kürzeren Konstanten oder Schein-Uhren wären es rund 5 s. Kein Muss.
- **K4.** Pakete: Laut `pnpm audit --prod` ohne bekannte Lücken. Playwright 1.65.1 ist die neueste Version. Viele kleine Updates sind fällig (vite 8.3.8, tailwind 4.3.5, react 19.3.1, axe-core 4.14.1 u. a.), dazu große Sprünge (TypeScript 7, ESLint 10). Das Alter der Versionen habe ich nicht geprüft. Empfehlung: eine eigene Update-Runde nach Umbau-Schritt 2, nicht im selben PR.

## A. Vorausdenken (höchstens drei)

1. **Längen- und Vorrats-Ratemuster als Test** (B2).
   - Anlass: Wichtige Funde kamen erst vom Spieltest, drei Prüfrunden hatten sie übersehen.
   - Kosten: etwa 1 Stunde, der Test braucht unter 1 s.
2. **„Grün“ belegbar machen** (B1), dazu ein kleiner Befehl, der zeigt, welche Suiten für HEAD fertig und grün sind. PR-Text und `/nach-merge` nehmen ihn.
   - Anlass: Fehlerliste Zeile 40, und der Beleg für `core` ist heute schon weg.
   - Kosten: etwa 30 bis 45 Minuten.
3. **Jeder Vorsatz in der Fehlerliste bekommt einen Wächter, der von selbst läuft** (Haken unten).
   - Belege: Zeile 13 (nur lokale Zweige) → Sicherungs-Wächter; Zeile 14 (Hintergrund-Läufe enden nach 30 Minuten) → Wächter für lange Prüfungen; Zeile 19 (Uhrzeiten) → Zeit-Haken; `CLAUDE.md:94` (nach dem Zusammenfassen) → Start-Haken.
   - Wovon ich abrate: noch mehr Regeltext in `CLAUDE.md`. Die Datei ist schon lang, und Regeln, die nur als Vorsatz dastehen, rutschen nachweislich durch.

## A. Vorausplanen

**Tier-PR:**
- Nach den Cherry-Picks zuerst `pnpm run export:data`. Sonst scheitert `content-integrity`, weil die Exporte veraltet sind (so passiert in PR #117).
- Dann den Test aus B2.
- Dann die Spieltest-Punkte 1 bis 5 mit `stufen-pruefer`.
- Große Suiten mit `challenge` (D2).
- Eine Nachprüfung durch den Spieltest am Handy für „Tierdetektiv – neue Spuren“.
- Die Größe der neuen Datei `world-game-tier-aufloesung.json`: Sie wird über `world-game-bank.ts` geladen, also vermutlich in einem nachgeladenen Teil. Trotzdem nach dem Build die Ausgabe des Größenbudgets ansehen.

**Umbau-Schritt 2 (Schriften), vorab vorbereiten:**
- Alter der Fontsource-Pakete jetzt prüfen (`@fontsource/andika`, `@fontsource-variable/bricolage-grotesque`, mindestens 7 Tage).
- `fontBytes`: Messung in `scripts/performance-budget.mjs` und den Schlüssel in `tests/foundation.test.mjs:38` als ersten Commit, noch vor den Schriften. So scheitert das Budget nicht an einem fehlenden Wert.
- `offline-cold.mjs:78-83` und `kern-huelle.mjs:88-99` nennen Nunito beim Namen und müssen auf die neuen Schriften umgestellt werden.
- `vendor` in `build/learning-fingerprint.mjs` aufnehmen.
- Die Vollprüfung von Hand fest einplanen; diesmal fehlte sie (D1).
- Vorher aufräumen: `no-news` (B3), `typecheck:fast` und `lint:fast` (K2).

## A. Helfer-Einsatzplan

Die Kopfzeilen im Worktree passen zum Plan; im Hauptordner sind sie noch alt (B4).

- **`stufen-pruefer`:** opus/high lassen. Nach der Regel im Plan erst die Anleitung schärfen: Länge der Antworten, Vorrat der Fallen, Wortlaut der Denkfrage. Dazu der Test aus B2. Höher stufen erst, wenn wieder etwas Gleichartiges durchrutscht.
- **`spieltester`:** sonnet/high lassen. Er hat zuletzt die wertvollsten Funde geliefert; die falsche Spielwahl lag am Auftrag. Für die offene Pilotfrage (`STATUS.md:53`) empfehle ich: Er bleibt.
- **`schluss-pruefer`:** fable lassen. Er hatte 5 eigene Funde in PR #120.
- **`code-pruefer` neben `schluss-pruefer`:** Am Ende des Pilots zählen, wie oft beide dasselbe finden. Bei viel Überschneidung den `code-pruefer` nur noch bei größeren Code-Änderungen einsetzen.
- **`technik-pruefer`:** Vorausdenken nicht nach jedem Merge, sondern nach Merges mit spätem Fund oder Werkzeugänderung, sonst etwa alle drei Merges. Das spart Nutzungslimit.
- **`design-pruefer`:** opus bis Schritt 7, danach wieder sonnet erwägen.
- `haiku` wird derzeit nicht gebraucht; die Unit-Tests übernehmen die Massenprüfungen.

## B. Automatisierungen

Was die Cloud-Umgebung schon mitbringt (`~/.claude/launcher-settings.json`, Haken nicht änderbar):

- **Stop-Haken `stop-hook-git-check.sh`:** Er prüft nur das Repository im Arbeitsordner (`:44`) und dort nur den aktuellen Branch. Er meldet ungesicherte (`:85`) und unbekannte Dateien (`:91`), Commits mit falschem Committer oder ohne Signatur (`:135-170`) und ungepushte Commits (`:174`). `stop_hook_active` beachtet er (`:38`).
- **SessionStart-Haken:** meldet nur ein gescheitertes Setup-Skript.
- **`user-prompt-submit-reply-reminder.py`:** ist hier gar nicht eingetragen. Er läuft nur bei Slack-Sitzungen (`:40`).
- Git ist schon auf Claude mit `noreply@anthropic.com` eingestellt, mit SSH-Signatur (`commit.gpgsign=true`).
- Projekt-Haken laufen zusätzlich. Sie greifen erst in Sitzungen, die nach dem Merge nach `test-live` starten, weil neue Sitzungen dort beginnen und Haken beim Start geladen werden.

**1. Push-Wächter: bauen, schlank.**
- Prüft:
  - Kein Force (`-f`, `--force*`, `+refspec`) und kein Löschen (`--delete` oder ein Refspec, das mit `:` beginnt).
  - Kein Ziel `main` oder `test-live`, auch nicht als nacktes `git push`, wenn man auf diesem Branch steht. `"$V":refs/heads/vorschau` bleibt erlaubt.
  - `git diff --check` über die zu pushenden Commits (`@{u}..HEAD`, sonst `origin/test-live...HEAD`).
  - Autor ist Claude. Den Committer prüft der Stop-Haken schon, nur nachträglich und nur bei eingeschalteter Signatur.
- Nutzerdaten, ohne sie ins Repository zu schreiben:
  - Die Muster stehen in einer Umgebungsvariable der Cloud-Umgebung „wunderkompass“ (z. B. `WK_PRIVAT`, mit `|` getrennt; der Nutzer trägt sie einmal ein). Der Wächter sucht sie mit `grep -iF` in den hinzugefügten Zeilen. Fehlt die Variable, überspringt er diese Prüfung mit einer kurzen Meldung.
  - Allgemein dazu: E-Mail-Adressen außer `noreply@anthropic.com`, Schlüssel-Muster (`ghp_`, `github_pat_`, `sk-ant-`, `BEGIN … PRIVATE KEY`) und neue JSON-Dateien mit `erde-entdecken:save:v3` außerhalb von `tests/fixtures/` (also echte Pässe).
  - Wovon ich abrate: Prüfsummen des Namens ins Repository legen. Namen lassen sich leicht durchprobieren.
- Bauweise: Bash mit jq. Steht kein `git push` im Befehl, sofort beenden; der Haken läuft vor jedem Bash-Aufruf, auch bei Helfern.

**2. Wächter für lange Prüfungen: bauen.**
- Beleg: Fehlerliste Zeile 14.
- `run.mjs --suite full` und `test:full` nur mit `run_in_background: true` und `timeout` ≥ 7200000, sonst Exit 2. Beides steht in `tool_input`.
- Ergänzung: `pnpm run check` nur im Hintergrund. Gerechnet nach den Zeiten-Dateien dauert es lokal rund 9 Minuten (CI-Satz in Chromium 387 s, WebKit 80 s, dazu Typen, Lint, Unit-Tests und Build). Im Vordergrund ist bei 10 Minuten Schluss.

**3. Sofort-Check nach Änderungen an Inhalts-JSON: anders bauen.**
- Gemessen (Node 24, 4 Kerne):
  - alle Unit-Tests 13,5 s;
  - die 19 Tests, die `world-catalog.json` lesen: 3,9 s;
  - ein Satz aus 9 Text-Tests (`karten-inhalt`, `ratemuster`, `challenge`, `world-game-runde`, `world-game-learning-copy`, `animal-learning`, `gespeicherte-antworten`, `neuigkeiten`, `linkwaechter`): 3,0 s;
  - `content-integrity` allein 1,5 s.
- Zuordnung nach Dateinamen (grep):
  - `world-catalog.json` → die 19 Tests;
  - `world-photos.json` → `content-integrity`, `content`, `discovery`, `wissenskarte`, `world-photo-demand`;
  - `animal-inquiries.json` → `animal-learning`, `animal-expansion`;
  - `world-game-tier-fallen.json` → `world-game-runde`.
- Problem: grep übersieht indirekte Wege. `ratemuster` liest die Fallen über `world-game-bank.ts`.
- Darum: ein fester Satz (die 9 Tests plus `content-integrity`, etwa 4 s) bei jeder Änderung an `app/*.json`, `app/world-game-*` und `app/kern/neuigkeiten.ts`. Ausgabe nur bei Fehlern, höchstens 15 Zeilen. Scheitert nur die Prüfung „exports passt zum frischen Export“, kommt der kurze Hinweis „`pnpm run export:data`“. Besser einmal je Antwort laufen lassen als nach jeder einzelnen Änderung: Mehrschritt-Änderungen sind zwischendurch absichtlich rot.
- Nutzen mäßig: Diese Fehler fand bisher schon `pnpm run check` vor dem PR (Fehlerliste Zeile 31, PR #117), also nicht spät.

**4. Start-Haken: bauen.**
- Laut Doku stellt Claude Code SessionStart-Haken `CLAUDE_ENV_FILE` bereit. Mit `[ -d /opt/node24/bin ] && echo 'export PATH=/opt/node24/bin:$PATH' >> "$CLAUDE_ENV_FILE"` gilt das für alle späteren Bash-Aufrufe. Bei mir war die Variable leer, weil ich in einem Helfer-Aufruf laufe. Nach dem Merge in einer neuen Sitzung mit einem schlichten `node -v` nachprüfen.
- Nach dem Zusammenfassen (`source == "compact"`) einen Hinweis in den Kontext geben: „Chat wurde zusammengefasst: neuen Chat empfehlen (`CLAUDE.md:94`), `STATUS.md` lesen, laufende Hintergrundprüfungen prüfen.“
- `TZ` nicht global setzen: Das ändert Zeitstempel in Dateien und vielleicht Tests. Die Uhrzeit gehört in Punkt 6.
- Doppelt mit der Umgebung: nichts.

**5. Sicherungs-Wächter: anders bauen, nur ergänzend.**
- Doppelt wäre: der Hauptordner und sein aktueller Branch. Die prüft der Umgebungs-Haken schon.
- Neu nur:
  - alle Worktrees aus `git worktree list --porcelain` außer dem Arbeitsordner (ungesicherte Änderungen, unbekannte Dateien, ungepushte Commits). Das ist genau der Fall `wt-tier` im Scratchpad, den der Umgebungs-Haken nicht sieht.
  - lokale Branches mit Commits, die auf keinem Remote liegen (`git rev-list --count <b> --not --remotes`). Das ist Fehlerliste Zeile 13. `test-live` ist nur hinterher, nicht voraus, und zählt nicht.
- `stop_hook_active` beachten. Eine Meldung je Stopp, danach Exit 0.

**6. Limit-Haken: anders bauen.**
- Aus der Umgebung ist nichts aktiv.
- Jede Nachricht bekommt „Deutsche Zeit: …“ in den Kontext (`TZ=Europe/Berlin date`, etwa 15 Token). Das behebt Fehlerliste Zeile 19 von selbst.
- Bei `\b(8[5-9]|9\d|100)\s?%` oder dem Wort „Nutzungslimit“ kommt ein Hinweis auf `/sichern`.
- Nicht auf „Go“ und nicht auf das bloße Wort „Limit“ reagieren: viele Fehlalarme (z. B. das Vercel-Limit). Nach dem „Go“ führen `STATUS.md` und die Übergabe weiter.
- Immer Exit 0, nie blockieren.

**7. Kurzbefehle: alle drei bauen.**
- **`/vorschau`:**
  - Beleg: Der Befehl in `CLAUDE.md:170` hatte 4 Fehler, die `technik-pruefer` fand; dazu fand Claude die Gefahr, dass ein Fehlschlag den Branch löscht (CHANGELOG, PR #113).
  - Inhalt: Vorbedingungen (`check` grün für HEAD nach B1, `"vorschau": true` in `vercel.json`), der Befehl selbst, Warten mit `list_deployments`, Text für den Nutzer.
  - Der Vercel-Abschnitt in `CLAUDE.md` schrumpft danach auf einen Verweis; das spart in jeder Sitzung Kontext.
- **`/nach-merge`:**
  - Beleg: Übergabe Zeile 16 (fünf Schritte von Hand); die Dauer im CHANGELOG wurde mehrfach erst im nächsten PR nachgetragen.
  - Inhalt: `list_deployments` bis `READY` oder Eintrag in `STATUS.md`; Dauer eintragen; `STATUS.md` und `BACKLOG.md`; Trigger und PR-Abo beenden; `technik-pruefer` starten; Ansage zum neuen Chat mit Startnachricht.
- **`/sichern`:** Alle Worktrees und Branches committen und pushen, Helferberichte nach `docs/entwurf/`, „Nächster Schritt“ in `STATUS.md`, Übergabe-Datei. Der Limit-Haken zeigt darauf.

**8. Text-Prüfrunde: als Kurzbefehl bauen (`/textrunde`), ohne eigene Ablauf-Technik.**
- Ablauf: `karten-autor` in Paketen zu je 8, dann drei Prüfer gleichzeitig, Berichte unter festen Namen in `docs/entwurf/`, Sammeltabelle; nach Funden nur die geänderten Texte neu prüfen lassen.
- Die Pflichtsätze aus der Fehlerliste werden per Verweis eingebunden, nicht kopiert, damit nichts auseinanderläuft.
- Beleg: PR #119 brauchte vier Textrunden mit 53 Funden; die Gegenmittel für Texte sind laut Fehlerliste nur „Satz im Auftrag“.

**Was fehlt: CI und Prüfkette schneller**
- Dauer der CI-Läufe 45673430528 und 45667654358:
  - „Required quality checks“: 10 Minuten bei einer Grenze von 20, Puffer 50 %, in Ordnung. Davon Browser-Tests 375 s, WebKit-Kurzprüfung 78 s, Browser holen 71 s.
  - Engine-Schnellprüfung: 7,5 Minuten bei einer Grenze von 35.
- Möglichkeiten:
  - **a)** Die Browser-Dateien in `~/.cache/ms-playwright` je Playwright-Version zwischenspeichern. Das spart je Job vermutlich 30 bis 60 s (geschätzt), also dreimal je PR. Die Systempakete holt `--with-deps` weiterhin.
  - **b)** `--jobs 3` für `test:browser` in der CI ausprobieren (die Rechner haben 4 Kerne), erst in einem Probelauf.
  - **c)** Die WebKit-Kurzprüfung im Pflicht-Job doppelt die Engine-Schnellprüfung in WebKit. Entfernen erst, wenn die Engine-Schnellprüfung Pflicht ist (offene Frage, `STATUS.md:54`). Lokal in `check` bleibt sie.
  - **d)** B3 und K3.

## Geprüft und in Ordnung

- Alle Pfade aus `CLAUDE.md`, die ich angesehen habe, gibt es: `shards.mjs`, `seitenwechsel.mjs`, `antworten-stand.mjs`, `browser-errors.mjs`, `foto-einbau.mjs`, `ci-paketspiegel.sh`, `performance-budgets.json`, Stilproben.
- Skript-Namen in `package.json` stimmen.
- Der Jobname „Required quality checks“ und die Engine-Schnellprüfung stehen so in `quality.yml`.
- `vercel.json`: `deploymentEnabled` gilt nur für `test-live` und `vorschau`.
- `kontrast` steht im CI-Satz.
- Modelle im Worktree entsprechen dem Einsatzplan.
- Keine abgelaufenen Modell-Ausnahmen.
- Playwright ist aktuell, `pnpm audit --prod` ist ohne Befund.

## Nicht geprüft

- Branch-Regeln auf GitHub und das Vercel-Projekt bzw. die Team-ID: kein Zugang zur Einstellung.
- Das Alter der Paketversionen (keine `npm view`-Abfrage gemacht).
- Ob `CLAUDE_ENV_FILE` in dieser Cloud-Umgebung wirkt: nur in einer neuen Sitzung prüfbar.
- Dauer der Vollprüfung je Gruppe: Artefakte nicht geladen.
- Wie lange `export:data` braucht: schreibt Dateien, darum nicht gestartet.
- Der neueste Commit 564401b auf dem Tier-Branch: nur der Titel gelesen.

## Für meine Anleitung

1. Der Hinweis fehlt, dass es in der Cloud-Umgebung schon eigene Haken gibt (`~/.claude/launcher-settings.json`). Ohne ihn bewertet man neue Haken doppelt.
2. Prüfpunkt 2 sollte sagen, dass man die Dauer direkt mit `gh run view <id> --json jobs` liest. In `STATUS.md` und den Berichten steht sie selten.

## Ideen

- Die Startnachricht in `STATUS.md` und `/weiter` Schritt 1 könnten wegfallen, sobald der Start-Haken den Branch-Check selbst macht. Erst nach einer Probe in einer neuen Sitzung.
