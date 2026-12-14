# Memory-PR: Texte, Prüfung der Kinder-Redaktion (14.12.2026)

Helfer `kinder-redaktion` (opus / high). Auftrag: alle neuen und geänderten Texte des Memory-PR (gemeinsamer Baustein `app/kern/memory-spiel.tsx`, Endkarte `app/kern/spiel-geschafft.tsx`, Einleitungen und Siegtexte in `app/learning-games.tsx` und `app/advanced-games.tsx`) und der Entwurf für „Was ist neu?“. Bericht gekürzt um Wiederholungen, Befunde unverändert.

## Gesamteindruck

**Note: geht so.** Die Texte sind kurz und freundlich, und das Wort „Paar“ verstehen auch 5-Jährige. Drei Stellen stimmen aber nicht zum neuen Verhalten oder sind schief: Die Hinweise loben auch nach einem Fehlversuch; „gehören **noch** nicht zusammen“ klingt, als passten die zwei später doch; die Stempelzeile verspricht bei jeder Wiederholung einen neuen Stempel.

## Befunde

1. **Statuszeile** (`memory-spiel.tsx:42`): „Ohne Zeitdruck“ ist für 5- bis 7-Jährige abstrakt, Vorschlag „Lass dir Zeit“. „Kein Paar. Tipp weiter!“ liest sich am Satzanfang wie das Hauptwort „Tipp“, Vorschlag „Kein Paar. Tippe weiter!“.
2. **Kasten nach falschem Paar:** „Diese zwei gehören noch nicht zusammen.“ heißt „später schon“, Vorschlag „Diese zwei passen nicht zusammen.“. „Dann tipp eine neue Karte an.“: Es gibt keine neuen Karten, Vorschlag „Dann tippe eine zugedeckte Karte an.“. Der große Hauptknopf „Karten wieder zudecken“ lässt glauben, man müsse ihn zuerst drücken; ob er leiser wird, entscheidet der `design-pruefer`.
3. **Hinweise** (Auswahl nur nach `paare.length`): a) falsches Lob „Ein Paar mehr im Kopf!“ nach einem Fehlversuch; b) „Wo versteckt sich die passende Hauptstadt?“ auch ohne offene Karte oder wenn eine Hauptstadt offen ist; c) „Ein Paar mehr“ klingt beim Vorlesen wie „ein paar mehr“. Der Flaggen-Start wiederholt die Überschrift zum dritten Mal. Vorschlag nach Zustand, für beide Spiele gleich: keine Karte offen und noch kein Paar „Tippe eine Karte an. Merk dir, wo sie liegt.“; eine Karte offen „Welche Karte passt dazu?“; keine offen, schon Paare „Such dir die nächste Karte aus.“.
4. **Flaggen-Einleitung:** Überschrift „Flaggen und Länder“ (wie „Länder und Hauptstädte“), der Text darunter wiederholt sie dann nicht.
5. **Endkarte:** Länder-Sieg ohne „jetzt“: „Jedes Land hat seine Hauptstadt.“. Flaggen-Sieg „Alle Flaggen mit ihrem Land verbunden!“: Im Memory wird nichts verbunden, Vorschlag „Alle sechs Paare gefunden! Jede Flagge hat ihr Land.“. Stempelzeile „Ein Stempel für deinen Entdeckerpass“: Der Pass zählt einen Stempel je Spiel (`gameStamps` ist eine Menge, `app/earth-explorer.tsx:271`), nach „Neu mischen“ kommt kein neuer. Vorschlag „Dein Stempel ist im Entdeckerpass.“.
6. **Vorleseprogramm:** Bei DE, FR, IT folgen zwei Doppelpunkte („Flagge: Drei waagerechte Streifen: Schwarz, Rot, Gold“). Vorschlag „Drei waagerechte Streifen in Schwarz, Rot und Gold“, ebenso FR und IT. Hilft auch dem Bildtext von `CountryFlag`.
7. **„Was ist neu?“-Entwurf:** „Ländernamen“ zu eng (auch „Canberra“ brach um); „stehen ganz auf der Karte“ unklar; Satz 2 beschreibt Technik statt dessen, was das Kind merkt; die spürbarste Neuerung (nach einem Fehlpaar gleich weitertippen) fehlt. Vorschlag A: „In beiden Memorys werden lange Namen wie Deutschland nicht mehr zerteilt. Nach einem falschen Paar tippst du gleich die nächste Karte an.“ Achtung: Das Antippen nach einem Fehlpaar prüft noch kein Test (`memoryRound` nimmt nur den Knopf). Vorschlag B ohne neuen Test: „… Nach dem letzten Paar siehst du gleich „Abenteuer geschafft!“.“ Symbol `kompass`.

