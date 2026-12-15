# Schlussprüfung PR #160 „Kartenkopf am Handy“ (15.12.2026)

Helfer: `schluss-pruefer` (Stufe high), geprüfter Kopf `021fc8c2`, Basis `origin/test-live`. Bericht wörtlich übernommen, nur die Form der Überschriften angeglichen. Am Ende steht „Was daraus wurde“.

## 1. Ergebnis

**Bereit mit kleinen Punkten:** nichts blockiert den Merge, aber ein kleiner Fehler im noch ungeprüften Commit 021fc8c2, eine fehlende Testvoraussetzung und einige Sätze in den Unterlagen gehören vorher behoben.

## 2. Befunde

### Blockiert den Merge

Keine.

### Vor dem Merge beheben

**V1 – Lage-Ausgleich verschiebt die Lesestelle bei Öffnern in der festen Leiste** (`app/hash-route.ts`, Z. 32 und Z. 59)
- **Was passiert:** `restoreRouteView` gleicht `wunderLage` auch für Öffner in `position: fixed` aus. Diese bewegen sich durch Rollen nie, also rollt die Seite um jede Lageänderung der Leiste selbst.
- **Fall:** Karte bei `scrollY` 1500, 390 × 664, Tipp auf „Reisen“ in der unteren Leiste (`home-nav-journeys`), Fensterhöhe wird 745, dann Zurück.
- **Messung:** neu `scrollY` 1581 statt 1500 in Chromium, Firefox und WebKit; der alte Stand bleibt bei 1500.
- **Reichweite:** Belegt ist die geänderte Fensterhöhe (Drehen, Fenstergröße). Ob die ein- und ausfahrende Adressleiste am echten Handy dasselbe auslöst, steht unter Fragen.
- **Vorschlag:** In `navigateHash` für Öffner in festem Behälter keine `lage` merken, oder den Ausgleich in Z. 59 überspringen (`inFestemBehaelter` aus `app/kern/sichtbar.ts` exportieren). Dazu ein Unit-Fall in `tests/route-view-restore.test.mjs`: Öffner fest, `oben` anders, kein `scrollBy`.

**V2 – `zurueckNachWissenslink` verlangt seinen Fall nicht** (`tests/browser/wissenskarte.mjs`)
- **Was passiert:** Der Schritt ist nur rot ohne `wunderLage`, wenn nach „Zurück“ der Kasten „Weiter entdecken“ über der Karte erscheint. Das sichert er nicht zu.
- **Messung mit den Wartehilfen der Suite:** Der Kasten erscheint in allen drei Engines (`scrollY` 3559 → 3722, Link bleibt bei 274 px). Heute wird der Fall also erreicht.
- **Messung ohne Warten (65–140 ms):** Der Kasten erscheint nicht, und der Schritt wäre auch ohne die Korrektur grün.
- **Vorschlag:** Eine Zusicherung „Testvoraussetzung: `.continue-card` fehlt vor dem Tipp und steht nach Zurück da“ (Fehlerliste, „Test bleibt grün, ohne seinen Fall zu erreichen“). `ankunftRoute` hat so eine Zeile schon (`gerollt > 0`).

**V3 – Sätze in PR-Text, CHANGELOG und STATUS stimmen nicht ganz**
- **Fehlerliste:** CHANGELOG und STATUS nennen 15 445 Bytes. Gemessen am Kopf sind es 15 678; der PR-Text hat die Zahl schon richtig.
- **„Station 1 von 7“:** So steht es in PR-Text, CHANGELOG und BACKLOG (d). Die Seite zeigt „Station 1/7 · …“.
- **„bleibt … oben stehen“** (PR-Text): Das gilt nur, wenn die Seite rollt. Bei 390 × 844 rollt die Ankunft über die Route nicht: `scrollY` 0, Stationszeile bei 478 px, Titel 581–650, Bild 666–1043 hinter der Leiste ab 780.
- **„mit 16 px Schrift“:** Das ist nicht neu, die Zeile hatte schon `16px!important`. Neu sind nur 12 px Abstand und `scroll-margin-top`.
- **Offene Stellen:** „FOLGT“ an drei Stellen sowie drei Kästchen im PR-Text. Ein Kästchen ist schon angehakt („geprüft vom `schluss-pruefer`“); das stimmt erst mit diesem Bericht und nach V1.

