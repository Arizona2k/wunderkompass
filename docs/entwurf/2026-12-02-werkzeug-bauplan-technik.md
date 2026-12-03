# Technik-Prüfung des Werkzeug-Bauplans (02.12.2026)

Bericht des `technik-pruefer` zum [Bauplan](2026-12-02-werkzeug-prs-bauplan.md), wörtlich gesichert. Was daraus wurde, steht im Bauplan unter „Prüfungen des Bauplans“.

## Ergebnis
Der Bauplan ist tragfähig, und die Teilung in A bis D ist richtig. Bevor gebaut wird, sollten zwölf Stellen geändert werden, die meisten in A1 und A2. Mehrere davon würden sonst am ersten Tag fälschlich anschlagen, einige ließen eine Lücke offen. Blockierend ist nichts.

## Befunde

### Vor dem Bau ändern

**V1. A1: Der Trefferweg lässt sich vor dem Merge vermutlich nicht belegen** (`docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md:56`)
- Laut GitHub-Doku braucht `workflow_dispatch` die Workflow-Datei im Standardbranch. Das weiß ich aus der Doku, geprobt habe ich es nicht.
- `gh api …/actions/workflows` listet heute nur `quality.yml`. Ein neues `paketcache.yml` auf `claude/...` wäre dort unbekannt; ein Handstart scheitert dann wahrscheinlich mit 404.
- Dazu verlangt der Beleg-Wächter für jeden `…/dispatches`-Aufruf einen grünen Beleg (`.claude/hooks/beleg-waechter.mjs:182`), nicht nur für `quality.yml`.
- Vorschlag, eine der drei Möglichkeiten:
  - (a) `paketcache.yml` bekommt zusätzlich einen `pull_request`-Auslöser mit `paths:` (nur `paketcache.yml` und `scripts/ci-systempakete.sh`). Der PR-Lauf speichert dann einmal, klein und nur im Bereich des PR, und „probe“ liest das im selben Lauf.
  - (b) Der Probe-Job kommt als Handstart-Job in `quality.yml`.
  - (c) Ehrlich in den Plan schreiben: Der Trefferweg ist erst nach dem Merge belegt, im ersten Folge-PR.

**V2. A1: Ein falscher Cache bliebe eine Woche lang still stehen**
- Der Schlüssel `wk-apt-<ImageOS>-<ImageVersion>-pw<Version>` ändert sich nicht, wenn sich `ci-systempakete.sh` ändert. Mit `lookup-only` wird ein vorhandener Schlüssel nie neu angelegt.
- Ein fehlerhafter oder leerer Cache (zum Beispiel ohne `--no-install-recommends` gebaut, siehe V5) hält so bis zum nächsten Runner-Image. Bis dahin nimmt jeder Job den Netzweg, nur mit einer Warnung.
- Belegt: Claude kann Caches weder sehen noch löschen. `gh api …/actions/caches` und `…/actions/cache/usage` geben 403 („not permitted through this proxy“).
- Vorschlag:
  - Generationszähler oder Hash des Skripts in den Schlüssel (`…-g1`).
  - Job „anlegen“ prüft vor dem Speichern selbst: Listen aus dem Cache-Ordner zurückspielen, `apt-get install --no-download` für alle drei Browser, dann Schritt 5. Gespeichert wird nur bei Grün.

**V3. A1: In der Ausfalltabelle fehlen zwei Zeilen** (`…bauplan.md:33-40`)
- (a) **Cache-Dienst langsam oder hängt.** `actions/cache` wartet je Teilstück standardmäßig bis zu 10 Minuten (`SEGMENT_DOWNLOAD_TIMEOUT_MINS`). Der Pflicht-Check hat insgesamt 30 Minuten.
  - Vorschlag: eigener Schritt mit `timeout-minutes: 3`, `continue-on-error: true` und `SEGMENT_DOWNLOAD_TIMEOUT_MINS: 2`.
  - Schritt 1 kann ohnehin nicht „in `scripts/ci-browser.sh`“ stehen: Eine Action lässt sich aus Bash nicht aufrufen.
- (b) **Kein Cache und beide Spiegel langsam:** rot an der Schrittgrenze, nicht abgedeckt. Der dritte Versuch ohne Abbruch braucht bei rund 60 kB/s rund 40 Minuten. Das gehört nach der Fehlerliste ausdrücklich in die Tabelle.

