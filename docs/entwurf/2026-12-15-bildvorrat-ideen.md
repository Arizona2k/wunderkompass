# Bildvorrat für die Higgsfield-Testphase: Ideen und Prioritäten

Helfer: `ideen-scout` (opus / high), 15.12.2026, fertig gegen 01:17 Uhr. Bericht wörtlich.


Ich habe nichts geändert. Gelesen habe ich die Fehlerliste (ganz, 128 Zeilen), den Higgsfield-Entwurf, die Stilproben, VISION, STATUS, BACKLOG (Punkte 9, 26 und 29, Ideen-Sammlung, Higgsfield-Abschnitte), dazu `app/world-index.ts`, `app/playground-catalog.ts`, `app/research-catalog.ts` und `app/learning-overview.ts`.

### Vorweg: 5 Punkte, die die Liste prägen

1. **Sechs Welten statt sieben.** Der Auftrag und `VISION.md` nennen sieben Welten. Die App hat sechs (`WORLD_CATEGORIES` in `app/world-index.ts`): Die Tierwelt, Zeitreise, Große Köpfe, Erfindungen, Bauwerke, Wissenschaft & Weltall. Ich ordne die sechs vorhandenen zuerst. „Weltall“ sowie „Erde & Natur“ kommen nur als Vorrat für eine spätere Teilung.
2. **Maskottchen: Meeresschildkröte, genauer die Suppenschildkröte.** Meeresschildkröten finden ihren Weg über das Erdmagnetfeld (Lohmann-Labor der UNC, NSF). Das ist eine echte Verbindung zum Kompass. Die Suppenschildkröte hat schon eine Karte in der App. Gegen die Eule spricht die Nähe zu Duolingo, gegen einen Bären die Nähe zum Erzähler-Bären von Khan Academy Kids. Fuchs und Eule haben keine fachliche Verbindung zum Kompass. Damit die Anatomie stimmt: Flossen statt Beinen, Hornschnabel ohne Zähne, keine Ohren, Kopf nicht einziehbar.
3. **Bögen sparen Aufträge.** Stempelmotive lassen sich als 2×2-Bogen in einem Auftrag erzeugen, mit breiten Abständen, und dann zerschneiden. Das geht auch für Posen, sobald A1 als Vorlage steht. Dabei sieht ein Satz einheitlicher aus, und man braucht ein Viertel der Aufträge. Bei rund 2 Bildern je Stunde rechne ich mit etwa 30 % Ausschuss.
4. **Hintergrund.** Vorher prüfen, ob das Modell eine durchsichtige PNG liefert (in der Higgsfield-Anleitung steht `output_format` bei gpt_image_2_6). Wenn nicht: flaches Papier `#EDF1EA` als bewusstes rundes Medaillon. Ein Papiergrund passt sonst später nicht zur geplanten Nachtkarte (Umbau-Schritt 8).
5. **Schrift, die die KI gern hineinmalt.** Kompassrosen ohne N/O/S/W, Uhren ohne Ziffern, Bücher von der Deckelseite, Karten nur von der leeren Rückseite, keine Flaggen, Münzen ohne Prägung. Das gehört in jeden Prompt-Kern.

### 1. Prioritätsliste (58 Bilder, Nr. = Reihenfolge der Erzeugung)

Sets: **M** = Maskottchen (A1 geht als `image_references` in jeden M- und Z-Auftrag) · **Z** = Zustände · **R** = Bereiche · **V** = Versuchsaufbau · **W** = Welten-Atlas (Horizont auf 60 % Höhe, Hauptmotiv in der mittleren Hälfte, damit es sich auf 21:9 und am Handy auf 4:3 zuschneiden lässt) · **E** = Spielthemen · **S** = Stempelbogen (einfarbig, nur Motiv, den Ring setzt der Code) · **L** = Labor · **N** = neue Themen (wie W)

