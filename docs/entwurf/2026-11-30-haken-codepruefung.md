**Ergebnis:** Der Branch braucht noch Änderungen. Ein Fehlalarm trifft eine Push-Form, die laut deiner Liste durchgehen muss (`2>&1 | tail`). Die Prüfung von Autor, Leerzeichen und Daten greift nicht, wenn Commit und Push in einem Befehl stehen. Dazu kommen mehrere Schreibweisen, die am Push-Wächter vorbeigehen. Kaputte Daten sind nirgends möglich, die Haken lassen im Fehlerfall alles durch.

> Helferbericht (code-pruefer, opus), von Claude unverändert gesichert. Entwurf bzw. Befund, noch nicht umgesetzt.

Basis `origin/test-live` (8f0f62b), geprüft bis HEAD 069dc9d im Nebenordner des Branches. Alle Probeläufe liefen mit ausgedachter Eingabe in einem Wegwerf-Repository im Scratchpad. Das ist danach wieder gelöscht, im Nebenordner wurde nichts geändert.

## Befunde

### Blockierend
Keiner im Sinne von Datenverlust. Den ersten wichtigen Befund solltest du trotzdem vor dem Merge beheben, weil er eine ausdrücklich verlangte Form blockiert.

### Wichtig

**W1. Umleitungen werden als Push-Ziel gelesen**
- Ort: `.claude/hooks/push-waechter.mjs:39-57`
- Probelauf: `git push -u origin claude/x 2>&1 | tail -2` → Exit 2, „Ziel „2>&1“ ist nicht erlaubt“.
- Ebenso `… claude/x 2>/dev/null` (Ziel „2>/dev/null“) und `… > /tmp/log 2>&1` (Ziel „>“).
- Ursache: Der Befehl wird an `|` geteilt, aber Wörter wie `2>&1` und `>` bleiben im Push-Teil und zählen als Ziele.
- Vorschlag: wie in `lange-pruefung.mjs:44` bei Wörtern wie `/^[<>&]|^\d+>/` aufhören.

**W2. Commit und Push im selben Befehl: der neue Commit wird nicht geprüft**
- Ort: `push-waechter.mjs:61-112`
- Der Haken läuft vor dem ganzen Befehl. Ein Commit, der erst in diesem Befehl entsteht, ist dann noch nicht da.
- Probelauf: `echo e > e.txt && git add e.txt && git -c user.name=Fremd -c user.email=fremd@firma.de commit -qm e && git push origin claude/x` → Exit 0.
- Fremder Autor, Leerzeichen am Zeilenende, Mail-Adressen und Pass-Dateien kommen so durch. Gerade `git commit … && git push …` ist eine häufige Form.
- Vorschlag: Steht vor dem `git push` ein Teil mit `git commit`, `merge`, `cherry-pick` oder `am`, anhalten mit „Commit und Push getrennt aufrufen“. `commit-tree` bleibt erlaubt, wegen der Vorschau. Die Vorschau-Zeile habe ich geprüft, sie geht durch (Exit 0).

**W3. Diese Schreibweisen gehen am Wächter vorbei (alle Exit 0):**
- `git --no-pager push origin main`
- `git --git-dir=.git push origin main`
- `(git push origin main)`
- `{ git push origin main; }`
- `timeout 60 git push origin main`
- `command git push origin main`
- `bash -c "git push origin main"`

Ursache: Der Regex in Zeile 32 erkennt vor `push` nur `-c` und `-C` und verlangt `git` am Anfang des Teils. Die Grobprüfung in Zeile 28 schlägt dagegen an.

Vorschlag: Wenn Zeile 28 trifft, aber Zeile 32 keinen Push-Teil findet, anhalten mit „Push bitte als einfachen Befehl `git push <remote> <ziel>`“. Das ist fail-closed statt still durchlassen. Außerdem vorn `(`, `{`, `time`, `timeout N` und `command` abschneiden, wie in `lange-pruefung.mjs:23-27`.

Was richtig angehalten wird:
- Force-Push: `+claude/x`, `+HEAD:claude/x`, `--force-with-lease=…`, `--force-with-lease`, `-fu`, `-uf`, `--force` hinter dem Ziel.
- Ziel main oder test-live: `HEAD:refs/heads/main`, `main:main`, `HEAD:main`, `claude/x:refs/heads/test-live`, `claude/x main`, `upstream main`, `cd /x && git push origin main`.
- Löschen: `:claude/x`, `--delete`.
- Ziel fehlt oder ist unklar: bloßes `git push`, `git push origin`, `HEAD`.

