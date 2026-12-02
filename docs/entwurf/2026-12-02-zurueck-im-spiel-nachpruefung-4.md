# Nachprüfung 4 „Zurück im Spiel und ruhige Kacheln“ (`schluss-pruefer`, 02.12.2026)

Bericht des `schluss-pruefer` im Wortlaut, danach „Was daraus wurde“. Auftrag: Nachprüfung der Korrektur zum späten Fund in WebKit (`git diff 7404109..44bdb28`, dazu der neue Kopf `3ef4773`): vollständig, kann `fokusNachAntwort` einen Fehler verdecken, stimmen Unterlagen und PR-Text, blockiert etwas. Vorher: [Nachprüfung 3](2026-12-02-zurueck-im-spiel-nachpruefung-3.md), [Technik-Prüfung zum späten Fund](2026-12-02-zurueck-im-spiel-spaeter-fund-technik.md).

---

Nachprüfung 4, PR #135 „Zurück im Spiel und ruhige Kacheln" (später Fund WebKit, `git diff 7404109..44bdb28`, dazu der neue Kopf `3ef4773`)

## 1. Ergebnis

Bereit mit kleinen Punkten: Die Korrektur ist vollständig und in eigener Probe bestätigt, nichts blockiert den Merge. Offen sind nur Sätze in Unterlagen und PR-Text sowie die noch laufende CI auf dem neuen Kopf.

Kurzfassung für `NACHPRUEFUNG4`: „Korrektur vollständig und in eigener WebKit-Probe bestätigt, nichts Blockierendes; vier kleine Stellen in Unterlagen und PR-Text, ein Punkt und eine Frage in den Werkzeug-PR".

## 2. Antworten auf die vier Fragen

