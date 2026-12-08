# Schlussprüfung PR #144, vierte Nachprüfung (dritter später Fund)

Helfer: `schluss-pruefer`, 08.12.2026, 13:01 bis 13:20 Uhr deutscher Zeit. Wortlaut des Helfers; nur diese Zeile und „Was daraus wurde“ sind neu.

Geprüft: `git diff 096e8571..2b787ba6` auf Branch `claude/wunderkompass-weiter-ggbzba`, Kopf `2b787ba6ba67229ccacbfb3917818d377582649c` (am Ende unverändert, kein neuer Commit). Stufe: high. Alle Uhrzeiten in deutscher Zeit.

## 1. Ergebnis

**Bereit mit kleinen Punkten.** Nichts blockiert. Vor dem Merge sind fünf kleine Punkte zu beheben: ein fehlender Lauf, eine nicht erfasste Stelle und drei Textstellen.

## 2. Befunde

### Blockierend

Keine.

### Vor dem Merge beheben

**V1. Ein vierter direkter Klick in den Fuß der Startseite bleibt unerkannt; der Satz in STATUS ist zu sicher.**
- Fundstelle: `/home/user/wunderkompass/tests/browser/kern-huelle.mjs:537` (`await knopf.click();` in der Schleife von `dialogUeberLeiste`). Der dritte Listeneintrag (Zeile 533 bis 535) ist `page.getByRole('contentinfo').getByRole('button', {name: 'Für Eltern', exact: true})`.
- Die Sperrklinke sieht die Stelle nicht, weil das Ziel aus einer Liste kommt. Das gilt auch für die erweiterte Fassung in deiner Arbeitskopie.
- Damit stimmt `/home/user/wunderkompass/STATUS.md:28` nicht: „Klicks in den Fuß der Startseite gehen nur über `klickNachRuhe`“. Dieselbe Überbehauptung stand am 24.11. in `/home/user/wunderkompass/CHANGELOG.md:385` („alle Klicks in den Fuß“), und aus ihr entstand dieser dritte Fund.
- Praktisch ist die Stelle heute ruhig: Davor hat `fuss()` auf derselben Seite schon `klickNachRuhe(eltern)` abgewartet (Zeile 491).
- Vorschlag: Zeile 537 auf `await klickNachRuhe(knopf);` umstellen (der Import ist da; `kern-huelle` läuft in der Prüfkette, die ohnehin noch folgt). Sonst den Satz in STATUS abschwächen und die Grenze „Ziele aus Listen und Schleifen“ im Kommentar der Sperrklinke nennen. Den Umbau habe ich nicht im Browser geprobt.

**V2. `offline-cold-full` lief nicht mit dem neuen Code.**
- Die Suite (Satz `full`, Chromium) führt die geänderte Zeile `/home/user/wunderkompass/tests/browser/offline-cold.mjs:52` auf einem anderen Weg aus (`full: true`, nach Spielplatz und Reisen). Zuletzt lief sie auf `fbfec14a`, vor der Änderung.
- Regel: `CLAUDE.md`, Arbeitsablauf 4 (eine geänderte `full`-Suite läuft vor dem Commit einmal).
- Bitte nach `journeys`: `node tests/browser/run.mjs --suite full offline-cold-full` (rund 4 Minuten).
- Deine Arbeitskopie ändert `offline-cold.mjs` inzwischen noch einmal (`.catch` mit Zustandsaufzeichnung, 13:18). Dann braucht dieser Stand `offline-cold` in Firefox und Chromium und `offline-cold-full` neu.

