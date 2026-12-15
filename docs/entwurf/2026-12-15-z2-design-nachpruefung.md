# Design-Nachprüfung Z2 (PR #159): Bildkopf, Kacheln, Fokus

Stand: 15.12.2026. Helfer: `design-pruefer` (opus / high). Geprüft: Build zu Commit `2a632ba7` (Port 4303) gegen den alten Stand von `test-live` (`30a58d01`, Port 4301), in Chromium, Firefox und WebKit. Die Pfade im Scratchpad gehen mit dem Chat verloren; die Zahlen stehen hier.

Ich habe 4303 (neu) gegen 4301 (alt) geprüft. Es lief immer nur ein Browser auf einmal. Im Repository habe ich nichts geändert und keinen Server gestartet. Skripte, Messwerte (JSONL) und Bilder liegen unter `/tmp/claude-0/s/245646116875/scratchpad/z2/design-nach/` (Bilder im Unterordner `bilder/`).

### Gesamteindruck je Breite
- **320 px:** Der Bildkopf springt in keiner Engine mehr, und der Rand stimmt genau.
- **390 px:** Die Startbilder wirken gut. Die „Dazu passt“-Kacheln mit contain-Bild schneiden jetzt bei vielen Porträts das Gesicht weg (neuer Fund).
- **768 px:** Die Null steht mittig.
- **1280 / 1440 px:** Kein Sprung, und die Bildkacheln in „Dazu passt“ sind jetzt so hoch wie die Symbolfläche daneben (gut).

### Die sieben Punkte

**1. Firefox-Ladesprung: erledigt.**
- Gemessen mit festgehaltenen Bildern, dann freigegeben:
  - Null 320 px, Flugzeug 1280 und 1440 px, dazu Hokusai 320, Flugzeug 320, Null 768 und 1440, Webb 320.
  - In Firefox, Chromium (`--font-render-hinting=none`) und WebKit springt der Titel um **0 px** und das Bild um 0 px.
  - Messwerte: `sprung-{firefox,chromium,webkit}-haupt-neu.jsonl`.
- Dazu habe ich **alle 51 contain-Karten** in Firefox bei 320 und 1440 px gemessen (`sprung-firefox-320-neu.jsonl`, `sprung-firefox-1440-neu.jsonl`):
  - Sprung 0 in allen 102 Fällen.
  - Die Bildhöhe trifft die Rechnung „(Breite − 28) × h/b + 28 (Kennwort: + 60), min. 150, max. Kopfhöhe“ in allen 102 Fällen auf 1 px genau. Beispiel Null 320: 264 × 567/960 + 60 = 215,9 px, gemessen 215,9 px.
- **Rand:** Breite Bilder haben genau 14 px Rand (mit Kennwort oben 46 px), nirgends mehr.
  - Hochformate stoßen an die Kopfhöhe (260 bzw. 360 px) und haben dann nur seitlich Rand. Das ist richtig so.
  - Die Untergrenze von 150 px greift nie. Das flachste Bild ist das Flugzeug bei 320 px mit 169,6 px.
- Auch in einer Wissensroute (`#world/route/ideas`, Schrift als `h2`) gibt es keinen Sprung, und die Breite der Figur stimmt (292 / 502 px). `container-type` lässt sie also nicht schrumpfen.
- Bilder: `bilder/kopf-firefox-neu-history-zero-320.png`, `bilder/kopf-chromium-neu-invention-airplane-1440.png`.

**2. „Dazu passt“ mit contain-Bild: neuer Fund, vor dem Merge beheben.**
- Messung Chromium (`dazu-chromium.jsonl`, `dazu-alle-390.jsonl`):
  - contain-Kachel alt 180 px (bis 600) bzw. 190 px hoch, neu 120 bzw. 150 px.
  - cover-Kacheln sind alt wie neu 120 bzw. 150 px (Eisbär auf der Kaiserpinguin-Karte). Die „180 px“ im Auftrag stimmen also nicht: Unverändert sind die cover-Kacheln mit 120/150 px, und contain gleicht sich ihnen jetzt an.
