# Ideen-Sammlung auf 30: Auswahl und Einordnung aller Einträge

Werkzeug-PR D „Weniger Papier“, Schritt 3. Bericht des `technik-pruefer` (08.12.2026), wörtlich gesichert; die Entscheidungen von Claude stehen am Ende unter „Was daraus wurde“.

## Kopf

- **Auftrag:** Den Abschnitt `## Ideen-Sammlung` in `BACKLOG.md` (Zeile 457 bis 701, 108 563 Bytes) ganz einordnen. Aus den offenen Ideen (Klasse K) die 30 mit dem größten Nutzen wählen und als fertige Zeilen von höchstens 600 Bytes schreiben. Der Nachtrag mit den Klassen G und N ist eingearbeitet.
- **Stand:** Branch `claude/laughing-noether-0uwzp7`, `a94e1d0b`. Dazu die noch nicht committeten Änderungen im Arbeitsordner: Der Deckel-Test steht schon in `tests/unterlagen.test.mjs:205-243` (`ideenFunde`, `IDEEN_VERLAUF = 'docs/archiv/ideen-sammlung-verlauf.md'`).
- **Gelesen:** `docs/fehler-nicht-wiederholen.md` ganz (118 Zeilen). Den Abschnitt Ideen-Sammlung ganz: alle 149 Spiegelstriche und 18 fette Absätze ohne Strich. Vom übrigen BACKLOG alle obersten Punkte von Phase 1 bis „Technik und Prüfung“. Aus `STATUS.md` „Nächster Schritt“. Erledigt und überholt habe ich am Code mit `grep` geprüft; die Fundstellen stehen in der Tabelle.
- **Zahl je Klasse, 149 Spiegelstriche** (Unterpunkte zählen beim Elternpunkt):

| Klasse | Zahl |
|---|---|
| G geplant | 24 |
| N Wunsch oder Entscheidung des Nutzers | 28 |
| E erledigt | 31 |
| Ü überholt | 3 |
| D doppelt | 27 |
| K Kandidat | 36 |

- **Zahl je Klasse, 18 fette Absätze ohne Strich (A1 bis A18):** K 9, E 3, D 4, N 2. Die fetten Kopfzeilen der Blöcke sind in der Tabelle mit eingeordnet.
- **Für die 30 genutzt:** 26 der 36 K-Striche (zum Teil mehrere in einer Zeile zusammengelegt) und 8 der 9 K-Absätze, verteilt auf 30 Zeilen. Davon dienen 21 den Kindern und 9 gegen Fehler und Wartezeit. Alle 30 Zeilen haben höchstens 487 Bytes, und jeder Link zeigt auf eine vorhandene Datei. Ausnahme: der Link auf das Archiv `docs/archiv/ideen-sammlung-verlauf.md`. Er greift erst, wenn das Archiv im selben Commit angelegt wird.

### Was beim Umsetzen zu beachten ist

**Dringend**
1. **Links brechen beim wörtlichen Verschieben.** 96 der 98 Links im Abschnitt stehen in der Form `](docs/…)`. Im Archiv unter `docs/archiv/` zeigen sie dann ins Leere. `tests/unterlagen.test.mjs:296-320` prüft auch die Links im Archiv und wird rot. Darum beim Verschieben `](docs/entwurf/` durch `](../entwurf/` ersetzen und `](docs/archiv/` durch `](`. Sonst bleibt der Wortlaut gleich.
2. **G und N müssen vor dem Deckel aus dem Abschnitt.** Der Block „Werkzeug-PR „Werkbank und Prüfwahl““ (Zeile 545–590) hat eingerückte Unterpunkte (Zeile 547–554), die der Test als „Folgezeile oder Unterpunkt“ meldet. Ziel ist „Technik und Prüfung“, als Unterabschnitt mit Kopfzeile „zurückgestellt (Bauplan, Gekürzt am 07.12.2026)“. Dazu eine eigene Gruppe „Rennen-Paket“ für die Punkte, die `STATUS.md:56` als nächste Schritte nennt.
3. **`CLAUDE.md:80` schickt Ideen des Nutzers in die „Ideen-Sammlung“.** Mit dem Deckel verdrängen sie dort andere Ideen oder fallen selbst ins Archiv. Vorschlag: „Ideen des Nutzers in die passende Phase des BACKLOG, Ideen der Helfer in die Ideen-Sammlung“. Das passt zur Klasse N.

**Bald**
4. **Lücke im Deckel-Test.** `ideenFunde` zählt nur Zeilen mit `- `. Fette Absätze ohne Strich (heute 18 Stück) sind Ideen, die am Deckel vorbeigehen. Vorschlag: Außerhalb von `- ` sind nur Zeilen erlaubt, die ganz fett und höchstens etwa 200 Bytes lang sind, also reine Gruppenzeilen. Dazu ein fester Fall im Test.
5. **Verweise auf Einträge, die ins Archiv ziehen.** Diese Stellen sagen danach „BACKLOG“, meinen aber das Archiv:
   - `tests/browser/animal-game-saves.mjs:18` („Spielen gleich nach dem Neuladen“, E)
   - `tests/browser/spiel-auswahl.mjs:392` („Spieltitel nach dem Neuladen“, E)
   - `tests/browser/reihenfolge.mjs:2` („Große lokale Läufe mit --jobs 2“, E)
   - `BACKLOG.md:186` („Steht auch in der Ideen-Sammlung“, A18)
   - `BACKLOG.md:336` (zeigt auf „Globus schöner und detaillierter“; zieht als N nach Phase 4, Wortlaut anpassen)
   - `BACKLOG.md:551` („Belegtabelle aus dem Verlauf“, D)

   Diese Stellen bleiben richtig, weil ihr Ziel als G im BACKLOG bleibt: `tests/browser-warten.test.mjs:319`, `tests/browser/spiel-auswahl.mjs:482`, `scripts/lauf-sperre.mjs:12`, `docs/fehler-nicht-wiederholen.md:53` und `:56`, `STATUS.md:56`.
