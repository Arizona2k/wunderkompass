# Nachprüfung Schriften-PR, Korrekturen `a605855..8d73da0`

Stand: 01.12.2026. Bericht des `schluss-pruefer` (fable/high), Nachprüfung der Korrekturen seit der ersten Schlussprüfung ([Bericht](2026-12-01-schriften-schlusspruefung.md)). Einordnung von Claude am Ende.

## 1. Ergebnis

Bereit mit kleinen Punkten: nichts blockiert, aber `umbruch-reisen` prüft weniger, als PR-Text und Anleitungen sagen, und ein roter Firefox-Lauf im Protokoll ist nicht erklärt.

Ich habe keine Browser gestartet und nichts geändert. Gelaufen sind nur der Unit-Test `tests/browser-suites.test.mjs` (15/15 grün), ESLint über die geänderten Skripte (sauber) und `git diff --check` (sauber).

## 2. Befunde

### Blockierend

Keine.

### Wichtig (vor dem Merge beheben oder im Text richtigstellen)

**W1 – `umbruch-reisen` misst je Kapitel nur die Stufe „Entdecken“ und keine der 16 Abschlussseiten.**
- **Stufen:** `app/journey-inquiry.tsx:10` zeigt bei einem neuen Pass nur `c.tasks[0]`. Die Suite (`tests/browser/umbruch.mjs:182-186`) wechselt die Stufe nie. Damit sind 160 von 240 Aufgaben mit ihren Antwortknöpfen und alle Rückmeldungen ungemessen.
- **Abschlussseiten:** `#journeys/<id>/6` („Jetzt bist du der Forscher“, Abschlussfrage, drei Labore) ist eine eigene Seite (`app/journey-routing.mjs:9`, `app/learning-journeys.tsx:64`). Sie fehlt in der Suite.
- **Falsche Begründung im Bericht:** `docs/entwurf/2026-12-01-schriften-technik-spaete-funde.md:159` erklärt „80 statt 96“ mit den 16 Übersichten. Die fehlenden 16 sind die Abschlussseiten.
- **Konkreter Fall:** Die längsten Antwortwörter stehen genau in den ungemessenen Stufen.
  - Stufe 1: höchstens 18 Buchstaben („Baumwurzelwachstum“).
  - Stufe 2: „Niederschlagsbedingungen“ (24, `nature/2`), „auseinanderdriftenden“ (21).
  - Stufe 3: „Umlaufgeschwindigkeit“, „Beleuchtungsansichten“ (21).
  - Abschlussfrage: „Unterwasserpflanzen“ (19).
- **Warum das zählt:** Diese Antworten haben `overflow-wrap:anywhere` (`.quiz-answer>span` in `app/globals.css`, `.journey-task` in `app/journeys.css`). Silbentrennung gibt es nur mit großer Schrift (`app/kern/kern.css`). Passt ein solches Wort bei 360 px mit normaler Schrift nicht in den Knopf, bricht es ohne Strich, und keine Suite sieht es.
- **Sätze, die zu weit gehen:**
  - PR-Text Zeile 19: „Alle 80 Kapitel gemessen … jetzt 0“.
  - `CLAUDE.md`, Tabelle `test:browser` und Kartenregel.
  - `.claude/agents/design-pruefer.md:19`: Unter „Nicht gedeckt“ fehlen Stufe 2 und 3, Rückmeldungen und Abschlussseiten; „Reiseübersichten“ stimmt so nicht.
  - Kommentar in `app/journeys.css`: „alle 96 Reiseseiten gemessen“.
- **Vorschlag (ohne Browser nicht geprobt):**
  - Je Kapitel die drei Knöpfe in `.journey-levels` durchklicken und `.journey-task` jeweils messen.
  - Die 16 Seiten `journeys/<id>/6` anhängen und auf `.journey-question` warten.
  - Mindestens aber die Sätze oben auf „Kapiteltext und Aufgabe der ersten Stufe“ berichtigen.

