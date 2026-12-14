# Zeitreise-Bilder, Paket Z1: Nachprüfung durch `bild-recherche` (14.12.2026)

Auftrag: die acht Kandidaten aus [Paket 3](2026-11-25-bilder-zeitreise-erfindungen-paket-3.md) und der Nachsuche für Apollo 11, Schrift, Buchdruck, Pyramiden, Steinwerkzeuge, Timbuktu, Papier und den ersten Motorflug auf Dateiseite, Lizenz, Löschanträge, Größe und Bildwirkung prüfen und mit `--nur-pruefen` belegen. Bildtexte schreibt danach die Textrunde. Bericht des Helfers wörtlich, Entscheidung am Ende.

---

# Nachprüfung Zeitreise Paket Z1 (8 Karten), 14.12.2026

Im Repository habe ich nichts geändert. Die laufenden Änderungen im Arbeitsbaum (z. B. `app/world-photos.json` Blauwal-Caption, `.claude/agents/*`, `discovery`) stammen nicht von mir. Die Prüfläufe haben dort nichts geschrieben.

Prüfdateien liegen in `/tmp/claude-0/s/544560271512/scratchpad/zeitreise-z1/`:
- `z1.json` (alle 8 Blöcke)
- `api/` (Commons-API-Antworten)
- `img/` (angesehene Vorschauen)
- `vorschau/tafel.jpg` (alles mit `contain`)
- `vorschau-cover/tafel.jpg` (Gegenprobe mit `focus`)
- `vorschau-flight/tafel.jpg`

## Überblick

| Karte | Foto-ID | Ergebnis | Darstellung |
|---|---|---|---|
| history-apollo11 | aldrin-apollo-11 | einbauen (mit Hinweis zum schwarzen Band) | contain |
| history-writing | proto-cuneiform-tablet-oim | **Ersatz nötig, Ersatzbild ist schon geprüft** | contain |
| history-printing | gutenberg-bible-bnf | einbauen | focus 50% 50% |
| history-pyramids | great-pyramid-southeast | einbauen | focus 50% 55% |
| history-stone_tools | olduvai-chopper-bm | einbauen mit Auflage (Bildunterschrift) | contain |
| history-timbuktu | kitab-fi-al-falak | einbauen mit Auflage (Lizenztext, Herkunft) | contain |
| history-paper | papermaking-woodcut-ming | einbauen mit Auflage (Bildunterschrift, Label) | contain |
| history-flight | first-flight-1903 | einbauen | focus 70% 55% |

**Gemeinsame Prüfung:**
- Alle acht Dateien haben die Commons-Baustein-Lizenz, die der Bericht nannte.
- Keine hat einen Löschantrag. Ich habe 18 Seiten abgefragt (Deletion requests und Diskussionsseiten); alle Löschantragsseiten fehlen.
- Zwei Diskussionsseiten existieren (First flight2 und Olduvai). Beide enthalten nur harmlose „Published“-Hinweise, keine Warnbausteine.
- Keine Warn- oder Lizenzbedenken-Bausteine auf den Dateiseiten.
- Alle Dateien sind mindestens 960 px breit. Die kleinste ist die Proto-Keilschrifttafel mit 980 px.
- Alle acht Foto-IDs sind frei: kein Treffer in `app/world-photos.json`, `app/journey-photos.json`, `tests/fixtures/stable-ids.json` und `docs/bilder/`.
- Alle Bilder habe ich als Vorschau von 960 bis 1280 px angesehen. Die Originale von `upload.wikimedia.org` lieferten 429, die Vorschau-Adressen gingen durch.

## 1. history-apollo11: einbauen

