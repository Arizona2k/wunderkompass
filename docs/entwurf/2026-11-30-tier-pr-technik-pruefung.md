# Tier-PR: Prüfung der Haken und Helfer durch den `technik-pruefer` (30.11.2026)

Anlass: Frage des Nutzers am 30.11.2026, 15:34 Uhr: „alle wächter und helfer laufen und müssen nicht angepasst werden? der technik prüfe ist auch am startt?“ Geprüft wurde der Stand `3b7a979` (PR #123) und der Hauptordner auf `a0dd6d7`. Der Bericht steht unten unverändert.

## Entscheidungen (Claude)

| Punkt | Entscheidung | Wo |
|---|---|---|
| M1 Haken im Hauptordner auf altem Stand | Angenommen. Hauptordner wird nach dem Beleg-Lauf vorgespult; bis dahin aus dem Nebenordner nur `git -C … push`. Regel in die Fehlerliste, Satz in die Anleitung des `technik-pruefer`. | `docs/fehler-nicht-wiederholen.md`, `.claude/agents/technik-pruefer.md` (Punkt 3) |
| M2 Beleg-Lauf auf `a0dd6d7`, Kopf später | Angenommen als feste Übertragsregel: gilt weiter, wenn danach nur `docs/`, `.claude/`, `tests/*.test.mjs` und Markdown im obersten Ordner geändert wurden (geprüft: die App liest keine `.md`-Datei ein). Der PR-Text nennt den Commit des Laufs. | `docs/fehler-nicht-wiederholen.md`, `STATUS.md` |
| M3 Squash gegen `/nach-merge` | Angenommen, aber anders gelöst als vorgeschlagen: kein neuer Branch, weil die Sitzung nur auf ihren eigenen Branch pushen soll. Stattdessen nach dem Squash `test-live` normal in den Branch mergen (vorher mit `git diff --quiet` belegen, dass der Stand gleich ist), Nachführ-Commit obendrauf, ein weiterer PR von diesem Branch wieder als Squash. Der Branch steht in `STATUS.md` unter „nie normal mergen“; der nächste Chat beginnt auf seinem eigenen Branch. | `.claude/skills/nach-merge/SKILL.md` (Schritt 4), `STATUS.md` |
| M4a Push-Wächter kennt kein `cd` | BACKLOG (Arbeitssystem-Paket). Bis dahin nur `git -C`. | `BACKLOG.md` |
| M4b Sicherungs-Wächter und losgelöster Stand | BACKLOG (Arbeitssystem-Paket). | `BACKLOG.md` |
| `spieltester.md:32` `P=$!` | Angenommen: PID mit `echo $!` ausgeben und später als Zahl beenden, oder alles in einem Aufruf. | `.claude/agents/spieltester.md` |
| `design-pruefer.md:17` | Angenommen: `QA_PORT=… node tests/browser/preview-server.mjs` statt `pnpm exec vite preview`, dazu derselbe PID-Satz. | `.claude/agents/design-pruefer.md` |
| Meldung des Prozess-Wächters nennt `TaskStop` | Angenommen: „Claude beendet Hintergrundaufgaben mit TaskStop, ein Helfer nur seine eigenen Prozesse mit ihrer PID.“ Nur der Meldungstext, keine Prüflogik. | `.claude/hooks/prozess-waechter.mjs` |
| Lange Prüfung: `cd tests/browser && node run.mjs`, `node --import … run.mjs` | BACKLOG (Arbeitssystem-Paket). | `BACKLOG.md` |
| Exotische Lücken im Prozess-Wächter | BACKLOG (Arbeitssystem-Paket). | `BACKLOG.md` |
| `CLAUDE.md:176` „Alle Haken“ ohne Fall für `session-start.sh` | BACKLOG: Testfall anlegen statt den Satz abzuschwächen. | `BACKLOG.md` |
| Takt des `technik-pruefer` widerspricht sich | Angenommen: `STATUS.md` folgt `CLAUDE.md` („nach jedem Merge mit App-, Inhalts-, Test- oder Werkzeugänderung, höchstens einmal am Tag“). | `STATUS.md` |
| BACKLOG B1 und B2 veraltet | Angenommen: B1 bis auf den Beleg-Befehl erledigt, B2 für Futter und Lebensraum erledigt. | `BACKLOG.md` |
| Pilot des `schluss-pruefer` endet mit #123 | Dem Nutzer mit Empfehlung „behalten“ vorgelegt; Nutzer, 30.11.2026, 15:54 Uhr: „ich bin komplett einverstnaden und hast mein ok“. Er bleibt fest. | `CLAUDE.md` (Schlussprüfung mit Fable, Helfer-Tabelle) |
| `/weiter` SKILL.md:23 ohne Hintergrund-Hinweis | Angenommen. | `.claude/skills/weiter/SKILL.md` |
| `schluss-pruefer.md:18` „eine einzelne Browser-Suite“ | Angenommen: nur `--suite ci <name>`, große Suiten erbittet er von Claude. | `.claude/agents/schluss-pruefer.md` |
| Idee 1 Beleg-Befehl, Idee 2 Haken-Tests im selben Prozess | BACKLOG (Arbeitssystem-Paket), beide sinnvoll und klein. | `BACKLOG.md` |
| Für meine Anleitung 1 und 2 | Angenommen: Hauptordner, `true \|\| <befehl>`, `~/.claude/launcher-settings.json`, CI-Dauer über `gh api …/actions/runs/<id>/jobs` (nicht `gh run`, das hier nicht geht). | `.claude/agents/technik-pruefer.md` (Punkte 2 und 3) |

## Bericht

### Ergebnis

Nein, nicht ganz. Alle sechs Haken sind eingetragen und greifen in dieser Sitzung, auch bei Helfern. Die elf Helfer passen zur Tabelle und zum Einsatzplan. Vier Stellen müssen aber angepasst werden:
- Die gerade laufenden Haken sind noch der alte Stand.
- Der Squash-Merge passt nicht zu `/nach-merge`.
- Zwei Wächter haben Lücken bei Nebenordnern.
- Der Beleg-Lauf im Hauptordner belegt nach unserer eigenen Regel nicht den Kopf des PR.

### Muss angepasst werden

**M1. Im Einsatz sind die Haken und die `schluss-pruefer`-Anleitung vom alten Stand a0dd6d7.**
- Haken und Helfer laufen aus dem Hauptordner (`$CLAUDE_PROJECT_DIR` = `/home/user/wunderkompass`).
- Beleg: `true || /usr/bin/git push origin main` ging in dieser Sitzung durch. Die Form ohne Pfad hielt der Wächter an.
- `git diff --stat a0dd6d7 3b7a979` ändert genau `befehl-teile.mjs`, `prozess-waechter.mjs` und `schluss-pruefer.md`.
- Vorschlag: Sobald die Suiten im Hauptordner fertig sind, ihn vorspulen (`git -C /home/user/wunderkompass merge --ff-only origin/claude/tender-goldberg-s4frcq`). Bis dahin nicht mit Pfad-Schreibweise pushen.
- Regel dazu: Änderungen an `.claude/` sofort auch in den Hauptordner holen.

**M2. Der Beleg-Lauf auf a0dd6d7 belegt den PR-Kopf 3b7a979 nicht.**
- Fundstellen: `STATUS.md:37` („`commit` gleich dem Kopf“) und `docs/fehler-nicht-wiederholen.md:53`.
- Beleg: Zwischen a0dd6d7 und 3b7a979 ändern sich nur `.claude/`, `docs/`, `*.md` und `tests/haken.test.mjs`. Der Build müsste also gleich sein; gebaut habe ich nicht.
- Vorschlag: eine feste Übertragsregel. Browser-Belege gelten für einen späteren Commit, wenn `git diff --name-only <beleg>..HEAD` nur `docs/`, `*.md`, `.claude/` und `tests/*.test.mjs` berührt. Typen, Lint und Unit-Tests laufen auf dem Kopf; der Pflicht-Check in der CI macht das.
- Im PR-Text ehrlich sagen: „Browser-Suiten auf a0dd6d7, danach nur Haken und Unterlagen.“

**M3. Squash-Merge (STATUS.md:39) gegen `/nach-merge` Schritt 4 und den Push-Wächter.**
- Beleg aus `gh api`: `delete_branch_on_merge: false`. `origin/claude/tender-goldberg-s4frcq` behält also die 52 alten Commits.
- Nach dem Squash bleibt `origin/test-live..HEAD` voll. `.claude/skills/nach-merge/SKILL.md:16` sagt dann nur „erst klären“.
- Setzt Claude den Branch neu auf und pusht unter demselben Namen, ist das kein Vorspulen mehr. Der Wächter verbietet Force (`push-waechter.mjs:65`) und rät zu „fetch und merge“.
- Genau das holte die zwei Commits mit Modellnamen in den nächsten PR zurück, und beim normalen Merge kämen sie nach `test-live`.
- Vorschlag: einen Squash-Fall in `/nach-merge` Schritt 4 aufnehmen:
  - Mit `git diff --quiet origin/test-live 3b7a979` belegen, dass der Stand gleich ist.
  - Den Nachführ-Commit auf einen **neuen** Branch `claude/<neu>` ab `origin/test-live` legen.
  - Den alten Branch wie `claude/tier-aufloesung-vorbereitung` als „nie mergen“ in STATUS führen.
  - Den Wächter-Hinweis ergänzen: „nach Squash: neuer Branch“.

**M4. Zwei Lücken bei Nebenordnern.** Ich habe beide in einem Wegwerf-Repository im Scratchpad belegt (danach gelöscht). Beides ist genau die heutige Arbeitsweise; der wt ist losgelöst (detached HEAD).
- a) **Push-Wächter** `.claude/hooks/push-waechter.mjs:159` prüft im Ordner aus `cwd` und kennt kein `cd`.
  - `cd <neben> && git push origin HEAD:refs/heads/claude/b` ergab Exit 0, obwohl dort ein Commit mit fremdem Autor lag. `git -C <neben> push …` ergab Exit 2.
  - Vorschlag: Ein `cd`/`pushd` vor dem Push im selben Befehl setzt den Ordner; ein Pfad aus einer Variablen hält an. Dazu Fälle in `tests/haken.test.mjs`.
  - Bis dahin aus Nebenordnern nur `git -C <ordner> push …`.
