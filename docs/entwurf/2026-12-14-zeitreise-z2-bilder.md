# Zeitreise-Bilder, Paket Z2: Nachprüfung durch `bild-recherche` (14.12.2026)

Helfer: `bild-recherche` (sonnet / medium). Auftrag: die acht Kandidaten für Zweiten Weltkrieg, UNO, Mauerfall, ISS, Webb, Web, Null und Kompass aus [Paket 3](2026-11-25-bilder-zeitreise-erfindungen-paket-3.md) und [Paket 4](2026-11-25-bilder-zeitreise-paket-4.md) wie Paket Z1 nachprüfen ([Bericht Z1](2026-12-14-zeitreise-z1-bilder.md)). Bericht wörtlich übernommen; die Pfade unter `/tmp` sind Arbeitsdateien und nach dem Chat weg. Unten steht, was daraus wurde.

---

Im Repository habe ich nichts geändert. Die Änderungen im Arbeitsbaum (`.claude/agents/design-pruefer.md`, `BACKLOG.md`, `CHANGELOG.md`, `STATUS.md` und andere) stammen nicht von mir. Arbeitsdateien liegen in `/tmp/claude-0/s/544560271512/scratchpad/zeitreise-z2/`:
- `z2.json` (die 8 Blöcke, empfohlener Stand)
- `z2c.json` und `z2f.json` (alles `contain` und alles `focus`)
- `nurpruefen.log` (Ausgabe der Prüfung)
- `api/` (Commons-Antworten) und `img/` (angesehene Vorschauen)
- `vorschau-contain/tafel.jpg`, `vorschau-focus/tafel.jpg`, `vorschau-t1/tafel.jpg` (Gegenproben mit `--vorschau`)

## Überblick

| Karte | Foto-ID | Ergebnis | Darstellung |
|---|---|---|---|
| history-ww2 | westerplatte-denkmal | einbauen (Auflagen für die Bildunterschrift) | focus 30% 30% |
| history-un | un-flaggen-new-york | einbauen, schwach (Ersatz genannt) | focus 50% 50% |
| history-berlin_wall_fall | berlin-mauer-brandenburger-tor-1989 | einbauen (Datum „Dezember“) | focus 50% 50% |
| history-iss | iss-expedition-1-orangen | einbauen | focus 50% 40% |
| history-webb | webb-suedlicher-ringnebel | einbauen (Credit-Zeile, `autor_abweichung_ok`) | focus 50% 50% |
| history-web | nextcube-erster-webserver | einbauen (Auflage zur Herkunft des Bilds) | contain |
| history-zero | bakhshali-zahlzeichen-hoernle | einbauen, Kartenkopf ist schwach (Ersatz genannt) | contain, Label „Historischer Druck“ |
| history-compass | chinesischer-schiffskompass-1760 | einbauen (Auflage: Alter und Herkunft) | contain |

**Gemeinsame Prüfung:**
- **Löschanträge:** Ich habe die Löschantragsseiten und die Diskussionsseiten aller 12 geprüften Dateien abgefragt (24 Seiten). Es gibt keinen Löschantrag.
- **Diskussionsseiten:** Zwei existieren (First Web Server, CERN NEXT Server), beide ohne Warnung. Die eine ist nur ein „Published“-Hinweis, die andere der Hinweis „ZDNet hat es ohne Lizenz benutzt“.
- **Warnbausteine:** Im Wikitext der Dateiseiten fand ich keinen Löschbaustein, keinen „Copyvio“, kein Marken-, Persönlichkeits- und kein Insignia-Warnschild.
- **Größe:** Alle acht Finalisten sind mindestens 960 px breit. Die kleinste ist der Hoernle-Streifen mit 1958 px, die nächstkleinste die Flaggen mit 1800 px.
- **Foto-IDs:** Alle neun vorgeschlagenen IDs (acht plus die Ersatz-ID `gwalior-null-inschrift`) sind frei. Es gibt keinen Treffer in `app/world-photos.json`, `app/journey-photos.json`, `tests/fixtures/stable-ids.json` und `docs/bilder/`. Auch keines der Commons-Originale wird in diesen vier Orten schon benutzt.
- **Vorschauen:** Alle Bilder habe ich als Vorschau angesehen (`iiurlwidth` kleiner als das Original, daher kein 429 bei `upload.wikimedia.org`).
- **Hinweis zu den Karten:** Keine der acht Karten hat bisher ein `image`-Feld.

## 1. history-ww2: Westerplatte-Denkmal (Gedenkort), einbauen

