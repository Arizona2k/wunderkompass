# Bauplan: Werkzeug-PRs „Werkbank und Prüfwahl“ (02.12.2026)

Schritt 2 der Reihenfolge vom 01.12.2026 (`STATUS.md`, „Nächster Schritt“). Inhalt: BACKLOG, Abschnitt „Werkzeug-PR „Werkbank und Prüfwahl““, ganz (Nutzer, 02.12.2026: nicht kürzen). Kein neuer Entwurf nötig: Was hineinkommt, ist im BACKLOG beschlossen; hier steht, wie es gebaut und aufgeteilt wird.

## Entscheidung: mehrere PRs nacheinander

Nutzer, 02.12.2026, 23:42 Uhr: „wenn du willst können wir auch teilen“. Claude teilt, weil
- kleinere Diffs gründlicher geprüft werden (der Schluss-Prüfer liest jeden Diff ganz),
- die Reparatur der CI-Installation sofort allen weiteren Läufen hilft,
- nur der Teil „Weniger Papier“ (gekürzte `CLAUDE.md`) auf den Blick des Nutzers vor dem Merge wartet, nicht alles andere.

Es kommt alles, nichts wird gekürzt. Reihenfolge:

| PR | Inhalt (BACKLOG-Punkte) | Wartet auf den Nutzer? |
|---|---|---|
| **A „CI-Installation und Wächter“** | Installation in der CI (langsamer Spiegel mitten im Lauf, „Paketspiegel: hängende Einzelpakete“); Unit-Tests vor dem Push; Wächter für Modell- und Suitennamen; Platzhalter `#NNN`; Unterlagen-Wächter als Unit-Test; Messwerte des Nachtrags zu PR #135 | nein (stehendes „ok“) |
| **B „Testhilfen und Prüfwahl“** | `tasteAuf` mit Sperrklinke und `QA_TASTEN_PAUSE_MS`, Rennen in `learning-tasks`, `fokusNachAntwort` mit Raum, Probe „Enter gedrückt halten“; `passSchliessen` in allen Suiten mit `oeffner` und Unit-Test; `auditUiView` als eigene Suite im Satz `ci`; Tastatur-Suche mit mehreren Treffern; Prüfwahl nach Diff (`tests/browser/abdeckung.mjs`, `scripts/belege.mjs`, `run.mjs --liste --enthaelt`); Zweck und Build-Kennung im Laufprotokoll; `--jobs 2` mit längster Suite zuerst; Vollprüfung kürzer | nein |
| **C „Fallen-Werkbank“** | `scripts/tier-fallen/anwenden.mjs` und `messen.mjs`, `pnpm run fallen:probe`, Tests F2 und F4, freie Fallen je Tier und Stufe, `/textrunde` angepasst | nein |
| **D „Weniger Papier, gleiche Strenge“** | `CLAUDE.md` auf etwa die Hälfte mit Liste „alte Regel → wo sie jetzt steht“; neue Regel nur mit Prüfung; ein Bericht je PR und Archiv; „10 von 10“ in `/pruefen`, `/nach-merge` und im PR-Text; Ideen-Sammlung mit Deckel 30 und Unit-Test; Messwerte für Inhalts-PRs | **ja**: alt und neu nebeneinander vor dem Merge |
| Pakete | kleinere Updates (React, Vite, Tailwind, motion, radix-ui, lucide-react), je ein Commit mit `pnpm run check`, Alter vorher prüfen | nein; im PR B oder eigener PR |
| Alte Remote-Branches | Liste aus Name und SHA nach `docs/archiv/`, der Nutzer löscht in GitHub | **ja**: nur nach OK des Nutzers (BACKLOG); Frage kommt mit PR D |

Jeder PR geht durch Prüfkette, `code-pruefer` (bei Haken und Skripten), `schluss-pruefer`, CI samt Engine-Schnellprüfung, 10 von 10, Merge mit dem stehenden „ok“, `/nach-merge`. Der nächste PR beginnt nach dem Merge des vorigen auf frischem Stand von `test-live` (gleicher Branch der Sitzung, neu aufgesetzt).

## PR A im Einzelnen

### A1 Installation in der CI: langsamer Spiegel mitten im Lauf

**Heute** (`scripts/ci-browser.sh`): erst das Spiegel-Rennen (`scripts/ci-paketspiegel.sh`), dann `playwright install --with-deps`. Playwright ruft darin `apt-get update && apt-get install -y --no-install-recommends <Pakete>` auf (`playwright-core/lib/coreBundle.js`, `installDependenciesLinux`). Wir sehen nicht hinein und können nichts abbrechen oder wechseln.

**Ausfallarten** (Lehre der Fehlerliste: alle durchgehen und sagen, was nicht abgedeckt ist):