**(1) Vollständig?** Ja.
- Im PR-Diff (`git diff origin/test-live...44bdb28 -- tests/browser`) gibt es keinen weiteren ungeschützten Tastenschritt.
- Die übrigen `waehle`-Schritte in `/home/user/wunderkompass/tests/browser/spiel-auswahl.mjs` (Pass, Missionen, „Fortsetzen", Suche) haben entweder keinen wartenden Fokus oder treffen nur Rückkehr-Hilfen, die bei einem echten Tastendruck abbrechen.
- `/home/user/wunderkompass/tests/browser/playground.mjs:123` folgt auf die Wartezeile 119-120; Zeile 155 trifft nur `fokusImFrischenSpiel`, das nur vom leeren Fokus aus handelt.
- Die alte Stelle `/home/user/wunderkompass/tests/browser/learning-tasks.mjs:75-76` im BACKLOG zu lassen ist in Ordnung: nicht Teil des PR, nur in `journeys` (Satz `full`, nur Chromium, Tastatur nur bei 1440 px).

**(2) Passt `fokusNachAntwort`, kann es einen Fehler verdecken?** Es passt und verdeckt nichts.
- Es deckt alle drei Rückmeldekästen: `.lab-feedback` in `app/world-games.tsx:65` und `app/knowledge-challenge-game.tsx:40`, `.game-feedback` in `app/classic-reason-game.tsx:40`. Auch der Fall „Kasten passt nicht ins Bild" (Fokus auf dem `strong`) zählt.
- Es fügt eine Zusicherung hinzu und schwächt keine ab.
- Nach einer falschen Antwort wird es rot, gemessen: nach 5008 ms mit der Meldung „… er liegt auf `<button aria-pressed="true" class="quiz-answer is-incorrect">`".
- Rest fürs BACKLOG: siehe S1.

**(3) Stimmen Unterlagen und PR-Text?** Im Kern ja; Abweichungen unter V1 bis V4 und S2 bis S4. Keine Modellnamen im PR-Text, in den Betreffzeilen und in den neuen Diff-Zeilen.

**(4) Blockiert etwas?** Nein. Bedingungen für den Merge:
- Pflicht-Check und beide Engine-Schnellprüfungen müssen auf dem endgültigen Kopf grün sein. Auf `3ef4773` liefen um 16:18 Uhr deutscher Zeit noch alle drei; der angekündigte Berichts-Commit startet sie neu.
- Der Bericht der Nachprüfung 4 muss vor dem Merge im Branch liegen. `/home/user/wunderkompass/STATUS.md:23` verweist schon auf `docs/entwurf/2026-12-02-zurueck-im-spiel-nachpruefung-4.md`, die Datei fehlt noch, und kein Test fängt tote Links in Unterlagen.

## 3. Befunde

**Blockiert den Merge:** keine.

**Vor dem Merge beheben (klein, nur Unterlagen und PR-Text):**

- **V1: Das Suchrezept findet die Stellen dieses Fundes nicht.** `grep -rn requestAnimationFrame app | grep focus` findet nur einzeilige Fälle (11 Treffer).
  - Stellen: `/home/user/wunderkompass/docs/fehler-nicht-wiederholen.md:68`, `/home/user/wunderkompass/.claude/agents/schluss-pruefer.md:27`, `/home/user/wunderkompass/.claude/agents/technik-pruefer.md:28`.
  - Es übersieht: `app/kern/spiel-fokus.ts:17→19` und `:50→53` (genau `zurRueckmeldung` und `zurFrage`), `app/kern/karte/ordne-richtig.tsx:40→42`, `app/kern/neuigkeiten-ansicht.tsx:17→19`, `scheduleRouteRestore` in `app/hash-route.ts:89`.
  - Neuer Kern-Code ist mehrzeilig, künftige Fälle fielen also durch.
  - Vorschlag, an der echten Ausgabe geprobt (findet alle fünf zusätzlich): `grep -rn -A3 requestAnimationFrame app | grep -E 'focus|restoreRouteView' | cut -c1-160`.

- **V2: PR-Text, vier Stellen** in `/tmp/claude-0/-home-user-wunderkompass/848523f3-a277-52d1-949f-3536e3102c19/scratchpad/pr-text-neu.md`:
  - Zeile 40: „Endgültiger Stand `44bdb28`" stimmt nicht mehr. Kopf ist `3ef4773`, der Berichts-Commit folgt. Richtig: Prüfkette grün auf `44bdb28`, danach nur Unterlagen (`node scripts/beleg.mjs HEAD` meldet „danach bis 3ef4773 nur Übertrags-Pfade (4 Dateien)"); GitHub-Läufe für den echten Kopf nennen.
  - Zeile 58: „ohne dass ein Test lief" ist zu weit. Typen, Lint, 628 Unit-Tests und Build waren im Job 143549234181 grün; richtig ist „ohne dass ein Browser-Test lief". „Nur mit Sekunden Pause" siehe V3.
  - Zeile 65: Tippfehler „).‚ [Nachprüfung 4]" (Punkt und Komma).
  - Zeile 75: „14 Ideen in der Ideen-Sammlung (7 …, 7 …)" ist jetzt eine mehr (aus der Technik-Prüfung zum späten Fund). Es fehlen die drei Nachträge für den Werkzeug-PR: `tasteAuf` mit Sperrklinke, Rennen in `learning-tasks`, Paketspiegel vorgezogen.

- **V3: Der neue Satz zum Paketspiegel beschreibt den Ausfall falsch.**
  - Stellen: `/home/user/wunderkompass/BACKLOG.md:550`, sinngemäß `/home/user/wunderkompass/docs/fehler-nicht-wiederholen.md:85` und PR-Text Zeile 58.
  - Dort steht: „jedes Paket mit 1 bis 15 s Pause (105 Pakete in rund 13 Minuten)".
  - Job-Log 143549234181: 105 Pakete begonnen von 14:47:10 bis 15:01:54 UTC, das sind 14:44 Minuten. Abstände 0 bis 210 s: 36-mal 0 s, 10-mal über 15 s.
  - Die großen Pakete zeigen eine gleichmäßige Drossel von rund 57 kB/s (libicu-dev 11,9 MB in 210 s, libcodec2 9,0 MB in 154 s, fonts-freefont 5,6 MB in 96 s). Im Rennen maß derselbe Spiegel 2576 kB/s.
  - Für 138 MB hätte das rund 40 Minuten gebraucht. „Gehangen hat kein Abruf" stimmt.
  - Folge fürs Gegenmittel: Das Rennen misst nur das Anfangstempo an einer kleinen Liste. „Nach 4 Minuten mit dem anderen Spiegel neu beginnen" oder ein Paketcache hilft, ein Pausen-Timeout nicht.
  - Vorschlag: Satz durch „gedrosselt auf rund 57 kB/s, 105 von 138 MB-Paketen begonnen in knapp 15 Minuten" ersetzen.

