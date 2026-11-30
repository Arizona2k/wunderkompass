# Nachprüfung der Korrektur (PR #120, `3875dff..d860a61`), Schluss-Prüfer

> Helferbericht (Schluss-Prüfer (Nachprüfung), Fable), von Claude unverändert gesichert. Entwurf bzw. Befund, noch nicht umgesetzt.

Geprüft auf `d860a61`, Build aus dem laufenden Check (06:34 UTC). Eigene Messungen mit Playwright auf Port 4201; Skript gelöscht, Server beendet, Arbeitsbaum sauber. Keine Suite über `run.mjs` gestartet.

## 1. Ergebnis

**Bereit mit kleinen Punkten.** B1, B2, B4, B5 und B6 sind behoben, B3 (Quiz-Kasten) ist sauber angeglichen. Die Korrektur bringt keinen neuen Fehler. Offen sind fünf ungenaue Selektoren im Kontrast-Test und zwei alte blasse Texte auf der Quiz-Ergebnisseite.

## 2. Befunde

### Blockiert den Merge
Keine.

### Klein, im selben PR oder ins BACKLOG

**N1 – Fünf `erwartet`-Selektoren erkennen den Bereich, nicht die Ansicht** (`tests/browser/kontrast.mjs:15-27`).
- Ausgeblendete Bereiche stören nicht. Jede Ansicht öffnet eine neue Seite, andere Bereiche sind dann gar nicht im DOM. In 40 Messungen (20 Ansichten, 320 und 1280 px) war nie ein Treffer aus einem `hidden`-Bereich sichtbar, und nie war der erste Treffer verborgen. `waitFor()` reicht dafür.
- Aber der Kommentar in Zeile 11 („nur in dieser Ansicht sichtbar“) stimmt für fünf Selektoren nicht. Gemessen:

  | Ansicht | Selektor | auch sichtbar in |
  |---|---|---|
  | Welten | `.world-view` | Weltliste `#world/animals`, Weltreise, jede Karte, unbekannte Karte `#world/topic/gibt-es-nicht` |
  | Weltreise (mit Klick) | `.reader-toolbar` | Spiel, Labor, Reise |
  | Karte (2-mal) | `article.wissenskarte` | Weltreise (Karte der Station) |
  | Wort im Buch | `.word-card` | `#book` ohne Wort |
  | Globus | `.model-choices` | `#layers`, `#day` und im alten B2-Fall (erste Spielkachel → Globus) |

- Wirklich riskant ist nur „Weltreise“, weil dort ein Klick die Ansicht bestimmt. „Spiel“ (`.world-game-room`) ist eindeutig, B2 ist damit behoben.
- Vorschlag (alle im Code vorhanden):
  - Welten: `.world-trip-grid`
  - Weltreise: `.world-route-heading`
  - Karten: `article.wissenskarte-welt-animals` und `article.wissenskarte-welt-history`
  - Wort im Buch: `[data-route-focus="book-word-target-Meter"]`
  - Globus: `.map-kind-tabs`
- Sonst den Kommentar und den CHANGELOG-Satz „dass die richtige Ansicht offen ist“ abschwächen.

**N2 – Quiz-Ergebnisseite: zwei Texte zu blass** (alt, steht auch so auf `test-live`; `app/globals.css:17`).
- `.quiz-score` („3 von 8 richtig“, 20 px): `#66808a` auf Weiß, 4,18:1.
- `.quiz-result>p` („Jede Frage macht dich …“, 16 px): `#6e8892` auf Weiß, 3,75:1.
- Weg: `#quiz`, alle 8 Fragen beantworten. axe meldet beide. Bild: `/tmp/claude-0/-home-user-wunderkompass/85bd3235-f2d4-50d2-a34e-927efd2405a1/scratchpad/sp2/quiz-ergebnis-320.png`
- Vorschlag: beide auf `var(--kern-text-leise)`. Passt zu B3, weil der CHANGELOG das Quiz jetzt als angeglichen nennt. Sonst als Zeile ins BACKLOG (Punkt 29).