**W4. Text in mehrzeiligen Commit-Nachrichten und Heredocs zählt als Befehl**
- Ort: `push-waechter.mjs:31`, `lange-pruefung.mjs:55`. Beide teilen an `\n`.
- `git commit -m "Betreff⏎⏎git push origin main ist verboten"` → Push-Wächter Exit 2.
- `git commit -m "Betreff⏎⏎pnpm run check grün, …"` → Wächter für lange Prüfungen Exit 2 („dauert lange, im Hintergrund starten“).
- `gh pr create --body "$(cat <<'EOF'⏎## Prüfung⏎pnpm run check grün⏎EOF⏎)"` → Exit 2.
- `cat > x.md <<EOF⏎git push⏎EOF` → Exit 2.
- Was durchgeht (Exit 0): einzeilige `-m "… git push …"`, `git log --grep push`, `grep "suite full" CLAUDE.md`, `echo "node tests/browser/run.mjs --suite full"`.
- PR-Texte und CHANGELOG-Zeilen beginnen leicht mit „pnpm run check grün“. Die Meldung verleitet dann dazu, einen Commit „im Hintergrund mit 2 h Frist“ zu starten.
- Vorschlag: Heredoc-Körper (`<<'?(\w+)'?` bis zur Endmarke) und Inhalte in Anführungszeichen vor dem Teilen entfernen. Oder nur an Zeilenumbrüchen außerhalb von Anführungszeichen teilen.

### Klein

**K1. Löschen mit leerer Quelle in Anführungszeichen**
- Ort: `push-waechter.mjs:37,50-51`
- `git push origin "":claude/x` und `git push origin '':claude/x` → Exit 0. Die Shell macht daraus `:claude/x`, also Löschen.
- Ursache: `ohneAnfuehrung` entfernt nur das erste und letzte Zeichen, `"":` hat dann den Doppelpunkt an Stelle 1.
- Vorschlag: alle `"` und `'` entfernen, bevor der Doppelpunkt gesucht wird.

**K2. `-o`/`--push-option` mit Wert**
- Ort: `push-waechter.mjs:46`
- `git push -o ci.skip origin claude/x` → Exit 2 („Ziel „origin“ ist nicht erlaubt“), weil der Wert von `-o` als Gegenstelle zählt.
- `--push-option=ci.skip` geht durch. Selten gebraucht.

**K3. Fremde Branches blockieren, Commits ohne Branch werden nicht geprüft**
- Ort: `push-waechter.mjs:65,81,87,105`
- Geprüft wird `--branches --not --remotes`, also alle lokalen Branches, nicht der gepushte Stand.
- Fremder Commit auf einem anderen lokalen Branch, Push von `claude/x` → Exit 2. Die Meldung sagt nicht, auf welchem Branch der Commit liegt.
- Umgekehrt: Detached HEAD mit fremdem Autor, Push `HEAD:refs/heads/claude/y` oder `<sha>:refs/heads/claude/y` → Exit 0, ungeprüft.
- Vorschlag: die Quellen der Ziele auflösen und `git log <quelle> --not --remotes` prüfen. Die Meldung soll den Branch nennen.

**K4. Fehler lassen den Push durch**
- Ort: `push-waechter.mjs:61-68,87,105`
- Liegt `cwd` außerhalb eines Repositorys (`git -C <repo> push origin claude/x` aus einem Ordner ohne Git, fremder Commit im Repo), gibt es Exit 0 ohne Prüfung.
- Zeile 87 und 105 haben kein `try`. Ein Fehler dort (z. B. `maxBuffer`) endet mit Exit 1, und Exit 1 lässt den Push durch.
- Vorschlag: für die Git-Prüfungen den Ordner aus `-C` nehmen, falls vorhanden. Unerwartete Fehler mit Exit 2 und klarer Meldung beenden.

**K5. Sicherungs-Wächter kürzt den ersten Dateinamen**
- Ort: `.claude/hooks/sicherung.mjs:16,36`
- Probelauf: geänderte `a.txt` im Nebenordner → Meldung „z. B. .txt“.
- Ursache: `git()` ruft `.trim()` auf. Dadurch fehlt der ersten Zeile ` M a.txt` das führende Leerzeichen, und `slice(3)` schneidet zu viel ab.
- Vorschlag: beim Status nicht trimmen, oder `z.replace(/^.{1,2}\s/, '')` verwenden.

**K6. Sicherungs-Wächter meldet bei jedem Stopp wieder**
- Ort: `sicherung.mjs:13,48-50`
- Ein Nebenordner, der bewusst ungesichert bleibt, wird bei jedem neuen Stopp wieder gemeldet, einmal je Antwort. Eine Endlosschleife gibt es nicht (`stop_hook_active` → Exit 0, geprüft).
- Hat der Stop-Haken der Umgebung schon angehalten, ist `stop_hook_active` gesetzt, und dieser Haken schweigt in dieser Runde.
- Nebenordner mit Detached HEAD und eigenen Commits erkennt er nicht.
- Vermutlich hinnehmbar, nur zur Kenntnis.