- **Vorgabe des Nutzers erfüllt:** Das Bild zeigt nur ein Denkmal, keine Menschen, keine Waffen, keine Kampfszene und keine Hakenkreuze. Es ist ruhig und würdig (Himmel, Bäume, Denkmal).
- **Motiv:** Das Denkmal für die Küstenverteidiger auf der Westerplatte bei Danzig (Polen). Dort begann 1939 der deutsche Angriff auf Polen, den die Karte nennt. Im Vordergrund stehen sieben dunkle Zylinder, hinten ragt das graue Denkmal über einen grünen Hügel.
- **Dateiseite:** https://commons.wikimedia.org/wiki/File:06561_Westerplatte_pillars_monument.jpg
- **Größe:** 7619×5080. Es gibt eine Version (15.09.2022), aufgenommen am 04.07.2019. Das Bild trägt den Baustein „QualityImage“.
- **Urheber, Lizenz:** Virtual-Pano, CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/. Namensnennung und Weitergabe unter gleichen Bedingungen sind nötig. Die Quelle ist „Own work“.
- **Warnungen:** Keine Löschanträge, keine Diskussionsseite, keine Warnbausteine.
- **Rechte am abgebildeten Werk:** Das Denkmal von 1966 (Duszeńko, Kitowski, Haupt) steht dauerhaft im öffentlichen Raum in Polen. Polen hat Panoramafreiheit für Werke an öffentlichen Orten. Commons führt die Datei ohne Einwand in der Kategorie „Westerplatte Monument“. Ich habe das nicht juristisch vertieft.
- **Schärfe, Wirkung:** Sehr scharf, ruhige Farben.
- **Darstellung:** `focus 30% 30%`. Das Denkmal links oben bleibt ganz im Bild, auf Handy und Rechner (`vorschau-t1/tafel.jpg`). Bei `50% 40%` rückt das Denkmal in die Mitte und die Spitze wird knapp abgeschnitten; `contain` geht auch (Ränder rechts und links), aber das Denkmal wirkt klein.
- **Label:** keins. Es ist ein Foto, aber vom heutigen Denkmal, nicht von 1939. Das gehört in die Bildunterschrift.
- **Textrunde:**
  - **Alt-Text vorgeschlagen:** Ein hohes, graues Steindenkmal steht auf einem grünen Hügel unter Wolken. Davor stehen mehrere dunkle, runde Säulen auf einer Steinfläche.
  - **Bildunterschrift vorgeschlagen:** „Das Denkmal auf der Westerplatte bei Danzig in Polen. Es erinnert an den Beginn des Krieges im September 1939.“
  - **Unsicher:**
    - Die Zylinder nennen Quellen „sieben Kerzen für die sieben Tage der Verteidigung“ (en.wikipedia.org/wiki/Westerplatte_Monument). Commons nennt sie nur „pillars“. Im Text nicht erklären, bis der `fakten-pruefer` das belegt hat.
    - Kartenquelle und Datum (1. September 1939) kommen aus `history-ww2`. Wikipedia nennt für den Ort nur „eine der ersten Schlachten des Überfalls“.
    - Der Ort ist ein Denkmal, das in der Volksrepublik Polen gebaut wurde. Die Bildunterschrift soll schlicht bleiben.
- **Ersatz:** Der Kandidat aus Paket 3 (VE-Day-Menschenmenge in London, IWM D 24584) fällt gegen die Vorgabe durch (Menschen, Kriegsende statt Beginn).

```json
{"karte":"history-ww2","foto_id":"westerplatte-denkmal","commons_datei":"File:06561 Westerplatte pillars monument.jpg","author":"Virtual-Pano","license":"CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:06561_Westerplatte_pillars_monument.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","focus":"30% 30%"}
```

## 2. history-un: Flaggen am UN-Hauptquartier, einbauen, aber schwach

- **Motiv:** Länderflaggen vor dem UN-Hauptquartier in New York. Das passt zum Satz „Länder arbeiten zusammen“, nicht zur Gründung 1945.
- **Dateiseite:** https://commons.wikimedia.org/wiki/File:Flags_at_the_United_Nations_headquarters_2.jpg
- **Größe:** 1800×1200. Aufnahme 09.05.2006, eine Version.
- **Urheber, Lizenz:** Damzow, CC BY-SA 3.0, https://creativecommons.org/licenses/by-sa/3.0/. Namensnennung und Weitergabe unter gleichen Bedingungen sind nötig. Die Quelle ist „Own work“.
- **Warnungen:** Keine Löschanträge, keine Diskussionsseite, keine Warnbausteine. Im Wikitext steht nur der Baustein „Matanya's graduation project inside“, der für uns unwichtig ist.
- **Rechte an abgebildeten Werken:** Nationalflaggen sind frei. Das UN-Emblem ist nicht im Bild. Auf dem Bild sind Flaggen von Indien, Indonesien, Iran, Irak, Irland, Israel, Italien und Jamaika (laut Kategorien der Dateiseite).
- **Schärfe, Wirkung:** Scharf, farbig. Eine Zeile Flaggen vor hellem Himmel, rechts ein Gebäudeteil.
- **Darstellung:** `focus 50% 50%`. Auf dem Handy werden die Flaggen links und rechts angeschnitten, auf dem Rechner ist es ruhig. `contain` zeigt alle Flaggen, aber kleiner. Beides ist vertretbar.
- **Label:** keins, Foto von 2006.
- **Textrunde:**
  - **Alt-Text vorgeschlagen:** Viele bunte Flaggen von verschiedenen Ländern wehen nebeneinander an hohen Masten vor hellem Himmel.
  - **Bildunterschrift vorgeschlagen:** „Flaggen von Ländern vor dem Haus der Vereinten Nationen in New York.“
  - **Unsicher:**
    - Auf dem Bild selbst ist nichts UN-spezifisch. Ohne die Beschreibung des Fotografen (und die Kategorie „Flags at the headquarters of the United Nations“) wüsste man nicht, wo es ist.
    - Die gezeigten Länder (Iran, Israel, Syrien, Irak, Irland und andere) sind zufällig und nicht „die 51 Gründerstaaten“. Die Unterschrift darf das nicht behaupten.
    - Die Auswahl von Staaten, die in vielen Konflikten stehen, kann Eltern auffallen. Das ist kein Mangel, ich nenne es der Vollständigkeit halber.
- **Ersatz:** `File:United Nations Conference 5c 1945 issue U.S. stamp.jpg`, 1322×854, gemeinfrei (PD-USGov, Bureau of Engraving and Printing, 25.04.1945). Es ist eine blaue Briefmarke „Toward United Nations, April 25, 1945“ mit einem Olivenzweig, ruhig und sauber, ohne Personen. Sie nennt Franklin D. Roosevelt und trägt englischen Text, den Kinder nicht lesen. Sie ist historisch genauer (die Konferenz in San Francisco begann an diesem Tag), aber Kinder verstehen das Bild schlechter. Label dann „Historischer Druck“, Darstellung `contain`. Ein eigenes Foto der Gründung 1945 gibt es frei nicht, das Kandidatenbild der UN-Gründung wäre die Briefmarke, aber keine Menschen.

