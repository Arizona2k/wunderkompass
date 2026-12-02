# Code-Prüfung des Werkzeug-Bauplans (02.12.2026)

Bericht des `code-pruefer` zum [Bauplan](2026-12-02-werkzeug-prs-bauplan.md), wörtlich gesichert. Was daraus wurde, steht im Bauplan unter „Prüfungen des Bauplans“.

## Ergebnis
Der Plan braucht vor dem Bau noch Änderungen. A4 würde in der geplanten Form jeden Merge sperren. Bei A1 bis A3 und A5 würde der Plantext an mehreren Stellen Fehler einbauen. Bei A1 umgeht Claudes ungesicherter Entwurf im Hauptordner einige davon schon, der Plantext ist aber noch nicht nachgezogen.

Geprüfter Stand: Kopf `5cdc999` am Anfang und am Ende. Dazu ungesicherte Dateien im Hauptordner: `scripts/ci-systempakete.sh`, `tests/ci-systempakete.test.mjs`, geändertes `scripts/ci-browser.sh` und der Bericht `docs/entwurf/2026-12-02-werkzeug-bauplan-technik.md` des `technik-pruefer`. Überschneidungen mit dessen Bericht (V5, V6, V8 bis V12) nenne ich unten nur, wo ich etwas messen konnte oder etwas anders sehe.

## Befunde

### Blockierend

**B1. A4 sperrt ab dem ersten Tag jeden Merge** (Bauplan Zeile 70)
- Fall: `git grep -n '#NNN' origin/test-live -- CHANGELOG.md STATUS.md BACKLOG.md` findet schon heute `BACKLOG.md:530`, die Beschreibung der Regel selbst. Mit „`git grep` auf die SHA“ hielte der Wächter jeden PR an, auch PR A.
- Vorschlag: Nur Zeilen zählen, die der PR **hinzufügt**. Lokal heißt das `git diff <merge-base>...<sha> -- CHANGELOG.md STATUS.md BACKLOG.md`, über GitHub reicht eine Anfrage an `…/pulls/<n>/files` (Feld `patch`).
  - Das ist robuster als „außerhalb von Backticks“ (V10 im Technik-Bericht): Eine Beschreibung der Regel kann auch ohne Backticks geschrieben sein.
- Ist die SHA lokal nicht da: erst `git fetch origin pull/<n>/head`, sonst anhalten.
- Zeitbudget beachten: `beleg-waechter.mjs:48-50` rechnet mit „höchstens drei Anfragen“ in 120 s. Eine vierte Anfrage braucht eine neue Rechnung oder eine längere Frist; der Test in `tests/haken.test.mjs:610` prüft die Fristen genau.
- Fälle für den Test: die BACKLOG-Zeile steht schon in der Basis (frei), eine neue Zeile mit `PR #NNN` (anhalten), ein Merge von `test-live` in den Branch (frei).

### Vor dem Bau ändern

**V1. A1: Der Plantext würde zwei gemessene Fehler einbauen; der Entwurf umgeht sie schon**
- **`du` als normaler Benutzer:** `su nobody -c 'du -sb /var/cache/apt/archives'` meldet „cannot read directory '…/partial': Permission denied“ und **Exit 1**. `partial/` gehört `_apt` mit Rechten 0700, und genau dort liegen die Bytes, die gerade ankommen. Unter `set -euo pipefail` bräche das Skript ab, und laufende Downloads zählten nicht. Der Entwurf misst stattdessen `/proc/net/dev`; das ist richtig so.
- **sudo beenden:** gemessen im Scratchpad mit eigenem `APT_CONFIG` (Listen und Archiv dort):
  - SIGTERM an `sudo` wird weitergereicht: apt-get und die https-Methode enden, die Sperre ist frei.
  - **SIGKILL an `sudo` lässt apt-get als Waise weiterlaufen.** Es hält `archives/lock`, und der nächste Versuch endet mit „E: Could not get lock …/arch/lock. It is held by process 4194 (apt-get)“ und Exit 100.
  - SIGTERM und SIGKILL direkt an apt-get geben die Sperre frei und beenden auch die Methoden-Prozesse.
  - `--download-only` hält **nur** `archives/lock`, nicht `/var/lib/dpkg/lock` (`/proc/locks`). Ein Abbruch kann dpkg also nicht beschädigen.
  - Der Entwurf startet sich selbst als root neu, apt-get ist dort direktes Kind, und `stoppen` (TERM, dann KILL) ist damit sicher.
  - Ob der Benutzer `runner` einen root-`sudo`-Prozess überhaupt beenden darf, habe ich nicht gemessen. Der Entwurf braucht das nicht mehr.
