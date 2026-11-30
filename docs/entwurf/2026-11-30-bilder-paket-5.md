# Bildkandidaten Erfindungen und Kachel „Wissenschaft & Weltall“, Paket 5 (30.11.2026)

Helfer: `bild-recherche` (sonnet / medium), 30.11.2026. Im Repository wurde nichts geändert. Zwischendateien (Vorschaubilder, Skripte) lagen nur im Scratchpad (`bilder5/`, nicht im Repository). Dateiseiten-Adresse = `https://commons.wikimedia.org/wiki/` plus der genannte Dateiname (mit `_` statt Leerzeichen).

## Prüftiefe (ehrlich)

- **Gelesen:** Lizenz, Urheber, Datum und Größe aller genannten Dateien über die Commons-API (`extmetadata`, `size`). Wikitext bei den Hauptbildern: Edison-Lampen, Locomotion, Bell-Telefon, IMP (DeBold), IBM Simon (Bcos47), Giroux-Kamera, Hooke-Modell (Wellcome), ISS. Bei den anderen Dateien nur die API-Felder.
- **Angesehen:** Jedes Bild als Vorschau mit 640 bis 900 px Breite, nicht in voller Größe. Schärfe im Detail, Wasserzeichen und kleine Schrift nur grob geprüft. Nicht angesehen: `Internet Tube.png`, `First Web Server.jpg`, `HookeFlea01.jpg`, `Siemens`-Zweitaufnahmen und Kandidaten, die nur in der Suche auftauchten.
- **Nicht geöffnet:** die gerenderten Dateiseiten, Flickr, Wellcome, Smithsonian, Science Museum Group. `node scripts/foto-einbau.mjs --nur-pruefen` ist nicht gelaufen.
- **Ausschnitte:** Prozentwerte (x von links, y von oben) aus den Vorschauen geschätzt. Vor dem Einbau `--vorschau` benutzen.
- **Foto-IDs:** Alle Vorschläge gegen `app/world-photos.json`, `app/journey-photos.json`, `tests/fixtures` und `docs/bilder` geprüft: keine ist belegt.
- **Mindestbreite:** Alle Haupt- und Ersatzbilder mindestens 960 px (kleinstes Original 1615 px); nichts muss hochskaliert werden. Ausnahme `HookeFlea01.jpg` (1992 px, nur erwähnt). Wikimedia bremste oft (429); Abfragen gebündelt, mit Pausen, User-Agent `WunderKompass-Bildeinbau/1.0`.

## Teil 1: Sieben Erfindungskarten

Fünf von sieben Motiven sind Museumsstücke hinter Glas; gewählt sind die klarsten und freiesten. Bei Smartphone und Internet keine Werbefotos.

### 1. `invention-light` (Elektrisches Licht)

- **Hauptbild:** Frühe Edison-Glühlampen mit Zetteln in einer Vitrine (Probelampen für einen Gerichtsprozess 1893). Passt zur Karte (Glühfaden-Lampen, Edison). Hell, scharf, Querformat.
- **Datei:** `File:Edison Trial Light Bulbs, 1893, used in the Edison vs. Infringers trial in Chicago - Museum of Science and Industry (Chicago) - DSC06456.JPG`, 5144 x 3318.
- **Urheber, Lizenz:** Daderot, 22.08.2014, eigenes Werk. CC0 (`https://creativecommons.org/publicdomain/zero/1.0/`). Keine Namensnennung nötig (wir nennen ihn trotzdem). Die Lampen von 1893 sind gemeinfrei.
- **Ausschnitt:** 4:3 `x 5%–91%, y 0–100%`; 16:9 `x 0–100%, y 10%–97%`. Die oberste große Lampe ist angeschnitten, ruhig genug.
- **Foto-ID:** `edison-trial-lamps-1893`. **Kennzeichnung:** Foto.
- **Bildunterschrift:** „Frühe Glühlampen aus Edisons Firma, Museum in Chicago (USA), um 1893.“
- **Alt-Text:** „Viele alte Glühlampen mit Metallsockeln liegen in einer Glasvitrine. An den Lampen hängen Zettel mit Schrift.“
- **Risiken:** Lampen von 1893, nicht 1879 (die Karte nennt Swan und Edison um 1879); darum „frühe“ und „um 1893“. Handschrift auf den Zetteln nicht lesbar. „Edison“ nur im Dateinamen, kein Markenschriftzug im Bild.
- **Ersatz:** `File:Siemens & Halske tantalum filament incandescent bulb, c. 1907 (NMAH EM.239147).jpg`, 1685 x 2474 (Hochformat), Crawdad Blues, 16.10.2024, CC0. Einzelne Lampe, sehr klar (Glaskolben, Glühfaden, Sockel). Schwächen: nicht Edison, Metallfaden von 1907, Hochformat mit blauem Grund und Zettel „1“; Querformat nur mit Rand (`fit: contain`).

