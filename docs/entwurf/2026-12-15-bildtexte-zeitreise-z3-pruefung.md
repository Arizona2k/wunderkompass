# Bildtexte Zeitreise Z3: Prüfung (15.12.2026)

Geprüft wird der [Entwurf des `karten-autor`](2026-12-15-bildtexte-zeitreise-z3-entwurf.md) (Bilder aus dem [Bildbericht Z3/Z4](2026-12-14-zeitreise-z3-z4-bilder.md) und dem [Ersatzbericht](2026-12-14-zeitreise-z3-z4-ersatz.md)). Die Berichte stehen wörtlich darunter, in der Reihenfolge ihres Eintreffens; am Ende folgt „Entscheidung“.

Ideen und Vorschläge „Für meine Anleitung“ werden über die ganze Datei durchgezählt, in der Reihenfolge der Abschnitte (siehe „Was daraus wurde“ am Ende).

## Stufen

Helfer: `stufen-pruefer`, 15.12.2026, ein Auftrag für Z3 und Z4. Hier steht wörtlich sein Teil Z3; Teil Z4, seine Ideen und „Für meine Anleitung“ stehen in der [Prüfung Z4](2026-12-15-bildtexte-zeitreise-z4-pruefung.md).

Grundlage für Z3 und Z4: Ich habe den Stand des Branches `claude/clever-ritchie-shz6pi` (add06f05) gelesen. Alle 17 Karten habe ich mit `kartenFragen` über alle Stufen ausgegeben: Hauptfrage, Zusatz- und Challenge-Fragen, Hinweise, `wrongReasons`, Titel, `intro`, Absätze, `more` und die Denkbausteine (`app/bronze-evidence.tsx`, `app/history-evidence.tsx`). Keine der 17 Karten hat eine Experten-Frage oder „Stimmt das?“. `bildtextFunde` und `koederFunde` habe ich nach der Anleitung als Kopie gemessen: Block mit `sed` kopiert, mit `diff` als gleich belegt, mit `test-runtime` gestartet. Dabei hatten die 17 Karten die Bildunterschriften aus den Entwürfen und die drei neuen Hinweise. Skripte liegen in /tmp/claude-0/s/245646116875/scratchpad/stufen/.

### 1. Gesamteindruck
Die 7 Bildunterschriften ändern an keiner Stufe die Schwierigkeit. Auf 6 der 7 Karten gibt es nur die Entdecker-Hauptfrage. Bei Wiedervereinigung und Mauerbau steht deren Antwort ohnehin schon im Titel oder in der Einleitung. Handlungsbedarf gibt es nur bei history-bronze: beim Wort „alle“ in der Bildunterschrift und weil es den Hinweis zweimal gibt. Die zwei anderen neuen Hinweise passen.

### 2. Einstufung
- history-polynesia (Hauptfrage): Entdecker. Die Bildunterschrift schließt Geräte aus, nennt aber nicht Sterne und Wellen.
- history-bronze (Hauptfrage): Entdecker im Gedanken. Der Wortlaut ist heute zu schwer für 6-Jährige, siehe Befund Z3-3.
- history-bronze:material, history-bronze:limits: Profi bleibt. Die Bildunterschrift verrät nichts.
- history-reunification, history-ww1, history-holocaust, history-berlin_wall_build, history-september11 (je Hauptfrage): Entdecker. Die Bildunterschriften sind neutral oder sagen sinngemäß dasselbe wie Titel und Einleitung.

### 3. Befunde

**Z3-1 history-bronze, Hinweis an zwei Orten (vor dem Einbau beheben).**
- Der Entwurf ändert nur `questionFeedback.hint` (`app/world-catalog.json`).
- In `app/challenge-hints.json` steht unter `history-bronze:mini` als `steps[0]` weiter der alte Text: „Unterscheide den Namen eines Zeitabschnitts vom Werkstoff eines einzelnen Gegenstands.“
- Diesen alten Text zeigen Wissens-Challenge „Leicht“ und „Kreuz und quer“ auf Entdecker. `CHALLENGE_BANK` in `app/knowledge-challenge.ts` nimmt `hintBank[t.id+':mini']`. Die Karte ist nicht `sensitive`, also läuft sie dort mit.
- `koederFunde` sieht diese Fassung nicht mehr, weil `kartenFragen` den ersten Schritt durch `feedback.hint` ersetzt.
- Vorschlag: denselben neuen Text an beiden Orten eintragen: „Bronzezeit ist nur der Name einer langen Zeit. Er sagt nicht, woraus jedes einzelne Ding gemacht war.“

**Z3-2 Köder-Eintrag history-bronze.**
- Mit dem neuen Hinweis meldet `koederFunde` für die 17 Karten nur noch den alten Eintrag `history-electric_light: alles ~ alles`. Vorher waren es zusätzlich `history-bronze: gegenstands ~ gegenstand`.
- Der Eintrag `"history-bronze: gegenstands ~ gegenstand"` (Zeile 28 in `tests/fixtures/hinweis-koeder-bestand.json`) **muss** also wegfallen, nicht nur „kann“. Sonst wird der Test rot („Eintrag trifft nicht mehr“).
- Die Liste hat heute 100 Einträge, `BESTAND_HOECHSTENS = 100`. Danach sind es 99, also `BESTAND_HOECHSTENS` auf 99 setzen.
- Kommt vorher Z2 dazu (Zeile 31, `history-web`, steht auf diesem Branch noch drin), dann 98.

**Z3-3 history-bronze caption, Satz 2 „Man fand sie alle zusammen in Russland.“**
- Das Foto zeigt einen Fund, der ganz aus Bronze ist. Zusammen damit klingt „alle“ wie die Entdecker-Falle „Jeder bronzezeitliche Gegenstand musste aus Bronze bestehen.“
- Für Profi ist es heikel bei history-bronze:limits. Dort ist „Alle Menschen der Gegend nutzten nur Bronze.“ die richtige Antwort, nämlich der Satz, der zu viel behauptet. Das „alle“ oben lässt die Verallgemeinerung natürlich wirken, und die Aufgabe wird aus dem falschen Grund schwerer.
- Vorschlag: „Diese Werkzeuge aus Bronze sind über 3000 Jahre alt. Man fand sie zusammen an einer Stelle in Russland. Die langen, gebogenen Klingen sind Sicheln zum Ernten von Getreide.“
- „An einer Stelle“ macht den Einzelfund sichtbar. Das ist genau der Gedanke von :limits, ohne die Antwort zu nennen. Gemessen: kein neuer Wortstamm gegen eine Antwort.
- Die Frage des Autors zum reinen Bronzefoto: Ohne „alle“ ist es vertretbar. Die Einleitung direkt darüber sagt, dass Steinwerkzeuge nicht verschwanden. „Stein“ soll weiter nicht in die Bildunterschrift, sonst steht die Entdecker-Antwort zweimal oben.

**Z3-4 history-bronze, Hauptfrage (alter Stand, Regel „Kein Bestandsschutz“).**
- „bronzezeitlichen Fundzusammenhang“, „Museumsbefund“ und „grundsätzlich“ sind beim Vorlesen für 6-Jährige nicht machbar. Der Gedanke selbst passt zu Entdecker.
- Vorschlag nur für die Frage, die Antworten bleiben, ein Alias ist nicht nötig: „Forscher finden einen Hammer aus Stein. Er stammt aus der Bronzezeit. Was passt dazu?“
- Bei alten Runden der Wissens-Challenge mit der alten Frage fallen dann die Tipps weg (`challengeQuestionForOrder`). Das ist so vorgesehen. Den Wortlaut soll die `kinder-redaktion` prüfen.

**Z3-5 history-bronze:limits, Ratemuster „Absolutwort“ (alter Stand, gilt auch für Khipu und Mohenjo-Daro, siehe Z4-6).**
- Die richtige Antwort ist die einzige mit „Alle … nur“. Vorschlag: eine wahre falsche Antwort bekommt auch ein Absolutwort.
- „Weitere Funde können mit diesem Stück verglichen werden.“ wird zu „Jeder weitere Fund kann mit diesem Stück verglichen werden.“
- Die alte Fassung bleibt als gespeicherter Antworttext erhalten (`retained-answer-wording.mjs`). Das gehört eher ins BACKLOG als in den Bildtext-PR.

**Z3-6 history-reunification, Frage des Autors zu „aus Ost und West“.** Passt. Titel („Deutschland wird wiedervereinigt“) und Einleitung („die beiden deutschen Staaten wieder zu einem Land“) nennen die Antwort schon. „Ost und West“ macht nichts leichter.