**V4 – Vollprüfung von Hand auf dem Kopf läuft noch**
- Gestartet 15:57 UTC; bei der letzten Abfrage alle Gruppen „in_progress“.
- Vor dem Merge ist sie Pflicht. Nach einer Korrektur zu V1 braucht der neue Kopf sie erneut, weil App-Code kein Übertrags-Pfad ist.

### BACKLOG

- **B1 – UNO-Marke in „Entdeckung des Tages“ leicht über der Mitte.** Dort gilt `contain` im 420-px-Kasten mit 89–178 px senkrechtem Freiraum; `focus: 50% 45%` schiebt die Marke 4 bis 9 px nach oben (320–1440 px). Im Kartenkopf ist der Versatz 0, in „Dazu passt“ wirkt der Wert wie gewollt. Dieselbe Klasse wie F1 in PR #159; `hokusai-great-wave-jp1847` (65 %) hat es stärker (Altbestand). Vorschlag: `focus` bei `contain` nur dort anwenden, wo beschnitten wird.
- **B2 – Kein Lage-Test für Stationswechsel.** „Zur nächsten Station“, „Vorherige Station“ (neu mit `titelZeigen`) und die Wahl in der Stationsliste haben in keiner Suite einen Lage-Schritt; `route-revisit` und `connected-discoveries` prüfen nur den Fokus. Die Messung des Prüfers war in drei Engines in Ordnung.
- **B3 – Wahl einer Station ohne Rollen.** Bei 390 × 664 steht die Stationszeile nach „Wahl Station 6“ bei −72 px, weil der Titel schon im Bild ist; so war es auch vorher.
- **B4 – Ersatzweg bei 915 × 380 mit „Größere Schrift“** (Chromium und Firefox): Der Kopf steht bei 16 px, die Stationszeile ist oben teils abgeschnitten (−32 bis 0 px). Im Kommentar so beschrieben; der Titel ist immer ganz im Bild.
- **B5 – Ankunft auf der Route bei 390 × 844.** Das Bild liegt großteils hinter der Leiste, weil nicht gerollt wird. Gestaltungsfrage, passt zu BACKLOG (d) „Routenkopf“.

## 3. Fragen

- **Adressleiste am echten Handy (zu V1):** Ändert iOS Safari oder Android Chrome zwischen Weggehen und Zurück die Lage der festen Leiste? Dann träfe V1 Kinder im Alltag. Klären lässt sich das nur am Gerät; die Korrektur macht die Frage gegenstandslos.
- **Weltliste `#world/history`:** In der Probe zeigte sie kein Bild der Marke. Ob die Liste dort Fotos zeigt, ist nicht geklärt; ein Blick in die Vorschau genügt.

## 4. Geprüft und in Ordnung

- `pnpm run check` grün auf 021fc8c2 (Beleg, Unit-Tests 825/825; Zeitprotokoll `ci` Chromium und WebKit mit `commit` 021fc8c2).
- Pflicht-Check und Engine-Schnellprüfung am Kopf grün; b1d9f307 grün; 64f45c51 und 3c7b741b rot mit `motivkachel320` wie im Abschnitt „Später Fund“.
- Suitennamen aus dem PR-Text gehen mit `--liste` durch; `tests/route-view-restore.test.mjs` (14/14) und `tests/sichtbar-sperre.test.mjs` (2/2) einzeln grün.
- Eigene Messungen neu gegen alt: direkte Ankunft rollt nicht (wie vorher), Motivkachel GPS 140/200 px statt 200/260; Route über „Mehr erfahren“ in drei Engines mit Stationszeile bei 16 px, Titel im Bild und mit Fokus, Bild oben nicht abgeschnitten; Randfenster (Chromium 10, Firefox und WebKit je 4, auch 320 px, auch nach Neuladen) mit ganzem Titel; Zurück an die Lesestelle neu 0 px Versatz, alt +163 px (390) und +105 px (1024), einzige Abweichung V1.
- Kein `history.scrollRestoration`; alle neuen Roller mit `behavior: 'instant'`; `data-focus-at-heading` liest niemand mehr; Pass, IDs und Links unberührt (`wunderLage` nur in `history.state`), neue Foto-ID `un-briefmarke-1945`.
- Zahlen im PR-Text stimmen (15 678 gegen 39 935 Bytes; 17 von 34 Geschichtskarten mit Bild; sechs Quellen-Labels); Gegenproben-Tabelle passt (573 px; 274 → 437 px); beide Gleichstand-Aussagen stimmen.
- CHANGELOG 2332 Bytes mit Messwerten; kein neuer Platzhalter, keine Modellnamen; gestrichene BACKLOG-Punkte durch den Diff gedeckt.