- **Dateiseite:** https://commons.wikimedia.org/wiki/File:Aldrin_Apollo_11.jpg
- **Größe:** 2700×2700. Urheber laut Commons: „Neil A. Armstrong“. Aufnahmedatum 20.07.1969. Baustein `PD-USGov-NASA`. Es gibt nur eine Version (2004).
- **Bild:** Buzz Aldrin im weißen Raumanzug auf dem grauen Mondboden, scharf. Im Visier spiegelt sich Armstrong mit der Landefähre. Unten rechts ragt ein goldener Folienrand ins Bild. Nichts Verstörendes.
- **Befund 1: schwarzes Band.** Die Commons-Beschreibung sagt: „The upper black band is an addition to the original photo“. NASA hat das Band „for reasons of balance“ ergänzt. Der Himmel ist dort ohnehin schwarz. Ich empfehle, das in `transformations_de` kurz zu nennen („von der NASA oben um ein schwarzes Band ergänzt, so wie auf Commons“).
- **Befund 2: Verwechslungsgefahr.** Armstrong ist im Visier zu sehen. Kinder könnten ihn für den Astronauten halten. Die Bildunterschrift soll Aldrin als Abgebildeten nennen und Armstrong als Fotografen.
- **Darstellung `contain`.** Das Bild ist quadratisch. Mit `focus 50% 22%` zeigt der breite Kartenkopf nur Helm und Brust. Das ist in `vorschau-cover/tafel.jpg` zu sehen.
- **Label:** keins, historisches Foto.
- **Textrunde:**
  - Alt-Text: Astronaut in weißem Raumanzug mit goldenem Helmvisier auf grauem, staubigem Mondboden. Im Visier spiegelt sich etwas. Der Boden hat Fußspuren und kleine Krater. Der Himmel ist schwarz.
  - Bildunterschrift: „Buzz Aldrin auf dem Mond, fotografiert von Neil Armstrong, 20. Juli 1969.“
  - Ort: Mare Tranquillitatis (Meer der Ruhe), Mond.
  - Beleg: Commons-Beschreibung, NASA-ID as11-40-5903.
  - Unsicher: nichts.

```json
{"karte":"history-apollo11","foto_id":"aldrin-apollo-11","commons_datei":"File:Aldrin Apollo 11.jpg","author":"Neil A. Armstrong (NASA)","license":"Public domain — NASA","license_url":"https://commons.wikimedia.org/wiki/Template:PD-USGov-NASA","source_page_url":"https://commons.wikimedia.org/wiki/File:Aldrin_Apollo_11.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","fit":"contain"}
```

## 2. history-writing: Ersatz nötig (Met-Tafel fällt durch)

**Der bisherige Kandidat fällt durch.** Es ist die Met-Tafel `DP297594` (CC0, 2000×1500, Lizenz und Größe in Ordnung, keine Löschanträge).
- Das Bild zeigt einen unscharf wirkenden, braunen Tonklumpen auf hellem Grund.
- Die Keilschrift sitzt nur als schmaler Streifen am oberen Rand.
- Das Siegelbild (Jäger, Hunde, Eber), das die Dateibeschreibung nennt, ist nicht zu sehen.
- Für Kinder sieht das aus wie ein Stein oder eine Kartoffel und zeigt das Thema „Zeichen auf Tontafeln“ nicht.