**Z3-7 Neuer Hinweis history-reunification:mini (nötig).**
- Passt: 102 Zeichen, 0 Köder, die richtige Antwort steht nicht wörtlich darin.
- Gegen jede Falle auch nach Sinn gelesen (Kompass, Mondlandung): kein Bezug.
- „An diesem Tag“ bezieht sich auf den 3. Oktober aus der Frage. Das trägt auch in Kreuz und quer, wo die Bildunterschrift fehlt.
- Der alte Hinweis warnte vor einer Falle, die es nicht mehr gibt (Mauerfall). Er widerspricht außerdem der Bildunterschrift („nicht nach der Nacht“ gegen „in der Nacht zum 3. Oktober“). Der Ersatz ist also nötig.

**Z3-8 Neuer Hinweis history-polynesia:mini (freiwillig).**
- Empfohlen: 93 Zeichen, 0 Köder.
- „Kein Gerät mit Strom“ nimmt das Smartphone weg. „Nachts und am Tag schauen“ lässt einen Denkschritt zu Sternen und Wellen. Er verrät weniger als der alte Text („Himmel und Meer“).
- Die Karte hat kein `questionFeedback`. Die Änderung wirkt also auf Karte und Kreuz und quer zugleich.

**Z3-9 history-polynesia caption.** Passt. „Ohne Kompass und Karte“ lässt offen, *wie* der Seefahrer den Weg fand, und baut so die Frage auf. Gegen „Nur auf Zufall vertrauen“ steht die Einleitung („genaue Naturbeobachtung“).

**Z3-10 ww1, holocaust, berlin_wall_build, september11.** Passen. Keine Bildunterschrift stützt eine Falle.
- „Geteilte Stadt“ sagt sinngemäß die Antwort, die schon im Titel steht („trennt Menschen“).
- Bei september11 steht „Menschen“ in der Bildunterschrift und nur in der richtigen Antwort. Das ist eine schwache Wortbrücke ohne Gewicht, denn die Fallen sind Quatsch-Antworten (auf Entdecker erlaubt).

### 4. Lücken (Z3)
- **history-reunification**, Experte, Art 1 (zwei Karten verbinden): „Die Mauer ging im November 1989 auf. Wie lange danach war Deutschland wieder ein Land?“
  - richtig: „Knapp ein Jahr später“
  - Fallen: „Am nächsten Morgen“, „Zehn Jahre später“, „28 Jahre später“ (die Mauer-Dauer von der Nachbarkarte)
  - Die Lösung steht in keinem einzelnen Satz der Karte. Die `surprise` („nicht an einem Abend“) stützt den Gedanken.
  - Alternativ Art 3: Mauerbau, Mauerfall und Wiedervereinigung ordnen.
- **history-polynesia**, Experte, Art 1: „Wolken verdecken nachts alle Sterne. Was kann der Seefahrer jetzt noch nutzen?“
  - richtig: „Die Richtung der Wellen“
  - Fallen: „Den Mond“, „Die Sonne“, „Einen Kompass“
  - Geht vorher an den `fakten-pruefer`.
- **history-bronze**, Experte, Art 2 („Fast richtig“): „In der Bronzezeit benutzten Menschen Werkzeuge aus Bronze und aus Stein. Bronze ist reines Kupfer.“ Der Fehler ist „reines Kupfer“.

### 5. Unsicher
- „Strom“ im Polynesien-Hinweis könnte auf See auch als Meeresströmung gelesen werden. Das ist harmlos für die Antwort, aber eine Frage für die `kinder-redaktion`.
- Ob 6-Jährige beim Bronzefoto „alles war aus Bronze“ schließen, können nur echte Kinder zeigen.

## Kinder

Helfer: `kinder-redaktion`, 15.12.2026, ein Auftrag für Z3 und Z4. Hier steht wörtlich sein Teil Z3; Teil Z4, seine Ideen und „Für meine Anleitung“ stehen in der [Prüfung Z4](2026-12-15-bildtexte-zeitreise-z4-pruefung.md).

### 1. Gesamteindruck: gut
Die Bildtexte sind ruhig, wahr und meist kurz. Bei den belastenden Themen nennt kein Text Einzelheiten von Gewalt, und der Überlebensbaum und die Mohnblume bringen einen tröstlichen Ton. Zu beheben sind drei Dinge: ein Hinweis steht an zwei Orten, und der Entwurf ändert nur einen davon (Bronze). Zwei Ortswörter oder Zählwörter stimmen nicht mit dem Bild überein (Hōkūleʻa „Hinten“, Reichstag „vier Türme“). Bei der Wiedervereinigung stehen das Datum und die Wörter Staat und Land in Kartenkopf und Hinweis doppelt oder zu abstrakt.

### 2. Befunde

**history-polynesia, caption**
- Fund: „Hōkūleʻa“ mit ō, ū und ʻ ist das erste Wort, das ein Kind unter dem Bild liest. Es ist ein Stolperwort, und ein Kind braucht den Namen nicht. „Ein Seefahrer an Bord“ bindet den Satz an das Foto. Laut Autor zeigt das Foto aber die Rückfahrt, und die lief mit Instrumenten. Hawaii und Tahiti sind zwei neue Inselnamen neben Samoa auf dem Globus. Sie konkurrieren nicht im Sinn von Tell Asmar, bringen aber auch keinen Gewinn.
- Vorschlag: „Dieses Kanu ist ein Nachbau der alten Reisekanus aus Polynesien. Vor 50 Jahren segelte es über einen Monat lang auf dem Pazifik. Dabei fand ein Seefahrer den Weg ohne Kompass und Karte.“ (10/12/10 Wörter)
- Grund: Durch „Dabei“ gilt der Satz für die Fahrt, nicht für das Foto. „Über einen Monat“ ist ein Maß, das ein Kind greifen kann (Finney: 1. Mai bis 4. Juni 1976, also 34 Tage; die Fakten-Prüfung soll das bestätigen). Den Namen lässt die Fassung weg. Möchte Claude die Inseln behalten, dann wenigstens „Dabei“ statt „an Bord“.

**history-polynesia, alt_de**
- Fund: „Hinten liegen Berge.“ hat zwei Lesarten: hinten im Bild oder hinten am Kanu (Heck). Das ist die Ortswort-Regel aus PR #156.
- Vorschlag: „Im Hintergrund liegen Berge.“ Der Rest bleibt. „Zwei lange, schmale Boote sind zu einem Kanu verbunden“ erklärt dabei gut das Wort „Doppelrumpfkanus“ aus „Kurz erklärt“.

**history-polynesia:mini (neuer Hinweis)**
- Fund: Der Text ist kindgerecht und sagt die Antwort nicht. „Die Seefahrer“ ist nur männlich, die Einleitung sagt „Seefahrerinnen und Seefahrer“.
- Vorschlag: „Auf den Kanus gab es kein Gerät mit Strom. Wohin konnte man nachts und am Tag schauen?“ (86 Zeichen). Ich habe den Wortstamm-Abgleich gegen „Nur auf Zufall vertrauen“ und „Ein Smartphone benutzen“ von Hand nachgerechnet: kein Treffer.

**history-bronze, caption**
- Fund: Der Text ist gut. „Sichel“ ist erklärt, und dass Kinder das Wort von der Mondsichel kennen, hilft hier sogar (gleiche Form). Klein: Auf den Karten heißt das Muster für Orte „im heutigen …“ (Rom, Athen, Mohenjo-Daro). Die Frage fragt nach Britannien, und ein zweiter Land-Name lenkt dort ab.
- Vorschlag Satz 2: „Man fand sie alle zusammen im heutigen Russland.“ Will die Stufen-Prüfung den Ort ganz weghaben: „Man fand sie alle zusammen an einer Stelle.“ Diese Fassung passt zum Wort „Fundzusammenhang“ der Karte.

**history-bronze, alt_de**
- Fund: „eine kleine Spitze“ ist mehrdeutig (Spitze wie Stoff oder wie das Ende von etwas). Laut Museumstafel ist es eine Pfeilspitze. „Zettel“ ist ein anderer Baustein, als ihn Z2 entschieden hat („Schild“), und als ihn Edison in Z4 hat („Schilder“).
- Vorschlag: „Unten liegt eine kleine Pfeilspitze.“ und „Links unten liegt ein Schild mit Schrift.“

**history-bronze, Hinweis (vor dem Einbau beheben)**
- Fund: Der alte Text steht zweimal, in `questionFeedback.hint` und wortgleich in `app/challenge-hints.json` → `history-bronze:mini`.steps[0]. Die Wissenskarte zeigt `questionFeedback.hint` (`kartenFragen`, `app/kern/karte/karten-daten.ts` Z. 40). „Kreuz und quer“ liest dagegen nur `:mini` (`app/knowledge-challenge.ts` Z. 16–19, die Karte ist nicht `sensitive`). Ändert der Einbau nur `questionFeedback.hint`, liest das Kind in „Kreuz und quer“ weiter den alten Satz aus Erwachsenensprache. `koederFunde` prüft nur den Weg über `kartenFragen` und sähe den alten Köder dort nicht mehr.
- Vorschlag: Beide Stellen bekommen denselben neuen Text: „Bronzezeit ist nur der Name einer langen Zeit. Er sagt nicht, woraus jedes einzelne Ding gemacht war.“ Zum Text selbst: Er passt. „jedes“ greift in der Bedeutung „Jeder bronzezeitliche Gegenstand …“ der falschen Antwort auf. Der Satz verneint es aber, und der Test schlägt nicht an (jedes ≠ jeder in den ersten fünf Buchstaben). Für die Stufen-Prüfung, wahlweise mit Vergleich aus dem Alltag: „Bronzezeit ist nur der Name einer langen Zeit. Heute gibt es viele Computer. Ist darum alles bei dir zu Hause ein Computer?“