### 2. `invention-railway` (Die Eisenbahn)

- **Hauptbild:** „Locomotion Nr. 1“ im Museum in Darlington; eröffnete 1825 die Bahn Stockton–Darlington (Datum der Karte). Holzkessel, große Räder, Schriftzug „Locomotion“.
- **Datei:** `File:Locomotion No. 1..jpg` (zwei Punkte am Ende), 2058 x 1527.
- **Urheber, Lizenz:** Chris55, 18.04.2008, eigenes Werk. CC BY-SA 3.0 (`https://creativecommons.org/licenses/by-sa/3.0/`); Namensnennung, Weitergabe unter gleichen Bedingungen, Bearbeitung (Zuschnitt, WebP) nennen.
- **Ausschnitt:** 4:3 ganzes Bild (1,35:1); 16:9 `y 8%–84%` (Räder leicht angeschnitten), besser nur 4:3.
- **Foto-ID:** `locomotion-no1-darlington`. **Kennzeichnung:** Foto.
- **Bildunterschrift:** „Die Lokomotive „Locomotion Nr. 1“ von 1825, Museum in Darlington (England).“
- **Alt-Text:** „Eine alte schwarze Dampflokomotive mit Holzkessel und großen Eisenrädern steht in einer Museumshalle. Vorn steht das Wort Locomotion.“
- **Risiken:** Schornstein oben angeschnitten; Schautafeln im Hintergrund, rechts ein Holzwagen, links ein kleiner, unkenntlicher Mensch. „1825“ gilt für den Bau. Fakten-Check für „gebaut 1825“ und den Museumsnamen empfohlen.
- **Ersatz:** `File:Stephenson - The Rocket.JPG`, 2592 x 3872 (Hochformat), Colindla, 20.08.2009, CC BY-SA 3.0. „Rocket“ von 1829 im Science Museum London. Weniger passend (1829, Hochformat, helle Halle); Quadrat `x 0–100%, y 5%–68%` oder `fit: contain`.
- **Nicht empfohlen:** `File:Locomotion No. 1 New Bridge.jpg` (5510 x 3401, Kabelleger, CC BY-SA 4.0): Beschreibung und Bild passen nicht klar zusammen (Nummer „54“, Landschaft, Menschen in alter Kleidung).

### 3. `invention-phone` (Das Telefon)

