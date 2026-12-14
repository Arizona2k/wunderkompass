# Bildtexte Zeitreise Z1: Entwurf des `karten-autor` (14.12.2026)

Grundlage: [Bildbericht Z1](2026-12-14-zeitreise-z1-bilder.md). Der Entwurf steht wörtlich darunter; geprüft wird genau diese Datei (`/textrunde`, Schritt 3). Die Berichte der Prüfer stehen in [der Prüfung](2026-12-14-bildtexte-zeitreise-z1-pruefung.md).

---

Das ist ein Entwurf. Ich habe keine Dateien geändert. Den Wortlaut habe ich nicht selbst geprüft; `fakten-pruefer`, `kinder-redaktion` und `stufen-pruefer` müssen ihn noch prüfen.

**Gelesen:**
- `docs/fehler-nicht-wiederholen.md` (ganz, Zeilen 1 bis 127)
- `.claude/skills/textrunde/SKILL.md`
- `docs/entwurf/2026-12-14-zeitreise-z1-bilder.md`
- `docs/entwurf/2026-12-14-bildtexte-restbilder-entwurf.md` und `docs/entwurf/2026-12-14-bildtexte-restbilder-pruefung.md`
- die acht Karten ganz in `app/world-catalog.json`
- alle acht Bilder in `/tmp/claude-0/s/544560271512/scratchpad/zeitreise-z1/img/` und die Tafel unter `vorschau/tafel.jpg`

**Anzeige:** Laut `app/world-media.tsx` stehen im Aufklapper „Foto & Quelle“ Bildunterschrift, Alt-Text, Nachweis und Bearbeitung untereinander. Darum habe ich geprüft, dass Alt-Text und Bildunterschrift keine 3 Wörter in Folge gemeinsam haben. Außerdem wiederholt kein Bildtext 4 Wörter in Folge aus der eigenen Karte.

**Endfassung** (zum Übernehmen): `/tmp/claude-0/s/544560271512/scratchpad/z1text/texte3.json`

---

## history-apollo11

```json
{
  "karte": "history-apollo11",
  "foto_id": "aldrin-apollo-11",
  "alt_de": "Ein Astronaut in weißem Raumanzug steht auf grauem Mondboden. Vor dem Gesicht trägt er eine goldene, spiegelnde Scheibe. Im Staub sieht man Fußspuren und seinen langen Schatten.",
  "caption": "Buzz Aldrin 1969 auf dem Mond, fotografiert von Neil Armstrong. Armstrong spiegelt sich klein in Aldrins Helm.",
  "transformations_de": "Die NASA hat das Foto oben um ein schwarzes Band ergänzt; es gehört nicht zur ursprünglichen Aufnahme (Angabe auf Commons). Von uns proportional auf 320, 640 und 960 Pixel Breite verkleinert und als WebP gespeichert; Bildinhalt nicht beschnitten, keine KI-Bildänderung."
}
```

- **Warum so:**
  - Im Alt-Text steht „Scheibe“, nicht „Visier“ (Fachwort). So gibt es kein doppeltes „Helm“ zwischen Alt-Text und Bildunterschrift.
  - Die Bildunterschrift nennt nur das Jahr 1969. Der Ausstieg war nach Weltzeit am 21. Juli, die Karte nennt den 20. Juli (Landung). Ein Tagesdatum hätte also zwei Daten auf eine Karte gebracht.
  - `transformations_de` hängt den Text an das übliche Muster aus `bearbeitung()` in `scripts/foto-einbau.mjs`. Vorbild ist der NOAA-Eintrag („Auf Commons aus dem Original … zugeschnitten. Von uns …“).
- **Antworten geprüft:**
  - `question` („Wer gehörte zum Apollo-11-Team im Raumschiff?“, richtig: Armstrong, Aldrin und Collins): Die Bildunterschrift nennt Aldrin und Armstrong. Beide Namen stehen schon auf der Karte, in `surprise` und im 2. Häppchen. Collins fehlt, also verrät der Bildtext die Antwort nicht. Siehe „Offen“.
  - `rate-1` (wer im Raumschiff blieb, Collins): wird nicht verraten.
  - `rate-2` (Landung im Meer mit Fallschirmen), `rate-3` und `rate-4` (Dauer): nicht berührt.
