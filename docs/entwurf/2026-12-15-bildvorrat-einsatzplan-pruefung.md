# Einsatzplan Bildvorrat: Prüfung durch den `design-pruefer` (15.12.2026)

Geprüft wurde der Entwurf `docs/entwurf/2026-12-15-bildvorrat-einsatzplan.md` (Stand vor dieser Prüfung) am Code. Die Rahmen wurden in Chromium bei 320, 390, 768 und 1440 px gemessen, über eine eigene Vorschau von `dist/`. Der Bericht steht hier wörtlich; die Entscheidung folgt am Ende.

## Gesamteindruck

Die meisten Zeilen stimmen in der Spalte „Heute“. Die Spalte „Zuschnitt“ passt aber fast nirgends zum echten Rahmen. Ein Bildtausch würde ein Schaubild durch ein Stimmungsbild ersetzen. Sechs Motive aus der Warteschlange haben keinen Platz.
- **320 und 390 px:** Die Rahmen sind breiter als 4:3, und die Seitenköpfe zeigen dort gar kein Symbol.
- **768 px:** Die Kacheln der Startseite werden hochkant (0,88:1), die Bereichskacheln dagegen ein flaches Band (3,3:1).
- **1440 px:** Ein Band in 21:9 wäre 540 px hoch, und 960 px breite WebP sind dort zu klein.

## Prüffrage 1: jede Zeile am Code

| Zeile | Beleg | Ergebnis |
|---|---|---|
| Start, großes Bild | `discovery-central.tsx:22`, `discovery.css:294`, `:309` | „Wechselndes Kartenfoto“ stimmt, „daneben Platz“ nicht (siehe F1) |
| Welt-Kacheln | `world-gateways.tsx:9`, `:17` | stimmt |
| Köpfe der Weltseiten | `world-view.tsx:42` (Compass 17 px) | stimmt, das Symbol bleibt auch am Handy sichtbar |
| Start, Bereichsbilder | `discovery-activities.tsx:9–11` | stimmt, Bedingung beim Jaguar falsch (F4) |
| Seitenköpfe | `earth-explorer.tsx:337` | Lernreisen falsch, Quiz fehlt, am Handy unsichtbar (F2) |
| Spiel-Kacheln | `playground-preview.tsx:3` (3 Vorschauen) | „28 von 31“ stimmt, „13 Spiele“ falsch (F3) |
| Spielende und Pass | `kern/spiel-geschafft.tsx:35`, `earth-explorer.tsx:400` | stimmt, vier weitere Spielenden fehlen (M1) |
| Abzeichen | `learning-overview.ts:6–18` (12), `world-progress.tsx:12` (7) | stimmt |
| Kopf des Passes | `pass-shell.tsx:14` (Award 17 px) | stimmt |
| Neuer, leerer Pass | – | Einen eigenen Zustand gibt es nicht; `earth-explorer.tsx:400` zeigt nur Zahlen (0/16, 0/31). Für Nr. 17 braucht es erst eine Bedingung. |
| Lernreisen ohne Foto | `journey-media.ts:53–79`; Größe 1 402 486 Byte gemessen | 6 Grafiken und 1,4 MB stimmen, das Merkmal stimmt nicht (F5) |
| Ende einer Reise | `learning-journeys.tsx:64`, `.finish-trophy` 86 × 86 in `globals.css` | stimmt |
| Labor-Kacheln | `research-preview.tsx:4`, IDs in `research-catalog.ts` | stimmt, 5 von 11; die 6 übrigen sind richtig benannt |
| Versuche zu Hause | `research-labs.tsx:101`, `:104` | stimmt |
| „Was ist neu?“ | `kern/neuigkeiten-ansicht.tsx:38–41`; 85 Einträge in `kern/neuigkeiten.ts` | stimmt |
| Hilfe | `earth-explorer.tsx:402` | stimmt |
| Leere Zustände | `learning-journeys.tsx:55`, `playground.tsx:19`, `knowledge-book.tsx:77` (Search 32 px), `:84` | „nur Text“ stimmt nicht ganz (`:77` hat ein Symbol). Die meisten Fälle sind „keine Treffer“, nicht „leer“ (V5). |
| Offline-Hinweis | `earth-explorer.tsx:338` | stimmt |
| Fehlerseite | `learning-boundary.tsx:6` | stimmt |
| Unbekannter Link | `earth-explorer.tsx:105` | stimmt |
| Ladezustände | `learning-components.tsx:29` | stimmt |
| Memory-Rücken | `kern/memory-spiel.tsx:60` | stimmt |
| Karten ohne Foto | `kern/karte/kartenbild.tsx:33–37`, `kern/karte/karten-daten.ts:340–346` | ungenau: Ohne Foto steht zuerst eine Zeichnung, nur sonst die Motivkachel (F6) |