| Ausfall | Beleg | Heute | Neu |
|---|---|---|---|
| Spiegel tot beim Start | 01.12., 14:17 UTC | Rennen | Rennen (bleibt) |
| Einzelner Abruf steht | 01.12., Firefox-Job 142898188768 (je rund 21 s „Ign“) | apt wartet, dann Ersatz | `Acquire::http::Timeout` und `Acquire::https::Timeout` 10 s (apt.conf(5): gilt für Verbindung und Datenpause, bricht laufende Abrufe nicht ab), dann nimmt apt den Ersatz-Spiegel |
| Ein Spiegel wird mitten im Lauf langsam | 02.12., Pflicht-Check auf `936628c` (rund 57 kB/s) und WebKit auf `ffebf4b` (60 bis 75 kB/s) | nichts, Schritt läuft in seine Grenze | Herunterladen getrennt vom Installieren; ein Tempo-Wächter misst alle 10 s, wie viel in den letzten 60 s ankam; unter 500 kB/s bricht er das Herunterladen ab, tauscht die Priorität der beiden Spiegel und beginnt neu (fertige Pakete bleiben liegen) |
| Beide Spiegel langsam | nicht gleichzeitig belegt (am 02.12. eine Stunde auseinander) | nichts | Paketcache: Ist er für dieses Runner-Image und diese Playwright-Version da, braucht die Installation gar keinen Spiegel |
| Paketcache fehlt (neues Runner-Image) oder passt nicht | – | – | Netzweg wie oben; Warnung in der Zusammenfassung |
| Playwright-Server für die Browser selbst langsam | Lauf 257 (über eine Stunde, Ursache unbekannt) | Schrittgrenze | unverändert (nicht abgedeckt, kein neuer Beleg); Schrittgrenzen bleiben |

**Neu, Ablauf in jedem Job** (`scripts/ci-browser.sh <browser> …`, Logik in neuem `scripts/ci-systempakete.sh`):
1. Paketcache wiederherstellen (`actions/cache/restore` v6.1.0, Schlüssel `wk-apt-<ImageOS>-<ImageVersion>-pw<Playwright-Version>`; nur genauer Treffer zählt).
2. **Treffer:** Paketlisten und Pakete aus dem Cache an ihren Platz, fehlende Pakete ermitteln (`playwright install-deps --dry-run <browser>`, Zeilen unter „Missing system dependencies“), `apt-get install --no-download` (kein Netz). Scheitert das, weiter mit 3.
3. **Netzweg:** Spiegel-Rennen, apt-Grenzen setzen, `apt-get update` (mit Tempo-Wächter), fehlende Pakete ermitteln, `apt-get install --download-only` (mit Tempo-Wächter und Spiegeltausch, höchstens drei Versuche, der letzte ohne Abbruch), dann `apt-get install --no-download`.
4. `playwright install <browser>` (nur die Browser, ohne Systempakete).
5. Probe: `playwright install-deps --dry-run <browser>` muss „All system dependencies are installed.“ melden, sonst rot. So fällt auch auf, wenn die Ausgabe von Playwright sich ändert.
6. Dauer, Weg (Cache oder Netz), Spiegeltausch und Tempo in die Zusammenfassung; Warnung ab 3 Minuten wie bisher.

**Paketcache anlegen:** neuer Workflow `.github/workflows/paketcache.yml` (Push nach `test-live`, täglich, von Hand). Job „anlegen“: Ist der Schlüssel schon da (`lookup-only`), nichts tun; sonst Netzweg nur bis „herunterladen“ für Chromium, Firefox und WebKit zusammen, Listen und Pakete in den Cache-Ordner, `actions/cache/save`. Job „probe“ (je Browser-Satz der Jobs: `chromium webkit`, `chromium`, `firefox`, `webkit`): Cache wiederherstellen und ohne Netz installieren, Schritt 5 als Beweis. Warum ein eigener Workflow: Caches aus PR-Läufen sieht nur derselbe PR; Caches von `test-live` (Standardbranch) sehen alle PRs. PR-Läufe speichern darum nicht (sonst füllen sie die 10 GB und verdrängen den Cache von `test-live`).

**Sicherheit:** Der Cache gehört dem Repository; Läufe aus Forks können ihn nicht schreiben. Die Paketlisten im Cache stammen aus einem `apt-get update` mit Signaturprüfung, apt prüft die Pakete gegen die Prüfsummen der Listen.

**Tests ohne Netz** (`tests/ci-paketspiegel.test.mjs`, Muster wie bisher: falsche `curl`, `pnpm`, dazu `sudo` und `apt-get` im `PATH`): Treffer ohne Netz; Treffer, aber `--no-download` scheitert → Netzweg; langsamer erster Spiegel → Tausch, zweiter Versuch fertig; beide langsam → dritter Versuch ohne Abbruch; Abbruch durch die Schrittgrenze meldet Dauer; Probe in Schritt 5 rot, wenn etwas fehlt; Parser für die Ausgabe von `--dry-run` gegen die echte Playwright-Ausgabe (echtes `playwright install-deps --dry-run` mit einem falschen `apt-get`, das „Inst …“-Zeilen ausgibt; ändert Playwright das Format, wird der Test rot). Jeder Fall wird einmal gegen das Skript ohne seine Korrektur geprobt.

