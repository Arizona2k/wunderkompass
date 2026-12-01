# „Was ist neu?“ zum Umbau-Schritt 2 „Schriften“: Entwurf und Prüfung

> Entwurf des `karten-autor` (opus/high, 01.12.2026), von Claude unverändert gesichert. Die Prüfung der
> `kinder-redaktion` folgt als eigener Abschnitt, danach die Entscheidung.

## Entwurf

### Entwurf: „Was ist neu?“ zu Umbau-Schritt 2 „Schriften“

Gelesen habe ich `docs/fehler-nicht-wiederholen.md`, `app/kern/neuigkeiten.ts`, `tests/neuigkeiten.test.mjs`, `app/kern/neuigkeiten-ansicht.tsx`, `app/kern/kern.css` (Zeilen 121–123 und 361–362), `app/kern/schriften/schriften.json`, `scripts/schriften/zuschnitt.py` und die SIL-Seite zum Design von Andika. Dateien habe ich nicht geändert.

#### Fassung A (meine Empfehlung)
```ts
{id: 'lese-schrift', datum: '2026-12-01', symbol: 'kompass', titel: 'Eine Schrift zum Lesenlernen', text: 'Die Texte haben jetzt eine Schrift für alle, die lesen lernen. Das kleine „a“ sieht darin fast aus wie von Hand geschrieben.'},
```
- Titel 28 Zeichen, Text 124 Zeichen, 2 Sätze mit je 11 Wörtern.

#### Fassung B
```ts
{id: 'lese-schrift', datum: '2026-12-01', symbol: 'kompass', titel: 'Eine Schrift zum Lesenlernen', text: 'Die Texte haben jetzt eine Schrift für alle, die lesen lernen. Großes „I“, kleines „l“ und die Zahl „1“ sehen darin verschieden aus.'},
```
- Titel 28 Zeichen, Text 132 Zeichen, 2 Sätze mit 11 und 12 Wörtern.

Nachgezählt mit `node -e`, mit derselben Satzende-Regel wie im Test (`/[.!?](\s|$)/`): beide haben genau 2 Satzenden. Die ID `lese-schrift` ist neu und passt zur ID-Regel. Beide liegen unter den Grenzen des Tests (Titel bis 40, Text bis 160 Zeichen). Achtung: Im Auftrag stand „bis etwa 170 Zeichen“, der Test lässt aber nur 160 zu.

#### Warum A
- **Nur A sagt etwas wirklich Neues.** Ich habe die alte Schrift Nunito (`@fontsource-variable/nunito` 5.3.0 aus `node_modules/.pnpm`) neben den Zuschnitt gelegt:
  - Das kleine „a“ hatte in Nunito zwei Bögen übereinander. Jetzt hat es nur einen Bogen, wie von Hand geschrieben.
  - Das „g“ hatte schon in Nunito die einfache Form. Darum erwähne ich es nicht.
  - Großes I, kleines l und 1 waren in Nunito schon etwas verschieden: das l hatte unten einen kleinen Bogen, die 1 einen Fuß. Hätte B „jetzt verschieden“ geschrieben, wäre das nur halb wahr gewesen. Darum steht in B kein „jetzt“ beim Beispiel.
  - Wirklich neu ist bei diesen drei nur, dass das große I oben und unten einen Querstrich hat.
- **Man sieht es gleich im Eintrag.** Der Text eines Eintrags steht in der neuen Textschrift (`.kern-neuigkeiten li p`, `--kern-schrift-text`). Das „a“ in Anführungszeichen zeigt die neue Form also direkt.
- **Kein Bezug auf die Schule.** „Wie in der Schule“ wäre griffiger, aber das sagt die Quelle nicht.
- **Keine Wiederholung.** Keine Fassung wiederholt „runder und leichter zu lesen“ aus `neue-leiste`.
- **Symbol:** `kompass`, wie bei den anderen Design-Einträgen (`neue-leiste`, `neue-farben`). Wer `buch` (Lesen) lieber mag, kann tauschen; beides besteht den Test.

#### Quellen je Aussage
1. **„Schrift für alle, die lesen lernen“**
   - Quelle: SIL Global, „Andika – Design“, https://software.sil.org/andika/design/, erster Absatz.
   - Wortlaut: „designed especially for literacy use, taking into account the needs of beginning readers“.
   - Startseite https://software.sil.org/andika/: „ideal literacy font for materials for new readers, whatever their ages“.
   - Darum steht dort „für alle“ und nicht „für Kinder“. Eine Lernwirkung behaupten beide Fassungen nicht.
