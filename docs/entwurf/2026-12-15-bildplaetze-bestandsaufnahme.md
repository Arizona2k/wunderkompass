# Bestandsaufnahme: Stellen für Illustrationen in WunderKompass

Helfer: `Explore` (nur lesend), 15.12.2026, fertig gegen 01:16 Uhr, für den Bildvorrat der Higgsfield-Testphase. Bericht wörtlich.


Ich habe nur gelesen. Im Code gibt es **keine Emojis**. Ausnahmen: `✓` und `→` als Text in world-view.tsx:42 und 🌍 als Ersatz für eine fehlende Flagge (earth-data.ts:160). Fast alle Symbole kommen aus der Bibliothek Lucide.

### 1. Orte in der App

| Ort | Datei:Zeile | Was heute dort steht | Größe / Seitenverhältnis | Anzahl |
|---|---|---|---|---|
| Marke im Kopf | kern/kopfzeile.tsx:21, kern/kompass-rose-bild.tsx:5 | Kompass-Rose als SVG im Code | 36×36 px (kern.css:368), 1:1 | 1 |
| Bereichsleiste | kern/bereichsleiste.tsx:6 | House, Globe2, Gamepad2, FlaskConical, Map, BookOpen | Symbol 22 px in einer 48×30-Pille (kern.css:475) | 6 |
| Knöpfe Suche und Pass | kern/kopfzeile.tsx:27,30 | Search, IdCard | 22 px | 2 |
| Startseite, großes Bild oben | discovery-central.tsx:18,22 | wechselndes Foto einer Wissenskarte, nichts neben dem Titel (Platz für das Maskottchen) | höchstens 380 px hoch, contain (discovery.css:174) | 1 |
| Startseite „Sechs Welten entdecken“ | discovery-central.tsx:33 → world-gateways.tsx:9,17 | 4 Fotos (african-elephant, giza-pyramids, marie-curie, golden-gate-bridge), 2 Zeichnungen im Code (Fahrrad, Jupiter) mit Hinweis „KI-Unterstützung“, dazu ein Weltsymbol in der Pille | 160 px hoch, am Handy 110 px; Bildspalte etwa 4:3 (discovery.css:24,31,133) | 6 |
| Startseite „Spielen, untersuchen, weiterreisen“ | discovery-activities.tsx:9–11 | Bild aus dem Globus-Modell (jpg 320×321), Laborbild (png), Jaguar-Foto | mindestens 220 px hoch (discovery.css:265) | 3 |
| Startseite „Heute ausprobieren“ | discovery-activity-preview.tsx:5 | Bildschirmfoto kreuz-und-quer.png (564×599) oder Laborbild | – | 1 |
| Seitenfuß | kern/fusszeile.tsx:9 | nur Text | – | 1 |
| Kopf der Weltenseite und der Weltseiten | world-view.tsx:42 | Compass 17 px als Symbol über dem Titel, kein Bild | – | 1 + 6 |
| Welt-Kacheln (Weltenseite) | world-gateways.tsx:17 | wie auf der Startseite | 208 bis 220 px hoch, 3 Spalten (globals.css) | 6 |
| Kacheln der Wissensrouten | world-view.tsx:42 | Compass 27 px | Kachel mit 24 px Innenabstand | 8 |
| Kopf einer Wissensroute | world-view.tsx:40 | nur Text „WISSENSROUTE“ | – | 8 |
| Grenzfall: Kachel oder Kartenkopf ohne Foto | world-view.tsx:43 (`.topic-concept`), kern/karte/kartenbild.tsx:42 (Motivkachel) | Weltsymbol 32 px bzw. groß, in der Weltfarbe | mindestens 112 px bzw. 180 px hoch | etwa 82 (meine Schätzung) |
| Kopf der Lernreisen-Übersicht | learning-journeys.tsx:55 | Titel, kein Bild | – | 1 |
| Reise-Kacheln | learning-journeys.tsx:55, journey-media.ts:48 | 10 Fotos, 6 eigene Grafiken (`/journeys/*.svg`), dazu Nummer „01“ | Bildkopf 180 px hoch (globals.css:91), 3/2/1 Spalten | 16 |
| Reisekapitel 1 | learning-journeys.tsx:64 | JourneyVisual und Foto bzw. Grafik | 16:9 (globals.css:29) | 16 |
| Reisekapitel 2 bis 5 | chapter-visual.tsx | Zeichnungen im Code | – | 64 |
| Ende einer Reise | learning-journeys.tsx:64 | Trophy 50 px, Text „Reisestempel“ | Kasten 86×86 (globals.css:29) | 16 |
| Seitenköpfe Spielplatz, Labor, Buch, Quiz | earth-explorer.tsx:69,337 | Compass 15 px über dem Titel | – | 4 |
| Spiel-Kacheln | playground.tsx:20, playground-preview.tsx:6–8 | nur 3 von 31 mit Vorschau (Globus-Bild, Memory- und Bausteinvorschau als HTML), **28 ganz ohne Bild** | Vorschau mindestens 224 px hoch, volle Breite (playground.css:6) | 31 (6 classic, 16 extra, 9 world) |
| Kopf im Spiel | game-shell.tsx:16 | Titel und Knöpfe | – | 31 |
| Spielende | kern/spiel-geschafft.tsx:34 | Trophy 42 px und „Dein Stempel ist im Entdeckerpass.“ | – | 11 Aufrufe |
| weitere Spielenden | world-games.tsx:64, knowledge-challenge-game.tsx:39 (Check 44 px), classic-reason-game.tsx:39 (Trophy 38 px), earth-explorer.tsx:354 (Quiz, Trophy in Kasten 96×96) | Symbole | – | 4 |
| Rückseite der Memory-Karten | kern/memory-spiel.tsx:60 | Compass 30 px und Nummer | – | 12 je Runde |
| Labor-Kacheln | research-labs.tsx:46, research-preview.tsx:4 | Bildschirmfotos der Modelle `previews/lab-*.png`, Hinweis „KI-unterstützt“ | 170 px hoch, contain; Bilder von 602×123 bis 602×511 | 11 |
| Versuche zu Hause | research-labs.tsx:101 | FlaskConical als Symbol über dem Titel, Klappkarten ohne Bild | – | 6 |
| Laborstempel | research-guide.tsx:34, research-labs.tsx:46 | nur Text | – | 11 |
| Kopf des Entdeckerpasses | pass-shell.tsx:14 | Award 17 px auf dunklem Grund (pass-atlas.css:3) | – | 1 |
| Sprungleiste im Pass | pass-shell.tsx:17 | 5 Lucide-Symbole, 18 px | – | 5 |
| Erd-Abzeichen | earth-explorer.tsx:400, learning-overview.ts:6 | Lucide-Symbole über TOPIC_ICONS; „game“ und „star“ fallen auf Star zurück | 29 px; Raster mit 3 Spalten (globals.css `.badge-grid`) | 12 |
| Welt-Abzeichen | world-progress.tsx:12 | WORLD_ICONS, 29 px | wie oben | 7 |
| Spielstempel im Pass | earth-explorer.tsx:400 | nur Zahl „x/31 Spiele geschafft“, **kein Stempelbild** (offener Punkt, BACKLOG.md:272) | – | 31 |
| Lernlandkarte und Weltentdecker im Pass | learning-progress.tsx:11, world-progress.tsx:14 | Compass; Reisen und Missionen als Textkacheln | – | 16 + 5 |
| „Was ist neu?“ | kern/neuigkeiten-ansicht.tsx:39, kern/neuigkeiten.ts:6 | Kreis mit Lucide-Symbol (lupe 24, kompass 23, globus 18, stern 12, buch 6, spiel 1) oder Kompass-Rose (1); Kopf ohne Bild | Kreis 40×40 (kern.css:684) | 85 (6 oben, 79 unter „Früher“) |
| Leere Zustände | learning-journeys.tsx:55, playground.tsx:19, world-view.tsx:42, research-labs.tsx:46, global-search.tsx:22, knowledge-book.tsx:77 (Search 32 px), knowledge-book.tsx:84 | nur Text | – | 7 |
| Ladezustände | learning-components.tsx:29 (LearningStatus ohne Bild), earth-explorer.tsx:339 (Pass), earth-explorer.tsx:370 (Globus) | nur Text | – | 19 Texte „… kommt gleich …“ |
| Offline-Hinweis | earth-explorer.tsx:338 | WifiOff 20 px; Offline-Box im Fuß (learning-offline.tsx) | – | 1 |
| Fehlerseite | learning-boundary.tsx:6 | LearningStatus als Fehler, kein Bild; die letzte Grenze sitzt in migration/main.tsx:11 | – | 21 Fehlergrenzen |
| Fehler beim Laden der Karte | earth-explorer.tsx:370 | Globe2 42 px | – | 1 |
| Unbekannter Link | earth-explorer.tsx:105 | **keine eigene Seite**: der vorige Bereich bleibt; bei einer Reise nur ein Satz (learning-journeys.tsx:55,64); bei einem Spiel der Spielplatz (earth-explorer.tsx:227) | – | – |
| Hilfe „So geht’s“, Für Eltern | earth-explorer.tsx:402, help-guide.tsx | Text, Compass über dem Titel | – | 2 |
| Stufenwahl | kern/stufen-wahl.tsx:52 | nur Check bei Entdecker, Profi, Experte | – | 3 |