- **V4: Ein roter Lauf fehlt in der Liste.** `/home/user/wunderkompass/.qa-output/browser/zeiten-verlauf.jsonl` Zeile 69: `spiel-auswahl` in Firefox rot, fertig 14:41:16 UTC, 1,2 s, Stand `7404109+geändert`.
  - Er steht weder im Auftrag noch im PR-Text unter „Rote Läufe, die keine Gegenproben waren".
  - Ein Log dazu gibt es im Scratchpad nicht (`fix-drei-engines.log` endet mit dem grünen WebKit-Lauf um 14:41:11). Die Ursache kann ich nicht belegen; 1,2 s spricht für einen Abbruch beim Start.
  - Firefox war danach grün (14:47:03 UTC auf `936628c`, und auf GitHub).
  - Vorschlag: mit Ursache in den PR-Text nachtragen.

**Später / BACKLOG:**

- **S1: `fokusNachAntwort` ohne Bereich.** `/home/user/wunderkompass/tests/browser/harness.mjs` (rund Zeile 195-209) nimmt jeden `.lab-feedback`- oder `.game-feedback`-Kasten der Seite. `.lab-feedback` gibt es auch in Laboren (`app/animal-inquiry.tsx:47`, `app/people-evidence.tsx:41`). An den zwei heutigen Stellen ist nur ein Raum offen. Vorschlag: mit `tasteAuf` im Werkzeug-PR einen optionalen Raum-Parameter.

