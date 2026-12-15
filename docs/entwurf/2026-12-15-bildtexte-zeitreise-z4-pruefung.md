# Bildtexte Zeitreise Z4: Prüfung (15.12.2026)

Geprüft wird der [Entwurf des `karten-autor`](2026-12-15-bildtexte-zeitreise-z4-entwurf.md) (Bilder aus dem [Bildbericht Z3/Z4](2026-12-14-zeitreise-z3-z4-bilder.md) und dem [Ersatzbericht](2026-12-14-zeitreise-z3-z4-ersatz.md)). Die Berichte stehen wörtlich darunter, in der Reihenfolge ihres Eintreffens; am Ende folgt „Entscheidung“.

Ideen und Vorschläge „Für meine Anleitung“ werden über die ganze Datei durchgezählt, in der Reihenfolge der Abschnitte (siehe „Was daraus wurde“ am Ende).

## Stufen

Helfer: `stufen-pruefer`, 15.12.2026, ein Auftrag für Z3 und Z4. Hier steht wörtlich sein Teil Z4 mit Ideen und „Für meine Anleitung“; Grundlage und Teil Z3 stehen in der [Prüfung Z3](2026-12-15-bildtexte-zeitreise-z3-pruefung.md).

### 1. Gesamteindruck
Die 10 Bildunterschriften verraten keine Antwort (`bildtextFunde` = 0) und verschieben keine Stufe. Der Fund liegt bei einem Hinweis, nicht bei einer Bildunterschrift: Der Rom-Hinweis passt mit der neuen Bildunterschrift nicht mehr. Die Aussage des Entwurfs „bei keiner Karte musste ich einen Tipp ändern“ stimmt dort nicht. Auf allen 10 Karten fehlen Experten-Fragen. Profi gibt es nur bei Khipu und Mohenjo-Daro, und dort lassen sich die Fragen über Absolutwörter erraten.

### 2. Einstufung
- medieval_cities, voyages1492, steam, railway, electric_light, maya, greece, rome (je Hauptfrage): Entdecker. Die Bildunterschriften sind neutral. Bei steam, maya und rome steht die Antwort ohnehin in der Einleitung oder in „Ganz einfach“.
- history-khipu (Hauptfrage): Entdecker. khipu:compare und khipu:limits: Profi bleibt.
- history-mohenjo-daro (Hauptfrage): Entdecker. Die Bildunterschrift hilft beim Erkennen der Straße, das ist auf Entdecker erlaubt. mohenjo-daro:compare und :limits: Profi bleibt.

### 3. Befunde

**Z4-1 history-rome, Hinweis `history-rome:mini` (vor dem Einbau beheben).** Der Text lautet: „Betrachte den Namen des Bauwerks zusammen mit den römischen Wasserwegen. Was könnte eine lange Leitung in eine Siedlung bringen?“ Er hat zwei Probleme:
- Mit der neuen Bildunterschrift ist „der Name des Bauwerks“ für das Kind „Pont du Gard“, nicht „Aquädukt“. Der Tipp schickt also zum falschen Namen. Auch „Aquädukt“ hilft 6-Jährigen ohne Latein nicht.
- „Lange Leitung … bringen“ klingt für Kinder nach Strom- oder Telefonleitung. Das stützt die Falle „Elektrische Nachrichten senden“. `koederFunde` sieht das nicht, weil es nur Wortstämme vergleicht.
- Vorschlag (167 Zeichen, 0 Köder, gegen beide Fallen nach Sinn gelesen): „Die Menschen in römischen Städten brauchten jeden Tag viel zum Trinken und Waschen. Das holte man oft aus Quellen weit weg. Was brachte ein Aquädukt also in die Stadt?“
- „Quellen weit weg“ korrigiert zugleich die Lesart des Fotos, der Fluss unten sei das Wasser des Aquädukts. Der `fakten-pruefer` soll „Quellen weit weg“ prüfen (Quellen bei Uzès, Leitung nach Nîmes).
- Die Karte hat kein `questionFeedback`. Der Hinweis wirkt also auch in Kreuz und quer.

**Z4-2 history-rome caption, Frage des Autors.** „Der Pont du Gard ist ein Aquädukt der Römer.“ passt. Die Bildunterschrift nennt den Begriff der Frage, aber nicht seinen Zweck. Damit wird die Frage konkret, ohne die Lösung zu verraten. „Frankreich“ berührt keine Frage.

**Z4-3 history-khipu caption „Knoten“, Frage des Autors.** Vertretbar.
- „Knoten“ steht auch in der Entdecker-Falle („… jeder Knoten einen Buchstaben …“) und in einer wahren Falle von khipu:limits.
- Die Einleitung darüber sagt aber schon „geknoteten Schnüre“. Die Falle zieht über „Buchstabe“, nicht über „Knoten“. Die Bildunterschrift sagt nicht, was Knoten bedeuten.
- Bei :limits macht sie „Knoten … können untersucht werden“ etwas glaubhafter. Das ist eine wahre Aussage, also kein Schaden.

**Z4-4 history-mohenjo-daro „lang und gerade“, Frage des Autors.** Passt.
- Auf Entdecker hilft das Bild beim Erkennen der Straße. Das ist erlaubt, die Antwort steht ohnehin in der Einleitung („alte Straßen“).
- Für Profi ist das doppelte „hier“ sogar günstig. Es zeigt, dass nur ein Teil gesehen ist, also den Gedanken von :limits, ohne die Antwort zu nennen.
- Die Satz-Bilder „Menschen wohnten hier“ widersprechen der Falle „Baureste … nichts über Menschen“. Das ist kein Stützen.

**Z4-5 history-maya „ohne Ende“, Frage des Autors.** Passt.
- Das Bild von Tempeln über dem Wald kann an eine „verschwundene Kultur“ erinnern. Die Einleitung direkt darüber nennt die richtige Antwort aber fast wörtlich („Maya-Sprachen und Gemeinschaften gibt es bis heute“).
- Die Bildunterschrift nennt die Zahl 900 nicht. Keine Änderung.

**Z4-6 Profi-Fragen bei Khipu und Mohenjo-Daro, Ratemuster „einzige mit oder ohne Absolutwort“ (alter Stand).**
- khipu:limits: Richtig ist die einzige Antwort mit „alles“.
- mohenjo-daro:compare und mohenjo-daro:limits: Richtig ist die einzige Antwort *ohne* „alle“, „immer“, „jedes“, „grundsätzlich“ oder „nur“.
- Mit history-bronze:limits (Z3-5) lassen sich 4 der 6 Profi-Fragen dieser drei Karten über die Regel „Absolutwort entscheidet“ lösen. Gemessen mit einem regulären Ausdruck; `verraeterischeWoerter` findet es nicht, weil die Wörter wechseln.
- Vorschläge, je die alte Fassung als gespeicherten Antworttext erhalten, eher fürs BACKLOG:
  - khipu:limits: „Dass Khipus Zahlen festhalten konnten“ wird zu „Dass Khipus nicht nur zum Schmuck da waren“. Das ist wahr und steht in den Absätzen („keine bloße Verzierung“).
  - mohenjo-daro:compare: „Dass das Wasser immer keimfrei war“ wird zu „Dass das Wasser darin sauber war“. Der `wrongReason` passt schon.
  - mohenjo-daro:limits: „Weil Ausgrabungen alle Funde zerstören“ wird zu „Weil Ausgrabungen die Funde zerstören“.