- **Listen aus dem Cache nach `/var/lib/apt/lists` kopieren:** Dort liegen `lock` (root, 0640), `partial` (`_apt`, 0700) und `auxfiles`; `actions/cache` packt als normaler Benutzer und scheitert daran. Der Entwurf lenkt apt stattdessen per `APT_CONFIG` in den Cache-Ordner; das ist besser.
  - Die Reihenfolge stimmt so: apt liest `APT_CONFIG` zuerst, danach `apt.conf.d`, Spätere gewinnen.
- **Grenzen:** Der Plan legt sie als Datei in `/etc/apt/apt.conf.d/` an, der Entwurf mit `-o` auf der Befehlszeile.
- Vorschlag: Den Plantext (Zeilen 37, 42 bis 47 und der Auftrag) an den Entwurf anpassen. Dazu die Regel „nie SIGKILL an `sudo`“ als Kommentar an `stoppen`.

**V2. A1: Der Rückfall im Entwurf widerspricht Plan-Schritt 5 („sonst rot“)**
- `scripts/ci-browser.sh` (Entwurf) fällt bei jedem Fehler von `ci-systempakete.sh` mit nur einer Warnung auf `install --with-deps` zurück, auch wenn die Probe rot ist oder die Ausgabe nicht verstanden wird (Exit 3).
- Fall: Playwright ändert die Ausgabe von `--dry-run`. Dann nimmt jeder Lauf still den alten Weg, und der Cache wirkt nie. Das ist dasselbe Muster wie am 01.12. („Installation 6:23, fiel niemandem auf“).
- Vorschlag: Entweder den Plan ehrlich ändern („Rückfall mit Warnung“) und als Wächter den Test mit dem echten Playwright nennen (steht im Entwurf). Oder Exit 3 und eine rote Probe ohne Rückfall rot werden lassen. Der Probe-Job von `paketcache.yml` mit `--nur-cache` ist im Entwurf schon streng.

**V3. A1: Ausgabe von `--dry-run`, gemessen mit Playwright 1.65.1 und einem falschen apt-get im Scratchpad**
- „Fehlt etwas“ und „Fehler“ enden **beide mit Exit 1** auf stdout:
  - fehlt etwas: `Missing system dependencies (2):` und darunter je Paket `  libgstreamer-gl1.0-0`;
  - Fehler: `Failed to install browser dependencies` / `Error: 'apt-get install -s' exited with code 100`.
- Auf macOS und Windows (Tests auf einem Mac) gibt es **gar keine Ausgabe** und Exit 0. Ein Leser, der „keine Überschrift = nichts fehlt“ annimmt, wäre dort falsch.
- „Inst“-Zeilen enthalten auch Updates schon installierter Pakete (`Inst pkg [alt] (neu …)`).
- `fehlende()` im Entwurf deckt das richtig ab: Überschrift, Zählung, sonst Exit 3. Für den Test mit dem echten Playwright: auf anderen Systemen als Linux überspringen oder `PLAYWRIGHT_HOST_PLATFORM_OVERRIDE=ubuntu24.04-x64` setzen (`coreBundle.js:9453`; das führt zu einer „BEWARE“-Zeile auf stderr).

**V4. A2: Der Prüfstand des Commits geht billiger als gedacht; die Ausnahme bei unsauberer Arbeitskopie fällt damit weg** (Zeile 60)
- Gemessen auf `5cdc999`:
  - `git archive HEAD | tar -x` dauert 0,6 s, `git init -q && git add -A` 1,1 s;
  - `node --test` in der Kopie mit verlinktem `node_modules`: 628 von 628 grün in 25 s.
  - Damit funktioniert auch `hover.test.mjs` (`git ls-files`). Das widerspricht der Aussage in V9 des Technik-Berichts, `git archive` reiche nicht.
- Vorteile: Es gibt keine Bedingung „Arbeitskopie passt zum Commit“ und keinen „Hinweis“ mehr, bei dem offen ist, ob angehalten wird. Der Haken legt nichts in `.git/worktrees` an und wird nicht davon gestört, dass Claude gleichzeitig arbeitet.
- Dazu, wie V6 im Technik-Bericht: immer laufen lassen, nicht nur außerhalb von `docs/`. A5 liest Markdown-Dateien, also kann ein reiner Unterlagen-Commit die Tests rot machen.

