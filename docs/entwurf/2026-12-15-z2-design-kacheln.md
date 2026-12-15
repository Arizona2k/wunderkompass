<!-- Bericht des Helfers `design-pruefer` vom 15.12.2026 (Nachprüfung 2 zu PR #159), unverändert übernommen; Bilder und Messwerte lagen nur im Scratchpad und sind nicht im Repository. -->

# Design-Nachprüfung 2 zu PR #159 (Zeitreise Z2)

**Ergebnis: Fast bereit, aber noch nicht ganz.** Die Gesichter in „Dazu passt“ sind jetzt fast überall im Bild. Ein heller Rahmen ist nirgends mehr zu sehen. Vor dem Merge sollten drei kleine Punkte behoben werden: zwei Bildausschnitte (Hokusai, Murasaki) und eine Lücke beim Rollen nach „Die Erklärung anschauen“.

Ich habe 4302 (neu) gegen 4301 (alt) geprüft und immer nur einen Browser auf einmal laufen lassen. Im Repository habe ich nichts geändert und keinen Server gestartet oder beendet. Skripte und Bilder liegen unter `/tmp/claude-0/s/245646116875/scratchpad/z2/design-nach2/` (Bilder in `bilder/`). (Scratchpad)

Die Kontaktbögen sind aktuell. Sie entstanden um 12:10 bis 12:15 UTC, die letzte Änderung an `world-photos.json` und `karte.css` war um 11:29 UTC. Die Messwerte (`dazu-alle-<breite>.jsonl`) zeigen bei allen 29 neuen Kacheln `cover`, Innenabstand 0 und den erwarteten `focus`.

## Vor dem Merge beheben

**1. Hokusai („Die große Welle“, auf der Karte Cai Lun): am Handy mit einer Spalte schlechter als vorher.**
- Bei 320 bis 460 px zeigt die Kachel nur noch den Kamm der Welle und viel leeren, beigen Himmel.
- Der Fuji und die Boote fehlen. Vorher (alt) waren sie zu sehen.
- Ab 560 px ist das Bild wieder gut.
- Ich habe drei Lagen eingespielt (nur im Browser, nichts geändert):
  - Mit `focus: "50% 65%"` am Foto `hokusai-great-wave-jp1847` sind bei 320, 390, 430, 460, 560 und 1280 px Welle, Fuji und Boote zu sehen.
  - Mit 75 % auch, aber die Welle ist dann weniger zu sehen. Ich empfehle 65 %.
- Andere Plätze ändern sich dadurch nicht: Im Kartenkopf und auf der Startseite passt der Rahmen genau zum Bild, und in der Weltkachel ist nur seitlich Platz frei. Darum wirkt die senkrechte Lage dort nicht.
- Belege:
  - `bilder/probe-bogen-hokusai.png` (Spalten: wie jetzt, 65 %, 75 %) (Scratchpad)
  - `quer-katsushika_hokusai.png` (alt gegen neu, alle neun Breiten) (Scratchpad)

**2. Murasaki Shikibu (auf der Karte Gutenberg): Das Gesicht ist bei keiner Breite zu sehen.**
- Das Gesicht liegt im Bild oben links, bei etwa 21 % Höhe und 35 % Breite.
- In der Kachel liegt es genau unter dem Schild „Spätere Darstellung“ (links oben, etwa 10 bis 175 px breit) oder oberhalb des Ausschnitts. Das gilt bei 320 bis 1280 px.
- Alt war es genauso, das ist also nicht neu. Der Satz „jedes Gesicht ist im Bild“ stimmt so aber nicht.
- Vorschlag: `focus: "50% 0%"` für `murasaki-shikibu`.
  - Bei 390 bis 1280 px ist das Gesicht dann frei.
  - Bei 320 px ist es knapp unter dem Schild zu sehen; nur der Scheitel ist verdeckt.
  - Geprüft in 2-facher Vergrößerung: `bilder/murasaki-0-zoom.png`. (Scratchpad)
- Ein Schild unten links würde das Gesicht noch sicherer zeigen (`bilder/probe-bogen-murasaki.png`, rechte Spalten). Das trifft aber alle Kacheln mit Schild und müsste eigens geprüft werden. Darum nur die eine `focus`-Zeile. (Scratchpad)

**3. Titel nach „Die Erklärung anschauen“ kann hinter der unteren Leiste liegen.**
- Die neue Prüfung in `app/kern/karte/wissenskarte.tsx` sieht nur nach, ob der Titel im Fenster liegt (`r.bottom > innerHeight - 8`). Die feste Leiste (`--kern-leiste-hoehe: 64px`) rechnet sie nicht ab.
- Gemessen auf `history-ww2`, gleich in WebKit, Chromium und Firefox:
  - **390×760:** Der Titel liegt bei 705 bis 739 px, die Leiste beginnt bei rund 696 px. Die Seite rollt nicht (scrollY 0 → 0), und der Titel liegt ganz unter der Leiste. Sichtbar ist nur noch „Zeitreise · 1939–1945“ (`bilder/h760-unten.png`). (Scratchpad)
  - 390×780: Der Titel liegt bei 705 bis 739 px, die Leiste beginnt bei 716 px. Der Titel ist halb verdeckt, die Seite rollt nicht.
  - Betroffen sind bei 390 px Fensterhöhen von etwa 747 bis 802 px, bei 412 px etwa 722 bis 777 px. Das sind übliche Android-Höhen mit Adressleiste.
- Vorschlag: Als untere Grenze die Oberkante von `.kern-leiste` nehmen, wenn sie sichtbar ist, statt `innerHeight`. Gleiche Lücke in `restoreRouteView` (`app/hash-route.ts:69`, älterer Code): mitziehen oder ins BACKLOG.

## Feinschliff

- **Eiffelturm** (`focus 50% 45%`): Bei 320 bis 460 px zeigt die Kachel nur den Mittelteil des Turms, ohne Spitze und ohne Bögen. Alt war es ähnlich, also nicht schlechter. Ein Ausschnitt mit den Bögen unten wäre leichter zu erkennen; nicht geprobt. Beleg: `quer-eiffel-tower.png`. (Scratchpad)
- **Null im Kartenkopf:** Der Streifen in Papierfarbe rechts neben der oberen Zahlenreihe ist glatt und etwas dunkler als das echte Papier daneben. In voller Größe sieht man eine Kante (Firefox 320 px, etwa 10 px breit). Beleg: `bilder/null-rechts.png` (2-fach). Abhilfe wäre ein Füllton aus dem Mittel der Papierfarbe. (Scratchpad)

## Geprüft und in Ordnung

**Punkt 1, Kontaktbögen**
- Alle neun Breiten angesehen: 320 und 460 px jede Kachel in Originalgröße, 464, 768 und 1280 px als Raster, die übrigen über diese Eckfälle.
- Bei 460 px (Bild 428 × 120 px, der flachste Fall) sind Augen und Mund zu sehen bei: Mandela (Stirn knapp abgeschnitten), Leavitt, Bertha und Karl Benz, Mae Jemison, Darwin (Mund unter dem Bart), Tagore (Profil), Payne-Gaposchkin, Butler, al-Chwarizmi, Gutenberg, Meitner, Einstein, Armstrong, Berners-Lee, Mary Anning und Chien-Shiung Wu.
- Apollo 11: Der Helm ist ganz im Bild. Die Pinguinköpfe sind zu sehen.
- Gegenstände, die vorher ganz zu sehen waren, wirken nicht schlechter: Flugzeug (ganz), Steinwerkzeug (unten etwas angeschnitten, gut erkennbar), Schrifttafel (obere Hälfte), Timbuktu, Walhai, Blauwal, Seeadler.
- Null, Kompass und Web-Rechner kommen in der Liste der 29 ersten Kacheln nicht vor.
- Ein heller Rahmen ist bei keiner neuen Kachel geblieben.

**Wirkung der neuen `focus`-Werte an anderen Stellen**
- Weltkacheln (Chromium 320, 390 und 1280 px; Butler, Apollo, Mandela, Payne-Gaposchkin, Eiffelturm): Frei bleibt nur seitlich Platz, oben und unten 0 px. Die Lage ändert dort also nichts.
- Startmotiv (390 und 1280 px; Jemison, beide Benz, Darwin, al-Chwarizmi, Apollo 11, Eiffelturm): Der Rahmen passt genau zum Bild, frei 0 px. Keine Wirkung.

**Punkt 2, Westerplatte**
- Gemessen in WebKit mit echtem `tap`, dazu Chromium und Firefox; je ein Bild vor und nach dem Tippen.
- **844×390 quer:** Der Titel steht bei 169 bis 220 px, in der Mitte. Darüber steht „Zeitreise · 1939–1945“, darunter Einleitung, Vorlesen und Merken. Man sieht klar, wo man ist.
  - Gerollt wird in einem Sprung (Seite 380 → 633; die 380 kommen vom Rollen, das Playwright fürs Tippen macht).
  - Das Foto liegt oberhalb, das ist in Ordnung.
  - Bild: `bilder/heikel-webkit-4302-history-ww2-q844-nach.png` (Scratchpad)
  - Das Profil „iPhone 13 landscape“ (750×342) ergibt dasselbe, Titel bei 113 px.
- **390×664 (iPhone 13):** Die Seite rollt um 423 px, der Titel steht bei 282 px. Darüber ist das Ende der Bildunterschrift zu sehen, darunter „Rate mal!“. Bild: `…-hoch664-nach.png` (Scratchpad)
- **390×844:** Kein Rollen, der Titel steht bei 705 bis 739 px, über der Leiste (ab 780 px). Foto und Titel sind beide zu sehen. Bild: `…-hoch-nach.png` (Scratchpad)
- **1280×800:** Kein Rollen, der Titel steht bei 387 px. Bild: `…-desk-nach.png` (Scratchpad)
- In allen Fällen gilt:
  - Der Fokus liegt auf `H1#world-topic-title`. Alt lag er auf BODY.
  - Es gibt keinen sichtbaren Rahmen (`:focus-visible` false, keine Kontur, kein Schatten).
  - Gerollt wird höchstens einmal und sofort, ohne Ruckeln.
  - In WebKit klebt nach dem Tippen `:hover` an `rate-mal-kopf` bzw. am H1, aber ohne sichtbaren Stil.

**Punkt 3, Bildkopf**
- Null bei 320 px, in Chromium, Firefox und WebKit:
  - Rand oben 46 px (mit Schild „Historischer Druck“), seitlich 14 px.
  - Bild 264 × 156 px, `contain`, nichts beschnitten.
  - Das Schild (10 bis 38 px) liegt über dem Rand, nicht über den Zahlen.
- Flugzeug bei 1440 px: Rand 14 px ringsum, Bild 474 × 254 px, nichts beschnitten.
- Gegenproben:
  - Null bei 390 px: 46/14 px.
  - Flugzeug bei 320 px: 14 px.
- Bilder: `bilder/kopf-firefox-history-zero-320.png`, `bilder/kopf-chromium-invention-airplane-1440.png`; Messwerte in `kopf.jsonl`. (Scratchpad)

## Nicht geprüft

- Echte Geräte und Bildschirmleser.
- Tagesentdeckung und Wissensspur mit den neuen `focus`-Werten.
- Große Schrift.
- Andere heikle Karten mit Foto außer dem Zweiten Weltkrieg.
- Die „Dazu passt“-Kacheln nur in Chromium (aus den Kontaktbögen).

## Für meine Anleitung

1. Ein Kennwort-Schild in der „Dazu passt“-Kachel liegt oben links über dem Bild. Bei jedem Bild mit Schild prüfen, ob das Gesicht oder das Hauptmotiv darunter liegt. Das betraf Murasaki bei allen Breiten; der Kontaktbogen zeigte es, aber nur beim Blick auf genau diese Ecke.
2. Bei „Titel steht im Fenster“ immer auch eine Fensterhöhe messen, bei der der Titel knapp über dem Fensterrand, aber hinter der festen Leiste liegt (z. B. 390×760). Die Prüfungen nehmen sonst `innerHeight` und übersehen die 64 px der Leiste.

## Ideen

1. **Gemeinsame Hilfe „ist im sichtbaren Bereich“**, die die untere Leiste und die Schutzränder abzieht, für `wissenskarte.tsx`, `restoreRouteView` und den Weg in die Reisen (`app/hash-route.ts:65`). So landet der Titel nach dem Antippen nie unsichtbar hinter der Leiste, und ein Kind muss nicht suchen, wo die Erklärung beginnt. Anlass: Befund 3.
2. **Lage je Bild für alle Bilder, nicht nur für Porträts:** Bei Kunstwerken und Landschaften (Hokusai, Eiffelturm) liegt das Wichtige oft unten, ein Ansatz oben schneidet es weg. Eine kurze Liste „Hauptmotiv unten“ im Kontaktbogen-Skript, die mit 65 bis 85 % geprobt wird, würde helfen: Das Kind sähe in der Kachel den Fuji und nicht nur Himmel. Anlass: Befund 1.

## Was daraus wurde

Entschieden von Claude am 15.12.2026, im selben PR #159.

| Vorschlag | Entscheidung |
|---|---|
| Befund 1, Hokusai | behoben: `focus` „50% 65%“ für `hokusai-great-wave-jp1847` in `app/world-photos.json`, Kommentar in `app/kern/karte/karte.css` |
| Befund 2, Murasaki | behoben: `focus` „50% 0%“ für `murasaki-shikibu` in `app/world-photos.json` |
| Befund 3, Titel hinter der Leiste | behoben in `app/kern/karte/wissenskarte.tsx` (zieht `scroll-padding-bottom` ab wie `app/kern/spiel-fokus.ts`); `tests/browser/wissenskarte.mjs` misst jetzt auch bei 390×760 gegen die Oberkante der Leiste; Zeile in `docs/fehler-nicht-wiederholen.md`. `restoreRouteView` und `returnGuideFocus` kommen in den Design-PR „Titel am Handy höher“ (`BACKLOG.md`, PR #159, (j)) |
| Feinschliff Eiffelturm und Null-Kopf | ins BACKLOG übernommen in `BACKLOG.md`: „Feinschliff Kacheln“ |
| Für meine Anleitung 1 | übernommen in `.claude/agents/design-pruefer.md`: „Schild und Hauptmotiv“ |
| Für meine Anleitung 2 | übernommen in `.claude/agents/design-pruefer.md`: „über der Leiste“ |
| Idee 1 | ins BACKLOG übernommen in `BACKLOG.md`: „Sichtbar heißt über der Leiste, auf allen Wegen“ |
| Idee 2 | übernommen in `.claude/agents/design-pruefer.md`: „65 bis 85 %“ |