**Z4-7 history-electric_light.**
- Die Bildunterschrift mit „Werkstatt“ passt. Ob „Werkstatt“ oder „Labor“ ist für die Schwierigkeit gleich. Die Einleitung darüber nennt „Edison und sein Team“.
- Alter Stand daneben: Der Hinweis ist der Köder `alles ~ alles` aus der Bestandsliste.
- Vorschlag (145 Zeichen, 0 Köder): „Für helles Licht im Haus braucht es Lampen, Kabel, Schalter und Kraftwerke. Schafft so viel Arbeit ein Mensch, oder braucht es eine große Gruppe?“
- Danach den Eintrag `history-electric_light: alles ~ alles` streichen und `BESTAND_HOECHSTENS` um 1 senken.
- Hinweis: „Wie viele Menschen …“ habe ich verworfen, weil es die richtige Antwort „Viele Menschen …“ fast wörtlich nennt.

**Z4-8 medieval_cities, voyages1492, steam, railway, greece.** Passen.
- Bei steam deutet „wie eine Wippe“ sinngemäß aufs Pumpen. Die Antwort steht aber wörtlich in der Einleitung, also wird nichts leichter.
- Bei voyages1492 berührt „wissen wir nicht“ statt „niemand“ die Falle nicht mehr.

### 4. Lücken (Z4)
- **steam, railway, electric_light**, Experte, Art 3 („Ordne richtig“ gibt es schon): Newcomen-Maschine (1712), erste öffentliche Dampfbahn (1825), Glühlampe für den Alltag (1879), erste Webseite (1990/91). Das verbindet vier Karten. Die Jahreszahlen in der Nachweiszeile bei steam stören dabei nicht.
- **history-rome**, Experte, Art 1: „Das Wasser in einer römischen Leitung floss nur ganz leicht bergab. Warum führt der Pont du Gard so hoch über das Tal?“
  - richtig: „Sonst hätte das Wasser im Tal wieder bergauf fließen müssen.“
  - Fallen: „Damit es Wasser aus dem Fluss darunter holen konnte“, „Damit Schiffe darunter fahren konnten“, „Damit Feinde nicht an das Wasser kamen“
  - Die Lösung verbindet den Absatz „leichtes Gefälle“ mit dem Foto. Geht vorher an den `fakten-pruefer`.
- **history-greece**, Experte, Art 2: „In Athen durften Männer, Frauen und Fremde über manches abstimmen.“ Gesucht ist das falsche Stück: Frauen und Fremde.
- **khipu, mohenjo-daro, maya**: Experte fehlt. Wer Experte gewählt hat, spielt dort Profi (khipu, mohenjo-daro) oder Entdecker (maya).

### 5. Unsicher
- Ob Kinder beim Khipu über das Wort „Knoten“ zur Falle greifen, können nur echte Kinder zeigen.
- Ob das Kind beim Pont du Gard den Fluss für das Wasser des Aquädukts hält, ebenso.

### Ideen

1. **Längenmuster bei den Entdecker-Hauptfragen der Zeitreise.**
   - Messung: In 23 von 34 Geschichtskarten ist die richtige Antwort die einzige längste (68 %). Über alle Karten sind es 68 von 204 (33 %).
   - Diese Fragen laufen auch in „Kreuz und quer“ auf Entdecker. Dort spielen Kinder ab 8 allein und lernen dann „die längste gewinnt“.
   - Vorschlag: eine Längenprüfung je Bereich für den Entdecker-Vorrat von Kreuz und quer (wie `laengenMuster`). Die Fallen der Geschichtskarten in einer eigenen Runde verlängern, ohne Quatsch hinzuzufügen.
2. **`koederFunde` auch auf die Hinweise der Bank anwenden** (Fassung für `CHALLENGE_BANK`).
   - Bei 23 Karten weicht `questionFeedback.hint` vom ersten Schritt in der Bank ab. Die Fassung in der Bank prüft heute kein Test.
   - Messung: 1 versteckter Köder, `person-grace_hopper: maschine ~ maschine`.
   - Nach Z3 käme der alte Bronze-Text dazu, wenn nur ein Ort geändert wird (Z3-1).

### Für meine Anleitung

1. Bei Karten mit `questionFeedback` steht der Hinweis zur Hauptfrage an zwei Orten.
   - `questionFeedback.hint` erscheint auf der Karte. `<id>:mini` `steps[0]` in `app/challenge-hints.json` erscheint in der Wissens-Challenge und in Kreuz und quer (`CHALLENGE_BANK`).
   - `koederFunde` sieht nur die Fassung der Karte.
   - Vorschlag für die Anleitung: Jeder Vorschlag für einen Hinweis nennt beide Orte (Anlass: history-bronze, Z3).
2. Für Prüfliste 4 „einzige ohne Übertreibung“ gibt es keinen Messweg; `verraeterischeWoerter` findet es nicht, weil die Absolutwörter wechseln. Vorschlag für die Anleitung: je Stufe mit dem regulären Ausdruck `\b(alle|alles|jede[rsmn]?|nur|immer|nie|niemand|grundsätzlich|nichts|kein[e]?)\b` zählen, ob die richtige Antwort die einzige mit oder die einzige ohne solches Wort ist (Anlass: Khipu, Mohenjo-Daro, Bronze, Z3/Z4).

## Kinder

Helfer: `kinder-redaktion`, 15.12.2026, ein Auftrag für Z3 und Z4. Hier steht wörtlich sein Teil Z4 mit Ideen und „Für meine Anleitung“; Teil Z3 steht in der [Prüfung Z3](2026-12-15-bildtexte-zeitreise-z3-pruefung.md).

### 1. Gesamteindruck: gut
Die Bildtexte sind kurz, nennen ein Alter statt einer zweiten Jahreszahl und verraten keine Antwort. Die Vorsicht des Autors bei Antwortwörtern („Händl“, „Schienen“, „Straße“, „niemand“) ist durchgehend gelungen. Zu beheben sind zweimal „Ihr“ oder „Ihre“ am Satzanfang (klingt nach Anrede), ein unklarer Bezug bei der Lok („Eröffnung“ steht vor der Einleitung), eine Ungenauigkeit im Alt-Text („kleiner Mann“) und kleine Abweichungen von den Bausteinen („heute“, „im heutigen …“).

### 2. Befunde

**history-medieval_cities, caption**
- Fund: (a) „Marktstände in Lübeck, heute.“ ist ein anderes Muster als „wie es heute aussieht“ (Reichstag in Z3, Cheops-Pyramide im Bestand). (b) „Dahinter steht das alte Rathaus.“ sagt nicht, welches der vielen Häuser gemeint ist. „alte“ kann ein Kind als „ehemalig“ lesen, das Rathaus wird aber noch genutzt.
- Vorschlag: „Der Marktplatz in Lübeck, wie er heute aussieht. Schon im Mittelalter war hier der Markt. Das dunkle Haus mit den grünen Türmchen ist das Rathaus.“ (8/7/10 Wörter). Das Bild zeigt die Türmchen groß. Die Fakten-Prüfung soll bestätigen, dass der dunkle Bau mit den Windlöchern das Rathaus ist.

**history-voyages1492, caption**
- Fund: keiner, der stört. „wissen wir nicht“ statt „weiß niemand“ ist die richtige Wahl (Falle „Dort lebte noch niemand“). „Das ist ein Nachbau …“ ist derselbe Baustein wie bei der Lok und beim Kanu. Gut.
- Vorschlag: bleibt.

**history-steam, caption**
- Fund: „Ihr großer Holzbalken …“: „Ihr“ am Satzanfang klingt nach Anrede („euer Balken“), wie bei der UNO in Z2. Die „Wippe“ ist ein starkes Bild aus dem Alltag der Kinder.
- Vorschlag Satz 3: „Der große Holzbalken oben bewegte sich wie eine Wippe.“ Sätze 1 und 2 bleiben.

