# Werkzeug-PR E, Schritt 5: gekürzte Fehlerliste gegen die alte geprüft

Helfer: `technik-pruefer` (opus / high), 07.12.2026, auf Commit `416679f2` (alter Stand `416679f2^`). Auftrag: Geht bei der Kürzung von `docs/fehler-nicht-wiederholen.md` ein Gegenmittel, ein Test oder ein Verweis verloren? Passt der Deckel? Stehen alte Abschnittsnamen noch anderswo? Bericht unverändert, darunter die Entscheidungen.

## Ergebnis

Bei der Kürzung sind alle 86 Titel und fast alle Gegenmittel erhalten geblieben, der Deckel greift, und die neue Liste geht in einem Lesevorgang ganz durch. Vor dem Merge sollten aber sieben Zeilen nachgebessert werden: Bei zwei Einträgen ist ein Gegenmittel schwächer geworden, ein „Nicht abgedeckt“ ist weggefallen, einige Verweise auf Helfer-Anleitungen fehlen oder zeigen auf den falschen Punkt, und eine Pfadliste stimmt nicht mehr mit `scripts/beleg.mjs` überein.

**Hinweis zum Auftrag:** Den alten Stand bildet `416679f2^` (63 649 Bytes, 86 Einträge). `origin/test-live` hat nur 60 101 Bytes und 84 Einträge, denn die Nachträge aus PR E fehlen dort. Ich habe gegen `416679f2^` verglichen. Das Archiv gleicht ihm Wort für Wort, nur der Kopf und die vier Links nach `../entwurf/` sind anders, und alle vier Links führen zu vorhandenen Dateien.

## Vor dem Merge beheben

Jeder Vorschlag ist gemessen und bleibt unter 1000 Bytes; die Zahl in Klammern ist seine Größe.

**1. „Sichtbare Änderung ohne Design-Prüfung“ (Zeile 42): „Nicht abgedeckt“ ist weggefallen, und „Punkt 1“ ist mehrdeutig.**
- Alt: „… (seine Anleitung, Punkt 1). Nicht abgedeckt: Was „sichtbar“ ist, entscheidet … ein Mensch oder Helfer, kein Skript.“
- Neu: „(Anleitung, Punkt 1). Was „sichtbar“ ist, entscheidet … ein Mensch oder Helfer.“
- Der Satz zum `design-pruefer` steht im `schluss-pruefer` unter Vorgehen Schritt 1, nicht unter Prüfliste Punkt 1 („Kinder verlieren nichts“).
- Vorschlag (453 B): Gegenmittel mit „(Anleitung, Vorgehen Schritt 1)“ und „Nicht abgedeckt: Was „sichtbar“ ist, entscheidet bis zur Prüfwahl nach Diff (Bauplan B2) ein Mensch oder Helfer, kein Skript.“

**2. „Grüner Job, der nichts prüfte“ (Zeile 111): falscher Verweis, schon im alten Text.**
- Dort steht „Anleitung des `schluss-pruefer`, Punkt 1“. Die Logs grüner Jobs („Version:“, „entfällt“, „skipped“, „Cache not found“) stehen aber in Prüfliste Punkt 10 von `.claude/agents/schluss-pruefer.md`.
- Vorschlag: am Ende „Punkt 1“ durch „Punkt 10“ ersetzen.

**3. „Haken auf angenommenen Schreibweisen gebaut“ (Zeile 83): ein Gegenmittel fehlt, ein Verweis behauptet zu viel, die Zählung fehlt.**
- Alt: „(`GH_DEBUG=api` gegen einen harmlosen 404-Pfad, API-Antwort für eine echte SHA ansehen)“.
- Neu: nur noch `GH_DEBUG=api`. Genau die API-Antwort war aber das Gegenmittel gegen den falsch verstandenen `filter=latest`; `GH_DEBUG` zeigt nur Methode und Pfad, nicht die Bedeutung der Antwort.
- Der Satz „Ein echter Fall … nachgefahren (`node scripts/beleg.mjs <sha>`). Anleitungen von `code-pruefer` (Punkt 4) und `schluss-pruefer`“: Den Satz zum Nachfahren gibt es in keiner der beiden Anleitungen. Ich habe nach „echter Fall“, „nachfahren“, `81a1f9d` und `beleg.mjs <sha>` gesucht, ohne Treffer. Schon der alte Text behauptete das.
- Der Fall kam zweimal vor (Code-Prüfung W1/W3, dann Schlussprüfung V1/K1/V4), aber in der Zeile steht kein „zweimal“.
- Vorschlag (910 B): API-Antwort zurück, „zweimal“, Verweis „Anleitungen von `code-pruefer`, Vorgehen Schritt 4, und `schluss-pruefer`, Punkt 10“ nur für die Mutationsprobe; der Satz zum Nachfahren steht als eigenes Gegenmittel in der Zeile.
- Alternative: den Satz zum Nachfahren in Prüfliste Punkt 10 des `schluss-pruefer` aufnehmen.