6. **Der `ideen-scout` liest nur die Ideen-Sammlung.** `.claude/agents/ideen-scout.md:15` liest sie, um nichts doppelt vorzuschlagen. Nach dem Umzug sieht er das Archiv nicht und schlägt Archiviertes neu vor. Vorschlag: auch `docs/archiv/ideen-sammlung-verlauf.md` mit `grep` durchsuchen.

**Klein**
7. **Liste in Punkt 51 („passSchliessen“) ist veraltet.** `grep` findet „Entdeckerpass schließen“ außerhalb von `harness.mjs` in 12 Suiten. Neu gegenüber der Liste ist `pass-atlas`. Wichtig für das Rennen-Paket.
8. **Annahme in Punkt 22 stimmt nur halb.** Er sagt, die Ratemuster-Prüfung decke die Welt-Spiele nicht. Die Länge in „Tier & Lebensraum“ und „Wer frisst was?“ prüft aber schon `tests/tier-fallen-muster.test.mjs:69` je Stufe. Offen ist nur das Klassik-Spiel „Wer lebt wo?“. So steht es jetzt in der neuen Zeile.
9. **Widerspruch zum Entwurfs-PR.** `/pr` Schritt 1 nennt `…/pulls/<n>/ccr/ready_for_review` für einen früh geöffneten Entwurf. Punkt 1 sagt dagegen, „bereit“ gehe nur über GraphQL. Beides ist ungeprüft (nicht geprüft; ich habe nichts an GitHub geschickt).

## Die 30

So, wie sie ins BACKLOG sollen; geordnet nach Nutzen, oben der größte je Gruppe.

**Für Kinder: im Spiel**
- *Spielfrage kindgerecht:* „Welche Beschreibung passt zur Nahrung? Tier: Löwe.“ (`app/world-game-bank.ts`) wird „Löwe: Was frisst es in der Natur?“, beim Lebensraum-Spiel ebenso. Kürzer zum Vorlesen, und „in der Natur“ schließt den Zoo-Fall aus. Klein; vorher Tests nach dem Wortlaut suchen. [Bericht](2026-12-01-fleisch-paket-2-einbau-fakten.md)
- *Wort-Erklärer im Tierspiel:* Ein Tipp auf ein schweres Wort in einer Antwort (Akazie, Krill, Plankton, Gnus) zeigt einen kurzen Satz und ein kleines Bild. Hilft Kindern, die das Wort nicht kennen, ohne die Lösung zu verraten. Mittel: Wortliste mit `karten-autor` und den drei Prüfern, ein Baustein für alle Welt-Spiele. [Bericht](2026-12-01-fleisch-paket-2-pruefung.md)
- *Denkfrage nach dem gewählten Tier:* Futter-Tipp und Denkfrage sind heute bei jedem Tier gleich; „Tierdetektiv – neue Spuren“ beschreibt dagegen das gewählte Tier („Du hast … gewählt. Zuhause: … Futter: …“). Für „Wer frisst was?“ und „Tier & Lebensraum“ übernehmen, dazu je Tiergruppe ein Hinweis auf den Körperbau (Zähne, Schnabel, Sieb). Mittel, Textrunde. [Bericht](2026-11-30-tier-pr-spieltest-rechner.md)
- *Antworten auf dem Handy unter der Leiste:* Bei der ersten Aufgabe eines Spiels lagen bei 390 × 844 Antwort B und C unter der unteren Leiste, auf Profi (vier Antworten und „Zu schwer?“) musste man rollen. Vor dem Bauplan der Hülle mit Bild nachmessen (heute nicht geprüft) und dort lösen; eine Suite prüft danach, dass alle Antworten der ersten Aufgabe ohne Rollen sichtbar sind. Mittel. [Bericht](2026-11-30-tier-pr-spieltest-handy.md)
- *Zwei Tierdetektive:* „Tierdetektiv“ (`app/advanced-games.tsx`) und „Tierdetektiv – neue Spuren“ (`app/world-games.tsx`) stehen fast gleichnamig nebeneinander, der Spieltester spielte zuerst das falsche. Prüfen, ob das alte in „neue Spuren“ aufgeht; IDs und Pass-Einträge bleiben, alte Links führen dorthin. Mittel, gut mit der Hülle. [Bericht](2026-11-30-tier-pr-spieltest-rechner.md)
- *Nach „Ganz schön knifflig“ zur Karte:* Neben „Ja, leichter spielen“ ein Weg zur Entdeckerkarte des gefragten Tieres, nicht erst am Ende der Runde. Wer zweimal falsch lag, liest nach, statt zu raten. Klein; alle Wege prüfen (Zurück, Runde fortsetzen). [Bericht](2026-11-30-tier-pr-spieltest-rechner.md)
- *Ein Riegel für jedes Zurück:* `zurueckEinmal` und `nachZurueck` (`app/hash-route.ts`) auch im Karten-Rückweg und im Labor nutzen (`app/research-labs.tsx:45` ruft `history.back()` direkt). Doppeltes Antippen kann dort zwei Schritte zurückgehen. Klein, derselbe Fehler wie früher beim Spiel. [Bericht](2026-12-02-zurueck-im-spiel-code-pruefung.md)
- *Eine Eingabe in der Zwischenzeit gewinnt:* `zurRueckmeldung` und `zurFrage` (`app/kern/spiel-fokus.ts`) setzen den Fokus ein Bild später, auch wenn das Kind schon weitergetippt hat. Nur setzen, wenn er noch auf dem gedrückten Knopf oder auf `<body>` liegt, wie in `scheduleRouteRestore`. Klein; vorher mit `spiel-fokus` belegen. [Bericht](2026-12-02-zurueck-im-spiel-spaeter-fund-technik.md)
- *Alle Wege ins Spiel als Tabelle:* je Weg Adresse und Fokus in `spiel-auswahl`; es fehlen „Dazu passt“ auf der Karte, „Kreuz und quer öffnen“ und die Suche im offenen Spiel nach demselben Spiel (Fokus fällt auf `<body>`). Dabei `amSpielplatz` und `neuladenImSpiel` nach `tests/browser/harness.mjs` und ein Schritt über die echte Suche. Mittel. [Bericht](2026-12-02-zurueck-im-spiel-nachpruefung.md)
- *Gebietszeichen bei „Wer war das?“:* Kennt ein Kind auf Entdecker keinen der Namen, bleibt nur Raten. Ein kleines Zeichen je Antwort für das Gebiet (Weltall, Tiere, Bücher, Bauen) gibt einen Anker, ohne die Lösung zu nennen. Vorher mit dem `stufen-pruefer` und dem Ratemuster-Test klären, ob es selbst ein Muster wird. Mittel. [Verlauf](../archiv/ideen-sammlung-verlauf.md)
- *Ratemuster in „Wer lebt wo?“:* Die Längenprüfung deckt Zusatzfragen, „Kreuz und quer“ und die Tier-Welt-Spiele (`tests/tier-fallen-muster.test.mjs`), nicht das Spiel „Wer lebt wo?“; dort ist die richtige Antwort oft die längste oder die vorsichtigste. Prüfung ausdehnen, Funde mit dem Lebensraum-Paket beheben. Klein. [Bericht](2026-12-02-zurueck-im-spiel-spieltest.md)
- *Schutzliste der Welt-Spiele vollständig:* `tests/welt-spiel-antworten.test.mjs` läuft nur über die Spiele seiner Liste; kommt ein Rundenspiel mit gespeicherten Antworten dazu, fiele eine geänderte Antwort nicht auf, und alte Antworten im Pass gälten als falsch. Test über alle Spiele aus `worldGameBank`. Sehr klein. [Bericht](2026-11-30-tier-pr-schlusspruefung.md)