**W2 – Roter Firefox-Lauf von `engine-journeys` im Protokoll, der in der Liste der Prüfungen fehlt.**
- **Beleg:** `.qa-output/browser/zeiten-verlauf.jsonl`, fertig 11:13:52 UTC, Stand `7110634+geändert`, 513 s, `bestanden: false`.
- **Meldung:** `page.evaluate: Target page, context or browser has been closed` aus dem `finally` in `tests/browser/journeys.mjs:297` (Log: `(Scratchpad)/ej-firefox.log`).
- **Ursache unbekannt:** Das `finally` verdeckt den ursprünglichen Fehler. Ein Fehlerbild gibt es nicht, die Seite war also schon weg.
- **Folge:** Mit `textAusserhalb` gibt es keinen fertigen Lauf von `engine-journeys` in Firefox oder WebKit. Das ist die Suite, die Fund 2 in WebKit spät fand. Die geplante lokale Liste auf dem Kopf läuft nur in Chromium, der erste ganze Lauf wäre die Vollprüfung auf GitHub.
- **Risiko nach meiner Rechnung klein:** `engine-journeys` nutzt den Baustein nur in „Was ist neu?“. Dort sind alle Zeilenhöhen mindestens 1,36 (`app/kern/kern.css:521-588`). Der Baustein rechnet dort genau wie die Fassung aus `59f7f5e`, die auf GitHub in allen drei Engines grün war.
- **Trotzdem:** Den roten Lauf erklären (siehe Fragen) und im PR-Text lokal nichts „grün in Firefox“ nennen.

**W3 – PR-Text, Abschnitte „Tests“ und „Prüfungen“** (`(Scratchpad)/pr-schriften-text.md`).
- **Zeile 33:** `history-learning` ist keine Suite, sondern eine Hilfsdatei (Fehlerliste, „Plan stützt sich auf eine Prüfung, die es nicht gibt“). `assertTextInsideControls` läuft in `core` (über `article-atlas.mjs`) und in `offline-resilience` (über `historySourceView`).
- **Zeile 62:** Die Liste der Voll-Suiten mit geändertem Testcode stimmt nicht.
  - Es fehlen `engine-journeys` (alle Engines) und `journeys` (über `journey-zoom.mjs`); beide rufen `neuigkeitenAnsicht` und damit `homeTextGeometry` auf.
  - `home-visits` ruft den Baustein gar nicht auf.
- **Beleg des Laufs in Zeile 62:** Das Protokoll zeigt `commit: 7110634+geändert` und `commitAmEnde: 53a28c2`; während des Laufs fielen zwei Commits. Er belegt den Kopf formal nicht. So hinschreiben, „grün“ erst mit den Läufen auf dem Kopf.
- **`offline-resilience`:** Steht nicht in der geplanten Liste auf dem Kopf. Ihr Beleg ist dann nur die Vollprüfung auf GitHub; auch das benennen.

### Kleinigkeiten

- **K1 – Fehlerliste widerspricht sich** (`docs/fehler-nicht-wiederholen.md`).
  - Zeile 32 nennt `umbruch-karten` noch „Vollprüfung … läuft mit `core` und `offline-cold-full`“.
  - Zeile 39 sagt noch, die Pass-Zahlen „ragten aus ihrem Feld“. Zeile 38 nennt das eine Fehlmessung.
