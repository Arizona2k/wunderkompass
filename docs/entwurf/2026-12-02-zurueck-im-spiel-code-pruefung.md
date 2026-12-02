# Code-Prüfung: Bauplan „Zurück im Spiel und ruhige Kacheln“

Helfer: `code-pruefer` (opus / high), 02.12.2026, gelesen auf 7a8e96d bis 6818c18. Bericht unverändert; was daraus wurde, steht am Ende.

**Ergebnis:** Der Plan kann gebaut werden, braucht aber Änderungen. Die Grundidee (Adresse `#games/<familie>/<id>`, Merker „kam vom Spielplatz“, Effekt „Adresse → Spiel“) trägt. Falsch sind die Begründung für den Ref, ein fehlender Riegel gegen ein laufendes `history.back()`, eine unvollständige Wege-Tabelle und eine Testliste mit Dateinamen statt Suiten.

Kopf-SHA am Anfang 7a8e96d (nur der Bauplan), am Ende 6818c18. Der Branch lief während der Prüfung weiter: Erst kam 8d00b47 „Ruhige Kacheln“, dann 6818c18 „Zwischenstand: Eigene Adresse fürs Spiel …“. Ich habe darum den Plan und die schon entstandene Umsetzung gelesen; die Lesestände sind teils gemischt. `git status` war am Ende sauber. Gelaufen ist kein Unit- und kein Browser-Test.

## Befunde

### Muss

**M1: Die Begründung für den Ref ist falsch** (Bauplan §1 „Bau“, Zeile 41; Umsetzung in `/home/user/wunderkompass/app/earth-explorer.tsx`, Effekt „Adresse → Spiel“)
- Der Plan sagt, der Ref verhindere, dass das Spiel zwischen „Alle Spiele“ und dem Schritt zurück wieder aufgeht.
- In diesem Moment ist der Ref aber `null`. Liefe der Effekt dann mit `#games/f/id`, hieße das „nicht offen“, und er würde das Spiel öffnen.
- Schützen kann nur, dass der Effekt allein bei einem Wechsel von Route oder Hydrierung läuft. Die Umsetzung erfüllt das zufällig: deps `[routePath, local.ready, hydrated, zeigeSpiel, schliesseSpiel]`, und `zeigeSpiel` und `schliesseSpiel` sind stabil, solange `zurSpielkarte` stabil bleibt.
- Fall: Jemand nimmt später eine instabile Abhängigkeit in die deps auf, etwa `gamePanel` oder eine Inline-Funktion. Dann rendert „Alle Spiele“ neu, der Effekt sieht noch `#games/world/food`, und das Spiel springt wieder auf.
- Vorschlag: Den Kommentar richtigstellen und die Bedingung festhalten. Zum Beispiel einen Merker setzen, solange ein Schritt zurück aussteht (siehe S1), und ihn im Effekt abfragen.

### Soll

**S1: Kein Riegel für ein laufendes `history.back()`** (`spielAdresseVerlassen` in earth-explorer.tsx)
- Engine-Probe im Scratchpad, Seite mit pushState-Einträgen: popstate kommt nach `back()` in Chromium nach 1,5 ms, in Firefox nach 9 ms, in WebKit nach 2 ms.
- Fall a: `back()` und sofort danach `pushState`, also „Alle Spiele“ und gleich die nächste Kachel. Chromium und WebKit landen auf `#games`, der Effekt schließt das neue Spiel. Firefox bleibt auf dem neuen Eintrag.
- Fall b: Zweimal `back()`, also „Alle Spiele“ und gleich die Leiste „Spielen“, die bei Spiel-Adresse wieder `spielAdresseVerlassen` ruft. Chromium und Firefox gehen zwei Schritte zurück und verlassen den Spielplatz, WebKit geht einen.
- Für Kinder ist das selten, weil das Fenster sehr kurz ist. Am stärksten ausgesetzt ist die Schleife über 31 Spiele in `/home/user/wunderkompass/tests/browser/playground.mjs:43` (Kachel, „Alle Spiele“, nächste Kachel). Dort schützt heute nur Playwrights Stabilitätsprüfung (rund zwei Bilder).
- Vorschlag: Einen Merker „zurückAusstehend“ setzen, der beim nächsten popstate fällt. `oeffneSpiel` wartet so lange (oder nimmt replace), und die Leiste tut nichts. Dasselbe Muster haben `app/kern/karte/rueckweg.tsx` und `app/research-labs.tsx:45`.

