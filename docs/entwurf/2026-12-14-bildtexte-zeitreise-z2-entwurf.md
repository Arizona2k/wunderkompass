# Bildtexte Zeitreise Z2: Entwurf (karten-autor, 14.12.2026)

Dieser Entwurf ist **ungeprüft**. Prüfen sollen ihn `fakten-pruefer`, `kinder-redaktion`, `stufen-pruefer` und, wegen der kleinen Bilddetails, der `design-pruefer`.

**Gelesen:**
- `CLAUDE.md`
- `.claude/agents/karten-autor.md`
- `docs/fehler-nicht-wiederholen.md` (ganz, bis Zeile 127)
- `.claude/skills/textrunde/SKILL.md`, Schritt 2
- `docs/entwurf/2026-12-14-zeitreise-z2-bilder.md` (ganz)
- `docs/entwurf/2026-12-14-bildtexte-zeitreise-z1-entwurf.md` und `…-z1-pruefung.md` (ganz, mit den Lehren aus den Runden 1 bis 3)
- `docs/entwurf/2026-12-14-zeitreise-z1-designpruefung.md` (Größen im Kartenkopf)
- `tests/bildtext-hinweise.test.mjs`, `tests/neuigkeiten.test.mjs`
- `app/kern/neuigkeiten.ts`, `app/world-media.tsx`
- `scripts/foto-regeln.mjs` (`LABEL_IM_BESTAND`, `commons_bearbeitung`)
- `app/kern/karte/karten-daten.ts` (Kennwörter, `kartenFragen`), `app/kern/karte/foto-kennwoerter.json`
- alle acht Karten in `app/world-catalog.json`, ausgegeben mit `kartenFragen`

Die Vorschauen aller acht Bilder habe ich selbst angesehen. Die Commons-Rohtexte habe ich über `action=raw` gelesen.

**Stand der acht Karten:**
- Keine Karte hat `claims`, `moreQuestions` oder „Ordne richtig“.
- Alle Stufen spielen nur die Entdecker-Hauptfrage.
- Auf zwei Karten ist die richtige Antwort eine Zahl:
  - „1989“ bei der Mauer
  - „8“ bei der Null, mit den Fallen „0“ und „80“

  Deshalb steht in diesen Bildtexten keine Jahreszahl und keine Ziffer.

**Nachgestellte Prüfung:**
- Die Logik von `bildtextFunde` habe ich in `/tmp/claude-0/s/245646116875/scratchpad/z2text/check/pruef.mjs` nachgebaut: Bildunterschrift + Urheberzeile, normalisiert, gegen alle Antworten aus `kartenFragen`.
- Das Skript zählt außerdem Zeichen, Wörter je Satz, gemeinsame Folgen von 3 Wörtern zwischen `alt_de` und `caption` und gemeinsame Folgen von 4 Wörtern mit allen Texten der eigenen Karte.
- Aufruf: `node --import ./scripts/test-runtime.mjs …/check/pruef.mjs …/check/entwurf.json`.
- Ergebnis für alle acht Karten: keine Antwort im Bildtext, keine 3er-Folge zwischen Alt-Text und Bildunterschrift, keine 4er-Folge mit der Karte.
- Den echten Test habe ich nicht laufen lassen, weil die Bilder noch nicht in `world-photos.json` stehen.

---

## 1. history-ww2 (westerplatte-denkmal, focus 30% 30%)

```json
{"karte":"history-ww2","foto_id":"westerplatte-denkmal",
 "alt_de":"Vorne stehen viele dunkle Säulen in verschiedenen Höhen. Dahinter wachsen Bäume und Büsche. Links oben ragt ein graues Steindenkmal in den Himmel. Darüber ziehen Wolken.",
 "caption":"Hinten auf dem Hügel siehst du ein hohes Denkmal. Es steht auf der Westerplatte an der Küste Polens. Dort erinnern Menschen jedes Jahr am 1. September an den Kriegsbeginn."}
```

**Quellen:**
- Denkmal und Gedenkort:
  - Commons-Beschreibung „View across pillars towards Westerplatte monument“ (04.07.2019): https://commons.wikimedia.org/wiki/File:06561_Westerplatte_pillars_monument.jpg
  - Denkmal der Küstenverteidiger, enthüllt 1966: https://en.wikipedia.org/wiki/Westerplatte_Monument
