# Zeitreise-Bilder, Pakete Z3 und Z4: Nachprüfung durch `bild-recherche` (14.12.2026)

Helfer: `bild-recherche` (sonnet / medium), 14.12.2026, Auftrag: Zeitreise-Bilder Z3 und Z4 nachprüfen. Bericht wörtlich; die geprüfte Vorschlagsdatei lag im Scratchpad und ist hier in den JSON-Blöcken vollständig enthalten.

## Prüftiefe (ehrlich)

- **Im Repository nichts geändert.** Das Skript legt nur `.qa-output/foto-cache/` an (nicht in Git). Die Änderungen an `.claude/agents/*` im Arbeitsbaum stammen nicht von mir. Arbeitsdateien: `/tmp/claude-0/s/245646116875/scratchpad/z34/` (`z34.json` mit allen 17 Blöcken, `z3.json`, `z4.json`, `nurpruefen.log`, `vorschau/tafel.jpg`, `vorschau-focus/tafel.jpg`, `api/`, `img/`).
- **Wirklich gelesen:**
  - Rohtext (`action=raw`) aller 17 Dateiseiten, dazu `other_versions` und Versionsgeschichte aller 17 plus Ersatz.
  - Lizenz und Urheber über die API.
  - Löschantragsseiten und Diskussionsseiten aller 17 (34 Seiten) sowie das Löschprotokoll der betroffenen Dateien.
  - Alle 17 Bilder als 960-px-Vorschau angesehen, dazu die Kartenkopf-Tafeln `--vorschau` (Handy 320×260, Rechner 700×260).
  - Geograph-Seite der Santa Maria.
- **Nicht geprüft:** Originale in voller Größe (Lesbarkeit der Namen auf den Stolpersteinen), die Quellen hinter den Commons-Angaben (Canadian War Museum, af.mil, Cleveland), Rechtslage der Lichtinstallation „Tribute in Light“, echter Test bei 320 px im Browser (Sache des `design-pruefer`).
- **Commons bremste stark** (429 mit `retry-after` bis 43 s). Ich habe gewartet und gebündelt; sonst keine Probleme.
- **Alle 17 Foto-IDs sind frei** (kein Treffer in `app/world-photos.json`, `app/journey-photos.json`, `tests/fixtures/stable-ids.json`, `docs/bilder/`). Der Treffer „pont-du-gard“ in `stable-ids.json` ist die Karten-ID `building-pont-du-gard`, kein Foto. Keine der 17 Karten hat bisher ein `image`.
- **Gemeinsam:**
  - Alle Bilder sind mindestens 960 px breit (kleinstes: Hōkūleʻa mit 1728 px).
  - Kein Löschantrag bei 16 von 17 Dateien.
  - Ein Fall mit Löschantrag: Mohenjo-daro (siehe unten, Ersatz).
  - Diskussionsseite nur bei Reichstag (ein „Published“-Hinweis, harmlos).
  - Keine Warnbausteine (copyvio, FoP, Marke) im Rohtext.
- **Belastende Themen:** Alle fünf Bilder zeigen Orte, Gegenstände oder Kunst. Es gibt keine Opfer, keine Gewalt, keine Waffen im Einsatz, keine Leichen und keine brennenden Türme.

## Überblick

| Karte | Foto-ID | Ergebnis | Darstellung |
|---|---|---|---|
| history-polynesia | hokulea-1976 | einbauen (Nachbau, Foto von 1976 benennen) | focus 50% 55% |
| history-bronze | derbeden-bronze-tools | einbauen (`autor_abweichung_ok` wegen Kyrillisch) | focus 50% 45% |
| history-reunification | reichstag-west-view | einbauen (Heute-Foto, Panorama) | focus 56% 50% |
| history-ww1 | cummings-poppy-field-1918 | einbauen (Gemälde, Label „Gemälde“) | focus 50% 50% |
| history-holocaust | stolpersteine-stierstrasse | einbauen (Bildunterschrift sorgfältig) | focus 50% 55% |
| history-berlin_wall_build | berlin-wall-memorial-bernauer | einbauen | focus 30% 50% |
| history-september11 | tribute-in-light-2006 | einbauen mit offener Rechtsfrage (Installation) | focus 55% 45% |
| history-medieval_cities | luebeck-markt | einbauen | focus 50% 55% |
| history-voyages1492 | nao-santa-maria-nachbau | einbauen (Nachbau, Hochformat) | focus 50% 62% |
| history-steam | newcomen-maschine-modell-hunterian | **schwach**, Entscheidung nötig | contain (schwach) |
| history-railway | locomotion-no-1-nachbau | einbauen (Nachbau von 1975) | focus 35% 55% |
| history-electric_light | edison-gluehlampen-1879-1880 | einbauen, im Kartenkopf schwach | focus 50% 62% |
| history-maya | tikal-tempel-i-und-ii | einbauen (dunstig, aber tragfähig) | focus 40% 40% |
| history-greece | hephaisteion-agora-athen | einbauen | focus 60% 40% |
| history-rome | pont-du-gard | einbauen (Doppelungsgefahr) | focus 50% 40% |
| history-khipu | inka-khipu-cleveland | einbauen (`autor_abweichung_ok`, TIF) | focus 50% 50% |
| history-mohenjo-daro | marchants-bazaar-mohenjo-daro | **Ersatz**, Kandidat Saqib fällt durch | focus 50% 55% |

## Z3

### 1. history-polynesia: Hōkūleʻa (einbauen)
- **Motiv:** Das Doppelrumpf-Kanu Hōkūleʻa mit zwei hellbraunen Krabbenscheren-Segeln auf blauem Meer, Berge dahinter. Es ist ein **Nachbau**, gebaut 1975. Das Foto zeigt die Ankunft in Honolulu nach der Reise von Tahiti am 26.08.1976. Es ist scharf und farbig. Auf Deck stehen kleine, nicht erkennbare Personen. Auf den Segeln sind die Hawaii-Flagge und die US-Flagge zu sehen, dazu Begleitboote (Küstenwache).
- **Datei:** https://commons.wikimedia.org/wiki/File:Hokule'a.jpg, 1728×1152, eine Version, kein Löschantrag. Die Datei wird bei 960 px enden.
- **Urheber, Lizenz:** Phil Uhl, CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/), Own work. Namensnennung und Weitergabe unter gleichen Bedingungen nötig.
- **Commons-Bearbeitung:** keine.
- **Alt-Text (vorläufig):** Ein langes Segelkanu mit zwei Rümpfen und zwei großen hellbraunen Segeln fährt auf dem blauen Meer. Menschen stehen an Bord, kleine Boote begleiten es.
- **Auflage für die Textrunde:** Das ist ein Nachbau von 1975, und das Foto ist von 1976, nicht aus der Zeit „um 1000“ der Karte. Es nennt nicht „die alten Seefahrer“.
- **Ersatz:** nicht nötig.