**V5. A2: Der Haken liefe auf Node 22, die CI auf Node 24**
- `/proc/106/environ` (der Claude-Code-Prozess, von dem Haken erben) zeigt `PATH=…:/opt/node22/bin:…`. `CLAUDE_ENV_FILE` aus `session-start.sh` gilt nur für Bash-Befehle, nicht für Haken. `pnpm test` aus dem Haken startet also Node 22.
- Heute sind alle 628 Tests auch unter Node 22 grün (22 s), aber es wäre eine andere Laufzeit als in der CI.
- Vorschlag: `/opt/node24/bin/node` nehmen, wenn es den Ordner gibt; die Node-Version in den Schlüssel des Merkers aufnehmen (`<tree>-<node>`); nur grüne Ergebnisse merken.

**V6. A2: Rekursion, Fristen, Haken-Tests**
- Eine endlose Rekursion droht nicht.
- Wichtig ist die Bedingung „`package.json` mit `scripts.test` **im Stand der Quelle**“ (`git show <quelle>:package.json`), nicht „`node_modules` vorhanden“.
  - Fall: `tests/haken.test.mjs:207` verlinkt `node_modules` in Wegwerf-Repositorys ohne `package.json`. Dann wären die Erwartungen „exit 0“ in den Zeilen 215, 219, 221, 245 und 251 rot (wie V8 im Technik-Bericht).
- **Keine Umgebungsvariable als Rekursionssperre:** Sie würde in den `pnpm test` des Hakens vererbt, und die eigenen Testfälle des Hakens liefen dort anders als bei einem normalen `pnpm test`.
- Frist (gemessen): `spawnSync(…, {timeout: 1000})` kehrt nach 1004 ms zurück (ETIMEDOUT), auch wenn Enkelprozesse die Pipe offen halten. Der Haken hängt also nicht, anders als V9 im Technik-Bericht annimmt.
  - Die Enkelprozesse laufen aber als Waisen weiter (gemessen: zwei Node-Prozesse blieben). Darum eigene Prozessgruppe (`spawn` mit `detached`, dann `process.kill(-pid)`).
- Die 150 s sollen den **ganzen** Haken decken (Git-Prüfungen, Lint, Tests), auch Pushs mit mehreren Quellen.
- `tests/haken.test.mjs:610` muss `'push-waechter.mjs': 240` aufnehmen.

**V7. A3: Ort und Lücken des neuen gh-api-Wächters**
- **Ort:** eine eigene Datei, die den gh-Leser gemeinsam nutzt.
  - `ghApi`, `pfadLesen`, `GH_BEFEHLE` und die Kurzschalter-Logik nach `befehl-teile.mjs` exportieren, nicht kopieren (Fehlerliste, „Haken auf angenommenen Schreibweisen“).
  - In den Beleg-Wächter selbst würde ich ihn nicht legen: Dessen Fälle „frei“ in `tests/haken.test.mjs:549` (`-f body=@/tmp/dispatches.md`) und `:552` (`-f body='Merge mit …'`) würden dann rot und müssten umgebaut werden.
  - Eine neue Hakendatei braucht einen Eintrag in `SOLL` (`haken.test.mjs:587`), in `.claude/settings.json` und in der Haken-Tabelle von `CLAUDE.md`.
- **Fehlende Endpunkte:**
  - `PATCH repos/o/r/issues/<n>` (ändert Titel und Text eines PR),
  - `PATCH …/issues/comments/<id>`,
  - `…/pulls/<n>/comments`, `…/pulls/comments/<id>`,
  - `…/pulls/<n>/reviews/<id>`.
  - Einfacher: jeder schreibende Aufruf unter `repos/*/*/(pulls|issues)` mit Feld `title` oder `body`.
- **Datei zur Zeit des Hakens:** Der Haken läuft vor dem Befehl. Bei `cat > /tmp/t.md <<EOF … EOF && gh api … -F body=@/tmp/t.md` liest er die alte Datei oder gar keine. Darum anhalten, wenn die Datei fehlt oder im selben Aufruf geschrieben wird (wie die Regel für Commit und Push).
- **Pfade:** `befehlTeile` verwirft `cd`. Nur absolute Pfade annehmen. `@-`, `--input` und `$` im Pfad anhalten.
- **Modellnamen:** „Haiku“ kann in einem echten Inhalts-PR vorkommen (Japan). Die Stopp-Meldung soll sagen, wie man es umschreibt.

