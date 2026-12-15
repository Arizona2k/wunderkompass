# Bildtexte Zeitreise Z3: Entwurf (karten-autor, 15.12.2026)

Dieser Entwurf ist **ungeprüft**. Prüfen sollen ihn `fakten-pruefer`, `kinder-redaktion` und `stufen-pruefer`. Bericht des Helfers wörtlich; die Arbeitsdateien im Scratchpad gehen mit dem Chat verloren, maßgeblich ist der Text hier.


Ich habe im Repository nichts geändert. Alles, was ich hier „gezählt“ nenne, habe ich selbst nachgezählt. Das ist keine Prüfung. Was die Prüfer sich besonders ansehen sollen, ist mit ⚠ markiert.

Arbeitsdateien im Scratchpad:
- Entwurf: /tmp/claude-0/s/245646116875/scratchpad/z3text/check/entwurf.json
- Hinweise: /tmp/claude-0/s/245646116875/scratchpad/z3text/check/hinweise.json
- Zählskript: /tmp/claude-0/s/245646116875/scratchpad/z3text/check/pruef.mjs. Es baut `bildtextFunde` und `koederFunde` nach und prüft gegen alle Fragen einer Karte über `kartenFragen`.
- Bildvorschauen: /tmp/claude-0/s/245646116875/scratchpad/z3text/img/

**Labels:** Nur das Bild bei ww1 bekommt ein Label, und zwar „Gemälde“. Alle anderen Bilder sind echte Fotos von heute. Dass ein Bild einen Nachbau oder heute zeigt, steht in der caption. „Nachbau“ und „Gedenkort“ (Vorschläge aus dem Auftrag) stehen nicht in `LABEL_IM_BESTAND` (`scripts/foto-regeln.mjs`) und nicht in `KENNWOERTER` (`app/kern/karte/karten-daten.ts`). Dafür wäre eine Codeänderung nötig, siehe „Offen“.

---

## 1. history-polynesia (`hokulea-1976`, Phil Uhl)

```json
{
  "alt_de": "Zwei lange, schmale Boote sind zu einem Kanu verbunden. Darauf stehen zwei Masten mit großen hellbraunen Segeln. An den Segeln hängen zwei Flaggen. Menschen stehen an Bord. Kleine Motorboote fahren mit. Hinten liegen Berge.",
  "caption": "Das Kanu Hōkūleʻa ist ein Nachbau der alten Reisekanus aus Polynesien. Vor über 50 Jahren segelte es von Hawaii nach Tahiti. Ein Seefahrer an Bord fand den Weg ohne Kompass und Karte."
}
```

**Label:** keins. Es ist ein echtes Foto, und „Nachbau“ steht in der caption.

**Hinweis (freiwillig, Kein Bestandsschutz):** neuer Text für `history-polynesia:mini`:
- alt: „Stell dir eine Fahrt ohne elektronische Geräte vor. Welche beobachtbaren Hinweise könnten Himmel und Meer liefern?“
- neu: „Die Seefahrer hatten kein Gerät mit Strom dabei. Wohin konnten sie nachts und am Tag schauen?“
- Grund: Der alte Text klingt nach Erwachsenen („beobachtbare Hinweise“). Mit „Himmel und Meer“ verrät er die Antwort „Sterne und Meereswellen beobachten“ fast. Das Bild selbst berührt den Hinweis nicht, die Änderung ist also nicht nötig.

**Quellen:**
- Nachbau eines alten Reisekanus, ohne Instrumente gesteuert: Polynesian Voyaging Society, „1976 Voyage to Tahiti“, https://archive.hokulea.com/1976.html
- Fahrt und Navigator: Ben Finney, „Voyage to Tahiti 1976“, https://archive.hokulea.com/holokai/1976/ben_finney.html. Abfahrt am 1. Mai 1976 in Maui, Ankunft am 4. Juni 1976 in Papeʻete. Mau Piailug navigierte „without any instruments“. Gebaut 1973 bis 1975.
- Bildinhalt: Commons-Dateiseite von `hokulea-1976` (siehe Bildbericht Z3).

