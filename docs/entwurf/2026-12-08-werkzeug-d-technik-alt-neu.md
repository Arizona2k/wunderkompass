# Technik-Prüfung Werkzeug-PR D: alte gegen neue `CLAUDE.md`

Stand 08.12.2026, PR #145. Helfer `technik-pruefer` (opus, high), begonnen auf `399a6a85`, am Ende Kopf `4a8c5c24`. Auftrag: jeden Satz der alten Fassung (`origin/test-live`, `11ab9671`) gegen seinen Zielort laut [Liste alt → neu](2026-12-08-werkzeug-d-claude-md-liste.md) prüfen, Widersprüche und neue Regeln suchen, reicht die neue Fassung einem frischen Chat. Der Bericht steht wörtlich darunter, die Entscheidungen am Ende.

## Bericht

## Ergebnis
Blockierendes habe ich nicht gefunden. Vor dem Merge sollten neun kleine Punkte behoben werden: zwei Regeln sind beim Kürzen verloren gegangen, an drei Stellen widersprechen sich zwei Dateien, ein Befehl in `/pr` ist nicht erprobt, und die Liste alt → neu ist unvollständig. Zwei der Widersprüche sind Übertragungsfehler (/sichern, Fehlerliste), einer macht eine Regel strenger (/pruefen).

Stand: Begonnen bei `399a6a85`, Arbeitsordner sauber. Am Ende stand der Kopf bei `4a8c5c24`. Dazugekommen sind nur STATUS, CHANGELOG, ein Bericht und die Größenzahl im Kopf der Liste; die falsche Größe (50 782 statt 53 319 Bytes) ist damit schon behoben. Verglichen habe ich mit `origin/test-live` (= `11ab9671`) und nicht mit dem Vorgänger-Commit, denn schon Schritt 1 (`8bb492c1`) hatte `CLAUDE.md` geändert.

## Blockierend
Keine.

## Vor dem Merge beheben

1. **Widerspruch, wohin Wünsche und Ideen des Nutzers kommen.**
   - `CLAUDE.md:80` sagt seit 3b: „Wünsche und Ideen des Nutzers in die passende Phase des `BACKLOG.md`; eigene Ideen und die der Helfer in die ‚Ideen-Sammlung‘“.
   - `.claude/skills/sichern/SKILL.md:13` sagt weiter: „Wünsche und Regeln des Nutzers … sofort in `CLAUDE.md`, Ideen ins `BACKLOG.md` unter ‚Ideen-Sammlung‘“.
   - Folge: Ideen des Nutzers würden in die gedeckelte Sammlung rutschen, genau das, was 3b verhindern will.
   - Vorschlag: In /sichern Schritt 4 nur noch auf `CLAUDE.md`, „Übergabe beim Chatwechsel“, verweisen.

2. **Widerspruch zum Ort eines Regelsatzes.**
   - `docs/fehler-nicht-wiederholen.md:6`: „sonst ein Satz in jedem passenden Helfer-Auftrag“.
   - `CLAUDE.md:21` (neu): „er steht an genau einem Ort … andere Stellen verweisen nur dorthin“.
   - Vorschlag für Zeile 6: „sonst ein Satz an einem Ort (`CLAUDE.md`, ‚Neue Regel nur mit Prüfung‘)“.

3. **Regel verloren: Abgleich der Anleitungen am Phasenende.**
   - Alt (Zeile 119, „Helfer lernen mit“): „Am Phasenende prüft der `technik-pruefer`, ob die Anleitungen zum Stand der Seite passen.“
   - Neu steht das an keinem Ort. `CLAUDE.md:90` hat es nicht. In `technik-pruefer.md` vergleicht Punkt 3 nur Befehle und Pfade, Punkt 5 nur Modelle. Auch `/pruefen` Schritt 7 und der Einsatzplan nennen nur Modelle.
   - Die Liste (Zeile 48) behauptet „bleiben“.
   - Vorschlag: einen Halbsatz in Punkt 3 meiner Anleitung oder in `/pruefen` Schritt 7.

4. **Regel schwächer: Umgehungen eines Hakens.**
   - Alt (Zeile 185, Entscheidung vom 07.12.2026): Eine Umgehung, die nur ein absichtlicher Trick wäre, „kommt mit Grund ins BACKLOG, **nicht in den laufenden PR**“.
   - Neu `CLAUDE.md:133`: ohne den letzten Teil. Damit fehlt die Grenze, die den PR klein hält.
   - Vorschlag: die vier Wörter wieder anfügen.

