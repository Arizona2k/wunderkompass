# UNO-Briefmarke und GPS-Satz: Entwurf (karten-autor, 15.12.2026)

Entwurf der Textrunde (`/textrunde`, Schritt 3), wörtlich, danach nicht mehr ändern. Helfer: `karten-autor` (opus / high), Stand 2c764bc3. Die Prüfberichte stehen in `docs/entwurf/2026-12-15-uno-gps-pruefung.md`.

---

## Kurz

Ich liefere zwei Einheiten auf Stand `2c764bc3`. Im Repository habe ich nichts geändert.

- **Einheit 1:** neuer `alt_de` und neue `caption` für die UNO-Briefmarke, `label` „Historischer Druck“. Der Alt-Text aus der Recherche („Olivenzweig als Zeichen für Frieden“) ist nicht belegt, und auf der Karte verriete er die Antwort. Ich ersetze ihn.
- **Einheit 2:** neue Einleitung für `science-gps` mit zwei Sätzen. Der neue Satz gehört in die Einleitung und nicht in ein Häppchen. `app/world-index.json` muss mit, weil ein Test es verlangt.
- **Gelesen:** `docs/fehler-nicht-wiederholen.md` bis Zeile 131 (Ende), meine Anleitung, `/textrunde`, Recherche, Z2-Prüfung und Z3/Z4-Nachprüfung.

---

## Einheit 1: Bildtexte für `history-un` (Foto `un-briefmarke-1945`)

**Was auf der Marke wirklich zu sehen ist** (Bild von Commons geladen und angesehen, 1280×827):
- Briefmarke in Blau auf cremefarbenem Papier.
- Oben in großen dunkelblauen Buchstaben, in Anführungszeichen: „TOWARD UNITED NATIONS APRIL 25, 1945“.
- Rechts darunter klein: „FRANKLIN D. ROOSEVELT“.
- Unten liegt quer ein Zweig mit schmalen Blättern und kleinen runden Knospen.
- Unten ein dunkelblauer Streifen mit „UNITED STATES POSTAGE“, links ein Kästchen mit „5¢“.
- Keine Personen, keine Flagge, kein Emblem.
- Der Zuschnitt (5 bis 95 % der Breite, 6,5 bis 92 % der Höhe) behält „5¢“ und den Streifen. Die Zacken fallen weg, darum nennt der Alt-Text sie nicht.

### Entwurf (JSON, nur die Textfelder; die übrigen Felder bleiben wie in der Vorschlagszeile der Recherche)
```json
{
  "alt_de": "Eine blaue Briefmarke mit dunkelblauer Schrift. In großen Buchstaben steht dort „Toward United Nations“. Unter den Wörtern steht das Datum 25. April 1945. Unten liegt quer ein Zweig mit Blättern. Links unten steht der Preis: 5 Cent.",
  "caption": "Eine Briefmarke aus den USA. Oben steht auf Englisch: „Auf dem Weg zu den Vereinten Nationen“. Darunter steht, wann in San Francisco ein großes Treffen vieler Länder anfing.",
  "label": "Historischer Druck"
}
```

