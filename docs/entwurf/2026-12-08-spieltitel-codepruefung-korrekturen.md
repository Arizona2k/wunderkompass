# Code-Prüfung der Korrekturen in PR #144: Test-Diff `2dc363e2..fbfec14a -- tests/`

**Geprüfte Stände:** Am Anfang war der Kopf `fbfec14a`, am Ende `7a91d215`. Der neue Commit „Vorausdenken zu PR #144“ ändert nur Unterlagen, `.claude/`, `CLAUDE.md`, BACKLOG und STATUS, aber nichts unter `tests/`. Die Ergebnisse gelten darum auch für `tests/` auf `7a91d215`.

Gearbeitet habe ich in einer eigenen Kopie: `/tmp/claude-0/s/904634017233/scratchpad/cp-nachpruefung-144/kopie` (aus `git archive fbfec14a`). Es gab keine Browser-Läufe, ich habe nichts geändert und keinen Prozess beendet.

## 1. Ergebnis
Bereit. Nichts blockiert den Merge, nichts muss vor dem Merge behoben werden. Es gibt vier kleine Punkte.

## 2. Befunde

**Blockierend:** keine.
**Vor dem Merge beheben:** keine.

**Klein**

- **K1. `readyRuhigBeiSanftemRollen` prüft nicht, ob die Seite überhaupt gerollt hat.** Stelle: `tests/browser/spiel-auswahl.mjs:478-481`.
  - Der Schritt vergleicht nur `scrollY` direkt nach `ready` mit `scrollY` 1 s später.
  - Fehlerfall: Muss die Seite irgendwann nicht mehr rollen, steht dort immer `0 === 0`. Das kann passieren, wenn das Spiel seinen Titel bei 1440×950 nicht mehr ins Bild rollt oder wenn sich die Kopfleiste ändert. Der Schritt bleibt dann grün, prüft aber nichts mehr. Der Bericht verspricht trotzdem „danach rollt die Seite nicht mehr“.
  - `readyWartetAufSpielraum` hat eine solche Absicherung (`festgehalten === 1`), dieser Schritt nicht.
  - Vorschlag: `assert.ok(gleich > 0, 'der Spielraum hat seinen Titel ins Bild gerollt')`. Laut Bericht liegt die Endlage in Firefox bei 109.

- **K2. Die Sperrklinke für das Warten auf den Pass-Knopf hat Lücken, die ihr Kommentar nicht nennt.** Stelle: `tests/browser-warten.test.mjs:316-320`.
  - Mit dem exportierten `WARTEN_AUF_PASS_KNOPF` geprobt, nicht erkannt werden:
    - `page.waitForSelector('[aria-label="Entdeckerpass öffnen"]…')`
    - `….locator('[aria-label="Entdeckerpass öffnen"]').first().waitFor()` (ebenso `.nth()` und `.filter()`)
    - eine über mehrere Zeilen umgebrochene Kette `page⏎ .getByRole(…'Entdeckerpass öffnen'…)⏎ .waitFor()`
    - `waitForFunction(() => document.querySelector('[aria-label="Entdeckerpass öffnen"]…'))`
  - Erkannt werden `getByLabel`, Namen als Regex und `waitFor({state})`.
  - Heute kommt keine der Lücken vor: `waitForSelector(` steht nirgends in `tests/browser`, umgebrochene Ketten auch nicht.
  - `.first()` und der Zeilenumbruch sind übliche Schreibweisen, keine Tricks.
  - Vorschlag: im Kommentar unter „Grenzen“ nennen, `waitForSelector` und `.first()`/`.nth()` gern gleich ins Muster aufnehmen. Den Rest ins BACKLOG.

- **K3. Die Sperrklinke für das Pass-Schreiben nimmt jedes `addInitScript` aus, auch mitten im Test.** Stelle: `tests/browser-pass-schreiben.test.mjs:7-8`, `imInitSkript`.
  - `await context.addInitScript(s=>localStorage.setItem('erde-entdecken:save:v3',s),text);await page.reload();` bleibt grün (geprobt).
  - Die Begründung „läuft vor der Seite“ gilt nur vor dem ersten Laden im Kontext.
  - Danach wählt `start()` die Datenbank, sobald deren `updatedAt` neuer ist (`app/local-progress-store.ts:113`). Die Änderung des Tests ginge dann still verloren.
  - Das ist aus dem Code abgeleitet, nicht im Browser gemessen. Vermutlich würde ein solcher Test eher fest rot als wackelnd.
  - Heute gibt es diese Form nicht. Das einzige Init-Skript ohne Bedingung steht in `journey-content.mjs:13`, in einem frischen Kontext.
  - Vorschlag: Im Kommentar „nur in einem frischen Kontext vor dem ersten Laden“ ergänzen, sonst BACKLOG.
  - Neue Trick-Formen neben S5, nur fürs BACKLOG: `localStorage.setItem (` mit Leerzeichen und `localStorage['setItem'](`.