**V4. A1: Feste Grenze von 500 kB/s kann bei gesunden Spiegeln fälschlich abbrechen**
- Die letzten 30 CI-Läufe (111 Installationsschritte, `gh api`): Median 42 s, p90 257 s, Höchstwert 1213 s. Die gedrosselten Fälle lagen bei 57 bis 75 kB/s.
- Risiko für Fehlalarm:
  - Kleine Pakete nacheinander von einem fernen Spiegel liefern legitim wenig Bytes je Minute.
  - `apt-get update` hat Phasen ohne Daten (Verarbeitung, eventuell pdiffs).
- Vorschlag:
  - Statt fester Rate eine Prognose: Die Restgröße kommt aus `apt-get install --print-uris -qq …` (Größe je Datei). Abbruch, wenn Rest durch aktuelle Rate mehr als etwa 4 Minuten ergibt.
  - Erste Bewertung erst nach vollem Fenster.
  - Für `apt-get update` eine einfache Obergrenze (etwa 90 s, dann Tausch).
  - Der dritte Versuch nimmt den Spiegel mit der besseren gemessenen Rate.
  - Bytes messen als Summe aus `archives/` und `archives/partial/`, oder über `/proc/net/dev`.

**V5. A1: `install-deps --dry-run` verhält sich anders, als der Plan annimmt**
- Geprüft in `playwright-core@1.65.1`, `lib/coreBundle.js:33769-33826`:
  - `--dry-run` ruft `apt-get install -s` auf.
  - Die „Inst“-Zeilen enthalten alle nötigen Abhängigkeiten und auch Updates schon installierter Pakete.
  - Fehlt etwas, setzt es `process.exitCode = 1`. Exit 1 kommt aber auch bei einem echten Fehler, etwa wenn `apt-get -s` an einem unbekannten Paket scheitert (leere oder veraltete Listen).
- Unter `set -euo pipefail` bricht das Skript an dieser Stelle ab.
- Vorschlag:
  - Nur die Überschrift `Missing system dependencies (N):` gilt als „fehlt“, „All system dependencies are installed.“ als fertig, alles andere als „unbestimmt“ und damit Netzweg.
  - Herunterladen und Installieren immer mit `--no-install-recommends`, sonst scheitert `--no-download` an den Empfehlungen, und jeder Treffer fällt still auf den Netzweg zurück.

**V6. A2: Die Ausnahme „nur `docs/` und `*.md`“ widerspricht A5 und D** (`…bauplan.md:60`)
- `tests/unterlagen.test.mjs` (A5) liest `CLAUDE.md`, `STATUS.md`, Anleitungen, Kurzbefehle und Berichte in `docs/entwurf/`.
- Der Deckel-Test aus D liest `BACKLOG.md`.
- Ein reiner Unterlagen-Commit kann damit `pnpm test` rot machen, und der Wächter ließe ihn durch.
- Vorschlag: immer laufen lassen, gemerkt je Tree. Die Unit-Tests brauchen in der CI 23 s.

**V7. A2: Rote Tests würden Zwischenstände sperren**
- Die Regel „Laufend sichern“ verlangt, Zwischenstände zu pushen, gerade kurz vor dem Limit. Ein absichtlich roter Testschritt (Test zuerst) könnte dann nicht gesichert werden.
- Vorschlag: eine ausdrückliche Marke in der Betreffzeile, etwa „(Zwischenstand, Tests rot)“. Dann geht der Push mit lauter Meldung durch. Den Merge hält der Beleg-Wächter ohnehin an. Satz in `/sichern`.

**V8. A2: Die vorhandenen Haken-Tests würden rot**
- `tests/haken.test.mjs:207` verlinkt `node_modules` in Wegwerf-Repositorys ohne `package.json` (die Lint-Fälle). Der neue Schritt würde dort `pnpm test` starten, und die Fälle mit „exit 0“ brächen.
- Vorschlag:
  - Nur laufen, wenn im Ordner eine `package.json` mit `scripts.test` liegt.
  - Neue Fälle mit einer Mini-`package.json`: grün, rot, und einer, der länger braucht als die Frist.

**V9. A2: Die Frist greift so nicht sicher, und eine Lücke bleibt**
- Frist:
  - `execFileSync` mit `timeout` beendet nur den direkten Kindprozess.
  - Die Unterprozesse von `node --test` halten die Ausgabe offen, der Haken hinge bis 240 s. Danach lässt Claude Code den Push durch.
  - Vorschlag: eigene Prozessgruppe (`detached`, dann `process.kill(-pid)`), Ausgabe in eine Datei statt in eine Pipe.