### 2. history-bronze: Bronzewerkzeuge aus Derbeden (einbauen)
- **Motiv:** Vier Tüllenäxte, ein Meißel, vier große gebogene Sicheln, eine Scheibe und eine Pfeilspitze auf grauem Tuch im Museum (Nationalmuseum Baschkortostan). Es ist ruhig und scharf. Unten links steht ein kyrillisch-baschkirischer Zettel. Die Pfeilspitze ist ein winziges Detail.
- **Datei:** https://commons.wikimedia.org/wiki/File:Bronze_tools_-_Derbeden_treasure_-_Bashkortostan_National_Museum.jpg, 5111×2835, Aufnahme 01.11.2025, eine Version, kein Löschantrag.
- **Urheber, Lizenz:** Лапоть (Lapot), CC0 (https://creativecommons.org/publicdomain/zero/1.0/). Keine Namensnennung nötig; der Nachweis nennt sie trotzdem.
- **Skript-Befund:** `--nur-pruefen` lehnte zuerst ab, obwohl der Name wörtlich stimmt. `vereinfacht()` in `scripts/foto-regeln.mjs` behält nur a bis z und 0 bis 9, kyrillische Namen werden leer. Darum `autor_abweichung_ok` mit Begründung (siehe Ideen).
- **Darstellung:** `focus 50% 45%`. Auf dem Handy bleiben Äxte und Sicheln im Bild, auf dem Rechner ist der Zettel teilweise sichtbar (stört wenig). `contain` ginge auch.
- **Alt-Text (vorläufig):** Auf einem grauen Tuch liegen alte Werkzeuge aus grünlich schimmerndem Metall: oben Äxte, in der Mitte große, gebogene Sicheln.
- **Auflage:** Die Datierung des Hortfunds steht nicht auf Commons. Die Bildunterschrift sagt nur „aus der Bronzezeit“, der `fakten-pruefer` prüft das. Die Karte spricht von „altem Werkzeug neben neuem Material“; das Foto zeigt nur Bronze, nicht den Vergleich mit Stein.

### 3. history-reunification: Reichstag von Westen (einbauen)
- **Motiv:** Das Reichstagsgebäude in Berlin im Abendlicht, blauer Himmel, schwarz-rot-goldene Fahnen. Davor stehen sehr kleine Besucher, die nicht erkennbar sind. Es ist ein Foto von **heute** (04.11.2007). Das Bild ist ein Featured Picture und eines der Bilder des Jahres (POTY 2009).
- **Datei:** https://commons.wikimedia.org/wiki/File:Reichstag_building_Berlin_view_from_west_before_sunset.jpg, 8347×3157 (2,6:1), eine Version. Kein Löschantrag. Die Diskussionsseite enthält nur einen „Published“-Hinweis.
- **Urheber, Lizenz:** Jürgen Matern, CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/). Namensnennung und Weitergabe unter gleichen Bedingungen nötig. Der Rohtext trägt `Licensed-FOP|Germany`.
- **Commons-Bearbeitung:** Das Panorama wurde auf Commons aus fünf Einzelaufnahmen zusammengesetzt (rektilineare Projektion). Dafür steht im JSON `commons_bearbeitung`.
- **Darstellung:** `focus 56% 50%`. Auf dem Handy bleiben Kuppel, Giebel und die große Fahne im Bild, auf dem Rechner das ganze Gebäude.
- **Alt-Text (vorläufig):** Das Reichstagsgebäude in Berlin mit Säulen und einer Glaskuppel. Davor wehen schwarz-rot-goldene Fahnen unter blauem Himmel.
- **Auflage:** Die Bildunterschrift sagt „heute“ (Foto 2007), nicht „1990“. Das Bundesarchiv-Bild von 1990 (736 px) ist zu schmal und kommt nicht in Frage.

### 4. history-ww1: Mohnfeld, Aquarell von 1918 (einbauen)
- **Motiv:** Ein Aquarell: ein weites Feld mit leuchtend rotem Mohn, grüne Büsche, ein blauer Hügel und ein blasser Himmel. Es zeigt keine Menschen und keinen Kampf. Es wirkt wie ein stilles Landschaftsbild.
- **Datei:** https://commons.wikimedia.org/wiki/File:Vivian_Cummings_-_A_Poppy_Field,_France_CWM_20110004-024.jpeg, 2024×923 (2,2:1), eine Version, kein Löschantrag.
- **Urheber, Lizenz:** Vivian John Cummings, Baustein `PD-art-two|PD-Canada|PD-old-auto-1923` (gemeinfrei). Der Rohtext belegt: gemalt zwischen August und November 1918, Canadian War Museum, Beaverbrook Collection. Quelle: http://www.warmuseum.ca/collections/artifact/2216499. Keine Namensnennung nötig. Die Lebensdaten des Malers sind weiterhin nicht belegt; die Gemeinfreiheit stützt sich auf `PD-Canada` und `PD-old-auto-1923` (Commons-Einschätzung).
- **Commons-Bearbeitung:** keine genannt (es ist eine Reproduktion des Aquarells).
- **Label:** „Gemälde“ (Aquarell), im JSON gesetzt.
- **Darstellung:** `focus 50% 50%`. Auf dem Handy bleibt etwa die mittlere Hälfte, das Mohnband bleibt ganz. Es sieht gut aus.
- **Alt-Text (vorläufig):** Ein Aquarell von einem großen Feld mit leuchtend roten Mohnblumen. Dahinter stehen grüne Büsche, ein bläulicher Hügel und ein blasser Himmel.
- **Auflage:** Die Unterschrift erklärt kurz, dass Mohn ein Zeichen des Erinnerns ist. Der Rohtext sagt dazu: Das Gedicht „In Flanders Fields“ (1915) machte ihn zum Symbol der Toten. Das Bild entstand, als der Maler im Lazarett lag (Fleckfieber der Schützengräben); das gehört nicht in den Kindertext.

