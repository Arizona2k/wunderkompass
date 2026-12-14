# Schlussprüfung Werkzeug-PR W (PR #151)

Bericht des `schluss-pruefer` (fable/high), ungekürzt. Pfade sind ab der Wurzel des Repositorys gekürzt, ausgedachte Dateinamen aus seinen Proben stehen ohne Backticks. Seine Proben lagen im Scratchpad und gehen mit dem Chat verloren; die Ergebnisse stehen unten. Was daraus wurde, steht am Ende.

Stufe: high. Geprüfter Kopf `2e56a297` auf `claude/lucid-dirac-aszxwo`, am Anfang und am Ende gleich. `git log 2e56a29..HEAD` ist leer, `git status` ist leer. Basis `origin/test-live` = `fd2ba32` (zugleich Merge-Basis). Eigene Proben liefen am 09.12.2026 von rund 11:26 bis 11:39 UTC; Builds und Browser-Proben erst nach dem Ende der Prüfkette.

## 1. Ergebnis

**Bereit mit kleinen Punkten:** Ein Punkt (V1, Überlauf-Messung im neuen Rundgang-Werkzeug) sollte vor dem Merge behoben werden, dazu vier Sätze im PR-Text; nichts blockiert.

## 2. Befunde

### Blockiert den Merge

Keine.

### Vor dem Merge beheben

**V1 – Der Rundgang meldet im Standardlauf keinen Überlauf.**
- **Stelle:** `scripts/rundgang/messen.mjs:41` liefert `fensterBreite: innerWidth`, Zeile 69 vergleicht `seitenBreite > fensterBreite`.
- **Ursache:** `scripts/rundgang/rundgang.mjs:123–128` setzt für Breiten bis 1024 px `isMobile: true` (außer in Firefox). Chromium vergrößert im Handy-Modus `innerWidth` mit dem Überlauf.
- **Fall:** Künstliche Seite in Chromium mit `isMobile`:

  | Fenster / Inhalt | `scrollWidth` | `innerWidth` | `clientWidth` | Meldung |
  |---|---|---|---|---|
  | 320 / 330 px | 330 | 330 | 320 | kein Überlauf |
  | 390 / 412 px | 413 | 413 | 390 | kein Überlauf |
  | 390 / 600 px | 600 | 600 | 390 | kein Überlauf |

  Chromium ohne `isMobile`, WebKit und Firefox melden den Überlauf richtig. Betroffen sind also die Standardbreiten 320, 390 und 768 px in der Standard-Engine.
- **Bekannter Fehler:** Das ist der Befund vom 21.11.2026. Seine Sperrklinke in `tests/browser-suites.test.mjs:113–125` liest nur `tests/browser/`, nicht die Werkzeuge, und ihr Muster träfe diese Schreibweise (Wert erst in ein Feld, später verglichen) auch nicht. `tests/browser/umbruch.mjs:63,71` misst richtig gegen `clientWidth`.
- **Vorschlag:**
  - `document.documentElement.clientWidth` liefern und dagegen vergleichen.
  - Ein Fall in `tests/rundgang-werkzeug.test.mjs`, oder die Sperrklinke über `browserDateien()` mit einem Muster, das `innerWidth` in Messdateien überhaupt anhält.
  - Eine Zeile in `docs/fehler-nicht-wiederholen.md`.
- **Probe:** ueberlauf.mjs im Scratchpad, Ausgabe in ueberlauf.log.