```json
{"karte":"history-un","foto_id":"un-flaggen-new-york","commons_datei":"File:Flags at the United Nations headquarters 2.jpg","author":"Damzow","license":"CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Flags_at_the_United_Nations_headquarters_2.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","focus":"50% 50%"}
```

## 3. history-berlin_wall_fall: Mauer am Brandenburger Tor (1. Dezember 1989), einbauen

- **Motiv:** Viele Menschen stehen an der Berliner Mauer vor dem Brandenburger Tor. Der Himmel ist blau, die Mauer ist bunt bemalt, einzelne Flaggen wehen. Es ist friedlich und ohne Gewalt. Das passt zum Karteninhalt (Grenzübergänge, Menschen, Freiheit).
- **Dateiseite:** https://commons.wikimedia.org/wiki/File:BrandenburgerTorDezember1989.jpg
- **Größe:** 2780×1870, Foto vom 01.12.1989, eine Version (2006 hochgeladen).
- **Urheber, Lizenz:** SSGT F. Lee Corkran (DoD, USA), Baustein `PD-USGov` (gemeinfrei). Keine Namensnennung nötig, wir nennen sie trotzdem. Die Quelle ist „DoD photo, USA“.
- **Warnungen:** Keine Löschanträge, keine Diskussionsseite, keine Warnbausteine.
- **Schärfe, Wirkung:** Scharf, aber mit starker Weitwinkel-Verzerrung (Fischauge), Menschen in großer Zahl und im Vordergrund erkennbar von hinten. Nichts Verstörendes. Auf der Mauer steht „GLASNOST statt Mattscheibe“, rechts geht ein Mann in Uniform. Ich sehe keine Waffe.
- **Passung zum Kartentext:** Die Karte nennt den 9. November. Das Bild ist vom 1. Dezember 1989. Laut Commons-Beschreibung war das Tor da von Osten schon frei zugänglich, die offizielle Öffnung der Passage war erst am 22. Dezember. Die Bildunterschrift muss „Dezember 1989“ sagen und darf nicht „9. November“ behaupten.
- **Darstellung:** `focus 50% 50%`. Mauer, Tor und Menschen sind auf Handy und Rechner im Bild. Mit `contain` bleibt es auch gut (schmaler Himmel oben).
- **Label:** keins, Foto von 1989.
- **Textrunde:**
  - **Alt-Text vorgeschlagen:** Viele Menschen stehen vor einer bunt bemalten Mauer. Dahinter ragt das Brandenburger Tor unter blauem Himmel auf.
  - **Bildunterschrift vorgeschlagen:** „Menschen an der Berliner Mauer vor dem Brandenburger Tor, Anfang Dezember 1989.“
  - **Unsicher:** Dass es „Dezember“ ist, steht nur auf Commons; die Datei stammt vom US-Verteidigungsministerium. Das Wort „friedlich“ in der Unterschrift ist eine Bewertung des Bilds, keine Aussage von Commons.
- **Ersatz 1:** `File:Berlin Wall Collapse (cropped).jpg` (Sue Ream, CC BY 3.0, 1119×1335 Hochformat, Menschen auf der Mauer, Schild „Achtung! Sie verlassen jetzt West-Berlin“ mit Zusatz „Wie denn?“). Das Datum „9. November 1989“ ist laut Dateiseite selbst falsch. Es ist schmaler und nur `contain` möglich (Hochformat). Ich empfehle es nicht als Hauptbild. Das Bild habe ich nicht in der Vorschau angesehen.
- **Ersatz 2:** `File:Crane removed part of Wall Brandenburg Gate.jpg` (2790×1860, gemeinfrei, Nacht, 21.12.1989). Es ist dunkel und zeigt Uniformierte. Nicht empfohlen.

```json
{"karte":"history-berlin_wall_fall","foto_id":"berlin-mauer-brandenburger-tor-1989","commons_datei":"File:BrandenburgerTorDezember1989.jpg","author":"SSGT F. Lee Corkran","license":"Public domain (PD-USGov)","license_url":"https://commons.wikimedia.org/wiki/Template:PD-USGov","source_page_url":"https://commons.wikimedia.org/wiki/File:BrandenburgerTorDezember1989.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","focus":"50% 50%"}
```

## 4. history-iss: Besatzung der ISS-Expedition 1 mit Orangen, einbauen

- **Motiv:** Drei Raumfahrer in blauen Anzügen lächeln in die Kamera, vor ihnen schweben Orangen. Das Bild ist fröhlich und zeigt, dass die Besatzung im All lebt. Es passt zur Karte („ein Astronaut aus den USA und zwei Kosmonauten aus Russland“).
- **Dateiseite:** https://commons.wikimedia.org/wiki/File:ISS_Expedition_1_crew_portrait.jpg
- **Größe:** 3072×2048. Aufnahme 04.12.2000 (NASA ISS001-328-015), eine Version.
- **Urheber, Lizenz:** NASA, Baustein `PD-USGov-NASA` (gemeinfrei). Keine Namensnennung nötig, wir nennen sie trotzdem.
- **Warnungen:** Keine Löschanträge, keine Diskussionsseite, keine Warnbausteine.
- **Schärfe, Wirkung:** Sehr scharf. Es ist ein Bild mit echten, benennbaren Menschen (kein KI-Bild). Das Namensschild von Gidsenko ist lesbar. Das NASA-Logo ist nicht zu sehen.
- **Darstellung:** `focus 50% 40%`. Auf Handy und Rechner sind alle drei Gesichter und die Orangen im Bild. Mit `contain` geht es auch, die Gesichter werden kleiner.
- **Label:** keins, Foto.
- **Textrunde:**
  - **Alt-Text vorgeschlagen:** Drei Männer in blauen Anzügen schweben in einer Raumstation und lächeln. Vor ihnen schweben drei Orangen in der Luft.
  - **Bildunterschrift vorgeschlagen:** „Die erste Langzeitbesatzung der ISS: Juri Gidsenko, William Shepherd und Sergej Krikaljow, Dezember 2000.“
  - **Von Commons belegt:** Von links Gidzenko (Soyuz-Kommandant), Shepherd (Missionskommandant), Krikalev (Bordingenieur); sie sind im Zvezda-Modul und „about to eat fresh fruit in the form of oranges“.
  - **Unsicher:** Die deutsche Schreibweise der Namen. Das Datum 4. Dezember 2000 steht in der Bildbeschreibung. Die Karte nennt „2. November 2000“ als Einzug. Das Foto ist einen Monat später. Die Unterschrift darf nicht „beim Einzug“ sagen.
