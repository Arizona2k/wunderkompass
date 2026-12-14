# Später Fund in PR #153: Firefox „too much recursion“ in `offline-resilience`

Bericht des `technik-pruefer` vom 14.12.2026 zum roten Job „Vollprüfung (firefox offline-tiere)“ (Job 151535099169, Lauf 49255239285, Stand 34456a5e). Wie geliefert, nur gekürzt um Zwischenschritte; Belege und Zahlen unverändert.

## Ergebnis

Der rote Job ist mit hoher Wahrscheinlichkeit wieder der Firefox-Bug 2096645 und kommt nicht von 3a. Über alle Suiten gezählt passt „etwa 1 von 100 Firefox-Jobs“ weiterhin. `offline-resilience` trifft er aber viel öfter: 2 von 21 Läufen, beide Male an derselben Prüfstelle. Empfehlung: den Job einmal mit Grund wiederholen und bei Grün mergen. Außerdem ist eine Angabe im BACKLOG überholt: Die feste Playwright-Version 1.66.0 bringt schon Firefox 162 und ist ab dem 17.12.2026 nutzbar.

## Antworten auf die vier Fragen

**1. Häufigkeit (belegt)**

- **Wann Firefox 159 kam:** Das erste Job-Log mit Firefox 159.0 (v1572) ist Job 136932576495 vom 21.11.2026, 17:55 UTC. Davor liefen 2 Jobs mit Firefox 155.
- **Was durchsucht wurde:** alle 318 Läufe seit dem 21.11. (4 Seiten), davon 281 Quality-Läufe mit fertigen Job-Listen (`filter=all`, also auch Wiederholungen). Alle 54 roten Job-Logs nach „too much recursion“, „#520“, „InternalError“ und „Maximum call stack“.
- **Treffer:** 2 rote Jobs, dazu der heutige.

| Datum | Job | Suite | Meldung |
|---|---|---|---|
| 23.11.2026 | 137585658667 (Lauf 45143089438) | `offline-resilience` | nur „#520“ |
| 09.12.2026 | 148135856787 (Lauf 48255432006) | `spiel-auswahl` | „too much recursion“ |
| 14.12.2026 | 151535099169 (Lauf 49255239285) | `offline-resilience` | „too much recursion“ |

- **Nenner:** 224 fertige Firefox-Jobs seit dem Wechsel (192 Engine-Schnellprüfung, 32 Vollprüfung), mit den 3 fertigen Firefox-Jobs von heute 227. Die 63 abgebrochenen Jobs zählen nicht mit.
- **Häufigkeit gesamt:** 3 von 227, rund 1,3 %; nur belegte Fälle mit dem Wortlaut: 2 von 227.
- **Häufigkeit je Suite:** `offline-resilience` lief seit Firefox 159 in 22 Vollprüfungs-Jobs; einer (137170611517, 22.11.) brach nach 71,6 s aus anderem Grund ab (`history-learning.mjs:16`). Von den 21 Läufen bis ans Ende waren **2 rot, rund 10 %** (Spanne etwa 1 % bis 30 %). Beide Male an `assertBrowserErrors('after complete cached learning matrix')` (am 23.11. `offline-resilience.mjs:183`, heute `:193`). Alle anderen Firefox-Jobs zusammen: 1 Treffer in rund 205.
- **Warum gerade dort** (geschätzt aus dem Code, nicht gemessen): Die Matrix ruft rund 230 Buchansichten auf (bei 320 und 1440 px). Jede Ansicht mit Begriff wie `#book/words/Gletscher` berechnet die Wörterliste in `app/knowledge-book.tsx:74` neu; dabei läuft für alle 180 Glossar-Einträge `searchScore` → `prepareSearchDocument` (je Eintrag 4× `foldSearch` mit je 7 Regex-Schritten plus `words`). Das sind rund 6000 Regex-Aufrufe je Ansicht, in der Größenordnung eine Million je Lauf. Laut Bug kann jede Prüfung der Stapelgrenze im Regex-Code den Fehler auslösen. Der Stapel (`:843` ist `.match(/[\p{L}\p{N}]+/gu)`, `:612` ist `prepareSearchDocument`, `:1377` ist `searchScore`) passt dazu; Spalten in `dist/assets/search-ranking-BhmTLyKI.js` nachgezählt, gleicher Dateiname wie in der CI.

**2. Löst 3a den Fehler aus? Nein, widerlegt am Diff.**

- `git diff origin/test-live...34456a5e` ändert weder `app/search-ranking.ts` (zuletzt 40a0f0b2, 22.11.) noch `app/knowledge-book.tsx` noch Daten oder Glossar; `search-ranking-BhmTLyKI.js` heißt wie am 09.12.
- In `app/kern/kern.css` keine Animation, keine `transition`, kein `@keyframes`; neu sind nur ruhige Offline-Regeln und die Kompass-Rose.
- Die Tests ändern nur die Beschriftung „Lernwelt durchsuchen“ zu „Suchen“; wie viel die Matrix sucht, bleibt gleich.
- Der erste Fall vom 23.11. ist älter als 3a. Laufzeit normal: 921,8 s (früher 742 bis 1159 s).
- In derselben Vollprüfung war `offline-resilience` in „webkit offline-tiere“ (151535099301) und „chromium kern“ (151535099208) grün.

**3. Gegenmittel in der App? Nein, kein Beleg.**