### 5. history-holocaust: Stolpersteine, Berlin-Friedenau (einbauen)
- **Motiv:** 14 Stolpersteine (Messing-Gedenkplatten) im Kopfsteinpflaster vor einer Granitkante, ruhig und ohne Menschen. In der 960-px-Vorschau sind die Namen nicht lesbar. In voller Größe (8144 px) wären sie wahrscheinlich lesbar. Die Ausgabe am Kartenkopf ist 960 px, die Namen bleiben aber auf der Seite unleserlich klein.
- **Datei:** https://commons.wikimedia.org/wiki/File:Stolpersteine_Stierstraße_21_Berlin-Friedenau_01.jpg, 8144×5424, Aufnahme 04.04.2026 (ein sehr neues Bild), eine Version, kein Löschantrag.
- **Urheber, Lizenz:** Leonhard Lenz, CC0 (https://creativecommons.org/publicdomain/zero/1.0/). Keine Namensnennung nötig, der Nachweis nennt sie trotzdem.
- **Commons-Bearbeitung:** keine.
- **Darstellung:** `focus 50% 55%`. Die Platten liegen in beiden Köpfen in der Mitte.
- **Alt-Text (vorläufig):** Im Pflaster einer Straße in Berlin liegen viele kleine goldene Gedenkplatten nebeneinander. Es sind Stolpersteine, sie erinnern an Menschen, die früher hier gewohnt haben.
- **Auflage:** Im Alt-Text keine Namen. Die Unterschrift sagt, dass Stolpersteine an Menschen erinnern, die hier gewohnt haben und verfolgt wurden. Die Karte sollte ein Elternteil begleiten (Entscheidung `kinder-redaktion`).

### 6. history-berlin_wall_build: Mauerstück an der Bernauer Straße (einbauen)
- **Motiv:** Ein erhaltenes Stück der Berliner Mauer aus grauem Beton mit Rundkappe und Rissen, daneben die rostroten Stahlstäbe der Gedenkstätte, im Frühlingslicht. Im Hintergrund stehen drei bis vier kleine Besucher hinter den Stäben, ein Paar ist halb erkennbar (Frau mit Jacke). Es gibt keine Soldaten und keine Flucht.
- **Datei:** https://commons.wikimedia.org/wiki/File:Berlin_Wall_Memorial_at_Bernauer_Straße_01.jpg, 5032×2816, Aufnahme 06.04.2025, eine Version, kein Löschantrag.
- **Urheber, Lizenz:** Ad Meskens, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Namensnennung und Weitergabe unter gleichen Bedingungen nötig. Der Commons-Artist-Text enthält die Bitte „© Ad Meskens / Wikimedia Commons“ und eine Mitteilung bei Gebrauch außerhalb von Wikimedia (erwünscht, keine Pflicht der Lizenz). Im Nachweis nur „Ad Meskens“.
- **Commons-Bearbeitung:** keine.
- **Darstellung:** `focus 30% 50%`. Auf dem Handy bleiben Mauer und einige Stäbe, auf dem Rechner das ganze Bild.
- **Alt-Text (vorläufig):** Ein langes Stück der Berliner Mauer aus grauem Beton steht zwischen Bäumen. Daneben stehen rostrote Stäbe in einer Reihe. Es ist ein Gedenkort in Berlin.
- **Auflage:** Das Bild ist von heute (Gedenkstätte), nicht von 1961. Die Unterschrift sagt das. Es sind einzelne Besucher im Hintergrund, nicht erkennbar genug für ein Problem.
- **Ersatz:** nicht nötig.

### 7. history-september11: Tribute in Light (einbauen, mit offener Rechtsfrage)
- **Motiv:** Zwei Lichtsäulen steigen nachts aus der Skyline von Lower Manhattan in den Himmel, Blick von Liberty State Park (New Jersey), 11.09.2006. Es gibt keine Türme, keinen Rauch und keine Menschen. Es ist ein stilles Gedenken. Die Stadtfenster sind sehr dicht und wirken im Kleinen unruhig, aber nicht verstörend.
- **Datei:** https://commons.wikimedia.org/wiki/File:Tribute_in_Light_(air_force_2)_tilt_corrected.jpg, 2984×1967, zwei Versionen (12.09.2009, beide von Ilmari Karonen: Wiederherstellung des Farbprofils), kein Löschantrag.
- **Urheber, Lizenz:** Denise Gould (US Air Force), Bausteine `PD-USGov-Military-Air Force` und `PD-retouched-user|Ilmari Karonen`. API-Kurzlizenz „Public domain“. Quelle: af.mil. Keine Namensnennung nötig, der Nachweis nennt sie trotzdem.
- **Commons-Bearbeitung:** „Neigung und Perspektive in hugin korrigiert“ (Ilmari Karonen). Im JSON steht `commons_bearbeitung`.
- **Offene Rechtsfrage (an Claude und den Nutzer):** Das Foto ist als Regierungsarbeit frei. Ob die Lichtinstallation selbst (Künstler LaVerdiere und Myoda) als Werk geschützt ist, habe ich nicht geklärt. In den USA gibt es keine Panoramafreiheit. Commons führt das Bild in der Kategorie „Tribute in Light“, ohne Warnbaustein oder Löschantrag. Die Quelle ist ein Foto der Air Force. Ich sehe das Risiko als gering, aber es ist nicht juristisch belegt. Ersatz-Option: `File:Tribute in Light in 2010.jpg` (US Marine Corps, 4248×2832), trägt `Copyright-tag-still-required`, ist also rechtlich schwächer und hat dasselbe Installationsrisiko. Ich empfehle das Air-Force-Bild.
- **Darstellung:** `focus 55% 45%`. Die beiden Lichtsäulen bleiben im Handy- und im Rechnerkopf.
- **Alt-Text (vorläufig):** Nachts leuchten zwei lange blaue Lichtstrahlen aus der Stadt New York hoch in den Himmel. Unten glitzern viele Fenster in den Hochhäusern am Wasser.
- **Auflage:** Die Unterschrift nennt „zum Gedenken, jedes Jahr am 11. September“ und zeigt, dass es ein Licht ist, kein Foto vom Tag der Anschläge (2006, fünf Jahre danach).

## Z4

### 8. history-medieval_cities: Marktplatz in Lübeck (einbauen)
- **Motiv:** Markttag auf dem Marktplatz vor dem Lübecker Rathaus (dunkle, glasierte Ziegelwand mit grünen Türmchen), Marktstände, blauer Himmel. Im Vordergrund stehen zwei Personen von hinten, weitere kleine Personen im Hintergrund, keine erkennbaren Gesichter. Auf einem Stand steht „Freitag Lübeck“ (Markenname eines Standbetreibers).
- **Datei:** https://commons.wikimedia.org/wiki/File:Luebeck_Markt_09.jpg, 5157×3360, Aufnahme 14.05.2018, zwei Versionen (am selben Tag „revised“). Kein Löschantrag. Wiki Loves Monuments 2018.
- **Urheber, Lizenz:** J.-H. Janßen, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Namensnennung und Weitergabe unter gleichen Bedingungen nötig. Auf der Dateiseite steht ein langer Hinweis: Der Name gehört zur Namensnennung, Nutzung in sozialen Medien ist ausgeschlossen, der Eindruck einer Unterstützung des Fotografen soll nicht entstehen. Das betrifft eine normale Website nicht. Der Name muss exakt „J.-H. Janßen“ lauten.
- **Commons-Bearbeitung:** keine.
- **Darstellung:** `focus 50% 55%`. Rathaus, Türmchen und Stände bleiben im Handy- und im Rechnerkopf.
- **Alt-Text (vorläufig):** Ein Markt mit Ständen vor einem alten Rathaus mit dunkler Ziegelwand und grünen Türmchen in Lübeck. Menschen laufen über das Kopfsteinpflaster.
- **Auflage:** Das Foto ist von heute (2018). Die Karte erzählt von mittelalterlichen Städten; die Unterschrift sagt „Der Markt in Lübeck, heute“.

### 9. history-voyages1492: Nachbau der Santa Maria (einbauen)
- **Motiv:** Ein dreimastiges Holzschiff mit rotem Wimpel liegt im Hafenbecken, grünes Wasser, blauer Himmel. Es ist der **Nachbau** „Nao Santa Maria“, der im Juni 2026 elf Tage im Sovereign Harbour in Eastbourne (England) lag. Geograph bestätigt das: „during its eleven day visit from 18th-29th June 2026“. Es ist ruhig, ohne Eroberungsszene. Auf dem Achterdeck stehen zwei winzige Personen.
- **Datei:** https://commons.wikimedia.org/wiki/File:The_Nao_Santa_Maria_replica_representing_the_flagship_of_Christopher_Columbus_-_geograph.org.uk_-_8349670.jpg, 3439×5159 (Hochformat), eine Version, kein Löschantrag. Der Rohtext hat nur den Baustein „Geograph from structured data“ (die Beschreibung kommt aus Geograph).
- **Urheber, Lizenz:** Andrew Diack, CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/). Die Lizenz ist auf der Geograph-Seite bestätigt. Namensnennung und Weitergabe unter gleichen Bedingungen nötig. Quelle: Geograph Britain and Ireland.
- **Commons-Bearbeitung:** keine.
- **Darstellung:** `focus 50% 62%`. Mit `contain` war das Schiff im Kopf nur etwa 175 px breit und schwach (Tafel `vorschau/`). Mit `focus 50% 62%` füllen Rumpf, Masten und Deck das Handy-Bild, und auf dem Rechner bleibt der Rumpf mit den Rahen sichtbar (Tafel `vorschau-focus/`). Der Kopf des Hauptmastes wird dabei abgeschnitten.
- **Alt-Text (vorläufig):** Ein Nachbau des Segelschiffs Santa Maria mit drei Masten und rotem Wimpel liegt in einem Hafen. Das Schiff ist aus dunklem Holz.
- **Auflage:** Unterschrift „Nachbau“, nicht „das Schiff von 1492“. Der Hafen liegt in England, nicht in Spanien oder der Karibik.