5. **`/pruefen` Schritt 2 ist strenger geworden und passt nicht mehr zum Beleg.**
   - Die neue Kopfzeile `.claude/skills/pruefen/SKILL.md:10` sagt: „Zusatzläufe je Änderung, **vor dem Commit**“. Das gilt jetzt für alle vier Unterpunkte.
   - Alt galt „vor dem Commit“ nur für die geänderte `full`-Suite und für Engine-Sonderverhalten.
   - Für Kartentexte heißt das jetzt: `pnpm run check` vor dem Commit. Einen Beleg schreibt `scripts/beleg.mjs --start` aber nur für einen gesicherten Stand. Dazu sperrt es rund 18 Minuten das Committen, gegen „Laufend sichern“.
   - Vorschlag: „vor dem Commit“ nur in die Zeilen 13 und 14 setzen.

6. **Entwurfs-PR in `/pr` Schritt 1 (Zeile 10): neue Regel, Bereit-Befehl nicht erprobt.**
   - Bisher hieß es „Kein Entwurfs-PR … nur über GraphQL (Annahme)“ (altes `BACKLOG.md:460`, Vorausdenken Spieltitel Zeile 70; der Bericht zur Ideen-Auswahl, Punkt 9, hat es schon angemerkt).
   - PR #145 ist selbst ein Entwurf (gerade gelesen: `draft: true`). Es ist also der erste Fall.
   - Annahme, nicht erprobt: Einen Entwurf lässt GitHub auch über REST nicht mergen.
   - Meine Probe mit `true || …`: Beide Befehle (`-F draft=true` und `…/ccr/ready_for_review`) kommen an allen Haken vorbei. Ob es den Endpunkt gibt, habe ich nicht geprüft, weil der Aufruf den PR ändern würde.
   - Vorschlag: einmal ausprobieren und das Ergebnis in `/pr` eintragen, dazu einen Ersatzweg („sonst klickt der Nutzer ‚Ready for review‘“).
   - Für einen frischen Chat: Die Regel „gleich nach dem ersten Commit“ steht nur in `/pr`, und `/pr` öffnet ein Chat erst beim PR. Darum gehört ein Verweis in `CLAUDE.md:64` (Arbeitsablauf 3).

7. **Die Liste alt → neu ist unvollständig.** Sie ist das Werkzeug, mit dem der Nutzer vor dem Merge alt und neu vergleicht (Bauplan D: „ja: alt und neu nebeneinander“).
   - Keine Zeile haben: das neue Ziel der Nutzer-Ideen (3b; die Zeile 46 „Übergabe … bleiben“ ist seitdem falsch), der Deckel von 2500 Bytes je CHANGELOG-Eintrag (`CLAUDE.md:68`), „Ideen nur mit konkretem Nutzen“ (`CLAUDE.md:90`), der Entwurfs-PR (`/pr`) und „wird vorher behoben **und nachgeprüft**“. Das Letzte gilt jetzt für jeden Befund, früher nur für blockierende.
   - Dazu kommen die Verluste aus Punkt 3 und 4. Sie widersprechen dem Satz im CHANGELOG „Keine Regel … fällt weg“.

8. **Alter Wortlaut in meiner Anleitung:** `.claude/agents/technik-pruefer.md:9` sagt, die Regeln seien in `CLAUDE.md` „mit ‚Wunsch des Nutzers‘ oder ‚Nutzer, Datum‘ markiert“. `grep` findet in der neuen `CLAUDE.md` keinen solchen Treffer. Punkt 9 wurde angepasst, Zeile 9 nicht; das ist der Eintrag der Fehlerliste „Regel geändert, alter Wortlaut blieb stehen“ (Zeile 114).

9. **Teile des Bauplans D sind still weggefallen:** „Messwerte mit *Prüfrunden* und *Helferaufträgen nach Modell*“ und der Messwert „Folgefunde“ (`docs/entwurf/2026-12-02-werkzeug-prs-bauplan.md:36`). Sie stehen weder in `CLAUDE.md:68` noch im BACKLOG (`grep` findet nichts), obwohl der CHANGELOG „Bauplan, Zeile D“ nennt. Vorschlag: umsetzen oder eine BACKLOG-Zeile mit Grund.