**K7. Start-Haken verliert den Hinweis nach `compact`**
- Ort: `.claude/hooks/session-start.sh:10,21,25`
- Ohne `jq` geht der Hinweis still verloren (Probelauf mit PATH ohne jq: Exit 0, keine Ausgabe). `jq` liegt im Container unter `/usr/bin/jq`.
- Schlägt `pnpm install` fehl, endet das Skript wegen `set -e` vor dem Hinweis (Probelauf mit `source: compact` und Attrappe mit Exit 1: Exit 1, kein Hinweis).
- Vorschlag: `quelle` mit `node -e` lesen (Node ist sicher da) und den Hinweis vor den Install ziehen.
- Außerdem hängt jeder Start eine weitere `export PATH=…`-Zeile an `CLAUDE_ENV_FILE`. Nach fünf Läufen standen dort fünf gleiche Zeilen. Harmlos.

**K8. Limit-Hinweis schlägt bei Inhaltszahlen an**
- Ort: `.claude/hooks/zeit-und-limit.mjs:15`
- „Die Karte zeigt 85 % Wasser“ → Hinweis „sofort /sichern“. „Limit bei 90 Prozent“ und „87,5 %“ → kein Hinweis.
- „bei 99 %, go“ → „sofort /sichern“, obwohl „Go“ laut `docs/fehler-nicht-wiederholen.md` heißt: weitermachen.
- Vorschlag: Prozent nur zusammen mit „Limit“, „Nutzung“ oder „bin bei“ werten, „Prozent“ mit aufnehmen.
- Die Uhrzeit stimmt: 08:02 deutsche Zeit bei 07:02 UTC.

**K9. Wächter für lange Prüfungen: kleine Lücken und ein harmloser Fehlalarm**
- Ort: `.claude/hooks/lange-pruefung.mjs:23-34`
- Durch gehen (Exit 0): `nice node tests/browser/run.mjs --suite full core`, `pnpm exec node tests/browser/run.mjs --suite full`, `pnpm -C /x run check`, `pnpm --dir /x check`, `env FOO=1 pnpm run check`, `bash -c "pnpm run check"`.
- Keine dieser Formen steht in den Unterlagen. Das ist eine Lücke, kein Fehler im Alltag.
- `--suite=full` und `--jobs=2` sind keine Lücke: Der Runner (`tests/browser/run.mjs:201`) bricht dabei sofort mit „Unbekannte Option“ ab.

## Geprüft und in Ordnung

**Push-Wächter:**
- Der Vorschau-Befehl aus `.claude/skills/vorschau/SKILL.md` geht durch.
- Durch gehen auch `git diff --check && git push -u origin claude/x`, `git push origin claude/x && git log -1` und `refs/heads/claude/…`-Ziele.
- Ziele in Variablen werden angehalten (`"claude/$NAME"`).
- `--all`, `--mirror` und `--tags` werden angehalten.
- Im Probe-Repository angehalten: fremder Autor, Leerzeichen am Zeilenende, neue Datei `wunderkompass-pass-2026-11-30.json` mit `"earth-explorer"`, Mail-Adressen (`git@github.com`, aber auch `icon@2x.webp`, ein Fehlalarm, siehe Fragen).
- Im getrackten Text des Repositorys steht heute keine Mail-Adresse, die anschlagen würde (nur zwei WebP-Binärdateien, die `git log -p` nicht zeigt).
- Außerhalb von `tests/fixtures` gibt es keine JSON-Datei mit Pass-Kennung.
- Der Pass-Export der App endet auf `.json` (`app/progress-panel.tsx:13`). Der Wächter erfasst also die richtige Endung.

**Wächter für lange Prüfungen:**
- Alle Fälle aus deiner Liste wie verlangt: `pnpm check` wird angehalten. `--suite ci kontrast`, `--suite ci --browser firefox kontrast`, `test:browser:webkit`, `pnpm test`, Build und Smoke gehen durch.
- `run.mjs --suite ci … 2>&1 | tail` wird richtig als ganzer CI-Satz erkannt.
- Hintergrund ohne `timeout`, mit 600000, mit 3600000 und mit 7200000 verhält sich richtig.

**Sicherungs-Wächter** (im Probe-Repository):
- Kein Fehlalarm bei: sauberem Nebenordner, Nebenordner nur mit ignoriertem `.qa-output`, gelöschtem Nebenordner, `stop_hook_active`, kaputtem JSON, leerem stdin, Ordner ohne Git, nicht vorhandenem `cwd` (alles Exit 0).
- Im echten Hauptordner gibt es heute keinen lokalen Branch mit ungepushten Commits. Der Haken würde dort also nicht dauernd melden.

