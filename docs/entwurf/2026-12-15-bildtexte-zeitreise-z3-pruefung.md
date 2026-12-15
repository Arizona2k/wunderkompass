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