## Gemessene Rahmen (Prüffrage 2, Breite × Höhe in CSS-px)

| Platz | 320 | 390 | 768 | 1440 | Füllung heute |
|---|---|---|---|---|---|
| Start, Welt-Kachel (`discovery.css:31`, `:133`) | 139 × 110 (1,26) | 174 × 110 (1,58) | 140 × 160 (0,88) | 163 × 160 (1,02) | `contain` |
| Weltenseite, Welt-Kachel | 290 × 220 (1,32) | 360 × 220 (1,64) | 351 × 208 (1,69) | 403 × 208 (1,94) | `contain` |
| Start, Bereichsbild (`discovery.css:284`) | 292 × 220 (1,33) | 362 × 220 (1,65) | 722 × 220 (3,28) | 409 × 220 (1,86) | `contain` |
| Labor-Kachel (`discovery.css:255`) | 292 × 170 (1,72) | 362 × 170 | 352 × 170 | 408 × 170 (2,4) | `contain` |
| Labor Wetter und Wasser (`discovery.css:261`) | 292 × 120 (2,4) | 362 × 120 | 352 × 120 | 408 × 120 (3,4) | `contain` |
| Reise-Kachel | 292 × 154 (1,9) | 362 × 191 | 342 × 180 | 342 × 180 (1,9) | `cover` |
| Breite des Seitenkopfs (Band) | 292 | 362 | 722 | 1260 | – |

## Befunde

### Falsch

**F1. Zeile „Startseite, großes Bild oben“: Es gibt keinen freien Platz daneben.**
- Bis 800 px stehen Text, Suche, Bild und Knöpfe untereinander (`discovery.css:309`).
- Bei 1440 px nimmt das Kartenfoto die rechte Spalte ein (480 × 322 px in einer 572 px breiten Spalte; `discovery.css:294`, `:307`).
- Bei 320 px liegt das Kartenfoto schon jetzt bei y = 341 bis 551. Ein zusätzliches Startbild in 16:9 (292 × 164 px) schiebt das Kartenfoto aus dem ersten Bildschirm (Prüfliste 1).
- Das Startbild aus Runde 2 hat „das linke Drittel frei für die Überschrift“ (`2026-12-15-higgsfield-design-bilder.md:57`). Das geht nur ab 801 px. Und Text über einem Bild kann die Suite `kontrast` nicht messen.
- **Vorschlag:** Den Platz zuerst festlegen. Zum Beispiel die Schildkröte klein (56 bis 72 px) neben der Zeile „Was möchtest du heute verstehen?“ und das Startbild nur ab 801 px oder gar nicht. Kein Text auf das Bild.

**F2. Zeile „Seitenköpfe Spielplatz, Labor, Wissensbuch, Lernreisen“: drei Fehler.**
- Lernreisen hat keinen solchen Kopf. `earth-explorer.tsx:337` gibt bei `mode==="journeys"` nichts aus; die Reisen haben einen eigenen Kopf ohne Symbol in `learning-journeys.tsx:55`.
- Das Quiz hat denselben Kopf mit Kompass, fehlt aber in der Zeile.
- Bis 700 px sind Kopfzeile mit Kompass und Einleitung ausgeblendet (`globals.css:115`). Gemessen bei 320 und 390 px: Das Symbol ist 0 × 0, der Kopf nur 28 px hoch.
- **Vorschlag:** Die Zeile aufteilen in „`page-heading` (Spielplatz, Labor, Wissensbuch, Quiz)“ und „Lernreisen (`learning-journeys.tsx:55`)“. Bei „Heute“ ergänzen: „am Handy nur der Titel“.

