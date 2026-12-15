# Design-Prüfung PR #160 „Kartenkopf am Handy“ (design-pruefer, 15.12.2026)

Helfer: `design-pruefer`, opus / high, im Hintergrund auf dem Stand b1d9f307 gegen den alten Stand von `test-live`. Bilder lagen im Scratchpad und gehen mit dem Chat verloren. Rohtext unverändert bis auf die Überschriften; was daraus wurde, steht am Ende.

Was ich gemacht habe: Messungen und Bilder in Chromium (320, 320 mit großer Schrift, 768, 899, 900, 1280, 1440, beim Fuß auch 1920) und in WebKit mit dem Profil „iPhone 13“ (390 × 664, Tippen mit `tap`). Dazu Ankunft nach Tippen (Startmotiv, „Dazu passt“, Suche, Zurück), Querformat 844 × 390 und 926 × 428, Ladesprung in allen drei Engines und alle Kacheln der UNO-Briefmarke in „Dazu passt“ von 320 bis 1280 px. Alle Dateien liegen in `/tmp/claude-0/s/245646116875/scratchpad/dp160/`. Im Repository habe ich nichts geändert.

### 1. Gesamteindruck je Breite
- **320 px (normal und große Schrift):** Weltzeile, Titel und Fotoanfang stehen jetzt im ersten Bildschirm (Titel bei 190 statt 599 px). Kein Überlauf (scrollWidth = Fensterbreite auf allen 7 Karten).
- **390 × 664 (WebKit, Touch):** Deutlich besser. Wer aus der App kommt, sieht Titel und ganzes Foto. Vorher war bis 486 px gerollt und das Foto halb weg.
- **768 px:** Die Reihenfolge Titel, Bild mit Bildtext, Einleitung ist klar. Die Motivkachel ist hier 152 statt 140 px hoch.
- **899 / 900 px:** Die Grenze passt. 899 zeigt das Foto groß über die ganze Spalte (760 × 360). Ab 900 ist alles Pixel für Pixel wie vorher (alle Messwerte gleich, nur die UNO-Karte hat das neue Bild).
- **1280 / 1440 px:** Bei Fotokarten unverändert. Bei Karten ohne Foto ist die Kachel jetzt eine große leere Fläche mit einem Zeichen.
- **Fuß:** Jetzt ruhig und mittig auf allen Breiten, auch bei 1920 px und in den Zuständen „Wird vorbereitet …“ und „Bereit“.

### 2. Befunde

**Blockierend:** keine.

**Vor dem Merge beheben**

V1. **Ankunft ab 900 px bei niedrigem Fenster schneidet das Foto ab.** Das ist ein Rückschritt durch Entscheidung 4.
- Bild neu: `/tmp/claude-0/s/245646116875/scratchpad/dp160/ankunft/webkit-neu-quer-926-dazu-passt.png`
- Bild alt: `/tmp/claude-0/s/245646116875/scratchpad/dp160/ankunft/webkit-alt-quer-926-dazu-passt.png`
- Was passiert: Großes Handy quer (926 × 428), auf der Elefantenkarte die Kachel „Großer Panda“ antippen. Neu rollt die Seite um 338 px, der Titel steht oben (36 px), das Foto steht bei −109 bis 251 px, Kopf und Ohren des Pandas sind weg. Alt: Titel bei 188 px, Foto 43 bis 403 px, ganz sichtbar.
- Ursache: Ab 900 px steht das Bild nicht unter dem Titel, sondern daneben und senkrecht mittig. „Titel oben“ (`start`) schiebt es nach oben hinaus. Die Annahme „Foto steht darunter“ aus Entscheidung 4 gilt nur unter 900 px.
- Betroffen sind große Handys quer: 915 bis 932 px breit, 412 bis 430 px hoch.
- Vorschlag: Ab 900 px (zwei Spalten) den ganzen `.wissenskarte-kopf` oben ansetzen statt des Titels, oder dort `center` lassen. Dazu ein Schritt in `wissenskarte` bei 926 × 428 mit Gegenprobe.
- Bei 844 × 390 (eine Spalte) ist es gut: Es wird nicht gerollt, Titel bei 262 px, oberer Fotorand bei 329 px.