- Westerplatte als Halbinsel in Danzig, an der Küste: https://en.wikipedia.org/wiki/Westerplatte
- „Jedes Jahr am 1. September“: Institut für Nationales Gedenken (IPN), „The official commemorations marking the 85th anniversary of the outbreak of World War II began at 4.45 am at Westerplatte“: https://eng.ipn.gov.pl/en/news/11454,Celebrations-at-the-Monument-to-the-Defenders-of-the-Coast-at-Westerplatte-1-Sep.html. Dazu die IPN-Meldungen anderer Jahre (/news/9811, /news/11994) und gov.pl: https://www.gov.pl/web/national-defence/we-remember-the-heroes-of-september-1st1939. ⚠ Prüfen: „jedes Jahr“ ist aus mehreren Jahrgängen geschlossen.

**Begründung:**
- Die Auflage ist erfüllt: Das Bild zeigt den Gedenkort. Der Text ist ruhig und nennt keine Gewalt, keine Kerzen und keine Zahl der Säulen.
- „Kriegsbeginn“ greift das Intro auf, ohne 4 Wörter daraus zu wiederholen.
- Das Denkmal ist im Kopf etwa 22 × 52 px groß. Es steht als graue Säule vor dem Himmel und liegt bei focus 30% 30% sicher im Ausschnitt (sichtbar y 29–571 von 640, Denkmal y 120–310). „Siehst du“ verspricht also nichts Unsichtbares.
- „Westerplatte“ ist der Ort, an dem der Angriff der Karte begann. Es ist also kein konkurrierender zweiter Ort (Lehre Tell Asmar). Danzig nenne ich bewusst nicht.
- Kein Label, es ist ein Foto.

## 2. history-un (un-flaggen-new-york, focus 50% 50%)

```json
{"karte":"history-un","foto_id":"un-flaggen-new-york",
 "alt_de":"Bunte Flaggen hängen an hohen Masten. Oben auf jedem Mast sitzt eine goldene Kugel. Rechts sieht man den Rand eines hellen Gebäudes. Der Himmel ist hell.",
 "caption":"Diese Flaggen wehen vor dem Haus der UNO in New York. Heute gehören 193 Länder zur UNO."}
```

**Quellen:**
- Ort des Fotos: Commons „Flags at the United Nations headquarters 2.jpg“ (09.05.2006): https://commons.wikimedia.org/wiki/File:Flags_at_the_United_Nations_headquarters_2.jpg
- 193 Mitgliedstaaten: Vereinte Nationen, „UN at a glance“: https://www.un.org/en/node/44724. WebFetch bekam auf un.org 403, der Beleg kommt aus der Suche. ⚠ Bitte im Browser gegenlesen.

**Begründung:**
- Die Auflage ist erfüllt: keine Aussage über Gründerstaaten oder einzelne Flaggen. Laut Commons hängen dort die Flaggen von Indien bis Jamaika in Abc-Reihenfolge; das ist für Kinder belanglos und wird darum nicht genannt.
- Die Beobachterstaaten lasse ich bewusst weg, weil sie eine politische Frage berühren.
- „Haus der UNO“ statt „Hauptsitz“, damit kein Fachwort nötig ist.
- „193“ steht neben „51 Länder“ im Intro: Damals 51, heute 193 ist ein schöner Vergleich. Es ist keine Jahreszahl.
- New York ist ein zweiter Ort neben San Francisco auf der Karte, siehe Offen 2.

## 3. history-berlin_wall_fall (berlin-mauer-brandenburger-tor-1989, focus 50% 50%)

```json
{"karte":"history-berlin_wall_fall","foto_id":"berlin-mauer-brandenburger-tor-1989",
 "alt_de":"Eine bunt bemalte Mauer zieht sich im Bogen durchs Bild. Davor drängen sich viele Leute. Dahinter steht ein großes Tor mit Säulen. Auch dort warten viele Menschen. Der Himmel ist blau.",
 "caption":"Das Brandenburger Tor im Dezember, drei Wochen nach der Öffnung. Genau hier gab es erst kurz vor Weihnachten einen Durchgang."}
```

**Quellen:**
- Aufnahme am 1. Dezember 1989, Übergang am Tor noch zu: Commons „Brandenburger Tor am 1. Dezember 1989. Das Tor ist von der Ostberliner Seite bereits frei zugänglich, die offizielle Öffnung des Übergangs zum Westen am 22. Dezember steht noch bevor.“ https://commons.wikimedia.org/wiki/File:BrandenburgerTorDezember1989.jpg
- Übergang am Tor am 22. Dezember 1989 geöffnet: Bundesregierung, „Brandenburger Tor endlich wieder offen“: https://www.bundesregierung.de/breg-de/themen/deutsche-einheit/brandenburger-tor-endlich-wieder-offen-403832
- Vom 9. November bis zum 1. Dezember sind es 22 Tage, also „drei Wochen“. ⚠ Prüfen, ob „gut drei Wochen“ genauer wäre.

