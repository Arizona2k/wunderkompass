# Code-Prüfung Zeitreise Z1 (PR #157)

Helfer: `code-pruefer` (opus / high), 14.12.2026, auf `d14c4167` bis `115b885f`. Bericht wörtlich; unten „Was daraus wurde“.

## Ergebnis
Mit Änderungen bereit. Ich habe nichts gefunden, was den Merge blockiert. Zwei kleine Punkte sollten vor dem Merge behoben werden; dazu kommen Lücken für später.

**Geprüfter Stand:** Kopf-SHA zu Beginn `d14c4167`, am Ende `115b885f`. Dazwischen kamen `720b7335` und `115b885f`. Sie ändern nur Unterlagen und Anleitungen (`.claude/agents/bild-recherche.md`, `BACKLOG.md`, `STATUS.md`, ein Bericht), keinen Code. Alle Läufe unten gelten deshalb für den Code beider Stände. Ich habe nichts gebaut, keine Browser-Suite gestartet und `dist/` nicht angefasst.

## Befunde

### Blockierend
Keine.

### Vor dem Merge beheben (klein)

**V1. Der Neu-Export, der den Commons-Vorspann behält, ist nicht getestet. Der Testname behauptet es trotzdem.**
- Ort: `scripts/foto-einbau.mjs:166-167`; Test in `tests/foto-regeln.test.mjs:135`.
- `ergaenzeNeuExport` steht nur in `foto-einbau.mjs`, wird nicht exportiert und läuft beim Laden des Skripts. Kein Test importiert das Skript: `grep -rn "ergaenzeNeuExport\|neu_export" tests/*.mjs` findet nur `pruefeVorschlag`-Fälle.
- Der neue Test „… und ein Neu-Export behält sie“ prüft nur den Hin- und Rückweg von `bildBearbeitung` und `commonsBearbeitungAus`.
- Fall: Werden die zwei neuen Zeilen (`commonsBearbeitungAus(alt.transformations_de)` …) gestrichen, verliert jeder Neu-Export den Vorspann. Kein Test wird rot.
- Vorschlag: `ergaenzeNeuExport(vorschlag, fotos)` als reine Funktion nach `scripts/foto-regeln.mjs` verschieben. Dazu ein Testfall mit einem Bestandseintrag, der den Vorspann hat (z. B. `first-flight-1903`), und einem ohne. Sonst den Testnamen ehrlich kürzen.

**V2. Die Liste „wird nur kürzer“ steht nur im Kommentar.**
- Ort: `tests/bildtext-hinweise.test.mjs:12-13, 89-98`; Bestand in `tests/fixtures/hinweis-koeder-bestand.json` (100 Einträge, sortiert, keiner doppelt).
- Mutationsprobe `neuer-koeder-mit-bestand-2`: Ich habe im Timbuktu-Hinweis den Köder „Reisende“ eingebaut und dazu `history-timbuktu: reisende ~ mondreise` in die Bestandsdatei eingetragen. Ergebnis: Exit 0, grün.
- Löschen, Tausch und Zusatz eines Eintrags, der nicht mehr trifft, werden richtig rot (Proben `bestand-loeschen`, `bestand-tausch`, `bestand-zusatz`, alle Exit 1). Ein neuer echter Fund mit neuem Bestandseintrag bleibt aber still grün.
- Vorschlag: einen Deckel in den Test, z. B. `assert.ok(bestand.size <= 100, 'Bestand wird nur kürzer: Zahl hier mitsenken')`. Dann zeigt der Diff jede Erhöhung. Ein Tausch bleibt nur über den Diff sichtbar; das ist dieselbe Grenze wie bei `fokus-und-taste.json`, weil die CI keine Basis holt.

### Später

**S1. Ältere Bestandseinträge verlieren bei einem Neu-Export ihren Zusatzsatz.**
- Ort: `scripts/foto-regeln.mjs:73-76` (`commonsBearbeitungAus` sucht nur „ Von uns “).
- Probe `proben/neuexport.mjs` über alle 109 Fotos:
  - 57 Fotos kommen gleich heraus.
  - 8 haben die alte Form „höchstens 800 Pixel“; dort ist kein Commons-Teil.
  - 44 haben eine andere alte Form ohne „Von uns“. Bei den meisten geht nichts Wichtiges verloren. Bei fünf verschwindet aber ein Satz still:
    - `zaha-hadid`: „Der bereits vorhandene Commons-Ausschnitt bleibt erhalten.“
    - `bryce-hoodoos`, `arches-sandstone`, `crater-lake`, `white-sands`: „Kein eigener Urheberrechtsanspruch am ursprünglichen US-Regierungswerk.“
