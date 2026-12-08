# Schlussprüfung PR #147 „Rennen-Paket“

08.12.2026, Helfer `schluss-pruefer`, Stufe high (Modell aus seiner Kopfzeile, laut Protokoll angekommen). Geprüfter Kopf `40b6bc17`, Basis `origin/test-live` (5c1c65f4). Proben des Prüfers lagen im Scratchpad und gehen mit dem Chat verloren; ihre Messwerte stehen unten.

## Ergebnis

Bereit mit kleinen Punkten: nichts blockiert. Ein kleiner Punkt an der Lese-Sperrklinke und zwei Textstellen sollten vor dem Merge noch hinein; dafür sind nur Unit-Tests und Unterlagen nötig, kein neuer Browser-Lauf.

## Befunde

### Vor dem Merge beheben

- **V1: Die Lese-Sperrklinke sieht eingewickelte Lesehilfen nicht** (`tests/browser-pass-lesen.test.mjs`, `hilfeAufrufe`). Es ist dieselbe Fehlerart wie V1 der Code-Prüfung, eine Ebene höher.
  - Betroffen: `tests/browser/spiel-auswahl.mjs` (`const runde = async () => (await pass()).gameSessions[SPIEL]?.challenge;`), `tests/browser/wissenskarte.mjs` (`spielstand`), dazu `keep` und `preserve` in `journey-inquiry-loader.mjs`, `journey-transfer.mjs`, `research-transfer.mjs`, `learning-task-offline.mjs` und eine Stelle in `science-originals.mjs`.
  - Fall: Ein neues `(await runde()).ids` gleich nach dem Klick auf „Neue Runde“ ließ die Zählung bei 14, der Test blieb grün. Ebenso blieb ein neues `await spielstand(page)` bei 24.
  - Vorschlag, an den echten Suiten geprobt: Legt die Zeile eines Hilfe-Aufrufs selbst eine Hilfe an, zählen auch deren Aufrufe.
    - Wirkung: 445 → 459 Stellen in sieben Dateien.
    - Das neue `runde()` wird dann rot (15 → 16), ebenso `spielstand(page)` (26 → 27).
  - Mindestens wären die Grenze im Kopf der Sperrklinke und der BACKLOG-Punkt nötig gewesen. Die Fehlerliste sagt, die Sperrklinke zähle „auch Aufrufe eigener Lesehilfen“.
- **V2: Zwei Sätze stimmen nicht ganz.**
  - `docs/fehler-nicht-wiederholen.md` sagt „schließen alle Suiten den Pass per Knopf über passSchliessen“. `tests/browser/audit-ui.mjs` klickt den Knopf aber weiter über die eigene Hilfe `closeAndFocus`. Die wartet selbst auf das Verschwinden und auf `fokusZurueck`, ist also gleichwertig.
  - Im Bericht des Rennen-Pakets steht `karte-stufen` in der Spalte „Suite“. Es ist aber eine Hilfsdatei der Suite `wissenskarte` (`--liste` gibt Exit 2).
- **V3: Der PR-Text „Prüfungen bisher“ ist veraltet.** Laut Auftrag war er ohnehin neu zu schreiben. Der Firefox-Stresslauf mit 4 Suiten und 1 Job ist eine Teilprüfung und soll so heißen.

### BACKLOG

- **B1: `passWarten` bricht ab, wenn die Seite gerade neu lädt** (`tests/browser/harness.mjs`, das `page.evaluate` vor dem `waitForFunction`).
  - Das `evaluate` überlebt keinen Dokumentwechsel, obwohl der Kommentar das Gegenteil verspricht.
  - Probe in Chromium, `page.reload()` nicht abgewartet, dann `passWarten`: 6 von 40 rot, zweimal gemessen, mit „Warten brach ab (page.evaluate: Execution context was destroyed …)“. Die alte Form mit `waitForFunction` war 0 von 12 rot.
  - Heute trifft es keinen der 28 Aufrufe.
  - Geprobte Korrektur: das `evaluate` streichen und das Löschen des alten Fehlers an den Anfang der Warte-Funktion legen. Damit 0 von 40 rot.
