# Design-Prüfung Zeitreise Z1 (PR #157)

Helfer: `design-pruefer` (opus / high), 14.12.2026, auf dem Bau von `d14c4167` (Kopie `dist-z1` im Scratchpad). Der Bericht steht unten wörtlich, danach folgt „Was daraus wurde“. Die Aufnahmen und Messungen lagen nur im Scratchpad der Sitzung und sind nicht im Repository.

## Design-Prüfung PR #157 „Zeitreise: acht Bilder aus Paket Z1“

Geprüft habe ich den Bau `/tmp/claude-0/s/245646116875/scratchpad/dist-z1` über meine eigene Vorschau auf Port 4480. Sie ist wieder beendet. Im Projekt habe ich nichts geändert, `git status` ist leer.

**Was ich angesehen habe:**
- **Kartenköpfe:**
  - Chromium: 320, 390, 768, 1280 und 1440 px
  - Firefox: 320 und 390 px
  - WebKit mit Profil „iPhone 13“: Apollo, Papier, Flug, Steinwerkzeug
- **Startmotiv:** alle acht Motive in Chromium bei 320, 390 und 1280 px, dazu vier in WebKit „iPhone 13“. Jedes Motiv kam über `wunderHero`, `#updates` und Zurück; das gezeigte Motiv habe ich jedes Mal gegengeprüft, 28 von 28 richtig.
- **Kacheln der Zeitreise:** Kacheln bei 320, 390, 768 und 1280 px; Apollo, Flug und Timbuktu über das Suchfeld.
- **„Dazu passt“:** auf zehn Nachbarkarten. Nur Gizeh (Pyramide) und Bronze (Steinwerkzeug) zeigen eines der neuen Fotos, denn je Karte gilt nur der erste erklärte Nachbar mit Bild.
- **Wissensspuren:** alle drei, die eine der Karten enthalten.
- **Tagesentdeckung:** alle acht bei 390 px, drei bei 320 und 1280 px.

Überall, wo ich gemessen habe, ist die Seite nicht breiter als das Fenster (`scrollWidth` gleich Fensterbreite).

### Gesamteindruck je Breite
- **320 px:** Fotos scharf, Startmotive ganz im ersten Bildschirm. Beim Flug ist Wilbur am rechten Rand halb abgeschnitten, das Papierbild ist sehr klein.
- **390 px / iPhone 13:** Kartenköpfe und Startmotive wirken gut, Wilbur ist zu sehen. In der „Dazu passt“-Kachel auf Gizeh stößt die Pyramidenspitze an den oberen Rand.
- **768 px:** Flug, Pyramide und Bibel füllen den Kopf schön. Apollo füllt nur 48 % der Bildfläche, Papier nur 32 %. Beides ist Hochformat im breiten Rahmen, wirkt aber noch.
- **1280 / 1440 px:** stimmig. Das Startmotiv steht neben der Frage, und jedes Bild ist ganz zu sehen.

### Befunde

**Blockierend:** keine.

**Wichtig**

1. **Flug: Wilbur bei 320 px abgeschnitten.**
   - Bilder: `/tmp/claude-0/s/245646116875/scratchpad/design-z1/bilder/kopfbild-chromium-320-history-flight.png`, Vergleich in `.../bilder/blatt-nachher-320.png` (links vorher, Mitte 85 %, rechts 80 %).
   - Bei Fokus 70 % ist im Original (960 px breit) nur x 182–882 zu sehen; Firefox misst 181–882. Wilbur steht bei x ≈ 852–892, also fehlt rund ein Viertel von ihm. Alt-Text und Bildunterschrift („Rechts ist Wilbur“) zeigen dann auf eine halbe Figur.
   - Bei 340 px sind es 149–896 (knapp), ab 360 px reicht es.
   - **Vorschlag:** `focus: "85% 55%"`. Gemessen damit:
     - 320 px: x 221–921
     - 340 px: 181–928
     - 390 px: 82–945
     - 1280 px: 79–946
   - Die linke Flügelspitze (x ≈ 273) bleibt überall im Bild. 80 % geht auch (320 px: 208–908), lässt aber weniger Rand.

2. **Pyramide: Spitze in der „Dazu passt“-Kachel auf `building-giza-pyramids` am Rand oder abgeschnitten.**
   - Bild: `.../bilder/blatt-pyr.png` (390 px, links 55 %, rechts 40 %).
   - Die Kachel ist 120 px hoch und schneidet am stärksten zu. Abstand der Spitze (y ≈ 180 im Original) zur Oberkante bei Fokus 55 %:
     - 390 px: 2 CSS-px
     - 360 px: 7 CSS-px
     - 430 px: −5 CSS-px, die Spitze ist abgeschnitten
   - **Vorschlag:** `focus: "50% 40%"`. Damit sind es 17–28 px in allen Breiten von 320 bis 1280 px. Im Kartenkopf ändert sich nur 560 und 768 px, dort wird der Abstand sogar größer (768 px: 69 → 87 px).

