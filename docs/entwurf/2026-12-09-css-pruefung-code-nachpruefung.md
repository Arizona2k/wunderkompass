# Code-Nachprüfung zu PR #150: Korrekturen der CSS-Prüfung (09.12.2026)

Bericht des `code-pruefer` (opus/high), ungekürzt. Geprüft: die Korrekturen nach der [Code-Prüfung](2026-12-09-css-pruefung-codepruefung.md), `c943ddc7..9d201f7f` (Werkzeug `scripts/css-reihenfolge.mjs`, Test `tests/css-reihenfolge.test.mjs`, Gegenproben, Plugin `build/start-paket.ts`, `tests/browser/wissenskarte.mjs`). Die Proben im Scratchpad gehen mit dem Chat verloren; ihre Ergebnisse stehen im Bericht. Was daraus wurde, steht am Ende.

**Kopf:** Am Anfang `9d201f7f`, am Ende `0c05dd35`. Dazwischen kamen nur `73e9fe62` (Bauplan Hülle, BACKLOG, technik-pruefer.md) und `0c05dd35` (CHANGELOG, STATUS). Skript, Tests und Plugin sind unverändert, die Ergebnisse gelten also auch für den Kopf. Alle Läufe fanden in der Kopie `/tmp/claude-0/s/878473123316/scratchpad/cp150b/kopie` statt (`git archive 9d201f7f`). Im Hauptordner habe ich nichts geändert.

### 1. Ergebnis
**Mit Änderungen.** B1 (für einen Teil), B2, B3 im Kern, S1b, S1e, S3 und S4 sind wirklich behoben. Es bleiben aber zwei wichtige falsch negative Wege. Der erste ist eine Lücke des Schein-Teils, sobald mehrere Teile zugleich fest werden. Der zweite ist ein alter Fehler im Schluss-Teil, den ich am `c943ddc7` übersehen hatte. Durch B2 verpasst er jetzt ein echtes Paar.

### 2. Befunde

**Wichtig**

**W1. Der Schein-Teil verdeckt Wechsel, wenn zwei oder mehr nachgeladene Teile zugleich fest werden** (`scripts/css-reihenfolge.mjs:489-493`)
- Alle neu festen Dateien landen in *einem* Schein-Teil. Vorher hatten sie zueinander die Beziehung „offen“: Es lud zuerst, was das Kind zuerst öffnete. Im Altmodell bekommen sie schon die feste Reihenfolge von heute. Darum gilt „vorher = nachher“, und `wanderBericht` meldet nichts.
- **Gemessen, Testweg gegen echten alten Graph** (`probe/schein2.mjs`):
  - Nur `LearningJourneys`: 35 von 35 Dateipaaren richtig. B1 ist für einen Teil also behoben.
  - `LearningJourneys` und `KnowledgeBook` zugleich fest: 3 Dateipaare verdeckt, z. B. `app/book.css` gegen `app/journeys.css` (echt „offen“, Schein „<“, neu „<“). Dazu 36 Dateipaare zusätzlich gemeldet (Rauschen).
  - Alle sieben Bereiche fest: 8 Dateipaare verdeckt.
- Heute haben die verdeckten Paare keine Gleichstände, die Zahl der verpassten Regelpaare ist also 0. Die Lücke trifft aber genau die Art von Schritt, die mit der Hülle kommt.
- **Vorschlag:** je neu fester Datei ein eigener Schein-Teil (`for (const datei of frueherNachgeladen) teile.push({wurzel: FRUEHER_NACHGELADEN + datei, css: [datei], …})`).
  - Gemessen: gleich viele Paare wie heute (Lernreisen 31, Zwei-Teile-Fall 49), also nicht lauter (`probe/jedeDatei.mjs`).
  - Dazu ein Fall „zwei lazy werden zugleich statisch“ und eine Gegenprobe.
  - Sonst mindestens die Grenze in den Kopf schreiben.

**W2. `ohneKlammern` ersetzt Klammern durch ein Leerzeichen, dadurch zerfällt der Schluss-Teil** (`scripts/css-reihenfolge.mjs:228-246`; alter Code, beim ersten Mal von mir übersehen)
- Regeln, die auf ein Attribut enden, bekommen den Vorfahren als Schlüssel. Beispiel: `.animal-inquiry-levels [aria-pressed=true]` hat den Schluss-Teil `{klassen:['animal-inquiry-levels']}`.
- Andere Regeln verlieren Element und Klassen:
  - `button.k:not(.a):hover` und `.x p:not(.a):not(.b)` liefern `{element:'', klassen:[]}`. Sie haben keinen Schlüssel und werden nie verglichen.
  - `.a:not(.b).c` verliert `.a`.
  - `li:nth-child(2)::before` verliert `li`.