**V8. A3 und A5: Suitennamen sind keine „Schlüssel“**
- `tests/browser/suites.mjs:44` exportiert ein **Array** mit `{name, set}`. `Object.keys(SUITES)` liefert `0` bis `38`. Meine erste Probe fiel genau darauf herein und meldete jeden Namen als unbekannt.
- Gültig ist ein Name nur für die Stufe, unter der er steht: `--suite ci core` ist unbekannt (`run.mjs:269`).
- Vorschlag: `selectSuites` aus `run.mjs` exportieren oder `node tests/browser/run.mjs --suite <satz> --liste <namen>` aufrufen (0,44 s gemessen).
- Den Wortlaut „Schlüssel in `suites.mjs`“ in `CLAUDE.md`, in der Fehlerliste (Zeile 81) und in den Anleitungen auf „Name in `SUITES`“ ändern.

**V9. A5: Ausnahmeregel, gemessen** (Probe im Scratchpad, 19 Dateien)
- Mit „Pfad in Backticks“ allein gibt es **102 Funde**: Kurzbefehle wie `/weiter`, Branches, `dist/`, Dateinamen ohne Ordner, Regex, Systempfade.
- Vorgeschlagene Regel, nicht zu lasch:
  1. **Pfad mit `/`:** Ist der erste Teil ein Eintrag im obersten Ordner in Git, muss es den Pfad geben.
     - Sonst nur erlaubt, wenn der erste Teil auf einer festen Liste steht: von `git check-ignore` gemeldete Ordner (`dist`, `.qa-output`, `.superpowers`, `node_modules`), `claude`, `origin`, `vorschau`, `#…` (Hash-Links). Alles andere meldet.
     - Ohne diese Liste ginge ein Tippfehler wie `test/browser/run.mjs` still durch.
     - Auf der Liste fehlen dann nur 4 Einzelfälle: `playwright-core`, `karte/`, `easy/medium/hard`, `actions/cache`.
  2. **`/name`:** Es muss `.claude/skills/<name>/` geben (rund 30 Stellen, alle vorhanden). Eingebaute Befehle von Claude Code wie `/autocompact` auf eine Liste.
  3. **Dateiname ohne Ordner:** Der Name muss irgendwo in `git ls-files` vorkommen.
  4. Platzhalter `<>…*{}$|` sowie Zeilen mit „(geplant)“ oder „(Scratchpad)“ zählen nicht.
- Ergebnis mit 1 bis 4 heute: **394 Pfade geprüft, 4 Funde**: `STATUS.md:54` `scripts/rundgang/` (geplant, ohne Marke) und `spieltester.md:32/50` `server.mjs`, `treiber.mjs`, `run.sh` (Dateien im Scratchpad).
- `pnpm run <x>`: 0 Funde. `--suite`-Namen mit Stufenlogik: 0 Funde.
- Erweiterung, billig und nützlich: auch Namen in Backticks direkt nach „Suite“ oder „Suiten“ in Prosa prüfen (8 Stellen, 0 Funde). Der Fehler mit `text-geometry` stand in Prosa, nicht in einem `--suite`-Befehl.
- Teil 2 (Berichte im BACKLOG verlinkt): 44 Berichte haben eine Tabellenzeile mit „BACKLOG“, 8 davon sind nicht verlinkt. Mindestens 3 davon sind Fehlalarme: eine Zeile über die Datei `BACKLOG.md`, ein Verweis „(BACKLOG 22)“ und die Kopfzeile dieses Bauplans. Wie H9 im Technik-Bericht: nur Tabellen mit einer Spalte „Entscheidung“ zählen.

### Hinweise

- **H1. Halbe Downloads fortsetzen ist nicht belegt:** Der Kommentar von `laden()` im Entwurf sagt „setzt halbe fort“. In meiner Probe (über den Proxy des Containers) fing der zweite Versuch dieselbe Datei bei 0 an, statt bei 8,75 MB weiterzumachen. Fertige `.deb`-Dateien blieben liegen (kmod und linux-base wurden nicht neu geholt). Den Kommentar auf „fertige Pakete bleiben“ kürzen, solange es auf GitHub nicht gemessen ist.
- **H2. `set -e` gilt nicht in Funktionen, die mit `||` aufgerufen werden.** Im Entwurf zum Beispiel `installieren_aus_cache "$@" || status=$?`: Dort ist errexit für die ganze Funktion aus. Jeder Schritt braucht also ein ausdrückliches `|| return`. Der Entwurf hat das fast überall, ungeschützt sind nur `cache_nutzen` (mkdir, printf) und das abschließende `zusammenfassung`.
- **H3. `actions/cache` v6.1.0 ist belegt:** `git ls-remote https://github.com/actions/cache 'refs/tags/v6*'` liefert `55cc8345863c7cc4c66a329aec7e433d2d1c52a9` für `v6.1.0` und für `v6`. Das war im Technik-Bericht offen.
- **H4. Testentwurf:** `tests/ci-systempakete.test.mjs` ist auf dem gemischten Stand 2 von 15 grün, unter anderem weil `paketcache.yml` noch fehlt. Das ist Bauarbeit und nicht bewertet. Gut: Der Wächter misst in den Tests mit 50-ms-Takten, ein Lauf dauert 3,5 s; das passt zur 150-s-Frist aus A2.

