# Bildtexte Zeitreise Z1: Prüfberichte (14.12.2026)

Geprüft wird der [Entwurf des `karten-autor`](2026-12-14-bildtexte-zeitreise-z1-entwurf.md) (acht Zeitreise-Bilder; `alt_de`, `caption`, `transformations_de` bei Apollo 11 und der Eintrag für „Was ist neu?“). Die Berichte stehen wörtlich darunter, sobald sie kommen; am Ende folgt die Entscheidung.

## Fakten

Helfer: `fakten-pruefer` (opus / high), 14.12.2026. Bericht wörtlich (Überschriften eine Ebene tiefer).

**Ergebnis vorweg:** Zwei Sätze würden ohne Änderung etwas Falsches lehren:
- **Flug:** „Das Foto machte John T. Daniels von einer Rettungsstation in der Nähe“ klingt, als sei das Foto von der Station aus gemacht worden.
- **Steinwerkzeug:** „Die Funde aus Kenia sind über eine Million Jahre älter“ stimmt nicht für alle Funde aus Kenia. Die eigene Kartenquelle (NHM) nennt Nyayanga in Kenia mit etwa 3 Millionen Jahren.

Vier Stellen sind mit Einschränkung richtig: die Tafel („über 5000“), Timbuktu (1731 und Gao stehen nur auf Commons), der Nachweis zum Papierbild und „im Dezember 1903“. Alle acht Alt-Texte beschreiben, was wirklich im Bild zu sehen ist.

Gelesen habe ich `docs/fehler-nicht-wiederholen.md` (Zeilen 1 bis 127, bis zur letzten Zeile), den Entwurf, den Bildbericht, die acht Karten ganz und alle acht Bilder (die Bibel und die CDLI-Tafel auch vergrößert). Die Berichte der anderen Prüfer habe ich nicht gelesen. Arbeitsdateien liegen in `/tmp/claude-0/s/544560271512/scratchpad/fp-z1/`.

---

### 1. history-apollo11 (`aldrin-apollo-11`)

- **alt_de** „goldene, spiegelnde Scheibe … Fußspuren und seinen langen Schatten“
  - **Urteil:** stimmt.
  - Im Bild sind das goldene Visier, die Stiefelabdrücke unten links und der lange Schatten zu sehen. ALSJ spricht von der „golden tint of the visor“.
  - **Fachwort:** „Scheibe“ kennen Kinder auch als Brotscheibe. Das soll die `kinder-redaktion` entscheiden.
- **caption** „Buzz Aldrin 1969 auf dem Mond, fotografiert von Neil Armstrong. Armstrong spiegelt sich klein in Aldrins Helm.“
  - **Urteil:** stimmt.
  - **Beleg:** ALSJ, Bildliste Apollo 11 (https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/images11.html), Eintrag AS11-40-5903: „Neil is, of course, visible in reflection on Buzz's visor.“
  - Nur das Jahr zu nennen ist richtig. Die Aufnahme entstand um 110:42:14 Missionszeit, also am 21. Juli 1969 gegen 04:14 UT; dieselbe Seite rechnet für diesen Zeitpunkt mit „0414 UT on 21 July 1969“. Das Datum „20. Juli 1969“ auf Commons und im Bildbericht ist darum ungenau und darf nicht in den Text.
- **transformations_de** „Die NASA hat das Foto oben um ein schwarzes Band ergänzt … (Angabe auf Commons)“
  - **Urteil:** stimmt, ist aber unvollständig. Es gibt außerdem einen besseren Beleg als Commons.
  - **Beleg:** ALSJ, „A Brief History of AS11-40-5903“ (https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11-5903history.html): „it was cropped at the bottom and sides, and a black area was added at the top to give the released version visual balance.“
  - **Vorschlag:** „Für die Veröffentlichung hat die NASA das Foto unten und an den Seiten beschnitten und oben um ein schwarzes Band ergänzt (Apollo Lunar Surface Journal). Von uns proportional …“

### 2. history-writing (`proto-cuneiform-tablet-oim`)