- **Alternative (aus Paket 3):** `File:ISS-01 Expedition 1 crew members pose with a model of their home.jpg`, 3060×2032, gemeinfrei, NASA (24.12.2000). Zwei Versionen. Etwas sachlicher; nicht nötig.

```json
{"karte":"history-iss","foto_id":"iss-expedition-1-orangen","commons_datei":"File:ISS Expedition 1 crew portrait.jpg","author":"NASA","license":"Public domain — NASA","license_url":"https://commons.wikimedia.org/wiki/Template:PD-USGov-NASA","source_page_url":"https://commons.wikimedia.org/wiki/File:ISS_Expedition_1_crew_portrait.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","focus":"50% 40%"}
```

## 5. history-webb: Südlicher Ringnebel (Webb, 12. Juli 2022), einbauen

- **Motiv:** Ein leuchtender Nebel (NGC 3132) in Blau und Orange mit einem hellen Stern in der Mitte, vor einem Sternenhimmel. Das Bild gehört zu den ersten Bildern von Webb (Veröffentlichung 12.07.2022), die auch die Karte meint.
- **Dateiseite:** https://commons.wikimedia.org/wiki/File:Southern_Ring_Nebula_by_Webb_Telescope_(2022).jpg
- **Größe:** 4833×4501 (fast quadratisch). Es gibt drei Versionen. Die erste (12.07.2022) war 1100×1024, die zweite und die aktuelle (16.07.2022) sind 4833×4501.
- **Urheber, Lizenz (genau geprüft):**
  - **Commons:** Baustein `PD-USGov-NASA`, Kurzlizenz „Public domain“. Der Commons-Urheber ist eine Liste: NASA, ESA, CSA, STScI.
  - **Warum das nicht reicht, ohne es zu prüfen:** ESA und CSA sind Mitautoren, und NASA sagt ausdrücklich, Material mit Rechten Dritter sei nicht frei (nasa.gov „Images and Media“).
  - **Was ich dazu belegt habe:** ESA/Webb schreibt auf https://esawebb.org/copyright/: „ESA/Webb images, videos and web texts are released under the Creative Commons Attribution 4.0 International license“. Die Credit-Zeile der Bildseite (https://esawebb.org/images/weic2207b/) lautet: „NASA, ESA, CSA, STScI, and the Webb ERO Production Team“. Es gibt dort kein Wort „nur“ oder „nicht kommerziell“. Das Bild ist also auch ohne die NASA-Gemeinfreiheit unter CC BY 4.0 nutzbar, wenn die Credit-Zeile unverändert steht.
  - **Mein Vorschlag:** `license` „Public domain — NASA“ (so akzeptiert das Skript sie) und `author` die Credit-Zeile der Quelle. Der Hinweis auf CC BY 4.0 (ESA/Webb) kann zusätzlich in den Nachweis (`transformations_de` oder ein Satz im Nachweis).
  - **Wörtlich geprüft:** Die ESA-Seite sagt ausdrücklich, Logos von ESA/Webb seien ausgenommen (keine Logos im Bild). Ich konnte nicht prüfen, ob die ESA-Seite für dieses Bild eine eigene Lizenzzeile zeigt; die Lizenz steht auf der allgemeinen Seite.
