# Code-Prüfung zu PR #150: statische CSS-Prüfung (09.12.2026)

Bericht des `code-pruefer` (opus/high), ungekürzt. Geprüft: der Diff von PR #150 gegen `origin/test-live` mit Kopf `c943ddc7` (Werkzeug `scripts/css-reihenfolge.mjs`, Test `tests/css-reihenfolge.test.mjs`, Gegenproben, Plugin `build/start-paket.ts`, Bericht [CSS-Prüfung](2026-12-09-css-pruefung.md)). Was daraus wurde, steht am Ende.

## Kopf und Stand

Kopf `c943ddc7` am Anfang und am Ende, Arbeitsordner sauber.

**Ergebnis:** Mit Änderungen. Das Werkzeug findet den Fall von PR #148 richtig. Auf dem Weg, den man im Alltag nutzt (Unit-Test und Skript ohne `--alt`), übersieht es aber gerade den Fall, den es abfangen soll. Mehrere Zweige von `ordnung()` kann man umbauen, ohne dass ein Test rot wird.

### Befunde

**Vor dem Merge beheben**

**B1. Wird ein `lazy(() => import(…))` zu einem statischen Import, sind Unit-Test und Skript blind** (`scripts/css-reihenfolge.mjs:394-428`, Aufruf in `tests/css-reihenfolge.test.mjs:20` und im Skript ab Zeile 496)
- **Ursache:** Der Vergleichsstand „alt“ entsteht aus dem *jetzigen* Importgraph plus der alten Fixture. Lädt kein anderer Teil die gewanderte Datei mehr nach, fehlt sie in `alle`. Dann liefert `beziehung()` null, und `wanderBericht` überspringt das Paar (Zeile 463).
- **Kleiner Fall:** `main.tsx` lädt `w` jetzt statisch. Ergebnis: `alt.beziehung('g.css','w.css') === null`, Bericht `[]`.
- **Echter Fall, im Speicher nachgestellt** (`earth-explorer.tsx:64`, `LearningJourneys` statisch statt `lazy`):
  - Der Unit-Test wird zwar rot, nennt aber „Keine Regelpaare, die ihren Sieger wechseln können.“ Ohne `--alt` meldet das Skript dasselbe.
  - Mit dem echten alten Graph sind es 23 Paare, darunter `.journey-meta` gegen `.journey-meta` (`gap`) und `.chapter-diagram figcaption` (`font-size`).
  - Die Meldung des Builds (`build/start-paket.ts`) schickt genau auf diesen blinden Weg und dann zu `--schreiben`.
- **Wie oft das droht:** 25 der 32 nachgeladenen CSS-Dateien lädt nur ein einziger Teil, sie sind alle so gefährdet. Genau so ein Schritt kommt mit der Hülle.
- **Unterlage dazu:** Die Zeile „Teil oder Foto ohne Platz“ in `docs/fehler-nicht-wiederholen.md:66` verspricht „nennt … die Paare mit neuem Sieger“. Für diesen Fall stimmt das nicht.
- **Vorschlag:** Im Altmodell jede Datei, die in `neu.start` steht und in der Fixture fehlt, als „nachgeladen nach dem Startpaket“ behandeln (Schein-Teil). Dazu ein fester Fall: lazy wird statisch, und kein anderer Teil lädt die Datei.

**B2. Regeln in `@media`, `@supports` oder `@container` gelten als „kein Gleichstand“ gegen dieselbe Regel ohne Rahmen. Das ist falsch.** (`scripts/css-reihenfolge.mjs:356`; der Test `tests/css-reihenfolge.test.mjs:107` und die Gegenprobe `css-paar-rahmen-egal` schreiben das Verhalten fest)
- Eine Medienbedingung gibt keine Spezifität. Gilt sie, entscheidet die Reihenfolge.
- Nur `@layer` trennt wirklich.
- **Nachgemessen am Journeys-Fall aus B1:** Eine Prüfung, die nur `@layer` trennt und bei Bedingungen „Teilmenge“ verlangt, findet 7 Paare mehr. Darunter `.journey-meta` in `@media(max-width:560px)` (globals.css:33) gegen `.journey-meta` ohne Rahmen (journeys.css:1), `gap`. Das ist ein echter Wechsel des Siegers auf Handybreite.
- **Gegenprobe:** Am Fall von PR #148 bleiben es 5 Paare, es wird also nicht lauter.
- Auch `@media screen and (min-width:600px)` gegen `@media (min-width:600px)` fällt heute durch.

