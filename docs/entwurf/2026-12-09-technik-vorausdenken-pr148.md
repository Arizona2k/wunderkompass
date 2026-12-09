# Vorausdenken zu PR #148 „Startseite und Wissenskarte laden ruhig“ (09.12.2026)

Bericht des `technik-pruefer` (opus/high, Lauf „Vorausdenken“, Punkte 9 bis 11, gestartet gegen 00:13 UTC), ungekürzt. Geprüfter Stand: `5688d1c`. Gleichzeitig lief `pnpm run check` auf `5688d1c`, der CI-Lauf 48193582378 lief noch. Seine Proben lagen im Scratchpad und gehen mit dem Chat verloren; die Ergebnisse stehen unten. Was daraus wurde, steht am Ende.

## Ergebnis

Die Vollprüfung von Hand ist für diesen PR das richtige Mittel. Die Lücke ist aber größer als `core` und `offline-cold-full`: Auch `home` und `home-visits` prüfen genau die Teile, die jetzt statisch eingebunden sind, und laufen nur in `full`.

Für die Hülle empfehle ich, vorher eine statische CSS-Prüfung zu bauen statt eines Stilvergleichs im Browser. Meine Probe dazu läuft in 0,4 s und findet aus dem Stand von `test-live` heraus genau die drei echten Fälle dieses PR (W1, K4, V1).

## Befunde

### Dringend (vor dem Merge)

**D1. Vollprüfung: richtig, aber mit vollständigem Grund und auf dem letzten App-Stand**

Im Zeitverlauf stehen 12 Läufe, darunter kein Lauf mit `--suite full`. Diese vier Suiten aus `full` treffen den Diff (alle `chromiumOnly`, `tests/browser/suites.mjs:104-120`):
- **`home` und `home-visits`** (`tests/browser/discovery-central.mjs:52-57`) warten auf `.discovery-activities` und messen die Bilder in `.discovery-pair`, `.discovery-play` und `.daily-discovery`. Genau diese Teile wurden statisch, und für ihre Fotos gilt die neue Breitenregel `width:min(100cqw,…)`.
  - `/pruefen`, Schritt 2, nennt für die Startseite gar nichts.
  - Der Entwurf zur Hülle nennt beide Suiten: `docs/entwurf/2026-11-25-design-umbau.md`, Leitlinie 8 und Schritte 3 und 4.
- **`core`** prüft nicht nur das Wissensbuch. Über `connected-discoveries.mjs` → `book-normalization.mjs:50` vergleicht es den gezeichneten Marker der Ortskarte (Vostok) mit `geoEqualEarth()`, Toleranz 0,05 px.
  - Das trifft direkt den Ersatz von `d3-geo` in `app/topic-map-layout.mjs`.
  - Der Unit-Test prüft nur die Formel, nicht den gezeichneten Marker.
- **`offline-cold-full`**: wie in `/pruefen`, Schritt 2.

Was zu tun ist:
- Im PR-Text `home`, `home-visits` und den Kartenmarker in `core` als Grund ergänzen.
- Erst auf dem letzten Stand mit App-Code starten. Der Beleg-Wächter hält den Merge ohnehin an, solange ein Lauf dieser SHA offen oder rot ist (`.claude/hooks/beleg-waechter.mjs:278-290`). Kommen danach nur noch Pfade aus `uebertragbar`, gilt der Lauf weiter.
- Dauer: zuletzt 41,5 min (48144642971) und 42,5 min (48041975046), Grenze 75. Das läuft parallel, lokal kostet es nichts.
- Der lokale Lauf `core offline-cold-full` (rund 18 min) entfällt dann.