**Prüfhinweis:**
- ⚠ Das Foto zeigt die Ankunft nach der Rückfahrt. Laut Finney lief die Rückfahrt „by modern means“, also mit Instrumenten. Darum sagt die caption nur, dass der Seefahrer auf der Hinfahrt ohne Kompass navigierte, nicht dass die Fahrt im Bild ohne Kompass war. Bitte prüfen.
- „Vor über 50 Jahren“: 1976 bis Dezember 2026 sind 50 Jahre und 6 Monate.
- Den Namen „Stern der Freude“ habe ich bewusst weggelassen. Er würde auf die Antwort „Sterne“ zeigen.
- Neue Ortsnamen Hawaii und Tahiti; die Karte nennt sonst Samoa.
- Schrift: ō und ū sind im Zeichensatz latin-ext, ʻ (U+02BB) im Satz latin. Beide Zeichen kommen schon im Katalog vor.

---

## 2. history-bronze (`derbeden-bronze-tools`, Лапоть)

```json
{
  "alt_de": "Auf einem grauen Tuch liegen alte Werkzeuge aus grünlichem Metall. Oben stehen vier Axtköpfe und ein Meißel in einer Reihe. Darunter liegen vier lange, gebogene Klingen. In der Mitte liegt eine runde Scheibe. Unten liegt eine kleine Spitze. Links unten liegt ein Zettel mit Schrift.",
  "caption": "Diese Werkzeuge aus Bronze sind über 3000 Jahre alt. Man fand sie alle zusammen in Russland. Die langen, gebogenen Klingen sind Sicheln zum Ernten von Getreide."
}
```

**Label:** keins. Es ist ein echtes Museumsfoto.

**Hinweis (freiwillig):** neuer Text für `questionFeedback.hint`:
- alt: „Unterscheide den Namen eines Zeitabschnitts vom Werkstoff eines einzelnen Gegenstands.“
- neu: „Bronzezeit ist nur der Name einer langen Zeit. Er sagt nicht, woraus jedes einzelne Ding gemacht war.“
- Grund: Der alte Text ist Erwachsenensprache. Er steht außerdem als Köder `history-bronze: gegenstands ~ gegenstand` in `tests/fixtures/hinweis-koeder-bestand.json`, Zeile 28. Mit dem neuen Text zählt mein Skript keinen Köder mehr. Der Eintrag könnte dann raus, und `BESTAND_HOECHSTENS` sinkt um 1.

**Quellen:**
- Bildinhalt und Museum: Commons-Rohtext der Datei. Die Museumstafel nennt „Бронзовые предметы из Дербеденевского клада“: zwei Tafelnummern Axtköpfe (Tüllenbeile), ein Meißel, zwei Tafelnummern Sicheln, eine Scheibe (Beschlag), eine Pfeilspitze. Im Bild liegen 4 Axtköpfe und 4 Sicheln. Das Nationalmuseum Baschkortostan in Ufa, Lizenz CC0.
- Alter, Fundort und Nutzung: V. Dergachev und V. Bochkarev (2002), Katalog der Sicheln, Nr. 405 bis 410 „Derbeden’“, https://www.old.archeo.ru/izdaniya-1/vagnejshije-izdanija/pdf/2002Dergachov_Bochkarev.pdf/at_download/file
  - Der Schatz stammt aus der späten Bronzezeit.
  - Der Typ Derbeden gehört nach dem Arbeitsschema der Autoren in die Zeit von 1400 bis 1300 vor Christus.
  - Die englische Zusammenfassung nennt als Nutzung „cutting grass and cereals with thick stem (millet…)“.

**Prüfhinweis:**
- ⚠ „Über 3000 Jahre alt“ beruht auf einer Datierung aus einem Arbeitsschema der Autoren.
- ⚠ Fundort: Bei Dergachev und Bochkarev liegt er bei Almetjewsk in Tatarstan, auf Commons in Baschkortostan. Darum steht in der caption nur „Russland“.
- ⚠ Ich nehme an, dass das „Ist. muz. g. Ufa“ im Katalog das heutige Nationalmuseum ist. Nicht belegt.
- An stufen-pruefer: Das Foto zeigt nur Bronze. Das könnte die falsche Antwort „Jeder bronzezeitliche Gegenstand musste aus Bronze bestehen“ im Bild stärken. Die caption meidet das Wort „Stein“ bewusst, damit sie die Antwort nicht verrät.
- Fachwort „Sichel“ ist in der caption erklärt („zum Ernten von Getreide“). Kinder kennen das Wort vielleicht von der Mondsichel.

---

## 3. history-reunification (`reichstag-west-view`, Jürgen Matern)