- **Fachwörter:** „Astronaut“. Kinder kennen das Wort, es steht schon auf der Karte.

## history-writing

```json
{
  "karte": "history-writing",
  "foto_id": "proto-cuneiform-tablet-oim",
  "alt_de": "Eine rechteckige Tontafel in Braun liegt auf grünem Stoff. Tiefe Linien teilen sie in Felder. Darin stehen Striche, Kästchen und andere Zeichen.",
  "caption": "Eine über 5000 Jahre alte Tontafel aus Tell Asmar im Irak. Sie ist nur etwa 6 Zentimeter lang, kleiner als deine Hand."
}
```

- **Warum so:**
  - Ich sage nicht, was auf der Tafel steht. In der Umschrift bei CDLI steht zwar SZE (Getreide), aber das ist die Antwort auf die Hauptfrage.
  - Ich schreibe nicht „Keilschrift“. Die Tafel ist Proto-Keilschrift, ihre Zeichen sind noch keine Keile.
  - Die Größe kommt aus dem Katalog: 61 × 42 × 18 mm. So bekommt das Kind ein Gefühl dafür, wie klein die Tafel ist.
- **Antworten geprüft:** `question` (richtig: Getreidemengen festhalten) wird nicht verraten. Die Karte hat keine Zusatzfragen.
- **Fachwörter:**
  - „Tell Asmar“ ist ein Ortsname. Kinder könnten „Tell“ falsch lesen.
  - Wer das vermeiden will, schreibt „Eine über 5000 Jahre alte Tontafel aus dem Irak.“ Dann sind es 8 Wörter, und der Ort steht weiter im Nachweis.

## history-printing

```json
{
  "karte": "history-printing",
  "foto_id": "gutenberg-bible-bnf",
  "alt_de": "Eine dicke, aufgeschlagene Bibel liegt schräg auf einem Buchständer. Jede Seite hat zwei Spalten mit dichter schwarzer Schrift. Auf der rechten Seite sind zwei große Anfangsbuchstaben rot und blau verziert.",
  "caption": "Eine Bibel aus Gutenbergs Werkstatt, gedruckt um 1455. Die großen bunten Buchstaben malte man danach mit der Hand."
}
```

- **Warum so:**
  - Ich nenne keinen Ort, an dem das Foto entstand. Das ist nicht belegt; auf Commons steht nur die Kategorie der Ausstellung „Imprimer !“.
  - „um 1455“ passt zur Karte, dort steht „um 1450“. Die BnF schreibt „vers 1454-1455“.
  - „Gutenbergs Werkstatt“ statt „gedruckt von Gutenberg“, denn auf Commons stehen Gutenberg und Fust.
- **Antworten geprüft:** `question` (richtig: In China und Korea) wird nicht verraten. Die Karte hat keine Zusatzfragen.
- **Fachwörter:** „Anfangsbuchstaben“ ist ein langes Wort, erklärt sich aber selbst.

## history-pyramids

```json
{
  "karte": "history-pyramids",
  "foto_id": "great-pyramid-southeast",
  "alt_de": "Eine riesige Pyramide aus hellbraunen Steinblöcken, von einer Ecke aus nach oben gesehen. Die Blöcke sind rau und verschieden groß. Die Spitze ragt in den blauen Himmel.",
  "caption": "Die Cheops-Pyramide, wie sie heute aussieht. Als sie neu war, bedeckten glatte, weiße Steine diese Blöcke."
}
```

- **Warum so:** Das Aufnahmejahr 2015 lasse ich bewusst weg. Ein zweites Jahr neben dem Jahr der Karte verwirrt Kinder (Lehre aus der Runde Restbilder).
- **Antworten geprüft:** `question` (richtig: als königliche Grabstätten) wird nicht verraten. Ob es Zusatzfragen gibt, habe ich gelesen; keine wird berührt.
- **Fachwörter:**
  - „Cheops-Pyramide“ ist ein Name. Prüfen, ob die Karte selbst „Große Pyramide“ sagt; dann den Namen angleichen.
  - Ich schreibe nicht „Verkleidung“ oder „Kalkstein“.

## history-stone_tools

