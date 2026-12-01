# Zweite Nachprüfung Schriften-PR, Korrektur `3ba7817..181bbb3` (Kopf inzwischen `8539bff`)

Stand: 01.12.2026. Bericht des `schluss-pruefer` (fable/high) zur Korrektur nach der [ersten Nachprüfung](2026-12-01-schriften-schlusspruefung-nachpruefung.md). Einordnung von Claude am Ende.

## 1. Ergebnis

Bereit mit kleinen Punkten: nichts blockiert, aber N1 und N2 solltest du erledigen, **bevor** `pnpm run check` als Beleg-Lauf startet (N2 ändert `tests/browser/umbruch.mjs`). W2 bleibt offen, der Firefox-Lauf lief um 12:54 UTC noch.

## 2. Befunde

### Blockierend

Keine.

### Vor dem Merge beheben

**N1 – PR-Text, Abschnitt „Prüfungen“ ist nicht berichtigt, die Einordnung sagt aber „W3 angenommen: PR-Text berichtigt“.**
- Datei: PR-Text im Scratchpad (`pr-schriften-text.md`).
- **Zeile 62** nennt weiter „Voll-Suiten, deren Testcode sich mit dem Messbaustein geändert hat (`home`, `home-visits`, `core`, `offline-resilience`)“. Das ist die Liste, die W3 bemängelt hat. Der Lauf heißt dort auch nicht Probelauf (Protokoll: `7110634+geändert`, `commitAmEnde 53a28c2`).
- **Zeile 63** nennt `home-visits` und lässt `offline-resilience` aus. Der geplante Befehl (`STATUS.md:39`) ist `core offline-cold-full journeys home engine-journeys offline-resilience`.
- Es fehlt eine Zeile für den geplanten Firefox-Lauf der drei Umbruch-Suiten und für `engine-journeys` in Firefox (W2).
- Zeile 33 (`history-learning`) und K5 sind berichtigt.

**N2 – Die Tipps der Stufen 2 und 3 werden zugeklappt gemessen.**
- **Ursache:** `app/journey-inquiry.tsx:13` gibt dem Tipp `key={c.id+'-hint-'+level}`. Beim Stufenwechsel entsteht er neu und ist zu. `alleSeiten` klappt nur vor der Hauptmessung auf (`tests/browser/umbruch.mjs:251`), nicht nach `zustand.tun` (Zeilen 257 bis 263).
- **Beleg (eigene Probe, Chromium):** Nach dem Klick war in jedem Fall keiner der 160 Tipps offen.
- **Folge:** 160 Tipptexte bleiben ungemessen, darunter „Handlungsmöglichkeiten“ (22 Buchstaben) und „Bildschirmdarstellung“ (21). Kommentar, CHANGELOG und PR-Text sagen „mit den Aufgaben aller drei Denkstufen“, und der Kommentar nennt unter „Nicht gemessen“ nur die Rückmeldungen. Das ist die neue Lehre „Alle X“ im Kleinen.
- **Heute harmlos:** Mit aufgeklappten Tipps fand die Probe bei 320, 340 und 390 px groß und 360 px normal keinen Wortbruch und keinen Überlauf.
- **Vorschlag (in Chromium geprobt, nicht in Firefox und WebKit):** nach `await zustand.tun(page);` dieselbe Zeile wie 251, mit `zustand.auswahl`. Mindestens gehört der Punkt in den Kommentar der Suite.

**N3 – Zwei rote Zeilen von `umbruch-reisen` im Protokoll fehlen in der Liste.**
- **Beleg:** `.qa-output/browser/zeiten-verlauf.jsonl`, 12:33:42 UTC Chromium und 12:36:00 UTC Firefox, beide `3ba7817+geändert`, `bestanden: false`.
- **Was die Berichte zeigen:** In `.qa-output/browser/<engine>/umbruch-reisen/bericht.json` steht bei Chromium und WebKit „höchstens 90“, bei Firefox „höchstens 150“. Die Grenze ging also 60 → 90 → 150.
- **Folge:** Die eingecheckte Fassung lief nur in Firefox. Chromium belegt die Prüfkette auf dem Kopf, WebKit erst die Engine-Schnellprüfung.
- **Vorschlag:** In Einordnung und PR-Text ehrlich schreiben, dass die Grenze zweimal nach einem roten Lauf angehoben wurde.
- Die Zählwerte stimmen mit den Berichten überein (86/73/0/0, 138/112/0/0, 2/1/0/0, je „96 Reiseseiten“).

### Kleinigkeiten