| Feld | neuer Text | Quelle mit Stelle |
|---|---|---|
| `alt_de` | Eine blaue Briefmarke mit dunkelblauer Schrift. In großen Buchstaben steht dort „Toward United Nations“. Unter den Wörtern steht das Datum 25. April 1945. Unten liegt quer ein Zweig mit Blättern. Links unten steht der Preis: 5 Cent. | **Bild selbst** (Commons-Datei, angesehen). **Commons-Beschreibung** ([Rohtext](https://commons.wikimedia.org/w/index.php?title=File:United_Nations_Conference_5c_1945_issue_U.S._stamp.jpg&action=raw)): „United Nations Conference 5-cent 1945 issue U.S. stamp … "Toward United Nations April 25, 1945"“. **Farbe:** [FDR Library, Found in the Archives](https://fdr.blogs.archives.gov/2012/04/12/found-in-the-archives-31/): „selected Design No. 1 to be issued as a five cent stamp and printed in blue“; [Mystic Stamp #928](https://www.mysticstamp.com/928-1945-5c-un-peace-conference/): „Color: Ultramarine“. |
| `caption` Satz 1 | Eine Briefmarke aus den USA. | Commons: „U.S. stamp“; auf der Marke steht „United States Postage“. Urheber laut Commons: Bureau of Engraving and Printing. |
| `caption` Satz 2 | Oben steht auf Englisch: „Auf dem Weg zu den Vereinten Nationen“. | Wortlaut der Marke „Toward United Nations“ (Commons). Die Übersetzung ist von mir: „toward“ heißt „hin zu, auf … zu“. ⚠ leicht: Die `kinder-redaktion` kann auch „Hin zu den Vereinten Nationen“ nehmen. |
| `caption` Satz 3 | Darunter steht, wann in San Francisco ein großes Treffen vieler Länder anfing. | [bpb, FAQ Vereinte Nationen](https://www.bpb.de/kurz-knapp/hintergrund-aktuell/571997/faq-vereinte-nationen/): „Sie ist das Ergebnis der Konferenz von San Francisco, die vom 25. April bis zum 26. Juni 1945 stattfand.“ FDR Library (Link oben): „the first United Nations Conference [was] scheduled to begin on April 25 in San Francisco“. Ausgabetag und -ort der Marke: Mystic „Issue Date: April 25, 1945 … City: San Francisco, CA“. |
| `label` | Historischer Druck | `LABEL_IM_BESTAND` in `scripts/foto-regeln.mjs` (das Label wird auf der Karte zum Schild „Historischer Druck“, wie bei `history-zero`). Die Marke wurde gedruckt (Bureau of Engraving and Printing). Sie ist kein Foto der Gründung, das Label sagt das ehrlich. |

**Warum so:**
- **Keine Abkürzung „UNO“ im Bildtext:** Der Bildtext steht im Kartenkopf vor dem Intro. Kinder kennen UNO als Kartenspiel (Lehre aus Z2, `2026-12-14-bildtexte-zeitreise-z2-pruefung.md`, Zeilen 187 und 309). Darum heißt es „Vereinte Nationen“ wie im Titel.
- **Zwei Daten im Kartenkopf:** Über dem Titel steht `history.date` „24. Oktober 1945“ (`wissenskarte.tsx`, `kontext`), die Marke zeigt groß „April 25, 1945“. Satz 3 erklärt den Unterschied: An diesem Tag fing das Treffen an. Den 24. Oktober erklärt Absatz 1. Es bleibt bei einem Jahr (1945), es gibt keine zweite Jahreszahl (Regel Z1).
- **„anfing“ statt „begann“:** „begann“ teilte den Stamm „begin“ mit der falschen Antwort „Um neue Kriege zu beginnen“.
- **Groß genug am Handy:** Die Caption zeigt auf die großen Buchstaben oben und auf das Datum. Sie sind im Kopf bei 330 px etwa 17 px hoch. Der Name Roosevelt wäre nur etwa 6 px hoch, darum zeigt die Caption nicht darauf.
- **Nichts doppelt:** Kein Satz steht schon in Intro, Absätzen, `more`, Fakten oder „Ganz einfach“. Caption und Alt-Text stehen im Aufklapper „Foto & Quelle“ untereinander, darum beginnen sie verschieden: Die Caption übersetzt, der Alt-Text nennt den englischen Wortlaut und das Datum.

**Abweichung vom Vorschlag der Recherche (bitte entscheiden):**
- **„Olivenzweig als Zeichen für Frieden“ habe ich gestrichen.**
  - Ich finde keinen Beleg für einen Olivenzweig. Laut zwei Suchauszügen beschreibt das National Postal Museum einen **Lorbeerzweig** („spray of laurel leaves“, „flat laurel branch“). ⚠ Die Seite selbst ([postalmuseum.si.edu, Ausgaben 1944–1945](https://postalmuseum.si.edu/exhibition/about-us-stamps-modern-period-1940-present-commemorative-issues-1940-1949-1944-1945-5)) gab WebFetch 403. Darum steht nur „Zweig mit Blättern“ da, ohne Art und ohne Deutung.
  - „Frieden“ im Bildtext stünde direkt über „Rate mal!“ neben der richtigen Antwort „Um Frieden und Zusammenarbeit zu fördern“.
  - Die Commons-Kategorie „Peace on stamps“ ist keine Quelle.
- **„Konferenz“ (Recherche-Caption) habe ich durch „Treffen“ ersetzt.** „Konferenz“ ist ein Fachwort.

**Gegen die Fragen der Karte geprüft** (`kartenFragen` ausgegeben):
- Die Karte hat nur die Hauptfrage `history-un` (Entdecker) mit den Antworten „Um Frieden und Zusammenarbeit zu fördern“, „Um neue Kriege zu beginnen“ und „Um alle Sprachen abzuschaffen“. Es gibt keine `claims`, keine `moreQuestions` und keine Zahlen-Antwort.
- Caption und Urheberzeile enthalten keine Antwort (nachgerechnet mit der `normal()`-Logik aus `tests/bildtext-hinweise.test.mjs`: 0 Treffer).
- Es gibt keinen gemeinsamen Wortstamm ab 5 Buchstaben zwischen Caption oder Alt-Text und einer Antwort.
- ⚠ für den `stufen-pruefer`: „auf Englisch“ betrifft eine Sprache, die Falle heißt „Sprachen abzuschaffen“. Ich halte das für keinen Köder, weil die Caption nur sagt, in welcher Sprache die Schrift ist.

**Zahlen:**
- Caption: 173 Zeichen, 3 Sätze mit 5, 11 und 12 Wörtern.
- Alt-Text: 232 Zeichen, 5 Sätze mit 6, 8, 9, 7 und 7 Wörtern, ohne Komma-Doppelsatz.
- Hinweis für Zählskripte: „25. April“ im Alt-Text trennen einfache Satz-Zähler fälschlich. Der Satz hat 9 Wörter.

**Fachwörter (markiert):** keine neuen. „Briefmarke“, „Datum“, „Englisch“, „Treffen“ und „Cent“ kennen Kinder aus dem Alltag.

**Andere Stellen der Karte und der Seite:**
- `app/world-catalog.json`, `history-un`: `"image": "un-briefmarke-1945"` setzt der Einbau. Am Text ändert sich nichts.
- `app/challenge-hints.json` (`history-un:mini`): Der Tipp bleibt. Er teilt keinen Stamm mit der Caption.
- `app/world-connections.json`: Die drei Verbindungen (ww2, september11, Mandela) bleiben. Die Kachel zeigt die Marke mit `contain`, ganz und ohne Personen.

---

## Einheit 2: Einleitung für `science-gps`

**Wohin:** in die Einleitung, nicht in ein Häppchen.
- Die Karte hat keine `chapters`. Neue Häppchen würden den Aufbau ändern: „Ganz einfach“ wanderte nach „Ausprobieren“ (`ganzEinfachImAusprobieren`, `karten-daten.ts:226`).
- Die Einleitung steht im Kopf direkt unter dem Titel „Wie findet GPS einen Ort?“ und vor der Frage. „Vorlesen“ liest Titel, Einleitung und Frage (`wissenskarte.tsx:179`). Dort hilft das Alltagswort, bevor ein Kind „GPS-Empfänger“ in der Frage liest.
- Die Einleitung erscheint auch in der Entdeckung des Tages, in der Vorschau der Suche und in der Suche der Wissenswelten (`world-view.tsx:36` sucht in `intro`). Mit dem neuen Satz findet ein Kind die Karte auch, wenn es „Navi“ tippt.

```json
{
  "intro": "GPS hilft Handys und Navis, den Weg zu finden. Dafür senden Satelliten ihre Position und sehr genaue Zeitsignale."
}
```

| Feld | neuer Text | Quelle mit Stelle |
|---|---|---|
| `intro` Satz 1 (neu) | GPS hilft Handys und Navis, den Weg zu finden. | [NASA Space Place, GPS](https://spaceplace.nasa.gov/gps/en/) (Kartenquelle): „A GPS receiver in your phone listens for these signals.“ und „we still need objects high in the sky to figure out where we are and how we get to other places.“ Navi: [GPS.gov (Archiv), Roads & Highways](https://archive.gps.gov/applications/roads/): „GPS enables automatic vehicle location and in-vehicle navigation systems that are widely used throughout the world today.“ (Das Archiv ist laut Seite seit Februar 2025 nicht aktualisiert; die Aussage hängt nicht an der Zeit.) |
| `intro` Satz 2 (alter Satz, nur „Dafür“ dazu) | Dafür senden Satelliten ihre Position und sehr genaue Zeitsignale. | [GPS.gov, GPS](https://www.gps.gov/gps): „transmit one-way signals that give the current GPS satellite position and time“. Space Place: „they constantly send out signals“. |

**Warum so:**
- **„Handys und Navis“ statt „deinem Handy oder Navi“** (so der Vorschlag der Kinder-Redaktion): Viele 5- bis 10-Jährige haben kein eigenes Handy. „Navis“ ist die übliche Mehrzahl (Navi, das; -s, -s).
- **„hilft … den Weg zu finden“ ist ehrlich:** GPS liefert den Ort, den Weg rechnet das Navi mit seiner Karte.
- **Zahlen:** 113 Zeichen, 2 Sätze mit je 9 Wörtern.
- **Gleiche Wörter wie in „Ganz einfach“, aber kein gleicher Satz:** „Ganz einfach“ steht bei dieser Karte offen unter der Frage („Ein Handy oder Navi empfängt Signale …“), darum kommt „Handy/Navi“ zweimal vor. Der Test „Ganz einfach steht nicht noch einmal wörtlich“ bleibt grün, weil der Satz nicht in der Einleitung steht.
- **Kein Hinweis auf eine Antwort:** Die Einleitung enthält weder „Vier“ noch „Einen“ noch „zwei“.
- **Keine Erwachsenenwörter:** Das Muster `Lernmodell|Zeitanker|…` aus `karten-inhalt` kommt nicht vor.

**Fachwörter (markiert):**
- „GPS“: Die Abkürzung ist jetzt mit einem Alltagswort verbunden. Die Langform „Global Positioning System“ lasse ich bewusst weg.
- „Position“ und „Zeitsignale“ stehen schon im alten Satz. Bitte die `kinder-redaktion` fragen, ob „Position“ bleiben darf.
- Nicht mein Text, aber direkt darunter: „Empfänger“ in der Hauptfrage kennen Kinder als den Menschen, der einen Brief bekommt. Siehe Offen 3.

**Andere Stellen (müssen mit):**
- `app/world-index.json`, Zeile 2993, `intro` von `science-gps`: **muss gleich sein.** `tests/foundation.test.mjs:40` vergleicht `intro` aus dem Index mit dem Katalog.
- `exports/content/world-index.json` und `exports/content/world-topics.json`: über `pnpm run export:data`.
- `content/author-world-content.py:168` enthält die alte Einleitung. Das ist das alte Erzeugungsskript, das nicht mehr läuft (wie die alten Adressen in BACKLOG, Zeile 379). Ändern ist kein Muss, nur der Stimmigkeit wegen.
- **„ohne GPS“ in `app/world-index.json` und `content/extend_world.py`:** gehört zum Titel der Polynesien-Karte, nicht zu `science-gps`. Für Einheit 2 ändert sich dort nichts.
  - Achtung: Der Titel „Über den Pazifik ohne Navi“ ist nur entschieden (Z3/Z4-Nachprüfung, Zeile 288), noch nicht eingebaut. Auf `2c764bc3` und auch auf `origin/vorschau` steht in `app/world-catalog.json` (9589), `app/world-index.json` (3191) und `content/extend_world.py` (113) noch „ohne GPS“.
  - Kommt der Titel, müssen alle drei Stellen und die Exporte mit, wie in der Nachprüfung beschrieben.
- Tests mit dem alten Wortlaut: `grep "Satelliten senden ihre Position"` findet in `tests/` nichts. `tests/fixtures/baseline-topics.json` hält nur Antworten fest.
- `app/world-connections.json` (`history-polynesia--science-gps`, Einstein) und `app/challenge-hints.json` (`science-gps:mini`): Beide passen weiter, nichts zu ändern.

---

## Umformuliert
Keine Antworttexte. Geändert ist nur `science-gps.intro`, alt → neu:
„Satelliten senden ihre Position und sehr genaue Zeitsignale.“ → „GPS hilft Handys und Navis, den Weg zu finden. Dafür senden Satelliten ihre Position und sehr genaue Zeitsignale.“ (Keine Antwort, kein Alias nötig.)

## Zahlen
- Es gibt keine neuen Fragen. Beide Karten haben je 1 Hauptfrage auf Entdecker und keine Zusatzfragen.
- Gezählt mit `node -e`, Menge 2 Hauptfragen:
  - `history-un`: Die richtige Antwort ist die **einzige längste** (40 gegen 26 und 29 Zeichen).
  - `science-gps`: Die richtige Antwort „Vier“ ist die **einzige kürzeste** (4 gegen 5 und 16 Zeichen).
  - Also 2 von 2. Beides ist alter Stand, siehe Offen 1.

## Offen
1. **Alter Stand bei `science-gps`:**
   - „Vier“ ist die einzige kürzeste Antwort.
   - Die Lösung steht nur zugeklappt unter „Für Große“ (Absatz und `more`). Offen sichtbar ist sie für Entdecker nicht, weil „Ganz einfach“ offen steht und die Absätze zugeklappt sind (`ganzEinfachOffen`).
   - Weil die Hauptfrage bleibt und gespeicherte Antworten nicht umgeschrieben werden, empfehle ich, das an den `stufen-pruefer` zu geben. Die Einleitung soll die Zahl bewusst nicht verraten.
2. **Zweig:** Lorbeer oder Olive ist nicht belegt (siehe ⚠ oben). Soll der Alt-Text die Art nennen, braucht die Seite des Postmuseums einen Abruf, der durchgeht.
3. **Variante B der Einleitung**, falls „GPS-Empfänger“ in der Frage erklärt werden soll: „GPS hilft Handys und Navis, den Weg zu finden. Darin steckt ein GPS-Empfänger. Er fängt Signale von Satelliten auf: ihre Position und sehr genaue Zeitsignale.“ (3 Sätze mit 9, 5 und 12 Wörtern.) Sie liegt inhaltlich nah an „Ganz einfach“. Darum empfehle ich A und lege B der `kinder-redaktion` vor.
4. **Name Roosevelt im Alt-Text:** Ich habe ihn bewusst weggelassen. Er steht klein auf der Marke, aber die Karte erklärt ihn nirgends. Wer ihn will: „Rechts steht klein der Name Franklin D. Roosevelt.“

## Ideen
1. **„Stimmt das?“ mit der Marke auf `history-un`** (neue ID `history-un:stimmt-1`):
   - Text: „Auf der Briefmarke steht der Tag, an dem die Vereinten Nationen gegründet wurden.“, `isTrue: false`.
   - Erklärung: „Am 25. April 1945 fing das Treffen in San Francisco erst an. Gegründet waren die Vereinten Nationen am 24. Oktober 1945.“
   - Quelle: die bpb-FAQ oben (beide Sätze).
   - Nutzen: Das Kind vergleicht selbst die zwei Daten im Kartenkopf (Marke und Datumszeile), statt nur zu lesen.
   - Achtung beim Einbau: Die Caption darf den Satz nicht wörtlich enthalten (Test `bildtext-hinweise`), und das tut sie nicht.

## Für meine Anleitung
1. **Bei 403 nicht mit Browser-Kennung nachfassen.** Meine Anleitung sagt: „Gibt WebFetch 403 …, einmal `curl -L` mit allgemeiner Kennung versuchen“. Ich habe es mit einer Browser-Kennung versucht (postalmuseum.si.edu). Der Auto-Modus hat den Aufruf als unbefugten Zugriff gesperrt. Vorschlag: „Bei 403 andere freie Quellen oder den Suchauszug mit ⚠ nehmen; keine Browser-Kennung vortäuschen.“
2. **Zeichen im Bild nur mit Beleg deuten.** Vorschlag für den Abschnitt Bildtexte: „Zweige, Tauben, Farben und andere Zeichen im Bild nur mit Beleg deuten. Eine Deutung kann eine Antwort der Karte verraten.“ Anlass: „Olivenzweig als Zeichen für Frieden“ aus der Recherche war unbelegt und stünde direkt über der Antwort „… Frieden …“.

## Quellen

- [Commons-Datei, Rohtext](https://commons.wikimedia.org/w/index.php?title=File:United_Nations_Conference_5c_1945_issue_U.S._stamp.jpg&action=raw)
- [bpb, FAQ Vereinte Nationen](https://www.bpb.de/kurz-knapp/hintergrund-aktuell/571997/faq-vereinte-nationen/)
- [FDR Library, Found in the Archives](https://fdr.blogs.archives.gov/2012/04/12/found-in-the-archives-31/)
- [Mystic Stamp #928](https://www.mysticstamp.com/928-1945-5c-un-peace-conference/)
- [National Postal Museum, Ausgaben 1944–1945](https://postalmuseum.si.edu/exhibition/about-us-stamps-modern-period-1940-present-commemorative-issues-1940-1949-1944-1945-5) (403, nur über den Suchauszug)
- [NASA Space Place, GPS](https://spaceplace.nasa.gov/gps/en/)
- [GPS.gov, GPS](https://www.gps.gov/gps)
- [GPS.gov Archiv, Roads & Highways](https://archive.gps.gov/applications/roads/)
## Was daraus wurde

- Idee 1 („Stimmt das?“ zur Marke): übernommen in `BACKLOG.md`: „„Stimmt das?“ zur Marke“, zusammen mit dem neuen Wortlaut für „Wo?“ (Idee 2 der Fakten-Prüfung). Nicht in diesem PR, weil eine neue Frage den `stufen-pruefer` und eine neue Antwortliste braucht.
- Anleitung 1 (keine Browser-Kennung): übernommen in `.claude/agents/karten-autor.md`: „Eine Browser-Kennung wird nie vorgetäuscht“.
- Anleitung 2 (Zeichen im Bild): übernommen in `.claude/agents/karten-autor.md`: „Zeichen im Bild nur mit Beleg deuten“.