**history-steam, alt_de**
- Fund: „Unten in der Mitte sitzt ein kleiner Mann.“ liest sich als „ein kleinwüchsiger Mann“. Gemeint ist: klein gezeichnet.
- Vorschlag: „Unten in der Mitte sitzt ein Mann. Er ist sehr klein gezeichnet.“
- Nachweiszeile: Ich stimme Offen 1 zu. „(1683–1744)“ bringt zwei Jahreszahlen neben „1712“ in die erste sichtbare Zeile. Darum die Lebensdaten weglassen.

**history-railway, caption**
- Fund: „die bei der Eröffnung fuhr“: Die caption steht vor der Einleitung, und welche Eröffnung gemeint ist, erfährt das Kind erst danach. „Die echte Lok gibt es noch.“ wirft die Frage auf: wo?
- Vorschlag: „Das ist ein Nachbau der Lok von der Eröffnungsfahrt. Die echte Lok steht heute in einem Museum. Sie ist zu empfindlich zum Fahren.“ (9/8/6 Wörter)
- Grund: „Eröffnungsfahrt“ ist das Wort aus „Kurz erklärt“ derselben Karte. „heute in einem Museum“ ist derselbe Baustein wie beim Khipu. Die Fakten-Prüfung soll den Museumsort bestätigen (laut NRM in der National Collection).

**history-electric_light, caption**
- Zu „Werkstatt“ oder „Labor“: „Werkstatt“ bleibt. Kinder kennen das Wort besser. Es passt zu Edisons „invention factory“ und stützt keine der beiden Antworten. „Labor“ heißt in der Zeitreise schon die ISS.
- „Glühlampen“ bleibt. Die Erfinderkarte zum Licht und „Dazu passt“ sagen sechsmal „Glühlampe“. Nur der Einstieg „Ganz einfach“ dieser Karte sagt „Glühbirne“.
- Vorschlag: bleibt.

**history-electric_light, alt_de**
- Fund: „einen Sockel mit Rillen aus Metall“: Sind die Rillen aus Metall oder der Sockel?
- Vorschlag: „Die linke hat unten einen Sockel aus Metall mit Rillen.“

**history-maya, caption**
- Fund: (a) „Ihre Spitzen …“: Anrede am Satzanfang. (b) „weit über den Wald hinaus“ übertreibt etwas, im Bild ragen nur die oberen Teile über die Bäume.
- Vorschlag: „Zwei Tempel in der Maya-Stadt Tikal, rund 1300 Jahre alt. Die Spitzen ragen über den Wald hinaus.“

**history-greece, caption**
- Zu „Agora“: Das Wort ist im nächsten Satz erklärt („So hieß der große Platz der Stadt“). Das passt. Gut, dass „Dort trafen sich die Menschen“ fehlt.
- Vorschlag: bleibt.

**history-rome, caption**
- Zu „Frankreich“: Das Wort darf bleiben, denn „weit weg von Rom“ macht es zur Aussage über die Größe des Reiches und nicht zu einem zweiten Ort für dieselbe Sache. Für gleiche Dinge gehört aber dasselbe Wort: Die Orte der Karten heißen „im heutigen Italien“ und „im heutigen Pakistan“, und zur Römerzeit gab es kein Frankreich.
- Zu „Aquädukt“: Das Wort bleibt ohne Erklärung, mit Absicht, denn die Frage „Rate mal!“ fragt genau danach. Klug, dass die caption trotzdem sagt, was man sieht: eine Brücke. „Aqua“ kennen Kinder vom Aquarium, das ist eine gute Brücke zum Raten. „Pont du Gard“ ist schwer zu lesen, darum steht es besser hinter „Brücke“.
- Vorschlag: „Diese Brücke der Römer heißt Pont du Gard. Sie ist ein Aquädukt, rund 2000 Jahre alt. Sie steht im heutigen Frankreich, weit weg von Rom.“ (8/7/9 Wörter)

**history-khipu, caption**
- Fund: Die Sätze 2 und 3 (Hauptschnur, Schnüre, Knoten, Farben) wiederholen fast wörtlich „Kurz erklärt“, Absatz 1. Am Handy sind die Knoten nur 2 bis 3 px groß. Dem Bild fehlt ein Maß, ein Kind weiß nicht, wie groß das Stück ist.
- Vorschlag: „Ein Khipu aus der Inka-Zeit, heute in einem Museum. An einer gebogenen Hauptschnur hängen viele Schnüre mit Knoten. Ausgebreitet ist es über einen Meter breit.“ Das geht nur, wenn die Fakten-Prüfung bestätigt, dass 108 cm (Cleveland 1940.469: 85 × 108 cm) die Breite ist. Sonst bleibt der Entwurf.
- „Khipu“: Der Titel erklärt das Wort („Informationen in Schnüren“). Das genügt.

**history-mohenjo-daro, caption**
- Fund: „Mauern“ kommt dreimal und „hier“ zweimal in drei kurzen Sätzen vor. Satz 3 ist eine Beobachtung und kann zum Hinschauen auffordern (Prüfliste 3).
- Vorschlag: „Ausgegrabene Mauern in Mohenjo-Daro. Hier wohnten vor über 4000 Jahren Menschen. Sieh mal, wie lang und gerade die Mauern sind.“

**Bausteine über beide Pakete**
- Nachbau: Die caption beginnt jedes Mal mit „Das ist ein Nachbau …“ beziehungsweise „Dieses Kanu ist ein Nachbau …“. Ein Feld `label` bekommt der Nachbau nicht, sonst stünde in der Nachweiszeile „Nachbau: Urheber“, und das liest sich falsch. Dem Autor von Z4 stimme ich zu.
- „heute“: „wie er/es heute aussieht“ für Bauten (Reichstag, Lübeck), „heute in einem Museum“ für Stücke (Khipu, Lok), „noch heute“ und „Heute wächst er“ dort, wo der Satz es so will.
- Orte: „im heutigen …“ (Rom, Bronze).
- Alter statt Jahreszahl: In beiden Paketen ist das durchgehalten, nur der Reichstag hat „1990“ (siehe Z3).

**Nebenbefunde in der Nähe (Kein Bestandsschutz)**
- `:mini`-Hinweise, die fast die Antwort sagen oder Erwachsenensprache sind: history-khipu (`questionFeedback.hint` und `:mini`) enthält „Vorräten“ aus der richtigen Antwort. history-rome:mini enthält „Siedlung“ aus der richtigen Antwort. history-maya:mini und history-greece:mini sind abstrakt („berücksichtigt … Gegenwart“, „Bevölkerungsgruppen“). Das stützt Idee 2 des Z3-Entwurfs.
- history-railway:mini „auf einer Karte“: In der App heißt „Karte“ die Wissenskarte. Besser „auf einer Landkarte“.
- Muster `why` = `more[0]` auch bei medieval_cities, voyages1492, steam, railway und electric_light (z. B. Dampf: „Welche Arbeit …?“ → „Dampfmaschinen wurden wichtige Antriebe …“).

### 3. Vorschlag für `more` („Mehr erfahren“)
Für die Bildtexte nichts, Bildtexte haben kein `more`. Lebensdaten von Desaguliers, Tempelnamen in Tikal und der Fundort am Pont du Gard (Gardon, Nîmes) bleiben in Nachweis und Quellen. Die Verbindung zu `building-pont-du-gard` (Idee 1 des Autors) halte ich für sinnvoll: Das Bild mit dem Fluss darunter lädt zum Fehlschluss „Das Wasser kam aus dem Fluss“ ein, und genau den klärt die Bauwerkskarte.