**history-reunification, caption**
- Fund: (a) „Reichstagsgebäude“ ist ein langes Wort, und die Zeile „Wo?“ derselben Karte sagt „Reichstag“. Für gleiche Dinge gehört dasselbe Wort. (b) „3. Oktober 1990“ steht wörtlich in der caption und gleich danach in der Einleitung, also doppelt. Die anderen Bildtexte beider Pakete nennen statt Jahreszahlen ein Alter. (c) Ein Kind sucht die „riesige Fahne“ im Bild und findet die große Fahne vorne rechts. Die caption behauptet das nicht, das Kind schließt es aber. Das passt nur, wenn die Fakten-Prüfung bestätigt, dass es die Flagge der Einheit ist (siehe Unsicher).
- Vorschlag: „Der Reichstag in Berlin, wie er heute aussieht. Hier feierten in der Nacht zum 3. Oktober Hunderttausende Menschen. Um Mitternacht zogen Sportler aus Ost und West eine riesige Fahne hoch.“
- Grund: Das Muster „wie er heute aussieht“ gibt es schon (Cheops-Pyramide). Das Jahr kommt eine Zeile später in der Einleitung. „Ost und West“ ist das Wort der eigenen Karte (Einstieg „Ganz einfach“ und `more`).

**history-reunification, alt_de**
- Fund: „Es hat vier eckige Türme“. Im Bild (Westseite) sind nur zwei Ecktürme zu sehen, links und rechts.
- Vorschlag: „Links und rechts steht je ein eckiger Turm.“ Der Rest bleibt.

**history-reunification:mini (neuer Hinweis)**
- Fund: Die Richtung stimmt, und der alte Hinweis muss weg. „Zwei deutsche Staaten“ ist abstrakt, „Staat“ kennen 5- bis 8-Jährige kaum. Der Einstieg „Ganz einfach“ derselben Karte sagt „Deutschland geteilt, in Ost und West“. „An diesem Tag“ steht neben „Nacht“ in der caption: Ist „Tag“ Datum oder Tageszeit? In „Kreuz und quer“ steht der Hinweis außerdem ohne Bild.
- Vorschlag: „Früher war Deutschland in Ost und West geteilt. Was geschah am 3. Oktober mit den beiden Teilen?“ (8/10 Wörter, etwa 96 Zeichen). Keine falsche Antwort hat mit dem Hinweis einen Wortstamm gemeinsam.

**history-ww1, caption**
- Fund: (a) „im letzten Kriegsjahr“: „letztes Jahr“ heißt im Alltag „voriges Jahr“. (b) „tragen … eine Mohnblume“: Ein Kind denkt an echte Blumen, gemeint ist eine zum Anstecken. (c) Satz 2 hat 13 Wörter, wenn man (b) ergänzt. „Mohn“ kennen Kinder vom Mohnbrötchen. Das Bild zeigt aber rote Blüten, darum ist das kein Problem.
- Vorschlag: „Ein Soldat aus Kanada malte dieses Mohnfeld im letzten Jahr des Krieges. In Kanada und Großbritannien stecken sich viele im November eine Mohnblume an. So erinnern sie an alle, die im Krieg gestorben sind.“ (12/12/10 Wörter)
- Ton: ruhig, gut. Die Beschreibung „mit Wasserfarben gemalt“ im alt_de ist ideal, Kinder kennen das aus der Schule.

**history-holocaust, caption**
- Zu „Nationalsozialisten“: bleibt. Es ist dasselbe Wort wie in der Einleitung, die direkt folgt, und es nennt die Täter. Das ist bei diesem Thema wichtig, ein Passiv („wurden verfolgt“) wäre schwächer. „Nazis“ ist Alltagssprache, „die Regierung“ wäre zu unscharf. Auf der ganzen Karte erklärt aber nichts das Wort (siehe `more`).
- Zu „Stolpersteine“: Kinder lesen das wörtlich („Fällt man darüber?“). Das Zitat gehört nicht in die caption: Mit ihm würde sie etwa 250 Zeichen lang, länger als die bisher längste (Webb, 223). Das Bild „mit Kopf und Herz stolpern“ verstehen Fünfjährige nicht ohne einen Erwachsenen. Besser in `more` (siehe dort).
- „verfolgt“ kennen Kinder vom Fangenspielen. Das Bild vom Gejagtwerden ist hier nicht falsch, und der Einstieg „Ganz einfach“ nutzt dasselbe Wort. Darum bleibt es.
- Vorschlag: caption bleibt wie im Entwurf. Ton: ruhig, wahr, ohne Einzelheiten. Gut.

**history-berlin_wall_build, caption**
- Fund: In Satz 2 „Wo die Mauer fehlt, zeigen rostrote Stangen, wo sie stand.“ stehen zwei „wo“-Nebensätze in einem kurzen Satz. Ein Kind stolpert darüber.
- Vorschlag Satz 2: „Daneben zeigen rostrote Stangen, wo die Mauer früher stand.“ „Daneben“ zeigt auf die Stangen rechts im Bild. Sätze 1 und 3 bleiben.
- Zu „Gedenkstätte“: bleibt. „erinnert“ im selben Satz trägt den Sinn, und auf der Karte zum 11. September steht dasselbe Wort in der Frage, ein gleicher Baustein. Die freiwillige Ergänzung über die Löcher lieber nicht: Sie springt zur Öffnung 1989, auf dieser Karte geht es um den Bau 1961, und der Beleg ist unsicher.

**history-september11, caption**
- Zu „Birnbaum“: bleibt. Die Callery-Birne ist eine echte Birnen-Art (Gattung Pyrus). Dass ein Kind sich Birnen vorstellt, schadet nicht, das Wort macht den Baum greifbar. „Menschen pflegten ihn wieder gesund“ ist warm und gut.
- „Überlebensbaum“ nicht ergänzen: Die caption ist mit 145 Zeichen schön kurz, und der Name braucht eine Erklärung.
- „Gedenkstätte“ führt das Wort aus der Frage vorher ein, ohne die Antwort zu verraten. Gut.
- Vorschlag: bleibt wie im Entwurf.

**Nebenbefunde in der Nähe (Kein Bestandsschutz, nicht für diesen Einbau zwingend)**
- history-polynesia, `title` „Über den Pazifik ohne GPS“: „GPS“ ist eine Abkürzung, die die Karte nicht erklärt. Sie steht als erster Text über dem Bild.
- history-holocaust: „Nationalsozialisten“ wird auf der Karte nirgends erklärt (Vorschlag in `more`).
- Muster `why` = `more[0]`: bei ww1, holocaust, berlin_wall_build, reunification und september11 (dazu fünf Karten in Z4) steht der erste `more`-Satz wörtlich als Erklärung nach der richtigen Antwort. Er erklärt die Antwort oft nicht (ww1: „Warum lernen wir über Krieg?“ → „… neue Staaten entstanden.“), und das Kind liest ihn zweimal (siehe Ideen).

### 3. Vorschlag für `more` („Mehr erfahren“)
- history-holocaust, neuer Satz am Ende von `more` (nicht in „Schon gewusst?“, das klingt hier zu verspielt): „Über einen Stolperstein fällt niemand hin. Man soll mit dem Kopf und mit dem Herzen darüber stolpern.“ Quelle: stolpersteine.eu (FAQ). Wer das gesagt hat, klärt die Fakten-Prüfung (siehe Unsicher).
- history-holocaust, wenn die Fakten-Prüfung es belegt (USHMM): „Die Nationalsozialisten, kurz Nazis, regierten Deutschland von 1933 bis 1945.“
- history-reunification, nur wenn die Fakten-Prüfung die Fahne im Bild bestätigt: „Die große Fahne vor dem Reichstag weht seit dieser Nacht an derselben Stelle.“

