# Fleisch-Paket 1: Nachprüfung 2 (letzte Runde), 30.11.2026

Geprüft wird nur, was die [Entscheidung zur Nachprüfung 1](2026-11-30-fleisch-paket-nachpruefung-1.md#entscheidung)
geändert hat (dritte Fassung in [entwurf.json](2026-11-30-fleisch-paket-1/entwurf.json), gebaut mit
[entscheidung-2.cjs](2026-11-30-fleisch-paket-1/entscheidung-2.cjs)). Nach `/textrunde` ist das die letzte Runde; was
danach offen ist, entscheidet Claude. Die Berichte stehen im Wortlaut.

## Kinder

Bericht der `kinder-redaktion` (opus / high), eingegangen am 30.11.2026 gegen 18:42 Uhr.

### Nachprüfung 2 (kinder-redaktion): Fleisch-Paket 1

Ich habe nichts geändert. Gelesen habe ich `docs/fehler-nicht-wiederholen.md`, meinen Bericht aus Runde 2 und die „Entscheidung“ in `docs/entwurf/2026-11-30-fleisch-paket-nachpruefung-1.md`. In der Kopie `fleisch-v6/app/` (Scratchpad) habe ich gelesen: Fallen, Auflösungen, den Tipp `food:` mit der Denkfrage `schluss`, die Karten von Eisbär, Dromedar und Walhai sowie die Liste `KURZ`.

**Gesamteindruck: gut.** Nichts blockiert. Alle vier Stellen kann man so einbauen. Zwei Punkte melde ich als nicht blockierend: eine Teilmenge bei Kindern, die „Plankton“ nicht kennen, und den Oberbegriff in der Dromedar-Liste.

| Nr. | Befund | Vorschlag (Wortlaut) |
|---|---|---|
| 1 | **Lesbar ab 8:** ja. Die Taste hat vier kurze Wörter. Viele Kinder kennen „Plankton“ aus „SpongeBob“, dort ist Plankton ein winziges Wesen im Meer. Das passt ungefähr. Wer das Wort nicht kennt, liest trotzdem „kleine Tiere im …“, und mehr braucht die Falle nicht. Nach einer falschen Wahl steht „passt zu: Walhai“. Das ist lehrreich: Ein riesiges Tier frisst Winziges, genau wie im Tipp („nicht immer großes Futter“). **Halb richtig nach Kinderwissen:** nein. Kinder sehen Eisbären mit Robben oder Fischen, nicht mit Plankton. Die Fehlvorstellung „Fische“ steht in der eigenen Falle, und die Auflösung räumt sie jetzt auf („Fische fängt er nur selten“). **Ist es schlimm, wenn Kinder „Plankton“ nicht kennen?** Nein. **Nicht blockierend:** (a) Wer „Plankton“ nicht kennt, liest „Kleine Tiere“. Dann steckt „Vor allem kleine Fische“ in dieser Falle (R4 nach Kinderlesart). Beide sind falsch, also wird keine Antwort halb richtig. Es macht das Ausschließen nur etwas leichter. (b) Drei von vier Fallen enthalten jetzt „klein“ (Antilopen, Plankton, Fische). Das Wort, das wir im Tipp extra vermeiden, wird so zu einem Muster: Nur „Zebras“ und „Robben“ sind „groß“, und Zebras fallen über Afrika weg. Ob das Muster trägt, misst der `stufen-pruefer` (K oder W). Umformulieren geht nicht, die Falle ist der wörtliche Futtertext des Walhais. | Behalten. Falls der `stufen-pruefer` (b) als Muster misst, nicht „Plankton“ tauschen, sondern „Vor allem kleine Antilopen“ gegen eine große, sicher falsche Landbeute ohne „klein“. Das geht erst nach Fakten- und Längenprüfung, darum kein Wortlaut von mir. |
| 4 | Satz 2 „Er bleibt gut versteckt, bis er ganz nah an der Beute ist.“ hat 12 Wörter, und beide Male meint „er“ den Tiger. „bis“ ist ein einfacher Nebensatz. Kinder verstehen beides: Er lauert, und er schleicht sich versteckt heran. Gut ist auch, dass der Satz nicht das „schleicht sich … heran“ aus der Gepard-Auflösung wiederholt. Der ganze Text: 11/12/10 Wörter, 168 Zeichen, eine Zahl (keine), kein anderer Spieltier-Name. „Biss in den Hals“ ist nicht drastisch. „Versteck“ steht auch in der Zuhause-Auflösung des Tigers („findet im Wald Verstecke“). Das ist ein anderes Spiel und festigt eher. | keine Änderung |
| 7 | Gepard E: Zwei Pflanzen-Oberbegriffe gibt es nicht mehr. Nach einer falschen Wahl kommen „passt zu: Koala“ und „passt zu: Großer Panda“, beides bekannte Tiere, das ist lehrreich. „Eukalyptusblätter“ ist für Kinder ab 8, die allein lesen, ein langes Wort (6 Silben), aber gut zu entziffern. Auf Entdecker liest meist ein Elternteil vor. Nach Kinderwissen stimmt keine Falle halb. | keine Änderung |
| 8 | Dromedar E: Ich habe gegen die eigene Karte gelesen (Absätze, Futterzeile „Gräser und andere Pflanzen“, `more`). Dort stehen weder „Gruppe“ noch „Insekten“ noch „kleine Tiere“. Keine Falle stimmt nach Kinderlogik halb: Meer gegen Wüste, Zebras gegen ein Tier, das als Haustier gehalten wird. Die Denkfrage „Pflanzen, andere Tiere oder beides?“ führt sauber zur einzigen Pflanzen-Antwort. Die längste Taste („Krebse, Fische …“) ist falsch, das ist gut. **Nicht blockierend:** „Je nach Gruppe verschiedene Beutetiere“ ist der Oberbegriff der drei anderen Fallen (R4, dieselbe Regel wie bei meinem Biene-Hinweis aus Runde 2). Für 5- bis 7-Jährige ist „Je nach Gruppe“ außerdem unklar: Gruppe wovon? Das Wort „-tiere“ zeigt immerhin, dass es eine Tier-Antwort ist, darum schadet es auf Entdecker kaum. | Jetzt behalten. In Paket 2 „Je nach Gruppe verschiedene Beutetiere“ beim Dromedar zusammen mit der Biene tauschen. Bitte ins BACKLOG: „Dromedar E und Biene E: Oberbegriff ‚Je nach Gruppe …‘ steht neben eigenen Unterbegriffen (R4).“ |

**Im Zusammenhang gegengelesen (übernommene Stellen):** Der Tipp und die Profi-Denkfrage wiederholen sich nicht. Der Tipp-Satz „Große Tiere fressen nicht immer großes Futter“ lenkt beim Eisbären bewusst Richtung Plankton. Das ist ehrlich („nicht immer“) und macht die Falle zu echtem Wissen, also kein Fehler. Die Auflösungen von Jaguar, Eisbär und Gepard („Zähl mal mit!“) beißen sich mit keiner neuen Falle.

**Nebenfund (Kein Bestandsschutz), Karte `animal-whale-shark`:** Die Futterzeile „Kleine Tiere im Plankton“ wird vorgelesen. Erklärt wird „Plankton“ aber erst in `more`, und Absatz 1 sagt nur „winzige Nahrungsteilchen“. Kinder, die nach „passt zu: Walhai“ auf die Karte schauen, finden die Erklärung also nicht oben. Vorschlag für `paragraphs[0]`, Satz 2: „Mit seinem großen Maul sammelt er Plankton. Das sind winzige Lebewesen, die im Wasser treiben.“ (7 und 8 Wörter). Dann `more[0]` kürzen auf „Ein großes Tier kann von sehr kleiner Nahrung leben.“ Die Fakten prüft der `fakten-pruefer` (sie entsprechen dem heutigen `more`-Satz).

**Unsicher:** Ob das „klein“-Muster beim Eisbär P (Nr. 1 b) messbar ist, weiß ich nicht. Das kann nur der `stufen-pruefer` messen. Ob Kinder nach der Nahrungskette auf der Seite (Phytoplankton, Krill, Blauwal) „über Ecken“ denken (Robbe frisst Fisch, Fisch frisst Plankton), halte ich für selten, ich kann es aber nicht belegen.

#### Ideen

1. **Oberbegriff-Fallen markieren und testen.** Anlass: „Je nach Gruppe verschiedene Beutetiere“ (Dromedar, früher Biene) und „Kleine Tiere“ sind Oberbegriffe. R4 prüft bisher kein Test. Vorschlag: eine kleine Liste `oberbegriffe` in `app/world-game-tier-fallen.json` (z. B. „Je nach Gruppe verschiedene Beutetiere“: Tier, „Kleine Tiere“: Tier) und ein Unit-Test. Er schlägt an, wenn eine Liste neben einem Oberbegriff noch eine Falle derselben Art führt.
2. **Unbekannte Wörter aus Futtertexten auf der Besitzer-Karte oben erklären.** Anlass: „Plankton“ (Walhai) wird erst in `more` erklärt, „Kaimane“ wurde erst in dieser Runde erklärt. Vorschlag: Jedes Fremdwort in einer Futterzeile (`animal.diet`) wird in den `paragraphs` derselben Karte erklärt, weil „passt zu: <Tier>“ Kinder genau dorthin schickt. Einmal alle Futterzeilen durchsehen (rund 60), das passt gut in Paket 2.

#### Für meine Anleitung

1. **Fallen sind wörtliche Futtertexte anderer Tiere.** Man kann sie nur tauschen, nicht umformulieren (sonst stimmt „passt zu: <Tier>“ nicht mehr). Das fehlte in der Anleitung. Ohne den Satz schlägt man leicht Umformulierungen vor, die nicht gehen.
2. **R4 auch in der Lesart „Wort unbekannt“ prüfen:** Ein Fachwort, das Kinder nicht kennen, fällt beim Lesen weg („Kleine Tiere im Plankton“ wird zu „Kleine Tiere“). Danach prüfen, ob eine andere Falle in der Liste jetzt eine Teilmenge ist. Dazu zählen, wie oft ein Wort, das der Tipp bewusst vermeidet (z. B. „klein“), in einer einzelnen Liste vorkommt.

## Fakten

(Bericht folgt.)

## Stufen

(Bericht folgt.)

## Entscheidung

(Folgt, wenn alle drei Berichte da sind.)