```json
{
  "alt_de": "Ein großes, altes Gebäude ist aus Stein gebaut. Es hat vier eckige Türme und viele Säulen. Oben in der Mitte sitzt eine Kuppel aus Glas. Über dem Eingang steht in großen Buchstaben: Dem deutschen Volke. Vorne weht an einem hohen Mast eine große schwarz-rot-goldene Fahne. Auf dem Platz davor gehen Menschen.",
  "caption": "Das Reichstagsgebäude in Berlin, wie es heute aussieht. Hier feierten in der Nacht zum 3. Oktober 1990 Hunderttausende Menschen. Um Mitternacht zogen Sportler aus Ost und West eine riesige Fahne hoch."
}
```

**Label:** keins. Es ist ein echtes Foto, und „heute“ steht in der caption.

**Hinweis (nötig):** neuer Text für `history-reunification:mini` in `app/challenge-hints.json`. Es ist der einzige Schritt.
- alt: „Frage nach dem Feiertag der staatlichen Einheit, nicht nach der Nacht, in der die Grenzübergänge geöffnet wurden.“
- neu: „Früher gab es zwei deutsche Staaten, im Osten und im Westen. Was geschah an diesem Tag mit den beiden?“
- Grund:
  - Der alte Hinweis warnt vor einer Falle, die es nicht mehr gibt. Keine Antwort nennt den Mauerfall.
  - Er ist Erwachsenensprache.
  - Er widerspricht der neuen caption („in der Nacht zum 3. Oktober“). Ein Kind liest dann oben „Nacht“ und im Tipp „nicht nach der Nacht“.

**Quellen:**
- Bundestag, „Flagge der Einheit“, https://www.bundestag.de/dokumente/textarchiv/2023/kw34-rtg-flagge-der-einheit-383254. Die Flagge wurde in der Nacht zum 3.10.1990 um Mitternacht zum ersten Mal gehisst, von „sieben jungen Sportlern aus beiden Teilen Deutschlands“, unter dem „Jubel Hunderttausender“. Die Fahne ist 60 m² groß, der Mast steht vor dem Westportal.
- Bundesregierung, „Die Einheit ist Wirklichkeit“, https://www.bundesregierung.de/breg-de/schwerpunkte/deutsche-einheit/die-einheit-ist-wirklichkeit-432814: „Hunderttausende … feiern am Berliner Reichstag“.
- Bildinhalt (Inschrift, Kuppel, Panorama vom 04.11.2007): Commons-Dateiseite.

**Prüfhinweis:**
- ⚠ Die große Fahne vorne rechts im Bild ist sehr wahrscheinlich die Flagge der Einheit. Es ist der einzige frei stehende Mast vor dem Westportal. Darum behauptet die caption das nicht. Mögliche Ergänzung, falls der fakten-pruefer es bestätigt: „Die große Fahne vorne im Bild weht seitdem an dieser Stelle.“ Der Stoff wird regelmäßig erneuert.
- An stufen-pruefer: „aus Ost und West“ führt in die Nähe der Antwort „Die deutsche Wiedervereinigung“. Das Wort selbst steht nicht drin. Auf Entdecker halte ich das für vertretbar.
- Jahreszahl: Die Karte nennt nur 1990. Es steht also keine zweite Jahreszahl daneben (Regel Z1).
- Fachwort „Reichstagsgebäude“: Die caption erklärt es nicht. Die Karte nennt den Reichstag in „Wo?“.

---

## 4. history-ww1 (`cummings-poppy-field-1918`, Vivian John Cummings)

```json
{
  "label": "Gemälde",
  "alt_de": "Ein Bild, mit Wasserfarben gemalt. Vorne leuchtet ein Feld voller roter Mohnblumen. Dahinter stehen grüne Büsche. Ganz hinten liegen bläuliche Hügel unter einem blassen Himmel.",
  "caption": "Ein Soldat aus Kanada hat dieses Mohnfeld im letzten Kriegsjahr gemalt. In Kanada und Großbritannien tragen viele im November eine Mohnblume. So erinnern sie an alle, die im Krieg gestorben sind."
}
```

**Label:** „Gemälde“. Das Wort steht in `LABEL_IM_BESTAND`, und das Bild ist ein Aquarell.

**Hinweis:** keiner nötig. Die Hauptfrage hat keinen Hinweis.