- **1440 px: besser.** Die Bildfläche ist jetzt so hoch wie die Globus- und Spielkachel daneben (`bilder/dazu-chromium-neu-animal-polar-bear-1440.png`).
- **390 px: schlechter.**
  - Die Kachel zeigt das Bild mit `cover` in 342 × 104 px (3,3:1, vorher 342 × 164 px). Gerechnet, nicht aufgenommen: bei 320 px 276 × 104, bei 430 px 386 × 104, bei 560 px 516 × 104 px.
  - Das betrifft **43 Karten**: Ihr erster Eintrag aus `connectionsFor` hat ein contain-Bild.
  - Von 29 verschiedenen Zielbildern verlieren bei 390 px sieben Kopf oder Gesicht ganz, die vorher noch zu sehen waren: Kaiserpinguin (nur Bauch), Gutenberg, Mae Jemison (nur Mund), Karl Benz (nur Schnurrbart), Lise Meitner (nur Kragen), Chien-Shiung Wu, Tagore.
  - Schon vorher ohne Gesicht und jetzt noch knapper: Mary Anning, Neil Armstrong, Einstein, Eiffelturm-Spitze.
  - Kontaktbogen alt gegen neu: `bilder/kontakt-dazu-390-teil0.png` bis `teil3.png`.
  - Ein Kind sieht so etwa auf der Eisbär-Karte unter „Kaiserpinguin“ nur einen weißen Bauch (`bilder/dazu-chromium-neu-animal-polar-bear-390.png`).
- **Gegenprobe** (nur eingespielt, nichts geändert): `.dazu-passt-bild .world-photo.media-contain img{object-position:50% 20%}` bei sonst gleicher Kachel.
  - Alle sieben Gesichter und die Pinguinköpfe sind wieder im Bild, Mary Anning, Armstrong und Einstein sogar erstmals.
  - Querformate (Timbuktu, Flugzeug, Walhai) bleiben fast gleich.
  - Nur der Eiffelturm zeigt dann fast nur die Spitze. Er braucht einen eigenen `focus` wie „50% 45%“.
  - Bild: `bilder/kontakt-probe-390-teil0.png` und `teil1.png` (Spalten alt, neu, neu + Lage).
- Die Regel greift nur in der Kachel. Ein `focus` am Foto geht weiter vor, weil er inline steht. Im Kopf hat die y-Lage bei contain keine Wirkung (Hochformate sind in der Höhe begrenzt, Querformate haben jetzt einen passenden Rahmen). Die Lehre aus Befund 3 (x bleibt 50 %) bleibt also gewahrt.
- **Vorschlag:** diese eine Zeile in `app/kern/karte/karte.css` aufnehmen und für den Eiffelturm einen `focus` setzen. Die Höhe 120/150 kann bleiben.

**3. Null bei 768 px: erledigt.**
- Das Bild ist links und rechts je 106 px eingerückt (Chromium und WebKit 106, Firefox 107; Rahmen 722 px, Bild 510 × 300).
- `object-position` 50 % 50 %.
- Bild: `bilder/kopf-chromium-neu-history-zero-768.png`.

**4. Fokus nach „Die Erklärung anschauen“: erledigt.**
- Gemessen in WebKit mit „iPhone 13“ (390×664) und echtem `tap`, auf `history-ww2` und `history-september11`, jeweils oben und um 40/50 px gerollt.
- `document.activeElement` ist jedes Mal `H1#world-topic-title`. Auf 4301 war es `BODY`.
- Kein sichtbarer Fokusrahmen (`:focus-visible` false), passend zu Prüfliste 8.
- `history-ww2` rollt nicht (scrollY 0 → 0 bzw. 40 → 40).
- `history-september11` von ganz oben: scrollY 0 → 10, dreimal gleich. Auf 4301 ist es genauso (0 → 10, Fokus auf BODY), also nicht `preventScroll`.
  - Vermutlich rollt Playwright selbst, weil der Knopf (Oberkante 562 px) unten an die feste Leiste stößt. Nicht weiter verfolgt; nicht neu.
- Bilder: `bilder/fokus-webkit-history-ww2-oben.png`, `bilder/fokus-webkit-history-september11-oben.png`.

**5. UNO-Karte bei 390 px: erledigt.**
- Der erste Bildschirm (390×664, Chromium) ist neu und alt pixelgleich (Differenz `None`): Titel bei 406 px, Kopf 452 px, gleiches Kopf-HTML.
- Die Seite ist 60 px kürzer. Das kommt allein von der Mandela-Kachel in „Dazu passt“ (contain, 180 → 120 px), siehe Punkt 2.
- Auf 11. September, Mandela und Zweiter Weltkrieg zeigt die UNO-Kachel wieder das Motiv, kein Foto.
- Bilder: `bilder/karte-neu-history-un-390.png`, `bilder/karte-alt-history-un-390.png`.

