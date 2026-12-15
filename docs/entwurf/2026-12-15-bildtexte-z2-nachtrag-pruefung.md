# Bildtexte Zeitreise Z2, Nachtrag: Prüfung

Berichte zum [Entwurf](2026-12-15-bildtexte-z2-nachtrag-entwurf.md), je Helfer ein Abschnitt, am Ende die Entscheidung.

## Fakten

Bericht des `fakten-pruefer` (15.12.2026, 10:48 Uhr deutscher Zeit), wörtlich:

Alle drei Texte stimmen in der Sache. Zwei Stellen sind ungenau, und zwei Quellenzeilen im Entwurf sind falsch (ein toter NASA-Link, ein falsches Jahr bei Hoernle).

### 1. Webb, Südlicher Ringnebel (`webb-suedlicher-ringnebel`, Feld `caption`)

- **Welches Bild?** Es ist die NIRCam-Fassung. Beleg ist der Commons-Rohtext: Die Quelle ist `STSCI-J-p22033b-4000px.jpg`, die anderen Fassungen heißen „Southern Ring Nebula (NIRCam Image) (weic2207b)“, die Kategorie ist „Images by NIRCam“. Das Bild im Repository passt dazu: innen hellblau, außen orange.
- **Der schwächere Stern hat den Nebel ausgestoßen, der hellere ist sein Begleiter:** stimmt.
  - ESA, https://esawebb.org/images/weic2207b/: „A second star, barely visible at lower left along one of the bright star's diffraction spikes, is the nebula's source. … the bright central star … plays a supporting role“.
  - ESA, https://esawebb.org/images/weic2207a/: „the brighter star in both images hasn't yet shed its layers. It closely orbits the dimmer white dwarf“.
- **Leuchtet er im gezeigten Bild schwach?** Ja. ESA weic2207a: „In the NIRCam image, the white dwarf appears to the lower left of the bright, central star, partially hidden by a diffraction spike. The same star appears — but brighter, larger, and redder — in the MIRI image.“
- **„Sterbender Stern“ (A) und „Stern am Ende seines Lebens“ (B):** beide stimmen.
  - NASA spricht von einem „dying star“ (Titel) und von „shells of gas and dust ejected from dying stars“.
  - ESA weic2207 schreibt „late stages of a star's life“. B ist etwas genauer, denn der Stern ist schon ein Weißer Zwerg (ESA weic2207a: „stopped burning fuel“).
  - Beide Entwürfe nehmen das Perfekt „hat … geblasen“, wie es die Anleitung verlangt.
- **„Wolke aus Gas und Staub“:** stimmt. NASA und ESA schreiben „shells of gas and dust“.
- **„Schwacher Nachbar“ ohne „hier“:** stimmt mit Einschränkung.
  - Ohne „hier“ klingt es, als sei der Stern überhaupt schwach. Im MIRI-Bild ist er aber „brighter, larger, and redder“.
  - Der bisherige Text „der hier nur schwach leuchtet“ war genauer.
  - **Vorschlag:** „Ein Stern am Ende seines Lebens hat diese Wolke aus Gas und Staub ins All geblasen. Es ist nicht der helle Stern in der Mitte, sondern sein Nachbar, der hier nur schwach leuchtet.“
- **Quellenzeile im Entwurf ist falsch:** https://www.nasa.gov/image-article/webb-captures-dying-stars-final-performance-fine-detail/ gibt per curl „Page Not Found“ (404) zurück.
  - Die Adresse, die geht und die schon im Z2-Entwurf stand: https://science.nasa.gov/universe/nebulae/nasas-webb-captures-dying-stars-final-performance-in-fine-detail (200, mit „The dimmer star at the center of this scene has been sending out rings of gas and dust“).
- **Hinweis für die Redaktion:** A und B lassen den Namen „Südlicher Ringnebel“ weg. Die Karte `history-webb` nennt ihn sonst nirgends: In `app/world-catalog.json` gibt es 0 Treffer für „Ringnebel“. Sachlich ist das kein Fehler, aber das Kind erfährt nicht mehr, wie das Gezeigte heißt.

### 2. Mauer (`berlin-mauer-brandenburger-tor-1989`, Feld `caption`)