**V2 – Vier Sätze im PR-Text-Entwurf und in der Code-Prüfung stimmen nicht genau** (PR-Text-Entwurf im Scratchpad; denselben Wortlaut im CHANGELOG-Eintrag bitte mitziehen).
- **„1151 Klassenpaare“:** Die Zahl stimmt, das Wort nicht. Es sind 1151 verglichene Regelpaare: 818 Klasse gegen Klasse, 332 Element gegen Element, 1 Klasse gegen beides. Vorschlag: „1151 Regelpaare (818 Klasse gegen Klasse, 332 Element gegen Element)“.
- **„79 Paare“:** Die Zahl gilt nur ohne Klassenfilter und nur für Paare aus verschiedenen CSS-Modulen. Mit Klassenfilter sind es 0, und der Test verlangt 0. Ohne Filter über alle Regelpaare sind es 178, über verschiedene Dateien 149. Bitte die Messgröße dazuschreiben.
- **„ein Unit-Test lässt die Liste nur kürzer werden“** (`tests/fixtures/nachgeladen-paare.json`): Der Test vergleicht in beide Richtungen gegen den Ist-Stand. Er wird bei jedem neuen Paar rot. Wer das Paar dann in die Liste einträgt, macht ihn wieder grün; das Verlängern hält nur die Prüfung des Diffs auf (K9 der Code-Prüfung). Vorschlag: „wird bei jedem neuen Paar rot; die Liste verlängert nur, wer es begründet“.
- **K10 „Sperrklinken lesen die Werkzeuge“:** Das gilt für drei (`browser-tasten`, `browser-warten`, `browser-pass-schreiben`). `tests/browser-pass-lesen.test.mjs:66` und drei Tests in `tests/browser-suites.test.mjs` (Zeilen 119, 146, 169) lesen weiter nur `tests/browser/`. Entweder den Satz auf „drei“ ändern oder die vier Stellen umstellen (löst zugleich die Lücke aus V1).

### BACKLOG

- **B1 – Irreführender Hinweis bei unbenutztem Code** (`build/start-paket.ts:65–70`). Probe in einer Kopie: eine unbenutzte Datei app/tot.tsx mit einem dynamischen Import von app/tot-ziel.tsx, das eine CSS-Datei lädt. Der Build hält laut an (Exit 1, „app/tot-ziel.tsx: Das Modell lädt den Teil nach, Vite nicht“), der Schlusssatz „Erst das Modell angleichen“ zeigt aber auf die falsche Ursache. Vorschlag: Zusatz „oder die Datei ist von keinem Einstieg erreichbar“.
- **B2 – `git ls-files` und `git ls-tree` ohne `-z`** (`scripts/css-reihenfolge.mjs:93–112` und `:127`). Git gibt Dateinamen mit Umlaut in Anführungszeichen und mit Oktalfolgen aus. Der Filter `existsSync` ließe so eine Datei mit Git vermutlich still fallen, während der Weg ohne Git sie fände. Nicht geprobt; heute gibt es keine solche Datei in den Code-Ordnern.
- **B3 – Bauplan nennt noch `.kern-pass`** (`docs/entwurf/2026-12-09-huelle-bauplan.md`, Abschnitt 3a.6). Die Ansicht „Pass“ in `tests/browser/rundgang.mjs` klickt jetzt `[aria-label="Entdeckerpass öffnen"]`.

## 3. Fragen

1. **Vercel-Build:** Der PR-Branch wird bei Vercel nie gebaut (`vercel.json`: nur `test-live` und `vorschau`). Der erste echte Build mit dem neuen Abgleich läuft also erst nach dem Merge. Meine Proben ohne Git decken den Fall ab, messen Vercel aber nicht selbst. Klären: in `/nach-merge` das Build-Protokoll des ersten `test-live`-Builds ansehen (Zeile des Plugins, Exit).
2. **Runner-Hinweis nach K2:** Die rote Probe im Protokoll (smoke in Chromium, 10:40 UTC, `f2b8827+geändert`, Adresse `http://127.0.0.1:9`, 0,3 s) lief vor dem Umbau (`STAND` einmal beim Start). Die Ausgabe im Fehlerzweig (`tests/browser/run.mjs:171–180`) habe ich danach nur gelesen. Ein neuer roter Lauf hätte eine rote Zeile auf `2e56a29` ins Protokoll geschrieben. Soll ich ihn mit eigenem Ausgabeordner nachholen?
3. **Gegenproben-Satz im PR-Text:** Der Lauf des Auftraggebers (gegenproben.log, 11:19 UTC) endete mit Exit 1 (eine Lücke, `ohne-git-ungeordnet`). Danach lief nur die Liste `css-reihenfolge` neu (76 von 76), beides vor dem Commit von 11:22 UTC. Mein Lauf auf dem committeten Kopf ist grün (siehe unten). Bitte den Platzhalter GEGENPROBEN mit einem Lauf auf `2e56a29` füllen, nicht mit dem von 11:19.