- **K2 – CHANGELOG ungenau** (`CHANGELOG.md`): „`umbruch-reisen`: alle 80 Reisekapitel genauso, dazu 340 px groß“. Reisen haben kein 390 px normal und die Grenze 60 statt 150 (`tests/browser/umbruch.mjs:171-176`). Der PR-Text Zeile 29 nennt die Breiten richtig.
- **K3 – Wartebedingung der Reisen zu schwach** (`tests/browser/umbruch.mjs:185`).
  - `oeffnen` wartet nur auf den Titel. Kapiteltext (116 KB) und Aufgaben (228 KB) laden getrennt nach (`app/learning-journeys.tsx:38,41`).
  - Das erste Kapitel je Fall kann darum gemessen werden, solange noch „Deine Kapitelaufgaben kommen gleich …“ dasteht.
  - Besser auf `[data-chapter-inquiry="<id>:<index>"]` warten. Alle 80 Kapitel haben Aufgaben (nachgezählt); das belegt auch das richtige Kapitel. Nicht im Browser geprobt.
- **K4 – Einordnung in `suites.mjs`** (`tests/browser/suites.mjs:101-104`): Die zwei CI-Suiten stehen mitten im Block „// FULL“ (Zeile 92). Besser direkt unter `umbruch` (Zeile 90).
- **K5 – Kleine Sätze im PR-Text.**
  - Zeile 38 schreibt die Lehren beim `technik-pruefer` Fleisch-Paket 2 zu; sie stammen aus den späten Funden.
  - Zeile 44 („die vorher keine lokale Prüfung zeigte“) reibt sich mit Fund 3 („die Prüfkette fand es parallel“).
- **K6 – BACKLOG:** Das `finally` in `tests/browser/journeys.mjs:297` wirft selbst, wenn die Seite weg ist, und verdeckt den eigentlichen Fehler (siehe W2).

## Antworten auf deine sechs Punkte

**1. `textAusserhalb`: Die Rechnung stimmt.**
- **Zeilenkasten:** CSS verteilt den Zeilenabstand je Inline-Kasten gleich nach oben und unten, auch bei ungleichen Ober- und Unterlängen. `(Rechteckhöhe − Zeile)/2` je Seite ergibt also genau den Zeilenkasten.
- **`line-height: normal`:** `parseFloat` gibt NaN, `Math.max` bleibt NaN, der Vergleich ist falsch, der Abzug 0. Es zählt der ganze Kasten.
- **Untergrenze 1,3:** Bei engerer Zeile wird der Kasten zu Grundlinie −1,065 bis +0,235 em, also die gemessene Tinte (1,00 und 0,24). Beispiel: Zeilenhöhe 1,0 in einem 16 px hohen Knopf meldet 2,4 px oben und unten.
- **Überschriftenschrift:** Bricolage hat nur 1,20 em Inhaltshöhe (`app/kern/kern.css:111-112`). Dort ist der Abzug immer 0, also streng wie früher.
- **Kann nichts Neues fälschlich melden:** Der Baustein meldet nur eine Teilmenge der alten strengen Messung. Gegenüber der Fassung aus `59f7f5e` ist er nur bei Zeilenhöhen unter 1,3 strenger.
- **Was er verschluckt:** senkrecht höchstens den reservierten Platz der Textschrift (bis 0,155 em je Seite) plus 1 px.
  - Flacher Knopf, `overflow:hidden` und mehrzeiliger Text (ein Rechteck je Zeile) werden gemeldet.
  - Waagerecht ist nichts geändert.
- **Grenze der Annahme:** Die 1,3 sind auf die Tinte von Andika abgestimmt. Bei einem Wechsel der Textschrift neu messen.
- **In sich geschlossen:** ja, nur DOM-Globale, keine Importe oder äußeren Variablen.

**2. `umbruch-karten` und `umbruch-reisen`.**
- **Karten:** alle 204, sechs davon mit geöffnetem Einstieg, keine doppelten Titel.
- **Reisen:** alle 80 Kapitel. Kein Titel steckt im Titel des Nachbarkapitels, das Warten greift also nicht zu früh. Einschränkungen siehe W1 und K3.
- **Funde werden gemeldet:** Sie werden gesammelt und am Ende geprüft. Die Gegenprobe steht im Protokoll (Build von 10:22 UTC, rot nach 10 s).
- **Wächter:** Der Unit-Test hält die Liste des CI-Satzes fest.
- **Laufzeit vertretbar:**
  - Chromium in der Prüfkette 36 und 10 s.
  - Firefox 65 und 16 s, WebKit 73 und 16 s.
  - Auf GitHub brauchte der Pflicht-Check zuletzt 10 von 20 Minuten, die Engine-Schnellprüfung 7 von 35.