- Betroffen sind 112 von 3477 Regeln.
- **Echtes verpasstes Paar** (erst seit B2 sichtbar, weil jetzt `@media` auch gegen eine Regel ohne Rahmen zählt): `app/kern/kern.css:229 .speech-button:not(:disabled):hover` gegen `app/kern/karte/karte.css:164 .wissenskarte .rate-mal-weiter .speech-button`, beide 0,3,0, `@media(hover:hover)` gegen ohne Rahmen, Eigenschaft `color`.
- **Vorschlag:** `rest += '()'` statt `rest += ' '`.
  - Gemessen (`probe/allepaare.mjs`, `probe/rueck.mjs`): Über alle Dateipaare 127 → 128 Gleichstände, nur das Paar oben kommt dazu, keins fällt weg. Rückblicke (5 und 4) und Lernreisen (31) bleiben gleich.
  - „Ohne Schlüssel“ steigt von 151 auf 231, weil Attribut-Schlüsse dann ehrlich keinen Schlüssel haben. Kopf, Bericht und BACKLOG danach anpassen.
  - Fälle in „Schluss-Teil“ ergänzen: `button.k:not(.a):hover`, `.x [data-a]`.

**Klein**

- **K1. Zahl „33 Paare“ stimmt nicht** (BACKLOG „Statische CSS-Prüfung“; Bericht Zeile 38)
  - Es sind 31 Regelpaare in 2 Dateipaaren, also 33 *Zeilen*.
  - Die Aufteilung im Bericht geht auf: 23 (alt) + 7 (B2) + 1 (S1b) = 31.
- **K2. Der Fall „unklar: schränkt nicht ein“ trennt nicht** (`tests/css-reihenfolge.test.mjs:178`)
  - `not all and (max-width:800px)` gegen `(max-width:500px)` überlappt auch wörtlich gelesen.
  - Darum bleiben zwei Mutationen grün: `not` aus dem Muster streichen (N1), Komma streichen (N1b).
  - Fälle, die wirklich trennen:
    - `@media not all and (min-width:600px)` gegen `@media (max-width:500px)`
    - `@media (max-width:400px), (min-width:900px)` gegen `@media (min-width:1000px)`
  - Wörtlich gelesen schließen sich beide Paare aus, richtig ist: sie überlappen.
  - Die Form mit `not` steht echt in `app/discovery.css:241`.
- **K3. Die Klammertiefe in `ausdruckTexte` ist ungetestet** (Zeile 434)
  - Streicht man das Zählen der Tiefe (N11), bleibt der Test grün. Am echten Code ändern sich dann 11 Gleichstände, z. B. `.world-photo.compact img` gegen `.world-photo.media-contain img`.
  - Fall: `className={cn('a', {b: x}, 'c')}` muss `a` mit `c` gruppieren.
- **K4. `em`/`rem` werden als 16 px gerechnet** (Zeile 375)
  - In Medienabfragen hängt `em` an der Grundschrift des Browsers. Beispiel: `max-width:35em` gegen `min-width:561px` gilt heute als „schließt sich aus“, bei 20 px Grundschrift überlappen beide aber von 561 bis 700 px.
  - Das widerspricht dem Kopf („was sich nicht sicher lesen lässt, schränkt nicht ein“).
  - Heute gibt es kein `em` in `@media`.
  - Vorschlag: `em`/`rem` nur untereinander vergleichen, sonst als unklar behandeln.
- **K5. „Was daraus wurde“, Punkt B3, sagt zu viel** (Codeprüfungs-Bericht Zeile 121)
  - Für M5 (null nicht übersprungen) und M17 (Startdateien in den Teilen) gibt es keine Gegenprobe. Beide bleiben grün.
  - M19 und M20 in meiner Form (Zweig leer) bleiben ebenfalls grün. `css-wege-geladen-zieht-mit` ist eine andere Mutation.
  - Am echten Graph sind alle vier ohne Wirkung, wohl gleichwertig. Den Satz darum berichtigen, nicht nachbauen.