**D2. Die Korrektur `5688d1c` hat kein Helfer gesehen. Das ist der zweite PR in Folge (#144, B3).**
- `/pruefen`, Schritt 5, verlangt danach den `code-pruefer` auf dem Diff seit seinem Bericht.
- Sein Prüfstand war `test-live..1e9d304`. Die Schlussprüfung sah bis `ffcdf53`. `5688d1c` (3 Zeilen CSS, 20 Zeilen Test) prüfte niemand.
- Ich habe den Hauptpunkt selbst nachgesehen (Teilprüfung):
  - Die neue Spezifität (0,3,0) schlägt jetzt auch `.dazu-passt-bild .topic-diagram-label{display:none}` (`app/kern/karte/karte.css:279`, 0,2,0).
  - Das bleibt ohne Folgen: Nummerierte Legenden erscheinen nur bei `!compact` (`app/science-diagram.tsx:48`), und „Dazu passt“ nutzt `groesse="kachel"` (`app/kern/karte/dazu-passt.tsx:62`).
- Vorschlag: den `code-pruefer` kurz auf `1e9d304..5688d1c` setzen (nur Code und Tests, etwa 10 min opus) oder im PR-Text ehrlich „Teilprüfung durch den technik-pruefer“ schreiben. Dauerhafte Lösung: Vorschlag 9.3.

### Bald

**B1. Die Fehlerliste steht genau bei 36 000 Bytes. Die neue Zeile ist zu knapp, und der Fall ist ein Wiederholungsfall.**
- `docs/fehler-nicht-wiederholen.md:70`: Das Datum fehlt, Form „Titel, Anlass mit Datum“ (Kopf, Zeile 6).
- „wandert CSS, Stile alt/neu je Karte“ ist ein Vorsatz, kein Test.
- Der Hinweis im Test kommt erst ab mehr als 36 000 Bytes (`tests/unterlagen.test.mjs:192`). Die Zeile wurde also genau bis an die Schwelle gedrückt, und die nächste Lehre löst den Hinweis aus.
- Wiederholungsfall: Dieselbe Mechanik steht seit dem 25.11. als M1 in der Codeprüfung zum Design-Umbau (`docs/entwurf/2026-11-25-design-umbau-codepruefung.md:13`, Leitlinie 1 im Entwurf, Kommentar in `tests/browser/kern-huelle.mjs:82-84`). Sie war nie in der Fehlerliste. Mit W1 und V1 also „dreimal“.
- Vorschlag:
  - Datum und „dreimal (25.11. M1, W1, V1)“ ergänzen.
  - Das Gegenmittel auf die Prüfung aus 9.1 umstellen, sobald sie steht.
  - Als ersten Commit der Hülle die Liste auf höchstens 34 000 Bytes verdichten. Das war schon B2 im letzten Bericht; D kam nur auf 35 773.

**B2. Die Zusatzläufe in `/pruefen`, Schritt 2, sind eine Tabelle von Vorsätzen.** Das ist der dritte Fall:
- 01.12.: „Auswahl betroffener Suiten zu eng“;
- #144: D1, 13 Suiten aus `full` nie gesehen;
- jetzt #148.

Siehe Vorschlag 9.2.

### Klein

**K1.** `kern-huelle` ist jetzt die längste Suite im CI-Satz: im Pflicht-Check 120,1 s auf `4356c29` und 135,2 s auf `ffcdf53` (Läufe 48175090473 und 48186066771). Die Hülle legt dort noch mehr dazu. Kein Befund, solange der Pflicht-Schritt bei 474 von 900 s liegt.

## Punkt 9 – Vorausdenken

Zuerst die Zusagen des letzten Berichts: Alle sind angekommen.
- B1: `quality.yml:11`, PR #146.
- B3 und 10.1: `/pruefen` 5 und 2.
- 9.1: Entwurfs-PR gleich nach dem ersten Commit. Hier befolgt: PR 22:19 UTC, erster Commit 22:17 UTC.
- 9.2: CHANGELOG-Deckel. Dieser Eintrag hat 2249 Bytes.
- Ideen 1 und 2: in der Sammlung bzw. im Verlauf.
- Ausnahme B2: Die Fehlerliste wurde nur auf 35 773 Bytes gekürzt, das Ziel war 34 000.

Muster in #144 bis #148:
- Gleichartige Funde kommen nacheinander, weil eine Korrektur nur die Fundstelle behebt (W1, dann V1).
- Regeln „bei X laufen Suiten Y“ werden nicht befolgt.
- Korrekturen nach dem letzten Helferlauf prüft niemand. In #144 kamen 6 von 8 Test-Funden aus Korrekturen.

**9.1 Statische Prüfung der CSS-Reihenfolge statt Stilvergleich im Browser.** Das ist die Bewertung des BACKLOG-Eintrags „Stilvergleich als Werkzeug“ (`BACKLOG.md:475`).
- **Probe** (`paare2.mjs` im Scratchpad; die Datei geht mit dem Chat verloren, die Ergebnisse stehen hier):
  - zerlegt alle 43 CSS-Dateien in 3469 Regeln;
  - nimmt Paare aus einer gewanderten Datei und einer anderen Datei mit gleichem Schluss-Teil (Klasse oder Element), gleicher Spezifität, gleichem `@media` und mindestens einer Eigenschaft mit anderem Wert;
  - behält nur Paare, deren Klassen zusammen in einem `className` der App stehen.
- **Ergebnis auf `origin/test-live`** für `science-diagram.css` und `topic-map.css`: 8 Kandidaten in 0,4 s.
  - 3 echte:
    - W1: `.science-explanation-diagram:not(.compact) figcaption` gegen `.discovery-pair .topic-illustration figcaption`, beide 0,2,1;
    - K4: dieselbe Regel gegen `.discovery-daily …`;
    - V1: `.science-keyed-labels .topic-diagram-label` gegen `.topic-illustration .topic-diagram-label`, beide 0,2,0.
  - 1 schlafender: `.discovery-pair .science-diagram-labels` gegen `.science-diagram-labels.science-keyed-labels`, `padding`. Heute unsichtbar, siehe Frage 2 der Schlussprüfung.
  - 4 Fehlalarme: `:not(.compact)` gegen `.compact`, und zweimal eine Regel, die eine stärkere Regel ohnehin überdeckt. Dazu `.dazu-passt-bild`, siehe D2.
  - Am Kopf `5688d1c` bleiben 6, weil die Probe noch nicht erkennt, dass eine stärkere Regel derselben Datei die alte überdeckt.
- **Bauvorschlag**, rund 2 bis 3 Stunden mit Gegenproben:
  - (a) Ein Unit-Test bestimmt aus dem statischen Importgraph ab `migration/main.tsx` die CSS-Dateien des Startpakets und hält sie in einer Fixture fest. Er wird rot, sobald eine Datei zwischen Startpaket und nachgeladenem Teil wandert, und nennt in der Meldung die Kandidatenpaare.
  - (b) Die Paaranalyse mit einem Parser wie in `scripts/hover-pruefung.mjs`, dazu feste Fälle W1 und V1.
  - Laufzeit unter 1 s. Läuft in `pnpm test`, damit auch im Push-Wächter und im Pflicht-Check.
  - Gegen `4356c29` wäre der Test sofort rot gewesen.
- **Annahmen, nicht geprobt:**
  - Der Importgraph ergibt dieselbe Menge wie Vite. Die Reihenfolge innerhalb des Startpakets liefert nur ein Vite-Plugin (`generateBundle`, `moduleIds`) genau.
  - `!important` und dynamische Klassen sieht die Probe nicht.
- **Stilvergleich im Browser** nur als Abnahme der Kandidaten, auf Abruf durch den `design-pruefer`. Er braucht zwei Builds, 204 Karten mal 2 Breiten und kostet geschätzt 20 min oder mehr. Seine Abdeckung hängt an der Seitenliste: Genau so rutschte V1 durch.
- **Abraten:** den Stilvergleich im Browser in `check` oder in die CI zu nehmen.

**9.2 Vollprüfung als Pflicht für jeden Diff mit App- oder Browser-Test-Code, geprüft vom Beleg-Wächter beim Merge.**
- Anlass: B2. Die Zuordnung „Datei → Suite aus `full`“ ist von Hand nicht verlässlich, siehe die Kette `core` → `book-normalization` oben.
- Was sich ändert:
  - Der Merge verlangt einen grünen Handstart der „Vollprüfung“ auf der SHA oder auf einem Vorgänger, nach dem nur Pfade aus `uebertragbar` (`scripts/beleg.mjs`) kamen. Ein Fall in `tests/haken.test.mjs`.
  - Die Zeilen „Kartenaufbau → `core offline-cold-full`“ und „Testhilfen → Vollprüfung“ in `/pruefen`, Schritt 2, fallen weg.
- Kosten: rund 42 min auf GitHub, parallel zum `schluss-pruefer` (hier 38 min); lokal spart es 18 min. Die Praxis ist es schon heute: 3 Handstarts am 08.12.
- Laut `CLAUDE.md` ist ein echter Vorfall die Voraussetzung für einen neuen Fall im Haken. Den gibt es mit #144 D1 und #148.
- Abraten: von B2 „Prüfwahl“ mit einer Tabelle Pfad → Suite. Sie ist teurer und veraltet still.

**9.3 Stand der Korrekturen sichtbar machen.**
- Anlass: D2 und #144 B3. Die Regel in `/pruefen`, Schritt 5, gibt es, sie wird nur übergangen.
- Was sich ändert: Die PR-Vorlage bekommt einen Pflichtpunkt „Code-Commits nach dem letzten Prüfstand eines Helfers: keine / nachgeprüft von …“. Der `schluss-pruefer` liest ihn (Anleitung, Punkt 9).
- Kosten: eine Zeile in der Vorlage. Jede Nachprüfung kostet etwa einen halben Lauf mit opus.
- Abraten: von einer Pflicht-Nachprüfung durch fable nach jedem Fund „vor dem Merge beheben“. Das wäre doppelt so teuer, und der `code-pruefer` reicht dafür.

## Punkt 10 – Vorausplanen für Umbau-Schritt 3 „Hülle“

Der Stand des Branch passt zu `STATUS.md` (#148 fertig, dann die Hülle). Einen Bauplan für die Hülle gibt es noch nicht.

**10.1 Vor dem Bau 9.1 einbauen.** Die Hülle verschiebt Regeln zwischen `globals.css`, `kern.css` und den Bereichsdateien. Dabei bleibt die Reihenfolge der Dateien gleich, deshalb muss die Paaranalyse dort auch „Sieger alt gegen neu“ vergleichen und nicht nur gewanderte Dateien.
- Über alle Dateipaare des Kopfes gibt es heute 262 Kandidaten, 104 davon mit `kern.css` oder `globals.css`, Laufzeit 4,6 s. Als Liste vorher gegen nachher ist das brauchbar, als Sperrklinke ist es zu laut.
- Zur Abnahme ein Stilvergleich **außerhalb** von Kopf, Leiste und Fuß, Ziel 0 Unterschiede: alle `ANSICHTEN` aus `tests/browser/rundgang.mjs` bei 390 und 1440 px, dazu die Karten mit Klassen gewanderter Regeln.

**10.2 Die Hülle teilen.**
- 3a: Kopf, Leiste, Fuß (CSS, sichtbar).
- 3b: Stufen-Baustein und Rückweg-Baustein. `classic-learning.ts:13`, `knowledge-challenge.ts:11` und `research-catalog.ts:24` speichern `easy/medium/hard` im Pass (`BACKLOG.md:264`). Das verlangt den Beleg nach „Ein Lernspeicher“: Altpass, Import/Export, Reload, Fehlerfall.
- Grund wie 10.2 im letzten Bericht: Späte Funde lassen sich zuordnen, der Pass-Beleg steht für sich.

**10.3 Tests, die an der Hülle hängen:**
- `bereichOeffnen`: 44 Stellen in 15 Dateien, Sperre `leistenKlickStellen`;
- `passSchliessen`: 14 Stellen in 11 Dateien;
- `ladenOhneSprung` misst den Fuß; `FUSS_AUSNAHMEN`;
- Leistenwörter mindestens 14 px (`kern-huelle`);
- „Entdeckerpass öffnen“ in 58 Testdateien, „Lernwelt durchsuchen“.

Alles in einem Durchgang anpassen. Die Suiten `home`, `home-visits` und `components` aus dem Entwurf deckt dann die Vollprüfung nach 9.2.

**10.4 Budgets** (Build der Prüfkette auf `5688d1c`, `.qa-output/performance-build.json`):

| Kennzahl | Stand / Grenze | Anteil | Luft |
|---|---|---|---|
| `fontBytes` | 197 540 / 210 000 | 94 % | 12,5 kB |
| `fontBytesStart` | 115 852 / 125 000 | 93 % | 9,1 kB |
| `worldGeometryBytes` | 1 713 251 / 1 800 000 | 95 % | – |
| `largestJsBytes` | 1 644 220 / 1 750 000 | 94 % | – |
| `entryJsGzipBytes` | 255 115 / 293 000 | 87 % | 37,9 kB (dieser PR: +11,8 kB) |
| `entryCssGzipBytes` | 46 859 / 60 000 | 78 % | – |

Eine weitere Schriftstärke für Leiste oder Marke sprengt `fontBytesStart`. Der Bauplan sollte je Kennzahl den erwarteten Zuwachs nennen.

Nebenbei: Käme `d3-geo` wieder statisch ins Startpaket (+13,7 kB gzip laut Messbericht), bliebe das unter der Grenze und fiele niemandem auf (Idee 2).

## Punkt 11 – Helfer

Laut Protokoll liefen alle wie in der Tabelle:

| Helfer | Modell / Stufe | Dauer | Protokoll |
|---|---|---|---|
| `kinder-redaktion` | opus/high | 1 min | – |
| `code-pruefer` | opus/high | 21 min | 1,1 MB |
| `spieltester` | sonnet/high | 22 min | 2,5 MB |
| `design-pruefer` | opus/high | 35 min | 4,4 MB |
| `schluss-pruefer` | fable/high | 38 min, Neustart dazwischen | 1,7 MB |

**`schluss-pruefer`, 14 Funde nach Art:**
- App: 1 vor dem Merge (V1, im PR entstanden);
- BACKLOG: 5 (B1 Test-Lücke im PR, B2 bis B5 alter Stand);
- Papier: 8 (V2, K1 bis K7).

Er fand einen App-Fehler, den andere übersahen, und bleibt deshalb bei fable/high.

**`design-pruefer`:** V1 lag in seinem Prüfstand. V1 entstand mit `4356c29`, sein Lauf begann um 22:38 UTC auf einem späteren Stand. Er hatte dieselbe Mechanik selbst als W1 gefunden, aber die fünf Karten nicht angesehen. Das ist das erste Übersehen dieser Art; die Anleitung ist schon geschärft. Ein zweites Mal hieße Nachlauf auf `1e9d304` mit der alten Anleitung. Mit 9.1 wird das weitgehend unnötig.

**Weitere Helfer:**
- `code-pruefer`: 4 echte Funde. Er bleibt, sah aber die Korrekturen nicht (D2).
- `spieltester`: 8 Funde, 6 davon älter als der PR. Befund 2 deckte sich mit F1 der Design-Prüfung. Er passt wie eingesetzt (sichtbare Änderung am Ablauf).
- `kinder-redaktion`: 3 Funde, alle übernommen.

Keine Änderung an Modellen oder Stufen.

## Geprüft und in Ordnung

- Meine Anleitung auf der Platte ist gleich der geladenen. `docs/fehler-nicht-wiederholen.md` ganz gelesen (121 Zeilen). `git status` ist sauber.
- CI auf allen 10 Ständen des Branch grün. Zeitgrenzen:
  - Pflicht-Check 12 von 30 min;
  - Schritt „Browser tests“ 474 von 900 s;
  - CI-Satz Firefox 503 s und WebKit 437 s von 1200 s;
  - Vollprüfung zuletzt 42 von 75 min.
- Zahlen in den Messwerten nachgezählt: 3 + 4 + 8 + 7 + 2 + 14 = 38. Der CHANGELOG-Eintrag hat 2249 von 2500 Bytes.
- Doppelte Prüfketten wegen `uebertragbar`: keine. Die Läufe auf `1e9d304` und `ffcdf53` waren nötig, dazwischen änderte sich App-Code.
- `d3-geo` steht in der App nur noch hinter `import()` (`app/earth-explorer.tsx:141`) und in anderen nachgeladenen Teilen.
- Helfer-Modelle laut Protokoll gleich der Tabelle in `CLAUDE.md`.

## Nicht geprüft

- Ergebnis der laufenden Prüfkette und der CI auf `5688d1c`. Der Chromium-Satz war beim Lesen von `check3.log` grün (27 PASS), WebKit lief noch.
- Ob die Reihenfolge der Module bei Vite gleich der CSS-Reihenfolge ist (Annahme in 9.1). Ob es Paare aus zwei nachgeladenen Dateien gibt, deren Sieger vom Weg abhängt.
- Caches (Proxy sperrt mit 403), Vercel, `pnpm outdated` und `pnpm audit` (diesmal nicht gelaufen).

## Ideen

1. **Gleiches Aussehen auf jedem Weg:** Zwei nachgeladene CSS-Dateien mit gleich starken Regeln, die sich widersprechen, machen das Aussehen davon abhängig, welchen Bereich das Kind zuerst geöffnet hat. Die Paaranalyse aus 9.1 kann diese Paare einmal auflisten, sobald klar ist, welche Dateien im Startpaket stehen und welche nachgeladen werden. Das passt zur Regel „Alle Wege prüfen“.
2. **Pakete im Startpaket als Fixture,** im selben Test wie 9.1: Ein Rückfall von `d3-geo` oder einem anderen großen Paket ins Startpaket fiele sofort auf. Heute bliebe er unter der Grenze still.

## Für meine Anleitung

1. Punkt 10, Zusatzläufe: Die Suiten aus `full` zu einem Diff findest du über die Importkette, nicht über die Namen der Hilfsdateien. Erst `grep -rln '<Klasse oder Datei aus dem Diff>' tests/browser`, dann `grep -rn "from './<treffer>" tests/browser`, bis `tests/browser/suites.mjs` erreicht ist. So fand ich `core` → `connected-discoveries` → `book-normalization` (Kartenmarker gegen `d3-geo`).
2. Punkt 8, CSS: Gleich starke Regelpaare probst du statisch, ohne Browser.
   - Regeln je Datei zerlegen, mit einem Parser wie in `scripts/hover-pruefung.mjs`.
   - Paare mit gleichem Schluss-Teil, gleicher Spezifität und gleichem `@media` suchen; nur Klassen behalten, die zusammen in einem `className` der App stehen.
   - Die Kandidaten mit Datei:Zeile in den Bericht schreiben, denn die Probe im Scratchpad geht verloren.

## Was daraus wurde

- **D1:** Die Vollprüfung lief von Hand auf `5688d1c`, dem letzten Stand mit App-Code (Lauf 48195333879); der PR-Text nennt `home`, `home-visits`, den Kartenmarker in `core` und `offline-cold-full` als Grund. Ergebnis im PR-Text.
- **D2:** Der `code-pruefer` prüfte `1e9d304..5688d1c` ([Nachprüfung](2026-12-09-pr148-code-nachpruefung.md)): nichts blockiert, zwei kleine Punkte ins BACKLOG.
- **B1:** Die Zeile „Teil oder Foto ohne Platz“ in `docs/fehler-nicht-wiederholen.md` hat jetzt Datum und „dreimal (25.11. M1, W1, V1)“; ihr Gegenmittel zieht auf die statische CSS-Prüfung um, sobald sie steht. Die Liste liegt damit knapp über 36 000 Bytes (Hinweis des Tests, Deckel 40 000); das Verdichten auf höchstens 34 000 Bytes ist der erste Commit des nächsten PR (`STATUS.md`).
- **B2 und 9.2:** in `BACKLOG.md` unter „Technik und Prüfung“: „Vollprüfung als Pflicht vor dem Zusammenführen“.
- **K1:** nur notiert; die Hülle nennt die Dauer von `kern-huelle` im Bauplan.
- **9.1 und 10.1:** in `BACKLOG.md`: „Statische CSS-Prüfung, vor Umbau-Schritt 3 „Hülle““ (ersetzt den Stilvergleich im Browser); sie kommt vor dem Bau der Hülle.
- **9.3:** in `BACKLOG.md`: „Stand der Korrekturen in der PR-Vorlage“, mit dem nächsten Werkzeug-PR.
- **10.2 bis 10.4:** in `BACKLOG.md` bei Schritt 3: „Schritt 3 (Hülle), für den Bauplan“.
- **Punkt 11:** keine Änderung an Modellen oder Stufen.
- **Ideen 1 und 2:** in `BACKLOG.md` im Eintrag zur statischen CSS-Prüfung (die Ideen-Sammlung ist mit 30 Einträgen voll).
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/technik-pruefer.md` („Die Suiten aus `full`, die ein Diff trifft, findest du über die Importkette“, „Gleich starke CSS-Regelpaare probst du statisch, ohne Browser“).
