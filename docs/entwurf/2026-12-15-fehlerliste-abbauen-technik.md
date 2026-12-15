# Fehlerliste gezielt abbauen (technik-pruefer, 15.12.2026)

Auftrag: Wunsch des Nutzers vom 15.12.2026, die Fehlerliste durch gezielte Abarbeitung kürzer zu machen. Helfer: `technik-pruefer` (opus / high). Grundlage: Stand 2c764bc. Bericht wörtlich; der Einbau folgt im nächsten PR.

---

## Ergebnis

Die Fehlerliste kann von 39 935 auf 15 222 Bytes schrumpfen. Dabei geht kein Gegenmittel, kein Test und kein Haken verloren. Möglich ist das, weil 75 der 88 Zeilen schon von selbst geschützt sind oder ihren Satz am richtigen Ort haben (Klasse A oder B). Diese Zeilen ziehen wörtlich in ein Archiv, und im Klon ist alles geprobt: 23 Unit-Tests grün, 0 von 57 Gegenproben mit Lücke.

Zur Zählung: Die Liste hat 88 Einträge, nicht „gut 100“. Grundlage ist der Stand `2c764bc` (HEAD am 15.12.2026, 14:54 Uhr); seit `235a8ced` hat sich die Liste nicht geändert.

## Befunde

### Dringend (vor dem Einbau, sonst wird der PR rot)

**D5 – Gegenproben hängen an Ankern der alten Liste**
- Beleg, alles in `/home/user/wunderkompass/tests/gegenproben/unterlagen.mjs`:
  - Zeile 13: `DECKEL = 'Fehlerliste: höchstens 40 000 Bytes'` ist der Name des Tests und muss mit ihm wechseln.
  - Zeilen 97 und 99 haben den Anker `'- **Fremddatei mit CRLF** (Schriften, 30.11.2026): '`. Die Zeile zieht ins Archiv.
  - Zeile 95: Die Füllung `repeat(400)` ergibt etwa 11 KB. Zusammen mit den 15,2 KB der neuen Liste liegt das nur knapp über einem Deckel von 25 000.
  - Zeile 107 (`e5-suite-mit-zusatz-unbekannt`) braucht still die Wendung „Suite `kontrast`“ in einer Unterlage. Bisher stand sie nur in der Fehlerliste. Mein erster Entwurf ohne diese Wendung ergab „LÜCKE (grün)“. `tests/gegenproben.test.mjs` bemerkt diese Abhängigkeit nicht.
  - Zeile 101 hat den Anker `` `scripts/ci-paketspiegel.sh` ``.
- Vorschlag:
  - Den Deckel-Namen auf 25 000 setzen.
  - Die CRLF-Anker auf `'- **Haken mit fehlendem Import hält jeden Befehl an** (Bau Werkzeug-PR E, 07.12.2026): '` umstellen. So ist es im Klon geprobt.
  - Die Füllung auf `repeat(1000)` erhöhen.
  - `e5-suite` von der Liste lösen, mit einem eigenen festen Text, der in die Datei geschrieben wird. Bis dahin habe ich „Suite `kontrast` im CI-Satz“ und `scripts/ci-paketspiegel.sh` mit Absicht in den „Geschützt“-Zeilen gelassen.

### Bald

**D1 – Gleicher Fehler viermal, geplanter Test fehlt**
- Fundstelle: Zeile 125 („Regel geändert, alter Wortlaut blieb stehen“, viermal) und BACKLOG.md:558 („Verweise als Test“, offen seit 08.12.).
- Beleg: Gegen den Fehler gibt es nur Vorsätze. Der Umbau erzeugt zusätzlich viele Verweise auf Titel; heute sind es 27 Verweise im Code und in `.claude`.
- Vorschlag: Die Probe `/tmp/claude-0/s/245646116875/scratchpad/fehlerliste/verweise-probe.mjs` als Test übernehmen.
  - Sie fügt Kommentarzeilen zusammen und sucht `(Fehlerliste|fehler-nicht-wiederholen.md)[,:]? „…“` in tests, scripts, .claude, app, BACKLOG, STATUS und CLAUDE.md.
  - Jeden Titel sucht sie in der Liste und im Archiv.
  - Ergebnis: alter Stand 27 von 27 gefunden, neuer Stand (Klon) 27 von 27. Ein absichtlich verdorbener Titel in `tests/test-runtime.test.mjs:4` fiel auf (1 Treffer „nirgends“).
  - Damit wird aus Zeile 125 echte Klasse A.