**Welten** (world-index.ts:5–12): 6 IDs mit insgesamt 204 Karten in world-catalog.json:
- animals: 48
- history: 34
- people: 36
- inventions: 24
- buildings: 16
- science: 46

102 Karten haben kein Foto. **Achtung:** Der Entwurf docs/entwurf/2026-12-15-higgsfield-design-bilder.md:28 nennt sieben andere Welten (Tiere, Natur, Erde, Weltall …). Sie passen nicht zu den IDs im Code.

**Wissensrouten** (world-index.ts:16–24): living-networks, moon-to-sea, safari, ideas, space, energy, ocean-life, world-knowledge.

**Lernreisen** (journey-index.json): 16 Reisen mit je 5 Kapiteln. IDs: planet, inside, water, weather, seasons, ocean, nature, protect, continents, countries, volcanoes, quakes, moon, navigation, landscapes, climate.

**Labore** (research-catalog.ts:2,15): 11 Modelle (depth, volcano, quake, weather, water, seasons, plates, moon, clocks, tides, solar) und 6 Versuche zu Hause (lamp-ball, floating-ice, foam-volcano, evaporation, condensation, plates-fold).

„Atlas“ im Pass ist nur der Name der CSS-Klasse `passport-atlas`. Ein Atlasbild gibt es nicht.