```json
{
  "karte": "history-stone_tools",
  "foto_id": "olduvai-chopper-bm",
  "alt_de": "Ein grauer, rundlicher Stein auf einem Metallhalter im Museum. Ein Teil ist hell und rau. Der Rest ist dunkel und glatt.",
  "caption": "Ein Steinwerkzeug aus Tansania, fast 2 Millionen Jahre alt. Die Funde aus Kenia sind über eine Million Jahre älter."
}
```

- **Warum so:**
  - Die Bildunterschrift zeigt, dass dieser Fund jünger ist als die Funde aus Kenia (Lomekwi, 3,3 Millionen Jahre). Der Abstand beträgt 1,3 bis 1,5 Millionen Jahre.
  - Ich schreibe nicht „abgeschlagen“ und nicht „Spuren“.
- **Antworten geprüft:**
  - `question` (richtig: Probleme lösen): nicht verraten.
  - `rate-1` (Dinosaurier): nicht berührt.
  - `rate-2` (Entdecker, „Man schlug Steine gegeneinander“): Das Wort „abgeschlagen“ fehlt mit Absicht.
  - `rate-3` (Spuren am Stein): nicht verraten.
  - `rate-4` (Holz verrottet): nicht berührt.
  - Ordnen-Aufgabe: Die Bildunterschrift nennt das Alter des Fundes aus Tansania. Die Reihenfolge der Karte steckt darin nicht.

## history-timbuktu

```json
{
  "karte": "history-timbuktu",
  "foto_id": "kitab-fi-al-falak",
  "alt_de": "Zwei alte, gelbbraune Seiten mit arabischer Schrift in Schwarz und Rot. Auf beiden sind große Kreise gezeichnet, die in viele Felder geteilt sind. Die Ränder sind ausgefranst.",
  "caption": "Ein Buch über den Sternenhimmel, 1731 mit der Hand abgeschrieben. Es stammt aus Mali und gehört einer Bibliothek aus Timbuktu."
}
```

- **Warum so:**
  - Ich schreibe nicht „in Timbuktu geschrieben“: Laut Commons stammt das Buch aus Gao.
  - „gehört einer Bibliothek aus Timbuktu“ statt „liegt in“: vHMML führt die Handschriften als ausgelagert, nach Bamako gebracht.
  - Das Foto wurde 2017 in Paris aufgenommen (Ausstellung im IMA). Das steht nicht im Text.
- **Antworten geprüft:** `question` (richtig: Zentrum des Lernens und Handels) wird nicht verraten. Keine Zusatzfrage wird berührt.
- **Fachwörter:**
  - „Bibliothek“; die Alternative wäre „Bücherei“.
  - „Sternenhimmel“ statt „Astronomie“.
  - „Handschrift“ vermeide ich: Kinder kennen das Wort mit anderer Bedeutung, und es steht schon in `more`.
- **Satzlänge:** Der Alt-Text hat einen Satz mit Nebensatz („die in viele Felder geteilt sind“, 12 Wörter). Wer den Satz kürzer will, schreibt: „Auf beiden sind große Kreise mit vielen Feldern gezeichnet.“

## history-paper (label „Darstellung“ bleibt)

```json
{
  "karte": "history-paper",
  "foto_id": "papermaking-woodcut-ming",
  "alt_de": "Eine alte chinesische Zeichnung in Schwarz-Weiß mit vier Schriftzeichen am Rand. Ein Mann hält einen eckigen Rahmen mit Gitter in ein gemauertes Becken voller Wasser. Links stehen zwei Holzeimer.",
  "caption": "So holte man in China Papier mit einem Sieb aus Brei. Das Bild entstand über 1500 Jahre nach Cai Lun."
}
```

- **Warum so:**
  - Ich nenne bewusst kein Jahr. Die vier Zeichen 蕩料入簾 sind der Arbeitsschritt „Brei ins Sieb schwenken“ aus dem Buch *Tiangong Kaiwu* von Song Yingxing (1637); den Buchtext habe ich bei Project Gutenberg nachgelesen.
  - Darum ist „1600“ auf Commons zweifelhaft, denn das liegt vor dem Buch. Auch „Ming“ ist zweifelhaft: Das Bild kann aus einer späteren, neu gezeichneten Ausgabe stammen (1726 oder 1927).
  - „Über 1500 Jahre nach Cai Lun“ stimmt für jede Ausgabe ab 1637, denn Cai Lun lebte um 105 n. Chr.