## Später

- **Leicht abgeschwächt:**
  - Alt Zeile 125: „Deckt kein Helfer eine Arbeit ab → erweitern oder neu anlegen“. Neu bleibt nur „Neue Helfer“ (`CLAUDE.md:92`).
  - `/weiter` Schritt 8 sagt nicht mehr, „welcher Helfer gerade nichts zu tun hat“.
  - Beim `spieltester` fehlen „nicht bei jeder Kleinigkeit“ und „echte Kinder bleiben die wichtigste Rückmeldung“.
  - `/pruefen:13-14` haben das Datum „(Nutzer, 25.11.2026)“ verloren; es steht nur noch in `STATUS.md:27-28`.
- **Veraltete Verweise:**
  - `BACKLOG.md:490`: „`CLAUDE.md` Punkt 4 und `/textrunde` verweisen darauf“; gemeint ist jetzt `/pruefen` Schritt 2.
  - `BACKLOG.md:524` und `:527` nennen „Immer zuerst Originalfotos“; die Regel heißt jetzt „Immer zuerst freie Originale“ (`CLAUDE.md:25`).
  - Die Meldung in `beleg-waechter.mjs:75` nennt nicht `/pr`, die übrigen Meldungen tun das schon.
- **Wortlaut:** `/pr:16` und `.github/pull_request_template.md:13` sagen „ohne offenen Befund“. `CLAUDE.md:30` sagt „nichts …, was den Merge blockiert oder vorher behoben werden sollte“. „Offen“ kann man auch für Befunde der Art „später“ lesen.
- **Alter Widerspruch (Kein Bestandsschutz):** Laut `CLAUDE.md:89` läuft der `technik-pruefer` nur „nach jedem späten Fund (CI-Vollprüfung oder `test:full`)“. `CLAUDE.md:68` und `/pruefen:16` zählen aber auch Funde in Pflicht-Check und Engine-Schnellprüfung und rote Zwischenstände als spät. Vorschlag: „nach jedem späten Fund (Arbeitsablauf 7)“.
- **Frischer Chat (Frage 4):** Fragen statt mergen, `/pr`, `/nach-merge`, `/sichern`, `/textrunde`, Helfertabelle und Schlussprüfung reichen dafür. Aber `CLAUDE.md:65` nennt `/pruefen` nicht als Weg zum Prüfen. Der Stresslauf „vor jedem PR“ und „rote Läufe aller Commits“ stehen nur in `/pruefen` Schritt 3 und 2. Vorschlag: „4. Prüfen mit `/pruefen`: …“ (etwa 20 Bytes). Dazu der Verweis auf den Entwurfs-PR aus Punkt 6.

## Geprüft und in Ordnung

- Jeder Satz der alten Fassung (220 Zeilen) gegen den Zielort laut Liste, jeweils nachgelesen:
  - die Kurzbefehle `/pr`, `/pruefen`, `/nach-merge`, `/sichern`, `/weiter`, `/vorschau` und `/textrunde`,
  - die Regeln 1 bis 10 im Kopf von `harness.mjs` (der Absatz „Seitenwechsel im Test“ ist vollständig drin),
  - der Kopf von `run.mjs` (`--base`, `--shard`, `QA_DIST`, Zeiten-Dateien),
  - der Einsatzplan („`haiku` nur nach einer Probe“, „nennt die Änderung im nächsten Bericht“),
  - die Haken-Dateien: alle Einzelheiten der alten Tabelle gefunden, darunter 150 s, SIGTERM, `WK_PRIVAT`, `--mirror`, `pushd`, `commit-tree`, `fuser`, `$PPID`, `rulesets`, `update-branch`, `{owner}`, `@-`, `suiten-im-text`, fremde E-Mail-Adressen und die Mindestfrist 3 600 000.