- **Warnungen:** Keine Löschanträge, keine Diskussionsseite, keine Warnbausteine.
- **Schärfe, Wirkung:** Sehr scharf, farbenfroh. Der Nebel sieht aus wie ein Auge, Kinder mögen das.
- **Darstellung:** `focus 50% 50%`. Der Nebel füllt auf Handy und Rechner den Kopf. Mit `contain` bleiben schwarze Ränder, die zum schwarzen Himmel passen.
- **Label:** keins. Das Bild ist kein normales Foto (Infrarot, Farben hinzugefügt). Die Labels „Foto“, „Darstellung“ (wird als „Spätere Darstellung“ gezeigt) und „Rekonstruktion“ passen nicht ganz. Die Bildunterschrift muss es sagen (siehe Idee 1).
- **Textrunde:**
  - **Alt-Text vorgeschlagen:** Ein leuchtender Nebel im Weltall. Er sieht aus wie ein Auge: in der Mitte blau, außen orange und rot, mit einem hellen Stern in der Mitte. Dahinter funkeln viele Sterne.
  - **Bildunterschrift vorgeschlagen:** „Der Südliche Ringnebel, gesehen vom Webb-Teleskop. Die Farben sind für uns sichtbar gemacht worden, denn Webb sieht Infrarotlicht.“
  - **Unsicher:** Dass der Nebel etwa 2500 Lichtjahre entfernt ist, steht nur in der Commons-Beschreibung (Quelle NASA). Das Datum 12. Juli 2022 stimmt mit der Karte überein (die Karte nennt es „erste vollständige Bildauswahl“; der Südliche Ringnebel war eines der fünf Bilder, laut Dateikategorie „Webb's First Images“).
- **Ersatz:** `File:Webb's First Deep Field.jpg` (4537×4630, Public domain, „NASA, ESA, CSA, and STScI“, 2 Versionen) und `File:NASA’s Webb Reveals Cosmic Cliffs, Glittering Landscape of Star Birth.jpg` (14575×8441, Public domain). Der Nebel ist für Kinder das eindrucksvollste Bild.

```json
{"karte":"history-webb","foto_id":"webb-suedlicher-ringnebel","commons_datei":"File:Southern Ring Nebula by Webb Telescope (2022).jpg","author":"NASA, ESA, CSA, STScI, and the Webb ERO Production Team","license":"Public domain — NASA","license_url":"https://commons.wikimedia.org/wiki/Template:PD-USGov-NASA","source_page_url":"https://commons.wikimedia.org/wiki/File:Southern_Ring_Nebula_by_Webb_Telescope_(2022).jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","autor_abweichung_ok":"Commons-Artist ist eine Liste mit Links (NASA, ESA, CSA, STScI); der Nachweis nennt die Credit-Zeile der Quelle (esawebb.org, weic2207b), die ESA/Webb unter CC BY 4.0 unverändert verlangt","focus":"50% 50%"}
```

## 6. history-web: Der erste Web-Server am CERN, einbauen mit Auflage

- **Motiv:** Ein NeXT-Computer (NeXTcube) mit Bildschirm, Tastatur, aufgeschlagenem Buch und einem Papier mit Tim Berners-Lees Vorschlag von 1989. Am Gehäuse klebt ein halb abgerissener Zettel „This machine is a server. DO NOT POWER IT DOWN!!“. Das ist laut Beschreibung der Rechner, auf dem Berners-Lee den ersten Web-Server betrieb (ausgestellt 2005 im CERN-Museum Microcosm). Kein Mensch im Bild.
- **Dateiseite:** https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg
- **Größe:** 2048×1536. Aufnahme 10.08.2005.
- **Urheber, Lizenz:** „User:Coolcaesar at en.wikipedia“, CC BY-SA 3.0, https://creativecommons.org/licenses/by-sa/3.0/. Namensnennung und Weitergabe unter gleichen Bedingungen sind nötig.
- **Warnungen:** Keine Löschanträge, keine Warnbausteine. Es gibt eine Diskussionsseite mit nur einem „Published“-Hinweis (tschechischer Artikel).
- **Auflage zur Herkunft des Bilds (wichtig):** Die Datei hat **7 Versionen**. Die jetzige (10.11.2022, Kommentar „Increased clarity by 15%, color by 15%“) und weitere (2005, 2006, 2008, 2010) sind Bearbeitungen anderer Nutzer: Flecken entfernt, Kontrast erhöht, Farbe verstärkt. Das Original hat Coolcaesar aufgenommen. Die CC-BY-SA-Lizenz erlaubt solche Bearbeitungen, und Commons nennt trotzdem nur Coolcaesar als Urheber. Das Bild ist deshalb leicht farbverstärkt (der grüne Tisch wirkt sehr blau-grün). Empfehlung: `transformations_de` sagt „auf Commons von anderen Nutzern nachbearbeitet (Kontrast und Farbe)“.
- **Schärfe, Wirkung:** Gut, mit Spiegelung der Vitrine, leicht dunkel. Der Zettel „DO NOT POWER IT DOWN“ ist lesbar. Das NeXT-Logo und „PROPRIETE CERN“ sind klein zu sehen (kein auffälliges Markenzeichen).
- **Darstellung:** `contain`. Mit `focus 50% 50%` schneidet der breite Kartenkopf Monitor oben und Tastatur unten ab, der Zettel bleibt aber sichtbar. `contain` zeigt alles ganz.
- **Label:** keins, Foto (von 2005).
- **Textrunde:**
  - **Alt-Text vorgeschlagen:** Ein alter, schwarzer Computer mit Bildschirm und Tastatur steht in einer Vitrine. Am Gehäuse klebt ein Zettel: Bitte nicht ausschalten. Daneben liegt ein aufgeschlagenes Buch.
  - **Bildunterschrift vorgeschlagen:** „Auf diesem Computer am CERN lief der erste Web-Server. Der Zettel sagt: Bitte nicht ausschalten!“
  - **Unsicher:** Dass dieser Rechner „der erste Server“ ist, sagt die Beschreibung des Fotografen und das Schild im Museum, nicht eine Quelle der Karte. Der `fakten-pruefer` soll es gegen die CERN-Quelle der Karte prüfen. Zeitpunkt und Zettel: Das Foto zeigt den Rechner im Museum 2005, nicht 1989.
- **Ersatz (sauberer in der Herkunft):** `File:CERN NEXT Server 2010-07-01.jpg`, 3888×2592, Henry Mühlpfordt, GFDL plus CC BY-SA 3.0/2.5/2.0/1.0 (eine Version, 01.07.2010, „Own work“). Das Bild zeigt Bildschirm, Tastatur und Maus mit einem zweisprachigen Schild („At the end of the 80s, Tim Berners-Lee invented the World Wide Web using this NeXT computer as the first Web Server“), aber nicht den Rechnerwürfel selbst. Hübsch und ruhig, aber weniger aussagekräftig. Die Diskussionsseite meldet nur, ZDNet habe es ohne Lizenz benutzt.

```json
{"karte":"history-web","foto_id":"nextcube-erster-webserver","commons_datei":"File:First Web Server.jpg","author":"User:Coolcaesar at en.wikipedia","license":"CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","fit":"contain"}
```

## 7. history-zero: Zahlzeichen aus Indien mit der Null als Punkt, einbauen, Kartenkopf schwach

- **Motiv:** Eine Zeile alter indischer Zahlzeichen von 1 bis 9 und 0, ganz rechts die Null als dicker Punkt. Die Zeile stammt aus Hoernles Buch von 1887 über die Bakhshali-Handschrift („The usual form of the numeral figures used in the Bakhshali manuscript“). Das zeigt „Zahlen mit Null“ klar und für Kinder sofort lesbar.
- **Dateiseite:** https://commons.wikimedia.org/wiki/File:Bakhshali_numerals_2.jpg
- **Größe:** 1958×295 (ein sehr schmaler Streifen, 6,6:1). Eine Version.
- **Urheber, Lizenz:** Augustus Hoernle (1841–1918), Baustein `PD-US` und `PD-old-70` (gemeinfrei, 1887). Keine Namensnennung nötig. Quelle: „On The Bakhshali manuscript“, S. 9 (archive.org).
- **Warnungen:** Keine Löschanträge, keine Diskussionsseite, keine Warnbausteine.
- **Schärfe, Wirkung:** Scharf, schwarz auf cremefarbenem Papier. Die Beschriftungen „or“ (englisch) stehen zwischen einigen Zeichen.
- **Darstellung:** `contain`. Mit `focus` bleiben nur die Ziffern 3 bis 6 im Kopf (zu stark gekappt, siehe `vorschau-focus/tafel.jpg`). Mit `contain` bleibt der Streifen ganz, ist aber auf dem Handy nur etwa 290×44 px groß und am Rechner etwa 670×100 px, mit viel Rand oben und unten. Das ist ehrlich gesagt ein schwacher Kartenkopf (siehe Idee 2).
- **Label:** „Historischer Druck“ (Zeichnung in einem Buch von 1887).
- **Passung:** Die Karte erzählt von Brahmagupta (628) in Bhinmal. Die Bakhshali-Handschrift ist ein anderes Werk. Die Zahlzeichen darin sind ähnlich und zeigen die Null als Punkt. Die Bildunterschrift darf **nicht** sagen, das sei Brahmaguptas Schrift oder „die erste Null“.
- **Textrunde:**
  - **Alt-Text vorgeschlagen:** Eine Reihe alter indischer Zahlzeichen auf gelbem Papier, mit den Zahlen 1 bis 9 darunter. Ganz rechts steht die Null als dicker schwarzer Punkt.
  - **Bildunterschrift vorgeschlagen:** „So schrieb man in Indien vor sehr langer Zeit Zahlen. Ganz rechts steht die Null als Punkt. Zeichnung aus einem Buch von 1887.“
  - **Unsicher:** Die Datierung der Bakhshali-Handschrift ist unter Forschern umstritten (3.–4. Jahrhundert laut Commons-Hinweis an anderer Datei, andere Schätzungen später). Der `fakten-pruefer` soll prüfen, ob das Wort „sehr lang“ genügt und ob die Karte das Bild trägt.
- **Ersatz:** `File:0121521 Chaturbhuj Temple, Gwalior Fort, Madhya Pradesh 37 (where is zero in this Hindu inscription).jpg` (5016×3000, Ms Sarah Welch, CC0, Foto vom 15.12.2021, eine Version, keine Löschanträge; Foto-ID `gwalior-null-inschrift`, `contain` oder `focus 40% 50%`). Es zeigt eine echte Steininschrift (876 n. Chr., laut Paket 4, nicht auf der Dateiseite belegt) mit eingekreister Null in der Zahl 270. Aber: Es ist eine Collage mit weißem Block, Pfeil und der englischen Zahl „270“ (vom Fotografen hinzugefügt). Das wirkt in der Vorschau unfertig (`vorschau-t1/tafel.jpg`). Die Inschrift gehört nach Gwalior und ins Jahr 876, nicht nach Bhinmal und 628. Ich würde sie nur nehmen, wenn Hoernle ausscheidet.
- **Ebenfalls geprüft, nicht empfohlen:**
  - `File:Bakhshali manuscript.jpg` (1220×698): Es ist ein Videostandbild von National Geographic, auf Commons als „non creative image of a 2D artifact“ gemeinfrei erklärt. Die Rechtslage ist unsicher (Videobild, nicht die Handschrift selbst).
  - `File:Bas-relief of Brahmagupta.jpg`: modernes Metallrelief auf einer G20-Tafel, ungeeignet.
  - `File:Pṛthūdhaka’s 10th century commentary on Brahmagupta’s Brāhmasphuṭasiddhānta.jpg` (1004×361, `PD-old-70`, Quelle ein Konferenz-Blog zur British Library). Der Zusammenhang zu Brahmagupta stimmt, aber die Herkunft des Bildes ist nicht geklärt. Ich habe es nicht in der Vorschau angesehen.

```json
{"karte":"history-zero","foto_id":"bakhshali-zahlzeichen-hoernle","commons_datei":"File:Bakhshali numerals 2.jpg","author":"Augustus Hoernle (1841-1918)","license":"Public domain (PD-US, PD-old-70)","license_url":"https://commons.wikimedia.org/wiki/Template:PD-old-70","source_page_url":"https://commons.wikimedia.org/wiki/File:Bakhshali_numerals_2.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","label":"Historischer Druck","fit":"contain"}
```

## 8. history-compass: Chinesischer Kompass um 1760, einbauen mit Auflage

- **Motiv:** Ein runder Holzkasten mit Glasdeckel, darin eine Magnetnadel, am Rand 24 chinesische Schriftzeichen für die Richtungen. Daneben liegt der Deckel. Das passt zur Karte („China, magnetische Nadel zeigt eine feste Richtung“).
- **Dateiseite:** https://commons.wikimedia.org/wiki/File:Chinese_Mariner's_Compass_c._1760,_National_Maritime_Museum.jpg
- **Größe:** 2288×1520. Foto von 2016, Gegenstand um 1760, eine Version (26.03.2017).
- **Urheber, Lizenz:** Victoria C, CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/. Namensnennung und Weitergabe unter gleichen Bedingungen sind nötig. Die Quelle ist „Own work“.
- **Warnungen:** Keine Löschanträge, keine Diskussionsseite, keine Warnbausteine.
- **Belegt beim Museum (Royal Museums Greenwich, Objekt 42453 / NAV0241):** „Mariner's compass“, circa 1760, Hersteller unbekannt, Holz, Messing, Stahl, Glas. „A Chinese compass with one row of characters“. Die Nadel zeigt nach Süden (dry-pivot needle that points south). 24 Zeichen für Richtungen in 15-Grad-Schritten, sie kommen „from the geomancer's compass“; „It is believed that the Chinese mariner's compass developed out of the geomantic one“. Das Museum bestätigt nicht, dass dieses Stück auf einem Schiff benutzt wurde (es ist nur als „Mariner's compass“ klassifiziert und in einer Handelsausstellung gezeigt). Die Objektnummer NAV0241 gehört zu diesem Stück (die Commons-Datei „NAV0240“ ist ein zweites, fast gleiches Foto, das ich nicht angesehen habe).
- **Schärfe, Wirkung:** Gut, aber mit bläulichem Hintergrund und etwas Spiegelung. Unten rechts steht ein Museumszettel mit der Zahl „4“ (fällt bei `focus` weg, bei `contain` bleibt er sichtbar, stört aber wenig).
- **Darstellung:** `contain`. Mit `focus 38% 50%` ist der Kompass auf dem Handy gut, am Rechner wird der obere Ring der Zeichen abgeschnitten. `contain` zeigt alles.
- **Label:** keins, Foto eines Museumsstücks.
- **Doppelung:** `invention-compass` zeigt `antique-pocket-compass` (französischer Taschenkompass, `Boussole_01.JPG`). Das ist ein anderes Bild und eine andere Kultur. Keine Doppelung.
- **Textrunde:**
  - **Alt-Text vorgeschlagen:** Ein runder Holzkasten mit einer Magnetnadel in der Mitte. Rundherum stehen chinesische Schriftzeichen. Daneben liegt der Deckel.
  - **Bildunterschrift vorgeschlagen:** „Ein Kompass aus China, etwa 1760. Seine Nadel zeigt nach Süden. Heute im National Maritime Museum in London.“
  - **Unsicher:** Das Bild ist von etwa 1760, die Karte erzählt vom Jahr 1000. Die Unterschrift darf nicht „der erste Kompass“ sagen. „Nadel zeigt nach Süden“ steht beim Museum. Ob der Kompass auf Schiffen benutzt wurde, belegt das Museum nicht.