2. **A: „Das kleine ‚a‘ sieht darin fast aus wie von Hand geschrieben“**
   - Quelle: dieselbe Seite, Liste „Some of the things requested by literacy specialists“.
   - Wortlaut: „lower case ‘a’ and ‘g’ that look more like handwriting (also known as ‘single-story’ shapes)“.
   - „fast“ gibt das „more like“ wieder.
   - Am Zuschnitt geprüft: Ich habe `wk-text-latin-500.woff2` und `-700.woff2` mit fontTools 4.68.0 in TTF umgewandelt und mit Pillow gezeichnet. Das „a“ hat in beiden Stärken einen Bogen.
   - Der Zuschnitt behält nur die GSUB-Features `ccmp`, `frac` und `liga`. Es gibt also keine Stil-Varianten, die das „a“ zurücktauschen könnten. Die CSS setzt kein `font-feature-settings`.
3. **B: „Großes ‚I‘, kleines ‚l‘ und die Zahl ‚1‘ sehen darin verschieden aus“**
   - Quelle: dieselbe Liste.
   - Wortlaut: „capital i, lower case l, and numeral 1 that don’t look alike“.
   - Am Zuschnitt geprüft: Das I hat oben und unten Querstriche, die 1 eine Fahne und einen Fuß, das l ist ein schlichter Strich und höher als das I.
4. **Nur zur Info, nicht im Eintrag:** Die Seite sagt allgemein „Some fonts have letters that look like mirror images … Andika gives those similar letters distinct characteristics“. Sie nennt aber keine Buchstaben. Im Zuschnitt sehe ich, dass b (Sporn unten links) und d (Schwänzchen unten rechts) kein Spiegelbild sind. „b und d“ als Beispiel wäre trotzdem ⚠: Das wäre meine eigene Deutung, nicht der Wortlaut der Quelle. Darum habe ich es weggelassen.

⚠ Für den `fakten-pruefer`:
- Stimmt „fast aus wie von Hand geschrieben“ genau genug für „look more like handwriting“?
- Ist die Nunito-Vergleichszeichnung richtig? Ich habe die variable Datei `nunito-latin-wght-normal.woff2` in Stärke 600 gezeichnet. Welche Stärke die alte Seite genau nutzte, habe ich nicht geprüft; die Form des „a“ hängt davon nicht ab.

#### Umformuliert
keine (nur ein neuer Eintrag, keine gespeicherten Antworten betroffen)

#### Zahlen
Fragen pro Stufe und Längenanteile gibt es hier nicht, weil es keine Fragen sind. Zeichen und Wörter stehen oben.

#### Offen
- **Überschriften und Knöpfe zeigen das Beispiel nicht.**
  - Titel (`h2`) und Knöpfe stehen in Bricolage Grotesque. Dort sind großes I und kleines l gleich schlichte Striche, und das „a“ hat zwei Bögen (selbst gezeichnet aus `bricolage-grotesque-latin-opsz-normal.woff2`).
  - Darum beginnen beide Fassungen mit „Die Texte“, und das Beispiel steht im Text, nicht im Titel.
  - Ein Kind, das auf die Überschrift schaut, sieht dort trotzdem das alte „a“. Ob das stört, entscheidet die `kinder-redaktion` oder Claude.
- **Bricolage erwähne ich nicht.** Ein zweiter Gedanke passt nicht in zwei kurze Sätze, und die Quelle wäre nur Werbetext des Herstellers.
- **Silbentrennung im Titel:** Überschriften in „Was ist neu?“ trennen Wörter ab 10 Buchstaben. „Lesenlernen“ (11) kann auf 320 px als „Lesen-lernen“ umbrechen. Das ist harmlos, ich habe es aber nicht im Browser angesehen.
- **Ein Eintrag rutscht nach unten:** Oben stehen höchstens 6 Einträge. Mit dem neuen Eintrag wandert `wer-war-das-raetsel` unter „Früher“. Kein Test hängt am obersten Eintrag; `discovery-central` zählt nur die Länge der Liste.

#### Ideen
1. **Neuigkeiten-Test zählt jetzt Wörter je Satz.** `tests/neuigkeiten.test.mjs` prüft Zeichen und Satzzahl, aber nicht die Wörter je Satz. Mit „höchstens 12 Wörter je Satz“ würde die Kinder-Regel 1 dort automatisch geprüft. Den Bestand habe ich nicht nachgezählt, Einträge wie `mond-meer` sind vermutlich länger.
2. **Alle Wissenskarten mit „a“ und „I“ in Bricolage zeigen.** Für Leseanfänger wäre Bricolage auch in kurzen Kinder-Überschriften ein Bruch, zum Beispiel „Igel“, wo I und l gleich aussehen. Vorschlag an `design-pruefer` oder Claude: Kartentitel, die Kinder vorlesen sollen, stehen in der Textschrift. Anlass ist die Vergleichszeichnung `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/vergleich.png` (Nunito, neue Textschrift, Bricolage mit „Il1 ag bd Igel“).