**F3. Zeile „Spiel-Kacheln“: „Länder & Weltkarte“ hat 11 Spiele, nicht 13.**
Gezählt in `playground-catalog.ts:10–33`: Länder 11, Erde & Wetter 7, Tiere 7, Geschichte 4, Wissen verbinden 2.
- Dieselbe Zeile widerspricht sich: Sie nennt 16:9, will das Bild aber „klein als Kopf“.
- 16:9 über die volle Kachelbreite wären 164 bis 227 px je Kachel. Bei 31 Kacheln wird die Seite bei 320 px rund 5 900 px länger.

**F4. Zeile „Spielen, untersuchen, weiterreisen“: Der Jaguar führt nicht zu einer Karte.**
- Der Knopf öffnet `journeys` (`discovery-activities.tsx:11`).
- Das Foto ist das Bild der Reise „nature“ (`journey-media.ts:62`).
- Die Bedingung „bleibt, wenn es zu einer Karte führt“ trifft also nie zu, und offen bleibt, ob Nr. 21 den Jaguar ersetzt.
- **Vorschlag:** Klar entscheiden: Nr. 21 ersetzt das Foto, oder der Jaguar bleibt als Bild der Beispielreise.

**F5. Zeile „Lernreisen ohne `photo`“: falsches Merkmal, und es gibt keinen erlaubten Platz.**
- Das Feld `photo` in `app/journey-index.json` gehört zum Fotospiel. Nur planet, inside und ocean haben es. „Ohne `photo`“ wären also 13 Reisen, 10 davon mit echtem Foto.
- Das Kachelbild kommt aus `JOURNEY_IMAGES` (`journey-media.ts:48`). Die 6 Reisen mit `kind: 'diagram'` sind inside, continents, countries, quakes, navigation und climate.
- Alle sechs sind Schaubilder oder Karten: Erdschnitt, Kontinente, Afrika, Bruchfläche, Gradnetz, Klimagürtel. Laut Bildvorrat, Abschnitt 3, sollen KI-Bilder genau solche Schaubilder und Länderformen nicht ersetzen.
- Nach der eigenen Bedingung der Zeile („bleiben, wo sie etwas erklären“) bleibt für Nr. 58 also kein Platz.
- **Vorschlag:** Bei Nr. 58 „keins“ eintragen und sie aus der Warteschlange nehmen. Die 1,4 MB kommen von drei Karten-SVGs (climate, continents, navigation mit je über 430 KB); das ist eine eigene Aufgabe (SVG verkleinern), keine Bildfrage.

**F6. Zeile „Wissenskarten ohne Foto (102)“: Heute steht dort nicht nur die Motivkachel.**
- `bildArt` nimmt zuerst eine Zeichnung (`kern/karte/karten-daten.ts:345`).
- Darunter sind drei KI-Gerätebilder: `invention-3d-printing`, `invention-seismograph` und `invention-sewing-machine`. Keine der drei Karten hat ein Foto, also stehen sie heute im Kartenkopf (`kern/karte/kartenbild.tsx:36` → `topic-illustration.tsx:12` → `device-illustration.tsx`).
- Folgen für den geplanten Test: siehe M4.

### Fehlt

**M1. Vier weitere Spielenden und zwei Pokale.**
- Die Zeile nennt nur `kern/spiel-geschafft.tsx`. Es gibt noch: `world-games.tsx:64` (Haken 44 px), `knowledge-challenge-game.tsx:39` (Haken 44 px), `classic-reason-game.tsx:39` (Pokal 38 px), Quiz-Ergebnis `earth-explorer.tsx:354` (Pokal 48 px).
- Im Pass steht ein Pokal mit „Entdeckerpunkten“ (`earth-explorer.tsx:400`).
- „Pokale fallen weg“ träfe so nur 2 von 5 Pokalen (`learning-journeys.tsx:64`, `earth-explorer.tsx:354`, `:400`, `classic-reason-game.tsx:39`, `kern/spiel-geschafft.tsx:35`). Die Enden wären danach uneinheitlich.
- Das Abzeichen „Quizstern“ (`learning-overview.ts:12`, Sternsymbol) widerspricht VISION:37 („keine Belohnungsökonomie mit Sternen oder Punkten“). Für das Wegfallen der Pokale ist VISION:37 der richtige Beleg; Pokale nennt VISION nicht wörtlich.