- **K6. Die Aufzählung im Kopf „nur `:is()`/`:where()`, ein Attribut oder `*`“ ist unvollständig**
  - Die 151 Regeln teilen sich so auf: 92 `:is`/`:where`, 18 `*`, 7 Attribut, 4 ID, 30 sonst (`:root` und Fälle aus W2).
  - Erledigt sich mit W2.

### 3. Geprüft und in Ordnung
- **Läufe in der Kopie:**
  - Unit-Test der Datei: 16 von 16 grün.
  - `node scripts/gegenprobe.mjs css-reihenfolge`: 25 von 25 erkannt, jede beim erwarteten Test, dreimal unverändert grün.
  - Ganzer Unit-Satz: 751 von 751 grün (67 s).
  - `tsc --noEmit` grün, eslint auf den geänderten Dateien grün, `git diff --check` sauber.
- **B1, ein Teil:**
  - Lernreisen über den Testweg: 31 Paare, gleich dem echten alten Graph, keine verdeckt, keine zusätzlich.
  - Spiele und Labore zugleich fest: gleich.
  - Umgekehrte Richtung (`topic-map` wird nachgeladen): 14 von 14 Dateipaaren gleich. Der Schein-Teil greift dort nicht.
  - Mit `--alt` und mit `--nachgeladen` bleibt der Schein-Teil leer.
- **B2, `breite()` gegen die abgelegten Köpfe:**
  - Der Parser legt `@media(min-width:768px)and(max-width:1199.98px)` und `@media screen and(max-width:560px)` ab. Das Muster liest beides richtig.
  - `not`, Komma, Bereichsschreibweise (`width <= 400px`) und Großschreibung schränken nicht ein, das ist auf der sicheren Seite.
  - Andere `@layer` trennen.
- **S1b:** 152 `className`-Ausdrücke, der längste hat 1793 Zeichen (`cn` in `components/ui/tabs.tsx`). Keiner läuft bis zum Dateiende durch, keine Kommentare oder Regex-Literale darin. `}` in Zeichenketten wird übersprungen.
- **S1e:** Die neuen KURZFORMEN haben je einen Fall im Test.
- **S3:** `startCss` wird von der echten Typprüfung abgedeckt. Die Mutationen N13 (Doppelte) und N17 (eigenes CSS vor den Importen) werden rot. N14 bis N16 (`?`, `\0`, Assets) bleiben grün, sind am Schein-Bundle aber ohne Wirkung.
- **S4:** `ScienceDiagram` lädt fest, und `data-science-diagram` steht am `figure` selbst. Das Warten auf `[data-science-diagram], figure, img` kann also nicht zu früh „Foto“ melden.
- **Zahlen, nachgemessen:**
  - 16 Tests, 25 Gegenproben.
  - 151 von 3477 Regeln ohne Schlüssel.
  - `--nachgeladen`: 2 Paare, ohne Klassenfilter 703.
  - Rückblick `4356c29a`: 5 Paare (W1, V1), `0dcb3bf6`: 4.
  - Die Zahlen im neuen CHANGELOG-Eintrag (16 Tests, 25 Gegenproben) stimmen.

### 4. Nicht geprüft
- Kein Build, kein Browserlauf (laut Auftrag). S4 nur gelesen, nicht im Browser gemessen.
- Den Stand der laufenden Prüfkette und `zeiten-verlauf.jsonl` habe ich nicht angesehen.
- Ob die 36 zusätzlichen Dateipaare im Zwei-Teile-Fall bei einem echten Umbau stören: nur gezählt (7 zusätzliche Regelpaare), nicht einzeln angesehen.

### Ideen
1. **Gegenprobe der Probe:** Ein fester Fall im Test, der dieselbe Änderung einmal über den Testweg (jetziger Code plus Fixture) und einmal mit dem echten alten Graph rechnet und gleiche Dateipaar-Beziehungen verlangt, an 1, 2 und allen Bereichen von `earth-explorer.tsx`. Das hätte W1 sofort gezeigt und schützt das Werkzeug vor dem Hülle-Umbau, der mehrere Teile zugleich bewegt.
2. **Selbstprüfung des Schluss-Teils am ganzen Code:** Ein Test verlangt, dass jede Regel, deren letzter Teil ein Element oder eine Klasse *enthält*, auch einen Schlüssel bekommt. Er fände W2 und künftige Parser-Fehler dieser Art, statt nur an Einzelfällen zu prüfen.

