# Bildtexte Zeitreise Z4: Entwurf (karten-autor, 15.12.2026)

Dieser Entwurf ist **ungeprüft**. Prüfen sollen ihn `fakten-pruefer`, `kinder-redaktion` und `stufen-pruefer`. Bericht des Helfers wörtlich; die Arbeitsdateien im Scratchpad gehen mit dem Chat verloren, maßgeblich ist der Text hier.


Ich habe keine Datei im Repository geändert. Alle Rechnungen liefen im Scratchpad:
- Texte: `/tmp/claude-0/s/245646116875/scratchpad/z4text/check/texte.json`
- Prüfskript: `/tmp/claude-0/s/245646116875/scratchpad/z4text/check/pruef.mjs`

Das Skript zählt Zeichen und Wörter je Satz. Es sucht gleiche Dreiergruppen von Wörtern zwischen Alt-Text und Unterschrift und gleiche Vierergruppen zwischen Bildtext und Karte. Außerdem gleicht es `caption` plus Urheber mit allen Antworten aus `kartenFragen` ab: richtige Antwort, zwei oder mehr Antworten, Zahlen und gleiche Wortstämme ab 5 Buchstaben.

Die Bilder (960 px) habe ich mir alle selbst angesehen. Kein Text ist geprüft. Das machen `fakten-pruefer`, `kinder-redaktion` und `stufen-pruefer`.

Die Foto-IDs habe ich unverändert aus dem Bildbericht übernommen (`2026-12-14-zeitreise-z3-z4-bilder.md`, für history-steam aus `…-ersatz.md`). Laut „Was daraus wurde“ werden sie beim Einbau englisch, zum Beispiel `nao-santa-maria-replica`. Die Texte gelten unabhängig von der ID.

Ein Feld `label` steht nur da, wo es nötig ist. Fehlt es, zeigt die App „Foto“. Wichtig: `label` wird auch der Anfang der Nachweiszeile, also `{label}: Urheber · Lizenz`. Ein Label „Nachbau“ hieße dort „Nachbau: Andrew Diack“, und das wäre falsch. Den Nachbau nennt darum bei Santa Maria und Locomotion die Unterschrift selbst.

Bei keiner Karte musste ich einen Tipp ändern. Kein Bildtext verrät eine Antwort. Einzelheiten stehen je Karte.

---

## Teil A

### 1. history-medieval_cities (Marktplatz Lübeck)
```json
{"karte":"history-medieval_cities","foto_id":"luebeck-markt","alt_de":"Marktstände mit Dächern stehen auf einem Platz mit Kopfsteinpflaster. Rechts dahinter steht ein großes, dunkles Backsteinhaus. Es hat grüne Spitztürmchen und runde Löcher in der Mauer. Links steht ein weißes Haus mit vielen Fenstern. Vorne gehen ein paar Leute zwischen den Ständen.","caption":"Marktstände in Lübeck, heute. Schon im Mittelalter war dieser Platz der Markt der Stadt. Dahinter steht das alte Rathaus."}
```
- **Label:** keins, es ist ein Foto von heute. Das „heute“ steht in der Unterschrift.
- **Quellen:**
  - Bildinhalt: https://commons.wikimedia.org/wiki/File:Luebeck_Markt_09.jpg
  - Markt seit dem Mittelalter, Rathaus am Markt: Wikipedia „Markt (Lübeck)“, https://de.wikipedia.org/wiki/Markt_(L%C3%BCbeck); „Lübecker Rathaus“, https://de.wikipedia.org/wiki/L%C3%BCbecker_Rathaus (um 1230/40, eines der größten Rathäuser des Mittelalters).
  - ⚠ Es fehlt noch ein Beleg außerhalb der Wikipedia. Vorschlag: Lisa Renn, Studie zur Geschichte des Lübecker Marktes (Heidelberg, Propylaeum): https://books.ub.uni-heidelberg.de/propylaeum/catalog/view/1281/2203/106918. Laut Suchergebnis heißt es dort, der Markt habe seit der Gründung im 12. Jahrhundert „seine zentrale Lage bis heute behalten“. Ich habe den Text selbst nicht gelesen, nur das Suchergebnis.
  - Die Angabe „322 Buden 1290“ ließ sich nicht belegen und ist gestrichen.
