# Design-Prüfung Schriften-Schritt (Stand 56a4fde)

Helfer: `design-pruefer` (opus/high), 01.12.2026. Bilder lagen im Scratchpad (nicht in Git). Bericht unverändert gesichert; Entscheidungen stehen im PR und in STATUS.md.

## Design-Prüfung Umbau-Schritt 2 „Schriften“ (Stand 56a4fde, Vorschau auf 127.0.0.1:4175, verglichen mit der Test-Seite)

Alle Bilder liegen in `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/design-schriften/`. Ich nenne unten nur den Dateinamen.
- Namensschema: `neu-<breite>-<normal|gross>-<ansicht>.png` (erster Bildschirm), `…-ganz.png` (ganze Seite), `…-teil.png` (Ausschnitt). Die Vorlagen von der Test-Seite heißen `alt-…`.
- Gelaufen ist eine Matrix aus 5 Breiten × 2 Schriftgrößen × 12 Ansichten in Chromium: Start, Buch, Tierkarte, Personenkarte, Quiz, „Wer frisst was?“, „Wer lebt wo?“, Labor, Reise, Pass, „Was ist neu?“, Eltern.
- Gemessen habe ich jeweils: Wortbrüche (mit `wortbrueche` aus umbruch.mjs), Seitenüberlauf, fremde Schriften, Text unter 16 px, Tippflächen, zweizeilige Knöpfe und Zeilenlängen.
- Dialoge habe ich zusätzlich in Firefox und WebKit bei 320 px mit großer Schrift geprüft.

### Gesamteindruck je Breite
- **320 px:** Lesbar, keine Wortbrüche, die Seite lässt sich nicht waagerecht verschieben. Mit großer Schrift gibt es einen Überlauf im Pass und mehrere Knöpfe, die in zwei Zeilen umbrechen.
- **390 px:** Der Fließtext wirkt ruhiger und kindgerechter als mit Nunito. Neu brechen aber die Kapitelknöpfe der Reise schon bei normaler Schrift um, und Fragen in der Überschriftenschrift wirken gedrängt.
- **768 px:** Stimmig, keine Fehler. Die Startfrage in der fetten Textschrift und das h1 in dünner Bricolage darüber wirken als zwei Hierarchien.
- **1280 px:** Stimmig. Die Seitenleiste des Quiz bricht „Noch mal nachschauen“ in zwei Zeilen um.
- **1440 px:** Unauffällig. Zu lange Zeilen (122 Zeichen in der Reise, 129 in den 13-px-Notizen) gab es schon vorher.

### Befunde

**Blockierend:** keine.

**Sollte**

1. **Überlauf im Pass, gerade nicht von `umbruch` gesehen.**
   - Bild: `neu-320-gross-pass-tabs.png` (Vergleich `alt-320-gross-pass-tabs.png`), 320 px, große Schrift.
   - Stelle: Pass-Dialog, `.passport-atlas` Reiterknopf „Gespeichertes & Notizen“.
   - Problem: „Gespeichertes“ läuft bis über den Rahmen. Text rechts bei 158,0 px, Knopf endet bei 156,1 px, Innenabstand 8 px. Der Text ragt also 11 px in Chromium und 10,4 px in Firefox und WebKit aus dem Innenraum. Mit Nunito blieb er im Rahmen (155,2 px).
   - Ursache: Der Pass-Dialog steht nicht in `ANSICHTEN` (`tests/browser/rundgang.mjs`), darum hat `umbruch` ihn nie gemessen.
   - Vorschlag: Reiter einspaltig stellen oder den Innenabstand kleiner machen (bzw. `hyphens:auto` am Reitertext). Dazu den Pass-Dialog als Ansicht in den Rundgang aufnehmen, siehe „Für meine Anleitung“.

2. **Kapitelknöpfe der Reise brechen jetzt bei normaler Schrift um.**
   - Bild: `c-reise-nav.png`. Oben 360 px alt/neu, unten 390 px alt/neu.
   - Stelle: `#journeys/water`, `.chapter-actions` mit „Vorheriges Kapitel“ und „Weiter entdecken“.
   - Problem: Bei 390 px, der häufigsten Handybreite, waren beide Knöpfe mit Nunito einzeilig (52 px hoch). Jetzt sind sie zweizeilig (77 px), weil Bricolage 680 breiter läuft. Das betrifft den Hauptweg durch jede Lernreise.
   - Vorschlag: Unter etwa 420 px die Knöpfe untereinander stellen (wie jetzt in der Laborleiste) oder den Text kürzen („Zurück“ / „Weiter“).

