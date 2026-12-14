# Technik-Prüfung nach dem späten Fund in PR #150: „too much recursion“ in Firefox (09.12.2026)

Bericht des `technik-pruefer` (opus/high), ungekürzt. Auftrag: Pflichtprüfung nach dem späten Fund (`CLAUDE.md`, Abschnitt Helfer): Engine-Schnellprüfung firefox auf 55de01da rot (Lauf 48255432006, Job 148135856787), `spiel-auswahl` mit „too much recursion“ in `foldSearch`. Vorher: [Schlussprüfung](2026-12-09-css-pruefung-schlusspruefung.md), S1 und F1. Proben-Skripte lagen im Scratchpad (gehen mit dem Chat verloren; die Ergebnisse stehen hier).

**Ergebnis:** Der rote Firefox-Lauf ist sehr wahrscheinlich ein bekannter Fehler in Firefox selbst (Mozilla-Bug 2096645, behoben ab Firefox 162) und kein Fehler im PR oder in der Suche. Kinder bemerken ihn nicht, wenn er beim Anzeigen passiert. Ihre Einträge stimmen im Kern, aber „Ursache ungeklärt“ und der nächste Schritt im BACKLOG sind jetzt überholt.

## Befunde

### Bald

**B1: Die Ursache ist gefunden. Die Einträge in Fehlerliste und BACKLOG sagen noch „ungeklärt“** (`docs/fehler-nicht-wiederholen.md:100`, `BACKLOG.md:491`).
- **Der Bug:** Mozilla-Bug 2096645 „"Too much recursion" message from seemingly random functions“, Komponente JavaScript Engine. Ich habe ihn über die REST-Schnittstelle von bugzilla.mozilla.org gelesen.
  - Ursache laut Patch-Text: ein Wettlauf in `JSContext::resetJitStackLimit`. Fordert ein Hintergrund-Thread gerade in diesem Moment eine Unterbrechung an, landet ein Merkwert in `jitStackLimitNoInterrupt`. Die nächste Prüfung der Stapelgrenze, unter anderem im Regex-Code (`RegExpAPI.cpp`), meldet dann „too much recursion“, obwohl der Stapel flach ist.
  - Behoben laut Bugzilla: `cf_status_firefox162/163: fixed`, `esr153: fixed`, Patch vom 25.11.2026.
  - Das Beispiel im Bug: Headless-Firefox unter Linux in der CI, flacher Stapel, lokal und beim Wiederholen nicht nachstellbar. Der Code dort ist `str.replace( /[\u00…` und damit fast derselbe wie unser `foldSearch`.
- **Beleg im Job-Log 148135856787:**
  - Firefox 159.0 (Playwright firefox v1572), Image ubuntu-24.04 20261129.29.1, AWS us-east-1.
  - Spalte `search-ranking-BhmTLyKI.js:1:12` ist das erste `.replace(/[­​-‍⁠﻿]/g,…)`.
  - Spalte `:1:537` ist `foldSearch(keywords)`, der erste Aufruf in `prepareSearchDocument` (beides nachgezählt in `dist/assets/…`, gleiche Hash-Namen wie in der CI).
  - Dieses Regex ist eine einzige Zeichenklasse ohne Rückverfolgung. Die Vermutung der Schlussprüfung, dem Regex sei unter Speicherdruck der Stapel ausgegangen, passt darum nicht.
