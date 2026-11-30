# Schlussprüfung `claude/haken-kurzbefehle` (Kopf 069dc9d, Basis origin/test-live 8f0f62b)

> Helferbericht (schluss-pruefer, fable), von Claude unverändert gesichert. Entwurf bzw. Befund, noch nicht umgesetzt.

## 1. Ergebnis

**Bereit mit Punkten, die vor dem Merge zu beheben sind.** Blockierendes fand ich nicht. Nach dem Merge von #120 gibt es aber einen Konflikt in `CLAUDE.md`, `/nach-merge` hat eine Lücke beim Chatwechsel, und der Push-Wächter lässt in der Stichprobe vier Schreibweisen nach `main` durch.

## 2. Befunde

### Blockiert den Merge

Keine.

### Vor dem Merge beheben

**W1. Konflikt mit PR #120 in `CLAUDE.md`, Arbeitsablauf Punkte 5 bis 7.**
- Probe: `git merge-tree --write-tree 4f0404d HEAD` meldet `CONFLICT (content)` in `CLAUDE.md`, Zeilen 75 bis 83 des Ergebnisses.
- Ursache: #120 ändert Punkt 4, dieser Branch ändert Punkt 4 wortgleich und dazu die Nachbarzeilen 5 bis 7. Git kann das nicht trennen.
- Die Zeile `pnpm run test:browser` geht sauber zusammen, der Zusatz „Schriftkontrast der Hauptansichten“ aus #120 bleibt erhalten.
- Vorschlag: nach dem Merge von #120 `origin/test-live` in den Branch mergen (kein Rebase, der Branch ist gepusht) und für 5 bis 7 die Seite dieses Branches nehmen. Danach `git diff --check`.
- Der Tier-Branch (`claude/tier-aufloesung-vorbereitung`) bekommt später denselben Konflikt in `CLAUDE.md`. Dort die Seite von `test-live` nehmen.

**W2. `/nach-merge` lässt den Nachführ-Commit beim Chatwechsel liegen** (`.claude/skills/nach-merge/SKILL.md:17` und `:24`).
- Schritt 5 schreibt `STATUS.md`, `BACKLOG.md` und `CHANGELOG.md` „als ersten Commit auf dem neuen Stand, er geht mit dem nächsten PR“. Schritt 8 sagt gleich danach den neuen Chat an.
- Fall: #120 wird gemergt, der Nachführ-Commit liegt gepusht auf `claude/gracious-hypatia-a2jweq`, ohne PR. Der neue Chat startet auf einem frischen Branch aus `test-live`. Dort steht noch die alte `STATUS.md` (PR offen, alte Startnachricht, alte „Helfer beim Einstieg“). `/weiter` Schritt 3 sieht nur den eigenen Branch und offene PRs.
- Das widerspricht `CLAUDE.md`, „Übergabe beim Chatwechsel“: „gemergt oder in einem offenen PR“.
- Bisher wurde es anders gemacht: `STATUS.md` beschrieb schon im PR den Stand nach dem Merge und nannte „Nachtragen im nächsten PR“ (`STATUS.md`, „Nächster Schritt“, Punkt 1).
- Vorschlag: `STATUS.md` und `BACKLOG.md` weiter im PR auf den Stand nach dem Merge bringen. `/nach-merge` trägt nur Dauer und späte Funde nach. Steht ein Chatwechsel an, kommt dieser Commit vorher in einen offenen PR.

**W3. `/nach-merge` Schritt 4 prüft gegen einen alten Stand** (`SKILL.md:16`).
- Die Bedingung `git log --oneline origin/test-live..HEAD` steht vor dem `git fetch`.
- Fall: direkt nach dem Merge ist das lokale `origin/test-live` alt, das Log zeigt alle PR-Commits, und der Kurzbefehl sagt „erst klären“.
- Vorschlag: `git fetch origin test-live` als ersten Teil von Schritt 4.

**W4. `/textrunde` Schritt 7 fehlt `pnpm run export:data`** (`.claude/skills/textrunde/SKILL.md:33`).
- Fall: Text in `app/world-catalog.json` geändert, dann `pnpm test`. `tests/content-integrity.test.mjs:59` schlägt fehl mit „Veraltete Exporte: pnpm run export:data ausführen und mit committen“.
- Vorschlag: ein Halbsatz vor `pnpm test`.