V2. **Ausschnitt der UNO-Briefmarke in „Dazu passt“ ist unruhig.** Klein, aber genau die Lehre aus PR #159.
- Probenbogen: `/tmp/claude-0/s/245646116875/scratchpad/dp160/fokus-bogen.png`
- Kacheln: `/tmp/claude-0/s/245646116875/scratchpad/dp160/kachel/neu-460-history-september11-kachel.png` und `/tmp/claude-0/s/245646116875/scratchpad/dp160/kachel/neu-320-person-nelson_mandela-kachel.png`
- Die Briefmarke ist die erste Kachel auf drei Karten: Mandela, Zweiter Weltkrieg, 11. September (alt gleich).
- Was falsch ist: Mit der Vorgabe `50% 20%` liegt das Schild „Historischer Druck“ auf „TOWARD“. Bei 460 px (flachste Kachel) ist „APRIL 25, 1945“ waagerecht mitten durchgeschnitten.
- Vorschlag: `"focus": "50% 45%"` am Foto `un-briefmarke-1945`. Damit stehen „UNITED NATIONS“ und „APRIL 25, 1945“ bei 320, 390, 460, 560 und 1280 px ganz in der Kachel; das Schild liegt nur auf dem Rest von „TOWARD“. Bei 55 % und 65 % rutscht „UNITED“ unter das Schild. Im Kopf ändert der Wert nichts sichtbar, dort gilt `contain`.
- Gut: Die Briefmarke steht auf der Karte zum 11. September neutral über dem Text mit „Terroristen“. Der Fund aus PR #159 (Flaggen) ist erledigt.

**Feinschliff**

F1. **Die Weltzeile wiederholt den Zurück-Knopf.**
- Bild: `/tmp/claude-0/s/245646116875/scratchpad/dp160/shots/webkit-390-animal-african-savanna-elephant-neu-erst.png`
- Bei direktem Aufruf oder aus der Weltliste steht „← Die Tierwelt“ als Knopf, 20 px darunter „Die Tierwelt“ als Weltzeile. Vorher lag das Foto dazwischen.
- Bei Karten mit Zusatz („Zeitreise · 24. Oktober 1945“) und bei Ankunft über „Zurück“ stört es nicht.
- Vorschlag: Unter 900 px ohne Zusatz die Weltzeile weglassen, wenn der Knopf schon die Welt nennt. Oder gleich lassen, aber bewusst entscheiden.

F2. **Eingebettete Karte `#world/route/moon-to-sea` (Route „Vom Mond bis zum Meer“).**
- Bild neu: `/tmp/claude-0/s/245646116875/scratchpad/dp160/ankunft/webkit-neu-g-route-direkt.png`
- Bild alt: `/tmp/claude-0/s/245646116875/scratchpad/dp160/ankunft/webkit-alt-g-route-direkt.png`
- Bild ganze Seite, oben: `/tmp/claude-0/s/245646116875/scratchpad/dp160/route-neu-oben.png`
- (a) Der Stationstitel „Warum verändert der Mond seine Form?“ steht jetzt etwa 150 px unter der gleichlautenden Zeile „Station 1 von 7: Warum verändert der Mond seine Form?“, also zweimal im ersten Bildschirm.
- (b) „Station 1/7 · Löse die Mini-Frage …“ und „Wissenschaft & Weltall“ kleben als zwei graue Metazeilen zusammen (etwa 10 px Abstand).
- (c) Bei direktem Aufruf reicht der Titel bis 606 px, liegt also 6 px hinter der Leiste. Die Zeichnung ist nicht mehr im ersten Bildschirm; alt war ihr oberer Teil zu sehen.
- Vorschlag: In eingebetteten Karten die Weltzeile weglassen oder mehr Abstand nach dem Stationshinweis.
- Den Wechsel von Station zu Station habe ich nicht geprüft.