3. **Apollo: das Spiegelbild im Helm ist nicht zu erkennen.**
   - Bilder: Visier 4-fach vergrößert in `.../bilder/visier-960-x4.png`; iPhone mit dreifacher Auflösung in `.../bilder/kopfbild-webkit-iphone13-history-apollo11.png`.
   - Armstrong ist im Original-Visier etwa 8 × 20 px groß. Im Kartenkopf wird das Bild bei 320 und 390 px 232 px breit, ab 768 px 332 px. Das Spiegelbild wird so rund 2 × 5 CSS-px groß (ab 768 px rund 3 × 7). Auch in der iPhone-Aufnahme mit dreifacher Auflösung ist es nur ein heller Punkt.
   - Der Satz „Er spiegelt sich klein im Helm des anderen Astronauten“ schickt das Kind also auf eine Suche ohne Ziel. Am Bild selbst lässt sich das nicht lösen: Ein Ausschnitt auf das Visier würde den Astronauten zerschneiden.
   - **Vorschlag:** den zweiten Satz in `/textrunde` gegen etwas tauschen, das man wirklich sieht: Fußspuren im Staub, langer Schatten oder das goldene, spiegelnde Visier. Er darf die Antwort der Startfrage („Wer gehörte zum Apollo-11-Team …“) nicht verraten.

**Feinschliff**

4. **Steinwerkzeug: klein in `contain`, besser `cover`.**
   - Bilder: `.../bilder/blatt-nachher-320.png` (unten Mitte vorher, rechts nachher) und `.../bilder/blatt-nachher-gross.png`.
   - Der Kopf bei 320 px zeigt das Bild 264 × 149 px groß, nur 64 % der Fläche, mit viel Vitrine drumherum. Mit `cover` und Fokus `50% 45%` bleibt der Stein bei allen gemessenen Breiten ganz im Bild:
     - 320 px: x 177–783 (Stein bei 250–700)
     - 1280 px: x 104–857
   - Der Stein wird damit etwa 1,7-mal so breit.
   - Nebeneffekt: In der „Dazu passt“-Kachel auf `history-bronze` fiele der 8-px-Rahmen weg, den `media-contain` dort trotz `cover` setzt. Sie sähe dann aus wie die Gizeh-Kachel.
   - Dass Tagesentdeckung und Startmotiv ohne `contain` die leeren Streifen verlieren (siehe 6), folgere ich aus dem CSS; gemessen habe ich es nicht.
   - Das weicht von der Linie aus PR #156 ab (Museumsstücke mit `contain`). Wenn ihr die Linie halten wollt, bleibt es, wie es ist.

5. **Papier: Hochformat sehr klein.**
   - Bilder: `.../bilder/blatt-iphone.png` (zweites Bild) und `.../bilder/blatt-nachher-gross.png`.
   - Im iPhone-Kopf ist das Bild 147 × 200 px in einem 334 px breiten Rahmen (44 % der Fläche), bei 768 px nur 32 %. Der Mann mit dem Sieb, um den es in der Bildunterschrift geht, ist rund 25 px groß.
   - **Möglichkeit:** `cover` mit Fokus `50% 78%` im Kartenkopf. Dann sind Mann, Sieb, Becken und Eimer groß zu sehen; sichtbar ist im Original y 353–1208 bei 320 px und 645–1123 bei 768 px. Das Schild „Spätere Darstellung“ läge dann auf Wand oder Tisch, nicht auf Text.
   - Kacheln und Startmotiv erzwingen ohnehin `contain`, dort ändert sich nichts.
   - Ohne Änderung bleibt es gleich wie bei den Personen-Hochformaten. Das ist annehmbar, wirkt aber schwach.

6. **Tagesentdeckung: leere Streifen bei Querformat mit `contain`.**
   - Bild: `.../bilder/blatt-spur-tag.png` (Steinwerkzeug).
   - `.world-photo.media-contain img` setzt in der Tagesentdeckung eine feste Höhe von 320 px. Das Steinwerkzeug ist 338 × 190 px groß, darunter bleiben rund 130 px leer. Tontafel und Timbuktu haben nach Rechnung kleinere Streifen.
   - Die Regel gab es schon vorher, mit den drei neuen Querformat-Fotos fällt sie aber öfter auf.