**W5. Push-Wächter lässt Pushes nach `main` durch** (`.claude/hooks/push-waechter.mjs:32`). Stichprobe, im Kern Sache des `code-pruefer`.
- Diese Befehle enden mit Exit 0:
  - `(git push origin main)`
  - `time git push origin main`
  - `sudo git push origin main`
  - `git --no-pager push origin main`
- Ursache: Der Ausdruck verlangt `git` am Anfang des Befehlsteils und kennt nur `-C` und `-c` als Optionen davor. `lange-pruefung.mjs` überspringt `(`, `time` und `nohup`, der Push-Wächter nicht.
- `CLAUDE.md` sagt „vor jedem `git push`“. Entweder die Vorsilben wie in `lange-pruefung.mjs` überspringen, oder jeden Befehlsteil anhalten, der `git … push` enthält und nicht erkannt wird.

**W6. `STATUS.md` und `CHANGELOG.md` sind in diesem Branch nicht nachgeführt.**
- `STATUS.md:46` sagt „`technik-pruefer`: gerade nichts (nur nach einem späten Fund)“. Die neue Regel „Vorausdenken“ lässt ihn nach jedem Merge laufen.
- Der `schluss-pruefer` fehlt unter „Helfer beim Einstieg“.
- Ein CHANGELOG-Eintrag mit Messwerten für diesen PR fehlt (`CLAUDE.md`, Arbeitsablauf 7).
- Vermutlich Absicht wegen #120. Dann nach dem Merge von #120 im selben Zug wie W1 nachholen.

### Klein, gleich oder ins BACKLOG

**K1. Limit-Hinweis behauptet zu viel** (`.claude/hooks/zeit-und-limit.mjs:15`).
- Fall: „mach das Bild 90% breit“ ergibt „Der Nutzer nennt einen Stand seines Nutzungslimits: sofort /sichern“. Dasselbe bei „zu 100 % sicher“ oder „Kontrast 95 %“.
- Vorschlag: „Falls damit das Nutzungslimit gemeint ist: `/sichern`.“

**K2. Wächter für lange Prüfungen hat Lücken** (`.claude/hooks/lange-pruefung.mjs:29`). Stichprobe.
- Exit 0 trotz langem Lauf:
  - `pnpm --silent run check`
  - `env QA_DIST=x pnpm run check`
  - `if true; then pnpm run check; fi`
  - `bash -c "pnpm run check"`
- Kein Schaden für Kinder, nur der alte Abbruch nach 10 Minuten.

**K3. Start-Haken: Hinweis nach dem Zusammenfassen kann ausfallen** (`.claude/hooks/session-start.sh:21` und `:25`).
- Mit `set -e` bricht ein gescheitertes `pnpm install` das Skript ab, bevor der Hinweis „Neuer Chat“ ausgegeben wird.
- Vorschlag: den Hinweis vor die Installation setzen.
- Der Hash umfasst die ganze `package.json`. Auch eine reine Skript-Änderung wie in diesem PR löst beim nächsten Fortsetzen ein `pnpm install` aus, womöglich neben einer laufenden Prüfung. Bei aktuellem Lockfile ist das fast ein Leerlauf, im echten Lauf aber mit ansehen.

**K4. Die Fehlerliste nennt die neuen Haken nicht** (`docs/fehler-nicht-wiederholen.md:12-14` und `:19`).
- Gegenmittel sind dort noch Vorsätze („immer mit `timeout: 7200000` starten“, „`TZ=Europe/Berlin date`“).
- Nach der eigenen Regel der Liste gehört der Wächter hinein: `lange-pruefung.mjs`, `sicherung.mjs`, `zeit-und-limit.mjs` und `/sichern`.

**K5. Unterlagen, die den Haken hinterherhinken.**
- `CLAUDE.md:3`: „Stand: 25.11.2026“.
- `CLAUDE.md`, Haken-Tabelle: „mit `timeout: 7200000`“. Der Code verlangt mindestens 3600000 (`lange-pruefung.mjs:11`).
- `/pruefen` Schritte 2 und 3 und `CLAUDE.md` Punkt 4 nennen `pnpm run check`, den Stresslauf und `--suite full …` ohne „im Hintergrund mit langer Frist“. Der Haken hält sie sonst erst an.
- `/weiter` Schritt 4 und `CLAUDE.md` „Befehle“ verlangen weiter `export PATH=…` und `pnpm install` von Hand. Das erst nach dem echten Lauf des Start-Hakens kürzen.
- `.github/pull_request_template.md:7` zeigt für die Vorschau noch auf „CLAUDE.md, Abschnitt Vercel“. Der Verweis geht nicht ins Leere, aber `/vorschau` wäre richtig.