**3. Pass-Zahlen.**
- Die Regel `.pass-body .passport-stats>div` ab 700 px ist wieder zeichengleich mit `origin/test-live` (`padding:0`), der Kommentar ist weg.
- Es fehlt nichts: Bei 24 px und Zeilenhöhe 1,4 liegt die Tinte 2,8 px unter dem oberen und 1,1 px über dem unteren Zeilenrand.
- Die übrigen Unterschiede der Datei zu `test-live` sind gewollt (Sprungknöpfe, Laufweite, Gewicht).

**4. Welche Suiten die geänderten Stellen decken.**

| Stelle | Suiten | Stand |
|---|---|---|
| `app/journeys.css`, `app/globals.css` (Reisen) | `umbruch-reisen`, `journey-transfer`, `reise-kapitel` (CI); `journeys`, `engine-journeys` (voll) | CI-Teil in der laufenden Prüfkette bisher grün; `journeys` und `engine-journeys` geplant in Chromium, Firefox und WebKit erst auf GitHub |
| `app/pass-atlas.css` | `pass-atlas` (CI, drei Engines), `core` | `pass-atlas` in der laufenden Prüfkette grün; in drei Engines nur auf `7110634+geändert` |
| `textAusserhalb` | `pass-atlas`, `core`, `home`, `offline-resilience`, `engine-journeys`, `journeys` | `offline-resilience` nicht in der Liste auf dem Kopf; `engine-journeys` in Firefox und WebKit siehe W2 |
| `umbruch.mjs`, `suites.mjs` | `umbruch`, `umbruch-karten`, `umbruch-reisen` | in der laufenden Prüfkette auf `53a28c2` alle drei grün in Chromium (Stand 13:29 Uhr deutscher Zeit, Kette noch nicht fertig) |

**5. PR-Text gegen Diff.**
- Abweichungen: W1, W3, K2, K5.
- „Späte Funde“ stimmt mit den Logs von Lauf 46623126008 überein:
  - `journeys`, `engine-journeys` und `journey-transfer` rot wegen des Überlaufs.
  - `home` in Chromium rot wegen der Startfrage.
  - `engine-journeys` in WebKit rot wegen der Datumszeilen in „Was ist neu?“.
  - Exporte rot im Pflicht-Check.
- Lauf 46630779509 auf `59f7f5e` ist in allen zehn Jobs grün.
- Die Messwerte stimmen: 6 + 4 + 7 + 4 + 2 = 23.
- Die Laufzeiten stimmen mit dem Protokoll überein.

**6. Unterlagen gegen Wirklichkeit.**
- `CLAUDE.md`, `/textrunde` und `technik-pruefer.md` passen zum Code.
- Ausnahmen: W1 (Reichweite der Reisen-Suite, `design-pruefer.md:19`) und K1 (Fehlerliste).
- „Prüft die Prüfkette selbst“ gilt lokal nur für Chromium; Firefox und WebKit kommen erst mit der Engine-Schnellprüfung im PR. Der PR-Text sagt das richtig.

## 3. Fragen