**M2. Sechs Motive aus der Warteschlange haben keinen Platz.**
- Ohne Zeile sind Nr. 3 (Richtig), Nr. 4 (Noch nicht), Nr. 5 (Tipp), Nr. 6 (Vorlesen), Nr. 7 (Reise weiter), Nr. 11 (Experte); ebenso Nr. 18 (Z18, „ganze Welt geschafft“), diesen Moment gibt es in der App nicht.
- Nr. 3 und Nr. 4 in jedem Rückmeldekasten widersprächen der Entscheidung „Stempel nur am Spielende“ (Bildvorrat, Vergleich Duolingo). Sie ließen außerdem den Kasten nach jeder Antwort wachsen, also rollen.
- **Vorschlag:** Nr. 11 an die Stufenwahl (`kern/stufen-wahl.tsx:52`); Nr. 2 an „Schon gewusst?“ (`discovery-daily.tsx`; dieser Platz fehlt in Plan und Bestandsaufnahme); Nr. 5 an die leeren Suchtreffer; Nr. 3, 4, 6, 7 und 18 aus der Warteschlange nehmen oder einen Platz eintragen.

**M3. Plätze aus der Bestandsaufnahme ohne Zeile.**
- „Heute ausprobieren“ (`discovery-activity-preview.tsx:5`): Bildschirmfoto mit Kästen, die wie Knöpfe aussehen; der Bildvorrat nennt bei Nr. 37 genau das.
- Kacheln und Köpfe der Wissensrouten (`world-view.tsx:40`, `:42`; je 8); Kopf der Welten-Übersicht `#world`; Laborstempel (`research-guide.tsx:34`); Lernlandkarte im Pass (`learning-progress.tsx:11`); Fehler beim Laden der Weltkugel (`earth-explorer.tsx:370`); Kopf im Spiel (`game-shell.tsx:16`); Reisekapitel 1 bis 5 (Zeichnungen, sollten „keins“ bekommen); Seitenfuß, Marke und Leiste: „keins“ eintragen, damit klar ist, dass sie bewusst frei bleiben.

**M4. Zu „Was vor dem ersten Einbau da sein muss“:**
1. **Testumfang.** Der Test „KI-Illustration nie im Kartenkopf“ wäre wegen F6 am ersten Tag rot, wenn er jede `ai-illustration` meint. Er muss festlegen, dass Bilder aus dem Vorrat (`content/ki-illustrationen/`) nie in `world-photos.json`, `device-illustrations.json`, `animal-illustrations.json` oder `people-illustrations.json` landen. Die neue Datei darf `topic-illustration.tsx` nie lesen; deshalb nicht „nach dem Vorbild“ in `device-illustrations.json` eintragen, sondern in eine eigene Datei. Nebenbefund nach „Kein Bestandsschutz“: Für 3D-Drucker, Nähmaschine und Seismograf gibt es wahrscheinlich freie Fotos auf Commons; nach der Regel „Bilder“ ersetzt ein freies Original das KI-Bild (Auftrag an die `bild-recherche`).
2. **Bildbreiten.** 320, 640 und 960 px (`scripts/foto-regeln.mjs:5`) reichen nicht für Bänder: Ein Seitenkopf ist bei 768 px 722 px breit (bei 2-facher Pixeldichte 1 444 Bildpunkte), bei 1440 px 1 260 px. Entweder 1280 und 1920 px dazu, oder das Band auf höchstens 960 px begrenzen. Für Stempel und Abzeichen (29 px) und den 40-px-Kreis bei „Was ist neu?“ reichen 96 und 192 px oder SVG.
3. **Ausschnitt und Füllung.** Das Format von `device-illustrations.json` kennt weder `variants` noch `focus` noch `fit`; der neue Weg braucht alle drei. Die Rahmen der Kacheln stehen auf `object-fit: contain` (`discovery.css:31`, `:255`, `:284`); Bilder im Vorrat brauchen `cover` mit `focus` (BACKLOG.md:26).
4. **Freisteller.** Die 1:1-Figuren (leere Zustände, Pass, Spielende) brauchen einen durchsichtigen Hintergrund; Papier `#EDF1EA` zeigt sonst einen Kasten auf Weiß, auf `#f1f3ef` und im Pass auf `#eaf0ec` (`pass-atlas.css:115`). Ob `gpt_image_2_6` das liefert, vorher prüfen.
5. **Platz vorhalten.** Jedes Bild braucht `width` und `height` oder einen Kasten mit festem Seitenverhältnis, sonst springt die Seite beim Laden (`ladenOhneSprung`, fehler-nicht-wiederholen.md:74).