- **Prüfhinweis:**
  - Die Hauptantwort „Händler und Handwerker“ steht nicht im Bildtext. Ich habe auch jedes Wort mit dem Stamm „Händl/Handel/Handw“ vermieden.
  - Ob das rote Haus links hinten ebenfalls zum Rathaus gehört, sagt der Alt-Text bewusst nicht. Die Unterschrift sagt nur „Dahinter steht das alte Rathaus“; damit ist das große dunkle Haus rechts gemeint.
  - Der Ort Lübeck passt zum Feld „Wo?“ der Karte. Es kommt kein zweiter Ort dazu.

### 2. history-voyages1492 (Nachbau der Santa Maria, sensible Karte)
```json
{"karte":"history-voyages1492","foto_id":"nao-santa-maria-nachbau","alt_de":"Ein großes Segelschiff aus dunklem Holz liegt in einem Hafen. Es hat mehrere Masten und viele Seile. Die Segel sind eingerollt. Rechts weht eine rot-gelbe Fahne. Im Hintergrund stehen moderne Häuser.","caption":"Das ist ein Nachbau der Santa Maria. Sie war das größte der drei Schiffe von Kolumbus. Wie sie genau aussah, wissen wir nicht."}
```
- **Label:** keins (siehe oben zur Nachweiszeile).
- **Quellen:**
  - Bildinhalt und Ort (Sovereign Harbour, Eastbourne, Juni 2026): https://commons.wikimedia.org/wiki/File:The_Nao_Santa_Maria_replica_representing_the_flagship_of_Christopher_Columbus_-_geograph.org.uk_-_8349670.jpg
  - Größtes der drei Schiffe, Flaggschiff; Größe und Einzelheiten unbekannt, keine Abbildung erhalten: Wikipedia „Santa María (ship)“, https://en.wikipedia.org/wiki/Santa_Mar%C3%ADa_(ship)
  - Flaggschiff neben Niña und Pinta: National Geographic, Ausstellungs- und Hintergrundseite zur Santa Maria.
  - ⚠ Für „größtes der drei Schiffe“ soll der `fakten-pruefer` eine Quelle außerhalb der Wikipedia bestätigen.
- **Prüfhinweis:**
  - Die erste Fassung „…, weiß niemand.“ teilte das Wort „niemand“ mit der falschen Antwort „Dort lebte noch niemand“. Darum steht jetzt „wissen wir nicht“.
  - Der Alt-Text zählt keine Masten, denn der Nachbau hat vier. Wie viele das Original hatte, ist unbekannt.
  - Kein Ort in England, damit kein zweiter Ort mit „Guanahani, Bahamas“ konkurriert.
  - Die Unterschrift spricht nur vom Schiff, nicht über die Menschen in der Karibik. Sie lenkt also weder zur richtigen noch zu einer falschen Antwort.

### 3. history-steam (Kupferstich der Newcomen-Maschine, Ersatzbild)
```json
{"karte":"history-steam","foto_id":"desaguliers-newcomen-maschine-1734","label":"Historischer Druck","alt_de":"Eine alte Zeichnung in Schwarz und Weiß. Links raucht ein hoher Schornstein aus Ziegeln. Unten brennt ein Feuer unter einem runden Kessel. Darüber steht ein hohes, rundes Gefäß. Oben liegt ein langer, schräger Holzbalken. An seinem rechten Ende hängen Ketten herab. Unten in der Mitte sitzt ein kleiner Mann.","caption":"Dieses Bild ist rund 280 Jahre alt. Es stammt aus einem Buch und zeigt eine Newcomen-Maschine. Ihr großer Holzbalken bewegte sich wie eine Wippe."}
```
- **Label:** „Historischer Druck“ (Kupferstich aus einem Buch, im Bestand erlaubt).
- **Quellen:**
  - Bildinhalt: https://commons.wikimedia.org/wiki/File:A_Course_of_Experimental_Philosophy,_1734,_vol._2_Plate_37.jpg
  - Balken „rocked up and down in a see-saw motion“: Science Museum Group, Objektseite des Haydock-Modells (Newcomen-Maschine), https://collection.sciencemuseumgroup.org.uk
  - Erscheinungsjahr von Band 2: archive.org, Band 2 der „Course of Experimental Philosophy“ mit dem Datum „1744“ (Einträge `courseofexperime00john_0` und `0028ACOU`). Dazu Science Museum Group, Demainbray-Modell: „described by J. T. Desaguliers … in 1744“.