- **Hauptbild:** Bells „Kasten-Telefon“ von 1876 aus dem National Museum of American History. Holzkasten, Hufeisen-Magnet, Trichter. Erklärt das Prinzip der Karte (Mikrofon, Lautsprecher).
- **Datei:** `File:Alexander Graham Bell's big box telephone, 1876, one of the first commercially available telephones - National Museum of American History - DSC06223.JPG`, 4320 x 3240.
- **Urheber, Lizenz:** Daderot, 13.02.2013, eigenes Werk. CC0. Laut Beschreibung ist der Gegenstand Eigentum des Museums und gemeinfrei.
- **Ausschnitt:** 4:3 `x 2%–88%, y 6%–92%` (rechter Rand mit englischem Schild ab x 84 % muss weg); 16:9 `x 2%–88%, y 12%–77%`.
- **Foto-ID:** `bell-box-telephone-1876`. **Kennzeichnung:** Foto.
- **Bildunterschrift:** „Ein frühes Telefon von Alexander Graham Bell, USA, 1876.“
- **Alt-Text:** „Ein altes Telefon aus Holz mit einem Hufeisen-Magneten. Rechts ist ein Trichter, in den man hineinspricht.“
- **Risiken:** Schild am Rand (Zuschnitt löst das). Ob Stück von 1876 oder Nachbau, steht nur im Titel; `fakten-pruefer` gegen die Museumsseite (Smithsonian). Die Unterschrift nennt nur „ein Telefon von Bell“, passt zur Karte (Patent 1876, andere arbeiteten mit).
- **Ersatz:** `File:Candlestick telephones - Telephone Museum - Waltham, Massachusetts -DSC08254.jpg`, 5472 x 3648, Daderot, 29.11.2018, CC0. Fünf alte Tischtelefone mit Wählscheibe; viel Beiwerk, späte Bauart, kein Jahr. 4:3 `x 6%–93%`. Unterschrift: „Alte Tischtelefone, Museum in Waltham (USA).“
- Das Druckbild von 1922 (`Bell telephone magazine`, „No known copyright restrictions“, kein CC-Baustein): abgeraten.

### 4. `invention-internet` (Das Internet)

- **Hauptbild:** Ein „Interface Message Processor“ (IMP), Vermittlungsrechner des ARPANET (1969), im Computer History Museum. Hellgrauer Schrank mit Lämpchen und Schaltern.
- **Datei:** `File:BBN IMP connected computers to Arpanet (7995221220).jpg`, 4000 x 3000.
- **Urheber, Lizenz:** Don DeBold (San Jose), 16.09.2012, Flickr 7995221220. CC BY 2.0 (`https://creativecommons.org/licenses/by/2.0/`); Namensnennung, Bearbeitung nennen. Dateiseite: „FlickreviewR: passed“.
- **Ausschnitt:** 4:3 ganzes Bild; 16:9 `x 0–100%, y 12%–88%`.
- **Foto-ID:** `arpanet-imp`. **Kennzeichnung:** Foto.
- **Bildunterschrift:** „Ein „IMP“: Mit solchen Schränken verbanden Forscher in den USA die ersten Rechner im ARPANET, einem Vorläufer des Internets. Computer History Museum, USA.“
- **Alt-Text:** „Ein hellgrauer Schrank mit vielen kleinen Lämpchen und Schaltern. Auf einem Schild steht: Interface Message Processor.“
- **Risiken:** Baujahr dieses Stücks unklar (eine Flickr-Beschreibung nennt 1977), darum kein Jahr. Schild „BBN“ (historische Entwicklerfirma). Blaue Karte rechts nicht lesbar. Keine Personen. Wirkt eher nüchtern.
- **Ersatz:** `File:Interface Message Processor - BBN Arpanet Router - Computer History Museum (2007-11-10 23.06.56 by Carlo Nardone).jpg`, 2272 x 1704, Carlo Nardone, 10.11.2007, CC BY-SA 2.0. Näher, noch nüchterner.
- **Abgelehnt:** der Glasfaser-Vorschlag vom 21.11. (`File:8135 GlasVezel Vermeer Kabel … Glasdraad.jpg`: bunte Rohre auf einer Wiese, nichts zeigt Internet). `Internet Tube.png` (Seekabelkarte) nicht angesehen, ein Schaubild. Keine Bildschirm- oder Software-Oberfläche im Bild.

### 5. `invention-smartphone` (Das Smartphone)