- **K1 – `CLAUDE.md`, Kartenregel: „rund 2,5 Minuten“ stimmt nicht mehr.** Mit der längeren Reisen-Suite sind es in Firefox 63 + 65 + 60 s, also gut 3 Minuten.
- **K2 – Der neue Firefox-Schritt fehlt an zwei Stellen:** `.claude/skills/textrunde/SKILL.md:37` und die Einbau-Schritte für Fleisch-Paket 2 in `STATUS.md`.
- **K3 – Die Lehre „Alle X“ gilt auch für `umbruch-karten`.** Dass Kartenfragen nur auf der Anfangsstufe und nicht nach einer Antwort gemessen werden, steht nur in `BACKLOG.md:259`, nicht im Kommentar der Suite und nicht unter „Nicht gedeckt“ in `.claude/agents/design-pruefer.md:19`.
- **K4 – Falsche Begründung ohne Verweis.** `docs/entwurf/2026-12-01-schriften-technik-spaete-funde.md:159` („80 statt 96“ wegen der Übersichten) bleibt stehen; ein Nachtragssatz dort verhindert, dass sie wieder abgeschrieben wird.

## Antworten auf die vier Punkte

1. **Die Suite misst, was sie sagt, mit der Ausnahme N2.** Der Klick speichert `chapter:<index>:level`, `data-task-level` wechselt im selben Durchgang. Gegenprobe bei 260 px normal: `umbruchZahlen(page, '.journey-task')` meldet „Umlaufgeschwindigkeit“ (`planet/5`, Stufe 3), „auseinanderdriftenden“ (`inside/4`, Stufe 2), „Niederschlagsbedingungen“ (`nature/2`, Stufe 2). Kein Übertrag auf spätere Kapitel (jedes öffnete auf Stufe 1; die Suite wartet ohnehin auf `data-task-level="0"`). Betroffen ist nur der Wegwerf-Pass des Testfensters. Abschlussseiten: Wartebedingung reicht, Tipp wird aufgeklappt. Die alte Gegenprobe „Landschaftsformer“ gilt weiter.
2. **Die Grenze 150 bei 340 px ist vertretbar.** Bei 340 px groß stehen alle 72 Trennungen (Chromium, ohne Abschlussseiten) in Antwortknöpfen; bei 320 px 83 von 85, die zwei übrigen in Kapiteltiteln (`app/kern/kern.css:252-254`). Schwächen: nach roten Läufen angepasst, Firefox hat nur 38 Wörter Luft; ein schmaler Übergriff mit weniger als rund 75 zusätzlichen Trennungen bliebe in Chromium unter 150. Schärfer: Trennungen außerhalb von `.quiz-answer` eigens zählen (Idee 1).
3. **Sätze mit Zahl oder Suitenname** stimmen (CHANGELOG, Kommentar, Anleitung, Fehlerliste, PR-Text Zeilen 19, 29, 30, 35), außer N1, K1 und „aller drei Denkstufen“ wegen N2. Alle Suitennamen stehen in `tests/browser/suites.mjs`.
4. **Neue Widersprüche:** N1, K2, K3, K4.

## 3. Fragen

1. **Waren die roten Läufe von 12:33 und 12:36 UTC wirklich nur die Grenze?** Die Berichte sind überschrieben.
2. **W2 offen.** `engine-journeys` in Firefox lief um 12:54 UTC noch, bei 15:37 min und damit über den Punkt des ersten Abbruchs (513 s) hinaus. Die Commits `181bbb3` und `8539bff` fielen in den Lauf; er bleibt ein Probelauf, der Beleg ist die Vollprüfung auf GitHub.

## 4. Geprüft und in Ordnung

- Diff `3ba7817..181bbb3` ganz gelesen, dazu `8539bff`; `umbruch.mjs` vollständig mit `app/journey-inquiry.tsx`, `app/learning-journeys.tsx`, `app/journey-routing.mjs` und den Trennregeln im CSS.
- Eigene Probe: Chromium, 48 s, 12:51:08 bis 12:51:56 UTC, eigener Vorschau-Server, danach beendet; auf `dist/` vom Stand `53a28c2` (App bis auf einen CSS-Kommentar gleich dem Kopf); lief neben dem Firefox-Probelauf.
- `tests/browser-suites.test.mjs` 15/15 grün, ESLint sauber, `git diff --check` sauber. Der Wächter für lange Prüfungen lässt den Firefox-Befehl mit drei Suiten durch und hält den großen Befehl an. Autor und Committer richtig, keine Modellnamen. Pass, IDs, Links, Inhalte unberührt. Arbeitsordner sauber.

## 5. Nicht geprüft

