# Zweite Schluss-Nachprüfung PR #160 (Kartenkopf am Handy), Delta 4a670b7c → ada4c59e

Helfer: `schluss-pruefer` (fable, Stufe high), 15.12.2026, Ende 21:05 Uhr deutscher Zeit. Auftrag: nur den Commit ada4c59e (Korrektur N1 der [ersten Nachprüfung](2026-12-15-kopf-handy-schluss-nachpruefung.md) und Unterlagen) und den PR-Text prüfen, kein neuer Rundumschlag. Bericht wörtlich, danach „Was daraus wurde“.

## Ergebnis

Bereit mit kleinen Punkten: Der Patch behebt N1 richtig, der neue Unit-Test hält den Fall, und nichts im Diff braucht einen neuen Lauf. Offen sind nur die Läufe selbst (Prüfkette, CI und Vollprüfung auf ada4c59e).

## Blockierend

Nichts.

## Vor dem Merge beheben (klein, nur Übertrags-Pfade, kein neuer Lauf nötig)

- **K1 – Widerspruch in meiner Anleitung.** `.claude/agents/schluss-pruefer.md`, Z. 17 (Vorgehen 1) sagt weiter „liest du ihr Log … bis zur Zeile `EXIT`“. Der neue Satz in Z. 20 (Vorgehen 4) sagt „Exit: <Code>“ und „sucht genau diese Schreibweise“.
  - Fall: Wer Vorgehen 1 folgt, wartet weiter auf die großgeschriebene Form; genau das war der Anlass.
  - Vorschlag: In Z. 17 `EXIT` durch „Exit: <Code>“ ersetzen; der Zusatz in Z. 20 kann dann entfallen (Zeile der Fehlerliste „Regel geändert, alter Wortlaut blieb stehen“).
- **K2 – ein Halbsatz im PR-Text, Z. 78:** „seit 4a670b7c neu sind nur die Meldung von `passNeuBeginnen`, ein Unit-Test, Kommentare und Unterlagen“. Geändert ist auch der Wortlaut der Meldung von `passBereit` (`tests/browser/harness.mjs`, Z. 366: „Platzhalter wie „Deine Lernwege kommen gleich …““). Vorschlag: „die Meldungen von `passNeuBeginnen` und `passBereit`“.

## Antworten auf die drei Fragen

**1. N1 ist richtig behoben, und der Test hält den Fall.**
- Der Patch ist genau der vorgeschlagene: `page.evaluate(auswahl => {…}, PASS_PLATZHALTER)`. Die Seitenfunktion liest keine Modulkonstante mehr.
- Gegenprobe in zwei Kopien im Scratchpad, ganze Datei `tests/browser-warten.test.mjs`:

| Stand von `tests/browser/harness.mjs` | Ergebnis |
|---|---|
| aus 4a670b7c | 23 von 24 grün; rot nur der neue Test, mit „Seitenfunktion lief nicht: … "nicht lesbar"“ |
| aus ada4c59e (Kopie und Hauptordner) | 24 von 24 grün |
| Mutation: Argument `, PASS_PLATZHALTER` gestrichen | rot |

- Unter Last: 30 Läufe des neuen Tests, sechs gleichzeitig, 30 grün, je „tests 1“.
- In der laufenden Prüfkette ist er grün (Log Z. 214; `pnpm test` 830 von 830).

**2. Die neuen Sätze und Zahlen stimmen.**
- **Fünf Suiten:** über die Aufrufer gezählt sind es `spiel-auswahl` (1 Stelle), `backup` (3, dazu 1 über `storageFeedbackFlow`), `pass-atlas` (1), `kern-huelle` (1) und `core` (ruft `passDesign` in Z. 47 und 93). Das sind sieben Stellen in fünf Dateien. `--liste` gibt für alle Suitennamen des PR-Texts Exit 0.
- **Platzhalter:** „Deine Lernwege kommen gleich …“ und „Deine Sicherung kommt gleich …“ stehen wörtlich so in `app/earth-explorer.tsx`, Z. 401. Der alte Wortlaut „wird geladen“ und „Lernstand und Fortschritt“ steht an keiner Pass-Stelle mehr.
- **Bytes:** Fehlerliste 17 387; Zeile 35 hat 992 von 1000 Bytes, also nur 8 Bytes Luft; CHANGELOG-Eintrag 2493 von 2500.
- **„Gelaufen auf 4a670b7c“:** Der Beleg steht im Log („Prüfkette grün auf 4a670b7“, Exit 0), mit 829 Unit-Tests und `rueckwege` in Chromium 13,6 s. Auf GitHub sind Pflicht-Check und beide Engine-Jobs auf 4a670b7c in beiden Läufen grün.
- **„Arbeitskopie vor dem Commit 4a670b7c“:** Im Protokoll stehen dazu passend, alle mit `3bb02b5e…+geändert`:
  - zwei Läufe der vier Pass-Suiten in drei Engines, je 12 Suiten grün (Start 19:05:59 und 19:22:40 UTC; die vier umgestellten Dateien wurden zuletzt 19:00:56 geändert);
  - der Stresslauf `rueckwege` mit 150 und 300 ms, drei Engines grün.
- **Vorschau:** Ihr Baum ist der Baum von 4a670b7c (`3bcf8978…`).
- **PR-Text:** Auf GitHub steht dieselbe Fassung wie im Entwurf im Scratchpad, bis auf die Fußzeile. Keine Modellnamen. Z. 79 sagt ehrlich „läuft“ und „folgt“, die Kästchen in Z. 112, 114 und 118 sind offen.
- **Übrige Unterlagen:** STATUS, BACKLOG (v) bis (x), der Archiv-Vermerk in Z. 51, der Nachtrag im Bericht zum späten Fund und „Was daraus wurde“ im Nachprüfbericht stimmen mit dem Diff. Die Zahlen der Drehprobe stehen so in der Ausgabe der Probe im Scratchpad. `git diff --check` ist leer; Autor und Committer sind Claude; keine App-Datei ist berührt.