**Begründung:**
- Die Auflage ist erfüllt: Das Foto ist vom Dezember, nicht vom 9. November.
- Die Jahreszahl fehlt bewusst, denn „1989“ ist die richtige Antwort. Das Nachzählen bestätigt: keine Antwort im Bildtext.
- Der zweite Satz bringt echten Erkenntnisgewinn: Nicht alle Übergänge gingen am selben Tag auf. Er passt zum `surprise` der Karte (Öffnung 1989, Wiedervereinigung 1990) und bereitet die Idee 2 vor.
- „Glasnost“ auf dem Banner lasse ich weg (zu viel Erklärung).

## 4. history-iss (iss-expedition-1-orangen, focus 50% 40%)

```json
{"karte":"history-iss","foto_id":"iss-expedition-1-orangen",
 "alt_de":"Drei Männer lächeln in die Kamera. Zwei tragen blaue Overalls und einer ein dunkles T-Shirt. Vor ihren Händen hängen Orangen frei in der Luft. Dahinter sieht man Kabel und Geräte. Von links: Juri Gidsenko, William Shepherd und Sergei Krikaljow.",
 "caption":"Die ersten Bewohner der ISS, etwa einen Monat nach ihrem Einzug. Vor ihnen schweben drei Orangen."}
```

**Quellen:**
- Datum, Orangen, Namen von links: NASA-Bildtext auf Commons, „ISS01-328-015 (4 December 2000) --- The Expedition One crew members are about to eat fresh fruit in the form of oranges onboard the Zvezda Service Module … from the left … Yuri P. Gidzenko … William M. Shepherd … Sergei K. Krikalev“: https://commons.wikimedia.org/wiki/File:ISS_Expedition_1_crew_portrait.jpg. ⚠ In der NASA-Bildsuche habe ich die Nummer nicht gefunden; der Beleg ist allein der übernommene NASA-Text auf Commons.
- Einzug am 2. November 2000: Feld `when` der Karte. Bis zum 4. Dezember sind es 32 Tage, also „etwa einen Monat“.
- Deutsche Schreibweise der Namen, laut Infobox auf de.wikipedia „Juri Gidsenko“ und „Sergei Krikaljow“: https://de.wikipedia.org/wiki/Juri_Pawlowitsch_Gidsenko und https://de.wikipedia.org/wiki/Sergei_Konstantinowitsch_Krikaljow

**Begründung:**
- Die Auflage ist erfüllt: „nach ihrem Einzug“, nicht „beim Einzug“.
- „Bewohner“ statt „erste Besatzung“, weil vorher schon Shuttle-Besatzungen kurz an Bord waren. „Die ersten Bewohner“ entspricht der „ersten Langzeitbesatzung“ im Intro.
- Die Orangen sind im Kopf etwa 14 px groß, leuchtend orange und gut zu sehen. Sie liegen bei focus 50% 40% im Ausschnitt.
- „Schweben“ führt zum `surprise` der Karte (Schwerkraft, Fallen um die Erde).
- Die Namen stehen nur im Alt-Text (Muster Z1). Die Personen-Bildunterschrift „Name, Ort, Jahr“ passt hier nicht, weil die Karte von der Station handelt.

## 5. history-webb (webb-suedlicher-ringnebel, focus 50% 50%)

```json
{"karte":"history-webb","foto_id":"webb-suedlicher-ringnebel","label":"Teleskopbild",
 "alt_de":"Ein leuchtender Ring sieht aus wie ein Auge. Innen ist er hellblau und außen orange und rot. Ganz innen strahlt ein heller Stern. Ringsum funkeln viele kleine Lichtpunkte.",
 "caption":"Diese riesige Wolke aus Gas und Staub heißt Südlicher Ringnebel. Ein alter Stern hat sie über Tausende Jahre ins All geblasen."}
```

**Quellen:**
- Name, Bild und Credit-Zeile: ESA/Webb weic2207b: https://esawebb.org/images/weic2207b/
- Gas und Staub, über Tausende Jahre: NASA, „Webb Captures Dying Star’s Final ‘Performance’ in Fine Detail“, „The dimmer star at the center of this scene has been sending out rings of gas and dust for thousands of years in all directions“: https://science.nasa.gov/universe/nebulae/nasas-webb-captures-dying-stars-final-performance-in-fine-detail
- ⚠ Prüfen, ob „ein alter Stern“ für „dying star“ passt. Gemeint ist ein Stern am Ende seines Lebens. „Sterbend“ wollte ich Kindern nicht schreiben.