- Lücke:
  - „Eigener Hinweis statt Ergebnis“ bei unsauberer Arbeitskopie lässt offen, ob angehalten oder durchgelassen wird. Lässt er durch, entsteht eine Lücke.
  - Vorschlag: im temporären Worktree des Commits prüfen (`git worktree add --detach`, `node_modules` verlinkt; 1692 Dateien, rund 40 MB).
  - `git archive` reicht nicht, weil `tests/hover.test.mjs:28` `git ls-files` aufruft.
  - Das stört auch eine laufende Prüfkette nicht.
- Helfer pushen nicht. Bei `vorschau`-Pushes wird die Quelle zu `HEAD` (`push-waechter.mjs:97`), dort gibt es keine ungepushten Commits, also kostet es nichts.

**V10. A4: Der Platzhalter-Wächter würde PR A selbst sperren**
- `BACKLOG.md:530` enthält wörtlich `` `PR #NNN` ``. Auch CHANGELOG und `CLAUDE.md` werden die Regel beschreiben.
- Vorschlag: nur `#NNN` außerhalb von Backticks zählen.
- Den Stand lieber über `gh api …/contents/<datei>?ref=<sha>` lesen als mit `git fetch` im Haken.

**V11. A5: Am ersten Tag rund 26 Fehlalarme**
- Meine Probe über Backtick-Pfade im Container fand unter anderem:
  - generiert oder nicht in Git: `.qa-output/browser/`, `dist/`, `.superpowers/`;
  - gar keine Repo-Pfade: `claude/...`, `origin/test-live`, `actions/cache`, `playwright-core/lib/coreBundle.js`, `easy/medium/hard`, `karte/`;
  - geplant, aber ohne „(geplant)“: `scripts/rundgang/` in `STATUS.md`.
- Dazu `CLAUDE.md:68`: `--suite smoke|ci|full [--browser …] [suitenamen]`.
- Vorschlag:
  - Ein Pfad zählt nur, wenn sein erster Teil ein Eintrag im obersten Ordner in Git ist.
  - Was `git check-ignore` meldet, gilt als vorhanden. In der CI gibt es weder `dist/` noch `.qa-output/`.
  - `|` und `[…]` gelten als Platzhalter.
  - Suitennamen nur innerhalb derselben Code-Stelle lesen, Schalter mit Wert überspringen, gegen den genannten Satz prüfen (Logik aus `run.mjs:270`).

**V12. A3: Unklar, welcher Wächter es übernimmt, und Lücken bei den Schreibweisen**
- Der Push-Wächter endet sofort ohne `\bpush\b` (`push-waechter.mjs:200`) und sähe `gh api …/pulls` nie. Darum in den Beleg-Wächter, der `gh api` schon zerlegt.
- Streng anhalten auch bei:
  - `-f title=…` (Titel gehört ebenfalls in eine Datei);
  - `@-`, `--input`, `$VAR` im Pfad.
- Durchlassen: `PATCH` ohne Text (`state=closed`).
- Dateipfade gegen das `cwd` des Hakens lesen.
- Suitennamen nur in Code-Stellen lesen, sonst wird „`--suite ci kontrast` laufen lassen“ zu einem Fund „laufen“.

### Hinweise

**H1. Vollständigkeit.** Alle BACKLOG-Punkte (`BACKLOG.md:518-542`) haben einen PR, aber in den Zeilen zu B bis D fehlen ausdrücklich:
- `tasteAuf`:
  - Gegenprobe mit dem alten Stand von `spielAusDialog` und Bremse;
  - `QA_TASTEN_PAUSE_MS` im Stresslauf von `/pruefen`;
  - Liste der Fokuswege als Kommentar (meine Idee 2);
  - Satz in `CLAUDE.md` (S5);
  - eine mögliche App-Änderung `event.repeat`: Dann gilt „alle Wege prüfen“.