- **⚠ Wichtigster Fund: Die Jahreszahl im Commons-Titel ist wahrscheinlich falsch.**
  - Der Dateiname nennt 1734, die Tafel stammt aber aus Band 2. Band 1 erschien 1734, Band 2 erst 1744.
  - Darum steht im Text kein Jahr, sondern das Alter „rund 280“ (2026 − 1744 = 282).
  - Entscheidet Claude für 1734, hieße es „Dieses Bild ist fast 300 Jahre alt.“
  - Die Ersatz-Entscheidung schrieb „Bildtexte sagen 1734“. Das widerspricht diesem Fund, darum steht es auch unter „Offen“.
  - Auch ohne diesen Fund gilt die Regel aus Z1: kein zweites Jahr neben „1712“ auf der Karte.
- **Prüfhinweis:**
  - Die Unterschrift vermeidet „Wasser“, „Bergwerk“ und „Pumpe“, denn die Hauptantwort ist „Wasser aus Bergwerken pumpen“.
  - Der Holzbalken ist das größte Teil im Bild und am Handy gut zu sehen.
  - Im Alt-Text heißt der Zylinder bewusst „hohes, rundes Gefäß“, weil Kinder „Zylinder“ als Hut kennen.
  - Der Urheber im Nachweis lautet „John Theophilus Desaguliers (1683–1744)“. Damit erscheinen zwei Jahreszahlen in der Nachweiszeile. Das ist Sache der `bild-recherche` beziehungsweise von Claude, siehe „Offen“.

### 4. history-railway (Nachbau der Locomotion No. 1)
```json
{"karte":"history-railway","foto_id":"locomotion-no-1-nachbau","alt_de":"Eine kleine schwarze Dampflok fährt auf einem Gleis an einem Herbstwald vorbei. Sie hat einen hohen, dünnen Schornstein und große Räder. Auf der Lok stehen drei Menschen. Eine Person trägt einen hohen, schwarzen Hut. Dahinter rollen dunkle Wagen und ein gelber Wagen. Weißer Dampf steigt auf.","caption":"Das ist ein Nachbau der Lok, die bei der Eröffnung fuhr. Die echte Lok gibt es noch. Sie ist aber zu empfindlich zum Fahren."}
```
- **Label:** keins.
- **Quellen:**
  - Bildinhalt (Nachbau von 1975, im Besitz des National Railway Museum, North Yorkshire Moors Railway): https://commons.wikimedia.org/wiki/File:Locomotion_No._1_New_Bridge.jpg
  - Original „too fragile to operate“, darum ein fahrbarer Nachbau; das Original ist in der National Collection; Eröffnung am 27.09.1825: National Railway Museum, Blog zu Locomotion (Science Museum Group), https://blog.railwaymuseum.org.uk
  - ⚠ Für den Blog bitte die genaue Beitrags-URL einsetzen. Ich habe den Beitrag gelesen, die URL aber nicht in diesen Entwurf übernommen.
- **Prüfhinweis:**
  - Die Unterschrift vermeidet „Schienen“ und „Orte“ (Hauptantwort „Orte über Schienen“). Auch der Alt-Text sagt „Gleis“ statt „Schienen“.
  - Das Jahr 1975 steht nicht im Text (Jahresregel). „Eröffnung“ greift die Einleitung der Karte auf: „…wurde eröffnet“.
  - Im Alt-Text steht „Menschen“ beziehungsweise „Person“, nicht „Männer“.

