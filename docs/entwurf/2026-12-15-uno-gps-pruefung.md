# UNO-Briefmarke und GPS-Satz: Prüfung (15.12.2026)

Prüfberichte zum Entwurf `docs/entwurf/2026-12-15-uno-gps-entwurf.md` (`/textrunde`, Schritte 4 und 5). Jeder Bericht kommt als eigener Abschnitt hinzu, sobald er da ist; am Ende steht die Entscheidung.

Ideen und Vorschläge „Für meine Anleitung“ werden über die ganze Datei durchgezählt, in der Reihenfolge der Abschnitte (siehe „Was daraus wurde“ am Ende).

## Fakten

Helfer: `fakten-pruefer`, 15.12.2026. Überschriften eine Ebene tiefer gesetzt, sonst wörtlich.

Ich habe die Fakten im Entwurf zu Briefmarke und GPS-Satz geprüft. Es gibt keinen Fehler, der den Einbau aufhält. Zwei Punkte sollten vor oder mit dem Einbau geklärt werden: Der GPS-Satz 2 hat keine Quelle auf der Karte, und das „Stimmt das?“ reibt sich mit einem alten Fakt der Karte.

Geprüft habe ich `/home/user/wunderkompass/docs/entwurf/2026-12-15-uno-gps-entwurf.md` (Stand 2c764bc3). Gelesen habe ich `docs/fehler-nicht-wiederholen.md` bis Zeile 131 (Ende), meine Anleitung und die Karten `history-un` und `science-gps` ganz, mit beiden Hinweisen in `app/challenge-hints.json`. Das Commons-Bild habe ich in 1280×827 selbst angesehen. Arbeitsdateien liegen in `/tmp/claude-0/s/245646116875/scratchpad/fakten-uno/`.

### Einheit 1: Bildtexte `un-briefmarke-1945` (Karte `history-un`)

**`alt_de` Satz 1: „Eine blaue Briefmarke mit dunkelblauer Schrift.“** — **richtig**
- Das Bild zeigt eine Marke in einer einzigen Farbe: Ultramarin auf cremefarbenem Papier. Die Schrift ist kräftiger als die feinen Linien im Hintergrund.
- FDR Library, https://fdr.blogs.archives.gov/2012/04/12/found-in-the-archives-31/: „selected Design No. 1 to be issued as a five cent stamp and printed in blue“ und „ultramarine 5¢ stamps (Scott 928)“.
- Mystic Stamp #928: „Color: Ultramarine“.

**Satz 2: „In großen Buchstaben steht dort „Toward United Nations“.“** — **richtig**
- Commons-Rohtext (`action=raw`): „"Toward United Nations April 25, 1945," attributed to President Franklin D. Roosevelt.“
- Auf der Marke stehen die Wörter in Großbuchstaben und in Anführungszeichen.

**Satz 3: „Unter den Wörtern steht das Datum 25. April 1945.“** — **richtig**
- Auf der Marke steht „APRIL 25, 1945“ als dritte Zeile, unter den Wörtern (Bild und Commons).

**Satz 4: „Unten liegt quer ein Zweig mit Blättern.“** — **richtig**, auch beim ⚠ zur Art des Zweigs
- Im Bild liegt ein Zweig mit schmalen Blättern und runden Knospen quer über dem unteren Streifen.
- Die Art ist **Lorbeer**, nicht Olive. Das sagt ein Briefmarken-Blog mit dieser Geschichte: https://letstalkstamps.blogspot.com/2013/09/toward-united-nations-april-25-1945.html, „Roosevelt suggested the wording “Toward United Nations, April 25, 1945”, and a simple border with the words over a laurel branch“.
- Der Suchauszug zum National Postal Museum sagt dasselbe („spray of laurel leaves“). ⚠ Den Wortlaut des Museums konnte ich nicht lesen: postalmuseum.si.edu gab 403 bei curl (allgemeine Kennung) und bei WebFetch, auch auf der Seite `/exhibition/mail-to-the-chief/fdrs-last-stamp`. Die Seite der FDR-Bibliothek (`fdr.artifacts.archives.gov/objects/24534`) lieferte über beide Wege nichts Lesbares, die Smithsonian-API meldete „OVER_RATE_LIMIT“.
- Ergebnis: Es gibt keinen Beleg für „Olivenzweig“. Das Streichen war richtig, ebenso die Deutung „Zeichen für Frieden“. „Zweig mit Blättern“ ist wahr und braucht keine Artangabe.

**Satz 5: „Links unten steht der Preis: 5 Cent.“** — **richtig**
- Das Bild zeigt links unten ein Kästchen „5¢“, das nach dem Zuschnitt bleibt.
- FDR Library: „five cent stamp“.

**`caption` Satz 1: „Eine Briefmarke aus den USA.“** — **richtig**
- Auf der Marke steht „UNITED STATES POSTAGE“. Commons: „U.S. stamp“, Urheber Bureau of Engraving and Printing.

**`caption` Satz 2: „Oben steht auf Englisch: „Auf dem Weg zu den Vereinten Nationen“.“** — **Übersetzung richtig**, Satzform mit kleiner Einschränkung
- „toward“ heißt „hin zu, in Richtung auf“. „Auf dem Weg zu …“ gibt den Sinn treu wieder: Roosevelt meinte den Weg zu einer neuen Organisation.
- Feinheit: 1945 hieß auch das Kriegsbündnis „United Nations“ (Erklärung von 1942). Das ändert die Übersetzung nicht.
- Einschränkung: Wörtlich sagt der Satz, auf der Marke stünden deutsche Wörter „auf Englisch“. Ein Kind könnte das verwechseln.
- Vorschlag, nur falls die `kinder-redaktion` es klarer will: „Oben steht auf Englisch „Toward United Nations“. Das heißt: „Auf dem Weg zu den Vereinten Nationen“.“ Dann würde sich der Alt-Text doppeln, also abwägen. Fachlich nicht nötig.