- **Hauptbild:** Das „Simon“-Telefon von IBM und BellSouth in seiner Ladeschale, erstes Gerät mit Touchscreen (steht auf der Karte). Scharf, mittig, heller Stoff.
- **Datei:** `File:IBM SImon in charging station.png` („SI“ so geschrieben), 2448 x 3264 (Hochformat 3:4).
- **Urheber, Lizenz:** Bcos47, 15.10.2009, eigenes Werk, `PD-self`. Lizenz-Link wie bei den anderen Gemeinfrei-Bildern: `https://creativecommons.org/publicdomain/mark/1.0/`.
- **Ausschnitt:** Hochformat; für 4:3 und 16:9 nur mit Rand (`fit: contain`, heller Grund); Quadrat `x 0–100%, y 3%–78%`. Nicht in 4:3 zuschneiden.
- **Foto-ID:** `ibm-simon-smartphone`. **Kennzeichnung:** Foto.
- **Bildunterschrift:** „Das „Simon“-Telefon von IBM und BellSouth, eines der ersten Geräte zum Antippen, USA, 1990er-Jahre.“
- **Alt-Text:** „Ein schwarzes Telefon mit großem Bildschirm zum Antippen steht in einer Ladestation. Oben ragt eine kleine Antenne heraus.“
- **Risiken:** Marken auf dem Gerät („Simon“, „BellSouth“, „Designed by IBM“; historisches Produktfoto, kein Werbebild). Bildschirm zeigt eine einfache Wähl-Oberfläche mit Datum „03/20/81“ (nicht mit rechtlicher Sicherheit zu klären; wer streng ist, nimmt den Ersatz). Die PD-Erklärung gilt nur für das Foto.
- **Ersatz:** `File:IBM Simon Personal Communicator.png`, 1615 x 3000, Bcos47, 30.06.2012, Public domain; dasselbe Gerät freigestellt auf Beige (Variante desselben Fotos).
- **Abgelehnt:** `IBM Simon Personal Communicator (1993) … Computer History Museum.jpg` (Ausstellungswand mit Text, drittes Gerät), `IBM Simon in leather case.jpg` (Teppich, Lichtreflex).

### 6. `invention-camera` (Die Kamera)

- **Hauptbild:** Eine echte Kamera von 1839 für die Daguerreotypie, gebaut von Alphonse Giroux in Paris. Holzkasten, Messing-Objektiv, Schild „Daguerreotype“. Datum 1839 steht auf der Karte.
- **Datei:** `File:Cámara para obtener vistas al daguerrotipo, original del año 1839, conservada en Barcelona, España, Spain.jpg`, 4896 x 3672.
- **Urheber, Lizenz:** Carlos Teixidor Cadenas, 25.04.2017, eigenes Werk. CC BY-SA 4.0 (`https://creativecommons.org/licenses/by-sa/4.0/`); Namensnennung, Weitergabe unter gleichen Bedingungen, Bearbeitung nennen.
- **Ausschnitt:** 4:3 ganzes Bild; 16:9 `y 8%–83%`; Quadrat `x 0–75%`.
- **Foto-ID:** `giroux-daguerreotype-camera-1839`. **Kennzeichnung:** Foto.
- **Bildunterschrift:** „Eine der ersten Kameras der Welt, gebaut 1839 von Alphonse Giroux in Paris. Heute in Barcelona.“
- **Alt-Text:** „Ein großer Holzkasten mit einem Messingrohr vorn. Das ist eine der ersten Kameras der Welt, von 1839.“
- **Risiken:** Giroux und Barcelona stehen in der Beschreibung des Urhebers (Real Academia de Ciencias y Artes de Barcelona, Nummer 178); `fakten-pruefer` gegen die Sammlung. Schild ist historische Aufschrift. „eine der ersten“ passt zu „Kameravorläufer sind älter“ (Karte).
- **Ersatz:** `File:Susse Frères Daguerreotype camera 1839.jpg`, 1738 x 1385, Liudmila & Nelson, 05.08.2010, `PD-self`. Sauber, aber nur 1738 px (1920 px nicht möglich), kühler. 4:3 `x 2%–98%`.
- **Weitere Möglichkeit:** `File:Camerae-obscurae.jpg` (Edal Anton Lefterov, CC BY-SA 3.0, 1974 x 1313), mit Schildtexten, unruhig; nur falls die Karte die Camera obscura zeigen soll.

### 7. `invention-microscope` (Das Mikroskop)

