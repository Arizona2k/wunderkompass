# Code-Prüfung Schriften-Schritt (Stand 56a4fde)

Helfer: `code-pruefer` (opus/high), 01.12.2026. Bericht unverändert gesichert; Entscheidungen stehen im PR und in STATUS.md.

## Ergebnis
Noch nicht bereit. Schriften, Offline, Ersatzschriften und Lizenz stimmen. Zwei Dinge müssen vor dem PR gelöst sein: Die CI-Prüfkette auf `56a4fde` ist schon fertig und rot (2 Suiten). Und ein neuer Test in `kern-huelle` wird am 08.12.2026 sicher rot.

## Befunde

### Blockierend

**B1 Die Prüfkette läuft nicht mehr, sie ist rot: `wissenskarte` und `pass-atlas` (Chromium).**
- Das Protokoll `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/check-56a4fde.log` endet mit „2 Suite(n) fehlgeschlagen“. `test:browser:webkit` lief darum nicht. Typen, Lint, Unit-Tests und Build waren grün.
- **`wissenskarte`:** „offener Teil 3123 px (höchstens 3100)“ (`tests/browser/wissenskarte.mjs:902`). Die Grenze 3100 hat der Nutzer festgelegt (22.11.2026, Zeile 644). Sie darf ohne sein OK nicht steigen.
  - Ursache gemessen auf `:4176` (dein Build `dist-pass`, Chromium, 390 px, Elefant): heute 3123 px, Steckbrief 373 px hoch. Mit der alten Steckbrief-Regel per Stilangabe sind es 3082 px, Steckbrief 331 px.
  - Die Änderung in `app/kern/karte/karte.css:304-307` gilt für alle Breiten bis 560 px, auch ohne große Schrift. Der Wortbruch kam aber nur bei 320 px mit großer Schrift vor.
  - Vorschlag: Die gestapelte Form nur dort einschalten, wo der Wortbruch vorkam, also `.large-reading` innerhalb der 560-px-Regel und/oder `max-width: 379px`. Dann ist auch die Elefantenkarte bei 390 px wieder unter 3100.
- **`pass-atlas`:** „Gespeichertes & Notizen“ ragt aus dem Knopf (`pass-atlas.mjs:22`). Deine nicht committete Änderung an `app/pass-atlas.css` (08:54 UTC) zielt darauf. Sie kam aber nach dem Build von 08:49 UTC und ist im Lauf nicht enthalten. Also nach dem Commit neu bauen und den CI-Satz neu laufen lassen. Der Arbeitsordner war während des Laufs geändert (Fehlerliste, Zeile 61).

**B2 `kern-huelle` hängt vom Datum ab und wird am 08.12.2026 sicher rot** (`tests/browser/kern-huelle.mjs:313`).
- Der Test verlangt, dass die Startseite genau die drei Startdateien lädt. Die Startseite zeigt aber als „Entdeckung des Tages“ einen Titel, der vom Kalender abhängt (`discovery-selection.ts:17`, h2 in `discovery-daily.tsx`).
- Durchgerechnet mit der App-Logik (Skript `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/tage.mjs`):
  - 2026-12-08: `building-horyu-ji`, „Hōryū-ji …“
  - 2027-03-04: `kilauea`, „Kīlauea“
  - 2027-03-30 und 2027-07-20: `building-horyu-ji`
  - 2027-10-07: `bialowieza`
  - 2027-11-04: `ha-long-bay`
- An diesen Tagen lädt die Startseite zusätzlich `bricolage-grotesque-latin-ext-…` bzw. `wk-text-latin-ext-…`. Der Test ist dann in allen Engines rot, in der CI und im PR-Pflicht-Check.
- Vorschlag: Im Kontext vorher eine feste Tagesentdeckung setzen, zum Beispiel `localStorage['wunderkompass-discovery-day']` mit einem Thema nur aus `latin`. Oder die Uhr mit `page.clock` auf einen geprüften Tag stellen. Die Prüfung nicht lockern.

### Sollte

**S1 Silbentrennung in Quiz-Antworten gilt in jeder Breite** (`app/kern/kern.css:248`).
- `hyphens: auto` trennt ein langes Wort am Zeilenende auch dann, wenn es ganz in die nächste Zeile passen würde (gemessen: Chromium, Firefox und WebKit kennen `hyphenate-limit-chars`).
- So stehen auch bei 390 px ohne große Schrift Antworten wie „Termiten-hügel“. Das betrifft genau die Texte, die Kinder lesen müssen, um zu antworten. Euer eigener Grundsatz dazu steht in `kern-huelle` („Leseanfänger stolpern über getrennte Wörter“).
- Vorschlag: auf `.large-reading` beschränken, eventuell zusätzlich auf schmale Breiten. Dasselbe Muster wie bei B1: Die Korrektur ist breiter als der Fehler.