**`caption` Satz 3: „Darunter steht, wann in San Francisco ein großes Treffen vieler Länder anfing.“** — **richtig**
- UN, https://www.un.org/en/about-us/history-of-the-un/san-francisco-conference: „Delegates of fifty nations met in San Francisco, California, USA, between 25 April and 26 June 1945“.
- bpb-FAQ: „Konferenz von San Francisco, die vom 25. April bis zum 26. Juni 1945 stattfand.“
- FDR Library: „the first United Nations Conference scheduled to begin on April 25 in San Francisco“.
- „Ein großes Treffen vieler Länder“ ist richtig: 50 Länder, laut UN-Seite 850 Delegierte („There were 850 delegates at the Conference“).
- Am Rand: Mystic schreibt „46 nations gathered … on April 25“. Vier Länder lud die Konferenz erst später ein. „Vieler“ deckt beides.
- Noch ein Hintergrund ohne Folgen für den Text: Das Datum stand schon vor der Konferenz auf der Marke, als geplanter Beginn. Der Satz sagt nur, wann das Treffen anfing, und das stimmt.

**`label` „Historischer Druck“** — **richtig**
- Gedruckt vom Bureau of Engraving and Printing. Mystic: „Printing Method: Rotary Press“.

**Abgleich mit der Karte:**
- Kein neuer Text verrät eine Antwort oder passt zu einer falschen.
- „Treffen vieler Länder“ deutet höchstens leicht zur richtigen Antwort „Zusammenarbeit“. Das ist sachlich wahr, kein Köder.
- „auf Englisch“ gegen „Sprachen abzuschaffen“: kein Köder, die Sprache wird nur benannt.
- Der Hinweis `history-un:mini` bleibt passend.

### Einheit 2: `science-gps` `intro`

**Satz 1 (neu): „GPS hilft Handys und Navis, den Weg zu finden.“** — **richtig mit Einschränkung**
- NASA Space Place (Kartenquelle), https://spaceplace.nasa.gov/gps/en/: „we still need objects high in the sky to figure out where we are and how we get to other places“.
- GPS.gov Archiv, Roads & Highways: „GPS enables … in-vehicle navigation systems“.
- „hilft“ ist ehrlich, denn den Weg rechnet das Gerät mit seiner Karte. Der Satz sagt aber nicht, was GPS selbst liefert: den Ort. Der Titel der Karte fragt genau danach.
- Das Risiko einer Fehlvorstellung („die Satelliten kennen den Weg“) ist klein, weil Satz 2 und „Ganz einfach“ den Ort erklären.
- Darf bleiben. Wer es genauer will: „GPS hilft Handys und Navis, den Weg zu finden: Es zeigt, wo sie gerade sind.“
- Am Rand: Der Entwurf schreibt, die Archivseite sei „laut Seite seit Februar 2025 nicht aktualisiert“. Das stimmt für die ganze Website. Für den Haupttext dieser Seite steht dort: „has not been updated since 2006“. Für die Aussage spielt es keine Rolle.

**Satz 2: „Dafür senden Satelliten ihre Position und sehr genaue Zeitsignale.“** — **richtig, aber ohne Quelle auf der Karte**
- GPS.gov, https://www.gps.gov/gps: „24 operating satellites that transmit one-way signals that give the current GPS satellite position and time“. Dort steht auch „adjust the satellite clocks“.
- Das Problem: Die einzige Kartenquelle (Space Place) nennt weder Zeit noch Uhren. Sie sagt nur „constantly send out signals“ und „we know where they are supposed to be at any given time“. GPS.gov steht nicht in `sources` der Karte.
- Korrektur: `{"label": "GPS.gov (US-Regierung)", "url": "https://www.gps.gov/gps"}` in `sources` von `science-gps` aufnehmen. Diese Quelle trägt auch „Uhrenfehler“ im Absatz und in `more`.

**Abgleich mit der Karte:**
- Die Einleitung nennt weder „Vier“ noch „Einen“ noch „zwei“ und passt zu keiner falschen Antwort.
- Die Hinweise `science-gps:mini` bleiben stimmig.
- „Navis“ ist die übliche Mehrzahl.

### Idee „Stimmt das?“ `history-un:stimmt-1`

**Text: „Auf der Briefmarke steht der Tag, an dem die Vereinten Nationen gegründet wurden.“ (`isTrue: false`)** — **Daten richtig**
- UN, https://www.un.org/en/about-us/history-of-the-un: „the United Nations officially began, on 24 October 1945, when it came into existence after its Charter had been ratified“.
- UN-Seite zur Konferenz: „On 24 October 1945 (now observed annually as United Nations Day) this condition was fulfilled and the United Nations came into existence.“
- bpb: „Offiziell vollzogen war die Gründung dann mit Inkrafttreten der Charta am 24. Oktober 1945.“
- Die Erklärung („fing das Treffen … erst an“, „Gegründet waren … am 24. Oktober 1945“) stimmt. Die ID ist frei.

