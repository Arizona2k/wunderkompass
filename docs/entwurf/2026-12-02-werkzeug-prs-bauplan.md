# Bauplan: Werkzeug-PRs „Werkbank und Prüfwahl“ (02.12.2026, nachgeführt 03.12.2026)

Schritt 2 der Reihenfolge vom 01.12.2026 (`STATUS.md`, „Nächster Schritt“). Inhalt: BACKLOG, Abschnitt „Werkzeug-PR „Werkbank und Prüfwahl““, ganz (Nutzer, 02.12.2026: nicht kürzen). Kein neuer Entwurf nötig: Was hineinkommt, ist im BACKLOG beschlossen; hier steht, wie es gebaut und aufgeteilt wird. Geprüft von `technik-pruefer` ([Bericht](2026-12-02-werkzeug-bauplan-technik.md)) und `code-pruefer` ([Bericht](2026-12-02-werkzeug-bauplan-codepruefung.md)); was daraus wurde, steht unten unter „Prüfungen des Bauplans“. Den fertigen Code von A1 prüfte der `code-pruefer` noch einmal ([Bericht](2026-12-03-werkzeug-a1-codepruefung.md)); Entscheidungen unter „Code-Prüfung am Code von A1“. Nach dem Merge von A1 dachte der `technik-pruefer` voraus ([Bericht](2026-12-03-technik-vorausdenken-a1.md)); seine Vorschläge stehen unten in A2, B1 und D, die Entscheidungen im Bericht unter „Was daraus wurde“.

## Entscheidung: mehrere PRs nacheinander

Nutzer, 02.12.2026, 23:42 Uhr: „wenn du willst können wir auch teilen“. Claude teilt, weil
- kleinere Diffs gründlicher geprüft werden (der Schluss-Prüfer liest jeden Diff ganz),
- die Reparatur der CI-Installation sofort allen weiteren Läufen hilft,
- nur der Teil „Weniger Papier“ (gekürzte `CLAUDE.md`) auf den Blick des Nutzers vor dem Merge wartet, nicht alles andere.

Nach beiden Prüfungen (Technik-Prüfung H2 und H7) wurde feiner geteilt. Es kommt alles, nichts wird gekürzt. Reihenfolge:

| PR | Inhalt (BACKLOG-Punkte) | Wartet auf den Nutzer? |
|---|---|---|
| **A1 „Browser-Pakete aus dem eigenen Cache“** | Installation in der CI (langsamer Spiegel mitten im Lauf, „Paketspiegel: hängende Einzelpakete“); Messwerte des Nachtrags zu PR #135 (früher A6, mit A1 erledigt) | nein (stehendes „ok“) |
| **A2 „Wächter“** | Unit-Tests vor dem Push; Wächter für Modell- und Suitennamen; Platzhalter `#NNN`; Unterlagen-Wächter als Unit-Test; Gegenproben im Repository und Weg im Job sichtbar (A2 bis A6 unten, mit den Korrekturen) | nein |
| **E „Arbeitssystem-Paket“** | BACKLOG, „Arbeitssystem-Paket nach dem Tier-PR“: Lücken des Push-Wächters (`cd`, `$(which git)`, Heredoc, Leerzeichen nur im Merge, Lint im Nebenordner), `git/refs`, D4 (PID-Suche über `ps`, `ss`, `lsof`), Haken-Tests im selben Prozess | nein |
| **B1 „Testhilfen“** | `--jobs 2` mit längster Suite zuerst (gleich am Anfang, spart in B selbst Zeit); `tasteAuf` mit Sperrklinke und `QA_TASTEN_PAUSE_MS` (Gegenprobe mit dem alten Stand von `spielAusDialog` und Bremse, Pause im Stresslauf von `/pruefen`, Liste der Fokuswege als Kommentar, Satz in `CLAUDE.md`; ändert sich die App bei `event.repeat`, gilt „alle Wege prüfen“), Rennen in `learning-tasks`, `fokusNachAntwort` mit Raum, Probe „Enter gedrückt halten“; `passSchliessen` in allen Suiten mit `oeffner` und Unit-Test; `auditUiView` als eigene Suite im Satz `ci`; Tastatur-Suche mit mehreren Treffern; einmal die Vollprüfung von Hand (`workflow_dispatch`), weil ihre neuen Cache-Schritte noch nie liefen und B1 viele Suiten ändert (Vorausdenken A1, 7) | nein |
| **B2 „Prüfwahl“** | Prüfwahl nach Diff (`tests/browser/abdeckung.mjs`, `scripts/belege.mjs`, `run.mjs --liste --enthaelt`); Skript für rote Läufe ohne Gegenprobe; Zweck und Build-Kennung im Laufprotokoll (Build-Kennung nur im selben Ordner vergleichen); Vollprüfung kürzer; Idee „Wer prüft das?“ im BACKLOG streichen, sobald die Prüfwahl steht | nein |
| **C „Fallen-Werkbank“** | `scripts/tier-fallen/anwenden.mjs` und `messen.mjs`, `pnpm run fallen:probe`, Tests F2 und F4, freie Fallen je Tier und Stufe; `/textrunde` angepasst (Tor, dritte Runde als Skriptlauf, Messtabelle, Rundenzahl). Den Verweis aus `CLAUDE.md` Punkt 4 schreibt C; D übernimmt ihn in die gekürzte Fassung | nein |
| **D „Weniger Papier, gleiche Strenge“** | `CLAUDE.md` auf etwa die Hälfte mit Liste „alte Regel → wo sie jetzt steht“; neue Regel nur mit Prüfung; ein Bericht je PR und Archiv (Links aus `BACKLOG.md` nachziehen); „10 von 10“ in `/pruefen`, `/nach-merge` und im PR-Text; Ideen-Sammlung mit Deckel 30 und Unit-Test; Messwerte mit *Prüfrunden* und *Helferaufträgen nach Modell* für alle PRs (Modell-Prüfung, 07.12.2026: Messgrundlage für die Stufen der Helfer); Satz „Helfer melden Ideen nur mit konkretem Nutzen“; `docs/fehler-nicht-wiederholen.md` kürzen und deckeln: je Eintrag eine Zeile mit Auslöser und Gegenmittel, Verlauf ins Archiv, Abschnitte nach Fach, Deckel von etwa 40 kB als Unit-Test, kein Gegenmittel und kein Test fällt weg (Vorausdenken A1, 6) | **ja**: alt und neu nebeneinander vor dem Merge |
| **Pakete** | kleinere Updates (React, Vite, Tailwind, motion, radix-ui, lucide-react), je ein Commit mit `pnpm run check`, Alter vorher prüfen; Playwright 1.65.2 ab etwa 08.12.2026 (ändert den Schlüssel des Paketcaches und probt so gleich das Neuanlegen) | nein |
| Alte Remote-Branches | Liste aus Name und SHA nach `docs/archiv/`, der Nutzer löscht in GitHub | **ja**: nur nach OK des Nutzers (BACKLOG); Frage kommt mit PR D |

