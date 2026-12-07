# Code-Prüfung Werkzeug-PR B1 „Stabiler und schneller prüfen“ (07.12.2026)

Bericht des `code-pruefer` (Modell und Stufe laut Anleitung: opus / high) zu PR #142, geprüfter Stand `8fd741d9`. Wörtlich gesichert; Rahmen der Übergabe weggelassen, Pfade im Repository ohne den Ordner davor, Pfade im Scratchpad gekürzt. Was daraus wurde, steht unten unter „Was daraus wurde“.

Geprüfter Stand: Kopf `8fd741d9` am Anfang und am Ende, der Branch lief in dieser Zeit nicht weiter. Der Arbeitsordner war sauber. Die letzte Zeile im Verlauf ist `spiel-auswahl` in WebKit auf `8fd741d`, grün. Der Stresslauf, den du erwähnt hast, stand noch nicht im Verlauf.

## 1. Ergebnis

**Mit Änderungen bereit.** Am Code von `tasteAuf`, an den sechs umgestellten Stellen und an der Testlaufzeit blockiert nichts. Vor dem Merge sind nur die Unterlagen zu Schritt 3 nachzuziehen, dazu eine falsche Zahl.

## 2. Befunde

**Blockierend:** keine.

**Vor dem Merge beheben**

- **V1: Unterlagen zu Schritt 3 fehlen**
  - `CHANGELOG.md` (Eintrag B1, Zeilen 6 bis 12) hat keinen Punkt zu `tasteAuf`, zur Sperrklinke, zu `QA_TASTEN_PAUSE_MS`, zum Rennen in `learning-tasks` und zu `fokusNachAntwort` mit Raum.
  - `tests/gegenproben/tasten.mjs:3` verweist aber auf „die Browser-Gegenprobe im CHANGELOG-Eintrag von B1“. Diesen Eintrag gibt es noch nicht.
  - `STATUS.md:51` nennt `tasteAuf`, `learning-tasks` und `fokusNachAntwort` noch als „Offen“.
  - `BACKLOG.md:543-544` sind nicht als erledigt markiert („Tastendruck nur auf ein ruhiges Ziel“, „Rennen in `learning-tasks`“).
  - Vorschlag: Punkt für Schritt 3 mit der Browser-Gegenprobe schreiben (WebKit, `QA_FRAME_DELAY_MS=150`, `spielAusDialog` ohne Warten: rot mit „tasteAuf: Vor Enter sprang der Fokus …“; Chromium ohne Bremse: grün). Dazu STATUS und die beiden BACKLOG-Punkte nachführen und die Messwerte-Zeile ergänzen.

- **V2: Falsche Zahl im CHANGELOG**
  - `CHANGELOG.md:11` sagt „8 neue Gegenproben“ für die Reihenfolge.
  - `tests/gegenproben/reihenfolge.mjs` enthält 9: `kuerzeste-zuerst`, `neue-zuletzt`, `gleiche-getauscht`, `rote-zaehlen`, `alle-browser`, `aelteste`, `stresslauf`, `tastenpause`, `kaputte-zeile`. Dein eigener Lauf hatte ebenfalls 9 von 9.
  - Vermutlich kam `tastenpause` in Schritt 3 dazu. Die Zahl auf 9 setzen.

**Später (BACKLOG oder bei Gelegenheit)**

- **S1: „Längste zuerst“ wirkt im ersten großen Lauf eines Chats kaum** (`tests/browser/reihenfolge.mjs`, `tests/browser/run.mjs:215-223`)
  - Der Verlauf liegt in `.qa-output`, nicht in Git. Im Container beginnt er heute um 22:41 UTC und hat 7 Zeilen.
  - Nachgerechnet mit dem echten Verlauf (mit einer Probe im Scratchpad): Alle Voll-Suiten sind „neu“ und behalten darum die Reihenfolge aus `suites.mjs`. `journeys` (2082 s laut `shards.mjs`) startet erst als 29. Eintrag, nach dem ganzen CI-Satz.
  - Dein geplanter Lauf `test:full -- --jobs 2` hat also praktisch die alte Reihenfolge. Falsch ist das nicht: Der CHANGELOG sagt „ohne Verlauf … wie bisher“. Die Ersparnis kommt dann aber fast nur von `--jobs 2` selbst.
  - Vorschlag: feste Ersatzdauern aus `shards.mjs` (CI-Lauf 262) nehmen, wenn eine Suite im Verlauf fehlt. Oder im CHANGELOG sagen, dass erst der zweite große Lauf im selben Container sortiert.