- **„Das Brandenburger Tor im Dezember 1989“:** stimmt. Das Datum auf Commons ist aber falsch.
  - Commons gibt den 1.12.1989 an und schreibt, die Öffnung „steht noch bevor“.
  - Der eingebettete Original-Bildtext des DoD sagt das Gegenteil. Die EXIF-Felder über die Commons-API (`prop=imageinfo&iiprop=metadata`): ImageDescription „Crowds throng around the Brandenburg Gate following the structure's official opening on December 22nd.“, DateTimeOriginal „1989:12:01“. Dasselbe steht im Original-Upload-Log.
  - Der 01.12. ist also der bekannte Platzhalter des DoD für den Monat. Das Foto ist nach dem 22.12.1989 entstanden.
  - Schwesterbilder desselben Fotografen (SSGT F. Lee Corkran) auf Commons sind vom 21.12. (`Crane_removed_part_of_Wall_Brandenburg_Gate.jpg`, NARA 6460677), vom 22.12. (DF-ST-91-03528 und DF-ST-91-03540) und vom 23.12.1989 (DF-ST-91-03523). Er war also um die Öffnung herum vor Ort. „Dezember 1989“ ist darum gut belegt.
  - Der Bildtext darf aber nie sagen, dass das Tor auf dem Foto noch zu war.
- **„Hier gab es erst kurz vor Weihnachten einen Durchgang“ (Öffnung am 22.12.1989):** stimmt.
  - bpb, Deutschland-Chronik, https://www.bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/132367/22-dezember-1989/: „22. Dezember 1989 Das Brandenburger Tor … wird für Fußgänger wieder geöffnet.“
  - Der Text passt zum Foto, das kurz nach der Öffnung entstand.
- **„An anderen Stellen war die Mauer schon offen“:** stimmt (seit dem 9.11.1989).

### 3. Null (`bakhshali-zahlzeichen-hoernle`, Feld `alt_de`)