### 4. Unsicher
- Ob die große Fahne im Reichstag-Bild die Flagge der Einheit ist. Ein Kind setzt sie mit der „riesigen Fahne“ der caption gleich.
- Das Stolperstein-Zitat: Nach meiner Erinnerung stammt der Satz „Man stolpert nicht und fällt hin, man stolpert mit dem Kopf und mit dem Herzen“ von einem Schüler und wird von Demnig nur zitiert, nicht von Demnig selbst. Bitte am Original prüfen. Stammt er von einem Schüler, ist das für Kinder sogar schöner: „Ein Schüler hat gesagt: …“.
- „34 Tage“ der Fahrt Hawaii–Tahiti (Finney) für „über einen Monat“.
- Offen aus Z2 („Entscheidung“, Abschnitt Offen): Der UNO-Hinweis der Stufen-Prüfung und der Satz für Große zu Genf und Wien sollten in die Textrunde Z3/Z4. In beiden Entwürfen fehlen sie.

## Fakten

Helfer: `fakten-pruefer`, 15.12.2026; sein Bericht steht wörtlich darunter (nur die Überschrift der Quellenliste heißt hier „Quellenliste des Helfers“).

Ich habe im Repository nichts geändert. Die Arbeitsdateien liegen in `/tmp/claude-0/s/245646116875/scratchpad/fakten-z3/`: Commons-Rohtexte in `raw.txt`, Bilder in 1280 px in `img/`, der Sichel-Katalog in `pdf/derg.txt`. Alle sieben Bilder habe ich mir in 1280 px angesehen. Gelesen habe ich `docs/fehler-nicht-wiederholen.md` bis Zeile 128, meine Anleitung und aus der Z2-Prüfung die Abschnitte „Entscheidung“ und „Was daraus wurde“. Die Datei `…-z3-pruefung.md` habe ich nicht gelesen.

**Kurz:** Kein Satz ist sachlich falsch. Bei vier Stellen schlage ich eine Änderung vor:
- **ww1, Satz 3:** Er ist zu weit gefasst. Der Mohn erinnert an die Soldaten, nicht an alle Kriegstoten.
- **Hōkūleʻa:** Die caption erzählt die Hinfahrt, das Foto zeigt aber die Heimkehr.
- **Mauer, Alt-Text:** Die Wand hat keine „Löcher“. Unten ist der Beton abgeschlagen.
- **Reichstag, Alt-Text:** Im Bild sieht man zwei Türme, nicht vier.

Dazu kommen drei Nebenbefunde: das Datum des Hōkūleʻa-Fotos auf Commons, die Zahl der Stolpersteine und ein falsch zugeordnetes Zitat im Prüfhinweis.


### 1. history-polynesia (`hokulea-1976`)

- **„Das Kanu Hōkūleʻa ist ein Nachbau der alten Reisekanus aus Polynesien.“** (caption, Satz 1)
  **Urteil:** stimmt.
  **Beleg:** Polynesian Voyaging Society, https://archive.hokulea.com/1976.html: „could be done in a replica of an ancient voyaging canoe navigated without instruments“.

- **„Vor über 50 Jahren segelte es von Hawaii nach Tahiti.“** (Satz 2)
  **Urteil:** stimmt mit Einschränkung.
  **Beleg:** Ben Finney, https://archive.hokulea.com/holokai/1976/ben_finney.html: „Hokule‘a left from Honolua Bay, Maui, on May 1, 1976 … arriving on June 4“. Bis Dezember 2026 sind das 50 Jahre und 6 Monate, „über 50“ stimmt also.
  **Einschränkung (⚠ des Autors bestätigt):** Das Foto zeigt nicht diese Fahrt. Es zeigt die Ankunft in Honolulu nach der Rückfahrt. Commons schreibt „Hokule'a arrival in Honolulu from Tahiti in 1976“. Finney sagt zur Rückfahrt: „we were forced to navigate Hokule'a home by modern means as right after arriving in Tahiti Mau had flown back to Micronesia.“ Ein Kind liest Satz 2 und 3 neben dem Bild und denkt, die Menschen im Bild seien ohne Kompass gesegelt. Der Navigator war auf diesem Foto gar nicht an Bord.

- **„Ein Seefahrer an Bord fand den Weg ohne Kompass und Karte.“** (Satz 3)
  **Urteil:** stimmt für die Hinfahrt.
  **Beleg:** Finney: „to guide a canoe, without any instruments or other aids“. Mau Piailug nutzte „the rising points of the stars, supplemented by observations of the sun, moon, and ocean swells, as a natural compass“.
  **Hinweis:** Mau Piailug war ein Seefahrer aus Mikronesien (Satawal), nicht aus Polynesien. Finney: „we knew of no traditional navigators from elsewhere in Polynesia who could do the job“. Die caption behauptet nichts anderes; ich melde es, damit niemand „ein polynesischer Seefahrer“ ergänzt.
  **Vorschlag für Satz 2 und 3:** „Das Foto zeigt, wie es vor 50 Jahren von Tahiti nach Hawaii zurückkam. Auf dem Hinweg fand ein Seefahrer den Weg ohne Kompass und Karte.“

- **Nebenbefund Datum (Bildbericht Z3, „26.08.1976“, aus Commons `date=1976-08-26`)**
  **Urteil:** falsch.
  **Beleg:** PBS Hawaiʻi, https://www.pbs.org/video/the-return-of-the-hokulea-ppxz8l/: „Hōkūleʻa returned to Hawaiʻi on July 26, 1976“, Sendung von Magic Island in Honolulu.
  **Vorschlag:** Im Nachweis und in `transformations_de` kein Tagesdatum aus Commons. Wenn ein Datum nötig ist, dann „Juli 1976“.

- **Alt-Text**
  **Urteil:** passt zum Bild, mit einer Kleinigkeit.
  - Die Hawaii-Flagge hängt an einer Leine vor dem vorderen Segel, die US-Flagge am hinteren Mast.
  - „An den Segeln hängen zwei Flaggen“ geht. Genauer wäre „An den Masten wehen zwei Flaggen“.
  - Bei den Motorbooten ist auch ein großes Schiff der Küstenwache. „Kleine Motorboote fahren mit“ bleibt trotzdem richtig.

- **Neuer Hinweis `history-polynesia:mini`:** „Die Seefahrer hatten kein Gerät mit Strom dabei. Wohin konnten sie nachts und am Tag schauen?“
  **Urteil:** stimmt.
  **Beleg:** Te Ara (Kartenquelle) und Finney: Sterne, Sonne, Mond und Wellen. Der Hinweis passt zu keiner falschen Antwort, denn „Gerät mit Strom“ schließt das Smartphone aus. Die richtige Antwort steht nicht wörtlich darin.

### 2. history-bronze (`derbeden-bronze-tools`)

- **„Diese Werkzeuge aus Bronze sind über 3000 Jahre alt.“** (⚠)
  **Urteil:** stimmt.
  **Beleg:** Dergachev und Bochkarev 2002, https://www.old.archeo.ru/izdaniya-1/vagnejshije-izdanija/pdf/2002Dergachov_Bochkarev.pdf/at_download/file:
  - Nr. 405–410: „Derbeden’/Дербедень, р-н Альметьевск, Татария … Шесть серпов происходят из клада металлических изделий эпохи поздней бронзы“, also sechs Sicheln aus einem Hortfund der späten Bronzezeit.
  - Zur Datierung des Typs Derbeden: „третьим периодом нашей схемы – 1400–1300 гг. до н.э.“.
  - Das sind 3325 bis 3425 Jahre. Auch die spätere Datierung „letztes Viertel des 2. Jahrtausends v. Chr.“ (Treffer aus einer Suche, nicht selbst gelesen) bleibt über 3000 Jahre. Die Zahl hat also genug Abstand.
  - „Aus Bronze“ trägt die Museumstafel im Bild: „Бронзовые предметы из Дербеневского клада“, also Bronzegegenstände aus dem Hortfund.
  **Kleinigkeit:** Im Bild liegen auch ein Beschlag und eine Pfeilspitze. Die sind keine Werkzeuge. Wer es genau will: „Diese Dinge aus Bronze …“.

- **„Man fand sie alle zusammen in Russland.“** (⚠ Fundort)
  **Urteil:** stimmt.
  **Beleg:** „клад“ heißt Hortfund, also ein gemeinsamer Fund. Der Katalog nennt Almetjewsk in Tatarstan, die Tafel und Commons nennen das Nationalmuseum Baschkortostan in Ufa. Beides liegt in Russland, „Russland“ ist darum die richtige Wahl.
  **Nebenbei:** Die Tafel im Foto schreibt „Дербеневского“, der Commons-Rohtext „Дербеденевского“. Für den Kindertext spielt das keine Rolle.

- **„Die langen, gebogenen Klingen sind Sicheln zum Ernten von Getreide.“**
  **Urteil:** stimmt mit Einschränkung.
  **Beleg:** Die Tafel sagt „Серпы“ (Sicheln). Dergachev und Bochkarev schreiben, die Sicheln vom Typ Derbeden wurden „для срезания травы и таких злаковых растений с толстым стеблем, как, например, просо“ benutzt, englisch „cutting grass and cereals with thick stem (millet…)“. Gemeint sind also Gras und Getreide wie Hirse.
  **Vorschlag:** „… sind Sicheln. Damit schnitt man Gras und Getreide.“