**Begründung:**
- **Fachwort „Nebel“:** Der Satz erklärt es selbst („Diese riesige Wolke aus Gas und Staub heißt …“).
- Ich nenne keine Entfernung: NASA schreibt etwa 2000, ESA und Commons schreiben etwa 2500 Lichtjahre.
- Ich nenne keine „Galaxien“, das wäre zu nah an der richtigen Antwort „Sterne und Galaxien erforschen“. Nach dem Nachzählen steckt nur das Wort „und“ der richtigen Antwort im Bildtext.
- „Licht, das unsere Augen nicht sehen“ wiederhole ich nicht (5 Wörter aus `surprise`).
- Der helle Stern im Alt-Text ist der Begleitstern. Die Bildunterschrift zeigt nicht auf ihn, weil der Stern, der den Nebel bläst, der dunklere ist.

**Label „Teleskopbild“, Begründung:**
- Ohne Label stünde im Nachweis „Foto: NASA, ESA, CSA, STScI …“. Das widerspricht dem `surprise` derselben Karte: „Die Webb-Bilder sind keine normalen Fotos: Sie entstehen aus Messungen von Licht, das unsere Augen nicht sehen.“
- Kinder lesen das Kennwort oben links im Bild. „Teleskopbild“ sagt dort ehrlich, was sie sehen, so wie „Rekonstruktion“ bei Dinosauriern.
- Mit 12 Zeichen ist es kürzer als „Historischer Druck“ (18).
- **Einbau:** je ein Eintrag in `LABEL_IM_BESTAND` (`scripts/foto-regeln.mjs`), in `KENNWOERTER` (`app/kern/karte/karten-daten.ts`) und `"webb-suedlicher-ringnebel": "Teleskopbild"` in `app/kern/karte/foto-kennwoerter.json`.
- Es lässt sich auf künftige Weltraumbilder (Hubble, Webb) übertragen.

## 6. history-web (nextcube-erster-webserver, contain)

```json
{"karte":"history-web","foto_id":"nextcube-erster-webserver",
 "alt_de":"Ein alter Bildschirm steht neben einem schwarzen Kasten. Auf dem Kasten klebt ein weißer Zettel mit roter Schrift. Davor liegen eine Tastatur und ein Blatt mit Kreisen und Pfeilen. Rechts liegt ein aufgeschlagenes Buch.",
 "caption":"Auf diesem Computer war die erste Webseite der Welt gespeichert. Der Zettel sagt auf Englisch: Nicht ausschalten!",
 "transformations_de_zusatz":"Aufgenommen 2005 im Museum Microcosm am CERN. Auf Commons von anderen Nutzern nachbearbeitet: Flecken und Blitzlicht-Spiegelung entfernt, Kontrast, Klarheit und Farbe verstärkt."}
```

Der `transformations_de_zusatz` geht als `commons_bearbeitung` ins Einbau-Skript: ganze Sätze, die mit einem Punkt enden.

**Quellen:**
- Erste Webseite auf diesem Rechner:
  - CERN, „The birth of the Web“, „The first website at CERN – and in the world – was dedicated to the World Wide Web project itself and was hosted on Berners-Lee’s NeXT computer.“: https://home.cern/science/computing/the-birth-of-the-web
  - CERN, „A short history of the Web“, „info.cern.ch was the address of the world’s first website and Web server, running on a NeXT computer at CERN“: https://home.cern/science/computing/the-birth-of-the-web/short-history-web/
- Zettel: dieselbe CERN-Seite, „To prevent it being accidentally switched off, the computer had a hand-written label in red ink: ‘This machine is a server. DO NOT POWER IT DOWN!!’“
- Dass es dieser Rechner ist, aufgenommen 2005 im Microcosm: Commons „First Web Server.jpg“, „used by Tim Berners-Lee as the first Web server … displayed in 2005 at Microcosm“, Aufnahme vom 10.08.2005: https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg
- Nachbearbeitung: Versionsgeschichte derselben Dateiseite (die API gab 429, darum per WebFetch gelesen):
  - 2006, Wackymacs: Flecken und Blitzspiegelung entfernt
  - 30.05.2010: „remove spottiness, remove large flash, improve contrast“
  - 10.11.2022: „Increased clarity by 15%, color by 15%“

