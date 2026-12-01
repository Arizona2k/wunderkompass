# Technik-Prüfung „Vorausdenken“ zu Fleisch-Paket 2 (01.12.2026)

Bericht des `technik-pruefer` (Auftrag „Vorausdenken“, Punkt 9), während des Einbaus von Fleisch-Paket 2. Leicht gekürzt von Claude, darunter die Entscheidung.

## Ergebnis

Optimierungen gibt es, vor allem beim Inhaltsablauf und bei der Prüfung je PR. Fleisch-Paket 2 brauchte 15 Helferaufträge mit opus/high und rund 254 kB Berichte für fünf Tiere; etwa ein Viertel davon hätte ein Skript oder Test erledigen können. Die Suite `core` (14 Minuten) prüft bei Textänderungen keine geänderte Karte. Zwei Fehler auf dem Branch sollten vor dem PR behoben werden.

## Befunde

### Vor dem PR von Paket 2

- **B1. Falsche „Vorher“-Zahl im CHANGELOG** (`CHANGELOG.md:8`): „21 statt 16“; auf `test-live` spielt Profi 17 Tiere (48 minus 31 auf „vorerst nicht“, gemessen mit `git show origin/test-live:app/world-game-tier-fallen.json`, Schnabeltier mitgezählt). Steht schon in der Fehlerliste („Vorher-Zahlen aus Unterlagen statt gemessen“).
- **B2. Sperrklinke fehlt** (`tests/tier-futter-profi.test.mjs:19`): Der Test verlangt `>= 16`, gespielt werden 21. Fünf Tiere könnten still auf „vorerst nicht“ zurückfallen. In der Entscheidungstabelle von [Vorausdenken Fleisch 1](2026-11-30-technik-vorausdenken-fleisch1.md) (D2) steht „Sperrklinke übernommen“, in E7 fehlt sie. Vorschlag: Grenze für `profiVorerstNicht.nahrung`, die nur schrumpfen darf; neue Einträge nur mit benanntem Grund in einer Ausnahmeliste.
- **B3. Entscheidungen des letzten Berichts fehlen im BACKLOG:** Vorschlag 1 (Suiten je Pfad), Vorschlag 3 (Wächter für Modellnamen in Betreffzeilen und PR-Text), K1, Ideen 1 und 2; die Zeile zum Modellnamen in der Fehlerliste fehlt auch.

### Klein

- **K1.** `STATUS.md:41` nennt den Nachführ-PR #132 als offen; er ist gemergt.
- **K2.** `/textrunde` Schritt 6 sagt „höchstens zwei Runden“; Paket 2 hatte drei Nachprüfungsrunden. Dateinamen zählen nach Entwurf, Berichte nach Runde.
- **K3.** Die Gruppen „rest“ der Vollprüfung lassen den CI-Satz noch einmal laufen („chromium rest“ 2296 s, ganzer Lauf 46653912166: 40,5 Minuten; ohne CI-Suiten etwa 8 bis 12 Minuten weniger). Nur Phasenende und Handstart.
- **K4. Pakete:** `pnpm audit --prod` ohne Befund. Playwright 1.65.1 ist aktuell. Kleinere Updates offen (React 19.3.1, Vite 8.3.8, Tailwind 4.3.5, motion, radix-ui, lucide-react 1.79), Alter vorher prüfen; TypeScript 7 und ESLint 10 noch nicht.

## Vorausdenken: fünf Verbesserungen