- **Museum (⚠ „Ist. muz. g. Ufa“):** nicht geprüft. Für den Kindertext ist es ohne Belang, die caption nennt kein Museum.

- **Alt-Text**
  **Urteil:** passt zum Bild.
  - Oben liegen vier Tüllenbeile und in der Mitte ein Meißel in einer Reihe.
  - Darunter liegen vier Sicheln, in der Mitte eine Scheibe, unten eine Spitze, links unten der Zettel.
  - „Graues Tuch“: Ob es Stoff ist, sieht man nicht. „Auf einer grauen Fläche“ wäre sicher.

- **Neuer Hinweis** „Bronzezeit ist nur der Name einer langen Zeit. Er sagt nicht, woraus jedes einzelne Ding gemacht war.“
  **Urteil:** stimmt.
  **Beleg:** Kartenquelle Ashmolean Museum, im Kartentext so zusammengefasst: „Bronzezeit heißt also nicht, dass jeder Gegenstand aus Bronze bestand.“ Britannien: rund 2300 bis 800 v. Chr., also wirklich eine lange Zeit.
  **Technisch:** Der alte Text steht zweimal, in `questionFeedback.hint` (`app/world-catalog.json`) und in `history-bronze:mini` → `steps` (`app/challenge-hints.json`, Zeile 1359). Wird er ersetzt, dann an beiden Stellen gleich.

- **Kartentext neben dem Bild (Kein Bestandsschutz):** Die Karte sagt selbst „Auch eine grüne Oberfläche ersetzt keine Materialanalyse.“ Die caption stützt „aus Bronze“ auf die Museumstafel, nicht auf die Farbe. Das passt. Im Katalog verweist Derbeden auf Černych 1970, eine Arbeit mit Metallanalysen (nicht selbst gelesen).

### 3. history-reunification (`reichstag-west-view`)

- **„Hier feierten in der Nacht zum 3. Oktober 1990 Hunderttausende Menschen.“** (⚠ „Hunderttausende“)
  **Urteil:** stimmt.
  **Belege:**
  - Bundesregierung, https://www.bundesregierung.de/breg-de/schwerpunkte/deutsche-einheit/die-einheit-ist-wirklichkeit-432814: „Hunderttausende Berliner, Gäste sowie die höchsten Vertreter … feiern am Berliner Reichstag“.
  - Bundestag, https://www.bundestag.de/dokumente/textarchiv/2023/kw34-rtg-flagge-der-einheit-383254: „der Jubel Hunderttausender Schaulustiger“.

- **„Um Mitternacht zogen Sportler aus Ost und West eine riesige Fahne hoch.“** (⚠)
  **Urteil:** stimmt.
  **Beleg:** Bundestag: „trugen jeweils sieben junge Sportler aus beiden Teilen Deutschlands die Flagge … hissten die Sportler um Mitternacht die Flagge der Einheit“ und „60 Quadratmeter … die größte Bundesflagge deutschlandweit“.
  **Hinweis:** Der Entwurf gibt die Quelle als „sieben jungen Sportlern“ wieder. Dort steht aber „jeweils sieben“, das kann auch 14 heißen. Die caption nennt keine Zahl; so soll es bleiben.

- **⚠ Ist die große Fahne im Bild die Flagge der Einheit?**
  **Urteil:** ja, belegt.
  **Belege:**
  - Die Commons-Datei steht in „Category:Flagge der Einheit (Berlin)“ (Rohtext).
  - Bundestag: „steht der Fahnenmast auf dem Platz der Republik vor dem Westportal“. Das Foto zeigt die Westseite, der einzige frei stehende hohe Mast steht vor dem Portal.

- **Mögliche Ergänzung des Autors „Die große Fahne vorne im Bild weht seitdem an dieser Stelle.“**
  **Urteil:** ungenau.
  **Beleg:** Bundestag: „Bereits zwei Tage nach dem ersten Hissen wurde das Original eingeholt“, „Der erste Mast … wurde … später ersetzt“, „Verschleiß macht den regelmäßigen Austausch der Flagge notwendig“. Ein Kind versteht „seitdem“ als „dieselbe Fahne“.
  **Vorschlag:** „Die große Fahne vorne im Bild erinnert an diese Nacht.“ Das trägt der Bundestag („Als Symbol für die Vereinigung steht der Fahnenmast …“).

- **Alt-Text „Es hat vier eckige Türme“**
  **Urteil:** ungenau.
  **Beleg:** Im Bild (Blick von Westen, frontal) sieht man nur die zwei vorderen Ecktürme. Die hinteren verdecken sie.
  **Vorschlag:** „Rechts und links steht je ein eckiger Turm.“
  Der Rest des Alt-Texts stimmt mit dem Bild überein:
  - die Inschrift „DEM DEUTSCHEN VOLKE“;
  - die Glaskuppel;
  - die große Fahne rechts von der Mitte;
  - Menschen auf dem Platz.

- **Neuer Hinweis `history-reunification:mini`:** „Früher gab es zwei deutsche Staaten, im Osten und im Westen. Was geschah an diesem Tag mit den beiden?“
  **Urteil:** stimmt.
  **Beleg:** Die Karte selbst („die beiden deutschen Staaten“, „Die DDR trat der Bundesrepublik Deutschland bei“) und die Bundesregierung (s. o.). Der Hinweis passt weder zum Kompass noch zur Mondlandung und nennt „Wiedervereinigung“ nicht.

- **Nebenbefund Nachweis (`commons_bearbeitung`, Bildbericht: „Auf Commons aus fünf Einzelaufnahmen … zusammengesetzt“)**
  **Urteil:** ungenau.
  **Beleg:** Der Rohtext trägt `{{own}}`; der Fotograf Jürgen Matern hat das Panorama selbst hochgeladen und den Baustein `retouched` selbst gesetzt („stitched from 5 images“). Ein Hinweis auf eine Bearbeitung durch andere fehlt.
  **Vorschlag:** „Vom Fotografen aus fünf Einzelaufnahmen zu einem Panorama zusammengesetzt.“

### 4. history-ww1 (`cummings-poppy-field-1918`, Label „Gemälde“)