- b) **Sicherungs-Wächter** `.claude/hooks/sicherung.mjs:61-80` prüft je Nebenordner nur `git status` und lokale Branches.
  - Ein ungepushter Commit auf losgelöstem Stand blieb unbemerkt (Exit 0).
  - Vorschlag: je Nebenordner zusätzlich `git rev-list --count HEAD --not --remotes`, mit einem Testfall.

### Klein oder BACKLOG

- **`spieltester.md:32`:** „`P=$!` beim Start, dann `kill $P`“ geht nur im selben Bash-Aufruf, weil Variablen nicht in den nächsten Aufruf mitgehen. Ein späteres `kill $P` tut nichts, der Server bleibt stehen, und der nächste Lauf scheitert am belegten Port. Satz: „PID mit `echo $!` ausgeben, später als Zahl beenden, oder Server, Skript und `kill` in einem Aufruf.“
- **`design-pruefer.md:17`:** Dieselbe Ergänzung. Dazu statt `pnpm exec vite preview` denselben Start wie beim Spieltester (`QA_PORT=… node tests/browser/preview-server.mjs`, ein einziger Prozess). Ob pnpm das Beenden an vite weitergibt, habe ich nicht geprüft.
- **`prozess-waechter.mjs:69`:** Die Meldung nennt `TaskStop`, das Helfer nicht haben. Besser: „Claude: TaskStop; Helfer: eigene PID“.
- **`lange-pruefung.mjs:400`:** Zwei Formen gehen durch (Exit 0): `cd tests/browser && node run.mjs --suite full core` und `node --import ./scripts/test-runtime.mjs tests/browser/run.mjs --suite full core`. Ein Teil hat dieselbe Ursache wie M4a (`cd`). Vorschlag: jedes Wort prüfen, das auf `run.mjs` endet. Ins BACKLOG zu D4.
- **Weitere exotische Lücken im Prozess-Wächter**, ins BACKLOG zu D4: `kill $PPID`, `unbuffer/chrt/taskset/flock/doas/strace pkill …`, `node -e "process.kill(…)"`.
- **`CLAUDE.md:176`:** „Alle Haken prüft `tests/haken.test.mjs`“ stimmt nicht, `session-start.sh` hat keinen Fall. Einen kleinen Fall anlegen oder den Satz ändern.
- **Takt des `technik-pruefer` widerspricht sich:** STATUS.md:58 sagt „etwa alle drei Merges“. `CLAUDE.md:117`, `docs/helfer-einsatzplan.md:25` und `/nach-merge` Schritt 6 sagen „nach jedem Merge, höchstens einmal am Tag“. Vereinheitlichen.
- **BACKLOG.md:408-409 ist veraltet:**
  - B1 ist bis auf den „kleinen Befehl“ erledigt (`commit`, `commitAmEnde`, `gebaut`, `zeiten-verlauf.jsonl`).
  - B2 ist für die zwei Tierspiele erledigt (`tests/tier-fallen-muster.test.mjs`).