**Ersatz (bei Nachsuche und 21.11. schon genannt): `File:Proto cuneiform tablet OIM A12259.jpg`**
- **Dateiseite:** https://commons.wikimedia.org/wiki/File:Proto_cuneiform_tablet_OIM_A12259.jpg
- **Größe:** 980×735. Das ist knapp über 960. Es wird bei 960 px Breite enden und nie größer.
- **Urheber laut Commons:** „Original: Daderot Derivative work : Zunkir“.
- **Lizenz:** CC BY-SA 4.0 (`self|cc-by-sa-4.0`). Namensnennung und Weitergabe unter gleichen Bedingungen sind nötig. Das gilt für die Bilddatei.
- **Beschreibung auf Commons:** „Proto-cuneiform tablet, Uruk III/Jemdet Nasr period (ca 3200-3000 BC), found in Tell Asmar. Oriental Institute Museum, Chicago, A12259. CDLI P005481.“
- **Aufnahmedatum:** 22.08.2014. Es ist ein Ausschnitt aus einem Foto von Daderot (DSC07070, Clay accounting ball …). Das Ausgangsfoto habe ich nicht geprüft; die Lizenz des Ausschnitts steht aber auf der Dateiseite.
- **Bild:** Eine rechteckige, braune Tontafel mit tief eingeritzten Zeichen in Feldern, auf grünem Stoff. Zwei kleine Halter stehen an der Tafel. Scharf, deutlich lesbar als „Zeichen in Ton“. Nichts Verstörendes.
- **Passt zur Karte:** Der Karteninhalt „Frühe Zeichen waren nicht nur Bilder, sondern auch abstrakte Markierungen“ passt gut zu dieser Frühform der Schrift. Die Tafel stammt aus dem heutigen Irak (Tell Asmar), das passt zum Kartentext.
- **Darstellung `contain`.** Die Tafel füllt das Bild bis zum Rand, ein Zuschnitt würde Kanten abschneiden.
- **Label:** keins.
- **Textrunde:**
  - Alt-Text: Eine rechteckige Tontafel in Braun. Auf ihr sind viele Zeichen in kleine Felder eingeritzt: Striche, Kästchen und Muster.
  - Bildunterschrift: „Sehr alte Tontafel aus Mesopotamien, etwa 3200 bis 3000 v. Chr. Heute im Museum in Chicago.“
  - Ort: Fundort Tell Asmar (Irak), Oriental Institute Museum, Chicago.
  - **Unsicher:** Was auf der Tafel steht, ist nicht belegt. Die Bildunterschrift darf **nicht „Gerste“ oder „Getreide“ behaupten**. Der `fakten-pruefer` soll die Zeitangabe (Uruk III / Jemdet Nasr, 3200 bis 3000 v. Chr.) und das Wort „Mesopotamien“ prüfen.
  - Die Foto-ID habe ich bewusst nicht „sumerian-…“ genannt, weil die Beschreibung nur „Proto-cuneiform“ sagt.
  - Fallback, falls das Bild nicht gewollt ist: die Met-Tafel mit Zuschnitt, aber nicht empfohlen.

```json
{"karte":"history-writing","foto_id":"proto-cuneiform-tablet-oim","commons_datei":"File:Proto cuneiform tablet OIM A12259.jpg","author":"Original: Daderot, Derivative work: Zunkir","license":"CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Proto_cuneiform_tablet_OIM_A12259.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","fit":"contain"}
```

Der Urheber musste im Commons-Wortlaut stehen (Wörter „Original“, „Derivative work“); der Nachweis kann bei der Anzeige „Daderot (Original), Zunkir (Bearbeitung)“ nennen, wenn Claude das einheitlich anpassen will (dann `autor_abweichung_ok` mit Grund).

## 3. history-printing: einbauen

- **Dateiseite:** https://commons.wikimedia.org/wiki/File:Bible_de_Gutenberg,_copie_de_la_BNF_Res_A71-(2).jpg
- **Größe:** 2400×1245. Urheber „Zythème“. Lizenz CC0 (`Cc-zero`, `self`). Aufnahme 16.07.2023 (Own work). Keine Namensnennung nötig. Der Nachweis nennt sie trotzdem, wie im Bestand.
- **Bild:** Eine aufgeschlagene Gutenberg-Bibel auf einem Buchständer. Zwei Spalten dichter schwarzer Schrift auf jeder Seite, rote und blaue Zierbuchstaben. Scharf. Ein Buch am linken Rand ragt an der Ecke ins Bild, sonst nichts Störendes.
- **Darstellung `focus 50% 50%`.** Das Bild ist 1,93:1 und passt fast ganz in den Kartenkopf. Die Vorschau (`vorschau-cover/tafel.jpg`) zeigt auf Handy und Rechner das Buch groß und ganz. `contain` wäre die kleinere, aber auch gute Alternative.
- **Label:** keins.
- **Textrunde:**
  - Alt-Text: Eine große, aufgeschlagene Bibel. Auf jeder Seite stehen zwei Spalten mit dichter schwarzer Schrift. Einzelne Buchstaben sind rot und blau verziert.
  - Bildunterschrift: „Eine Gutenberg-Bibel, gedruckt in Mainz um 1455.“
  - Beleg: Beschreibung des Fotografen („Biblia latina, imprimée sur papier par Johann Gutenberg et Johann Fust, Mayence, vers 1455, BnF, Res A71-(2)“).
  - **Unsicher:** Der Aufnahmeort ist nicht angegeben, wahrscheinlich Paris. Nicht nennen. Der Exemplarvermerk ist „Exemplar der Pariser Nationalbibliothek (BnF)“. Der Dateiname sagt „copie“, gemeint ist ein Exemplar der Bibel, keine Nachahmung.