- Skript für rote Läufe ohne Gegenprobe (`:531`).
- Build-Kennung nur im selben Ordner vergleichen (`:537`).
- „`CLAUDE.md` Punkt 4 und `/textrunde` verweisen darauf“ (`:526`): Überschneidung von B und D; klären, wer das schreibt.
- Idee `BACKLOG.md:475` streichen, sobald V1 steht.
- Einzelheiten zu `/textrunde` in C (Tor, dritte Runde als Skriptlauf, Messtabelle, Rundenzahl).
- In D der Satz „Helfer melden Ideen nur mit konkretem Nutzen“.
- Nicht im BACKLOG: der Brückensatz im `schluss-pruefer` (mein Bericht zum späten Fund, Punkt 3) wird gekürzt, sobald `tasteAuf` steht.
- Je PR fehlen die Nachträge in der Fehlerliste (Zeilen 66, 68, 85, 94 von „geplant“ auf den Test) und in der Haken-Tabelle und dem CI-Absatz in `CLAUDE.md` (A2, A3, A4, `paketcache.yml`).
- Meine Berichte: V1 und V2 → B, V3 → A2, Idee 1 und 2 → B. Aus dem Bericht zum späten Fund: B2 und Punkt 2 → B, Punkt 5 → A1. Idee 1 steht nach Entscheidung in der Ideen-Sammlung (`BACKLOG.md:460`), Idee 2 in B, aber nicht genannt.

**H2. Das Arbeitssystem-Paket ist in keinem PR.** Gemeint sind `BACKLOG.md:544-560`, dazu `git/refs` (`:513`) und D4 (`:515`).
- Davon betreffen Push-Wächter und `haken.test.mjs`: `cd` (M4a), `$(which git)`, Heredoc, Leerzeichen nur im Merge (B5), Lint im Nebenordner (B4).
- Am billigsten in A, weil A dieselben Dateien öffnet. Sonst festlegen, wohin es kommt (ein PR E).

**H3. Sicherheit genauer formulieren.**
- PRs aus Forks dürfen Caches speichern, aber nur im Bereich ihres eigenen PR, nicht in dem von `test-live`.
- Zurückgespielte Listen prüft apt nicht neu gegen die Signatur. Das Vertrauen hängt am Bereich, aus dem der Cache stammt.

**H4. `Acquire::http::Timeout`.**
- Im Container (apt 2.8.4, wie Ubuntu 24.04) enthält `/usr/lib/apt/methods/http` getrennte Meldungen für „Could not connect … connection timed out“ und „Connection timed out“ (Datenpause). Das passt zur Annahme: Die Grenze gilt für die Pause zwischen Daten, nicht für die Gesamtzeit.
- Den Wortlaut von apt.conf(5) habe ich nicht gelesen (keine man-Seite im Container).
- `Acquire::Retries::Delay` gibt es: Wiederholungen mit Wartezeit verlängern einen stehenden Abruf.
- Vorschlag: im ersten Lauf `apt-config dump | grep -iE 'Retries|Timeout|Pipeline'` und die Quellen (`mirror+file`?) ins Log schreiben.

**H5. Takt des Paketcaches.** Neue Runner-Images kommen schrittweise. Ein Job einmal am Tag trifft oft das alte Image. Alle 6 Stunden mit `lookup-only` kostet fast nichts.

**H6. Laufzeit der Tests zu A1.** Die Tests des Tempo-Wächters brauchen verkürzte Zeiten über Umgebungsvariablen. Sonst wächst `pnpm test` um Minuten, und A2 hat je Push nur 150 s.

**H7. Reihenfolge und Zuschnitt.**
- A zuerst ist richtig. Die Installation wird schlechter: p90 lag bei 98 s, in den letzten 30 Läufen bei 257 s, und am 02.12. war sie zweimal rot.
- Ich würde A1 (mit A6) allein mergen und A2 bis A5 danach. A1 hängt sonst an den vielen Haken-Proben und am `code-pruefer`, und der erste Folge-PR belegt dann den Trefferweg.
- B ist am größten: Mehrere geänderte `full`-Suiten müssen einmal laufen, `journeys` allein 31 bis 44 Minuten.
  - Teilen in B1 (Testhilfen und `auditUiView`; `--jobs 2` gleich am Anfang, das spart in B selbst Zeit) und B2 (Prüfwahl, Laufprotokoll, Vollprüfung kürzer).
- Pakete als eigener PR nach A. Playwright 1.65.2 ist etwa ab 08.12. alt genug; das Update ändert den Cache-Schlüssel und probt damit gleich den neuen Weg.
- A5 vor D ist richtig, D zuletzt auch.

**H8. A3: Modellnamen im CHANGELOG als Unit-Test, nicht als Satz** (entspricht D: „Neue Regel nur mit Prüfung“). Heute stehen sie nur in Dateinamen von Links (`CHANGELOG.md:146-147`); Linkziele ausnehmen.