- **„Ein Soldat aus Kanada hat dieses Mohnfeld im letzten Kriegsjahr gemalt.“** (⚠ Soldat, 1918)
  **Urteil:** stimmt.
  **Belege:**
  - Museumstext des Canadian War Museum, auf Commons im Feld Description mit Quelle `warmuseum.ca/collections/artifact/2216499`: „This watercolour by Canadian Vivian Cummings … An architect before the war, Cummings fought in France from 1916 to early 1918. He painted this work at some point between August and November 1918“.
  - Ausstellungsseite des Museums (https://www.warmuseum.ca/?p=26105): „Vivian Cummings, A Poppy Field, France, around 1918“.
  - Die Objektseite selbst lädt nur mit JavaScript; per curl und WebFetch kam nur das Seitengerüst.
  - Die Karte nennt 1914–1918 und den Waffenstillstand im November 1918, die caption widerspricht dem nicht.

- **„In Kanada und Großbritannien tragen viele im November eine Mohnblume.“**
  **Urteil:** stimmt mit Einschränkung.
  **Belege:**
  - Royal Canadian Legion, https://www.legion.ca/remembrance/the-poppy: „From October 24 through to Remembrance Day, millions of Canadians wear a Poppy“ und „the millions of Canadians who wear the Legion’s lapel Poppy each November“.
  - Royal British Legion, https://www.britishlegion.org.uk/get-involved/remembrance/about-remembrance/the-poppy: Earl Haig wollte den 11. November als „poppy day“; die Mohnblumen sind aus Papier („paper poppy“).
  - Ein Kind kann denken, man pflückt eine echte Blume.
  **Vorschlag:** „… tragen viele Anfang November eine Mohnblume aus Papier zum Anstecken.“

- **„So erinnern sie an alle, die im Krieg gestorben sind.“**
  **Urteil:** ungenau, zu weit gefasst.
  **Belege:**
  - Royal British Legion: „It remembers the sacrifices of those who have served their nation“ und „remembering all those from the British and Commonwealth Armed Forces who have served and sacrificed“.
  - Royal Canadian Legion: „never forget those who served and sacrificed“, „those who fell in battle“.
  - Beide meinen die Soldaten, nicht alle Toten eines Krieges. Auf beiden Seiten fand ich kein Wort zu Zivilisten.
  **Vorschlag:** „So erinnern sie an die Soldaten, die in Kriegen gestorben sind.“
  **Echte Verbindung zur Karte (wahlweise):** Der Tag ist der 11. November, an dem 1918 die Kämpfe endeten. Den Waffenstillstand nennt die Karte schon.

- **Alt-Text**
  **Urteil:** passt.
  **Beleg:** Laut Museum ein Aquarell („watercolour“). Im Bild: vorne rote Mohnflächen, dahinter grüne Büsche, bläuliche Hügel, blasser Himmel.

- Ob ein Aquarell „Gemälde“ heißen soll, entscheidet die Kinder-Redaktion. Sachlich ist ein Aquarell ein gemaltes Bild.

### 5. history-holocaust (`stolpersteine-stierstrasse`)

- **„Diese kleinen Gedenksteine im Pflaster heißen Stolpersteine.“**
  **Urteil:** stimmt.
  **Beleg:** https://www.stolpersteine.eu/en/information/frequently-asked-questions

- **„Auf jedem steht der Name eines Menschen, der hier wohnte.“** (⚠)
  **Urteil:** stimmt.
  **Belege:**
  - FAQ: „Stolpersteine are always installed in front of the last voluntarily chosen place of residence. Exceptions can be schools, universities, synagogues …“ und „one Stolperstein per victim“.
  - Im Foto steht auf mehreren Steinen lesbar „HIER WOHNTE“.
  - Koordinierungsstelle Stolpersteine Berlin, zum Beispiel https://www.stolpersteine-berlin.de/de/stierstr/21/clara-sabbath: Clara Sabbath „zogen im Januar 1939 … nach Friedenau in die Stierstraße 21“.

- **„Vor über 80 Jahren haben die Nationalsozialisten diese Menschen verfolgt.“** (⚠)
  **Urteil:** stimmt.
  **Belege:**
  - Ich habe alle 13 Einträge der Koordinierungsstelle für die Stierstraße 21 gelesen.
  - Alle 13 Menschen wurden 1942 oder 1943 deportiert, nach Auschwitz, Theresienstadt oder ins Warschauer Ghetto.
  - Seit 1945 sind 81 Jahre vergangen, „über 80“ trägt also jeden Fall.
  - „Verfolgt“ ist mild, aber nicht falsch; die Einleitung der Karte sagt „verfolgten und ermordeten“.

- **⚠ Zahl der Steine: es sind 13.**
  **Belege:**
  - Ich habe im Bild 13 Platten gezählt, 6 in der oberen und 7 in der unteren Reihe.
  - Die Koordinierungsstelle listet für die Stierstraße 21 genau 13 Namen: Adam, A. Altmann, H. Altmann, Gottberg, F. Herrmann, J. Herrmann, G. Krayn, I. Krayn, Lewin, Löwe, M. Riesenburger, R. Riesenburger, Sabbath.
  - Die „14“ im Bildbericht ist falsch. Für den Kindertext ist das ohne Folgen, weil dort keine Zahl steht.

- **Alt-Text**
  **Urteil:** passt, mit einer Kleinigkeit.
  - „Messing“ steht in der FAQ.
  - „Zwei Reihen“ und „kurze Inschrift“ stimmen mit dem Bild überein.
  - „Breite Kante aus Granit“: Unten liegen große graue Steinplatten. Ob es Granit ist, kann ich nicht belegen, und „Kante“ beschreibt es schlecht.
  - **Vorschlag:** „Vorne liegen große graue Steinplatten.“

- **Prüfhinweis des Autors (Zitat für die Kinder-Redaktion)**
  **Urteil:** falsch zugeordnet.
  **Beleg:** FAQ: „Gunter Demnig likes to quote a student who … replied: ‚You don't fall over the STOLPERSTEINE, you stumble with your head and heart.‘“ Der Satz stammt von einem Schüler, nicht von Demnig.
  **Vorschlag, falls er genutzt wird:** „Ein Schüler sagte: …“

### 6. history-berlin_wall_build (`berlin-wall-memorial-bernauer`)

- **„Dieses Stück der Berliner Mauer steht noch heute an der Bernauer Straße.“**
  **Urteil:** stimmt.
  **Belege:**
  - Commons „Berlin Wall Memorial at Bernauer Straße“, Aufnahme 06.04.2025.
  - Im Bild ein Mauerelement mit runder Rohrauflage, wie bei der Grenzmauer 75.
  - Stiftung Berliner Mauer, https://www.stiftung-berliner-mauer.de/de/node/1903: „Originale Relikte der Grenzanlagen“.

- **„Wo die Mauer fehlt, zeigen rostrote Stangen, wo sie stand.“** (⚠ Cortenstahl)
  **Urteil:** stimmt.
  **Beleg:** Stiftung Berliner Mauer, ebenda: „Originale Relikte der Grenzanlagen werden, wo sie verloren gegangen sind, durch Nachzeichnungen aus Cortenstahl wieder sichtbar gemacht“. Ob die Stangen die Vorderland- oder die Hinterlandmauer nachzeichnen, braucht die caption nicht; sie behauptet es auch nicht.

- **„Hier erinnert eine Gedenkstätte an die geteilte Stadt.“**
  **Urteil:** stimmt.
  **Beleg:** Stiftung Berliner Mauer (Seitentitel „Außenausstellung Gedenkstätte Berliner Mauer“, Bereich A „Die Mauer und der Todesstreifen“ bis D „Alltag an der Mauer“).

- **Alt-Text „Die Wand hat viele Löcher. Darin sieht man rostige Eisenstäbe.“** (⚠)
  **Urteil:** ungenau.
  **Beleg:** Im Bild sind keine Löcher. Am unteren Teil ist der Beton in langen senkrechten Streifen abgeschlagen. Dort liegen die rostigen Stahlstäbe der Bewehrung frei, oben ist die Wand glatt.
  **Vorschlag:** „Unten ist viel Beton abgeschlagen. Dort sieht man rostige Eisenstäbe.“
  Der Rest stimmt mit dem Bild überein: Rohr oben, rostrote Stangen rechts, Menschen dahinter, blühende Bäume oben links.

- **Mögliche Ergänzung des Autors** („Die Löcher schlugen Menschen hinein, als die Mauer geöffnet wurde. Sie wollten ein Stück als Andenken.“)
  **Urteil:** unbelegt, nicht selbst gelesen.
  - Die Seite des Landesdenkmalamts auf berlin.de antwortet WebFetch mit 403. Den Weg über curl mit einer Browser-Kennung hat die Sperre dieser Sitzung als Umgehung eines Bot-Schutzes abgelehnt; ich habe ihn nicht weiter versucht.
  - Im Auszug aus der Suche steht zwar „bis auf die stählernen Armierungen abgetragen“ durch Souvenirjäger.
  - Ein anderer Auszug der Behörde sagt aber, die Mauer im Bereich der Gedenkstätte sei „durch eine Betonsanierung in ihren ursprünglichen Zustand zurück versetzt worden“. Das passt nicht zum Foto von 2025.
  - Solange beides ungeklärt ist: die Ergänzung weglassen.
  - „Löcher“ wäre ohnehin das falsche Wort, s. o.

### 7. history-september11 (`survivor-tree-911-memorial`)

- **„Dieser Birnbaum wurde bei den Anschlägen schwer beschädigt.“** (⚠ Birnbaum, „schwer beschädigt“)
  **Urteil:** stimmt.
  **Beleg:** 9/11 Memorial & Museum, https://www.911memorial.org/visit/memorial/survivor-tree: „A Callery pear tree … In October 2001, a severely damaged tree was discovered at Ground Zero, with snapped roots and burned and broken branches.“
  **Hinweis:** Die Callery-Birne (Pyrus calleryana) ist eine echte Birnenart, „Birnbaum“ ist also richtig. Sie trägt aber nur kleine, harte Früchte. Wenn die Kinder-Redaktion an Essbirnen denkt, geht „eine Art Birnbaum“; sachlich muss nichts geändert werden.

- **„Menschen pflegten ihn wieder gesund.“** (⚠)
  **Urteil:** stimmt.
  **Beleg:** ebenda: „placed in the care of the New York City Department of Parks & Recreation. After its recovery and rehabilitation …“ und „preserved by construction workers, arborists, botanists, historians, and regular people“.

- **„Heute wächst er an der Gedenkstätte in New York.“**
  **Urteil:** stimmt.
  **Beleg:** ebenda: „returned to the Memorial in 2010“, „stands today on the 9/11 Memorial“. Es gibt sogar ein Foto vom Schneesturm am 22.02.2026.

- **Alt-Text** (gegen den Zuschnitt aus dem Ersatzbericht: links 0,29, oben 0,10, Breite 0,71, Höhe 0,66)
  **Urteil:** passt.
  - Der Stamm ist krumm und teilt sich.
  - Schwarze Seile und Stahlseile halten ihn.
  - Das runde Metallgeländer ist da, dahinter Rasen mit jungen Bäumen und rechts das graue Museumsgebäude.
  - Die Frau mit dem unkenntlich gemachten Gesicht steht bei x ≈ 190–350 von 1280 px, also links vom Zuschnitt (Beginn bei 371 px). Sie ist nicht im Bild.


### Pflichtsätze und Jahreszahlen

- **Zahlen in den captions:** Keine widerspricht einer Jahreszahl der Karte.
  - „Vor über 50 Jahren“ gegen „um 1000“ ist durch „Nachbau“ geklärt.
  - „Über 3000 Jahre“ fällt in die Bronzezeit; der Fund liegt nicht in Britannien.
  - „Im letzten Kriegsjahr“ passt zu 1914–1918, „vor über 80 Jahren“ zu 1933–1945.
- **„Stimmt das?“:** Keine der sieben Karten hat einen solchen Satz (`claims` fehlt).
- **Wortanklänge:** Die caption der Polynesien-Karte wiederholt sinngemäß den `starter` („keine Karte und keinen Kompass“). Das ist inhaltlich stimmig, kein Köder.
- **Hinweise:** Alle drei nennen die richtige Antwort nicht wörtlich und passen zu keiner falschen Antwort. Die Längen (20 bis 350 Zeichen) und Wortstämme hat der Autor gezählt, nicht ich. Das prüft der Test `bildtext-hinweise` beim Einbau.
- **Tierkarte:** keine darunter, `animal-inquiries.json` ist also nicht betroffen.
- **Fachwörter**, die die Kinder-Redaktion ansehen sollte: „Birnbaum“ (Zierbirne), „Mohnblume tragen“ (Anstecker aus Papier), „Sichel“, „Gedenkstätte“.

### Quellenlage

Die Kartenquellen sind gut (Te Ara, Ashmolean, Bundesregierung, IWM, LeMO, USHMM, Stiftung Berliner Mauer, 9/11 Memorial). Die Bildtexte stützen sich auf passende Fachquellen:
- Hōkūleʻa: Polynesian Voyaging Society mit Finney und PBS Hawaiʻi.
- Derbeden: Fachkatalog von Dergachev und Bochkarev.
- Reichstag: Bundestag und Bundesregierung.
- Stolpersteine: FAQ von stolpersteine.eu und die Koordinierungsstelle Berlin.
- Mohn: Royal Canadian Legion und Royal British Legion.
- Mauer: Stiftung Berliner Mauer.
- Survivor Tree: 9/11 Memorial.

Schwach sind zwei Stellen: Den Museumstext des Canadian War Museum kenne ich nur als Abschrift auf Commons, und die Seite des Landesdenkmalamts konnte ich nicht lesen.

**Vorschlag für die Karte `history-ww1`:** Sie hätte mit den Legion-Seiten eine Quelle für den Mohn. Die IWM-Seite „why-we-wear-poppies“ sperrt WebFetch (403), und curl bekam nur eine kleine Sperrseite.

### Nicht geprüft

- **Objektseite des Canadian War Museum:** Sie braucht JavaScript; die interne API habe ich nicht gefunden.
- **Landesdenkmalamt Bernauer Straße:** WebFetch 403. Den curl-Weg mit Browser-Kennung hat die Sperre dieser Sitzung als Umgehung abgelehnt; ich habe nicht weiter versucht.
- **IWM-Mohnseite:** WebFetch 403, curl nur eine kleine Sperrseite.
- **Fachartikel in den Heidelberger Journals:** hinter einem Schutz gegen Bots.
- **Zweitquelle „letztes Viertel des 2. Jahrtausends“ zu Derbeden:** PDFs nicht ladbar, nur aus der Suche bekannt.
- **Weiteres nicht geprüft:**
  - ob „Ist. muz. g. Ufa“ das heutige Nationalmuseum Baschkortostan ist;
  - ob die Platten bei den Stolpersteinen aus Granit sind;
  - wie groß die erste Fahne von 1990 war (nur aus einer Suche: 6 × 10 m; protokoll-inland.de antwortete 503).

### Ideen

1. **Mohn-caption mit der Karte verbinden.** Der Satz „am 11. November, dem Tag, an dem 1918 die Kämpfe endeten“ verknüpft das Bild fachlich echt mit dem Kartensatz „Ein Waffenstillstand stoppte die Kämpfe im November 1918“. Das Kind erfährt, warum gerade im November erinnert wird.
   Beleg: Royal British Legion (Earl Haig, „11th November … poppy day“), Royal Canadian Legion („until November 11“).
2. **Hōkūleʻa als Experten- oder „Stimmt das?“-Frage nutzen:** „1976 fand niemand in Polynesien mehr den Weg nach alter Art. Ein Seefahrer aus Mikronesien half.“ Das zeigt, warum die Karte sagt, das Wissen werde „auch heute gelehrt“.
   Beleg: Finney, „we knew of no traditional navigators from elsewhere in Polynesia who could do the job“, und PVS 1976.

### Für meine Anleitung

1. **Datum auf Commons gegen ein Ereignis halten.** Ein Datum auf Commons ist nicht nur bei DoD-Bildern unsicher. Das Datum eines privaten Fotos von einem bekannten Ereignis (Ankunft, Feier) wird gegen einen Tagesbeleg des Ereignisses gehalten. Anlass: Hōkūleʻa, Commons 26.08.1976, belegt ist 26.07.1976 (PBS Hawaiʻi).
2. **Gesperrte Seiten, Zitate und Zahlen.** Diese Zugänge kommen in die Liste:
   - berlin.de (Landesdenkmalamt): WebFetch 403; curl mit Browser-Kennung lehnt die Sperre der Sitzung als Umgehung ab, also nicht versuchen.
   - warmuseum.ca/collections: lädt nur mit JavaScript; den Museumstext auf Commons im Feld `Description` lesen und als Abschrift kennzeichnen.
   - iwm.org.uk/history: gesperrt; stattdessen die Royal British Legion nehmen (curl geht).

   Dazu zwei Prüfschritte für Bildtexte:
   - Zitate in Prüfhinweisen gegen den Wortlaut der Quelle halten, besonders wer spricht. Anlass: das „Kopf und Herz“-Zitat bei den Stolpersteinen stammt von einem Schüler.
   - Zahlen im Bildbericht (Anzahl der Dinge im Bild) gegen eine Liste der Fachstelle zählen. Anlass: 13 Stolpersteine statt 14.

### Quellenliste des Helfers
- https://archive.hokulea.com/1976.html
- https://archive.hokulea.com/holokai/1976/ben_finney.html
- https://www.pbs.org/video/the-return-of-the-hokulea-ppxz8l/
- https://www.old.archeo.ru/izdaniya-1/vagnejshije-izdanija/pdf/2002Dergachov_Bochkarev.pdf/at_download/file
- https://www.bundestag.de/dokumente/textarchiv/2023/kw34-rtg-flagge-der-einheit-383254
- https://www.bundesregierung.de/breg-de/schwerpunkte/deutsche-einheit/die-einheit-ist-wirklichkeit-432814
- https://www.warmuseum.ca/?p=26105
- https://www.legion.ca/remembrance/the-poppy
- https://www.britishlegion.org.uk/get-involved/remembrance/about-remembrance/the-poppy
- https://www.stolpersteine.eu/en/information/frequently-asked-questions
- https://www.stolpersteine-berlin.de/de/stierstr/21/clara-sabbath (und die zwölf weiteren Einträge der Stierstraße 21)
- https://www.stiftung-berliner-mauer.de/de/node/1903
- https://www.911memorial.org/visit/memorial/survivor-tree
- Commons-Rohtexte: File:Hokule'a.jpg, File:Bronze_tools_-_Derbeden_treasure_-_Bashkortostan_National_Museum.jpg, File:Reichstag_building_Berlin_view_from_west_before_sunset.jpg, File:Vivian_Cummings_-_A_Poppy_Field,_France_CWM_20110004-024.jpeg, File:Stolpersteine_Stierstraße_21_Berlin-Friedenau_01.jpg, File:Berlin_Wall_Memorial_at_Bernauer_Straße_01.jpg, File:The_Survivor_Tree_of_the_World_Trade_Center.jpg
- Nur als Wegweiser (nicht als Beleg): de.wikipedia.org „Gedenkstätte Berliner Mauer“ und „Berliner Mauer“ (action=raw)

## Entscheidung (Claude, 15.12.2026)

Richtig geht vor einfach. Wo Fakten und Kinder-Redaktion verschiedene Fassungen vorschlagen, steht hier die zusammengeführte. Geänderte Texte gehen in die Nachprüfung (unten), nur an das berührte Fach.

| Text | Fakten | Kinder | Stufen | Entscheidung und Grund |
|---|---|---|---|---|
| polynesia, caption | Das Foto zeigt die Rückkehr nach Hawaii, nicht die Fahrt ohne Instrumente | Namen „Hōkūleʻa“ weglassen, „Dabei“ bindet den Satz an die Fahrt | passt (Z3-9) | **Neu:** „Dieses Kanu ist ein Nachbau der alten Reisekanus aus Polynesien. Vor über 50 Jahren segelte es nach Tahiti. Dabei fand ein Seefahrer den Weg ohne Kompass und Karte. Das Foto zeigt, wie es nach Hawaii zurückkam.“ Der letzte Satz macht wahr, was das Foto zeigt. „Über einen Monat“ fällt weg, sonst hätte Satz 2 vierzehn Wörter. |
| polynesia, alt_de | „An den Masten wehen zwei Flaggen“ ist genauer | „Hinten“ ist doppeldeutig (Heck) | – | **Beide übernommen:** „An den Masten wehen zwei Flaggen.“ und „Im Hintergrund liegen Berge.“ |
| polynesia:mini | stimmt | „Die Seefahrer“ ist nur männlich | empfohlen (Z3-8) | **Fassung der Kinder-Redaktion:** „Auf den Kanus gab es kein Gerät mit Strom. Wohin konnte man nachts und am Tag schauen?“ Gilt auf Karte und in Kreuz und quer (kein `questionFeedback`). |
| polynesia, Nachweis | Tagesdatum aus Commons ist falsch | – | – | Kein Tagesdatum; wenn eines nötig ist, „Juli 1976“. |
| polynesia, Titel „Über den Pazifik ohne GPS“ | – | „GPS“ ist eine unerklärte Abkürzung (Nebenbefund) | – | **Vorschlag:** „Über den Pazifik ohne Navi“. Geht in die Nachprüfung der Kinder-Redaktion; vor dem Einbau Tests auf den alten Titel suchen. |
| bronze, caption | „Werkzeuge“ passt nicht für Beschlag und Pfeilspitze; Sicheln für Gras und Getreide | „im heutigen …“ wie die Ortszeilen | „alle“ stützt die Falle (Z3-3), „an einer Stelle“ zeigt den Einzelfund | **Neu:** „Diese Fundstücke aus Bronze sind über 3000 Jahre alt. Man fand sie zusammen an einer Stelle im heutigen Russland. Die langen, gebogenen Klingen sind Sicheln. Damit schnitt man Gras und Getreide.“ Alle drei Funde zusammengeführt; „Stein“ bleibt draußen. |
| bronze, alt_de | „Tuch“ ist nicht sicher | „Spitze“ ist doppeldeutig, „Zettel“ gegen „Schild“ in Z2 | – | **Übernommen:** „Auf einer grauen Fläche liegen viele alte Dinge aus grünlichem Metall.“, „Unten liegt eine kleine Pfeilspitze.“, „Links unten liegt ein Schild mit Schrift.“ |
| bronze, Hinweis | stimmt; steht an zwei Orten | an beiden Orten ändern | an beiden Orten ändern (Z3-1) | **Neuer Text an beiden Orten** (`questionFeedback.hint` und `history-bronze:mini`): „Bronzezeit ist nur der Name einer langen Zeit. Er sagt nicht, woraus jedes einzelne Ding gemacht war.“ Den Köder-Eintrag `history-bronze: gegenstands ~ gegenstand` streichen und `BESTAND_HOECHSTENS` um 1 senken (Z3-2; der Endwert hängt davon ab, ob Z2 vorher kommt). |
| bronze, Hauptfrage | – | – | für 6-Jährige zu schwer (Z3-4) | **Neu, Antworten bleiben:** „Forscher finden einen Hammer aus Stein. Er stammt aus der Bronzezeit. Was passt dazu?“ Den Wortlaut prüft die Kinder-Redaktion nach. |
| bronze:limits, Absolutwort | – | – | Ratemuster (Z3-5) | Ins BACKLOG zu „Experte ehrlich machen“, zusammen mit Khipu und Mohenjo-Daro (Z4-6). Kein Teil des Bildtext-Einbaus. |
| reunification, caption | stimmt | „Reichstag“ wie auf der Karte, Jahr steht in der Einleitung | passt (Z3-6) | **Fassung der Kinder-Redaktion:** „Der Reichstag in Berlin, wie er heute aussieht. Hier feierten in der Nacht zum 3. Oktober Hunderttausende Menschen. Um Mitternacht zogen Sportler aus Ost und West eine riesige Fahne hoch.“ Kein Satz zur Fahne im Bild: Fahne und Mast wurden ersetzt, und die caption würde zu lang. |
| reunification, alt_de | nur zwei Türme zu sehen | ebenso | – | **Neu:** „Links und rechts steht je ein eckiger Turm.“ „Viele Säulen“ bleibt in einem eigenen Satz. |
| reunification:mini | – | „Staat“ kennen Kleine kaum | nötig, passt (Z3-7) | **Fassung der Kinder-Redaktion:** „Früher war Deutschland in Ost und West geteilt. Was geschah am 3. Oktober mit den beiden Teilen?“ Das Datum trägt auch in Kreuz und quer, wo die caption fehlt. |
| reunification, Nachweis | „aus fünf Einzelaufnahmen“ | – | – | **Übernommen:** „Vom Fotografen aus fünf Einzelaufnahmen zu einem Panorama zusammengesetzt.“ |
| ww1, caption | Anstecker im November; erinnert wird an die Soldaten | „letztes Kriegsjahr“ klingt nach „voriges Jahr“; „anstecken“ | passt (Z3-10) | **Neu:** „Ein Soldat aus Kanada malte dieses Mohnfeld im letzten Jahr des Krieges. In Kanada und Großbritannien stecken sich viele im November eine Mohnblume an. So erinnern sie an die Soldaten, die in Kriegen gestorben sind.“ „Aus Papier“ fehlt mit Absicht: belegt ist es nur für Großbritannien, die Legion in Kanada sagt „lapel Poppy“. |
| holocaust, caption | stimmt | bleibt | passt | Bleibt. |
| holocaust, alt_de | „Granit“ und „Kante“ nicht belegt | – | – | **Übernommen:** „Vorne liegen große graue Steinplatten.“ Im Bild sind 13 Steine, der Kindertext nennt keine Zahl. |
| holocaust, `more` | Zitat stammt von einem Schüler | zwei Sätze vorgeschlagen | – | **Ergänzen:** „Die Nationalsozialisten, kurz Nazis, regierten Deutschland von 1933 bis 1945.“ und „Ein Schüler hat einmal gesagt: Über einen Stolperstein fällt man nicht hin. Man stolpert mit dem Kopf und mit dem Herzen.“ Beides geht in die Fakten-Nachprüfung (deutscher Wortlaut des Zitats). |
| berlin_wall_build, caption | stimmt | zwei „wo“ in einem Satz | passt | **Neu, Satz 2:** „Daneben zeigen rostrote Stangen, wo die Mauer früher stand.“ |
| berlin_wall_build, alt_de | „Löcher“ ungenau | Ergänzung zu den Löchern lieber nicht | – | **Übernommen:** „Unten ist viel Beton abgeschlagen. Dort sieht man rostige Eisenstäbe.“ Die freiwillige Ergänzung zu den Löchern fällt weg. |
| september11, caption | stimmt | bleibt | passt | Bleibt. |
| Lücken der Stufen (reunification, polynesia, bronze) | – | – | Experten-Fragen fehlen | Ins BACKLOG zu „Experte ehrlich machen“. |
| Z2 offen: UNO-Hinweis und Satz zu Genf und Wien | – | erinnert daran | – | Gehören in den PR Z2, nicht in Z3. |

### Nachprüfung (nur Geändertes)

- `fakten-pruefer`: Nazi-Satz in `more`, deutscher Wortlaut des Stolperstein-Zitats, Bronze-caption („Fundstücke“, „im heutigen Russland“), ww1-caption.
- `kinder-redaktion`: Bronze-Hauptfrage, Bronze-caption, Polynesien-caption, Titel „ohne Navi“, ww1-caption, Stolperstein-Satz.
- `stufen-pruefer`: Bronze-Hauptfrage gegen die Fallen, Hinweise reunification und polynesia in der zusammengeführten Fassung.
- Ergebnis: [Nachprüfung Runde 2 für Z3 und Z4](2026-12-15-bildtexte-zeitreise-z34-nachpruefung.md) mit eigener Entscheidung; dort stehen die Fassungen, die für den Einbau gelten, wo sie von dieser Tabelle abweichen.

## Was daraus wurde (Claude, 15.12.2026)

Weitere Berichte kommen über diesen Abschnitt; die Zählung läuft über die ganze Datei.

- Idee 1 (Fakten, 11. November in der Mohn-caption): nicht übernommen, weil Satz 2 sonst zu lang wird und die Karte den Waffenstillstand im November 1918 schon nennt.
- Idee 2 (Fakten, Seefahrer aus Mikronesien): übernommen in `BACKLOG.md`: „ein Seefahrer aus Mikronesien half“
- Anleitung 1 (Fakten): übernommen in `.claude/agents/fakten-pruefer.md`: „Tagesbeleg des Ereignisses“
- Anleitung 2 (Fakten): übernommen in `.claude/agents/fakten-pruefer.md`: „stiftung-berliner-mauer.de“, „Royal British Legion per curl“, „wer spricht“