**Begründung:**
- Die Auflage ist erfüllt: 2005 und die Nachbearbeitung stehen im Nachweis, nicht in der Bildunterschrift. Die Bildunterschrift hat keine Jahreszahl, die Karte hat schon 1989 und 1991.
- Der Zettel ist im Kopf (contain) etwa 28 × 17 px groß, als weißer Fleck auf dem schwarzen Würfel gut zu sehen. Lesen kann man ihn nicht; darum steht dort „sagt auf Englisch“ und nicht „Lies …“.
- „Webseite“ statt „Website“, weil Kinder es so sagen.
- Keine Antwort der Frage („Das Web nutzt das ältere Internet“ …) steht im Bildtext.

## 7. history-zero (bakhshali-zahlzeichen-hoernle, contain, Label „Historischer Druck“)

```json
{"karte":"history-zero","foto_id":"bakhshali-zahlzeichen-hoernle","label":"Historischer Druck",
 "alt_de":"Auf altem Papier stehen geschwungene Zeichen in einer Reihe. Bei manchen stehen zwei Formen nebeneinander. Darunter stehen unsere heutigen Ziffern. Ganz rechts ist nur ein schwarzer Punkt.",
 "caption":"So schrieb man Zahlen in einem uralten Rechenbuch auf Birkenrinde. Die Null war darin ein dicker Punkt."}
```

**Quellen:**
- Das Bild zeigt die üblichen Zahlzeichen der Bakhshali-Handschrift, abgedruckt von Hoernle 1887: Commons „Bakhshali numerals 2.jpg“, „The usual form of the numeral figures used in the Bakhshali manuscript“, Quelle „On The Bakhshali manuscript“, S. 9: https://commons.wikimedia.org/wiki/File:Bakhshali_numerals_2.jpg und https://archive.org/details/onbakshalimanusc00hoeruoft
- Birkenrinde und Punkt als Null: Bodleian Libraries (Oxford), „Carbon dating finds Bakhshali manuscript contains oldest recorded origins of the symbol ‘zero’“: „70 fragile leaves of birch bark“; „The dot was originally used as a ‘placeholder’“: https://www.glam.ox.ac.uk/node/218481
- ⚠ Prüfen: „Rechenbuch“ für eine mathematische Lehrschrift (Rechnen und Gleichungen).
- ⚠ Prüfen: „uralt“ bewusst ohne Zahl. Die Datierung ist umstritten (3. bis 10. Jahrhundert, Kritik von Plofker u. a. 2017).

**Begründung:**
- Die Auflagen sind erfüllt: nicht Brahmaguptas Schrift, nicht „die erste Null“, kein Ort.
- Ich nenne keinen Ort: Der Fundort bei Peshawar liegt im heutigen Pakistan, das wäre ein zweiter Ort neben Indien und Bhinmal.
- Kein „8“ und kein „0“ als Wort, denn das sind Antworten. Das Nachzählen bestätigt: keine Antwort im Bildtext. Der Nachweis „Augustus Hoernle (1841-1918)“ enthält ebenfalls keine.
- Ich schreibe nicht „Handschrift“ (Lehre Z1). Das Label sagt „Historischer Druck“, die Bildunterschrift „So schrieb man“.
- **Für den `design-pruefer` ⚠:** Der Punkt ist im Original etwa 14 × 15 px groß, im flachen Streifen am Handy (etwa 290 × 44 px) also nur etwa 4 × 4 px. Als schwarzer Punkt auf hellem Grund ist er zu sehen, aber knapp. Darum steht dort kein „ganz rechts“ und kein „siehst du“.
  - Ersatz, falls er zu klein ist: „Ein Forscher hat die Zeichen vor langer Zeit abgedruckt.“ Das verspricht nichts zum Hinschauen.

## 8. history-compass (chinesischer-schiffskompass-1760, contain)

```json
{"karte":"history-compass","foto_id":"chinesischer-schiffskompass-1760",
 "alt_de":"Ein runder Kasten aus Holz hat einen dunklen Ring mit hellen Schriftzeichen. Eines davon ist rot. In der Mitte liegt eine kleine Nadel unter Glas. Rechts daneben liegt der Holzdeckel.",
 "caption":"Ein Schiffskompass aus China, über 250 Jahre alt. Das rote Zeichen am Rand steht für Süden."}
```

**Quellen:**
- Royal Museums Greenwich, NAV0241 „Mariner’s compass“, circa 1760, Holz, Messing, Stahl und Glas, 89 mm: https://www.rmg.co.uk/collections/objects/rmgc-object-42453
- Dieselbe Seite zum roten Zeichen: „The character indicating the direction ‘South’ is red, while all other characters are black.“
- Commons „Photo of a Chinese compass from c. 1760 taken at the National Maritime Museum“: https://commons.wikimedia.org/wiki/File:Chinese_Mariner's_Compass_c._1760,_National_Maritime_Museum.jpg
- Von 1760 bis 2026 sind es 266 Jahre, also „über 250 Jahre alt“.

