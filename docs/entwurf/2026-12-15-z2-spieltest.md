# Spieltest Z2 (PR #159): Zeitreise-Karten mit Bild am Handy

Stand: 15.12.2026. Helfer: `spieltester` (sonnet / high). Rolle: neunjähriges Kind allein am iPhone 13 (WebKit, 390 × 664 px, `devices['iPhone 13']`), Ziel: in der Zeitreise die neuen Bildkarten finden, die Erklärung ansehen und je eine Frage beantworten. Stand der Seite: Kopie von `dist` zu Commit `2a632ba7`, lokal auf Port 4303. Kein Kindertest.

## Ergebnis

Ziel erreicht, keine Sackgasse, keine Meldungen in der Konsole. Nach „Die Erklärung anschauen“ (heikle Karte) bleibt die Seite stehen und der Fokus liegt auf dem Kartentitel (Scroll 0), wie in PR #159 gewollt.

## Befunde

1. **Foto beim Öffnen weggerollt** (laut Helfer „vor dem Merge beheben“). Öffnet man eine Karte mit Foto, rollt die Seite zum Titel, und das Foto liegt meist schon oberhalb des Bildschirms. Gemessene Rollhöhe beim Ankommen: Kompass 355, Web 416, Mauerfall 441, ISS 390, Null 422, Webb 493, Ibn Sina 423 px; das Foto liegt bei 154 bis 414 px. Ursache: `app/hash-route.ts` ruft `scrollIntoView({block:'center'})`, wenn der Titel nicht ganz im Fenster steht. Das war vorher schon so (alter Stand: al-Chwarizmi 442 px); mit PR #159 trifft es 16 Zeitreise-Karten mehr.
2. **Ibn-Sina-Frage auf Entdecker zu schwer:** Die Frage nach der Winchester-Handschrift setzt Wissen voraus, das die Karte nicht gibt.
3. **Ratemuster und zu leichte Fragen:** Das Jahr des Mauerfalls steht schon im Kartenkopf; bei ISS, Zweitem Weltkrieg und Webb verraten Quatsch-Antworten die richtige; die Null-Frage „8 + 0“ hat keinen Bezug zum Bild; die Web-Frage ist für Kleine zu abstrakt.
4. **Feinschliff:**
   - Suche „Null“ zeigt die Null-Karte erst auf Platz 5.
   - „Stellenwertsystem“ in der Rückmeldung ist ein Fachwort ohne Erklärung.
   - „or“ (in der Bakhshali-Handschrift) wird nur im Alt-Text erklärt; Scan-Streifen am Rand.
   - Fotos wirken bei dreifacher Dichte weich, weil `naturalWidth` nur 350 meldet. Nachgemessen (Claude): Die Dateien `…-960.webp` von Kompass, ISS und Null sind 960 px breit. Bei `srcset` mit Breitenangaben meldet der Browser als `naturalWidth` die Breite aus `sizes` (hier `100vw - 40px` = 350 px), nicht die der Datei. Angezeigt werden 362 px, bei dreifacher Dichte also 2,65 Bildpunkte je Punkt: kein Befund.
   - Tippfläche „Bildquelle & Bearbeitung“ nur 38 px hoch (älter als dieser PR).
   - „50 Millionen“ auf der Karte zum Zweiten Weltkrieg (Zahl für Kinder ohne Einordnung).
   - Neuladen springt wieder an die Ankunftsstelle.
   - Der Platzhalterkopf ohne Foto wiederholt den Titel (älter als dieser PR).

## Ideen

1. Fragen zum Bild stellen (Null: „Wie sah die Null hier aus?“, ISS: „Was schwebt da?“), damit das neue Foto auch zum Ausprobieren dient.
2. Im Eintrag von „Was ist neu?“ einen Knopf „Zur Zeitreise“ anbieten.

## Für meine Anleitung

1. `devices['iPhone 13']` hat `deviceScaleFactor` 3; das Suchfeld findet man über `getByPlaceholder('Wonach suchst du?')`; Karten in Listen sind Knöpfe „Entdecken“.
2. Die Ankunftsstelle messen, bevor man `scrollTo(0,0)` aufruft; Antworten nach ihrem Text wählen, nicht nach dem Buchstaben.

## Was daraus wurde

- Befund 1 (Foto beim Öffnen weggerollt): nicht in PR #159. Das Rollen ist älter als dieser PR und betrifft alle Karten; eine Änderung in `app/hash-route.ts` geht mit den Routen-Tests einher. Die Messwerte stehen im BACKLOG beim Punkt „Titel am Handy höher“ (Aus den Prüfungen von PR #159, (d)); beides zusammen kommt als eigener kleiner Design-PR vor 3b1.
- Befund 2 (Ibn-Sina-Frage) und Befund 3 (Ratemuster, leichte Fragen): BACKLOG, Aus den Prüfungen von PR #159, (g), für die nächste Textrunde der Zeitreise mit dem `stufen-pruefer`.
- Befund 4 (Feinschliff): Suche „Null“, „Stellenwertsystem“ und „50 Millionen“ in BACKLOG (g). „or“ im Bild: bleibt, denn es steht im Druck von 1887, und die geprüfte Bildunterschrift lenkt den Blick auf den Punkt; Naht und Streifen im Null-Bild stehen schon in BACKLOG (b). Weiche Fotos: kein Befund (nachgemessen, siehe oben). Tippfläche 38 px und Platzhalterkopf: schon im BACKLOG (Rest der Design-Prüfung des Bilder-Strangs; Kartenkopf in 3b1). Neuladen springt zur Ankunftsstelle: gehört zu Befund 1.
- Idee 1 (Fragen zum Bild): BACKLOG (g), dieselbe Textrunde.
- Idee 2 (Knopf „Zur Zeitreise“ in „Was ist neu?“): steht schon im BACKLOG (Design-Prüfung PR #156, (e): „Was ist neu?“ mit Sprung zur Karte).
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/spieltester.md`: „Suche: Auf der Startseite ist das Suchfeld ein Knopf“ (in PR #160 berichtigt: Treffer sind keine Knöpfe zum Entdecken) und „macht jedes Bild dreimal so groß“.
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/spieltester.md`: „Antworten wählst du nach ihrem Text“. Dazu aus der Nachmessung: „Ob ein Foto scharf genug ist“.