- **Hauptbild:** Robert Hookes Zeichnung eines Flohs aus „Micrographia“ (1665), aufgeklappt fotografiert. Die Karte nennt Hooke und die Micrographia. Zeigt, was ein Mikroskop sichtbar macht.
- **Datei:** `File:Robert Hooke, Micrographia, flea Wellcome L0043504.jpg`, 4072 x 3256.
- **Urheber, Lizenz:** Wellcome Collection (Urheberfeld leer; Abbildung von Hooke, 1665, gemeinfrei; Foto der Seite von der Wellcome Collection). CC BY 4.0 (`https://creativecommons.org/licenses/by/4.0/`); Namensnennung „Wellcome Collection“ mit Lizenz-Link, Bearbeitung nennen. Datum nicht eingetragen.
- **Ausschnitt:** 4:3 `x 0–100%, y 2%–96%`; 16:9 `y 5%–75%` (untere Beine fallen weg), besser 4:3 und Quadrat `x 12%–92%`. Links ein Stück Textseite.
- **Foto-ID:** `hooke-flea-micrographia`. **Kennzeichnung:** Darstellung (Kupferstich im Buch).
- **Bildunterschrift:** „Ein Floh, stark vergrößert gezeichnet. Robert Hooke, England, 1665.“
- **Alt-Text:** „Eine alte Zeichnung zeigt einen riesigen Floh mit Panzer und langen, stacheligen Beinen auf einer aufgeklappten Buchseite.“
- **Risiken:** Zeigt nicht das Gerät, sondern was man sah (andere Gerätekarten zeigen Gegenstände; für Einheitlichkeit den Ersatz). Für sehr empfindliche Kinder evtl. gruselig. Wellcome-Dateiseite nicht geöffnet.
- **Ersatz:** `File:Model of Robert Hooke's microscope. Wellcome M0000162.jpg`, 2916 x 4044 (Hochformat), Wellcome Collection, CC BY 4.0. Das Gerät selbst (Messingrohr auf Dreharm), Schwarzweiß; `fit: contain`; Unterschrift „Modell eines Mikroskops von Robert Hooke“ ohne Jahr. Auch als zweites Bild weiter unten auf der Karte brauchbar.
- **Noch eine freie Fassung:** `File:HookeFlea01.jpg`, 1992 x 1494, Public domain (National Library of Wales), nicht angesehen, kleiner.
- **Abgelehnt:** `Facsimile of the Leeuwenhoek microscope … Wellcome M0005632.jpg` (Ein-Linsen-Gerät, nicht das der Karte).

## Teil 2: Kachel „Wissenschaft & Weltall“

Alle fünf Bilder aus `docs/entwurf/2026-11-25-bild-weltall-kandidaten.md` angesehen (Vorschau 900 px), Daten per API erneut gelesen; die Maße stimmen mit dem alten Bericht.

| Bild | Wirkung auf der Kachel | 3:2 | Quadrat |
|---|---|---|---|
| ISS vor der Erde (STS-130) | farbig, bildfüllend (Blau, Weiß, Kupfer), sofort „Raumfahrt und Forschen“ | sehr gut, fast ohne Zuschnitt | gut |
| Saturn (Cassini) | sehr ikonisch, aber ein dunkler Streifen mit viel Schwarz | gut | schwach (Ringe abgeschnitten) |
| Mond (Apollo 17) | schön, bildfüllend, aber grau und viel Schwarz | mäßig (schwarze Ränder) | sehr gut |
| Erdaufgang (Apollo 8) | berühmt, aber Erde klein, über 70 % Schwarz | mit Zuschnitt gut | mäßig |
| Milchstraße über Paranal (ESO) | zu dunkel und flau | nicht geeignet | nicht geeignet |

**Empfehlung: ISS vor der Erde.** Neben den Tierfotos am vollsten (Farbe, keine großen schwarzen Flächen; Station mit Sonnenflügeln auch bei 320 px erkennbar), passt zu „Wissenschaft“ (Forschungslabor im All) und „Weltall“; trägt beide Kachelformate.