**S2: Die Tabelle „Alle Wege“ ist unvollständig oder ungenau** (Bauplan Zeilen 18–36)
- **Zeile 29 „Zurück-Geste → Spielplatz“** gilt nur, wenn das Spiel vom Spielplatz kam. Kam es von der Karte („Dazu passt“), von der Suche, vom Start oder aus dem Pass, führt die Geste dorthin zurück. Das Spiel bleibt dann im Hintergrund offen (`gamePanel` gesetzt, Route nicht `games`). Das ist in Ordnung, gehört aber so in die Tabelle.
- **Missionen in der Welten-Übersicht fehlen:** `/home/user/wunderkompass/app/world-view.tsx:42`. „Mission beginnen“ aus WorldProgress steht nicht nur im Pass.
- **Verhaltensänderung, die die Tabelle nicht nennt:** Quiz „Alle Spiele“ (`goMode('games')`, earth-explorer ~:303), das Werkzeug `navigate_earth_learning_view` (goMode) und ein Hash-Wechsel von Hand auf `#games` schließen ein offenes Spiel jetzt über den Effekt. Vorher blieb es offen. Gewollt, aber bitte so festhalten.
- **Link ohne Spiel-Adresse:** `/home/user/wunderkompass/app/discovery-central.tsx:47` ist ein `<a href="#games">`, das per Klick knowledge-challenge öffnet. Mittelklick oder neuer Tab zeigt nur den Spielplatz. Vorschlag: `href` auf `#games/world/knowledge-challenge`.
- **Kette:** Spiel A vom Spielplatz (mit Merker), dann Leiste „Suche“, dann Spiel B, dort „Alle Spiele“. B hat keinen Merker, also ersetzt `replaceHash('games')` den Eintrag von B. Zurück vom Spielplatz führt dann zur Suche, und noch einmal Zurück zu `#games/…/A`, das wieder öffnet. Nicht falsch, aber überraschend; in die Tabelle oder in einen Testfall aufnehmen.

**S3: Die Testliste im Plan nennt Dateinamen statt Suiten** (Bauplan Zeile 70)
- Das ist zum dritten Mal derselbe Fehler (Fehlerliste: Suitenname muss Schlüssel in `tests/browser/suites.mjs` sein).
- Keine Suiten sind:
  - `discovery-central`: Suiten `home`, `home-visits`
  - `connected-discoveries`: läuft in `core`
  - `challenge-hints`: Suite `challenge`; offlineChallengeHints läuft in `offline-cold`
  - `learning-tasks`: über learning-corrections in `journeys`
  - `foundation`: Suiten `components`, `performance`
- Vorschlag: Die Liste in Suitennamen schreiben, damit der Lauf nach dem Umbau wirklich die richtigen Suiten trifft.

**S4: Der Unit-Test prüft nicht, ob die Familienkomponente jede Adresse annimmt** (`/home/user/wunderkompass/tests/spiel-adresse.test.mjs`)
- Format, Quiz/Jagd und die doppelten IDs (habitats in classic und world, animal-detective in extra und world) sind gut abgedeckt.
- Fehlt: dass jede `spielAdresse` eine ID ergibt, die WORLD_GAMES, EXTRA_GAMES bzw. die vier classic-Spiele wirklich kennen. Heute stimmen sie überein.
- Fall: Ein neues Spiel landet in PLAYGROUND_GAMES, aber nicht in der Familienliste. Dann zeigt die Adresse eine leere Spielfläche ohne „Alle Spiele“.

### Hinweis

- **H1: Neuladen auf einer Spiel-Adresse.** Ein Bild lang blitzen Spielplatz und Continue-Card auf, weil `useEffect` erst nach dem Malen öffnet. Besser `useLayoutEffect`, oder das Spiel schon bei der ersten Hydrierung aus der Adresse setzen.
- **H2: Kein Fokus beim frischen Öffnen von außen.** `useHashRoute` überspringt `games/…` ohne Rollstelle (`/home/user/wunderkompass/app/hash-route.ts:82`). Ein Spiel, das von Karte oder Suche geöffnet wird, bekommt darum keinen Fokus. Er bleibt auf einem versteckten Knopf und fällt auf `body`. Vorschlag: den Spieltitel (tabIndex -1) fokussieren, ohne zu rollen.
- **H3: „Alle Spiele“ ohne Merker.** `replaceHash('games',{…wunderScroll:undefined})` führt in `restoreRouteView` zu `scrollTo(0)` und danach zu `scrollIntoView` der Kachel. Ein sichtbarer Sprung ist möglich, eine gemerkte Rollstelle des Spielplatzes gibt es auf diesem Weg nicht.
- **H4: Zurück ins Spiel nach Neuladen auf der Karte.** Der Fokus auf „Wissen vertiefen“ geht verloren. Der Effekt :153 läuft bei Routen- und Moduswechsel, das Spiel erscheint aber erst später über den Adress-Effekt. Ohne Neuladen klappt es, weil das Spiel noch offen ist.
- **H5: Andere Familie im Hintergrund.** Ein Spiel einer anderen Familie meldet weiter `onActive(true)`, obwohl `gamePanel` gewechselt hat. Es schließt erst beim nächsten Zähler `spieleUebersicht`. Harmlos, sollte aber im Plan stehen.
- **H6: Merker bleibt nach Re-Hydrierung.** `replaceHash('games')` bei der Re-Hydrierung übernimmt `history.state` samt `wunderSpielZurueck`. Harmlos, weil der Merker nur auf Spiel-Adressen gelesen wird.