Jeder PR geht durch Prüfkette, `code-pruefer` (bei Haken und Skripten), `schluss-pruefer`, CI samt Engine-Schnellprüfung, 10 von 10, Merge mit dem stehenden „ok“, `/nach-merge`. Der nächste PR beginnt nach dem Merge des vorigen auf frischem Stand von `test-live` (gleicher Branch der Sitzung, neu aufgesetzt). Danach kommt Umbau-Schritt 3 „Hülle“.

## PR A1: Browser-Pakete aus dem eigenen Cache (so gebaut)

**Vorher** (`scripts/ci-browser.sh`): erst das Spiegel-Rennen (`scripts/ci-paketspiegel.sh`), dann `playwright install --with-deps`. Playwright ruft darin `apt-get update && apt-get install -y --no-install-recommends <Pakete>` auf (`playwright-core/lib/coreBundle.js`, `installDependenciesLinux`). Wir sahen nicht hinein und konnten nichts abbrechen oder wechseln.

**Ausfallarten** (Lehre der Fehlerliste: alle durchgehen und sagen, was nicht abgedeckt ist):

| Ausfall | Beleg | Vorher | Jetzt |
|---|---|---|---|
| Spiegel tot beim Start | 01.12., 14:17 UTC | Rennen | Rennen (bleibt) |
| Einzelner Abruf steht | 01.12., Firefox-Job 142898188768 (je rund 21 s „Ign“) | apt wartet, dann Ersatz | `Acquire::http::Timeout` und `Acquire::https::Timeout` 10 s auf der Befehlszeile (gilt für Verbindung und Datenpause, nicht für die Gesamtzeit; die Einstellungen stehen zu Beginn im Log), dann nimmt apt den Ersatz-Spiegel |
| Ein Spiegel wird mitten im Lauf langsam | 02.12., Pflicht-Check auf `936628c` (rund 57 kB/s) und WebKit auf `ffebf4b` (60 bis 75 kB/s) | nichts, Schritt läuft in seine Grenze | Paketlisten und Herunterladen getrennt vom Installieren, beide mit Tempo-Wächter: misst die empfangenen Bytes (`/proc/net/dev`) und sieht alle 0,2 s nach, ob der Schritt fertig ist; kamen in den letzten 60 s weniger als 200 kB/s, bricht er ab (TERM, dann KILL an apt-get, nie an `sudo`), tauscht die beiden Spiegel und beginnt neu; fertige Pakete bleiben liegen; höchstens drei Versuche, der dritte ohne Abbruch über den Spiegel mit dem besseren gemessenen Tempo |
| Beide Spiegel langsam | nicht gleichzeitig belegt (am 02.12. eine Stunde auseinander) | nichts | Paketcache: Passt er zu Runner-Image, Playwright-Version und Skript, braucht die Installation gar keinen Spiegel |
| Cache-Dienst langsam beim Herunterladen | – | – | `SEGMENT_DOWNLOAD_TIMEOUT_MINS: 2`: Steht ein Teilstück 2 Minuten, gibt `actions/cache` mit Warnung auf, und es geht über das Netz weiter |
| Cache-Dienst antwortet nicht auf die Abfrage | – | – | **nicht abgedeckt**: Die Abfrage nach dem Eintrag fragt bis zu fünfmal, jede Anfrage wartet bis zu 3 Minuten (`actions/cache` v6.1.0; die Teilstück-Grenze gilt dafür nicht). Die Schrittgrenze von 5 Minuten macht den Schritt dann rot; Lauf neu starten. Dieselbe Abhängigkeit hat jeder Job schon über `setup-node` (`cache: pnpm`, ohne Schrittgrenze). Eine Ausnahme mit `continue-on-error` hieße, die Regel des Pflicht-Checks zu lockern, und bräuchte das OK des Nutzers (Code-Prüfung am Code, W4) |
| Phased Update: der anlegende und der nutzende Rechner wählen verschiedene Versionen | – | – | `APT::Get::Always-Include-Phased-Updates "true"` in der apt.conf des Caches: Die Wahl hängt nicht mehr an der machine-id (Code-Prüfung am Code, S3; nicht gemessen) |
| Paketcache fehlt (neues Runner-Image) oder passt nicht | – | – | Netzweg wie oben; scheitert die Installation aus dem Cache, ebenfalls Netzweg, mit Warnung |
| Kein Cache und beide Spiegel langsam | – | – | **nicht abgedeckt**: rot an der Schrittgrenze (der dritte Versuch braucht bei rund 60 kB/s rund 40 Minuten) |
| Playwright ändert die Ausgabe von `install-deps --dry-run` | – | – | Der eigene Weg scheitert verständlich (Exit 3), `scripts/ci-browser.sh` fällt mit Warnung auf `playwright install --with-deps` zurück; der Unit-Test mit dem echten Playwright und der strenge Job „probe“ werden rot |
| Playwright-Server für die Browser selbst langsam | Lauf 257 (über eine Stunde, Ursache unbekannt) | Schrittgrenze | unverändert (nicht abgedeckt, kein neuer Beleg); Idee „Browser selbst auch aus dem Cache“ im BACKLOG |