### 10. history-steam: Newcomen-Modell, Hunterian Museum (schwach, Entscheidung nötig)
- **Motiv:** Ein dunkles Holz-Metall-Modell einer Newcomen-Dampfmaschine (Kessel, Zylinder, Balken, Trichter) in einer Glasvitrine im Hunterian Museum, Glasgow. Es ist das Modell, das James Watt Mitte des 18. Jahrhunderts reparierte (Beschreibung des Urhebers).
- **Datei:** https://commons.wikimedia.org/wiki/File:Newcomen_engine_model_(Hunterian_museum).jpg, 2988×4358 (Hochformat), Aufnahme 27.11.2021, eine Version, kein Löschantrag.
- **Urheber, Lizenz:** Andy Dingley, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Namensnennung und Weitergabe unter gleichen Bedingungen nötig.
- **Commons-Bearbeitung:** keine.
- **Befund Bildwirkung:** Das Foto ist ein Handyfoto mit starken Spiegelungen im Glas, einem hellen Fleck unten in der Maschine und angeschnittenen Schildern am linken Rand. Als 260 px hoher Kartenkopf ist es schwach. Mit `contain` wird die Maschine nur etwa 175 px breit mit großen Rändern. Mit `focus` wird sie auf dem Rechner so stark gekappt, dass man nur Rahmen und Spiegelungen sieht (Tafel `vorschau-focus/`). Das Thema ist erkennbar, aber das ist das schwächste Bild von Z4.
- **Empfehlung:** Es zählt als „einbauen, aber nur mit Zustimmung des `design-pruefer`“ (`contain`). Ein geprüfter Ersatz ist nicht da: Ich habe nach diesem Befund keine neue Suche gemacht, weil der Auftrag nur bei einem durchgefallenen Kandidaten einen Ersatz erlaubt und ich das Bild als Grenzfall (schwach, aber frei und sachlich richtig) eingestuft habe. Falls der Nutzer ein besseres Bild will: Newcomen-Maschinen in Außenansicht (z. B. Dartmouth, Elsecar) neu suchen.
- **Alt-Text (vorläufig):** Ein Modell einer alten Dampfmaschine aus dunklem Holz und Metall steht in einer Glasvitrine in einem Museum.
- **Auflage:** Unterschrift „Modell“ (Museumsstück), nicht „die erste Dampfmaschine“.

### 11. history-railway: Nachbau der Locomotion No. 1 (einbauen)
- **Motiv:** Eine schwarze Dampflok mit hohem, senkrechtem Schornstein und Kohlenwagen fährt mit Rauch durch Herbstwald, drei Leute in historischer Kleidung auf dem Führerstand. Das Bild ist ein Featured Picture (Bild des Jahres 2025). Es ist der **Nachbau von 1975** der Locomotion No. 1 (Eröffnung Stockton–Darlington, 1825), im Besitz des National Railway Museum, aufgenommen am 01.11.2025 auf der North Yorkshire Moors Railway. Die Zahl „54“ am Schornstein gehört zum Nachbau.
- **Datei:** https://commons.wikimedia.org/wiki/File:Locomotion_No._1_New_Bridge.jpg, 5510×3401, eine Version, kein Löschantrag. Bild auch auf bahnbilder.ch.
- **Urheber, Lizenz:** Kabelleger, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Namensnennung und Weitergabe unter gleichen Bedingungen nötig.
- **Commons-Bearbeitung:** keine.
- **Darstellung:** `focus 35% 55%`. Lok und Wagen bleiben im Kopf, auf dem Rechner sind sie größer.
- **Alt-Text (vorläufig):** Eine kleine alte Dampflok mit hohem Schornstein zieht schwarze Kohlenwagen durch einen herbstlichen Wald. Dichter Dampf steigt auf. Auf der Lok stehen drei Männer.
- **Auflage:** Unterschrift „Nachbau von 1975“, das Original von 1825. Doppelung: `invention-railway` hat kein Bild; wenn es eines bekommt, nicht dasselbe Foto verwenden.

### 12. history-electric_light: Edison-Glühlampen von 1879 und 1880 (einbauen, im Kartenkopf schwach)
- **Motiv:** Zwei frühe Edison-Glühlampen auf weißem Untergrund (SPARK Museum of Electrical Invention): links eine Lampe von 1880 mit der ersten Schraubfassung („Kerosene Can Lid Base“), rechts die Lampe der Neujahrsvorführung von 1879 mit Pappfaden. Oben liegt ein Elektrostift (Edisons Electric Pen). Alle Beschriftungen sind englisch.
- **Datei:** https://commons.wikimedia.org/wiki/File:Thomas_Edison_Lightbulbs_1879-1880.jpg, 2592×3872 (Hochformat), Aufnahme 16.08.2007, eine Version, kein Löschantrag.
- **Urheber, Lizenz:** HumanisticRationale (Commons: „HumanisticRationale at English Wikipedia“), CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/). Namensnennung nötig (keine Weitergabe unter gleichen Bedingungen). Das Bild wurde 2008 von der englischen Wikipedia nach Commons übertragen.
- **Commons-Bearbeitung:** keine.
- **Befund Bildwirkung:** Das Foto ist schräg von oben aufgenommen, hat Spiegelung auf dem Papier und zeigt im Anschnitt Schilder und den Stift. Mit `contain` ist es im Kopf nur ein schmales Streifenbild (Tafel `vorschau/`). Mit `focus 50% 62%` sind die beiden Lampen auf dem Handy gut zu sehen (Tafel `vorschau-focus/`), auf dem Rechner sind sie stark vergrößert und angeschnitten. Ich schlage `focus 50% 62%` vor, aber der `design-pruefer` soll bei 320 px entscheiden.
- **Alt-Text (vorläufig):** Zwei alte Glühlampen aus Glas mit schwarzen Sockeln liegen nebeneinander auf einer hellen Fläche. In jeder Lampe hängt ein dünner Faden.
- **Auflage:** Das sind Museumsstücke von 1879 und 1880, nicht „die erste Glühlampe“. Doppelung: `invention-light` hat kein Bild; wenn es eines bekommt, nicht dieses Foto. Der Ersatz aus Paket 3 (`The Edison Incandescent Lamp detached from and screwed in socket.jpg`, historischer Druck) ist nicht neu geprüft.