**K6. `kontrast` gibt es erst mit #120** (`docs/fehler-nicht-wiederholen.md:24`).
- Auf diesem Branch fehlt die Suite in `tests/browser/suites.mjs`. Bei der Reihenfolge „#120 zuerst“ stimmt es. Wird die Reihenfolge getauscht, zeigt der Befehl ins Leere.

**K7. Pflichtsätze stehen an vier Stellen.**
- Fehlerliste, `karten-autor.md`, `kinder-redaktion.md` und `/textrunde` Schritt 2.
- Der Entwurf (`docs/entwurf/2026-11-30-technik-vorausdenken-haken.md`, Punkt 8) wollte „per Verweis, nicht kopiert“.

**K8. Antwortformate der Helfer nennen die neuen Abschnitte nicht.**
- Der Abschnitt „Antwortformat“ in `schluss-pruefer.md` endet bei „Nicht geprüft“. „Für meine Anleitung“ und „Ideen“ stehen nur darüber. Bei den anderen Helfern ist es genauso.

### Was ich streichen oder verschlanken würde

- **Vorausdenken nach jedem Merge** (`CLAUDE.md` „Vorausdenken“, `/nach-merge` Schritt 6): ein Lauf mit `opus`/`high` auch nach einem reinen Unterlagen-Merge. Vorschlag: nur nach PRs mit App-, Inhalts- oder Werkzeugänderung, höchstens einmal am Tag.
- **Modell und Stufe an drei Stellen:** Tabelle in `CLAUDE.md`, `docs/helfer-einsatzplan.md` und Kopfzeilen der Helfer. Vorschlag: Der Einsatzplan behält nur „Warum / Fängt an / Läuft wieder“.
- **„Ablauf je Schritt“ im Einsatzplan** (`docs/helfer-einsatzplan.md:28-34`) wiederholt `/weiter`, `/textrunde`, `/pruefen` und `/nach-merge`. Streichen oder durch eine Zeile mit den Kurzbefehlen ersetzen.
- **`/textrunde`: fünf Dateien je Paket** (Entwurf, Fakten, Kinder, Stufen, Entscheidung). Eine Datei je Paket mit Abschnitten sichert genauso sofort.
- **„Claude liest die Liste vor jedem Schritt“** (`CLAUDE.md` „Fehler nur einmal“, Fehlerliste Zeile 8): „vor jedem Auftrag an einen Helfer und vor jedem PR“ reicht. Den Rest tragen jetzt die Haken.

## 3. Fragen

- **Frist des Start-Hakens:** Reicht die Zeit, die Claude Code einem SessionStart-Haken gibt, für ein volles `pnpm install` im frischen Container? Klären im echten Lauf: Dauer messen, wenn `node_modules` fehlt.
- **`CLAUDE_ENV_FILE` bei Helfern:** Gilt Node 24 danach auch in Bash-Aufrufen von Helfern? Klären mit `node -v` in einem Helfer nach dem Merge. Erst dann die `export PATH`-Zeilen streichen.
- **`WK_PRIVAT`:** Kommt die Variable der Cloud-Umgebung im Haken-Prozess an? Klären mit einem ausgedachten Muster und einem Probe-Commit auf einem Wegwerf-Branch.
- **Sicherungs-Wächter im Alltag:** Jede Antwort, während ein Nebenordner offene Dateien hat, kostet eine Zusatzrunde. Nach einigen Tagen zählen, wie oft er anschlägt.
- **Branch-Regel auf GitHub:** Verlangt `test-live` einen PR? Dann ist W5 nur die zweite Sicherung. Für `main` laut `STATUS.md` noch offen.

## 4. Geprüft und in Ordnung

- **Diff:** ganz gelesen. Den Entwurf `2026-11-30-technik-vorausdenken-haken.md` nur überflogen.
- **Verweise:**
  - Alle genannten Dateien gibt es: `scripts/antworten-stand.mjs`, `app/animal-inquiries.json`, `tests/browser/stresslauf.mjs` und die vier verlinkten Entwürfe.
  - Die Unit-Tests gibt es: `karten-inhalt`, `challenge`, `animal-learning`, `gespeicherte-antworten`, `ratemuster`.
  - Die Suiten gibt es: `core`, `offline-cold-full`, `kern-huelle`, `journeys`.
  - Die Abschnitte in `STATUS.md` gibt es: „Adressen“, „Helfer beim Einstieg“, „Vorübergehende Modell-Ausnahmen“, Startnachricht.
  - „Punkt 9“ im `technik-pruefer` stimmt.