- **Ersatz:** `File:Luopan - Whipple Wh.0075.jpg` (3024×3024, Marsupium, CC0, Whipple Museum Cambridge). Ein Luopan mit vielen Ringen aus Schriftzeichen. Sehr dicht für Kinder und traditionell ein Gerät für Gebäude, nicht für Schiffe.

```json
{"karte":"history-compass","foto_id":"chinesischer-schiffskompass-1760","commons_datei":"File:Chinese Mariner's Compass c. 1760, National Maritime Museum.jpg","author":"Victoria C","license":"CC BY-SA 4.0","license_url":"https://creativecommons.org/licenses/by-sa/4.0/","source_page_url":"https://commons.wikimedia.org/wiki/File:Chinese_Mariner's_Compass_c._1760,_National_Maritime_Museum.jpg","alt_de":"TEXTRUNDE","caption":"TEXTRUNDE","fit":"contain"}
```

## Ausgabe von `node scripts/foto-einbau.mjs /tmp/claude-0/s/544560271512/scratchpad/zeitreise-z2/z2.json --nur-pruefen`

```
Geprüft: 8
  ✔ history-ww2: westerplatte-denkmal (Lizenz CC BY-SA 4.0, 7619 px, Urheber passt)
  ✔ history-un: un-flaggen-new-york (Lizenz CC BY-SA 3.0, 1800 px, Urheber passt)
  ✔ history-berlin_wall_fall: berlin-mauer-brandenburger-tor-1989 (Lizenz Public domain, 2780 px, Urheber passt)
  ✔ history-iss: iss-expedition-1-orangen (Lizenz Public domain, 3072 px, Urheber passt)
  ✔ history-webb: webb-suedlicher-ringnebel (Lizenz Public domain, 4833 px, Urheber passt)
  ✔ history-web: nextcube-erster-webserver (Lizenz CC BY-SA 3.0, 2048 px, Urheber passt)
  ✔ history-zero: bakhshali-zahlzeichen-hoernle (Lizenz Public domain, 1958 px, Urheber passt)
  ✔ history-compass: chinesischer-schiffskompass-1760 (Lizenz CC BY-SA 4.0, 2288 px, Urheber passt)
Nicht eingebaut: 0
Exit 0
```

