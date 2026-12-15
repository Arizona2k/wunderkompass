# Design-Prüfung PR #159 (Zeitreise Z2: Bilder, Bildkopf passt sich an)

Helfer: `design-pruefer` (opus/high), 15.12.2026, auf Stand `26aa4286`, in Chromium, Firefox und WebKit (dazu WebKit „iPhone 13“). Bericht wörtlich, unten „Was daraus wurde“. Bilder und Messwerte lagen im Scratchpad des Chats und sind nicht im Repository.


Ich habe Commit 26aa4286 gegen den neuen Server (4302) und den alten (4301) geprüft. Gemessen habe ich in Chromium, Firefox und WebKit, dazu WebKit mit dem Profil „iPhone 13“ (390×664) und echtem `tap`. Dateien habe ich nicht geändert. Alle Bilder und Messdaten liegen unter `/tmp/claude-0/s/245646116875/scratchpad/z2/design/` (Bilder im Unterordner `bilder/`, Messwerte in `mess-*.jsonl`, `sprung-*.jsonl`, `kacheln-neu.jsonl`, `alle-390.jsonl`).

### Gesamteindruck je Breite
- **320 px:** Die acht Fotos sind scharf und sinnvoll beschnitten, der Null-Punkt ist auch in Originalgröße gut zu sehen. Der Titel steht aber bei sieben der acht Karten unter dem ersten Bildschirm, bei Webb erst bei 832 px (Ansicht 640 px hoch).
- **390 px (iPhone 13):** wie bei 320 px. Webb hat unter allen 110 Fotokarten den am tiefsten stehenden Titel (782 px bei 664 px Ansicht).
- **768 px:** Die Fotos füllen den Rahmen. Das Null-Bild klebt rechts am Rand, links bleiben 184 px leer.
- **1280 / 1440 px:** Zwei Spalten, ruhig. Die contain-Rahmen sind jetzt passend niedriger (Flugzeug 360 → 282 px), nichts ist abgeschnitten.

### Befunde

**Blockierend:** keine.

**Vor dem Merge beheben**

1. **Firefox: Seite springt beim Laden (betrifft alle breiten contain-Bilder).**
   - Gemessen mit festgehaltenen Bildern, Sprung des Titels nach der Freigabe:
     - 320 px: Null +43, Hokusai +41, Flugzeug +13, Steinwerkzeug +13, Kompass +9, Web +7.
     - 1280 px: +5 bis +21.
     - Chromium und WebKit: 0 (`sprung-*.jsonl`).
   - Ursache: Firefox rechnet das Seitenverhältnis aus `width`/`height` vor dem Laden auf den Rahmen samt Innenabstand (292 × 567/960 = 172,5 px), nach dem Laden auf das Bild ohne Innenabstand. Der Kommentar in `app/kern/karte/karte.css` („Kein Sprung beim Laden … gilt für das Bild ohne Rand“) stimmt darum nur für Chromium und WebKit.
   - Nachgestellt an einer Probeseite (`ff-probe.mjs`):
     - Fassung des PR in Firefox: vorher 172,5 px, nachher 183,9 px.
     - Höhe über `container-type: inline-size` am `.world-photo` und `height: calc((100cqw - 28px) * var(--foto-h) / var(--foto-b) + 28px)` am Bild: in allen drei Engines vorher und nachher 183,9 px. `--foto-b` und `--foto-h` setzt `fotoMasse` in `app/world-media.tsx` schon heute.
   - Vorschlag: so umbauen (mit Kennwort-Schild 60 px statt 28 px abziehen). Dazu einen contain-Fall in `LADEN_FAELLE` (`tests/browser/kern-huelle.mjs`) aufnehmen, z. B. „Null-Karte 320“. Heute misst dort nur der Eisbär, ein Foto ohne contain; deshalb sieht es keine Suite.

