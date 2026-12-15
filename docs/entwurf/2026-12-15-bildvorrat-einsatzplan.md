# Bildvorrat: Welches Bild kommt an welchen Platz?

Stand: 15.12.2026, zweite Fassung nach der [Prüfung durch den `design-pruefer`](2026-12-15-bildvorrat-einsatzplan-pruefung.md) (Befunde F1 bis F6, M1 bis M4, U1 bis U5, V1 und V5; Entscheidung dort). Führt die [Bestandsaufnahme der Bildplätze](2026-12-15-bildplaetze-bestandsaufnahme.md) und den [Bildvorrat](2026-12-15-bildvorrat-ideen.md) (Nr. = Nummer dort) zusammen. Grundlage für den Einbau in 3b1, 3b2 und den Design-PRs danach und für die Warteschlange der [Higgsfield-Testphase](2026-12-15-higgsfield-design-bilder.md).

Was eine Richtung für die ganze Seite festlegt (Startbild, Welt-Kacheln, Stempel statt Pokal), geht vor dem Einbau als Entwurf mit Screenshots an den Nutzer. Dieser Plan legt nur fest, welches Motiv für welchen Platz bestellt wird.

## Feste Regeln für alle Plätze

1. **Kein Text auf Bildern.** Die Suite `kontrast` kann Text über einem Bild nicht messen.
2. **Kein KI-Bild an Stelle eines Fotos oder Schaubilds.** Wissenskarten, Reisebilder, Laborschaubilder, Länderformen und die Zeichnungen der Reisekapitel bleiben.
3. **Am Handy nichts in den ersten Bildschirm schieben**, was dort heute ein Kind weiterführt (Kartenfoto, Suche, Titel).
4. **Rahmen statt Format je Bild:** drei Rahmenarten im CSS (Band, Kachel, Marke), jede mit `cover` und `focus` aus den Bilddaten (Baustein `Schmuckbild`, unten).
5. **Hinweis „KI-Illustration“** am Bild ab etwa 120 px Breite; kleinere Marken bekommen einen Sammelhinweis je Abschnitt. Der Wortlaut steht in einem Test.

## Plätze und Motive

Rahmen gemessen in Chromium bei 320, 390, 768 und 1440 px (Prüfbericht, „Gemessene Rahmen“).