**Begründung:**
- Die Auflage ist erfüllt: etwa 1760, nicht „der erste“.
- Das Alter steht statt einer Jahreszahl, weil die Karte schon „nach dem Jahr 1000“ nennt (Regel Z1).
- „Schiffskompass“ verbindet mit dem Titel „hilft auf See“.
- „Richtung“ vermeide ich wegen der richtigen Antwort „Eine Richtung finden“.
- **Für den `design-pruefer` ⚠:** Das rote Zeichen ist im Kopf (contain, etwa 224 × 149 px) nur etwa 6 px groß, als roter Fleck aber erkennbar.
  - Ersatz: „Er ist nur knapp 9 Zentimeter breit.“ (RMG: 89 mm)
- **Für den `fakten-pruefer` ⚠:** Das RMG schreibt „all other characters are black“. Auf dem Foto wirken sie hell (golden) auf dunklem Ring. Der Alt-Text beschreibt, was man sieht, und das RMG nennt den Ring nicht.

---

## „Was ist neu?“ (`app/kern/neuigkeiten.ts`)

```ts
{id: 'mehr-zeitreise-bilder', datum: '2026-12-14', symbol: 'lupe', titel: 'Mehr Bilder für die Zeitreise', text: 'Acht weitere Karten der Zeitreise zeigen jetzt Bilder. Auf der Raumstation ISS schweben sogar drei Orangen durch die Luft.'},
```

- Der Titel hat 29 Zeichen (Grenze 40).
- Der Text hat 122 Zeichen (Grenze 160) und 2 Sätze nach `/[.!?](\s|$)/`, mit 8 und 11 Wörtern.
- Die ID passt zum Muster und ist frei.
- Das Datum ist bei Bedarf der Tag des Einbaus.
- Die Orangen sind im Kartenkopf etwa 14 px groß und leuchtend. Das Versprechen ist also am Handy einlösbar.
- „Profi“ kommt nicht vor.
- **Rutscht nach „Früher“:** Mit `OBEN_HOECHSTENS = 6` rutscht `nichts-springt` (08.12.2026) nach „Früher“, falls vorher kein anderer Eintrag dazukommt. Siehe Offen 5.

---

## Quellen (gesammelt)

| Aussage | Quelle |
|---|---|
| Westerplatte, Gedenkfeier am 1. September | IPN https://eng.ipn.gov.pl/en/news/11454,Celebrations-at-the-Monument-to-the-Defenders-of-the-Coast-at-Westerplatte-1-Sep.html ; gov.pl https://www.gov.pl/web/national-defence/we-remember-the-heroes-of-september-1st1939 |
| Denkmal, Küste | https://en.wikipedia.org/wiki/Westerplatte_Monument ; https://en.wikipedia.org/wiki/Westerplatte |
| 193 Mitgliedstaaten | https://www.un.org/en/node/44724 ⚠ |
| Tor am 22.12.1989 offen | https://www.bundesregierung.de/breg-de/themen/deutsche-einheit/brandenburger-tor-endlich-wieder-offen-403832 |
| Foto vom 1.12.1989 | https://commons.wikimedia.org/wiki/File:BrandenburgerTorDezember1989.jpg |
| ISS, 4.12.2000, Orangen, Namen | https://commons.wikimedia.org/wiki/File:ISS_Expedition_1_crew_portrait.jpg ⚠ ; de.wikipedia (Namen) |
| Südlicher Ringnebel | https://esawebb.org/images/weic2207b/ ; https://science.nasa.gov/universe/nebulae/nasas-webb-captures-dying-stars-final-performance-in-fine-detail |
| Erste Webseite, Zettel | https://home.cern/science/computing/the-birth-of-the-web ; https://home.cern/science/computing/the-birth-of-the-web/short-history-web/ |
| Foto 2005, Bearbeitungen | https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg |
| Birkenrinde, Punkt als Null | https://www.glam.ox.ac.uk/node/218481 |
| Zahlzeichen-Druck 1887 | https://archive.org/details/onbakshalimanusc00hoeruoft |
| Kompass um 1760, rotes Zeichen Süden | https://www.rmg.co.uk/collections/objects/rmgc-object-42453 |

## Umformuliert

Keine. Es ändern sich keine Fragen, Antworten oder Hinweise.

## Zahlen

**Fragen je Stufe:** Ich habe keine Fragen geschrieben, also 0 neue auf jeder Stufe. Der Anteil „richtige Antwort ist einzige längste oder kürzeste“ entfällt.