- **Pilot des `schluss-pruefer` endet mit #123** (`CLAUDE.md:129`: drei PRs ab #120, also #120, #121, #123). STATUS.md:63 nennt nur den Spieltester-Pilot. Die Entscheidung mit dem Nutzer als offene Frage eintragen. Meine Empfehlung ist, ihn zu behalten: Laut CHANGELOG hatte er in #121 14 eigene Funde, dazu D1 bis D4 im Tier-PR.
- **`/weiter` SKILL.md:23:** `pnpm run check` nach einem Playwright-Update ohne „im Hintergrund, `timeout: 7200000`“. Der Wächter fängt es ab, kostet aber eine Runde.
- **`schluss-pruefer.md:18`:** „eine einzelne Browser-Suite“ sollte heißen: nur `--suite ci <name>`. Große Suiten erbittet er von Claude; ein zweiter Browserlauf neben einem Beleg-Lauf belastet den Rechner.

### Geprüft und in Ordnung

- **`settings.json`:** Alle sechs Haken sind eingetragen (Start, Nachricht, drei Bash-Wächter, Stop). `session-start.sh` ist ausführbar (100755).
- **Live in dieser Sitzung:**
  - Mit `true || <befehl>` (führt nichts aus) halten Prozess-, Langprüfungs- und Push-Wächter an, auch bei mir als Helfer.
  - Node 24 ist ohne `export` aktiv, und `.session-start.sha256` stimmt.