### 5. history-electric_light (Edison-Glühlampen 1879/1880)
```json
{"karte":"history-electric_light","foto_id":"edison-gluehlampen-1879-1880","alt_de":"Zwei alte Glühlampen aus Glas liegen in einer Vitrine. Die linke hat unten einen Sockel mit Rillen aus Metall. Die rechte hat einen schwarzen Sockel und einen langen Haken. Darüber liegt ein alter Stift mit einem kleinen Rad. Daneben stehen kleine Schilder auf Englisch.","caption":"Zwei frühe Glühlampen aus Edisons Werkstatt. Die linke kann man schon einschrauben, so wie Lampen heute."}
```
- **Label:** keins.
- **Quellen:**
  - Bildinhalt; Schild im Bild: „First Screw-in Base 1880“ und „New Year's Eve Demonstration lamp 1879“: https://commons.wikimedia.org/wiki/File:Thomas_Edison_Lightbulbs_1879-1880.jpg
  - Erste Lampe mit Schraubsockel, 1880, Sammlung SPARK Museum: SPARK Museum of Electrical Invention, Seite zur Edison-Lampe, https://www.sparkmuseum.org
  - ⚠ Auch hier bitte die genaue Seiten-URL einsetzen.
- **Prüfhinweis:**
  - Ich habe „von Edisons Team“ verworfen, weil das die richtige Antwort „Viele Menschen trugen dazu bei“ anstoßen würde. „Aus Edisons Werkstatt“ ist neutral und stützt auch nicht die falsche Antwort „Eine einzige Person erfand alles allein“.
  - ⚠ Ist „Werkstatt“ für das Labor in Menlo Park in Ordnung? Edison nannte es selbst „invention factory“.
  - Design: Der Schraubsockel der linken Lampe ist am Handy etwa 45 px breit, die Rillen sind also klein. Die Unterschrift zeigt nur auf „die linke“ Lampe, nicht auf die Rillen.
  - Die Zahlen auf den Schildern im Bild (1876, 1879, 1880) sind keine Antworten.

---

## Teil B

### 6. history-maya (Tikal, Tempel I und II)
```json
{"karte":"history-maya","foto_id":"tikal-tempel-i-und-ii","alt_de":"Zwei hohe Tempel aus hellem Stein stehen nah beieinander. Sie sind oben schmal und kantig. Um sie herum wachsen Bäume. Im Hintergrund liegt dunstiger Wald bis zum Horizont.","caption":"Zwei Tempel in der Maya-Stadt Tikal, rund 1300 Jahre alt. Ihre Spitzen ragen weit über den Wald hinaus."}
```
- **Label:** keins.
- **Quellen:**
  - Bildinhalt (Tempel I und II, vom Tempel IV aus): https://commons.wikimedia.org/wiki/File:Tikal,_Temple_I_and_II_(15772710379).jpg
  - Tempel I um 732, Tempel II im 8. Jahrhundert, etwa 38 m hoch: Wikipedia „Tikal Temple I“, https://en.wikipedia.org/wiki/Tikal_Temple_I, und „Tikal Temple II“, https://en.wikipedia.org/wiki/Tikal_Temple_II
  - ⚠ Für „rund 1300“ (2026 − 732 = 1294) bitte eine Quelle außerhalb der Wikipedia bestätigen, etwa UNESCO Tikal National Park.
- **Prüfhinweis:**
  - Kein Tempelname, weil der Bildbericht das ohne Beleg verbot.
  - Die Unterschrift sagt nichts über ein Ende oder Verschwinden der Maya. Sie verrät aber auch nicht „gibt es heute“.
  - Die Zahl 900 aus der falschen Antwort steht nicht im Text. Das Alter steht statt eines Jahres, weil die Karte schon das Jahr 250 hat.
  - Tikal liegt in Guatemala und passt zu „Mittelamerika“ im Feld „Wo?“.

### 7. history-greece (Hephaistos-Tempel über der Agora)
```json
{"karte":"history-greece","foto_id":"hephaisteion-agora-athen","alt_de":"Ein alter Tempel mit vielen Säulen steht oben auf einem grünen Hügel. Davor wachsen Bäume und Büsche. Vorne stehen kurze, runde Steinstümpfe im Gras. Der Himmel ist blau.","caption":"Dieser Tempel in Athen ist fast 2500 Jahre alt. Er steht auf einem Hügel über der Agora. So hieß der große Platz der Stadt."}
```
- **Label:** keins.
- **Quellen:**
  - Bildinhalt (Aufnahme von der Agora aus): https://commons.wikimedia.org/wiki/File:Temple_of_Hephaestus_from_ancient_agora_Athens.jpg
  - Bauzeit 449 bis 415 v. Chr., auf dem Hügel Agoraios Kolonos nordwestlich der Agora: Wikipedia „Temple of Hephaestus“, https://en.wikipedia.org/wiki/Temple_of_Hephaestus
  - Agora als Versammlungs- und Marktplatz: Wikipedia „Ancient Agora of Athens“, https://en.wikipedia.org/wiki/Ancient_Agora_of_Athens
  - ⚠ Die Seiten des griechischen Kulturministeriums (odysseus.culture.gr) und agathe.gr waren für mich nicht erreichbar. Bitte eine Quelle außerhalb der Wikipedia bestätigen.