### 4. Unsicher
- Ob der weiße Bau links am Lübecker Markt auch zum Rathaus gehört. Mein Vorschlag nennt nur das dunkle Haus und bleibt damit richtig.
- Die Ausrichtung der Khipu-Maße (Breite oder Höhe).
- Ob die echte Locomotion heute ausgestellt ist („steht in einem Museum“) oder im Magazin liegt.

### Ideen

1. **`why` ist eine Kopie von `more[0]` (Muster aus dem alten Generator).** Anlass: In diesen 17 Karten steht bei 10 der erste `more`-Satz wörtlich als Erklärung nach der richtigen Antwort (ww1, holocaust, berlin_wall_build, reunification, september11, medieval_cities, voyages1492, steam, railway, electric_light). Meist erklärt er nicht, warum die Antwort stimmt, und wer „Mehr erfahren“ öffnet, liest ihn zweimal. Nutzen: Ein Kind bekommt nach dem Treffer einen Satz, der die Antwort begründet (Dampf: „Wasser sammelte sich in Bergwerken. Die Maschine pumpte es heraus.“). Vorschlag: ein Unit-Test „`why` ist nicht gleich `more[0]`“ mit Bestandsliste, die nur kürzer werden darf, und eine Textrunde für die Geschichtskarten. Andere Kategorien habe ich nicht gezählt.
2. **Hinweis der Hauptfrage an zwei Orten (Prüfung fehlt).** Anlass: Bei history-bronze steht derselbe Hinweis in `questionFeedback.hint` (Wissenskarte) und in `history-bronze:mini` (Kreuz und quer). Der Entwurf ändert nur einen, und `koederFunde` (`tests/bildtext-hinweise.test.mjs`) liest nur den Weg über `kartenFragen`. Hinweise in „Kreuz und quer“ prüft also kein Köder-Test. Nutzen gegen einen echten Fehler: Ein Unit-Test verlangt, dass `<id>:mini`.steps[0] gleich `questionFeedback.hint` ist, wo es beides gibt. Oder `koederFunde` liest zusätzlich `CHALLENGE_BANK` aus `app/knowledge-challenge.ts`.

### Für meine Anleitung

1. Im Abschnitt „Wo die Texte liegen“ ergänzen: „Hat eine Karte `questionFeedback.hint`, steht derselbe Hinweis meist auch in `<id>:mini` in `app/challenge-hints.json`. Die Wissenskarte zeigt den ersten, ‚Kreuz und quer‘ (`app/knowledge-challenge.ts`, nur Karten ohne `sensitive`) den zweiten. Ein geänderter Hinweis gilt erst, wenn beide gleich sind.“
2. Bei den Bildtexten ergänzen: „Orte in einer `caption` wie in den Ortszeilen der Karten mit ‚im heutigen …‘ nennen. Die Regel zu ‚Ihr‘ oder ‚Ihre‘ am Satzanfang gilt auch für Bildunterschriften (Maya, Dampf; Z4).“

## Fakten

Helfer: `fakten-pruefer`, 15.12.2026; sein Bericht steht wörtlich darunter (nur die Überschrift der Quellenliste heißt hier „Quellenliste des Helfers“).

Geprüft habe ich alle zehn Karten mit Alt-Text und Bildunterschrift, dazu die Punkte mit ⚠ und die Liste „Offen“. Ein Container-Neustart kam dazwischen; danach habe ich nur noch die beiden Schwesterbilder zu Mohenjo-Daro angesehen. Dateien im Repository habe ich nicht geändert.

Kurz vorweg:
- **Steam:** Die Tafel stammt aus Band 2 von 1744, nicht von 1734. Die Bildunterschrift „rund 280 Jahre“ stimmt trotzdem.
- **Maya:** Der Alt-Text sagt „nah beieinander“; das ist falsch.
- Bei vier Karten ist der Wortlaut ungenau. Alles andere ist belegt.


### Teil A

#### medieval_cities (Lübeck)

- **Aussage:** „Schon im Mittelalter war dieser Platz der Markt der Stadt.“ (Bildunterschrift)
  - **Urteil:** stimmt
  - **Beleg:** Stephan Albrecht, „Die Laube – ein Bautyp als Zeichen der Obrigkeit“, https://doi.org/10.12685/3avpsv05 (emono.unibas.ch), zu Lübeck: „Hier hatte der Rat in den 1240er Jahren begonnen, für seine Zwecke in der Mitte des Marktes ein monumentales Gebäude … zu errichten“. Die Commons-Beschreibung des Bildes lautet „Market day at the market square beside the town hall“.
- **Aussage:** „Dahinter steht das alte Rathaus.“
  - **Urteil:** ungenau
  - **Beleg:** Dieselbe Studie belegt den Bau aus dem 13. Jahrhundert am Markt. Im Deutschen heißt „das Alte Rathaus“ oft „das frühere, nicht mehr genutzte Rathaus“; ein Kind oder Elternteil kann das so lesen.
  - **Vorschlag:** „Dahinter steht das Rathaus aus dem Mittelalter.“
- **Aussage:** Alt-Text: dunkles Backsteinhaus mit grünen Spitztürmchen und runden Löchern; weißes Haus links.
  - **Urteil:** stimmt
  - **Beleg:** Im Bild ist das zu sehen. Die runden Öffnungen sind die „mit großen Kupfersternen gefüllte[n] Windlöcher“ (Albrecht, ebd.). Das weiße Haus links gehört wohl zum Rathaus (Laube); der Alt-Text sagt darüber nichts Falsches.

#### voyages1492 (Santa Maria)

- **Aussage:** „Sie war das größte der drei Schiffe von Kolumbus.“
  - **Urteil:** stimmt
  - **Beleg:**
    - Royal Museums Greenwich, https://www.rmg.co.uk/collections/objects/rmgc-object-153072: „was the largest of three ships used by Christophen Columbus in his first expedition“.
    - Florida Museum (W. F. Keegan), https://www.floridamuseum.ufl.edu/caribarch/columbus.htm: „Columbus was aboard La Gallega, the largest of the three vessels“ und „Santa María was a "nao," slightly larger and more round-bellied than the two caravels“.
- **Aussage:** „Wie sie genau aussah, wissen wir nicht.“
  - **Urteil:** unbelegt (außer bei Wikipedia), aber plausibel
  - **Beleg:** Einen Wortlaut aus einer Fachquelle habe ich nicht gefunden. Indirekt spricht dafür:
    - Das Wrack ist nie gefunden worden.
    - Nachbauten weichen voneinander ab (RMG zeigt eine Rekonstruktion von 1892).
  - **Vorschlag:** So lassen, aber eine Fachquelle nachtragen. Alternativ etwas vorsichtiger: „Wie sie genau aussah, weiß heute niemand sicher.“
- **Aussage:** „Das ist ein Nachbau“ und der Alt-Text
  - **Urteil:** stimmt
  - **Beleg:** Geograph belegt den Besuch des Nachbaus in Sovereign Harbour, Eastbourne, vom 18. bis 29.06.2026. Das Bild passt zum Alt-Text: dunkles Holz, Masten, eingerollte Segel, rot-gelbe Fahne rechts, moderne Häuser.

#### steam (Desaguliers-Tafel)