- **K4. Der Hinweis zur Halte-Hilfe landet nur in der Konsole, der Bericht behauptet trotzdem B1.** Stelle: `tests/browser/spiel-auswahl.mjs:547` und `:550`.
  - Gibt `bilderBisZumSpielraum` erst nach der Frist frei, schreibt der Test nur ein `console.log`.
  - `report.checks` meldet B1 trotzdem als geprüft. Bei zwei Suiten parallel geht die Zeile in der Ausgabe leicht unter.
  - Vorschlag: Den Hinweis an den `report.checks`-Eintrag hängen, etwa „(ungebremst, Frist)“. Die Entscheidung aus S1 (kein Fehlschlag) bleibt.

## 3. Geprüft und in Ordnung

**Unit-Tests**
- Alle 100 Testdateien einzeln nacheinander in der Kopie: 716 bestanden, 1 rot.
- Der rote Test ist `unterlagen` („`public/world/` gibt es nicht in Git“). Das liegt an meiner Kopie: Dort ist `public` nur verlinkt. Im Hauptordner führt `git ls-files public/world` die Dateien auf.
- Die drei neuen oder geänderten Testdateien waren einzeln grün. Logs: `/tmp/claude-0/s/904634017233/scratchpad/cp-browser-warten.log`, `/tmp/claude-0/s/904634017233/scratchpad/cp-pass-umschreiben.log`, `/tmp/claude-0/s/904634017233/scratchpad/cp-browser-pass-schreiben.log`.
- `tests/pass-umschreiben.test.mjs` 30-mal neben der laufenden Suite (Last 10,5): 0 rot. Die Korrektur zu V1 (Versprechen statt fester Pause) wirkt.

**Gegenproben an der Hilfe `ready`** (in der Kopie, gegen `tests/browser-warten.test.mjs`)
- Jede der folgenden Mutationen macht den dafür gedachten Test rot:
  - Marke weg
  - zwei statt sechs Bilder
  - fünf statt sechs Bilder
  - `!steht` weg
  - `y`-Vergleich weg
  - Abkürzung außerhalb einer Spiel-Adresse weg
  - eigene Meldung bei jedem Fehler
- Der vm-Ansatz fängt auch Bezüge auf Dinge außerhalb der Seite ab.

**Gegenproben an `passUmschreiben`**
- Rot in 3 von 3 Läufen: nur ein ruhiger Durchgang, ohne Fassungsvergleich, ohne Fassung + 1, ohne Bild.
- Ohne `roh === letzte` bleibt alles grün. Das ist S3 und so im CHANGELOG berücksichtigt.

**`ready` und `bedienbar`**
- Der Runner reicht das `ready` aus `harness.mjs` an die Suiten weiter (`run.mjs:26`).
- Ungültige Spiel-Adressen enden mit der Umleitung auf `#games` (`spiel-auswahl.mjs:346-351`).
- Alle drei Spielfamilien rendern `.game-room` (`app/game-shell.tsx:12`).
- Neben `zurueckImSpiel` (jetzt `bedienbar`) gibt es keinen Test, der absichtlich während des Ladens klickt.
- Die Marke je Aufruf und der Zähler je Dokument halten auch beim Neuladen und beim zweiten Aufruf.
- `TimeoutError` wird richtig von „Seite geschlossen“ unterschieden.

**`readyWartetAufSpielraum`**
- Es gibt genau eine Datei `world-games-*.js` in `dist/assets`, sie wird nicht vorgeladen.
- Das Rennen um die Anfrage ist gelöst: Der Test wartet jetzt auf das Ereignis (`angefragt`).
- Die feste Pause von 500 ms dient nur einer Negativprüfung. Sie kann nicht falsch rot werden, nur unter Last schwächer prüfen.
- Die verlierende `waitForTimeout(26000)` im `Promise.race` erzeugt beim Schließen keinen unbehandelten Fehler.

**V1-Schritt in `wissenVertiefenNachLaden` (Zeilen 526-532)**
- `restoreRouteView` rollt sofort und setzt danach den Fokus im selben Aufruf (`app/hash-route.ts:50-62`).
- Darum ist die Lage des Knopfs fest, sobald der Test den Fokus sieht.

**Fünf umgestellte Pass-Schreibstellen**
- Sie liegen in `discovery-central`, zweimal in `retained-answer-wording` und zweimal in `spiel-auswahl`.
- Alle laden gleich danach neu, keine ruft die Hilfe zweimal ohne Neuladen.
- `offlineRetainedAnswerWording` läuft auf einer Karte, nicht auf einer Spiel-Adresse.