7. **Altbestand (a): bei Papier und Timbuktu schlimmer.**
   - Wegen der langen Nachweise rutscht der Titel weiter nach unten:
     - 320 px: Titel bei 809 statt 706 px wie bei den anderen sechs Karten
     - iPhone 13, Papier: 758 px bei einem Fenster von 664 px
   - In den Weltkacheln steht der Nachweis von Timbuktu in 11 px auf drei Zeilen, ebenso der von Papier.
   - **Vorschlag:** den Urheber kürzen. Zum Beispiel „Marie-Lan Nguyen (Foto) · Mamma-Haidara-Bibliothek“ und „Unbekannter Künstler (Tiangong Kaiwu, 1637)“. Den Rest in `transformations_de` bringen, sofern der Nachweis vollständig bleibt.

8. **Startfrage „Was passt zu Cai Lun?“ hilft am Start wenig.** Wer Cai Lun nicht kennt, erfährt aus Frage und Zeichnung nichts. Das ist eine Textfrage für die `kinder-redaktion`.

**Altbestand, nicht schlimmer geworden:** Bildunterschrift 15 px (c), „Foto & Quelle“ unter `contain` beim Startmotiv 1280 px (d), Hochformat in „Dazu passt“ (b; die neuen Fotos sind dort keine Porträts).

### Je Karte
- `history-apollo11`: Bild passt; Bildunterschrift ändern (Befund 3)
- `history-writing`: passt
- `history-pyramids`: passt mit Änderung: Fokus `50% 40%` (Befund 2)
- `history-paper`: passt; Änderung möglich: `cover` mit Fokus `50% 78%` (Befund 5), Nachweis kürzen
- `history-printing`: passt; bei 320 px x 200–760, die bunten Anfangsbuchstaben bleiben im Bild
- `history-flight`: passt mit Änderung: Fokus `85% 55%` (Befund 1)
- `history-stone_tools`: passt; besser `cover` mit Fokus `50% 45%` (Befund 4)
- `history-timbuktu`: passt; Nachweis kürzen (Befund 7)

### Was gut ist
- Alle acht Fotos sind scharf. Es wird die passende Größe geladen: 320 px bei 320 px Breite, 960 px am iPhone.
- Jedes Startmotiv steht ganz im ersten Bildschirm (Bildunterkante 586–620 px bei 720 px Fenster; iPhone höchstens 586 bei 664) und ist mit Frage und Pfeil gleich bedienbar.
- Das Schild „Spätere Darstellung“ bei Papier liegt über der Zeichnung, nicht auf ihr; überall mit „Darstellung & Quelle“.
- Flug und Bibel geben bei 768 und 1280 px einen starken, ruhigen Kartenkopf.
- In Tagesentdeckung, Wissensspuren und Startmotiv bleibt jedes Bild ganz zu sehen.

### Nicht geprüft
- Echte Geräte und Bildschirmleser.
- Kartenköpfe mit „Größere Schrift“ (`umbruch-karten` deckt sie ab).
- Firefox und WebKit für Kacheln und Wissensspuren; WebKit nur mit dem iPhone-Profil.
- Startmotiv bei 768 px.
- Die Wirkung von `cover` bei Steinwerkzeug und Papier außerhalb des Kartenkopfs: nur aus dem CSS gefolgert, nicht gemessen.
- Ob die Fokus-Werte von Kacheln, die nicht angezeigt werden (Flug in „Dazu passt“), irgendwo anders greifen.

### Ideen
1. **Wichtigen Bildteil prüfbar machen.** Je Foto in `app/world-photos.json` ein Feld wie `"motiv": [x0, y0, x1, y1]` (zum Beispiel Flugzeug plus Wilbur, Pyramidenspitze). Ein Unit-Test rechnet dann für die bekannten `cover`-Rahmen nach, ob der Bereich drin bleibt: Kopf 292–722 × 260/360, „Dazu passt“ 255–398 × 120 und 227–353 × 150/174. Beide Funde dieses PR (Wilbur, Spitze) wären so ohne Browser rot geworden. Das entspricht „Neue Regel nur mit Prüfung“.
2. **Kartenfoto groß ansehen.** Antippen öffnet das Foto in voller Fenstergröße (mit Zoom). Nutzen: Details, auf die Bildunterschriften zeigen (Spiegelbild, Sieb, Schrift in der Bibel, Sternkreise in Timbuktu), sind am Handy heute zu klein. Anlass: Befunde 3 und 5.