**Ablauf in jedem Browser-Job** (`.github/workflows/quality.yml`, alle drei Jobs):
1. Schritt „Schlüssel des Paketcaches“: `bash scripts/ci-systempakete.sh --schluessel` liefert `wk-apt-<ImageOS>-<ImageVersion>-<RUNNER_ARCH>-pw<Playwright-Version>-s<Prüfsumme über Skript und paketcache.yml, 8 Zeichen>`.
2. Schritt „Paketcache holen“ (`actions/cache/restore` v6.1.0, Ordner `~/.cache/wk-apt`, nur genauer Treffer).
3. `bash scripts/ci-browser.sh <browser> …` ruft `scripts/ci-systempakete.sh` auf (startet sich selbst als root neu, damit apt-get direktes Kind ist):
   - **Treffer** (`WK_PAKETCACHE_TREFFER=true`): apt liest Listen und Pakete per `APT_CONFIG` aus dem Cache-Ordner (`/var/lib/apt/lists` bleibt unberührt), fehlende Pakete aus `playwright install-deps --dry-run <browser>` (nur die Überschrift „Missing system dependencies (N):“ mit passender Zahl gilt, sonst Exit 3), dann `apt-get install --no-download --no-install-recommends`. Scheitert das: Warnung, Netzweg.
   - **Netzweg:** Spiegel-Rennen, `apt-get update` mit Tempo-Wächter, fehlende Pakete ermitteln, `apt-get install --download-only` mit Tempo-Wächter, dann `--no-download`.
   - **Probe:** `playwright install-deps --dry-run <browser>` muss „All system dependencies are installed.“ melden.
   - Scheitert der eigene Weg, installiert `scripts/ci-browser.sh` wie früher mit `playwright install --with-deps`, mit Warnung („Eigener Weg für die Systempakete scheiterte …“). Danach `playwright install <browser>` (nur die Browser).
4. Dauer, Weg (Cache oder Netz), Spiegeltausch und Tempo in die Zusammenfassung; Warnung ab 3 Minuten wie bisher.

**Paketcache anlegen** (`.github/workflows/paketcache.yml`): Auslöser Push nach `test-live`, alle 6 Stunden (neue Runner-Images kommen schrittweise), PRs nach `test-live`, die eine Eingabe des Schlüssels ändern (Skript, Workflow, `package.json`), und Handstart. Job „anlegen“: Ist der Schlüssel schon da (`lookup-only`), nichts tun; sonst Netzweg bis „herunterladen“ für alle Browser, dann **Gegenprobe ohne Netz** je Browser-Satz der Jobs (`chromium webkit`, `chromium`, `firefox`, `webkit`); gespeichert wird nur bei Grün. Job „probe“ (nur bei neu angelegtem Cache, je Browser-Satz auf einem frischen Rechner): Cache holen (`fail-on-cache-miss`) und mit `--nur-cache` installieren, ohne Netzweg und ohne Rückfall; hat der Rechner ein anderes Runner-Image als der anlegende, entfällt die Probe mit Hinweis. Warum ein eigener Workflow: Caches von `test-live` (Standardbranch) sehen alle PRs, Caches aus einem PR-Lauf nur derselbe PR. Die Browser-Jobs in `quality.yml` speichern darum nicht.

**Sicherheit:** Läufe aus Forks speichern Caches nur im Bereich ihres eigenen PR, nicht in dem von `test-live`. Die Listen im Cache stammen aus einem `apt-get update` mit Signaturprüfung; zurückgespielte Listen prüft apt nicht neu gegen die Signatur, und Pakete, die schon im Paketordner liegen, prüft apt nur nach der Größe, nicht nach der Prüfsumme (im Container belegt, 03.12.2026: ein `.deb` mit einem geänderten Byte und gleicher Größe gab apt ohne Warnung an dpkg weiter; nur das kaputte Archiv ließ dpkg scheitern; Frage der Schlussprüfung). Das Vertrauen hängt also ganz am Bereich, aus dem der Cache stammt: Den von `test-live` beschreiben nur Läufe mit Code, der schon auf `test-live` liegt.