### Unklar

**U1. Wo der Hinweis „KI-Illustration an jedem Bild“ steht.** Bei 29-px-Abzeichen und im 40-px-Kreis ist ein Hinweis an jedem Bild nicht machbar. Der Nutzer hat beim Spielplatz „leiser wie ein Bildnachweis“ gewünscht (BACKLOG.md:28). Vorschlag: Hinweis am Bild ab etwa 120 px; kleine Marken bekommen einen Sammelhinweis je Abschnitt; Wortlaut in einem Test festhalten.

**U2. Stempel und Abzeichen: zwei Gruppen, die nicht zueinander passen.** Die Bögen 42 bis 45 sollen Spielende, Reiseende und 19 Abzeichen bedienen; die Stempel 42 und 43 sind nach Welten und Bereichen geschnitten, die 31 Spiele aber nach fünf Spielthemen (`playground-catalog.ts:5`). Für „Länder & Weltkarte“ mit 11 Spielen gibt es keinen Weltstempel. Vorschlag: vor dem Auftrag eine Tabelle (31 Spiele, 16 Reisen, 19 Abzeichen), erst danach die Bögen erzeugen.

**U3. Welt-Kacheln: „zuerst nur die zwei Zeichnungen ersetzen“.** Fahrrad und Jupiter sind Schaubilder zur Weltfrage (`world-gateways.tsx:10`); die Jupiter-Zeichnung ist maßstabsgetreu (1 : 11,21). Werkbank (Nr. 32) und Mondküste (Nr. 34) beantworten diese Fragen nicht; damit würde ein Schaubild durch ein Stimmungsbild ersetzt. Außerdem ergäbe das 4 Fotos und 2 Dioramen. Vorschlag: alle sechs oder keine, je nach dem offenen Vergleich; beim Tausch auch `WORLD_QUESTIONS` und den Nachweistext ändern.

**U4. Hilfe, Pass und Offline-Hinweis.** Im Pass steht der Kopf fest; quer bei 740 × 360 px sind es 99 px Kopf und nur 154 px Fläche zum Rollen. Vorschlag: Rucksack in den Abschnitt „Überblick“; die Hilfe mit Nr. 9 quer messen; Nr. 13 klein (bis 48 px) oder nur im Offline-Kasten im Fuß.

**U5. Fehlerseite: „ein Bild für alle Grenzen“.** Viele der 21 Grenzen sitzen in kleinen Bereichen. Vorschlag: Bild nur in der äußersten Grenze (`migration/main.tsx`) und in Grenzen, die eine ganze Seite füllen.

### Prüffrage 2: richtiger Zuschnitt je Zeile

| Zeile | Plan | Richtig |
|---|---|---|
| Welt-Kacheln | 4:3 aus 16:9 | Original 16:9, Anzeige mit `cover`, Hauptmotiv in der mittleren Hälfte (0,89:1). Passt dann von 0,88:1 bis 1,94:1. |
| Seitenköpfe und Weltseiten | 21:9 | Band mit Höchsthöhe 200 bis 240 px (bei 1440 px 5:1 bis 6:1, bei 320 px 2,3:1); Motiv im mittleren Drittel der Höhe. Die R-Aufträge 19 bis 22 haben diese Regel noch nicht. |
| Bereichsbilder Startseite | etwa 4:3 | 1,33:1 bis 3,28:1; 16:9 mit `cover`, zwischen 561 und 800 px das Bild begrenzen |
| Labor-Kacheln | 16:9 | 1,7:1 bis 2,4:1; Sonderhöhen für Wetter und Wasser (120 px, `discovery.css:261`) beim Wechsel streichen |
| Reise-Kacheln | 16:9 | passt (1,9:1 mit `cover`) |
| Spiel-Kacheln | 16:9 | „klein“: 1:1 oder 4:3 mit etwa 72 px am Rand; als Kopf höchstens 4:1 |