- Die `gh api`-Befehle in `/pr` sind wörtlich gleich wie in der alten Fassung. Stehendes „ok“ (a) bis (c), Vercel-IDs und -Adressen, Lernspeicher und Kompatibilität sind unverändert.
- Mit `comm -23` die Stellen in Backticks alt gegen neu verglichen: Was fehlt, steht als Text in Haken, Skripten oder `package.json`.
- Alle Pfade und Skripte aus `CLAUDE.md` gibt es (`package.json`, Tests, Berichte). Die STATUS-Abschnitte „Helfer beim Einstieg“, „Vorübergehende Modell-Ausnahmen“ und „Neuer Chat: Startnachricht“ sind da, BACKLOG Punkt 26 auch.
- Die Verweise auf Abschnitte von `CLAUDE.md` aus Haken, Kurzbefehlen, Tests und PR-Vorlage zeigen alle auf vorhandene Abschnitte. Die Schritt-Nummern stimmen: `/pr` 3, 5 und 7, `/pruefen` 2, 3 und 7, `/nach-merge` 2, 4 und 6, `/weiter` 3 und 8.
- Größe nachgezählt: 53 319 → 26 865 Bytes (50,4 %), 220 → 159 Zeilen.

## Nicht geprüft

- Den Endpunkt `…/ccr/ready_for_review` und ob GitHub einen Entwurf über REST mergt: Ein Aufruf hätte PR #145 verändert.
- `pnpm test`, CI-Läufe, Vercel: nicht Teil des Auftrags.
- Ob die Regel „Neue Regel nur mit Prüfung“ wörtlich so freigegeben wurde: Der Bauplan D (Zeile 16 und 36) nennt sie, das Gespräch vom 02.12.2026 kenne ich nicht.

## Was sich noch kürzen ließe (Frage 5)

1. **Adressen nur in STATUS:** Die Adressen in `CLAUDE.md:155` stehen fast gleich in `STATUS.md:46-48`. Ein Verweis auf STATUS „Adressen“ spart etwa 330 Bytes; kein Test liest die Adressen (`grep` in tests, scripts und .claude findet nichts).
2. **„Wo was liegt“ kürzer:** nur noch die nicht offensichtlichen Zeilen behalten (Katalog und Fotos, „Altstände wachsen nur“, `antworten-stand.mjs` vor dem Merge, `b53f75f`). Spart etwa 550 Bytes.
3. **Zwei Regeln zusammenlegen:** „Neue Regel nur mit Prüfung“ in „Fehler nur einmal“ aufgehen lassen und dabei Punkt 2 lösen. Spart etwa 200 Bytes.

Davon rate ich ab: die Haken-Tabelle kürzen. Ihre Spalte „Kurz“ enthält Regeln für Claude selbst (nach Auto-Merge nicht mehr pushen; trotz rotem Lauf merged nur der Nutzer).

## Ideen

1. **Test für Verweise in `tests/unterlagen.test.mjs`:**
   - Jeder Verweis der Form „`CLAUDE.md`, ‚X‘“ in `.claude/`, `tests/`, `scripts/` und `BACKLOG.md` muss eine Überschrift oder einen fetten Regelnamen in `CLAUDE.md` treffen.
   - Jeder Verweis „`/<kurzbefehl>`, Schritt N“ muss ein Schritt N in dieser Datei sein.
   - Gegen den Eintrag der Fehlerliste „alter Wortlaut blieb stehen“ (zweimal), hier wieder bei `technik-pruefer.md:9` und `BACKLOG.md:524`. Kosten: ein Test, unter 1 s.
2. **Suche nach doppelten Regelsätzen:** Gleiche Wortfolgen ab etwa 12 Wörtern dürfen nicht zugleich in `CLAUDE.md`, Kurzbefehlen, Anleitungen und Fehlerliste stehen. Das setzt „an genau einem Ort“ durch und fängt Abweichungen wie /sichern gegen `CLAUDE.md` (Punkt 1). Das Risiko sind Fehlalarme; darum zuerst nur als Hinweis.

## Für meine Anleitung

1. Punkt 3, „Wird eine Unterlage gekürzt …“: Der alte Stand ist `origin/test-live`, nicht der Vorgänger-Commit, wenn die Kürzung über mehrere Commits geht (hier änderte schon Schritt 1 `CLAUDE.md`). Dazu nach den Kennwörtern jeder geänderten Regel auch in Dateien suchen, die der PR nicht anfasst (so fiel `/sichern` Schritt 4 auf).
2. Punkt 3 ergänzen: Bei einer Kürzung auch die neuen Regeln an den Zielorten suchen (`git diff origin/test-live...HEAD -- .claude/skills`, nur hinzugefügte Sätze) und prüfen, ob die Liste alt → neu sie als „neu“ führt. So wäre der Entwurfs-PR in `/pr` gleich aufgefallen.