3. **Starke negative Laufweite stammt aus der Nunito-Zeit und macht Bricolage-Überschriften gedrängt.**
   - Bild: `c-ueberschriften-alt-neu.png`, je Paar oben alt, unten neu. Dazu `neu-320-gross-quiz.png`.
   - Problem: Bei der Quizfrage `.question-heading h2` (globals.css:17, `-.04em`) berühren sich Buchstaben („gedachte“, „Erde“). In „Lernreisen“ (`.journey-hub .section-heading h1`, journeys.css:14, `-.04em`) rückt „rn“ Richtung „m“, für Leseanfänger heikel.
   - Gemessen bei 1280 px: Dieselbe Schrift steht je nach Regel zwischen `-0.010em` und `-0.045em`. Beispiele: „Walhai“ h1 `-0.01`, „Erdbeben-Wellen“ `-0.035` (`research.css:65`), „Lernreisen“ `-0.04`.
   - Grund: Bricolage mit `opsz` zieht große Größen schon selbst eng.
   - Vorschlag: Für alle h1 bis h3 nur noch `letter-spacing:-.01em` aus `globals.css` (Grundregel) gelten lassen und die 42 Regeln mit `-.02em` bis `-.045em` entfernen. Liste: `grep -rnoE "letter-spacing:-?\.0[2-9]" app --include=*.css`. Die größten sind in globals.css:17 (`.info-card h2 -.045em`, `.question-heading h2 -.04em`), globals.css:29 (`.chapter-card>h2 -.035em`), journeys.css:14/45, research.css:65, discovery.css:302, article-atlas.css:38 und pass-atlas.css:5.

4. **Wahlknöpfe stehen in Bricolage, entgegen Bauplan E4.**
   - Bilder: `neu-390-gross-reise.png` unten („Eis · fest“ / „Wasser · flüssig“) und `c-labor-stufen.png`.
   - Problem: Die Zustandswahl `.visual-choice button` (journey-visual.tsx:14) trägt die Klasse `.secondary-button` und bekommt durch kern.css:361 Bricolage, und zwar in 400 (nicht gedrückt) und 700 (gedrückt). Laut E4 sollte `.visual-choice button` in der Textschrift bleiben.
   - Dasselbe gilt für die Stufenknöpfe mit Beschreibung: `RESEARCH_LEVELS` in research-guide.tsx, `LEVELS` in journey-inquiry.tsx, people-evidence.tsx, animal-inquiry.tsx und science-thinking.tsx. Die Beschreibung („Erkennen und verstehen“) steht dort in Bricolage 400 mit 14 px. Das ist kleiner Lesetext in der Überschriftenschrift, und dort sind I und l kaum zu unterscheiden (Punkt 7).
   - Grep zählt 54 Stellen mit `secondary-button` und `aria-pressed`.
   - Vorschlag: `.secondary-button[aria-pressed]` und `.visual-choice button` zurück auf `var(--kern-schrift-text)` stellen, oder eine eigene Klasse für Wahlknöpfe.

5. **Lange Spielfragen wirken jetzt wie Überschriften.**
   - Bild: `c-klassik-alt-links-neu-rechts.png`, 320 px, große Schrift.
   - Stelle: „Wer lebt wo?“ (`classic:habitats`), `.classic-learning h2`. Gewicht 600 in beiden Ständen.
   - Problem: Nunito 600 sah fast normal aus, Bricolage 600 ist deutlich fett. Eine Frage über bis zu sechs Zeilen ist der eigentliche Lesetext für das Kind. Sie steht jetzt fast so schwer da wie der Spieltitel, die Hierarchie Titel → Frage geht verloren.
   - Gleiches Muster: `.question-heading h2` im Quiz (`neu-1280-gross-quiz.png`).
   - Vorschlag: Fragen über etwa 60 Zeichen in der Textschrift 700 setzen, oder in Bricolage 500. Kurze Titel bleiben in Bricolage.