**6. Sechs neue Startbilder bei 390 px: erledigt, kein schlechtes Motiv.**
- Gesetzt über `sessionStorage` + `history.replaceState({wunderHero})` + `reload` (Chromium). `data-discovery-hero` traf jedes Mal.
- `history-un` steht nicht mehr im Vorrat (kein `image`).
- Je Motiv:
  - **Null („Was ergibt 8 + 0?“):** stark. Punkt und „0“ sind am Ende der unteren Reihe gut zu sehen und passen zur Frage.
  - **ISS („Was ist die ISS?“):** stark. Drei Gesichter mit Orangen, ganz im Bild.
  - **Webb („Wobei hilft das Webb-Teleskop?“):** stark. Der Nebel ist ganz im Bild, kein Kennwort-Schild auf dem Startbild.
  - **Web („Was stimmt über Web und Internet?“):** gut. Rechner, Tastatur und Zettel „DO NOT POWER DOWN“ sind zu sehen.
  - **Kompass („Wobei hilft ein Kompass?“):** brauchbar. Die Museumsnummer „4“ unten rechts und die kleine Nadel sind bekannt (Befund 5, BACKLOG).
  - **Mauerfall („Wann wurden die Berliner Grenzübergänge geöffnet?“):** Das Bild passt. Die Frage hat aber 49 Zeichen und braucht vier Zeilen (Knopf 149 px hoch).
    - Das Bild beginnt deshalb erst bei 373 px, und die unteren rund 23 px liegen hinter der Leiste.
    - „Direkt zur Weltkugel“ steht bei 688 px, also unter dem ersten Bildschirm (664).
    - Einordnung: später, Feinschliff. Eine kürzere Frage wie „Wann fiel die Berliner Mauer?“ ginge nur über die `kinder-redaktion`, weil die Frage die Antwort nicht verraten darf.
- Bilder: `bilder/start-history-{zero,compass,web,berlin_wall_fall,iss,webb}-390.png`, Messwerte in `start-un-webb.json`.

**7. Webb-Bildunterschrift (179 Zeichen): erledigt, Titel steht aber weiter unter dem ersten Bildschirm.**
- Chromium:
  - 390×664: Titel bei 758 px (vorher 782, also 24 px höher). Er liegt damit 94 px unter dem ersten Bildschirm.
  - 320×640: Titel bei 807 px (vorher 832). Er liegt damit 167 px darunter.
- WebKit 320: 832,7 px. WebKit unter Linux trennt kein Deutsch, darum eine Zeile mehr.
- Die Unterschrift hat bei 390 px vier Zeilen, der Nachweis zwei.
- Webb bleibt die Fotokarte mit dem tiefsten Titel (Zweiter Weltkrieg 705 px).
- Einordnung: später. Gelöst wird das mit „Titel am Handy höher“ (BACKLOG), nicht mit noch kürzerem Text.
- Kennwort „Teleskopbild“ auf dem cover-Foto: Es liegt auf dunklem Himmel, gut lesbar, kein Problem.
- Bild: `bilder/karte-neu-history-webb-390.png`.

### Befunde nach Schwere
- **Blockierend:** keine.
- **Vor dem Merge beheben:** Punkt 2, Gesichter in contain-Kacheln von „Dazu passt“ bis 560 px. Vorschlag `object-position: 50% 20%` für `.dazu-passt-bild .world-photo.media-contain img`, Eiffelturm mit eigenem `focus`. Beleg: `bilder/kontakt-probe-390-teil0.png`.
- **Später:** Punkt 6 (lange Mauerfall-Startfrage) und Punkt 7 (Webb-Titel, BACKLOG „Titel am Handy höher“).

### Was gut ist
- Die Höhe des Kopfes steht in allen drei Engines vor dem Laden fest. Der Rand ist genau 14/46 px, und das gilt auch in Wissensrouten.
- Der Fokus nach der Zustimmung liegt auf dem Titel, ohne sichtbaren Rahmen und ohne zu rollen.
- Die Null steht mittig, die UNO-Karte ist wie vorher.
- Ab 561 px haben Bild- und Symbolkacheln in „Dazu passt“ jetzt gleich hohe Bildflächen.