### Prüffrage 6: Warteschlange

- **Zuerst eine Probe zum Zuschnitt:** je ein Bild pro Rahmenart (Band, Kachel, 1:1-Freisteller) mit `cover` in 320 bis 1440 px aufnehmen, bevor die ganze Reihe kommt.
- **R19 bis R21 vor M2 bis M12:** jedes Kind sieht sie auf der Startseite; sie beheben einen gemeldeten Fund (BACKLOG.md:27).
- **Danach E37 bis E41**, wenn F3 geklärt ist.
- **W29 bis W34 früh, aber als Vergleichsmaterial** (U3).
- **Bestellen, bevor der Zugang endet:** die 6 fehlenden Labormotive (bei Tiefe, Mond und Sonnensystem keine Schaubilder; beim Erdbeben keine Schäden), Rucksack, Regenwald.
- **Streichen:** S42 bis S45 erst nach U2; Nr. 58 (F5); Nr. 3, 4, 6, 7 und 18 nach M2.

### Weitere Vorschläge

- **V1. Versuche zu Hause (Nr. 24, 27, 28) verraten das Ergebnis.** Die Versuche fragen zuerst nach einer Vermutung (`research-catalog.ts:55`, `:58`); die Bilder zeigen das Ergebnis. Vorschlag: nur den Aufbau vor dem Versuch zeigen.
- **V5. Leere Zustände.** Fast alle sind „keine Treffer“; Nr. 2 (Staunen) passt dort nicht. Nr. 5 (Lupe) für keine Treffer, Nr. 16 nur für die leeren Notizen (`knowledge-book.tsx:84`).
- **Nebenbefund (alt):** Auf der Weltenseite sind die Welt-Kacheln verschieden hoch: Curie 180 px, Fahrrad und Jupiter 220 px, die anderen 208 px.

## Was gut ist

- Die Spalte „Heute“ stimmt in 17 von 23 Zeilen.
- Die Grenzen sind richtig gezogen: kein KI-Bild an Stelle von Kartenfotos, kein KI-Bild für Ladezustände oder Memory-Rücken, Schaubilder in den Laboren bleiben.
- Offline-Budget und eigener Weg für KI-Bilder stehen als Voraussetzung da (`build/learning-assets.mjs:6–17`, BACKLOG.md:243, `scripts/foto-regeln.mjs:38`).

## Nicht geprüft

- Rahmen nur in Chromium, ohne WebKit, Firefox und große Schrift (die Höhen sind im CSS fest).
- Keine Aufnahmen; die Bilder gibt es noch nicht.
- Ob Higgsfield-Bilder durchsichtige Hintergründe liefern und ob bei der Umwandlung in WebP Herkunftszeichen erhalten bleiben.
- Echte Geräte und Bildschirmleser.

## Ideen

1. **Ein Baustein `Schmuckbild` mit festem Rahmen statt Format je Bild.** Jeder Platz bekommt im CSS eine Rahmenart (Band, Kachel, Marke) mit `cover` und `focus` aus den Bilddaten, dazu ein Browser-Test, der je Rahmenart in 320 bis 1440 px misst, dass kein Bild als `contain` mit Rand erscheint. Anlass: Seitenverhältnisse an einem Platz von 0,88:1 bis 3,4:1; BACKLOG.md:26 und :27 melden genau diese Ränder.
2. **Stempelbild je Spielthema statt je Welt.** Fünf Spielthemen plus Labor und Reise ergeben 7 Stempel, je am Spielende, als Themenbild im Spielplatz-Filter und im Pass (BACKLOG.md:272).

## Für meine Anleitung

1. **Rahmen ohne Bild messen.** Beim Prüfen eines Einsatzplans für Bilder je Platz den echten Rahmen in 320, 390, 768 und 1440 px messen (`getBoundingClientRect` plus `object-fit`), nicht aus dem CSS schätzen.
2. **Ausgeblendetes zählt nicht als „Heute“.** Prüfen, ob ein Platz am Handy überhaupt sichtbar ist (`globals.css:115` blendet bis 700 px die Kopfzeile mit Kompass aus).

## Entscheidung (Claude, 15.12.2026)