- Vorschlag: `ergaenzeNeuExport` hält an, wenn der alte Text weder „ Von uns “ enthält noch mit `bildBearbeitung({}, alteBreiten)` übereinstimmt und der Vorschlag kein ausdrückliches `commons_bearbeitung` mitbringt.

**S2. Zwei Randfälle in `bildBearbeitung` und `commonsBearbeitungAus`** (`scripts/foto-regeln.mjs:64-76`). Beide sind heute nicht getroffen.
- Steht „ Von uns “ schon im Commons-Satz, schneidet `indexOf` zu früh ab. Probe: aus „Auf Commons gedreht. Von uns aus gesehen links ergänzt.“ kommt beim Rückweg nur „Auf Commons gedreht.“ heraus. Vorschlag: `lastIndexOf`, denn unser eigener Teil enthält das nie.
- Commons-Satz und `zuschnitt` zusammen ergeben „… Von uns ausschnitt aus dem Original (Rand), dann …“. Das Nomen ist kleingeschrieben und steht sichtbar unter „Bildquelle & Bearbeitung“. Vorschlag: nur „Proportional“ kleinschreiben, sonst „Von uns: Ausschnitt …“.

**S3. Die Bildtext-Prüfung sieht „Stimmt das?“ und „Ordne richtig“ nicht.**
- Ort: `tests/bildtext-hinweise.test.mjs:43-55`. `kartenFragen` (`app/kern/karte/karten-daten.ts:30-66`) liefert Hauptfrage, `moreQuestions` und `challenges`. `claims` und `ordnen` sind nicht dabei, obwohl die Karte beide zeigt (`wissenskarte.tsx:287-289`).
- Probe `claim-caption`: Ich habe die Bildunterschrift auf den Wortlaut von `history-apollo11:stimmt-1` gesetzt („Armstrong und Aldrin blieben weniger als einen Tag auf dem Mond.“). Ergebnis: grün.
- Probe `ordnen-hinweis`: Ein Ordnen-Hinweis mit der ganzen Reihenfolge bleibt grün. Für die Köder-Prüfung ist das richtig, denn „Ordne richtig“ hat keine falschen Antworten.
- Vorschlag: im Kopf des Tests sagen, dass er das nicht abdeckt, oder eine Prüfung ergänzen: Die Bildunterschrift enthält weder den Satz einer Behauptung noch zwei Teile von „Ordne richtig“.

**S4. Ein Wort im Kartentitel kann einen Köder verdecken.**
- Probe `hinweis-more-hint`: Ein Hinweis „Denk an eine Landebahn.“ bei `history-apollo11:rate-2` blieb grün, obwohl die falsche Antwort „Auf einer Landebahn wie ein Flugzeug“ lautet. Grund: Der Titel „Menschen landen …“ teilt mit „Landebahn“ die ersten fünf Buchstaben.
- Auf dem echten Stand verdeckt der Titel allein nur 3 Paare, alle harmlos (`proben/variante.mjs`). 46 Paare mit gleichem Wort sind verdeckt, fast alle zu Recht, weil das Wort schon in der Frage steht.
- Das ist eine Grenze der Faustregel, kein Fehler für Kinder heute. Wenn ihr es ändern wollt: den Titel nur ausnehmen, wenn das Wort ganz darin steht.

**S5. Anleitungen beschreiben die Karte etwas ungenau** (aus Code und CSS gelesen, nicht im Browser gemessen).
- „Die `caption` steht direkt über ‚Rate mal!‘“ steht in `karten-autor.md`, `kinder-redaktion.md`, `stufen-pruefer.md` und im Kopf von `tests/bildtext-hinweise.test.mjs`.
  - Am Handy kommen zwischen Bildunterschrift und „Rate mal!“ noch Welt, Titel, Einleitung und zwei Knöpfe (`wissenskarte.tsx:214-240`).
  - Am Rechner steht das Bild in der rechten Spalte des Kopfs (`karte.css:201-202`).
  - Besser: „im Kartenkopf, vor ‚Rate mal!‘“.
- „‚Foto & Quelle‘ nur in den Entdecken-Ansichten“ ist unvollständig: Die Naturorte nutzen den Aufklapper auch (`app/nature-photo.tsx:7`).
- `stufen-pruefer.md` schreibt „zuerst kommt die erste ungesehene Frage“. `ersteFrage` nimmt aber vorher eine falsch beantwortete Frage der gespielten Stufe (`karten-daten.ts:152-160`).
- `docs/fehler-nicht-wiederholen.md:44` sagt „teilt keinen Wortstamm mit einer falschen“. Der Test hält aber 100 bekannte Paare offen. Genauer wäre „keinen neuen“.