## 5. Nicht geprüft

- Vollprüfung, `full`-Suiten, Zusatzläufe, Stilvergleich und CSS-Reihenfolge auf dem Kopf.
- Bildnachweis der Briefmarke auf Commons (API antwortete mit 429); Eintrag formal vollständig.
- Echtes Safari und Android, Bildschirmleser, Offline-Weg.
- Unterlagen in `docs/entwurf/` nur überflogen; Sperrklinke `sichtbar-sperre` nicht mit Mutationen geprobt.

## Ideen

1. **Lage-Schritt für Stationswechsel in `wissenskarte`:** nach „Zur nächsten Station“ und „Vorherige Station“ Stationszeile oben und Titel über der Leiste, bei 390 × 664 (B2).
2. **Unit-Fall „fester Öffner wird nie per `scrollBy` ausgeglichen“** als Dauerschutz zu V1.

## Für meine Anleitung

1. Gleicht ein PR nach „Zurück“ die Lage eines Öffners aus, immer auch Öffner in festen Behältern (untere Leiste, Kopf) mit geänderter Fensterhöhe zwischen Weggehen und Zurück proben, alt gegen neu (PR #160, V1).
2. Für Nachstellungen von Suitenschritten `warteAufRuhe` und `beobachteAnfragen` aus `scripts/seitenwechsel.mjs` nehmen. `waitForLoadState('networkidle')` wartet bei Wechseln innerhalb der Seite nicht neu, und ohne Warten erscheint „Weiter entdecken“ nicht; die Probe misst dann einen anderen Fall (PR #160, V2).

## Was daraus wurde

| Befund oder Vorschlag | Entscheidung |
|---|---|
| V1 Lage-Ausgleich bei Öffnern in der festen Leiste | Behoben in 3bb02b5e: `restoreRouteView` gleicht `wunderLage` nur für Öffner aus, die nicht in einem festen Behälter stehen (`inFestemBehaelter` aus `app/kern/sichtbar.ts`). Neuer Unit-Fall in `tests/route-view-restore.test.mjs`, Gegenprobe ohne die Änderung rot (genau dieser Fall). |
| V2 `zurueckNachWissenslink` verlangt seinen Fall nicht | Behoben: Der Schritt sichert zu, dass „Weiter entdecken“ vor dem Tipp fehlt und nach Zurück über der Karte steht (`tests/browser/wissenskarte.mjs`). |
| V3 Sätze in PR-Text, CHANGELOG und STATUS | Behoben: Fehlerliste 17 387 Bytes (Stand nach der Schluss-Nachprüfung); „Station 1/7 · …“ statt „Station 1 von 7“; „bleibt oben“ nur, wenn die Seite rollt; nur Abstand und `scroll-margin-top` sind neu; offene Stellen im PR-Text gefüllt. |
| V4 Vollprüfung auf dem Kopf | Lief auf 021fc8c2 und war rot (zwei späte Funde, siehe [später Fund Rückweg](2026-12-15-spaeter-fund-rueckweg.md)); behoben in 3bb02b5e, Vollprüfung danach neu auf dem Kopf. |
| B1 UNO-Marke in „Entdeckung des Tages“ über der Mitte | BACKLOG (Phase 1, Punkt 26, Prüfungen von PR #160, (m)). |
| B2 Kein Lage-Test für Stationswechsel | BACKLOG (ebenda, (n)). |
| B3 Wahl einer Station ohne Rollen | BACKLOG (ebenda, (o)). |
| B4 915 × 380 mit größerer Schrift | BACKLOG (ebenda, (p)). |
| B5 Ankunft auf der Route bei 390 × 844 | BACKLOG (ebenda, (q), zusammen mit (d) „Routenkopf“). |
| Idee 1 Lage-Schritt für Stationswechsel | BACKLOG, zusammen mit B2. |
| Idee 2 Unit-Fall fester Öffner | übernommen in `tests/route-view-restore.test.mjs`: „an opener in the fixed bar is never corrected“ |
| Anleitung 1 Feste Öffner mit geänderter Fensterhöhe proben | übernommen in `.claude/agents/schluss-pruefer.md`: „Öffner in festen Behältern“ |
| Anleitung 2 Nachstellungen mit den Wartehilfen | übernommen in `.claude/agents/schluss-pruefer.md`: „warteAufRuhe“ |