**4. „CI-Skript nur mit Ersatzprogrammen geprüft“ (Zeile 108): Gegenmittel geschwächt.**
- Alt: „…; dazu eine Gegenprobe mit absichtlichen Fehlern (15, eine Lücke gefunden …)“, dazu der Nachtrag „vor der Gegenprobe dreimal unverändert …“.
- Neu: „vor einer Gegenprobe die Tests dreimal unverändert laufen lassen …“. Die Pflicht zu einer Gegenprobe ist damit weg, es steht nur noch, wie man sie macht, falls man eine macht.
- Vorschlag (572 B): „dazu eine Gegenprobe mit absichtlichen Fehlern (`scripts/gegenprobe.mjs`): vorher die Tests dreimal unverändert laufen lassen, und ein Fehler gilt nur als erkannt, wenn der dafür gedachte Test rot wird.“

**5. „Schließen läuft vor dem Start eines Kindes“ (Zeile 72): Verweis an der falschen Stelle.**
- Alt: „Satz in der Anleitung des `code-pruefer` (Punkt 5). Lehre: Ein Rennen …“.
- Neu: Der Verweis hängt jetzt an der Lehre „Testschritt ohne Warten, gegen einen Build mit dem Fehler geprobt“. Punkt 5 der Prüfliste nennt nur den Ablauf (Layout-Effekt, `history.back()`), nicht die Lehre.
- Vorschlag (641 B): Verweis „(Anleitung des `code-pruefer`, Punkt 5)“ hinter den Satz zum Ablauf.

**6. Weggefallene Verweise auf Tests und Anleitungen (je 25 bis 70 Bytes mehr).**
- „Gefilterte Ausgabe verschluckt den Abbruch“ (Zeile 99): Alt stand „(wie Punkt 7 der Anleitung des `code-pruefer`)“, das fehlt. Am Ende anhängen: „; Anleitung des `code-pruefer`, Punkt 7“.
- „Plan stützt sich auf eine Prüfung, die es nicht gibt“ (Zeile 98): Alt stand „`code-pruefer` und `schluss-pruefer` prüfen das in ihrer Anleitung“, das fehlt.
  - Das wiegt schwerer, als es aussieht: Baupläne in `docs/entwurf/` stehen nicht in `unterlagenDateien()`, und der Text-Wächter prüft nur PR-Texte. Für Pläne sind die beiden Anleitungen also der einzige Schutz.
  - Vorschlag: „… `tests/unterlagen.test.mjs` prüft die Unterlagen, Pläne prüfen `code-pruefer` (Punkt 7) und `schluss-pruefer` (Punkt 4).“
- „Test prüft den Namen, nicht die Wirkung“ (Zeile 101): Bei der Soll-Tabelle für die Einstellungen fehlt jetzt die Testdatei (alt `tests/haken.test.mjs`; die `SOLL`-Tabelle steht dort ab Zeile 1771). Vorschlag: „Einstellungen gegen eine Soll-Tabelle (Ereignis, Matcher, Typ; `tests/haken.test.mjs`)“. Dazu „zweimal“, denn es kam in PR #129 und in A1 vor.
- „Haken liest Git-Pfade aus einem Unterordner“ (Zeile 85): Neu liest es sich, als stünden die `cwd`-Fälle in `tests/gegenproben/haken.mjs`. Alt hieß es `tests/haken.test.mjs`. Vorschlag: „Fälle mit `cwd` im Unterordner in `tests/haken.test.mjs` und der Probenmatrix, Gegenproben in `tests/gegenproben/haken.mjs`“.

**7. „Beleg-Lauf auf einem älteren Commit“ (Zeile 93): Die aufgezählten Pfade stimmen nicht mit dem Code überein.**
- `uebertragbar` (`scripts/beleg.mjs:45-48`) nimmt auch `tests/haken/*.mjs` und `scripts/haken-vergleich.mjs`. In der Zeile steht nur „die Listen der Gegenprobe“.
- Folge: Wer nach der Zeile geht, lässt nach einer Änderung an `tests/haken/umschreibungen.mjs` unnötig Suiten laufen.
- Vorschlag (676 B): „die Listen von Gegenprobe und Probenmatrix (`tests/gegenproben/`, `tests/haken/`, dazu Feste in `UEBERTRAG_DATEIEN`)“.

