# Bauplan: Zurück im Spiel und ruhige Kacheln (02.12.2026)

Schritt 1 der Reihenfolge vom 01.12.2026 (`STATUS.md`, `BACKLOG.md` Phase 1, Umbau-Schritte 3 und 6).
Belege: Spieltest Fleisch-Paket 2, W1, W2, F6 ([Bericht](2026-12-01-fleisch-paket-2-spieltest.md)); Design-Rundgang 01.12.2026, Hover auf dem iPhone ([Skript](2026-12-01-design-rundgang-skripte/hover.mjs)).
Kleine Korrektur ohne neuen Entwurf (CLAUDE.md, Arbeitsablauf): Der Weg ist im BACKLOG beschlossen, hier steht nur, wie gebaut wird.

## 1. Eigene Adresse fürs Spiel (W2)

**Heute:** Ein offenes Spiel hat die Adresse `#games`. Die Zurück-Geste führt darum aus dem Spiel dorthin, wo man vor dem Spielplatz war (oft die Startseite). Neuladen zeigt den Spielplatz statt des Spiels.

**Neu:** `#games/<familie>/<id>`, zum Beispiel `#games/world/food`, `#games/extra/flags`, `#games/classic/memory`.
- Familie und ID kommen aus `PLAYGROUND_GAMES` (`app/playground-catalog.ts`). Die Adresse gilt nur für Spiele, die im Spielraum laufen: nicht `classic:quiz` (hat `#quiz`) und nicht `classic:hunt` (Globus).
- Neuer Baustein `app/spiel-adresse.ts`: `spielAdresse(familie, id)` und `leseSpielAdresse(pfad)` (gibt das Spiel oder `null`). Ein Unit-Test prüft alle Spiele hin und zurück und fängt Quiz, Jagd, unbekannte IDs und kaputte Pfade.
- Die Adresse ist ab jetzt ein Link wie `#world/...` und `#journeys/...`: nie umbenennen (CLAUDE.md, Kompatibilität). Ein Eintrag in `tests/fixtures/stable-ids.json` ist nicht nötig, weil die IDs dort schon als Spiel-IDs geschützt sind; der Unit-Test hält das Format fest.

### Alle Wege

| Weg | Heute | Neu |
|---|---|---|
| Kachel im Spielplatz | `#games` bleibt, Spiel öffnet | neuer Eintrag `#games/f/id` (Merker „kam vom Spielplatz“), Spiel öffnet |
| „Fortsetzen“ im Spielplatz (eine Runde oder Liste) | wie Kachel | wie Kachel |
| „Fortsetzen“ auf der Startseite und im Pass | `#games`, Spiel öffnet | neuer Eintrag `#games/f/id`, Spiel öffnet |
| Suche → Spiel | `#games`, Spiel öffnet | neuer Eintrag `#games/f/id` |
| Karte „Dazu passt“, Pass „Welt-Fortschritt“, Startseite „Kreuz und quer“ | `#games`, Welt-Spiel öffnet | neuer Eintrag `#games/world/id` |
| Quiz, Weltkugel-Jagd | eigene Wege | unverändert |
| „Alle Spiele“ im Spiel | Spiel zu, Fokus auf die Kachel | Spiel zu, Fokus auf die Kachel. Kam das Spiel vom Spielplatz: ein Schritt zurück im Verlauf (keine doppelten Einträge). Sonst wird die Adresse durch `#games` ersetzt |
| Leiste „Spielen“ im Spiel | Spiel zu, neuer Eintrag `#games` | wie „Alle Spiele“ (Adresse zurück auf `#games`, dann schließt das Spiel) |
| Leiste anderer Bereich im Spiel | neuer Eintrag, Spiel bleibt im Hintergrund offen | unverändert. „Zurück“ führt ins offene Spiel zurück |
| Zurück-Geste im Spiel | verlässt den Spielplatz | Spielplatz, Fokus auf der Kachel des Spiels |
| Vor-Geste danach | – | öffnet das Spiel wieder mit dem gespeicherten Stand |
| Neuladen im Spiel | Spielplatz | dasselbe Spiel mit gespeichertem Stand |
| „Wissen vertiefen“ / „Zu einer passenden Entdeckerkarte“ und zurück | Karte, „Zurück“ → `#games` mit offenem Spiel, Fokus auf dem Knopf | Karte, „Zurück“ → `#games/f/id` mit offenem Spiel, Fokus auf dem Knopf (Effekt in `earth-explorer.tsx` gilt auch für Spiel-Adressen) |
| Stufenwechsel, „Neue Runde“, Spielende | keine Adressänderung | unverändert |
| Pass laden oder zurücksetzen im Spiel | Spiel zu | Spiel zu, Adresse wird durch `#games` ersetzt (wie bei Reisen) |
| Unbekannte oder kaputte Spiel-Adresse (`#games/world/gibtsnicht`, `#games/classic/quiz`) | – | wird durch `#games` ersetzt |
| Alte Links `#games` | Spielplatz | unverändert |

### Bau