- **Aussage:** „Dieses Bild ist rund 280 Jahre alt. Es stammt aus einem Buch …“
  - **Urteil:** stimmt, aber das Jahr dahinter ist 1744, nicht 1734
  - **Beleg:**
    - archive.org, Objekt `0028ACOU` (die Scanquelle auf Commons), Metadaten „volume: 2“.
    - Titelblatt (Seite n0): „Vol. II. Adorn'd with Forty-six Copper-Plates. LONDON: Printed for W. Innys … M. Senex … T. Longman … M.DCC.XLIV“.
    - Druckerlaubnis: „Nov. 17. 1743 At a Meeting of the ROYAL SOCIETY, Imprimatur, M. FOLKES“.
    - archive.org `courseofexperime00john_0`: „The first edition of volume 1, published in 1734 … second edition of volume 1 together with the first edition of volume 2“, Jahr 1744.
    - Science Museum Group, Demainbray-Modell (co2000): „described by J. T. Desaguliers … in 1744“.
    - 2026 − 1744 = 282, also „rund 280“.
  - **Fehler an anderer Stelle:** Der Commons-Titel („1734“) und der Satz „Bildtexte sagen 1734“ in `docs/entwurf/2026-12-14-zeitreise-z3-z4-ersatz.md` sind falsch. Auch die `foto_id` `desaguliers-newcomen-maschine-1734` trägt das falsche Jahr. Sie ist noch nicht ins Repo gebaut; die neue ID sollte darum ohne Jahr sein oder 1744 tragen. Der Bildnachweis sollte 1744 nennen.
- **Aussage:** „Ihr großer Holzbalken bewegte sich wie eine Wippe.“
  - **Urteil:** stimmt
  - **Beleg:**
    - Kartenquelle SMG Haydock, https://collection.sciencemuseumgroup.org.uk/objects/co8404624/haydock-colliery-steam-engine: „It got its name from the large wooden beam, which rocked up and down in a see-saw motion.“
    - Desaguliers, Bd. 2: Der Balken ist „moveable upon the Center“; ein Ende sinkt und hebt „the contrary End“.
- **Aussage:** Alt-Text „Eine alte Zeichnung in Schwarz und Weiß …“
  - **Urteil:** stimmt, ein Wort ist ungenau
  - **Beleg:**
    - Im Bild zu sehen sind: Schornstein mit Rauch links, Feuer unter dem runden Kessel, hohes rundes Gefäß (Zylinder) darüber, schräger Balken, Ketten am rechten Ende und ein kleiner sitzender Mann unten in der Mitte.
    - Es ist ein Kupferstich („Copper-Plates“); das Bildetikett sagt „Historischer Druck“.
  - **Vorschlag:** „Ein altes Bild in Schwarz und Weiß.“ So widerspricht der Alt-Text dem Etikett nicht.

#### railway (Locomotion)

- **Aussage:** Nachbau der Lok von der Eröffnung; „Die echte Lok gibt es noch. Sie ist aber zu empfindlich zum Fahren.“
  - **Urteil:** stimmt
  - **Beleg:**
    - Kartenquelle NRM-Blog (Andrew McLean, 23.01.2020), https://blog.railwaymuseum.org.uk/shildon-the-cradle-of-the-railways-and-locomotion-no-1/: „As the original Locomotion was too fragile to operate, a working replica was commissioned.“ und „made a momentous journey on 27 September 1825“.
    - Commons: „1975 replica … owned by the National Railway Museum“.
- **Aussage:** Alt-Text (Person mit hohem Hut, dunkle Wagen und gelber Wagen, Dampf, Herbstwald)
  - **Urteil:** stimmt
  - **Beleg:** Im Bild zu sehen.

#### electric_light (Edison-Lampen)

- **Aussage:** „Die linke kann man schon einschrauben, so wie Lampen heute.“
  - **Urteil:** stimmt
  - **Beleg:**
    - SPARK Museum, https://www.sparkmuseum.org/edisons-screwed-up-idea/: „First Screw-base incandescent lamp, 1880. SPARK Museum collection“ und „The simplicity and effectiveness of the Edison's screw base led to its widespread adoption, and becoming an industry standard in the United States, and around the world.“
    - Schild im Bild: „Kerosene Can Lid Base First Screw-in Base 1880“.
    - Das rechte Schild: „New Year's Eve Demonstration lamp 1879 Cardboard Filament“.
    - Die Jahre 1879 und 1880 widersprechen dem Kartenjahr 1879 nicht.
- **Aussage:** „aus Edisons Werkstatt“
  - **Urteil:** ungenau, als Vereinfachung aber vertretbar
  - **Beleg:** SPARK schreibt „Edison, and his devoted team of assistants … Edison's famous Menlo Park laboratory“.
  - **Vorschlag:** „aus Edisons Labor“. „Labor“ ist genauer und passt zu „Menlo Park“ auf der Karte.
  - **Antwortbezug:** Weder „Werkstatt“ noch „Labor“ bestätigt die falsche Antwort „Eine einzige Person erfand alles allein“. Noch neutraler wäre „aus Edisons Labor, wo ein ganzes Team arbeitete“. Das ist aber kein Muss, denn die richtige Antwort sollte die Bildunterschrift nicht vorsagen.
- **Aussage:** Alt-Text
  - **Urteil:** stimmt
  - **Beleg:** Im Bild zu sehen: links ein Sockel mit Rillen und Metallgewinde, rechts ein schwarzer Sockel mit Haken, darüber ein elektrischer Stift mit Rad.
  - Kleinigkeit: Die Schilder „liegen“ eher, als dass sie „stehen“.

### Teil B

#### maya (Tikal)

- **Aussage:** „rund 1300 Jahre alt“
  - **Urteil:** stimmt
  - **Beleg:** Penn Museum, Expedition, William R. Coe, „Tikal: Ten Years of Study of a Maya Ruin“ (1965), https://www.penn.museum/sites/expedition/tikal-2/: „Temple I … was built about the year A.D. 700, while Temple II, across the Great Plaza from it, was constructed perhaps no more than a year or so earlier.“
  - **Kartenjahr:** Die Karte hat 250. Das ist der Beginn der Klassik, nicht das Baujahr der Tempel; ein Widerspruch entsteht nicht.
- **Aussage:** „Ihre Spitzen ragen weit über den Wald hinaus.“
  - **Urteil:** ungenau („weit“ ist nicht belegt)
  - **Beleg:** Coe, ebd.: „The great limestone temples protrude above the jungle, a familiar view from Temple IV.“
  - **Vorschlag:** „Ihre Spitzen ragen über den Wald hinaus.“
- **Aussage:** Alt-Text „Zwei hohe Tempel … stehen nah beieinander.“
  - **Urteil:** falsch
  - **Beleg:**
    - Coe, ebd.: Tempel II steht „across the Great Plaza“ von Tempel I.
    - Die Commons-Beschreibung sagt „Temple I (back, left) and II (front, right), seen from Temple IV“. Die Tempel überdecken sich nur in der Sicht von Tempel IV.
  - **Vorschlag:** „Zwei hohe Tempel aus hellem Stein. Von hier aus sieht man einen hinter dem anderen.“

#### greece (Hephaistos-Tempel)

- **Aussage:** „fast 2500 Jahre alt“; „Er steht auf einem Hügel über der Agora.“
  - **Urteil:** stimmt
  - **Beleg:**
    - Villanova University, Falvey Library, https://grecoroman.library.villanova.edu/ancient-greece/cities/athens/temple-hephaistos/: „located on top of Agoraios Kolonos hill, to the west of the Agora of Athens. It was built between 460 and 420 BC“.
    - Das ergibt 2446 bis 2486 Jahre, also „fast 2500“. Es passt zum Kartenjahr −450.
    - Commons: „as seen from the Ancient Agora“.
