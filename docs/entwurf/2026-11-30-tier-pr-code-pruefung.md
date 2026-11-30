# Code-Prüfung Tier-PR (30.11.2026)

Helfer: `code-pruefer` (opus / high), geprüft auf Stand `f16716c` gegen `origin/test-live`. Bericht unverändert unten, darüber Claudes Entscheidungen.

## Entscheidungen (Claude)

| Fund | Entscheidung | Umsetzung |
|---|---|---|
| K1 Speichertest rot | Übernommen, Test nicht gelockert | `tests/animal-game-save-compatibility.test.mjs`: Testwert kommt von außerhalb der Fallenliste des Tieres; neuer Positivfall „gespeicherte Falle aus der eigenen Liste bleibt gültig“ |
| W1 Walross- und Igel-Alias ohne Test | Übernommen, breiter gelöst (Idee 2) | `tests/welt-spiel-antworten.test.mjs` mit `tests/fixtures/welt-spiel-antworten.json` für alle 7 Welt-Spiele; Gegenprobe: alte Walross-Futterantwort zählt nicht im Lebensraum-Spiel |
| W2 „Fleisch“ auf Profi immer richtig | Bewusst und befristet, bleibt | Im PR-Text ausdrücklich genannt; Ablösung im „Fleisch-Paket“ (nächster PR) |
| W3 Browserprüfung der Filter halb leer | Unit-Abdeckung bleibt, Browserfall später | Testtitel in `tests/world-selection-state.test.mjs` angepasst; BACKLOG, Ideen-Sammlung |
| W4 altes Skript mit alten Texten | BACKLOG | Bestehender Eintrag zu `content/author-world-content.py` ergänzt |
| Idee 1 ganzer Unit-Satz | Übernommen | `docs/fehler-nicht-wiederholen.md`, „Tests und Abläufe“; Anleitung des `code-pruefer` |
| Idee 2 Antwortliste der Welt-Spiele | Übernommen | siehe W1; `docs/fehler-nicht-wiederholen.md` |
| Für meine Anleitung 1 und 2 | Übernommen | `.claude/agents/code-pruefer.md` (Vorgehen Punkt 3, Prüfliste Punkt 1) |

## Bericht

### Ergebnis
Noch nicht bereit. Ein Unit-Test ist auf dem Branch rot und auf `test-live` grün. Damit schlägt `pnpm test` fehl, also auch der Pflicht-Check „Required quality checks“. Die Änderung selbst (Pass, Antworten, Runden) habe ich sonst als in Ordnung befunden.

### Befunde

#### Kritisch
**K1 – `tests/animal-game-save-compatibility.test.mjs:47` schlägt fehl. Blockierend: ja.**
- **Was passiert:** Der Test „factual games keep current canonical answer validation …“ bricht ab mit `food remains canonical, true !== false`.
- **Ursache:** Der Test nimmt für `food` als „fremde“ Antwort die erste Antwort eines anderen Tiers, die nicht in `current.answers` steht. Für den Elefanten (`pool[0]`) ist das „Fleisch“. Der PR hat „Fleisch“ in die Entdecker-Fallen des Elefanten aufgenommen (`app/world-game-tier-fallen.json`, Abschnitt `nahrung`, ab Zeile 718). Dadurch nimmt `validWorldGameOrder` die Reihenfolge `["Pflanzen", <feste Falle>, "Fleisch"]` zu Recht als gültig an.
- **Gegenprobe:** Dieselbe Testdatei läuft auf `origin/test-live` mit 4 von 4 grün, auf HEAD `f16716c` mit 3 von 4 (beides in eigenen Kopien im Scratchpad).
- **Bewertung:** Die App ist hier richtig, die Wahl des Testwerts ist zerbrechlich.
- **Vorschlag:** Den Schutz behalten, nur den Testwert sauber wählen: `outside` nur aus Antworten nehmen, die weder in `current.answers` noch in der Entdecker- oder Profi-Liste des Tiers stehen (`TIER_FALLEN.nahrung/lebensraum[current.id]`). Den Test nicht lockern.
- **Lehre:** Der Fehler blieb unbemerkt, weil nur „betroffene Dateien“ liefen. Der ganze Unit-Satz dauert rund 16 s (Idee 1).