**Liste `warten-auf-pass-knopf.json`**
- 34 Stellen in 33 Dateien, alle einzeln mit Kontext angesehen.
- Laut Stichprobe von `backup`, `pass-spielstaende` und `globe-missions` steht keine Stelle auf einer Spiel-Adresse.
- Ein Tausch, ein gelöschter Eintrag oder eine erhöhte Zahl ohne neue Stelle macht den Test rot, weil er Gleichheit verlangt.
- Den Fall „Zahl erhöht und zugleich eine neue Stelle in derselben Datei“ sieht nur, wer den Diff prüft. Das steht so im Kommentar.

**Sonst**
- `git diff --check` ist leer.
- Die Lehren aus allen drei Berichten von heute habe ich nachgelesen. Keine dort genannte Korrektur wirkt nicht.

## 4. Nicht geprüft
- Browser-Läufe (laut Auftrag). Darum ist auch nicht gemessen, ob `readyRuhigBeiSanftemRollen` unter Last wackeln kann: Schriften oder Bilder über dem Titel, die nach `ready` fertig laden, könnten über die Scroll-Verankerung (die Browser-Funktion, die die Lage hält, wenn sich oben etwas verschiebt) `scrollY` um wenige Pixel ändern. Die Ersatzschriften sind zwar auf gleiche Maße abgestimmt, trotzdem nicht gemessen.
- Ob K3 im Browser wirklich still verliert oder fest rot wird.
- Ein Zeittest von `ready` unter `QA_FRAME_DELAY_MS`.
- Die Unterlagen-Änderungen in `7a91d215`.

## Ideen
1. **Gemeinsame Hilfe für die Sperrklinken.** Beide neuen Sperrklinken zerlegen Quelltext mit Regex Zeile für Zeile. Eine kleine gemeinsame Hilfe würde Kommentare entfernen und umgebrochene Ketten zusammenziehen, bevor gesucht wird: `.waitFor(` am Zeilenanfang und Ketten wie `.first().waitFor(`. Das schlösse K2 und den Fehlalarm bei Kommentaren (S5) für alle Sperrklinken in `tests/browser-*.test.mjs` auf einmal.
2. **Jede Negativprüfung mit Absicherung.** Jeder Schritt, der „danach passiert nichts mehr“ prüft, beweist vorher, dass vorher etwas passiert ist (wie `festgehalten === 1`). Anlass: K1. Ein Satz dazu in der Fehlerliste oder in der Anleitung des `schluss-pruefer` würde die Fehlerart abdecken.

## Für meine Anleitung
1. Prüfliste 4: „Eine Negativprüfung (‚danach rollt, ändert, lädt nichts mehr‘) braucht eine Absicherung, dass der Fall eingetreten ist. Sonst bleibt sie grün, wenn sich die Seite ändert.“
2. Vorgehen 3, Kopie: In einer `git archive`-Kopie mit verlinktem `public` wird `tests/unterlagen.test.mjs` falsch rot („`public/…` gibt es nicht in Git“). Diesen Test im Hauptordner gegenprüfen oder `public` vor `git add -A` echt kopieren.

## Was daraus wurde

- K1: Vorbedingung in `readyRuhigBeiSanftemRollen` (`tests/browser/spiel-auswahl.mjs`): Der Schritt belegt erst, dass die Seite gerollt hat (`gleich > 0`), sonst ist er rot.
- K2: Grenzen im Kommentar der Sperrklinke für das Warten auf den Pass-Knopf ergänzt (`tests/browser-warten.test.mjs`): `waitForSelector(…)`, `.first().waitFor()` (auch `.nth()`, `.filter()`), umbrochene Ketten, `waitForFunction` mit `querySelector`. Das Muster bleibt, bis ein gemeinsamer Leser kommt (BACKLOG „Gemeinsamer Leser für die Sperrklinken“).
- K3: Kommentar der Pass-Sperrklinke ergänzt (`tests/browser-pass-schreiben.test.mjs`): Init-Skript ohne Bedingung nur in einem frischen Kontext vor dem ersten Laden; die beiden neuen Trick-Formen ins BACKLOG.
- K4: Der Hinweis zur Halte-Hilfe steht jetzt auch im Prüfbericht (`report.checks` in `wissenVertiefenNachLaden`), nicht nur in der Konsole; kein Fehlschlag (Entscheidung aus S1).
- Idee 1: übernommen in `BACKLOG.md` („Gemeinsamer Leser für die Sperrklinken“), zusammen mit K2, K3 und den älteren Lücken-Einträgen.
- Idee 2: übernommen in `.claude/agents/code-pruefer.md` („Eine Negativprüfung“); die Fehlerliste ist voll (Deckel 40 000 Bytes), darum in der Anleitung des Helfers, der solche Schritte prüft.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/code-pruefer.md` („Eine Negativprüfung“, „Ist `public` dort nur verlinkt“).
