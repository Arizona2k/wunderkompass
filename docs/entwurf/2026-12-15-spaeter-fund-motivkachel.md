# Technik-Prüfung: später Fund in PR #160, Schritt `motivkachel320` (technik-pruefer, 15.12.2026)

Helfer: `technik-pruefer`, opus / high, nach dem späten Fund (rote CI auf 64f45c51 und 3c7b741b). Rohtext unverändert bis auf die Überschrift; was daraus wurde, steht am Ende.

**Ergebnis:** Das ist ein echter später Fund und soll als einer zählen, obwohl zwei Pushes rot wurden. Die Ausnahme für Zwischenstände greift hier nicht, und ich rate davon ab, sie auszuweiten. Es braucht keine neue Zeile in der Fehlerliste; die bestehende Zeile bekommt einen höheren Zähler und eine schärfere Suchanweisung, dazu empfehle ich einen kleinen Hinweis im Push-Wächter.

### Antworten

**1. Später Fund oder angekündigter Zwischenstand?** Ein später Fund, aus drei Gründen:
- **Der rote Test war nicht angekündigt.** „(Zwischenstand, Browser-Tests folgen)“ kündigt neue Tests an, nicht einen kaputten. Der Commit-Text von e9290018 nennt keinen roten Test. Gefunden hat den Fehler erst die CI. In `.qa-output/browser/zeiten-verlauf.jsonl` gibt es zwischen 13:36:56 UTC (smoke auf 235a8ced) und 14:33:42 UTC keinen Browser-Lauf. Der erste `wissenskarte`-Lauf nach dem Commit startete um 14:45:39 UTC auf „3c7b741b+geändert“ und war rot.
- **Die frühe Prüfung gibt es schon und lief nicht.** e9290018 ändert `app/kern/karte/karte.css`, `kartenbild.tsx` und `wissenskarte.tsx`. `/pruefen`, Schritt 2 (`.claude/skills/pruefen/SKILL.md:12`) verlangt dafür vor dem Commit `--suite ci wissenskarte`. In Chromium dauert das rund 2 Minuten.
- **Kein Sichern unter Druck.** Laut `git reflog` wurde der Branch um 14:17:47 auf `origin/test-live` zurückgesetzt. Danach entstanden vier Commits in 43 s (14:20:10 bis 14:20:53), und um 14:22:12 wurde der PR geöffnet. Das war ein Neuaufsetzen nach dem Merge von #159, keine Rettung vor dem Limit.
- Es ist der fünfte Fall der Zeile „Text, Aufbau, Adresse, Ladeweg oder Auswahl geändert, Tests oder Exporte vergessen“. Der Befehl `grep -rn 'kartenbild-motiv-titel' tests/browser` hätte die Stelle `wissenskarte.mjs:561` sofort gezeigt.

Vorschlag für die Messwerte von PR #160 (CHANGELOG und PR-Text):
> *späte Funde:* 1 – CI auf 64f45c51 und 3c7b741b rot (Pflicht-Check und Engine-Schnellprüfung Firefox und WebKit, `wissenskarte`, `wissenskarte.mjs:561`): Der alte Schritt `motivkachel320` las den Motivtitel, den e9290018 aus dem Kartenkopf nahm. Zählt, weil der Commit keinen roten Test nannte und `wissenskarte` vor dem Commit nicht lief (`/pruefen` Schritt 2, Kartenaufbau); behoben in b1d9f307.

Zwei rote Pushes mit derselben Ursache zählen als ein Fund. Der zweite war absehbar: Die Jobs auf 64f45c51 waren um 14:32:16 bis 14:33:35 UTC fertig, 3c7b741b wurde um 14:36:30 committet, und `tests/browser/rundgang.mjs` gehört nicht zu `uebertragbar`.