**Belegt wird in der CI:** Der erste Lauf im PR nimmt den Netzweg (Cache gibt es erst nach dem Merge). Den Trefferweg belegt ein Handstart von `paketcache.yml` auf dem Branch (Job „probe“ liest den Cache, den Job „anlegen“ im selben Ref gerade gespeichert hat).

### A2 Unit-Tests vor dem Push

Der Push-Wächter lässt `pnpm test` laufen, wenn ungepushte Commits etwas außerhalb von `docs/` und Markdown-Dateien ändern; je Tree-SHA nur einmal (Ergebnis in `.qa-output/unit-tests/<tree>.json`). Eigene Frist 150 s (gewöhnlich 16 bis 20 s); läuft sie ab oder ist `pnpm test` rot, hält er an. Frist des Hakens in `.claude/settings.json` 240 s, damit der Haken nie an der Frist von Claude Code endet (dort ist nicht gesichert, dass ein abgelaufener Haken anhält). Ohne `node_modules` entfällt der Schritt wie beim Lint. Geprüft wird der Stand der Arbeitskopie nur, wenn sie zum Commit passt (`git status --porcelain` leer und `HEAD` gleich der Quelle des Pushs); sonst ein eigener Hinweis statt eines falschen Ergebnisses.

### A3 Wächter für Modell- und Suitennamen

- Push-Wächter: Betreffzeilen ungepushter Commits ohne Modellnamen (`fable|opus|sonnet|haiku`, ganze Wörter, ohne Groß- und Kleinschreibung; die Abschlusszeile `Co-Authored-By` steht nicht in der Betreffzeile).
- Neu: Bei `gh api … /pulls` (anlegen oder ändern) und bei Kommentaren (`…/issues/<n>/comments`, `…/pulls/<n>/reviews`) liest ein Wächter die Dateien hinter `-F title=@…` und `-F body=@…`: keine Modellnamen; jedes `--suite ci|full|smoke <namen>` nur mit Namen aus `tests/browser/suites.mjs`. Text direkt auf der Befehlszeile (`-f body=…`) hält er an (Regel in `CLAUDE.md`: Texte immer als Datei).
- `schluss-pruefer.md` Punkt 7: Modellnamen auch im CHANGELOG.

### A4 Platzhalter für die PR-Nummer

Neue Schreibweise `PR #NNN` in CHANGELOG, STATUS und BACKLOG, solange es den PR noch nicht gibt. Der Beleg-Wächter hält Merge und Auto-Merge an, solange `#NNN` in einer dieser Dateien im Stand der PR-SHA steht (`git grep` auf die SHA, nach `git fetch` des Kopfs). Fälle zuerst in `tests/haken.test.mjs`.

### A5 Unterlagen-Wächter als Unit-Test

`tests/unterlagen.test.mjs`: Jedes `pnpm run <x>` gibt es in `package.json`; jedes `--suite <satz> <namen>` nennt Suiten aus `suites.mjs`; jeder Repo-Pfad in Backticks gibt es (Dateien und Ordner; Platzhalter mit `<…>`, `*` oder `…` und Pfade mit „(geplant)“ in derselben Zeile zählen nicht). Geprüft werden `CLAUDE.md`, `STATUS.md`, `.claude/agents/*.md`, `.claude/skills/*/SKILL.md`. Zweiter Teil: Jeder Bericht in `docs/entwurf/`, dessen Entscheidungstabelle eine Zeile mit „BACKLOG“ hat, ist in `BACKLOG.md` verlinkt; heute fehlende Links werden im selben PR ergänzt.

### A6 Messwerte

*Dauer* des Unterlagen-PR „Nachtrag zu PR #135“ (PR #136) im CHANGELOG nachtragen (`STATUS.md`, „Messwerte offen“).

### Was prüft wer

| Teil | Prüfung |
|---|---|
| A1 | `tests/ci-paketspiegel.test.mjs` (in `pnpm test`); echte Läufe in der CI des PR und Handstart von `paketcache.yml` |
| A2 bis A4 | `tests/haken.test.mjs` mit Gegenproben gegen den Haken ohne Korrektur; Mutationsprobe vor dem PR |
| A5 | `tests/unterlagen.test.mjs` (in `pnpm test`) |
| ganz | `pnpm run check`; `code-pruefer` (Haken, Skripte, Workflow), `schluss-pruefer` |

Browser-Suiten ändern sich in PR A nicht.