- **Aussage:** „So hieß der große Platz der Stadt.“
  - **Urteil:** stimmt als Vereinfachung
  - **Beleg:** Einen eigenen Wortlaut für „großer Platz“ habe ich nicht gesucht (siehe „Nicht geprüft“). Dass die Agora der zentrale Platz Athens war, ist Lehrbuchwissen.
- **Aussage:** Alt-Text
  - **Urteil:** stimmt
  - **Beleg:** Im Bild zu sehen.

#### rome (Pont du Gard)

- **Aussage:** „rund 2000 Jahre alt“; „in Frankreich, weit weg von Rom“
  - **Urteil:** stimmt
  - **Beleg:** Offizielle Seite, https://www.pontdugard.fr/en/discover: „This monumental aqueduct, built in the 1st century AD, holds the record for the highest Roman aqueduct bridge in the world at 49 metres high.“ Die FAQ der Seite sagt „water flowed 2000 years ago“.
  - Die Datierung der UNESCO konnte ich nicht lesen (403).
- **Aussage:** „Der Pont du Gard ist ein Aquädukt der Römer.“
  - **Urteil:** ungenau
  - **Beleg:**
    - pontdugard.fr, ebd.: „The aqueduct, of which the Pont du Gard is the most spectacular part, once covered 50 kilometres to carry water from Uzès to Nîmes“.
    - Die Karte selbst sagt im Feld `more`: „Nicht jeder Abschnitt ist eine hohe Brücke; vieles verläuft nahe am Boden oder durch Tunnel.“
    - Die Bildunterschrift setzt Brücke und Aquädukt gleich. Damit festigt sie die Fehlvorstellung, die die Karte abbauen will.
  - **Vorschlag:** „Der Pont du Gard ist ein Teil einer Wasserleitung der Römer.“ oder „… die berühmte Brücke eines Aquädukts der Römer.“
  - **Antwortbezug:** Das verrät die richtige Antwort „Wasser zu Siedlungen leiten“ nicht wörtlich. Das Wort „Wasserleitung“ steht aber im Text der Karte; bei Bedenken „Teil eines Aquädukts“ nehmen.
- **Aussage:** Alt-Text (drei Reihen Bögen, Spiegelung, Kiesstreifen, grauer Himmel)
  - **Urteil:** stimmt
  - **Beleg:** Im Bild zu sehen; Commons sagt „downstream view“.

#### khipu (Cleveland 1940.469)

- **Aussage:** „Ein Khipu aus der Inka-Zeit, heute in einem Museum.“
  - **Urteil:** stimmt
  - **Beleg:** Cleveland Museum of Art, offene Schnittstelle https://openaccess-api.clevelandart.org/api/artworks/1940.469: „Inka Khipu (Fiber Recording Device), c. 1400–1532. Peru, Inca Period … Cords, knotted and twisted; cotton and wool“.
  - **Hinweis:** Die Karte nennt bei „Wann“ 1425–1532, das Museum c. 1400–1532. Die Bildunterschrift nennt kein Jahr, darum gibt es keinen Widerspruch.
- **Aussage:** „An einer gebogenen Hauptschnur hängen viele Schnüre. Sie haben Knoten und verschiedene Farben.“
  - **Urteil:** stimmt mit Einschränkung
  - **Beleg:**
    - Im Bild sind Knoten als Verdickungen zu sehen, dazu dunkelbraune, hellbraune und weiße Fäden.
    - Das Museum nennt „knotted“ und „cotton and wool“.
    - Die Hauptschnur ist nur für die Ausstellung im Bogen gelegt. Ein Khipu hat keine „gebogene“ Hauptschnur als Merkmal.
  - **Vorschlag:** „An einer Hauptschnur, hier im Bogen gelegt, hängen viele Schnüre.“ oder „gebogenen“ einfach streichen.
- **Bildnachweis (nur Hinweis):** Die Quellenzeile im Entwurf nennt 85 × 108 cm (wie Commons). Das Museum gibt heute an: „overall: 113 x 137.2 cm“.
- **Aussage:** Alt-Text
  - **Urteil:** stimmt
  - **Beleg:** Im Bild zu sehen: Fächer, drei Farbtöne, Schlingen oben.

#### mohenjo-daro

- **Zeigt das Bild wirklich Mohenjo-Daro?**
  - **Urteil:** ja; die GPS-Angabe ist ein festgefrorener, alter Standort
  - **Beleg:**
    - Über die Commons-API habe ich die Uploads desselben Nutzers (Qurats) vom 16.11.2013 verglichen. „Stupa Moenjodaro.jpg“ (12:20), „The great bath full view - Mohenjo-daro.jpg“ (12:34), das Bazar-Bild (13:42) und „Moenjodaro Street.jpg“ (13:43) haben alle genau dieselben Koordinaten: 25.40628833, 68.34074972 (bei Hyderabad/Jamshoro).
    - Die Schwesterbilder habe ich angesehen. Sie zeigen eindeutig das Große Bad und die buddhistische Stupa von Mohenjo-Daro; auf dem Schild im Stupa-Bild steht „No Entry At Stupa“.
    - Die Commons-Kategorie ist „Mohenjo-daro“.
  - **Vorschlag:** Den Bildnachweis so lassen und die Koordinaten nicht als Ort verwenden.
- **Aussage:** „Menschen wohnten hier vor über 4000 Jahren.“
  - **Urteil:** stimmt
  - **Beleg:** Die Karte nennt das 3. Jahrtausend v. Chr. und das Jahr −2500. Das ergibt mehr als 4000 Jahre; es gibt keinen Widerspruch zum Kartenjahr.
  - Die UNESCO-Seite selbst konnte ich nicht lesen (403).
- **Aussage:** Alt-Text „Die Mauern sind aus hellbraunen Ziegeln.“
  - **Urteil:** stimmt
  - **Beleg:** Im Bild sind Ziegel deutlich zu sehen. „Ziegel“ umfasst nach Duden gebrannte und ungebrannte Steine. Damit bleibt der Satz neutral zum Vorbehalt im `sourceNote` der Karte. Nicht „gebrannt“ hinzufügen.
- **Aussage:** Alt-Text „Rechts liegen einige Ziegel in flachen Stapeln.“
  - **Urteil:** ungenau
  - **Beleg:** Im Bild sind das niedrige, gemauerte Reste, keine losen Stapel.
  - **Vorschlag:** „Rechts stehen niedrige Reste aus Ziegeln.“
- **Aussage:** „Die Mauern hier sind lang und gerade.“
  - **Urteil:** stimmt
  - **Beleg:** Im Bild zu sehen.
  - **Antwortbezug:** Die Bildunterschrift verrät weder „Straßen und ein System von Abläufen“ noch „Dass es hier einen Weg für Wasser gab“.
- **SD-41:** Laut Entwurf steht das für „Buddhist Stupa, Mohenjo-daro“. Das stützt sich nur auf Wikipedia; geprüft habe ich es nicht.

### Gegenprüfung mit den Antworten

Ich habe alle zehn Bildunterschriften von Hand gegen die richtigen und falschen Antworten und gegen die Tipps aus `app/challenge-hints.json` gelesen. Keine Bildunterschrift sagt eine richtige Antwort wörtlich, und keine passt zu einer falschen. Ein Skript lief dafür nicht.