**Quellen:**
- Canadian War Museum, Objekt 19710261-…, https://www.warmuseum.ca/collections/artifact/2216499. Cummings kämpfte von 1916 bis Anfang 1918 in Frankreich und malte das Bild im Herbst 1918. Das Gedicht „In Flanders Fields“ machte den Mohn zum Zeichen für die Toten.
- Imperial War Museums, „Why we wear poppies on Remembrance Day“, https://www.iwm.org.uk/history/why-we-wear-poppies-on-remembrance-day
- Veterans Affairs Canada, „The poppy: a symbol of remembrance“ (canada.ca).

**Prüfhinweis:**
- ⚠ Soldat: Cummings war Architekt und diente als Soldat.
- ⚠ „im letzten Kriegsjahr“: Das Bild ist laut Commons und Museum von 1918.
- „im November“: Die Mohnblume wird rund um den 11. November getragen.
- Die Grabenkrankheit lasse ich weg, wie im Bildbericht vorgesehen. Den Malort nenne ich nicht, weil er unklar ist.
- Die Wörter „Krieg gestorben“ sind ruhig und ohne Einzelheiten gehalten.

---

## 5. history-holocaust (`stolpersteine-stierstrasse`, Leonhard Lenz)

```json
{
  "alt_de": "Im grauen Pflaster liegen viele kleine goldfarbene Platten aus Messing. Sie liegen in zwei Reihen. Auf jeder Platte steht eine kurze Inschrift. Vorne verläuft eine breite Kante aus Granit.",
  "caption": "Diese kleinen Gedenksteine im Pflaster heißen Stolpersteine. Auf jedem steht der Name eines Menschen, der hier wohnte. Vor über 80 Jahren haben die Nationalsozialisten diese Menschen verfolgt."
}
```

**Label:** keins. Es ist ein echtes Foto.

**Hinweis:** keiner nötig.

**Quellen:**
- Stolpersteine, FAQ: https://www.stolpersteine.eu/en/information/frequently-asked-questions. Eine Messingplatte ist in Beton gegossen. Sie liegt vor der letzten frei gewählten Wohnung eines Opfers. Zu den Opfern zählen alle Verfolgten: Juden, Sinti und Roma, politisch und religiös Verfolgte, Menschen mit Behinderung und weitere.
- Stierstraße 21 in Berlin-Friedenau, Menschen, die dort wohnten, zum Beispiel:
  - https://www.stolpersteine-berlin.de/de/stierstr/21/martha-gottberg
  - https://www.stolpersteine-berlin.de/en/stierstr/21/paul-lowe

**Prüfhinweis:**
- Wie gewünscht nenne ich keine Namen und kein Schicksal im Einzelnen, nur „verfolgt“.
- ⚠ „Vor über 80 Jahren“ bezieht sich auf 1933 bis 1945. Die Karte nennt 1933, 1941 und 1945, darum habe ich keine Jahreszahl gesetzt.
- ⚠ Anzahl der Steine: Ich zähle in der Vorschau 13, der Bildbericht nennt 14. Darum steht keine Zahl im Text.
- Fachwörter für kinder-redaktion:
  - „Stolpersteine“ wird in der caption benannt.
  - „Nationalsozialisten“ erklärt nur die Einleitung der Karte.
  - „Messing“ steht im Alt-Text.
- Mögliche Variante für kinder-redaktion (Zitat von Demnig aus der FAQ): „Man soll nicht mit den Füßen stolpern, sondern mit Kopf und Herz.“

---

## 6. history-berlin_wall_build (`berlin-wall-memorial-bernauer`, Ad Meskens)

```json
{
  "alt_de": "Ein langes Stück Mauer aus grauem Beton steht an einem Gehweg. Oben liegt ein dickes, rundes Rohr aus Beton. Die Wand hat viele Löcher. Darin sieht man rostige Eisenstäbe. Rechts daneben stehen hohe rostrote Stangen in einer Reihe. Dahinter gehen einige Menschen. Oben blühen Bäume.",
  "caption": "Dieses Stück der Berliner Mauer steht noch heute an der Bernauer Straße. Wo die Mauer fehlt, zeigen rostrote Stangen, wo sie stand. Hier erinnert eine Gedenkstätte an die geteilte Stadt."
}
```

**Label:** keins. Es ist ein echtes Foto, und „heute“ steht in der caption.

**Hinweis:** keiner nötig.