**Tests ohne Netz** (`tests/ci-systempakete.test.mjs`, in `pnpm test`; Ersatzprogramme für `sudo`, `apt-get`, `pnpm`, `curl` im `PATH`): Cache-Treffer; Treffer, aber `--no-download` scheitert → Netzweg; langsamer erster Spiegel → Tausch; beide langsam → dritter Versuch über den schnelleren; Fehler beim Herunterladen; rote Probe; Schlüssel; Rückfall in `scripts/ci-browser.sh`; Ausgabe von Playwright nicht verstanden (auch: Zahl in der Überschrift passt nicht); echte Playwright-Ausgabe mit falschem apt-get; Tempo-Wächter wartet bei schnellem Schritt keinen ganzen Takt; Schlüssel ändert sich, wenn sich `paketcache.yml` ändert; Phased Updates in der apt.conf des Caches; ein gesunder Download, der länger dauert als das Fenster, wird nicht abgebrochen; `anlegen` leert alte Pakete und Listen. Die Workflows liest ein kleiner Leser in Jobs und Schritte; vier Tests prüfen: jede `steps.<id>.outputs`- und `needs.<job>.outputs`-Angabe hat ihr Ziel; Browser-Sätze, Fassung von `actions/cache` und Ordner sind überall gleich; jeder Browser-Job holt den Cache vor der Installation mit Schritt- und Teilstück-Grenze und gibt `cache-hit` weiter; `paketcache.yml` hat alle Auslöser (auch für jede Eingabe des Schlüssels), schaut mit `lookup-only` nach, speichert nur Neues unter demselben Schlüssel und probt streng (`fail-on-cache-miss`, `--nur-cache`). `tests/ci-paketspiegel.test.mjs` prüft nur noch das Spiegel-Rennen.

**Belegt vor dem PR:**
- Gegenprobe der Tests: 15 absichtliche Fehler im Skript, danach alle rot (eine Lücke gefunden und mit einem Test geschlossen: Zahlenvergleich im Parser). Nach der Code-Prüfung am Code wiederholt (W2): erst dreimal unverändert grün, dann 18 absichtliche Fehler in Skript und Workflows (dazu neu: Schlüssel nur über das Skript, Phased-Zeile fehlt, Auslöser `package.json` fehlt); jeder machte genau den Test rot, der dafür gedacht ist (18 von 18). Nicht erkannt werden können `chown` und der Neustart als root (als root im Container ohne Wirkung); beides belegt erst der Lauf auf GitHub. Nach der Schlussprüfung (B2: der Workflow-Test prüfte Namen, nicht Wirkung; 15 von 16 Fehlern des `schluss-pruefer` blieben grün) ein dritter Durchgang: dreimal unverändert grün, dann 34 absichtliche Fehler, darunter die 16 des `schluss-pruefer` (falsche Schritt-`id`, gelöschte Auslöser, gelöschte strenge Schalter und Zeitgrenzen, falscher Ordner, falsche Einheit im Tempo-Wächter, `anlegen` ohne Leeren). 33 machten genau den Test rot, der dafür gedacht ist; grün blieb nur die bekannte Lücke `tauschen` ohne `|| return 0` (`awk` scheitert dort nur bei einem Schreibfehler auf der Platte, ein Test bräuchte ein falsches `awk`).
- Echte Probe im Container (Ubuntu 24.04, apt 2.8.4): Cache anlegen mit echtem apt, Gegenprobe ohne Netz, dann Pakete entfernen und unter `unshare -n` (ohne Netz) aus dem Cache zurückholen; `/var/lib/apt/lists` unberührt. Die Probe fand, dass jeder Schritt mit Tempo-Wächter mindestens einen ganzen Takt (10 s) dauerte; behoben (Nachsehen alle 0,2 s), WebKit-Satz von 1:20 auf 15,7 s.

**Belegt in der CI des PR:** Der PR ändert Skript und Workflow, also läuft `paketcache.yml` im PR: „anlegen“ (Netzweg, Gegenprobe) und „probe“ (Trefferweg auf frischen Rechnern). Die Browser-Jobs in `quality.yml` nehmen beim ersten Lauf den Netzweg; ab dem nächsten Push sehen sie den Cache dieses PR und nehmen den Trefferweg. Ein Handstart auf dem Branch zeigte das nicht: Er sieht den Bereich des PR (`refs/pull/N/merge`) nicht (Code-Prüfung am Code, S1). Erster Lauf auf `771e55b`: „anlegen“ grün auf Runner-Image `20261129.29.1`; von vier Proben lief nur `chromium webkit`, drei landeten auf dem älteren Image `20261122.23.1` und entfielen; alle drei Quality-Jobs liefen ebenfalls auf dem älteren Image und nahmen den Netzweg (im WebKit-Job schlug der Tempo-Wächter echt an: 104 kB/s über 60 s, Tausch, danach 137 MB in 28 s). GitHub verteilte das neue Image gerade schrittweise. Den Trefferweg zeigt erst ein Lauf, der auf dem Image des Caches landet ([Schlussprüfung](2026-12-03-werkzeug-a1-schlusspruefung.md), B1).

## PR A2: Wächter (Plan mit den Korrekturen der Prüfungen)

### A2 Unit-Tests vor dem Push