- **S2: Die Sperrklinke zählt je Datei und hält keine Kennungen fest** (`tests/browser-tasten.test.mjs:124-136`)
  - Fall: In `journeys.mjs` wird eine alte Stelle auf `tasteAuf` umgestellt und im selben Commit eine neue Stelle mit `focus();…press(` geschrieben. Die Zahl bleibt 8, der Test bleibt grün.
  - Ebenso: Wer die Zahl in `tests/fixtures/fokus-und-taste.json` erhöht, bleibt grün, denn kein Test vergleicht mit der Basis.
  - Das ist genau die Lehre „Sperrklinke, die nur zählt“ (`docs/fehler-nicht-wiederholen.md:100`). Die Gegenproben prüfen nur einen Tausch über zwei Dateien hinweg.
  - Vorschlag: je Datei den gefundenen Ausschnitt (normalisiert) oder seine Zeile festhalten, oder den Grenzsatz im Kommentar ergänzen. Den Prüfern einen Satz mitgeben: Ein Diff dieser Liste darf nur sinken.

- **S3: Lücken der Regel bei Alltagsformen** (`tests/browser-tasten.test.mjs:111`)
  - Geprobt mit einer Probe im Scratchpad. Diese Formen sieht die Regel nicht (je 0 Treffer):
    - ein Kommentar zwischen `focus();` und `press(`
    - `{await knopf.focus();}await page.keyboard.press(` (die Klammer am Ende eines `if`-Blocks)
    - `el.evaluate(e=>e.focus())` mit anschließendem `press(` (kommt einmal vor: `kern-huelle.mjs:380`)
    - `focus()` gefolgt von `page.keyboard.type(` (kommt einmal vor: `learning-navigation.mjs:131`, ein Suchfeld, dort unkritisch)
  - Dazu `locator.press(…)` ohne eigenes `focus()`: Playwright fokussiert dann selbst und drückt in einem zweiten Schritt. Das ist dasselbe Rennen und kommt elfmal vor, meist an Eingabefeldern und Schiebereglern (`audit-ui.mjs:73`, `book-context.mjs:29`, `foundation.mjs:124`, `science-originals.mjs:125` und `:181`, `people-fourteen-connected-routes.mjs:29-30`).
  - Der Kommentar nennt nur die Grenze „`press(` an einem Locator mit Argumenten“.
  - Vorschlag: Kommentare und `}` als Trenner zulassen. Die übrigen Formen als Grenze in den Kommentar schreiben.

- **S4: Die Testlaufzeit wirkt breiter, als ihr Kommentar sagt** (`scripts/test-runtime.mjs:10`)
  - Der Kommentar sagt „für jeden Lauf von `pnpm test`“. Die Datei laden aber auch `tests/browser/run.mjs:22`, sieben Browser-Suiten und `scripts/foto-einbau.mjs:27`.
  - Dort entfallen jetzt ebenfalls alle `GIT_*`, darunter `GIT_SSL_CAINFO` und `url.insteadOf`, und die globale Datei mit `core.checkStat=minimal`.
  - Gemessen: `git --no-optional-locks status --porcelain` liefert mit und ohne die Container-Einstellungen dasselbe (0 Zeilen, gleich schnell). Für `gitStand` ist das also harmlos. `foto-einbau` ruft kein `git` auf.
  - Vorschlag: einen Satz in den Kommentar, dass auch der Browser-Runner und `foto-einbau` diese Umgebung bekommen.

- **S5: Fehlermeldungen von `fokusNachAntwort` und `tasteAuf` in Randfällen** (`tests/browser/harness.mjs:205`, `:251`)
  - `raum.elementHandle()` steht vor dem `try`. Trifft `raum` mehrere Knoten (Strict-Fehler) oder keinen (Zeitüberschreitung), kommt die rohe Playwright-Meldung ohne Fokuslage.
  - Bei `tasteAuf` gilt dasselbe: Verschwindet das Ziel nach `focus()` ganz, wartet `ziel.evaluate` bis zur Zeitgrenze, ohne den Zustand zu melden.
  - Die heutigen Räume (`.world-game-room`, `.game-room .classic-learning`) sind eindeutig und bleiben innerhalb einer Runde derselbe Knoten (`boardKey` ändert sich nur bei einer neuen Runde). Ein falscher Halt ist darum nicht zu erwarten. Die Lehre „Hilfe … schreibt bei jedem Fehlschlag den Zustand mit“ (Fehlerliste Zeile 66) ist hier nur halb erfüllt.

## 3. Geprüft und in Ordnung