### Nicht geprüft
- Echte Geräte, Bildschirmleser.
- Die Startbilder nur in Chromium, nicht in Firefox und WebKit.
- Die „Dazu passt“-Kacheln nur in Chromium. 320 und 430 px habe ich nur gerechnet, nicht aufgenommen.
- Große Schrift habe ich nicht selbst geprüft.
- Die Tagesentdeckung habe ich nicht angesehen.

### Ideen
1. **Lage für Porträts als Vorgabe:** Schon vor diesem PR fehlte bei 4 von 29 contain-Zielbildern das Gesicht in „Dazu passt“ (Einstein, Armstrong, Mary Anning, Meitner). Eine feste Lage oben (50 % 20 %) für contain in allen beschnittenen Kacheln, also „Dazu passt“ und alle künftigen cover-Plätze für contain-Bilder, ist eine Zeile. Sie bringt sichtbar mehr: Das Kind erkennt die Person oder das Tier, zu dem es weitergeht. Beleg: `bilder/kontakt-probe-390-teil*.png`.
2. **Prüfung „Gesicht im Ausschnitt“ in einer Suite:** Fürs Erste genügt, dass bei 390 und 560 px der Ausschnitt jeder contain-Kachel in „Dazu passt“ die obere Bildhälfte zeigt. Jede Änderung an Höhe oder Lage der Kacheln fiele so sofort auf, statt erst in einer Design-Prüfung. Gesichtserkennung wäre zu viel.

### Für meine Anleitung
1. Beim Punkt „Neues Foto für eine Karte“ die Zahlen für die Kachel aktualisieren. Sie stimmen nicht mehr: contain in „Dazu passt“ ist jetzt 120 px (bis 560 px) bzw. 150 px hoch, mit 8 px Innenabstand, also 104 bzw. 134 px Bildfläche, nicht mehr 164/174. Neu hinzufügen: Bei jeder Änderung an Höhe oder Lage der Kacheln einen Kontaktbogen alt gegen neu aller contain-Zielbilder bei 390 px machen (Skript `dazu-alle.mjs` als Vorlage). Erst dieser Bogen zeigte die verlorenen Gesichter; die beiden Beispielkarten aus dem Auftrag allein hätten nur den Pinguin gezeigt.
2. Ergänzen: Ein `tap` auf einen Knopf nahe der festen unteren Leiste rollt in Playwright-WebKit selbst ein paar Pixel (hier 10 px, alt wie neu). Einen Rollsprung nach dem Tippen immer gegen den alten Build gegenprüfen, bevor man ihn meldet.

## Was daraus wurde

- Punkt 1, 3, 4, 5: erledigt, wie im Bericht.
- Punkt 2 (Gesichter in „Dazu passt“): vor dem Merge behoben. Ganz sichtbare Bilder setzen in der Kachel oben an (50 % 20 %), wie vorgeschlagen. An allen 29 solcher Kacheln bei 390 px mit 50, 35 und 20 % verglichen: Mit 20 % fehlte bei Mandela, al-Chwarizmi und Payne-Gaposchkin das Gesicht weiter (Kopf in der Bildmitte), darum haben sie, wie der Eiffelturm, einen eigenen `focus` in `app/world-photos.json`. Kontaktbögen alt gegen neu bei 390 und 560 px: alle Gesichter im Bild, auch Einstein, Armstrong, Mary Anning und Meitner, denen es schon vorher fehlte.
- Punkt 6 (lange Mauerfall-Startfrage): BACKLOG, Aus den Prüfungen von PR #159, (g), mit der `kinder-redaktion`.
- Punkt 7 (Webb-Titel tief): BACKLOG (d), kleiner Design-PR „Titel am Handy höher“ vor 3b1.
- Idee 1: übernommen in `app/kern/karte/karte.css`: „Oben ansetzen, damit Gesicht und Kopf im Bild bleiben“.
- Idee 2: BACKLOG (h), zusammen mit der Kachel-Vorschau aus der UNO-Recherche.
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/design-pruefer.md`: „Bildfläche 134 bzw. 104 px“ und „Kontaktbogen alt gegen neu aller Bilder“ (mit der Methode, weil das Skript im Scratchpad verloren geht).
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/design-pruefer.md`: „rollt in Playwright-WebKit selbst etwa 10 px“.