- Der Push-Wächter lässt die Unit-Tests **immer** laufen, auch bei reinen Unterlagen-Commits: A5 und D lesen Markdown-Dateien.
- Geprüft wird der Stand des Commits, nicht die Arbeitskopie: `git archive <quelle> | tar -x` in einen Wegwerf-Ordner, dort `git init -q && git add -A` (für `git ls-files` in `hover.test.mjs`), `node_modules` verlinkt; gemessen 0,6 s plus 1,1 s. Ohne `node_modules` im Ordner wird das des Hauptordners genommen (Nebenordner).
- Nur wenn `package.json` mit `scripts.test` im Stand der Quelle liegt (`git show <quelle>:package.json`); keine Umgebungsvariable als Rekursionssperre.
- Laufzeit wie in der CI: `/opt/node24/bin/node`, wenn es den Ordner gibt; Merker je Tree-SHA und Node-Version, nur grüne Ergebnisse (`.qa-output/unit-tests/<tree>-<node>.json`).
- Eigene Prozessgruppe (`spawn` mit `detached`, Abbruch über `process.kill(-pid)`), damit keine Enkelprozesse als Waisen weiterlaufen.
- Frist 150 s für den ganzen Haken (Git-Prüfungen, Lint, Tests, auch mehrere Quellen); Frist des Hakens in `.claude/settings.json` 240 s; `tests/haken.test.mjs` (Fristen-Fall) bekommt `'push-waechter.mjs': 240`.
- Rote Tests halten an, außer die Betreffzeile endet mit „(Zwischenstand, Tests rot)“: Dann geht der Push durch, mit Meldung. So bleiben Zwischenstände sicherbar.
- Überschreitet der Haken seine eigene Frist von 150 s, hält er mit Exit 2 an (nicht still durchlassen); Fall „länger als die Frist → anhalten“ in `tests/haken.test.mjs`. Was Claude Code tut, wenn ein Haken die Frist aus `.claude/settings.json` überschreitet, ist **geprobt** (07.12.2026, Claude Code 2.1.337, `claude -p` in Wegwerf-Ordnern): Er lässt den Befehl **still durch**. Haken für Bash mit Frist 3 s und `sleep 8; exit 2`: Der Befehl lief, keine Warnung. Gegenprobe mit Frist 20 s und `sleep 1; exit 2`: angehalten. Darum braucht jeder Haken, der anhalten soll, eine eigene Frist mit Exit 2, sicher unter der Frist in den Einstellungen; der Push-Wächter hat dort heute keine eigene Angabe (BACKLOG, „Push-Wächter, aus der Schlussprüfung Fleisch-Paket 1“, Frage 1 zur Frist: damit erledigt und dort eingetragen; Vorausdenken A1, 2b). Der Beleg-Wächter (höchstens drei Abfragen zu je 15 s, Frist 120 s) ist sicher; sein Kommentar „nicht geprüft“ wird in A2 nachgeführt.
- Die Zeittests aus `tests/ci-systempakete.test.mjs` (Grenze 4000 ms) laufen dann bei jedem Push mit, oft neben einer Prüfkette im Hintergrund: vor dem Bau dreimal unter Last messen; reicht der Abstand nicht, die Grenze mit Beleg anpassen, statt Fehlalarme mit „(Zwischenstand, Tests rot)“ zu umgehen (Vorausdenken A1, 2c).
- **Gebaut** (07.12.2026): Probe 2c gemessen, dreimal während einer Prüfkette im Hintergrund (Last bis 2,71 auf 4 Kernen): der Zeittest brauchte 514 bis 554 ms bei 4000 ms Grenze; der Abstand reicht, die Grenze bleibt. Ein Hinweis bei Exit 0 erreicht Claude als `additionalContext` (`hookSpecificOutput`, geprobt mit Claude Code 2.1.337); so meldet der Wächter „übersprungen“ und durchgelassene Zwischenstände. Der echte Haken brauchte beim ersten Push 30,1 s für alle Unit-Tests. `tests/haken.test.mjs` prüft: ohne `node_modules` Hinweis, Node wie in der CI auch aus einem anderen Node heraus, Merker je Baum, Nebenordner, roter Commit bei grüner Arbeitskopie und umgekehrt, rote Läufe ohne Merker, Zwischenstand nur am Ende der Betreffzeile, offener Enkel nach dem Lauf, geerbtes `GIT_INDEX_FILE`, eigene Frist samt Aufräumen. Gegenprobe: 16 absichtliche Fehler in `tests/gegenproben/haken.mjs` (Lauf `node scripts/gegenprobe.mjs haken`); mit dem A3-Teil zusammen 31 von 31 erkannt, je genau vom erwarteten Test (dreimal unverändert grün, 27,6 bis 29,4 s).

### A3 Wächter für Modell- und Suitennamen