#### Wichtig
keine.

#### Klein
**W1 – Testlücke bei zwei Futter-Aliassen. Blockierend: nein.**
- **Wo:** `tests/world-game-habitat-semantics.test.mjs:21–36`.
- **Was fehlt:** Der neue Test prüft die Aliasse für Biene, Axolotl, Grasfrosch, Fuchs und Waschbär. Nicht positiv geprüft werden Walross (Futter: „Vor allem wirbellose Bodentiere“) und Igel („Kleine wirbellose Tiere“).
- **Folge:** Wer einen dieser beiden Einträge in `app/world-game-habitats.mjs:288–293` löscht, bekommt keinen roten Test. Ein Kind mit gespeicherter alter Antwort sähe dann „Noch nicht ganz“.
- **Vorschlag:** Beide in die Schleife aufnehmen. Dazu den Gegenfall: Die alte Walross-Futterantwort gilt nicht im Spiel `habitats`.

**W2 – „Fleisch“ ist auf Profi immer richtig. Blockierend: nein, die Entscheidung ist bewusst und befristet.**
- **Wo:** `tests/ratemuster.test.mjs:57`, Ausnahme `welt:food:profi: ['fleisch']`.
- **Zahlen:** Auf Profi-Futter spielen 18 Tiere. 5 davon haben „Fleisch“ als richtige Antwort (Löwe, Gepard, Tiger, Eisbär, Jaguar). Keine der 18 Profi-Listen hat „Fleisch“ als Falle.
- **Folge:** Steht „Fleisch“ da, ist es immer richtig.
- **Bewertung:** Im Kommentar begründet, Ablösung durch das „Fleisch-Paket“ angekündigt. Bitte im PR-Text ausdrücklich nennen.

**W3 – Browser-Prüfung der Lebensraum-Filter ist nur noch halb aussagekräftig. Blockierend: nein.**
- **Wo:** `tests/browser/learning-navigation.mjs:154–163`.
- **Was passiert:** Seit der PR prüft die Suite das Zusammenführen von „&“ und „und“ nicht mehr wirklich. Kein Tier hat mehr „Wiesen & Gärten“ oder „Flüsse & Seen“, beide Prüfungen gelten darum von selbst.
- **Wo „&“ noch vorkommt:** Nur ein alter Filterstand in `history.state` (Zurück-Taste) kann die alten Werte noch tragen. Das deckt nur der Unit-Test `habitatFilterLabel` ab.
- **Nebenbei:** Der Testtitel in `tests/world-selection-state.test.mjs:26` sagt noch „the two reviewed habitat wording pairs“, es sind jetzt drei Zuordnungen.
- **Vorschlag:** Später einen Browserfall „Zurück mit altem Filterwert in `history.state`“ ergänzen, oder bewusst bei der Unit-Abdeckung bleiben.

**W4 – Alter Stand in der Nähe (Kein Bestandsschutz). Blockierend: nein.**
- **Wo:** `content/research/history.json:702` sagt noch „Karl Benz entwickelte …“. `content/author-world-content.py:134–135` enthält noch die alten Licht- und Auto-Texte („heißer Draht“).
- **Bewertung:** Zur Laufzeit liest beides niemand. Nur das alte Python-Skript liest `history.json`. Würde es noch einmal laufen, kämen die alten Texte zurück.
- **Vorschlag:** Skript entfernen oder ins BACKLOG.

### Geprüft und in Ordnung
- **Gespeicherte Antworten:**
  - Alle 7 geänderten richtigen Antworten haben einen Alias, getrennt je Spiel und je Tier.
  - `Object.hasOwn` wird auf beiden Ebenen benutzt. `__proto__`, `constructor` und `toString` werden abgewiesen, auch durch den Test.
  - Kein Alias steht in irgendeiner Fallenliste. Das prüft der Test „keine Tier-Falle wird als richtige Antwort gewertet“ für alle Listen.
  - Gegen die Fallen von `test-live` nachgerechnet: Keine alte Falle eines Tiers ist jetzt dessen richtige Antwort.
  - Zur Igel-Frage: Die alte Antwort „Kleine wirbellose Tiere“ ist zugleich die heutige Antwort des Feuersalamanders und eine Profi-Falle beim Jaguar. Weil der Alias nur beim Igel gilt, ist das unschädlich.