- **Bild-Zuordnung:** Ich habe das Commons-Bild mit dem CDLI-Foto P005481 verglichen (https://cdli.mpiwg-berlin.mpg.de/dl/photo/P005481.jpg). Es ist dieselbe Tafel, die Vorderseite, im Museum um 90° gedreht ausgestellt.
- **alt_de** „rechteckige Tontafel … grünem Stoff … Tiefe Linien teilen sie in Felder … Striche, Kästchen“
  - **Urteil:** stimmt.
- **„etwa 6 Zentimeter lang“, „aus Tell Asmar im Irak“**
  - **Urteil:** stimmt.
  - **Beleg:** CDLI P005481 (https://cdli.mpiwg-berlin.mpg.de/artifacts/5481/json): `"height":"61.0","width":"42.0","thickness":"18.0"`, `"provenience":"Ešnunna (mod. Tell Asmar)"`, `"museum_no":"OIM A12259"`.
  - „Kleiner als deine Hand“ trifft zu (6,1 × 4,2 cm).
- **„über 5000 Jahre alt“**
  - **Urteil:** stimmt mit Einschränkung.
  - CDLI: `"Uruk III (ca. 3200-3000 BC)"`. Die einzige Kartenquelle, die Met, datiert gleichartige Proto-Keilschrifttafeln aber jünger. Met-API, Objekt 327384 (https://collectionapi.metmuseum.org/public/collection/v1/objects/327384): `"objectDate": "ca. 3100–2900 BCE", "period": "Jemdet Nasr"`. Nach dieser Zählung kann die Tafel knapp unter 5000 Jahre alt sein.
  - **Vorschlag:** „Eine etwa 5000 Jahre alte Tontafel …“.
- **Fachwort:** „Tell Asmar“ (Kinder denken an Wilhelm Tell). Fachlich stimmen beide Fassungen. Die Fassung „aus dem Irak“ passt besser zur Karte, denn die Karte nennt bei „Wo?“ Uruk, die Tafel stammt aus Tell Asmar.
- **Offener Punkt ISAC:**
  - Das Institut heißt seit April 2023 „Institute for the Study of Ancient Cultures, West Asia & North Africa (ISAC)“. Der CDLI-Datensatz führt die Tafel schon unter „Institute for the Study of Ancient Cultures West Asia & North Africa Museum, Chicago“. Die Umbenennung meldet UChicago News (https://news.uchicago.edu/story/oriental-institute-changes-name-institute-study-ancient-cultures-west-asia-north-africa); diese Seite habe ich nur über die Suche gesehen, nicht selbst geöffnet.
  - Der geplante Nachweis (`author`, `license`, `source_page_url`) nennt kein Museum, also ist nichts zu ändern. Wird das Museum irgendwo genannt, dann so: „ISAC-Museum in Chicago (früher Oriental Institute)“.
  - Die Commons-Beschreibung von 2014 mit dem alten Namen bleibt als Stand von damals richtig.
- **Fehlt (Nachweis):** Das Bild ist auf Commons aus einem größeren Foto von Daderot zugeschnitten (Commons: „Derivative work: Zunkir“, Quelle `DSC07070`). Das gehört nach dem NOAA-Muster in `transformations_de`: „Auf Commons aus einem größeren Foto zugeschnitten. Von uns …“.

### 3. history-printing (`gutenberg-bible-bnf`)

- **alt_de** „… Auf der rechten Seite sind zwei große Anfangsbuchstaben rot und blau verziert.“
  - **Urteil:** stimmt.
  - Vergrößert sieht man rechts zwei große rot-blaue Initialen (eine je Spalte). Links steht nur ein kleines rotes „R“. Auch „zwei Spalten“, „schräg“ und „Buchständer“ stimmen.
- **„gedruckt um 1455“, „aus Gutenbergs Werkstatt“**
  - **Urteil:** stimmt.
  - **Beleg:** BnF (https://www.bnf.fr/fr/la-bible-de-gutenberg-sous-loeil-de-nathalie-coilly): „Vers 1454-1455, à Mayence, il imprime la Bible“. Dieselbe Seite nennt „Gutenberg et ses associés … Fust et … Schoeffer“.
- **„Die großen bunten Buchstaben malte man danach mit der Hand.“**
  - **Urteil:** stimmt.
  - **Beleg:** dieselbe BnF-Seite: „encrer toute la page en noir et laisser aux peintres et aux calligraphes le soin d'apposer les éléments de décor“.
  - Das Foto zeigt laut Commons das Papier-Exemplar Res A71. Davon schreibt die BnF, es trage „une mention manuscrite datée de 1456“.

### 4. history-pyramids (`great-pyramid-southeast`)

- **alt_de**
  - **Urteil:** stimmt.
  - Oben ist keine Verkleidung mehr zu sehen (anders als bei der Chephren-Pyramide), das passt zur Cheops-Pyramide. „Cheops“ steht auch im `intro` der Karte, die Namen passen also zusammen.
- **„Als sie neu war, bedeckten glatte, weiße Steine diese Blöcke.“**
  - **Urteil:** stimmt.
  - **Belege:**
    - Smarthistory bei Lumen (https://courses.lumenlearning.com/suny-arthistory1/chapter/pyramid-of-khufu/): „core stones, which is all we see today … These blocks of white Tura limestone would have given the pyramid a smooth surface“.
    - British Museum bei Google Arts & Culture (https://artsandculture.google.com/asset/limestone-block-from-the-pyramid-of-khufu/BAGst9WYMPqC7A): „given a final coating of fine limestone … smooth-sided rather than stepped … Only a few large casing blocks survive around the base“.
  - Die Seite von National Museums Scotland war gesperrt (403 über curl und WebFetch).

### 5. history-stone_tools (`olduvai-chopper-bm`)

- **alt_de** „grauer, rundlicher Stein auf einem Metallhalter … Ein Teil ist hell und rau. Der Rest ist dunkel und glatt.“
  - **Urteil:** stimmt. Links ist die helle, raue Schlagfläche, rechts die dunkle, glatte Rinde.
- **„aus Tansania, fast 2 Millionen Jahre alt“**
  - **Urteil:** stimmt.
  - **Belege:**
    - Commons: „Olduvai stone chopping tool, made from basalt, from Olduvai Gorge, Tanzania, 1.8-2 million years old. British Museum (1934,1214.1).“
    - British Museum bei Google Arts & Culture (https://artsandculture.google.com/asset/stone-chopping-tools/swEDLeGu7OrzPQ): „from an early human campsite in the bottom layer of deposits in Olduvai Gorge, Tanzania“. Das ist der untere Teil der Schlucht.
    - Smithsonian zu einem vergleichbaren Olduvai-Stück (https://humanorigins.si.edu/evidence/behavior/stone-tools/early-stone-age-tools/olduvai-chopper): „Age: 1.8 million years old“.
  - „Fast 2“ deckt 1,8 bis 2 Millionen Jahre ab.
- **„Die Funde aus Kenia sind über eine Million Jahre älter.“**
  - **Urteil:** falsch verkürzt.
  - **Beleg:** Kartenquelle NHM (https://www.nhm.ac.uk/discover/news/2023/february/oldest-remains-ancient-human-relative-paranthropus-suggest-possible-tool-use.html): „stone tools as early as three million years ago … Nyayanga, a site found on the shore of Lake Victoria in Kenya“. Dieselbe Seite: „The oldest known tools, dating to around 3.3 million years ago, were unearthed in Lomekwi“.
  - Nyayanga ist nur etwa 1 Million Jahre älter, bei 2,0 Millionen Jahren für das Olduvai-Stück sogar weniger. Über eine Million Jahre trifft nur auf Lomekwi sicher zu (1,3 bis 1,5).
  - **Vorschlag:** „Die ältesten Funde aus Kenia sind über eine Million Jahre älter.“

### 6. history-timbuktu (`kitab-fi-al-falak`)

- **alt_de**
  - **Urteil:** stimmt. Zwei gelbbraune Blätter, schwarze und rote Schrift, links zwei Kreise und rechts einer, alle in Felder geteilt, die Ränder ausgefranst.
- **„Ein Buch über den Sternenhimmel“**
  - **Urteil:** stimmt.
  - Commons (Wikitext der Fotografin): „Kitâb fî al-Falak, traité d'astronomie provenant de Gao, Mali.“ Im unteren linken Kreis ist „البروج“ (Tierkreis) zu lesen.
- **„1731 mit der Hand abgeschrieben“, „stammt aus Mali“**
  - **Urteil:** stimmt mit Einschränkung (nur eine Quelle).
  - Commons nennt „artist = Musa al-Kansûsi (copist)“, „date = 1731“ und „Gao, Mali“. Eine unabhängige Quelle habe ich nicht gefunden: weder das Begleitmaterial der IMA-Ausstellung noch einen Datensatz bei vHMML, und eine Suche nach „Kansusi“ blieb ohne Treffer.
  - Der LOC-Eintrag aus der Quellentabelle des Entwurfs (https://www.loc.gov/item/2021667561/) ist **eine andere Handschrift**: „1733“, ein anderer Verfasser („Nasir al-Din … al-Ghalawi“). Er belegt nur, dass die Mamma-Haidara-Bibliothek Sternenbücher besitzt, aber nicht 1731.
  - **Vorschlag:** Den Satz lassen und `⚠ nur Commons` im Bericht festhalten. Wer das nicht will, schreibt „Ein altes Buch über den Sternenhimmel, mit der Hand abgeschrieben.“
- **„gehört einer Bibliothek aus Timbuktu“**
  - **Urteil:** stimmt.
  - **Beleg:** HMML (https://hmml.org/collections/repositories/mali/mamma-haidara-library): „Mamma Haidara Library … City Timbuktu … Project Codes SAV BMH“. „Gehört“ statt „liegt in“ ist richtig gewählt.

### 7. history-paper (`papermaking-woodcut-ming`)

- **alt_de** „vier Schriftzeichen am Rand … eckigen Rahmen mit Gitter in ein gemauertes Becken voller Wasser … Links stehen zwei Holzeimer“
  - **Urteil:** stimmt. Es sind vier Zeichen (蕩料入簾), oben rechts nah am Rahmen; der Bildbericht nannte fälschlich fünf. „Voller Wasser“ deckt sich mit dem Buchtext („槽內清水“).
- **„So holte man in China Papier mit einem Sieb aus Brei.“**
  - **Urteil:** stimmt mit kleiner Einschränkung.
  - **Belege:**
    - Kartenquelle Georgia Tech (https://paper.gatech.edu/early-papermaking): „a sieve … was used to dip up the fiber slurry from the vat“.
    - Tiangong Kaiwu, Kapitel 造竹紙 (Project Gutenberg Nr. 25273 und zh.wikisource „天工開物/造竹紙“): „竹麻已成，槽內清水浸浮其面三寸許 … 兩手持簾入水，蕩起竹麻，入於簾內“.
  - „Brei“ klingt nach dickem Brei. Im Becken ist aber vor allem Wasser, und der Alt-Text sagt auch „voller Wasser“. Möglich wäre „aus Faserbrei im Wasser“. Das soll die `kinder-redaktion` entscheiden.
- **„Das Bild entstand über 1500 Jahre nach Cai Lun.“**
  - **Urteil:** stimmt für jede mögliche Ausgabe.
  - Das Buch erschien 1637. Das Vorwort von Project Gutenberg Nr. 25273 nennt „時崇禎丁丑孟夏月“ (崇禎丁丑 entspricht 1637), Golas, *Picturing Technology in China* (HKU Press 2015), schreibt „in 1637 … 122 line drawings in the original edition“. 1637 − 105 = 1532 Jahre.
- **Offener Punkt Zuschreibung, meine Entscheidung:**
  - **„1600“ (Commons): falsch.** Ein Bild zum Tiangong Kaiwu kann nicht vor dem Buch von 1637 entstanden sein. Nicht übernehmen.
  - **„Ming-Zeit“: nicht belegt.** Es stimmt nur, wenn das Bild aus der Erstausgabe von 1637 stammt (die Ming-Zeit endete 1644). Golas: „for every one of the illustrations of the original edition, we have one or more later versions, typically copies“. Die gleichmäßigen, feinen Linien sprechen eher für eine spätere, neu gezeichnete Ausgabe. Einen Scan der Ausgabe 1637 zum Vergleich konnte ich nicht abrufen. Nicht übernehmen.
  - **Herkunft Tiangong Kaiwu: sehr wahrscheinlich.** Die Bildüberschrift 蕩料入簾 benennt genau den Arbeitsschritt aus dem Buchtext. Die Überschrift selbst steht im Volltext nicht wörtlich; geprüft habe ich sie nur über den Text, nicht an einem Scan.
  - Der Commons-Titel „As described by Cai Lun in 105 CE“ ist falsch, denn der Text stammt von Song Yingxing (1637) und beschreibt Bambuspapier. Der Kindertext übernimmt das richtigerweise nicht.
  - **Vorschlag für `author`** (mit `autor_abweichung_ok` und Grund „Commons-Angaben Ming/1600 widersprechen dem Buchjahr 1637“): „Unbekannt (Bild wohl aus einer Ausgabe des Tiangong Kaiwu, erstmals 1637)“.
  - Das ist wichtig, weil die Karte sonst in der Bildzeile „Spätere Darstellung · Unknown author from the time of Ming dynasty“ anzeigt: englisch und nicht belegt.
  - `label: "Darstellung"` stimmt.
  - Die Lizenz bleibt gemeinfrei, auch bei einer anonymen Ausgabe von 1927 (in den USA vor 1931 erschienen). Diesen Weg habe ich nur grob geprüft.

### 8. history-flight (`first-flight-1903`)

- **alt_de** „… Auf dem unteren Flügel liegt in der Mitte ein Mensch. Rechts im Bild steht ein Mann und schaut zum Flugzeug.“
  - **Urteil:** stimmt.
  - **Beleg:** LOC (https://www.loc.gov/item/00652085/, Feld `summary`): „Orville Wright at the controls of the machine, lying prone on the lower wing“.
- **„Der erste von vier Flügen der Wright-Brüder im Dezember 1903.“**
  - **Urteil:** stimmt mit Einschränkung.
  - **Beleg:** NPS (https://www.nps.gov/wrbr/learn/historyculture/thefirstflight.htm): „The brothers took turns flying three more times that day … the fourth and last of the day“. Vier Flüge gab es also an **einem** Tag.
  - Am 14. Dezember gab es einen misslungenen Versuch, laut NPS „ready on December 14th … Wilbur won the coin toss, but lost his chance to be the first to fly“. „Im Dezember“ lässt an Flüge denken, die über den Monat verteilt waren.
  - **Vorschlag:** „Der erste von vier Flügen der Wright-Brüder am 17. Dezember 1903.“ Das ist dasselbe Datum wie bei „Wann?“, es kommt also kein zweites Datum auf die Karte.
- **„Das Foto machte John T. Daniels von einer Rettungsstation in der Nähe.“**
  - **Urteil:** falsch verkürzt. Der Satz liest sich, als sei das Foto *von der Station aus* gemacht worden.
  - **Belege:**
    - LOC: „Orville Wright preset the camera and had John T. Daniels squeeze the rubber bulb, tripping the shutter.“
    - NPS: „John Daniels from the lifesaving station snapped the shutter on a preset camera“.
  - **Vorschlag:** „Den Auslöser drückte John T. Daniels, ein Helfer aus der Nähe. Die Kamera hatte Orville vorher aufgestellt.“ Kürzer, aber ebenfalls richtig: „Das Foto machte John T. Daniels, ein Helfer aus der Nähe.“
- **Offener Punkt: den Mann rechts Wilbur nennen?**
  - **Entscheidung:** Ja, das ist belegt.
  - **Belege:**
    - LOC: „Wilbur Wright running alongside to balance the machine, has just released his hold on the forward upright of the right wing.“
    - NPS, Bildunterschrift: „Orville takes off with Wilbur running beside, December 17, 1903“; im Text: „capturing the historic image of the airborne aircraft with Wilbur running alongside“.
  - Außer Orville ist nur dieser eine Mensch im Bild. Wer ihn nennt, schreibt im Alt-Text „Rechts steht Wilbur Wright“. Ungenannt zu bleiben ist aber auch nicht falsch.
- **Offener Punkt Ort:**
  - **Entscheidung:** In der Bildunterschrift keinen Ort nennen. Die Karte zeigt bei „Wo?“ schon „bei Kitty Hawk / Kill Devil Hills“.
  - Beide Namen sind belegt. Die Kartenquelle NASM (https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000) und der LOC-Titel sagen „Kitty Hawk“, der NPS sagt „their camp at the Kill Devil Hills“. Soll doch ein Ort hinein, dann „bei Kill Devil Hills“.
  - NCpedia war gesperrt (403 über curl und WebFetch). Die Angabe „vier Meilen südlich“ aus dem Entwurf habe ich nicht nachgeprüft.
- **Wahrscheinlich fehlt etwas im Nachweis:** Laut WebFetch-Zusammenfassung der Commons-Seite steht dort unter „Other versions“: „This restoration was created from a new download of the highest resolution Library of Congress file … Dirt, scratches, stains … corrected“. Ist damit diese Datei gemeint, gehört „auf Commons restauriert (Schmutz und Kratzer entfernt)“ in `transformations_de`. Den Wortlaut konnte ich nicht selbst sehen, die Commons-API gab 429 zurück. Bitte `bild-recherche` bestätigen lassen.

### „Was ist neu?“

- **„Acht Karten der Zeitreise haben jetzt Bilder … Auf dem Foto vom Mond spiegelt sich sogar der Fotograf.“**
  - **Urteil:** stimmt.
  - Keine der acht Karten hat bisher ein Feld `image` in `app/world-catalog.json`. Die Spiegelung belegt ALSJ (siehe oben).

### Pflichtsätze der Textrunde

- Neue Hinweise, Verbindungssätze oder Antworten gibt es nicht. Kein Bildtext verrät eine richtige Antwort oder stützt eine falsche (alle Haupt- und Zusatzfragen der acht Karten gelesen).
- Es ist keine Tierkarte dabei, `animal-inquiries.json` ist also nicht betroffen.
- Keine ID wird umbenannt.
- **Fachwörter zum Markieren:** „Tell“ (Asmar), „Rettungsstation“, „Scheibe“, „Brei“, „Becken“, „Bibliothek“.

### Quellenlage

- **Gut und ursprünglich:** NASA ALSJ, CDLI, BnF, LOC, NPS, HMML, NASM, der Buchtext des Tiangong Kaiwu.
- **Schwächer:**
  - Pyramide: die Verkleidung ist nur über Zweitquellen belegt (Smarthistory, British Museum bei Google Arts & Culture).
  - Steinwerkzeug: das Alter steht nur bei Commons und beim Smithsonian (dort für ein anderes Stück). Die Seite des British Museum selbst war gesperrt.
  - Timbuktu: 1731 und Gao stehen nur auf Commons.
  - Papierbild: Ausgabe und Datum sind unbekannt, die Commons-Angaben sind dort unzuverlässig.
- **Karte history-writing:** Ihre einzige Quelle, die Met, datiert gleichartige Tafeln auf 3100 bis 2900 v. Chr. Die Karte schreibt „etwa 3200–3000 v. Chr.“ (siehe Ideen).

### Nicht geprüft

- **Seite des British Museum zum Objekt:** 403 über curl und WebFetch. Den Abruf der Archivkopie hat die Rechteprüfung abgelehnt; das habe ich nicht umgangen.
- **Met-Essay „The Origins of Writing“:** 429. Die Sammlungs-API der Met ging.
- **Papierbild:** kein Vergleich mit einem Scan der Ausgabe 1637, darum ist die Ausgabe offen.
- **Timbuktu:** 1731 und Gao nicht unabhängig belegt (IMA-Katalog nicht gefunden).
- **Flugbild:** Restaurierungshinweis auf Commons nicht im Wortlaut gesehen.
- **NCpedia** (403).
- Die Lizenzfragen außer beim Papierbild habe ich nicht geprüft, das ist Aufgabe der `bild-recherche`.

### Ideen

1. **history-printing, neue Aussage zum Prüfen:** Das Papier-Exemplar der BnF hat einen handschriftlichen Vermerk von 1456 („mention manuscrite datée de 1456“). Er gehört zu den seltenen Belegen aus der Zeit selbst, mit denen man bestimmen kann, wann die Bibel entstand. Nutzen: Kinder sehen, wie man ein Alter *belegt* statt rät. Das passt zum Ziel „vermuten und prüfen“. Beleg: die BnF-Seite oben. Ob der Vermerk vom Ausmaler stammt, habe ich nicht belegt; das müsste man vor dem Einbau prüfen.
2. **history-writing, Zeitangabe nachprüfen:** Bei „Wann?“ steht „etwa 3200–3000 v. Chr.“. Die einzige Kartenquelle (Met) datiert Proto-Keilschrifttafeln auf „ca. 3100–2900 BCE“ (Met-API, Objekt 327384), CDLI dagegen auf 3200–3000. Den Met-Essay sollte jemand lesen, wenn die Met nicht mehr 429 meldet. Je nach Ergebnis wird daraus „vor etwa 5000 Jahren“ oder eine zweite Quelle (CDLI).

### Für meine Anleitung

1. **Zugänge vom 14.12.2026 ergänzen:**
   - Gehen per curl: CDLI als JSON (`cdli.mpiwg-berlin.mpg.de/artifacts/<Nr>/json`, auch Fotos unter `/dl/photo/P<Nr>.jpg`), LOC mit `?fo=json` (das Feld `summary` sagt, wer die Kamera aufstellte und wer abdrückte), die Sammlungs-API der Met (`collectionapi.metmuseum.org/public/collection/v1/objects/<id>`), HMML, BnF, NASA ALSJ, NPS.
   - Gesperrt: Webseiten der Met (429), British Museum, National Museums Scotland und NCpedia (403 auf beiden Wegen), die Commons-API nach wenigen Abfragen (429).
2. **Historische Abbildungen mit Bildtitel:** den Titel im Bild gegen den Buchtext lesen (Wikisource oder Project Gutenberg) und das Erscheinungsjahr des Buches gegen das Datum auf Commons halten; ein Bild kann nicht älter sein als sein Buch. Angaben wie „aus der Zeit der Dynastie X“ nur mit Beleg für die genaue Ausgabe übernehmen.

## Kinder

Helfer: `kinder-redaktion` (opus / high), 14.12.2026. Bericht wörtlich.

Die Bildtexte für die acht Zeitreise-Karten sind gut. Sechs Stellen sollten vor dem Einbau geändert werden, vier sind kleinere Wünsche.

Gelesen habe ich `docs/fehler-nicht-wiederholen.md` bis Zeile 127 (Ende), den ganzen Entwurf, die vorige Runde (Restbilder-Prüfung) und alle acht Karten in `app/world-catalog.json`, samt Zusatzfragen, Ordnen-Aufgabe und Mini-Hinweisen. Dazu den Bildbericht Z1 (wegen `fit` und `focus`) und `app/world-media.tsx`. Alle acht Bilder habe ich angesehen; für die Schrift-Karte gilt `proto.jpg` (grüner Stoff). Geändert habe ich nichts, die Berichte der anderen Prüfer habe ich nicht gelesen.

### 1. Gesamteindruck: gut
Die Texte beschreiben genau, was zu sehen ist, und verraten keine Lösung. Mehrere Unterschriften laden zum Hinschauen ein: Armstrong im Helm, die weiße Außenhaut der Pyramide, die von Hand gemalten Buchstaben. Probleme machen vor allem drei Wörter mit zwei Lesarten („Sieb aus Brei“, „von einer Rettungsstation“, „Foto vom Mond“), ein Ortswort ohne Bezug („Links“), zwei Millionen-Zahlen in einem Satz und ein Name, der direkt darunter in der Nachweiszeile noch einmal steht (Daniels).

### 2. Befunde je Bild

**history-apollo11**
- **alt_de, Satz 2:** „Vor dem Gesicht trägt er eine goldene, spiegelnde Scheibe.“ Kinder kennen „Scheibe“ als Wurst- oder Käsescheibe, Frisbee oder Zielscheibe. „Trägt … vor dem Gesicht“ klingt dann, als halte er eine Scheibe vors Gesicht. Wird die Scheibe an den Helm gebunden, denkt das Kind an eine Fensterscheibe, und das ist richtig.
  - Vorschlag: „Sein Helm hat vor dem Gesicht eine goldene, spiegelnde Scheibe.“ (10 Wörter)
  - „Helm“ steht dann auch in der Bildunterschrift. Das ist kein Doppeltes, denn die beiden Sätze sagen Verschiedenes: Alt-Text = Aussehen, Unterschrift = Spiegelbild.
- **caption:** passt. Sie folgt dem Muster Name, Ort, Jahr wie bei Meitner.
  - Dass der Fotograf auch in der Nachweiszeile steht („Neil A. Armstrong (NASA)“), ist hier vertretbar, denn er gehört zur Aussage.
  - „Buzz“ kennen Kinder von Buzz Lightyear. Das ist harmlos, eher ein Türöffner.
- **Hinweis an den `stufen-pruefer`:** Die Unterschrift sagt, dass Aldrin und Armstrong auf dem Mond waren. Damit fallen bei `rate-1` zwei Antworten weg. Das stand aber schon im 2. Häppchen; der Bildtext bringt nichts Neues.
- **Ortswörter:** „vor dem Gesicht“ meint im Bild und am Astronauten dasselbe.

**history-writing**
- **caption „Tell Asmar“:** Bitte die kurze Fassung „aus dem Irak“. Drei Gründe:
  - Kinder lesen „Tell“ als Wilhelm Tell oder als englisches „tell“.
  - Neben „Uruk“ (Mini-Frage und „Wo?“) steht dann ein zweiter Ortsname. Das Kind fragt: Ist das jetzt Uruk?
  - „Irak“ knüpft an die Einleitung an („im heutigen Irak“).
  - Wortlaut: „Eine über 5000 Jahre alte Tontafel aus dem Irak. Sie ist nur etwa 6 Zentimeter lang, kleiner als deine Hand.“
- **Zahlen:** passen. „Über 5000 Jahre“ übersetzt „3200–3000 v. Chr.“ für Kinder, und „kleiner als deine Hand“ ist genau der Größenvergleich, der dem Foto fehlt.
- **alt_de:** passt. Kleiner Wunsch: „Eine braune, rechteckige Tontafel liegt auf grünem Stoff.“ statt „Tontafel in Braun“, das liest sich flüssiger.

**history-printing**
- **alt_de:** „Bibel“ steht in Alt-Text und Unterschrift, die im Aufklapper untereinander stehen. Sichtbar ist ein Buch; dass es eine Bibel ist, erklärt erst die Unterschrift.
  - Vorschlag Satz 1: „Ein dickes, aufgeschlagenes Buch liegt schräg auf einem Buchständer.“
- **„Anfangsbuchstaben“:** passt. Kinder kennen das Wort vom eigenen Namen, und genau diese Bedeutung ist gemeint.
- **„Spalten“:** Kinder kennen auch „Felsspalte“. Das Bild klärt es auf, darum bleibt das Wort.
- **„rechten Seite“:** Im Bild und am Buch ist das dieselbe Seite, also unproblematisch.
- **caption „gedruckt um 1455“:** Unter „Wann?“ steht „um 1450“. Zwei verschiedene „um“-Jahre auf einer Karte wirken für Kinder wie ein Widerspruch (Lehre Restbilder: zweites Jahr). Das Jahr der Karte genügt.
  - Vorschlag: „Diese Bibel wurde in Gutenbergs Werkstatt gedruckt. Die großen bunten Buchstaben malte man danach mit der Hand.“
  - Wer das Jahr behalten will: Es ist fachlich stimmig, aber für Kinder unnötig.

**history-pyramids**
- **alt_de, Satz 1:** 13 Wörter, ohne Verb, mit nachgestelltem Mittelwort („…, von einer Ecke aus nach oben gesehen“). Beim Vorlesen holpert das.
  - Vorschlag: „Eine riesige Pyramide aus hellbraunen Steinblöcken. Man schaut von einer Ecke aus nach oben.“
  - Die Ortswörter „Ecke“ und „oben“ meinen im Bild und an der Pyramide dasselbe.
- **caption:** passt. „Cheops-Pyramide“ bleibt; die Karte sagt „König Cheops“, und das Kind verbindet beides sofort.
  - „Als sie neu war“ ist kindgerecht.
  - „diese Blöcke“ zeigt aufs Bild, und der Vergleich heute/früher macht neugierig.

**history-stone_tools**
- **caption, Satz 2:** „Die Funde aus Kenia sind über eine Million Jahre älter.“ Das sind zwei Millionen-Angaben in zwei Sätzen, einmal als Alter, einmal als Abstand. „Älter um eine Million“ ist Rechnen mit Zahlen, die sich Kinder nicht vorstellen können, und „fast 2“ (Ziffer) steht neben „eine“ (Wort).
  - Vorschlag: „Ein Steinwerkzeug aus Tansania, fast 2 Millionen Jahre alt. Die Werkzeuge aus Kenia sind noch viel älter.“
  - „Noch viel älter“ ist für Fünfjährige die Botschaft. Die genaue Zahl (3,3 Millionen) steht für Große unter „Wann?“.
  - Satz 2 wiederholt zwar die Einleitung, muss aber bleiben. Sonst hält das Kind dieses Foto für den Fund aus Kenia.
  - „Jünger“ würde ich nicht schreiben: Ein 2 Millionen Jahre alter Stein ist für Kinder nicht „jung“.
- **alt_de:** passt. Ohne „abgeschlagen“ bleibt `rate-2` offen, das ist gut.
  - „Hell/dunkel“ macht die Falle „Farbe des Steins“ bei `rate-3` nicht richtig, denn sie bleibt falsch.

**history-timbuktu**
- **alt_de, Satz 2:** Bitte die kurze Fassung „Auf beiden sind große Kreise mit vielen Feldern gezeichnet.“ (9 Wörter, kein Nebensatz).
- **caption:** „Es stammt aus Mali“ steht so schon auf der Karte („Timbuktu liegt im heutigen Mali“ und „Ort: Mali“). Die Absicherung „nicht in Timbuktu geschrieben“ leistet schon „gehört einer Bibliothek aus Timbuktu“.
  - Vorschlag: „Ein Buch über den Sternenhimmel, 1731 mit der Hand abgeschrieben. Es gehört einer Bibliothek aus Timbuktu.“
- **„Bibliothek“ oder „Bücherei“:** „Bibliothek“ bleibt. Kinder kennen das Wort aus der Schule, und „Bücherei“ klingt nach Ausleihe; das passt zu dieser Sammlung schlechter.
- **„abgeschrieben“:** Kinder kennen es aus der Schule als Schummeln. Die Bedeutung (kopieren) ist aber dieselbe, und „mit der Hand“ klärt es; die Buchdruck-Karte sagt schon „mit der Hand ab“. Bleibt.
- **„1731“ neben „Um 1500“:** vertretbar. Es ist das Jahr des Buchs, nicht des Fotos, und es zeigt, dass Bücher dort auch später noch abgeschrieben wurden.

**history-paper**
- **caption, Satz 1:** „So holte man in China Papier mit einem Sieb aus Brei.“ hat drei Probleme.
  - **Zwei Lesarten von „aus“:** „ein Sieb aus Brei“ liest sich wie „ein Sieb aus Metall“, also ein Sieb, das aus Brei besteht.
  - **„Brei“ allein** ist für Kinder Essen (Grießbrei).
  - **„holte“** passt schlecht zu diesem Arbeitsschritt.
  - „Sieb“ ist dagegen gut: Das Küchensieb ist genau der richtige Vergleich (Wasser läuft durch, das Feste bleibt).
  - Vorschlag: „So schöpfte man in China mit einem Sieb Papierbrei aus dem Becken.“ (11 Wörter)
  - „Papierbrei“ ist der deutsche Fachausdruck und erklärt sich selbst. „Schöpfen“ kennen Kinder von Suppe und Wasser. Quelle bleibt Georgia Tech (Gefäß mit Papierbrei, Sieb).
- **caption, Satz 2:** „Das Bild entstand über 1500 Jahre nach Cai Lun.“
  - Die Botschaft für Kleine ist „viel später, nicht zu Cai Luns Zeit“. Die Zahl ist für Große.
  - Vorgelesen klingt „fünfzehnhundert“ wie ein Jahr, und auf der Timbuktu-Karte steht „Um 1500“.
  - Vorschlag: „Das Bild entstand viel später, über 1500 Jahre nach Cai Lun.“ (10 Wörter)
  - Der Satz bleibt neutral zur Mini-Frage; kein „erfand“.
- **alt_de, Satz 2:** Bitte die kurze Fassung „Ein Mann hält einen Rahmen mit Gitter in ein Becken voller Wasser.“ (12 Wörter). „Gemauert“ und „eckig“ tragen nichts.
- **alt_de, Satz 3 „Links stehen zwei Holzeimer.“:** Ortswort mit zwei Lesarten.
  - Der Satz folgt direkt auf „Ein Mann hält …“. Der Mann schaut zum Betrachter, *seine* linke Seite liegt rechts im Bild, die Eimer stehen aber links im Bild.
  - Vorschlag: „Links im Bild stehen zwei Holzeimer.“ So ist es beim Flug schon gelöst („Rechts im Bild“).

**history-flight**
- **alt_de:** „ein Mensch“ wirkt für Kinder fremd; sie sagen „ein Mann“ oder „der Pilot“. „Der Pilot“ nimmt auch den Wortlaut der Flugzeug-Karte auf („Der Pilot lag dabei auf dem unteren Flügel“), und kein Name steht allein.
  - Satz 1 hat 14 Wörter. „Zwei Flügel übereinander“ steckt schon in „unteren Flügel“.
  - Vorschlag: „Altes Schwarz-Weiß-Foto: Ein helles Flugzeug schwebt knapp über dem Sand. Mitten auf dem unteren Flügel liegt der Pilot. Rechts im Bild steht ein Mann und schaut zu.“ (rund 160 Zeichen)
  - „Rechts im Bild“ ist schon richtig gebunden. Bei `focus 70% 55%` muss der Mann bei 320 px aber rechts sichtbar bleiben, siehe „Unsicher“.
- **caption, Satz 2:** „Das Foto machte John T. Daniels von einer Rettungsstation in der Nähe.“ hat drei Probleme.
  - **Zwei Lesarten von „von“:** Man liest, er habe *von* der Station *aus* fotografiert, also als Ort der Aufnahme. Das ist falsch.
  - **„Rettungsstation“:** Kinder denken an Krankenwagen oder Bergwacht.
  - **Doppelt:** Direkt unter der Unterschrift steht in der Nachweiszeile „John T. Daniels (Library of Congress)“. Anders als bei Apollo trägt der Name hier keine Aussage.
  - Darum fällt auch die Ersatzfassung „…, ein Helfer aus der Nähe“ weg. Dazu kommt: Ein Kind hält den Mann rechts im Bild sonst leicht für den „Helfer“, der fotografiert.
- **caption, Satz 1:** Aus „Der erste von vier Flügen … im Dezember 1903“ hört ein Kind, die Brüder seien überhaupt nur viermal geflogen. Mit dem Tagesdatum der Karte (kein zweites Datum) ist klar, dass es vier Flüge an einem Tag waren.
- **Vorschlag A** (ohne Namen, wie im Auftrag): „Der erste von vier Flügen der Wright-Brüder am 17. Dezember 1903.“ Ein Satz, 11 Wörter, Daniels steht im Nachweis.
- **Vorschlag B** (empfohlen aus Kindersicht, falls Claude die Namen freigibt und der `fakten-pruefer` sie belegt): „Der erste Flug der Wright-Brüder am 17. Dezember 1903. Orville liegt im Flugzeug, und Wilbur schaut rechts zu.“
  - Zwei Brüder, einer fliegt, einer schaut zu: Das ist die Geschichte, die Kinder sich merken. Und der Mann rechts ist dann kein Rätsel mehr.
  - Belege laut Entwurf: LOC und NPS für Wilbur. Für Orville als Pilot muss der `fakten-pruefer` bestätigen.

**„Was ist neu?“**
- **Titel „Bilder für die Zeitreise“:** passt.
  - „Zeitreise“ ist der Name des Bereichs (`app/world-index.ts`) und klingt nicht nach einem Spiel.
  - Neben „Vier neue Fotos“ hat kein Schlüsselwort eine andere Bedeutung. Zwei Bilder-Einträge stehen nebeneinander, unterscheiden sich aber klar.
- **Satz 1:** passt. 12 Wörter; „vom Steinwerkzeug bis zur Mondlandung“ greift die Einleitung des Bereichs auf.
- **Satz 2:** „Auf dem Foto vom Mond …“ hat zwei Lesarten. „Foto vom Mond“ ist für Kinder zuerst ein Bild *des* Mondes am Himmel, und dort kann sich kein Fotograf spiegeln. Außerdem bleibt offen, *wo* er sich spiegelt.
  - Vorschlag: „Dort spiegelt sich sogar der Fotograf im Helm.“ „Dort“ zeigt auf „Mondlandung“ in Satz 1 und schickt das Kind zur Karte; auf dieser Seite wird nichts zum Hinschauen versprochen (Lehre „Kompass-Marke“).
  - Länge: Text 131 Zeichen, 2 Sätze (12 und 8 Wörter). Keine Lösung wird verraten.
- **Rutscht nach „Früher“:** nachgezählt, es ist `zurueck-im-spiel`. Oben stehen dann der neue Eintrag, `vier-neue-fotos`, `leiste-frei`, `memory-namen`, `kompass-marke` und `nichts-springt`.

**Nebenbefund (Kein Bestandsschutz), Apollo, `transformations_de`:** „Die NASA hat das Foto oben um ein schwarzes Band ergänzt“ steht für Kinder sichtbar unter „Bildquelle & Bearbeitung“. Ein Kind kann daraus schließen, der schwarze Himmel sei unecht.
- Vorschlag, falls der `fakten-pruefer` die zweite Aussage belegt: „… oben um einen schmalen schwarzen Streifen ergänzt. Der Himmel auf dem Mond ist auch ohne ihn schwarz.“
- Der Bildbericht Z1 sagt das schon: „Der Himmel ist dort ohnehin schwarz.“

### 3. Vorschlag für `more` („Mehr erfahren“)
Nichts, denn Bildtexte haben kein `more`. Die genauen Herkunftsangaben bleiben in `quellen` und Nachweis: Tell Asmar, Daniels und die Station, Gao, Paris 2017, „vers 1454-1455“, Tiangong Kaiwu 1637.

### 4. Unsicher
- Fakten prüfe ich nicht. Offen sind:
  - Orville als Pilot und Wilbur rechts (Vorschlag B),
  - „Papierbrei aus dem Becken schöpfen“ gegen Georgia Tech,
  - der Satz zum schwarzen Mondhimmel,
  - „noch viel älter“: inhaltlich gleich mit der Entwurfsfassung, aber der Beleg Lomekwi 3,3 Millionen sollte genannt bleiben.
- Ob sich Armstrong im Helm bei 320 px (`contain`) überhaupt erkennen lässt und ob der Mann beim Flug (`focus 70% 55%`) bei 320 px rechts im Bild bleibt, prüft der `design-pruefer`. Ohne sichtbares Spiegelbild läuft die Apollo-Unterschrift ins Leere.
- Ob die Mini-Frage zu Apollo durch die Unterschrift leichter wird, entscheidet der `stufen-pruefer`. Ich halte das für kein Problem, weil das 2. Häppchen dasselbe schon sagt.

### Ideen
1. **Eine Regel für Zeitangaben in Bildtexten der Zeitreise.**
   - **Anlass:** Paket Z1 mischt vier Formen: „über 5000 Jahre alt“, „fast 2 Millionen Jahre alt“, „um 1455“ und „1731“, „über 1500 Jahre nach Cai Lun“.
   - **Vorschlag:** Vor Christus und in der Urzeit „… Jahre alt“ (Kinder können v. Chr. nicht umrechnen), nach Christus eine Jahreszahl nur, wenn sie nicht neben einem anderen Jahr der Karte steht.
   - **Nutzen:** Kinder lernen eine gleichbleibende Lesart. Für die nächsten Pakete (Z2 …) erspart das jeder Runde dieselbe Prüfung.
2. **„Stimmt das?“ zum Spiegelbild bei `history-apollo11`.** Satz: „Auf dem Foto ist auch Neil Armstrong zu sehen.“ (`isTrue: true`). Erklärung: „Er hat das Foto gemacht und spiegelt sich in Aldrins Helm.“ Quelle: Apollo Lunar Surface Journal (im Entwurf zitiert).
   - **Nutzen:** Erst vermuten, dann im Bild suchen und finden, statt nur zu lesen.
   - **Bedingung:** Das Spiegelbild muss am Handy zu sehen sein (`design-pruefer`).

### Für meine Anleitung
1. **Präpositionen in zwei Lesarten prüfen,** nicht nur Wörter: „aus“ nach einem Ding als Stoff oder als Herkunft („ein Sieb aus Brei“) und „von“ als Ort oder als Herkunft („fotografiert von einer Rettungsstation“). Vorgeschlagener Platz: unter „Wörter, die Kinder anders kennen“. Anlass: Zeitreise Z1, 14.12.2026.
2. **Unter „Bildtexte“ ergänzen:** Die Nachweiszeile direkt unter der `caption` nennt den Urheber (`author`). Den Fotografen nennt die `caption` darum nur, wenn er zur Aussage gehört (Armstrong im Helm), sonst steht er doppelt (Daniels). Anlass: Zeitreise Z1, 14.12.2026.

### Dateien

- /home/user/wunderkompass/docs/entwurf/2026-12-14-bildtexte-zeitreise-z1-entwurf.md (geprüft)
- /home/user/wunderkompass/app/world-catalog.json (acht Karten)
- /home/user/wunderkompass/app/world-media.tsx (Anzeige von `caption`, `alt_de`, Nachweis und `transformations_de`)
- /home/user/wunderkompass/app/kern/neuigkeiten.ts (Reihenfolge oben)
- /home/user/wunderkompass/app/challenge-hints.json (Mini-Hinweise)
- /home/user/wunderkompass/docs/entwurf/2026-12-14-zeitreise-z1-bilder.md (`focus` und `fit` je Bild)

## Stufen

Helfer: `stufen-pruefer` (opus / high), 14.12.2026. Bericht wörtlich.

### Stufen-Prüfung: Bildtexte Zeitreise Z1

Ich habe keine Dateien geändert. Gelesen habe ich:
- `docs/fehler-nicht-wiederholen.md`, ganz (Zeile 1 bis 126)
- den Entwurf `/home/user/wunderkompass/docs/entwurf/2026-12-14-bildtexte-zeitreise-z1-entwurf.md`. Er stimmt mit der Endfassung `texte3.json` überein, das habe ich verglichen.
- die acht Karten ganz in `app/world-catalog.json`
- deren Hinweise `:mini` in `app/challenge-hints.json`
- den Aufbau der Karte in `app/kern/karte/wissenskarte.tsx`, `karten-daten.ts` und `kartenbild.tsx`, dazu `app/world-media.tsx`

Die Berichte der anderen Prüfer habe ich nicht gelesen.

**Wichtig für die Bewertung: wo die Bildtexte stehen.** Auf der Wissenskarte gibt es den Aufklapper „Foto & Quelle“ nicht. `Kartenbild` ruft `WorldPhoto` ohne `creditDisclosure` auf. Damit gilt:
- Die Bildunterschrift steht immer sichtbar unter dem Bild.
- Darunter steht die Zeile „Foto: \<Urheber\>“.
- Direkt danach kommt „Rate mal!“. Erst darunter folgen „Kurz erklärt“ mit den Häppchen, „Stimmt das?“, „Ordne richtig“, der Steckbrief und „Wusstest du?“.
- Der Alt-Text ist auf der Karte nur für Screenreader da. Den Aufklapper gibt es nur in Entdecken-Ansichten (`discovery-*.tsx`).

Daraus folgt: Die Bildunterschrift ist der Text, der beim Raten am nächsten über der Frage steht. „Steht schon auf der Karte“ heißt oft „steht unter der Frage“.

Außerdem spielen Karten ohne `moreQuestions` auf allen drei Stufen nur die Hauptfrage (Entdecker, `fragenDerStufe`). Das betrifft sechs der acht Karten.

#### 1. Gesamteindruck
Sieben von acht Bildtexten machen keine Frage leichter. Bei Apollo 11 entwertet die Bildunterschrift die Profi-Frage `rate-1`: Zwei der vier Antworten stehen wörtlich direkt über der Frage, und zwar als die Leute auf dem Mond. Bei Flug und Steinwerkzeug gibt es je einen kleinen Stolperstein, der nicht leichter macht, aber in die Irre führen kann. Sechs der acht Karten haben gar keine Profi- oder Experten-Fragen; das ist die größere Lücke.

#### 2. Einstufung (je Frage, gelesen gegen Bildunterschrift, Urheberzeile und Alt-Text)

**history-apollo11**
- Hauptfrage: **Entdecker** bleibt. Die Bildunterschrift zeigt zwei Leute und schließt so „Nur Armstrong“ aus. Die Frage war vorher schon leicht, denn „Marie Curie und Gutenberg“ ist eine Quatsch-Antwort; das ist auf Entdecker erlaubt.
- `rate-1` (Profi, „Wer blieb im Raumschiff?“): **wird leichter, siehe Befund 1.** Mit dem Entwurf ist sie nur noch Wiederfinden.
- `rate-2` (Profi), `rate-3` (Entdecker), `rate-4` (Experte), `stimmt-1`: nicht berührt, Stufe passt.
- Hinweis `:mini`: Zusammen mit der Bildunterschrift führt er zur richtigen Antwort. Auf Entdecker ist das in Ordnung.

**history-stone_tools**
- Hauptfrage, `rate-2` und `rate-3` (Entdecker), `rate-1` (Profi), `rate-4` (Experte), `stimmt-1`: nicht berührt.
- Alt-Text gegen `rate-3`: Er beschreibt viel Farbe („hell“, „dunkel“), die Falle heißt „An der Farbe des Steins“. Das hören nur Screenreader-Kinder, und es macht die Frage nicht leichter. Kein Befund.
- `ordnen-1` (Experte): Die Reihenfolge wird nicht verraten. Hinweis 2 kann aber jetzt in die Irre führen, siehe Befund 3.

**history-flight**
- Hauptfrage: **Entdecker.** Die Bildunterschrift enthält weder „Motor“ noch „steuerbar“ oder „gesteuert“, auch keine Wörter, die darauf zeigen. Der Alt-Text sagt „liegt ein Mensch“; das ist nur für Screenreader und harmlos.
- Wichtiger ist der Titel der Karte: Er heißt „Ein **gesteuertes** Flugzeug mit **Motor**“. Die Antwort steht also schon im Titel (alter Stand).
- Ein Stolperstein: „Der **erste** von vier Flügen“ trifft die Falle „Sie waren die **ersten** Ballonfahrten“, siehe Befund 2.

**history-paper**
- Hauptfrage: **Entdecker**, nicht berührt. Die Bildunterschrift zeigt den Ablauf und Cai Lun nur als Zeitmarke. Sie sagt nicht, wer etwas erfand, und stützt keine Falle.
- Die Antwort steht schon offen in „Ganz einfach“: „Cai Lun … machte die Herstellung besser“ (alter Stand, Wiederfinden, auf Entdecker in Ordnung).

**history-writing**
- Hauptfrage: **Entdecker**, nicht berührt. Es fehlt mit Absicht „Getreide“, das ist gut.
- Kleiner Stolperstein: Die Frage fragt nach „Uruk“, die Bildunterschrift nennt „Tell Asmar“. Ein Kind sieht zwei Orte direkt übereinander. Damit spricht auch die Stufen-Seite für die kürzere Fassung „… aus dem Irak“ aus dem Entwurf.

**history-printing**
- Hauptfrage: **Entdecker**, nicht berührt. China und Korea kommen in der Bildunterschrift nicht vor.

**history-pyramids**
- Hauptfrage: **Entdecker**, nicht berührt. Die Bildunterschrift nennt weder „Grab“ noch „König“. „Cheops“ steht schon in der Einleitung.

**history-timbuktu**
- Hauptfrage: **Entdecker.** „Buch … Bibliothek“ schließt „Dort gab es nie Bücher“ aus, „Sternenhimmel“ lockt ein wenig zu „erste Mondreise“. Beides sind Quatsch-Fallen, das ist auf Entdecker unkritisch.

#### 3. Befunde

**1. Apollo 11, `history-apollo11:rate-1` (Profi), gegen die Bildunterschrift (Offen 5): wird leichter.**
- Die Antworten sind „Neil Armstrong“, „Niemand, alle stiegen aus“, „Michael Collins“ und „Buzz Aldrin“. Die Bildunterschrift direkt über der Frage nennt „Buzz Aldrin 1969 auf dem Mond, fotografiert von Neil Armstrong“, also genau zwei der Antworttexte als die Männer auf dem Mond.
- Übrig bleiben „Michael Collins“ und „Niemand“. „Niemand“ ist schwach, denn die Frage „Wer blieb …“ setzt voraus, dass jemand blieb.
- Profi zeigt `rate-1` als erste Frage, weil `ersteFrage` die Fragen in Datenreihenfolge nimmt.
- Das Argument im Entwurf („beide Namen stehen schon auf der Karte“) greift nicht. Häppchen 2 und `surprise` stehen **unter** „Rate mal!“; vorher musste das Kind dorthin gehen oder es wissen.
- „Armstrong“ steht ohnehin schon in der Urheberzeile („Neil A. Armstrong (NASA)“). Die Bildunterschrift fügt vor allem „Aldrin auf dem Mond“ hinzu.

Vorschlag (empfohlen): Bildunterschrift ohne Aldrins Namen. Das Staunen über den Fotografen bleibt, und die Verwechslung aus Befund 2 des Bildberichts ist trotzdem ausgeschlossen:
> „Neil Armstrong machte dieses Foto 1969 auf dem Mond. Er spiegelt sich klein im Helm des anderen Astronauten.“

- Länge: 108 Zeichen, zwei Sätze mit je 9 Wörtern. „Helm“ steht nicht im Alt-Text.
- Wirkung: Armstrong fällt weg (das ging über die Urheberzeile schon vorher). Für Aldrin braucht das Kind Wissen oder Häppchen 2. Damit bleibt `rate-1` so schwer wie heute.
- Bitte nicht „Kollegen“ schreiben, das klingt wie „Collins“.
- Der Text bei „Was ist neu?“ passt weiter.
- Die Hauptfrage bleibt Entdecker („des anderen Astronauten“ schließt „Nur Armstrong“ aus, das ist dort in Ordnung).

Wenn die Bildunterschrift mit Aldrin bleiben soll: Profi braucht eine echte Denkfrage als erste Frage. Mein Vorschlag ist eine neue `history-apollo11:rate-5` (Profi), in den Daten vor `rate-1`:
- Frage: „Von Apollo 11 gibt es viele Mondfotos von Aldrin, aber kaum welche von Armstrong. Woran liegt das?“
- Antworten: „Armstrong hielt meistens die Kamera“ (richtig, 35 Zeichen) / „Armstrong blieb in der Mondfähre“ (32) / „Armstrong war nur kurz draußen“ (30) / „Die Fotos von Armstrong gingen verloren“ (39)
- Die richtige Antwort ist nicht die längste und nicht die kürzeste. Gedacht ist der Schritt von diesem einen Foto auf alle Fotos.
- `why`: „Armstrong trug die Kamera fast die ganze Zeit. Darum zeigen die meisten Fotos Aldrin.“
- Quelle, die der `fakten-pruefer` prüfen muss: Apollo Lunar Surface Journal, Apollo 11 Image Library.
- Die Frage passt auch zur empfohlenen Bildunterschrift.

**2. Flug, Bildunterschrift „Der erste von vier Flügen …“ gegen die Hauptfrage (Entdecker).**
- Sie macht die Frage nicht leichter. Aber „erste“ steht direkt über der Falle „Sie waren die **ersten** Ballonfahrten“. Kinder, die nach gleichen Wörtern suchen, werden dorthin gelockt.
- Außerdem klingt es nach „erster Flug überhaupt“. Das widerspricht `surprise` („Schon vor den Wright-Brüdern flogen Menschen …“).
- Vorschlag: „Der erste von vier Flügen **an diesem Tag** im Dezember 1903. …“

**3. Steinwerkzeug, `history-stone_tools:ordnen-1` (Experte), Hinweis 2 gegen die Bildunterschrift.**
- Der Hinweis lautet „Eine Stelle auf der Karte vergleicht zwei dieser Teile direkt.“ Gemeint ist `stimmt-1`.
- Ganz oben steht jetzt aber schon ein direkter Vergleich: „Die Funde aus Kenia sind über eine Million Jahre älter.“ Kenia entspricht dem Teil „erste Steinwerkzeuge“, der zweite Teil des Vergleichs ist kein Ordnen-Teil. Das ist eine Sackgasse, also schwer durch Irreführen statt durch Denken. Leichter wird die Aufgabe nicht.
- Vorschlag für Hinweis 2: „Bei „Stimmt das?“ vergleicht ein Satz zwei dieser Teile direkt. Such ihn.“ (73 Zeichen, nennt die Lösung nicht)
- Die Bildunterschrift kann so bleiben: Satz 2 verhindert die falsche Annahme „das Werkzeug auf dem Foto ist das älteste“, und die Einleitung nennt Kenia.

**4. Idee 1 des Entwurfs, neue Behauptung „Früher war die Cheops-Pyramide außen glatt und weiß“.**
- Mit der Bildunterschrift „Als sie neu war, bedeckten glatte, weiße Steine diese Blöcke“ steht die Lösung wörtlich direkt über der Aufgabe. „Stimmt das?“ läuft auf allen Stufen, das wäre reines Wiederfinden.
- Vorschlag: Entweder Bildunterschrift oder Behauptung, nicht beides. Will Claude die Behauptung, dann bleibt die Bildunterschrift bei Satz 1, und die Behauptung lautet „Die Pyramide sah außen schon immer so rau aus wie heute.“ (stimmt nicht). Die Auflösung erklärt dann die weiße Hülle, und das Foto wird zum Vermuten statt zum Ablesen.

**5. Alter Stand in der Nähe (Kein Bestandsschutz), Hinweise:**
- Flug `:mini` nennt „Motor“ und „Steuerung“, also beide Kernwörter der richtigen Antwort, fast wörtlich (gegen den Pflichtsatz). Vorschlag: „Vorher gab es schon Gleitflugzeuge. Sie hatten nichts, was sie vorwärts schob, und ließen sich schwer lenken. Was war bei den Brüdern neu?“ (138 Zeichen; passt zu keiner falschen Antwort).
- Timbuktu `:mini` nennt „Handelswege“ zur Antwort „… Lernens und Handels“. Vorschlag: „Stell dir eine Stadt vor, in die viele Reisende kommen. Was bringen sie mit? Und was machen Gelehrte dort mit den Büchern?“ (122 Zeichen)

**6. Alter Stand, Auflösungen:** Bei `history-printing` und `history-paper` erklärt `why` die Antwort nicht („Mehr Bücher konnten hergestellt werden …“ und „Papier machte das Aufschreiben … praktischer“). Das gebe ich an die `kinder-redaktion` und Claude weiter.

**7. Alter Stand, Apollo-Hauptfrage:** Nach Kinderlogik ist „Nur Armstrong“ halb richtig, denn Armstrong gehörte ja dazu. Möglicher Ersatz: „Niemand, es flog ohne Menschen“. Weil sich ein Antworttext ändert, muss Claude die gespeicherten Antworten verträglich halten (`retained-answer-wording`). Niedrige Priorität, die Bildunterschrift räumt das ohnehin auf.

#### 4. Lücken
Schreibung, Buchdruck, Pyramiden, Timbuktu, Papier und Flug haben nur die Entdecker-Hauptfrage (gemessen: `moreQuestions` 0, `claims` 0, kein `ordnen`, keine `challenges`). Profi- und Experten-Kinder bekommen dort den Satz „noch nicht“ und spielen Entdecker. Passende Aufgabenarten aus S5, einige mit den neuen Bildern:
- **Timbuktu, zwei Tatsachen verbinden:** „Warum liegen in Timbuktus Bibliotheken Bücher, die in anderen Städten abgeschrieben wurden?“ → Handelswege brachten Bücher (Absatz 1 und Bildunterschrift). Das klappt nur, wenn die Bildunterschrift den anderen Ort nennt, z. B. „… in Gao abgeschrieben, einer anderen Stadt in Mali“. Laut Entwurf stammt das Buch aus Gao.
- **Flug, Fehler finden:** „Lukas sagt: Die Wright-Brüder waren die ersten Menschen in der Luft. Was stimmt nicht?“ (verbindet `surprise` und Titel; noch ein Grund für Befund 2).
- **Papier, Schreibung und Buchdruck, ordnen über Karten:** Tontafeln in Uruk, Papier in China, bewegliche Zeichen in China und Korea, Gutenberg. Die Belege liegen auf den Karten, unter anderem UNESCO zum Jikji.
- **Schreibung, übertragen:** „Eine Mengenliste ist gefunden. Welche Frage kann sie nicht beantworten?“ (Grundlage sind `surprise` und `learning.observe`).
- **Steinwerkzeug, verbinden und schätzen, nur wenn Claude Satz 2 der Bildunterschrift streicht:** „Das Werkzeug auf dem Foto ist fast 2 Millionen Jahre alt. Ist es älter oder jünger als die Funde aus Kenia, und um wie viel ungefähr?“ Dafür braucht das Kind Steckbrief und Bildunterschrift. So wie der Entwurf jetzt ist, nimmt Satz 2 diese Rechnung vorweg. Ich empfehle trotzdem, Satz 2 zu behalten (Befund 3); die Aufgabe ist nur eine Möglichkeit.

#### 5. Unsicher
- Ob Kinder die Bildunterschrift vor „Rate mal!“ überhaupt lesen, kann nur ein echter Kindertest klären. Meine Bewertung von `rate-1` geht davon aus, dass ein Profi-Kind (8 bis 10, liest allein) sie liest; sie steht ja direkt darüber.
- Die Aussage hinter `rate-5` (Armstrong trug fast immer die Kamera) habe ich nicht gegen die Quelle geprüft; das muss der `fakten-pruefer` machen.
- Ob ein geänderter Antworttext bei der Apollo-Hauptfrage alte Pass-Einträge stört, habe ich nicht gemessen.

#### Ideen
1. **Prüfung „Bildtext gegen Antworten“:** Ein Unit-Test meldet, wenn die Bildunterschrift einer Karte zwei oder mehr Antworttexte einer Frage dieser Karte wörtlich enthält, gleich auf welcher Stufe. Anlass ist Apollo `rate-1`: „Neil Armstrong“ und „Buzz Aldrin“ stehen beide wörtlich in der Bildunterschrift. Das lässt sich nicht nur durch Lesen prüfen und kommt bei jeder Bilderrunde mit Personen wieder (Zeitreise, Menschen).
2. **Ratemuster bei Zeitreise-Hauptfragen:** Bei 23 von 34 Geschichtskarten mit Hauptfrage ist die richtige Antwort die einzige längste (gemessen mit `node -e` auf `app/world-catalog.json`). Die meisten anderen Antworten sind Quatsch („Auf dem Mond“, „E-Mails“). Auf Entdecker ist Quatsch erlaubt, aber die Fragen laufen auch in „Kreuz und quer“, und Kinder lernen „nimm die längste“. Vorschlag: Beim Nachrüsten der fehlenden Profi-Fragen (Lücken) bei diesen Karten je eine ähnliche Falle in gleicher Länge mitbauen.

#### Für meine Anleitung
1. **Ort der Bildtexte:** Auf der Wissenskarte steht die Bildunterschrift sichtbar direkt über „Rate mal!“ (vor Häppchen, Steckbrief und „Stimmt das?“), darunter die Urheberzeile. Der Alt-Text ist dort nur für Screenreader da; den Aufklapper „Foto & Quelle“ gibt es nur in Entdecken-Ansichten (`kartenbild.tsx` ohne `creditDisclosure`). Bildtexte, Urheberzeile und Titel sind darum vor allen anderen Kartentexten gegen die Fragen zu lesen. Der Auftrag nannte den Aufklapper, das führte leicht in die Irre.
2. **Welche Frage auf welcher Stufe läuft:** Karten ohne `moreQuestions` und `challenges` spielen auf allen Stufen nur die Entdecker-Hauptfrage (`fragenDerStufe` in `app/kern/karte/karten-daten.ts`). Die erste Frage einer Stufe ist die erste ungesehene in Datenreihenfolge (`ersteFrage`). Damit lässt sich schnell sagen, welche Frage ein Kind zuerst unter einem Bild sieht.

## Entscheidung

Claude, 14.12.2026. Richtig geht vor einfach; wo sich Fakten und Kindersprache widersprechen, wird der richtige Inhalt einfacher gesagt. Wichtig für alle Zeilen ist der Befund des `stufen-pruefer`: Auf der Wissenskarte steht die Bildunterschrift sichtbar direkt über „Rate mal!“, der Alt-Text ist dort nur für Screenreader.

| Text-ID | Fund Fakten | Fund Kinder | Fund Stufen | Entscheidung mit Grund |
|---|---|---|---|---|
| `history-apollo11` alt | stimmt; „Scheibe“ der `kinder-redaktion` überlassen | „trägt vor dem Gesicht eine Scheibe“ klingt nach einer gehaltenen Scheibe | – | **Kinder:** „Sein Helm hat vor dem Gesicht eine goldene, spiegelnde Scheibe.“ Bindet die Scheibe an den Helm. |
| `history-apollo11` caption | stimmt (ALSJ), nur das Jahr nennen | passt | Befund 1: nennt zwei Antworten von `rate-1` (Profi) direkt über der Frage | **Stufen:** „Neil Armstrong machte dieses Foto 1969 auf dem Mond. Er spiegelt sich klein im Helm des anderen Astronauten.“ Das Staunen bleibt, `rate-1` bleibt so schwer wie heute (Armstrong stand schon in der Urheberzeile). Die Ersatzfrage `rate-5` ist damit nicht nötig. |
| `history-apollo11` transformations_de | unvollständig; ALSJ ist der bessere Beleg (unten und an den Seiten beschnitten, oben schwarz ergänzt) | ein Kind kann den schwarzen Himmel für unecht halten | – | **Beide:** „Für die Veröffentlichung hat die NASA das Foto unten und an den Seiten beschnitten und oben um einen schwarzen Streifen ergänzt (Apollo Lunar Surface Journal). Der Himmel auf dem Mond ist auch ohne ihn schwarz.“ und das übliche Ende („Von uns proportional …“). Kein „schmal“: die Breite des Streifens ist nicht belegt. Satz 2 geht zur Nachprüfung an den `fakten-pruefer`. |
| `history-writing` alt | stimmt | Wunsch: „Eine braune, rechteckige Tontafel …“ | – | **Kinder** übernommen, liest sich flüssiger. |
| `history-writing` caption | „über 5000“ nur nach CDLI; die Met datiert jünger, darum „etwa 5000“ | „Tell“ führt in die Irre, zweiter Ort neben Uruk | zwei Orte übereinander | **Alle:** „Eine etwa 5000 Jahre alte Tontafel aus dem Irak. Sie ist nur etwa 6 Zentimeter lang, kleiner als deine Hand.“ |
| `history-writing` transformations_de | fehlt: auf Commons aus einem größeren Foto zugeschnitten | – | – | **Fakten:** „Auf Commons aus einem größeren Foto zugeschnitten.“ vor das übliche Ende. Das Museum wird nirgends genannt, ISAC ist also nichts zu ändern. |
| `history-printing` alt | stimmt | „Bibel“ steht doppelt; sichtbar ist ein Buch | – | **Kinder:** „Ein dickes, aufgeschlagenes Buch liegt schräg auf einem Buchständer.“, Rest bleibt. |
| `history-printing` caption | stimmt (BnF, „vers 1454-1455“) | zweites „um“-Jahr neben „um 1450“ | – | **Kinder:** „Diese Bibel wurde in Gutenbergs Werkstatt gedruckt. Die großen bunten Buchstaben malte man danach mit der Hand.“ Ein Jahr je Karte (Lehre aus den Restbildern). |
| `history-pyramids` alt | stimmt | Satz 1 holpert beim Vorlesen | – | **Kinder:** „Eine riesige Pyramide aus hellbraunen Steinblöcken. Man schaut von einer Ecke aus nach oben.“, Rest bleibt. |
| `history-pyramids` caption | stimmt (Smarthistory, British Museum) | passt | Befund 4: nicht zusammen mit der Behauptung aus Idee 1 des Entwurfs | **Bleibt.** Die Behauptung kommt nicht (siehe Idee 1 des Entwurfs): Die verlinkte Karte `building-giza-pyramids` hat sie schon als `stimmt-1` („… sah früher genauso aus wie heute“). |
| `history-stone_tools` alt | stimmt | passt | kein Befund | **Bleibt.** |
| `history-stone_tools` caption | Satz 2 falsch verkürzt (Nyayanga ist nur etwa 1 Million Jahre älter) | zwei Millionen-Zahlen in zwei Sätzen | Satz 2 lenkt Hinweis 2 von `ordnen-1` in eine Sackgasse | **Fakten und Kinder zusammen:** „Ein Steinwerkzeug aus Tansania, fast 2 Millionen Jahre alt. Die ältesten Werkzeuge aus Kenia sind noch viel älter.“ Satz 2 bleibt, sonst hält das Kind das Foto für den ältesten Fund. |
| `history-stone_tools:ordnen-1` Hinweis 2 (alt) | – | – | Befund 3: „Eine Stelle auf der Karte …“ führt jetzt zuerst zur Bildunterschrift | **Stufen:** „Bei „Stimmt das?“ vergleicht ein Satz zwei dieser Teile direkt. Such ihn.“ Nennt die Lösung nicht. |
| `history-timbuktu` alt | stimmt | kurze Fassung | – | **Kinder:** „Auf beiden sind große Kreise mit vielen Feldern gezeichnet.“ als Satz 2. |
| `history-timbuktu` caption | „1731“ und „Gao“ nur auf Commons; der LOC-Eintrag ist eine andere Handschrift | „stammt aus Mali“ steht schon auf der Karte; 1731 vertretbar | kein Befund | **Fakten, Ausweichfassung:** „Ein altes Buch über den Sternenhimmel, mit der Hand abgeschrieben. Es gehört einer Bibliothek aus Timbuktu.“ Eine Jahreszahl mit nur einer Quelle kommt nicht auf die Karte, und die Karte hat schon „Um 1500“. |
| `history-timbuktu:mini` (alt) | – | – | Befund 5: nennt „Handelswege“ zur Antwort „… Lernens und Handels“ | **Stufen, ohne „Gelehrte“:** „Stell dir eine Stadt vor, in die viele Reisende kommen. Was bringen sie mit? Und was tun die Menschen dort mit den vielen Büchern?“ Nachprüfung durch `kinder-redaktion` und `stufen-pruefer`. |
| `history-paper` alt | stimmt (vier Zeichen, nicht fünf) | kurze Fassung von Satz 2; „Links“ hat zwei Lesarten | – | **Kinder:** „Ein Mann hält einen Rahmen mit Gitter in ein Becken voller Wasser.“ und „Links im Bild stehen zwei Holzeimer.“ |
| `history-paper` caption | stimmt; „Brei“ klingt nach dickem Brei | „Sieb aus Brei“ hat zwei Lesarten; Zahl wie ein Jahr | kein Befund | **Kinder:** „So schöpfte man in China mit einem Sieb Papierbrei aus dem Becken. Das Bild entstand viel später, über 1500 Jahre nach Cai Lun.“ „Papierbrei“ ist das deutsche Wort für den Faserbrei im Wasser. |
| `history-paper` Nachweis | „1600“ falsch, „Ming-Zeit“ nicht belegt | – | – | **Fakten:** `author` „Unbekannt (Bild wohl aus einer Ausgabe des Tiangong Kaiwu, erstmals 1637)“ mit `autor_abweichung_ok` (Grund: Commons-Angaben Ming und 1600 widersprechen dem Buchjahr 1637). Die noch nirgends eingebaute Foto-ID heißt beim Einbau `papermaking-tiangong-kaiwu` statt `papermaking-woodcut-ming`, damit keine unbelegte Zeitangabe in einer festen ID steht. |
| `history-flight` alt | stimmt | „ein Mensch“ wirkt fremd; Satz 1 zu lang | – | **Kinder:** „Altes Schwarz-Weiß-Foto: Ein helles Flugzeug schwebt knapp über dem Sand. Mitten auf dem unteren Flügel liegt der Pilot. Rechts im Bild steht ein Mann und schaut zu.“ |
| `history-flight` caption | „im Dezember“ ungenau (vier Flüge an einem Tag); „von einer Rettungsstation“ falsch verkürzt; Wilbur ist belegt | Daniels steht schon in der Nachweiszeile; Vorschlag B mit Orville und Wilbur | Befund 2: „erste“ steht direkt über der Falle „ersten Ballonfahrten“ und klingt nach „erster Flug überhaupt“ | **Alle zusammen, ohne „erste“:** „Am 17. Dezember 1903 flogen die Wright-Brüder viermal. Hier fliegt Orville, und Wilbur schaut rechts zu.“ Dasselbe Datum wie „Wann?“, kein Daniels, keine Station; die Geschichte der zwei Brüder bleibt. |
| `history-flight` transformations_de | Restaurierung auf Commons wahrscheinlich, Wortlaut nicht gesehen (Commons 429) | – | – | **Vor dem Einbau** bestätigt die `bild-recherche` den Hinweis; stimmt er, kommt „Auf Commons restauriert (Schmutz und Kratzer entfernt).“ vor das übliche Ende. Claude bekam am 14.12.2026 ebenfalls 429. |
| `history-flight:mini` (alt) | – | – | Befund 5: nennt „Motor“ und „Steuerung“ fast wörtlich | **Neu, eigene Fassung:** „Die Brüder übten vorher mit Gleitflugzeugen. Die hatten nichts, was sie nach vorn schob. Was war 1903 neu?“ Der Vorschlag des `stufen-pruefer` („ließen sich schwer lenken“) widerspricht `learning.starter` („So lernten sie, ein Flugzeug zu lenken“). Nachprüfung durch alle drei. |
| „Was ist neu?“ | stimmt | „Foto vom Mond“ hat zwei Lesarten | – | **Kinder:** Satz 2 „Dort spiegelt sich sogar der Fotograf im Helm.“ |

**Nicht übernommen, mit Grund:**
- Stufen-Befund 1, Ersatzfrage `history-apollo11:rate-5`: nicht nötig mit der neuen Bildunterschrift.
- Stufen-Befund 7, Apollo-Hauptfrage „Nur Armstrong“: Die Bildunterschrift räumt das auf; ein neuer Antworttext kostet Verträglichkeitsarbeit (`retained-answer-wording`) ohne Gewinn.
- Fakten, Ort beim Flug: kein Ort in der Bildunterschrift, „Wo?“ nennt ihn schon.
- Stufen-Befund 6 (`why` bei Buchdruck und Papier erklärt nichts) und die Lücken (sechs Karten nur mit der Entdecker-Hauptfrage): ins BACKLOG zum Paket „Experte ehrlich machen“, siehe „Was daraus wurde“.

**Nachprüfung (Runde 2):** Geändert sind alle Bildunterschriften außer der Pyramide, dazu die genannten Alt-Texte, drei Hinweise und „Was ist neu?“. Sie gehen an den Prüfer, dessen Fach berührt ist: Apollo (Unterschrift und Bearbeitung), Schrift, Steinwerkzeug, Timbuktu, Papier (mit Urheber) und Flug an den `fakten-pruefer`; alle geänderten Texte an die `kinder-redaktion`; Apollo-Unterschrift gegen `rate-1`, Flug-Unterschrift gegen die Hauptfrage und die drei Hinweise an den `stufen-pruefer`. Den Restaurierungshinweis beim Flug bestätigt die `bild-recherche`. Ergebnis: Abschnitt „Entscheidung nach Runde 2“.

## Nachprüfung (Runde 2)

Die Berichte der Runde 2 stehen wörtlich hier, sobald sie kommen. Gezählt werden ihre Ideen weiter ab 7 (siehe „Was daraus wurde“).

### Stufen (Runde 2)

Helfer: `stufen-pruefer` (opus / high), 14.12.2026. Bericht wörtlich (Überschrift „Ideen“ als Überschrift gesetzt).

Ich habe keine Dateien geändert. Gelesen habe ich `docs/fehler-nicht-wiederholen.md` ganz (Zeile 1 bis 127) und in /home/user/wunderkompass/docs/entwurf/2026-12-14-bildtexte-zeitreise-z1-pruefung.md die Abschnitte „Stufen“ und „Entscheidung“. Dazu die vier Karten ganz aus `app/world-catalog.json`, ihre `:mini` aus `app/challenge-hints.json` und die Reihenfolge der Abschnitte auf der Karte in `app/kern/karte/wissenskarte.tsx`: „Stimmt das?“ steht in Zeile 287 direkt über „Ordne richtig“ in Zeile 289. Die Längen habe ich mit `node -e` gemessen.

**1. history-apollo11, Bildunterschrift: passt.**
- Für `rate-1` (Profi) schließt die Unterschrift nur „Neil Armstrong“ aus. Das zeigte schon die Urheberzeile zusammen mit einem Foto, das auf dem Mond aufgenommen ist.
- „Des anderen Astronauten“ nennt keinen Namen. Zwischen Collins und Aldrin entscheidet das Kind nur mit Wissen oder mit Häppchen 2, und das steht unter der Frage. „Niemand, alle stiegen aus“ bleibt so schwach wie vorher.
- Die Unterschrift enthält genau einen Antworttext wörtlich. Der geplante Test „Bildtext gegen Antworten“ (Grenze: zwei) bleibt damit grün.
- Hauptfrage (Entdecker): Sie schließt „Nur Armstrong“ aus. Auf Entdecker ist das in Ordnung.
- Länge 108 Zeichen. Gegen `rate-2` bis `rate-4` und `stimmt-1` kein Befund.

**2. history-flight, Bildunterschrift: passt.**
- Weder „erste“ noch „Motor“, „steuer…“ oder „Ballon“ kommt darin vor. „Flogen“ und „fliegt“ passen zu keiner Falle.
- „Viermal“ und die beiden Namen helfen bei keiner Antwort.
- Das Datum ist dasselbe wie im Steckbrief („Wann?“). Ein Widerspruch zu `surprise` ist damit nicht mehr da.

**3. history-flight:mini: passt, eine kleine Verbesserung empfohlen.**
- Der Hinweis nennt weder „Motor“ noch „steuerbar“. Er hat 106 Zeichen, also im erlaubten Bereich, und er stimmt mit `paragraphs` und `learning.starter` überein.
- Die Umschreibung „nichts, was sie nach vorn schob“ führt mit einem Denkschritt zum Motor. Für Entdecker ist das gut, besonders mit einem Elternteil.
- Kleiner Stolperstein: Die Schlussfrage „Was war 1903 neu?“ passt in Kinderlogik zur Falle „Sie waren die **ersten** Ballonfahrten“, denn „neu“ heißt fast „erste“. Wegen genau dieses Wortes wurde „erste“ aus der Unterschrift gestrichen.
- Dazu kommt: Nach `learning.starter` war „lenken“ 1903 nicht neu, die richtige Antwort sagt aber „Motor und steuerbar“.
- Ersatz für Satz 3: „Was bekam ihr Flugzeug 1903 dazu?“
  - Ganzer Hinweis: „Die Brüder übten vorher mit Gleitflugzeugen. Die hatten nichts, was sie nach vorn schob. Was bekam ihr Flugzeug 1903 dazu?“
  - 122 Zeichen, passt zu keiner falschen Antwort.
- Alter Stand (Kein Bestandsschutz): Der Kartentitel „Ein gesteuertes Flugzeug mit Motor“ verrät die Antwort weiter, auf jeder Stufe. Der Hinweis ändert daran nichts. Das gehört zum Paket „Experte ehrlich machen“ oder zu einer neuen Hauptfrage.

**4. history-timbuktu:mini: kleiner Befund.**
- Der Hinweis hat 130 Zeichen und nennt weder „Lernen“ noch „Handel“. Beide Fragen führen je einen Schritt weiter („mitbringen“ zu Handel, „Bücher“ zu Lernen). Für Entdecker ist das gut.
- Aber „Reisende“ trifft wörtlich die Falle „Hier begann die erste Mond**reise**“. Die Unterschrift (Nr. 5) lockt mit „Sternenhimmel“ schon in dieselbe Richtung. Dann zeigen zwei Texte direkt über und neben den Antworten auf dieselbe Falle, gegen den Pflichtsatz „passt nicht zu einer falschen Antwort“.
- „Händler“ ginge nicht, denn das wäre fast wörtlich „Handels“. „Waren“ kann ein Kind beim Lesen als „waren“ lesen.
- Ersatz: „Stell dir eine Stadt vor, in die viele Leute Sachen zum Verkaufen bringen. Und was tun die Menschen dort mit den vielen Büchern?“
  - 128 Zeichen.
  - Durch Absatz 1 der Karte belegt („Reisende brachten Waren …“).
  - Den Wortlaut bitte noch mit der `kinder-redaktion` abstimmen.

**5. history-timbuktu, Bildunterschrift: passt.**
- „Buch“ und „Bibliothek“ schließen nur die Quatsch-Falle „nie Bücher“ aus, „Sternenhimmel“ lockt leicht zu „Mondreise“. Auf Entdecker ist das unkritisch, solange der Hinweis nicht dazukommt (siehe Nr. 4).
- „Lernen“ steht nicht darin. Der Schritt von „Bibliothek“ zu „Zentrum des Lernens“ bleibt ein kleiner Denkschritt.
- Die Karte hat keine `moreQuestions`. Damit spielen alle Stufen nur diese Hauptfrage, also keine weitere Frage betroffen.
- Ob „aus Timbuktu“ (statt „in“) stimmt, gehört zum `fakten-pruefer`.

**6. history-stone_tools: Bildunterschrift passt, Hinweis 2 von `ordnen-1` passt. Experte bleibt fair und wird nicht zu leicht.**
- Bildunterschrift:
  - Kein Ordnen-Teil kommt darin vor.
  - „Noch viel älter“ verhindert, dass ein Kind „fast 2 Millionen“ für die ersten Steinwerkzeuge hält.
  - Gegen Hauptfrage, `rate-1` bis `rate-4` und `stimmt-1` kein Befund.
- Hinweis 2:
  - Er nennt die Lösung nicht und hat 73 Zeichen.
  - Er zeigt auf dieselbe Stelle wie der alte Hinweis, nur ohne die Sackgasse über die Bildunterschrift. „Stimmt das?“ steht direkt über „Ordne richtig“, das Kind findet die Stelle also.
  - Er liefert nur eine von drei nötigen Beziehungen: Werkzeuge vor Feuer.
- Was das Kind danach noch selbst verbinden muss:
  - Dinosaurier vor Werkzeugen: 66 Millionen Jahre stehen nur in `rate-1`, sonst braucht es Wissen.
  - 3,3 Millionen Jahre aus dem Steckbrief.
  - Pyramiden zuletzt: Hinweis 1, „Millionen gegen tausende Jahre“.
- Auf Experte erscheinen Tipps nur auf Wunsch. Die Aufgabe bleibt „zwei Tatsachen verbinden“ und ist kaum leichter als mit dem alten Hinweis, der schon auf `stimmt-1` zielte.

**Unsicher:** Ob Kinder „Was war neu?“ wirklich mit „ersten“ verbinden und „Reisende“ mit „Mondreise“, kann nur Rückmeldung von echten Kindern klären. Ich melde es, weil es dieselbe Art Wortköder ist wie „erste“ in Runde 1.

#### Ideen
1. Der geplante Test „Bildtext gegen Antworten“ (Idee 5 aus Runde 1) sollte auch Hinweise (`:mini`, `hints`) gegen falsche Antworten prüfen, mit Wortstämmen ab 5 Buchstaben, z. B. „Reise“ in „Reisende“ und „Mondreise“.
   - Anlass: Timbuktu-Hinweis Nr. 4. Dieselbe Art Köder fiel in Runde 1 bei „erste“ und „ersten Ballonfahrten“ auf.
   - Nutzen: Ein Kind, das nach gleichen Wörtern sucht, landet nicht bei der Falle. Das lässt sich als Test fassen statt nur durch Lesen.

### Kinder (Runde 2)

Helfer: `kinder-redaktion` (opus / high), 14.12.2026. Bericht wörtlich (die fett gesetzten Schlussteile als Überschriften).

Ich habe `docs/fehler-nicht-wiederholen.md` ganz gelesen (Zeilen 1 bis 127), dazu den Prüfbericht samt Entscheidung, die acht Karten in `app/world-catalog.json`, die Mini-Hinweise in `app/challenge-hints.json`, `app/kern/neuigkeiten.ts` und die Nachbarbilder in `app/world-photos.json` (`wright-flyer-1903`, `neil-armstrong`). Ich habe keine Datei geändert.

**Gesamteindruck: gut.** Fast alles passt. Vor dem Einbau sollten drei Stellen geändert werden: der Timbuktu-Hinweis (Nr. 8), der Flug-Hinweis (Nr. 10) und die Urheberzeile beim Papier (Nr. 9). Bei Nr. 3 und Nr. 10 (Bildunterschrift) schlage ich kleinere Verbesserungen vor.

**1. apollo11 alt:** passt. Der Text ist auf der Karte nur für Screenreader da. Er beschreibt das Aussehen, die Bildunterschrift das Spiegelbild, also steht nichts doppelt.

**2. apollo11 caption:** passt.
- Direkt darunter steht „Foto: Neil A. Armstrong (NASA)“, also zweimal, wer fotografiert hat. Das ist vertretbar: Satz 1 bereitet Satz 2 vor, und die Nachweiszeile ist klein gedruckt.
- „Er“ zeigt eindeutig auf Armstrong. „auf dem Mond“ lässt sich nur als Ort lesen.

**3. apollo11 transformations_de:** Satz 1 passt. Diese Zeile lesen eher Große. „beschnitten“ kennen Kinder von der Hecke, und das passt hier sogar.
- Satz 2 ändern in: „Auch ohne den Streifen ist der Himmel auf dem Mond schwarz.“
- **Grund:** „ohne ihn“ zeigt über die Klammer „(Apollo Lunar Surface Journal)“ hinweg zurück auf „Streifen“. Beim Vorlesen ist „Journal“ das zuletzt gehörte Wort. Wenn das Bezugswort vorne steht, ist sofort klar, was gemeint ist.

**4. writing alt und caption:** passt.
- „Irak“ knüpft an die Einleitung an („im heutigen Irak“).
- „etwa 5000 Jahre“ passt zu „Wann? etwa 3200–3000 v. Chr.“.
- „kleiner als deine Hand“ trifft auch für eine Kinderhand zu.
- Zweimal „etwa“ hintereinander ist hinnehmbar.

**5. printing alt und caption:** passt.
- „Werkstatt“ greift den Titel „Druckwerkstatt“ auf.
- Es gibt keine zweite Jahreszahl, und „Bibel“ ist neutral benannt.

**6. pyramids alt:** passt. „Ecke“ und „oben“ meinen im Bild und an der Pyramide dasselbe.

**7. stone_tools caption und `ordnen-1` Hinweis 2:** beides passt.
- In der Bildunterschrift klingt „alt, ältesten, älter“ beim Vorlesen etwas schwer, ist aber verständlich. Satz 2 schließt sauber an die Einleitung an („die ältesten bekannten Werkzeuge“).
- Der Hinweis führt zu `stimmt-1` (Werkzeuge vor Feuer), und dort steht die richtige Reihenfolge. Er nennt die Lösung nicht und hat etwa 70 Zeichen. „Stimmt das?“ ist derselbe Name, den auch `rate-4` (Rückmeldung zur falschen Antwort) benutzt.

**8. timbuktu:** Alt-Text und Bildunterschrift passen. „mit der Hand abgeschrieben“ ist ein Beispiel zu `learning.starter`, sagt aber nicht dasselbe noch einmal.
- **Mini-Hinweis ändern.** „Reisende“ hat denselben Wortstamm wie die falsche Antwort „Hier begann die erste **Mondreise**“. Kinder, die nach gleichen Wörtern suchen, landen dort. Das verstößt gegen den Pflichtsatz „passt nicht zu einer falschen Antwort“, in der Lesart mit gleichem Wortstamm. „Händler“ wäre kein Ersatz, denn das steht zu nah an der richtigen Antwort („… Handels“).
- Ersatz: „Stell dir eine Stadt vor, in die Leute von weit her kommen. Was bringen sie mit? Und was tun die Menschen dort mit den vielen Büchern?“ (rund 125 Zeichen)
- „Was bringen sie mit?“ führt weiter zum Absatz „Reisende brachten Waren, Nachrichten und Wissen“.

**9. paper:** Alt-Text und Bildunterschrift passen.
- Optional: Im Alt-Text heißt das Gerät „Rahmen mit Gitter“, in der Bildunterschrift „Sieb“. Wer einen Screenreader nutzt, hört beides und denkt vielleicht an zwei Dinge. Möglich wäre: „Ein Mann hält ein eckiges Sieb in ein Becken voller Wasser.“
- **Urheberzeile ändern** in: „Unbekannter Künstler (wohl aus einer Ausgabe des chinesischen Buchs Tiangong Kaiwu, erstmals 1637)“. Gründe:
  - Sichtbar steht „Spätere Darstellung · Unbekannt (…)“. Das liest sich wie „die Darstellung ist unbekannt“.
  - Die übrigen Nachweise schreiben „Unbekannter Künstler“, „Unbekannter Maler“ oder „Unbekannter Fotograf“ (`app/world-photos.json`).
  - „Tiangong Kaiwu“ ist ein fremder Name ohne Erklärung. „des chinesischen Buchs“ erklärt ihn, und „Ausgabe“ ist dann nicht mehr als Geldausgabe zu lesen.
  - Das gestrichene „Bild“ stand schon in der Bildunterschrift („Das Bild entstand …“).
  - Die Zuschreibung bleibt gleich. Den `fakten-pruefer` bitte nur fragen, ob „Künstler“ für einen Holzschnitt aus einem Buch passt; sonst „Unbekannt“ lassen und nur „des chinesischen Buchs“ ergänzen.
- Hinweis: „1637“ ist dann ein zweites Jahr auf der Karte. Es steht aber nur klein im Nachweis und belegt die „über 1500 Jahre“, darum ist das vertretbar.

**10. flight:** Der Alt-Text passt.
- **Bildunterschrift, Satz 2:** „Wilbur schaut rechts zu“ hat zwei Lesarten: Er steht rechts, oder er schaut nach rechts. Ortswörter sollen an „im Bild“ gebunden sein.
  - Ersatz: „Am 17. Dezember 1903 flogen die Wright-Brüder viermal. Hier fliegt Orville. Rechts im Bild schaut Wilbur zu.“
  - Satz 1 passt: ohne „erste“, mit demselben Datum wie bei „Wann?“.
- **Mini-Hinweis ändern.** Drei Gründe:
  - „Die hatten nichts, was sie nach vorn schob“: „Die“ und „sie“ können beim Vorlesen auch die Brüder meinen.
  - „schob“ ist für 5- bis 7-Jährige eine ungewohnte Form.
  - „Was war 1903 neu?“ lädt zur falschen Antwort „Sie waren die **ersten** Ballonfahrten“ ein, denn „neu“ und „die ersten“ heißen für Kinder fast dasselbe.
  - Ersatz: „Die Brüder übten vorher mit Gleitflugzeugen. Ein Gleitflugzeug hat nichts, was es nach vorn schiebt. Was kam 1903 dazu?“ (rund 115 Zeichen)
  - Der Ersatz nennt „Motor“ nicht und passt zu keiner falschen Antwort. Er widerspricht auch `learning.starter` nicht („Gleitflugzeugen ohne Motor … 1903 flogen sie dann mit Motor“).

**11. „Was ist neu?“:** passt.
- „Dort“ zeigt auf „Mondlandung“ und schickt das Kind zur Karte; auf der Neuigkeiten-Seite selbst wird nichts zum Hinschauen versprochen.
- Der Text hat etwa 130 Zeichen in 2 Sätzen.
- Der Nachbareintrag „Vier neue Fotos“ nennt „das Flugzeug“. Das ist die Karte `invention-airplane` mit einem anderen Bild (`wright-flyer-1903`), nicht die Flug-Karte. Doppelt ist also nichts, nur thematisch nah.

**Unsicher**
- Ob „Künstler“ für den Holzschnitt stimmt (siehe Nr. 9), muss der `fakten-pruefer` sagen.
- Ob Wilbur bei 320 px rechts im Bildausschnitt bleibt, muss der `design-pruefer` prüfen. Sonst zeigt „Rechts im Bild“ ins Leere.

#### Ideen
1. **Prüfung „Hinweis gegen falsche Antworten nach Wortstamm“:**
   - **Was:** Ein Unit-Test meldet, wenn ein Mini-Hinweis mit einer falschen Antwort derselben Frage einen Wortstamm ab 5 Buchstaben teilt („Reisende“ und „Mondreise“).
   - **Anlass:** Nr. 8 in dieser Runde. Das ist dieselbe Fehlerart wie beim Clownfisch (Fehlerliste, Abschnitt „Texte“), und durch bloßes Lesen rutscht sie leicht durch.
   - **Nutzen:** Kinder, die nach gleichen Wörtern suchen, werden nicht zur Falle gelockt.

#### Für meine Anleitung
1. Der Absatz „Bildtexte“ sagt, `caption` und `alt_de` stünden im Aufklapper „Foto & Quelle“ untereinander. Auf der Wissenskarte gilt etwas anderes:
   - Die Bildunterschrift steht immer sichtbar direkt über „Rate mal!“, darunter die Urheberzeile.
   - Der Alt-Text ist dort nur für Screenreader da.
   - Den Aufklapper gibt es nur in den Entdecken-Ansichten.
   - Darum: Bildunterschrift und Urheberzeile gemeinsam als ersten sichtbaren Text lesen. Die Urheberzeile beginnt mit dem Kennwort („Spätere Darstellung ·“) und muss sich danach als Person lesen lassen („Unbekannter Künstler“, nicht „Unbekannt“).
2. Im Abschnitt „Fragen und Rückmeldungen“ ergänzen: Hinweise auch auf Bedeutungsnähe zu falschen Antworten lesen, nicht nur auf gleiche Wörter („neu“ neben „die ersten“; Flug-Hinweis, 14.12.2026).

#### Dateien

- /home/user/wunderkompass/docs/entwurf/2026-12-14-bildtexte-zeitreise-z1-pruefung.md
- /home/user/wunderkompass/app/world-catalog.json (history-apollo11, -writing, -printing, -pyramids, -stone_tools, -timbuktu, -paper, -flight)
- /home/user/wunderkompass/app/challenge-hints.json
- /home/user/wunderkompass/app/world-photos.json
- /home/user/wunderkompass/app/kern/karte/karten-daten.ts (Kennwort „Spätere Darstellung“)
- /home/user/wunderkompass/app/kern/neuigkeiten.ts

### Bildnachweis Flug (Runde 2)

Helfer: `bild-recherche` (sonnet / medium), 14.12.2026, Frage nach dem Restaurierungshinweis bei `File:First flight2.jpg`. Bericht wörtlich (die fett gesetzten Schlussteile als Überschriften).

**Ergebnis: wahrscheinlich ja, aber der Wikitext sagt es nicht ausdrücklich.**

Der Wikitext von File:First_flight2.jpg kam über `index.php?action=raw`. Die API gab mehrfach 429, auch nach Pausen. Ich habe nichts geändert und nichts heruntergeladen.

**Wo der Satz steht:** im Feld `|other_versions=` der `{{Information}}`-Vorlage dieser Datei, nicht in `|Description=`. Wörtlich:

„[[Image:Wrightflyer_highres.jpg|thumb|left|75px|Original version]] (unrestored), [[:Image:Wrightflyer.jpg]] (featured). This restoration was created from a new download of the highest resolution Library of Congress file available. Rotated and cropped. Dirt, scratches, stains, and various pigmentation variances corrected. Missing data at lower left corner patched and blended in. Selective filter adjustments (despeckle, unsharp mask). Histogram adjusted."

**Einordnung:**
- Der Satz steht nicht bei einer fremden Datei. Er steht auf der Seite von First flight2.jpg und folgt auf die Verweise auf die unrestaurierte Fassung (Wrightflyer_highres.jpg) und die andere restaurierte (Wrightflyer.jpg).
- „This restoration“ nennt keinen Dateinamen. Dass damit First flight2.jpg gemeint ist, schließe ich aus dem Zusammenhang:
  - Die Datei heißt „Wright First Flight 1903Dec17 (restore 115-OverlayMask).png“ und gehört als „Photo editing mask“ zu dieser Seite.
  - „Rotated and cropped“ passt zu einem eigenen Ausschnitt.
- Darum den Vorspann nur so weit behaupten, wie der Text ihn deckt.
- Ein Fehler wäre nur, falls der Satz die featured-Fassung Wrightflyer.jpg meint. Das lässt sich mit dem Wikitext allein nicht ausschließen.

**Vorschlag für den Vorspann von `transformations_de`** (deckt der Wikitext):
„Auf Commons restauriert (Schmutz, Kratzer und Flecken entfernt, Helligkeit angepasst, gedreht und zugeschnitten).“

Das kürzere Muster „Auf Commons restauriert (Schmutz und Kratzer entfernt).“ wäre auch gedeckt. Der Wikitext nennt zusätzlich „stains“, einen Filter (Despeckle, Unsharp Mask), Histogramm-Anpassung und eine ergänzte Ecke unten links. Wer es genau will, schreibt „Auf Commons restauriert (Schmutz, Kratzer und Flecken entfernt, Ecke unten links ergänzt).“

**Urheber, Lizenz, Quelle laut Wikitext:**
- Lizenz: `{{PD-US-expired}}` in `=={{int:license-header}}==`. Das stimmt mit dem Bildbericht (Zeile 214) überein.
- Urheber: `{{Creator | Wikidata = Q6259960}}`. Ich habe die Wikidata-ID nicht aufgelöst. Gemeint ist John T. Daniels, wie im Bildbericht. Die Wörter für `--nur-pruefen` kommen aus dem Commons-Feld „Artist“. Sie stehen nicht im Wikitext, das Skript prüft sie weiter.
- Quelle: `{{LOC-image|id=ppprs.00626}}`, also Library of Congress, https://www.loc.gov/pictures/resource/ppprs.00626/. Der Nachweis „John T. Daniels (Library of Congress)“ passt. Datum: 1903-12-17.
- Die Orte und Fakten im Bildbericht stimmen mit der englischen Beschreibung überein: Kill Devil Hills, 36,6 m in 12 s um 10:35 Uhr, Orville liegend auf dem unteren Flügel. Wilbur lief nebenher und „just released his hold on the forward upright of the right wing“. Die Warnung, den Mann rechts nicht als Wilbur zu benennen, bleibt richtig.

Am Rand fiel mir auf, dass unter `{{extracted image|Firstflight 2 croped.jpg}}` ein Ausschnitt dieser Datei verlinkt ist. Der Bildbericht nutzt ihn nicht. Das ist unproblematisch.

**Ideen:** keine.

#### Für meine Anleitung
Bei Hinweisen auf Restaurierungen den Rohtext über `index.php?title=File:...&action=raw` holen. Das ging, als die API 429 gab. Auch das Feld `other_versions` lesen, nicht nur `Description`.

### Fakten (Runde 2)

Helfer: `fakten-pruefer` (opus / high), 14.12.2026. Bericht wörtlich (Überschriften eine Stufe tiefer gesetzt, die Hauptüberschrift als fette Zeile).

**Nachprüfung Runde 2, Bildtexte Zeitreise Z1 (fakten-pruefer, 14.12.2026)**

Kurz: Neun der zehn Texte stimmen, vier davon mit Einschränkung. Bei Nr. 3 fehlt etwas: Die Tafel wurde auf Commons nicht nur zugeschnitten, sondern auch um 90° gedreht. Außerdem trägt die Quelle CDLI P005481 nur diese eine Tafel, nicht den Beginn der Schrift in Uruk. Bei Nr. 9 lässt „schaut zu“ Wilbur wie einen bloßen Zuschauer wirken, obwohl er eben noch den Flügel gehalten hatte (Vorschlag unten). Geändert habe ich nichts.

Gelesen habe ich `docs/fehler-nicht-wiederholen.md` ganz (Zeile 1 bis 127), dazu im Prüfbericht die Abschnitte „Fakten“, „Kinder“, „Stufen“ und „Entscheidung“, die sechs Karten ganz in `app/world-catalog.json` und die alten Mini-Hinweise in `app/challenge-hints.json`. Meine Arbeitsdateien liegen in `/tmp/claude-0/s/544560271512/scratchpad/fp-z1r2/`.

---

**1. history-apollo11, caption**
- **Urteil:** stimmt.
- **Beleg:** ALSJ-Bildliste, AS11-40-5903 (https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/images11.html): „Neil is, of course, visible in reflection on Buzz's visor.“ (Zitat aus Runde 1.)
- Nur das Jahr zu nennen ist richtig (siehe Runde 1, 21. Juli UT).
- „Helm“ für das Visier ist kindgerecht und richtig, denn das goldene Visier sitzt am Überhelm.

**2. history-apollo11, transformations_de**
- **Satz 1: stimmt.** ALSJ, „A Brief History of AS11-40-5903“ (https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11-5903history.html): „it was cropped at the bottom and sides, and a black area was added at the top to give the released version visual balance.“ „Streifen“ statt „black area“ passt.
- **Satz 2 („Der Himmel auf dem Mond ist auch ohne ihn schwarz.“): stimmt.**
  - Allgemein: NASA Beginner's Guide to Aeronautics, Moon (https://www.nasa.gov/aeronautics/aeronautics-stem/bga/moon/, gleicher Text bei https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/moon/): „The Moon has no appreciable atmosphere. The sky is always black“.
  - Auf diesem Foto: Ich habe den Scan vom Originalfilm angesehen (Commons `Aldrin_Apollo_11_original.jpg`). Über dem Horizont liegt dort schon ohne Zusatz ein schmaler schwarzer Himmelsstreifen. Laut derselben ALSJ-Seite reichte der Rucksack (OPS) im Original bis an den oberen Bildrand („the top of Buzz's OPS was at the top edge of the field-of-view“).
  - Als Beleg für Satz 2 genügt die NASA-Seite; sie kann bei Bedarf in den Nachweis.

**3. history-writing**
- **caption: stimmt.**
  - CDLI P005481 (https://cdli.mpiwg-berlin.mpg.de/artifacts/5481/json): `"height":"61.0","width":"42.0"`, `"period":"Uruk III (ca. 3200-3000 BC)"`, `"provenience":"Ešnunna (mod. Tell Asmar)"`, Region „Central Mesopotamia“.
  - „Etwa 5000 Jahre“ deckt die Datierung von CDLI (5200 bis 5000 Jahre) und die jüngere der Met (5100 bis 4900 Jahre) ab.
  - Commons sagt ausdrücklich „found in Tell Asmar“; der Ort liegt im Irak.
- **transformations_de-Vorspann: stimmt mit Einschränkung, unvollständig.**
  - Commons-Wikitext (action=raw): „|source=[[:File:Clay accounting ball … - DSC07070.JPG]] |author=* Original: Daderot * Derivative work : Zunkir“.
  - Ich habe das Ausgangsfoto (3840 px) neben den Ausschnitt gelegt. Im Ausgangsfoto steht die Tafel **hochkant** (dritte Tafel von links), im Ausschnitt liegt sie **quer**. Zunkir hat sie also auch um eine Vierteldrehung gedreht, passend zur CDLI-Aufnahme.
  - **Vorschlag:** „Auf Commons aus einem größeren Foto zugeschnitten und um eine Vierteldrehung gedreht. Von uns proportional …“
- **CDLI P005481 als zweite Kartenquelle für „Wann? etwa 3200–3000 v. Chr.“: trägt nur diese Tafel und ihre Zeit, nicht den Beginn der Schrift in Uruk.**
  - Der Datensatz gilt einer Verwaltungstafel (`"genre":"Administrative"`) aus Ešnunna, nicht aus Uruk. Sie belegt: Um 3200 bis 3000 v. Chr. schrieb man in Mesopotamien Zeichen auf Ton, auch für die Verwaltung.
  - Uruk und den Anfang der Schrift belegt sie nicht. CDLI selbst setzt die ältere Stufe früher an: Periodenliste (https://cdli.mpiwg-berlin.mpg.de/periods/3/json): „Uruk IV (ca. 3350-3200 BC)“, danach Uruk III „ca. 3200-3000 BC“.
  - Die Karte sagt nirgends „Beginn“; der `sourceNote` nennt den Anker „ungefähr … keinen einzelnen Erfindungstag“. Darum ist „etwa 3200–3000“ als Zeit früher Tontafeln nicht falsch.
  - **Vorschlag:** CDLI mit einem Label aufnehmen, das sagt, was die Quelle trägt, z. B. „CDLI: Tontafel P005481 aus Ešnunna (Uruk-III-Zeit, um 3200–3000 v. Chr.)“, und nicht als Beleg für „Schrift begann in Uruk um 3200“ verwenden. Siehe Idee 1.

**4. history-stone_tools, caption: stimmt.**
- **„Fast 2 Millionen“:** Commons „Olduvai Gorge, Tanzania, 1.8-2 million years old“; Smithsonian zu einem vergleichbaren Stück „1.8 million years old“ (Runde 1).
- **„Die ältesten Werkzeuge aus Kenia“:** Kartenquelle NHM (https://www.nhm.ac.uk/discover/news/2023/february/oldest-remains-ancient-human-relative-paranthropus-suggest-possible-tool-use.html): „The oldest known tools, dating to around 3.3 million years ago, were unearthed in Lomekwi“ (Runde 1).
- Der Abstand beträgt 1,3 bis 1,5 Millionen Jahre, „noch viel älter“ trifft also zu. Der Satz stimmt mit „Wo? Lomekwi, Kenia“ und der Einleitung überein.

**5. history-stone_tools:ordnen-1, Hinweis 2 neu: stimmt.**
- Die Karte hat genau eine Behauptung, `stimmt-1`: „Steinwerkzeuge gab es schon, bevor jemand Feuer nutzte.“ Sie vergleicht direkt die Teile „Die ersten Steinwerkzeuge entstehen“ und „Frühe Verwandte des Menschen nutzen Feuer“.
- Die Überschrift heißt in der App wirklich „Stimmt das?“ (`app/kern/karte/stimmt-das.tsx`, Zeile 50). `rate-4` verweist schon genauso dorthin („Das steht bei „Stimmt das?“.“).
- Der Hinweis nennt keine Reihenfolge, hat etwa 73 Zeichen und passt zu keiner falschen Ordnung.
- `stimmt-1` selbst ist richtig: Werkzeuge vor 3,3 Millionen Jahren, Feuer frühestens vor etwa 1 bis 1,8 Millionen Jahren (Kartenquellen Smithsonian; nicht neu geöffnet).

**6. history-timbuktu, caption: stimmt mit Einschränkung.**
- **„Buch über den Sternenhimmel“:** Commons-Wikitext: „traité d'astronomie provenant de Gao, Mali“. Im Bild steht dazu „البروج“ (Tierkreis, Runde 1).
- **„Gehört einer Bibliothek aus Timbuktu“:** Commons „Mamma Haidara Memorial Library“, Nr. 2256. HMML (https://hmml.org/collections/repositories/mali/mamma-haidara-library): „City Timbuktu … Repository Mamma Haidara Library“.
- **„Mit der Hand abgeschrieben“:** Dass es eine Handschrift ist, zeigt das Bild selbst. Dass sie *ab*geschrieben ist, belegt nur Commons: „artist = Musa al-Kansûsi (copist)“, wohl nach dem Schild der IMA-Ausstellung 2017. Eine zweite Quelle habe ich wieder nicht gefunden.
- Das Risiko ist gering, denn die Karte sagt in `more` schon „Kopieren und Bewahren brauchten viel Arbeit“. Es ist aber dieselbe Lage wie bei „1731“, das Claude gestrichen hat.
- **Vorschlag:** Wer streng bleiben will, schreibt „Ein altes Buch über den Sternenhimmel, mit der Hand geschrieben.“ Sonst den Satz lassen und im Bericht „‚abgeschrieben‘ nur Commons (copist)“ festhalten.

**7. history-timbuktu:mini neu: stimmt.**
- Der Hinweis behauptet nur, dass viele Reisende kamen und es viele Bücher gab. Beides steht schon auf der Karte („Reisende brachten Waren, Nachrichten und Wissen über Handelswege dorthin“, „Handschriften bewahrten Wissen“).
- Zusätzlicher Beleg, nur als Einstieg: Wikipedia „Timbuktu“, die sich auf Singleton (Libraries & Culture 39, 2004) beruft: „An active trade in books between Timbuktu and other parts of the Islamic world“; „imported through the lively booktrade“.
- Die Kartenquelle UNESCO war gesperrt (403 über curl und WebFetch).
- Beide Fragen führen sachlich richtig zu „Handel“ und „Lernen“. Keines der beiden Wörter steht im Hinweis.
- Nur zur Weitergabe an den `stufen-pruefer`: „Reisende“ hat den Wortstamm von „Mondreise“ (falsche Antwort). Wer nach gleichen Wörtern sucht, kann dorthin gelockt werden.

**8. history-paper, caption und author: stimmt.**
- **Caption:** Kartenquelle Georgia Tech (https://paper.gatech.edu/early-papermaking): „A paper mold, probably a sieve … was used to dip up the fiber slurry from the vat“. Das trägt „schöpfte … mit einem Sieb Papierbrei aus dem Becken“.
- **„Über 1500 Jahre“:** Das Buch erschien 1637, das Bild also frühestens 1637. 1637 − 105 = 1532. Auch gegen Cai Luns Todesjahr 121 bleiben es über 1500 Jahre.
- **author:** Der Wikitext auf Commons nennt weiterhin nur „Ming dynasty woodcut … date=1600“, ohne Buch. Die Zuordnung zum Tiangong Kaiwu bleibt ein Schluss aus dem Bildtitel 蕩料入簾 (Runde 1); „wohl“ sichert das richtig ab. „Erstmals 1637“: Vorwort bei Project Gutenberg Nr. 25273 „崇禎丁丑“ und Golas 2015 (Runde 1).

**9. history-flight, caption: stimmt mit Einschränkung.**
- **„Viermal am 17. Dezember 1903“:** NPS (https://www.nps.gov/wrbr/learn/historyculture/thefirstflight.htm): „The brothers took turns flying three more times that day … the fourth and last of the day“.
- **„Hier fliegt Orville“:** LOC (https://www.loc.gov/item/00652085/?fo=json, `summary`): „Orville Wright at the controls of the machine, lying prone on the lower wing“.
- **„Wilbur schaut rechts zu“:**
  - „Rechts“ stimmt; er steht im Bild rechts.
  - „Schaut zu“ stimmt für diesen Augenblick, verkürzt aber falsch. Laut LOC lief er nebenher und hatte den Flügel eben erst losgelassen: „Wilbur Wright running alongside to balance the machine, has just released his hold on the forward upright of the right wing“. Laut NPS „The flyer moved down the rail as Wilbur steadied the wings“.
  - Auf dem Foto ist er auch im Schritt zu sehen. „Schaut zu“ macht aus dem Helfer einen Zuschauer.
- **Vorschlag:** „Am 17. Dezember 1903 flogen die Wright-Brüder viermal. Hier fliegt Orville. Wilbur rechts hat bis eben den Flügel gehalten.“ Oder kürzer: „… Hier fliegt Orville, und Wilbur ist rechts nebenher gelaufen.“

**10. history-flight:mini neu: stimmt.**
- NPS (dieselbe Seite) belegt die Gleitflüge ohne Motor: Wilbur „It is possible to fly without motors, but not without knowledge and skill.“ Dazu „With over a thousand glides from atop Big Kill Devil Hill“ und „they could now control an aircraft while in flight … But first, the Wrights had to power their aircraft.“
- Die Gleitflugzeuge hatten also keinen eigenen Antrieb (sie glitten vom Hügel) und waren schon lenkbar.
- Darum ist Claudes Fassung richtiger als der Vorschlag des `stufen-pruefer` („ließen sich schwer lenken“). Sie widerspricht weder `learning.starter` („übten lange mit Gleitflugzeugen ohne Motor. So lernten sie, ein Flugzeug zu lenken“) noch `more` („Frühere Gleitversuche halfen dabei, Flügel und Steuerflächen zu verbessern“).
- „Nichts, was sie nach vorn schob“ meint ein Teil am Flugzeug. Dass Helfer beim Start an den Flügelenden mitliefen, macht den Satz nicht falsch.
- Etwa 108 Zeichen. Weder „Motor“ noch „steuerbar“ steht darin, und der Hinweis passt zu keiner falschen Antwort.

---

**Quellenlage:** ALSJ, NASA BGA, CDLI (JSON und Periodenliste), LOC (JSON), NPS, HMML und Georgia Tech habe ich selbst gelesen. Die Commons-Wikitexte gingen über `action=raw` (die API gab 429). Gesperrt waren UNESCO whc, LOC-Sammlungsseiten und Britannica (403 über curl und WebFetch), der Met-Essay (429) sowie Wayback und archive.org (429 oder Abbruch).

**Nicht geprüft:**
- Met-Essay „The Origins of Writing“ (429): Was die Kartenquelle über den Beginn in Uruk sagt, bleibt offen.
- UNESCO-Seite zu Timbuktu (403).
- Ein Scan der Tiangong-Kaiwu-Ausgabe von 1637 zum Bildvergleich (die Commons- und Wikisource-Suche war überlastet).

#### Ideen
1. **history-writing, „Wann?“ ehrlich machen:** Nach CDLI beginnen die Tafeln aus Uruk schon in der Stufe Uruk IV, um 3350 bis 3200 v. Chr. (https://cdli.mpiwg-berlin.mpg.de/periods/3/json). Möglich wäre „vor über 5000 Jahren, die ältesten Tafeln um 3300 v. Chr.“. Vorher den Met-Essay lesen, sobald er nicht mehr 429 meldet. Nutzen: Die Zeitleiste zeigt dann nicht die zweite Stufe als Anfang.
2. **Flug, Teamarbeit sichtbar machen:** Steht der Satz zu Wilbur wie in Vorschlag 9 da, passt eine spätere Profi-Frage „Warum lief Wilbur neben dem Flugzeug her?“ (Antwort: Er hielt den Flügel gerade, LOC). Sie verbindet Bild und Text zu einer Denkfrage.

#### Für meine Anleitung
1. **Commons „Derivative work“:** Ausschnitt und Ausgangsfoto nebeneinander legen und dabei nicht nur auf den Zuschnitt, sondern auch auf Drehen, Spiegeln und Farbe achten. Der Wikitext geht über `commons.wikimedia.org/w/index.php?title=File:<Name>&action=raw` (dort kein 429), die Bilder über `Special:FilePath/<Name>?width=<px>`. Anlass: Tontafel Z1, gedreht, ohne dass der Nachweis es sagte.
2. **Gesperrt am 14.12.2026:** whc.unesco.org, loc.gov/collections, britannica.com (403 auf beiden Wegen) und web.archive.org (WebFetch verweigert, curl 429). Ersatz: Wikipedia per curl mit `action=raw`, nur als Wegweiser zur dort zitierten Fachquelle; für LOC-Einzelobjekte geht `loc.gov/item/<id>/?fo=json`.

## Entscheidung nach Runde 2

Alle vier Berichte der Runde 2 liegen vor (Stufen, Kinder, Bildnachweis, Fakten). Eine dritte Runde gibt es nicht (Kurzbefehl `/textrunde`, Schritt 6). Claude entscheidet. Wo eine Fassung aus zwei Vorschlägen zusammengesetzt ist, steht das dabei. Diese Texte kommen in den Zeitreise-PR.

| Text-ID | Fund Fakten (R2) | Fund Kinder (R2) | Fund Stufen (R2) | Entscheidung |
|---|---|---|---|---|
| history-apollo11, caption | stimmt | passt | passt, gegen `rate-1` fair | bleibt: „Neil Armstrong machte dieses Foto 1969 auf dem Mond. Er spiegelt sich klein im Helm des anderen Astronauten.“ |
| history-apollo11, transformations_de | beide Sätze stimmen (ALSJ, NASA) | Satz 2 umstellen | – | Satz 2 nach Kinder: „Auch ohne den Streifen ist der Himmel auf dem Mond schwarz.“ |
| history-writing, caption | stimmt (CDLI: 61 × 42 mm, Uruk III, Tell Asmar) | passt | – | bleibt |
| history-writing, transformations_de | unvollständig: auch um 90° gedreht | – | – | Vorspann nach Fakten: „Auf Commons aus einem größeren Foto zugeschnitten und um eine Vierteldrehung gedreht.“ |
| history-writing, zweite Quelle | CDLI trägt nur diese Tafel und ihre Zeit, nicht den Beginn in Uruk | – | – | CDLI kommt mit dem Label nach Fakten auf die Karte: „CDLI: Tontafel P005481 aus Ešnunna (Uruk-III-Zeit, um 3200–3000 v. Chr.)“. „Wann?“ bleibt im Zeitreise-PR unverändert (Idee 9) |
| history-stone_tools, caption und `ordnen-1` Hinweis 2 | stimmen | passen | passen, Experte bleibt fair | bleiben |
| history-timbuktu, caption | „abgeschrieben“ belegt nur Commons („copist“) | passt | passt | streng wie bei „1731“: „Ein altes Buch über den Sternenhimmel, mit der Hand geschrieben. Es gehört einer Bibliothek aus Timbuktu.“ |
| history-timbuktu, mini | stimmt; „Reisende“ hat den Stamm von „Mondreise“ | „Leute von weit her“ statt „Reisende“ | „Reisende“ lockt zu „Mondreise“; Vorschlag „Sachen zum Verkaufen“ | aus Kinder und Stufen zusammengesetzt, kurze Sätze: „Stell dir eine Stadt vor, in die Leute von weit her kommen. Sie bringen Sachen zum Verkaufen mit. Was tun die Menschen dort mit den vielen Büchern?“ (Begründung unten) |
| history-paper, caption | stimmt (Georgia Tech; über 1500 Jahre) | passt | – | bleibt |
| history-paper, author | stimmt, „wohl“ sichert ab | „Unbekannter Künstler“, „des chinesischen Buchs“ | – | nach Kinder: „Unbekannter Künstler (wohl aus einer Ausgabe des chinesischen Buchs Tiangong Kaiwu, erstmals 1637)“, mit `autor_abweichung_ok` |
| history-paper, alt | – | „eckiges Sieb“ statt „Rahmen mit Gitter“ (freiwillig) | – | übernommen, passt zum Wort „Sieb“ in der Unterschrift: „… Ein Mann hält ein eckiges Sieb in ein Becken voller Wasser. Links im Bild stehen zwei Holzeimer.“ |
| history-flight, caption | „schaut zu“ macht aus dem Helfer einen Zuschauer (LOC: lief nebenher, hielt eben noch den Flügel) | zwei kurze Sätze statt „und“ | passt | aus Fakten und Kinder: „Am 17. Dezember 1903 flogen die Wright-Brüder viermal. Hier fliegt Orville. Rechts ist Wilbur: Er hat eben noch den Flügel gehalten.“ |
| history-flight, mini | stimmt (NPS: Gleitflüge ohne Antrieb, schon lenkbar) | Satz 2 allgemein, „Was kam dazu?“ | Satz 3: „Was bekam ihr Flugzeug 1903 dazu?“ | aus Kinder (Satz 2) und Stufen (Satz 3): „Die Brüder übten vorher mit Gleitflugzeugen. Ein Gleitflugzeug hat nichts, was es nach vorn schiebt. Was bekam ihr Flugzeug 1903 dazu?“ |
| history-flight, transformations_de | – | – | – | Vorspann nach `bild-recherche`, genau wie der Wikitext ihn deckt: „Auf Commons restauriert (Schmutz, Kratzer und Flecken entfernt, Ecke unten links ergänzt, gedreht und zugeschnitten).“ |

**Wilbur rechts im Bild:** Der Bildbericht Z1 riet, den Mann rechts nicht als Wilbur zu benennen, und die `bild-recherche` hielt das in Runde 2 für richtig. Die Library of Congress benennt ihn aber in der Beschreibung genau dieses Fotos ausdrücklich: „Wilbur Wright running alongside to balance the machine, has just released his hold on the forward upright of the right wing“ (`loc.gov/item/00652085`, gelesen vom `fakten-pruefer` in beiden Runden), und der National Park Service schreibt dasselbe. Darum wird Wilbur genannt; die Warnung im Bildbericht ist damit überholt.

**„Büchern“ im Timbuktu-Hinweis:** Das Wort steckt im Stamm der falschen Antwort „Dort gab es nie Bücher.“. Der Hinweis widerspricht dieser Antwort aber, er stützt sie nicht. Anders war es bei „Reisende“ und „Mondreise“: Dort passt das Wort zur falschen Antwort. Alle drei Prüfer ließen „vielen Büchern“ in Runde 2 stehen. Die geplante Prüfung der Hinweise gegen falsche Antworten nach Wortstamm (Ideen 7 und 8) trifft diesen Fall. Sie bekommt darum eine Ausnahmenliste mit Grund, und dieser Hinweis steht als erster Eintrag darin.

**Auf der Karte gefunden, nicht Teil dieser Runde:** Der Titel der Flug-Karte „Ein gesteuertes Flugzeug mit Motor“ verrät die Antwort der Hauptfrage („Sie waren mit Motor und steuerbar“; `stufen-pruefer`, Runde 2). Er kommt ins BACKLOG zum Paket „Experte ehrlich machen“ (siehe „Was daraus wurde“).

**Offen nach zwei Runden:** nichts, was den Einbau aufhält. Ob „Wann?“ bei der Schrift-Karte früher beginnen sollte (Uruk IV, um 3350 bis 3200 v. Chr.), klärt erst der Met-Essay; bis dahin bleibt die Zeitangabe, wie sie ist (Idee 9, BACKLOG).

## Nachtrag beim Einbau

Claude, 14.12.2026, zwei kleine Angleichungen an die Entscheidung nach Runde 2, ohne neue Aussage:

- `history-flight`, alt: Satz 3 heißt jetzt „Rechts im Bild sieht man einen Mann.“ statt „… steht ein Mann und schaut zu.“ Grund: derselbe Fakten-Fund wie bei der Bildunterschrift (Wilbur ist kein Zuschauer, LOC).
- `history-timbuktu`, author: ohne „1731“, also „Marie-Lan Nguyen (Foto); Handschrift von Musa al-Kansûsi, Mamma-Haidara-Bibliothek“. Grund: Die Urheberzeile steht sichtbar unter der Bildunterschrift, und eine Jahreszahl mit nur einer Quelle kommt nicht auf die Karte (Entscheidung, Runde 1).
- Die Vorspänne der Bildnachweise (Apollo, Schrift, Flug) setzt jetzt das Feld `commons_bearbeitung` des Einbau-Skripts, nicht mehr eine Nacharbeit von Hand. Vorschlagsdatei: `docs/bilder/zeitreise-z1-2026-12-14.json`.

## Was daraus wurde

Gezählt über die drei Berichte: Ideen 1 und 2 aus „Fakten“, 3 und 4 aus „Kinder“, 5 und 6 aus „Stufen“; ebenso „Für meine Anleitung“ 1 bis 6. Runde 2 zählt in der Reihenfolge ihrer Abschnitte weiter: Ideen 7 (Stufen), 8 (Kinder), 9 und 10 (Fakten); „Für meine Anleitung“ 7 und 8 (Kinder), 9 (Bildnachweis), 10 und 11 (Fakten). Was „im Zeitreise-PR“ heißt, kommt mit dem Einbau der Bilder nach PR #156.

- Idee 1 (Vermerk im Pariser Exemplar): übernommen in `BACKLOG.md`: „Vermerk von 1456“ (Kandidat für eine Profi-Frage beim Buchdruck).
- Idee 2 (Zeitangabe der Schrift-Karte): im Zeitreise-PR; CDLI P005481 kommt als zweite Quelle auf die Karte, sie datiert die Tafel wie die Karte auf 3200 bis 3000 v. Chr.
- Idee 3 (eine Regel für Zeitangaben in Bildtexten): im Zeitreise-PR als Satz in die Anleitung des `karten-autor`.
- Idee 4 („Stimmt das?“ zum Spiegelbild): nicht übernommen; die neue Bildunterschrift sagt es direkt über der Frage.
- Idee 5 (Prüfung „Bildtext gegen Antworten“): im Zeitreise-PR als Unit-Test.
- Idee 6 (längste Antwort bei Geschichtskarten): übernommen in `BACKLOG.md`: „23 von 34“ (Paket „Experte ehrlich machen“).
- Idee 7 (Runde 2, Stufen: Hinweise gegen falsche Antworten): offen, kommt mit Idee 5 in den Zeitreise-PR.
- Idee 8 (Runde 2, Kinder: Wortstamm im Hinweis): offen, gleiche Prüfung wie Idee 7.
- „Für meine Anleitung“ 1 und 2 (`fakten-pruefer`), 3 und 4 (`kinder-redaktion`), 5 und 6 (`stufen-pruefer`): im Zeitreise-PR in die jeweilige Anleitung.
- „Für meine Anleitung“ 7 und 8 (Runde 2, Kinder): im Zeitreise-PR in die Anleitung der `kinder-redaktion`.
- „Für meine Anleitung“ 9 (Runde 2, Bildnachweis: Rohtext über `action=raw`, Feld `other_versions`): im Zeitreise-PR in die Anleitung der `bild-recherche`.
- Idee 9 (Runde 2, Fakten: „Wann?“ der Schrift-Karte ab Uruk IV): übernommen in `BACKLOG.md`: „Uruk IV“ (erst nach dem Met-Essay, mit Blick auf Zeitleiste und Spiele).
- Idee 10 (Runde 2, Fakten: Profi-Frage zu Wilbur): übernommen in `BACKLOG.md`: „Warum lief Wilbur“ (Paket „Experte ehrlich machen“, zusammen mit dem verräterischen Kartentitel).
- „Für meine Anleitung“ 10 und 11 (Runde 2, Fakten: Ausschnitt gegen Ausgangsfoto auch auf Drehen prüfen; Ersatzwege bei gesperrten Seiten): im Zeitreise-PR in die Anleitung des `fakten-pruefer`, von 11 nur die Ersatzwege, nicht die Liste der heute gesperrten Seiten.

## Nachtrag nach der Design-Prüfung (Runde 3, nur Apollo 11)

Claude, 14.12.2026, 21:30 Uhr. Laut [Design-Prüfung](2026-12-14-zeitreise-z1-designpruefung.md), Befund 3, ist Armstrongs Spiegelbild im Helm im Kartenkopf nur 2 × 5 CSS-px groß (ab 768 px 3 × 7). Auch am iPhone ist es nur ein heller Punkt. Satz 2 der Bildunterschrift und der Satz in „Was ist neu?“ schicken das Kind also auf eine Suche ohne Ziel. Ersetzt werden sie durch etwas, das man wirklich sieht: die Fußspuren im Staub. Der Alt-Text nennt sie schon, das Foto zeigt sie groß im Vordergrund. Der Satz verrät keine Antwort, weder der Startfrage („Wer gehörte zum Apollo-11-Team im Raumschiff?“) noch von `rate-1` noch von „Stimmt das?“ („Armstrong und Aldrin blieben weniger als einen Tag auf dem Mond.“). Satz 1 bleibt, denn er räumt Stufen-Befund 7 auf („Nur Armstrong“).

Vorschlag zur Prüfung (nur Fakten und Kinder; Stufen ist nicht berührt, weil keine Frage, Antwort oder Hinweis wechselt):

- **`aldrin-apollo-11`, caption (alt):** „Neil Armstrong machte dieses Foto 1969 auf dem Mond. Er spiegelt sich klein im Helm des anderen Astronauten.“
- **caption (neu):** „Neil Armstrong machte dieses Foto 1969 auf dem Mond. Weil dort kein Wind weht, bleiben die Fußspuren im Staub sehr lange.“
- **„Was ist neu?“, `zeitreise-bilder` (alt):** „Acht Karten der Zeitreise haben jetzt Bilder, vom Steinwerkzeug bis zur Mondlandung. Dort spiegelt sich sogar der Fotograf im Helm.“
- **„Was ist neu?“ (neu):** „Acht Karten der Zeitreise haben jetzt Bilder, vom Steinwerkzeug bis zur Mondlandung. Dort sieht man sogar Fußspuren im Mondstaub.“

Zu prüfen ist die Aussage „kein Wind, darum bleiben Fußspuren sehr lange“: Gibt es eine verlässliche Quelle (z. B. NASA)? Ist „sehr lange“ richtig oder zu vage, und wäre eine Zahl besser und belegt? Sind auf diesem Foto wirklich Fußspuren der Astronauten zu sehen?

### Kinder (Runde 3)

Helfer: `kinder-redaktion` (opus / high), 14.12.2026. Bericht wörtlich.

**Gesamteindruck: geht so.** Der Tausch ist richtig. Die Fußspuren sind wirklich zu sehen: Ich habe mir `public/world/history/aldrin-apollo-11-640.webp` angesehen. Unten links liegen mehrere Abdrücke mit Rillen, gut zu erkennen. „Groß“ sind sie aber nicht, eher deutlich. Der Text in „Was ist neu?“ passt. In der Bildunterschrift verliert Satz 1 seine Aufgabe, sobald „des anderen Astronauten“ fehlt.

**1. Bildunterschrift `aldrin-apollo-11` (`caption`): Fund (vor dem Einbau beheben)**

- **Satz 1 räumt „Nur Armstrong“ nicht mehr auf, er lockt eher dorthin.** Lesart eines Kindes: Unter dem Bild eines einzelnen Astronauten steht „Neil Armstrong machte dieses Foto“. Direkt darunter steht in der Nachweiszeile noch einmal „Neil A. Armstrong (NASA)“. Ein 5- bis 7-Jähriges liest einen Namen unter einem Personenbild als „das ist er“. Dass der Fotograf nicht im Bild ist, muss es selbst folgern. Darunter steht die Frage „Wer gehörte zum Apollo-11-Team im Raumschiff?“, und das Bild scheint „Nur Armstrong“ zu bestätigen. Bisher hat erst „des anderen Astronauten“ klar gemacht, dass es zwei Menschen waren (Stufen-Prüfung, Zeilen 388, 436 und 541 im Bericht). Ohne diese Worte gehört der Fotograf auch nicht mehr zur Aussage und doppelt nur die Nachweiszeile.
- **Der Weil-Satz** hat 12 Wörter und ist nicht verschachtelt. Mit Vorlesen geht er. Für Kinder, die allein lesen, kommt aber erst der Grund und dann die Sache, und das bremst.
- **„bleiben … sehr lange“** hat denselben Wortstamm und dieselbe Bedeutung wie `stimmt-1`: „Armstrong und Aldrin **blieben** weniger als einen Tag auf dem Mond.“ Ein Kind, das nur überfliegt, liest „bleiben sehr lange auf dem Mond“ und neigt zu „stimmt nicht“. Dazu ist „sehr lange“ unscharf (das sieht der Fakten-Prüfer an).
- **Doppelt mit dem Alt-Text:** Es gibt keine 3 Wörter in Folge, die gleich sind. In der Bedeutung doppelt es sich aber („Fußspuren im Staub … sehr lange“ gegen „Im Staub sieht man Fußspuren und seinen langen Schatten“). Das fällt dort auf, wo `caption` und `alt_de` im Aufklapper „Foto & Quelle“ untereinander stehen. Das gilt hier für das Entdecken-Paar „Mond & Zeitreise“ (`app/discovery-central.tsx` mit `DiscoveryTopicMedia`) und für die Tagesentdeckung (`app/discovery-daily.tsx`).
- Gegen die Karte gibt es keine 4 Wörter in Folge, die gleich sind („Eagle auf dem Mond“ und „Tag auf dem Mond“ unterscheiden sich vom ersten Wort an). Auch der Hinweis von `rate-1` passt nicht zu einer falschen Antwort.

**Vorschlag `caption`** (121 Zeichen, zwei Sätze mit je 9 Wörtern, ohne Komma):
„Neil Armstrong fotografierte 1969 den anderen Astronauten auf dem Mond. Dort pustet kein Wind die Fußspuren im Staub weg.“

- „Den anderen Astronauten“ ohne Namen hat die Stufen-Prüfung schon freigegeben, und `rate-1` bleibt eine Denkfrage.
- „pustet … weg“ kennen Kinder. Es behauptet keine Dauer und kommt nicht mit „blieben“ in `stimmt-1` in Konflikt.
- „Dort“ zeigt eindeutig auf „auf dem Mond“.
- Prüfung: keine 3 Wörter in Folge wie im Alt-Text, keine 4 wie in der Karte.

**Dazu `alt_de`, letzter Satz** (gegen das Doppeln in „Foto & Quelle“), aus „Im Staub sieht man Fußspuren und seinen langen Schatten.“ wird
„Auch sein langer Schatten ist zu sehen.“

Das ist ein kurzer Satz ohne Ortswort. Wer einen Screenreader nutzt, hört die Fußspuren trotzdem, denn die sichtbare Bildunterschrift wird mitgelesen.

Wenn es kleiner bleiben soll, mindestens Satz 2 so: „Dort weht kein Wind. Darum bleiben die Fußspuren im Staub lange erhalten.“ Dann bleibt aber der Fund zu Satz 1 offen.

**2. „Was ist neu?“, `zeitreise-bilder`: passt**

- Der Text hat 129 Zeichen und 2 Sätze.
- „Dort“ lässt zwei Lesarten zu: bei der Mondlandung oder in den acht Karten. Beide sind richtig, und „Mondstaub“ macht das Ziel eindeutig.
- Der Text fordert nicht auf, hier auf der Seite hinzuschauen. „Dort sieht man“ zeigt weg zur Karte, und das Symbol `lupe` verspricht nichts.
- Bei den Titeln und Texten oben nebeneinander gibt es nichts Doppeltes.
- Wenn ihr wollt, geht es noch klarer: „Auf dem Foto vom Mond siehst du sogar Fußspuren im Staub.“ (zusammen 142 Zeichen). Nötig ist das nicht.

**3. Spiegelbild weg, Fußspuren rein: passt**

- Das Spiegelbild ist schon im Bild mit 640 px nur ein winziger Fleck. Dass es wegfällt, ist richtig.
- Die Abdrücke sind sicher zu sehen, im Bericht besser „deutlich“ als „groß“ schreiben.
- Ein Wort, das Kinder anders kennen könnten: Kleine erwarten bei „Fußspuren“ vielleicht die Form eines Fußes mit Zehen. Hier sind es Stiefelsohlen mit Rillen. Das ist kein Fehler, nur zur Kenntnis. „Stiefelspuren“ wäre genauer, liest sich aber schwerer.

**Unsicher**
- Ob „kein Wind, darum bleiben Spuren lange“ belegt ist und ob die Karte dafür schon eine Quelle hat (Pflichtsatz „Jede Aussage hat eine Quelle“), prüft der Fakten-Prüfer. Mein Vorschlag mit „pustet weg“ braucht nur den Beleg „kein Wind auf dem Mond“.
- Wie groß die Abdrücke im Kartenkopf am Handy in CSS-px sind, habe ich nicht gemessen. Ich habe nur das Bild mit 640 px angesehen.

**Für meine Anleitung**
1. Das Beispiel „(Armstrong im Helm)“ in „Wo die Texte liegen“ ist mit diesem Tausch veraltet. Vorschlag: „(Armstrong fotografiert den anderen Astronauten)“. Dazu der Satz: „Ein Name unter dem Bild einer Person gilt für Kinder als ‚das ist er‘, besonders wenn die Nachweiszeile ihn wiederholt. Ist der Fotograf nicht im Bild, muss die `caption` das ausdrücklich sagen.“
2. Behauptet ein Text, was man im Bild sieht („sieht man“, „spiegelt sich“), sieh dir das Bild selbst an (`public/…/<id>-320.webp` oder `-640.webp` mit Read). Die Größe am Handy misst der `design-pruefer`.

**Ideen**
1. **Satz-Check „sieht man“ in Bildtexten.** In `app/world-photos.json` und `app/kern/neuigkeiten.ts` alle Sätze mit „sieht man“, „siehst du“ oder „spiegelt“ suchen und je einmal mit dem `design-pruefer` gegen die Größe im Kartenkopf halten. Nutzen: Kein Kind sucht mehr etwas, das am Handy nur ein Punkt ist. Anlass: das Helm-Spiegelbild, 2 × 5 px.
2. **Lesbarkeits-Check für Bildunterschriften.** Bildunterschriften mit einem Nebensatz am Anfang („Weil …,“ oder „Als …,“) suchen und als zwei Hauptsätze in der Reihenfolge „Sache, dann Grund“ umschreiben. Nutzen: Die Bildunterschrift ist der erste Text, den Kinder ab 8 allein lesen. Anlass: der Weil-Satz hier. Wie oft das sonst vorkommt, habe ich nicht gezählt.

Gelesen: `docs/fehler-nicht-wiederholen.md` (ganz), `.claude/agents/kinder-redaktion.md`, `docs/entwurf/2026-12-14-bildtexte-zeitreise-z1-pruefung.md` (Runde 3 und die Stufen-Stellen zu „Nur Armstrong“), `app/world-catalog.json` (`history-apollo11`), `app/world-photos.json` (`aldrin-apollo-11`), `app/kern/neuigkeiten.ts`, `app/challenge-hints.json`, `app/discovery-topic-media.tsx`.

### Fakten (Runde 3)

Helfer: `fakten-pruefer` (opus / high), 14.12.2026. Bericht wörtlich.

**1. Bildunterschrift `aldrin-apollo-11`, Satz 2: „Weil dort kein Wind weht, bleiben die Fußspuren im Staub sehr lange.“**

- **Urteil:** Der Satz stimmt, mit einer Einschränkung zum Wortlaut.
- **Beleg für den Grund:** NASA Science, „Weather on the Moon“ (https://science.nasa.gov/moon/weather-on-the-moon/): „The Moon's exosphere is much too thin to produce weather as we know it on Earth.“ Dort steht auch: „On the Moon, snow does not fall. Thunder never rolls.“ Wind kann die Spuren also nicht verwischen.
- **Beleg für „sehr lange“:**
  - NASA SVS 4185 (https://svs.gsfc.nasa.gov/4185) zur Aufnahme der Sonde LRO von 2011, 42 Jahre nach der Landung: „The trails of disturbed regolith created by the astronauts' boots are still clearly visible“.
  - LROC/ASU (https://www.lroc.asu.edu/images/484) beschreibt die Pfade als „dark paths around the Lunar Module“. Der Abgasstrahl beim Rückstart hat die Spuren am Landeplatz also nicht ganz ausgelöscht.
- **Keine Zahl „Millionen Jahre“:** Diese Angabe ist veraltet. NASA, Pressemitteilung 16-33 vom 13.10.2016 (https://www.nasa.gov/news-release/earths-moon-hit-by-surprising-number-of-meteoroids/), zitiert Robinson: „the Apollo astronaut tracks will be gone in tens of thousands of years rather than millions“. Kleine Einschläge wälzen die obersten Zentimeter um, „99 percent of the surface would be overturned … after about 81,000 years“. Belegbar wäre nur „viele tausend Jahre“. „Sehr lange“ ist richtig, genau genug und sicherer als jede Zahl. Es behauptet weder „für immer“ noch „Millionen“.
- **Fund (Lockgefahr):** „bleiben … sehr lange“ klingt fast wie der Satz aus „Stimmt das?“: „Armstrong und Aldrin **blieben weniger als einen Tag** auf dem Mond“ (wahr). Rate-4 sagt außerdem „Auf dem Mond blieben sie fast einen Tag“. Ein Kind, das nur überfliegt, verbindet „bleiben sehr lange“ leicht mit den Astronauten und tippt dann „stimmt nicht“. Der Test `bildtext-hinweise` sieht das nicht, denn er vergleicht nur mit falschen Antworten von Auswahlfragen.
- **Vorschlag (genauer Wortlaut):** „Neil Armstrong machte dieses Foto 1969 auf dem Mond. Weil dort kein Wind weht, sieht man die Fußspuren im Staub noch sehr lange.“
  - Der Satz hat kein „bleiben“ mehr und schickt das Kind zum Hinsehen.
  - Andere Fassung, die ganz ohne Zeitangabe auskommt: „… Weil dort kein Wind weht, verwehen die Fußspuren im Staub nicht.“ Ob Kinder „verwehen“ kennen, sollte die `kinder-redaktion` prüfen.
- **Quelle eintragen:** Die drei Kartenquellen tragen diesen Satz nicht. Damit „jede Aussage hat eine Quelle“ erfüllt ist, gehören NASA „Weather on the Moon“ und NASA SVS 4185 in den Bildeintrag (`docs/bilder/zeitreise-z1-2026-12-14.json`) bzw. in den Prüfbericht.
- **Hinweis „kein Wind“:** NASA nennt den Sonnenwind ausdrücklich „wind“, mit Anführungszeichen. Für 5- bis 10-Jährige ist „kein Wind“ trotzdem richtig. Bekommt eine Mondkarte später den Sonnenwind, sollte man das dort auflösen. Heute steht „Sonnenwind“ in keiner Karte (grep in `app/world-catalog.json`).

**2. Zeigt das Foto Fußspuren der Astronauten?**

- **Urteil:** Ja. Ich habe `public/world/history/aldrin-apollo-11-960.webp` selbst angesehen.
- **Was man sieht:** Unten links und unten in der Mitte sind mehrere Stiefelabdrücke mit Querrillen im Vordergrund. Neben Aldrins rechtem Stiefel liegt ein frischer Abdruck.
- **Was das Journal sagt:** Das Apollo Lunar Surface Journal schreibt bei AS11-40-5903 nichts von Fußspuren (https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/images11.html#5903). Dort steht nur: „He is moving his right foot forward, as can be seen by the mound of dirt building up in front of the toe of that boot“. Die Nachbarbilder 5874 und 5875 nennen dagegen „well-defined footprints in the foreground“. Für 5903 ist der Beleg also das Bild selbst, zusammen mit dem Alt-Text.
- **Wer die Spuren machte, ist nicht belegt.** Satz und Alt-Text behaupten das auch nicht, so passt es.
- **Einschränkung zur Größe:** Laut Design-Prüfung ist das Bild im Kartenkopf 232 CSS-px breit (ab 768 px 332). Die Abdrücke werden dort nur etwa 15 × 10 bis 27 × 15 CSS-px groß. Auf 240 px verkleinert sind sie als gestreifte Flecken zu erkennen, aber nicht „groß“. Ob das für „sieht man“ reicht, sollte der `design-pruefer` an einem echten Bildschirmfoto bestätigen.

**3. „Was ist neu?“, `zeitreise-bilder`: „Acht Karten der Zeitreise haben jetzt Bilder, vom Steinwerkzeug bis zur Mondlandung. Dort sieht man sogar Fußspuren im Mondstaub.“**

- **Urteil:** passt.
- **Gezählt:** `docs/bilder/zeitreise-z1-2026-12-14.json` hat 8 Einträge, darunter Steinwerkzeug und Apollo 11. Das Feuer-Bild war schon vorher da.
- **Inhalt:** „Dort“ meint die Karte zur Mondlandung, und Fußspuren sind dort zu sehen (siehe Punkt 2, mit derselben Einschränkung zur Größe).
- **Hinweis:** `app/kern/neuigkeiten.ts` Zeile 15 enthält noch den alten Satz über das Spiegelbild.

**4. Verrät der neue Satz eine Antwort?**

- **Antworten:** Nein. Der Satz verrät weder die Startfrage (Armstrong, Aldrin und Collins) noch rate-1 (Collins), rate-2 (Fallschirme ins Meer), rate-3 (8 Tage) oder rate-4 (3 Tage).
- **„Stimmt das?“:** Er verrät den Satz nicht, zieht aber in die falsche Richtung („bleiben sehr lange“, siehe Punkt 1). Darum der Vorschlag ohne „bleiben“.
- **Übrige Pflichtsätze:** Keine Frage, keine Antwort und kein Hinweis ändern sich. Es ist keine Tierkarte, also braucht `animal-inquiries.json` nichts. Keine ID ändert sich.

**Quellenlage:** Die Kartenquellen (NASA-Überblick, ALSJ, Bergung) sind gut, tragen aber den neuen Satz nicht. Er braucht NASA „Weather on the Moon“ und NASA SVS 4185. Für die Dauer gilt die NASA-Meldung von 2016. Ältere Angaben wie „mindestens eine Million Jahre“ (AMNH) oder „100 Millionen“ (Presse) sind überholt und sollten nicht verwendet werden.

**Nicht geprüft:**
- Der Wortlaut, wie die Rückstartflamme bei Apollo 11 die Flagge umwarf. Ich habe ihn in `a11.launch.html` nicht gefunden und ihn darum nicht als Beleg verwendet.
- Die Sichtbarkeit auf einem echten Gerät. Ich habe nur das verkleinerte Bild angesehen.

**Ideen**
1. Eine Profi-Frage oder ein „Stimmt das?“: „Eine Raumsonde kann die Wege der Astronauten heute noch von oben sehen“ (wahr). Beleg: NASA SVS 4185 und LROC 484, Aufnahme von 2011. Nutzen: Das Kind sieht, dass Spuren auf dem Mond Jahrzehnte halten. Das ist ein echter Bezug zur Mondkarte (`science-moon-phases`) ohne Mythos.
2. Für eine künftige Mondkarte: Kleine Einschläge (Mikrometeoriten) wälzen den Staub langsam um, so ist auf dem Mond das „Wetter aus dem All“. Beleg: NASA „Weather on the Moon“ und NASA 16-33. Nutzen: Das verhindert die Fehlvorstellung „auf dem Mond ändert sich nie etwas“, die „kein Wind“ allein erzeugen kann.

**Für meine Anleitung**
1. Bildtexte, die „man sieht …“ sagen, gegen die Anzeigegröße aus der Design-Prüfung rechnen: Bildbreite im Kartenkopf ÷ Originalbreite × Größe des Gegenstands. Sonst wiederholt sich der Fall mit dem Spiegelbild im Helm.
2. Zeitangaben aus Pop-Quellen („Millionen Jahre“) gegen neuere Fachmeldungen derselben Behörde prüfen, besonders bei Mond und Raumfahrt (Meldung NASA 16-33 von 2016). Außerdem Bildtexte auf Wortanklänge zum Satz aus „Stimmt das?“ lesen (hier „bleiben“ und „blieben“), nicht nur zu falschen Antworten.

## Entscheidung nach Runde 3

Das war die zweite und letzte Nachprüfrunde (`/textrunde`, Schritt 6). Claude hat entschieden, eingebaut wurde in `app/world-photos.json`, `docs/bilder/zeitreise-z1-2026-12-14.json` und `app/kern/neuigkeiten.ts`.

| Text | Fakten | Kinder | Entscheidung mit Grund |
|---|---|---|---|
| `aldrin-apollo-11`, `caption` | stimmt; „bleiben … sehr lange“ lockt zu „blieben“ in `stimmt-1`; Vorschlag „sieht man … noch sehr lange“ | Satz 1 ohne „den anderen Astronauten“ lockt zu „Nur Armstrong“; „bleiben“ wie Fakten; Weil-Satz bremst; Vorschlag „fotografierte … den anderen Astronauten … Dort pustet kein Wind die Fußspuren im Staub weg.“ | **Fassung der Kinder-Redaktion.** Sie löst beide Funde (kein „bleiben“, der zweite Astronaut ist wieder genannt), behauptet keine Dauer und braucht nur den Beleg „kein Wind“ (NASA „Weather on the Moon“, Fakten Runde 3). „Den anderen Astronauten“ ohne Namen hatte die Stufen-Prüfung schon freigegeben. |
| `aldrin-apollo-11`, `alt_de`, letzter Satz | – | doppelt in „Foto & Quelle“ die `caption`; Vorschlag „Auch sein langer Schatten ist zu sehen.“ | **Übernommen.** Wer einen Screenreader nutzt, hört die Fußspuren in der `caption`. |
| `zeitreise-bilder` („Was ist neu?“) | passt | passt | **„Dort sieht man sogar Fußspuren im Mondstaub.“** Claude hat das Bild mit 320 px selbst angesehen: Die Abdrücke unten links sind als gestreifte Flecken zu erkennen, klein, aber da (Teilprüfung am Bild, nicht am Gerät). |

**Quellen des neuen Satzes:** NASA Science, „Weather on the Moon“ (https://science.nasa.gov/moon/weather-on-the-moon/, kein Wetter, also kein Wind); die Fußspuren zeigt das Foto selbst (AS11-40-5903, Fakten Runde 3, Punkt 2). Für spätere Texte zur Dauer gilt NASA 16-33 von 2016 („tens of thousands of years rather than millions“), nicht „Millionen Jahre“.

**Offen und bewusst so gelassen:** Die Startfrage wird durch „den anderen Astronauten“ etwas leichter, weil „Nur Armstrong“ wegfällt. Das war mit der alten `caption` genauso und ist von der Stufen-Prüfung freigegeben (Runde 1 und 2).

### Was daraus wurde (Runde 3)

| Vorschlag | Was daraus wurde |
|---|---|
| Kinder, „Für meine Anleitung“ 1 (Beispiel „Armstrong im Helm“ ersetzen, Name unter einem Personenbild) | in `.claude/agents/kinder-redaktion.md` |
| Kinder, „Für meine Anleitung“ 2 (Bild selbst ansehen, wenn ein Text etwas Sichtbares behauptet) | in `.claude/agents/kinder-redaktion.md` |
| Fakten, „Für meine Anleitung“ 1 (Größe im Kartenkopf nachrechnen) und 2 (Zeitangaben gegen neuere Fachmeldungen, Wortanklang zu „Stimmt das?“) | in `.claude/agents/fakten-pruefer.md` |
| Kinder, Idee 1 (Satz-Check „sieht man“) | gleich erledigt: Außer Apollo zeigen nur Walhai („erkennst du das … Fleckenmuster“) und Arches („Durch die Öffnungen siehst du …“) auf etwas im Bild, beides groß im Bild; nichts zu tun |
| Kinder, Idee 2 (Nebensatz am Satzanfang) | gleich gezählt: in den Bildtexten nur „Als sie neu war, …“ (Pyramide), in Runde 1 geprüft; nichts zu tun |
| Fakten, Idee 1 (Profi-Frage „Eine Raumsonde sieht die Wege der Astronauten heute noch“) und Idee 2 (Mikrometeoriten als „Wetter aus dem All“) | als Kandidaten in das BACKLOG-Paket „Experte ehrlich machen“ (die Ideen-Sammlung ist voll, und beide sind Fragen für Karten) |