## 4. Geprüft und in Ordnung

**Beleg und CI**
- `node scripts/beleg.mjs 2e56a29`: „Prüfkette grün auf 2e56a29 (lokal, 2026-12-09T11:34:11.499Z)“, Exit 0. Das Log der Prüfkette endet mit „Alle Suiten bestanden“ und `exit 0`.
- Protokoll auf `2e56a29`: Chromium 26 Suiten und WebKit 2 Suiten, keine rot, kein `commitAmEnde`. Die ältere Prüfkette auf `06f2ac3` hat `commitAmEnde` `db0cdc6` (Unterlagen-Commit während des Laufs); sie ist nicht der Beleg.
- GitHub, am Ende noch einmal abgefragt: Auf allen acht Commits mit CI (`75a0a19` bis `2e56a29`) sind „Required quality checks“ und die Engine-Schnellprüfung in Firefox und WebKit grün, die Vollprüfung ist wie vorgesehen übersprungen. Die zwei ältesten Commits (`7f884fe`, `a33ae0f`) haben keine Läufe. PR #151 ist der einzige offene PR, `mergeable_state: clean`.

**Frage 1 des Auftrags: Build ohne Git**
- `codeDateien` liefert mit Git, ohne Git im `PATH` und mit `GIT_DIR=/nonexistent` je 482 Dateien, gleich sortiert.
- Echter `vite build --outDir` im Hauptordner ohne Git im `PATH`: Exit 0, gleiche Namen wie mit Git (Einstiegsskript und Start-CSS mit denselben Hash-Namen).
- Kopie per `git archive` ohne `.git`: Build Exit 0.
- Abweichung wird laut gemeldet: In der Kopie `<` und `>` in `reihe` vertauscht, der Build hält mit Exit 1 an („Vite setzt app/science-investigation.css vor app/animal-inquiry.css, das Modell umgekehrt“).
- Der Build ruft sonst kein fremdes Programm auf.

**Frage 2 des Auftrags: Sperrklinken**
- `browserDateien()` liest `tests/browser/` mit demselben Ausdruck wie vorher (rekursiv, `.mjs`, sortiert) und dazu die Werkzeuge. Die Ausnahme `harness.mjs` ist wie vorher. `tests/browser/` hat keine Unterordner. Die drei umgestellten Sperrklinken sind mindestens so streng wie zuvor.

**Frage 3 des Auftrags: Zahlen**
- 3477 Regeln stimmt (Element 1519, Klasse 1719, beides 8, keins 231).
- 1151 verglichene Paare und 542 ohne Schlüssel stimmen (zum Wort siehe V2).
- 6 Paare in `--nachgeladen` und 17 Ansichten stimmen.
- Der Regelbestand enthält alle 43 CSS-Dateien der Code-Ordner und die Datei aus dem Ordner vendor.