## Geprüft und in Ordnung
- Bauplan A1 bis A6, Fehlerliste, meine Anleitung, `scripts/ci-browser.sh`, `scripts/ci-paketspiegel.sh`, `tests/ci-paketspiegel.test.mjs`, `.github/workflows/quality.yml`.
- `push-waechter.mjs`, `beleg-waechter.mjs`, `befehl-teile.mjs` (Exporte), `.claude/settings.json`, `tests/haken.test.mjs` (Push-, Lint-, Beleg- und Einstellungsfälle).
- Playwright `installDependenciesLinux` und `reportMissingDependenciesLinux` (`coreBundle.js:33769-33826`), dazu `calculatePlatform`.
- Echte Proben im Scratchpad:
  - apt-get mit Abbruch über SIGTERM und SIGKILL, direkt und über `sudo`, mit Blick auf Sperren und `partial/`;
  - `du` als `nobody`;
  - `--dry-run` mit falschem apt-get;
  - Frist von `spawnSync`;
  - Unit-Tests auf `5cdc999` sauber unter Node 22 (628 grün) und in einer Kopie aus `git archive` unter Node 24 (628 grün; Kopie mit verlinktem `node_modules`);
  - Probe der Regeln für A5 gegen alle 19 Unterlagen-Dateien.
- Der Bereich der Caches (Standardbranch gegen PR) ist im Plan richtig begründet.

## Nicht geprüft
- Ob `runner` einen root-`sudo`-Prozess beenden darf, und das Verhalten des Wächters auf einem echten GitHub-Rechner (`/proc/net/dev`, Spiegeltausch). Vorschlag: einmal mit `WK_MIN_KBS=1000000` von Hand starten, damit ein Tausch sicher passiert.
- Ob ein abgebrochenes `apt-get update` unvollständige Listen hinterlässt (nicht gemessen; nach apt-Bauweise unwahrscheinlich).
- Die Standardfrist für Haken in Claude Code (heute hat der Push-Wächter keine eigene).
- `paketcache.yml` (gibt es noch nicht) und `workflow_dispatch` auf einem Nicht-Standardbranch (V1 im Technik-Bericht).
- Den ganzen Unit-Satz auf dem gemischten Stand: Er wäre wegen der Bauarbeit nicht aussagekräftig.

## Ideen
1. **Ein gemeinsamer gh-Leser in `befehl-teile.mjs`.** Beleg-Wächter, der neue Text-Wächter und später weitere lesen `gh api` sonst je für sich. Dann reicht der Satz von Schreibweisen in `haken.test.mjs` (gebündelte Schalter, `--`, %-Kodierung, Schalterwerte wie `api`) für alle. Anlass: Fehlerliste Zeile 80 (neun Schreibweisen gingen am Wächter vorbei).
2. **A5 prüft auch Suitennamen in Prosa** („Suite `x`“), nicht nur in `--suite`-Befehlen. Gemessen sind es 8 Stellen ohne Fehlalarm. Die Fehlerklasse, die schon dreimal vorkam, lag in Prosa.

## Für meine Anleitung
1. Punkt 7 und die Fehlerliste sagen „steht als Schlüssel in `tests/browser/suites.mjs`“. `SUITES` ist ein Array mit `name` und `set`, und ein Name gilt nur innerhalb seiner Stufe. Besser: „Name in `SUITES`, für den genannten Satz gültig (`run.mjs --liste`)“.
2. Ein Satz zu Haken, die Werkzeuge starten: „Haken laufen mit dem PATH des Claude-Code-Prozesses (im Container Node 22), nicht mit dem der Bash-Befehle; vor einer Aussage über Haken `/proc/<pid>/environ` des Claude-Prozesses ansehen.“