#### Für meine Anleitung
1. Im Abschnitt zu „Was ist neu?“ ergänzen: Titel stehen in der Überschriftenschrift (`h2`, Bricolage), Texte in der Textschrift. Wer über die Schrift oder Buchstabenformen schreibt, setzt Beispiele darum in den Text. Dazu: Die Textgrenze im Test ist 160 Zeichen; Aufträge mit „bis 170“ richten sich danach.
2. Hinweis für Schrift-Themen: Formen am Zuschnitt prüfen, nicht nur an der Quelle. Das geht so: fontTools in einer venv im Scratchpad, woff2 in TTF umwandeln, mit Pillow zeichnen. ImageMagick hat im Container kein rsvg und kann SVG nicht umwandeln. Und immer mit der alten Schrift vergleichen, damit „jetzt“ stimmt.

## Kinder

Bericht der `kinder-redaktion` (opus/high), unverändert:

### Kinder-Redaktion: „Was ist neu?“ zu den Schriften (Entwurf A und B)

Geprüft habe ich nur den Abschnitt „Entwurf“ in `/home/user/wunderkompass/docs/entwurf/2026-12-01-was-ist-neu-schriften.md`. Zum Vergleich habe ich gelesen: `/home/user/wunderkompass/app/kern/neuigkeiten.ts`, `/home/user/wunderkompass/tests/neuigkeiten.test.mjs`, `/home/user/wunderkompass/app/kern/neuigkeiten-ansicht.tsx`, `/home/user/wunderkompass/app/kern/kern.css` (Zeilen 121–123, 361–362, 503–594) und `docs/fehler-nicht-wiederholen.md`. Dateien habe ich nicht geändert.

#### 1. Gesamteindruck
**Note: gut (Fassung A) / geht so (Fassung B).** A ist kurz, ehrlich und folgt dem Muster „Satz 1 sagt, was neu ist, Satz 2 bringt ein Beispiel“. Das „a“ steht in der neuen Textschrift, das Kind sieht das Beispiel also direkt an der Stelle, wo es davon liest. B zeigt einen Unterschied, den Kinder von 5 bis 7 kaum kennen, und klingt beim Vorlesen schwierig. Ich empfehle A mit einer kleinen Änderung im zweiten Satz, damit das Kind gleich hinschaut (siehe unten).

#### 2. Befunde

**Frage 1: Welche Fassung ist klarer?**
- **A ist klarer und konkreter.** Das „kleine a“ kennen Kinder aus dem ABC-Lernen. „Wie von Hand geschrieben“ passt zu dem, was sie selbst schreiben. Und im Text stehen noch mehr „a“ („haben“, „alle“, „Das“, „aus“), alle in der neuen Form.
- **B ist schwächer:**
  - Dass großes I, kleines l und die 1 in anderen Schriften gleich aussehen, wissen Leseanfänger meist nicht. Der Satz vergleicht also mit etwas, das sie nicht sehen.
  - Ohne „jetzt“ (vom Autor mit Grund weggelassen) bleibt offen, was daran neu ist.
  - **Vorlesen:** Eine Sprachausgabe kann „I“ als römische Eins lesen und „l“ als „Liter“. Geprüft habe ich das nicht (siehe „Unsicher“), es ist aber ein Risiko, das A nicht hat.
- **A beim Vorlesen:** Hört das Kind nur zu, sieht es das „a“ nicht. Darum ist eine kleine Aufforderung zum Hinschauen hilfreich, dann zeigt der vorlesende Elternteil auf die Stelle (Prüfliste Punkt 3, „schnell etwas tun“).

**Frage 2: Satzlänge, Fachwörter, Ton, Doppeltes**
- **Satzlänge:**
  - A: 11 und 11 Wörter, in Ordnung.
  - „für alle, die lesen lernen“ ist ein kleiner Nebensatz, aber kurz und gut hörbar. Er kann bleiben.