6. **Laborleiste: richtig repariert, kostet aber Platz.**
   - Bilder: `c-alt-390-normal-labor-oben.png` und `c-labor-oben.png`.
   - Der Überlauf ist weg, und die Knöpfe sind gleich hoch, das ist besser als vorher. Bei 390 px stehen aber jetzt zwei volle Umrissknöpfe (zusammen rund 120 px) über dem Titel. Das Modell rutscht weiter aus dem ersten Bildschirm, der vorher schon kein Motiv zeigte.
   - Vorschlag: „Modell zurücksetzen“ an das Modell verlegen oder als kleinen Symbolknopf mit Text neben „Alle Experimente“ stellen.

**Kleinigkeiten**

7. **I, l und 1 in Bricolage.**
   - Bilder: `probe-il1-dpr1.png`, `probe-il1-dpr2.png`, `c-ibn-inge.png`.
   - Die 1 ist dank Fähnchen gut zu erkennen. Großes I und kleines l unterscheiden sich nur in der Höhe: „Ibn al-Haytham“ kann ein Leseanfänger als „lbn“ lesen.
   - In der Textschrift sind alle drei klar verschieden (I mit Serifen, l mit Bogen).
   - Empfehlung: Für Titel vertretbar, weil der Name im Text darunter noch einmal in der Textschrift steht. Für Text unter 16 px aber Bricolage meiden (siehe Punkt 4).
   - Ob Bricolage eine Variante mit Serifen-I hat, habe ich nicht geprüft.

8. **Das kleine a.**
   - In der Textschrift ist es einstöckig (Schulform), das ist für 5- bis 7-Jährige ein Gewinn. In Überschriften bleibt das zweistöckige a von Bricolage.
   - Zwei a-Formen auf einem Bildschirm sind üblich und vertretbar.
   - Der neue Eintrag in „Was ist neu?“ stimmt, weil er nur von „den Texten“ spricht. Direkt darüber zeigt aber „Was ist neu?“ das andere a (`neu-390-normal-neu.png`). Das ist eine mögliche kleine Verwirrung, keine Änderung nötig.

9. **Startseite, zwei Schriften für die oberste Ebene.**
   - Bilder: `neu-768-normal-start.png`, `neu-1440-normal-start.png`.
   - Das h1 „Was möchtest du heute verstehen?“ steht in Bricolage 500. Die große Startfrage (`.discovery-feature>a`, 28 bis 55 px) steht in der Textschrift 700.
   - Sieht freundlich aus, weicht aber von allen anderen Seitentiteln ab (Bricolage 740).
   - Laut E8 ist das Absicht bis Schritt 5/6. Bitte dort mitentscheiden.

10. **Gewichte:** 700 statt 740 bei `#world` h1 „Wissenswelten“ und bei den h3 der Weltkacheln auf der Startseite (16 px, 700). Kaum sichtbar.

11. **Untere Leiste bei 320 px mit großer Schrift.**
   - Bild: `c-leiste-320-gross-alt-oben-neu-unten.png`.
   - „Welten“ und „Spielen“ stoßen fast aneinander (Abstand rund 2 px, vorher rund 5 px).
   - Laut Plan gehört das zu Schritt 3 (Hülle).

12. **Lücken in fetter Textschrift:** „Auf gabe vorlesen“, „T ipp“, „WunderK ompass“.
   - Das liegt an der Form von Andika, nicht am Zuschnitt. Die Kerning-Tabelle ist erhalten: `kern`-Lookup vorhanden, To −170, AV −140. f+g, T+i und K+o sind 0.
   - Nur zur Kenntnis.

13. **Schon vorher da, weiter offen (Regel „Kein Bestandsschutz“):**
   - Viel Text unter 16 px: Chips 12 bis 14 px, `.small-note` 13 px, `figcaption.compact-credit` 11 px, `.eyebrow` 11 bis 12 px, „Kapitel 1 von 5“ 13 px.
   - Tippflächen unter 44 px: `button.quiz-back` „Alle Spiele“ 96×37, „Alle Themen“ 126×41, Quellenlinks in Karte und Reise 29 bis 38 px hoch, Radio-Eingaben im Labor 22×22.
   - Bei 1280/1440 Zeilen über 120 Zeichen: Reise-Kapiteltext und `.small-note` in Labor und Pass.