**V3. PR-Text (`/tmp/claude-0/s/904634017233/scratchpad/pr-text.md`, Stand 13:03): vier Sätze sind zu sicher oder ungenau.**
- Zeile 7: „alle alte Rennen im Test, nicht in der App“ widerspricht Zeile 28 und `STATUS.md:28`. Beim dritten Fund liegt die Ursache in der App (`DiscoveryActivities` mit `fallback={null}`, `/home/user/wunderkompass/app/earth-explorer.tsx:393`) und steht im BACKLOG; laut Bericht kann ein Kind genauso danebentippen.
- Zeile 102: „Alle drei späten Funde sind an der Ursache behoben“ gilt für den dritten nicht. Er ist nur im Test entschärft, und der Verlust ließ sich mit echtem Laden nicht nachstellen (bei dir 0 von 6 und 0 von 12, bei mir 0 von 4), nur mit erzwungenem Verschieben. Dein neuer Kommentar in der Arbeitskopie („gestützt, nicht bewiesen“) trifft es; der PR-Text sollte dasselbe sagen.
- Zeile 102: „Die Vollprüfung … grün“ gilt für `fbfec14a` (Lauf 48041975046). Seitdem änderten sich `offline-cold.mjs` und `audit-ui.mjs`. Bitte den Stand nennen und sagen, welche Läufe das Delta decken.
- Zeilen 60 und 61: „Arbeitskopie gleich dem Kopf“ stimmt so nicht. Das Protokoll sagt `096e8571+geändert`, der Build ist von 12:13:53. Gleich waren die Testdateien; Unterlagen änderten sich danach noch. Genauer: „Testdateien wie im Kopf“.
- Zeile 62 (`journeys`): Der Lauf startete 12:55 auf `096e8571+geändert`, der Commit kam 13:01:19 während des Laufs. Beim Eintragen bitte Startstand, `commitAmEnde` und Bauzeit nennen.
- Zeile 64 kann eingetragen werden: Auf `2b787ba6` sind „Required quality checks“, „Engine-Schnellprüfung (firefox)“ und „Engine-Schnellprüfung (webkit)“ grün (Jobs 147440128603, 147440129239, 147440129126). `offline-cold` lief dort in Chromium 26,6 s, WebKit 35,7 s und 38,3 s, Firefox 30,6 s.

**V4. `BACKLOG.md:430`: „Zum dritten Mal am 08.12.2026 in PR #144“ ist nicht belegt.**
- Für den springenden Fuß gibt es nur einen früheren Fall (24.11.2026, CI-Lauf 45397127026, `kern-huelle`). Es ist der zweite Fall, oder „der dritte späte Fund von PR #144“.

**V5. Die Ausnahme `offline-resilience.mjs` steht auf einer Seite, deren Fuß ebenfalls wandert; der BACKLOG-Eintrag nennt das nicht.**
- Messung auf `#world/topic/animal-polar-bear`, Firefox, 320 px, 13:16 bis 13:17:

  | Netz | Läufe mit Sprung | Sprung |
  |---|---|---|
  | langsam (`NETZ=800`) | 2 von 3 | 269 px nach unten (oben 4012 → 4281), 275 und 291 ms nach „Merken“ |
  | normal | 0 von 3 | keiner |

- Genau in diesem Fenster drückt `/home/user/wunderkompass/tests/browser/offline-resilience.mjs:79` (erster der drei Ausnahme-Klicks, gleich nach „Merken“). Meine Probe wartete davor sogar mit `ready`, also länger als der Test.
- Die Begründung der Ausnahme (festgehaltene Anfrage) gilt nur im nativen Lauf aus `journeys`. Die Suite `offline-resilience` (Satz `full`, drei Engines) hält beim ersten Klick nichts fest.
- `/home/user/wunderkompass/BACKLOG.md:431` nennt als Ausweg „der Platzhalter oben“; der hilft auf der Kartenseite nicht.
- Vor dem Merge reicht der Text: Messung und Kartenseite in den BACKLOG-Eintrag. Der Umbau (`native ? click : klickNachRuhe` für den ersten Klick, Ausnahme dann 2 oder kleiner) kann als nächster Schritt folgen; er braucht `offline-resilience` in drei Engines und `journeys`.
- Nicht gemessen: was den Sprung auslöst, und ob ein Klick dort wirklich verloren geht.

### Später