- Push-Wächter: Betreffzeilen ungepushter Commits ohne Modellnamen (`fable|opus|sonnet|haiku`, ganze Wörter, ohne Groß- und Kleinschreibung). Die Stopp-Meldung sagt, wie man umschreibt („Haiku“ kann in Inhalten vorkommen).
- Neue Hakendatei für Texte an GitHub; den gh-Leser (`ghApi`, `pfadLesen`, `GH_BEFEHLE`, Kurzschalter) nutzt sie gemeinsam mit dem Beleg-Wächter aus `befehl-teile.mjs`. Eintrag in `SOLL` (`tests/haken.test.mjs`), `.claude/settings.json` und in der Haken-Tabelle von `CLAUDE.md`.
- Erfasst jeden schreibenden Aufruf unter `repos/*/*/(pulls|issues)` mit Feld `title` oder `body` (auch `PATCH …/issues/<n>`, Kommentare und Reviews). Gelesen werden die Dateien hinter `-F title=@…` und `-F body=@…`: nur absolute Pfade; `@-`, `--input` und `$` im Pfad halten an, ebenso eine Datei, die fehlt oder im selben Aufruf geschrieben wird. Text direkt auf der Befehlszeile hält an.
- Inhalt: keine Modellnamen; Suitennamen in `--suite <satz> <namen>` nur, wenn `node tests/browser/run.mjs --suite <satz> --liste <namen>` sie kennt (Namen gelten je Satz).
- Modellnamen im CHANGELOG als Unit-Test (Linkziele ausgenommen), nicht als Satz in einer Anleitung.
- Kopfzeilen der Helfer als Unit-Test: `model:` und `effort:` in `.claude/agents/*.md` gleich der Tabelle in `CLAUDE.md` (Spalte „Modell / Stufe“, ohne den Zusatz zum Phasenende) und dem Einsatzplan. Gegenprobe: eine geänderte Stufe und ein fehlendes `effort:` werden beide rot ([Modell-Prüfung](2026-12-07-modell-pruefung-helfer.md), Idee 2).
- Wortlaut „Schlüssel in `suites.mjs`“ in `CLAUDE.md`, Fehlerliste und Anleitungen auf „Name in `SUITES`“ ändern.
- **Gebaut** (07.12.2026): Push-Wächter prüft die Betreffzeilen (Liste der Namen in `befehl-teile.mjs`, gemeinsam mit dem Text-Wächter; dorthin zog auch der gh-Leser aus dem Beleg-Wächter). Neuer Haken `.claude/hooks/text-waechter.mjs` mit `scripts/suiten-im-text.mjs` (liest nur Code in Backticks und Codeblöcken, fragt `run.mjs --liste` je Satz); er nimmt auch `commit_title` und `commit_message` eines Squash-Merge und verschachtelte Felder wie `comments[][body]` mit. Beim Bau gefunden: Der vorgeschriebene Text eines Squash-Merge endet mit „Co-Authored-By: …“ samt Modellnamen; nur diese Zeile, nur am Zeilenanfang und nur in `commit_message` ist ausgenommen. `tests/unterlagen.test.mjs` (Grundstock für A5) prüft den CHANGELOG ohne Linkziele und die Kopfzeilen aller elf Helfer gegen `CLAUDE.md` und den Einsatzplan. Wortlaut „Name in `SUITES`, gültig für den genannten Satz“ in Fehlerliste, `code-pruefer` und `schluss-pruefer` (dort auch `--suite <satz> --liste` statt fest `full`); `CLAUDE.md` selbst hatte den alten Wortlaut nicht. Gegenproben: `tests/gegenproben/haken.mjs` (A3-Teil) und `tests/gegenproben/unterlagen.mjs` (5 von 5 erkannt); die beiden Einträge zur Ausnahme der Abschlusszeile (überall statt nur in `commit_message`, irgendwo statt am Zeilenanfang) 2 von 2. Das Werkzeug lässt je Fehler nur die erwarteten Tests laufen und prüft vorher jede Auswahl einmal unverändert.

### A4 Platzhalter für die PR-Nummer