- **B2: Optionen an der Stelle von `arg` gehen still verloren.** `passWarten(page, pruefung, {meldung, timeout: 700})` wartete 5005 ms und meldete nur „der erwartete Stand“. Kein Aufruf tut das heute. Ein Halt kostet zwei Zeilen.
- **B3: `passWarten` ohne erwarteten Stand** (`s => Object.keys(s.progress).length`) kommt sofort zurück und senkt trotzdem die Liste. Die Sperrklinke kann das nicht sehen; es bleibt Sache der Code-Prüfung.
- **B4: `--betroffen` und umbenannte Dateien** (`scripts/gegenprobe.mjs`).
  - `git diff --name-only` läuft ohne `--no-renames`.
  - Probe im Wegwerf-Repository: Zieldatei umbenannt → „keine Liste“. Mit `--no-renames` → `laufzeit, tasten`.
  - Heute fängt das `tests/gegenproben.test.mjs` auf, weil die Datei fehlt.
  - `--betroffen --kennung x` hält mit einer irreführenden Meldung an.
- **B5: Die Leisten-Sperre kennt `activate(…)` nicht.** `tests/browser/learning-tasks.mjs` tippt bei 320 px weiter ohne Adressprüfung. Die Grenze steht im Kopf der Sperre, fehlte aber im BACKLOG-Punkt.
- **B6: Zwei Zweige von `bereichOeffnen` haben keinen Aufrufer** (`tippen: true`, `danach` als Locator).
  - Die Chromium-Probe bei 360 px Touch war in Ordnung.
  - In Firefox und WebKit laufen beide Zweige nirgends.
- **B7: Harmlose Fehlzuordnung.** `tests/browser/journeys.mjs` gilt `prepareOfflineJourneys` als Lesehilfe. Die Sperre zählt dort zu streng, nicht zu locker.

## Fragen

- War der Firefox-Stresslauf mit 4 Suiten und 1 Job so gewollt? Laut Kommentar in `harness.mjs` kamen die späten Funde mit Firefox, 150 ms und zwei Suiten gleichzeitig. `bereichOeffnen` steht in 15 Dateien, davon liefen in Firefox unter Bremse nur vier.

## Geprüft und in Ordnung (Auszug)

- **Protokoll:** Der Zeitenverlauf der Browser-Läufe hat keine rote Zeile.
- **CI-Läufe:** Je Commit kein roter Zwischenstand, `mergeable_state` clean.
- **Zahlen nachgezählt:**
  - 44 Leisten-Stellen in 15 Dateien.
  - 14 Pass-Knopf-Stellen in 11 Dateien.
  - 445 Lesestellen in 64 Dateien; in keiner Datei stieg die Zahl (Basis 482).
  - 20 neue Gegenproben.
  - CHANGELOG-Eintrag 1609 Bytes.
  - Paketcache-Zahlen in `STATUS.md`.
- **`passWarten`** (Chromium, 1280 und 360 px Touch):
  - „Ziel kommt nie“, `arg`, Rückgabewert, Fehler der Prüfung und geschlossene Seite verhalten sich richtig.
  - Alle 28 Aufrufe gegen die alte Fassung gelesen: gleichwertig oder strenger.
- **`bereichOeffnen`:**
  - Alle sechs Bereiche von sieben Startadressen und aus dem offenen Spiel.
  - Steht die Seite schon auf der Zieladresse oder auf leerer Adresse, hält die Hilfe mit klarer Meldung an.
  - Ein zweiter Aufruf hängt nicht.