Keine eigenen Messungen in Firefox und WebKit (Vorschlag zu N2 nur in Chromium geprobt); W2 und alle Läufe auf dem Kopf; Platzhalter im PR-Text; Fleisch-Paket-2-Unterlage nur überflogen; Zusammenführen mit `test-live` nicht geprobt.

## Ideen

1. **Trennungen in `alleSeiten` getrennt zählen, in Antwortknöpfen und außerhalb.** Anlass: Die Grenze stieg zweimal nach einem roten Lauf. Eine Grenze von etwa 10 außerhalb der Knöpfe finge jeden Übergriff auf Fließtext und bliebe stabil, wenn Antworttexte wachsen. Für `umbruch-karten` nachmessen.
2. **`run.mjs` schreibt bei roten Suiten die erste Fehlerzeile mit ins Protokoll** (Feld `fehler` je Suite in `zeiten-verlauf.jsonl`). Anlass: zweimal rote Zeilen ohne Ursache (W2, N3), weil der nächste Lauf `bericht.json` überschreibt.

## Für meine Anleitung

1. Bei Suiten mit Zustandswechsel prüfen, ob Aufklappbares danach neu entsteht und wieder zu ist (React-`key` am `details`; Mini-Probe zählt `details[open]`).
2. `.qa-output/browser/<engine>/<suite>/bericht.json` zeigt Zählwerte und Grenze des letzten Laufs je Engine; eine eigene Probe geht mit `QA_PORT=<frei> node tests/browser/preview-server.mjs` und den importierten Bausteinen der Suite (`node --import scripts/test-runtime.mjs`), das Zeitfenster gehört in den Bericht.

## Einordnung (Claude)

- **N1 angenommen.** Der Abschnitt „Prüfungen“ im PR-Text ist neu geschrieben: Probeläufe heißen Probeläufe, mit Stand. Die Liste der großen Suiten stimmt mit dem Befehl in `STATUS.md` überein (`offline-resilience` statt `home-visits`). Eigene Zeilen gibt es für den Firefox-Lauf der drei Umbruch-Suiten und für `engine-journeys` in Firefox.
- **N2 angenommen und behoben.** `alleSeiten` klappt nach jedem `zustand.tun` die `details` unter `zustand.auswahl` wieder auf. Der Tipp liegt in `.journey-task` (`app/journey-inquiry.tsx`), wird also mitgemessen. Kommentar der Suite, CHANGELOG und PR-Text sagen jetzt „mit aufgeklapptem Tipp“. Neu gemessen in Chromium, Firefox und WebKit, Ergebnis unten.
- **N3 angenommen.** PR-Text und (nach der dritten Nachprüfung, A) CHANGELOG sagen offen, dass die Grenze bei 340 px zweimal nach einem roten Lauf stieg: 60, dann 90, dann 150.
- **Frage 1:** Ja, beide roten Läufe scheiterten nur an der Grenze. Chromium um 12:33 UTC zählte 73 bei höchstens 60, Firefox um 12:36 UTC 112 bei höchstens 90. Wortbrüche oder Überlauf gab es nicht; das sah Claude damals in der Ausgabe.
- **Frage 2 (W2):** `engine-journeys` in Firefox war grün: 1161,5 s, fertig 12:57:52 UTC, Probelauf auf `3ba7817+geändert`. Der rote erste Lauf (513 s) ließ sich nicht wiederholen. Seine Ursache bleibt unbekannt, weil das `finally` sie verdeckt (K6 im BACKLOG, Nachtrag dort). Der Beleg ist die Vollprüfung auf GitHub.
- **K1 bis K4 angenommen.**
  - K1: `CLAUDE.md` sagt „gut 3 Minuten“.
  - K2: Der Firefox-Schritt steht in `/textrunde` Schritt 7 und in den Einbau-Schritten von Fleisch-Paket 2 in `STATUS.md`.
  - K3: Der Kommentar von `umbruch-karten` nennt unter „Nicht gemessen“ die Karte nach einer Antwort sowie Profi und Experte. Beim `design-pruefer` stehen beide unter „Nicht gedeckt“.
  - K4: Nachtrag im Bericht zu den späten Funden.
- **Ideen 1 und 2** stehen im BACKLOG (Technik und Prüfung, bei K6). Idee 1 ist die bessere Grenze. Sie kommt nicht mehr in diesen PR, weil sie die Messung umbaut und neu geprüft werden müsste.
- **Für meine Anleitung 1 und 2** stehen in `.claude/agents/schluss-pruefer.md` (Prüfliste 9, Vorgehen 4). Die Lehre „Zustandswechsel macht Aufklappbares wieder zu“ ergänzt in `docs/fehler-nicht-wiederholen.md` die Lehre „Alle X“.