### Für meine Anleitung
1. **Gemeinsame Ersatzmodelle:** Wenn ein Werkzeug den alten Zustand nachbaut (Schein-Teil, Ersatz aus einer Fixture), immer auch den Fall „mehrere Änderungen zugleich“ gegen den echten alten Stand proben, nicht nur eine Änderung. Eine einzelne Änderung war hier richtig, zwei zugleich nicht.
2. **Parser an echten Daten zählen:** Bei eigenen Parsern (Selektoren, Köpfe) die Ausgabe über alle echten Eingaben nach Art gruppieren („ohne Schlüssel“ nach Endung). Ungewöhnliche Gruppen (hier „sonst 30“ mit `ol:not(...)`) zeigen Parser-Fehler, die keine Mutation findet.

### Proben (Scratchpad)
- `/tmp/claude-0/s/878473123316/scratchpad/cp150b/probe/schein2.mjs` (W1)
- `/tmp/claude-0/s/878473123316/scratchpad/cp150b/probe/jedeDatei.mjs` (Vorschlag zu W1)
- `/tmp/claude-0/s/878473123316/scratchpad/cp150b/probe/klammer.mjs` und `/tmp/claude-0/s/878473123316/scratchpad/cp150b/probe/allepaare.mjs` (W2)
- `/tmp/claude-0/s/878473123316/scratchpad/cp150b/mutant.mjs` mit Log `/tmp/claude-0/s/878473123316/scratchpad/cp150b/mutant.log` (Mutationen)
- `/tmp/claude-0/s/878473123316/scratchpad/cp150b/echtvergleich.log` (Wirkung am echten Code)
- `/tmp/claude-0/s/878473123316/scratchpad/cp150b/probe/breite.mjs` (Köpfe)
- `/tmp/claude-0/s/878473123316/scratchpad/cp150b/probe/umgekehrt.mjs` (statisch wird nachgeladen)
- `/tmp/claude-0/s/878473123316/scratchpad/cp150b/probe/zahlen.mjs` (Zahlen)

## Was daraus wurde

- **W1:** behoben. Je früher nachgeladener Datei ein eigener Schein-Teil in `ordnung()`. Neuer Test „Echter Fall: mehrere Bereiche zugleich fest, Weg des Tests gegen den echten alten Graph“ mit ein, zwei und allen sieben Bereichen; Gegenprobe `css-wege-ein-schein-teil` (der alte gemeinsame Schein-Teil) wird erkannt. Lernreisen bleiben bei 31 Regelpaaren, gleich dem echten alten Graph.
- **W2:** behoben (`ohneKlammern` setzt `()` statt eines Leerzeichens), mit vier Fällen in „Schluss-Teil“, dem echten Paar `.speech-button` als Fall in „Gleichstände“ und der Gegenprobe `css-schluss-klammer-trennt`. Regeln ohne Schlüssel: 231 von 3477 (101 mit Attribut am Ende); Kopf, Bericht und BACKLOG nachgeführt. Der Rückblick auf `4356c29a` bleibt bei 5 Regelpaaren, `--nachgeladen` bei 2.
- **K1:** behoben im [Bericht](2026-12-09-css-pruefung.md) und im BACKLOG (31 Regelpaare in 2 Dateipaaren).
- **K2:** behoben. Zwei Fälle, die wörtlich gelesen trennten (`not all and (min-width:600px)`, Komma), mit den Gegenproben `css-breite-not-gelesen` und `css-breite-komma-gelesen`.
- **K3:** behoben. Fall `cn('g1', {g2: x}, 'g3')` in „Klassengruppen“, Gegenprobe `css-gruppen-ohne-tiefe`.
- **K4:** behoben, einfacher als vorgeschlagen: `breite()` liest nur Breiten in px; `em` und `rem` schränken nicht ein. Fall in „Gleichstände“, Gegenprobe `css-breite-em-als-px`.
- **K5:** behoben, der Satz zu B3 in der [Code-Prüfung](2026-12-09-css-pruefung-codepruefung.md) ist berichtigt.
- **K6:** mit W2 erledigt, die Aufzählung im Kopf von `scripts/css-reihenfolge.mjs` nennt jetzt alle Arten.
- **Idee 1:** übernommen in `tests/css-reihenfolge.test.mjs` („Gegenprobe der Probe“).
- **Idee 2:** in `BACKLOG.md` („Selbstprüfung des Schluss-Teils“), mit dem Werkzeug-PR W vor Schritt 3a.
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/code-pruefer.md` („probe auch mehrere Änderungen zugleich gegen den echten alten Stand“, „Bei eigenen Parsern gruppierst du die Ausgabe über alle echten Eingaben nach Art“).