- Laut Bug (Kommentare 1, 2 und 8) hängt der Fehler an keinem Muster: Ein Wettlauf in `JSContext::resetJitStackLimit` lässt danach jede Prüfung der Stapelgrenze scheitern, ausdrücklich auch im Regex-Code. Bei uns traf es zuerst eine einfache Zeichenklasse in `foldSearch` (09.12.), jetzt die Unicode-Klasse in `words`. `words` umzuschreiben hilft darum nicht; die Glossar-Dokumente einmal je Katalog vorzubereiten verkleinert nur die Zahl der Gelegenheiten.
- Für Kinder keine Folgen: Fällt der Fehler beim Anzeigen (#520), rendert React sofort noch einmal.
- Firefox 162 ist seit 08.12.2026 als Release da; ESR 153 ist auch behoben. Firefox aktualisiert sich selbst.
- **Playwright:** Die feste Version 1.66.0 (`playwright` 10.12.2026, 19:53 UTC; `playwright-core` 19:57 UTC) bringt laut `browsers.json` **Firefox 162.0 (r1586)**, Chromium 160.0.8195.19 und WebKit 27.2; nutzbar mit `minimumReleaseAge` ab **17.12.2026, 20:57 Uhr deutscher Zeit**. Annahme, nicht geprüft: dass der Build r1586 den Patch enthält.

**4. Empfehlung**

- Job 151535099169 einmal mit Grund wiederholen (`/pr`, Schritt 6), sobald der ganze Lauf fertig ist; rund 25 Minuten.
- Bei Grün mergen: Der Kopf 4a768632 hat Pflicht-Check und beide Engine-Schnellprüfungen grün; die Änderungen nach 34456a5e liegen alle in den übertragbaren Pfaden (`scripts/beleg.mjs:46`).
- Wird er wieder rot mit demselben Wortlaut und einem Stapel nur im Suchcode: Das ist bei rund 10 % je Lauf kein sicherer echter Fund. Dann den Nutzer fragen und empfehlen, die Vollprüfung nach dem Update auf Playwright 1.66.0 zu wiederholen.

## Befunde

- **B1 (bald) `BACKLOG.md`, Punkt „Firefox: too much recursion in der Suche“:** „(1.66 bringt 160)“ ist überholt (stammt aus einer Alpha, gelesen am 09.12.); die feste 1.66.0 bringt Firefox 162. Vorschlag: Update ab 17.12.2026 als nächsten Schritt vormerken; es macht `tests/engine-fehler.test.mjs` rot („Sonderfall entfernen“). Mit ihm kommen Chromium 160 und WebKit 27.2, dazu die Probe aus dem BACKLOG zum Firefox-Absturz mit `aria-labelledby`.
- **B2 (bald) `docs/fehler-nicht-wiederholen.md` und `tests/browser/engine-fehler.mjs`: Häufigkeit je Suite fehlt.** „Wird die Suite wieder rot, ist es ein echter Fund“ gilt für `offline-resilience` nicht (ein zweites Rot allein durch den Bug etwa 1 zu 10). Den Code nicht mehr ändern (der Sonderfall fällt in 3 Tagen weg), den Satz in der Fehlerliste schärfen.
- **K1 (klein):** „wohl auch 23.11.“ ist jetzt stärker gestützt (gleiche Prüfstelle, gleiche Version 159.0 v1572), aber nicht belegt; damals fehlte `WK-URSACHE`.
- **K2 (Lob):** Das Gegenmittel aus PR #151 griff: Das Log nannte Stand und Hinweis auf den Bug; die Untersuchung war eine Zählung statt 18 Nachstellläufen.

## Nicht geprüft

- Ob der Fall vom 23.11. derselbe Bug war (die Ursache fehlte im Log).
- Ob der Playwright-Build r1586 den Patch enthält.
- Die Zahl der Buchansichten und Regex-Aufrufe ist geschätzt, nicht gemessen.
- Treffer in den 63 abgebrochenen Firefox-Jobs.

## Ideen

Keine.

## Für meine Anleitung

1. Punkt 8, Häufigkeit: bei einem Engine-Fehler die Häufigkeit auch je Suite zählen; Nenner sind die Läufe dieser Suite, die bis an die Prüfstelle kamen (`grep -aoE '(PASS|FAIL) <suite> [0-9.]+ s'` in den Logs), Job-Listen mit `…/runs/<id>/jobs?filter=all`.
2. Punkt 8, Browserversion: an der festen Version ablesen (`dist-tags.latest` aus `https://registry.npmjs.org/playwright-core`), nie an einer Alpha; Release-Daten von Firefox in `https://product-details.mozilla.org/1.0/firefox_versions.json`.

## Was daraus wurde

- **Empfehlung 4:** Claude wiederholt den roten Job einmal mit Grund (Ergebnis im PR-Text); gemergt wird nur bei Grün, sonst fragt Claude den Nutzer.
- **B1:** behoben im BACKLOG-Punkt („Playwright 1.66.0 bringt Firefox 162“); das Update steht in `STATUS.md` unter „Als Nächstes“ als erster Schritt ab 17.12.2026, mit der Probe zu `aria-labelledby`.
- **B2:** behoben in der Fehlerliste („in `offline-resilience` aber 2 von 21“); der Code bleibt, der Sonderfall fällt mit dem Update weg.
- **K1:** im BACKLOG-Punkt als zweiter Fall in `offline-resilience` vermerkt.
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/technik-pruefer.md` („Häufigkeit auch je Suite“, „nie an einer Alpha“).