**Für Kinder: Inhalte und Seiten**
- *Futterzeile „Was frisst es?“ überall:* Ältere Tierkarten fragen „Was frisst es?“, angereicherte zeigen „Nahrung:“ mit Stichworten (Stand 01.12.2026: 20 und 27 Karten). Einheitlich die Kinderfrage mit kurzem Satz; vorher alle Tests und Skripte nach dem Wortlaut suchen. Mittel, gut mit Umbau-Schritt 5 „Karte“. [Bericht](2026-12-01-fleisch-paket-2-entscheidungen-2.md)
- *Fehlvorstellungen als Falle, in der Auflösung aufgeräumt:* Was viele Kinder glauben (der Eisbär frisst vor allem Fische, Tiger leben in Afrika), bewusst als Falle nehmen und in der Auflösung erklären, warum es nicht stimmt. Lehrt mehr als eine beliebige Falle. Mittel, `karten-autor` und die drei Prüfer, Quelle je Fehlvorstellung. [Bericht](2026-11-30-fleisch-paket-pruefung-1.md)
- *Zwei schwere Kartentexte:* Walross, 2. Absatz („Ein Schutzprogramm für Alaska beschreibt nicht automatisch …“) ist lang und amtlich; beim Igel steht „Käfer“ dreimal in der Kurzfassung (den Satz nur zusammen mit dem Beleg in `app/animal-inquiries.json` ändern). In der nächsten Textrunde kindgerecht neu fassen. Klein. [Verlauf](../archiv/ideen-sammlung-verlauf.md)
- *Vorlesen und Lesenlernen:* Stichprobe, ob „Kurzfassung vorlesen“ Buchstaben, Zeichen und Einheiten richtig spricht, daraus eine Liste „so nicht schreiben“ für den `karten-autor`; dazu prüfen, ob Kartentitel zum Vorlesen („Igel“, „Adler“) in der Textschrift stehen sollten, weil die Titelschrift großes I und kleines l gleich zeigt. Klein bis mittel. [Bericht](2026-12-01-was-ist-neu-schriften.md)
- *„Ausprobieren“ in „Was ist neu?“:* optionales Feld `ziel` je Eintrag (`app/kern/neuigkeiten.ts`) mit Knopf, der dorthin führt; Neues am Verhalten muss man tun, nicht lesen. Klein; der Linkwächter prüft die Ziele mit. [Bericht](2026-12-02-zurueck-im-spiel-code-pruefung.md)
- *Prüfung für „Was ist neu?“ schärfer:* `tests/neuigkeiten.test.mjs` sucht heute nur „Nachrichten“. Dazu Technikwörter (Adresse, URL, Hover, Browser, Cache), höchstens 12 Wörter je Satz und richtige Profi-Antworten aus „Wer frisst was?“ (stand einmal wörtlich im Entwurf). Klein; den Bestand vorher nachzählen. [Bericht](2026-12-01-fleisch-paket-2-neuigkeit-redaktion.md)
- *„Warum ist das so?“-Kette:* von einer Beobachtung (Warum ist der Himmel blau? Warum schwimmen Schiffe?) über zwei, drei Warum-Schritte zu einem verbundenen Thema; deckt Ziel 6 und die Alltagsrätsel aus der Wunschliste des Nutzers. Groß, mit Phase 3; nur ungefährliche Versuche. [Verlauf](../archiv/ideen-sammlung-verlauf.md)
- *Tier-Detektiv mit Bildausschnitt:* ein Ausschnitt eines echten Fotos, das Kind rät das Tier, der Ausschnitt wächst nach jedem Fehlversuch. Schauen statt lesen, auch für Kinder, die noch nicht lesen. Mittel; nur Fotos mit Nachweis, der erste Ausschnitt darf nichts verraten. [Verlauf](../archiv/ideen-sammlung-verlauf.md)
- *Nahrungsnetz-Labor:* Wer frisst wen? Ein Tier herausnehmen und sehen, was sich im Netz ändert. Tun statt lesen, verbindet die Tierkarten mit dem Futterspiel (Ziel 6); heute gibt es dazu nur das Reisekapitel `science-foodweb` (`app/journey-links.ts`). Groß, mit den Laboren in Phase 4. [Verlauf](../archiv/ideen-sammlung-verlauf.md)