- **Zahlen in `/textrunde`:** 20 bis 350 Zeichen (`tests/challenge.test.mjs:88`), 80 % (`tests/ratemuster.test.mjs:18`), zwei Sätze (`tests/karten-inhalt.test.mjs:106`), `sourceUrls` (`tests/animal-learning.test.mjs:14`).
- **`/vorschau`:** enthält alles aus dem gestrichenen Vercel-Absatz. Der Befehl ist unverändert und geht durch den Push-Wächter (Exit 0).
- **Helfer:** Modell und Stufe stimmen in allen 11 Kopfzeilen, der Tabelle in `CLAUDE.md` und dem Einsatzplan überein. Jeder Helfer hat `Read` und den Abschnitt „Aus Fehlern lernen und vorausdenken“.
- **`package.json`:** `typecheck:fast` und `lint:fast` stehen nur noch in `docs/archiv` und alten Entwürfen. `tests/browser-suites.test.mjs` liest nur `check`, `test:browser` und `test:browser:webkit`. `node --test tests/pakete.test.mjs` ist grün.
- **Haken-Tabelle gegen Code:** Ereignisse und Aufgaben stimmen bis auf K5. `settings.json` ist gültig, `session-start.sh` ist ausführbar (100755), `bash -n` ist sauber.
- **Stichprobe der Haken, lesend:**
  - Lange Prüfung, 18 Fälle: richtig bis auf K2.
  - Push-Wächter, 17 Fälle: richtig bis auf W5.
  - Sicherung im Hauptordner: Exit 0.
  - Zeit: 08:02 deutscher Zeit, stimmt mit `TZ=Europe/Berlin date` überein.
- **Regeln:**
  - Autor und Committer aller vier Commits sind Claude, mit Abschlusszeilen.
  - `git diff --check` ist sauber.
  - Im Diff steht nur `noreply@anthropic.com`, kein Name, kein Schlüssel.
  - Keine Prüfung abgeschwächt, keine neuen Pakete oder Dienste.
  - Die Kurzbefehle verstoßen nicht gegen Git, Datenschutz, Kosten oder „nie abbrechen“.
- **Merge-Art:** `test-live` bekommt Merge-Commits, keinen Squash. `/nach-merge` Schritt 4 und der Sicherungs-Wächter rechnen darum richtig.

## 5. Nicht geprüft

- `pnpm run check` und die übrigen Unit-Tests: Im Nebenordner fehlt `node_modules`.
- Der Start-Haken im echten Lauf: Er würde installieren.
- Ob die Haken in einer echten Sitzung laden und wie sie mit den Haken der Umgebung (`~/.claude/launcher-settings.json`) zusammenspielen.
- PR-Text: lag nicht vor.
- CI auf GitHub für 069dc9d.
- Der Code der Haken Zeile für Zeile: Das macht der `code-pruefer`.

## Für meine Anleitung

1. **Prüfliste 7, „keine Modellnamen in Dateien“:** Das ist unklar, weil `CLAUDE.md` (Modell-Stand) und die Kopfzeilen der Helfer Modellnamen enthalten müssen. Gemeint ist vermutlich: keine Modellnamen in App, Inhalten, Commit-Betreff und PR-Text.
2. **Fehlender Punkt für Arbeitssystem-PRs:**
   - Zusammenführen mit allen offenen PRs proben (`git merge-tree --write-tree <anderer Kopf> HEAD`).
   - Jeden Kurzbefehl einmal als „neuer Chat ab `test-live`“ durchdenken.
   - „Für meine Anleitung“ und „Ideen“ ins Antwortformat aufnehmen (K8).

## Ideen

1. **Die Probefälle der Haken als Unit-Test** (`tests/haken.test.mjs`, etwa 60 Fälle aus deinen Handproben und meiner Stichprobe, unter 2 s).
   - Anlass: W5 und K2 sind Lücken, die eine Fallliste sofort zeigt.
   - Die Regel „bei einem Fehlalarm wird der Haken verbessert“ braucht einen Schutz gegen Rückfälle.
   - Der Test fällt unter Regel (d) „genutzte App-Logik“ im weiten Sinn. Er schützt die Git-Regeln.
2. **`technik-pruefer` Prüflistenpunkt 3 um `.claude/hooks/` und `.claude/settings.json` erweitern** (Haken-Tabelle in `CLAUDE.md` gegen Code).
   - Anlass: K5 zeigt, dass Unterlagen und Haken schon im ersten PR auseinanderlaufen.