**Quellenlage:** Für Bildtexte gut. Fast alle Aussagen tragen Museen, Fachbibliotheken oder die Betreiber der Stätten im Wortlaut: SMG, NRM, SPARK, Penn Museum, Villanova, pontdugard.fr, Cleveland, RMG und Florida Museum. Desaguliers habe ich am Originalscan selbst geprüft. Schwach sind zwei Stellen:
- „Wie sie genau aussah, wissen wir nicht“: nur Wikipedia und indirekte Hinweise.
- Die Commons-Angaben bei Desaguliers (Jahr und „vol. 1 Plate 19“) und beim Khipu (Maße) sind veraltet oder falsch. Der Bildnachweis sollte den Quellen folgen.

**Nicht geprüft:**
- UNESCO-Seiten (Tikal, Athen, Pont du Gard, Mohenjo-Daro): Sie gaben auf curl und WebFetch 403. Den Weg über Wayback hat die Sicherheitsregel abgelehnt; ich habe ihn nicht umgangen.
- Die Lübecker Bauforschung von Renn (Heidelberg Propylaeum, Bot-Sperre).
- Agora als „großer Platz“: kein eigener Wortlaut gesucht.
- Ob das Lübecker Rathaus heute noch als Rathaus dient.
- Die Bedeutung von SD-41.
- Ein Wortlaut für „Aussehen der Santa Maria unbekannt“ außerhalb von Wikipedia.
- Britannica (gesperrt) und agora.ascsa.net (Bot-Sperre).

### Ideen

1. **Jahr der Tafel richtigstellen, bevor es sich festsetzt.**
   - `foto_id` ohne Jahr oder mit 1744 anlegen.
   - Im Bildnachweis „Bd. 2, 1744“ nennen.
   - Den Satz „Bildtexte sagen 1734“ in `docs/entwurf/2026-12-14-zeitreise-z3-z4-ersatz.md` berichtigen.
   - Nutzen: Kein Kind und kein Elternteil findet später „1734“ im Nachweis neben „rund 280 Jahre“ (das wären 292).
   - Beleg: Titelblatt von archive.org `0028ACOU`, „M.DCC.XLIV“.
2. **Die vorgeschlagene Verbindung `history-rome` ↔ `building-pont-du-gard` ist fachlich echt.** pontdugard.fr nennt die Brücke „the most spectacular part“ der 50 km langen Leitung nach Nîmes. Der Satz sollte aber „Teil eines Aquädukts“ sagen, nicht „ist ein Aquädukt“. Sonst widerspricht er dem Feld `more` der Rom-Karte, und Kinder lernen „Aquädukt = hohe Brücke“.

### Für meine Anleitung

1. **Ersatzwege, wenn UNESCO gesperrt ist:** whc.unesco.org ist auf curl und WebFetch gesperrt, Wayback blockt die Sicherheitsregel. Ersatz sind die Betreiber der Stätten (pontdugard.fr/en/discover), Penn Expedition (penn.museum/sites/expedition/…) und die Villanova Falvey Library. Wegen einer Bot-Sperre (Anubis) nicht erreichbar sind Heidelberg Propylaeum und agora.ascsa.net.
2. **Zwei Prüfwege für Bilder:**
   - GPS bei Commons-Fotos: Über die API (`list=usercontribs`, dann `prop=coordinates`) die Bilder desselben Fotografen vom selben Tag vergleichen. Haben Bilder bekannter Bauwerke dieselben Koordinaten, ist der GPS-Wert ein alter Standort und sagt nichts über den Ort.
   - Jahr einer Buchtafel: Titelblätter in mehrbändigen Werken über `archive.org/download/<id>/page/n<k>_w700.jpg` lesen (römische Jahreszahl, Band). Das Commons-Jahr gilt oft für Band 1, nicht für die Tafel.

### Quellenliste des Helfers

- https://doi.org/10.12685/3avpsv05
- https://www.rmg.co.uk/collections/objects/rmgc-object-153072
- https://www.floridamuseum.ufl.edu/caribarch/columbus.htm
- https://archive.org/details/0028ACOU
- https://archive.org/details/courseofexperime00john_0
- https://collection.sciencemuseumgroup.org.uk/objects/co8404624/haydock-colliery-steam-engine
- https://collection.sciencemuseumgroup.org.uk/objects/co2000
- https://blog.railwaymuseum.org.uk/shildon-the-cradle-of-the-railways-and-locomotion-no-1/
- https://www.sparkmuseum.org/edisons-screwed-up-idea/
- https://www.penn.museum/sites/expedition/tikal-2/
- https://grecoroman.library.villanova.edu/ancient-greece/cities/athens/temple-hephaistos/
- https://www.pontdugard.fr/en/discover
- https://openaccess-api.clevelandart.org/api/artworks/1940.469
- Commons-API (usercontribs und coordinates, Nutzer Qurats, 16.11.2013)

Arbeitsdateien (nicht im Repo):
- /tmp/claude-0/s/245646116875/scratchpad/fakten-z4/karten.txt
- /tmp/claude-0/s/245646116875/scratchpad/fakten-z4/img/

## Entscheidung (Claude, 15.12.2026)

Richtig geht vor einfach. Wo Fakten und Kinder-Redaktion verschiedene Fassungen vorschlagen, steht hier die zusammengeführte. Geänderte Texte gehen in die Nachprüfung (unten), nur an das berührte Fach.