```json
{"karte":"history-printing","foto_id":"gutenberg-bible-bnf","commons_datei":"File:Bible de Gutenberg, copie de la BNF Res A71-(2).jpg","author":"Zythème","license":"CC0 1.0","license_url":"https://creativecommons.org/publicdomain/zero/1.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Bible_de_Gutenberg,_copie_de_la_BNF_Res_A71-(2).jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","focus":"50% 50%"}
```

## 4. history-pyramids: einbauen

- **Dateiseite:** https://commons.wikimedia.org/wiki/File:The_Great_Pyramid_of_Giza_from_southeast_corner.JPG
- **Größe:** 6000×4000. Urheber „MusikAnimal“. Lizenz CC BY-SA 4.0 (`self|cc-by-sa-4.0`). Aufnahme 17.05.2015. Namensnennung und Weitergabe unter gleichen Bedingungen nötig (Bilddatei).
- **Bild:** Die Spitze und die Ecke der Cheops-Pyramide von unten gegen blauen Himmel, einzelne Steinblöcke sind gut zu sehen. Sehr scharf, keine Menschen, keine Marken. Das Bild passt direkt zum Kartentext („Steine bearbeiten und zusammen bauen“).
- **Darstellung `focus 50% 55%`.** Die Gegenprobe zeigt, dass Handy und Rechner die Pyramide mit Spitze und Blöcken ganz im Bild haben und der Ausschnitt besser wirkt als `contain` mit Himmelsstreifen.
- **Label:** keins.
- **Textrunde:**
  - Alt-Text: Die riesige Cheops-Pyramide von unten gesehen. Sie besteht aus vielen großen, hellbraunen Steinblöcken und ragt spitz in den blauen Himmel.
  - Bildunterschrift: „Die Cheops-Pyramide bei Gizeh in Ägypten, fotografiert 2015 von MusikAnimal.“
  - Ort: Gizeh, Ägypten (steht im Dateititel). „Südostecke“ ist ebenfalls im Titel.
  - Unsicher: nichts.

```json
{"karte":"history-pyramids","foto_id":"great-pyramid-southeast","commons_datei":"File:The Great Pyramid of Giza from southeast corner.JPG","author":"MusikAnimal","license":"CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:The_Great_Pyramid_of_Giza_from_southeast_corner.JPG","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","focus":"50% 55%"}
```

## 5. history-stone_tools: einbauen mit Auflage

- **Dateiseite:** https://commons.wikimedia.org/wiki/File:Olduvai_stone_chopping_tool_at_British_Museum.jpg
- **Größe:** 4000×2248. Urheber „BabelStone“. Lizenz CC BY-SA 3.0 (`self|cc-by-sa-3.0`). Aufnahme 25.03.2012. Namensnennung und Weitergabe unter gleichen Bedingungen nötig.
- **Bild:** Ein grauer, rundlicher Basaltstein mit einer deutlichen, frisch abgeschlagenen Kante, auf einem Metallhalter in einer Vitrine. Der Hintergrund ist dunkel und braun. Scharf genug, kindgerecht. Ehrlich gesagt ein schlichtes Motiv; die Schlagfläche links ist aber gut zu erkennen, und es ist ein echtes Werkzeug.
- **Auflage, fachlich:** Der Stein stammt aus Olduvai (Tansania) und ist laut Beschreibung 1,8 bis 2 Mio. Jahre alt (British Museum 1934,1214.1). Die Karte erzählt aber von Kenia (Lomekwi, ältester bekannter Fund, älter). Die Bildunterschrift **muss** das sagen, z. B. „ein ähnliches, jüngeres Werkzeug“. Der `fakten-pruefer` soll sie lesen.
- **Darstellung `contain`.** Das Querformat zeigt den Stein ganz. Mit `focus` schneidet der Kartenkopf Stein und Halter an (siehe `vorschau-cover/tafel.jpg`).
- **Label:** keins.
- **Textrunde:**
  - Alt-Text: Ein grauer, rundlicher Stein in einer Museumsvitrine. An einer Seite wurden Stücke abgeschlagen, sodass eine scharfe Kante entstand.
  - Bildunterschrift: „Ein Werkzeug aus Stein aus Olduvai in Tansania, etwa 2 Millionen Jahre alt. Es ist jünger als die ältesten Funde aus Kenia. Heute im British Museum.“
  - Unsicher: nichts zur Herkunft, aber der Vergleich mit Lomekwi muss stimmen.