Neue Schreibweise `PR #NNN` in CHANGELOG, STATUS und BACKLOG, solange es den PR noch nicht gibt. Der Beleg-Wächter hält Merge und Auto-Merge an, solange der PR eine **neue** Zeile mit `#NNN` in eine dieser Dateien bringt; die Beschreibung der Regel selbst steht schon in der Basis und zählt nicht. Die neuen Zeilen liest der Haken lokal (`git diff <basis>...<sha> -- CHANGELOG.md STATUS.md BACKLOG.md`), nicht aus dem Feld `patch` von `…/pulls/<n>/files`: GitHub gibt dort nur 30 Dateien je Seite und lässt `patch` bei langen Zeilen ganz weg (belegt an PR #135: 60 Dateien, `patch` fehlt bei `app/globals.css`); der Wächter ließe dann still durch (Vorausdenken A1, 2a). Fehlt der Stand lokal: anhalten. Geht es doch über die API, dann alle Seiten, und ein fehlendes `patch` bei diesen drei Dateien heißt „anhalten“. Das Zeitbudget des Hakens wird neu gerechnet (heute „höchstens drei Anfragen“ in 120 s). Fälle zuerst in `tests/haken.test.mjs`: Zeile schon in der Basis (frei), neue Zeile (anhalten), Merge von `test-live` in den Branch (frei).

### A5 Unterlagen-Wächter als Unit-Test

`tests/unterlagen.test.mjs` prüft `CLAUDE.md`, `STATUS.md`, `.claude/agents/*.md`, `.claude/skills/*/SKILL.md`:
- jedes `pnpm run <x>` gibt es in `package.json`;
- jedes `--suite <satz> <namen>` und jeder Name in Backticks direkt nach „Suite“ oder „Suiten“ ist im Satz bekannt;
- Pfade in Backticks nach den gemessenen Regeln des `code-pruefer` (V9): Pfad mit `/`, dessen erster Teil oben in Git liegt, muss es geben, sonst nur mit festem erstem Teil (ignorierte Ordner, `claude`, `origin`, `vorschau`, `#…` und vier Einzelfälle); `/name` braucht `.claude/skills/<name>/` (eingebaute Befehle auf einer Liste); ein Dateiname ohne Ordner muss in `git ls-files` vorkommen; Platzhalter und Zeilen mit „(geplant)“ oder „(Scratchpad)“ zählen nicht. Die vier heutigen Funde werden im selben PR behoben.
- Teil 2: Jeder Bericht in `docs/entwurf/` mit einer Tabelle mit Spalte „Entscheidung“ und einer Zeile mit „BACKLOG“ ist in `BACKLOG.md` verlinkt, und Links aus `BACKLOG.md` führen zu vorhandenen Dateien; fehlende Links werden im selben PR ergänzt.
- Teil 3: Jeder Bericht in `docs/entwurf/` mit einem Abschnitt „Für meine Anleitung“ oder „Ideen“, der nicht „keine“ sagt, hat einen Abschnitt „Was daraus wurde“, und darin steht zu jedem dieser Vorschläge eine Zeile (Vorausdenken A1, 5: zwei Vorschläge des `technik-pruefer` waren nicht angekommen). Ältere Berichte ohne diesen Abschnitt stehen auf einer festen Liste, die nur schrumpft. Jede Zeile „übernommen“ nennt Datei und ein suchbares Stichwort, und der Test sucht es dort (Schlussprüfung des Nachführ-PR, Idee 2: Eine Zeile sagte „übernommen“, der Satz fehlte).

### A6 Gegenproben im Repository und Weg im Job sichtbar

- `scripts/gegenprobe.mjs` mit Listen `tests/gegenproben/<testdatei>.mjs` (Datei, alt, neu, erwarteter Test): erst dreimal der unveränderte Stand, dann jede Fehlerzeile; gemeldet wird nur „vom erwarteten Test erkannt“. Vorlage: die Gegenprobe aus A1 ([Skript und Ergebnis](2026-12-03-werkzeug-a1-gegenproben/README.md)). Prüfer tragen ihre Fehler dort ein; die Liste wächst nur, ein Unit-Test hält die Kennungen fest. Nicht in `pnpm test` (34 Fehler brauchen rund 5 Minuten). A2 bis A5 nutzen es gleich für ihre eigenen Gegenproben (Vorausdenken A1, 3).
- `scripts/ci-browser.sh` meldet den Weg als Hinweis: `::notice title=Paketcache::<ImageVersion>: aus dem Cache` oder `… über das Netz`, mit Testfall. Die Datei geht nicht in den Schlüssel ein, also kein neuer Cache und kein neuer Wettlauf. Dann zeigt ein Aufruf über die Hinweise aller Jobs eines Commits Image und Weg, und das Zählen der Treffer (`STATUS.md`) geht in Sekunden (Vorausdenken A1, 4).
- **Nachlese aus der Messung** ([`code-pruefer` mit `xhigh` am alten Stand von A1](2026-12-07-messung-code-pruefer-xhigh-a1.md), am Stand `f8f27ff` nachgesehen), klein und im selben PR:
  - Größe des Cache-Archivs im Job melden und ab 230 MB warnen. Heute sind es 183 MB (zwei Teilstücke zu 128 MB, je bis zu 2 Minuten). Über 256 MB reicht die Zeitgrenze von 5 Minuten (`quality.yml`, drei Cache-Schritte) nicht mehr, und ein langsamer Cache-Dienst macht dann den Pflicht-Check rot. Wird die Warnung nicht gebaut: Grenze auf 7 Minuten.
  - Scheitert `node -p` beim Schlüssel (`scripts/ci-systempakete.sh:44`), weiter über das Netz statt rot (Rückfall-Schlüssel, der nie trifft), mit Testfall.
  - In `paketcache.yml` Schlüssel und „Schon angelegt?“ vor `pnpm install` stellen; bei einem Treffer spart das je Lauf die Paketinstallation.
  - Testfall: `stoppen` beendet den Prozess wirklich.
  - Rechnung des Tempo-Wächters ohne Uhr testen: Tempo und Fenster-Versatz als kleine Funktion mit festen Zählerständen (Schlussprüfung des Nachführ-PR, Idee 1). Erster Eintrag der Gegenproben-Liste: `stand[n - 2]` statt `stand[n - 1 - FENSTER]` (misst einen Takt, teilt durch das ganze Fenster); heute bleibt damit die ganze Datei grün (K6).
  - Kommentare nachführen: Gegenprobe (`scripts/ci-systempakete.sh:289`; den Beweis für jeden Satz liefert die Probe-Matrix auf frischen Rechnern) und `tests/browser-suites.test.mjs:397`.

### Was prüft wer

| Teil | Prüfung |
|---|---|
| A1 | `tests/ci-systempakete.test.mjs` und `tests/ci-paketspiegel.test.mjs` (in `pnpm test`), Gegenprobe, echte Probe im Container, `paketcache.yml` und die Browser-Jobs in der CI des PR |
| A2 bis A4 | `tests/haken.test.mjs` mit Gegenproben gegen den Haken ohne Korrektur; Mutationsprobe vor dem PR |
| A5 | `tests/unterlagen.test.mjs` (in `pnpm test`) |
| A6 | Unit-Test der Kennungen in `tests/gegenproben/`, ein Lauf von `scripts/gegenprobe.mjs` über alle Listen; Testfall für den Hinweis in `ci-browser.sh` |
| je PR | `pnpm run check`; `code-pruefer` (Haken, Skripte, Workflow), `schluss-pruefer` |

Browser-Suiten ändern sich in A1 und A2 nicht.

## Prüfungen des Bauplans

| Befund | Entscheidung |
|---|---|
| Technik V1 / Code (nicht geprüft): Handstart von `paketcache.yml` geht erst, wenn die Datei auf `test-live` liegt | übernommen: `pull_request`-Auslöser mit `paths`; der Trefferweg ist im PR selbst belegt |
| Technik V2: falscher Cache bliebe bis zum nächsten Runner-Image | übernommen: Prüfsumme des Skripts im Schlüssel, Gegenprobe vor dem Speichern |
| Technik V3: zwei Zeilen fehlten in der Ausfalltabelle | übernommen (Cache-Dienst hängt; kein Cache und beide Spiegel langsam). Teil „`continue-on-error`“ abgelehnt: Der Pflicht-Check verbietet es (`tests/browser-suites.test.mjs`); stattdessen Teilstück-Grenze 2 Minuten und Schrittgrenze 5 Minuten |
| Technik V4: 500 kB/s kann fälschlich abbrechen | Grenze auf 200 kB/s gesenkt, Bewertung erst nach vollem Fenster, dritter Versuch über den schnelleren Spiegel. Prognose aus der Restgröße abgelehnt: zu aufwendig, ein Fehlalarm kostet nur einen Spiegeltausch |
| Technik V5 / Code V3: Verhalten von `--dry-run` | übernommen: nur Überschrift mit Zahl zählt, sonst Exit 3; immer `--no-install-recommends` |
| Code V1: `du` als Benutzer, `kill` an `sudo`, Listen nach `/var/lib/apt/lists` | übernommen: Bytes aus `/proc/net/dev`, Neustart als root, nie SIGKILL an `sudo` (Kommentar an `stoppen`), `APT_CONFIG` in den Cache-Ordner |
| Code V2: Rückfall widerspricht „sonst rot“ | Rückfall bleibt mit Warnung; Wächter sind der Unit-Test mit dem echten Playwright und der strenge Job „probe“. Ohne Rückfall würde eine geänderte Ausgabe jeden PR rot machen |
| Code H1: halbe Downloads werden nicht fortgesetzt | Kommentar berichtigt: fertige Pakete bleiben liegen, halbe beginnen neu |
| Code H2: `set -e` in Funktionen mit `||` | übernommen: jeder Schritt mit eigenem `|| return`; Fehlerliste „Shell-Fallen in CI-Skripten“ |
| Technik H3: Sicherheit genauer | übernommen (Abschnitt „Sicherheit“) |
| Technik H4: apt-Einstellungen ins Log | übernommen |
| Technik H5: alle 6 Stunden | übernommen |
| Technik H6: kurze Takte in den Tests | übernommen; dazu ein Test mit echtem Verhältnis von Takt und Dauer (die kurzen Takte hatten die 10 s je Schritt verdeckt) |
| Technik H7: A1 allein, B teilen, Pakete eigener PR | übernommen (Tabelle oben) |
| Technik H1: fehlende Einzelheiten in B bis D | übernommen (Tabelle oben) |
| Technik H2: Arbeitssystem-Paket in keinem PR | übernommen: PR E nach A2 |
| Technik V6 bis V9, H10 / Code V4 bis V6 (A2) | übernommen (Abschnitt A2) |
| Technik V12, H8 / Code V7, V8 (A3) | übernommen (Abschnitt A3) |
| Technik V10 / Code B1 (A4 sperrt jeden Merge) | übernommen: nur neue Zeilen aus dem PR zählen |
| Technik V11, H9 / Code V9 (A5) | übernommen: gemessene Regeln, Teil 2 nur mit Spalte „Entscheidung“, Suitennamen auch in Prosa |
| Idee: Browser selbst auch cachen | BACKLOG, Ideen-Sammlung |

## Code-Prüfung am Code von A1 (03.12.2026)

| Befund | Entscheidung |
|---|---|
| W1: Zeittest wackelt (`SECONDS` zählt ganze Sekunden) | behoben in `81312ba` (`0:0[01]`), danach sechsmal grün |
| W2: Gegenprobe zählte Exit 1 statt des erwarteten Tests | wiederholt: erst dreimal unverändert grün, dann je absichtlichem Fehler der Test, der rot werden muss (Ergebnis unter „Belegt vor dem PR“); Satz in der Fehlerliste und in der Anleitung des `code-pruefer` |
| W3: Schlüssel kennt `paketcache.yml` nicht | übernommen: Prüfsumme über Skript und `paketcache.yml`; Test, dass sich der Schlüssel mit `paketcache.yml` ändert; Fehlerliste „Cache-Schlüssel ohne alle Eingaben“ |
| W4: hängende Abfrage beim Cache-Dienst macht den Schritt rot | Regel bleibt, kein `continue-on-error`: Jeder Job hängt über `setup-node` (`cache: pnpm`) schon am selben Dienst, die Schrittgrenze von 5 Minuten begrenzt den Schaden, ein Neustart behebt es. In der Ausfalltabelle als „nicht abgedeckt“; die Ausnahme in der Regel legt Claude dem Nutzer als Möglichkeit vor (sie lockert eine Prüfregel, CLAUDE.md, Git (b)) |
| S1: sudo-Neustart, `chown`, `_apt` erst auf GitHub belegbar | belegt der Lauf von `paketcache.yml` im PR; den Trefferweg in `quality.yml` zeigt der nächste Push in den PR, nicht ein Handstart |
| S2: rote Probe hält einen schlechten Cache nicht auf | BACKLOG (Ideen-Sammlung): zweistufiger Schlüssel (Idee 1). Kein PR wird dadurch rot, der Netzweg bleibt |
| S3: Phased Updates | übernommen: `APT::Get::Always-Include-Phased-Updates "true"` in der apt.conf des Caches (apt 2.8.4 im Container nimmt die Einstellung an); Test prüft die Zeile |
| K1: `tauschen` ohne `|| return` | übernommen (`|| return 0`: ohne Tausch geht es mit der alten Liste weiter). `ci-paketspiegel.sh` läuft im Netzweg mit `set -e` und ist nicht betroffen |
| K2: Bauplan nannte 12 Zeichen | berichtigt (8) |
| K3: Zeilen über 150 Zeichen, verrutschter Umbruch | berichtigt |
| Idee 2: `package.json` in die Auslöser von `paketcache.yml` | übernommen; Test prüft, dass jede Eingabe des Schlüssels den Workflow auslöst |
| Für meine Anleitung 1 und 2 | übernommen in `.claude/agents/code-pruefer.md` |

## Schlussprüfung von A1 (03.12.2026)

Ergebnis „bereit mit kleinen Punkten“, nichts blockierend. Bericht und Entscheidungen je Befund: [Schlussprüfung A1](2026-12-03-werkzeug-a1-schlusspruefung.md). Kurz: Workflow-Tests prüfen jetzt die Wirkung (B2, Gegenprobe oben unter „Belegt vor dem PR“), Texte berichtigt (B3), der Trefferweg in `quality.yml` wird am nächsten Lauf belegt oder ausdrücklich „nicht belegt“ genannt (B1), die Frage zur Prüfsumme ist im Container geklärt (Abschnitt „Sicherheit“).