1. **Wurde der Firefox-Lauf von `engine-journeys` (11:05 bis 11:13 UTC) absichtlich beendet, oder ist Firefox abgestürzt?** Wenn das niemand weiß: einmal `node tests/browser/run.mjs --suite full --browser firefox engine-journeys` (rund 15 Minuten) nach der Prüfkette, vor dem Handstart auf GitHub.
2. **Bricht eine Antwort der Stufen 2 und 3 heute wirklich?** Vermutung ohne Beleg, am ehesten „Niederschlagsbedingungen“ (`nature/2`, Stufe „Erklären“) bei 360 px normal. Klären: die Erweiterung aus W1 einmal laufen lassen, oder eine kurze Probe, die bei 320, 360 und 390 px normal die drei Stufen aller 80 Kapitel durchklickt und `umbruchZahlen(page, '.journey-task')` aufruft.

## 4. Geprüft und in Ordnung

- **Diff:** ganz gelesen (App, Tests, Anleitungen, CHANGELOG, Fehlerliste, BACKLOG, STATUS); `umbruch.mjs` und `text-geometry.mjs` vollständig mit Umfeld.
- **Pass, IDs, Links, Inhalte:** unberührt. Die App-Änderung besteht aus drei CSS-Regeln.
- **Aufrufer:** alle Aufrufer von `textAusserhalb`, `homeTextGeometry` und `assertTextInsideControls` verfolgt.
- **Gruppen der Vollprüfung:** `shards.mjs` braucht keine Änderung, CI-Suiten laufen dort in „rest“.
- **Commits:** Autor und Committer aller Commits richtig, keine Modellnamen in den Betreffzeilen.
- **Rundgang-Skripte:** lint-sauber, kein `pkill`, keine persönlichen Daten.
- **Technik-Anleitung:** Die „17 s“ in `technik-pruefer.md` galten für einen Fall; mit vier Fällen sind es heute 36 bis 73 s. Als Rückblick ist der Satz richtig.

## 5. Nicht geprüft

- **Keine eigenen Browser-Messungen** (Auftrag). Die Aussagen zu Maßen stammen aus Code, Protokoll und Rechnung.
- **Kopf ist gewandert:** jetzt `53a28c2` (nur `STATUS.md` und eine Fleisch-Paket-2-Unterlage), nicht geprüft. Nach der Übertrag-Regel belegen Läufe auf `53a28c2` auch `8d73da0`.
- **Fremde Datei im Arbeitsordner:** `docs/entwurf/2026-12-01-fleisch-paket-2-nachpruefung-4-stufen.md` liegt ungesichert dort. Das Protokoll zählt sie nicht als „+geändert“.
- **Laufende Prüfkette:** Solange sie läuft, bitte keine Commits und keine Änderung an versionierten Dateien, sonst steht wieder `commitAmEnde` da.
- **Ergebnisse der Platzhalter:** `CHECK_ERGEBNIS`, `GROSS_ERGEBNIS`, `VOLL_ERGEBNIS`.
- **Rundgang-Bericht und Skripte:** inhaltlich nur überflogen.
- **Zusammenführen mit `test-live`:** nicht geprobt; es gibt keinen offenen PR.

## Ideen

1. **Die drei Umbruch-Suiten nach CSS- oder Textänderungen auch lokal in Firefox laufen lassen.**
   - Befehl: `node tests/browser/run.mjs --suite ci --browser firefox umbruch umbruch-karten umbruch-reisen`, rund 2,5 Minuten.
   - Anlass: Firefox trennt am meisten. Am 01.12. um 09:28 UTC war `umbruch-karten` nur in Firefox rot, Chromium und WebKit grün (Protokoll).
   - Die lokale Kette prüft nur Chromium, und die Engine-Schnellprüfung ist kein Pflicht-Check.
   - Ein Satz in der CSS-Regel in `CLAUDE.md`, oder später als Teil des Beleg-Hakens.
2. Keine weitere.

## Für meine Anleitung