```json
{"karte":"history-stone_tools","foto_id":"olduvai-chopper-bm","commons_datei":"File:Olduvai stone chopping tool at British Museum.jpg","author":"BabelStone","license":"CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Olduvai_stone_chopping_tool_at_British_Museum.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","fit":"contain"}
```

## 6. history-timbuktu: einbauen mit Auflage

- **Dateiseite:** https://commons.wikimedia.org/wiki/File:Kitâb_fî_al-Falak_Musa_al-Kansûsi_Mamma_Haidara_Library_2256_n01.jpg
- **Größe:** 6428×4289. Fotografin Marie-Lan Nguyen (Commons-Artist „Marie-Lan Nguyen“). Aufnahme 01.07.2017.
- **Lizenz auf der Seite:** Foto `Cc-by-4.0`, Handschrift `PD-old-100-1923`. Die Commons-API meldet als Kurzlizenz nur „Public domain“. Deshalb lehnte `--nur-pruefen` mein erstes „CC BY 4.0“ ab. Ich habe `license` auf „Public domain (Handschrift); Foto: CC BY 4.0“ gesetzt. Das Skript akzeptiert es, und die Namensnennung der Fotografin bleibt im Nachweis stehen. Die Lizenz-URL ist die von CC BY 4.0.
- **Auflage zur Herkunft (wichtig):**
  - Laut Dateiseite stammt die Handschrift aus **Gao** (Mali).
  - Sie liegt in der Mamma-Haidara-Bibliothek, die in Timbuktu ist.
  - Fotografiert wurde sie 2017 in Paris bei der Ausstellung „Trésors de l'Islam en Afrique“ im Institut du Monde arabe.
  - Die Bildunterschrift darf also nicht „in Timbuktu geschrieben“ sagen, sondern „aus Mali, aus einer Bibliothek in Timbuktu“.
- **Bild:** Zwei alte, gelbbraune Handschriftseiten mit arabischer Schrift in schwarzer und roter Tinte, mit großen runden Kreisdiagrammen (Himmelskunde). Sehr scharf, hübsch, auf Weiß/Grau, keine Menschen. Ein Museumsständer ist sichtbar.
- **Darstellung `contain`.** Mit `focus` schneidet der Kartenkopf oben und unten die Kreise an (siehe `vorschau-cover/tafel.jpg`).
- **Label:** keins, es ist ein Foto eines Originals.
- **Textrunde:**
  - Alt-Text: Zwei alte Seiten einer Handschrift mit arabischer Schrift in schwarzer und roter Tinte. Dazwischen sind große Kreise mit vielen Feldern gezeichnet.
  - Bildunterschrift: „Handschrift über den Himmel aus Mali, 1731 abgeschrieben. Sie gehört zur Mamma-Haidara-Bibliothek in Timbuktu.“
  - Unsicher: Ob die Seiten 1731 „geschrieben“ oder „abgeschrieben“ wurden: Commons nennt Musa al-Kansûsi „copist“ und das Datum 1731. Der Aufnahmeort Paris ist für die Karte unwichtig. Die Kreisdiagramme heißen im Titel „Kitâb fî al-Falak“ (Buch vom Himmelsgewölbe, Astronomie); Kategorie „Books about astronomy“.

```json
{"karte":"history-timbuktu","foto_id":"kitab-fi-al-falak","commons_datei":"File:Kitâb fî al-Falak Musa al-Kansûsi Mamma Haidara Library 2256 n01.jpg","author":"Marie-Lan Nguyen (Foto); Handschrift von Musa al-Kansûsi, 1731, Mamma-Haidara-Bibliothek","license":"Public domain (Handschrift); Foto: CC BY 4.0","license_url":"https://creativecommons.org/licenses/by/4.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Kitâb_fî_al-Falak_Musa_al-Kansûsi_Mamma_Haidara_Library_2256_n01.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","fit":"contain"}
```

