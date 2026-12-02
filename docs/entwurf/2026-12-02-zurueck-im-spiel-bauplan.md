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
| Karte „Dazu passt“, Pass „Welt-Fortschritt“, Welten-Übersicht „Mission beginnen“ (`world-view.tsx:42`), Startseite „Kreuz und quer“ | `#games`, Welt-Spiel öffnet | neuer Eintrag `#games/world/id`; der Link „Kreuz und quer“ zeigt die Adresse auch im `href` (Mittelklick, neuer Tab) |
| Quiz, Weltkugel-Jagd | eigene Wege | unverändert |
| „Alle Spiele“ im Spiel | Spiel zu, Fokus auf die Kachel | Spiel zu, Fokus auf die Kachel. Kam das Spiel vom Spielplatz: ein Schritt zurück im Verlauf (keine doppelten Einträge). Sonst wird die Adresse durch `#games` ersetzt |
| Leiste „Spielen“ im Spiel | Spiel zu, neuer Eintrag `#games` | wie „Alle Spiele“ (Adresse zurück auf `#games`, dann schließt das Spiel) |
| Leiste anderer Bereich im Spiel | neuer Eintrag, Spiel bleibt im Hintergrund offen | unverändert. „Zurück“ führt ins offene Spiel zurück |
| Zurück-Geste im Spiel | verlässt den Spielplatz | kam das Spiel vom Spielplatz: Spielplatz, Fokus auf der Kachel. Kam es von Karte, Suche, Start oder Pass: zurück dorthin, das Spiel bleibt im Hintergrund offen (wie heute beim Bereichswechsel) |
| Vor-Geste danach | – | öffnet das Spiel wieder mit dem gespeicherten Stand |
| Neuladen im Spiel | Spielplatz | dasselbe Spiel mit gespeichertem Stand |
| „Wissen vertiefen“ / „Zu einer passenden Entdeckerkarte“ und zurück | Karte, „Zurück“ → `#games` mit offenem Spiel, Fokus auf dem Knopf | Karte, „Zurück“ → `#games/f/id` mit offenem Spiel, Fokus auf dem Knopf (Effekt in `earth-explorer.tsx` gilt auch für Spiel-Adressen; nach Neuladen auf der Karte wartet er, bis das Spiel nachgeladen ist: zweite Code-Prüfung, W2) |
| Stufenwechsel, „Neue Runde“, Spielende | keine Adressänderung | unverändert |
| Pass laden oder zurücksetzen im Spiel | Spiel zu | Spiel zu, Adresse wird durch `#games` ersetzt (wie bei Reisen) |
| Unbekannte oder kaputte Spiel-Adresse (`#games/world/gibtsnicht`, `#games/classic/quiz`) | – | wird durch `#games` ersetzt |
| Alte Links `#games` | Spielplatz | unverändert |
| Quiz „Alle Spiele“, Werkzeug `navigate_earth_learning_view`, Adresse von Hand auf `#games` | ein offenes Spiel blieb offen | schließt ein offenes Spiel (über den Effekt „Adresse → Spiel“); gewollt |
| Kette: Spiel A vom Spielplatz, dann Suche, dann Spiel B, dort „Alle Spiele“ | – | B hat keinen Merker, `#games` ersetzt den Eintrag von B. Zurück führt zur Suche, noch einmal Zurück öffnet A wieder. Nicht falsch, nur überraschend |
| „Alle Spiele“ oder Leiste zweimal schnell | – | nur ein Schritt zurück; ein Spiel, das in der Zeit geöffnet wird, wartet, bis der Schritt angekommen ist (`zurueckEinmal`, `nachZurueck` in `hash-route.ts`; Code-Prüfung S1) |
| Leiste „Spielen“ gleich nach dem Neuladen, während das Spiel noch lädt | – | Spielplatz; das Spiel geht nicht nachträglich auf (Fund beim Bauen, unten) |

### Bau