- **Das Wort „or“ zwischen zwei Formen:** stimmt, und es steht dreimal da: bei 1, 2 und 3.
  - Ich habe die Buchseite gelesen: Hoernle, „On the Bakhshali manuscript“, Seite 9 (https://archive.org/download/onbakshalimanusc00hoeruoft/page/n12_w700.jpg). Dort steht: „The usual form, in which the numeral figures occur in the manuscript are the following:“, danach die Zeile mit „or“.
  - Das Buch ist auf Englisch, „das englische Wort ‚or‘, das heißt ‚oder‘“ stimmt also.
- **„Zwei Reihen“:** stimmt für das Bild der Seite.
  - Das Original auf Commons ist eine einzige Zeile (1280 × 193 px).
  - Das Projekt hat es in zwei Zeilen gesetzt, und das steht so in `transformations_de`.
- **„Unter jedem Zeichen steht unsere heutige Ziffer“:** stimmt mit Einschränkung.
  - Bei 1, 2 und 3 steht die Ziffer unter dem Paar, also mittig unter „or“, und nicht unter jedem der beiden Zeichen.
  - **Vorschlag:** „Darunter steht jeweils unsere heutige Ziffer.“
- **„Ganz unten rechts ist nur ein schwarzer Punkt“:** stimmt mit Einschränkung.
  - Ganz unten rechts steht die gedruckte „0“. Der Punkt steht in der unteren Reihe ganz rechts, über der 0.
  - **Vorschlag:** „In der unteren Reihe ganz rechts ist das Zeichen nur ein schwarzer Punkt.“
- **Quellenzeile im Entwurf ist falsch:** Dort steht „Hoernle 1888“. Titelblatt und archive.org-Daten sagen 1887 („VIENNA ALFRED HÖLDER … 1887“, Separat-Abdruck aus den Verhandlungen des VII. Internationalen Orientalisten-Congresses). Commons sagt ebenfalls 1887. Bitte auf 1887 ändern.
- **Bildunterschrift (unverändert):**
  - „Birkenrinde“ trägt Hoernle selbst: „on leaves of birch-bark“.
  - Der „Punkt“ für die Null ist ebenfalls belegt: „The dot is also used … as one of the ten fundamental figures of the decimal system“. Hoernle nennt ihn ein Zeichen für eine leere Stelle, also noch keine Null im heutigen Sinn. Die vereinfachte Fassung ist für Kinder vertretbar.

### Quellenlage

- **Webb:** gut (ESA- und NASA-Bildseiten). Nur die NASA-Adresse im Nachtrag ist tot.
- **Mauer:** Die Commons-Beschreibung allein ist irreführend (Datum und Text). Tragfähig sind der eingebettete DoD-Bildtext und die bpb-Chronik.
- **Bakhshali:** Die Primärquelle (die Buchseite) ist geprüft, nur das Jahr im Entwurf ist falsch.

### Nicht geprüft

- Den genauen Tag des Mauer-Fotos (22. oder 23.12.) konnte ich nicht festlegen: Zur VIRIN dieses Bildes gibt es keinen Datensatz, defenseimagery.mil ist tot.
- Ob auf dem Foto eine Lücke in der Mauer zu sehen ist, habe ich nicht festgestellt. Der Text behauptet es auch nicht.

### Ideen

1. Beim Bakhshali-Bild könnte ein Satz in der Vertiefung den Kindern helfen: Der Punkt war zuerst ein Zeichen für „hier ist eine Stelle leer“ (Hoernle, S. 7 bis 9). Daraus wurde später unsere Null. Das trägt die Hoernle-Quelle direkt, und es ist ein echter Aha-Moment.
2. Im Bildtext zum Ringnebel den Namen behalten, zum Beispiel im `alt_de`. Sonst weiß kein Kind, wie das Gezeigte heißt.

### Für meine Anleitung

1. Bei DoD-Bildern von Commons zuerst die EXIF-Daten über `api.php?action=query&prop=imageinfo&iiprop=metadata` lesen. Das Feld ImageDescription enthält oft den englischen Original-Bildtext, auch wenn das Upload-Log abgeschnitten ist. Das ging hier schneller als „Original upload log“ und Schwesterbilder.
2. Quellen-URLs in Nachtrags-Entwürfen per curl auf „Page Not Found“ im `<title>` prüfen, nicht nur auf den HTTP-Code. Die NASA-Seiten liefern bei toten Links teils trotzdem eine volle HTML-Seite aus.

## Kinder

Bericht der `kinder-redaktion` (15.12.2026, 10:47 Uhr deutscher Zeit), wörtlich:

### Gesamteindruck
Note: **geht so**. Punkt 1 trifft das Ziel, braucht aber noch eine Korrektur. Punkt 2 würde das Rätsel verraten und den Test `bildtext-hinweise` rot machen. Punkt 3 bricht zwei Regeln für Alt-Texte: Er hängt einen zweiten Satz mit Komma an, und der Vorleser spricht „or“ als „Ohr“.

### 1. Webb-Bildunterschrift (`app/world-photos.json`, `webb-suedlicher-ringnebel.caption`)
**Urteil: B ist besser als A, braucht aber noch eine Korrektur. Ich schlage eine eigene Fassung vor.**
- **Satzbau:** Bei A steht „Diese Wolke … hat ein sterbender Stern …“ mit der Sache vorn. Ein Kind liest zuerst „die Wolke hat einen Stern“ und versteht den Satz erst bei „geblasen“. B stellt den Stern als Handelnden an den Anfang, das ist besser.
- **„sterbender Stern“ oder „Stern am Ende seines Lebens“:** „sterbend“ ist für 5-Jährige nicht drastisch. „Am Ende seines Lebens“ ist aber weicher, für Kinder in Trauer schonender und genauso durch die Quelle belegt (NASA: „Dying Star“). Darum B.
- **„schwacher Nachbar“ (Wort, das Kinder anders kennen):** Kinder verstehen „schwach“ als „ohne Kraft“, nicht als „leuchtet wenig“. Dazu kommt: Auf dem Bild (320 px angesehen) ist neben dem hellen Stern kein zweiter Stern zu erkennen. Wer „sein schwacher Nachbar“ liest, sucht ihn im Bild und findet ihn nicht. Besser ist es, das ehrlich zu sagen: „Er ist kaum zu sehen.“
- **„Nachbar“** kennen Kinder als Menschen nebenan. Als Vergleich passt das, ich markiere es nur.
- **Name „Südlicher Ringnebel“:** Er steht sonst nirgends auf der Karte. Titel, Einleitung, Absätze, `more`, `surprise` und Nachweiszeile nennen ihn nicht. Fällt er weg, hat das Bild auf der Karte keinen Namen mehr. Für 5- bis 10-Jährige ist das in der Bildunterschrift verkraftbar. „Nebel“ ist außerdem ein Wort, das Kinder anders kennen (Herbstnebel), und bräuchte eine Erklärung, also mehr Zeichen. Mein Vorschlag: Der Name kommt nach `more` (siehe „Ideen“).

**Empfohlene Endfassung (171 Zeichen):**
„Ein Stern am Ende seines Lebens hat diese Wolke aus Gas und Staub ins All geblasen. Das war nicht der helle Stern in der Mitte, sondern sein Nachbar. Er ist kaum zu sehen.“

**Kürzere Fassung, falls die Zeilenzahl am Handy entscheidet (165 Zeichen):**
„Ein Stern am Ende seines Lebens hat diese Wolke aus Gas und Staub ins All geblasen. Das war nicht der helle Stern in der Mitte, sondern sein kaum sichtbarer Nachbar.“

- **Länge am Handy:** 165 bis 171 Zeichen dürften dieselbe Zeilenzahl ergeben wie B mit 161. Messen muss das der `design-pruefer`.
- **Mini-Frage:** Die Antwort „Sterne und Galaxien erforschen“ steht nicht wörtlich in der Bildunterschrift. Der Test bleibt grün.

### 2. Mauer-Bildunterschrift (`berlin-mauer-brandenburger-tor-1989.caption`)
**Urteil: passt so nicht. Ich empfehle, den bisherigen Text zu behalten.**
- **Die Jahreszahl verrät die Lösung:** Die Mini-Frage lautet „Wann wurden die Berliner Grenzübergänge geöffnet?“, die Antworten sind 1989 / 1961 / 1903. Die Bildunterschrift steht im Kartenkopf vor „Rate mal!“. Zwischen beiden stehen nur der Titel und eine Einleitung ohne Jahreszahl (`app/kern/karte/wissenskarte.tsx`, Zeile 208 bis 215). Mit „Dezember 1989“ liest das Kind die Lösung einfach ab.
- **Der Test schlägt an:** `bildtextFunde` in `tests/bildtext-hinweise.test.mjs` (Zeile 53 und 55) findet „1989“ als richtige Antwort in der Bildunterschrift. Der Entwurf würde den Test also rot machen.
- **Das war schon einmal Absicht:** Die Prüfung Z2 hat das Fehlen der Jahreszahl ausdrücklich als „Köder: keiner. Es steht keine Jahreszahl da“ gelobt (`docs/entwurf/2026-12-14-bildtexte-zeitreise-z2-pruefung.md`, Zeile 207).
- **Der Anlass trägt nicht:** Der zweite Satz „An anderen Stellen war die Mauer schon offen“ verankert den Dezember bereits zeitlich bei der Öffnung.
- **„erst“** wird nach „schon“ als „nicht vor“ gelesen. Der Hinweis benutzt „Zuerst“, also kein Doppelsinn.

**Endfassung = bisheriger Text (135 Zeichen):**
„Das Brandenburger Tor im Dezember. An anderen Stellen war die Mauer schon offen. Hier gab es erst kurz vor Weihnachten einen Durchgang.“

### 3. Alt-Text der Null (`bakhshali-zahlzeichen-hoernle.alt_de`)
**Urteil: Der Inhalt stimmt, die Form nicht. Ich schlage eine eigene Fassung vor.**
- **Zweiter Satz mit Komma:** Der neue Satz hat zwei angehängte Teile („…, dazwischen …, das heißt …“). Er ist 99 Zeichen lang, der Alt-Text insgesamt 256.
- **Wort, das Kinder anders hören:** Ein deutscher Screenreader spricht „or“ meist wie **„Ohr“** aus. Das Kind hört dann „das englische Wort Ohr, das heißt oder“. Außerdem stehen Anführungszeichen in Anführungszeichen.
- **Lösung:** Das englische Wort gar nicht zitieren, nur sagen, was es bedeutet. Wer sehen kann, erkennt „or“ im Bild (unter „Foto & Quelle“) und erfährt die Bedeutung. Wer zuhört, bekommt den Sinn ohne das „Ohr“.

**Empfohlene Endfassung (237 Zeichen, fünf kurze Sätze):**
„Auf altem Papier stehen geschwungene Zeichen in zwei Reihen. Bei manchen gibt es zwei Formen. Dazwischen steht das englische Wort für „oder“. Unter jedem Zeichen steht unsere heutige Ziffer. Ganz unten rechts ist nur ein schwarzer Punkt.“

- **Kleine Doppelung:** In „Foto & Quelle“ stehen „schwarzer Punkt“ (Alt-Text) und „dicker Punkt“ (Bildunterschrift) untereinander. Das nehme ich hin, denn ohne den Punkt fehlt Blinden das Wichtigste.
- **Quelle:** wie im Entwurf (das Bild selbst, Commons `File:Bakhshali_numerals_2.jpg`). Ich habe das Bild angesehen: Zwischen den Formen über 1, 2 und 3 steht je ein „or“, unter dem Punkt steht 0.

### Vorschlag für `more`
- **`history-webb`:** den Namen hierhin, mit Erklärung. Zum Beispiel: „Die Wolke auf dem Bild heißt Südlicher Ringnebel. Solche Wolken aus Gas und Staub nennt man im Weltall Nebel.“ Quelle ist der NASA-Artikel aus dem Entwurf.

### Unsicher
- **Webb:** Ich weiß nicht sicher, ob der dunklere Stern in genau dieser Aufnahme überhaupt zu sehen ist (laut NASA ist er in der Infrarot-Aufnahme des Instruments MIRI rot, in der anderen Aufnahme kaum zu sehen). „Kaum zu sehen“ ist vorsichtig formuliert. Der `fakten-pruefer` sollte es kurz gegen die NASA-Seite bestätigen.
- **Zeilenzahl:** Die Zeilenzahl am Handy bei 390 px habe ich nicht gemessen.

### Ideen
1. **Name nach `more`:** „Südlicher Ringnebel“ mit Erklärung von „Nebel“ in `history-webb.more` aufnehmen (Satz siehe oben). Nutzen: Große und Eltern können das Bild nachschlagen, ohne dass die Bildunterschrift länger wird. Anlass: Mit der Kürzung verschwindet der Name sonst ganz von der Karte.
2. **Längengrenze für Bildunterschriften als Test,** wie die Grenze von 80 Zeichen für die Startfrage im Test `discovery`, etwa höchstens 180 Zeichen. Den Wert vorher an der Verteilung aller 110 Fotokarten festlegen. Anlass: Mit 223 Zeichen rutschte der Titel am Handy auf 782 px. Das hat erst die Design-Prüfung gefunden.

### Für meine Anleitung
1. **Lesereihenfolge genauer:** „Die Mini-Frage steht direkt unter der `caption`“ stimmt nicht ganz. Dazwischen stehen Titel und Einleitung (`wissenskarte.tsx`, Zeile 208 bis 215). Mein Vorschlag: Jahreszahlen und Namen in der `caption` gegen die Antworten aller Fragen der Karte lesen, nicht nur gegen die Mini-Frage. `bildtext-hinweise` schlägt an, wenn die richtige Antwort wörtlich drinsteht, auch bei reinen Zahlen wie „1989“.
2. **Englische Wörter in `alt_de`:** Ein deutscher Screenreader spricht sie deutsch aus („or“ wird „Ohr“). Englische Wörter im Bild darum im Alt-Text umschreiben („das englische Wort für „oder““), nicht zitieren.

## Runde 2 (Nachprüfung, nur die zwei zusammengeführten Texte)

Vorgelegt: Webb „… sondern sein Nachbar. Hier ist er kaum zu sehen.“ und der Alt-Text der Null mit „Unter jedem Zeichen oder Paar …“ und „In der unteren Reihe ganz rechts ist das Zeichen nur ein schwarzer Punkt.“

- `fakten-pruefer`: Beide stimmen. Webb: „Hier ist er kaum zu sehen“ gibt die ESA-Bildseite weic2207b fast wörtlich wieder („barely visible at lower left along one of the bright star's diffraction spikes“). Null: „Unter jedem Zeichen oder Paar“ und „In der unteren Reihe ganz rechts“ sind jetzt genau, die gedruckte „0“ steht darunter. „Auf altem Papier“ ist sachlich in Ordnung, aber die Bildunterschrift spricht vom „Rechenbuch auf Birkenrinde“; ein Kind könnte meinen, das Bild zeige die Handschrift. Vorschlag: „Auf einer alten Buchseite stehen geschwungene Zeichen in zwei Reihen.“
- `kinder-redaktion`: Beide brauchen eine kleine Änderung. Webb: „Hier ist er …“ klingt wie der Zeige-Satz „Hier ist er!“ und hat beim Vorlesen keinen Bezugspunkt; besser „Im Bild ist er kaum zu sehen.“ (179 Zeichen). Null: „oder“ zweimal hintereinander in verschiedener Rolle; besser „Unter den Zeichen steht immer unsere heutige Ziffer.“ Der letzte Satz ist mit 13 Wörtern zu lang; besser „Das letzte Zeichen unten rechts ist nur ein schwarzer Punkt.“

## Entscheidung

Nach zwei Runden entscheidet Claude (`/textrunde`, Schritt 6). Richtig geht vor einfach.

| Text | Fund Fakten | Fund Kinder | Entscheidung mit Grund |
|---|---|---|---|
| Webb, `caption` | A und B stimmen; „schwacher Nachbar“ ohne „hier“ ungenau (im MIRI-Bild hell); NASA-Adresse im Entwurf tot | B vor A; „schwach“ verstehen Kinder als „ohne Kraft“; „Hier“ am Satzanfang wie ein Zeige-Satz | „Ein Stern am Ende seines Lebens hat diese Wolke aus Gas und Staub ins All geblasen. Das war nicht der helle Stern in der Mitte, sondern sein Nachbar. Im Bild ist er kaum zu sehen.“ (179 statt 223 Zeichen). „Im Bild“ trägt die Einschränkung des `fakten-pruefer` und hat beim Vorlesen einen Bezug. |
| Webb, Name „Südlicher Ringnebel“ | fällt ganz von der Karte | fällt weg; besser in `more` mit Erklärung von „Nebel“ | Nicht in diesem PR: Ein neuer Satz in `more` braucht eine Quelle in `sources` der Karte und eine eigene Prüfung. Kommt mit dem Satz der `kinder-redaktion` in die nächste Textrunde der Zeitreise (BACKLOG). |
| Mauer, `caption` | „Dezember 1989“ stimmt (Foto nach dem 22.12.1989) | „1989“ verrät die Lösung der Rate-Frage, Test `bildtext-hinweise` würde rot | Bisheriger Text bleibt („im Dezember“). Der Vorschlag der Design-Prüfung (Punkt 7) entfällt damit. |
| Null, `alt_de` | stimmt; Ziffer steht unter dem Paar; Punkt in der unteren Reihe ganz rechts, „0“ darunter; „alte Buchseite“ statt „altes Papier“ | Vorleser spricht „or“ als „Ohr“; nicht zitieren, nur „das englische Wort für „oder““; kein doppeltes „oder“; kurze Sätze | „Auf einer alten Buchseite stehen geschwungene Zeichen in zwei Reihen. Bei manchen gibt es zwei Formen. Dazwischen steht das englische Wort für „oder“. Unter den Zeichen steht immer unsere heutige Ziffer. Das letzte Zeichen der unteren Reihe ist nur ein schwarzer Punkt.“ Statt „unten rechts“ (dort steht die gedruckte „0“) „der unteren Reihe“: genau und genauso kurz. |
| Quellenzeilen im Entwurf | NASA-Adresse tot, Hoernle 1887 statt 1888 | – | Stehen nur im Entwurf (unveränderlich), nicht in der App; in der App steht die gültige Adresse nicht, sie wird nicht gebraucht (die Bildseite nennt Commons als Quelle). |

### Was daraus wurde

Durchgezählt in der Reihenfolge der Abschnitte: zuerst die Vorschläge des `fakten-pruefer`, dann die der `kinder-redaktion`. Die Berichte aus Runde 2 hatten keine.

- Idee 1 (`fakten-pruefer`: Punkt als Zeichen für eine leere Stelle in der Vertiefung der Null-Karte): übernommen in `BACKLOG.md`: „Punkt als Zeichen für eine leere Stelle“ (nächste Textrunde der Zeitreise).
- Idee 2 (`fakten-pruefer`: Name im Alt-Text): nicht übernommen. Den Namen hörten nur Kinder mit Vorleser; er kommt sichtbar in die Vertiefung (Idee 3).
- Idee 3 (`kinder-redaktion`: Name „Südlicher Ringnebel“ in `more`): übernommen in `BACKLOG.md`: „Südlicher Ringnebel“ (nächste Textrunde der Zeitreise, mit Quelle in `sources`).
- Idee 4 (`kinder-redaktion`: Längengrenze für Bildunterschriften als Test): übernommen in `BACKLOG.md`: „Längengrenze für Bildunterschriften“; die Grenze wird erst an der Verteilung aller Bildunterschriften festgelegt.
- Für meine Anleitung 1 und 2 (`fakten-pruefer`: EXIF-Feld bei DoD-Bildern, tote Links am Seitentitel erkennen): übernommen in `.claude/agents/fakten-pruefer.md`: „ImageDescription“, „Page Not Found“.
- Für meine Anleitung 3 und 4 (`kinder-redaktion`: Bildtext gegen die Antworten aller Fragen lesen, englische Wörter im Alt-Text umschreiben): übernommen in `.claude/agents/kinder-redaktion.md`: „gegen die Antworten aller Fragen der Karte“, „Englische Wörter im Bild“.