**N3 – Regel „Engine-Sonderverhalten“ dem Wortlaut nach** (`CLAUDE.md`, Arbeitsablauf Punkt 4).
- `tests/browser/wissenskarte.mjs:290` nennt Safari, Zeilen 325 und 355 Firefox. Geplant ist nur der Firefox-Lauf.
- `app/kern/kern.css:76` nennt Firefox (`pass-atlas`); `kern.css` und `pass-atlas.css` sind geändert.
- Vorschlag: `wissenskarte` auch in WebKit und `pass-atlas` in Firefox einzeln laufen lassen. Oder Auto-Merge erst einschalten, wenn die Engine-Schnellprüfung für `d860a61` grün ist.
- Das Risiko ist klein: Die neue Zählung habe ich in allen drei Engines direkt gemessen (unten).

### BACKLOG
- **Alte Browser ohne `:has()`** (Firefox vor 121, Safari vor 15.4): `app/kern/kern.css:159` fällt dort ganz weg. Seit der Korrektur zeigt „Stimmt das?“ dort kein Kreuz mehr. Die Auskunft bleibt (Haken am anderen Knopf, „Das stimmt nicht.“). Nur notieren.
- **„Stimmt nicht“ bricht bei 390 px nach dem Tippen in zwei Zeilen** (alt). Der Haken nimmt Platz, einspaltig wird es erst ab 379 px (`app/kern/karte/karte.css:282`). Bild: `/tmp/claude-0/-home-user-wunderkompass/85bd3235-f2d4-50d2-a34e-927efd2405a1/scratchpad/sp2/kreuz-webkit.png`
- **Quiz, übrige alte Farben** (`app/globals.css:17`): `.quiz-aside` `#e5f0f1`, Fortschrittsbalken orange `#e8a454`, Punktzahl grün `#367761`. Kontrast reicht (5,3 bis 7,1:1), aber nicht „Kompass“. Passt zu Schritt 7.

## 3. Fragen
- **Modellname in Unterlagen:** `CHANGELOG.md:23` und `:26`, `STATUS.md:32` und `:36` und der Dateiname `…-schlusspruefung-fable.md` nennen „Fable“. Meine Prüfliste verbietet Modellnamen in Dateien, `CLAUDE.md` nennt sie selbst. Soll das so bleiben? Dann die Prüfliste anpassen (unten).
- **`STATUS.md:36`** nennt die Läufe nach der Korrektur als noch offen. So landet der Satz wieder auf `test-live` (wie B6). Nach den grünen Läufen vor dem Merge noch einmal nachführen?

## 4. Geprüft und in Ordnung

**B1, ein Kreuz:**
- `app/kern/karte/stimmt-das.tsx:44`: das `<X>` ist weg. Gemessen auf `#world/topic/animal-common-octopus`, je Chromium, Firefox, WebKit: falscher Knopf 0 `svg` und `::after` = `"✕" / ""`, richtiger Knopf 1 `svg` und `::after` = `none`. Vor dem Tippen beide `none`.
- Die Zählung in `tests/browser/wissenskarte.mjs:724-730` ergibt in allen drei Engines 1 und 1. `getByRole('button', {name: 'Stimmt', exact: true})` findet weiter genau einen Knopf.
- Im Knopf gibt es kein anderes `svg`, nur `<span>` und den Haken.
- Alle 13 Stellen mit `quiz-answer … is-incorrect` in 12 Dateien gelesen: Keine zeichnet ein eigenes Kreuz. `classic-reason-game.tsx:39` hat `.answer-state` und ist ausgenommen. Also nirgends zwei Kreuze und nirgends keins.
- Außerhalb von `kern.css` gibt es keine CSS-Regel zu `is-incorrect`.