- **Fachwörter:** keine. „Lesenlernen“ im Titel ist ein langes zusammengesetztes Wort (11 Buchstaben), aber jedes Kind kennt „lesen lernen“. Eine Trennung als „Lesen-lernen“ auf 320 px ist sogar hilfreich.
- **Ton:**
  - Warm und ehrlich. Keine Lernwirkung behauptet, kein „leichter“, kein „besser“.
  - „für alle, die lesen lernen“ deckt sich mit der Quelle („beginning readers“, „whatever their ages“).
  - „fast … wie von Hand geschrieben“ gibt „look more like handwriting“ fair wieder.
- **Doppeltes mit `neue-leiste`:**
  - Kein wörtliches Doppel.
  - Nach dem Einfügen steht `neue-leiste` im eingeklappten Teil „Früher“. Oben stehen dann `lese-schrift`, `raubtier-beute`, `tier-aufloesung`, `neue-farben`, `technik-kurz` und `rueckmeldung-ganz`. Beide Einträge stehen also nicht nebeneinander.
  - Wer „Früher“ aufklappt, liest zweimal von einer neuen Schrift, mit anderem Grund. Das ist ehrlich, weil es wirklich zwei Wechsel waren. Kein Handlungsbedarf.
  - Wichtig ist: Der neue Text darf nicht „leichter zu lesen“ wiederholen. Beide Fassungen halten das ein.

**Frage 3: Titel in Bricolage, Beispiel in der Textschrift**
- **Für A stört es nicht.**
  - Im Titel „Eine Schrift zum Lesenlernen“ steht **kein einziges „a“**. Die Überschrift zeigt also keine alte „a“-Form, die dem Beispiel widerspricht.
  - Der Text beginnt mit „Die Texte“ und sagt damit, wo die neue Schrift gilt.
  - Das Datum („1. Dezember 2026“) hat auch kein „a“.
- **Rest-Risiko:**
  - Gleich darüber steht „Was ist neu?“ (h1, Bricolage) mit dem „a“ mit zwei Bögen.
  - Daneben stehen Titel wie „Raubtiere und ihre Beute“ und „Tierspiele: Darum stimmt es“.
  - Ein Kind, das nach „a“ sucht, findet auf demselben Bildschirm beide Formen. Mit „Die Texte“ am Anfang halte ich das für vertretbar.
  - Einen Hinweis wie „In der Überschrift sieht es anders aus“ würde ich nicht einbauen: zweiter Gedanke, dritter Satz, verwirrt mehr als er hilft.
- **Feste Bedingung für jede Umschreibung:** Der Titel muss ohne „a“ bleiben. Darum gehen zum Beispiel „Neue Buchstaben …“ und „… für Leseanfänger“ nicht. Bei B hat der Titel weder „I“ noch „1“; das kleine „l“ in „Lesenlernen“ steht dort aber in Bricolage. B ist also auch hier schwächer.

**Frage 4: Umschreib-Vorschlag (A1, meine Empfehlung)**

```ts
titel: 'Eine Schrift zum Lesenlernen',
text: 'Die Texte haben jetzt eine Schrift für alle, die lesen lernen. Schau mal: Das kleine „a“ sieht fast aus wie von Hand geschrieben.'
```

- Titel 28 Zeichen (ohne „a“, unverändert).
- Text 129 Zeichen, 11 und 12 Wörter.
- Für die Satzzählung des Tests (`/[.!?](\s|$)/`) sind es genau 2 Satzenden, der Doppelpunkt zählt nicht.
- Zeichen von Hand gezählt (Satz 1: 62, Satz 2: 66, dazu 1 Leerzeichen). Bitte beim Einbau mit `node -e` nachzählen.
- **Was sich ändert:**
  - „Schau mal:“ lädt zum Hinschauen ein und hilft beim Vorlesen: Der Elternteil zeigt auf das „a“.
  - „darin“ fällt weg. Es klang etwas steif, und durch „Schau mal“ ist klar, dass das „a“ gleich hier gemeint ist.
- **Ersatz, falls „Schau mal“ zu verspielt wirkt:** Fassung A unverändert (124 Zeichen) ist auch gut.
- **Geprüft und verworfen:**
  - „wie du es selbst schreibst“: Das sagt die Quelle nicht, und nicht jedes Kind schreibt das „a“ so.
  - „Schau dir das kleine „a“ an: Es sieht …“: 15 Wörter, zu lang.

**Symbol:** `kompass` wie bei `neue-leiste` und `neue-farben` ist einheitlich. `buch` würde inhaltlich auch passen. Für Kinder ist es egal, weil das Symbol nur Schmuck ist (`aria-hidden`).

#### 3. Vorschlag für „Mehr erfahren“
Entfällt. „Was ist neu?“ hat kein „Mehr erfahren“. Den Vergleich mit I, l und 1 aus B und den Namen der Schrift (Andika) würde ich weglassen und nicht anderswo nachschieben.