**Quellen:**
- Stiftung Berliner Mauer, https://www.stiftung-berliner-mauer.de/de/node/1903: Wo Grenzanlagen fehlen, zeichnen Stangen aus Cortenstahl sie nach.
- ⚠ Dass die Stangen den Verlauf der Vorderlandmauer zeigen, kenne ich nur aus einem Suchergebnis-Auszug der Stiftung.
- ⚠ Landesdenkmalamt Berlin, Bernauer Straße: https://www.berlin.de/landesdenkmalamt/denkmale/highlight-berliner-mauer/mauer-denkmale/bernauer-strasse-648145.php. Dort steht, dass die Grenzmauer 75 „von Souvenirjägern bis auf die stählernen Armierungen“ abgeschlagen wurde. Die Seite ist für Abrufe gesperrt, ich kenne nur den Auszug aus der Suche. Der Text nutzt das nur im Alt-Text, als bloße Beschreibung (Löcher, Eisenstäbe).

**Prüfhinweis:**
- Wenn der fakten-pruefer die Löcher belegt, gäbe es diese freiwillige Ergänzung: „Die Löcher schlugen Menschen hinein, als die Mauer geöffnet wurde. Sie wollten ein Stück als Andenken.“
- Fachwort „Gedenkstätte“ wird nicht erklärt; „erinnert“ trägt den Sinn.
- In der caption steht „Berlin“. Das Wort steckt auch in der falschen Antwort „Berlin zog nach Amerika“, aber nicht als ganze Antwort, also kein Fund.

---

## 7. history-september11 (`survivor-tree-911-memorial`, Cody escadron delta)

```json
{
  "alt_de": "Ein Baum mit dickem, krummem Stamm teilt sich in mehrere Äste. Oben trägt er viele grüne Blätter. Dunkle Seile halten den Stamm. Um den Baum steht ein rundes Geländer aus Metall. Dahinter liegt grüner Rasen mit jungen Bäumen. Rechts steht ein graues Gebäude.",
  "caption": "Dieser Birnbaum wurde bei den Anschlägen schwer beschädigt. Menschen pflegten ihn wieder gesund. Heute wächst er an der Gedenkstätte in New York."
}
```

**Label:** keins. Es ist ein echtes Foto.

**Hinweis:** keiner nötig.

**Quellen:**
- 9/11 Memorial & Museum, „The Survivor Tree“, https://www.911memorial.org/visit/memorial/survivor-tree. Der Baum ist eine „Callery pear“ (Chinesische Wildbirne). Im Oktober 2001 wurde er schwer beschädigt am Ground Zero gefunden. Die Parkbehörde der Stadt pflegte ihn. 2010 kam er zurück an die Gedenkstätte.
- Bildinhalt: Commons-Dateiseite. Der Bildausschnitt nach dem Ersatzbericht zeigt keine Menschen.

**Prüfhinweis:**
- ⚠ Fachwort „Birnbaum“: Es ist eine Zierbirne, die keine essbaren Birnen trägt. Kinder könnten „Birnbaum“ falsch verstehen. Wenn nötig, geht auch „Dieser Baum“.
- Die caption nennt keine Gewalt, nur „bei den Anschlägen“. Die Hauptfrage fragt nach dem Zweck von Gedenkstätten. Das Wort „Gedenkstätte“ aus der caption steht nicht in den Antworten.
- Den Namen „Überlebensbaum“ aus dem vorläufigen Text habe ich weggelassen. Er braucht eine Erklärung, und „überleben“ führt zum Tod hin. Wenn kinder-redaktion ihn möchte, wäre er ein möglicher zweiter Satz.

---

## Umformuliert

Nur Hinweistexte. Kein gespeicherter Antworttext ist betroffen, ein Alias ist also nicht nötig.
- `history-reunification:mini` (nötig): alt → neu siehe Karte 3.
- `history-polynesia:mini` (freiwillig): alt → neu siehe Karte 1.
- `history-bronze` `questionFeedback.hint` (freiwillig): alt → neu siehe Karte 2.

## Zahlen (selbst gezählt mit `pruef.mjs`)

**Neue Fragen und Behauptungen:** keine. Darum gibt es keinen Anteil „richtige Antwort ist die einzige längste oder kürzeste“.

**Fundtests:**
- `bildtextFunde`: Ich habe caption und Urheber gegen alle Fragen jeder Karte geprüft, die `kartenFragen` liefert, auch Profi-Fragen. 0 Funde: keine ganze Antwort und kein „Stimmt das?“-Satz im Bildtext.
- `koederFunde` für die 3 neuen Hinweise: 0 Köder. Keiner nennt die richtige Antwort wörtlich.
- Gleiche Wortfolgen: zwischen Alt-Text und caption keine Dreierfolge, zwischen Bildtext und Kartentext keine Viererfolge.