`source_page_url` steht mit Umlauten statt Prozentkodierung. Das Skript nimmt sie an.

## 7. history-paper: einbauen mit Auflage (beide Kandidaten verglichen)

**Vergleich:**
- **Ming-Holzschnitt** (Paket 3): `File:Five Steps of Papermaking - Step 3 - Casting the Paper Pulp ….jpg`
- **Foto „Han Paper“** (Bericht 21.11., Gary Todd, CC0, 4752×3168): Ich habe es angesehen. Es ist **verwackelt und unscharf**, zeigt zwei braune Fetzen hinter Glas auf orangem Stoff. Das fällt durch, wegen Schärfe und Aussage.
- **Empfehlung: Holzschnitt.** Er zeigt das Verfahren klar: Ein Arbeiter schöpft in einem gemauerten Becken Papierbrei mit einem Rahmen, links liegt ein Papierstapel, davor zwei Holzeimer.

**Holzschnitt:**
- **Dateiseite:** https://commons.wikimedia.org/wiki/File:Five_Steps_of_Papermaking_-_Step_3_-_Casting_the_Paper_Pulp_-_As_described_by_Cai_Lun_in_105_CE.jpg
- **Größe:** 1087×1479 (Hochformat). Eine Version, 30.11.2018, Hochladender Ibookbinding.
- **Urheber laut Commons:** „Unknown author from the time of Ming dynasty“. Quelle: „Collection of reproductions of Ming dynasty woodcuts“. Datum auf Commons: 1600.
- **Lizenz:** `PD-Art`, `PD-old-70` (gemeinfrei, kein Namensnennungszwang).
- **Risiko:** Die Gemeinfreiheit beruht auf dem Alter. Es ist die Reproduktion eines Holzschnitts in einem Buch; eine getreue 2D-Wiedergabe begründet nach Commons-Regeln kein neues Urheberrecht. Das Restrisiko ist klein.
- **Bild:** Schwarz-weiße Strichzeichnung mit Rahmen und fünf chinesischen Schriftzeichen oben rechts (Titel). Scharf, aufgeräumt, nichts Verstörendes.
- **Auflage 1: Label.** Es ist keine Aufnahme aus der Han-Zeit, sondern ein Druck aus der Ming-Zeit (rund 1500 Jahre nach Cai Lun). Darum `label: "Darstellung"` (wird auf der Karte „Spätere Darstellung“, wie bei `cai-lun`). „Historischer Druck“ wäre auch möglich, sagt aber weniger über die Zeitlücke.
- **Auflage 2: Bildunterschrift.** Muss „Zeichnung aus China, viel später als Cai Lun“ sagen, nicht „so machte es Cai Lun“.
- **Darstellung `contain`.** Hochformat, `focus` würde das Bild stark kappen.
- **Textrunde:**
  - Alt-Text: Eine alte chinesische Zeichnung. Ein Mann steht an einem gemauerten Becken und taucht einen Rahmen ins Wasser, um Papierbrei zu schöpfen. Daneben stehen zwei Holzeimer.
  - Bildunterschrift: „Papier schöpfen in China: eine Zeichnung aus der Ming-Zeit, vor etwa 400 Jahren.“
  - Das Entstehungsdatum ist **unsicher**: Commons sagt „1600“. Die Vorlage ist wahrscheinlich aus dem Tiangong Kaiwu (1637), das ist nicht belegt. Die Unterschrift sollte „vor etwa 400 Jahren“ sagen, nicht ein genaues Jahr.
  - Die Schriftzeichen habe ich nicht gesichert übersetzt (vermutlich „Brei in das Sieb einlassen“). Nicht im Text verwenden.

```json
{"karte":"history-paper","foto_id":"papermaking-woodcut-ming","commons_datei":"File:Five Steps of Papermaking - Step 3 - Casting the Paper Pulp - As described by Cai Lun in 105 CE.jpg","author":"Unknown author from the time of Ming dynasty","license":"Public Domain (PD-old / PD-Art)","license_url":"https://creativecommons.org/publicdomain/mark/1.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Five_Steps_of_Papermaking_-_Step_3_-_Casting_the_Paper_Pulp_-_As_described_by_Cai_Lun_in_105_CE.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","fit":"contain","label":"Darstellung"}
```