| Nr | Gr. | Ort (wann) | Nutzen | Format | Prompt-Kern | Set |
|---|---|---|---|---|---|---|
| 1 | A | Start, erster Besuch | Ein Gesicht sagt „Hallo“ | 1:1 | A young green sea turtle explorer with correct front flippers, toothless beak and small canvas satchel, waving one flipper, full body, three-quarter view. | M (Vorlage) |
| 2 | A | Tagesfrage, „Schon gewusst?“ | Lädt zum Staunen ein | 1:1 | The turtle looking up in wonder, beak slightly open, eyes wide. | M |
| 3 | A | Nach „Richtig!“ | Freude ohne Punkte | 1:1 | The turtle beaming, both front flippers raised, tiny leaves swirling. | M |
| 4 | A | „Noch nicht richtig“ | Ein Fehler ist okay | 1:1 | The turtle with a warm encouraging look, holding out a small lantern as if to say: let's look again. | M |
| 5 | A | „Brauchst du einen Tipp?“ | Der Tipp wirkt wie Hilfe | 1:1 | The turtle holding a magnifying glass over a fern leaf. | M |
| 6 | A | Vorlesen, Wissensbuch | Vorlesen ist sofort erkennbar | 1:1 | The turtle holding an open book seen from the plain cover side, absorbed. | M |
| 7 | A | Lernreisen, „Weiter entdecken“ | Lust auf den nächsten Schritt | 1:1 | The turtle walking along a dashed path with its satchel, side view. | M |
| 8 | A | „Was ist neu?“ | Neues entdecken | 1:1 | The turtle looking through small binoculars to the right. | M |
| 9 | A | Hilfe, „So geht's“ | Zeigt, wohin man tippt | 1:1 | The turtle pointing to the right with one flipper, friendly. | M |
| 10 | A | Spielende, Stempel | Der Belohnungsmoment | 1:1 | The turtle pressing a round rubber stamp onto paper with both flippers. | M |
| 11 | A | Experte, Knobeln | Knobeln ist normal | 1:1 | The turtle thinking, flipper at beak, looking at a pocket compass with no markings. | M |
| 12 | A | Offline, Nachtkarte | Ruhe statt Schreck | 1:1 | The turtle asleep on a sandbank under a thin crescent moon. | M |
| 13 | G | Offline-Hinweis | „Du kannst weitermachen“ | 1:1 | The turtle on a rock at dusk studying the blank back of a folded paper map by lantern light. | Z |
| 14 | G | Seite nicht gefunden | Verirren ist okay, Rückweg zeigen | 1:1 | The turtle at the edge of a drawn landscape that ends in blank paper, puzzled. | Z |
| 15 | G | Fehler, nichts lädt | Kein Alarmgefühl | 1:1 | The turtle calmly untangling a knotted ball of red string. | Z |
| 16 | G | Wissensbuch leer | Zeigt, was hier hineinkommt | 1:1 | An open explorer notebook with blank pages, a pencil and a pressed leaf, the turtle peeking from behind. | Z |
| 17 | G | Neuer, leerer Pass | Das Sammeln beginnt | 1:1 | A small open booklet with empty round stamp spaces, the turtle beside it. | Z |
| 18 | G | Ganze Welt geschafft | Seltener großer Moment | 16:9 | The turtle on a hilltop drawn with contour lines, sunrise behind, looking over the land. | Z |
| 19 | R | Startkachel Spielplatz | Bild gehört eindeutig zum Bereich (BACKLOG 9) | 16:9 | A picnic blanket with face-down cards, small wooden sorting baskets and a spinning top. | R |
| 20 | R | Startkachel Forscherlabor | Statt der dreifachen Gezeitenkurve | 16:9 | An outdoor research table with glass jars, a magnifier, a flask of water, a flashlight and a ball. | R |
| 21 | R | Startkachel Lernreisen | Weg mit Stationen | 16:9 | A dashed route winding through hills, forest and coast with five round waypoints. | R |
| 22 | R | Startkachel Wissensbuch | Sammeln und Nachschlagen | 16:9 | Field notebooks, pressed leaves, feathers and a shell on a wooden table. | R |
| 23 | F | Versuch „Tag und Nacht“ | Eltern sehen, was sie brauchen | 16:9 | A flashlight shining on a ball with a sticker dot in a dim room, one half lit, the other in shadow. | V |
| 24 | F | „Warum schwimmt Eis?“ | Vermuten vor dem Tun | 16:9 | A clear glass of water with an ice cube floating, most of it below the surface. | V |
| 25 | F | „Ein Modellvulkan“ | Sicherheit sichtbar: offene Schale | 16:9 | An open shallow bowl on a tray, foam bubbling up, a measuring spoon beside it. | V |
| 26 | F | „Wasser verschwindet?“ | Zeigt den fairen Vergleich | 16:9 | Two identical shallow bowls with equal water, one on a sunny sill, one on a shaded shelf. | V |
| 27 | F | „Tröpfchen am kalten Glas“ | Zeigt den Vergleich | 16:9 | Two glasses side by side, the ice-water one beaded with droplets outside, the other dry. | V |
| 28 | F | „Platten und Gebirge“ | Tun statt lesen | 16:9 | Two tea towels on a table pushed together, rising into folds like ridges. | V |
| 29 | B | Kopf Tierwelt | Welt sofort erkennbar | 16:9 | Savanna waterhole with an African elephant, two giraffes and an acacia as an atlas landscape. | W |
| 30 | B | Kopf Zeitreise | Zeit als Weg von alt nach neu | 16:9 | A path running left to right past a stone hand axe, a pyramid, a paper scroll, a printing press and a rocket, in this order. | W |
| 31 | B | Kopf Große Köpfe | Denken sichtbar, ohne Menschen | 16:9 | A thinker's desk with brass telescope, microscope, quill and inkpot, seashells and test tubes. | W |
| 32 | B | Kopf Erfindungen | Technik zum Anfassen | 16:9 | A workbench with gears, a light bulb, a bicycle wheel, an unmarked compass and a paper glider. | W |
| 33 | B | Kopf Bauwerke | „Was trägt?“ | 16:9 | A stone arch bridge and a suspension bridge over a river, a canal lock with a small boat in front. | W |
| 34 | B | Kopf Wissenschaft & Weltall | Mond und Meer verbunden; ersetzt die Notzeichnung | 16:9 | Night coast with a full moon over the sea, tide line on wet sand, a small telescope. | W |
| 35 | B | Vorrat: eigene Welt Weltall | Für die Teilung nach VISION | 16:9 | Earth and Moon in space, both lit from the same side by a distant Sun at left. | W |
| 36 | B | Vorrat: Erde & Natur | Ebenso | 16:9 | A river valley with a cliff of visible rock layers, forest and a quiet volcano far away. | W |
| 37 | E | Spielthema Länder & Weltkarte | Ersetzt Vorschauen mit falschen Knöpfen | 16:9 | Map pins, a dashed route and a pocket compass on the plain back of a folded map. | E |
| 38 | E | Tiere & Lebensräume | Wie oben | 16:9 | Animal tracks crossing bands of sand, snow and mud, a feather beside. | E |
| 39 | E | Erde & Wetter | Wie oben | 16:9 | A weather vane, a rain gauge and a stone with a fossil shell under changing clouds. | E |
| 40 | E | Geschichte & Ideen | Wie oben | 16:9 | A wooden box of old things: a key, an unmarked coin, an oil lamp, a spindle. | E |
| 41 | E | Wissen verbinden | Ziel 6 als Bild | 16:9 | A leaf, a shell, a gear, a crystal and a feather linked by a dashed thread. | E |
| 42 | C | Stempel der Welten 1 | Sammeln am Spielende | 1:1 | Four round single-color ink stamp motifs in a 2×2 grid with wide gutters: elephant head, hand axe, magnifier over leaf, light bulb. | S |
| 43 | C | Stempel der Welten 2 und Bereiche | Wie oben | 1:1 | Same grid: arch bridge, crescent moon over a wave, spinning top, round flask. | S |
| 44 | C | Abzeichen (`BADGES`) | Wie oben | 1:1 | Same grid: volcano, breaking wave, cloud with raindrops, four concentric rings for Earth's layers. | S |
| 45 | C | Abzeichen 2 | Wie oben | 1:1 | Same grid: footprints on a dashed line, a globe with meridian lines only, a leaf, an open book seen from the cover. | S |
| 46 | F | Kopf Wetterstation | Labor wirkt einladend | 16:9 | A hilltop weather station with wind vane, cup anemometer and rain gauge, cumulus building. | L |
| 47 | F | Kopf Ebbe & Flut | Gezeiten im Bild | 16:9 | A tidal flat at low tide, boats resting on mud, water channels, a far lighthouse. | L |
| 48 | F | Kopf Jahreszeiten | Ein Baum im Jahreslauf | 16:9 | One oak in four segments: spring blossom, summer green, autumn orange, winter bare with snow. | L |
| 49 | F | Kopf Wasserkreislauf | Wege des Wassers | 16:9 | Sea, rising mist, a cloud raining on a mountain, a river flowing back to the sea, no arrows. | L |
| 50 | F | Kopf Vulkan-Werkstatt | Ohne Opfer, ohne Schäden | 16:9 | A volcano with a gentle lava flow at night, seen from far away. | L |
| 51 | H | Neues Thema Tiefsee | Tiere, Plattengrenzen, Licht | 16:9 | A hydrothermal vent chimney with tube worms and a glowing anglerfish in darkness. | N |
| 52 | H | Von der Natur abgeschaut | Tiere ↔ Erfindungen | 16:9 | A kingfisher diving beak-first beside a close-up burdock burr with tiny hooks. | N |
| 53 | H | Die Nacht | Nachttiere, Mond, Licht | 16:9 | Night meadow with a barn owl in flight, a hedgehog, fireflies, the Milky Way and distant town lights. | N |
| 54 | H | Urzeit und Fossilien | Fossilien statt Dino-Rekonstruktion | 16:9 | A cliff of rock layers with an ammonite and a trilobite exposed, a brush and hammer beside. | N |
| 55 | H | Der Boden lebt | Nahrungsnetz, Pilze, Wasser | 16:9 | A cut-away of soil under a meadow: earthworm tunnels, roots, fungal threads, a mole tunnel. | N |
| 56 | H | Supersinne der Tiere | Schall, Magnetismus, Licht | 16:9 | A bat hunting a moth at dusk, a sea turtle swimming, a shark near the seafloor. | N |
| 57 | H | Geld und Tauschen | Handel, Papier, Bronze | 16:9 | Cowrie shells, salt crystals, an unmarked bronze coin and a balance scale on cloth. | N |
| 58 | D | Lernreisen nur ohne `photo` | Einheitliche Reiseköpfe | 16:9 | Je Reise eine Atlas-Landschaft zum Thema; erst nach der Bestandsaufnahme, denn `app/journey-index.json` hat schon `photo`-Felder | W |