**Länge der Sätze:** höchstens 12 Wörter je Satz. Zwölf Wörter haben nur ein caption-Satz bei Reichstag, einer bei der Mauer und einer im Alt-Text bei der Mauer.

| Karte | caption (Zeichen) | Wörter je Satz | Alt-Text (Zeichen) | Wörter je Satz |
|---|---|---|---|---|
| polynesia | 183 | 11/10/11 | 223 | 9/8/6/4/4/3 |
| bronze | 160 | 9/7/10 | 282 | 10/10/6/7/5/7 |
| reunification | 200 | 8/11/12 | 307 | 8/8/9/10/10/6 |
| ww1 | 195 | 11/10/10 | 176 | 5/7/4/9 |
| holocaust | 192 | 7/10/10 | 188 | 10/5/7/7 |
| berlin_wall_build | 186 | 12/10/8 | 282 | 12/8/5/5/9/4/3 |
| september11 | 145 | 8/5/9 | 258 | 11/6/5/9/7/5 |

**Hinweise:**
- reunification: 102 Zeichen, Sätze mit 11 und 8 Wörtern.
- bronze: 101 Zeichen.
- polynesia: 93 Zeichen.

Alle drei liegen zwischen 20 und 350 Zeichen.

## Offen

1. **Label „Nachbau“** für Hōkūleʻa: Es ist nicht erlaubt. Das sollte einheitlich mit Z4 entschieden werden, wo Santa Maria und Locomotion ebenfalls Nachbauten sind. Bis dahin steht das Wort in der caption.
2. **Zahl der Stolpersteine** (13 oder 14): Sie steht nicht im Text. Nur wichtig, falls doch jemand eine Zahl möchte.
3. **Köder-Eintrag bei history-bronze:** Wird der freiwillige Hinweis übernommen, muss der Eintrag aus `hinweis-koeder-bestand.json` raus, und `BESTAND_HOECHSTENS` sinkt.
4. **„Was ist neu?“:** Ob ein Eintrag nötig ist, war nicht Teil des Auftrags.

## Ideen

1. **Label „Nachbau“** in `LABEL_IM_BESTAND` und `KENNWOERTER` aufnehmen, für Hōkūleʻa, Santa Maria und Locomotion. Nutzen: Ein Kind sieht schon in der Nachweiszeile, dass das Boot nicht 1000 Jahre alt ist. Heute steht da „Foto“, und das Jahr der Karte („um das Jahr 1000“) legt ein Originalfoto nahe.
2. **Die `:mini`-Hinweise aller Geschichtskarten durchgehen.** Gesucht sind Warnungen vor Fallen, die es nicht mehr gibt. Die Wiedervereinigung ist nach Webb und der Mauer schon der dritte Fall. Solche Hinweise sind Erwachsenensprache und können nach einem neuen Bildtext dem Kartenkopf widersprechen.

## Für meine Anleitung

1. Die Labels sind auf Foto, Darstellung bzw. Spätere Darstellung, Historischer Druck, Gemälde und Rekonstruktion begrenzt. Vorschläge wie „Nachbau“ oder „Gedenkort“ im Auftrag brauchen Code. Darum vor dem Schreiben `LABEL_IM_BESTAND` in `scripts/foto-regeln.mjs` lesen.
2. berlin.de liegt hinter einem Schutz gegen Bots: WebFetch bekommt 403, curl bekommt die Seite „Establishing a secure connection“. Deshalb stiftung-berliner-mauer.de nehmen, oder den Auszug aus der Suche mit ⚠ markieren. Das sollte neben den Fällen un.org und CERN in die Anleitung.

## Was daraus wurde

- Idee 1 (Label „Nachbau“): nicht übernommen, weil `label` der Anfang der Nachweiszeile ist; den Nachbau nennt die caption ([Prüfung Z3](2026-12-15-bildtexte-zeitreise-z3-pruefung.md), Entscheidung).
- Idee 2 (`:mini`-Hinweise durchgehen): übernommen in `BACKLOG.md`: „behebt Z3/Z4“
- Anleitung 1 und 2: übernommen in `.claude/agents/karten-autor.md`: „LABEL_IM_BESTAND“, „stiftung-berliner-mauer.de“