### Was gut ist (bitte erhalten)
- Der Fließtext in der Textschrift 500 ist auf allen Breiten klar besser lesbar als Nunito. Offene Formen, einstöckiges a und g, I/l/1 eindeutig. Zeilenabstand 1,5 bis 1,75 passt.
- Keine Wortbrüche, kein Seitenüberlauf, keine fremde Schrift in allen 120 Ansichten (Chromium). Dasselbe gilt in allen drei Engines für Eltern-Dialog, Personenkarte, „Wer frisst was?“, „Wer lebt wo?“ und „Was ist neu?“.
- Das Suchfeld steht in der Textschrift (20 px/500). Im Eltern-Dialog gilt sie auch in der Druckansicht (`neu-druck-eltern.png`).
- Der neue Steckbrief (Frage über Antwort) ist bei 320 px sauber, und bei 768/1280 bleibt das dreispaltige Raster (`neu-320-gross-tier-teil.png`, `neu-1280-normal-tier-teil.png`).
- Silbentrennung in den Quiz-Antworten wirkt unauffällig.
- Bricolage in großen Titeln (Walhai, Marie Curie, „Was ist neu?“) gibt der Seite eine eigene, moderne Note, ganz im Sinn der Stilprobe C.

### Vergleich mit der Test-Seite
- **Besser:** Fließtext, kindgerechte Buchstabenformen, Laborleiste ohne ungleiche Knopfhöhen, Steckbrief bei großer Schrift.
- **Schlechter:** Kapitelknöpfe der Reise bei 390 px zweizeilig, Überlauf im Pass, gedrängte Überschriften durch die alte Laufweite, lange Fragen zu schwer, Wahlknöpfe in der Überschriftenschrift.

### Nicht geprüft
- Echte Geräte (iPhone, Android, Tablet) und Bildschirmleser.
- Screenshots der Matrix gibt es nur in Chromium. Firefox und WebKit habe ich nur gemessen (Dialoge), nicht angesehen.
- Fehlerseite (`LearningBoundary`): nur im Code (erbt die Textschrift, Knopf in Bricolage), nicht ausgelöst.
- Fokusrahmen und „Bewegung reduzieren“ habe ich nicht eigens geprüft; der Diff ändert dort nichts.
- Ladesprung der Ersatzschriften: das deckt `kern-huelle`, ich habe es nicht nachgemessen.
- Kontrast nur nach Augenschein; der Diff ändert keine Farben, das misst `kontrast`.
- Messung der Zeilenlänge nur grob: Zeichen geteilt durch Zeilen aus der Höhe.

### Ideen
1. **Der Rundgang soll auch Dialoge und Spiele umfassen.** `ANSICHTEN` in `tests/browser/rundgang.mjs` kennt weder den Pass-Dialog, noch „Was ist neu?“, noch Suche, Eltern-Dialog, Personenkarte, ein Tierspiel („Wer frisst was?“) oder ein Klassik-Spiel. Genau dort lag der Überlauf aus Punkt 1. Weil `kontrast` dieselbe Liste nutzt, gewinnen beide Prüfungen auf einmal. Anlass: Befund 1, Beleg `neu-320-gross-pass-tabs.png`.
2. **Eine Prüfung „Kernknöpfe einzeilig bei 390 px“.** Eine kleine Prüfung im Rundgang, die bei 390 px und normaler Schrift `.primary-button` und `.secondary-button` mit weniger als 25 Zeichen auf eine Zeile prüft. Sie hätte Befund 2 gefunden, den `umbruch` per Auftrag nicht sieht (zweizeilig ist dort kein Fehler). Bekannte Ausnahmen kämen in eine kurze Liste.

### Für meine Anleitung
1. Ein Satz: „Bei einem Schriftwechsel alle alten `letter-spacing`- und `font-weight`-Werte an Überschriften gegen die neue Schrift prüfen. Gleiche Zahl heißt nicht gleiches Bild (Nunito 600 ≈ normal, Bricolage 600 = fett).“ Dazu als Werkzeug: Laufweite, Zeilenhöhe und Gewicht aller h1 bis h3 je Ansicht messen und nach Regel gruppieren.
2. Die Anleitung sollte sagen, welche Ansichten `umbruch` und `kontrast` *nicht* abdecken (Dialoge, Spiele, „Was ist neu?“). Dann prüft der Design-Prüfer genau diese gezielt in Firefox und WebKit, statt die schon gedeckten noch einmal. Hier hat erst der eigene Lauf über die Dialoge den Fund gebracht.
