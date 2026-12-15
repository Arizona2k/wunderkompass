# Entwurf: Titel am Handy über dem Foto, Rollwege über der Leiste (15.12.2026)

Kleiner Design-PR nach PR #159, gebündelt mit zwei kleinen Inhalten (Wunsch des Nutzers vom 15.12.2026, 14:37 Uhr: Design, Verbesserungen und Inhalte gemischt, in Schritten, wie Claude es für richtig hält). Grundlage: `BACKLOG.md`, Bilder-Strang, „Aus den Prüfungen von PR #159“, Punkte (d) und (j); [Rollwege-Bericht](2026-12-15-titel-handy-rollwege.md) des `code-pruefer`; [Spieltest Z2](2026-12-15-z2-spieltest.md), Befund 1; Bilder des Nutzers vom 15.12.2026 ([Sammlung](2026-12-15-nutzer-screenshots-start-breit.md)).

## Das Problem

- Am Handy steht der Kartentitel erst unter Foto, Bildtext und Nachweis: bei 390 × 664 px bei 706 px, also unter dem ersten Bildschirm (35 von 110 Fotokarten).
- Kommt ein Kind aus der App auf eine Karte (Startseite, Suche, „Dazu passt“), rollt `app/hash-route.ts` den Titel in die Mitte. Dann ist das Foto weg (Spieltest: 355 bis 493 px gerollt).
- Drei Stellen prüfen „sichtbar“ nur gegen die Fensterhöhe und vergessen die feste Leiste unten (`restoreRouteView`, `returnGuideFocus`; in PR #159 nur an der Zustimmung auf heiklen Karten behoben).
- „Zurück“ nach einem Wissenslink in „Mehr erfahren“ verliert die Lesestelle (Rollwege W1).

## Entscheidungen

1. **Titel über dem Bild, unter 900 px.** Reihenfolge im Kartenkopf: Weltzeile („Zeitreise · 9. November 1989“) und Titel, dann Bild mit Bildtext und Nachweis, dann Einleitung, „Gelernt“ und die Knöpfe. Die Reihenfolge im Code ist dieselbe, Vorlesen und Tastatur folgen ihr. Ab 900 px bleibt das Bild rechts neben dem Text, wie heute (Raster mit Flächen statt `order`).
   - Probe im Nebenordner (390 × 664): Titel bei 186 statt 706 px, das Foto beginnt bei 271 px und ist im ersten Bildschirm zu sehen; bei 1280 px unverändert (Titel 346 statt 350 px).
   - Verworfen: die Bildunterschrift am Handy auf eine Zeile kürzen. Sie ist Lerninhalt (geprüfte Bildtexte); weggeklappt würde sie seltener gelesen. Verworfen auch: Titel auf das Foto legen. Kontrast auf jedem Foto und bei ganz sichtbaren Bildern (Schaubilder, Handschriften) wäre nicht verlässlich.
2. **Karten ohne Foto:** Die Motivkachel im Kopf zeigte den Titel ein zweites Mal, jetzt direkt unter dem echten Titel. Im Kopf zeigt sie nur Weltfarbe und Weltzeichen, flacher (140 statt 200 bis 260 px); in Kacheln bleibt der Titel. So kommt „Rate mal!“ am Handy früher. Später kann dort ein Weltbild aus dem Bildvorrat stehen (KI-Illustration, gekennzeichnet).
3. **Gemeinsame Hilfe „sichtbar heißt über der Leiste“** in `app/kern/sichtbar.ts` (geplant): sichtbarer Bereich (oben `scroll-padding-top`, unten Fensterhöhe minus `scroll-padding-bottom`), „steht im Bild“ und „Fokus ins Bild“ (Fokus ohne Rollen, Rollen nur bei Bedarf, immer sofort). Nutzer: `restoreRouteView` (Knopf, Reisetitel, Kartentitel, zu hoher Knopf), `returnGuideFocus`, die Zustimmung in `app/kern/karte/wissenskarte.tsx` und `app/kern/spiel-fokus.ts`. Am Rechner und ab 768 px ist der Abzug 0, dort ändert sich nichts.
4. **Ankunft am Kartentitel:** Muss gerollt werden, steht der Titel oben (`start`, mit Abstand), nicht in der Mitte: Das Foto steht jetzt darunter und bleibt so im Bild. Meist rollt mit Entscheidung 1 gar nichts mehr, weil der Titel schon im ersten Bildschirm steht. Damit kommen direkter Link, Weg aus der App und erste Karte aus der Weltliste am selben Bild an (Rollwege W2, ohne die drei Herstellwege umzubauen).
5. **Zurück nach einem Wissenslink** (W1): Die Wissenslinks in „Mehr erfahren“ bekommen einen Merker und nehmen vorher den Fokus, wie die Kacheln in „Dazu passt“. Ist eine Lesestelle gemerkt und fehlt der Knopf, rollt `restoreRouteView` nicht mehr zum Titel.
6. **Aufräumen:** Das tote Attribut `data-focus-at-heading` (K1) fällt weg. Der Unit-Test `tests/route-view-restore.test.mjs` bekommt Ersatz für `getComputedStyle` und `documentElement` (W3). Eine Sperrklinke meldet künftig jedes `innerHeight` neben `getBoundingClientRect` in `app/` außerhalb der Hilfe (Rollwege, Idee 2): Die Lücke kam schon dreimal vor.
7. **Fuß der Startseite:** Offline-Teil auf jeder Breite in der Mitte, Text darüber, die Knöpfe („Für offline vorbereiten“, „Auf dem Gerät installieren“) nebeneinander darunter; vorher standen am Rechner drei Ausrichtungen untereinander (Bilder des Nutzers).
8. **Inhalte im selben PR:** das UNO-Bild (Briefmarke von 1945, [Recherche](2026-12-15-uno-ersatz-recherche.md)) und ein Satz, der auf der GPS-Karte erklärt, wofür GPS gut ist; beides geht vorher durch die Textrunde (`karten-autor`, dann `fakten-pruefer` und `kinder-redaktion`).

## Nicht in diesem PR (bleibt im BACKLOG)

- Ein Herstellweg je Adresse statt drei für die Karte (Rollwege, Idee 1): größerer Umbau; mit Entscheidung 4 sehen alle Wege schon dasselbe.
- `focus()` ohne `preventScroll` an 13 Stellen (K3, Firefox beachtet dort die Leiste nicht): nicht gemessen, eigener Punkt.
- Nachweiszeile am Handy zuklappen (PR #157, (c)).
- Z3 und Z4 (17 Bilder): eigener PR, zusammen mit dem Design-Schritt Startseite.

## Alle Wege (nach dem Rollwege-Bericht, Abschnitt 1)

| Weg | Heute | Danach |
|---|---|---|
| Direkter Link, Lesezeichen, Neuladen | oben, Titel oft unter dem ersten Bildschirm | oben, Titel und Fotoanfang im Bild |
| Aus der App (Start, Suche, Wissensbuch, Reise, Globus, Pass, „Dazu passt“, „Weiter zu …“, normaler Link) | Titel in der Mitte, Foto weggerollt | Titel steht schon im Bild, nichts rollt |
| Erste Karte aus der Weltliste | oben | oben (unverändert) |
| Zurück mit Merker | Lesestelle, Knopf darf hinter der Leiste liegen | Lesestelle, Knopf über der Leiste |
| Zurück ohne Merker (Wissenslink, Pass, „Für Eltern“) | springt zum Titel | Lesestelle bleibt |
| Heikle Karte nach Zustimmung | Titel über der Leiste (PR #159) | gleich, über die gemeinsame Hilfe |
| Eingebettete Karte (`#world/route/<id>`) | Stationstitel in der Mitte, Foto weg | Stationstitel oben, Foto darunter im Bild |
| Stufenwechsel | keine neue Adresse | unverändert |
| Dialog schließen (Hilfe, Eltern, Pass) | Öffner kann hinter der Leiste liegen | Öffner über der Leiste |
| Alte Links (`#news/...`), unbekannte IDs, Offline | Startseite bzw. keine Karte | unverändert |

## Prüfen

- Neue Schritte in `wissenskarte`: Ankunft über die App (Suche oder Kachel, nicht `goto`) bei 390 × 664: Titel mit Fokus über der Leiste, Oberkante des Fotos im Bild; Gegenprobe `center` statt `start` muss rot werden. Zurück nach einem Wissenslink: Lesestelle ±8 px. `dazuPasstZurueck` misst gegen die Oberkante der Leiste statt gegen die Fensterhöhe.
- `returnGuideFocus`: „Für Eltern“ so gerollt, dass der Knopf hinter der Leiste liegt; mit Tastatur öffnen, mit `dialogSchliessen` schließen, dann über der Leiste.
- Bestehende Lage- und Fokus-Tests bleiben grün: `kern-huelle` (`zurueckNachLeiste`, `zurueckOhneFokus`), `heikleKarteFragtVorher`, `components`, `journeys`, `engine-journeys`, `audit-ui`; dazu Stilvergleich gegen `test-live` und `umbruch-karten`.
- Helfer: `design-pruefer` (Kopf bei 320 bis 1440 px, mit und ohne Foto, Motivkachel, Fuß), `code-pruefer` (Hilfe, alle Rollwege), `spieltester` (Kind 7 Jahre mit Handy: über Suche und Startseite auf Karten, Zurück), `schluss-pruefer`.