Alle Befunde sind am Code belegt. Ich übernehme sie fast alle. Der Einsatzplan wird danach neu geschrieben (nächster Stand derselben Datei). Was eine Richtung für die ganze Seite festlegt, geht vor dem Einbau als Entwurf an den Nutzer (Design 3b und folgende), nicht in diesen Plan.

| Befund | Entscheidung mit Grund |
|---|---|
| F1 Startbild ohne Platz | Kein Text auf Bildern (die Suite `kontrast` kann ihn nicht messen). Ein großes Startbild höchstens ab 801 px. Am Handy wird das Kartenfoto nicht aus dem ersten Bildschirm geschoben. Ob die Schildkröte klein neben der Startfrage steht, zeigt erst der Screenshot im Design-PR. |
| F2 Seitenköpfe | Zeile geteilt: `page-heading` (Spielplatz, Labor, Wissensbuch, Quiz) und Lernreisen (`learning-journeys.tsx:55`). Ein Band nur, wo der Kopf sichtbar ist (ab 701 px). Am Handy bleibt nur der Titel, der erste Bildschirm bleibt frei. |
| F3 Spiel-Kacheln | Richtig sind 11 Spiele bei „Länder & Weltkarte“. Das Bild ist klein am Rand der Kachel (1:1 oder 4:3, etwa 72 px), kein Kopf in 16:9. Die Aufträge E37 bis E41 werden darum als Motiv in der Mitte mit ruhigem Rand bestellt, damit 1:1 und 4:3 gehen. |
| F4 Jaguar | Nr. 21 ersetzt das Jaguarfoto auf der Bereichskachel „Lernreisen“ der Startseite. Das Foto bleibt das Bild der Reise „nature“. Eine Bereichskachel zeigt den Bereich, nicht eine einzelne Reise. Die Wissenskarten sind nicht betroffen. |
| F5 Nr. 58 | Gestrichen. Die sechs Reisebilder sind Schaubilder und Karten und bleiben. Die 1,4 MB großen Karten-SVGs kommen als eigene Aufgabe ins BACKLOG (SVG verkleinern). |
| F6 KI-Gerätebilder im Kartenkopf | Der neue Test prüft genau: Bilder aus dem Vorrat (`content/ki-illustrationen/`) landen nie in `world-photos.json`, `device-illustrations.json`, `animal-illustrations.json` oder `people-illustrations.json`, und ihre eigene Datei liest `topic-illustration.tsx` nie. Für 3D-Drucker, Nähmaschine und Seismograf sucht die `bild-recherche` freie Fotos (Regel „Bilder“: ein freies Original ersetzt das KI-Bild). |
| M1 Spielenden und Pokale | Eine Zeile für alle fünf Spielenden und die Pokale (`kern/spiel-geschafft.tsx:35`, `world-games.tsx:64`, `knowledge-challenge-game.tsx:39`, `classic-reason-game.tsx:39`, `earth-explorer.tsx:354`, `:400`, `learning-journeys.tsx:64`). Ziel: überall derselbe Stempel, Pokale fallen überall weg. Beleg ist das Design „Kompass“ („der Stempel kommt am Spielende“) und VISION:37. Das Abzeichen „Quizstern“ kommt als Frage ins BACKLOG. |
| M2 Motive ohne Platz | Nr. 11 an die Stufenwahl (`kern/stufen-wahl.tsx:52`), Nr. 2 an „Schon gewusst?“ (`discovery-daily.tsx`), Nr. 5 an „keine Treffer“. Nr. 3, 4, 6, 7 und 18 sind aus der Warteschlange gestrichen; Nr. 3 und 4 widersprechen „Stempel nur am Spielende“. |
| M3 fehlende Plätze | Alle genannten Plätze kommen als Zeile in den Plan. Wo kein Bild hinkommt, steht dort „keins“ mit Grund. „Heute ausprobieren“ bekommt Nr. 37 bis 41 wie die Spiel-Kacheln. |
| M4 Voraussetzungen | Alle fünf übernommen: eigene Datei mit `variants`, `focus` und `fit`; Breiten 1280 und 1920 nur für Bänder, 96 und 192 für Marken; `cover` mit `focus` statt `contain`; Freisteller durchsichtig oder als bewusstes Medaillon (am Probebild klären); feste Seitenverhältnisse (`ladenOhneSprung`). |
| U1 Hinweis „KI-Illustration“ | Am Bild ab etwa 120 px; kleine Marken bekommen einen Sammelhinweis je Abschnitt. Der Wortlaut wird in einem Test festgehalten. |
| U2 Stempel und Abzeichen | Idee 2 übernommen: ein Stempel je Spielthema (5) plus Labor und Reise, also 7 Stempel auf zwei Bögen. Vorher eine Tabelle „Spiel → Stempel“ und „Abzeichen → Motiv“. Die alten Bögen S42 bis S45 werden nicht bestellt. |
| U3 Welt-Kacheln | Alle sechs oder keine. W29 bis W34 werden als Vergleich erzeugt. Fahrrad und Jupiter bleiben, solange kein Bild ihre Weltfrage besser zeigt. Die Entscheidung kommt mit dem Vergleich zum Nutzer. |
| U4 Pass, Hilfe, Offline | Der Rucksack kommt in den Abschnitt „Überblick“, nicht in den festen Kopf. Nr. 9 und Nr. 13 nur klein (bis 48 px), vorher quer messen. |
| U5 Fehlerseite | Das Bild nur in der äußersten Grenze und in Grenzen, die eine ganze Seite füllen. |
| Zuschnitt-Tabelle | Übernommen. Die R-Aufträge bekommen die Bandregel: Motiv im mittleren Drittel der Höhe, ruhige Ränder, damit es von 5:1 bis 4:3 geht. |
| V1 Versuche | Die Bilder zeigen nur den Aufbau vor dem Versuch. Die Aufträge 24, 27 und 28 werden umgeschrieben. |
| V5 leere Zustände | Nr. 5 für „keine Treffer“, Nr. 16 nur für die leeren Notizen. |
| Nebenbefund Kachelhöhen | Kommt in den Design-PR, der die Welt-Kacheln anfasst (BACKLOG). |
| Idee 1 `Schmuckbild` | Übernommen als Bauplan für den ersten Einbau-PR: Rahmenarten Band, Kachel und Marke im CSS, dazu ein Browser-Test gegen `contain` mit Rand. |
| Für meine Anleitung 1 und 2 | Kommen in `.claude/agents/design-pruefer.md` (nächster PR). |