**3. Vor dem Merge beheben:** nur K1 und K2 oben, beide ohne neuen Lauf.

## Später (BACKLOG, passt zu (x))

- **Der neue Unit-Test deckt nur einen Zweig der Seitenfunktion.** Zwei Mutationen von `tests/browser/harness.mjs` blieben in der Kopie grün:
  - eine falsche Auswahl statt `PASS_PLATZHALTER` (das Ersatz-`document` liefert für jede Auswahl ohne „button“ null Treffer);
  - eine Modulkonstante im Fokus-Zweig (`outerHTML.slice(0, RUHEZEIT)`), weil der Ersatz-Fokus immer `body` ist und der Zweig nie läuft.
- **Vorschlag, geprobt:** drei Zeilen im Test – Fokus auf dem Knopf mit `outerHTML`, zwei Platzhalter für die Auswahl mit `[data-tone="loading"]`, erwartet `"platzhalter":2,"fokus":"<button>Pass neu beginnen</button>"`. Damit sind beide Mutationen rot, der Kopf grün (24 von 24). Lint habe ich darauf nicht laufen lassen. `tests/browser-warten.test.mjs` ist ein Übertrags-Pfad; ob das noch in diesen PR geht oder mit (x) kommt, entscheidet Claude.
- **Nur für die Akte, PR-Text Z. 87:** Der Befehl `--browser all rueckwege` lief ohne Bremsen so nicht. Es waren drei Einzelläufe (Chromium Start 18:44:25 UTC, Firefox und WebKit 18:45:04), `--browser all` war nur der Stresslauf. Der Chromium-Einzellauf begann vor der letzten Änderung an `tests/browser/world-photos.mjs` (18:44:58). Gedeckt ist es trotzdem: Stresslauf danach in drei Engines, Prüfkette und CI auf 4a670b7c.

## Nicht geprüft

- **Läufe auf ada4c59e** sind alle noch offen. Prüfkette: Unit-Tests grün, Browser-Teil lief um 21:05 Uhr noch (2 Suiten fertig, noch kein „Exit:“). CI-Lauf 49634280082: Pflicht-Check und beide Engine-Jobs in Arbeit. `node scripts/beleg.mjs HEAD` sagt folgerichtig „kein Beleg“.
- **Vollprüfung 49630971487 auf 4a670b7c:** Alle sieben Gruppen liefen um 21:05 Uhr noch. Sie zählt für den Merge nicht mehr, ihr Ergebnis lohnt sich aber vor dem neuen Handstart zu lesen: Ein Rot dort wäre ein später Fund, darin der erste Lauf von `core` mit `passNeuBeginnen`.
- **Meldung im echten Browser:** nicht ausgelöst (laut Auftrag kein Browser-Lauf). Der `vm`-Test führt denselben Funktionstext aus, und die Argument-Übergabe ist dieselbe wie bei `passBereit`, das in jedem Lauf grün ist.

## Ideen

Keine neuen; (x) im BACKLOG deckt den Rest.

## Für meine Anleitung

1. Bei einem neuen Test für eine Fehlermeldung zwei Mutationen der Hilfe fahren: falsches Argument und eine Modulkonstante in jedem Zweig der Seitenfunktion. Ein Ersatz-`document`, das für jede Auswahl dasselbe liefert, oder ein Ersatz-Fokus, der nur einen Zweig betritt, hält beides nicht (zweite Nachprüfung PR #160).
2. Z. 17 an Z. 20 angleichen (K1).

## Was daraus wurde

Claude, 15.12.2026. Alles in einem Commit nach ada4c59e, nur Übertrags-Pfade (`docs/`, `.claude/`, `tests/*.test.mjs`); die Vollprüfung von Hand läuft auf diesem Kopf.

| Fund | Was daraus wurde |
|---|---|
| K1 Widerspruch `EXIT` / „Exit: <Code>“ | Behoben wie vorgeschlagen: übernommen in `.claude/agents/schluss-pruefer.md`: „bis zur Zeile „Exit: <Code>““ (Vorgehen 1); der Zusatz in Vorgehen 4 ist gestrichen. |
| K2 Halbsatz im PR-Text | Behoben: Der PR-Text nennt jetzt „die Meldungen von `passNeuBeginnen` und `passBereit`“. |
| Später: Test deckt nur einen Zweig | Gleich in diesem PR, weil klein und geprobt: übernommen in `tests/browser-warten.test.mjs`: „"platzhalter":2,"fokus":"<button>Pass neu beginnen<\/button>"“ (Fokus auf dem Knopf, zwei Platzhalter); Lint und die ganze Datei laufen vor dem Commit. |
| Später: PR-Text Z. 87 (`rueckwege`) | Behoben: Der PR-Text nennt drei Einzelläufe und den Stresslauf mit `--browser all`, dazu den früheren Start des Chromium-Einzellaufs. |
| Für meine Anleitung 1 (zwei Mutationen) | übernommen in `.claude/agents/schluss-pruefer.md`: „falsches Argument und eine Modulkonstante in jedem Zweig“ (Punkt 5). |
| Für meine Anleitung 2 (Z. 17 an Z. 20 angleichen) | Wie K1: übernommen in `.claude/agents/schluss-pruefer.md`: „bis zur Zeile „Exit: <Code>““. |