1. **„Fallen-Werkbank“ und Test-Tor vor jeder Prüfrunde.** Messskripte liegen dreifach kopiert in `docs/entwurf/` (gleiche md5), dazu sieben Einweg-Skripte zum Anwenden; Nachprüfung 4 war reine Messung (ein ganzer opus-Auftrag). Vorschlag: `scripts/tier-fallen/anwenden.mjs` und `messen.mjs` (Tabelle mit längster/kürzester Antwort, Form, R7, Echo, Fallenvorrat), dazu `pnpm run fallen:probe <entwurf.json>` (Kopie aus `HEAD`, Entwurf anwenden, `tests/tier-*.test.mjs` und Ratemuster-Tests). Neuer Schritt in `/textrunde`: Entwürfe und Ersatztexte erst durchs Tor, dritte Runde nur als Skriptlauf, `stufen-pruefer` bekommt die Messtabelle. Mit dem Umbau die offenen Tests F4 (Signalwort nur bei der richtigen Antwort, Grenze etwa 60 %, Ausnahmeliste) und F2 (Obergrenze je Fallentext). Nutzen: etwa eine Prüfrunde weniger je Paket. Kosten: 2 bis 3 Stunden. Abgeraten: Prüfer durch Tests ersetzen, Grenzen ohne Ausnahmeliste.
2. **Prüfwahl nach Diff.** `core` (830 s) öffnet nur feste Karten (`TOPICS` in `tests/browser/core.mjs:19`, `examples` in `article-atlas.mjs:19`), keine der geänderten Tierkarten; `offline-cold-full` (142 s) ist bei geänderten Werkstätten nötig; der lokale Firefox-Umbruchlauf wiederholt die Engine-Schnellprüfung; der Stresslauf (rund 6 Minuten je PR) wird seit dem 24.11. nirgends als Fundquelle genannt. CI-Luft: Pflicht-Check Median 9,8 (höchstens 10,8) von 30 Minuten, Engine-Schnellprüfung Median 7,9 (WebKit höchstens 14,0) von 35 Minuten. Vorschlag: Regeltabelle in `tests/browser/abdeckung.mjs` mit Unit-Test (`core` nur bei `app/kern/karte/**`, `kern.css` oder festen Beispielkarten; `offline-cold-full` bei Offline-Inhalten; Firefox-Umbruch lokal nur bei CSS, Schriften, Kartentext; Stresslauf nur bei `*.tsx` oder `tests/browser/`), `CLAUDE.md` Punkt 4 und `/textrunde` verweisen darauf. CI und Vollprüfung bleiben gleich. Nutzen: etwa 20 Minuten je Inhalts-PR. Kosten: 1,5 Stunden.
3. **Ehrliche Messwerte für Inhalts-PRs:** Felder *Prüfrunden* und *Helferaufträge nach Modell*, *Dauer* ab dem ersten Entwurf. Abgeraten: Token zählen.
4. **Helfer:** kein neuer Helfer. `spieltester`: in 17 Berichten nie Browser-Zurück oder Zurück-Geste; in jedem Spiel einmal `page.goBack()` und einmal Neuladen, mitten im Spiel und am Ende. Nachprüfungen: Prüfer bekommen nur den Diff der Texte plus Messtabelle. Abgeraten: Navigations-Helfer, Haiku-Helfer.
5. **Design:** Spiele ohne eigene Adresse (`app/hash-route.ts` kennt kein `games/…`, Zurück aus Spielende führt zur Startseite; etwa 2 bis 3 Stunden, mit Fall in `spiel-auswahl` oder `spiel-fokus` in allen drei Engines). Klebende Hervorhebung: 24 Hover-Regeln im Build ohne `@media (hover:hover)` (`discovery.css`, `globals.css`, `pass-atlas.css` u. a.; etwa 1 Stunde plus Unit-Test auf das gebaute CSS). Stufennamen: sechs Reihen im Code (`science-thinking.tsx:13`, `people-evidence.tsx:15`, `journey-inquiry.tsx:8`, `research-catalog.ts:24`, `classic-learning.ts:13`, `knowledge-challenge.ts:11`, die letzten drei mit gespeicherten Kennungen `easy/medium/hard`), also eine Frage von Pass und Zustand und Teil des Bauplans von Umbau-Schritt 3.

## Empfehlung des Prüfers

1. Paket 2 fertig machen (B1, B2), dann PR.
2. Kleiner PR „Zurück im Spiel und ruhige Kacheln“ (etwa 3 bis 4 Stunden).
3. Werkzeug-PR „Werkbank und Prüfwahl“ (Vorschläge 1 bis 3, B3), vor dem Lebensraum-Paket.
4. Umbau-Schritt 3 „Hülle“ mit Bauplan (ein Stufen-Baustein für alle sechs Reihen mit Plan für gespeicherte Kennungen, Rückweg-Baustein, KI-Kennzeichnung als leise Bildzeile, Rundgang-Skripte nach `scripts/rundgang/`); parallel die Textrunde des Lebensraum-Pakets mit der Werkbank.

## Ideen

1. Unit-Test: Jeder Bericht in `docs/entwurf/`, dessen Entscheidungen eine Zeile mit „BACKLOG“ haben, ist in `BACKLOG.md` verlinkt.
2. Fallen-Vorrat als Ausgabe von `fallen:probe`: freie geprüfte Fallen je Tier und Stufe, abzüglich „Nie als Falle“ und Paarliste.

## Für seine Anleitung

1. Punkt 9: prüfen, ob Zeilen aus der eigenen letzten Entscheidungstabelle wirklich im BACKLOG oder Code angekommen sind (`git log -S <bericht> -- BACKLOG.md`, Test, `grep`).
2. Punkt 2: Laufzeiten der Vollprüfung aus den Artefakten `zeiten-*` holen (`gh api …/runs/<id>/artifacts`, dann `…/zip`); Dauer je Job durch 60000 teilen.

## Entscheidung (Claude)

| Punkt | Entscheidung | Grund |
|---|---|---|
| B1 | in diesem PR: „21 statt 17“ | gemessen, deckt sich mit der Code-Prüfung |
| B2 | in diesem PR: Sperrklinke `profiVorerstNicht.nahrung` höchstens 27, Ausnahmen nur mit Grund | Schutz gegen stilles Zurückfallen, zwei Zeilen |
| B3 | in diesem PR ins BACKLOG (Ideen-Sammlung) und die Fehlerlisten-Zeile zum Modellnamen | Übergabe darf nichts verlieren |
| K1 | in diesem PR | Unterlage falsch |
| K2 | mit Vorschlag 1 im Werkzeug-PR | gehört zum Umbau der Textrunde |
| K3, K4 | BACKLOG | nicht eilig |
| Vorschlag 1, 2, 3, Ideen 1 und 2 | Werkzeug-PR „Werkbank und Prüfwahl“ nach dem Spiel-PR | Reihenfolge des Nutzers: erst, was Kinder merken |
| Vorschlag 4 (`spieltester`) | gleich in die Anleitung | zwei Sätze, deckt Fund 3 |
| Vorschlag 5 | nächster PR „Zurück im Spiel und ruhige Kacheln“; Stufennamen in den Bauplan von Umbau-Schritt 3 | wie empfohlen |
| Für seine Anleitung 1 und 2 | übernommen | Lehre aus B2 und B3 |