- **Datei:** `File:STS-130 Endeavour flyaround 5.jpg`, 3072 x 2040; Foto der Besatzung von STS-130 vom 20.02.2010 nach dem Abkoppeln (NASA-Bildnummer S130-E-012142).
- **Urheber, Lizenz:** NASA, `PD-USGov-NASA` (gemeinfrei). Nachweis: „NASA (Besatzung der Mission STS-130), gemeinfrei, über Wikimedia Commons“; Lizenz-Link wie beim Mond: `https://www.nasa.gov/nasa-brand-center/images-and-media/` (keine Billigung durch die NASA vortäuschen).
- **Ausschnitt 3:2:** ganzes Bild (1,506:1). **Quadrat:** 2040 x 2040 = `x 4%–70,4%, y 0–100%` (Station bei x 10–57 %, bleibt ganz).
- **Größe:** 960 px ja; 1920 px ja für 3:2 (3072 px), Quadrat mit 2040 px knapp (ohne Hochskalieren).
- **Foto-ID:** `iss-over-earth-2010`. **Kennzeichnung:** Foto.
- **Bildunterschrift:** „Die Internationale Raumstation über der Erde, gesehen von der Raumfähre Endeavour, 2010.“
- **Alt-Text:** „Die Internationale Raumstation mit ihren großen Sonnenflügeln schwebt über der blauen Erde. Darüber ist der schwarze Weltraum.“
- **Risiken:** Keine Menschen, Marken, Schrift. Die Erde nimmt die untere Hälfte ein; neben den anderen fünf Kacheln (z. B. „Erde“) ansehen.

**Zweite Wahl (3:2, wenn „Weltall“ wichtiger ist):** Saturn, `File:Saturn during Equinox.jpg`, 4613 x 2233, NASA / JPL / Space Science Institute (Cassini), 23.07.2008, Public domain, zusammengesetzt (Bearbeitung nennen). 3:2 `x 14%–86,6%, y 0–100%`; 1920 px reicht. Nicht als Quadrat. Alt-Text: „Der Planet Saturn mit seinen breiten Ringen, fotografiert von der Raumsonde Cassini.“
**Für ein Quadrat allein:** Mond, `File:The Moon taken by Apollo 17, AS17-152-23308.jpg`, 11730 x 12374; neu aus dem Original exportieren (Bestand `public/journeys/moon.webp` nur 1365 x 1440 mit `contain`). Ausschnitt `x 3%–93%, y 6%–94%`. Das Bild ist schon auf der Lernreise.
**Nicht empfohlen:** Erdaufgang (für 3:2 `y 32%–99%` möglich) und Milchstraße über Paranal.

## Kein freies Original gefunden?

Doch: Für alle sieben Karten und die Kachel gibt es freie Originale. Eine gekennzeichnete Zeichnung oder ein KI-Bild ist nicht nötig.

## Ideen

1. **Hochformat-Fotos in Kacheln:** Die Hälfte der guten Gerätebilder (Simon, Siemens-Lampe, Rocket, Hooke-Modell) ist hochformatig. Wenn der Kartenkopf (`app/kern/karte`) für Geräte `fit: contain` mit hellem Grund oder ein ruhiges 3:4-Format erlaubt, wirken sie voller als ein zugeschnittener Streifen. Vorher klären (Design-Umbau Schritt 5).
2. **`moon` im Lernreisen-Bestand:** `app/journey-photos.json` hat den Mond nur mit 1365 px und `contain`; wird er größer gebraucht, aus dem Original neu exportieren, Foto-ID bleibt.

## Für meine Anleitung

1. Wikimedia bremst nach wenigen Abfragen mit 429 (Wartezeit 10 bis 30 s); Vorschaubilder kommen am zuverlässigsten über `iiurlwidth` in der API (`Special:FilePath` mit Leerzeichen und `&` im Namen schlägt mit unkodierten Adressen still fehl). Ein Satz dazu plus ein fertiges Hilfsskript spart Versuche.
2. „Foto-ID frei“ soll ausdrücklich auch `app/journey-photos.json`, `tests/fixtures/stable-ids.json` und `docs/bilder/` nennen, nicht nur `app/world-photos.json`.