#### 4. Unsicher
- **Vorlesen:**
  - Ob „Was ist neu?“ überhaupt vorgelesen wird, und wie die Stimme einzelne Zeichen in Anführungszeichen ausspricht („a“, bei B „I“, „l“, „1“), habe ich nicht im Browser geprüft.
  - Bei A erwarte ich kein Problem.
  - Bei B ist „I“ als römische Eins oder „l“ als „Liter“ denkbar.
- **„für alle, die lesen lernen“:** Ein Neunjähriger, der gut liest, könnte denken „nicht für mich“. Das ist klein, und der Text sagt ja nicht „nur“. Ich habe es darum nicht als Befund gewertet.
- **Fakten:** Ob das alte „a“ in Nunito wirklich zwei Bögen hatte (davon hängt „jetzt“ in A ab), prüft der `fakten-pruefer`. Ich habe keine Zweifel an der Aussage selbst.

#### Ideen
1. **Vorlese-Check für einzelne Zeichen und Abkürzungen.**
   - Anlass: Fassung B mit „I“ und „l“.
   - Beleg: Auch Karten nennen einzelne Buchstaben, Zeichen oder Einheiten, und „Kurzfassung vorlesen“ liest sie mit.
   - Vorschlag: Ein kurzer Spieltest-Auftrag (oder eine Stichprobe von Claude), der für eine Handvoll solcher Stellen hört, ob die Stimme sie richtig spricht. Ergebnis als Liste „so nicht schreiben“ für den `karten-autor`.
   - Ich habe das nicht geprüft, darum nur als Idee.
2. **Überschriften mit „a“ neben Texten über Buchstaben.**
   - Wo Kinder Buchstaben lernen sollen, stehen in Bricolage-Überschriften andere Formen als im Text: auf derselben Seite das „a“ mit zwei Bögen in „Was ist neu?“ und schlichte Striche bei I und l.
   - Das stützt Idee 2 des Autors (Kartentitel in der Textschrift prüfen).
   - Ich schlage vor, das beim nächsten Durchgang des `design-pruefer` mit Kartentiteln wie „Igel“ oder „Adler“ gezielt anzusehen. Keine Änderung an diesem Eintrag nötig.

#### Für meine Anleitung
1. Abschnitt zu „Was ist neu?“ ergänzen:
   - Titel (`h2`) und Knöpfe stehen in Bricolage, Text (`p`) und Einleitung in der Textschrift.
   - Bei Einträgen über Schrift oder Buchstaben den Titel auf das Beispiel-Zeichen prüfen: Steht es dort, zeigt es eine andere Form als im Text (hier: Titel ohne „a“ halten).
2. Ebenfalls dort ergänzen: Oben stehen nur die 6 neuesten Einträge seit dem 21.11.2026, der Rest liegt eingeklappt unter „Früher“ (`aufteilen` in `app/kern/neuigkeiten.ts`). Beim Prüfen auf Doppeltes zählt vor allem, was oben nebeneinander steht.

## Entscheidung

Claude, 01.12.2026: Fassung A mit der Änderung der Kinder-Redaktion (A1), Symbol `kompass`, ID `lese-schrift`:
„Die Texte haben jetzt eine Schrift für alle, die lesen lernen. Schau mal: Das kleine „a“ sieht fast aus wie von Hand
geschrieben.“ Gründe:

- Das Beispiel steht in der neuen Textschrift, das Kind sieht es an der Stelle, wo es davon liest; „Schau mal“ hilft
  beim Vorlesen. Der Titel bleibt ohne „a“, damit die Überschriftenschrift dem Beispiel nicht widerspricht.
- Fakten selbst nachgesehen, ohne eigenen Fakten-Prüfer (eine Aussage, Quelle wörtlich): SIL nennt Andika „designed
  especially for literacy use, taking into account the needs of beginning readers“ und „lower case ‘a’ and ‘g’ that
  look more like handwriting“. Der Autor hat die Form am Zuschnitt und an Nunito gezeichnet; „jetzt“ bezieht sich auf
  die Schrift, nicht auf das „a“ allein.
- Fassung B fällt weg: Leseanfänger kennen den Vergleich nicht, und beim Vorlesen sind „I“ und „l“ unsicher.
- Idee beider Helfer (Überschriften in Bricolage zeigen andere Buchstabenformen, „Igel“ mit gleichem I und l) geht als
  Prüfpunkt an den `design-pruefer` dieses PR und ins BACKLOG.