**2. Gegenmittel**
- **Ausnahme ausweiten: davon rate ich ab.** Die Ausnahme soll nur verhindern, dass das Sichern bestraft wird. Der Push-Wächter lässt keine Browser-Suiten laufen, also kommt ein Stand mit roten Browser-Tests auch ohne Kennzeichen durch. Eine ausgeweitete Ausnahme würde genau diesen Fall still aus der Zählung nehmen, weil „Browser-Tests folgen“ unscharf ist. Falls es später einen echten Bedarf gibt, dann nur eng: Der Commit-Text nennt Suite und Schritt, und `zeiten-verlauf.jsonl` zeigt einen roten Lauf genau dieser Suite *vor* dem Push.
- **Rote Stände gar nicht pushen: davon rate ich ab.** Das widerspricht „Laufend sichern“ und dem Entwurfs-PR nach dem ersten Commit. Außerdem hätte es hier nicht gegriffen, denn der rote Test war ja nicht bekannt.
- **Meine Empfehlung:**
  - (a) Messwerte wie oben.
  - (b) **Keine neue Zeile.** Die bestehende Zeile „Text, Aufbau, … vergessen“ (`docs/fehler-nicht-wiederholen.md`, heute 753 Bytes, also noch rund 240 frei) bekommt „PR #160 15.12.; fünfmal, vier späte Funde“. Dazu kommt ein Halbsatz: „Klasse entfernt oder nur noch bedingt gezeigt: `grep -rn '<klasse>' tests/browser`; bei Kartenaufbau `wissenskarte` vor dem Commit (`/pruefen` Schritt 2)“.
  - (c) **Kleiner Fall im Push-Wächter, nur ein Hinweis, kein Stopp.** Die Liste der geänderten Dateien hat der Wächter schon geladen (`dateien`, `.claude/hooks/push-waechter.mjs:557`). Der Fall: Ändern die ungepushten Commits `app/kern/karte/` oder `app/kern/kern.css`, und `zeiten-verlauf.jsonl` hat keinen grünen `wissenskarte`-Lauf mit `fertig` nach der Commit-Zeit des Elternteils des ältesten solchen Commits, dann meldet der Wächter „Kartenaufbau geändert, `wissenskarte` lief nicht (`/pruefen` Schritt 2)“.
    - Kosten: eine Datei lesen, Millisekunden, und ein fester Fall in `tests/haken.test.mjs`.
    - Hier hätte er um 14:22 angeschlagen, und die Ursache wäre gut 6 Minuten früher klar gewesen, ohne zwei rote CI-Runden. Die Ausnahme fürs Sichern bleibt erhalten, weil es nur ein Hinweis ist.
    - Grenze: Wird nach einem gültigen Lauf noch zurückgesetzt und neu committet, kann er fälschlich anschlagen; als Hinweis ist das tragbar.
    - Ich halte ihn für verhältnismäßig, weil die Regel als bloßer Satz jetzt einmal übersprungen wurde. Wenn du ihn für zu viel hältst, reichen (a) und (b), denn das Netz hat gehalten: Der Merge war wegen des Pflicht-Checks nie möglich.

**3. Rote Läufe auf `origin/test-live..HEAD`** (Einzeiler aus `/pruefen` Schritt 2):
- **64f45c51:** Required quality checks, Engine-Schnellprüfung firefox, Engine-Schnellprüfung webkit, alle drei `failure`.
- **3c7b741b:** dieselben drei Jobs, alle `failure`.
- In allen sechs Job-Logs steht nur `FAIL wissenskarte`, jedes Mal mit `wissenskarte.mjs:561:32` und der Null beim Lesen von `scrollWidth` (Wortlaut je Engine verschieden).
- **Sonst nichts rot.** 8e126401, d3e33445 und e9290018 haben keine eigenen Läufe, weil sie mit 64f45c51 in einem Push kamen und die CI nur den Kopf prüft. Auf b1d9f307 laufen die drei Jobs noch (Stand dieser Prüfung); die Vollprüfung ist dort wie bei jedem PR-Lauf übersprungen.

### Befunde
- **Bald:** `/pruefen` Schritt 2, Zeile 12 (Kartenaufbau → `wissenskarte` vor dem Commit) wurde übersprungen; Vorschlag siehe 2(c).
- **Klein:** `.claude/skills/sichern/SKILL.md:14` verweist mit „(Übertragsregel, `docs/fehler-nicht-wiederholen.md`; …)“ auf ein Wort, das es in der Fehlerliste nicht mehr gibt. Dort steht „Übertrag:“ in der Zeile „„Grün“ geschrieben …“. Der neue Verweis-Test prüft nur Titel, darum fällt das nicht auf. Vorschlag: den Verweis auf den Titel dieser Zeile ändern oder direkt auf `uebertragbar` in `scripts/beleg.mjs` zeigen.
- **Klein, keine Lücke:** Den Motivtitel auf Kacheln prüft kein Test mehr ausdrücklich auf Abschneiden. Das tat aber auch der alte Schritt nicht, er maß nur den Kopf. Wortbrüche und Überlauf auf Seiten mit Kacheln bleiben bei den `umbruch`-Suiten.