**Gegen späte Funde**
- *Klick-Wächter im Runner:* gebaut wie `scripts/seitenwechsel.mjs`: `click` und `tap` prüfen, ob der Klick am Ziel ankam, sonst sofort „Klick verpufft“ mit der Stelle statt 58 s später woanders. Deckt alle Suiten, Engines, Hilfsfunktionen und Ziele aus Listen und ersetzte die Klick-Sperrklinken. Mittel; vorher Klicks prüfen, die das Ziel entfernen. [Bericht](2026-12-08-spieltitel-technik-spaeter-fund-3.md)
- *Aufzeichnung „Rollen und Fokus je Bild“:* Ein Init-Skript in `tests/browser/harness.mjs` schreibt jede Änderung von `scrollY` und Fokus mit Zeit mit; ein Test kann dann prüfen, dass sich nach dem Ruhepunkt nichts mehr bewegt. Späte Sprünge (B1, Spieltitel) sah keine Suite, weil alle nur den Endzustand prüften. Mittel. [Bericht](2026-12-02-zurueck-im-spiel-schlusspruefung.md)
- *Linkwächter liest Reise-Adressen mit dem Leser der App:* Für `#games/…` nutzt `tests/linkwaechter.test.mjs` schon `leseSpielAdresse`, für `#journeys/…` eine eigene Zahlregel. Mit `app/journey-routing.mjs` ist jede neue Adressart vom ersten Tag an bewacht; schützt die Links der Kinder. Klein. [Bericht](2026-12-02-zurueck-im-spiel-code-pruefung-2.md)
- *Fehlerliste vor dem Schreiben:* `node scripts/fehlerliste.mjs <pfade>` nennt zu den geänderten Dateien die passenden Zeilen aus `docs/fehler-nicht-wiederholen.md` (etwa bei `.github/workflows/*` „Test prüft den Namen“ und „Cache-Schlüssel“). So kommt die Lehre beim Bauen an, nicht erst beim `schluss-pruefer`. Klein bis mittel. [Bericht](2026-12-03-technik-vorausdenken-a1.md)
- *Browser selbst aus dem Cache:* `~/.cache/ms-playwright` mit `actions/cache` je Playwright-Version wiederherstellen; dann hängt die CI auch beim Herunterladen der Browser (Lauf 257, über eine Stunde) an keinem fremden Server. Die Fehlerliste nennt diesen Fall als nicht abgedeckt. Vorher Dauer heute und Größe messen (10 GB je Repository). Mittel. [Verlauf](../archiv/ideen-sammlung-verlauf.md)

**Schneller arbeiten**
- *Rote Suiten als Hinweis auf GitHub, Wackel-Liste in `/weiter`:* `run.mjs` gibt in der CI je roter Suite `::error title=FAIL <suite> [<engine>]::…` aus; dann zählt ein Aufruf der Annotations die roten Läufe statt rund 55 API-Aufrufen, und `/weiter` zeigt je Engine, welche Suite zuletzt wackelte. Etwa 5 Zeilen und ein Schritt in `/weiter`. [Bericht](2026-12-08-werkzeug-b1-technik-spaeter-fund.md)
- *Eine Suite N-mal:* `--repeat N` im Browser-Runner mit „k von N rot“ in einer Verlaufszeile. In B1 liefen rund 50 Schleifen von Hand, teils in einer Kopie ohne Git; so kennt ein Befehl die Häufigkeit eines Wacklers. Klein. [Bericht](2026-12-08-werkzeug-b1-technik-spaeter-fund.md)
- *`generatedAt` nur bei geändertem Inhalt:* `scripts/export-content.mjs` schreibt die Zeit bei jedem Lauf neu; nach `test:full` ist `exports/content/index.json` geändert, und die Verlaufszeile heißt `+geändert`. Zeit nur bei neuem Inhalt schreiben. Sehr klein. [Bericht](2026-12-08-werkzeug-b1-schlusspruefung.md)
- *PR gleich nach dem ersten Commit mit App- oder Teständerung öffnen:* Die CI läuft nur bei `pull_request`; in PR #144 lag die App-Korrektur 40 Minuten ohne Lauf, beide späten Funde kamen danach. Der Link an den Nutzer geht weiter erst nach 10 von 10. Ein Satz in `/pr`, Schritt 1; bei B1 und D schon so gemacht. [Bericht](2026-12-08-technik-vorausdenken-spieltitel.md)

Hinweise zu den 30:
- Fünf Zeilen verlinken das Archiv statt eines Berichts: Gebietszeichen, Warum-Kette, Bildausschnitt, Nahrungsnetz-Labor, Browser-Cache. Für diese fünf und für die Zeile „Zwei schwere Kartentexte“ gibt es keine eigene Berichtsdatei; ihre Herkunft steht nur im Archiv.
- Die Zeile „PR gleich öffnen“ ist ein einzelner Satz in `/pr`. Gleich in D erledigen und den Platz frei lassen.

(Beim Sichern: Die Links der 30 Zeilen stehen hier vom Ordner `docs/entwurf/` aus; im BACKLOG beginnen sie mit `docs/`.)

## Alle Einträge

Reihenfolge wie in der Sammlung. Nummern 1 bis 149 sind die Spiegelstriche, A1 bis A18 die fetten Absätze ohne Strich. „in 30“ heißt: in einer der 30 Zeilen aufgegangen. Wo nichts anderes steht, ist das Ziel von G „Technik und Prüfung“.