- **S1. Weitere Lücken der Regel** (`/home/user/wunderkompass/tests/browser-tasten.test.mjs`, `fussKlickStellen`):
  - nicht erkannt: zweite Variable derselben `const`-Anweisung, mehrzeilige Variablen, `page.click('…')`, Hilfsfunktionen wie `tippe(ziel)`, `dblclick`, Name als Regex oder Vorlagen-String, `klickNachBild` im Fuß;
  - mögliche Fehlalarme: Variablennamen gelten dateiweit, `contentinfo` in einem `filter`. Heute gibt es an den echten Dateien keinen Treffer.
- **S2. `FUSS_AUSNAHMEN` zählt nur.** In der Kopie blieben zwei Mutationen grün: Tausch in der Ausnahmedatei (eine Stelle umgestellt, eine neue direkte dazu) und eine wachsende Liste mit neuer Stelle. Der Kommentar sollte sagen, dass die Zahl im Diff nur sinken darf.
- **S3. `journey-zoom` ist keine Suite**, sondern eine Hilfsdatei von `journeys` (`--liste` endet mit Exit 2). Betrifft `BACKLOG.md:431` und den Testkommentar; besser „im nativen Lauf der Suite `journeys`“.
- **S4. Bericht `/home/user/wunderkompass/docs/entwurf/2026-12-08-spieltitel-spaeter-fund-3.md`:**
  - Im Profil des roten Laufs fehlt `serviceworker.txt` ganz; der Bericht schreibt „steht keine Anmeldung“.
  - „Der Rest der Zeile … steht unverändert“ stimmt nicht ganz: „im Spiel“ bei `ready` fiel weg.
- **S5. `CLAUDE.md`, „Seitenwechsel im Test“:** Bei `klickNachRuhe` fehlt der Hinweis auf die neue Sperrklinke; bei `klickNachBild` und `tasteAuf` steht er.

## 3. Fragen

- Wartet `klickNachRuhe` im nativen Lauf von `offline-resilience` wirklich 20 s und scheitert? Das ist aus dem Code gelesen (der Testserver hält `world-photos-*.json` fest, nicht `page.route`), nicht gemessen. Klären ließe es sich mit einer Kopie der Datei mit `klickNachRuhe` im Lauf `journeys`.
- Geht der Lauf `journeys` grün aus? Bis 13:19 stand er noch nicht im Protokoll.

## 4. Geprüft und in Ordnung

- **GitHub:** PR #144 ist offen, Kopf `2b787ba6`. Die drei Jobs auf dem Kopf sind grün, und ihre Logs zeigen echte Läufe (719 Unit-Tests, `offline-cold` in allen drei Engines). `node scripts/beleg.mjs HEAD` meldet den Pflicht-Check für `2b787ba` grün.
- **Rote Läufe je Commit des Branch:** nur `b422dafb`, `a74c82b6` und `096e8571`; alle drei stehen in deiner Liste.
- **Roter Firefox-Lauf:** 60,6 s Dauer bei 58,5 s Frist, der Klick fiel also rund 2 s nach dem Start. Das Profil-Artefakt hat keinen Worker und keinen Cache, aber eine Nutzer-Eingabe. Das passt zur Erklärung.
- **Eigene Nachmessung der Ursache** (Firefox, langsames Netz, 13:08 bis 13:09 und 13:14 bis 13:15):
  - mit `klickNachRuhe` 4 von 4 Klicks nach dem letzten Wachsen der Seite;
  - einfacher Klick 3 von 4 auf einer um 1104 bis 1198 px kürzeren Seite, verloren 0 von 4;
  - mit erzwungenem Verschieben 2 von 2 verloren.
  Das deckt sich mit den Zahlen im Bericht.