- **`passSchliessen`** in jeder Art.
- **Sperrklinken:** Gegenproben selbst gefahren, Schreibweisen breit geprobt. Breite Suche: Außer `learning-tasks.mjs` bedient keine Suite die Leiste an der Hilfe vorbei, ohne die Adresse selbst zu prüfen.
- **Korrektur-Commits** d53d1d8a, f8b0218b und 88306419 gelesen. `--betroffen` wählt für diesen Diff die richtigen Listen.

## Nicht geprüft

- Eigene Läufe in Firefox und WebKit, wie beauftragt.
- Die Logs der grünen Vollprüfungs-Jobs.
- Eine Gegenprobe je umgestellter Suite-Datei.
- Den Chromium-Lauf der 20 Suiten aus dem Nebenordner (nur das Protokoll gelesen).

## Ideen

1. Halt in `passWarten` bei verrutschten Optionen (B2).
2. `gegenprobe.mjs --betroffen` dauert mit der Haken-Liste rund 10 Minuten (419 Fehler). Die Dauer soll als Zahl in den Satz von `/pruefen`; ein Haken-Fall erst nach einem echten Vorfall.

## Für meine Anleitung

1. Proben im Scratchpad mit `playwright` oder Importen aus `app/`: vorher einen Symlink auf `node_modules` anlegen, für gepatchte Kopien einen Ordner mit Symlinks auf `app`, `scripts` und `node_modules`. Sonst kommt `ERR_MODULE_NOT_FOUND`.
2. Neue Warte-Hilfen 40-mal gleich nach einem nicht abgewarteten `reload()` aufrufen und gegen die ersetzte Form zählen. Neue Sperrklinken, die Hilfen verfolgen, eine Ebene höher proben, also mit einer Hilfe, die eine Hilfe aufruft.

## Was daraus wurde

| Punkt | Entscheidung |
|---|---|
| V1 | Übernommen in `tests/browser-pass-lesen.test.mjs`: „Legt die Zeile eines Aufrufs selbst eine Hilfe an“. Liste in sieben Dateien einmal angehoben (445 → 459), eine Gegenprobe und ein Regelfall dazu. |
| V2 | Übernommen in `docs/fehler-nicht-wiederholen.md`: „außer audit-ui“. Im Bericht des Rennen-Pakets heißt die Zeile jetzt `wissenskarte` mit dem Hinweis auf die Hilfsdatei. |
| V3 | PR-Text „Prüfung“ neu aus den Läufen des Kopf-Commits geschrieben; der Firefox-Stresslauf über den ganzen CI-Satz mit 2 Jobs lief nach (siehe Frage). |
| Frage | Firefox-Stresslauf über den ganzen CI-Satz mit 2 Jobs nachgeholt; Ergebnis im Bericht des Rennen-Pakets. |
| B1, B2, B5, B6 | Ins BACKLOG („Rest aus dem Rennen-Paket“, Punkte 3 bis 5). B1, B2 und B6 ändern `harness.mjs` und verlangen dann eine neue Vollprüfung; heute trifft keiner einen Aufruf. Sie gehen mit dem nächsten Griff an `harness.mjs`. |
| B3 | Nicht übernommen: Eine Sperrklinke kann nicht sehen, ob eine Prüfung einen erwarteten Stand nennt; das bleibt Sache der Code-Prüfung. |
| B4 | Ins BACKLOG („Rest aus dem Rennen-Paket“, Punkt 6). Heute fängt `tests/gegenproben.test.mjs` den Fall auf. |
| B7 | Nicht übernommen: Die Sperre zählt dort zu streng, nicht zu locker. |
| Idee 1 | Wie B2 ins BACKLOG. |
| Idee 2 | Übernommen in `.claude/skills/pruefen/SKILL.md`: „rund 14 Minuten“ (gemessen von 19:51 bis 20:05 UTC; der Prüfer schrieb 10). |
| Für meine Anleitung 1, 2 | Übernommen in `.claude/agents/schluss-pruefer.md`: „Symlink auf node_modules“ und „eine Ebene höher proben“. |