**Daneben gefunden (alter Stand):** Siegtext der Kontinente „Australien / Ozeanien bezeichnet hier die gesamte Weltregion.“ ist Erwachsenensprache, Vorschlag „Mit Australien / Ozeanien ist hier die ganze Weltgegend gemeint.“.

## Unsicher

- Ob „Kein Paar. Tippe weiter!“ bei 320 px groß in einer Zeile neben „3 von 6 Paaren“ bleibt.
- Ob Vorleseprogramme die Aufschrift einer gerade angetippten Karte vorlesen (`code-pruefer`, `design-pruefer`).
- Ob Playwrights `isDisabled()` `aria-disabled` wie `disabled` behandelt (`code-pruefer`).

## Ideen

1. **Hinweis nach Zustand statt nach Zahl** (Befund 3): Ein Hinweis, der nach einem Fehlversuch lobt, untergräbt die ehrliche Rückmeldung.
2. **Stempelzeile ehrlich bei Wiederholung** (Befund 5): Ein Prop `schonGestempelt` an `SpielGeschafft` zeigt beim ersten Sieg „Ein Stempel für deinen Entdeckerpass“ und danach „Dein Stempel ist schon im Entdeckerpass“.

## Für meine Anleitung

1. Bei Spieltexten den Zustand prüfen, in dem ein Text erscheint, nicht nur den Wortlaut: die Bedingungen im Code lesen und jeden Text gegen jeden Weg dorthin halten (nach Treffer, nach Fehlpaar und Neutippen, nach „zudecken“, nach Neuladen).
2. Bei Sätzen am Satzanfang auf Wörter achten, die gleich klingen oder aussehen, aber anderes bedeuten („Tipp“ als Tunwort und als Hinweis, „Ein Paar“ und „ein paar“ beim Vorlesen).

## Was daraus wurde (Claude, 14.12.2026)

- Befund 1, 2, 4, 5 und 6: wörtlich übernommen. Der Knopf „Karten wieder zudecken“ ist jetzt ein Nebenknopf (`secondary-button`), Antippen ist der Hauptweg; der `design-pruefer` sieht es sich an.
- Befund 7: Vorschlag A übernommen, mit Titel „Memory: Namen ganz lesbar“ und Symbol `spiel` (Spielsteuerung; zuerst `kompass`, nach der Design-Prüfung geändert). Der fehlende Test kam dazu: `memoryRound` in `tests/browser/portable-flows.mjs` tippt nach dem ersten Fehlpaar die nächste verdeckte Karte an und prüft, dass nur sie offen ist.
- Daneben gefunden: übernommen.
- Unsicher 1: Das Bild bei 320 px mit großer Schrift (Chromium) zeigt den Satz in einer Zeile neben „3 von 6 Paaren“. Unsicher 2 geht an die Code- und Design-Prüfung dieses PR. Unsicher 3: Playwright zählt `aria-disabled="true"` als gesperrt; `memoryRound` und `memorySieg` laufen damit grün.
- Idee 1: übernommen in `app/kern/memory-spiel.tsx`: „Der Hinweis richtet sich nach dem, was gerade offen ist“. Im Kern nutzt sonst kein Spiel diese Bauart (Suche nach `hinweise` in `app/kern/`).
- Idee 2: nicht übernommen. Die neue Zeile „Dein Stempel ist im Entdeckerpass.“ stimmt beim ersten und bei jedem weiteren Sieg; zwei Fassungen lohnen sich nicht.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/kinder-redaktion.md`: „Spieltexte nach Zustand“, „Wörter, die gleich klingen oder aussehen“.