- **Wiederholungen im Pass:** Einträge `world-game:<spiel>:<id>` werden nie neu bewertet. Bei einer laufenden Aufgabe aus `test-live` passiert Folgendes:
  - Die alte Reihenfolge ist ungültig, weil die neue richtige Antwort fehlt.
  - Ersatz kommt über `rundenAntworten`.
  - Eine gespeicherte alte richtige Antwort führt zu `legacyCorrect` mit dem Hinweis „Deine frühere Antwort … passt fachlich“. Erfolg und Stempel bleiben.
  - Die Kartenfragen (`tests/fixtures/gespeicherte-antworten*.json`) sind unverändert. Im Katalog hat sich keine Frage-ID und keine Antwort geändert, nur Fakten, Quellen, `why`, Hinweise und Bauteilnamen.
  - Bauteile werden über ihre `id` gespeichert, nicht über den Namen („Glühdraht“ zu „Glühfaden“ ist darum unschädlich).
- **IDs und Links:** Alle 204 Karten-IDs sind noch da, kein Titel und keine Frage-ID wurde umbenannt. `stable-ids.json` ist unverändert. Bei Carl Benz sind nur Aliasse dazugekommen. Routen und Hash-Logik hat der PR nicht angefasst.
- **Filter:** `habitatFilterLabel` bildet „Gewässer, Wälder und Gärten“ auf „Teiche, Wälder und Gärten“ ab. Das Auswahlfeld zeigt den abgebildeten Wert (`world-view.tsx`), Anzeige und Filter passen also zusammen.
- **Runden-Logik:**
  - `profiVorerstNicht` greift nur bei neuen Runden auf Profi, über `weltSpielStufe` auch bei Experte.
  - Food-Profi: 18 Tiere bleiben, bei 8 je Runde, also kommt „die vorige Runde nicht gleich wieder“ (10 frei).
  - Eine alte gespeicherte Profi-Runde mit einem ausgeschlossenen Tier läuft mit dessen Profi-Liste weiter: `rundenAntworten` beachtet die Ausschlussliste nicht, und es sind mindestens 4 Einträge (Test).
  - Ein Stufenwechsel in der Runde startet über `neueWeltRunde`, also mit Ausschluss.
  - Eine fällige Wiederholung eines ausgeschlossenen Tiers wartet bis zur nächsten Entdecker-Runde. Es gibt keinen anderen Weg, der einzelne `world-game:`-Einträge startet.
- **Stufen-Vorschläge:**
  - Karte und Spiel haben getrennte Folgen. `folgeFuerRunde` behält `gefragt`, es bleibt also bei höchstens einem Vorschlag je Runde.
  - `vorschlagPasst` blendet „leichter“ nach einer richtigen zweiten Antwort aus. Alle 4 Aufrufer übergeben `richtig`.
  - Die Fokuswege (`onNein`, `flushSync`) sind unverändert.
  - Die Browser-Fälle (`karte-stufen.mjs`: „leichter“ nach zwei falschen, `playground.mjs`) bleiben gültig.
- **Haken:** `zeit-und-limit.mjs` entfernt nur Blöcke bis zum schließenden Tag. Eigener Text nach dem Block bleibt erhalten, dazu gibt es einen Testfall.
- **Daten:** Kein Leerzeichenfehler (`git diff --check`), keine fremden E-Mail-Adressen. Alle 49 Commits haben Autor und Committer Claude/noreply. Keine Pass-Dateien.
- **Offline:** Keine neuen Dateien in `public/`. Die neue JSON wird in das Programm eingebaut. Nur Texte der Bildnachweise haben sich geändert.
- **Gelaufen in eigener Kopie** (`(Kopie im Scratchpad)`, mit verlinktem `public` und kopiertem `exports` und `.github`):
  - ganzer Unit-Satz: 574 Tests, 573 grün, 1 rot (K1), etwa 16 s;
  - `tsc --noEmit` ohne Fehler;
  - `eslint app tests .claude/hooks` ohne Meldung.
  - Ein erster Lauf ohne Bilder und Exporte hatte 13 Fehlschläge. 12 davon kamen nur von fehlenden Dateien in der Kopie und verschwanden im zweiten Lauf.