- **Prüfhinweis:**
  - „Fast 2500“ ist ein Alter, weil die Zeit vor Christus liegt. Gerechnet: 2441 bis 2475 Jahre.
  - Den Satz „Dort trafen sich die Menschen“ habe ich bewusst weggelassen. Er hätte die falsche Antwort „Ja, alle Kinder und Erwachsenen“ gestützt.
  - Das Fachwort „Agora“ wird im selben Text erklärt.

### 8. history-rome (Pont du Gard)
```json
{"karte":"history-rome","foto_id":"pont-du-gard","alt_de":"Eine lange Brücke aus hellem Stein führt über einen Fluss. Sie hat drei Reihen Bögen übereinander. Die Bögen spiegeln sich im ruhigen Wasser. Vorne liegt ein Streifen aus Kies. Der Himmel ist grau und wolkig.","caption":"Der Pont du Gard ist ein Aquädukt der Römer. Er steht in Frankreich, weit weg von Rom. Er ist rund 2000 Jahre alt."}
```
- **Label:** keins.
- **Quellen:**
  - Bildinhalt: https://commons.wikimedia.org/wiki/File:Pont_du_Gard_(30).jpg
  - Römisches Aquädukt in Südfrankreich, drei Bogenreihen, 1. Jahrhundert: Wikipedia „Pont du Gard“, https://en.wikipedia.org/wiki/Pont_du_Gard
  - UNESCO-Welterbe 344, „Pont du Gard (Roman Aqueduct)“: https://whc.unesco.org/en/list/344/
  - ⚠ Die UNESCO-Seite gab mir 403. Nach meiner Kenntnis datiert sie „kurz vor der christlichen Zeitrechnung“, die Wikipedia dagegen ins 1. Jahrhundert n. Chr. Darum steht „rund 2000“, das zu beiden passt.
- **Prüfhinweis:**
  - Die Unterschrift sagt mit Absicht, dass es ein Aquädukt ist, aber nicht, wozu es diente. So führt das Bild genau zur Hauptfrage „Wozu diente ein Aquädukt?“, ohne die Antwort zu verraten.
  - ⚠ Frankreich ist ein zweiter Ort neben „Rom/Italien“ auf der Karte. Ich habe ihn bewusst genannt („weit weg von Rom“), weil das die Größe des Reiches zeigt. Das passt zur Einleitung „Ein großes Reich verband Orte…“. Die `kinder-redaktion` soll prüfen, ob das als Widerspruch zum Feld „Wo?“ wirkt. Die Lehre aus Tell Asmar betraf einen konkurrierenden Ort; hier ist der Ort erklärt.
  - Das Bild zeigt den Fluss Gardon unter der Brücke. Er ist nicht das Wasser des Aquädukts. Der Alt-Text sagt nur „Fluss“.
  - Der Tipp „Betrachte den Namen des Bauwerks…“ passt jetzt sogar besser, weil der Name in der Unterschrift steht.

### 9. history-khipu (Inka-Khipu, Cleveland Museum of Art)
```json
{"karte":"history-khipu","foto_id":"inka-khipu-cleveland","alt_de":"Viele dünne Schnüre liegen auf hellem Grund. Sie breiten sich nach unten aus wie ein Fächer. Sie sind dunkelbraun, hellbraun und weiß. Oben ragen ein paar Schnüre mit Schlingen heraus.","caption":"Ein Khipu aus der Inka-Zeit, heute in einem Museum. An einer gebogenen Hauptschnur hängen viele Schnüre. Sie haben Knoten und verschiedene Farben."}
```
- **Label:** keins, es ist ein Museumsfoto.
- **Quellen:**
  - Bildinhalt: Inka, etwa 1400 bis 1532, Baumwolle und Wolle, 85 × 108 cm, Inventarnummer 1940.469, CC0. Commons-Seite `File:Peru,_Inca_Period,_15th-16th_Century_-_Inka_Khipu_(Fiber_Recording_Device)_-_1940.469_-_Cleveland_Museum_of_Art.tif`; Museum: https://clevelandart.org/art/1940.469
  - Hauptschnur mit Hängeschnüren, Knoten und Farben: steht schon auf der Karte; Quelle Smithsonian NMAI, https://americanindian.si.edu/exhibitions/infinityofnations/andes/143866.html