- **Haken-Tests:** `node --import ./scripts/test-runtime.mjs --test tests/haken.test.mjs` im wt: 7 von 7 grün (9,7 s).
- **Unterlagen gegen die drei Bash-Wächter:** 99 Befehle aus CLAUDE.md, STATUS.md, Fehlerliste, Einsatzplan, allen Helfern und Kurzbefehlen geprobt.
  - Angehalten wurden nur gewollte Fälle (lange Läufe im Vordergrund, Verbotsbeispiele, bloßes `git push`) und Platzhalter wie `<name>` (als Umleitung gelesen).
  - Kein echter Fehlalarm. Das `/vorschau`-Rezept, `git stash push`, `git worktree add` und der `gh api`-Merge mit Squash gehen durch.
- **Prozess-Wächter, rund 30 weitere Formen:** Gewollt angehalten werden u. a. `kill -9 $$`, `env -i pkill`, `sh -lc "kill \$(pgrep x)"`, `xargs -a datei kill` und Prozessgruppen.
- **Helfer:** In allen 11 Dateien passen Modell und Stufe zu `CLAUDE.md` und zum Einsatzplan. Alle haben „Aus Fehlern lernen“. Keine Modell-Ausnahme ist offen.
  - `schluss-pruefer.md:29` (Squash) passt zu STATUS.md:39.
  - `schluss-pruefer.md:31` (Laufprotokoll) passt zu `tests/browser/run.mjs:160-175`.
- **Repository (`gh api`):** Squash erlaubt, Text-Voreinstellung `COMMIT_MESSAGES` (wie STATUS sagt).
- **Arbeitsordner:** Nebenordner und Hauptordner ohne ungesicherte Dateien, keine nur lokalen Commits.

### Nicht geprüft

- `pnpm test`, Lint und Typen auf 3b7a979. Bewusst nicht gestartet, um die laufenden Beleg-Suiten nicht zu bremsen; die CI macht es.
- Ob `pnpm exec vite preview` beim Beenden auch vite beendet.
- Ob Claude Code Haken-Einstellungen mitten in der Sitzung neu einliest. Belegt ist nur, dass die Haken-Dateien aus dem Hauptordner kommen.
- `pnpm outdated` und `pnpm audit`: stehen im Bericht von heute früh.

### Ideen

1. **Beleg-Befehl mit Übertrag** (Rest von BACKLOG B1, dazu M2):
   - `node scripts/belege.mjs` zeigt für HEAD, welche Suiten grün belegt sind.
   - Ältere Läufe zählen mit, wenn seitdem nur Unterlagen, Haken oder Unit-Tests geändert wurden; der Befehl nennt den Commit des Laufs.
   - Anlass: heute 3b7a979 gegen a0dd6d7. Sonst entweder über eine Stunde neu laufen lassen oder eine Ausnahme von Hand.
   - Aufwand etwa 45 Minuten. PR-Text, `schluss-pruefer` und `/nach-merge` nehmen ihn.
2. **Haken-Tests im selben Prozess, Umschreibungen automatisch:**
   - Jeder Wächter liefert eine reine Prüffunktion. Der Test erzeugt zu jedem „soll anhalten“-Fall alle Formen mit jedem Vorsatz aus `befehl-teile.mjs`, mit Pfad, `bash -c` und Klammern.
   - Anlass: Drei Runden Umschreibungsfunde in einem PR (N1 bis N4, D3, D4; Fehlerliste Zeile 55). Heute startet jeder Fall einen eigenen Node-Prozess (9,7 s).
   - Aufwand etwa 1 Stunde, danach unter 1 s Laufzeit.
   - Abraten würde ich von einem vollständigen Shell-Leser als neues Paket.

### Für meine Anleitung

1. Ein Hinweis fehlt: Haken und Helfer laufen aus dem Hauptordner. Bei Arbeit im Nebenordner beide Stände vergleichen und live mit `true || <befehl>` proben; das führt nichts aus.
2. Die zwei Vorschläge von heute früh fehlen noch:
   - Hinweis auf die Umgebungs-Haken in `~/.claude/launcher-settings.json`.
   - CI-Dauer mit `gh run view <id> --json jobs` lesen.
