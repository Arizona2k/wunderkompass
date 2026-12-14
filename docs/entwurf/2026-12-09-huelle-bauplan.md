# Bauplan Umbau-Schritt 3 „Hülle“

Stand: 09.12.2026. Freigegeben vom Nutzer am 09.12.2026, 09:31 Uhr: alle sechs Fragen wie empfohlen („du hast meine freigaben und mein ok“). Grundlagen: [Design-Umbau](2026-11-25-design-umbau.md), Abschnitt „Schritt 3: Hülle“; [Vorausdenken zu PR #148](2026-12-09-technik-vorausdenken-pr148.md), Punkt 10; BACKLOG Phase 1, Punkt 29 (Einträge „Schritt 3 (Hülle)“), Punkte 13 und 14; Bestandsaufnahme vom 09.12.2026 (Explore-Helfer, Stand `c943ddc7`). Geprüft vom `technik-pruefer` ([Bericht](2026-12-09-huelle-bauplan-technik.md)); seine Befunde M1 bis M5, S1 bis S7 und K1 bis K6 sind eingearbeitet. Die statische CSS-Prüfung steht seit PR #150 ([Bericht](2026-12-09-css-pruefung.md)).

## Was Kinder merken

- **Oben:** die Kompass-Marke (Rose mit oranger Nadel, wie in Stilprobe C) statt des Symbols auf orangem Quadrat. Suche und Pass sind runde 48-px-Knöpfe; das Wort „Entdeckerpass“ steht erst ab 900 px daneben.
- **Unten am Handy:** sechs gleich große Felder, der aktive Bereich mit ruhiger Petrol-Fläche. Bei 320 px mit großer Schrift stehen „Welten“ und „Spielen“ nicht mehr aneinander.
- **Fuß:** ruhig auf Papier. Die beiden Offline-Hinweise sind nicht mehr hellblau oder beige, sondern in den Farben der Seite.
- **Überall gleich:** Tab-Symbol, Symbol auf dem Startbildschirm und Vorschaubild beim Teilen zeigen dieselbe Marke.
- **3b:** Eine Stufenwahl sieht überall gleich aus und heißt überall gleich. Ein Zurück-Knopf sieht überall gleich aus und führt verlässlich dorthin, wo sein Name sagt.

## Aufteilung

Vier kleine PRs statt zwei großer, damit späte Funde einem Teil zuzuordnen sind:

- **W: Werkzeug** (vor 3a, eigener Werkzeug-PR): Vergleich „Sieger alt gegen neu“ und Stilvergleich der Seiten. `scripts/` zählt im Beleg nicht als übertragbar; jede Werkzeug-Änderung mitten in 3a kostete eine neue Prüfkette (Technik-Prüfung S6).
- **3a: Kopf, Leiste, Fuß** (CSS und Marke, sichtbar, kein Pass).
- **3b1: Stufen-Baustein** (ändert, was im Pass steht, darum mit Beleg nach „Ein Lernspeicher“).
- **3b2: Rückweg-Baustein** (ändert Wege, nicht den Pass; Technik-Prüfung S7).

## W: Werkzeug vor 3a

1. **„Sieger alt gegen neu“** (`node scripts/css-reihenfolge.mjs --sieger <ref>`; Technik-Prüfung M1). Je Ladeweg eine Gesamtliste aller Regeln mit Rang (Datei-Reihenfolge, Stelle des `@import`, Zeile), Paare auch innerhalb einer Datei und über die Dateien, die `app/globals.css` per `@import` einbindet (heute sieht das Werkzeug sie als eine Datei, genau dorthin wandert 3a). Regeln alt und neu werden über Selektor, Rahmen und Eigenschaft zugeordnet, nicht über Datei und Zeile. Gemeldet werden nur Wechsel des Siegers und neue Gleichstände, bei denen eine neue oder verschobene Regel still verliert. Feste Fälle im Unit-Test (Wanderung `globals.css` ↔ `kern.css`, Verschiebung in einer Datei, geänderte Spezifität) und Gegenproben.
2. **Nachgeladene Teile wie Vite** (Code-Prüfung PR #150, S2 und Idee 1): Das Plugin `build/start-paket.ts` schreibt auch die CSS-Reihenfolge der nachgeladenen Teile, das Modell gleicht sich damit ab. Die Liste `--nachgeladen` (heute 6 Paare) wird eine Fixture, die nur schrumpft. Dazu die Selbstprüfung des Schluss-Teils ([Code-Nachprüfung PR #150](2026-12-09-css-pruefung-code-nachpruefung.md), Idee 2): Jede Regel, deren letzter Teil ein Element oder eine Klasse enthält, bekommt einen Schlüssel. Ebenso die Selbstprüfung „Klassen am selben Element“ ([Schlussprüfung PR #150](2026-12-09-css-pruefung-schlusspruefung.md), Idee 1): Jede Klassenkombination aus einem `className`, deren Klassen Regeln in zwei Dateien haben, vergleicht die Paarsuche auch.
3. **Stilvergleich der Seiten** (Technik-Prüfung M2): `scripts/stilvergleich.mjs` liest für die 17 Ansichten aus `tests/browser/rundgang.mjs` bei 390 und 1440 px die berechneten Stile jedes Elements in `main` (ohne Kopf, Leiste und Fuß), mit festem Pass und `festeTagesentdeckung`, und vergleicht alt gegen neu. Der alte Stand wird einmal vor der ersten CSS-Änderung gebaut (`git worktree` im Scratchpad). Ziel in 3a: 0 Unterschiede außerhalb der Hülle; jeder Unterschied ist ein Befund.
4. **Rundgang-Skripte** aus `docs/entwurf/2026-12-01-design-rundgang-skripte/` nach `scripts/rundgang/` (BACKLOG Punkt 29), `.claude/agents/design-pruefer.md` nachführen.
5. **Prüfen:** `pnpm run check`, Gegenproben, `code-pruefer`, `schluss-pruefer`.

## 3a: Kopf, Leiste, Fuß

1. **Marke.** Kompass-Rose als kleines Inline-SVG in `app/kern/kopfzeile.tsx` (Farben aus `--kern-*`, Name für Bildschirmleser bleibt „WunderKompass – Startseite“), Schrift Bricolage mit `--kern-kopf-gewicht` (740), ohne die enge Laufweite der Stilprobe (Fehlerliste „Alte Laufweiten“). Dieselbe Zeichnung in `public/favicon.svg`; daraus gerendert (Skript in `scripts/`, Playwright, kostenlos): `learning-icon-192.png`, `-512.png`, eine eigene maskierbare Datei mit Schutzrand, `apple-touch-icon` (180 px, fehlt heute in `index.html`) und `public/og.png`. `public/learning.webmanifest` mit `theme_color` und `background_color` aus den Kern-Farben, `<meta name="theme-color">` in `index.html`. Unit-Test: Farben in Favicon und Manifest gleich den Kern-Werten, Größen im Manifest gleich den PNG-Maßen. Das Vorschaubild bleibt unter relativer Adresse, solange die Seite keine feste Adresse hat (BACKLOG).
2. **Kopf.** Nur Suche und Pass werden rund (`.kern-knoepfe .kern-knopf`, 48 × 48 px); `.kern-knopf` an anderen Stellen (Stufenwahl, Stufenvorschlag, „Ordne richtig“) bleibt, wie er ist (Technik-Prüfung S2). Wort „Entdeckerpass“ ab 900 px statt 768 px.
3. **Leiste.** Die Wörter bleiben in der Textschrift Andika: Bricolage unter 16 px ist für Leseanfänger schwerer (I und l, zweistöckiges a; [Schriften-Prüfung](2026-12-01-schriften-design-pruefung.md), Punkte 7 und 8). Ziel: bei 320 px mit großer Schrift mindestens 4 px zwischen zwei Wörtern (heute rund 2 px), über Innenabstand und Größe nach Messung: 14 px unter 360 px, 15 px ab 360 px, 16 px ab 390 px und große Schrift je eine Stufe mehr nur dort, wo die Messung reicht (Technik-Prüfung S1). Neue Prüfung in `kern-huelle`: „Spielen“ und „Welten“ jeweils aktiv, in allen drei Engines, nach dem Laden der Schriften. Hover-Farbe aus einem Token statt `#EEF4F3`. Bei erzwungenen Farben unterscheiden sich aktiver Eintrag und Fokus deutlich, mit einem Fall in `kern-huelle` (`forcedColors: 'active'`). Der Globus leuchtet weiter unter „Start“ (Frage 4).
4. **Fuß, Offline-Hinweise, Sprunglink.** Alte Farben aus `app/globals.css` (Zeilen 17, 44, 62, 154, 156) in Kern-Farben; beide Offline-Hinweise (`.offline-learning`, `.offline-note`) als ruhige Zeile auf Papier. Der Sprunglink zieht damit aus Schritt 7 hierher (BACKLOG nachführen).
5. **Wörter.** „Lernwelt durchsuchen“ wird „Suchen“ (Frage 2; BACKLOG Punkt 13): `kopfzeile.tsx`, Dialogtitel in `earth-explorer.tsx`, `global-search.tsx` und 25 Stellen in 9 Testdateien in einem Durchgang. „Entdeckerpass öffnen“ bleibt (99 Stellen in 61 Testdateien). Ändert sich ein Wort im Offline-Kasten, wandert die Regex `FUSS` in `tests/browser-tasten.test.mjs` mit.
6. **Tests in einem Durchgang** (Vorausdenken 10.3, Technik-Prüfung S3): `kern-huelle` misst zusätzlich bei 900 px (Wort am Pass) und 1200 px mit großer Schrift (engste einreihige Breite). Klassen, an denen Tests hängen: `.kern-marke` (`spiel-auswahl`), `.kern-kopf, .kern-leiste` (`spiel-fokus`), `footer.kern-fuss` (`kern-huelle`), `.offline-learning` (`offline-cold`, `offline-resilience`), `.skip-link` (`article-atlas`, über `core` und `offline-cold`). Der Rundgang (`tests/browser/rundgang.mjs`) öffnet den Pass über `[aria-label="Entdeckerpass öffnen"]`; der Name des Knopfs bleibt (Schlussprüfung W, B3). `ladenOhneSprung` mit `FUSS_AUSNAHMEN` (bleibt bei 3), `bereichOeffnen` und `passSchliessen` nur, wenn sich Name oder Ort ändern.
7. **Budgets** (Stand `c943ddc7`): `fontBytesStart` 115 852 von 125 000 und `fontBytes` 197 540 von 210 000 bleiben gleich (kein neuer Schnitt: Bricolage ist variabel, `wght` 200 bis 800); `entryJsGzipBytes` 254 917 von 293 000, erwartet +1 kB (SVG der Marke); `entryCssGzipBytes` 46 691 von 60 000, erwartet ±0,5 kB.
8. **„Was ist neu?“:** kurzer Eintrag zur neuen Marke.
9. **Prüfen:** `pnpm run check`; Vollprüfung von Hand (enthält `home`, `home-visits`, `components`); Firefox `umbruch`; „Sieger alt gegen neu“ und Stilvergleich an den `design-pruefer` (320 bis 1440 px, große Schrift, erzwungene Farben); `spieltester` am Handy und am Rechner; Vorschau.

## 3b1: Stufen-Baustein

1. **Ein Baustein.** `StufenWahl` (`app/kern/stufen-wahl.tsx`) wird der einzige Weg, eine Stufe zu wählen: Karte, Spiele, Labore, Reisen, Denkbausteine (`science-thinking`, `people-evidence`, `animal-inquiry`, `bronze-evidence`, `history-evidence`). Namen nach Frage 3; die Übersichten sagen „drei Stufen“. Der Haken heißt „gewählt“ nur noch für Bildschirmleser; „Ändern“ und die Nachbarn bekommen eine Knopfart. `lockLevel` (`app/world-models.tsx`) ist ein Rätselschritt, keine Stufe, und bleibt draußen.
2. **Eine Tabelle für alte Werte** (Technik-Prüfung M4). Heute gibt es drei verschiedene Übersetzungen, alle mit Grund: Klassik macht Mittel und Schwer zu Profi (Stufen-Prüfung vom 24.11.2026), Kreuz und quer nimmt `stufeDerFrage`, das Quiz macht `tricky` zu Profi, und `stufeAusAltwert` macht `hard` zu Experte. Neu steht in `app/kern/stufe.ts` eine Tabelle Familie → Altwert → Stufe; die Werte für Labor, Reisen und Denkbausteine legt der `stufen-pruefer` vor dem Bau fest, Klassik bleibt bei Schwer = Profi. Gespeicherte Formen, die gelesen und nie gelöscht werden: `easy/medium/hard` (Kreuz und quer, Klassik, Labor mit `answer` auf Leicht und `researchAnswer-medium|hard`, auf Schwer umsortiert), `chapter:N:answer:L` und `taskRevision:L` (Reisen), Zahlen 0 bis 2 (vier Denkbausteine), `settings.difficulty` und `quizSession.difficulty` (Quiz), dazu die gemeinsame Stufe `kern:stufe`. Achtung: Die Prüfer in `app/classic-learning.ts` und `app/knowledge-challenge.ts` verwerfen eine Runde mit `stufe` und zugleich `level` oder `difficulty`; dort wird nicht doppelt geschrieben.
3. **Bestandsliste als Unit-Test** (Technik-Prüfung, Idee 1): Ein Test findet in `app/` alle Speicherschlüssel von `useSavedModel` und `useSavedGame`, die eine Stufe halten, und vergleicht sie mit einer Fixture samt Familie in der Tabelle. Ein neues Stufenfeld ohne Übersetzung wird rot.
4. **Pass-Beleg** („Ein Lernspeicher“): ausgedachte Altpässe mit jeder alten Form, auch ein v2-Altpass, dazu die Fixtures `gespeicherte-antworten*.json` und `journey-task-identities.json`; Import und Export, Neuladen mitten in einer Runde, Fehlerfall (unbekannter Wert fällt auf Entdecker zurück, nichts geht verloren). Pass lesen in Browser-Fällen nach den Regeln 6 und 7 im Kopf von `tests/browser/harness.mjs`.
5. **Testhilfe** (Technik-Prüfung M5): `stufeWaehlen` in `tests/browser/harness.mjs` und eine Sperrklinke gegen direkte Klicks auf Stufenknöpfe mit `nth()` (heute in `journeys`, `journey-zoom`, `research`, `science-originals`, `history-learning`, `people-learning`, `umbruch-reisen`).
6. **Prüfen:** `pnpm run check`, Vollprüfung von Hand, `full core offline-cold-full` (Karte), `stufen-pruefer` (gleiche Schwierigkeit nach dem Umbau), `code-pruefer` mit Auftrag Pass, `spieltester` (Stufe wechseln, neu laden, zurück).

## 3b2: Rückweg-Baustein

1. **Ein Baustein.** Heute fünf Formen (Link mit „←“, Knopf mit Pfeil, mit Buch-Symbol, ohne Symbol, randloser Quiz-Knopf) und zwei Ziele (einen Schritt zurück oder feste Übersicht). Neu ein Baustein mit Regel (Frage 6): Der Pfeil steht nur, wo der Knopf dorthin führt, wo das Kind herkam; ein Knopf zu einer festen Übersicht trägt das Symbol des Bereichs und das Ziel im Namen („Alle Spiele“ mit Spiel-Symbol, wie BACKLOG Schritt 6 vorschlägt). `rueckweg.css` in Kern-Farben; es lädt heute nur mit den Welten, darum `css-reihenfolge` mit `--nachgeladen` und „Sieger alt gegen neu“.
2. **Fokus nach „Noch einmal versuchen“** (BACKLOG Punkt 29): ein gemeinsamer Hook für die fünf Knöpfe, je ein Fall. Geht auch als kleiner PR vorher.
3. **Alle Wege prüfen:** Leiste, Zurück-Geste, Neuladen, alte Links (`#globe`, `#layers`, `#day`, `#news` → Start, `#journeys/...`), Stufenwechsel. „Alle Spiele“ steht an 28 Stellen in 10 Testdateien.
4. **Prüfen:** `pnpm run check`, Vollprüfung von Hand, `design-pruefer`, `spieltester`.

## Nicht in diesem Schritt

- **Globus unter „Welten“** (Frage 4): mit Schritt 4, zusammen mit einer Kachel „Unsere Erde“ auf der Weltenseite; dann ändern sich `ZUM_START` in `app/kern/bereiche.ts`, die zweite Zuordnung `area` in `app/earth-explorer.tsx` und die Tests `tests/kern-bereiche.test.mjs` und `discovery-central` (Suite `home`, nur in der Vollprüfung).
- **Tab-Reihenfolge im Kopf** (BACKLOG Punkt 14): 3a stellt das HTML des Kopfs nicht um; bleibt bei Teilschritt 5. **`viewport-fit=cover`:** erst nach einem Blick am iPhone (unten, Bitte an dich).
- **KI-Kennzeichnung als leise Bildzeile** und eine Kartenart für alle Spiele: in Schritt 4.
- „Wissensspur“ gegen „Wissensroute“ (Punkt 13): mit der Startseite in Teilschritt 5.
- Vorlesen-Meldung neben dem Knopf, „Größere Schrift“ weiter oben im Pass (Punkt 29): eigene kleine Schritte nach 3b.

## Reihenfolge und Dauer

W rund 4 bis 5 Stunden (Sieger 2 bis 3, Stilvergleich 1 bis 2). 3a rund 5 Stunden. 3b1 rund 6 bis 8 Stunden (allein `journeys` dauert rund 44 Minuten je Lauf). 3b2 rund 3 Stunden. Schätzungen, keine Messung.

## Zu entscheiden

Entschieden am 09.12.2026: alle sechs wie empfohlen, bei Frage 5 also (b).

1. **Aufteilung** in W, 3a, 3b1 und 3b2 wie oben? Empfehlung: ja.
2. **„Lernwelt durchsuchen“ wird „Suchen“** schon in 3a (statt mit der Startseite in Teilschritt 5)? Empfehlung: ja, der Kopf wird ohnehin angefasst.
3. **Stufennamen:** Alle Stufen heißen Entdecker, Profi, Experte, auch in Laboren und Reisen; die Reise-Wörter (Entdecken, Erklären, Übertragen) bleiben als kurze Beschreibung darunter? Empfehlung: ja.
4. **Globus unter „Welten“** erst mit Schritt 4 und der Kachel „Unsere Erde“; in 3a leuchtet weiter „Start“? Empfehlung: ja. Heute kommen Kinder über Start, Weltreise-Suche, Reisen, Suche und Quiz zum Globus, nicht über die Welten.
5. **Gemeinsame Stufe:** Labore, Reisen und Denkbausteine speichern ihre Stufe heute je Ort. (a) Alles folgt der gemeinsamen Stufe: einfach, aber eine Wahl im Labor ändert auch Karten und Spiele. (b) Ein neuer Ort startet mit der gemeinsamen Stufe, eine Wahl dort gilt nur dort (wie heute gespeichert). Empfehlung: (b), denn nichts im Pass ändert seine Bedeutung, und kein Kind wundert sich, dass die Karten plötzlich schwerer sind.
6. **Rückweg-Symbol:** Pfeil nur für „zurück, wo ich herkam“, Bereichssymbol für feste Übersichten wie „Alle Spiele“? Empfehlung: ja (Befund der `kinder-redaktion` vom 02.12.2026).

**Bitte an dich (freiwillig):** Wenn du magst, öffne die Seite am iPhone als Startbildschirm-App und sieh nach, ob die Wörter der Leiste frei vom Home-Balken stehen. Davon hängt ab, ob `viewport-fit=cover` nötig ist.