### 13. history-maya: Tikal, Tempel I und II (einbauen, dunstig)
- **Motiv:** Die beiden Stufentempel I und II von Tikal (Guatemala), gesehen von einem anderen Tempel (die Beschreibung sagt Tempel IV, die Kategorie Tempel V), ragen über einen Wald, der im Dunst liegt. Im Vordergrund hängen dunkle Büschel in kahlen Ästen. Es ist ein stimmungsvolles, aber unscharfes Bild.
- **Datei:** https://commons.wikimedia.org/wiki/File:Tikal,_Temple_I_and_II_(15772710379).jpg, 5184×3456, Aufnahme 27.04.2014, eine Version, kein Löschantrag. Von Flickr übernommen, durch den Flickreview-Bot als CC BY 2.0 bestätigt (25.08.2017).
- **Urheber, Lizenz:** Arian Zwegers (Brüssel), CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/). Namensnennung nötig (keine Weitergabe unter gleichen Bedingungen).
- **Commons-Bearbeitung:** keine.
- **Darstellung:** `focus 40% 40%`. Beide Tempel bleiben im Kopf, die Spitze des linken Tempels ist auf dem Rechner knapp im Bild.
- **Alt-Text (vorläufig):** Zwei hohe Stufentempel aus hellem Stein ragen aus einem grünen Wald, der im Dunst liegt. Das sind Tempel der Maya-Stadt Tikal.
- **Auflage:** Nicht schreiben, welcher Tempel (I oder II) welcher ist, bis der `fakten-pruefer` es bestätigt (Commons sagt „I hinten links, II vorn rechts“). Das Foto zeigt Ruinen von heute, keine „Maya heute“.