## Geprüft und in Ordnung
- **Ganzer Unit-Satz** in einer `git archive`-Kopie von `d14c4167` (mit `git init`/`add`, `public` echt): `node --import ./scripts/test-runtime.mjs --test "tests/*.test.mjs"` → 799 von 799 grün, Exit 0, 75,6 s. Log: `/tmp/claude-0/s/245646116875/scratchpad/code-z1/unit.log`.
- **Lint** der geänderten Code-Dateien mit `--max-warnings 0`: Exit 0.
- **Mutationsproben für `bildtext-hinweise`.** Werden rot (Exit 1, jeweils am dafür gedachten Test):
  - Bildunterschrift mit der richtigen Antwort („Michael Collins …“).
  - Zwei Antworten der Hauptfrage in der Bildunterschrift.
  - Richtige Antwort in `author`.
  - Hinweis mit „Reisende“ in `history-timbuktu:mini`.
  - Köder im zweiten Schritt der Tippbank.
  - Köder in `questionFeedback.hint`.
  - Köder in `moreQuestions[].hints` („Flugzeug“).
  - Köder in einem Challenge-Hinweis (`science-water-cycle-3`).
  - Köder, den der Titel nicht verdeckt („Ballone“ beim Flug).
  - Löschen, Tausch und Zusatz in der Bestandsliste.

  Grün bleiben die Fälle aus V2, S3 und S4. Eine Probe für eine Frage mit nur einem `hint`-Feld ging nicht: Es gibt im Katalog keine nicht ruhende Frage mit nur `hint`.
- **Acht neue Fotos** (`proben/fotos.cjs`): Jede Datei 320, 640 und 960 gibt es, und ihre Breite stimmt laut `identify`. Höhe der 960er Datei gleich `height`. `src` und `width` sind die größte Variante. Alle Pflichtfelder samt `transformations_de` sind da, und die Quelle liegt auf Commons. `photo-credits.json` (109 Einträge) stimmt Feld für Feld. Jedes Foto hängt an genau einer Karte. Alle Karten hatten vorher kein Bild, es wird also nichts ersetzt. Keine ID steht in `ersetzte-fotos.json`. Die 8 IDs stehen am Ende von `stable-ids.json` und `world-photo-ids.json`. `papermaking-tiangong-kaiwu` mit „Darstellung“ und Kennwort „Spätere Darstellung“ passt.
- **Offline:** `build/learning-assets.mjs` nimmt jede `.webp` unter `dist/` außer `og.png`. Im vorhandenen Build `scratchpad/dist-z1` (nicht von mir; welcher Stand, weiß ich nicht) steht `aldrin-apollo-11-320.webp` in `learning-worker.js`. Neu kommen 1,19 MB dazu. Für die Offline-Größe gibt es kein Budget.
- **Pass und IDs:** Der Katalog-Diff fügt nur `image`, Quellen bei `history-writing` und den neuen Ordnen-Hinweis hinzu. Keine Frage-, Antwort- oder Karten-ID ist geändert, keine Antwort umgeschrieben. In `challenge-hints.json` sind nur Texte geändert, die Zahl der Schritte bleibt bei 1, beim Ordnen bei 2. Der neue Ordnen-Hinweis „Bei ‚Stimmt das?‘ …“ stimmt: „Stimmt das?“ steht direkt über „Ordne richtig“ (`wissenskarte.tsx:287-289`), und `stimmt-1` vergleicht Steinwerkzeuge mit Feuer. Die neue Neuigkeit hat eine eigene ID `zeitreise-bilder`.
- **Bestehende Neu-Exporte:** Der Vorspann bleibt bei allen 5 Einträgen mit „Von uns“ erhalten (Nelson Mandela, Blauwal und drei aus Z1), auch beim Apollo-Text, der nicht mit „Auf Commons“ beginnt.

## Nicht geprüft
- Kein Browser und kein Build (laut Auftrag). Wie die Karte am Handy und am Rechner aussieht (S5), ist aus Code und CSS gelesen, nicht gemessen.
- Lizenz und Urheber gegen Commons heute: kein Netzabruf, `--nur-pruefen` nicht gestartet.
- Fachlicher Inhalt der Bildunterschriften und Quellen (Aufgabe von `fakten-pruefer` und `kinder-redaktion`).
- `app/world-index.json` und die Exporte habe ich nicht Zeile für Zeile gelesen. Sie sind nur über den grünen Unit-Satz belegt.