| Platz (Datei) | Heute | Motiv (Nr.) | Rahmen | Bemerkung |
|---|---|---|---|---|
| Startseite, großes Bild (`discovery-central.tsx`) | wechselndes Kartenfoto; bis 800 px alles untereinander | Startbild (Runde 2) | Band, nur ab 801 px | Am Handy kein Startbild: Es schöbe das Kartenfoto aus dem ersten Bildschirm (bei 320 px heute y = 341 bis 551). Ob es ab 801 px überhaupt kommt, zeigt der Screenshot im Design-PR |
| Startseite, Frage „Was möchtest du heute verstehen?“ | Text | Schildkröte A1, klein (56 bis 72 px) | Marke | Nur wenn der Screenshot zeigt, dass nichts verrutscht |
| „Schon gewusst?“ (`discovery-daily.tsx`) | Text | 2 (Staunen) | Marke | Neuer Platz aus der Prüfung (M2) |
| Welt-Kacheln, Start und Weltenseite (`world-gateways.tsx`) | 4 Fotos, 2 Zeichnungen (Fahrrad, Jupiter) | 29 bis 34 | Kachel, 0,88:1 bis 1,94:1 | **Alle sechs oder keine.** Fahrrad und Jupiter sind Schaubilder zur Weltfrage (Jupiter maßstabsgetreu); sie bleiben, bis ein Bild die Frage besser zeigt. W29 bis W34 entstehen als Vergleich, entschieden wird mit dem Nutzer. Beim Tausch auch `WORLD_QUESTIONS` und den Nachweis ändern. Die Kachelhöhen sind heute uneinheitlich (180, 208, 220 px; BACKLOG) |
| Köpfe der Weltseiten (`world-view.tsx:42`) | Kompass 17 px, auch am Handy | 29 bis 34 | Band, höchstens 200 bis 240 px hoch | Nur zusammen mit den Welt-Kacheln |
| Kacheln und Köpfe der Wissensrouten (`world-view.tsx:40`, je 8) | Symbol | keins | | Zuerst die Welten; Routen erst, wenn es dort einen echten Bedarf gibt |
| Kopf der Welten-Übersicht `#world` | Titel | keins | | Die Kacheln darunter tragen die Bilder |
| Bereichsbilder der Startseite „Spielen, untersuchen, weiterreisen“ (`discovery-activities.tsx`) | Globus-Bildschirmfoto, Laborbild, Jaguarfoto | 19, 20, 21 | Kachel, 1,33:1 bis 3,28:1 | Nr. 21 ersetzt das Jaguarfoto auf der Bereichskachel „Lernreisen“: Die Kachel zeigt den Bereich, nicht eine Reise. Das Foto bleibt das Bild der Reise „nature“. Zwischen 561 und 800 px die Bildhöhe begrenzen |
| Seitenköpfe `page-heading` (Spielplatz, Labor, Wissensbuch, Quiz; `earth-explorer.tsx:337`) | Kompass 15 px, **bis 700 px ausgeblendet** | 19 (Spielplatz), 20 (Labor), 22 (Wissensbuch); Quiz: keins | Band ab 701 px | Am Handy nur der Titel. Dieselben Motive wie die Bereichsbilder, damit Kinder den Bereich wiedererkennen |
| Kopf der Lernreisen (`learning-journeys.tsx:55`) | eigener Kopf ohne Symbol | 21 | Band ab 701 px | wie oben |
| Spiel-Kacheln (`playground.tsx`) | 28 von 31 ohne Bild, 3 Vorschauen | 37 bis 41, je Spielthema | Marke am Rand, 1:1 oder 4:3, etwa 72 px | Kein Kopf in 16:9: Bei 31 Kacheln würde die Seite bei 320 px rund 5 900 px länger. Spielthemen (`playground-catalog.ts`): Länder & Weltkarte 11, Erde & Wetter 7, Tiere 7, Geschichte 4, Wissen verbinden 2 |
| „Heute ausprobieren“ (`discovery-activity-preview.tsx:5`) | Bildschirmfoto mit Kästen, die wie Knöpfe aussehen | 37 bis 41 | Kachel | Das Bildschirmfoto verwirrt (Kästen sehen tippbar aus) |
| Kopf im Spiel (`game-shell.tsx:16`) | Titel | keins | | Im Spiel zählt die Aufgabe |
| Spielenden und Pokale: `kern/spiel-geschafft.tsx:35` (Pokal 42 px), `world-games.tsx:64` (Haken 44 px), `knowledge-challenge-game.tsx:39` (Haken 44 px), `classic-reason-game.tsx:39` (Pokal 38 px), Quiz-Ergebnis `earth-explorer.tsx:354` (Pokal 48 px), Reiseende `learning-journeys.tsx:64` (Pokal 86 px) | Pokale und Haken gemischt | Stempel je Spielthema, Labor und Reise (7 Motive) | Marke, 1:1 | **Überall derselbe Stempel, Pokale fallen überall weg** (Design „Kompass“: „der Stempel kommt am Spielende“; VISION:37). Vorher die Tabelle „Spiel → Stempel“ |
| Pass, Zeile „Entdeckerpunkte“ (`earth-explorer.tsx:400`) | Pokal | Stempel | Marke | Mit den Spielenden; „x/31 Spiele geschafft“ zeigt dann die Stempel (BACKLOG, Stempel im Pass) |
| Erd- und Welt-Abzeichen im Pass (`learning-overview.ts`, 12; `world-progress.tsx`, 7) | Lucide-Symbole | aus den 7 Stempeln, Tabelle „Abzeichen → Motiv“ | Marke, 29 px | Das Abzeichen „Quizstern“ widerspricht VISION:37 (Frage im BACKLOG) |
| Kopf des Entdeckerpasses (`pass-shell.tsx:14`) | Award 17 px | keins | | Der Kopf steht fest; quer bei 740 × 360 px bleiben nur 154 px zum Rollen |
| Pass, Abschnitt „Überblick“ | Zahlen | Entdecker-Rucksack (neu) | Marke | Statt im festen Kopf |
| Neuer, leerer Pass | **kein eigener Zustand** (nur 0/16, 0/31) | 17 | Marke | Erst eine Bedingung „noch nichts entdeckt“ bauen |
| Lernlandkarte im Pass (`learning-progress.tsx:11`) | Karte | keins | | Erklärt den Fortschritt |
| Laborstempel (`research-guide.tsx:34`) | Symbol | Laborstempel aus den 7 | Marke | mit den Spielenden |
| Labor-Kacheln (`research-labs.tsx`, Vorschau `research-preview.tsx`) | Bildschirmfotos der Modelle | 46 bis 50 und 6 neue (Tiefe, Erdbeben, Platten, Mond, Uhren, Sonnensystem) | Kachel, 1,7:1 bis 2,4:1 | Alle 11 oder keins. Die Sonderhöhe 120 px für Wetter und Wasser (`discovery.css:261`) fällt beim Wechsel weg. Die Schaubilder im Labor selbst bleiben |
| Versuche zu Hause (`research-labs.tsx:101`, `:104`) | Kolben-Symbol, Klappkarten | 23 bis 28 | Kachel | **Nur der Aufbau vor dem Versuch**, nie das Ergebnis: Die Versuche fragen zuerst nach einer Vermutung. Aufträge 24, 27 und 28 neu schreiben |
| Reise-Kacheln (`journey-media.ts`) | 10 Fotos, 6 Schaubilder und Karten | keins | | Nr. 58 gestrichen: Die sechs Bilder mit `kind: 'diagram'` erklären etwas. Die 1,4 MB der Karten-SVGs sind eine eigene Aufgabe (BACKLOG, SVG verkleinern) |
| Reisekapitel 1 bis 5 | Zeichnungen | keins | | erklären etwas |
| „Was ist neu?“ (`kern/neuigkeiten-ansicht.tsx`) | Kreis mit Symbol, 85 Einträge | 8 im Kopf | Marke, 40 px | Die Einträge behalten ihre Symbole |
| Hilfe „So geht’s“ (`earth-explorer.tsx:402`) | Kompass über dem Titel | 9 | Marke, bis 48 px | vorher quer messen |
| Stufenwahl (`kern/stufen-wahl.tsx:52`) | Text | 11 (Experte) | Marke | Neuer Platz aus der Prüfung (M2) |
| Keine Treffer (`knowledge-book.tsx:77`, `playground.tsx:19`, `learning-journeys.tsx:55`) | Text, im Wissensbuch Lupe 32 px | 5 (Lupe) | Marke | |
| Leere Notizen (`knowledge-book.tsx:84`) | Text | 16 | Marke | |
| Offline-Hinweis (`earth-explorer.tsx:338`) | WifiOff 20 px | 13 | Marke, bis 48 px | Oder nur im Offline-Kasten im Fuß |
| Fehlerseite (`learning-boundary.tsx`, 21 Grenzen) | Text | 15 | Marke | Nur in der äußersten Grenze (`migration/main.tsx`) und in Grenzen, die eine ganze Seite füllen |
| Fehler beim Laden der Weltkugel (`earth-explorer.tsx:370`) | Text | 15 | Marke | wie Fehlerseite |
| Unbekannter Link (`earth-explorer.tsx:105`) | **keine eigene Seite** | 14 | Marke | Erst eine Seite „Hier geht es nicht weiter“ bauen; alte Links bleiben wie heute |
| Ladezustände (`learning-components.tsx:29`) | Text | keins | | Laden muss leicht sein |
| Memory-Rücken (`kern/memory-spiel.tsx:60`) | Kompass 30 px | keins | | SVG ist schärfer und kleiner |
| Seitenfuß, Marke, Leiste | Symbole | keins | | bleiben bewusst ruhig |
| Wissenskarten ohne Foto (102) | zuerst Zeichnung, sonst Motivkachel | keins | | Regel „Bilder“. Drei KI-Gerätebilder stehen heute im Kartenkopf (3D-Drucker, Nähmaschine, Seismograf); die `bild-recherche` sucht dafür freie Fotos |