**H9. A5 Teil 2: „Entscheidungstabelle“ genauer fassen.**
- Meine Probe findet 8 Berichte ohne Link, darunter den Bauplan selbst und Design-Entwürfe.
- Vorschlag: nur Tabellen unter „Was daraus wurde“ oder mit einer Spalte „Entscheidung“.
- Wenn D Berichte nach `docs/archiv/` verschiebt, brechen die Links aus `BACKLOG.md` nach `docs/entwurf/`: Dann prüft A5 auch, dass diese Links funktionieren, oder D zieht sie nach.

**H10. A2 im Nebenordner ohne `node_modules`.** Der Schritt fällt dort sonst still weg. Besser das `node_modules` des Hauptordners nehmen (BACKLOG B4).

## Geprüft und in Ordnung
- Bauplan, BACKLOG-Abschnitt (`:517-560`), meine zwei Berichte samt Entscheidungstabellen, Fehlerliste.
- `scripts/ci-browser.sh`, `scripts/ci-paketspiegel.sh`, `tests/ci-paketspiegel.test.mjs` (Ersatzprogramme im `PATH`, Muster passt), `.github/workflows/quality.yml` (Grenzen: Job 30 Minuten, Installation 15 und 20 Minuten).
- Playwright-Code für `installDependenciesLinux` und `reportMissingDependenciesLinux`.
- `push-waechter.mjs`, `.claude/settings.json` (der Push-Wächter hat heute keine eigene Frist), die Erkennung von Handstarts im Beleg-Wächter, Lint-Fälle in `haken.test.mjs`.
- Bereich der Caches: Caches aus `test-live` (Standard- und Basisbranch) sehen alle PRs, Caches aus PR-Läufen nur derselbe PR. Die Begründung im Plan stimmt.
- `permissions: contents: read` reicht für `actions/cache`.
- Die Dateinamen der Listen hängen bei `mirror+file` nicht am Spiegel. Das ist plausibel, weil unser Skript `apt-mirrors.txt` umstellt und das wirkt.
- Ob der Trefferweg an veralteten Listen scheitert: Listen und Pakete sind ein gemeinsamer Schnappschuss. Darum scheitert er nicht, solange der Schlüssel das Image enthält; fehlt etwas, nimmt er den Netzweg. Das eigentliche Risiko ist V2.
- Repository öffentlich, Standardbranch `test-live`. Branch-Stand: zwei Commits über `origin/test-live` (`f419668`, `5cdc999`), passt zu „Nächster Schritt“.
- Installationsdauern aus 30 Läufen (oben).

## Nicht geprüft
- Ob es `actions/cache` v6.1.0 gibt und wie alt es ist: Der Proxy sperrt fremde Repositorys.
- Cache-Liste und -Größe: 403 auf `actions/caches` und `cache/usage`.
- Verhalten von `workflow_dispatch` bei einer Datei nur auf dem Branch: aus der Doku, nicht geprobt.
- apt-Einstellungen auf dem Runner (Retries, Pipeline-Depth) und die CI-Logs selbst.
- `pnpm outdated` und `audit`.

## Ideen
1. Im selben Cache auch `~/.cache/ms-playwright` (die Browser) ablegen, mit der Playwright-Version im Schlüssel. Dann deckt der Plan auch die letzte offene Zeile ab („Playwright-Server langsam“, Lauf 257 über eine Stunde), fast ohne Mehraufwand.
2. „Haken-Tests im selben Prozess“ (`BACKLOG.md:560`) in A ziehen. Mit A2 kostet `pnpm test` bei jedem Push Zeit; `haken.test.mjs` braucht davon 9,7 s, danach unter 1 s. Die vielen neuen Fälle aus A2 bis A4 werden dadurch billiger.

## Für meine Anleitung
1. Punkt 2: „Über den Proxy gibt es keinen Zugriff auf `actions/caches`, `actions/cache/usage` und fremde Repositorys (Versionen von Actions). Cache-Zustand und Alter von Actions stehen darum unter ‚Nicht geprüft‘, und Pläne mit Cache brauchen einen Weg, ihn ohne Löschen ungültig zu machen.“
2. Neue Auftragsart „Bauplan prüfen“: „Jeden BACKLOG-Unterpunkt Satz für Satz abhaken, auch Nebensätze (Gegenproben, Sätze in `CLAUDE.md` und Kurzbefehlen, Fehlerlisten-Zeilen, ‚ersetzt Idee X‘), und neue Wächter mit einer Probe über die heutigen Unterlagen auf Fehlalarme prüfen.“