- **Browser-Suiten, die die geänderten Ansichten decken** (wichtig gegen späte Funde):
  - im CI-Satz: `habitat-answer-semantics` (alte Antwort beim Walross), `spiel-auswahl` (nur `world:habitats`, nicht food-Profi), `wissenskarte` (darin `karte-stufen`);
  - nur in der Vollprüfung: `playground` (darin `world-game-learning-copy` mit Futter-Kohorte inkl. Waschbär, sowie Vorschlag im Spiel), `animals`, `challenge`, `offline-cold-full` und `offline-resilience` (`world-game-offline-semantics`), `journeys` (darin `learning-corrections`, das `equivalentAnimalHabitatsPage` aufruft).
  - Keine Browser-Suite deckt ab: food-Profi mit Ausschluss und die neuen Aliasse. Das prüfen nur die Unit-Tests.

### Nicht geprüft
- Keine Browser-Suite, kein Build: verboten bzw. lief schon im Projektordner.
- Fakten der neuen Fallen und Auflösungen nicht geprüft. Gesehen habe ich nur die Zahlen zu den Ratemustern.
- Darstellung bei 320 px und mit `prefers-reduced-motion` nicht angesehen.
- PR-Text lag mir nicht vor.

### Ideen
1. **Immer den ganzen Unit-Satz.** Anlass: K1 lag in einer Datei, die nicht als „betroffen“ galt. Der ganze Satz kostet etwa 16 s. Vorschlag: In `docs/fehler-nicht-wiederholen.md` unter „Tests und Abläufe“ aufnehmen: „Unit-Tests heißen nur grün, wenn `pnpm test` ganz lief.“ Dazu eine Lehre für Testautoren: Testwerte nicht mit `.find(...)` aus wachsenden Daten nehmen, sondern aus dem, was die Prüfung wirklich erlaubt.
2. **Fixture für die Spielantworten, die nur wächst.** Heute erzwingt nichts einen Alias, wenn jemand `animal.habitat`, `animal.diet` oder einen Titel ändert. Die 7 Aliasse dieses PR kamen nur, weil jemand daran dachte. Vorschlag: `tests/fixtures/welt-spiel-antworten.json` mit der richtigen Antwort je Spiel und Tier, Stand `test-live`. Dazu ein Test: Jede dort gelistete Antwort ist heute richtig, als aktuelle Antwort oder als Alias über `worldGameAnswerCorrect`. Das wäre das Gegenstück zu `gespeicherte-antworten*.json` für die Welt-Spiele und fängt die ganze Fehlerart ab.

### Für meine Anleitung
1. Abschnitt „Vorgehen“, Punkt 3: Ein Hinweis zum Testen in der Kopie fehlt. `pnpm test` lehnt ein verlinktes `node_modules` ab und will neu installieren. Direkt geht es mit `node --import ./scripts/test-runtime.mjs --test "tests/*.test.mjs"`. Die Kopie braucht zusätzlich `public` (verlinkt), `exports/`, `.github/` und `performance-budgets.json`, sonst gibt es etwa 13 falsche Fehlschläge.
2. Prüfliste, Punkt 1: Ergänzen um „Antworten der Welt-Spiele: Wer `animal.habitat`, `animal.diet` oder einen Titel ändert, braucht einen Alias in `compatibleLegacy` (`app/world-game-habitats.mjs`) und einen Test dafür“. Bisher nennt die Liste nur Pass-Schlüssel und Datenbank, nicht diesen zweiten Weg, auf dem Kinder ihren Stand verlieren können.