| Text | Fakten | Kinder | Stufen | Entscheidung und Grund |
|---|---|---|---|---|
| medieval_cities, caption | „das alte Rathaus“ liest sich als „früheres“ | Muster „wie er heute aussieht“; welches Haus? | passt (Z4-8) | **Fassung der Kinder-Redaktion:** „Der Marktplatz in Lübeck, wie er heute aussieht. Schon im Mittelalter war hier der Markt. Das dunkle Haus mit den grünen Türmchen ist das Rathaus.“ Die Fakten-Nachprüfung bestätigt, dass es heute noch als Rathaus dient. |
| voyages1492, caption | „Wie sie genau aussah, wissen wir nicht“ ist nur bei Wikipedia belegt | bleibt | passt, „wissen wir nicht“ meidet die Falle „niemand“ | Bleibt, Quellen RMG und Florida Museum. Die Fakten-Nachprüfung sucht eine Fachquelle (etwa: keine Baupläne erhalten); fehlt sie, kommt ein Ersatzsatz zum Strandgut vor Haiti Weihnachten 1492. „Weiß heute niemand sicher“ fällt aus, wegen der Falle „Dort lebte noch niemand“. |
| steam, caption | stimmt | „Ihr“ am Satzanfang klingt nach Anrede | passt | **Neu, Satz 3:** „Der große Holzbalken oben bewegte sich wie eine Wippe.“ |
| steam, alt_de | „Zeichnung“ widerspricht dem Label „Historischer Druck“ | „kleiner Mann“ liest sich als kleinwüchsig | – | **Übernommen:** „Ein altes Bild in Schwarz und Weiß.“ und „Unten in der Mitte sitzt ein Mann. Er ist sehr klein gezeichnet.“ |
| steam, Nachweis und Foto-ID | Tafel aus Band 2 von 1744, nicht 1734 | Lebensdaten weglassen | – | Foto-ID ohne Jahr (etwa `desaguliers-newcomen-maschine`), Nachweis „Bd. 2, 1744“, Urheber ohne Lebensdaten. Im Ersatzbericht vom 14.12. steht jetzt eine Berichtigung. |
| railway, caption | stimmt | „Eröffnung“ unklar; wo steht die echte Lok? | passt | **Vorläufig:** „Das ist ein Nachbau der Lok von der Eröffnungsfahrt. Die echte Lok gibt es noch. Sie ist zu empfindlich zum Fahren.“ Bestätigt die Fakten-Nachprüfung, dass die echte Lok ausgestellt ist (Shildon), kommt die Fassung der Kinder-Redaktion: „Die echte Lok steht heute in einem Museum.“ Quelle: Blog des NRM. |
| railway:mini | – | „Karte“ heißt in der App die Wissenskarte | – | „Karte“ → „Landkarte“. |
| electric_light, caption | „Werkstatt“ ungenau, als Vereinfachung vertretbar | „Werkstatt“ kennen Kinder besser | gleich schwer (Z4-7) | Bleibt mit „Werkstatt“. URL sparkmuseum.org/edisons-screwed-up-idea/. |
| electric_light, alt_de | – | „Rillen aus Metall“ unklar; Schilder | – | **Übernommen:** „Die linke hat unten einen Sockel aus Metall mit Rillen.“ und „Daneben liegen kleine Schilder auf Englisch.“ |
| electric_light:mini | – | – | alter Köder `alles ~ alles` (Z4-7) | **Neu:** „Für helles Licht im Haus braucht es Lampen, Kabel, Schalter und Kraftwerke. Schafft so viel Arbeit ein Mensch, oder braucht es eine große Gruppe?“ Den Köder-Eintrag streichen, `BESTAND_HOECHSTENS` um 1 senken. Die Kraftwerke prüft der `fakten-pruefer` nach (Edison 1882, Pearl Street). |
| maya, caption | „weit“ ist nicht belegt | „Ihre“ am Satzanfang | passt (Z4-5) | **Neu:** „Zwei Tempel in der Maya-Stadt Tikal, rund 1300 Jahre alt. Die Spitzen ragen über den Wald hinaus.“ Quelle Penn Museum. |
| maya, alt_de | „nah beieinander“ ist falsch | – | – | **Neu, Anfang:** „Zu sehen sind zwei hohe Tempel aus hellem Stein. Von hier aus steht einer hinter dem anderen.“ |
| greece, caption | stimmt | bleibt | passt | Bleibt, Quelle Villanova. |
| rome, caption | „ist ein Aquädukt“ ungenau: die Brücke ist ein Teil der Leitung | Brücke zuerst, „im heutigen Frankreich“ | passt (Z4-2) | **Neu:** „Diese Brücke der Römer heißt Pont du Gard. Sie ist Teil eines Aquädukts und rund 2000 Jahre alt. Sie steht im heutigen Frankreich, weit weg von Rom.“ So lernt kein Kind „Aquädukt = hohe Brücke“, und `more` der Karte bleibt wahr. |
| rome:mini | – | „Siedlung“ steckt in der richtigen Antwort | Tipp schickt zum falschen Namen, „Leitung“ stützt „Nachrichten“ (Z4-1) | **Neu (Stufen):** „Die Menschen in römischen Städten brauchten jeden Tag viel zum Trinken und Waschen. Das holte man oft aus Quellen weit weg. Was brachte ein Aquädukt also in die Stadt?“ Nachprüfung: Fakten zu „Quellen weit weg“ (Uzès nach Nîmes), Kinder zum Wortlaut. |
| khipu, caption | „gebogen“ nur für die Ausstellung; Maße laut Museum 113 × 137,2 cm | Sätze 2 und 3 doppeln „Kurz erklärt“; ein Maß fehlt | „Knoten“ vertretbar (Z4-3) | **Neu:** „Ein Khipu aus der Inka-Zeit, heute in einem Museum. An einer Hauptschnur hängen viele Schnüre mit Knoten. Ausgebreitet ist es über einen Meter breit.“ Beide Maße liegen über 1 m, die Ausrichtung spielt also keine Rolle; der `fakten-pruefer` bestätigt es. Maße im Nachweis 113 × 137,2 cm. |
| mohenjo-daro, caption | stimmt | „Mauern“ dreimal; zum Hinschauen auffordern | passt (Z4-4) | **Fassung der Kinder-Redaktion:** „Ausgegrabene Mauern in Mohenjo-Daro. Hier wohnten vor über 4000 Jahren Menschen. Sieh mal, wie lang und gerade die Mauern sind.“ |
| mohenjo-daro, alt_de und Nachweis | „Stapel“ ungenau; GPS ist ein alter Standort | – | – | **Übernommen:** „Rechts stehen niedrige Reste aus Ziegeln.“ Die GPS-Koordinaten nicht als Ort verwenden. |
| Verbindung `history-rome` ↔ `building-pont-du-gard` | fachlich echt, mit „Teil eines Aquädukts“ | sinnvoll | – | Kommt mit dem Einbau Z3/Z4; der Satz sagt „Teil eines Aquädukts“. |
| Profi-Fragen Khipu und Mohenjo-Daro (Absolutwort) | – | – | Ratemuster (Z4-6) | Ins BACKLOG zu „Experte ehrlich machen“, zusammen mit Bronze (Z3-5). |
| Lücken der Stufen (alle zehn Karten) | – | – | Experten-Fragen fehlen | Ins BACKLOG zu „Experte ehrlich machen“. |

### Nachprüfung (nur Geändertes)

- `fakten-pruefer`: Lübecker Rathaus heute noch Rathaus, Fachbeleg für „Wie sie genau aussah, wissen wir nicht“ (Santa Maria), Locomotion heute ausgestellt, Khipu über 1 m, „Quellen weit weg“ im Rom-Hinweis, Kraftwerke im Edison-Hinweis, Rom-caption mit „Teil eines Aquädukts“.
- `kinder-redaktion`: Rom-caption, Rom-Hinweis, Edison-Hinweis, Khipu-caption, Maya-alt.
- `stufen-pruefer`: Rom- und Edison-Hinweis in der zusammengeführten Fassung gegen die Fallen.
- Ergebnis: [Nachprüfung Runde 2 für Z3 und Z4](2026-12-15-bildtexte-zeitreise-z34-nachpruefung.md) mit eigener Entscheidung; dort stehen die Fassungen, die für den Einbau gelten, wo sie von dieser Tabelle abweichen.

## Was daraus wurde (Claude, 15.12.2026)

Weitere Berichte kommen über diesen Abschnitt; die Zählung läuft über die ganze Datei.

- Ideen 1 und 2 (Stufen): übernommen in `BACKLOG.md`: „Längenmuster“, „Hinweise der Bank“
- Anleitung 1 und 2 (Stufen): übernommen in `.claude/agents/stufen-pruefer.md`: „steht der Hinweis an zwei Orten“, „die einzige mit oder die einzige ohne solches Wort“
- Idee 3 (Kinder): übernommen in `BACKLOG.md`: „wörtlich als Erklärung“
- Idee 4 (Kinder): übernommen in `BACKLOG.md`: „an beiden Orten gleich ist oder mit Grund abweicht“
- Anleitung 3 und 4 (Kinder): übernommen in `.claude/agents/kinder-redaktion.md`: „Ein geänderter Hinweis gilt erst, wenn beide gleich sind“, „klingt nach Anrede“
- Idee 5 (Fakten): Berichtigung übernommen in `docs/entwurf/2026-12-14-zeitreise-z3-z4-ersatz.md`: „M.DCC.XLIV“; Foto-ID ohne Jahr und der Nachweis Bd. 2, 1744 kommen mit dem Einbau Z3/Z4.
- Idee 6 (Fakten): kommt mit dem Einbau Z3/Z4 (Verbindungssatz mit „Teil eines Aquädukts“), siehe Entscheidung.
- Anleitung 5 und 6 (Fakten): übernommen in `.claude/agents/fakten-pruefer.md`: „Bot-Sperre“, „alter Standort“, „Titelblatt des Bandes“