- **`tasteAuf`, Reihenfolge der Rückrufe:** Die Annahme „der Rückruf der Seite läuft zuerst“ stimmt nach dem Code und der Spezifikation.
  - Rückrufe von `requestAnimationFrame` laufen in der Reihenfolge, in der sie angemeldet wurden. Die Bremse in `stresslauf.mjs` legt vor jeden Rückruf einen `setTimeout(ms)` mit gleicher Frist. Solche Takte laufen laut HTML-Spezifikation in der Anmeldereihenfolge, also bleibt die Reihenfolge auch in Firefox und WebKit erhalten.
  - `page.evaluate` läuft in der Hauptwelt und nutzt dieselbe gebremste Funktion.
  - Auch ein Rückruf, den die Seite erst nach dem eigenen anmeldet, aber im selben Bild, wird erkannt: Der eigene `setTimeout` läuft erst nach allen Rückrufen dieses Bildes. Dasselbe gilt für eine Kette „Bild, dann Takt 0“.
  - Durch geht nur, was die Seite über mehrere Bilder oder spätere Takte verschiebt; das steht als Grenze im Kommentar. Das ist eine Analyse am Code. Im Browser belegt ist nur deine Gegenprobe.
- **`tasteAuf`, falscher Halt:** `focus()` rollt zwar (`html{scroll-behavior:smooth}`), verschiebt aber den Fokus nicht. Ein neu gezeichneter Knoten, eine Fokusfalle im Dialog oder ein deaktiviertes Ziel ließen Enter schon vorher ins Leere gehen; jetzt kommt eine klare Meldung statt eines späteren Timeouts. Eine Stelle, an der die Seite den Fokus absichtlich nach dem Tastendruck verschiebt, habe ich bei den sechs Stellen nicht gefunden.
- **Die sechs Stellen:**
  - `waehle` in `spielAuswahl` (Satz `ci`).
  - `activate` in `audit-ui`, `learning-tasks`, `route-revisit` und `learning-navigation`. Diese laufen nur in Chromium, über `journeys` und `home` (`chromiumOnly`), also nie im Stresslauf (CI-Satz).
  - `learning-navigation`: `activateWithReadingPosition` misst die Lesestelle im echten Klick-Ereignis. Ein Bild Wartezeit vor Enter ändert daran nichts, denn `scrollIntoViewIfNeeded` läuft vorher und Seite und Test messen im selben Augenblick.
  - `learning-tasks`: `fokusZurueck(mini.locator('.quiz-answer').first())` passt zu `rate-mal.tsx:136`. Dort fokussiert die Seite `bereich.current.querySelector('.quiz-answer')`, und `bereich` ist `section.rate-mal` wie in `rateMal`. Das gilt auch beim Tippen, weil die Seite den Fokus selbst setzt.
  - `hilfeOeffnen`: unverändert, abgesehen von der neuen Hilfe.
- **`fokusNachAntwort(page, raum)`:** Der Handle wird in `finally` freigegeben; der Raum bleibt in beiden Aufrufen derselbe Knoten (siehe S5).
- **`QA_TASTEN_PAUSE_MS`:** wird beim Start von `run.mjs` geprüft, `tastenPauseMs` steht nur bei einem Wert über 0 in der Zeiten-Datei, und `dauernAusVerlauf` lässt Stresslauf, Tastenpause, Läufe gegen eine Adresse, rote Suiten, andere Engines und kaputte Zeilen aus. `laengsteZuerst` ist stabil und ändert die Eingabe nicht.
- **Testlaufzeit:** Umgebung des Containers nachgesehen (`GIT_EDITOR`, `GIT_CONFIG_COUNT=3`, `GIT_SSL_CAINFO`, globale Datei mit Signatur und `checkStat`, System-Datei mit LFS). Kein Test schreibt mit `--global`. Der Push-Wächter entfernt `GIT_*` schon selbst (`push-waechter.mjs:692`). `tests/test-runtime.test.mjs` baut seine Umgebung selbst und läuft darum auf dem Runner genauso.
- **Unit-Tests einzeln:** `tests/browser-tasten.test.mjs`, `tests/browser-reihenfolge.test.mjs` und `tests/test-runtime.test.mjs` sind grün, 10 von 10, Arbeitsordner vorher und nachher sauber.
- **Unterlagen gegen Code:**
  - `CLAUDE.md`: die Zeile zu `test:full` (pnpm hängt `-- --jobs 2` an den `run.mjs`-Aufruf an), die Zeile zu `QA_TASTEN_PAUSE_MS` und der Satz unter „Seitenwechsel im Test“ stimmen.
  - `.claude/skills/pruefen/SKILL.md`, Schritte 3 und 7, stimmen.
  - Fehlerliste, Zeilen 62 und 116, stimmen.
  - Der Bauplan, Zeile „B1 schlank“, ist vollständig umgesetzt; der berichtigte Kommentar in `haken.test.mjs` ist dabei.