- **Prüfhinweis:**
  - Bewusst keine Jahreszahl und kein Alter. Die Karte nennt für ein anderes Museumsstück schon 1425–1532, und diese Zahlen sollen nicht gegeneinander stehen.
  - Kein Satz sagt, was Knoten bedeuten. Das stützt weder „jeder Knoten ein Buchstabe“ noch „alles verstanden“.
  - „Vorräte“, „Mengen“ und „Zahlen“ habe ich vermieden.
  - Das Skript fand das Wort „Knoten“ auch in zwei Antworten: in der falschen Hauptantwort und in einer falschen Antwort von :limits („Dass Knoten und Anordnung untersucht werden können“). Der Bildtext nennt Knoten nur als sichtbares Merkmal; der Absatz der Karte sagt das ebenso.
  - Design: Die Knoten sind am Handy nur 2 bis 3 px groß. Die Unterschrift zeigt nicht darauf („siehst du“), sondern beschreibt das Stück. Die gebogene Hauptschnur und die vielen Schnüre sind groß genug.

### 10. history-mohenjo-daro (Ruinenstadt, Ersatzbild „Marchants Bazaar“)
```json
{"karte":"history-mohenjo-daro","foto_id":"marchants-bazaar-mohenjo-daro","alt_de":"Ein breiter, sandiger Gang führt zwischen zwei langen Mauern geradeaus. Die Mauern sind aus hellbraunen Ziegeln. Rechts liegen einige Ziegel in flachen Stapeln. Hinten wachsen grüne Büsche. Der Himmel ist hell und dunstig.","caption":"Ausgegrabene Mauern in Mohenjo-Daro. Menschen wohnten hier vor über 4000 Jahren. Die Mauern hier sind lang und gerade."}
```
- **Label:** keins.
- **Quellen:**
  - Bildinhalt: https://commons.wikimedia.org/wiki/File:Marchants_Bazaar_Moenjodaro.jpg
  - Stadt im 3. Jahrtausend v. Chr., ausgegrabene Bereiche: Karte selbst und UNESCO, https://whc.unesco.org/en/list/138/
  - Denkmalnummer SD-41 in der Bildbeschreibung: Wikipedia, Liste der Kulturdenkmäler in Sindh (SD-41 = „Buddhist Stupa, Mohenjo-daro“).
- **Prüfhinweis:**
  - Die Unterschrift vermeidet „Straße“ (Hauptantwort „Straßen und ein System von Abläufen“) und „Weg“ (richtige Antwort von :compare „…einen Weg für Wasser gab“).
  - Sie sagt nur, was man sieht: Die Mauern sind lang und gerade. Das „geplant“ lässt sie weg. Das passt zur Karte, die Beobachtung und Deutung trennt.
  - „Über 4000 Jahre“ ist ein Alter, weil die Zeit vor Christus liegt (3. Jahrtausend v. Chr. = mindestens 4025 Jahre).
  - Der Name „Marchants Bazaar“ und die Beschreibung „Händler, Import, Export“ sind nicht übernommen (Auflage aus dem Bildbericht).
  - ⚠ Laut `sourceNote` gibt es keine Aussagen zum Material. Die Unterschrift nennt kein Material. Der Alt-Text sagt nur, was man sieht („hellbraunen Ziegeln“), nicht ob sie gebrannt oder ungebrannt sind. Der `fakten-pruefer` soll sagen, ob „Ziegeln“ im Alt-Text bleiben darf; sonst „aus hellbraunen Steinen“.
  - ⚠ Die GPS-Daten der Datei (25,406 / 68,341) liegen etwa 200 km südlich von Mohenjo-Daro (27,33 / 68,14). Das ist wohl ein Fehler der Handy-Ortung. Kategorie „Mohenjo-daro“ und Denkmalnummer SD-41 (Stupa in Mohenjo-Daro) sprechen für den richtigen Ort. Die `bild-recherche` soll das an einem Vergleichsbild bestätigen.