### 2. Illustrationen, die schon in public/ liegen (keine Fotos)

| Pfad | Format, Größe | Art |
|---|---|---|
| public/inventions/{3d-printer,seismograph,sewing-machine}-ai.webp | WebP 800×500 (16:10), je etwa 27 KB | KI-Bild |
| public/animals/okapi-ai.webp | WebP 800×500, 20 KB | KI-Bild |
| public/animals/*.svg (24 Stück) | viewBox 360×220, zusammen 96 KB | eigene Zeichnungen; laut BACKLOG.md:241 im Kartenkopf nicht mehr gebraucht |
| public/world/people/*.svg (7 Stück) | viewBox 320×190, 32 KB | eigene Schaubilder |
| public/journeys/*.svg (6 Stück) | 800×450 (16:9), **zusammen 1,4 MB** | eigene Lerngrafiken |
| public/maps/world-context.svg | 800×450, 433 KB | Karte |
| public/previews/lab-*.png (12) und kreuz-und-quer.png (564×599) | zusammen 236 KB | Bildschirmfotos |
| public/previews/playground-hunt-model.jpg | 320×321 | Bild aus dem Globus-Modell |
| favicon.svg, learning-icon-192/512.png, learning-icon-maskable-512.png, apple-touch-icon.png (180), og.png (1200×630, nur online) | – | Marke, erzeugt von scripts/marke-bilder.mjs |
| public/flags/*.svg (12) | – | Flaggen (MIT-Lizenz) |

### 3. Wie Bildnachweise eingetragen werden

- **app/world-photos.json** hat 109 Einträge, nur Fotos und historische Bilder.
  - Pflichtfelder: `id`, `author`, `license`, `license_url`, `source_page_url`, `alt_de`, `width`, `height`, `transformations_de`, `src`.
  - Freiwillige Felder: `variants[{src,width}]`, `fit`, `caption`, `label` (Foto, Darstellung, Gemälde, Historischer Druck), `focus`, `sha256`.
  - **Es gibt keinen Eintrag für KI-Bilder.** `transformations_de` endet immer mit „keine KI-Bildänderung“.
  - scripts/foto-regeln.mjs:38 lehnt `label: 'KI-Bild'` ab.
- **public/world/photo-credits.json** hat dieselben Feldnamen, dazu `schema_version` und `assets`.
- **KI-Bilder und eigene Zeichnungen** stehen in drei eigenen Dateien:
  - `app/device-illustrations.json`: `schemaVersion`; je Eintrag `id`, `kind: "ai-illustration"`, `src`, `alt`, `width`, `height`, `labels`, `caption` („Eigene KI-Illustration · kein Foto …“) und `source{label,url}`. `source` ist die Fachquelle, nicht die Herkunft des Bildes.
  - `app/animal-illustrations.json`: 24 Einträge. Nur das Okapi hat `kind: "ai-illustration"`.
  - `app/people-illustrations.json`: 11 Einträge mit `author` („WunderKompass · eigenes SVG-Schema mit KI-Unterstützung“), `rightsState: "own"`, `notPhotograph: true`, `renderer`, `modelLimits`, `sources`, `sourceUse`.
- **Es fehlen Felder für Modell, Datum und Auftragstext.** Der Entwurf will sie (higgsfield-design-bilder.md:41). Für die Originale schlägt er `content/ki-illustrationen/` vor (:47); diesen Ordner gibt es noch nicht.

**Tests, die Bildnachweise prüfen:**
- tests/content-integrity.test.mjs:95, :160, :173
- tests/world-photo-demand.test.mjs:18 (WebP, Nachweis, Breiten 320/640/≤960)
- tests/wissenskarte.test.mjs:206, :228
- tests/content.test.mjs:14, :21 (eigene Zeichnungen, Gerätebilder)
- tests/foto-regeln.test.mjs:69 (KI-Bilder werden abgelehnt)
- tests/discovery.test.mjs:28–55
- tests/bildtext-hinweise.test.mjs:85
- tests/marke.test.mjs
- im Browser: tests/browser/animal-learning.mjs:37–80 (KI-Hinweis nur bei `ai-illustration`), tests/browser/invention-electrical.mjs:15–35 (prüft genau „Eigene KI-Illustration · kein Foto“), tests/browser/world-photos.mjs, foto-ladeweg.mjs, wissenskarte.mjs

Geplant, aber noch nicht gebaut: ein Test, ob jede eigene Illustration ihren KI-Hinweis trägt und ob die SVGs sicher sind (BACKLOG.md:471).

### 4. WebP-Größen und Größenbudget

- **Erzeugen:** scripts/foto-einbau.mjs:268–281 ruft ImageMagick auf: `convert -resize {Breite}x> -quality 78`. Die Breiten stehen in scripts/foto-regeln.mjs:5 (`BREITEN = [320, 640, 960]`, Auswahl in `zielBreiten` :129). Das Ergebnis landet unter `public/world/<ordner>/<id>-<breite>.webp`.
- **Für KI-Bilder unbrauchbar:** Das Skript lädt nur Bilder von Commons, schreibt in world-photos.json und world-catalog.json und **lehnt KI-Bilder ab**. Für KI-Bilder braucht es einen eigenen Weg.
- **Budget:** performance-budgets.json begrenzt nur JS, CSS, Schriften, die Weltgeometrie und Messwerte im Browser. **Für Bilder, public/ und das Offline-Paket gibt es kein Budget.**
- **Offline-Paket:** build/learning-assets.mjs:6–10 nimmt *jede* Datei (svg, png, jpg, webp, json …) aus dem Build mit, nur og.png nicht. `rawAssetBytes` (:17) wird gemessen, aber nicht begrenzt. BACKLOG.md:243 vermerkt das fehlende Budget als offen.
- **Heutige Größe:** public/ 25 MB, dist/ 32 MB. Jedes KI-Original, das in public/ liegt, landet also im Offline-Paket.