F3. **Motivkachel ohne Titel.**
- Bilder: `/tmp/claude-0/s/245646116875/scratchpad/dp160/shots/chromium-320x700-history-steam-neu-erst.png`, `/tmp/claude-0/s/245646116875/scratchpad/dp160/shots/chromium-768x1024-science-gps-neu-erst.png` und `/tmp/claude-0/s/245646116875/scratchpad/dp160/shots/chromium-1280x800-science-gps-neu-erst.png`
- Am Handy wirkt sie ruhig, und „Rate mal!“ kommt 54 px früher. Ab 900 px ist sie eine 500 × 260 px große, fast leere Fläche mit einem Zeichen; das sieht nach Platzhalter aus.
- Das große, mittige Zeichen (bei Zeitreise ein Uhrpfeil) kann wie ein Knopf wirken.
- Zwischen 561 und 899 px ist die Kachel 152 statt 140 px hoch (Zeichen 112 px plus 2 × 20 px Innenabstand). Der Entwurf nennt „am Handy höchstens 140“.
- Vorschlag: Ab 900 px flacher (etwa 200 px) oder das Weltbild aus dem Bildvorrat bald nachziehen; zwischen 561 und 899 px das Zeichen auf 88 px.

F4. **Fuß im Zustand „Bereit“ hat ein einzelnes Wort in der letzten Zeile.**
- Bild: `/tmp/claude-0/s/245646116875/scratchpad/dp160/fuss/chromium-1280-neu-bereit.png`
- „… Quellenlinks brauchen / Internet.“
- Vorschlag: `text-wrap: pretty` (oder `balance`) für `.offline-learning p`.

F5. **Am alten Stand gesehen (kein Bestandsschutz):** Bei 900 px (zwei Spalten, Bild 405 × 360) schneidet `cover` den Elefanten an Stoßzahn und Rüsselspitze ab.
- Bild: `/tmp/claude-0/s/245646116875/scratchpad/dp160/shots/chromium-900x900-animal-african-savanna-elephant-neu-erst.png`
- Das galt schon vorher. Bei 899 px (eine Spalte) ist das Tier ganz zu sehen.

### 3. Was gut ist (bitte so lassen)
- **Ankunft:** Über Startmotiv, „Dazu passt“ und Suche wird bei 390 × 664 gar nicht gerollt. Titel und Foto stehen im Bild. Der Fokus liegt auf dem Titel, ohne sichtbaren Rahmen.
- **Zurück nach „Dazu passt“:** Die angetippte Kachel steht jetzt ganz über der Leiste. Alt lag ihr unteres Ende dahinter; der Rollsprung um 164 px ist genau diese Korrektur.
- **Kein Ladesprung:** Titel und Einleitung bewegen sich in Chromium, Firefox und WebKit bei 320 und 390 px um 0 px (UNO, Maathai, Elefant, Null; Bilder festgehalten und dann freigegeben).
- **Abstände und Rangfolge im Kopf:** Weltzeile zu Titel 10 px, Titel zu Bild 16 px, Bild zu Einleitung 16 px. Der Bildtext ist durch die weiße Fläche klar als Bildtext zu erkennen.
- **Desktop-Kopf ab 900 px:** in allen Messwerten gleich wie vorher.
- **Fuß:** eine Achse, Knöpfe nebeneinander (768 bis 1920 px) oder untereinander (320 und 390 px), alle 48 px hoch. Zustände „Wird vorbereitet …“ und „Bereit“ mittig.
- **Briefmarke im Kopf:** scharf, das Schild steht über der Marke statt auf ihr, der Bildtext übersetzt die englischen Wörter.
- **Hover:** Nach dem Tippen klebt keine Hervorhebung an einem Element mit Hover-Stil (Foto und Bild haben keinen).

### 4. Nicht geprüft
- Echte Geräte und echtes Safari: Playwright-WebKit misst Bricolage enger.
- Bildschirmleser, Tab-Reihenfolge im neuen Kopf.
- Wechsel von Station zu Station in der Route.
- Schließen von „Für Eltern“ und anderen Dialogen über der Leiste.
- Firefox nur beim Ladesprung.
- Schutzränder (Notch und Home-Leiste).
- Bewegung immer reduziert, ohne Vergleich zu „normal“.