Der Urheber steht im englischen Commons-Wortlaut, sonst lehnt das Skript ab. Eine deutsche Fassung („Unbekannter Künstler aus der Ming-Zeit“) ginge nur mit `autor_abweichung_ok`.

## 8. history-flight: einbauen (Zustimmung zu Ihrer Frage)

**Ich stimme zu.** Die Flugzeug-Erfindungskarte zeigt das Museumsflugzeug (`wright-flyer-1903`, zeigt die Technik). Für die Zeitreise-Karte passt das Originalfoto des Flugs besser: Es ist der Moment, den der Kartentext beschreibt. Die beiden Bilder zeigen verschiedene Dinge, nichts doppelt.

- **Dateiseite:** https://commons.wikimedia.org/wiki/File:First_flight2.jpg
- **Größe:** 6603×4280. Urheber „John T. Daniels“, Quelle: Library of Congress (ppprs.00626). Aufnahme 17.12.1903. Baustein `PD-US-expired`. Zwei Versionen (13. und 19.03.2009, Durova, nur „minor brightness adjustments“). Eine Diskussionsseite (nur „Published“-Hinweis).
- **Bild:** Altes Schwarz-Weiß-Foto: Das weiße Flugzeug schwebt knapp über dem Sand. Rechts steht ein Mann in dunkler Kleidung. Davor liegen die Startschiene, ein Holzklotz und Ausrüstung. Scharf, historisch, ruhig, kindgerecht.
- **Darstellung `focus 70% 55%`.** Die Vorschau zeigt, dass Flugzeug und Mann auf Handy und Rechner sichtbar sind und das Flugzeug deutlich größer wirkt als mit `contain`. `contain` ist die sichere Alternative, das Flugzeug wirkt dann aber klein. Bei `focus 50% 55%` wäre der Mann am Handy abgeschnitten.
- **Label:** keins, historisches Foto.
- **Textrunde:**
  - Alt-Text: Ein altes Schwarz-Weiß-Foto. Ein Flugzeug mit zwei übereinanderliegenden, hellen Flügeln schwebt knapp über dem Sandboden. Rechts steht ein Mann und schaut zu.
  - Bildunterschrift: „Der erste Motorflug der Wright-Brüder am 17. Dezember 1903 bei Kitty Hawk in den USA. Das Foto machte John T. Daniels.“
  - Orte und Fakten laut Commons: Kill Devil Hills, North Carolina; Flug 36,6 m in 12 Sekunden um 10:35 Uhr; Orville Wright lag als Pilot auf dem unteren Flügel; Wilbur Wright lief nebenher.
  - **Unsicher:** Wer der Mann rechts im Bild ist, steht so nicht auf der Dateiseite. Die Beschreibung sagt nur, Wilbur habe gerade den rechten Flügel losgelassen. Nicht behaupten, dass der Mann rechts Wilbur ist. Außerdem „Kitty Hawk“ oder „Kill Devil Hills“: die Dateiseite nennt Kill Devil Hills, der Name „Kitty Hawk“ ist im Volksmund gebräuchlicher. Der `fakten-pruefer` entscheidet.

```json
{"karte":"history-flight","foto_id":"first-flight-1903","commons_datei":"File:First flight2.jpg","author":"John T. Daniels (Library of Congress)","license":"Public domain (PD-US-expired)","license_url":"https://commons.wikimedia.org/wiki/Template:PD-US-expired","source_page_url":"https://commons.wikimedia.org/wiki/File:First_flight2.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","focus":"70% 55%"}
```

## Ausgabe von `node scripts/foto-einbau.mjs /tmp/claude-0/s/544560271512/scratchpad/zeitreise-z1/z1.json --nur-pruefen`