1. **Bei jeder Nachprüfung zuerst das Protokoll auf rote Zeilen lesen.** `zeiten-verlauf.jsonl` seit dem zuletzt geprüften Kopf durchsehen und rote Zeilen gegen die Liste im Auftrag halten; dazu die `*.log`-Dateien im Scratchpad des Auftraggebers. Diesmal fehlte ein roter Firefox-Lauf in der Liste.
2. **Bei „alle X“-Suiten Seiten und Zustände in der App zählen, nicht in der JSON-Liste.** Die Routentabelle zeigte hier `last+1` Seiten je Reise, die Zustände je Seite sind Stufen, Reiter und Rückmeldungen. „Alle 80 Kapitel“ verdeckte 16 Abschlussseiten und zwei von drei Stufen.

## Einordnung (Claude)

- **W1 angenommen, ganz umgesetzt:** `umbruch-reisen` klickt je Kapitel alle drei Denkstufen durch, misst die 16 Abschlussseiten (`journeys/<id>/6`, wartet auf `.journey-question`) und wartet auf Kapiteltext und Aufgaben des richtigen Kapitels (`[data-chapter-inquiry="<id>:<index>"]`, damit auch K3). Ergebnis in Chromium, Firefox und WebKit: auf allen 96 Seiten kein Wortbruch und kein Überlauf, auch nicht bei „Niederschlagsbedingungen“ (Frage 2 damit beantwortet: nein). Getrennt stehende Wörter (320 groß / 340 groß / 360 normal / 390 groß): Chromium 86/73/0/0, Firefox 138/112/0/0, WebKit 2/1/0/0. Die Grenze bei 340 px groß stieg darum von 60 auf 150, mit Grund im Kommentar (unter 380 px trennen Antwortknöpfe mit großer Schrift gewollt, `kern.css`); bei 360 und 390 px bleibt sie bei 60. Nicht gemessen und so im Kommentar: die Rückmeldung nach einer Antwort (720 Zustände je Fall, breite Kästen statt Knöpfe). Die falsche Begründung „80 statt 96“ im Technik-Bericht bleibt dort stehen; richtig ist: Es fehlten die 16 Abschlussseiten.
- **W2:** siehe Nachtrag unten.
- **W3 angenommen:** PR-Text berichtigt (den Abschnitt „Prüfungen“ erst nach der [zweiten Nachprüfung](2026-12-01-schriften-schlusspruefung-nachpruefung-2.md), N1; `history-learning` → `core` über `article-atlas.mjs` und `offline-resilience` über `historySourceView`; Liste der Voll-Suiten mit `journeys`, `engine-journeys` und `offline-resilience`, ohne `home-visits`; der Lauf auf `dist-b3` heißt Probelauf, Beleg erst auf dem Kopf).
- **K1, K2, K4, K5 angenommen.** K6 steht im BACKLOG (Technik und Prüfung).
- **Idee 1 angenommen:** Satz in `CLAUDE.md` (Kartenregel): nach Änderungen an CSS oder Texten die drei Umbruch-Suiten zusätzlich lokal in Firefox. Später kann der Beleg-Haken das prüfen.
- **Für meine Anleitung 1 und 2 übernommen** in `.claude/agents/schluss-pruefer.md`; Vorschlag 2 auch beim `code-pruefer` und als Lehre in `docs/fehler-nicht-wiederholen.md` („Alle X“ aus der Datenliste gezählt).

### Nachtrag W2 (01.12.2026, 13:58 Uhr)

Ein zweiter Lauf von `engine-journeys` in Firefox war grün: 1161,5 s, fertig 12:57:52 UTC. Es war ein Probelauf auf `3ba7817+geändert`; während des Laufs kamen die Commits `181bbb3` und `8539bff`. Der rote erste Lauf (513 s, `7110634+geändert`) ließ sich also nicht wiederholen. Seine Ursache bleibt unbekannt, weil das `finally` in `journeys` sie verdeckt (K6, BACKLOG). Um 12:51 UTC lief daneben die Probe des `schluss-pruefer` mit einem zweiten Browser; der Lauf blieb trotzdem grün. Der Beleg auf dem Kopf ist die Vollprüfung auf GitHub.