**B3. Kernzweige von `ordnung()` und `gleichstaende()` lassen sich umbauen, ohne dass ein Test rot wird**
- **Vorgehen:** 13 Mutationen in einer Kopie, dazu eine Kontrolle (die vorhandene Gegenprobe wird rot). Alle 13 blieben grün. Dann habe ich gegen den echten Importgraph gezählt, wie viele Datei-Beziehungen sich je Mutation ändern:
  - **M4** (`beziehung`, Zweig `sy >= 0`, Zeile 427, von „>“ auf „<“ vertauscht): 102 Beziehungen falsch.
  - **M18** (Fixpunkt nur eine Runde, Zeile 420): 337 Beziehungen anders.
  - **M3** (Reihenfolge im Teil vertauscht, Zeile 435): 51.
  - **M2** (Zeile 432 entfernt): 3.
- **Ebenfalls ungetestet**, am echten Graph heute ohne Wirkung: M19 und M20 (Zweige `vorher.has(x)` und `vorher.has(y)`), M21 (Lader im Startpaket), M5 (null wird nicht übersprungen), M10 (Pseudoelement egal), M12 (`:not` nur auf Seite a), M17 (Startdateien zählen in den Teilen mit), M22 (Klassen aus `${…}`), M23 (doppelte CSS-Einträge).
- **Vorschlag:** Den Test „Ladewege“ um diese Fälle erweitern:
  - `beziehung('x.css','s.css') === '>'`
  - eine Kette über zwei Stufen, die zwei Runden des Fixpunkts braucht
  - einen Teil mit zwei CSS-Dateien in fester Reihenfolge
  - einen Teil, vor dem beide Dateien sicher geladen sind
  - die Fälle mit `::before` gegen `div` bei gleicher Spezifität und `:not` auf Seite b
- Für M3, M4 und M18 je eine Gegenprobe.

**B4. Der Bericht zum Rückblick auf `0dcb3bf6` nennt ein falsches Paar „V1“** (`docs/entwurf/2026-12-09-css-pruefung.md:16`, BACKLOG-Zeile „erledigt“)
- Am Merge-Stand `0dcb3bf6` war V1 (`.topic-illustration .topic-diagram-label` gegen `.science-keyed-labels .topic-diagram-label`) schon behoben (0,3,0).
- Die Ausgabe dort zeigt stattdessen das schlafende Paar `.discovery-pair .science-diagram-labels` gegen `.science-diagram-labels.science-keyed-labels` (`padding`).
- V1 selbst erscheint mit `--alt 4356c29a^1 --neu 4356c29a`. Das habe ich gemessen: 5 Paare, darunter W1, K4 und V1.
- **Vorschlag:** Den Aufruf im Bericht auf `4356c29a` ändern oder das dritte Paar richtig benennen (Regel „Ehrlichkeit“).

**Später**

**S1. Rahmen ohne Schlüssel und Klassen, die nicht zusammen erkannt werden: weitere falsch negative Fälle.** Bisher nicht unter „Grenzen“ genannt.
- **(a) Schlüssel:** 151 von 3477 Regeln haben keinen Schlüssel und werden nie verglichen (`gleichstaende`, Zeile 349). 65 davon enden auf `:is(…)` oder `:where(…)`.
  - Beispiel: `.wissenskarte-ausprobieren :is(.people-evidence,.science-thinking) :is(p,figcaption)` gegen `.science-explanation-diagram:not(.compact) figcaption`. Beide haben 0,2,1, das Ergebnis ist trotzdem `[]`.
  - Ebenso Regeln, die nur auf ein Attribut oder auf `*` enden, und das Paar `div .x` gegen `.a p`.
  - **Vorschlag:** Die Alternativen in `:is()`/`:where()` als Schlüssel aufnehmen und die Lücke in den Kopf schreiben.