## 4. Nicht geprüft

- Kein Browser-Lauf, kein Build und kein voller `pnpm test`, wie verlangt (deine 703 von 703 gelten).
- Ob die Stellen nur in `journeys` und `home` mit `tasteAuf` grün bleiben, ist nicht gemessen. Das deckt erst dein `test:full -- --jobs 2` ab.
- Der Stresslauf mit Tastenpause ist nicht gemessen; ebenso, ob seine Dauer noch „rund 6 Minuten“ beträgt.
- Haken sind nicht geändert, darum lief kein `haken-vergleich`.

## Ideen

1. **Ein Test für `tasteAuf` selbst:** Eine kleine Prüfung in einer Suite des Satzes `ci` (z. B. in `spiel-fokus`) mit `page.setContent`: Ein Knopf, dessen Fokus die Seite im nächsten Bild weiterschiebt, muss den Halt auslösen; ein ruhiger Knopf muss Enter bekommen. Anlass: Heute würde eine Änderung, die die Prüfung `if (!lage.ruhig)` entfernt, keinen Test rot machen (`tests/gegenproben/tasten.mjs:3` sagt das selbst). Die Hilfe schützt aber alle sechs Wege.
2. **Ersatzdauern für die Reihenfolge:** `shards.mjs` kennt die langen Suiten schon mit Sekunden. Als Ersatz in `dauernAusVerlauf` brächte das „längste zuerst“ schon in den ersten großen Lauf jedes neuen Containers (S1).

## Für meine Anleitung

1. Bei Reihenfolgen oder Caches, die aus `.qa-output` lesen, gleich nachsehen, wie alt der Verlauf im Container ist (die erste Zeile von `zeiten-verlauf.jsonl`). Jeder neue Chat beginnt leer, darum zählt der erste Lauf.
2. In Prüfliste Punkt 4 ergänzen: Sperrklinken, die je Datei zählen, auch mit „Tausch in derselben Datei“ und „Zahl erhöht“ proben, nicht nur über zwei Dateien hinweg.

## Was daraus wurde

- **V1:** umgesetzt. `CHANGELOG.md` hat Punkte zu `tasteAuf`, Sperrklinke, Tastenpause, `learning-tasks` und `fokusNachAntwort`, mit der Browser-Gegenprobe; STATUS und die beiden BACKLOG-Punkte sind nachgeführt.
- **V2:** umgesetzt. Die Zahl heißt jetzt 12, weil mit S1 drei Gegenproben dazukamen (`tests/gegenproben/reihenfolge.mjs`).
- **S1:** umgesetzt. `tests/browser/reihenfolge.mjs` nimmt Ersatzdauern aus CI-Lauf 262 (`ERSATZ`, nur Suiten, die parallel laufen) und zählt eine Suite ohne Dauer als 300 s statt zuerst; sonst liefen im frischen Container die vielen kleinen Suiten vor `journeys`. Test für Ersatz, Namen und Ordnen, drei neue Gegenproben.
- **S2:** umgesetzt als Grenzsatz im Kommentar von `tests/browser-tasten.test.mjs` („Ein Diff dieser Liste darf nur sinken.“) und als Satz für beide Prüfer (unten).
- **S3:** umgesetzt. Kommentare und `}` gelten als Trenner; die übrigen Formen stehen als Grenze im Kommentar. Zwei neue Gegenproben; im Repository bleiben es 206 Stellen.
- **S4:** umgesetzt (Kommentar in `scripts/test-runtime.mjs`).
- **S5:** umgesetzt (`fokusLage` in `tests/browser/harness.mjs`); belegt mit der Prüfung aus Idee 1.
- Idee 1: umgesetzt. `tasteAufSelbst` in `tests/browser/spiel-fokus.mjs` prüft ruhiges Ziel, wandernden Fokus und verschwundenes Ziel; grün in Chromium, Firefox und WebKit (auch gebremst), ohne die Prüfung in der Hilfe rot.
- Idee 2: umgesetzt mit S1.
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/code-pruefer.md` („wie alt der Verlauf im Container ist“).
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/code-pruefer.md` („Tausch in derselben Datei“) und für S2 in `.claude/agents/schluss-pruefer.md` („darf im Diff nur sinken“).