## Später

- **Zählung uneinheitlich.** Der Kopf (Zeile 7) verlangt „zweimal“ in der Zeile. Bei „Bevorzugter Paketspiegel fällt aus“ steht aber „wieder 02.12.2026“ und bei „Lange Liste nur halb gelesen“ steht „wieder in A2“, jeweils ohne „zweimal“. Dazu kommen die Fälle aus Punkt 3 und Punkt 6 oben.
- **Kleine Verluste:**
  - „Auswahl betroffener Suiten“: Alt hieß es „nur die ganze Prüfkette **auf dem neuen Stand**“, die drei Wörter fehlen jetzt. Bei WebKit fehlt „dort zählt nur der Überlauf“.
  - „Spielnamen …“: „nicht aus Komponenten- oder Dateinamen ableiten“ fehlt. Bei `PAGE_HEADINGS` fehlt die Datei (`app/earth-explorer.tsx`); so wie die Aufzählung jetzt steht, liest es sich, als liege es in `app/kern/bereiche.ts`.
- **Einordnung.**
  - „Fehlendes Leerzeichen macht aus zwei Wörtern ein langes“ (Zeile 39) betrifft Inhalte und einen Inhaltstest, gehört also nach „Texte“, wo `karten-autor` und `kinder-redaktion` suchen.
  - Sonst findet jeder Helfer seinen Abschnitt. `bild-recherche` und `ideen-scout` haben keinen eigenen, das ist in Ordnung.
- **Doppeltes als Vorrat für den Deckel**, ohne dass ein Gegenmittel verloren geht (zusammen rund 0,6 bis 1 kB):
  - „Modellname in nachgetragenem PR-Text“ und „Modellname in Betreffzeilen und Messwerten“ zu einer Zeile (etwa 250 B).
  - „Spieltester traf das falsche Spiel“ und „Spielnamen im Helfer-Auftrag aus dem Gedächtnis“ zu einer Zeile (etwa 200 B).
  - „Kartentext geändert, Exporte vergessen“, „Text oder Aufbau geändert, Tests vergessen“ und „Alte Adresse in einem Test der Vollprüfung“, denn alle drei heißen „alle Betroffenen in einem Durchgang suchen“.
  - „Sicherheitsannahme …“ und „Haken auf angenommenen Schreibweisen“, denn beide heißen „fremdes Werkzeug echt proben“.
- **Der Deckel je Zeile beißt sich mit Zeile 7.** Drei Zeilen sind schon fast voll: 107 (987 B), 97 (951 B) und 62 (918 B). Kommt einer dieser Fehler wieder, kann sein Gegenmittel nicht „in derselben Zeile stärker“ werden. Der Kopf sollte sagen, was dann gilt, etwa „erst den Anlass kürzen, sonst eine zweite Zeile nach Ausfallart“.
- **Kopfregel nicht überall erfüllt.** Mehrere Einträge haben kein Datum oder kein Wort „Gegenmittel“: „Nutzungslimit“, „Vercel-Tageslimit“, „Klick auf etwas, das noch rutscht“, „Fallen, die halb stimmen“, „Gleiche Dinge verschieden gebaut“, „Text oder Aufbau geändert“.
- **Kleiner Wortlaut in den Anleitungen.** Alle Helfer-Anleitungen sagen weiter „(die Datei ist groß)“. Das schadet nicht, ist aber nicht mehr nötig.

## Zum Deckel (Prüfpunkt 4)

- **Größe:** 36 930 Bytes, frei sind noch 3 070. Das reicht für etwa 7 Einträge, denn ein Eintrag hat im Schnitt 409 B.
- **Wie schnell er voll ist:** In PR E allein kamen 3 Einträge dazu, vom 03.12. bis 07.12. wuchs die Liste um gut 11 kB. Voll ist er also in etwa zwei bis drei PRs. Die Einträge sind dann aber schon dicht, „ältere verdichten“ bringt wenig; der Vorrat oben ist darum wichtig.
- **Ist 40 000 Bytes sinnvoll?** Ja. Das Lese-Werkzeug bricht bei 25 000 Tokens ab. Belegt sind 52 520 B gleich 26 340 Tokens (Bericht A1) und 60 101 B gleich 30 156 Tokens (Bericht A2), also rund 2 Bytes je Token und eine Grenze bei etwa 50 kB. 40 kB lassen rund 20 % Luft.
- **Lesbar in einem Durchgang:** Ich habe die neue Liste ohne `allow_large` gelesen, alle 130 Zeilen kamen in einem Vorgang.
- **Der Test selbst:** `fehlerlisteFunde` misst Bytes, nicht Zeichen. Unter einer `## `-Überschrift lässt er nur Zeilen zu, die mit `- **` beginnen; `###`, Folgezeilen und Unterpunkte macht er rot. Der Kopf vor der ersten Überschrift ist frei, nur 1000 B je Zeile gelten. Die festen Fälle decken das ab.