## Tests, die nach dem Umbau wahrscheinlich brechen

Es gibt zwei Gründe.
- **Grund 1:** Neuladen auf der Spiel-Adresse öffnet jetzt das Spiel statt des Spielplatzes. Die Continue-Card und „Fortsetzen“ fehlen dann, und bei Spielplatz-Klicks ist die Kachel versteckt.
- **Grund 2:** F6, also kein Fortsetzen für fertige Runden und keine Continue-Card im Spielplatz, wenn die letzte Aktivität ein Spiel ist.

| Datei:Zeile | Suite/Satz | Grund |
|---|---|---|
| `tests/browser/animal-game-saves.mjs:45` | ci | Grund 1 |
| `tests/browser/habitat-answer-semantics.mjs:34`, `:68` | ci | Grund 1 |
| `tests/browser/people-learning.mjs:99–100` | ci | Grund 1; im zweiten Durchlauf nach dem Neuladen ist die Kachel versteckt |
| `tests/browser/portable-flows.mjs:125` (memoryRound) | ci, auch core | Grund 1 |
| `tests/browser/spiel-auswahl.mjs:58`, `:84`, `:136` | ci | Grund 1 |
| `tests/browser/spiel-auswahl.mjs:196`, `:207` | ci, alle Engines | Grund 2. Neu schreiben mit einer Nicht-Spiel-Aktivität, damit der Schutz gegen das Rutschen beim Öffnen bleibt |
| `tests/browser/playground.mjs:93` | full | Grund 2: Fortsetzen über die Karte nach der Leiste im Spielplatz |
| `tests/browser/playground.mjs:113`, `:139`, `:145` | full | Grund 1 (`:145` ist das zweite Fortsetzen) |
| `tests/browser/playground.mjs:149` | full | Grund 2: fertige habitats-Runde |
| `tests/browser/connected-discoveries.mjs:112` | core | Grund 1 |
| `tests/browser/challenge-hints.mjs:134`, `:146` | challenge | Grund 1, und `:146` mit fertiger Runde auch Grund 2 |
| `tests/browser/retained-answer-wording.mjs:23`, `:25`, `:28` | ci | Grund 1; `:23`/`:25` mit fertiger Runde auch Grund 2 |

Wahrscheinlich in Ordnung, aber mit Umweg über die Leiste: `habitat-answer-semantics:43`, `animal-game-saves:70`, `learning-tasks:54–55`, `discovery-central:202–203`.

## Zu W1 und F6

- **W1:** Der Gedanke stimmt. Die Umsetzung `if((done&&neu!==stufe)||spielStufe(neu)!==gespielt)neueRunde(neu)` ist richtig: Erneutes Antippen der aktiven Stufe (`app/kern/stufen-wahl.tsx` ruft `onStufe` auch dann) startet keine Runde. Der Fokus bleibt auf „Ändern“, weil StufenWahl an derselben Stelle bleibt. Es fehlt noch der geplante Browser-Fall in `spiel-auswahl`; prüft auch die beiden anderen Spiele (classic-reason, knowledge-challenge) wenigstens einmal.
- **F6:** Richtig gedacht. Zwei Hinweise:
  - Bei mehr als einer offenen Runde steckt das Fortsetzen des Spielplatzes im zugeklappten `details` „Deine offenen Runden“. Ohne Continue-Card sind das zwei Tipps statt einem.
  - Die Continue-Card verschwindet auch auf Start und im Pass, sobald die letzte Aktivität eine fertige Runde ist. Das ist gewollt, sollte aber im PR-Text stehen.