**Fachlich echte Verbindungen der neuen Themen (Ziel 6).** Je Thema prüfen, ob es das schon als Karte gibt; vor dem Einbau braucht jede Verbindung eine Quelle (`fakten-pruefer`).
- **Tiefsee:** heiße Quellen liegen an Plattengrenzen (Labor „Platten bewegen“); Leuchten im Dunkeln führt zum Licht; Tauchboote zu den Erfindungen.
- **Bionik:** Der Eisvogel hat schon eine Karte; Schnabel und Zugnase sowie Klette und Klettband gehören zur Eisenbahn bei den Erfindungen.
- **Nacht:** Schleiereule und Igel haben Karten; dazu das Mondphasen-Labor; Lichtverschmutzung verbindet mit dem elektrischen Licht.
- **Urzeit:** Erdschichten-Labor, Steinwerkzeug, Darwin.
- **Boden:** `science-fungi`, `science-foodweb`, Wasserkreislauf.
- **Supersinne:** `science-sound`, `science-magnetism`, das Maskottchen selbst.
- **Geld:** Timbuktu (Salz und Gold), Papier (Papiergeld in China), Bronze.

Der Körper (VISION) fehlt in der Liste mit Absicht: Ohne Menschen im Bild bleibt nur ein Skelett-Modell, und das zeichnet die KI anatomisch unzuverlässig.