## Zu Prüfpunkt 5 (alte Namen anderswo)

- In `CLAUDE.md`, `STATUS.md`, `BACKLOG.md`, `.claude/` (Anleitungen, Kurzbefehle, Haken), `tests/`, `scripts/`, `.github/`, `docs/haken-proben.md` und `docs/helfer-einsatzplan.md` steht kein alter Abschnittsname mehr, auch kein Anker auf die Liste.
- Diese Titel-Verweise passen alle noch: „Lint vergessen“ im Push-Wächter, „Shell-Fallen in CI-Skripten“ in `tests/ci-systempakete.test.mjs`, „Plan stützt sich …“ in `run.mjs` und `suiten-im-text.mjs`, „Hilfe verspricht …“ in `harness.mjs`, „Während eines laufenden Tests …“ in `lauf-sperre.mjs`, „Beleg-Lauf …“ in `beleg.mjs`, „Fremden Server beendet“ im Prozess-Wächter, „Fokus nach dem Schließen eines Dialogs“, „Test prüft den Namen“, „Grüner Job“ und „Cache-Schlüssel“ im BACKLOG.
- „Texte“ in `/textrunde` gibt es weiter, ebenso die „Übertragsregel“ in `/sichern`.

## Geprüft und in Ordnung

- Alle 86 Titel sind gleich geblieben. Die Backtick-Stellen habe ich alt gegen neu verglichen: Was wegfiel, sind Verlaufsangaben wie SHAs, Laufnummern, Proben-Kennungen und Beispiele. Ausnahmen sind nur die oben gemeldeten Fälle.
- Die genannten Hilfen gibt es alle (in `tests/browser/harness.mjs`: `fokusZurueck`, `dialogSchliessen`, `passSchliessen`, `klickNachRuhe`, `fokusNachAntwort`, `festeTagesentdeckung`; `textAusserhalb` in `text-geometry.mjs` und `ueberlauf` in `umbruch.mjs`; in `befehl-teile.mjs`: `gitOrt`, `suchText`, `VORSATZ`; die Testschritte in `spiel-auswahl`; `SPIELT_PROFI` und die Liste „Nie als Falle“, die Namen der fetten Schriften in `tests/schriften.test.mjs`, `NODE_TEST_CONTEXT`).
- Alle genannten Dateien gibt es. Die Suitennamen kennt `run.mjs --liste` (Exit 0).
- Die Punkte in den Anleitungen stimmen bis auf die Fälle oben: `schluss-pruefer` 4, 5, 9 und 10, `code-pruefer` 4 (Vorgehen und Prüfliste) und 7, `technik-pruefer` 3, `design-pruefer` 10. Die Sätze bei `fakten-pruefer`, `karten-autor`, `stufen-pruefer` und `spieltester` stehen dort.
- Das „Nicht abgedeckt“ zum Cache-Weg im Job durfte wegfallen: `ci-systempakete.sh` meldet den Weg jetzt selbst als `::notice title=Paketcache::`.
- Die Liste wird nicht auf mehrere Dateien verteilt; der Verlauf liegt in einer einzigen Archivdatei.

## Nicht geprüft

- Ob die Unit-Tests mit dem Deckel auf diesem Stand grün sind: Ich habe nichts laufen lassen, weil im Hauptordner die Prüfkette läuft.
- Ob die 7 neuen Gegenproben (`e5-…`) rot werden.

## Ideen

1. **Verweise auf Helfer-Punkte eindeutig machen.** Die Anleitungen haben je zwei nummerierte Listen (Vorgehen und Prüfliste). „Punkt 1“ und „Punkt 4“ waren darum zweimal falsch oder mehrdeutig (Fund 1 und Fund 2). Schreibweise „Prüfliste N“ oder „Vorgehen N“ festlegen. Ein Unit-Test könnte dann prüfen, dass es den Punkt in der genannten Datei gibt. Das kostet wenig.
2. **Vorwarnung vor dem Deckel.** Ab 90 % (36 kB) gibt der Test einen Hinweis aus (`t.diagnostic`), statt erst bei 40 kB mitten in einem PR rot zu werden. Dazu im Kopf ein Satz: Bevor eine Zeile nach dem 07.12. verdichtet wird, muss ihr Verlauf in einem Bericht in `docs/entwurf/` stehen, sonst kommt er ins Archiv.

