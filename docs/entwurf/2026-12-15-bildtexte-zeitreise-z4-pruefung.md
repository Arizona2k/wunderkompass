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

## Was daraus wurde (Claude, 15.12.2026)

Weitere Berichte kommen über diesen Abschnitt; die Zählung läuft über die ganze Datei.

- Ideen 1 und 2 (Stufen): offen
- „Für meine Anleitung“ 1 und 2 (Stufen): offen
- Ideen 3 und 4 (Kinder): offen
- „Für meine Anleitung“ 3 und 4 (Kinder): offen