## Ideen
1. **„Stimmt das?“ und „Ordne richtig“ in die Bildtext-Prüfung aufnehmen** (S3). Die Bildunterschrift ist der erste sichtbare Text der Karte. Heute kann sie eine Behauptung wörtlich bestätigen oder die Reihenfolge verraten, ohne dass ein Test rot wird (Probe `claim-caption` grün).
2. **`ergaenzeNeuExport` und `eintrag` als reine Funktionen nach `foto-regeln.mjs` holen** (V1 und S1). Dann lässt sich jeder Neu-Export ohne Netz gegen den ganzen Bestand durchrechnen. Ein Test könnte verlangen, dass ein Neu-Export keinen Satz der alten `transformations_de` verliert. Er hätte die fünf Fälle aus S1 sofort gemeldet.

## Für meine Anleitung
1. Bei Prüfungen über „was die Karte zeigt“ ausdrücklich verlangen, die Liste gegen die Render-Stelle zu halten (`wissenskarte.tsx`: `claims`, `ordnen`), nicht nur gegen die Hilfsfunktion (`kartenFragen`). Hier fehlten zwei sichtbare Aufgabenarten.
2. Bei Skripten, die beim Laden losrennen (wie `foto-einbau.mjs`): nachsehen, ob die geänderte Logik exportiert und getestet ist. Ein Testname, der den Skriptweg verspricht, aber nur Hilfen prüft, ist ein eigener Befund.

Proben und Logs liegen in `/tmp/claude-0/s/245646116875/scratchpad/code-z1/proben/`: `neuexport.mjs`, `mutation.mjs`, `lauf.sh`, `variante.mjs`, `fotos.cjs` und die Logs `m-*.log`.

## Was daraus wurde

| Befund | Entscheidung |
|---|---|
| V1 Neu-Export ungetestet | Behoben: `ergaenzeNeuExport` ist eine reine Funktion in `scripts/foto-regeln.mjs`, Test mit Vorspann (wie beim Flug), ohne Vorspann und ohne Neu-Export; Gegenprobe (Vorspann-Zeile gestrichen) wird rot. Der alte Testname sagt jetzt, was er prüft. |
| V2 Liste wird nur kürzer | Behoben: `BESTAND_HOECHSTENS = 100` im Test, die Liste darf nicht darüber und nicht mehr als 5 darunter liegen (dann Zahl senken); kein Eintrag doppelt. |
| S1 Satz geht beim Neu-Export still verloren | Gleich behoben, weil vorhandene Nachweise bleiben müssen (`CLAUDE.md`, „Bilder“): `pruefeVorschlag` hält einen Neu-Export an, wenn der alte Text weder „ Von uns “ hat noch unsere heutige Form; weiter geht es nur mit `commons_bearbeitung` oder `bearbeitung_alt_ok` mit Grund. Test mit dem US-Regierungswerk-Satz; Gegenprobe wird rot. Steht in der Anleitung der `bild-recherche`. |
| S2 Randfälle | Behoben: `lastIndexOf`; mit Zuschnitt heißt es „Von uns bearbeitet: Ausschnitt …“. Tests dazu; Gegenprobe mit `indexOf` wird rot. |
| S3 „Stimmt das?“ und „Ordne richtig“ | „Stimmt das?“: Der Bildtext darf keinen Satz einer Behauptung wörtlich enthalten (Prüfung und Probe im Test; heute 4 Behauptungen an Karten mit Bildtext, kein Treffer). „Ordne richtig“: im Kopf des Tests begründet, warum er es nicht prüft. |
| S4 Kartentitel verdeckt Köder | Grenze im Kopf des Tests genannt; die Entscheidung kommt mit dem Sichten des Bestands (BACKLOG, „Hinweis-Köder im Bestand sichten“). |
| S5 Anleitungen ungenau | Behoben in `karten-autor`, `kinder-redaktion`, `stufen-pruefer` und im Kopf des Tests („im Kartenkopf, vor ‚Rate mal!‘“, Naturorte, `ersteFrage` mit falsch beantworteter Frage zuerst); Fehlerliste: „keinen neuen Wortstamm“. |
| Idee 1 | Umgesetzt für „Stimmt das?“ (siehe S3). |
| Idee 2 | Umgesetzt für `ergaenzeNeuExport` (V1, S1); `eintrag` bleibt im Skript, weil es Bilddaten aus dem Bau braucht. |
| Für meine Anleitung 1 und 2 | Übernommen als „Tests gegen die Wirklichkeit halten“ in `.claude/agents/code-pruefer.md`. |