**Werkzeuge**
- `--sieger origin/test-live`: „Kein Sieger wechselt, keine neue Regel verliert still“, 2,1 s.
- Gegen den bekannten Fund: `--sieger b887f05 --neu 62cead0` (PR #148 vor den Korrekturen) meldet 14 Wechsel, darunter beide späten Funde von damals (`.discovery-pair .topic-illustration figcaption` und `.science-keyed-labels .topic-diagram-label`).
- Stilvergleich ganz selbst gefahren (Build von `fd2ba32` gegen den Kopf, 11:36:55 bis 11:39:10 UTC): keine Unterschiede in 17 Ansichten bei 390 und 1440 px, Exit 0. Das deckt sich mit dem Lauf des Auftraggebers.
- Stilvergleich positiv geprobt: Eine leckende Regel `.kern-knopf{letter-spacing:.5px}` ergibt 3 Unterschiede je Ansicht in „Karte mit Foto“ und „Spiel“, Exit 1.
- Gegenproben selbst auf dem Kopf: `node scripts/gegenprobe.mjs --betroffen origin/test-live` erkennt 173 von 173, Exit 0.

**Regeln und Unterlagen**
- Kein `design-pruefer` nötig: keine App-Änderung, der Stilvergleich zeigt 0 Unterschiede.
- Keine neuen Pakete, keine Modellnamen in Betreffzeilen, PR-Text-Entwurf und CHANGELOG.
- Die im BACKLOG gestrichenen Punkte (Zeilen 273, 480–487) habe ich Satz für Satz gegen den Diff gehalten: gedeckt.
- `docs/fehler-nicht-wiederholen.md`: Zeilen 66 und 101 geändert, neue Zeile 91; der Diff wiederholt keinen Fehler von dort außer V1.
- Die Helfer-Anleitungen und `/pruefen` habe ich wortweise gelesen.
- Der Bericht des Auftraggebers in `.qa-output/stilvergleich/bericht.json` liegt nach meinen Läufen wieder unverändert dort (mit `cmp` geprüft). Kein eigener Server läuft mehr.

## 5. Nicht geprüft

- Der Build bei Vercel selbst (Frage 1).
- Der Runner-Hinweis nach K2 mit einem roten Lauf (Frage 2).
- `docs/entwurf/2026-12-09-stufen-tabelle-3b1.md` und die Zahl „52 von 52“.
- Der Diff von `STATUS.md` ist nicht ganz gelesen (ein Suchbefehl hing; ich habe ihn über seine PID beendet).
- Die Logik von `siegerBericht` nur über die Unit-Tests und den Fall PR #148, nicht mit eigenen Mutationen.
- Der Rundgang in WebKit und Firefox nur über die Ordner des Auftraggebers im Scratchpad, nicht selbst gefahren.
- Der Text des PR auf GitHub hat noch den älteren Stand (2414 Zeichen); geprüft ist der Entwurf im Scratchpad. Der CHANGELOG-Eintrag hat noch „Messwerte: … folgt“; `STATUS.md` habe ich nicht darauf gelesen, wer das nachträgt.

## Ideen

1. **Alle Datei-Leser über `browserDateien()`:** Die vier übrigen Stellen (`tests/browser-pass-lesen.test.mjs:66`, `tests/browser-suites.test.mjs:119, 146, 169`) lesen die neuen Werkzeuge nicht. Anlass ist V1: Die Sperrklinke gegen genau diesen Fehler gab es, sie sah nur die falschen Dateien.
2. **Vercel-Protokoll nach Build-Änderungen:** In `/nach-merge` bei jedem PR, der `build/` oder die Vite-Konfiguration ändert, das Protokoll des ersten Builds von `test-live` lesen. Anlass: Der neue Abgleich läuft bei Vercel erstmals nach dem Merge, und ein Abbruch dort ließe die Test-Seite still auf dem alten Stand.

## Für meine Anleitung

1. **Neue Mess-Werkzeuge an einer künstlichen Seite mit bekanntem Fehler proben**, in allen drei Engines und mit `isMobile` (Überlauf, zu kleine Tippfläche, zu kleine Schrift): Ein Werkzeug, das auf der echten Seite „nichts gefunden“ meldet, sagt nichts darüber, ob es etwas finden kann (V1).
2. **Werkzeuge mit festem Ausgabepfad:** Vor einer eigenen Probe die vorhandene Ausgabe ins Scratchpad sichern und danach zurücklegen, mit `cmp` belegt (`scripts/stilvergleich.mjs` schreibt immer nach `.qa-output/stilvergleich/bericht.json`).

## Was daraus wurde

Entschieden von Claude am 09.12.2026, alles im selben PR.

- V1: behoben. `scripts/rundgang/messen.mjs` misst die Fensterbreite mit `clientWidth`. Ein Quelltest in `tests/rundgang-werkzeug.test.mjs` hält `innerWidth` fern, die Sperre in `tests/browser-suites.test.mjs` liest jetzt auch die Werkzeuge; drei Gegenproben (`rundgang-…`). Probe an einer künstlichen Seite mit Überlauf, zu kleiner Tippfläche und zu kleiner Schrift: erkannt in Chromium mit und ohne `isMobile`, in Firefox und in WebKit. Zeile in `docs/fehler-nicht-wiederholen.md`: „Sperrklinke sieht ein neues Werkzeug nicht“.
- V2: behoben. PR-Text: 1151 Regelpaare (818 Klasse gegen Klasse, 332 Element gegen Element, 1 Klasse gegen beides); die 79 Paare sind ohne Klassenfilter gezählt, nur Paare aus verschiedenen CSS-Modulen. Zur Paarliste steht überall, dass ein neues Paar den Test rot macht und nur mit Grund verlängert wird (CHANGELOG, `STATUS.md`, Meldungen in `scripts/css-reihenfolge.mjs` und `tests/css-reihenfolge.test.mjs`).
- B1: behoben. Die Meldung in `build/start-paket.ts` nennt auch eine Datei, die von keinem Einstieg erreichbar ist.
- B2: behoben. `codeDateien` und `gitStand` in `scripts/css-reihenfolge.mjs` lesen Git-Listen mit `-z`. Ein Unit-Test legt Namen mit Umlaut und neue Dateien an und verlangt dieselbe sortierte Liste mit und ohne Git; drei Gegenproben (`git-…`).
- B3: behoben. Der Bauplan nennt in 3a.6 statt `.kern-pass` den Knopf „Entdeckerpass öffnen“, über den `tests/browser/rundgang.mjs` den Pass öffnet.
- Frage 1: übernommen in `.claude/skills/nach-merge/SKILL.md`: „auch bei `READY` das Protokoll dieses Builds lesen“. Für diesen PR gleich nach dem Merge.
- Frage 2: nachgeholt in einer Wegwerf-Kopie mit eigenem Ausgabeordner (`git worktree` im Scratchpad, danach entfernt; das Protokoll im Hauptordner blieb bei 5 Zeilen). Mit künstlichem Build-Ordner meldet der Runner bei Rot „Stand: assets/index-PROBE123.js, chromium 159.0.8154.6“, mit `--base` die Adresse.
- Frage 3: erledigt. Der PR-Text nennt den Gegenproben-Lauf auf dem committeten Kopf, nicht den Lauf auf der Arbeitskopie.
- Idee 1: übernommen in `tests/browser-pass-lesen.test.mjs`: „Auch die Werkzeuge, die den Browser fahren“, und in `tests/browser-suites.test.mjs` (drei Tests über `browserDateien`). Dabei fand die Sperre gegen ungewartete Browserfehler zwei Stellen in den Werkzeugen; `scripts/stilvergleich.mjs` und `scripts/rundgang/rundgang.mjs` nehmen jetzt `browserErrorsAssert`. Gegenprobe `werkzeug-pass-lesen-ohne-sperre`.
- Idee 2: übernommen wie Frage 1, in `.claude/skills/nach-merge/SKILL.md`: „Im Container geprüft heißt nicht bei Vercel geprüft“.
- Für meine Anleitung 1: übernommen in `.claude/agents/schluss-pruefer.md`: „Ein neues Mess-Werkzeug“, ebenso in `.claude/agents/code-pruefer.md`: „Ein Mess-Werkzeug probst du an einer künstlichen Seite“ (auch die Code-Prüfung hatte diesen Fehler nicht gesehen).
- Für meine Anleitung 2: übernommen in `.claude/agents/schluss-pruefer.md`: „sicherst du die vorhandene Ausgabe vor deiner Probe ins Scratchpad“.