---

## Umformuliert
Keine. Kein Antworttext und kein Tipp wurde geändert.

## Zahlen
Neue Fragen: 0 je Stufe auf allen zehn Karten.

Zeichen und Wörter je Satz (mit node gezählt):

| Karte | caption (Zeichen / Wörter je Satz) | alt_de (Zeichen / Wörter je Satz) |
|---|---|---|
| medieval_cities | 121 / 4, 10, 5 | 282 / 9, 7, 10, 8, 8 |
| voyages1492 | 126 / 7, 9, 7 | 199 / 10, 7, 4, 6, 5 |
| steam | 145 / 7, 10, 8 | 308 / 7, 7, 8, 6, 6, 7, 8 |
| railway | 124 / 11, 6, 7 | 292 / 12, 9, 6, 7, 8, 4 |
| electric_light | 104 / 6, 10 | 270 / 9, 10, 10, 9, 6 |
| maya | 103 / 11, 8 | 172 / 9, 6, 5, 8 |
| greece | 123 / 9, 8, 7 | 170 / 12, 5, 7, 4 |
| rome | 114 / 9, 8, 6 | 208 / 10, 6, 7, 6, 6 |
| khipu | 146 / 10, 7, 6 | 184 / 7, 9, 6, 8 |
| mohenjo-daro | 118 / 5, 7, 7 | 222 / 10, 6, 7, 4, 6 |

- Keine gleiche Dreiergruppe von Wörtern zwischen Alt-Text und Unterschrift, keine gleiche Vierergruppe zwischen Bildtext und Kartentext.
- Kein Bildtext (Unterschrift plus Urheber) enthält eine richtige Antwort, zwei Antworten, eine Behauptung oder eine Zahl aus einer Antwort.
- Ein gemeinsamer Wortstamm blieb nur bei harmlosen Wörtern: „nicht“, „viele“, „Menschen“, „Khipu“, „Knoten“ (siehe Prüfhinweise).
- Zwei Alt-Texte haben einen Satz mit 12 Wörtern (railway, greece). Alle Unterschriften bleiben unter 12 Wörtern je Satz.

## Offen
1. **history-steam, Jahr:** Der Commons-Titel sagt 1734, Band 2 erschien aber laut archive.org und Science Museum Group 1744. Mein Text sagt „rund 280 Jahre alt“. Die Ersatz-Entscheidung („Bildtexte sagen 1734“) müsste angepasst werden. Außerdem steht im vorläufigen Alt-Text der Ersatzdatei noch „von 1734“, und auch die Foto-ID `desaguliers-newcomen-maschine-1734` trägt dieses Jahr. Vorschlag für den Einbau: eine ID ohne Jahr. Der Urheber „(1683–1744)“ bringt zwei Jahreszahlen in die sichtbare Nachweiszeile. Das verrät keine Antwort, steht aber neben „1712“ der Karte; vielleicht den Urheber ohne Lebensdaten eintragen.
2. **history-rome:** Ist der zweite Ort „Frankreich“ gewollt? Wenn nicht, wäre der Ersatz: „Der Pont du Gard ist ein Aquädukt der Römer. Er ist rund 2000 Jahre alt.“
3. **history-electric_light:** Bleibt „Werkstatt“ oder wird es „Labor“?
4. **Belege außerhalb der Wikipedia** fehlen noch für Lübeck (Markt seit dem Mittelalter), Santa Maria („größtes Schiff“), Tikal (Alter) und den Hephaistos-Tempel (Lage, Alter). Auch das UNESCO-Datum für den Pont du Gard ist offen. UNESCO, culture.gr und agathe.gr waren für mich gesperrt oder nicht erreichbar.
5. **Mohenjo-Daro:** Die GPS-Abweichung der Bilddatei klären, und entscheiden, ob „Ziegeln“ im Alt-Text bleiben darf.
6. **Genaue URLs** für den NRM-Blog (Locomotion) und die SPARK-Seite (Edison) ergänzen.