Auch `--vorschau` lief für alle Blöcke (`contain` und `focus`).

**Zwei Dinge dazu:**
- Beim Webb-Bild zeigt das Skript „Urheber passt“, obwohl `autor_abweichung_ok` gesetzt ist. Mit meiner ersten Fassung („National Aeronautics and Space Administration (NASA, ESA, CSA, STScI)“) lehnte es ab, weil der Commons-Text (mit Links und Klammern) nicht in meinem Text steckt. Das Skript zeigt die Ausnahme in der Ausgabe nicht an.
- Die Vorgabe „Zusätze in Klammern dahinter“ funktioniert nur, wenn der ganze Commons-Text als zusammenhängende Wortfolge im Vorschlag steckt oder umgekehrt. Hier war er das nicht.

## Nicht geprüft

- Die Originale oder deren Beschreibung bei NASA/ESA, CERN, British Library, Royal Museums Greenwich (nur die Objektseite 42453), IWM und archive.org. Ich habe außer den genannten Seiten (ESA/Webb, NASA Brand Center, Wikipedia Westerplatte-Denkmal, RMG-Objekt) nur Commons-Daten benutzt.
- Panoramafreiheit am Westerplatte-Denkmal juristisch (nur: Commons führt das Bild; Polen hat die Regel).
- Die Frage, ob die Webb-Credit-Zeile „und das Webb ERO Production Team“ im Nachweis vollständig angezeigt werden kann (Länge, Darstellung). Das ist Sache von Claude.
- Ob die sieben Zylinder auf dem Westerplatte-Bild genau die „sieben Kerzen“ des Denkmals sind (die Quelle nennt sie so, das Bild zeigt sechs bis sieben).
- Beim ISS-Bild, wer die Gesichter und die Namen der drei Personen in deutscher Schreibweise bestätigt (Textrunde und `fakten-pruefer`).
- Sue Ream (Berlin), `Webb's First Deep Field`, `Cosmic Cliffs`, `Luopan`, UN-Briefmarke und die Handschrift von Pṛthūdhaka habe ich nicht (oder nur ohne `tafel.jpg`) als Vorschau mit `--vorschau` geprüft.
- Bei allen Bildern ein echter Test bei 320 px im Browser. Das ist Aufgabe des `design-pruefer`.
- Die Commons-Suche war überlastet („cirrussearch-too-busy“). Darum habe ich auf eine Suche nach weiteren UN-Fotos (z. B. der Charta-Unterzeichnung) und weiteren Westerplatte-Bildern verzichtet und nur mit Kategorien und Titeln gearbeitet.