**S2 `umbruch` misst, ohne auf die Schriften zu warten** (`tests/browser/umbruch.mjs:93-96`).
- `oeffneAnsicht` wartet nur auf Netzruhe. Der Tausch der Schrift und eine nachgeladene `latin-ext`-Datei können danach kommen. Dann misst der Test die Ersatzschrift. Sie ist nahezu gleich breit, aber nicht gleich.
- Vorschlag: vor `wortbrueche` ein `await page.evaluate(() => document.fonts.ready)`.

**S3 Pass und Eltern-Dialog fehlen im Rundgang** (`tests/browser/rundgang.mjs`).
- Die Fehlerliste (Zeile 30) sagt, neue Hauptansichten kommen dort hinein. Der Pass ist eine Hauptansicht und hatte gerade selbst einen Überlauf („Gespeichertes“). Gefunden hat ihn nur `pass-atlas` in Chromium, nicht `umbruch` in drei Engines.
- Vorschlag: zwei Einträge mit `klick: '[aria-label="Entdeckerpass öffnen"]'` und erwartetem `.passport-atlas`, dazu der Eltern-Dialog mit den neuen Lizenz-Links. Damit sind beide auch in `kontrast`.

### Kleinigkeiten
- **Blinder Fleck in `wortbrueche`:** Bei `hyphens: auto` werden Wörter ab 10 Buchstaben ganz übersprungen. Das Playwright-WebKit unter Linux trennt gar nicht (gemessen: keine Wörterbücher). Ein Bruch ohne Strich durch `overflow-wrap` bliebe dort unsichtbar. Als Kommentar festhalten genügt.
- **`BACKLOG.md:57`:** sagt noch „auf Nunito umstellen“, richtig wäre jetzt die Textschrift. Der Bauplan nennt in H4 `people-astronomy-evidence.tsx:6,23` (`fontFamily="sans-serif"`) als BACKLOG-Punkt; ich finde ihn dort nicht.
- **`CLAUDE.md`, Tabelle „Befehle“:** Bei `test:browser` fehlt „Umbruch bei 320 px“.
- **Rechenweg in `kern.css`:** Fehlerliste Zeile 28 verlangt ihn neben den Overrides. Bei „WunderKompass Text Ersatz“ steht er nicht, nur bei Bricolage. Die Werte stimmen trotzdem (122,07/105,28 = 115,95 usw., aus `hhea` 2500/−800 bei 2048 Einheiten nachgerechnet).
- **Namenseintrag 10** der Schriftdateien sagt noch „Latin and Cyrillic scripts“. Für die Lizenz egal, stimmt aber nicht mehr.
- **`ersatz-schriften.ts`** ist nicht per Unit-Test an die Familien und Stärken in `kern.css` gebunden. Eine Umbenennung fiele nur in `kern-huelle` in Firefox auf (siehe Ideen).

## Geprüft und in Ordnung
- **Offline:**
  - `dist/learning-worker.js` enthält alle sechs `.woff2` (auch Bricolage und beide `latin-ext`) und beide Lizenzdateien, in ASSETS und in den Metadaten.
  - Der Fingerabdruck erfasst `app/kern/schriften/`, `package.json`, `pnpm-lock.yaml` und jetzt `vendor/` (mit Testfall).
  - `offline-cold` lädt 500, 700 und Bricolage einzeln und prüft `loaded`.
  - Fehlt eine Datei, greift `font-display: swap` auf die Ersatzschrift zurück, ohne Fehler für das Kind. In Firefox ist sie über `ersatzSchriftenLaden` vorgeladen.