```
Geprüft: 8
  ✔ history-apollo11: aldrin-apollo-11 (Lizenz Public domain, 2700 px, Urheber passt)
  ✔ history-writing: proto-cuneiform-tablet-oim (Lizenz CC BY-SA 4.0, 980 px, Urheber passt)
  ✔ history-printing: gutenberg-bible-bnf (Lizenz CC0, 2400 px, Urheber passt)
  ✔ history-pyramids: great-pyramid-southeast (Lizenz CC BY-SA 4.0, 6000 px, Urheber passt)
  ✔ history-stone_tools: olduvai-chopper-bm (Lizenz CC BY-SA 3.0, 4000 px, Urheber passt)
  ✔ history-timbuktu: kitab-fi-al-falak (Lizenz Public domain, 6428 px, Urheber passt)
  ✔ history-paper: papermaking-woodcut-ming (Lizenz Public domain, 1087 px, Urheber passt)
  ✔ history-flight: first-flight-1903 (Lizenz Public domain, 6603 px, Urheber passt)
Nicht eingebaut: 0
Exit 0
```

Auch `--vorschau` lief für alle acht (`contain`) und für sechs mit `focus`.

## Nicht geprüft

- Die ausgangsbilder `DSC07070` (Daderot) hinter der Proto-Keilschrifttafel.
- Externe Quellen (NASA, Library of Congress, CDLI, Institut du Monde arabe). Nur Commons-Daten.
- Bei allen Bildern ein echter Test bei 320 px im Browser; das ist Aufgabe des `design-pruefer`.
- Ob die Proto-Tafel bei 960 px im Kartenkopf noch scharf wirkt. Sie wird nie über 960 px ausgegeben (Original 980 px).

## Ideen

1. **Wright-Bilder gegenseitig verlinken:** Die Zeitreise-Karte (`first-flight-1903`) und die Erfindungskarte (`wright-flyer-1903`) zeigen jetzt zusammen „1903 fliegen“ und „das Flugzeug heute im Museum“. In den Bildunterschriften beider Karten lässt sich je ein Satz auf die andere Karte verweisen, z. B. in `related`. Nutzen: Kinder sehen Foto und Flugzeug zusammen. Die Karten verknüpfen sich fachlich echt.
2. Keine weitere.

## Für meine Anleitung

1. Wikimedia sperrt auf `/w/api.php` nach wenigen Abfragen mit 429 und dem Kopf `retry-after`. Ein Wiederholungsskript, das 40 s wartet, hat es gelöst. Die Anleitung sollte sagen: „`retry-after` beachten, mindestens 25 bis 40 s warten; Vorschaubilder mit `iiurlwidth` kleiner als die Originalbreite holen, sonst liefert die API die Adresse des ungeskalten `upload.wikimedia.org`, die sofort 429 gibt.“ (So war es beim Holzschnitt mit `iiurlwidth=1280` bei 1087 px Original.)
2. Das Einbau-Skript vergleicht die Commons-Kurzlizenz („Public domain“) und nicht Bausteine. Bei Mischlizenzen (Foto CC BY plus gemeinfreie Vorlage, z. B. Timbuktu) muss das Feld `license` mit „Public domain …“ beginnen. Der Hinweis auf die Foto-Lizenz kommt danach. Das gehört in die Anleitung („Vor der Abgabe“).

---

## Was daraus wurde

- **Alle acht Bilder** gehen in den Zeitreise-PR (nach PR #156). Für die Schrift nimmt er die Proto-Keilschrifttafel statt der Met-Tafel, fürs Papier den Holzschnitt mit `label: "Darstellung"`. Die Auflagen (Apollo 11: Band und Fotograf; Steinwerkzeug: jünger als Lomekwi; Timbuktu: aus Mali, Lizenztext; Papier: viel später als Cai Lun; Flug: Mann rechts nicht benennen, Ortsname) gehen an Textrunde und `fakten-pruefer`. Die Darstellung prüft der `design-pruefer` bei 320 px, besonders `focus 70% 55%` beim Flug und die 980 px breite Tafel.
- Idee 1: nicht übernommen. Die beiden Karten sind schon in „Dazu passt“ verbunden (`related` in beide Richtungen); ein Verweis in jeder Bildunterschrift machte sie nur länger.
- Idee 2 („keine weitere“): nichts zu tun.
- „Für meine Anleitung“ 1 und 2: übernommen in `.claude/agents/bild-recherche.md`: „`retry-after` beachten“, „kleiner als die Originalbreite“, „Mischlizenz“.
