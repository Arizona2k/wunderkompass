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