- **S2: Liste der Fokuswege unvollständig.** `/home/user/wunderkompass/docs/fehler-nicht-wiederholen.md:68` und PR-Text Zeile 44 („allen Fokuswegen"):
  - Es fehlen die Mini-Mission am Globus (`app/earth-explorer.tsx:375`, ohne Riegel) und `fokusImFrischenSpiel`.
  - „Ordnen" meint zwei Stellen (`app/learning-games.tsx:66`, `app/kern/karte/ordne-richtig.tsx:40`).
  - Mit dem Rezept aus V1 erledigt sich das von selbst; sonst „allen" streichen.

- **S3: Zahlen im BACKLOG und im Technik-Bericht.**
  - `/home/user/wunderkompass/BACKLOG.md:550`: „Install webkit 16:48" ist die Wanduhr, die Meldung des Skripts sagt 16:47 (maßgeblich laut meiner Anleitung).
  - Ebenda: „am 01.12. liefen zwei Installationen mit 20:13 Minuten in die Grenze". Im Lauf 46665612991 waren es vier (Firefox und WebKit, je im ersten und zweiten Versuch), dazu zwei abgebrochene Pflicht-Checks.
  - `/home/user/wunderkompass/docs/entwurf/2026-12-02-zurueck-im-spiel-spaeter-fund-technik.md` nennt `spiel-fokus.mjs:153-154`, der Kommentar steht in 157-158.

- **S4: Läufe auf `936628c` mit „+geändert".** PR-Text Zeile 43 nennt 59,6 / 58,3 / 50,6 s „auf `936628c`".
  - Im Protokoll trägt der Chromium-Lauf (14:47:56) „+geändert", der Firefox-Lauf (14:47:03) `commitAmEnde 936628c+geändert`.
  - Geändert waren nur Übertrags-Pfade, sonst gäbe es den Beleg für `936628c` nicht. Kein Schaden, ein halber Satz dazu wäre ehrlich.
  - Der Lauf auf `44bdb28` ist sauber (kein „+geändert", kein `commitAmEnde`).

- **S5: `CLAUDE.md`, Absatz „Seitenwechsel im Test".** Dort stehen `klickNachRuhe`, `fokusZurueck`, `dialogSchliessen` und `passSchliessen`, nicht aber `fokusNachAntwort` oder die allgemeine Regel. Wegen „Weniger Papier" kann das bewusst bis zu `tasteAuf` warten; dann dort einen Satz.

**STATUS.md (Frage „fehlt dort noch etwas?"):**
- Zeilen 23, 47, 66 und 67 sind in `3ef4773` wie angekündigt nachgeführt und stimmen („fünfmal", Technik-Prüfung nach dem späten Fund, nur noch *Dauer* offen).
- Es fehlt noch `/home/user/wunderkompass/STATUS.md:51`: Die Aufzählung des Werkzeug-PR („ganz und nicht gekürzt") nennt weder `tasteAuf` mit Sperrklinke noch das Rennen in `learning-tasks` noch die vorgezogene Installationsdauer. Die drei Punkte stehen im BACKLOG nicht im Abschnitt des Werkzeug-PR (Zeilen 532, 533 und 550). Zeile 66 erwähnt sie nur beim Helfer; ein neuer Chat liest Zeile 51 als Umfang.

## 4. Fragen

- **Enter gedrückt halten:** Nach einer richtigen Antwort wandert der Fokus im nächsten Bild auf „Nächste Aufgabe". Hält ein Kind Enter gedrückt, könnte die Tastenwiederholung die Erklärung überspringen. Das ist altes Verhalten und nicht gemessen. Klärung: kleine Probe in `spiel-fokus` mit `keyboard.down('Enter')` und Wartezeit, prüfen, ob „Aufgabe 2" erscheint.
- **Roter Firefox-Lauf 14:41:16 UTC** (V4): Was war die Ursache?

## 5. Geprüft und in Ordnung

- **Diff `7404109..44bdb28`:** nur `tests/browser/harness.mjs` (reiner Zusatz), `tests/browser/spiel-auswahl.mjs` (Zeilen 394 und 632, beide Geräte 390 px Touch und 1280 px Tastatur) und Unterlagen. Die App ist seit `5a93f94` unverändert.
- **Neuer Kopf `3ef4773`** (während der Prüfung dazugekommen, 15:13:44 UTC): ganz gelesen, nur `BACKLOG.md`, `CHANGELOG.md`, `STATUS.md` und die Fehlerliste. Autor und Committer stimmen, kein Modellname in der Betreffzeile.
- **Eigene Probe** in WebKit gegen eine Kopie des Builds von `44bdb28` (eigener Server, 15:13:16 bis rund 15:16 UTC, Bild-Bremse 150 ms, Pause 400 ms vor Enter):

  | Fall | ohne Hilfe | mit Hilfe |
  |---|---|---|
  | A: Logo nach Antwort, 1280 px | ROT (Enter trifft „Nächste Aufgabe", danach `#games/world/food`, Aufgabe 2 von 5) | grün (Hilfe nach 155 ms, danach `#home`) |
  | B: „Wissen vertiefen" nach Antwort | ROT (danach `#games/classic/habitats`, Aufgabe 2 von 4) | grün (danach `#world/topic/animal-giraffe`) |
  | A bei 390 px | nicht gemessen | grün (156 ms) |
  | Falsche Antwort | nicht gemessen | Hilfe rot nach 5 s mit klarer Meldung (so gewollt) |

  Der Mechanismus und die Korrektur sind damit an beiden Stellen unabhängig bestätigt.
- **GitHub, Job-Logs gelesen:**
  - `7404109`: WebKit rot genau an `nachStart` aus `spielAusDialog`, passt zum Mechanismus.
  - `936628c`: beide Engine-Schnellprüfungen grün; Pflicht-Check rot nur an der Installation.
  - `44bdb28`: Pflicht-Check grün (fertig 15:12:24 UTC, Installation 1:01 Minuten), WebKit grün (15:10:41), Firefox grün (15:11:17).
- **Lokal:** `pnpm run check` auf `44bdb28` grün, Build 15:03:34, fertig 15:13:07 UTC, 26 Suiten in Chromium plus WebKit-Kurzprüfung. `ERGEBNIS_ZEIT` im PR-Text stimmt.
- **Zahlen:** CHANGELOG 7+9+6+7 = 29, „Späte Funde: 1", „fünfmal", sechs geänderte Helfer-Anleitungen, Commit `6caf43e` vom 25.11.2026, 2576 gegen 2201 kB/s, Lauf 46906285498.
- **Suitennamen** des PR-Texts mit `--liste`: Exit 0.
- **Aufräumen:** `git status` sauber, kein eigener `preview-server` mehr, keine neue Protokollzeile durch meine Proben. Proben liegen nur unter `/tmp/claude-0/-home-user-wunderkompass/848523f3-a277-52d1-949f-3536e3102c19/scratchpad/np4/`.

## 6. Nicht geprüft

- Endergebnis der CI auf `3ef4773` und auf dem kommenden Berichts-Commit.
- Eigene Probe in Firefox und Chromium (nur WebKit; dort war der Fund). Die Suite selbst war in allen drei Engines grün.
- `learning-tasks.mjs:75-76` nicht nachgestellt, nur am Code gelesen.
- Die Gegenprobe des Auftraggebers zur klaren Meldung auf der Mini-Seite nicht wiederholt; stattdessen die echte Meldung nach falscher Antwort gemessen.
- Keine großen Suiten, keine Vorschau.

## Ideen

1. **Bild-Bremse mit Tastenpause als fester Stresslauf:** `QA_FRAME_DELAY_MS` allein schiebt das Bild hinter den Tastendruck und macht das Rennen unsichtbar; erst eine Pause zwischen `focus()` und Taste zeigt es. Bei `tasteAuf` einen Schalter vorsehen (z. B. `QA_TASTEN_PAUSE_MS`), den der Stresslauf in `/pruefen` mit setzt. Dann wäre dieser Fund lokal rot gewesen.
2. **Paketspiegel:** Das Rennen misst nur das Anfangstempo. Nach dem ersten großen Paket oder nach 60 s die echte Rate prüfen und unter einer Schwelle (z. B. 500 kB/s) einmal auf den anderen Spiegel wechseln. Beleg: 57 kB/s nach gemessenen 2576 kB/s im Job 143549234181.

## Für meine Anleitung

1. Punkt 5: das einzeilige Rezept durch die Fassung mit `-A3` ersetzen (V1). Dazu: „Bei einem späten Fund aus einem Tastenrennen stellst du ihn mit Bild-Bremse und Pause vor der Taste in einer weichen Probe nach, mit und ohne Korrektur, an jeder korrigierten Stelle einzeln, dazu den Gegenfall (falsche Antwort), in dem die neue Hilfe rot werden muss."
2. Punkt 10 (CI-Sätze): „Sätze über das Tempo eines Spiegels rechnest du am Log nach (Paketgröße durch Abstand der `Get:`-Zeilen, größte Abstände, Zahl der Pakete, Spanne) und vergleichst mit dem Wert aus dem Rennen."

---

## Was daraus wurde (Claude, 02.12.2026)

| Fund | Entscheidung | Wo |
|---|---|---|
| V1 Suchrezept findet mehrzeilige Fokuswege nicht | Rezept mit `-A3` übernommen, an der Ausgabe geprobt (findet `spiel-fokus.ts:17/50`, `ordne-richtig.tsx:40`, `neuigkeiten-ansicht.tsx:17`, `hash-route.ts:89`) | Fehlerliste (Eintrag „Tastendruck, während die Seite den Fokus noch verschiebt“), `schluss-pruefer.md` Punkt 5, `technik-pruefer.md` Punkt 8 |
| V2 PR-Text an vier Stellen | Endgültiger Stand mit Beleg für die Unterlagen-Commits und GitHub-Läufen des echten Kopfs; „ohne dass ein Browser-Test lief“; Tippfehler; 15 Ideen und die drei Nachträge für den Werkzeug-PR | PR-Text |
| V3 Spiegel-Ausfall falsch beschrieben | Am Log nachgerechnet: nach 2576 kB/s im Rennen auf rund 57 kB/s gedrosselt, 105 Pakete in knapp 15 Minuten begonnen; Gegenmittel „Rate nach 60 s messen, unter 500 kB/s wechseln“ (Idee 2) | `BACKLOG.md` (Paketspiegel), Fehlerliste, `CHANGELOG.md`, PR-Text, Kommentar auf GitHub korrigiert |
| V4 roter Firefox-Lauf 14:41:16 UTC fehlt | Ursache: Ich habe den Lauf selbst mit `TaskStop` abgebrochen, weil sich `spiel-auswahl.mjs` während des Laufs noch änderte (deshalb 1,2 s und „+geändert“); kein Testfehler. Danach grün um 14:47 UTC und auf GitHub | PR-Text unter „Rote Läufe, die keine Gegenproben waren“ |
| S1 `fokusNachAntwort` ohne Raum | Optionaler Raum-Parameter zusammen mit `tasteAuf` | `BACKLOG.md`, Werkzeug-PR |
| S2 Liste der Fokuswege unvollständig | Erledigt mit dem Rezept aus V1; die Liste nennt jetzt auch Mini-Mission und `fokusImFrischenSpiel` und sagt „die Liste veraltet, das Suchrezept nicht“; PR-Text ohne „allen Fokuswegen“ | Fehlerliste, PR-Text |
| S3 Zahlen im BACKLOG und im Technik-Bericht | 16:47 laut Skript; am 01.12. vier Installationen und zwei abgebrochene Pflicht-Checks; Zeilen 157-158 als Korrektur vor dem Wortlaut des Technik-Berichts | `BACKLOG.md`, Technik-Bericht |
| S4 Läufe auf `936628c` mit „+geändert“ | Halbsatz im PR-Text: geändert waren nur Unterlagen, die mit `44bdb28` kamen | PR-Text |
| S5 `CLAUDE.md` „Seitenwechsel im Test“ ohne die Regel | Ein Satz, sobald `tasteAuf` da ist (ein Satz für die Hilfe statt zwei) | `BACKLOG.md`, Werkzeug-PR |
| STATUS Zeile 51 ohne die drei Nachträge | Aufzählung des Werkzeug-PR ergänzt; die Installation steht jetzt auch im Abschnitt des Werkzeug-PR im BACKLOG | `STATUS.md`, `BACKLOG.md` |
| Frage: Enter gedrückt halten | Altes Verhalten, nicht gemessen: kleine Probe mit `keyboard.down('Enter')` im Werkzeug-PR, erst danach entscheiden | `BACKLOG.md`, Werkzeug-PR |
| Frage: Ursache des roten Firefox-Laufs | Siehe V4 | – |
| Idee 1 `QA_TASTEN_PAUSE_MS` im Stresslauf | Übernommen in den Eintrag zu `tasteAuf` | `BACKLOG.md`, Werkzeug-PR |
| Idee 2 Spiegel-Rate nach 60 s prüfen | Übernommen in den Paketspiegel-Plan, umgesetzt im Werkzeug-PR | `BACKLOG.md` |
| Für meine Anleitung 1 und 2 | Beide übernommen: Nachstell-Probe mit Bild-Bremse und Pause samt Gegenfall (Punkt 5), Spiegel-Tempo am Log nachrechnen (Punkt 10) | `.claude/agents/schluss-pruefer.md` |