**D2 – Fotos fünfmal falsch, Gegenmittel ist Handarbeit**
- Fundstelle: Zeile 38 („Neues Foto wirkt anders als gedacht“, fünfmal in zwei Tagen, PR #156, #157, #159).
- Beleg: Die Sätze stehen in den Anleitungen (design-pruefer.md:22, bild-recherche.md:36, schluss-pruefer.md:28). Trotzdem kam der Fehler fünfmal wieder. Der Kontaktbogen ist Handarbeit.
- Vorschlag: Bei jeder Änderung an `world-photos.json` einen Kontaktbogen als Pflichtlauf von selbst erzeugen (ein Werkzeug oder `stilvergleich --karten`), alt gegen neu, auch bei 460 px. Ob ein Ausschnitt gut wirkt, kann kein Test sehen; das steht ehrlich in der Zeile.

### Klein

**D3 – Behaupteter Satz existiert nicht**
- Fundstelle: Zeile 18 nennt einen „Satz in der Anleitung des code-pruefer“.
- Beleg: Mit `git log -S` gesucht, den Satz gibt es nicht.
- Vorschlag: Die neue Zeile verweist nur noch auf `bauplan` und `tests/foto-regeln.test.mjs`.

**D4 – Falscher Punkt im Verweis**
- Fundstelle: Zeile 97 nennt `code-pruefer` „Punkt 7“.
- Beleg: Der Satz mit `> lauf.log 2>&1` steht in Punkt 4 (code-pruefer.md:45).
- Vorschlag: In der neuen Zeile ist es schon auf Punkt 4 korrigiert.

**D6 – Neue Hauptansicht kann im Rundgang fehlen**
- Fundstelle: Zeile 33.
- Beleg: Kein Test prüft, dass eine neue Hauptansicht in `ANSICHTEN` von `tests/browser/rundgang.mjs` landet. Heute stehen alle Ziele aus `BEREICHE` drin.
- Vorschlag: Ein billiger Unit-Test über `BEREICHE` und `PAGE_HEADINGS` mit einer Liste der Ausnahmen.

**Klein – Zwei Sätze stünden nur noch im Archiv**
- Zeile 39 (`::before`, einmal passiert) und Zeile 103 („Listen aus dem Dateisystem sortieren“) hätten ihren Satz danach nur noch im Archiv.
- Vorschlag: Für Zeile 103 einen Halbsatz in code-pruefer Punkt 3 ergänzen. Zeile 39 ist vertretbar.
- Die Hinweise zur Geschwindigkeit aus Zeile 28 und 34 („erst `kontrast` oder `wissenskarte` laufen lassen“) gehören nach `/pruefen` Schritt 2.

**Zur Kenntnis – Ausnahme mit Ende**
- Die Ausnahme in Zeile 113 (Firefox) endet mit Firefox 162, also mit Playwright 1.66, nutzbar ab 17.12.
- Zeile 73 ist inzwischen gedeckt: Der W2-Satz steht jetzt committet in code-pruefer.md:46.

## Tabelle aller Zeilen

Die Zeilen stammen aus `docs/fehler-nicht-wiederholen.md` auf HEAD. Die Klassen:
- **A:** ein Test oder Haken wird bei einem Rückfall von selbst rot.
- **B:** wie A, und der nötige Satz steht schon an seinem einen Ort.
- **C:** bleibt gekürzt in der Liste.
- **Z:** zusammengelegt in „Test bleibt grün, ohne seinen Fall zu erreichen“.

| Z. | Titel | Kl. | Beleg (Schutz) | Vorschlag |
|---|---|---|---|---|
| 14 | Nutzungslimit des Nutzers | B | CLAUDE.md „Laufend sichern“; /sichern Schritt 8; zeit-und-limit.mjs | Archiv |
| 15 | Nur lokale Zweige | A | sicherung.mjs | Archiv |
| 16 | Hintergrund-Läufe 30 Min. | A | lange-pruefung.mjs; haken.test.mjs | Archiv |
| 17 | Limit-Fehlalarm Helferberichte | A | haken.test.mjs | Archiv |
| 18 | Eingaben nur im Scratchpad | C | foto-regeln.test (`bauplan`) nur für Fotos | gekürzt, D3 |
| 19 | Vercel-Tageslimit | B | vercel.json; CLAUDE.md „Vercel“ (kein Test) | Archiv |
| 23 | Uhrzeiten, Englisch | A | zeit-und-limit.mjs, session-start.sh, haken.test | Archiv |
| 24 | Falsches Spiel im Auftrag | C | Satz: karten-autor.md:31 | gekürzt |
| 28 | Grundfarbe zu blass | A | `kontrast` im CI-Satz, browser-suites.test.mjs:16-30 | Archiv; Tempo-Hinweis nach /pruefen |
| 29 | Ersatzschrift fett | A | schriften.test.mjs:92 (Mutation rot) | Archiv |
| 30 | size-adjust | A | kern-huelle | Archiv |
| 31 | Chromium rundet Schriftbreiten | C | nur Satz | mit 32 zusammengelegt |
| 32 | WebKit ignoriert opsz | C | `kopfPlatz` in drei Engines, Satz nötig | mit 31 zusammengelegt |
| 33 | Wortbruch/Überlauf | A | umbruch*, umbruch.mjs:150-152 | Archiv; D6 |
| 34 | Höhengrenze gesprengt | A | wissenskarte im CI-Satz | Archiv; Tempo-Hinweis |
| 35 | Umbruch-Korrektur trifft mehr | B | umbruch-karten; code-pruefer P.5 | Archiv |
| 36 | Laufweiten neue Schrift | B | design-pruefer.md:47 | Archiv |
| 37 | Sichtbar ohne Design-Prüfung | B | schluss-pruefer Vorgehen 1 | Archiv |
| 38 | Neues Foto wirkt anders | C | discovery.test:52-58,78,135; Anleitungen | gekürzt; D2 |
| 39 | Gleiche Dinge verschieden | B | CLAUDE.md „Einheitlich“; kern-huelle | Archiv (`::before` nur noch dort) |
| 43 | Verbindungssätze > 2 | A | karten-inhalt.test.mjs:97 | Archiv |
| 44 | Kartenquelle Tier | A | animal-learning.test.mjs:14 | Archiv |
| 45 | Hinweise locken | B | challenge.test:88,91; bildtext-hinweise.test:55 | Archiv |
| 46 | Wörter, die Kinder anders kennen | B | kinder-redaktion.md:51,59; /textrunde 2 | Archiv |
| 47 | Fallen halb stimmen | B | ratemuster.test.mjs:3,18 | Archiv |
| 48 | „Pflanzenfresser …“ | B | fakten-pruefer.md:38 | Archiv |
| 49 | Abgelehnte Falle | B | tier-futter-profi.test:141-150; karten-autor | Archiv |
| 50 | Tausch ohne Nachmessen | B | karten-autor.md:56-57; stufen-pruefer.md:58 | Archiv |
| 51 | Fehlendes Leerzeichen | A | content-integrity.test:188-216 (Mutation rot) | Archiv |
| 55 | Test misst andere Ansicht | B | harness Regel 8 | Archiv |
| 56 | Fokus nach Dialog | B | harness Regel 5 | Archiv |
| 57 | Eingabe beim Rollen | A | browser-tasten.test; Regeln 1,3,4,10 | Archiv |
| 58 | Kopie einer Testhilfe | A | browser-warten.test:312 | Archiv |
| 59 | Pass zu früh gelesen | A | browser-pass-lesen/-schreiben.test | Archiv |
| 60 | Anfrage hält goto auf | B | harness Regel 2 (Sperrklinke BACKLOG:583) | Archiv |
| 61 | Hilfe verspricht Meldung | Z | harness Regeln 9,10 | zusammengelegt |
| 62 | Sperrklinke sieht Werkzeug nicht | A | browser-dateien.mjs:6,11; rundgang-werkzeug.test | Archiv |
| 63 | Playwright rollt selbst | Z | Satz | zusammengelegt |
| 64 | Zugeklappt = sichtbar | B | code-pruefer.md:45 (checkVisibility) | Archiv |
| 65 | Messhilfe erreicht Fall nie | Z | harness 9,10; code-pruefer P.4 | zusammengelegt |
| 66 | Zustand gesetzt, kam nie an | Z | harness | zusammengelegt |
| 70 | Schließen vor Kind-Start | B | spiel-auswahl; code-pruefer P.5 | Archiv |
| 71 | Knopf nimmt sich weg | B | memoryRound; code-pruefer P.5 | Archiv |
| 72 | Leiste vergessen | B | wissenskarte; design-pruefer.md:58 | Archiv |
| 73 | Wartende Hilfe/Rollwege | B | wissenVertiefenNachLaden; schluss-pruefer P.5; code-pruefer.md:46 | Archiv |
| 74 | Schwesterdateien | B | stufenwechselNachFertigerRunde; schluss-pruefer.md:28 | Archiv |
| 75 | „Harmlos“ ohne Messung | B | code-pruefer.md:28 | Archiv |
| 76 | Teil/Foto ohne Platz | A | laden-ohne-sprung.test:16-20; css-reihenfolge.test | Archiv |
| 77 | Abstand auf body | A | `schutzraender` in kern-huelle | Archiv |
| 78 | Spielantwort geändert | A | welt-spiel-antworten.test | Archiv |
| 82 | Commit und Push zusammen | A | haken.test.mjs | Archiv |
| 83 | Nur offensichtliche Form | B | haken-proben.test; docs/haken-proben.md | Archiv |
| 84 | Angenommene Schreibweisen | B | Handproben 3,5,7 | Archiv |
| 85 | Git-Namen/Pfade | B | `gitOrt`; Handproben 2,10 | Archiv |
| 86 | Fehlender Import | C | nur Satz | gekürzt |
| 87 | Haken im Nebenordner | B | CLAUDE.md „Helfer müssen laufen“; technik-pruefer P.3 | Archiv (sicherung.mjs prüft `.claude/` in Nebenordnern nicht) |
| 91 | „Grün“ zu früh | C | Beleg-Wächter, lauf-sperre; Übertragsregel nur hier | gekürzt, „Übertrag:“ bleibt (Verweis /sichern:14) |
| 92 | Nur betroffene Unit-Tests | C | push-waechter (pnpm test); `.find`-Satz nur hier | gekürzt |
| 93 | Tests/Exporte vergessen | C | discovery.test, foto-ladeweg, Vollprüfungspflicht | gekürzt |
| 94 | Suitenauswahl zu eng | A | Beleg-Wächter, Vollprüfung Pflicht | Archiv |
| 95 | Foto auf Karte | A | discovery.test, wissenskarte | Archiv |
| 96 | Prüfung, die es nicht gibt | A | `--liste`, Text-Wächter, unterlagen.test | Archiv |
| 97 | Gefilterte Ausgabe | C | code-pruefer.md:45 (P.4, nicht 7) | gekürzt; D4 |
| 98 | Sperrklinke zählt nur | Z | harness 9/10 | zusammengelegt |
| 99 | Name statt Wirkung | Z | harness | zusammengelegt |
| 100 | Verschachteltes node --test | A | gegenproben.test, haken.test | Archiv |
| 101 | Gegenprobe veraltet | A | gegenproben.test („passt noch auf den Code“) | Archiv |
| 102 | Skripte in docs/entwurf | A | push-waechter (Lint) | Archiv |
| 103 | Umgebung des Containers | B | code-pruefer P.3 | Archiv; Halbsatz „sortieren“ ergänzen |
| 107 | Paketspiegel fällt aus | B | ci-systempakete.test:9,539; Skriptköpfe | Archiv |
| 108 | Nur Ersatzprogramme | B | Kopf ci-systempakete.test; code-pruefer P.4 | Archiv |
| 109 | Shell-Fallen | B | wie 108 | Archiv |
| 110 | Cache-Schlüssel | A | ci-systempakete.test | Archiv |
| 111 | Grüner Job ohne Prüfung | B | schluss-pruefer.md:33-34 P.10; /pr 6 | Archiv |
| 112 | Paketalter Hauptpaket | A | `minimumReleaseAge` pnpm-workspace.yaml:4-5 | Archiv |
| 113 | Roter Engine-Lauf | B | engine-fehler.test; engine-fehler.mjs:6 | Archiv; endet mit Firefox 162 |
| 114 | Fremddatei CRLF | A | push-waechter.mjs:690 | Archiv; Anker D5 |
| 115 | Test setzt Container voraus | A | test-runtime.test, haken-schalter.test | Archiv |
| 119 | Fremden Server beendet | A | prozess-waechter.mjs | Archiv |
| 120 | Speicher voll | C | code-pruefer.md:11 (HOME), dmesg nur hier | gekürzt |
| 124 | Zahlen nicht nachgezählt | B | schluss-/technik-pruefer | Archiv |
| 125 | Alter Wortlaut | C | nur Vorsatz | gekürzt; D1 |
| 126 | „Übernommen“ behauptet | A | unterlagen.test.mjs | Archiv |
| 127 | Platzhalter blind | B | /pr | Archiv |
| 128 | Zustand im Titel | A | beleg-waechter | Archiv |
| 129 | Eine Seite der API | B | technik-pruefer-Anleitung | Archiv |
| 130 | Modellname | A | push-/text-waechter | Archiv |
| 131 | Liste halb gelesen | A | Deckel unterlagen.test | Archiv |

Summe der Klassen:
- A = 35 Zeilen.
- B = 40 Zeilen.
- C = 13 Zeilen, davon bleiben 7 einzeln. 31 und 32 werden eine Zeile. 63 geht in die neue Zeile Z auf, zusammen mit den Zeilen 61, 65, 66, 98 und 99, die vorher als B galten.

## Neue Liste (fertig)

- Datei: `/tmp/claude-0/s/245646116875/scratchpad/fehlerliste/neu.md`
- Größe: 15 222 Bytes, 28 Einträge, davon 16 „Geschützt“-Zeilen. Die längste Zeile hat 829 Bytes.
- Der Deckelsatz ist auf 25 000 Bytes angeglichen, mit Hinweis ab 20 000.
- Der Wortlaut steht vollständig in der Datei. Claude kann sie 1:1 nach `docs/fehler-nicht-wiederholen.md` kopieren. Ich gebe ihn hier nicht doppelt wieder, um die Übergabe nicht zu sprengen.

Inhalt in Kurzform:
- **Kopf:** Wunsch vom 25.11. und vom 15.12.; Regel zum Abarbeiten (ins Archiv, Titel bleibt in „Geschützt“, Rückkehr bei Rückfall); Deckel 25 000 / 20 000.
- **Limits:** „Eingaben eines Werkzeugs nur im Scratchpad“ und eine Zeile „Geschützt“.
- **Chat:** „Falsches Spiel im Helfer-Auftrag“ und eine Zeile „Geschützt“.
- **Design:** die zusammengelegte Zeile Chromium/WebKit, „Neues Foto wirkt anders als gedacht“ und zwei Zeilen „Geschützt“. Diese enthalten „Suite `kontrast` im CI-Satz“ und den Hinweis auf `ANSICHTEN`.
- **Texte:** nur eine Zeile „Geschützt“ (Pflichtsätze in `/textrunde` Schritt 2).
- **Browser-Tests:** die neue Zeile „Test bleibt grün, ohne seinen Fall zu erreichen“ und zwei Zeilen „Geschützt“.
- **App-Code und CI:** nur Zeilen „Geschützt“. In CI steht `scripts/ci-paketspiegel.sh`.
- **Haken:** „Haken mit fehlendem Import …“ und eine Zeile „Geschützt“.
- **Tests bauen:** „Grün“ zu früh (mit „Übertrag:“), „Text, Aufbau … vergessen“, „Nur betroffene Unit-Tests“, „Gefilterte Ausgabe“ und zwei Zeilen „Geschützt“.
- **Prozesse:** „Speicher voll“ und eine Zeile „Geschützt“.
- **Unterlagen:** „Regel geändert, alter Wortlaut …“ und eine Zeile „Geschützt“.

## Archiv

- Vorgeschlagener Dateiname: `docs/archiv/fehler-geschuetzt.md`.
- Fertige Datei: `/tmp/claude-0/s/245646116875/scratchpad/fehlerliste/archiv.md` (39 351 Bytes).
- Inhalt:
  - Kopf „# Fehlerliste: geschützte Fehler“ mit der Regel zum Hin- und Zurückziehen.
  - Alle 88 alten Zeilen wörtlich, nach Abschnitten.
  - Zusammengelegte Zeilen tragen „(zusammengelegt)“ hinter dem Titel.
  - Der alte Wortlaut der 12 Zeilen der Klasse C steht im Schlussabschnitt „Alter Wortlaut verdichteter Zeilen“.
- Nachbauen: `node /tmp/claude-0/s/245646116875/scratchpad/fehlerliste/baue-archiv.mjs <alte Liste> <ziel>`. Aus `git show HEAD:docs/fehler-nicht-wiederholen.md` gebaut, stimmt das Ergebnis Byte für Byte mit der Datei überein (`cmp` geprobt).
- Probe der Vollständigkeit: 0 alte Zeilen fehlen im Archiv, und kein alter Titel ist ohne Spur in der neuen Liste.
- Der Kopf verlinkt `../entwurf/2026-12-15-fehlerliste-abbauen-technik.md`. Diesen Bericht bitte unter genau diesem Namen sichern oder den Link ändern.

## Was im PR mitgeändert werden muss

Alles ist im Klon `/tmp/claude-0/s/245646116875/scratchpad/fehlerliste/klon` geprobt.

1. **`tests/unterlagen.test.mjs`:**
   - `FEHLERLISTE_BYTES = 25000` und `FEHLERLISTE_HINWEIS = 20000`.
   - Testname und Regex `/erlaubt sind 25000/` (Zeile 239 im Klon).
   - Kommentar in den Zeilen 17 bis 19 und der Diagnosetext anpassen (statt „Vorrat … e5“ die Regel zum Abarbeiten).
   - `ARCHIVE` (Zeile 442) um `'docs/archiv/fehler-geschuetzt.md'` erweitern. Das ist nicht zwingend, denn der Test ist auch ohne grün, aber es ist robuster.
2. **`tests/gegenproben/unterlagen.mjs`:** wie unter D5 beschrieben.
3. **`.claude/skills/sichern/SKILL.md`:**
   - Zeile 14: Der Verweis „Übertragsregel“ trifft weiter, weil „Übertrag:“ bleibt.
   - Zeile 17 („…, Limits“) zeigte sonst im Kreis. Der Verweis gehört auf `CLAUDE.md` „Laufend sichern“.
4. **`technik-pruefer.md:33` und `schluss-pruefer.md:32` (jeweils Punkt 8):** auch das Archiv nennen.
5. **Lesehinweis in 11 Anleitungen:** Den Satz „(die Datei ist groß)“ können sie behalten oder kürzen.
6. **BACKLOG.md:600** („Fehlerliste kürzen“) als erledigt markieren.

Proben im Klon:
- `tests/unterlagen.test.mjs` und `tests/gegenproben.test.mjs` laufen mit Exit 0, 23 bestanden, 0 fehlgeschlagen.
- `node scripts/gegenprobe.mjs unterlagen` ergibt 0 von 57 Lücken.
- Die 27 Verweise auf Titel finden alle ihr Ziel.

## Geprüft und in Ordnung

- Jede Zeile gegen ihren Schutz gelesen (Datei:Zeile in der Tabelle).
- Mutationsproben in einer Kopie:
  - Zeile 29: Liberation Sans Bold aus `kern.css` gestrichen, `schriften.test` wird rot.
  - Zeile 51: Leerzeichen in `animal-lion` entfernt, `content-integrity` wird rot (3 Tests).
- Abhängigkeiten über `git grep` geprüft: unterlagen.test, Gegenproben, Pfad- und Suitennamentest, `/sichern`, 23 Kommentarverweise in Code und Haken.
- Hauptordner: `git status` zeigt nur zwei fremde, nicht verfolgte Entwürfe. Die Liste ist seit `235a8ced` unverändert.

## Nicht geprüft

- Keine Browser-Läufe.
- Nicht das ganze `pnpm test`, nur die zwei betroffenen Test-Dateien.
- Mutation nicht für jede A-Zeile, nur Stichproben bei 29 und 51. Für Zeile 44 scheiterte mein eigenes Probeskript, Beleg ist dort nur die Quellzeile.
- Ob `vercel.json` (Zeile 19) wirklich greift: Dafür gibt es keinen Test, und ich habe keinen Zugang zu Vercel.

## Ideen

1. Eine gemeinsame Hilfe für „sichtbar über der Leiste“ (`scrollPaddingBottom`). Heute wird das dreimal in `spiel-fokus.ts` und einmal in `wissenskarte.tsx` berechnet, und `restoreRouteView` fehlt es (BACKLOG). Das hilft gegen den wiederkehrenden Fehler aus Zeile 72: Titel und Knöpfe landen sonst für Kinder unter der Leiste.
2. Abarbeiten als fester Schritt: Ein PR, der einen Test für einen Eintrag bringt, zieht diesen Eintrag im selben PR ins Archiv. Das gehört als Prüfpunkt in `/nach-merge` oder `/pr`. So bleibt die Liste kurz, ohne neue Aufräum-PRs.

## Für meine Anleitung

1. Punkt 8: das Archiv der geschützten Fehler mit prüfen, und einen Eintrag zurückholen, wenn sein Fehler wiederkommt.
2. Punkt 3: Wird eine Unterlage gekürzt, ihre Anker in den Gegenproben suchen (`grep -n "FEHLERLISTE\|datei: '<pfad>'" tests/gegenproben`) und `node scripts/gegenprobe.mjs <liste>` in einer Kopie laufen lassen. Die stille Abhängigkeit in `e5-suite` fiel nur so auf.


## Was daraus wurde

Eingebaut in PR #160 (15.12.2026), zusammen mit der neuen Liste und dem Archiv `docs/archiv/fehler-geschuetzt.md`.

- Befund D1 (Verweise als Test): übernommen in `tests/unterlagen.test.mjs`: „Fehlerliste: jeder Verweis auf einen Titel trifft die Liste“. Dazu feste Fälle und vier Gegenproben in `tests/gegenproben/unterlagen.mjs`. Die übrigen Verweisarten bleiben im BACKLOG.
- Befund D2 (Kontaktbogen von Hand): offen, im BACKLOG als „Kontaktbogen der Kachelbilder von selbst“.
- Befund D3 (behaupteter Satz): in der neuen Liste behoben; die Zeile nennt nur noch `bauplan` und `tests/foto-regeln.test.mjs`.
- Befund D4 (falscher Punkt): in der neuen Liste behoben (Punkt 4).
- Befund D5 (Anker der Gegenproben): behoben in `tests/gegenproben/unterlagen.mjs` (Deckel-Name, Anker, Füllung 1000 Zeilen). Das Lösen von `e5-suite-mit-zusatz-unbekannt` steht im BACKLOG.
- Befund D6 (Hauptansicht fehlt im Rundgang): übernommen in `tests/browser-suites.test.mjs`: „Rundgang: jede Hauptansicht der App steht in ANSICHTEN“. Der Test fand gleich zwei Lücken: Erdinneres (`#layers`) und Tag und Nacht (`#day`) stehen jetzt in `tests/browser/rundgang.mjs`. Gegenproben in `tests/gegenproben/rundgang-werkzeug.mjs`.
- Klein (Sätze nur im Archiv): Sortieren als Halbsatz in `code-pruefer` Punkt 3, die Tempo-Hinweise zu `kontrast` und `wissenskarte` in `/pruefen` Schritt 2.
- Idee 1 (gemeinsame Hilfe für die Leiste): übernommen in `app/kern/sichtbar.ts`: „Jede Stelle in app/, die prüft, ob etwas im Bild steht, fragt hier“.
- Idee 2 (Abarbeiten als fester Schritt): übernommen in `.claude/agents/schluss-pruefer.md`: „ohne eigene Aufräum-PRs“.
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/technik-pruefer.md`: „Lies dazu das Archiv“.
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/technik-pruefer.md`: „suchst du auch ihre Anker in den Gegenproben“.