## Zum Hover-Test

Sinnvoll, und schon umgesetzt: Prüfung am Ende von `pnpm run build` auf `dist/assets` (`/home/user/wunderkompass/scripts/hover-pruefung.mjs`) und ein Quelltest in `/home/user/wunderkompass/tests/hover.test.mjs` über die von Git erfassten CSS-Dateien unter `app/` und `components/`. Die Prüfung im Build ist besser als der geplante Rückfall im Unit-Test, weil ein veraltetes `dist/` so nichts verdeckt. Auf dem vorhandenen `dist/` (09:46) meldet das Skript „jede :hover-Regel steht in @media (hover: hover)“; die vier Dateien mit `:hover` hatten je einen Treffer.
- Lücke: `vendor/shadcn-tailwind-4.13.0.css` liegt außerhalb von `app/` und `components/`, der Quelltest sieht es nicht. Im gebauten CSS taucht es nur auf, wenn es importiert wird.
- Gemischte Selektoren (`:hover,:focus-visible`) werden nach den Regelfällen richtig gemeldet. Empfehlung: einmal eine Mutationsprobe (eine ungeschützte Regel im Scratchpad-Build), damit belegt ist, dass die Prüfung rot werden kann.

## Geprüft und in Ordnung

- **Pass:** Am Speicher, an den Schlüsseln und am Schema ändert sich nichts. Die Speicher-IDs (world mit `world:`) bleiben, `gameSaveId` wird weiter genutzt.
- **IDs und alte Links:** `#games` bleibt Spielplatz. Unbekannte oder kaputte Spiel-Adressen werden durch `#games` ersetzt. Die Regex in `app/spiel-adresse.ts` ist eng (`[a-z0-9-]+`, nur drei Familien).
- **Re-Hydrierung:** Die Umsetzung setzt `offenesSpiel` zurück und hat die Sperre `hydratedRevision>=0`. Beim ersten Laden wird die Adresse nicht ersetzt.
- **StrictMode:** Keine Doppelwirkung gefunden. `navigateHash` steht nicht in einem State-Updater, und `zeigeSpiel` ist idempotent dank Ref plus nonce.
- **Neuladen:** Engine-Probe in Chromium, Firefox und WebKit: Nach einem Neuladen führt `history.back()` auf einen pushState-Eintrag zurück, ohne die Seite neu zu laden (popstate). Der Merker übersteht also ein Neuladen.
- **Offline:** keine neue Datei im Offline-Paket, `spiel-adresse.ts` wird mitgebündelt.
- `hash-route.ts`: `replaceHash` mit Standard `history.state` ändert nichts für alte Aufrufer.

## Nicht geprüft

- Kein `pnpm test` und kein Browser-Lauf; der Stand war während der Prüfung gemischt.
- Fallenlisten der Welt-Spiele: Es wurden keine Antworten geändert.
- Firefox und WebKit nur als Probe auf einer Minimalseite, nicht mit der App.
- Die 24 `:hover`-Stellen einzeln, und ob eine Kachel auf dem iPhone wirklich ruhig bleibt.
- Die Zwischenstand-Commits nicht vollständig Zeile für Zeile.

## Ideen

1. **Ein Test für alle Spiel-Adressen:** Ein Unit-Test über alle Einträge von PLAYGROUND_GAMES: `spielAdresse` → `leseSpielAdresse` → die ID steht in der Liste der Familienkomponente. Dazu eine Browser-Hilfe `neuladenImSpiel(page, adresse)` in `harness.mjs`, die die oben genannten Tests in einem Durchgang vereinfacht.
2. **Ein gemeinsamer Wächter für `history.back()`:** Spiel, Karten-Rückweg (`rueckweg.tsx`) und Labor (`research-labs.tsx:45`) nutzen dasselbe Muster ohne Riegel. Ein Baustein `zurueckEinmal()` mit dem Merker „aussteht bis popstate“ fängt doppeltes Zurück und Rennen mit pushState überall ab.

## Für meine Anleitung

1. Plan-Prüfung: Auch wenn der Auftrag „noch nichts gebaut“ sagt, regelmäßig `git log` ansehen. Die Umsetzung entsteht oft parallel, und der Bericht muss sagen, welcher Stand gelesen wurde.
2. Bei Logik mit `history.back()` eine Engine-Probe machen: `back()` gefolgt von `pushState` und doppeltes `back()` in Chromium, Firefox und WebKit. Die Engines verhalten sich verschieden; Chromium und WebKit verwerfen den Push, WebKit geht nur einen Schritt.
## Was daraus wurde (Claude, 02.12.2026)