**Zeichen** (`caption` / `alt_de`), mit `node` nachgezählt:

| Karte | caption | alt_de |
|---|---|---|
| ww2 | 171 | 169 |
| un | 87 | 153 |
| Mauer | 125 | 184 |
| ISS | 97 | 244 |
| Webb | 126 | 171 |
| Web | 113 | 219 |
| Null | 103 | 188 |
| Kompass | 91 | 183 |

**Wörter je Satz:**
- **caption:**
  - ww2: 9 / 9 / 11. Mein Zähler trennt „1. September“ fälschlich, der dritte Satz hat 11 Wörter.
  - un: 11 / 6
  - Mauer: 10 / 10
  - ISS: 11 / 5
  - Webb: 10 / 11
  - Web: 10 / 7
  - Null: 10 / 7
  - Kompass: 8 / 8
- **alt_de:** alle Sätze zwischen 3 und 12 Wörtern. Der längste Satz steht beim Kompass („Ein runder Kasten aus Holz hat einen dunklen Ring mit hellen Schriftzeichen.“, 12 Wörter).
- **transformations_de_zusatz (Web):** 7 und 16 Wörter. Das ist Nachweistext, keine Kinderzeile.

**Weitere Prüfungen des Skripts:**
- Folgen von 3 Wörtern, die `alt_de` und `caption` gemeinsam haben: bei allen 8 keine.
- Folgen von 4 Wörtern aus der eigenen Karte: bei allen 8 keine, weder in der Bildunterschrift noch im Alt-Text.
- Antworten in Bildunterschrift und Urheber: bei allen 8 keine.

## Offen für die Prüfer

1. **design-pruefer:** Drei kleine Details tragen einen Satz:
   - der Punkt beim Null-Streifen (etwa 4 px)
   - das rote Zeichen beim Kompass (etwa 6 px)
   - der Zettel am Web-Server (etwa 28 × 17 px)

   Für die ersten beiden steht oben je ein Ersatzsatz ohne Hinschauen.
2. **kinder-redaktion / fakten-pruefer (UNO):** Die Bildunterschrift nennt New York, die Karte nennt San Francisco als Ort der Gründung. Ich habe New York bewusst genannt, damit kein Kind das Foto für San Francisco hält.
   - Falls das als zweiter Ort stört (Lehre Tell Asmar): „Diese Flaggen wehen vor dem Haus der UNO.“ ohne Stadt.
3. **stufen-pruefer:** Bei Webb (Stern), Kompass (Süden) und ISS (schwebende Orangen) macht das Bild die Entdecker-Frage noch etwas leichter. Die Fragen sind aber ohnehin sehr leicht (Fallen wie „Eine Tierart“, „Regen erzeugen“). Ich sehe keinen Grund, Bildtexte zu ändern. Echte Abhilfe wären Profi- und Experte-Fragen; die Karten haben keine (siehe Ideen).
4. **Nebenbefunde aus der Nähe** (Kein Bestandsschutz):
   - **Webb-Hinweis:** Der Hinweis der Webb-Frage sagt „Vergleiche seine Aufgabe mit der eines Fahrzeugs oder einer Telefonanlage.“ Die falschen Antworten sind heute aber „Eine Brücke bauen“ und „Alle Tiergeräusche hören“; der Hinweis ist veraltet.
     - Vorschlag: „Ein Teleskop ist ein sehr großes Fernrohr. Was kann man mit einem Fernrohr am Himmel anschauen?“
     - Kein Stamm ab 5 Buchstaben teilt es mit einer falschen Antwort, und es enthält nicht die richtige Antwort.
     - ⚠ Die Prüfung gegen `koederFunde` steht noch aus.
   - **history-ww2:** Diese Karte hat keinen `:mini`-Hinweis. Bei einer `sensitive`-Karte ist das wohl Absicht; ich melde es nur.
5. **„Was ist neu?“:** Der Z1-Eintrag `zeitreise-bilder` trägt dasselbe Datum.
   - Landen Z1 und Z2 im selben PR oder am selben Tag, wäre ein gemeinsamer Eintrag ruhiger. Ein Vorschlag mit 117 Zeichen und 2 Sätzen, noch nicht mit Skript gezählt: „16 Karten der Zeitreise haben jetzt Bilder, vom Steinwerkzeug bis zur ISS. Dort schweben sogar Orangen durch die Luft.“ Dann ginge die Fußspur aus Z1 verloren.
   - Kommen vorher weitere Einträge dazu (STATUS nennt Ersatzbilder Z3/Z4), rutscht außer `nichts-springt` noch mehr nach „Früher“. Bitte beim Einbau zählen.