- `earth-explorer.tsx`: ein gemeinsames `oeffneSpiel(familie, id)` für alle Wege oben (setzt Merker für die Kachel, Spielraum und Fortsetzen, dann die Adresse); ein Effekt „Adresse → Spiel“ (nur nach dem Laden des Passes): Spiel-Adresse und das Spiel ist nicht offen → öffnen; Adresse `#games` und ein Spiel ist offen → schließen wie die Leiste „Spielen“.
- Welches Spiel offen ist, merkt ein Ref, das nur beim Öffnen und Schließen geändert wird. So öffnet der Effekt nichts doppelt, und der kurze Moment zwischen „Alle Spiele“ und dem Schritt zurück öffnet das Spiel nicht wieder.
- `hash-route.ts`: Ein frischer Spiel-Eintrag (ohne gemerkte Rollstelle) bekommt kein allgemeines Zurückrollen, sonst kämpft es mit dem Spielraum, der seinen Titel selbst nach oben rollt. `navigateHash` bekommt den Merker „kam vom Spielplatz“, `replaceHash` darf einen Zustand mitgeben (Fokus auf die Kachel beim Ersetzen).

## 2. Stufenwechsel nach fertiger Runde (W1)

**Heute:** Nach einer fertigen Profi-Runde „Experte“ wählen zeigt sofort wieder die Endseite und „Experten-Aufgaben gibt es hier noch nicht. Du spielst Profi.“ Grund: Eine neue Runde startet nur, wenn sich die gespielte Stufe ändert, und Experte spielt hier Profi.

**Neu:** Ist die Runde fertig, startet jeder Stufenwechsel eine neue Runde (auf der Stufe, die das Spiel wirklich spielt; der ehrliche Satz bleibt). In allen drei Spielen mit Stufen: `world-games.tsx` (Rounds), `classic-reason-game.tsx`, `knowledge-challenge-game.tsx`. Mitten in einer Runde bleibt es wie heute (die Runde läuft mit ihrer Stufe zu Ende, E1).

## 3. Ein „Fortsetzen“ statt zwei (F6)

**Heute:** Im Spielplatz stehen die Karte „Weiter entdecken … Fortsetzen“ und „Fortsetzen: Wer frisst was?“ übereinander. Nach einer fertigen Runde öffnet „Fortsetzen“ nur die Endseite.

**Neu:**
- Die Karte „Weiter entdecken“ erscheint im Spielplatz nicht, wenn die letzte Aktivität ein Spiel ist; dort steht schon das „Fortsetzen“ des Spielplatzes.
- Ein Spiel gilt nur als „letzte Aktivität zum Fortsetzen“, wenn seine Runde nicht fertig ist (`gameStatus(...).resume`). Sonst zeigt die Karte auf Startseite und Pass nichts Spielbezogenes (dieselbe Regel wie die Liste im Spielplatz).

## 4. Ruhige Kacheln (Hover nur mit Maus)

**Heute:** 24 `:hover`-Regeln außerhalb von Tailwind gelten auch beim Antippen. Auf dem iPhone bleibt eine Kachel nach dem Tippen „angehoben“ oder verfärbt.

**Neu:** Alle eigenen `:hover`-Regeln stehen in `@media (hover: hover)` (Tailwinds `hover:` macht das schon von selbst). `pass-atlas.css:7` wird geteilt: `:focus-visible` bleibt außerhalb.
Stellen: `playground.css`, `discovery.css`, `pass-atlas.css`, `globals.css`, `kern/karte/karte.css`, `kern/karte/rueckweg.css`, `kern/kern.css`, `journeys.css`, `foundation.css`.
Schutz: Unit-Test auf das gebaute CSS (`dist/assets/*.css`) nach dem Rundgang-Skript `hover.mjs`; er läuft in `pnpm test` nach einem Build und meldet jede `:hover`-Regel ohne `hover: hover`/`any-hover`. Ohne `dist/` prüft er die Quell-CSS-Dateien unter `app/`.

## 5. Tests

- Neuer Browser-Fall in `spiel-auswahl` (CI-Satz): Spiel aus dem Spielplatz öffnen → Adresse `#games/world/food` → Neuladen zeigt dasselbe Spiel mit Stand → Zurück → Spielplatz, Fokus auf der Kachel → Vor → Spiel wieder offen → „Alle Spiele“ → Adresse `#games`, kein zusätzlicher Verlaufseintrag; dazu ein Weg von außen (Karte „Dazu passt“ oder Suche) mit „Alle Spiele“ → `#games` ersetzt. Läuft in Chromium, Firefox und WebKit.
- Fall für W1 in derselben Suite: fertige Runde, Stufe wechseln → neue Runde, nicht die Endseite.
- Vorhandene Tests, die nach dem Öffnen eines Spiels neu laden oder zurückgehen (`people-learning`, `backup`, `playground`, `discovery-central`, `connected-discoveries`, `challenge-hints`, `learning-tasks`, `animal-game-saves`, `habitat-answer-semantics`, `portable-flows`, `retained-answer-wording`, `core`, `foundation`, `kern-huelle`): suchen und in einem Durchgang anpassen, dann die betroffenen großen Suiten gleich laufen lassen.

## 6. Prüfen und Zeigen

`pnpm run check`, Firefox-Umbruch-Suiten (CSS geändert), `spiel-auswahl` einzeln in Firefox und WebKit, betroffene Vollprüf-Suiten. Helfer: `code-pruefer` (Plan und Diff), `spieltester` (Handy, Zurück-Geste und Neuladen), `schluss-pruefer`. Vorschau-Link und Bilder, dann PR nach `test-live`.