- **Antworten geprüft:** `question` (richtig: „verbesserte ein bekanntes Verfahren“) wird nicht verraten. Die Bildunterschrift zeigt nur den Ablauf und sagt nicht, wer ihn erfand. Keine Zusatzfrage wird berührt.
- **Fachwörter:**
  - „Sieb“ und „Brei“ sind Alltagswörter in übertragener Bedeutung. Das Bild zeigt den Rahmen mit Gitter, die Kartenquelle spricht von „sieve“ und „pulp“.
  - „Schriftzeichen“ ist klar.
- **Satzlänge:** Satz 2 im Alt-Text hat 14 Wörter, das ist über der Regel. Kürzer ginge es so: „Ein Mann hält einen Rahmen mit Gitter in ein Becken voller Wasser.“ (12 Wörter)

## history-flight

```json
{
  "karte": "history-flight",
  "foto_id": "first-flight-1903",
  "alt_de": "Altes Schwarz-Weiß-Foto: Ein helles Flugzeug mit zwei Flügeln übereinander schwebt knapp über dem Sand. Auf dem unteren Flügel liegt in der Mitte ein Mensch. Rechts im Bild steht ein Mann und schaut zum Flugzeug.",
  "caption": "Der erste von vier Flügen der Wright-Brüder im Dezember 1903. Das Foto machte John T. Daniels von einer Rettungsstation in der Nähe."
}
```

- **Ort:** Ich nenne bewusst keinen Ort. Unter „Wo?“ stehen auf der Karte schon beide Namen.
  - Wer einen Ort will, nimmt „bei Kill Devil Hills“. Nach NPS und NCpedia startete der Flug am Fuß des Kill Devil Hill, vier Meilen südlich des Dorfes Kitty Hawk.
  - „Kitty Hawk“ steht zwar im Titel bei der LOC, ist aber nur der nächste Ort.
- **Personen:**
  - Den Mann rechts benenne ich nicht, wie im Auftrag verlangt.
  - Ich schreibe nicht „Orville“, sondern „ein Mensch“, damit kein Name allein steht.
- **Antworten geprüft:** `question` (richtig: „Sie waren mit Motor und steuerbar“) wird nicht verraten. Der Bildtext sagt weder „Motor“ noch „gesteuert“. `surprise` (Ballons und Segelflieger flogen schon vorher) wird nicht berührt.
- **Fachwörter:**
  - „Rettungsstation“ lässt Kinder an einen Krankenwagen denken.
  - Wer das vermeiden will, schreibt: „Das Foto machte John T. Daniels, ein Helfer aus der Nähe.“ Das ist ebenfalls belegt: Er war Retter der Station Kill Devil Hills Lifesaving Station.
- **Satzlänge:** Satz 1 im Alt-Text hat 14 Wörter (mit „Altes Schwarz-Weiß-Foto:“).

---

## „Was ist neu?“

```ts
{id: 'zeitreise-bilder', datum: '2026-12-14', symbol: 'lupe', titel: 'Bilder für die Zeitreise', text: 'Acht Karten der Zeitreise haben jetzt Bilder, vom Steinwerkzeug bis zur Mondlandung. Auf dem Foto vom Mond spiegelt sich sogar der Fotograf.'}
```

- **Länge:**
  - Titel 24 Zeichen (Grenze 40).
  - Text 140 Zeichen (Grenze 160), 2 Sätze mit 12 und 10 Wörtern.
- **Wortwahl:** „Bilder“ statt „Fotos“, weil eines eine Darstellung ist. Das Wort „Zeitreise“ steht so in `app/world-index.ts`.
- **ID:** `zeitreise-bilder` ist frei; ich habe in `app/kern/neuigkeiten.ts` nachgesehen.
- **Rutscht nach „Früher“:** Oben stehen höchstens 6 Einträge (`OBEN_HOECHSTENS = 6`). Mit dem neuen Eintrag rutscht `zurueck-im-spiel` (02.12.2026) nach unten.

## Quellen