## Ideen
1. **Neue Verbindung `history-rome` ↔ `building-pont-du-gard`.**
   - Anlass: Die Romkarte zeigt jetzt den Pont du Gard. Die Bauwerkskarte `building-pont-du-gard` gibt es schon. Eine Verbindung fehlt aber in `app/world-connections.json`, und keine der beiden Karten nennt die andere in `related`.
   - Nutzen: Ein Kind sieht das Bild auf der Romkarte und kommt mit einem Tipp zur Bauwerkskarte mit der Wasserfrage.
   - Entwurf für den Satz: „Der Pont du Gard ist ein Aquädukt der Römer. Hier siehst du, wie ihre Wasserleitungen über ein Tal führten.“ (Art etwa „compare“ oder „transport“; der `fakten-pruefer` soll prüfen.)
2. **Jahreszahlen in Commons-Titeln nicht ungeprüft übernehmen.**
   - Anlass: Bei Desaguliers trägt der Dateiname das Jahr von Band 1, die Tafel stammt aber aus Band 2.
   - Vorschlag: Die `bild-recherche` gleicht bei Buchtafeln Band und Erscheinungsjahr ab (archive.org, Bibliothekskatalog). Ihr Bericht nennt das Jahr erst danach, und die Foto-ID bekommt kein Jahr. Das verhindert falsche Jahreszahlen im Bildtext und in der ID.

## Für meine Anleitung
1. **Das Feld `label` ist auch der Anfang der Nachweiszeile** (`{label ?? 'Foto'}: Urheber · Lizenz`). Darum taugt es nicht für Hinweise wie „Nachbau“ oder „Modell“; sonst stünde dort „Nachbau: Andrew Diack“. Nachbauten nennt die `caption`. Der Satz gehört in den Abschnitt „Bildtexte“.
2. **Jahr einer Buchtafel am Band prüfen, nicht am Dateinamen:** Vor einer Jahres- oder Altersangabe zu einem Druck aus einem mehrbändigen Buch das Erscheinungsjahr des Bandes nachsehen (archive.org oder Museum). Commons-Titel können das Jahr von Band 1 tragen (Desaguliers, Z4).

## Quellenliste des Helfers

Sources:
- [Lisa Renn, Lübecker Markt (Universität Heidelberg, Propylaeum)](https://books.ub.uni-heidelberg.de/propylaeum/catalog/view/1281/2203/106918)
- [Wikipedia: Markt (Lübeck)](https://de.wikipedia.org/wiki/Markt_(L%C3%BCbeck))
- [Wikipedia: Lübecker Rathaus](https://de.wikipedia.org/wiki/L%C3%BCbecker_Rathaus)
- [Wikipedia: List of cultural heritage sites in Sindh](https://en.wikipedia.org/wiki/List_of_cultural_heritage_sites_in_Sindh)
- [Wikipedia: Santa María (ship)](https://en.wikipedia.org/wiki/Santa_Mar%C3%ADa_(ship))
- [Wikipedia: Temple of Hephaestus](https://en.wikipedia.org/wiki/Temple_of_Hephaestus)
- [Wikipedia: Pont du Gard](https://en.wikipedia.org/wiki/Pont_du_Gard)
- [Cleveland Museum of Art 1940.469](https://clevelandart.org/art/1940.469)
- [UNESCO: Moenjodaro](https://whc.unesco.org/en/list/138/)
- [Smithsonian NMAI: Inka khipu](https://americanindian.si.edu/exhibitions/infinityofnations/andes/143866.html)

## Was daraus wurde

- Idee 1 (Verbindung Rom und Pont du Gard): kommt mit dem Einbau Z3/Z4, der Satz sagt „Teil eines Aquädukts“ ([Prüfung Z4](2026-12-15-bildtexte-zeitreise-z4-pruefung.md), Entscheidung).
- Idee 2 (Jahreszahlen in Commons-Titeln): übernommen in `.claude/agents/bild-recherche.md`: „Jahreszahlen in Commons-Titeln nicht ungeprüft übernehmen“
- Anleitung 1 und 2: übernommen in `.claude/agents/karten-autor.md`: „Anfang der Nachweiszeile“, „Titelblatt des Bandes“