### 2. Vergleich mit kostenlosen Angeboten

| Angebot | Wie Bilder und Figur eingesetzt werden | Was zu uns passt |
|---|---|---|
| [Khan Academy Kids](https://apps.apple.com/US/app/id1378467217) (kostenlos, ohne Werbung, Teil offline) | Fünf Tierfiguren, ein Bär als Erzähler und Begleiter; Kinder sammeln Dinge für die Figuren ([Blog](https://blog.khanacademy.org/kodi-on-the-go/)) | **Eine** Begleitfigur, die führt und ermutigt. Nicht übernehmen: das Sammeln für Figuren (VISION: keine Belohnungsökonomie) und einen Bären |
| [Duolingo ABC](https://apps.apple.com/us/app/learn-to-read-duolingo-abc/id1440502568?l=en) (kostenlos, ohne Werbung, offline) | Figuren, Klang und Animation feiern jeden Erfolg ([SmartBrief](https://www.smartbrief.com/original/strengthen-early-literacy-skills-with-duolingo-abc)) | Sofortige, warme Rückmeldung. Nicht jeden Erfolg feiern: Bei uns kommt der Stempel nur am Spielende (Entscheidung 25.11.2026). Keine Eule |
| [Die Seite mit der Maus](https://www.wdrmaus.de/) (WDR, werbefrei) | Die Maus ist die Marke und steht auf Teaserbildern. Die Navigation ist reiner Text, Sachthemen zeigen Fotos | Maskottchen an Begrüßung und Teasern, nicht in der Leiste. Fakten bleiben Fotos |
| [NASA Space Place](https://spaceplace.nasa.gov/menu/play/earth) | Einheitlich gezeichnete Symbole für die Bereiche, Fotos für Fakten, eine lächelnde Erde als einzige Figur | Gleich gezeichnete Bereichsbilder (Nr. 19 bis 22), keine Gesichter an Dingen |
| [Klexikon](https://klexikon.zum.de/wiki/Klexikon:Willkommen_im_Klexikon) (kostenlos) | Kein Maskottchen, Fotos von Wikimedia Commons | Bestätigt unsere Regel „zuerst freie Originale“. Ein Maskottchen muss sich seinen Platz verdienen und erscheint nur in Momenten (Start, Fehler, Lob, Leere) |

Weitere Quelle zum Maskottchen (am 15.12.2026 nach der [Faktenprüfung](2026-12-15-maskottchen-schildkroete-fakten.md) ersetzt: Die NSF-Seite gab 404 und galt der Unechten Karettschildkröte, das Lohmann-Labor sperrt Abrufe): [Lohmann u. a. 2022, „Magnetic maps in animal navigation“](https://pmc.ncbi.nlm.nih.gov/articles/PMC8918461/), [Pressemeldung der UNC zu jungen Grünen Meeresschildkröten](https://www.eurekalert.org/news-releases/837568).

### 3. Was KI-Bilder hier nicht sollen

- **Fotos auf Wissenskarten ersetzen.** Auch keine Tierporträts oder Dinosaurier im Kartenkopf.
- **Menschen zeigen.** Keine Kinder, auch keine Hände, keine echten Personen, keine kindlich-menschlichen Figuren.
- **Schrift tragen.** Auch nicht als Pseudo-Buchstaben: Kompass-Buchstaben, Uhrziffern, Beschriftungen auf Karten, Buchseiten, Flaggen, Prägungen.
- **Landkarten- oder Kontinentformen zeichnen.** Die KI verzerrt sie; das macht der Code mit echten Daten.
- **Schaubilder ersetzen, die die App selbst erklärt:** Mondphasen, Erdschnitt, Planetenreihe und -größen, Stromkreis. Die gehören korrekt, beschriftet und vorlesbar in den Code (später vielleicht Blender).
- **Ladebilder oder Kartenrücken.** Laden muss leicht sein; Muster wie ein Memory-Rücken werden als SVG schärfer und kleiner.
- **Pokale, Sterne, Münzen, Medaillen** (VISION).
- **Belastendes zeigen:** Katastrophenschäden, Opfer, belastende Themen der Zeitreise (dort nur Gedenkorte als Foto).
- **Bekannten Figuren ähneln:** Eule, Bär, Maus, Elefant als Maskottchen. Keine Dinge mit Gesicht (wie das verworfene „Kompass-Wesen“).
- **Ins Offline-Startpaket**, ohne dass das Größenbudget gemessen ist.

### Für meine Anleitung

1. **Neuer Abschnitt „Bild- und Design-Ideen“** (Vorschlag zum Übernehmen):
   „Bei Bildideen nennst du je Bild: Ort in der App und Moment, Nutzen für Kinder in einem Satz, Format, Motiv als englischen Prompt-Kern ohne Stilsatz und das Set. Prüfe jedes Motiv: keine Menschen (auch keine Hände), keine Schrift, Zahlen oder Buchstaben (auch nicht auf Kompassrose, Uhr, Karte, Buch, Flagge, Münze), keine Länderformen, keine Schaubilder, die die App erklärt, richtige Anatomie. Nenne die bekannteste Figur, der es ähneln könnte. Lies vorher `docs/entwurf/2026-11-25-stilproben.md` und die Regel „Bilder“ in `CLAUDE.md`, und prüfe, ob der Ort schon ein freies Foto hat (`app/world-photos.json`, `photo` in `app/journey-index.json`).“
2. **Neuer Abschnitt „Neue Themen“, dazu eine Korrektur am Rahmen:**
   „Je neues Thema: eine Leitfrage für 5- bis 10-Jährige, mindestens drei vorhandene IDs aus `app/world-catalog.json`, `app/research-catalog.ts` oder `app/playground-catalog.ts`, an die es fachlich echt anknüpft (je Verbindung ein Satz), ob es dafür wahrscheinlich freie Fotos gibt, und heikle Punkte nach der Katalog-Einordnung. Prüfe vorher, ob es das Thema schon als Karte gibt.“
   Dazu: Die Welten stehen in `WORLD_CATEGORIES` (`app/world-index.ts`, sechs Stück), nicht in sieben wie in `VISION.md`. Bei Bildaufträgen gilt das Format des Auftrags statt „höchstens 8 Ideen“.

### Ideen

1. **Das Maskottchen ist eine echte Art mit Karte.** Antippen der Schildkröte (zum Beispiel auf dem Start) führt zur Karte der Suppenschildkröte, und dort steht ein Satz zum Magnetsinn mit Verbindung zu `science-magnetism`. **Nutzen:** Das Kind lernt etwas über die Figur, statt nur einen Schmuck zu sehen; das ist Ziel 6. **Anlass:** Lohmann/NSF, siehe oben. **Vor dem Einbau:** Der `fakten-pruefer` bestätigt, welche Art in den Studien untersucht wurde (Unechte Karettschildkröte sicher, Suppenschildkröte zu belegen).
2. **Test „KI-Illustration nie im Kartenkopf“.** Ein Unit-Test, der rot wird, wenn eine Datei aus `content/ki-illustrationen/` (oder ihre WebP-Fassungen) in `app/world-photos.json` oder einer Kartenbild-Liste auftaucht, und der für jedes KI-Bild Auftragstext, Datum und die Kennzeichnung „KI-Illustration“ verlangt. **Nutzen:** Kinder sehen auf Wissenskarten nur echte Fotos, auch wenn Bilder später aus dem Vorrat eingebaut werden. **Anlass:** Mit 60 bis 100 Bildern auf Vorrat ist eine Verwechslung beim Einbau zu erwarten. Bisher sichert das nur ein Satz in `CLAUDE.md` („Neue Regel nur mit Prüfung“).

Relevante Dateien: /home/user/wunderkompass/docs/entwurf/2026-12-15-higgsfield-design-bilder.md, /home/user/wunderkompass/app/world-index.ts, /home/user/wunderkompass/app/playground-catalog.ts, /home/user/wunderkompass/app/research-catalog.ts, /home/user/wunderkompass/app/learning-overview.ts, /home/user/wunderkompass/app/journey-index.json, /home/user/wunderkompass/.claude/agents/ideen-scout.md

## Was daraus wurde

- Idee 1: übernommen in `docs/entwurf/2026-12-15-higgsfield-design-bilder.md` („Das Maskottchen führt zu seiner Karte“), mit der Prüfung der Art durch den `fakten-pruefer` vor dem Einbau.
- Idee 2: übernommen in `docs/entwurf/2026-12-15-higgsfield-design-bilder.md` („KI-Illustration nie im Kartenkopf“), als Test im ersten PR, der ein Bild aus dem Vorrat einbaut.
- Für meine Anleitung 1: übernommen in `.claude/agents/ideen-scout.md` („Bild- und Design-Ideen“).
- Für meine Anleitung 2: übernommen in `.claude/agents/ideen-scout.md` („Neue Themen“, „gilt das Format des Auftrags“).