### Für meine Anleitung
1. **Server-PID:** Der Startbefehl mit `cd … && export … && QA_… node … & echo $!` schickt die ganze Kette in den Hintergrund. `$!` ist dann die PID der Subshell (hier 26824); `kill` darauf ließ den eigentlichen Node-Prozess (26825) weiterlaufen, Port 4480 antwortete noch. Ich habe ihn über `/proc/<pid>/environ` (meine `QA_DIST`) als meinen erkannt und mit fester PID beendet. Vorschlag: `cd …; export …; QA_DIST=… QA_PORT=… node … > log 2>&1 & echo $!` mit `;` statt `&&`, und nach `kill` mit `curl` prüfen, ob der Port frei ist.
2. **Unter „Neues Foto für eine Karte“ ergänzen:**
   - Die „Dazu passt“-Kachel ist mit 120 px Höhe der engste Zuschnitt. Fokus dort von 320 bis 430 px durchmessen: Die Spitze war nur bei 430 px abgeschnitten.
   - Zwischen zwei Karten mit `page.goto('about:blank')` neu laden. Ein `goto`, das nur den Hash ändert, lädt nicht neu, und die Rolllage der vorigen Karte bleibt stehen: Meine erste iPhone-Aufnahme vom Papier zeigte so ein verschobenes Bild statt des ersten Bildschirms.

Alle Messungen und Aufnahmen liegen in `/tmp/claude-0/s/245646116875/scratchpad/design-z1/` (Messungen als `*.jsonl`, Skripte als `*.mjs`, Aufnahmen und Vergleichsbögen in `bilder/`).

## Was daraus wurde

| Punkt | Entscheidung |
|---|---|
| Befund 1 (Wilbur bei 320 px) | eingebaut: `first-flight-1903` mit `focus: "85% 55%"`, auch in der Vorschlagsdatei `docs/bilder/zeitreise-z1-2026-12-14.json` |
| Befund 2 (Pyramidenspitze in „Dazu passt“) | eingebaut: `great-pyramid-southeast` mit `focus: "50% 40%"`, ebenso in der Vorschlagsdatei |
| Befund 3 (Spiegelbild nicht zu sehen) | eingebaut: Die Bildunterschrift lautet jetzt „Neil Armstrong fotografierte 1969 den anderen Astronauten auf dem Mond. Dort pustet kein Wind die Fußspuren im Staub weg.“, „Was ist neu?“ zeigt auf die Fußspuren im Mondstaub; geprüft von `fakten-pruefer` und `kinder-redaktion` in Runde 3, Entscheidung im [Prüfbericht](2026-12-14-bildtexte-zeitreise-z1-pruefung.md) |
| Befund 4 (Steinwerkzeug `cover`) | nicht in diesem PR: Bis zum neuen Bildkopf in Z2 gilt die Linie aus PR #156 (Museumsstücke ganz); übernommen in `BACKLOG.md`: „Steinwerkzeug klein in `contain`“ |
| Befund 5 (Papier klein) | ebenso mit dem neuen Bildkopf in Z2; übernommen in `BACKLOG.md`: „Papier (Hochformat) füllt im Kopf“ |
| Befund 6 (leere Streifen in der Tagesentdeckung) | übernommen in `BACKLOG.md`: „Tagesentdeckung: `.world-photo.media-contain img`“ |
| Befund 7 (lange Nachweise) | Nachweis wird nicht gekürzt („wohl“ und die Herkunft sind geprüft); übernommen in `BACKLOG.md`: „Altbestand (a) wird bei langen Nachweisen schlimmer“ |
| Befund 8 (Startfrage Cai Lun) | übernommen in `BACKLOG.md`: „Was passt zu Cai Lun?“ (Textrunde Z3/Z4) |
| Idee 1 (Feld `motiv` und Unit-Test) | übernommen in `BACKLOG.md`: „je Foto ein Feld `motiv`“ (mit dem neuen Bildkopf, weil sich dort die Rahmen ändern) |
| Idee 2 (Kartenfoto groß ansehen) | übernommen in `BACKLOG.md`: „Kartenfoto antippen öffnet es groß“ (Ideen-Sammlung ist voll; gehört zum neuen Bildkopf) |
| Für meine Anleitung 1 (Server-PID) | übernommen in `.claude/agents/design-pruefer.md`: „trenn sie mit `;`, nicht mit `&&`“ |
| Für meine Anleitung 2 (engste Kachel, `about:blank`) | übernommen in `.claude/agents/design-pruefer.md`: „engste Zuschnitt“; dazu in `.claude/agents/bild-recherche.md` (Ausschnitt nachrechnen) und `.claude/agents/karten-autor.md` (nur auf Großes zeigen) und in `docs/fehler-nicht-wiederholen.md`: „Neues Foto wirkt anders als gedacht“ |