**Einschränkung (alter Stand, Regel „Kein Bestandsschutz“):** Der Fakt „Wo?“ sagt „Gegründet in San Francisco, USA.“
- Am 24. Oktober geschah aber nichts in San Francisco. Die Urkunden wurden beim US-Außenministerium hinterlegt (UN: „deposited notification to this effect with the State Department of the United States“).
- In San Francisco wurde die Charta am 26. Juni unterschrieben.
- Mit dem neuen „Stimmt das?“ stehen dann „gegründet in San Francisco“ und „gegründet am 24. Oktober“ nebeneinander. Ein Kind kann daraus schließen, es sei der 24. Oktober in San Francisco gewesen.
- Vorschlag für den Fakt: „Den Gründungsvertrag unterschrieben die Länder in San Francisco, USA. Heute steht ihr wichtigstes Haus in New York.“
- Beleg: UN-Seite zur Konferenz, „signed the following day [26 June] at the Herbst Theatre“.

**Zur Absicht:** Die Caption („wann … ein großes Treffen … anfing“) löst das „Stimmt das?“ fast auf. Das ist so gewollt (Daten vergleichen), aber eine Frage für den `stufen-pruefer`, kein Faktenfehler.

### Nebenbei am alten Stand geprüft

- `history-un` `intro` „51 Länder“: **richtig**. UN: „Poland signed the Charter, thus becoming one of the original 51 Members.“
- Absatz „Am 24. Oktober 1945 trat ihre Gründungsurkunde in Kraft“: **richtig**.

### Quellenlage

- **`history-un`:** Die drei UN-Seiten sind gut und tragen alle Daten. Für die Marke fehlt eine Quelle von Rang, weil das Postmuseum gesperrt ist. Die FDR Library (archives.gov) ist geeignet und per curl lesbar. Ich empfehle sie als Bildbeleg in der Prüfdatei.
- **`science-gps`:** Die einzige Quelle ist Space Place. Sie ist gut für Kinder, trägt aber „Zeitsignale“, „Laufzeit“ und „Uhrenfehler“ nicht. GPS.gov gehört dazu.
- Das Quellen-Label „Fachquelle zum Lernmodell“ ist ein Wort für Erwachsene. Besser wäre „NASA Space Place“.

### Nicht geprüft

- Den Wortlaut des National Postal Museum: 403 auf beiden Wegen, eine Browser-Kennung habe ich nicht versucht.
- Den Wortlaut der FDR-Objektseite `fdr.artifacts.archives.gov` (202, ohne Inhalt).
- Die Smithsonian-API (Abfrage-Limit).
- Lorbeer habe ich nur über einen Blog und einen Suchauszug gesehen. Darum bleibt der Text ohne Art des Zweigs.

### Ideen

1. GPS.gov als zweite Quelle bei `science-gps` aufnehmen und das Label „Fachquelle zum Lernmodell“ in „NASA Space Place“ ändern. Nutzen: Die Aussagen zu Zeitsignalen und Uhren der Karte bekommen einen echten Beleg. Eltern sehen beim Label, wer die Quelle ist.
2. Den Fakt „Wo?“ bei `history-un` auf „Den Gründungsvertrag unterschrieben die Länder in San Francisco“ ändern, im selben PR wie das „Stimmt das?“. Nutzen: kein scheinbarer Widerspruch zwischen Ort und Gründungstag (Beleg: UN-Seite zur Konferenz, oben).

### Für meine Anleitung

1. Für US-Briefmarken einen Zugang nennen. postalmuseum.si.edu sperrt curl und WebFetch (403). Die FDR-Objekte (`fdr.artifacts.archives.gov`) liefern nur 202 ohne Inhalt. Ersatz: Blog der FDR Library (`fdr.blogs.archives.gov`, curl geht), Mystic Stamp für Katalogdaten wie Farbe und Ausgabetag. Die Smithsonian-API mit DEMO_KEY ist schnell am Limit.
2. Satz bei „Die Quelle muss den Ort tragen, den der Satz nennt“ ergänzen: Ein neuer Satz in einer Karte braucht eine Quelle in den `sources` dieser Karte, nicht nur im Entwurf. Anlass: GPS-Zeitsignale, nur durch GPS.gov im Entwurf belegt, nicht durch die Kartenquelle.

### Quellen der Fakten-Prüfung