### 14. history-greece: Tempel des Hephaistos über der Agora von Athen (einbauen)
- **Motiv:** Der gut erhaltene dorische Tempel des Hephaistos auf dem Hügel über der Agora, davor Büsche, Palmen und abgeschlagene Säulenstücke im Gras. Es ist ein Quality Image, scharf und freundlich. Keine Personen.
- **Datei:** https://commons.wikimedia.org/wiki/File:Temple_of_Hephaestus_from_ancient_agora_Athens.jpg, 4536×3019, Aufnahme 26.10.2015, eine Version, kein Löschantrag.
- **Urheber, Lizenz:** Jebulon, CC0 (https://creativecommons.org/publicdomain/zero/1.0/). Keine Namensnennung nötig, der Nachweis nennt sie trotzdem.
- **Commons-Bearbeitung:** keine.
- **Darstellung:** `focus 60% 40%`. Der Tempel bleibt im Kopf, auf dem Handy mit Büschen davor.
- **Alt-Text (vorläufig):** Ein alter Tempel mit vielen Säulen steht auf einem Hügel hinter grünen Büschen. Im Gras liegen Reste von Säulen.
- **Auflage:** Die Karte sagt „Fragen stellen“, das Foto zeigt den Ort der Agora (Treffpunkt der Bürger), nicht eine Schule. Die Unterschrift nennt den Tempel nur als Nachbarn der Agora.

### 15. history-rome: Pont du Gard (einbauen)
- **Motiv:** Die dreigeschossige römische Wasserleitungsbrücke Pont du Gard (Südfrankreich) mit Spiegelung im Fluss, unter bewölktem Himmel. Es ist ein Featured Picture, scharf, mit einer Kiesbank im Vordergrund. Keine Personen.
- **Datei:** https://commons.wikimedia.org/wiki/File:Pont_du_Gard_(30).jpg, 4485×2726, Aufnahme 19.02.2019, eine Version, kein Löschantrag. Wiki Loves Monuments 2019.
- **Urheber, Lizenz:** Krzysztof Golik, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Namensnennung und Weitergabe unter gleichen Bedingungen nötig.
- **Commons-Bearbeitung:** keine.
- **Darstellung:** `focus 50% 40%`. Brücke und Spiegelung bleiben im Kopf.
- **Alt-Text (vorläufig):** Eine lange Steinbrücke mit drei Reihen Bögen steht über einem ruhigen Fluss. Im Wasser spiegelt sie sich. Es ist eine römische Wasserleitung.
- **Auflage (Doppelung):** Es gibt schon die Karte `building-pont-du-gard` (noch ohne Bild). Wenn sie ein Bild bekommt, darf sie nicht dasselbe Foto zeigen. Besser jetzt festlegen: Rome bekommt dieses Foto, Pont du Gard ein anderes Foto (z. B. Aufnahme aus anderem Winkel).

### 16. history-khipu: Inka-Khipu, Cleveland Museum of Art (einbauen)
- **Motiv:** Ein Khipu aus Baumwoll- und Wollschnüren mit geknoteten Enden, wie ein Fächer auf cremefarbenem Grund (Inka, etwa 1400 bis 1532, 85×108 cm). Es ist sehr sauber und für Kinder sofort als „Knotenschnur“ lesbar.
- **Datei:** https://commons.wikimedia.org/wiki/File:Peru,_Inca_Period,_15th-16th_Century_-_Inka_Khipu_(Fiber_Recording_Device)_-_1940.469_-_Cleveland_Museum_of_Art.tif, 5968×4958 (TIF), eine Version, kein Löschantrag. Der Rohtext trägt `cc-zero` und `Cleveland Museum of Art-source`.
- **Urheber, Lizenz:** CC0 (https://creativecommons.org/publicdomain/zero/1.0/). Das Commons-Feld Artist ist leer (Hersteller unbekannt). Die Quelle ist https://clevelandart.org/art/1940.469, Credit Line: Gift of John Wise. Darum steht im JSON `autor_abweichung_ok` mit Begründung. Die Ausgabe zeigt „Urheber weicht ab, Ausnahme: …“. Keine Namensnennung nötig.
- **Commons-Bearbeitung:** keine. Das Original ist ein TIF; die Vorschau-Adresse von Commons liefert ein JPEG, `foto-einbau` baut WebP.
- **Darstellung:** `focus 50% 50%`. Auf dem Handy ist das Khipu fast ganz sichtbar, auf dem Rechner (Mitte) zeigt der Kopf die Knoten gut. `contain` war kleiner und schwächer (Tafel `vorschau/` gegen `vorschau-focus/`).
- **Alt-Text (vorläufig):** Eine Hauptschnur, an der viele dünne Schnüre in Braun und Beige herabhängen. In die Schnüre sind kleine Knoten geknüpft.
- **Auflage:** Die Unterschrift sagt „Inka, etwa 1400 bis 1532“, nicht, was die Knoten bedeuten (das ist nicht entziffert).

### 17. history-mohenjo-daro: Straße der Ruinenstadt (Ersatz, der erste Kandidat fällt durch)
- **Der bisherige Kandidat fällt durch:** `File:Mohenjo-daro.jpg` (Saqib Qayyum, CC BY-SA 3.0, 3648×2736, Great Bath).
  - Es gibt eine **Löschantragsseite** `Commons:Deletion requests/File:Mohenjo-daro.jpg`. Der Uploader selbst schrieb am 14.03.2014, er zweifle an der freien Lizenz, weil das Bild auf vielen Webseiten als urheberrechtlich geschützt stehe.
  - Das Löschprotokoll zeigt „Deleted“ am 21.03.2014 durch einen Administrator (`Per Commons:Deletion requests/File:Mohenjo-daro.jpg`).
  - Die Datei existiert heute dennoch mit Versionen vom 09., 15. und 16.03.2014. Wie das zusammenpasst, lässt sich aus den Seiten nicht klären.
  - Ein Bild mit gelöschtem Antrag auf dem eigenen Dateinamen und einem Uploader, der selbst zweifelte, nehme ich nicht. Auch die Dateibeschreibung („granary mound“) nennt die Deutung, die die Karte nicht übernehmen soll.
- **Ersatz (ein geprüfter): `File:Marchants Bazaar Moenjodaro.jpg`**
  - **Motiv:** Eine breite Gasse aus festgetretenem Boden zwischen zwei Mauern aus Backstein führt in die Ferne, im Hintergrund eine Baumreihe. Das zeigt „Straßen verlaufen geordnet“, wie die Karte es erklärt. Keine Personen. Am Rand stehen Absperrseile. Etwas schiefe Aufnahme.
  - **Datei:** https://commons.wikimedia.org/wiki/File:Marchants_Bazaar_Moenjodaro.jpg, 3264×1840, Aufnahme 16.11.2013, hochgeladen 29.09.2014, eine Version, kein Löschantrag, keine Diskussionsseite. Wiki Loves Monuments 2014 Pakistan, Own work.
  - **Urheber, Lizenz:** Quratulain (Commons-Benutzer Qurats), CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/). Namensnennung und Weitergabe unter gleichen Bedingungen nötig.
  - **Commons-Bearbeitung:** keine.
  - **Darstellung:** `focus 50% 55%`. Die Gasse führt auf Handy und Rechner mittig ins Bild.
  - **Alt-Text (vorläufig):** Eine breite Straße zwischen zwei Mauern aus Backsteinen führt durch die Ruinen einer sehr alten Stadt. Der Boden ist sandig, am Ende stehen Bäume.
  - **Auflage:** Der Name „Marchants Bazaar“ und die Beschreibung („Händler, Import und Export“) sind nicht belegt; in der Unterschrift nicht übernehmen. Sie sagt „Eine Straße in den Ruinen von Mohenjo-Daro“. Die Qualität (Handyfoto, HTC) ist mittel, aber das Motiv passt zur Karte.
  - Andere angesehene Kandidaten aus der Kategorie (Usman Ghani, Smn121, Soban, Junhi Han) sind auch frei (CC BY-SA 3.0), aber weniger passend (Bäume, Personen, schräg) oder niedriger aufgelöst. Nicht im Detail geprüft.

## Ausgabe von `node scripts/foto-einbau.mjs /tmp/claude-0/s/245646116875/scratchpad/z34/z34.json --nur-pruefen`

```
Geprüft: 17
  ✔ history-polynesia: hokulea-1976 (Lizenz CC BY-SA 3.0, 1728 px, Urheber passt)
  ✔ history-bronze: derbeden-bronze-tools (Lizenz CC0, 5111 px, Urheber weicht ab, Ausnahme: Der Name ist kyrillisch (Лапоть, Commons-Benutzer Lapot) und stimmt wörtlich mit dem Commons-Feld Artist überein; die Prüfung vereinfacht Namen auf a bis z und 0 bis 9, kyrillische Namen werden dabei leer und gelten als abweichend.)
  ✔ history-reunification: reichstag-west-view (Lizenz CC BY-SA 3.0, 8347 px, Urheber passt)
  ✔ history-ww1: cummings-poppy-field-1918 (Lizenz Public domain, 2024 px, Urheber passt)
  ✔ history-holocaust: stolpersteine-stierstrasse (Lizenz CC0, 8144 px, Urheber passt)
  ✔ history-berlin_wall_build: berlin-wall-memorial-bernauer (Lizenz CC BY-SA 4.0, 5032 px, Urheber passt)
  ✔ history-september11: tribute-in-light-2006 (Lizenz Public domain, 2984 px, Urheber passt)
  ✔ history-medieval_cities: luebeck-markt (Lizenz CC BY-SA 4.0, 5157 px, Urheber passt)
  ✔ history-voyages1492: nao-santa-maria-nachbau (Lizenz CC BY-SA 2.0, 3439 px, Urheber passt)
  ✔ history-steam: newcomen-maschine-modell-hunterian (Lizenz CC BY-SA 4.0, 2988 px, Urheber passt)
  ✔ history-railway: locomotion-no-1-nachbau (Lizenz CC BY-SA 4.0, 5510 px, Urheber passt)
  ✔ history-electric_light: edison-gluehlampen-1879-1880 (Lizenz CC BY 3.0, 2592 px, Urheber passt)
  ✔ history-maya: tikal-tempel-i-und-ii (Lizenz CC BY 2.0, 5184 px, Urheber passt)
  ✔ history-greece: hephaisteion-agora-athen (Lizenz CC0, 4536 px, Urheber passt)
  ✔ history-rome: pont-du-gard (Lizenz CC BY-SA 4.0, 4485 px, Urheber passt)
  ✔ history-khipu: inka-khipu-cleveland (Lizenz CC0, 5968 px, Urheber weicht ab, Ausnahme: Commons-Feld Artist ist leer (Hersteller unbekannt, Inka, etwa 1400 bis 1532); der Nachweis nennt die Sammlung Cleveland Museum of Art (Credit Line: Gift of John Wise), die das Foto auf Commons als CC0 freigegeben hat.)
  ✔ history-mohenjo-daro: marchants-bazaar-mohenjo-daro (Lizenz CC BY-SA 3.0, 3264 px, Urheber passt)
Nicht eingebaut: 0
Exit 0
```
`--vorschau` lief für alle 17 Blöcke (Tafel `vorschau/tafel.jpg`), dazu eine Gegenprobe mit `focus` für Santa Maria, Newcomen, Edison und Khipu (`vorschau-focus/tafel.jpg`).

## JSON-Blöcke (Stand der geprüften Datei `/tmp/claude-0/s/245646116875/scratchpad/z34/z34.json`; `alt_de` ist Platzhalter, `caption` fehlt für die Textrunde, die vorläufigen Alt-Texte stehen oben bei den Karten)

```json
{"karte":"history-polynesia","foto_id":"hokulea-1976","commons_datei":"File:Hokule'a.jpg","author":"Phil Uhl","license":"CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Hokule'a.jpg","alt_de":"TEXTRUNDE","focus":"50% 55%"}
{"karte":"history-bronze","foto_id":"derbeden-bronze-tools","commons_datei":"File:Bronze tools - Derbeden treasure - Bashkortostan National Museum.jpg","author":"Лапоть","license":"CC0 1.0","license_url":"https://creativecommons.org/publicdomain/zero/1.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Bronze_tools_-_Derbeden_treasure_-_Bashkortostan_National_Museum.jpg","alt_de":"TEXTRUNDE","focus":"50% 45%","autor_abweichung_ok":"Der Name ist kyrillisch (Лапоть, Commons-Benutzer Lapot) und stimmt wörtlich mit dem Commons-Feld Artist überein; die Prüfung vereinfacht Namen auf a bis z und 0 bis 9, kyrillische Namen werden dabei leer und gelten als abweichend."}
{"karte":"history-reunification","foto_id":"reichstag-west-view","commons_datei":"File:Reichstag building Berlin view from west before sunset.jpg","author":"Jürgen Matern","license":"CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Reichstag_building_Berlin_view_from_west_before_sunset.jpg","alt_de":"TEXTRUNDE","focus":"56% 50%","commons_bearbeitung":"Auf Commons aus fünf Einzelaufnahmen zu einem Panorama zusammengesetzt."}
{"karte":"history-ww1","foto_id":"cummings-poppy-field-1918","commons_datei":"File:Vivian Cummings - A Poppy Field, France CWM 20110004-024.jpeg","author":"Vivian John Cummings","license":"Public domain (PD-art-two, PD-Canada, PD-old-auto-1923)","license_url":"https://commons.wikimedia.org/wiki/Template:PD-art-two","source_page_url":"https://commons.wikimedia.org/wiki/File:Vivian_Cummings_-_A_Poppy_Field,_France_CWM_20110004-024.jpeg","alt_de":"TEXTRUNDE","label":"Gemälde","focus":"50% 50%"}
{"karte":"history-holocaust","foto_id":"stolpersteine-stierstrasse","commons_datei":"File:Stolpersteine Stierstraße 21 Berlin-Friedenau 01.jpg","author":"Leonhard Lenz","license":"CC0 1.0","license_url":"https://creativecommons.org/publicdomain/zero/1.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Stolpersteine_Stierstraße_21_Berlin-Friedenau_01.jpg","alt_de":"TEXTRUNDE","focus":"50% 55%"}
{"karte":"history-berlin_wall_build","foto_id":"berlin-wall-memorial-bernauer","commons_datei":"File:Berlin Wall Memorial at Bernauer Straße 01.jpg","author":"Ad Meskens","license":"CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Berlin_Wall_Memorial_at_Bernauer_Straße_01.jpg","alt_de":"TEXTRUNDE","focus":"30% 50%"}
{"karte":"history-september11","foto_id":"tribute-in-light-2006","commons_datei":"File:Tribute in Light (air force 2) tilt corrected.jpg","author":"Denise Gould","license":"Public domain (PD-USGov-Military-Air Force)","license_url":"https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Air_Force","source_page_url":"https://commons.wikimedia.org/wiki/File:Tribute_in_Light_(air_force_2)_tilt_corrected.jpg","alt_de":"TEXTRUNDE","focus":"55% 45%","commons_bearbeitung":"Auf Commons von einem anderen Nutzer in Neigung und Perspektive korrigiert."}
{"karte":"history-medieval_cities","foto_id":"luebeck-markt","commons_datei":"File:Luebeck Markt 09.jpg","author":"J.-H. Janßen","license":"CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Luebeck_Markt_09.jpg","alt_de":"TEXTRUNDE","focus":"50% 55%"}
{"karte":"history-voyages1492","foto_id":"nao-santa-maria-nachbau","commons_datei":"File:The Nao Santa Maria replica representing the flagship of Christopher Columbus - geograph.org.uk - 8349670.jpg","author":"Andrew Diack","license":"CC BY-SA 2.0","license_url":"https://creativecommons.org/licenses/by-sa/2.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:The_Nao_Santa_Maria_replica_representing_the_flagship_of_Christopher_Columbus_-_geograph.org.uk_-_8349670.jpg","alt_de":"TEXTRUNDE","focus":"50% 62%"}
{"karte":"history-steam","foto_id":"newcomen-maschine-modell-hunterian","commons_datei":"File:Newcomen engine model (Hunterian museum).jpg","author":"Andy Dingley","license":"CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Newcomen_engine_model_(Hunterian_museum).jpg","alt_de":"TEXTRUNDE","fit":"contain"}
{"karte":"history-railway","foto_id":"locomotion-no-1-nachbau","commons_datei":"File:Locomotion No. 1 New Bridge.jpg","author":"Kabelleger","license":"CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Locomotion_No._1_New_Bridge.jpg","alt_de":"TEXTRUNDE","focus":"35% 55%"}
{"karte":"history-electric_light","foto_id":"edison-gluehlampen-1879-1880","commons_datei":"File:Thomas Edison Lightbulbs 1879-1880.jpg","author":"HumanisticRationale","license":"CC BY 3.0","license_url":"https://creativecommons.org/licenses/by/3.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Thomas_Edison_Lightbulbs_1879-1880.jpg","alt_de":"TEXTRUNDE","focus":"50% 62%"}
{"karte":"history-maya","foto_id":"tikal-tempel-i-und-ii","commons_datei":"File:Tikal, Temple I and II (15772710379).jpg","author":"Arian Zwegers","license":"CC BY 2.0","license_url":"https://creativecommons.org/licenses/by/2.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Tikal,_Temple_I_and_II_(15772710379).jpg","alt_de":"TEXTRUNDE","focus":"40% 40%"}
{"karte":"history-greece","foto_id":"hephaisteion-agora-athen","commons_datei":"File:Temple of Hephaestus from ancient agora Athens.jpg","author":"Jebulon","license":"CC0 1.0","license_url":"https://creativecommons.org/publicdomain/zero/1.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Temple_of_Hephaestus_from_ancient_agora_Athens.jpg","alt_de":"TEXTRUNDE","focus":"60% 40%"}
{"karte":"history-rome","foto_id":"pont-du-gard","commons_datei":"File:Pont du Gard (30).jpg","author":"Krzysztof Golik","license":"CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Pont_du_Gard_(30).jpg","alt_de":"TEXTRUNDE","focus":"50% 40%"}
{"karte":"history-khipu","foto_id":"inka-khipu-cleveland","commons_datei":"File:Peru, Inca Period, 15th-16th Century - Inka Khipu (Fiber Recording Device) - 1940.469 - Cleveland Museum of Art.tif","author":"Cleveland Museum of Art","license":"CC0 1.0","license_url":"https://creativecommons.org/publicdomain/zero/1.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Peru,_Inca_Period,_15th-16th_Century_-_Inka_Khipu_(Fiber_Recording_Device)_-_1940.469_-_Cleveland_Museum_of_Art.tif","alt_de":"TEXTRUNDE","focus":"50% 50%","autor_abweichung_ok":"Commons-Feld Artist ist leer (Hersteller unbekannt, Inka, etwa 1400 bis 1532); der Nachweis nennt die Sammlung Cleveland Museum of Art (Credit Line: Gift of John Wise), die das Foto auf Commons als CC0 freigegeben hat."}
{"karte":"history-mohenjo-daro","foto_id":"marchants-bazaar-mohenjo-daro","commons_datei":"File:Marchants Bazaar Moenjodaro.jpg","author":"Quratulain","license":"CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Marchants_Bazaar_Moenjodaro.jpg","alt_de":"TEXTRUNDE","focus":"50% 55%"}
```
(In der Datei `z34.json` steht kein `caption`-Feld; es wird in der Textrunde ergänzt.)

## Offene Fragen

An Claude:
1. **Newcomen (history-steam)** ist das schwächste Bild (Spiegelung, Hochformat). Soll ein Ersatz gesucht werden (Außenansicht einer Newcomen-Maschine) oder reicht `contain` nach Sicht des `design-pruefer`?
2. **Edison (history-electric_light)** und **Tikal** sind nur mittel im Kartenkopf (Hochformat bzw. Dunst). Auch das gehört zur Sicht des `design-pruefer` bei 320 px.
3. **Doppelungen vermeiden:** `building-pont-du-gard`, `invention-railway`, `invention-light` haben noch kein Bild. Das Pont-du-Gard-Foto gehört nur einer Karte (hier `history-rome`), Locomotion und Edison-Lampen ebenso.
4. **Foto-IDs:** Sie sind deutsch-englisch gemischt (z. B. `edison-gluehlampen-…`, `nao-santa-maria-nachbau`). Die Regeln verlangen nur kleine Kebab-IDs; sagt Bescheid, falls einheitlich Englisch gewünscht ist.

An den Nutzer:
1. **Tribute in Light (11. September):** Das Foto ist frei (Air Force), aber ob die Lichtinstallation als Werk geschützt ist, ist nicht geklärt (keine US-Panoramafreiheit). Ist das Risiko für eine Kinder-Lernseite vertretbar, oder soll ein anderes Motiv gesucht werden (z. B. ein Mahnmal-Foto)?
2. **Holocaust, Weltkrieg, Mauer:** Die Auswahl (Stolpersteine, Mohn-Aquarell, Mauerstück) ist aus meiner Sicht für 5 bis 10 Jahre vertretbar. Die Entscheidung liegt beim Nutzer; die `kinder-redaktion` soll die Unterschriften prüfen.

## Ideen

1. **Namensprüfung im Skript auch für nicht-lateinische Namen.** Anlass: `--nur-pruefen` lehnte „Лапоть“ ab, obwohl Vorschlag und Commons gleich lauten. `vereinfacht()` in `scripts/foto-regeln.mjs` behält nur a bis z und 0 bis 9, kyrillische, griechische oder chinesische Namen werden leer. Nutzen: Bilder von Urhebern mit solchen Namen brauchen keine Ausnahme mehr (bei Paket 4 Bronze, später bei vielen Museums- und Wikimedia-Fotos); ein Test mit „Лапоть“ und einem Namen mit Akzent sichert das (`\p{L}\p{N}` statt a bis z).
2. **Kartenkopf für Hochformate.** Anlass: Santa Maria, Newcomen und Edison sind Hochformate; mit `contain` sind sie im Kopf nur etwa 175 px breit mit Rändern, mit `focus` wird auf dem Rechner (700×260) nur ein Band sichtbar. Nutzen: Eine Variante „Hochformat: Bild links, Rand in Kartenfarbe, Text rechts“ oder ein ruhiger Hintergrund aus demselben Bild (unscharf) würde diese Fotos besser zeigen. Das gehört zusammen mit der BACKLOG-Idee „Kopf für schmale Bilder“ (Z2) und ist Sache des `design-pruefer`.

## Für meine Anleitung

1. **Nicht-lateinische Urhebernamen:** Der Satz zum Urheber-Vergleich fehlt: „`vereinfacht()` macht kyrillische, griechische und chinesische Namen leer; dann hilft nur `autor_abweichung_ok` (Name wörtlich gleich), bis das Skript es kann.“ Außerdem steht dort noch nicht, dass auch ein leeres Artist-Feld (Cleveland, Museums-Uploads) `autor_abweichung_ok` braucht.
2. **Löschprotokoll prüfen:** Es fehlt der Schritt, auch das Löschprotokoll der Datei (`list=logevents&letitle=File:…`) und nicht nur die Löschantrags-Seite zu lesen, und die Versionsgeschichte (`iilimit=10`). Bei Mohenjo-daro stand der Hinweis nur dort („Deleted“ 2014, Datei existiert trotzdem). Zum Feld `commons_bearbeitung` (ganzer Satz mit Punkt) sagt die Anleitung auch nichts; sie sollte es nennen.

## Was daraus wurde

Claude, 14.12.2026. Eingebaut wird nichts davon im Zeitreise-PR zu Z1 (PR #157); Z3 und Z4 kommen nach Z2 mit eigener Textrunde.

- **16 Bilder plus Ersatz Mohenjo-daro:** gehen so in die Textrunde Z3/Z4. Die Auflagen oben (Nachbau, „heute“, Modell, keine Namen auf den Stolpersteinen, kein Tempelname bei Tikal ohne Beleg) bekommt der `karten-autor` mit.
- **Tribute in Light:** Das Foto ist frei, die Rechte an der Lichtinstallation sind nicht geklärt; die Bildregel verlangt geklärte Rechte. Vor der Textrunde sucht die `bild-recherche` ein Motiv ohne Werkschutz, zuerst den „Survivor Tree“ am Memorial (ein Baum, der die Anschläge überlebte; ein Baum ist kein Kunstwerk). Gibt es keinen freien, guten Ersatz, entscheidet der Nutzer.
- **Newcomen (Dampfmaschine):** Ersatz suchen (Außenansicht einer erhaltenen Newcomen-Maschine), sonst entscheidet der `design-pruefer` mit `contain`. Edison und Tikal: Sicht des `design-pruefer` bei 320 px beim Einbau.
- **Doppelungen:** Pont du Gard, Locomotion und Edison-Lampen gehören nur `history-rome`, `history-railway` und `history-electric_light`; `building-pont-du-gard`, `invention-railway` und `invention-light` bekommen andere Fotos.
- **Foto-IDs:** beim Einbau englisch wie der Bestand (z. B. `nao-santa-maria-replica`, `edison-bulbs-1879-1880`); IDs werden erst mit dem Einbau fest.
- **Idee 1 (Urhebernamen in anderer Schrift):** im PR, der Z3/Z4 einbaut: `vereinfacht()` in `scripts/foto-regeln.mjs` mit Buchstaben aller Schriften, Test mit „Лапоть“; dann braucht Bronze keine Ausnahme mehr.
- **Idee 2 (Kopf für Hochformate):** zusammen mit der BACKLOG-Idee „Kopf für schmale Bilder“ aus Z2 beim Umbau-Schritt 5 (Karte).
- **Für meine Anleitung 1 und 2:** in PR #157 in die Anleitung der `bild-recherche` (leeres oder nicht lateinisches „Artist“ braucht `autor_abweichung_ok`; Löschprotokoll und Versionsgeschichte lesen); `commons_bearbeitung` stand dort schon.
- **Belastende Themen** (Stolpersteine, Mohn-Aquarell, Mauerstück, Lichtgedenken): passen zur Entscheidung des Nutzers vom 14.12.2026 („nur Gedenkorte und Gegenstände, aber nie ohne Bild“); die Bildunterschriften prüft die `kinder-redaktion` in der Textrunde besonders.