2. **UNO-Foto: Iran und Israel stehen groß in der Mitte.**
   - Bilder:
     - `bilder/acht-neu-history-un-320-kopf.png`
     - `bilder/start-history-un-390.png`
     - `bilder/dazu-neu-history-september11-320.png`
   - Die Reihe ist alphabetisch (Indien, Iran, Irak, Irland, Israel, Italien, Jamaika). Bei jedem Ausschnitt sind aber die israelische und die iranische Flagge die größten.
   - Das Foto zeigt sich mehrfach:
     - als neues Startmotiv („Warum wurde die UNO gegründet?“, Hauptbild der Startseite);
     - als „Dazu passt“-Kachel bei Mandela und dem Zweiten Weltkrieg;
     - als „Dazu passt“-Kachel auf der heiklen Karte zum 11. September. Dort steht direkt unter den Flaggen: „… verhindern, dass Terroristen Geld bekommen.“ Das können Eltern leicht als Aussage lesen.
   - Ein anderer `focus` hilft nicht: Die „Dazu passt“-Kachel schneidet nur oben und unten ab.
   - Vorschlag: ein anderes freies Bild ohne einzelne Nationalflagge im Mittelpunkt, z. B. die UNO-Flagge vor dem Hauptgebäude, die Generalversammlung oder eine weite Aufnahme der ganzen Flaggenreihe, in der keine Flagge heraussticht. Auftrag an `bild-recherche`.

3. **Null-Karte: `focus: "100% 50%"` schiebt das ganze Bild nach rechts.**
   - Bild: `bilder/acht-neu-history-zero-768-kopf.png`.
   - Bei contain wirkt `object-position` als Ausrichtung. Von 600 bis etwa 1000 px (Tablet hochkant) klebt das Bild deshalb am rechten Rand, links bleiben 184 px leer. Bei 1280 px fällt es nicht auf.
   - Es ist das einzige contain-Foto mit Fokus außerhalb der Mitte.
   - Nach meinen Messungen braucht keine Kachel den Fokus: Die Welt-Kachel zeigt contain, die „Dazu passt“-Kachel schneidet nur senkrecht.
   - Vorschlag: `focus` streichen. Wird er für einen anderen Platz gebraucht, im großen Kopf für contain mittig ausrichten.

4. **Webb: Bildunterschrift zu lang fürs Handy (223 Zeichen).**
   - Bilder: `bilder/iphone-history-webb.png`, `bilder/acht-neu-history-webb-320-kopf.png`.
   - Bei 390×664 ist das der tiefste Titel aller 110 Fotokarten (782 px; Mittelwert 622 px). Bei 320 px nimmt die Unterschrift sechs Zeilen ein, dazu zwei Zeilen englischer Nachweis.
   - Vorschlag (rund 150 Zeichen, Inhalt bleibt): „Diese Wolke aus Gas und Staub hat ein sterbender Stern ins All geblasen. Es ist nicht der helle Stern in der Mitte, sondern sein schwacher Nachbar.“ Bitte über `kinder-redaktion`; die Aussage selbst prüft `fakten-pruefer`.
   - Der Zweite Weltkrieg (189 Zeichen, Titel bei 705 px auf dem iPhone) ist vertretbar.

**Später / Feinschliff**

5. **Kompass:**
   - Bilder: `bilder/acht-neu-history-compass-320-kopf.png`, `bilder/acht-neu-history-compass-1280-kopf.png`.
   - Das Museumsschild „4“ stört bei 320 px kaum (etwa 15 px groß). Bei 1280 px und im Startmotiv (553 px breit) fällt es auf.
   - Wichtiger: Die Nadel, um die es auf der Karte geht („die Nadel im Kompass“), ist bei 320 px nur etwa 40 px lang und kaum 1 px dick. Das Foto ist weich und rauscht, oben liegt ein leerer Streifen vom Regal.
   - Vorschlag: Ausschnitt nur auf die Dose aus dem Commons-Original. Das nimmt „4“, Deckel und Regalkante weg und macht die Nadel gut doppelt so groß. Im Bearbeitungstext vermerken.
6. **Null-Bild groß:**
   - Bilder: `bilder/start-history-zero-1280.png`, `/home/user/wunderkompass/public/world/history/bakhshali-zahlzeichen-hoernle-960.webp`.
   - Die Naht zwischen den beiden Zeilen (anderer Papierton) und der einfarbige Füllstreifen rechts der oberen Zeile sind ab etwa 450 px Bildbreite sichtbar.
   - Vorschlag: beide Zeilen auf gleiche Breite schneiden statt auffüllen.
   - Das englische „or“ im Druck erklärt niemand; das ist ein Punkt für die `kinder-redaktion`.