- **`audit-ui`, beide Stellen** (allein wie im Runner mit `installiereSeitenwechsel`, Chromium, eigener Server; neu 13:11 bis 13:12 grün nach 45,1 s, alt 13:12 bis 13:13 grün nach 42,3 s): In beiden Ansichten (320 px und 1440 px) treffen beide Klicks `#home`, das Ziel „Für Eltern“ und dieselbe Lage wie vorher (y 443 bei 320 px, 723/724 bei 1440 px). Die Tastaturstelle in Zeile 24 ist unverändert.
- **Sperrklinke:**
  - Gegen `096e8571` meldet sie genau `audit-ui.mjs` 2 und `offline-cold.mjs` 1.
  - Vier Mutationen werden rot: je eine Stelle zurück in `offline-cold` und `audit-ui`, eine Ausnahmestelle umgestellt, Ausnahme gelöscht.
  - Die festen Fälle stimmen. `browser-tasten.test.mjs` läuft einzeln 7 von 7 grün.
- **Fehlerliste, Zeile 58 im Kopf:** Alle Gegenmittel der alten Zeile sind erhalten; 987 Bytes, Datei 39 997 Bytes, `BACKLOG.md:549` stimmt.
- **Suiten:** `offline-cold` (ci, drei Engines), `offline-cold-full` (full, Chromium), `journeys` (full, Chromium; einzige mit `audit-ui`, enthält auch den nativen Lauf von `offlineResilience`), `offline-resilience` (full, drei Engines). Alle Suitennamen im PR-Text sind gültig.
- **Regeln:** kein Modellname im PR-Text und im Diff, `git diff --check` sauber, Autor und Committer Claude. Die Messwerte im CHANGELOG (31 Funde vor dem Merge, 3 späte) passen zur Liste. Pass, IDs und Links sind nicht berührt (nur Tests und Unterlagen).
- **Aufräumen:** Meine Server sind beendet; es läuft nur dein `preview-server` (PID 4259). Ich habe nichts im Repository geändert.

## 5. Nicht geprüft

- **Deine ungesicherte Arbeitskopie** (vier Dateien, geändert 13:14 bis 13:18):
  - `tests/browser-tasten.test.mjs`: die erweiterte `FUSS`-Regel nur mit meiner Regel-Probe angetestet (kein neuer Fehlalarm an den echten Dateien, weiter nur `offline-resilience.mjs` 3);
  - `tests/browser/offline-cold.mjs` (`.catch`), die umgebaute Fehlerliste (jetzt 39 645 Bytes) und `docs/archiv/fehler-verlauf-bis-2026-12-07.md`: nicht geprüft. In der Fehlerliste sind drei Zeilen zusammengelegt; ob dabei jedes Gegenmittel erhalten blieb, braucht einen eigenen Blick.
- Ergebnis von `journeys`, `offline-cold-full` mit neuem Code, die lokale Prüfkette auf dem Kopf.
- Der Bericht des parallelen `technik-pruefer`.
- `auditUiView` nur in Chromium (die Suite ist nur dort vorgesehen).
- Dauer und Funde-Zählung der Messwerte nach dieser Runde.

Eigene Proben und Logs liegen in `/tmp/claude-0/s/904634017233/scratchpad/np4/` (u. a. `/tmp/claude-0/s/904634017233/scratchpad/np4/karte-fuss.mjs`, `/tmp/claude-0/s/904634017233/scratchpad/np4/karte-fuss-ff.log`, `/tmp/claude-0/s/904634017233/scratchpad/np4/audit-neu.log`, `/tmp/claude-0/s/904634017233/scratchpad/np4/audit-alt.log`, `/tmp/claude-0/s/904634017233/scratchpad/np4/regel-probe.log`).

## Ideen

1. **Laufzeit-Wächter statt Schreibweisen raten.** Ein Init-Skript im Runner (wie in `/tmp/claude-0/s/904634017233/scratchpad/probe/klick-nachspielen.mjs`) merkt sich bei jedem `pointerdown` das Ziel und meldet, wenn `pointerup` oder `click` ein anderes trifft. Jeder verpuffte Klick fiele dann sofort mit klarer Meldung auf, in jeder Suite und jeder Schreibweise, statt 58 s später als Frist. Anlass: Die Text-Sperrklinke hat nach zwei Erweiterungen noch Lücken (V1, S1).
2. **Den Platzhalter für `DiscoveryActivities` bald bauen** (`BACKLOG.md:430`) und den Sprung auf der Kartenseite gleich mit ansehen (V5). Das schützt Kinder und Tests zugleich; drei späte Funde hängen an springenden Seiten.