- `earth-explorer.tsx`: ein gemeinsames `oeffneSpiel(familie, id)` für alle Wege oben (setzt Merker für die Kachel, Spielraum und Fortsetzen, dann die Adresse); Effekte „Adresse → Spiel“ (nur nach dem Laden des Passes): Spiel-Adresse und das Spiel ist nicht offen → öffnen (Layout-Effekt, damit nach dem Neuladen nichts aufblitzt und „Zurück“ von der Karte den Knopf im Spiel findet; Code-Prüfung H1, H4; nach Neuladen auf der Karte reichte das nicht, behoben mit `scheduleRouteRestoreNachLaden` nach der zweiten Code-Prüfung, W2); Adresse `#games` und ein Spiel ist offen → schließen wie die Leiste „Spielen“ (normaler Effekt, siehe Fund unten).
- Welches Spiel offen ist, merkt ein Ref, das nur beim Öffnen und Schließen geändert wird. So öffnet der Effekt nichts doppelt. Zwischen „Alle Spiele“ und der Ankunft des Schritts zurück steht noch die Spiel-Adresse; in dieser Zeit öffnet der Effekt nichts (`zurueckLaeuft`, Code-Prüfung M1: Die erste Fassung dieses Satzes stimmte so nicht, das Ref allein hätte das Spiel wieder geöffnet).
- **Fund beim Bauen (Reihenfolge der Effekte):** Chromium zeigt `#games` schon, bevor das Zurück-Ereignis ankommt. Tippt ein Kind gleich nach dem Neuladen auf „Spielen“, lädt das Spiel in genau diesem Moment fertig und startet im selben Durchgang aus dem gemerkten Stand. Schloss der Layout-Effekt vorher, ging sein Signal ins Leere, und das Spiel blieb auf `#games` offen (`animal-game-saves`, `habitat-answer-semantics`). Darum schließt ein normaler Effekt, der nach den Effekten der Spiele läuft (Kinder vor Eltern).
- Hinweise ohne Änderung (Code-Prüfung): „Alle Spiele“ ohne Merker rollt erst nach oben und dann zur Kachel (H3); nach einer Re-Hydrierung bleibt der Merker „kam vom Spielplatz“ im Zustand von `#games`, gelesen wird er nur auf Spiel-Adressen (H6). Beide harmlos.
- Berichtigt (zweite Code-Prüfung, [Bericht](2026-12-02-zurueck-im-spiel-code-pruefung-2.md)): H5 stand hier als harmlos, ohne dass es jemand gemessen hatte. Ein Spiel einer anderen Familie blieb sichtbar unter dem Spielplatz (W1). Jetzt macht `zeigeSpiel` die andere Familie mit ihrem eigenen Zähler `spieleUebersicht` zu, ohne die neue Adresse zu verlassen (`verdraengt`).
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
Schutz (gebaut, nach der Code-Prüfung anders als zuerst geplant): `scripts/hover-pruefung.mjs` prüft am Ende von `pnpm run build` das fertige CSS in `dist/assets` (auch CSS aus Paketen) und meldet jede `:hover`-Regel ohne `hover: hover`/`any-hover`; `tests/hover.test.mjs` prüft die Quell-CSS-Dateien unter `app/` und `components/`. Gegenprobe: Eine ungeschützte Regel macht die Prüfung rot.

## 5. Tests

- Neuer Browser-Fall in `spiel-auswahl` (CI-Satz): Spiel aus dem Spielplatz öffnen → Adresse `#games/world/food` → Neuladen zeigt dasselbe Spiel mit Stand → Zurück → Spielplatz, Fokus auf der Kachel → Vor → Spiel wieder offen → „Alle Spiele“ → Adresse `#games`, kein zusätzlicher Verlaufseintrag; dazu ein Weg von außen (Karte „Dazu passt“ oder Suche) mit „Alle Spiele“ → `#games` ersetzt. Läuft in Chromium, Firefox und WebKit.
- Fall für W1 in derselben Suite: fertige Runde, Stufe wechseln → neue Runde, nicht die Endseite. Der Browser-Fall läuft in „Tier & Lebensraum“ (Welt-Spiel, `spiel-auswahl`); `classic-reason` („Wer lebt wo?“, „Stimmt das wirklich?“) und `knowledge-challenge` („Kreuz und quer“) haben dieselbe Bedingung und werden im Spieltest von Hand mitgeprüft (Code-Prüfung zu W1).
- Vorhandene Tests, die nach dem Öffnen eines Spiels neu laden oder zurückgehen: suchen und in einem Durchgang anpassen, dann die betroffenen Suiten gleich laufen lassen. Als Suitennamen (Schlüssel in `tests/browser/suites.mjs`; die erste Fassung nannte Dateinamen, Code-Prüfung S3):
  - CI-Satz: `spiel-auswahl`, `spiel-fokus`, `people-learning`, `portable-flows`, `retained-answer-wording`, `animal-game-saves`, `habitat-answer-semantics`, `backup`, `kern-huelle`, `offline-cold`, `performance`
  - Vollprüfung: `playground`, `core` (darin `connected-discoveries`, `discovery-central`), `challenge` (`challenge-hints`), `journeys` (darin `learning-tasks` über `learning-corrections`), `home`, `home-visits`, `components`

## 6. Prüfen und Zeigen

`pnpm run check`, Firefox-Umbruch-Suiten (CSS geändert), `spiel-auswahl` einzeln in Firefox und WebKit, betroffene Vollprüf-Suiten. Helfer: `code-pruefer` (Plan und Diff), `spieltester` (Handy, Zurück-Geste und Neuladen), `schluss-pruefer`. Vorschau-Link und Bilder, dann PR nach `test-live`.