7. **Berliner Mauer:** Die Unterschrift beginnt mit „Das Brandenburger Tor im Dezember.“, ohne Jahr; die Karte nennt den 9. November. Vorschlag: „im Dezember 1989“.
8. **Webb-Kennwort:** Es ist das erste Kennwort-Schild auf einem Foto ohne contain; das Schild liegt 38 px über dem Bild. Hier harmlos, weil darunter dunkler Himmel ist. Die Regel vom 24.11. („Schild nicht über dem Bild“) gilt aber nur für contain. Bei künftigen Fotos mit Kennwort und `cover` bitte jedes Mal ansehen.
9. **Schon vor dem PR (Kein Bestandsschutz):** Nach dem Tippen auf „Die Erklärung anschauen“ landet der Fokus auf `BODY`, weil der Knopf sich selbst entfernt (gemessen in WebKit, iPhone 13). Das ist dieselbe Lehre wie beim Memory („Knopf nimmt sich mit seinem Klick selbst weg“). Vorschlag: Fokus vorher auf den Kartentitel setzen. Der Code in `app/kern/karte/wissenskarte.tsx` ist im PR unverändert.

### Deine Fragen
- **Westerplatte auf der Kachel einer heiklen Karte:** passt.
  - Bilder: `bilder/raster-neu-s3-1280.png`, `bilder/kachel-neu-ww2-320.png`, `bilder/dazu-neu-history-holocaust-430.png`.
  - Ruhiges Denkmal und Stelen, keine Menschen, keine Waffen. Das passt zum Satz „keine erschreckenden Bilder“ im Hinweis davor.
  - Auch als „Dazu passt“-Kachel auf der Holocaust-Karte wirkt es ruhig.
  - Die Unterschrift lenkt den Blick richtig auf das Denkmal. Das Denkmal ist bei 320 px ganz im Bild, ebenso im „Dazu passt“-Ausschnitt bei 320 bis 430 px.
- **Flaggen:** nicht neutral genug, siehe Befund 2.
- **Kompass-„4“:** stört am Handy nicht. Ein Zuschnitt lohnt sich trotzdem wegen der Nadel, siehe Befund 5.
- **Stichprobe contain, alt gegen neu:**
  - Umfang: 16 Karten aus vier Welten (Tiere, Zeitreise, Köpfe, Erfindungen und Bauwerke) bei 320, 390, 768, 1280 und 1440 px, also 80 Fälle in Chromium.
  - Die gezeichnete Bildgröße ist in allen 80 Fällen gleich (±1 px). Es fielen nur leere Streifen weg (bis 90 px), der Titel rückt entsprechend höher.
  - Das Kennwort-Schild endet immer 8 px über dem Bild (Hokusai vorher 19 px).
  - Kein Überlauf, in Firefox und WebKit nach dem Laden dieselben Maße.
  - Hochformate bleiben unverändert (min/max greift richtig). Bilder: `bilder/probe-alt-*` und `bilder/probe-neu-*`.
  - Nach meiner Zählung haben 52 Karten in `app/world-catalog.json` ein `image` mit `fit: contain`, nicht 54.

### Was gut ist
- Der Rahmen in eigener Höhe nimmt bis zu 90 px leeren Rand weg (Steinwerkzeug, Flugzeug, Adler), ohne ein Bild zu verkleinern.
- Das Null-Bild in zwei Zeilen funktioniert: Punkt und „0“ sind bei 320 px in Originalgröße klar zu sehen.
- Die ISS-Orangen und der Webb-Nebel sind starke Bilder. Die Ausschnitte von ISS (Gesichter) und Berliner Mauer (Tor und Menschenmenge) sitzen in Kopf und Kachel.
- „Was ist neu?“ stimmt: 17 der 34 Zeitreise-Karten haben ein Bild.

### Nicht geprüft
- Echte Geräte, Bildschirmleser.
- „Bewegung reduzieren“ und Tastaturfokus nur am Rand (siehe Befund 9).
- Große Schrift nur über die CI-Suiten, nicht selbst.
- Das Startmotiv in WebKit (dort nur Chromium) und die Tagesentdeckung.
- Die Tierspiele sind nicht betroffen (keine Tierkarte im PR).