## Was vor dem ersten Einbau da sein muss

1. **Eigene Datei für KI-Bilder** mit `variants`, `focus`, `fit`, Modell, Datum und Auftragstext. Originale in `content/ki-illustrationen/`, nicht in `public/`. Nicht in `device-illustrations.json` eintragen: Die Datei liest `topic-illustration.tsx`, und das führt in den Kartenkopf.
2. **Test, dass Vorrat-Bilder nie auf Wissenskarten landen:** Kein Bild aus `content/ki-illustrationen/` steht in `world-photos.json`, `device-illustrations.json`, `animal-illustrations.json` oder `people-illustrations.json`, und `topic-illustration.tsx` liest die neue Datei nie. (Ein Test „jede `ai-illustration` nie im Kartenkopf“ wäre wegen der drei Gerätebilder am ersten Tag rot.)
3. **Bildbreiten:** 320, 640 und 960 px für Kacheln; 1280 und 1920 px nur für Bänder (ein Seitenkopf ist bei 1440 px 1 260 px breit); 96 und 192 px für Marken.
4. **Freisteller:** Marken brauchen einen durchsichtigen Hintergrund oder sind bewusst ein Medaillon; Papier `#EDF1EA` zeigt sonst einen Kasten auf `#f1f3ef` und im Pass auf `#eaf0ec`. Am Probebild M10 klären.
5. **Platz vorhalten:** jedes Bild mit `width` und `height` oder in einem Rahmen mit festem Seitenverhältnis (`ladenOhneSprung`).
6. **Offline-Budget:** `build/learning-assets.mjs` nimmt jede Datei ins Offline-Paket, ohne Grenze. Vor dem ersten Einbau ein Budget messen und festlegen (BACKLOG, Offline-Paket).