**B3, Quiz-Kasten** (gemessen bei 320 und 1280 px, richtig und falsch, normal und große Schrift):
- Fläche weiß, Rand 1 px `#C6D1C8`, Schrift Tinte.
- „Richtig!“ 20 px, mit großer Schrift 24 px. Text 16 px und 18,4 px. Knopf 48 px und 52 px hoch.
- Kein Überlauf bei 320 px, auch nicht mit dem langen Satz „Nicht ganz. Hier ist die Erklärung:“ in 24 px.
- `.feedback-correct` und `.feedback-learn` gibt es nur in `app/earth-explorer.tsx:308` und `app/globals.css:17`.
- Die drei `.quiz-feedback`-Regeln (`globals.css:17`, `:21`, `:29`) setzen nur Abstand und Schriftgröße, keine Farbe.
- Antwortknöpfe im Quiz: falsch ein Kreuz, richtig ein Haken.

**B2:** `[data-game-key="world:people"]` öffnet „Wer war das?“ (`.world-game-room`). Im Check-Log: `PASS kontrast 63.5 s`, `PASS wissenskarte 110.5 s`, `PASS kern-huelle 120.0 s`, „Alle Suiten bestanden“ (Chromium). Bildzeile `.chapter-photo figcaption` jetzt `--kern-text-leise` (5,81:1 auf Papier).

**B4:** `app/pass-atlas.css:84` nutzt `--kern-petrol-dunkel`. Die Farbe steht auf `:root` und gilt damit auch im Dialog außerhalb der App.

**B5, B6:** `CHANGELOG.md:22` nennt 320 px, `STATUS.md:32` und `:36` sind nachgeführt.

**CHANGELOG gegen Diff:**
- Der Absatz „Nach der Schlussprüfung“ stimmt Punkt für Punkt, bis auf den Satz zu N1.
- „14 Hauptansichten“ stimmt jetzt.
- Messwerte „5“ passen zu den fünf genannten Funden.
- `journeys` „grün auf cb01af3“ ist belegt: `.qa-output/browser/zeiten-full-chromium.json`, 25.11. 18:41 UTC, 2330 s, `bestanden: true`.

**Tests:** Kein Test nutzt die alten Farbwerte oder das entfernte `<X>`. `karte-stufen` zählt keine Symbole.

## 5. Nicht geprüft
- PR-Text auf GitHub und CI-Stand für `d860a61`.
- Ausgang der noch laufenden Läufe: WebKit-Kurzprüfung, `wissenskarte` in Firefox, `core`, `offline-cold-full`.
- Belege für `core`, `components`, `home`, `home-visits` auf cb01af3. Die Zeit-Dateien sind überschrieben, nur `journeys` ist noch da.
- Quiz-Kasten in Firefox und WebKit, bei 768 px und mit erzwungenen Farben.
- Die Wort-Stufe von „Stimmt das?“ auf Experte (nur Code gelesen).

## Ideen
1. **`#quiz` in die Kontrast-Suite**, nach einer Antwort und auf der Ergebnisseite. Anlass: Im Quiz lagen jetzt zweimal Funde, die keine Suite sah (B3, N2). Eine Zeile je Ansicht; der Zustand nach Antwort braucht einen Klick-Schritt mehr.
2. **„Genau ein Zeichen“ in `kern-huelle` mitmessen**, überall wo die Suite schon eine falsche Antwort erzeugt. Anlass: Die neue Zählung schützt nur „Stimmt das?“ auf einer Karte, die Kern-Regel gilt aber für 13 Stellen.

## Für meine Anleitung
1. **Modellnamen:** Die Prüfliste (Punkt 7) widerspricht der Übung im Repository. Vorschlag: „keine Modellnamen in Texten der Seite; in Unterlagen nur die Familie“ oder den Punkt streichen.
2. **Nachprüfung als eigener Fall:** Ein kurzer Absatz fehlt: nur den Korrektur-Diff lesen, jeden alten Befund am Build nachmessen, Nachbarstellen der Korrektur mitprüfen. Dazu der Hinweis, wo `docs/fehler-nicht-wiederholen.md` liegt, wenn sie auf dem PR-Branch fehlt (hier nur auf `claude/tier-aufloesung-vorbereitung`).