## Ideen

1. **„Ordne richtig“ auf der Mauer-Karte (Experte, Ordnen):**
   - Reihenfolge: Grenzübergänge öffnen (November) → Übergang am Brandenburger Tor öffnet (kurz vor Weihnachten) → Wiedervereinigung (1990).
   - **Nutzen:** Kinder trennen drei Ereignisse, die sie oft in eins werfen. Das ist genau das, was das `surprise` und der Hinweis der Karte schon wollen, und die neue Bildunterschrift bereitet es vor.
   - **Beleg:** Bundesregierung (Link oben) und die Karte selbst (`surprise`).
2. **Profi-Frage auf der Web-Karte:** „Warum klebte auf dem Rechner ‚Nicht ausschalten!‘?“ Richtig: „Sonst wäre die Webseite für alle weg gewesen.“ Glaubwürdige Fallen gibt es, etwa „Er wurde sonst zu heiß“.
   - **Nutzen:** Kinder verstehen am Bild, was ein Server ist (die Seite liegt auf einem Rechner, der laufen muss). Das stützt die Kernfrage „Web gegen Internet“.
   - **Anlass:** Alle acht Z2-Karten haben nur eine Entdecker-Frage (Offen 3).
   - **Beleg:** CERN, „To prevent it being accidentally switched off …“ (Link oben).

## Für meine Anleitung

1. **Zahlen als Antwort:** Ist eine Antwort der Karte eine Zahl oder Jahreszahl („1989“, „8“, „0“), darf die Bildunterschrift diese Zahl nicht als eigenes Wort enthalten. Das gilt auch für die Urheberzeile, denn der Test liest `caption + author` zusammen (Lebensdaten wie „1841-1918“ werden einzeln normalisiert). Vor dem Schreiben die Antworten aller Fragen der Karte mit `kartenFragen` ausgeben, nicht nur die Hauptfrage lesen.
2. **Gesperrte Seiten:** un.org gibt WebFetch 403. Die CERN-Adressen `/science/computing/birth-web…` sind umgezogen nach `/science/computing/the-birth-of-the-web/…`. In beiden Fällen half `curl -L` mit einem allgemeinen Browser-User-Agent oder die Suche. Wie bei der Commons-Bremse (429) könnte die Anleitung einen Satz „403/404 bei WebFetch: einmal mit curl und allgemeinem User-Agent, sonst Suche“ tragen.

**Arbeitsdateien** (nur im Scratchpad, nichts im Repository geändert):
- `/tmp/claude-0/s/245646116875/scratchpad/z2text/check/entwurf.json`
- `/tmp/claude-0/s/245646116875/scratchpad/z2text/check/pruef.mjs`
- Rohtexte unter `/tmp/claude-0/s/245646116875/scratchpad/z2text/raw/`
- Bildvorschauen unter `/tmp/claude-0/s/245646116875/scratchpad/z2text/img/`

Sources:
- [Bodleian/GLAM: Carbon dating finds Bakhshali manuscript contains oldest recorded origins of the symbol ‘zero’](https://www.glam.ox.ac.uk/node/218481)
- [Bundesregierung: Brandenburger Tor endlich wieder offen](https://www.bundesregierung.de/breg-de/themen/deutsche-einheit/brandenburger-tor-endlich-wieder-offen-403832)
- [Royal Museums Greenwich NAV0241](https://www.rmg.co.uk/collections/objects/rmgc-object-42453)
- [CERN: A short history of the Web](https://home.cern/science/computing/the-birth-of-the-web/short-history-web/)

## Was daraus wurde (Claude, 14.12.2026)

Über die Bildtexte selbst entscheidet die [Prüfung](2026-12-14-bildtexte-zeitreise-z2-pruefung.md) im Abschnitt „Entscheidung“; eingebaut wird im nächsten PR (Z2).

| Vorschlag | Entscheidung |
|---|---|
| Ideen 1 und 2 | übernommen in `BACKLOG.md` als Kandidaten im Paket „Experte ehrlich machen“: „Profi-Frage zur Web-Karte“, vor dem Einbau prüfen |
| Für meine Anleitung 1 und 2 | übernommen in `.claude/agents/karten-autor.md`: „Antworten aller Fragen der Karte“, „mit allgemeiner Kennung versuchen“ |
| „Für meine Anleitung“ 3 bis 10 | keine Vorschläge: Der Test zählt hier die Listen „Arbeitsdateien“ und „Sources“ am Ende des Berichts mit |