- [Commons, Rohtext der Datei](https://commons.wikimedia.org/w/index.php?title=File:United_Nations_Conference_5c_1945_issue_U.S._stamp.jpg&action=raw)
- [FDR Library, Found in the Archives](https://fdr.blogs.archives.gov/2012/04/12/found-in-the-archives-31/)
- [Mystic Stamp #928](https://www.mysticstamp.com/928-1945-5c-un-peace-conference/)
- [Let's Talk Stamps (Blog)](https://letstalkstamps.blogspot.com/2013/09/toward-united-nations-april-25-1945.html)
- [National Postal Museum (403)](https://postalmuseum.si.edu/exhibition/mail-to-the-chief/fdrs-last-stamp)
- [UN, History of the UN](https://www.un.org/en/about-us/history-of-the-un)
- [UN, San Francisco Conference](https://www.un.org/en/about-us/history-of-the-un/san-francisco-conference)
- [bpb, FAQ Vereinte Nationen](https://www.bpb.de/kurz-knapp/hintergrund-aktuell/571997/faq-vereinte-nationen/)
- [GPS.gov, GPS](https://www.gps.gov/gps)
- [NASA Space Place, GPS](https://spaceplace.nasa.gov/gps/en/)
- [GPS.gov Archiv, Roads & Highways](https://archive.gps.gov/applications/roads/)

## Kinder

Helfer: `kinder-redaktion`, 15.12.2026. Überschriften eine Ebene tiefer gesetzt, sonst wörtlich.

### Textrunde „UNO-Briefmarke und GPS-Satz“, Bericht der Kinder-Redaktion (15.12.2026)

Gelesen: `docs/fehler-nicht-wiederholen.md` ganz (bis Zeile 131), meine Anleitung, der Entwurf `/home/user/wunderkompass/docs/entwurf/2026-12-15-uno-gps-entwurf.md`, beide Karten in `/home/user/wunderkompass/app/world-catalog.json` (`history-un` ab Zeile 3925, `science-gps` ab Zeile 8932), die Hinweise in `app/challenge-hints.json`, das Original der Marke (`.qa-output/foto-cache/un-briefmarke-1945-…jpg`, angesehen), `wissenskarte.tsx` (Kopf und Vorlesen) und `world-media.tsx` (Nachweiszeile). Andere Prüfberichte zu diesem Entwurf habe ich nicht gelesen.

#### 1. Gesamteindruck
Der Entwurf ist sorgfältig. Die Caption erklärt die zwei Daten gut und verzichtet zu Recht auf „UNO“ und den unbelegten „Olivenzweig“. Zwei Dinge muss Claude ändern: Im Alt-Text steht englischer Wortlaut, und die GPS-Einleitung hat noch zwei schwere Wörter. Variante B ist nicht besser als A. Das Problem mit „Empfänger“ löst man in der Frage. **Note: geht so, nach den Änderungen gut.**

#### 2. Befunde je Text

**a) `alt_de` (un-briefmarke-1945): ändern**
- „In großen Buchstaben steht dort „Toward United Nations“.“ verstößt gegen die Lehre vom 15.12.2026 (Bildtexte Z2, Nachtrag): Englische Wörter im Bild werden umschrieben, nicht zitiert. Eine deutsche Stimme liest etwa „To-wart U-ni-tet Na-tsi-ons“. Das versteht kein Kind, und Erwachsene erkennen es auch kaum. „dort“ ist außerdem ein Blickwort ohne Bezugspunkt.
- Eine Übersetzung im Alt-Text würde die Caption doppeln. Die Caption ist sichtbarer Text und wird mit vorgelesen, und unter „Foto & Quelle“ stehen beide untereinander. Darum sagt der Alt-Text nur, *dass* dort englische Wörter stehen.
- Farbe: Das Bildfeld ist hellblau, die Schrift dunkelblau. „hellblaue“ beschreibt das Bild genauer.
- Vorschlag (5 Sätze, 6/8/8/7/7 Wörter, ohne Komma-Doppelsatz):
  „Eine hellblaue Briefmarke mit dunkelblauer Schrift. Oben stehen in großen Buchstaben drei englische Wörter. Unter den Wörtern steht das Datum 25. April 1945. Unten liegt quer ein Zweig mit Blättern. Links unten steht der Preis: 5 Cent.“
- Im Bild geprüft: Die Datumszeile steht unter „UNITED NATIONS“, der Zweig liegt quer über dem Streifen, „5¢“ steht links unten. Alles stimmt.

**b) `caption`: passt, mit kleiner Kürzung besser**
- Die drei Sätze haben 5, 11 und 12 Wörter. Sie sind klar, und die Übersetzung „Auf dem Weg zu …“ ist kindgerechter als „Hin zu …“. Behalten.
- Satz 3 erklärt, warum oben das Datum „24. Oktober 1945“ steht und auf der Marke „April 25“. Das ist gut.
- Doppelt: „San Francisco“ steht auch im Steckbrief („Wo? Gegründet in San Francisco, USA.“) und im Ortsnamen auf dem Globus. Ohne den Ort bleibt der Satz klar, und die Caption wird kürzer.
- Vorschlag (157 Zeichen statt 173):
  „Eine Briefmarke aus den USA. Oben steht auf Englisch: „Auf dem Weg zu den Vereinten Nationen“. Darunter steht, wann ein großes Treffen vieler Länder anfing.“
- **Antwort auf die Frage nach der Länge:** 173 Zeichen sind nicht zu lang. Die Westerplatte-Caption hat etwa 190 Zeichen, Nebel und ISS liegen ähnlich. Meist liest ein Elternteil vor, und kein Satz hat mehr als 12 Wörter. Die Caption steht aber als erster Text im Kopf und schiebt bei 320 px Titel und Frage nach unten. Die Kürzung ist darum empfohlen, aber kein Muss.
- Verrät nichts: Die Caption hat keinen gemeinsamen Stamm mit den Antworten, und „anfing“ statt „begann“ ist richtig gewählt. „auf Englisch“ neben der Falle „alle Sprachen abzuschaffen“ halte ich für harmlos. Ein Kind müsste dafür um zwei Ecken denken (siehe Unsicher).

**c) `label` „Historischer Druck“: passt**
Das Label ist im Bestand und ehrlich, die Marke ist kein Foto der Gründung. „Druck“ kennen Kinder eher als „drücken“ oder „Luftdruck“. Das Problem gilt aber für den ganzen Bestand und nicht nur für diese Marke.

**d) `science-gps.intro`: ändern (Wörter), Aufbau A behalten**
- Satz 1 „GPS hilft Handys und Navis, den Weg zu finden.“ passt. „Navi“ kennen Kinder aus dem Auto, und der Satz verbindet das Kürzel GPS mit dem Alltag.
- **„Position“ ersetzen.** Kinder kennen „Position“ aus Sport und Spiel, etwa als Platz im Team oder Startposition, also in einer anderen Bedeutung. „wo sie gerade sind“ ist gefährlich: Nach Satz 1 kann „sie“ auf „Handys und Navis“ zurückfallen. Dann liest ein Kind: Satelliten senden, wo die Handys sind. Das ist genau die Fehlvorstellung, dass Satelliten einen verfolgen. Die Karte sagt dagegen ausdrücklich, dass sie den Standort nicht abfragt. Besser ist darum **„ihren eigenen Ort“**: „eigen“ bindet das Wort an die Satelliten. „Ort“ hat dieselbe Bedeutung wie im Titel und baut eine Brücke: Aus dem Ort der Satelliten wird der eigene Ort.
- **„Zeitsignale“ ersetzen.** „Signal“ kennen Kinder als Ampel, Pfiff oder Warnton, „Zeitsignal“ gar nicht. Die Quelle (GPS.gov: „position and time“) trägt **„die genaue Uhrzeit“**. Bitte markieren: ⚠ Fachwort „Signal“.
- Vorschlag (2 Sätze, 9 und 10 Wörter):
  „GPS hilft Handys und Navis, den Weg zu finden. Dafür senden Satelliten ihren eigenen Ort und die genaue Uhrzeit.“
- Ob „Uhrzeit“ fachlich trägt, prüft der `fakten-pruefer`. Ich halte es für eine ehrliche Vereinfachung, denn der Abschnitt für Große spricht von „genauen Uhren“.

**e) Variante B (Offen 3): nicht besser als A**
- Sie hat drei Sätze und 26 Wörter. „Darin“ ist unklar: in GPS oder im Handy? Bei „ihre Position“ ist ebenfalls unklar, wessen Position gemeint ist.
- „GPS-Empfänger“ steht dann gleich zweimal vor der Frage. Das Wort wird so nicht erklärt, nur wiederholt.
- „Er fängt Signale von Satelliten auf“ doppelt fast wörtlich „Ganz einfach“ („empfängt Signale von mehreren Satelliten“). Dieser Satz steht offen direkt unter der Frage.
- **Besser:** das Wort dort ändern, wo es stört, also in der Frage. Vorschlag für `question.prompt`:
  „Wie viele Satelliten braucht ein Handy mindestens, um seinen Ort zu finden?“ (12 Wörter)
  - Das ersetzt auch „gewöhnlicher“, ein Erwachsenenwort.
  - Die Antworten bleiben grammatisch richtig („Vier“, „Einen“, „Immer genau zwei“), und die Frage-ID bleibt.
  - In `tests/` steht der alte Wortlaut nicht. Treffer gibt es nur in `app/`, `exports/` und `content/author-world-content.py`.
  - Ob „Handy“ fachlich stimmt (Handys nutzen auch Galileo und andere), prüft der `fakten-pruefer`.

**f) Gegen die ganze Karte gelesen: Doppeltes und Verraten**
- `history-un`:
  - Die neuen Texte verraten nichts, auch weil „Frieden“ gestrichen ist.
  - Doppelt im Bestand: `question.why` ist wörtlich `more[0]`. `more[1]` „Staaten beraten dort gemeinsam.“ sagt zum dritten Mal, was `paragraphs[1]` und `more[0]` schon sagen. Vorschlag: Satz 1 aus `more[1]` streichen. Dann steht dort: „Zusammenarbeit ist oft schwierig; Gespräche, Hilfsprogramme und gemeinsame Regeln bleiben trotzdem wichtig.“
  - „Ganz einfach“ (`learning.starter`, steht offen) endet mit „**Ihr Ziel:** Frieden und Schutz für alle Menschen.“ Das großgeschriebene „Ihr“ am Satzanfang klingt nach Anrede („euer Ziel“), wie in der Lehre aus Z2 zu dieser Karte. Vorschlag: „**Das Ziel:** Frieden und Schutz für alle Menschen.“
- `science-gps`:
  - Die neue Einleitung verrät „Vier“ nicht und stützt keine Falle.
  - „genaue“ teilt den Stamm mit der Falle „Immer genau zwei“. Das stand schon im alten Satz, der Test prüft Einleitungen nicht, und ich halte es für keinen Köder (siehe Unsicher).
  - „Handy/Navi“ steht in der Einleitung und in „Ganz einfach“. Es ist kein gleicher Satz: Oben senden die Satelliten, unten rechnet das Handy. Das ist in Ordnung.
  - Doppelt im Bestand: `question.why` ist wörtlich `paragraphs[0]`. `more[0]` und `more[1]` sagen beide „mindestens vier Satelliten“ und „fragt deinen Standort nicht ab“. Das ist das Muster der erzeugten Karten (siehe Ideen).
  - **Der Hinweis `science-gps:mini` ist zu schwer und löst die Aufgabe fast.**
    - Stufe 2 sagt: „drei Angaben für den Ort und eine für die Uhr“. Das ist 3 + 1, die Lösung ist damit fast genannt.
    - „unbekannte Größen“, „unabhängiger Satellitensignale“ und „berücksichtigen“ sind Stoff der Oberstufe, die Frage läuft aber auf Entdecker.
    - Er erscheint auch in „Kreuz und quer“. Ändert sich die Frage, muss „GPS-Empfänger“ aus Stufe 1 ebenfalls heraus.
    - Vorschlag ohne „genau“ (das wäre ein Köder-Stamm), ohne „zwei“ und ohne „Vier“:
      - Stufe 1: „Ein Satellit verrät dem Handy nur, wie weit es von ihm weg ist. Dann könnte das Handy noch an vielen Stellen sein. Wie viele Abstände braucht es, bis nur ein Punkt passt?“
      - Stufe 2: „Die Uhr im Handy geht nicht so fein wie die Uhren der Satelliten. Darum braucht das Handy noch einen Satelliten mehr als nur für den Ort.“
      - Beide sind 20 bis 350 Zeichen lang. Die Schwierigkeit soll der `stufen-pruefer` bestätigen.

#### 3. Vorschlag für `more` („Mehr erfahren“)
- `history-un`: nichts nach unten. In `more[1]` nur den doppelten ersten Satz streichen (siehe f).
- `science-gps`: „Position“ und „Laufzeit“ können in den Abschnitt für Große, aber sie stehen dort schon. Nichts verschieben. Die Langform „Global Positioning System“ ginge höchstens in `more`, sie ist aber nicht nötig.

#### 4. Unsicher
- „auf Englisch“ in der Caption neben der Falle „Um alle Sprachen abzuschaffen“ und „genaue“ in der Einleitung neben „Immer genau zwei“: Beides halte ich für keinen Köder. Der `stufen-pruefer` soll es bestätigen.
- Die Nachweiszeile lautet „Historischer Druck · Bureau of Engraving and Printing · Public domain“ und ist ganz englisch. Sie liest sich nicht als Person (vergleiche Regel Zeitreise Z1), sie ist aber auch nicht „Unbekannt“. Ob dort eine deutsche Erklärung stehen darf („US-Druckerei für Briefmarken“), entscheidet die Nachweisregel, nicht ich.
- Fachlich: „die genaue Uhrzeit“ als Inhalt des Signals, und ob „ein Handy mindestens vier“ Satelliten braucht. Das prüft der `fakten-pruefer`.
- Ob `history-un` in einer Entdecken-Ansicht mit „Foto & Quelle“ erscheint, also mit Caption und Alt-Text untereinander, habe ich nicht nachgeprüft. Mein Alt-Vorschlag doppelt die Caption ohnehin nicht.

#### Ideen
1. **Test: `question.why` ist nicht wörtlich ein Absatz oder ein `more`-Satz derselben Karte.** Belege von heute: Bei `history-un` ist `why` gleich `more[0]`, bei `science-gps` ist `why` gleich `paragraphs[0]`. Nutzen: Das Kind liest denselben Satz nach der richtigen Antwort und noch einmal unter „Für Große“ oder „Mehr erfahren“. So eine Doppelung lässt sich zählen, die Regel muss also kein Satz bleiben.
2. **Test: kein englischer Wortlaut in Anführungszeichen im `alt_de`.** Zum Beispiel könnte er Großbuchstaben-Wörter oder Wörter wie „the, of, and, toward, united“ in „…“ melden. Anlass: Die Lehre stammt vom 15.12.2026 (Z2, Nachtrag), und am selben Tag stand im Entwurf wieder „Toward United Nations“. Nutzen: Bildschirmleser lesen Kindern keine Wörter vor, die nach Unsinn klingen.

#### Für meine Anleitung
1. Der Satz zum Vorlesen ist für die Wissenskarte veraltet. Die Anleitung sagt: „Kurzfassung vorlesen“ liest Titel, Einleitung, Absätze und Fakten. In `app/kern/karte/wissenskarte.tsx:179` liest „Vorlesen“ aber Titel, Einleitung, „Rate mal!“, die Frage und die Antworten. Vorschlag: beide Wege getrennt nennen. Folge: Ein Wort in der Einleitung, das auch in einer Antwort steht, hört das Kind direkt hintereinander.
2. Die Feldliste nennt `learning.starter` nur als Feld. Vorschlag: „Ohne `chapters` steht `learning.starter` als ‚Ganz einfach‘ offen direkt unter ‚Rate mal!‘, die `paragraphs` stehen zugeklappt unter ‚Für Große‘ (`ganzEinfachOffen`). Prüfe darum ‚Ganz einfach‘ als den ersten Erklärtext, den das Kind sieht (Anrede-‚Ihr‘, Doppeltes mit der Einleitung).“

## Entscheidung

Claude, 15.12.2026. Einen `stufen-pruefer` gab es in dieser Runde nicht: Fragen und Hinweise ändern sich nicht (die Vorschläge dazu gehen ins BACKLOG, siehe unten). Das Markenbild habe ich selbst angesehen (900 px): Das Bildfeld wirkt hellblau, die Schrift ist dunkelblau, oben stehen groß „TOWARD UNITED NATIONS“, darunter das Datum, über dem unteren Streifen liegt quer ein Zweig, links unten „5¢“, im Streifen „UNITED STATES POSTAGE“.

| Text | Fund Fakten | Fund Kinder | Entscheidung mit Grund |
|---|---|---|---|
| `alt_de` Satz 1 | richtig („blaue“, gedruckt in Ultramarin) | „hellblaue“ beschreibt das Bild genauer | „hellblaue“: Der Alt-Text beschreibt, was man sieht; das Bildfeld wirkt durch die feinen Linien hellblau. |
| `alt_de` Satz 2 | richtig | englischer Wortlaut verstößt gegen die Lehre aus Z2 (Bildschirmleser liest Unsinn) | „Oben stehen in großen Buchstaben drei englische Wörter.“ Die Übersetzung steht in der `caption`, so doppelt sich nichts. |
| `alt_de` Sätze 3 bis 5 | richtig, „Zweig mit Blättern“ ohne Art ist richtig (Lorbeer nur über Blog belegt) | passt, im Bild geprüft | bleiben |
| `caption` Satz 2 | Übersetzung richtig; wörtlich stünden deutsche Wörter „auf Englisch“ | passt | Neu: „Die englischen Wörter oben heißen: „Auf dem Weg zu den Vereinten Nationen“.“ Damit ist klar, was übersetzt wird, und der Satz knüpft an den Alt-Text an. Geht zur Nachprüfung an die `kinder-redaktion`. |
| `caption` Satz 3 | richtig | „in San Francisco“ doppelt den Fakt „Wo?“ | „Darunter steht, wann ein großes Treffen vieler Länder anfing.“ (kürzer, sachlich gleich) |
| `label` „Historischer Druck“ | richtig | passt | bleibt |
| `science-gps.intro` Satz 1 | richtig mit Einschränkung (sagt nicht, dass GPS den Ort liefert) | passt | bleibt; den Ort sagt Satz 2 und „Ganz einfach“. |
| `science-gps.intro` Satz 2 | richtig, aber die Kartenquelle trägt Zeit und Uhren nicht | „Position“ und „Zeitsignale“ zu schwer; „wo sie gerade sind“ fällt auf die Handys zurück | „Dafür senden Satelliten ihren eigenen Ort und die genaue Uhrzeit.“ (Vorschlag Kinder). GPS.gov kommt in die `sources` (Vorschlag Fakten). Ob „Uhrzeit“ fachlich trägt, prüft der `fakten-pruefer` nach. |
| Quellen-Label „Fachquelle zum Lernmodell“ | Erwachsenenwort; besser der Name, z. B. „NASA Space Place“ | – | Auf allen sechs Mitmach-Karten der Name der Quelle statt des Sammelworts (einheitlich). Die alten Python-Erzeuger in `content/` ruft kein Skript und kein Test mehr auf; sie bleiben, wie sie sind. |
| Variante B der GPS-Einleitung | – | nicht besser als A | A bleibt. |
| `science-gps` Frage („gewöhnlicher GPS-Empfänger“) und Hinweis `science-gps:mini` | – | Frage mit „Handy“; Hinweis Stufe 2 verrät fast 3 + 1 und ist zu schwer | Ins BACKLOG, zusammen mit „Vier ist die einzige kürzeste Antwort“: Die Frage braucht `stufen-pruefer` und `fakten-pruefer` (ein Handy findet seinen Ort auch über WLAN; „mindestens vier“ gilt für einen GPS-Empfänger). |
| `history-un` `learning.starter` „Ihr Ziel:“ | – | klingt nach Anrede | „Das Ziel:“ |
| `history-un` `more[1]` Satz 1 „Staaten beraten dort gemeinsam.“ | – | sagt zum dritten Mal dasselbe | gestrichen |
| „Stimmt das?“ `history-un:stimmt-1` | Daten richtig; reibt sich mit dem Fakt „Wo? Gegründet in San Francisco“ | – | Ins BACKLOG, zusammen mit dem neuen Wortlaut für „Wo?“ (Unterschrift der Charta in San Francisco). Beides gehört in denselben Schritt. |

Nachprüfung (Runde 2): `caption` Satz 2 an die `kinder-redaktion`, `science-gps.intro` Satz 2 mit der neuen Quelle an den `fakten-pruefer`. Ergebnisse folgen als Abschnitte darunter.

## Kinder (Runde 2)

Helfer: `kinder-redaktion`, 15.12.2026. Überschriften eine Ebene tiefer gesetzt, sonst wörtlich.

### Runde 2: Caption `un-briefmarke-1945` (Kinder-Redaktion)

**Ergebnis: Satz 2 bitte ändern, und zwar in „heißen auf Deutsch“. Satz 1 und 3 passen.**

Vorschlag für die ganze Caption:
„Eine Briefmarke aus den USA. Die englischen Wörter oben heißen auf Deutsch: „Auf dem Weg zu den Vereinten Nationen“. Darunter steht, wann ein großes Treffen vieler Länder anfing.“

**1. Ist Satz 2 klar?**
Fast. Den Einwand des fakten-pruefer löst er.
- „Die englischen Wörter … heißen: …“ ohne „auf Deutsch“ kann ein Kind so lesen: Die Wörter haben diesen Namen, wie in „Ich heiße Paul“.
- Erst „auf Deutsch“ macht klar, dass hier übersetzt wird.
- „Wie heißt das auf Deutsch?“ ist die Frage, die Kinder selbst stellen. Die Form kennen also schon Fünfjährige.
- Der Satz hat dann 14 Wörter, das ist etwas über der 12-Wörter-Grenze. Er bleibt aber leicht, weil fast die Hälfte die Übersetzung in Anführungszeichen ist.

**2. „heißen“ oder „bedeuten“?**
- „bedeuten“ ist richtig und auch kindgerecht: „Die englischen Wörter oben bedeuten: …“ (13 Wörter).
- Für das Kind ist „bedeuten“ aber eine Spur abstrakter. Bei „Was bedeutet das?“ erwartet man oft eine Erklärung und keine Übersetzung.
- „heißen auf Deutsch“ ist am natürlichsten. Wer einen Satz kürzer will, nimmt „bedeuten“. Beides geht, nur „heißen“ allein nicht.

**3. Doppelt mit dem Alt-Text?**
Nur leicht, und so darf es bleiben.
- Unter „Foto & Quelle“ steht die Caption zuerst, der Alt-Text danach. Dort kommen „englische Wörter oben“ und „darunter … Datum“ also zweimal vor.
- Die beiden Texte haben aber verschiedene Aufgaben. Der Alt-Text sagt, was man sieht: drei Wörter und das Datum 25. April 1945. Die Caption sagt, was es heißt: die Übersetzung und warum das Datum wichtig ist.
- Kein Satz und keine Aussage steht doppelt.
- Für den Bildschirmleser auf der Wissenskarte ist die Reihenfolge sogar gut. Erst kommt der Alt-Text („drei englische Wörter“), dann die Caption („Die englischen Wörter oben heißen auf Deutsch …“). Die Caption knüpft also direkt an.

Ich habe keine Dateien geändert.

## Fakten (Runde 2)

Helfer: `fakten-pruefer`, 15.12.2026. Sonst wörtlich.

Runde 2: Alle drei geänderten Punkte sind fachlich richtig, es ist keine Korrektur nötig. Alle sechs Adressen habe ich am 15.12.2026 per curl abgerufen (Antwort 200) und den Titel der Seite gelesen.

**1. `science-gps.intro`, „Dafür senden Satelliten ihren eigenen Ort und die genaue Uhrzeit.“: richtig**
- **Beleg:** GPS.gov, https://www.gps.gov/gps: „24 operating satellites that transmit one-way signals that give the current GPS satellite position and time“.
- „Ihren eigenen Ort“ gibt „satellite position“ genau wieder.
- „Die genaue Uhrzeit“ gibt „time“ richtig wieder. Die Satelliten senden die Zeit ihrer Atomuhr. GPS.gov sagt auch, die Bodenstationen „adjust the satellite clocks“.
- **Feinheit ohne Folgen für den Text:** Die GPS-Zeit ist nicht die Uhrzeit an der Wanduhr. Sie hat keine Zeitzone und weicht um einige Schaltsekunden von der Weltzeit ab. Das Gerät rechnet sie um.
- Den Satz würde ich nur ändern, wenn ein Kind daraus schließen müsste, die Satelliten senden „unsere“ Ortszeit. Das legt der Satz nicht nahe.

**2. Label „GPS.gov (US-Regierung)“: passt**
- Die Seite heißt „GPS | GPS.gov“.
- Auf der Seite steht: „GPS is operated and maintained by the U.S. Space Force. GPS.gov is maintained by the National Coordination Office for Space-Based Positioning, Navigation, and Timing.“ Das ist eine Stelle der US-Regierung.

**3. Namen der Quellen: alle sechs stimmen zur Adresse**

| Adresse | Titel der Seite | Label |
|---|---|---|
| eia.gov/kids/…/science-of-electricity.php | „Science of electricity - Energy Kids: U.S. Energy Information Administration (EIA)“ | richtig |
| internetsociety.org/…/brief-history-internet/ | „A Brief History of the Internet - Internet Society“ | richtig |
| www1.grc.nasa.gov/…/four-forces-on-an-airplane/ | „Four Forces on an Airplane \| Glenn Research Center \| NASA“ | richtig |
| spaceplace.nasa.gov/gps/en/ | „How Does GPS Work? \| NASA Space Place – NASA Science for Kids“ (aus Runde 1) | richtig |
| computerhistory.org/timeline/computers/ | „Computers \| Timeline of Computer History \| Computer History Museum“ | richtig |
| science.nasa.gov/…/tropical-solstice-shadows/ | „Tropical Solstice Shadows - NASA Science“ | richtig |

Eine Kleinigkeit, nur wenn ihr es genauer wollt: Die Seite zu den Sonnwend-Schatten gehört zum „Night Sky Network“ auf NASA Science. Statt „NASA Science“ ginge auch „NASA Science (Night Sky Network)“.

**Nicht geprüft:** Ob die sechs Quellen den Inhalt ihrer Karten tragen. In dieser Runde ging es nur um Name gegen Adresse.

## Entscheidung (Runde 2)

- `caption` Satz 2: „Die englischen Wörter oben heißen auf Deutsch: „Auf dem Weg zu den Vereinten Nationen“.“ (Vorschlag der `kinder-redaktion`; „heißen“ allein ließe sich als Name lesen). Damit ist die Runde fertig.
- `science-gps.intro` und die neue Quelle GPS.gov: wie in Runde 1 entschieden, fachlich bestätigt.
- Quellen-Namen der sechs Mitmach-Karten: wie vorgeschlagen; „NASA Science“ bleibt kurz (der Zusatz „Night Sky Network“ hilft Eltern nicht weiter).

## Was daraus wurde

Durchgezählt über die ganze Datei: Ideen 1 und 2 und „Für meine Anleitung“ 1 und 2 stehen unter „Fakten“, Ideen 3 und 4 und „Für meine Anleitung“ 3 und 4 unter „Kinder“.

- Idee 1 (GPS.gov und Namen der Quellen): übernommen in `app/world-catalog.json`: „GPS.gov (US-Regierung)“, „NASA Space Place“; die übrigen fünf allgemeinen Namen gleich mit (Runde 2).
- Idee 2 („Wo?“ zusammen mit dem „Stimmt das?“): übernommen in `BACKLOG.md`: „Den Gründungsvertrag unterschrieben die Länder in San Francisco“.
- Idee 3 (Test: `why` ist kein Doppel): übernommen in `BACKLOG.md`: „Test „`why` ist kein Doppel““. Erst zählen, wie viele Karten es trifft.
- Idee 4 (Test: kein englisches Zitat im `alt_de`): übernommen in `scripts/foto-regeln.mjs`: „englischesZitat“ (hält schon den Vorschlag beim Einbau an) und `tests/foto-regeln.test.mjs`: „alt_de zitiert keine englischen Aufschriften“ (feste Fälle und Bestand; heute 0 von 117 Bildern).
- Anleitung 1 (Zugang zu US-Briefmarken): übernommen in `.claude/agents/fakten-pruefer.md`: „Zugang zu US-Briefmarken“.
- Anleitung 2 (neuer Satz braucht eine Quelle der Karte): übernommen in `.claude/agents/fakten-pruefer.md`: „Ein neuer Satz in einer Karte braucht eine Quelle in den `sources` dieser Karte“.
- Anleitung 3 (der Knopf Vorlesen liest heute anderes als früher): übernommen in `.claude/agents/kinder-redaktion.md`: „„Vorlesen“ auf der Wissenskarte liest“.
- Anleitung 4 („Ganz einfach“ als erster Erklärtext): übernommen in `.claude/agents/kinder-redaktion.md`: „Prüfe „Ganz einfach“ darum als den ersten Erklärtext“.