| Befund | Umsetzung |
|---|---|
| M1 | Der Kommentar ist richtiggestellt. Der Effekt öffnet nicht, solange ein Schritt zurück aussteht (`zurueckLaeuft()`), und hängt so nicht mehr davon ab, wann er läuft. |
| S1 | `zurueckEinmal`, `nachZurueck` und `zurueckLaeuft` in `app/hash-route.ts`: höchstens ein `history.back()` zugleich, ein neuer Eintrag wartet auf das Zurück-Ereignis (Notfall nach 1 s). Genutzt von „Alle Spiele“, Kachel und Leiste. `rueckweg.tsx` und `research-labs.tsx` stehen als Idee im BACKLOG. |
| S2 | Die Tabelle im Bauplan ist ergänzt: Missionen in der Welten-Übersicht, Zurück-Geste von außen, Quiz und manuelles `#games`, die Kette A → Suche → B, doppeltes Antippen und die Leiste gleich nach dem Neuladen. |
| S3 | Die Testliste im Bauplan nennt jetzt Suitennamen. Fehlerliste: Eintrag „Plan stützt sich auf eine Prüfung, die es nicht gibt“ nennt das dritte Vorkommen und bekommt ein Gegenmittel im Auftrag. |
| S4 | Dritter Unit-Test in `tests/spiel-adresse.test.mjs`: Jede Spiel-Adresse öffnet ein Spiel, das seine Familie kennt, und umgekehrt (IDs aus dem Quelltext der drei Familien). |
| H1, H4 | Das Spiel öffnet in einem Layout-Effekt, also vor dem Malen. Neuladen auf einer Spiel-Adresse blitzt nicht mehr, und der Fokus nach Zurück ins Spiel stimmt ohne Neuladen. Nach Neuladen auf der Karte stimmte er erst nach der zweiten Code-Prüfung (W2, [Bericht](2026-12-02-zurueck-im-spiel-code-pruefung-2.md)). |
| H2 | `fokusImFrischenSpiel` in `app/hash-route.ts`: Ist der öffnende Knopf weg, geht der Fokus auf den Lernbereich statt auf `body`. |
| H3, H6 | Im Bauplan festgehalten, bewusst so gelassen. |
| H5 | Zuerst als harmlos gelassen, ohne Messung. Die zweite Code-Prüfung maß es: Das Spiel blieb sichtbar unter dem Spielplatz (W1). Behoben. |
| Link ohne Adresse | `app/discovery-central.tsx:47` zeigt auf `#games/world/knowledge-challenge`. |
| W1 | Browser-Fall in `spiel-auswahl` („Tier & Lebensraum“). Die klassischen Spiele („Wer lebt wo?“, „Stimmt das wirklich?“) und „Kreuz und quer“ prüft der Spieltest von Hand. |
| F6 | Beide Hinweise stehen im PR-Text. Der Spielplatz-Test (`playground`) prüft jetzt, dass dort keine zweite „Fortsetzen“-Karte steht. |
| Hover | Gegenprobe gemacht: Eine ungeschützte Regel, auch in einer anderen Medienabfrage, macht `scripts/hover-pruefung.mjs` rot. Die vermutete Lücke bei `vendor/` gibt es nicht: `app/globals.css` bindet die Datei ein, die Build-Prüfung sieht sie also, und sie hat keine `:hover`-Regel. |

**Fund beim Bauen, nach der Prüfung:** „Spielen“ in der Leiste gleich nach dem Neuladen ließ das Spiel manchmal auf `#games` offen. Zwei Ursachen kamen zusammen:
- Chromium zeigt die neue Adresse schon, bevor das Zurück-Ereignis kommt.
- Ein Layout-Effekt der Eltern läuft vor dem normalen Effekt eines Kindes aus demselben Durchgang. Der Schließ-Effekt lief darum vor dem Start des gerade fertig geladenen Spiels, und dieses meldete sich danach wieder als offen.

Abhilfe: Öffnen bleibt ein Layout-Effekt, Schließen ist ein normaler Effekt und läuft damit nach den Effekten der Spiele. Gegenmittel: der Schritt „„Spielen“ in der Leiste gleich nach dem Neuladen“ in `spiel-auswahl`. Mit einem Build, der den alten Fehler enthält, wird er rot (Gegenprobe, Zeile 284), mit dem richtigen Stand grün.