### Geprüft und in Ordnung
- Anleitung von der Platte gelesen, sie entspricht der geladenen (Stand 3c7b741b); Fehlerliste ganz gelesen (71 Zeilen).
- Statistik der vier Commits; `git reflog`; Zeitachse aus `zeiten-verlauf.jsonl` mit Start = `fertig` − `sekunden`.
- Anlage und Läufe von PR #160 über `gh api`; alle sechs roten Job-Logs.
- Der alte Schritt `motivkachel320` (Stand e9290018) und seine Korrektur in b1d9f307.
- `ZWISCHENSTAND` im Push-Wächter (`/\(Zwischenstand, Tests rot\)\s*$/`) und die Ausnahme in `/sichern` Schritt 1.

### Nicht geprüft
- Das Ergebnis der CI auf b1d9f307 (läuft noch).
- Ob der neue Schritt gegen den Stand vor e9290018 rot wird; das verlangt einen Build.
- Den Wächter-Fall aus 2(c) habe ich nicht geprobt; er ist ein Vorschlag.

### Ideen
1. **Runner hält den geprüften Baum fest.** `tests/browser/run.mjs` schreibt zusätzlich den Baum des geprüften Arbeitsstands nach `zeiten-verlauf.jsonl` (z. B. mit `git stash create` und dann `^{tree}`). Ein Lauf auf „+geändert“ ließe sich so genau dem späteren Commit zuordnen. Das macht den Hinweis aus 2(c) treffsicher, ohne Zeitfenster, und hilft gegen die Zeile „„Grün“ geschrieben … für einen anderen Commit“.
2. keine

### Für meine Anleitung
1. **Punkt 8:** „Bei einem roten Lauf auf einem Zwischenstand: Betreffzeile und Commit-Text gegen die Ausnahme in `/pruefen` Schritt 2 halten und in `zeiten-verlauf.jsonl` nachsehen, ob der rote Test vor dem Push lokal lief. Nur dann war er angekündigt (PR #160: ‚Browser-Tests folgen‘ nannte keinen roten Test).“
2. **Punkt 8:** „Der Einzeiler für rote Läufe zeigt nur Commits, die selbst Kopf eines Pushes waren. Den verursachenden Commit findest du mit `git log -S '<klasse>'` über den Bereich, nicht über die Check-Runs.“

## Was daraus wurde

| Befund oder Vorschlag | Entscheidung |
|---|---|
| 1 Zählt als später Fund | Ja, Satz für die Messwerte wie vorgeschlagen in `CHANGELOG.md` und im PR-Text. |
| 2(a) Messwerte | wie 1. |
| 2(b) keine neue Zeile, bestehende verschärfen | Umgesetzt in `docs/fehler-nicht-wiederholen.md`, Zeile „Text, Aufbau, Adresse, Ladeweg oder Auswahl geändert …“: fünfter Fall mit `grep -rn '<klasse>' tests/browser` und dem Lauf `wissenskarte` vor dem Commit. |
| 2(c) Hinweis im Push-Wächter | BACKLOG (Technik und Prüfung, nächster Werkzeug-PR), zusammen mit Idee 1, weil der Hinweis ohne festgehaltenen Baum nur mit Zeitfenstern arbeitet. |
| Befund „Bald“ (`/pruefen` Schritt 2 übersprungen) | Durch 2(b) und den Lauf `wissenskarte` vor jedem Commit an Kartenaufbau in diesem PR. |
| Befund „Klein“ (Verweis in `/sichern`) | Behoben: `.claude/skills/sichern/SKILL.md` nennt jetzt `uebertragbar` in `scripts/beleg.mjs` und die Zeile „„Grün“ geschrieben …“ der Fehlerliste. |
| Befund „Klein, keine Lücke“ | Keine Änderung, wie im Bericht. |
| Idee 1 Runner hält den geprüften Baum fest | BACKLOG (Technik und Prüfung, nächster Werkzeug-PR). |
| Idee 2 | keine (der Bericht nennt nur eine Idee). |
| Anleitung 1 Zwischenstand gegen die Ausnahme halten | übernommen in `.claude/agents/technik-pruefer.md`: „nannte keinen roten Test“ |
| Anleitung 2 verursachender Commit über `git log -S` | übernommen in `.claude/agents/technik-pruefer.md`: „über den Bereich, nicht über die Check-Runs“ |