### Ideen
1. **Titel am Handy höher:** Bei 390×664 steht der Kartentitel bei 35 von 110 Fotokarten unter dem ersten Bildschirm, weil die ganze Bildunterschrift davor steht (`alle-390.jsonl`). Bis 600 px könnte die Unterschrift auf eine Zeile mit „mehr“ verkürzt werden, oder Titel und Einordnung stehen über dem Foto. So sieht das Kind sofort, worum es geht.
2. **Neutralitätsregel für `bild-recherche`:** keine einzeln erkennbaren Nationalflaggen, Parteien oder religiösen Zeichen im Mittelpunkt. Außerdem jeden Platz eines neuen Fotos mit dem Text daneben ansehen (Anlass: UNO-Flaggen über „Terroristen“ auf der Karte zum 11. September).

### Für meine Anleitung
1. **Firefox-Ladesprung:** Bei CSS, das sich auf das Seitenverhältnis aus `width`/`height` verlässt und dazu Innenabstand am Bild hat, den Ladesprung eigens in Firefox messen. Firefox rechnet vor dem Laden auf den Rahmen samt Innenabstand; Chromium und WebKit zeigen das nicht.
2. **Weltenansichten seitenweise:** Nicht nur `#world/people`, alle Weltenansichten zeigen 12 Kacheln je Seite (`#world/history`: Zweiter Weltkrieg auf Seite 3, über „Nächste Seite“). Beim Punkt „Neues Foto für eine Karte“ ergänzen: den Text neben dem Foto an jedem Platz mitlesen, besonders auf heiklen Karten.

## Was daraus wurde

- Befund 1 (Firefox-Ladesprung): behoben in `app/kern/karte/karte.css`: Die Höhe ganz sichtbarer Bilder im Kartenkopf steht vor dem Laden fest (`container-type: inline-size`, Rechnung aus `--foto-b` und `--foto-h`, mit Kennwort 60 px statt 28 px). Neue Fälle „Null-Karte 320“ und „Flugzeug-Karte 1440“ in `LADEN_FAELLE` (`tests/browser/kern-huelle.mjs`), in allen drei Engines gemessen. Der Sprung-Test allein reicht nicht: Fällt eine der beiden Höhenregeln weg, gilt die feste Kopfhöhe (260 bzw. 360 px), es springt nichts, aber oben und unten bleibt leerer Rand. Darum misst `rahmenWieBild` bei beiden Fällen nach dem Laden, dass der Rahmen so hoch ist wie Bild und Innenabstand (Gegenproben in der Code-Nachprüfung, Frage 2). Eine frühere Fassung dieses Absatzes gab als Grund an, bei 1440 px decke die Höchsthöhe die Rechnung; das stimmte nicht (das Flugzeug ist dort 282 px hoch, unter 360).
- Befund 2 (UNO-Flaggen): Das UNO-Foto ist aus dem PR genommen; die Karte zeigt bis zum Ersatz wieder ihr Motiv. Ersatz ohne Nationalflagge im Mittelpunkt mit Z3/Z4 (BACKLOG, Bilder-Strang).
- Befund 3 (`focus` der Null): gestrichen in `app/world-photos.json`.
- Befund 4 (Webb zu lang): Bildunterschrift über die Textrunde auf 179 Zeichen gekürzt ([Prüfung](2026-12-15-bildtexte-z2-nachtrag-pruefung.md)).
- Befund 5 (Kompass-Ausschnitt) und Befund 6 (Naht und Füllstreifen der Null): BACKLOG, Bilder-Strang. Das „or“ erklärt jetzt der Alt-Text.
- Befund 7 (Mauer „Dezember 1989“): nicht übernommen. Die Jahreszahl hätte die Antwort der Rate-Frage verraten (`kinder-redaktion`, Prüfung oben).
- Befund 8 (Kennwort über einem `cover`-Foto): Prüfpunkt in `.claude/agents/design-pruefer.md`: „Kennwort-Schild auf einem Foto mit `cover`“ übernommen.
- Befund 9 (Fokus auf BODY): behoben in `app/kern/karte/wissenskarte.tsx` (Fokus auf den Kartentitel nach „Die Erklärung anschauen“), Prüfung in `tests/browser/wissenskarte.mjs` (`heikleKarteFragtVorher`).
- Idee 1 (Titel am Handy höher): übernommen in `BACKLOG.md`: „Titel am Handy höher“.
- Idee 2 (Neutralitätsregel): übernommen in `.claude/agents/bild-recherche.md`: „Neutral im Mittelpunkt“.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/design-pruefer.md`: „Ladesprung in Firefox eigens messen“, „Jeden Platz eines neuen Fotos mit dem Text daneben ansehen“.