**Start-Haken** (mit einer pnpm-Attrappe, nichts wirklich installiert):
- Die Hash-Datei entsteht nur nach erfolgreichem Install und fehlt nach einem Fehlschlag.
- Ein zweiter Lauf ohne Änderung installiert nicht.
- Ändert sich `package.json`, wird neu installiert.
- Fehlendes `CLAUDE_ENV_FILE`, kaputtes JSON und ein Lauf außerhalb der Cloud ergeben Exit 0.
- Alle fünf Dateien der Hash-Liste gibt es.
- Das Skript ist in Git ausführbar (100755).

**Sonst:**
- `settings.json`: Pfade sind mit `"$CLAUDE_PROJECT_DIR"` richtig in Anführungszeichen, Matcher `Bash` nur für PreToolUse.
- Zeit-Haken: kaputtes JSON und leeres stdin → gültiges JSON, Exit 0.
- `typecheck:fast` und `lint:fast` sind nirgends mehr benutzt. Es gibt nur Nennungen in alten Entwürfen.
- ESLint, wie `pnpm run lint` die `.claude/hooks/*.mjs` sieht (über stdin mit der gleichen Konfiguration aus dem Hauptordner): alle vier Dateien ohne Befund.

## Nicht geprüft

- `pnpm test`, `pnpm run typecheck` und die volle `pnpm run lint` habe ich nicht im Nebenordner laufen lassen: Dort gibt es kein `node_modules`, und ich habe nicht installiert.
- Ein echter `pnpm install` durch den Start-Haken: das testest du selbst.
- Wie die Haken in einer echten Claude-Code-Sitzung laufen (Felder in stdin, parallele PreToolUse-Haken, Zusammenspiel mit dem Stop-Haken der Umgebung).
- Unterlagen und Kurzbefehle prüft ein anderer Helfer. Die Befehle aus `vorschau`, `sichern` und `nach-merge` habe ich nur gegen die Haken laufen lassen.

## Fragen

- **Frist beim Start:** `settings.json` setzt für den Start-Haken kein `timeout`. Soweit ich weiß, bricht Claude Code Befehls-Haken ohne eigene Frist nach 60 s ab; das habe ich nicht geprüft. Ein kalter `pnpm install` kann länger dauern. Der Haken schreibt dann keine Hash-Datei und versucht es beim nächsten Start wieder. Mit `"timeout": 600` wäre das sicher.
- **Mail-Muster:** Soll es Bildnamen wie `…@2x.webp` erkennen? Heute würden sie als Mail-Adresse gemeldet.
- **Commit-Nachrichten:** Mail-Adressen in Commit-Nachrichten prüft der Wächter nicht (`--format=Commit %h`). Die Regel zum Datenschutz nennt aber auch Commits. Gewollt?

## Für meine Anleitung

1. Ein Satz zu Haken und Werkzeugen, die Befehle lesen: „Prüfe sie mit Probeläufen gegen Umleitungen (`2>&1`, `>`), Heredocs, mehrzeilige `-m`-Texte, `( … )`, `timeout`, `bash -c`, und prüfe, was ein Absturz mit Exit 1 durchlässt.“
2. Die Prüfliste ist auf App-Code zugeschnitten (Pass, IDs, Offline). Ein Abschnitt „Arbeitssystem (`.claude/hooks`, `scripts/`)“ mit den Punkten Fail-open oder Fail-closed, Fehlalarme im Alltag und Vergleich mit den Befehlen aus `CLAUDE.md` und den Kurzbefehlen würde helfen.

## Ideen

1. **Unit-Test für die Haken**, z. B. `tests/haken.test.mjs`. Er speist eine Tabelle von Befehlen ein (die Fälle oben, erwarteter Exit 0 oder 2), dazu ein Wegwerf-Repository für die Git-Prüfungen. Anlass: W1, W3 und W4 fielen erst im Probelauf auf. Ein solcher Test läuft in `pnpm test` in unter einer Sekunde mit.
2. **Eine gemeinsame Zerlegung für beide Bash-Wächter**, z. B. `.claude/hooks/befehl-teile.mjs`. Sie entfernt Heredocs und Inhalte in Anführungszeichen, teilt an Shell-Trennern, schneidet Vorsätze ab (`time`, `timeout`, `nice`, `env`, `(`, `{`, `command`) und Umleitungen. Heute machen `push-waechter.mjs:31-32` und `lange-pruefung.mjs:23-27,55` das jeweils halb und unterschiedlich. Daher kommen W1, W3 und W4.