## Für meine Anleitung

1. Bei einer Sperrklinke über Schreibweisen: die echten Selektoren und Namen des geschützten Bereichs aus der App lesen, alle Testdateien breit nach Klicks über Listen, Schleifen und abgeleitete Variablen durchsuchen, und jede Ausnahme an ihrer Seite nachmessen (hier: die Ausnahme liegt auf einer anderen Seite, deren Fuß ebenfalls wandert).
2. Bei Läufen mit `+geändert`: die Änderungszeit der Testdateien gegen die Startzeit des Laufs halten und am Ende `git diff` der Arbeitskopie lesen. Der Auftraggeber änderte hier vier Dateien während der Prüfung; der Bericht muss sagen, welcher Stand geprüft ist.

## Was daraus wurde

- V1: übernommen in `tests/browser/kern-huelle.mjs`: „await klickNachRuhe(knopf)“; die Grenze im Kommentar der Sperrklinke in `tests/browser-tasten.test.mjs`: „Ziele aus Listen und Schleifen“; der Satz in `STATUS.md` ist vorsichtiger: „hält die üblichen Schreibweisen an“. `kern-huelle` läuft in der Prüfkette (Chromium) und in der Engine-Schnellprüfung; Ergebnis im PR-Text.
- V2: folgt nach der Prüfkette: `offline-cold` in Firefox (Chromium und WebKit laufen in der Kette) und `offline-cold-full` auf dem neuen Kopf, dazu der Fehlerweg der neuen Zustandsaufzeichnung einmal mit absichtlich falscher Erwartung; Ergebnis im PR-Text.
- V3: übernommen im PR-Text (Datei außerhalb des Repositorys): „nicht in der App“ und „an der Ursache behoben“ gelten jetzt nur für die ersten beiden Funde, der dritte heißt „im Test entschärft“; die Vollprüfung mit Stand `fbfec14a` und den Läufen für das Delta; „Testdateien wie im Kopf“; `journeys` mit Startstand, `commitAmEnde` und Bauzeit; die CI auf `2b787ba` eingetragen.
- V4: übernommen in `BACKLOG.md`: „Zum zweiten Mal am 08.12.2026“.
- V5: übernommen in `BACKLOG.md`: „auf der Kartenseite“ (Messung, und dass der Platzhalter der Startseite dort nicht hilft; der Umbau für den ersten Klick als nächster Schritt).
- S1: übernommen in `BACKLOG.md`: „`dblclick`“ (Eintrag „Klick-Sperrklinke für weitere Schreibweisen“).
- S2: übernommen in `tests/browser-tasten.test.mjs`: „darf im Diff nur sinken“.
- S3: übernommen in `tests/browser-tasten.test.mjs` und `BACKLOG.md`: „im nativen Lauf der Suite `journeys`“.
- S4: übernommen in `docs/entwurf/2026-12-08-spieltitel-spaeter-fund-3.md`: „Es gibt keine `serviceworker.txt`“, „fiel „im Spiel“ weg“.
- S5: übernommen in `CLAUDE.md`: „Direkte Klicks in den Fuß hält“.
- Frage 1 (wartet `klickNachRuhe` im nativen Lauf wirklich 20 s?): offen, im BACKLOG-Eintrag „Klick in den Fuß bei festgehaltener Anfrage“ als „aus dem Code gelesen, nicht gemessen“ vermerkt. Frage 2 (`journeys`): Ergebnis im PR-Text.
- Idee 1: übernommen in `BACKLOG.md`: „pointerdown“ (als zweite Bauart beim „Klick-Wächter im Runner“).
- Idee 2: übernommen in `BACKLOG.md`: „auf der Eisbär-Karte fällt die Stufe von 269 px weg“ (gebaut in PR #148).
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/schluss-pruefer.md`: „Klicks über Listen, Schleifen und abgeleitete Variablen“, „Änderungszeiten der Testdateien“.