- **Pass und Speicher:** nicht berührt; `umbruch` liest nur `createSave` und `SAVE_KEY`. Keine Regel für `.large-reading` setzt eine Schriftfamilie. 31 → 29 px bei ≤360 px bleibt größer als die normalen 27 px.
- **Ersatzschriften in drei Engines gemessen** (Playwright im Scratchpad, die Regeln aus `kern.css`): Text 500 = 440,0, Text 700 = 463,3–463,5, Bricolage 740 = 466,0–466,2. Soll waren 440,0 / 463,5 / 466,2, in Chromium (ohne Hinting), Firefox und WebKit. Die fette Ersatzschrift greift also auch in WebKit unter Linux (d428b28). Die Zeilenhöhen sind gleich.
- **Familien und Gewichte** stimmen zwischen `kern.css`, `ersatz-schriften.ts` und `tests/schriften.test.mjs` überein. Zuerst steht latin-ext, dann latin; die `url()`-Pfade gibt es alle.
- **Lizenz:**
  - Echte Namenseinträge mit fontTools aus den WOFF2 gelesen: 1, 3, 4, 6, 16 und 17 heißen „WunderKompass …“. Andika und SIL stehen nur in 0, 7, 8, 9 und 13, also bei Urheber, Marke und Lizenz.
  - `bricolage-grotesque-OFL.txt` ist byte-gleich mit der `LICENSE` aus dem Paket. Beide Lizenzdateien haben LF, `git diff --check` ist sauber. Die Links im Eltern-Dialog gibt es, der Unit-Test für Lizenz-Links ist da.
- **Meine Bauplan-Punkte:** M1–M3, S1–S6 und H1–H5 sind umgesetzt. Offen ist nur der BACKLOG-Eintrag aus H4 (siehe oben).
- **Budget:** `fontBytes` 197 540 und `fontBytesStart` 115 852 laut Build. Die Prüfungen „genau sechs“ und „genau drei“ sind getestet.
- **Unit-Tests:** voller Satz 593/593 grün (Arbeitsordner mit deiner nicht committeten CSS-Änderung). Typen und Lint sind laut Protokoll grün.
- `umbruch` steht in `suites.mjs` (CI-Satz, nicht nur Chromium) und im Suiten-Wächter. Der Umbau von `kontrast` auf den gemeinsamen Rundgang ändert nichts am Verhalten.

## Nicht geprüft
- Keine Browser-Suite selbst gestartet. Gemessen habe ich nur im Scratchpad: Silbentrennung, Breiten der Ersatzschriften, Kartenhöhe (auf deinem Server `:4176`, nichts beendet).
- Firefox und WebKit für `kern-huelle` und `umbruch` auf dem jetzigen Kopf, `core`, `offline-cold-full`.
- Echte Geräte (Android ohne Arial, iPhone mit optischer Größe, Windows ohne Hinting), Aussehen und Design.

## Ideen
1. **Tests unabhängig vom Tag machen:** Ein kleiner Helfer in `harness.mjs` stellt Tagesentdeckung und Startmotiv fest ein (z. B. `festerStart(context)`). Jede Suite, die die Startseite misst, nutzt ihn. B2 ist eine ganze Fehlerart, die bisher nur selten auffällt: Zufall und Datum auf der Startseite.
2. **Unit-Test für die Ersatzschriften:** Der Test liest `ERSATZ` aus `app/kern/ersatz-schriften.ts` und vergleicht ihn mit den Familien und Stärken der `@font-face … Ersatz` in `kern.css`. Das kostet Sekunden statt einer Firefox-Suite.

## Für meine Anleitung
1. Vor dem Bericht die letzte Zeile von `.qa-output/browser/zeiten-verlauf.jsonl` und das Protokoll der Prüfkette ansehen. Der Auftrag sagte „läuft gerade“, sie war aber fertig und rot. Dazu `git status`: Eine Änderung nach dem Build gehört nicht zum Beleg.
2. In die Prüfliste (Punkt 4, Tests): „Hängt ein Test an Datum, Zufall oder Tagesinhalt der Startseite? Die nächsten Tage mit der App-Logik durchrechnen.“ Außerdem bei Korrekturen fragen: Gilt die Korrektur breiter als der gemeldete Fall (Breite, große Schrift)? Dann die Nachbarprüfungen mitdenken (hier B1 und S1).

Relevante Dateien: `/home/user/wunderkompass/tests/browser/kern-huelle.mjs`, `/home/user/wunderkompass/app/kern/karte/karte.css`, `/home/user/wunderkompass/app/kern/kern.css`, `/home/user/wunderkompass/tests/browser/umbruch.mjs`, `/home/user/wunderkompass/tests/browser/rundgang.mjs`, `/home/user/wunderkompass/tests/browser/wissenskarte.mjs`, `/home/user/wunderkompass/app/discovery-selection.ts`, `/home/user/wunderkompass/BACKLOG.md`