## Ideen

1. **Label „Teleskopbild“ für Webb-Bilder, damit Kinder merken, dass es kein Foto ist.** Anlass: Die Karte `history-webb` sagt selbst „Die Webb-Bilder sind keine normalen Fotos“, aber `LABEL_IM_BESTAND` (`scripts/foto-regeln.mjs`) kennt nur „Foto“, „Darstellung“, „Historischer Druck“, „Gemälde“ und „Rekonstruktion“. „Darstellung“ wird als „Spätere Darstellung“ gezeigt und wäre falsch. Nutzen: Das Bild kann ehrlich benannt werden, ohne dass der Text es erklären muss (Weltall-Karten mit Teleskopbildern können es später auch nutzen).
2. **Der Kartenkopf für sehr schmale Bilder.** Anlass: Der Hoernle-Streifen (1958×295) ist auf dem Handy nur etwa 290×44 px groß. Das zeigt die Null klar, ist aber als Kopfbild unscheinbar. Nutzen: Eine Variante „Streifen groß unter der Überschrift“ oder ein Hintergrund in der Papierfarbe würde Zahlenreihen und andere Schriftstreifen (z. B. Keilschrift-Tabellen, Zahlenreihen) lesbar machen. Das ist Sache des `design-pruefer` und der App, ich habe nichts geändert.

## Für meine Anleitung

1. **Hilfsskript und Wikimedia:** In meinem Abfrageskript kam das 429 nicht an der ersten Zeile der Antwort. Der Proxy schreibt vorher eine eigene Zeile „HTTP/1.1 200 Connection Established“ in die Kopfdatei, das 429 steht danach als „HTTP/2 429“. Außerdem liefert die Commons-Suche bei Überlast keinen 429, sondern `cirrussearch-too-busy-error` mit HTTP 200. `iiurlwidth` liefert nur dann eine Vorschau-Adresse, wenn `url` in `iiprop` steht. Vorschlag für den Satz zu Wikimedia: „Die Antwort auf 429 und die Suchüberlast (`cirrussearch-too-busy-error`, HTTP 200) beide abfangen; `iiprop` braucht `url`, sonst fehlt `thumburl`.“
2. **Urheberprüfung des Skripts:** Die Anleitung sagt „Zusätze in Klammern dahinter“. Genauer: Die vereinfachten Wörter des Vorschlags müssen als zusammenhängende Wortfolge im Commons-„Artist“ vorkommen oder der ganze Commons-Text im Vorschlag (Klammern zählen als normale Wörter). Ist „Artist“ eine Liste mit Links (Webb, Z2), braucht es `autor_abweichung_ok` mit Grund, und die Ausgabe sagt trotzdem „Urheber passt“.

## Was daraus wurde

- **Alle acht Bilder** gehen in den Zeitreise-PR nach Paket Z1, mit Textrunde für `alt_de` und `caption`. Die Auflagen gehen an Textrunde und `fakten-pruefer`: Westerplatte heutiges Denkmal, keine „sieben Kerzen“ ohne Beleg; UNO keine Gründerstaaten; Mauer „Dezember 1989“, nicht 9. November; ISS nicht „beim Einzug“; Web: Foto im Museum 2005, Nachbearbeitung in `transformations_de`; Null nicht Brahmaguptas Schrift; Kompass etwa 1760, nicht „der erste“. Die Darstellung prüft der `design-pruefer` bei 320 px.
- **UNO und Null sind schwach:** Vor dem Einbau mit dem `design-pruefer` entscheiden, ob die Flaggen bleiben oder die Briefmarke von 1945 kommt und ob der Hoernle-Streifen als Kopfbild trägt.
- Idee 1: übernommen in `BACKLOG.md`: „Teleskopbild“ (vor dem Einbau von Z2 entscheiden, mit Anzeige und `scripts/foto-regeln.mjs`).
- Idee 2: übernommen in `BACKLOG.md`: „Kopf für schmale Bilder“.
- „Für meine Anleitung“ 1 und 2: übernommen in `.claude/agents/bild-recherche.md`: „cirrussearch-too-busy-error“, „Connection Established“, „zusammenhängende Wortfolge“, „autor_abweichung_ok“.