### Ideen
1. **Ankunftsprobe für zwei Spalten bei niedrigem Fenster** (926 × 428) in `wissenskarte`. Dass das Foto ganz im Bild bleibt, prüft der Entwurf nur bei 390 × 664. Ohne diesen Fall wäre V1 durchgegangen.
2. **`text-wrap: pretty` für kurze, mittige Texte** (Fuß, Kennwörter, Kacheltexte in „Dazu passt“). Einzelne Wörter in der letzten Zeile wirken bei mittigem Text am Rechner unruhig (F4), und der Aufwand ist klein.

### Für meine Anleitung
1. **Den Scratchpad teilen sich Hauptsitzung und Helfer.** Eigene Bilder gehören in einen eigenen Unterordner. Einen vorhandenen Ordner nie verschieben, solange ein eigener Lauf hineinschreibt: Playwright legt den Ordner beim nächsten `screenshot` neu an, und `mv` schiebt den alten dann hinein. So lagen fremde Dateien kurz in einem Unterordner; ich habe sie zurückgelegt.
2. **Bei Rollzielen nicht nur Handy hochkant messen.** Ankunft und Rollen auch ab 900 px mit niedrigem Fenster (Handy quer, 926 × 428) prüfen: Dort wechselt der Kopf auf zwei Spalten, und „Titel oben“ bedeutet etwas anderes. Der Punkt „Im Fenster heißt über der Leiste“ nennt bisher nur 390 × 760.

## Was daraus wurde

| Befund oder Vorschlag | Entscheidung |
|---|---|
| V1 Ankunft quer bei 926 × 428 schneidet das Foto ab | Behoben wie V1 der [Code-Prüfung](2026-12-15-kopf-handy-code-pruefung.md): Ab 900 px rollt der ganze Kartenkopf nach oben. Neuer Testschritt `ankunftFotokarte` bei 926 × 428 mit Touch verlangt das ganze Foto neben dem Titel im Fenster. |
| V2 Ausschnitt der UNO-Briefmarke | Behoben: `"focus": "50% 45%"` am Foto `un-briefmarke-1945` (`app/world-photos.json`). |
| F1 Weltzeile wiederholt den Zurück-Knopf | BACKLOG (Phase 1, Punkt 26, Prüfungen von PR #160), mit dem Kartenkopf in 3b1 entscheiden. |
| F2 Route: (a) Stationstitel doppelt, (b) Metazeilen kleben, (c) Titel bei direktem Aufruf 6 px hinter der Leiste | (b) behoben: Stationszeile 16 px groß mit 12 px Abstand zur Karte (`app/article-atlas.css`), der Testschritt `ankunftRoute` verlangt mindestens 12 px. (a) und (c) BACKLOG (ebenda), mit der Idee, den Routenkopf zu einer Zeile zusammenzufassen. |
| F3 Motivkachel ohne Titel | Behoben: bis 899 px 140 px hoch mit 88 px großem Zeichen, ab 900 px 200 px mit 112 px (`app/kern/karte/karte.css`). Echte Bilder für diese Karten kommen aus dem Bildvorrat. |
| F4 Fuß mit einem Wort in der letzten Zeile | Behoben: `text-wrap: pretty` für den Offline-Text im Fuß (`app/kern/kern.css`). |
| F5 Elefant bei 900 px angeschnitten (Altbestand) | BACKLOG (ebenda). |
| Idee 1 Ankunftsprobe bei zwei Spalten und niedrigem Fenster | übernommen in `tests/browser/wissenskarte.mjs`: „QUER_GROSS“ |
| Idee 2 `text-wrap: pretty` für kurze, mittige Texte | Für den Fuß übernommen in `app/kern/kern.css`: „text-wrap: pretty“. Für Kennwörter und Kacheltexte erst, wenn dort ein einzelnes Wort in der letzten Zeile auffällt; bisher gibt es dazu keinen Befund. |
| Anleitung 1 eigener Unterordner für Bilder | übernommen in `.claude/agents/design-pruefer.md`: „eigenen, neuen Unterordner“ |
| Anleitung 2 Rollziele auch ab 900 px bei niedrigem Fenster | übernommen in `.claude/agents/design-pruefer.md`: „926 × 428“ |