- **Lokal:** dieselbe Firefox-Version 159.0 (v1572, `/opt/pw-browsers`). Playwright 1.65.2 ist die neueste Version. `1.66.0-alpha-2026-12-09` bringt Firefox 160.0 (r1584, `browsers.json` über jsdelivr gelesen), also noch ohne den Fix.
- **Vorschlag für die Fehlerliste, Zeile 100**, rund 700 Bytes:
  > (PR #150, 09.12.2026, später Fund; wohl auch 23.11.2026 in `offline-resilience`) Firefox 159 meldete „too much recursion“ in `foldSearch` (ohne Rekursion), React erholte sich (#520); lokal 18 von 18 grün. Wahrscheinliche Ursache: Firefox-Bug 2096645 (Wettlauf um die Stapelgrenze, behoben ab Firefox 162), etwa 1 von 100 Firefox-Jobs. Gegenmittel: Meldung und Stapel in den Bericht, zuerst alle roten CI-Logs und den Fehlertracker der Engine nach dem Wortlaut durchsuchen, dann einmal mit Grund wiederholen (`/pr`, Schritt 6); [Hinweis im Runner, siehe Idee 1].
- **Vorschlag für das BACKLOG:** Den Schritt „`foldSearch` in Firefox mit langem Text und tiefem Stapel nachstellen“ ersetzen, denn er ist erledigt (Probe unten). Neu: „Erledigt, sobald Playwright Firefox ≥ 162 bringt; bis dahin ist #520 mit ‚too much recursion‘ in Firefox ein bekannter Engine-Fehler.“
- **Messwerte im CHANGELOG:** „lokal nicht nachstellbar“ darf bleiben. Gut wäre der Zusatz „vermutlich Firefox-Fehler 2096645“.

**B2: Der Fehler kam schon einmal vor, ohne Ursache.**
- 23.11.2026, Lauf 45143089438, Job 137585658667, Vollprüfung firefox, `FAIL offline-resilience 860.2 s`. Gemeldet wurde nur `Minified React error #520`, ebenfalls mit Firefox 159.0 v1572.
- Genau dieser Fall war der Anlass für die Meldung `WK-URSACHE` (Commit bb952617, „In der CI-Vollprüfung (Lauf 253, Firefox, offline-resilience) war bisher nur „#520“ zu sehen“). Das Werkzeug hat sich jetzt bezahlt gemacht.
- Ob es dieselbe Ursache war, ist nicht belegt; damals fehlte `error.cause`. Die Fehlerliste sollte ihn trotzdem als möglichen ersten Fall nennen.
- **Häufigkeit:** Ich habe alle 147 roten Job-Logs aus 109 roten Läufen nach „too much recursion“, „#520“ und „InternalError“ durchsucht: genau diese 2 Treffer. Seit 23.11. gab es 189 fertige Firefox-Jobs (162 Engine-Schnellprüfung, 27 Vollprüfung). Das ergibt rund 1 %, beim heutigen Tempo von etwa 12 Firefox-Jobs am Tag also etwa ein Vorfall pro Woche.

### Klein

**K1: Zwei Kleinigkeiten in der Schlussprüfung** (`docs/entwurf/2026-12-09-css-pruefung-schlusspruefung.md:16` und `:19`).
- „aus einem Klick-Handler“ stimmt nicht. Unten im Stapel steht `C` ← `EventHandlerNonNull*re<`: Das ist die MessageChannel-Aufgabe des React-Schedulers, also ein gleichzeitiges Rendern (concurrent). Dazu passt #520: React meldet ihn nur, wenn es ein gleichzeitiges Rendern synchron wiederholt hat.
- „der einzige Suchschritt“ stimmt nicht ganz. `spielAusDialog` läuft zweimal, mit 390 px Tippen und mit 1280 px Tastatur (`tests/browser/spiel-auswahl.mjs:116`), beide auf „/“. Welcher Durchgang rot war, ist nicht abzulesen.
- Der Rechenschritt im `useMemo` auf Zeile 18 ist `indexedEntries`. Er läuft beim Öffnen und noch einmal, wenn die Kapiteltexte nachgeladen sind, denn `inSucheTippen` wartet darauf (`harness.mjs:119`). Der Fehler lag wahrscheinlich im zweiten Lauf; das ist nicht belegt.
- Den Bericht nur ändern, wenn er ohnehin angefasst wird.

## Zu den einzelnen Fragen

**1. Frühere Fälle:** siehe B2. Nur einer, am 23.11., nur „#520“.

**2. Umgebung:**
- CI: Firefox 159.0 v1572, Runner-Image ubuntu-24.04 20261129.29.1, Hosted Compute Agent 20261111.635. Den Speicher nennt das Log nicht; 4 vCPU und 16 GB sind eine Annahme, nicht geprüft.
- Lokal: dieselbe Firefox-Version, 4 CPUs, 15 GB.
- Ablauf: Der Job lief von 07:50:32 bis 07:58:52 UTC. Der Browser-Schritt startete 07:51:21, mit `--jobs 2`. `spiel-auswahl` lief von 07:52:09.7 bis 07:53:08.9 (59,2 s), parallel zu `habitat-answer-semantics` und danach `retained-answer-wording`.
- Der Suchschritt ist der letzte Test der Suite (`spiel-auswahl.mjs:108–116`). Der Fehler fiel also in den letzten rund 15 s, etwa 2,5 Minuten nach Jobstart.
- Die übrigen 25 Suiten waren grün. Der Kopf 2daec8f0 ist in der CI vollständig grün, auch die Engine-Schnellprüfung firefox (Start 08:23:40 UTC).

**3. Bewertung:**
- **Kein Weg zu tiefer Rekursion im Code:**
  - Alle Regexe in `foldSearch` sind linear: Zeichenklassen, `+` ohne Verschachtelung.
  - `normalize` und `toLocaleLowerCase` laufen über ICU.
  - Die längste echte Eingabe hat 1043 Zeichen (594 Einträge aus Reisen, 80 Kapiteln, Glossar, `WORLD_INDEX`, Spielen, Laboren und Warum-Fragen, zusammen 144 476 Zeichen; Orte fehlen, sie sind kurz).
- **Firefox-Probe** (Playwright direkt, `about:blank`, nachgebaute Funktion, echte Eingaben, kein `dist/`):
  - 178 200 Aufrufe von `prepareSearchDocument` (300 Runden), rund 0,9 Millionen `foldSearch`: 0 Fehler, 5,0 s.
  - Stapelreserve: Eine leere Rekursion schafft 35 075 Ebenen. `prepareSearchDocument` auf dem längsten Text, dreifach übergeben, klappt noch unter 29 301 Ebenen. Der echte Stapel hatte rund 20 Ebenen.
- **Für Kinder:** Betroffen sein kann jede Firefox-Version vor 162, sehr selten. Passiert es beim Anzeigen (wie hier), wiederholt React das Rendern sofort und das Kind sieht nichts. Passiert es in einem Klick-Handler, geht genau diese eine Aktion verloren. Auf unserer Seite ist nichts zu reparieren, Firefox aktualisiert sich selbst.
- **Wovon ich abrate:** von Firefox-Einstellungen in den Tests (zum Beispiel Regex-JIT aus). Sie ändern die Engine gegenüber den Geräten der Kinder und decken den Wettlauf ohnehin nicht sicher ab.

**4. Ihre Einträge:**
- Größen: Fehlerliste 34 628 Bytes (unter dem Hinweis bei 36 000), Zeile 100 hat 513 Bytes, BACKLOG-Zeile 491 steht unter „Technik und Prüfung“. Ort und Länge passen.
- Inhalt: siehe B1.
- **Gegenmittel als Prüfung** (Regel „Neue Regel nur mit Prüfung“): siehe Idee 1. Ein Hinweis im Runner mit einem Test, der von selbst abläuft. Er schwächt nichts ab, die Suite bleibt rot.

**5. Arbeitssystem:**
- `/pr`, Schritt 6 („einen roten Job … höchstens einmal und nur mit Grund“) reicht aus, dort braucht es keine neue Regel.
- Was Zeit kostete: 18 lokale Nachstellläufe und ein Block in der Schlussprüfung, bevor jemand den Wortlaut im Fehlertracker der Engine suchte. Die Suche (Bugzilla REST, `summary=too%20much%20recursion&order=changeddate%20DESC`) brauchte unter einer Minute und lieferte den Bug als ersten Treffer.
- Vorschlag: In der Zeile der Fehlerliste (B1) zuerst CI-Logs und Fehlertracker durchsuchen, lokal nachstellen erst danach. Das Rezept gehört in meine Anleitung, Punkt 8 (unten).

## Geprüft und in Ordnung

- Job-Log 148135856787 ganz gelesen; Stapelspalten gegen `dist/assets/search-ranking-BhmTLyKI.js` und `global-search-CuyIkVjn.js` gezählt.
- Artefakt `browser-schnell-firefox` (ID 16260148862) geladen: `firefox/spiel-auswahl/bericht.json`, Adresse „/“, keine Bilder, Zeitstempel 07:53:08.
- 147 rote Job-Logs durchsucht; 189 Firefox-Jobs seit 23.11. gezählt.
- Zeitgrenzen: Engine-Schnellprüfung `timeout-minutes: 35` gegen Median 8,3 und Maximum 20,6 Minuten über 162 Jobs (die letzten 40: Median 8,5, Maximum 9,5). Genug Puffer.
- Check-Läufe: 0c05dd35 ist ganz grün, inklusive Engine-Schnellprüfung firefox. 2daec8f0 ist grün.
- Diff 55de01da..2daec8f0: Er ändert `app/` nicht.
- `/pr`, Schritt 6 gelesen.
- `git status` war sauber, ich habe nichts im Repository geändert.

## Nicht geprüft

- Dass der Wettlauf wirklich unsere Ursache ist: Nachweisen ließe er sich nur mit Firefox ≥ 162 über viele Läufe. Die Zuordnung bleibt darum eine starke Vermutung, kein Beleg.
- Wann Playwright Firefox 162 ausliefert: unbekannt. Die nächste Version 1.66 bringt 160.
- Speicher und CPU-Zahl des Runners: nicht im Log.
- Ob 1.66 bei Erscheinen schon 7 Tage alt ist: nicht relevant, weil 1.66 den Fix nicht enthält.
- Lokale Firefox-Läufe aus früheren Chats: Der Verlauf ist mit dem Chatwechsel verloren, darum fehlen sie im Nenner der Häufigkeit.

## Ideen

1. **Hinweis im Runner mit Ablaufdatum** (gegen einen echten Fehler, etwa einmal pro Woche):
   - Was: Steht in den Browserfehlern einer Firefox-Suite „too much recursion“ und ist die Firefox-Hauptversion kleiner als 162 (`browser.version()`), hängt `tests/browser/run.mjs` oder `scripts/browser-errors.mjs` eine Zeile an: „bekannter Firefox-Fehler (Bug 2096645, behoben ab 162): einmal mit Grund wiederholen“. Die Suite bleibt rot.
   - Unit-Test: Der Hinweis erscheint bei 159 und nicht bei 162. Dazu eine Sperrklinke, die `browsers.json` liest: Bringt Playwright Firefox ≥ 162, wird sie rot mit „Sonderfall entfernen“.
   - Kosten: rund 20 Zeilen, Test unter 1 s.
   - Nutzen: Der nächste Vorfall kostet eine Wiederholung statt einer Untersuchung.
   - Wovon ich abrate: von einer automatischen Wiederholung in der CI. Das wäre ein blindes Wiederholen.

## Für meine Anleitung

1. **Punkt 8, Rezept für Engine-Meldungen ohne Bezug zum Code:**
   - Zuerst den Wortlaut im Fehlertracker der Engine suchen: `curl -sS "https://bugzilla.mozilla.org/rest/bug?summary=<wortlaut>&order=changeddate%20DESC&include_fields=id,summary,status,resolution"`, dann `…/rest/bug/<id>` (Felder `cf_status_firefoxNNN`) und `…/rest/bug/<id>/comment`. `quicksearch=` lieferte nichts, `summary=` ging; geprobt 09.12.2026.
   - Die Browserversion der nächsten Playwright-Version steht in `https://cdn.jsdelivr.net/npm/playwright-core@<version>/browsers.json`.
2. **Punkt 8, Häufigkeit von Engine-Fehlern:** Alle roten Job-Logs herunterladen und durchsuchen (147 Logs in rund 3 Minuten, Wortlaut ohne Fachbegriffe des PR). Den Nenner bilden die fertigen Jobs dieser Engine seit dem letzten Versionswechsel (`runs?created=>=<datum>`, Jobs mit `select(.name|test("firefox"))`). Erst damit ist „1 von N“ belegt.

## Was daraus wurde

- **B1:** behoben: Zeile 100 der Fehlerliste neu (Bug 2096645, zuerst rote CI-Logs und Fehlertracker durchsuchen, dann einmal mit Grund wiederholen), BACKLOG-Punkt neu (erledigt mit Firefox ab 162), CHANGELOG-Messwerte mit dem Zusatz zum Firefox-Fehler, PR-Text mit „wahrscheinlich, nicht belegt“.
- **B2:** behoben: Der 23.11.2026 steht als möglicher erster Fall in Fehlerliste und BACKLOG, mit der Häufigkeit (etwa 1 von 100 Firefox-Jobs).
- **K1:** Der Bericht der Schlussprüfung bleibt wie geliefert; die Berichtigung (Aufgabe des React-Schedulers statt Klick-Handler, zwei Durchgänge von `spielAusDialog`) steht hier.
- **Idee 1:** im BACKLOG beim Firefox-Punkt („Sperrklinke auf `browsers.json`“; mit W).
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/technik-pruefer.md` („Fehlertracker der Engine“, „gegen die fertigen Jobs dieser Engine“).