## Was daraus wurde

| Befund oder Vorschlag | Entscheidung |
|---|---|
| Vor dem Merge 1: Ideen des Nutzers (`/sichern` gegen `CLAUDE.md`) | behoben: `/sichern`, Schritt 4, verweist auf `CLAUDE.md`, „Übergabe beim Chatwechsel“ |
| Vor dem Merge 2: Fehlerliste, Zeile 6 | behoben wie vorgeschlagen |
| Vor dem Merge 3: Abgleich der Anleitungen am Phasenende | behoben: in der Anleitung des `technik-pruefer`, Punkt 3, und in `/pruefen`, Schritt 7 |
| Vor dem Merge 4: Umgehungen eines Hakens | behoben: „nicht in den laufenden PR“ steht wieder im Abschnitt „Haken“ |
| Vor dem Merge 5: `/pruefen`, Schritt 2, „vor dem Commit“ | behoben: nur noch bei geänderter `full`-Suite und Engine-Sonderverhalten, wie früher, mit Datum 25.11.2026 |
| Vor dem Merge 6: Entwurfs-PR | behoben: `ready_for_review` und `convert_to_draft` an PR #145 ausprobiert (Antworten `{"draft":false}` und `{"draft":true}`), in `/pr`, Schritt 1, mit Ersatzweg; Verweis in `CLAUDE.md`, Arbeitsablauf 3 |
| Vor dem Merge 7: Liste alt → neu unvollständig | behoben: Zeilen für Ideen des Nutzers, CHANGELOG-Deckel, Ideen mit Nutzen, Entwurfs-PR, `/pruefen`, Nachprüfung und den Abgleich am Phasenende |
| Vor dem Merge 7: „wird vorher behoben und nachgeprüft“ | zurück zum alten Sinn: nachgeprüft wird nach blockierenden Funden |
| Vor dem Merge 8: alter Wortlaut in der Anleitung des `technik-pruefer` | behoben (Datum in Klammern statt „Wunsch des Nutzers“) |
| Vor dem Merge 9: Messwerte aus dem Bauplan | bleibt so: Die schlanke Fassung vom 07.12.2026 streicht sie (Bauplan, Zeile D „schlank“: „neue Messwerte und ein Berichts-Archiv entfallen“); in der Liste vermerkt |
| Später: leicht abgeschwächt (Neue Helfer, `/weiter`, `spieltester`, Datum in `/pruefen`) | alle vier wiederhergestellt |
| Später: veraltete Verweise (Prüfwahl und „Immer zuerst Originalfotos“ im BACKLOG, Meldung des Beleg-Wächters) | behoben |
| Später: „ohne offenen Befund“ | behoben: `/pr`, Schritt 7, und PR-Vorlage nehmen den Wortlaut aus `CLAUDE.md` |
| Später: später Fund im Satz „Helfer müssen laufen“ | behoben: „nach jedem späten Fund (Arbeitsablauf 7)“ |
| Später: frischer Chat, `/pruefen` in Arbeitsablauf 4 | behoben |
| Kürzen 1 bis 3 | nicht übernommen: Die Hälfte ist erreicht. Adressen und „Wo was liegt“ braucht ein frischer Chat ohne Umweg; die zwei Regeln sagen Verschiedenes (wann ein Eintrag kommt, wie ein Gegenmittel aussieht) |
| Idee 1: Test für Verweise auf Abschnitte und Schritte | BACKLOG, Technik, zusammen mit „Verweise auf Helfer-Punkte“ als „Verweise als Test“ |
| Idee 2: doppelte Regelsätze suchen | nicht übernommen: viele Fehlalarme zu erwarten; Idee 1 fängt den häufigsten Fall |
| Für meine Anleitung 1 | übernommen in `.claude/agents/technik-pruefer.md`: „über mehrere Commits `origin/test-live`“ (Wortlaut seit der [Nachprüfung](2026-12-08-werkzeug-d-technik-nachpruefung.md)) |
| Für meine Anleitung 2 | übernommen in `.claude/agents/technik-pruefer.md`: „die neuen Regeln an den Zielorten suchen“ |