| Aussage | Quelle |
|---|---|
| Aldrin 1969, Armstrong ist der Fotograf | NASA Image Library as11-40-5903 (https://images.nasa.gov/details/as11-40-5903); Commons File:Aldrin_Apollo_11.jpg |
| Armstrong spiegelt sich im Visier | Apollo Lunar Surface Journal, Apollo 11 Image Library (https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/images11.html): „Neil is … visible in reflection on Buzz's visor“ |
| Schwarzes Band von der NASA ergänzt | Commons File:Aldrin_Apollo_11.jpg: „upper black band is an addition to the original photo“. ⚠ Das steht nur auf Commons. |
| Tontafel: über 5000 Jahre, Tell Asmar, etwa 6 cm | CDLI P005481 (https://cdli.mpiwg-berlin.mpg.de/artifacts/5481): Uruk III, ca. 3200–3000 v. Chr., Ešnunna (Tell Asmar), 61,0 × 42,0 × 18,0 mm |
| Gutenberg-Bibel um 1455; Zierbuchstaben später von Hand gemalt | BnF, „La Bible de Gutenberg sous l'œil de Nathalie Coilly“ (https://www.bnf.fr/fr/la-bible-de-gutenberg-sous-loeil-de-nathalie-coilly); Commons-Beschreibung (Gutenberg und Fust, Mainz um 1455, BnF Res A71) |
| Pyramide heute ohne glatte weiße Außenhülle | Smarthistory / Lumen Learning, „Pyramid of Khufu“ (https://courses.lumenlearning.com/suny-arthistory1/chapter/pyramid-of-khufu/). ⚠ Das ist eine Zweitquelle; zur Absicherung die Seite Digital Giza der Karte dazunehmen. |
| Steinwerkzeug aus Tansania, fast 2 Millionen Jahre | Commons (BM 1934,1214.1, „1.8–2 million years“); Google Arts & Culture, British Museum. ⚠ Die Seite des British Museum selbst war gesperrt (403); andere Angaben nennen etwa 1,8 Millionen Jahre. „fast 2“ deckt beides. |
| Kenia über eine Million Jahre älter | Kartenquelle Lomekwi, 3,3 Millionen Jahre |
| Sternenbuch 1731, aus Mali, Bibliothek aus Timbuktu | Commons (Mamma Haidara Commemorative Library Nr. 2256, Gao, Abschrift 1731); vHMML (ausgelagert); LOC (https://www.loc.gov/item/2021667561/) für Bücher über die Sterne in Timbuktu. ⚠ Das Jahr 1731 steht nur auf Commons. |
| Papier mit Sieb aus Brei, China | Kartenquelle Georgia Tech, Early Papermaking (https://paper.gatech.edu/early-papermaking) |
| Bild über 1500 Jahre nach Cai Lun | *Tiangong Kaiwu* (1637), Text bei Project Gutenberg Nr. 25273. ⚠ Dass das Bild aus diesem Buch stammt, habe ich am Titel erkannt; die Bildunterschrift dort habe ich nicht gefunden. |
| Erster von vier Flügen, Dezember 1903, Foto von John T. Daniels | LOC (https://www.loc.gov/item/00652085/); NPS, The First Flight (https://www.nps.gov/wrbr/learn/historyculture/thefirstflight.htm). ⚠ „von einer Rettungsstation“: Laut NPS kam Daniels „from the lifesaving station“. |

## Umformuliert

keine (nur neue Texte, keine Antworten geändert)

## Zahlen

Die Bildtexte haben keine Fragen, darum gibt es keinen Anteil „einzige längste / einzige kürzeste“. Ich habe mit `node -e` nachgezählt:

| Bild | alt_de Zeichen; Wörter je Satz | caption Zeichen; Wörter je Satz |
|---|---|---|
| Apollo | 177; 9/9/9 | 110; 10/7 |
| Schrift | 144; 9/6/7 | 118; 11/11 |
| Buchdruck | 206; 9/9/12 | 114; 8/10 |
| Pyramide | 169; 13/7/7 | 106; 6/10 |
| Olduvai | 120; 9/6/6 | 115; 9/10 |
| Timbuktu | 175; 11/12/4 | 126; 10/10 |
| Papier | 195; 11/14/4 | 101; 11/9 |
| Flug | 212; 14/10/10 | 132; 10/12 |

## Offen

1. **Flug:** Die LOC und der NPS nennen den Mann rechts ausdrücklich Wilbur. Er bleibt hier wie verlangt ohne Namen. Ob er genannt wird, entscheidet Claude.
2. **Flug, Ort:** Ich nenne keinen Ort. Falls doch einer gewünscht ist: „Kill Devil Hills“ mit den Quellen NPS und NCpedia (https://www.ncpedia.org/airplane-first-flight).
3. **Papier:** Bei Commons stimmen drei Angaben wohl nicht: die Urheberangabe „Unknown author from the time of Ming dynasty“, das Datum „1600“ und der Titel „as described by Cai Lun“. Darum bitte die Urheberangabe im Nachweis prüfen; vorschlagen würde ich „Unbekannt, Illustration zum Tiangong Kaiwu (Erstausgabe 1637)“. Das betrifft `bild-recherche` oder Claude.
4. **Schrift:** Das Museum heißt nicht mehr Oriental Institute, sondern ISAC (Institute for the Study of Ancient Cultures). Bitte prüfen, ob der Nachweis noch den alten Namen trägt.
5. **Apollo:** Die Bildunterschrift nennt zwei der drei Namen aus der Hauptantwort. Beide stehen schon auf der Karte, Collins fehlt. Der `stufen-pruefer` soll bewerten, ob das die Hauptfrage leichter macht.
6. **Pyramide:** „wie sie heute aussieht“ meint ein Foto von 2015. Das halte ich für unkritisch.
7. **Mehrere Bilder:** Für „Tell Asmar“, „Rettungsstation“ und die Sätze mit 14 Wörtern (Papier, Flug) stehen oben kürzere Fassungen. Die `kinder-redaktion` soll entscheiden.

## Ideen

1. **Pyramide, neue Behauptung `history-pyramids:stimmt-<nächste freie Nummer>`:** „Früher war die Cheops-Pyramide außen glatt und weiß.“ (stimmt). Nutzen: Das Kind vergleicht das Foto mit der Aussage und prüft, ob sie stimmt, statt nur zu lesen. Beleg: Smarthistory und Digital Giza, wie oben.
2. **Bilder ohne Gefühl für die Größe** (Tontafel, Steinwerkzeug, Bibel): Die Maße aus dem Katalog in die Bildunterschrift nehmen und mit der Hand eines Kindes vergleichen. Nutzen: Ohne Vergleich wirkt eine 6 cm kleine Tafel auf dem Bild so groß wie ein Tisch. Beleg: CDLI-Maße für die Tafel; für das Steinwerkzeug sind die Maße beim British Museum noch offen.

## Für meine Anleitung

1. **Gesperrte Seiten** bei WebFetch und curl am 14.12.2026:
   - British Museum, Smarthistory, National Museums Scotland, Britannica: 403
   - Met: 429
   - cabinet.ox.ac.uk: 502

   Was ging: CDLI (cdli.mpiwg-berlin.mpg.de), BnF, LOC, NPS, Google Arts & Culture, Lumen Learning. Vorschlag: diese Liste in die Anleitung, damit niemand Zeit mit gesperrten Seiten verliert.
2. **Zuordnung von Commons nachprüfen:** Bei historischen Abbildungen die Schriftzeichen oder den Titel im Bild gegen die Quelle lesen, statt der Beschreibung auf Commons zu glauben. Beim Papierbild waren Datum und Zuschreibung falsch. Ein Satz in der Anleitung unter „Bildtexte“ würde reichen.

---

## Was daraus wurde (Claude, 14.12.2026)

- Idee 1 (Behauptung zur Pyramide): nicht übernommen; die verlinkte Karte `building-giza-pyramids` hat dieselbe Behauptung schon als `stimmt-1` (Entscheidung in der [Prüfung](2026-12-14-bildtexte-zeitreise-z1-pruefung.md)).
- Idee 2 (Größenvergleich): bei der Tafel umgesetzt („kleiner als deine Hand“); beim Steinwerkzeug fehlen belegte Maße, die Bibel braucht keinen Vergleich. Nicht weiter.
- „Für meine Anleitung“ 1 und 2: im Zeitreise-PR in die Anleitung des `karten-autor`, zusammen mit den Punkten des `fakten-pruefer`.