- **(b) Klassengruppen:** `klassenGruppen` (Zeile 374) erfasst bei `className={'a b'+(x?' c':'')}` nur `a b`, obwohl der Kommentar in Zeile 370 genau diese Form verspricht. Bei Vorlagen fällt `${y?'e':''}` weg.
  - Das betrifft 35 Stellen im Code.
  - Beispiel: `className={'visual-choice'+(compact?' mechanics-force-choices':'')}`. Damit liefern `.mechanics-force-choices button` und `.visual-choice button` `[]`, obwohl beide denselben Knopf treffen.
- **(c) Geschachtelte Klassen:** Bei W1 hängt der Fund nur an der zufälligen `.topic-illustration`. Hieße die Regel `.discovery-pair figcaption` gegen `.science-explanation-diagram figcaption` (beide 0,1,1), wäre das Paar verloren (Ergebnis `[]`).
  - Das ist im Kopf dokumentiert. Ganz ohne den Filter wären es aber 114 Paare (PR #148) bzw. 869 (Journeys-Fall), also zu laut.
  - Die Aussage „gibt es heute keine echten“ zu `--nachgeladen` (Bericht und BACKLOG) gilt darum nur unter dem Filter. Ohne Filter sind es 658 Paare. Eine Stichprobe (`.animal-illustration` gegen `.chapter-diagram` bei `figcaption`) war unbedenklich, weil die beiden nie ineinander stehen.
- **(d) `:not` auf einem äußeren Teil:** `:not` schließt ein Paar auch aus, wenn die verneinte Klasse an einem anderen Element steht (Zeile 357). Beispiel: `.wrap:not(.compact) .d figcaption` gegen `.compact .d figcaption` ergibt `[]`.
- **(e) Kurzformen:** Es fehlen `border-color` gegen `border-top-color`, `border-top` gegen `border-top-width` und `padding-inline` gegen `padding-left`.

**S2. Nachgeladene Teile werden nach Modulreihenfolge geordnet, Vite ordnet nach Chunks.**
- Vite legt das CSS geteilter Chunks vor das eigene CSS eines Teils.
- **Im Manifest belegt:** `world-reader.tsx` importiert `_topic-illustration` mit `animal-illustration.css`. Das Modell setzt diese Datei hinter `karte.css` und `photosynthesis-roles-drawing.css`.
- Heute fällt das nicht auf, weil `world-view` immer vorher lädt (sicherer Bestand). Wird `world-reader` aber ohne `world-view` erreichbar (Hülle), stimmt die Reihenfolge im Modell nicht mehr.
- Das Plugin prüft nur das Startpaket.
- **Vorschlag:** Die Grenze in den Kopf schreiben, oder das Plugin schreibt auch die Reihenfolge der nachgeladenen Teile aus dem Build in eine Datei, mit der das Modell abgeglichen wird.

**S3. Für `build/start-paket.ts` gibt es keinen Test.**
- Wer `teil.imports.forEach(besuche)` streicht, merkt heute nichts: Alles CSS des Startpakets steht im Einstiegs-Chunk, und dessen Importe sind nur Pakete wie React.
- Bauen durfte ich nicht. Die Gegenprobe des Berichts („Fixture vertauscht, Build hält an“) habe ich nicht nachgeprüft.

**S4. K2 meldet bei einem Foto keine Ursache** (`tests/browser/wissenskarte.mjs` bei `legendeInTagesentdeckung`)
- Bekommt der Komet ein Foto, zeigt `DiscoveryTopicMedia` das Foto. Dann läuft `legendeLinks` in einen nackten Timeout von 10 s.
- K1 nennt in diesem Fall die Ursache, K2 nicht (Regel 9).
- Still grün kann K2 nicht werden: `waitFor` auf die erste Zeile und `stile.length === 3` halten es fest.

### Geprüft und in Ordnung
- **Importe:** `importe()` und `nachgeladeneImporte()` habe ich für alle 321 Code-Dateien gegen den TypeScript-Parser verglichen. Es gab 0 Abweichungen, auch bei Typ-Importen, `export … from` und `import().then`. Formen wie `import {} from`, `.catch()` direkt am `import()`, ein Apostroph in einem Kommentar im Import, `@import "b.css"` ohne `./` und `@import url(...)` gibt es im Code nicht.
- **`startPaket()`:** Die Reihenfolge stimmt bei Kreisen (die `besucht`-Marke beim Eintritt passt zur Ausführung von ES-Modulen). Sie ist gleich der Chunk-Reihenfolge im Plugin.
- **Fixpunkt:** `ordnung()` sucht den größten Fixpunkt mit leerem Startbestand. Das ist richtig für „auf jedem Weg“. Die Fallanalyse der Zweige von `beziehung` fand außer S2 keine Lücke.
- **Spezifität:** `:is`, `:not`, `:where`, `:nth-child(of)` und alte Pseudoelemente werden richtig gezählt. Der Parser kommt mit `@keyframes`, `@font-face`, Strings und Kommentaren zurecht (keine `/*` in CSS-Strings im Code).
- **Plugin:** Es läuft nur im Build (`apply:'build'`) und nur in der Umgebung `client`. `\0`-Module und CSS aus `node_modules` lässt es aus, mehrere Einstiege hält es an. `pnpm run dev` ist nicht betroffen. Es gibt keine `.vercelignore`, die Fixture liegt also auch beim Build auf Vercel vor.
- **Fotosynthese-Zweig:** Er war wirklich nie erreichbar. `ScienceDiagram` hat nur zwei Aufrufer: `discovery-topic-media.tsx:27` (immer `preview`) und `topic-illustration.tsx:9` (schließt `science-photosynthesis` aus). Es bleiben keine Klassen, Importe, Tests oder Exporte übrig (grep in app, tests, scripts, exports, content).
- **Pass, IDs, Hash-Links:** unberührt.
- **`withPage` mit `vorbereiten`:** Das Init-Skript steht vor `newPage` und `goto`, `festeTagesentdeckung` wirkt also vor dem ersten Laden (Regel 8). K1: `data-bildart` kommt beim ersten Zeichnen aus dem Katalog (`bildArt(topic…)`), es gibt also kein Rennen mit der späten Fotoliste.
- **Läufe:**
  - Unit-Test der Datei: 12/12 grün.
  - Gegenproben `css-reihenfolge`: 11/11 erkannt, je beim richtigen Test.
  - Ganzer Satz `pnpm test`: 747/747 grün, `git status` vorher und nachher leer, Kopf unverändert `c943ddc7`.
  - `typecheck` grün, `eslint` auf den geänderten Dateien grün, `git diff --check` sauber.

### Nicht geprüft
- Kein Build und kein Browser-Lauf (laut Auftrag).
- Der einzige Eintrag in `zeiten-verlauf.jsonl` (`wissenskarte`, Chromium) lief auf `00d3b700+geändert`, also nicht auf `c943ddc7`. Für den Kopf gibt es noch keinen Beleg, die Prüfkette läuft.
- Die Gegenprobe des Plugins im echten Build habe ich nicht nachgefahren.
- Die 658 Paare ohne Klassenfilter habe ich nicht einzeln angesehen.

### Ideen
1. **Die Liste `--nachgeladen` als Sperrklinke:** die Paare als Fixture, die nur schrumpfen darf. Heute sind es 2. Ändert sich der Aufbau der nachgeladenen Teile (Hülle), ohne dass sich das Startpaket ändert, bleibt der Unit-Test heute grün, und neue Paare, deren Sieger vom Klickweg abhängt, fallen niemandem auf.
2. **Fester Fall „lazy wird statisch“ aus echtem Code:** im Test eine Kopie von `earth-explorer.tsx` im Speicher umschreiben, wie in meiner Probe. Dann muss die Meldung `.journey-meta` nennen. Das schützt B1 dauerhaft an einem echten Fall statt an einem Mini-Beispiel.

### Für meine Anleitung
1. **Mutationen gegen den echten Graph zählen:** Bei neuen Analyse-Werkzeugen nicht nur prüfen, ob eine Mutation einen Test rot macht, sondern auch auf dem echten Code zählen, wie viele Ergebnisse sich ändern. So trennt man gleichwertige Mutationen (0 Änderungen) von echten Testlücken (M4: 102 Beziehungen). Die Probe dauert 1 s und hat hier die Schwere entschieden.
2. **Den Weg prüfen, den der Test selbst nimmt:** Bei Werkzeugen mit Fixture zusätzlich den Weg „jetziger Code plus alte Fixture“ prüfen, nicht nur zwei Git-Stände. Der Rückblick auf PR #148 lief nur mit `--alt` und hätte B1 nie gezeigt.

Proben (Scratchpad): /tmp/claude-0/s/878473123316/scratchpad/cp150/probe/echt.mjs (B1 echt), /tmp/claude-0/s/878473123316/scratchpad/cp150/probe/faelle.mjs (falsch negative Einzelfälle), /tmp/claude-0/s/878473123316/scratchpad/cp150/probe/media2.mjs (B2), /tmp/claude-0/s/878473123316/scratchpad/cp150/mutant.mjs und /tmp/claude-0/s/878473123316/scratchpad/cp150/echtvergleich.mjs (B3), /tmp/claude-0/s/878473123316/scratchpad/cp150/probe/tsvergleich.mjs (Importe gegen TypeScript).

## Was daraus wurde

- **B1:** behoben. Mit Fixture gilt, was dort nicht im Startpaket steht, als früher nachgeladen (Schein-Teil in `ordnung()`); der Unit-Test meldet so auch ein `lazy`, das statisch wird (Test „Ladewege: Alltagsweg“ im W1-Fall, Gegenprobe `css-wege-ohne-schein-teil`).
- **B2:** behoben. Nur `@layer` trennt; Breiten aus `@media` dürfen sich nicht ausschließen (`rahmenTreffen`), mit Fällen für Gleichstand und Gegenfall und fünf Gegenproben.
- **B3:** im Kern behoben. Neue Tests „Kette, schon Geladenes, Lader im Startpaket“ und Gegenproben `css-wege-*` und `css-paar-*` für M3, M4, M10, M12, M18 und M21; zusammen 25 Gegenproben, alle erkannt. Berichtigt nach der [Nachprüfung](2026-12-09-css-pruefung-code-nachpruefung.md), K5: M5, M17, M19 und M20 haben keine Gegenprobe und bleiben grün; am echten Graph sind alle vier ohne Wirkung, wohl gleichwertig.
- **B4:** behoben. Der Bericht nennt jetzt beide Rückblicke richtig (V1 im Rückblick auf `4356c29a`; das dritte Paar bei `0dcb3bf6` ist ein anderes und stimmig).
- **S1 b und e:** behoben (`klassenGruppen` liest den ganzen Ausdruck im `className`; KURZFORMEN um die genannten Formen ergänzt), mit Tests.
- **S1 a, c und d:** als Grenzen in den Kopf von `scripts/css-reihenfolge.mjs` und in `BACKLOG.md` („Lücken der Paarsuche“).
- **S2:** als Grenze in den Kopf des Skripts und in `BACKLOG.md` („Sieger alt gegen neu“ als erster Schritt von 3a); kommt in den Bauplan der Hülle, Schritt 3a.1.
- **S3:** behoben. `startCss` steht als Funktion in `build/start-paket.ts`, mit Test „Build: Vites Liste wie im Plugin“ und zwei Gegenproben.
- **S4:** behoben in `tests/browser/wissenskarte.mjs` (`legendeInTagesentdeckung` wartet auf Zeichnung oder Foto und nennt beim Foto die Ursache).
- **Idee 1:** in `BACKLOG.md` beim ersten Schritt von 3a („Sieger alt gegen neu“) und in den Bauplan der Hülle.
- **Idee 2:** übernommen in `tests/css-reihenfolge.test.mjs` („Echter Fall: Lernreisen fest statt nachgeladen“).
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/code-pruefer.md` („Zähle bei jeder Mutation auch auf dem echten Code“, „prüfe den Weg, den der Test selbst nimmt“).