## Baustein `Schmuckbild` (für den ersten Einbau-PR)

- Drei Rahmenarten im CSS: **Band** (volle Breite, Höchsthöhe 200 bis 240 px, ab 701 px), **Kachel** (Seitenverhältnis des Platzes, `cover`), **Marke** (1:1, 29 bis 72 px).
- `focus` kommt aus den Bilddaten, nie aus dem CSS des Platzes.
- Browser-Test je Rahmenart in 320 bis 1440 px: Kein Schmuckbild erscheint als `contain` mit Rand, und kein Band erscheint unter 701 px.

## Reihenfolge der Warteschlange (Higgsfield bis 17.12.2026, 23:54 Uhr deutscher Zeit)

Alle Aufträge mit dem Stilsatz aus dem [Higgsfield-Entwurf](2026-12-15-higgsfield-design-bilder.md), Kachel- und Bandmotive mit der **Bandregel**: Hauptmotiv im mittleren Drittel der Höhe und in der mittleren Hälfte der Breite, ruhige Ränder, damit es von 5:1 bis 0,88:1 geht.

1. Laufend: W29 (Tierwelt) und W30 (Zeitreise); danach W31 bis W34 nur als Vergleich.
2. **Probe je Rahmenart:** R19 (Band) und M10 (Stempel-Schildkröte als Freisteller). Erst danach die übrigen Aufträge mit derselben Regel.
3. R20, R21, R22.
4. E37 bis E41 (Motiv mittig, ruhiger Rand, für 1:1 und 4:3).
5. Labor: L46 bis L50, dann die sechs fehlenden (Tiefe, Erdbeben, Platten, Mond, Uhren, Sonnensystem; keine Schaubilder, beim Erdbeben keine Schäden).
6. Rucksack (Pass, „Überblick“) und Regenwald (Lebensraum-Paket).
7. M2, M5, M8, M9, M11, M12; Z13 bis Z17.
8. Stempel: zwei Bögen mit 7 Motiven, erst nach der Tabelle „Spiel → Stempel“.
9. V23 bis V28 (nur Aufbau), dann N51 bis N57.

**Gestrichen:** S42 bis S45 (ersetzt durch die 7 Stempel), Nr. 58 (Reisen), Nr. 3, 4, 6, 7 und 18 (kein Platz; 3 und 4 widersprechen „Stempel nur am Spielende“).
