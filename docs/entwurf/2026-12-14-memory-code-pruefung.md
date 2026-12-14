# Code-Prüfung Memory-PR (14.12.2026)

Helfer: `code-pruefer` (opus / high), Stand 7d442f61 (die Commits bis 0f10692 ändern nur Unterlagen). Wortlaut gekürzt.

## Ergebnis

Mit kleinen Änderungen bereit. Nichts blockiert. Pass-Kompatibilität, Zustandslogik und das Rollen der Endkarte stimmen in allen drei Engines. Zwei Punkte vor dem Merge.

## Befunde

- **K1 – vor dem Merge.** `hakenUeberText` in `tests/browser/umbruch.mjs` springt ohne `.memory-haken` mit `continue` über die Karte. Wird die Klasse umbenannt oder der Haken wieder in den Textfluss gelegt, bleibt die Prüfung still grün. Vorschlag: je `.memory-card.matched` genau einen `.memory-haken` verlangen, sonst ein Fund „Karte ohne Haken“.
- **K2 – vor dem Merge (altes Verhalten, aber dieser PR baut den Weg neu).** Nach „Karten wieder zudecken“ landet der Fokus auf `body`, gemessen in Chromium, Firefox und WebKit (1024 px): Das nächste Tab springt zu „Was ist neu?“ im Fuß. Vorschlag: Fokus auf die zuletzt aufgedeckte Karte; Testschritt in `memoryRound` mit `tasteAuf`.
- **K3 – später.** Veralteter Kommentar in `tests/browser/umbruch.mjs`: „Die Karte schneidet ab (overflow: hidden)“ stimmt seit 7d442f61 nicht mehr.
- **K4 – später.** `sanitizeMemorySession` in `app/game-state.ts` behält offene Karten, deren Paar schon gefunden ist (gemessen mit `open:[0,0,99], matched:[0,9,"x"]` → `open:[0], matched:[0]`); danach sagt das Spiel „Welche Karte passt dazu?“, obwohl keine Karte offen ist. War vorher genauso; ob die App so einen Stand je schreibt, ist nicht belegt.
- **K5 – später, Text.** Nach dem Sieg zeigt die Statuszeile „6 von 6 Paaren · Lass dir Zeit“.

## Geprüft und in Ordnung

- Unit-Tests in einer `git archive`-Kopie: 791/791.
- Pass-Kompatibilität in drei Engines mit Ständen in der Form von test-live: halb gespielt, offenes Fehlpaar, Flaggen-Memory, kaputte Stände (Hinweis „nicht lesbar“ und neue Runde), Doppeltipp. Beide Formen bleiben gleich.
- IDs und Links: `memory` und `flag-memory`, Hash-Links, `game-index.json`, `stable-ids.json` unverändert.
- `aria-disabled` statt `disabled`: Playwright zählt es als gesperrt; `isDisabled()` und die Klicks in `memoryRound` funktionieren.
- Endkarte (`SpielGeschafft`, `SpielLaeuft`) in drei Engines: kein Rollen beim Öffnen eines gewonnenen Spiels, nach „Vorwärts“ und nach „Neu mischen“; echter Sieg rollt und fokussiert, nach dem Neuladen nicht. Spielwechsel bei offenem Raum nur hergeleitet.
- CSS ohne `overflow: hidden`: nichts ragt über die runden Ecken; der Haken ragt 7 px heraus, weniger als der Abstand.
- Eigene Breitenprobe 300 bis 1440 px in 5-px-Schritten, drei Engines, normale und große Schrift: 0 Wortbrüche, 0 Überläufe, 0 Haken über Text.
- Offline: `og.png` nur im Meta-Tag; Worker-Liste und `finalLearningAssets` nutzen dieselbe Ausnahme.
- PNG-Decoder in `marke.test.mjs` gegen Chromium-Canvas: alle fünf Bilder Pixel für Pixel gleich.
- Letzter Lauf: `ci`, chromium, 27 Suiten bestanden.

## Nicht geprüft

`pnpm run check` als Ganzes, Engine-Läufe der CI, Spielwechsel über „Fortsetzen“ im Browser, Bildschirmleser (doppelte Ansage der Endkarte), `scripts/gegenprobe.mjs --betroffen`.

## Ideen

1. **Tastaturweg im Memory als Testschritt:** Fehlpaar → „Karten wieder zudecken“ per Taste → Fokus auf einer Karte. Fängt K2 und künftige Fokusverluste ab.
2. **`sanitizeMemorySession` mit Unit-Fällen** für „offen und schon gefunden“ und „zwei offene Karten aus demselben Paar“ (K4).

## Für meine Anleitung

1. Bei Prüfungen, die über eine Klasse filtern (`querySelector(...)` mit `continue`), die Mutation „Klasse umbenannt“ verlangen (K1).
2. Verschwindet ein Knopf nach seinem eigenen Klick, mit der Tastatur messen, wohin danach Tab geht, in allen drei Engines (K2).

## Was daraus wurde (Claude, 14.12.2026)

- K1: behoben in diesem PR. `hakenUeberText` verlangt je gefundener Karte genau einen Haken (`tests/browser/umbruch.mjs`); Eintrag in der Fehlerliste.
- K2: behoben in diesem PR (`zudecken` in `app/kern/memory-spiel.tsx`, Testschritt mit `tasteAuf` in `memoryRound`); Eintrag in der Fehlerliste.
- K3: behoben in diesem PR (Kommentar in `tests/browser/umbruch.mjs`).
- K4: BACKLOG, Phase 1, Schritt 3, „Aus den Prüfungen zum Memory-PR“.
- K5: behoben in diesem PR, die zweite Angabe bleibt nach dem Sieg leer.
- Idee 1: übernommen in `tests/browser/portable-flows.mjs`: „Beim nächsten Fehlpaar deckt die Tastatur zu“.
- Idee 2: BACKLOG, an derselben Stelle wie K4.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/code-pruefer.md`: „Springt eine Messhilfe über Elemente ohne eine bestimmte Klasse hinweg“, „Verschwindet ein Knopf nach seinem eigenen Klick“.