| Nr. | Idee (Name, kurz) | Klasse | Beleg oder Grund |
|---|---|---|---|
| 1 | PR gleich nach erstem Commit öffnen | K | in 30; `/pr` kennt keine solche Regel, `STATUS.md:56` übt es bei D |
| 2 | Belegtabelle aus dem Verlauf | D | mit 97 (`belege.mjs`) und 49; kein solches Skript in `scripts/` |
| 3 | Wackel-Liste in `/weiter` | K | in 30 mit 7; `/weiter` ohne Wackel-Liste (grep leer) |
| 4 | Klick-Wächter im Runner | K | in 30; `scripts/seitenwechsel.mjs` ohne `click` |
| 5 | `bereichOeffnen` | G | Rennen-Paket, `STATUS.md:56`; nicht in `harness.mjs` |
| 6 | Ruhe-Warten für andere Ansichten | K | nicht in 30: erst messen, teils durch 4 gedeckt |
| 7 | Rote Suiten als `::error` | K | in 30; `run.mjs` ohne `::error` |
| 8 | `--repeat N` | K | in 30; `run.mjs` ohne repeat |
| 9 | `generatedAt` nur bei Änderung | K | in 30; `scripts/export-content.mjs:132` schreibt immer `new Date()` |
| 10 | Prüfsumme bei `commit: "unbekannt"` | K | nicht in 30 (selten); `run.mjs:210` |
| 11 | Fehlerliste vor dem Schreiben | K | in 30; kein `scripts/fehlerliste.mjs` |
| 12 | Abschnitt „Prüfung“ aus Belegen | D | mit 97 und 49 |
| 13 | Browser aus dem Cache | K | in 30; kein `ms-playwright` in `.github/workflows/`; Häufigkeit seit Lauf 257 nicht geprüft |
| 14 | Paketcache erst nach Probe freigeben | K | nicht in 30: erst nach einer roten Probe |
| 15 | Paketcache des Nachbar-Images | K | nicht in 30; `STATUS.md:55` zählt noch |
| 16 | „Probe entfällt“ zählen | K | nicht in 30; `paketcache.yml:126` gibt nur einen Hinweis |
| 17 | Eingabe in der Zwischenzeit gewinnt | K | in 30; `app/kern/spiel-fokus.ts` setzt den Fokus ohne Prüfung |
| 18 | Riegel für jedes Zurück | K | in 30; `app/research-labs.tsx:45` ruft `history.back()` direkt |
| 19 | Hilfe `neuladenImSpiel` | K | in 30 (Zeile „Wege ins Spiel“) |
| 20 | „Ausprobieren“ in „Was ist neu?“ | K | in 30; Typ `Neuigkeit` ohne `ziel` (`app/kern/neuigkeiten.ts:6`) |
| 21 | Technikwörter in „Was ist neu?“ | K | in 30; `tests/neuigkeiten.test.mjs:24` prüft nur „Nachrichten“ |
| 22 | Ratemuster Lebensraum / „Wer lebt wo?“ | K | in 30, nur der Rest: Welt-Spiel schon in `tests/tier-fallen-muster.test.mjs:69` |
| 23 | Linkwächter mit `journey-routing` | K | in 30; `tests/linkwaechter.test.mjs:63-67` mit eigener Zahlregel |
| 24 | Hilfe `amSpielplatz` | K | in 30 (Wege); steht nur in `spiel-auswahl.mjs` |
| 25 | W1 über die echte Suche | K | in 30 (Wege); `spiel-auswahl.mjs:365` setzt `location.hash` |
| 26 | Aufzeichnung Rollen und Fokus | K | in 30 |
| 27 | Alle Wege ins Spiel als Tabelle | K | in 30 |
| 28 | Pass-Navigation aus `audit-ui` | D | mit 48 (der Eintrag sagt selbst „aufgegangen“) |
| 29 | Vor → Zurück, Knopf fehlt | D | mit 63, Teil (2) |
| 30 | Kurzer Ruck beim Neuladen | D | mit 63, Teil (4) |
| 31 | `brauchtNeueRunde` | K | nicht in 30: „erst beim nächsten Umbau“, `spiel-auswahl` schützt |
| 32 | Tests für Fallenfehler | D | „Nie als Falle“ erledigt (`tests/fixtures/nie-als-falle.json`); Rest mit 47 und Phase 1, Punkt 30 |
| 33 | Messen (Fleisch 1) | D | mit 47 |
| 34 | Für Kinder (Fleisch 1) | K | in 30 (Spielfrage, Fehlvorstellungen, Erklärer); `app/world-game-bank.ts:63` |
| 35 | Messen (Paket 2) | D | mit 47 |
| 36 | Test „Wort der Futterzeile in der Falle“ | D | mit 47 und A13 (3) |
| 37 | Wort-Erklärer | K | in 30 |
| 38 | Aus Nachprüfung 3 | D | mit 47 (Vorratsrechner) und Phase 1, Punkt 30 |
| 39 | „Was ist neu?“ ohne Profi-Antworten | K | in 30 (Zeile „Prüfung für Was ist neu“) |
| 40 | Mehr Pflanzenfresser auf Profi | D | Phase 1, Punkt 30 (`BACKLOG.md:297-298`) |
| 41 | Nächstes Futter-Paket | D | Phase 1, Punkt 30 |
| 42 | Abwechslung der Fallen | D | mit 47 (Obergrenze je Fallentext) |
| 43 | Eine Futterzeile für alle Karten | K | in 30 |
| 44 | Aus dem Einbau | D | „In der Natur“ in der Zeile „Spielfrage“; Rest mit 47 und Punkt 30 |
| 45 | Aus Schlussprüfung und Spieltest | D | Grenzen 19 und `food:60` noch Zahlen (`tests/welt-spiel-antworten.test.mjs:41,57`), mit 47; Fotos mit Phase 1, Punkt 26 |
| Kopf 545 | Block „Werkzeug-PR Werkbank und Prüfwahl“ | G | eigener Unterabschnitt, zurückgestellt |
| 46 | Weniger Papier (mit 8 Unterpunkten) | G | dieser PR D; `STATUS.md:53,56`; nach dem Merge durchstreichen |
| 47 | Fallen-Werkbank | G | `STATUS.md:56` (C, mit dem Lebensraum-Paket) |
| 48 | `auditUiView` als Suite im CI-Satz | G | ursprünglicher Plan `STATUS.md:61`, zurückgestellt; heute ganz oben unter G |
| 49 | Prüfwahl nach Diff | G | `STATUS.md:56` (B2 zurückgestellt) |
| 50 | Wächter für Modell- und Suitennamen | E | durchgestrichen; `.claude/hooks/text-waechter.mjs` |
| 51 | `passSchliessen` in allen Suiten | G | Rennen-Paket `STATUS.md:56`; 12 Suiten offen, auch `pass-atlas` |
| 52 | Tastatur-Suche mit mehreren Treffern | G | Werkbank-Block |
| 53 | Platzhalter `#NNN` | E | durchgestrichen; Beleg-Wächter |
| 54 | Zweck im Laufprotokoll | G | Werkbank-Block (nur Papier) |
| 55 | `tasteAuf` mit Sperrklinke | E | `tests/browser/harness.mjs:406`, `tests/browser-tasten.test.mjs` |
| 56 | Enter gedrückt hält nicht an | G | Kinder spürbar, gemessen; ganz oben unter G; kein `event.repeat` in `app/` |
| 57 | Rennen in `learning-tasks` | E | durchgestrichen (PR #142) |
| 58 | Langsamer Spiegel in der CI | E | `scripts/ci-systempakete.sh` |
| 59 | Unit-Tests vor dem Push | E | Push-Wächter |
| 60 | `--jobs 2`, längste zuerst | E | `tests/browser/reihenfolge.mjs` (Verweis dort anpassen) |
| 61 | Spielen gleich nach dem Neuladen | E | PR #144; Verweis `animal-game-saves.mjs:18` anpassen |
| 62 | Spieltitel über dem Bildrand | E | PR #144; Verweis `spiel-auswahl.mjs:392` anpassen |
| 63 | Rollwege im Spiel aufräumen | G | Kinder spürbar; verweist `spiel-auswahl.mjs:482` |
| 64 | Pass-Warten mit Sperrklinke | G | `STATUS.md:56`, `docs/fehler-nicht-wiederholen.md:56` |
| 65 | Laufende CI nicht abbrechen | G | `STATUS.md:56`; `quality.yml:13` hat noch `true` |
| 66 | Stresslauf für React-Durchgänge | G | `STATUS.md:56` |
| 67 | Stresslauf für die Datenbank | D | mit 66 (der Eintrag sagt „zusammen planen“) |
| 68 | Pass-Fehlerbild | G | Werkbank-Block, mit 69 |
| 69 | Runner sichert die Fehlermeldung | G | Werkbank-Block; `run.mjs` ohne `fehler.txt` |
| 70 | `ready`: kleine Grenzen | G | Werkbank-Block |
| 71 | `passUmschreiben`: eigene Frist | G | Werkbank-Block (künstlicher Fall) |
| 72 | Pass-Sperrklinke: Lücken | D | mit 74 |
| 73 | Klick-Sperrklinke, weitere Formen | D | mit 74 und 4 |
| 74 | Gemeinsamer Leser für Sperrklinken | G | verweist `tests/browser-warten.test.mjs:319`; fällig mit 64 |
| 75 | Sperrklinke gegen `goto` mit festgehaltener Anfrage | D | mit 74 |
| 76 | `bildAbwarten` ohne Zeitgrenze | G | Werkbank-Block, unbelegt |
| 77 | Build-Kennung im Protokoll | D | mit 97 |
| 78 | Messwerte für Inhalts-PRs | Ü | am 07.12. zurückgestellt: „D ohne neue Messwerte“ (Bauplan) |
| 79 | Unterlagen-Wächter | E | `tests/unterlagen.test.mjs` |
| 80 | Alte Remote-Branches | D | `BACKLOG.md:396` |
| 81 | Vollprüfung kürzer | D | `BACKLOG.md:402` „Vollprüfung dauert lange“ |
| 82 | Pakete | D | `STATUS.md:53` (Playwright), `:56` (Routine zurückgestellt), `BACKLOG.md:427` |
| Kopf 592 | Block „Arbeitssystem-Paket nach dem Tier-PR“ | G | Rest in denselben Unterabschnitt |
| 83–90 | Haken-Lücken (`cd`, losgelöst, lange Prüfung, Prozess, Push, Spiegel) | E | durchgestrichen; Werkzeug-PR E und A1 |
| 91 | Sperre für Browser-Läufe erweitern | G | verweist `scripts/lauf-sperre.mjs:12` |
| 92–94 | Shell-Eingabe, Fleisch-1-Push, `session-start` | E | durchgestrichen |
| 95 | Uhrzeit prüfen statt erinnern | G | bedingt („erst wenn wieder“) |
| 96 | Stichwort-Test für abgelöste Regeln | G | bedingt |
| 97 | Beleg-Befehl je Suite | G | Teil erledigt (`scripts/beleg.mjs`), Rest mit 49 |
| 98 | Firefox-Umbruch im Beleg | G | bedingt |
| 99 | Aus Schlussprüfung A2 | E | durchgestrichen |
| 100 | Rest Code-Prüfung E | Ü | Regel 07.12.2026: neue Haken-Fälle nur nach echtem Vorfall (`CLAUDE.md`, Haken) |
| 101 | Haken-Tests im selben Prozess | E | `tests/haken-proben.test.mjs` |
| Kopf 633 | Helfer überall: Lücken | N | Regel steht in `CLAUDE.md` („Überall und parallel“) |
| 102 | Texte außerhalb der Karten | E | `.claude/agents/karten-autor.md` |
| 103 | Entwurfs-Helfer für Design | Ü | Design „Kompass“ seit 25.11. gewählt, Umbau läuft ohne ihn |
| 104 | Higgsfield nein | N | Entscheidung; nach „Medien mit offenen Rechten“ |
| 105 | Blender möglich, nicht jetzt | N | ebenso |
| 106–108 | Globus schöner (Kopf Zeile 641) | N | Phase 4, zu `BACKLOG.md:336` |
| 109–112 | Helfer „Spieltester“ | E | `.claude/agents/spieltester.md`; `CLAUDE.md` „fest seit 07.12.2026“ |
| 113–117 | Themenwünsche (Körper, Geld, Religionen, E-Auto, Erdkunde und Geschichte) | N | Phase 3 (`BACKLOG.md:319,331` decken einen Teil) |
| 118–122 | Weitere Themenwünsche (Naturgewalten, Tiefsee, Mythen, Zukunft, Detektive) | N | Phase 3 |
| 123–131 | Dritte Wunschliste samt Scout-Anmerkungen | N | Phase 3 |
| 132–134 | Issue #28 (Fußball, Querschnitt, Erlebnisse) | N | Phase 3; Felder schon in `docs/entwurf/2026-11-21-katalog-2027-einordnung.md` |
| 135 | Themeninseln | K | nicht in 30 |
| 136 | Pass „geschafft / als Nächstes“ | K | nicht in 30; nicht geprüft |
| 137 | Wiederholungsrunden | E | `app/kern/wiederholen.ts:3` „Ein Gedanke zum Wiederholen“ |
| 138 | Neue Welten (alter Bestand) | D | Phase 3 `BACKLOG.md:331` und N 113–134 |
| 139 | Erlebnisse (alter Bestand) | D | N 134 |
| 140 | Musik, Detektiv, Mathe, Sport | D | N 122 und 133 |
| 141 | Lernwege zwischen Themen | E | Lernrouten (`app/world-reader.tsx:16`), erklärte Verbindungen (Phase 1, Punkt 8) |
| 142 | „Warum ist das so?“-Kette | K | in 30 |
| 143 | „Wer wohnt wo?“ | E | `app/learning-games.tsx:25` „Wer lebt wo?“ |
| 144 | Tier-Detektiv mit Bildausschnitt | K | in 30 |
| 145 | Nahrungsnetz-Labor | K | in 30; es gibt nur das Reisekapitel (`app/journey-links.ts:37`) |
| 146 | „Mein Tierpfad“ | K | nicht in 30 |
| 147 | Begleitfigur | K | nicht in 30 (bewusst nicht in Phase 1) |
| 148 | „Daran bauen wir gerade“ | N | Idee des Nutzers; Phase 1, Punkt 3 (Startseite, Teilschritt 5) |
| 149 | Ideen aus zwei Analysen | D | `docs/entwurf/2026-11-24-analysen-bewertung.md`, `BACKLOG.md:434`, N 130 |
| A1 | Browserfall alter Lebensraum-Filter | K | nicht in 30 |
| A2 | Tipp und Denkfrage je Tiergruppe | K | in 30 (Denkfrage) |
| A3 | Schriften: I/l, Wörter je Satz, Vorlese-Check | K | in 30 (Vorlesen; Neuigkeiten) |
| A4 | Zwei Tierdetektive | K | in 30; `app/advanced-games.tsx:23`, `app/world-games.tsx:27` |
| A5 | Denkfrage wie bei „neue Spuren“ | D | mit A2 |
| A6 | „Knifflig“ → Entdeckerkarte | K | in 30; `app/kern/stufe.ts:81` |
| A7 | Schutzliste der Welt-Spiele | K | in 30; `tests/welt-spiel-antworten.test.mjs:46` läuft nur über die Liste |
| A8 | Branch über die API verschieben | E | durchgestrichen, Beleg-Wächter |
| A9 | Prozess-Wächter, PID-Suche | E | durchgestrichen |
| A10 | Antworten unter der Leiste (Handy) | K | in 30; Stand nicht geprüft |
| A11 | „Tiergruppe“ bricht um | E | Suite `umbruch` |
| A12 | Kartenpaket Entwurf 2 | K | in 30 ((2), (3); Walross-Satz steht noch in `app/world-catalog.json`); (1) mit 43; (4) erledigt in `.claude/agents/fakten-pruefer.md` (Volksmeinung) |
| A13 | Prüfung Entwurf 2, A und B | D | mit 47 und dem Lebensraum-Paket (`BACKLOG.md:299`); (5) Gartenkreuzspinne K, nicht in 30 |
| A14 | Prüf-Ideen Tier-Fallen Entwurf 2 | D | `BACKLOG.md:299` und 47 |
| A15 | Werkzeuge für Bilder und 3D | N | Medien; doppelt mit 104 und 105 |
| A16 | Dunkler Modus „Nachtkarte“ | N | Phase 1, Punkt 29 (`docs/entwurf/2026-11-25-design-umbau.md:129`) |
| A17 | Gebietszeichen bei „Wer war das?“ | K | in 30 |
| A18 | „Fast richtig“ | D | `BACKLOG.md:186` |

**Nicht geprüft:**
- 136: ob der Pass „geschafft / als Nächstes“ zeigt.
- A10: ob die Antworten auf dem Handy heute noch unter der Leiste liegen.
- Igel-Text: ob „Käfer“ dreimal vorkommt.
- 13: ob der Download der Browser seit Lauf 257 noch einmal hing.
- 80: die Zahl der Remote-Branches (keine Abfrage an GitHub).
- `/pr` und `ready_for_review` (Punkt 9 oben).

## Ideen

1. **Erledigte Ideen räumen sich selbst weg.** `ideenFunde` meldet jede Zeile mit `~~` in der Ideen-Sammlung („erledigt: ins Archiv verschieben“). `/nach-merge` bekommt den Schritt „erledigte Idee ins Archiv“. Anlass: Heute sind 31 von 149 Strichen und 3 Absätze erledigt, 22 davon durchgestrichen und mit langem Text, der weiter Platz frisst. Kosten: ein fester Fall im Test, etwa 5 Zeilen.
2. **Nichts Archiviertes doppelt vorschlagen.** Die Helfer-Anleitungen verlangen vor einer Idee ein `grep` im Archiv `docs/archiv/ideen-sammlung-verlauf.md`. Beim `ideen-scout` gehört der Satz neben `.claude/agents/ideen-scout.md:15`, sonst in den gemeinsamen Satz „Vorausdenken in deinem Fach“. Ohne das kommen archivierte Ideen nach dem Deckel als „neu“ zurück.

## Für meine Anleitung

1. Bei Aufräum-Aufträgen an Unterlagen zuerst `git status` und `git diff` des Arbeitsordners lesen: Ein noch nicht committeter Test (hier der Deckel-Test) bestimmt die Form des Ergebnisses. Außerdem mit `grep -rn '„<Titel>“'` über `tests/`, `scripts/`, `STATUS.md` und das BACKLOG suchen, welche Einträge an anderer Stelle mit Titel genannt werden, bevor einer ins Archiv geht.
2. Prüfliste 7 („Aufräumen“) um den Satz ergänzen: „Ein Abschnitt kann Einträge verschiedener Art mischen (geplant, Wunsch des Nutzers, Idee, erledigt). Erst nach Art trennen, dann deckeln.“ Hier lagen 24 geplante Punkte und 28 Wünsche des Nutzers in der Ideen-Sammlung.

## Was daraus wurde

Stand 08.12.2026, Werkzeug-PR D (PR #145), Schritt 3b.

| Vorschlag | Entscheidung |
|---|---|
| Die 30 | Übernommen bis auf „PR gleich nach dem ersten Commit öffnen“: der Satz steht jetzt in `/pr`, Schritt 1; die Sammlung hat damit 29 Ideen. Die Gruppen und der Wortlaut bleiben, nur die Links beginnen im BACKLOG mit `docs/`. |
| Dringend 1 (Links) | Übernommen: Der Verlauf hat die alte Sammlung wörtlich, die Links zeigen vom Ordner `docs/archiv/` aus; der Link-Test prüft beide Dateien. |
| Dringend 2 (G und N) | Übernommen: G zieht wörtlich ans Ende von „Technik und Prüfung“ (ohne die erledigten, überholten und doppelten Punkte), N in die Phasen 1, 3 und 4 und unter „Medien mit offenen Rechten“. Eine eigene Gruppe „Rennen-Paket“ nicht: `STATUS.md` nennt die nächsten Schritte schon mit Namen. |
| Dringend 3 (`CLAUDE.md`) | Übernommen: Ideen des Nutzers kommen in die passende Phase, die Ideen-Sammlung ist für Ideen von Claude und den Helfern. So verdrängt der Deckel nie einen Wunsch des Nutzers. |
| Bald 4 (Absätze) | Übernommen in anderer Form: höchstens sechs Zeilen ohne „- “ (Kopf und Gruppen), fester Fall im Test. Einfacher als „ganz fett und kurz“ und schließt dieselbe Lücke. |
| Bald 5 (Verweise) | Übernommen: die drei Testkommentare nennen den Verlauf, `BACKLOG.md:186` und `:336` sind angepasst; Zeile 551 ging mit dem erledigten Punkt „Weniger Papier“. |
| Bald 6 und Idee 2, beim Ideen-Scout | Übernommen in `.claude/agents/ideen-scout.md`: „und mit `grep` den Verlauf“. |
| Idee 2, bei den anderen Helfern | Nicht übernommen: Claude prüft jede Idee beim Einordnen gegen BACKLOG und Verlauf, und eine zurückkehrende Idee wird einfach neu bewertet; ein Satz in zehn Anleitungen wäre mehr Papier als Nutzen. |
| Klein 7 (`passSchliessen`) | Ist ein Punkt für das Rennen-Paket; die Liste wird dort beim Bauen neu gezählt, nicht jetzt. |
| Klein 8 | Steht so in der neuen Zeile. |
| Klein 9 (`ready_for_review`) | Wird in D ausprobiert und in `/pr`, Schritt 1, nachgetragen. |
| Idee 1 (erledigte Ideen) | Übernommen in `tests/unterlagen.test.mjs`: „erledigt: in den Verlauf verschieben“. Kein eigener Schritt in `/nach-merge`: Der Test meldet es beim nächsten Lauf. |
| Für meine Anleitung 1 und 2 | Übernommen in `.claude/agents/technik-pruefer.md`: „Erst nach Art trennen, dann deckeln“ und „zuerst `git status`“. |
| Nachtrag nach der Schlussprüfung (V1 und Frage 1) | Zeile 100 („Rest Code-Prüfung E“) war nicht überholt: Sie enthält bekannte Fehlalarme und notierte Tricks, die die Regel vom 07.12.2026 ins BACKLOG schickt. Jetzt Punkt „Haken: bekannte Lücken, Fehlalarme und notierte Tricks“ unter „Technik und Prüfung“. Aus den K-Zeilen außerhalb der 30 sind A1, 14 bis 16 und 31 Testlücken aus Befunden, keine Ideen; sie stehen im Punkt „Bei Anlass: Lücken aus Befunden“ ([Schlussprüfung](2026-12-08-werkzeug-d-schlusspruefung.md)). |