### Neue Reihenfolge der Warteschlange (Higgsfield bis 17.12.2026, 23:54 Uhr deutscher Zeit)

1. Laufend: W29 (Tierwelt) und W30 (Zeitreise), danach W31 bis W34 nur als Vergleich.
2. **Probe je Rahmenart:** R19 (Band, mit Bandregel) und M10 (Stempel-Schildkröte als Freisteller, `background: transparent`). Erst danach die übrigen Aufträge mit derselben Regel.
3. R20, R21, R22.
4. E37 bis E41 (Motiv mittig, ruhiger Rand).
5. Labor: L46 bis L50, dann die sechs fehlenden (Tiefe, Erdbeben, Platten, Mond, Uhren, Sonnensystem; keine Schaubilder, beim Erdbeben keine Schäden).
6. Rucksack (Pass, Abschnitt „Überblick“) und Regenwald (Lebensraum-Paket).
7. M2, M5, M8, M9, M11, M12; Z13 bis Z17.
8. Stempel: zwei Bögen mit 7 Motiven, erst nach der Tabelle „Spiel → Stempel“.
9. V23 bis V28 (nur Aufbau), dann N51 bis N57.

## Was daraus wurde

- Einsatzplan: neu gefasst nach dieser Entscheidung, [zweite Fassung](2026-12-15-bildvorrat-einsatzplan.md).
- Für meine Anleitung 1: übernommen in `.claude/agents/design-pruefer.md`: „Bildplätze messen, nicht schätzen“
- Für meine Anleitung 2: übernommen in `.claude/agents/design-pruefer.md`: „Ausgeblendetes zählt nicht“
- Idee 1: übernommen in `docs/entwurf/2026-12-15-bildvorrat-einsatzplan.md`: „Drei Rahmenarten im CSS“; als Aufgabe für den ersten Einbau-PR auch in `BACKLOG.md`: „Baustein Schmuckbild“
- Idee 2: übernommen in `docs/entwurf/2026-12-15-bildvorrat-einsatzplan.md`: „Stempel je Spielthema, Labor und Reise“