## Für meine Anleitung

1. Wird eine Unterlage gekürzt, ist der alte Stand der Vorgänger-Commit auf dem Branch, nicht die Basis, wenn der Branch die Datei schon geändert hatte. Hier fehlten auf `origin/test-live` zwei Einträge und 3,5 kB Nachträge. Als Weg: Titel und Backtick-Stellen alt gegen neu mit `comm -23` vergleichen und dann jede verlorene Stelle einzeln werten.
2. Unter Punkt 3 ergänzen: Verweise wie „Anleitung des X, Punkt N“ gegen die richtige Liste prüfen (Vorgehen oder Prüfliste) und mit `grep` nachsehen, ob der Satz, auf den verwiesen wird, dort wirklich steht, nicht nur, ob es den Punkt gibt.

## Entscheidung (Claude)

- **Vor dem Merge 1 bis 7:** alle übernommen, im Wortlaut der Vorschläge (Werkzeug-PR E, Schritt 6). Beim Fund 3 steht der Satz zum Nachfahren jetzt als eigenes Gegenmittel in der Zeile, der Verweis auf die Anleitungen gilt nur der Mutationsprobe.
- **Später, gleich erledigt:** Zählung („zweimal“ bei Paketspiegel, langer Liste, angenommenen Schreibweisen und dem Test auf den Namen), die kleinen Verluste (Prüfkette „auf dem neuen Stand“, WebKit „dort zählt nur der Überlauf“, Spielnamen nicht aus Komponenten- oder Dateinamen, `PAGE_HEADINGS` mit Datei), „Fehlendes Leerzeichen“ in den Abschnitt „Texte“, Kopfsatz für volle Zeilen, „Gegenmittel:“ in allen Einträgen ohne das Wort. Einträge ohne Datum: Auch das Archiv nennt keins; der Kopf sagt jetzt, dass Grundregeln aus der Zeit vor der Liste keins haben.
- **Später, BACKLOG:** Doppeltes als Vorrat für den Deckel zusammenlegen (vier Paare, rund 0,6 bis 1 kB) kommt zu „Weniger Papier, gleiche Strenge“ (Werkzeug-PR D), dort wird ohnehin verdichtet.
- **Später, nichts tun:** „(die Datei ist groß)“ in den Anleitungen schadet nicht und fällt mit D weg, wenn die Anleitungen ohnehin gekürzt werden.

## Was daraus wurde

| Vorschlag | Entscheidung |
|---|---|
| Vor dem Merge 1 bis 7 | übernommen in `docs/fehler-nicht-wiederholen.md`: „Vorgehen Schritt 1“, „Nicht abgedeckt“, „Punkt 10“, „die API-Antwort für eine echte SHA ansehen“, „dazu eine Gegenprobe mit absichtlichen Fehlern“, „Pläne prüfen“, „und der Probenmatrix“, „dazu feste Dateien in“ |
| Später: Zählung, Verluste, Einordnung, Kopfregel | übernommen in `docs/fehler-nicht-wiederholen.md`: „zweimal, wieder in A2“, „auf dem neuen Stand“, „dort zählt nur der Überlauf“, „nie aus Komponenten- oder Dateinamen ableiten“, „Ist die Zeile voll“ |
| Später: Doppeltes als Vorrat | BACKLOG, „Weniger Papier, gleiche Strenge“ (Werkzeug-PR D) |
| Idee 1 (eindeutige Punkt-Verweise mit Unit-Test) | BACKLOG, „Weniger Papier, gleiche Strenge“: wenn D die Anleitungen kürzt, gleich „Vorgehen N“ und „Prüfliste N“ einführen und den Test dazu bauen |
| Idee 2 (Vorwarnung ab 36 kB, Kopfsatz) | übernommen in `tests/unterlagen.test.mjs`: „FEHLERLISTE_HINWEIS“; in `docs/fehler-nicht-wiederholen.md`: „ab 36 000 Bytes meldet der Test einen Hinweis“ |
| Für meine Anleitung 1 und 2 | übernommen in `.claude/agents/technik-pruefer.md`: „bei einem Commit der Vorgänger-Commit“ (Wortlaut seit der Nachprüfung zu Werkzeug-PR D, 08.12.2026), „in der richtigen Liste nachsehen“ |
