# Schlussprüfung PR #150 (statische CSS-Prüfung)

Helfer: `schluss-pruefer` (fable / high), 09.12.2026, 08:52 bis 09:09 Uhr deutscher Zeit. Prüfgegenstand: `origin/test-live...55de01da` samt PR-Text (Abschnitt „Prüfung“ noch Platzhalter) und Liste der gelaufenen Prüfungen. Bericht ungekürzt, Pfade auf den Scratchpad gekürzt (Proben gehen mit dem Chat verloren; ihre Ergebnisse stehen hier).

## 1. Ergebnis

**Nicht bereit:** Auf dem Kopf-Commit ist die Engine-Schnellprüfung (firefox) rot (später Fund, ungeklärt), und die Paarsuche hat eine echte, nirgends genannte Lücke (V1). Pass und Links der Kinder sind von nichts davon berührt.

## 2. Befunde

### Blockiert den Merge

**S1 (später Fund in der CI): Engine-Schnellprüfung (firefox) rot auf 55de01da.**
- Lauf 48255432006, Job 148135856787, 07:50:32 bis 07:58:52 UTC. `FAIL spiel-auswahl 59.2 s [firefox]`, „Browserfehler während der Suite“. Die übrigen 25 Suiten sind grün; webkit und Pflicht-Check auf 55de01da sind grün.
- Meldung: `WK-URSACHE {"adresse":"/","ursache":"too much recursion", …}`, danach „Minified React error #520“.
- Stapel: `foldSearch` (`search-ranking-…js:1:12`) ← `prepareSearchDocument` (`:1:537`) ← `entries.map(...)` im `useMemo` von `app/global-search.tsx:18`, aus einem Klick-Handler. Der React-Stapel ist flach (rund 20 Rahmen).
- Im Quelltext gibt es dort keine Rekursion: `app/search-ranking.ts` Zeile 1 ist eine Kette aus `replace`/`normalize`, `near` ist eine Schleife.
- Der PR ändert weder `app/search-ranking.ts` noch `app/global-search.tsx` (letzte Änderung bei PR #100).
- Ort in der Suite: der einzige Suchschritt, `tests/browser/spiel-auswahl.mjs:729` (`inSucheTippen(page, 'Kreuz und quer')`), also beim ersten Rendern der nachgeladenen Suche.
- „too much recursion“ steht in keiner Unterlage (`docs/`, BACKLOG, STATUS, CHANGELOG, `tests/`): eine neue Ausfallart.
- Lokal hat der Auftraggeber `spiel-auswahl` in Firefox auf 55de01da viermal grün gefahren (`zeiten-verlauf.jsonl`, fertig 08:03:56 bis 08:07:29 UTC, je rund 68 s).
- Ursache nicht geklärt. Meine Vermutung ohne Beleg: Firefox meldet „too much recursion“ auch, wenn die Engine den Stapel der Regex-Maschine nicht vergrößern kann (Speicherdruck auf dem Runner). Das gehört unter „Fragen“, siehe F1.
- Folgen nach den festen Regeln:
  - Das stehende „ok“ verlangt eine grüne Engine-Schnellprüfung.
  - Ein roter Lauf wird vor dem Merge geklärt, nicht blind wiederholt.
  - Nach jedem späten Fund läuft der `technik-pruefer`, bevor die Korrektur gemeldet wird.
  - Der Fund gehört in die Messwerte („späte Funde“) und mit Ursache oder ehrlichem „ungeklärt, so nachstellen“ in `docs/fehler-nicht-wiederholen.md`.
  - Der Abschnitt „Prüfung“ im PR-Text (noch Platzhalter `PRUEFUNG`) muss den roten Lauf nennen.
- Vorschlag: Meldung und Stapel sichern (Scratchpad `schluss/ff-job.log`, Zeilen 704 bis 712). Dann nachstellen mit knappem Speicher oder vielen gleichzeitigen Firefox-Läufen nur dieses Schritts. Erst danach den Job neu starten.

### Vor dem Merge beheben

**V1: Die Paarsuche übersieht zwei verschiedene Klassen am selben Element; das steht nicht unter „Grenzen“.**
- Stelle: `scripts/css-reihenfolge.mjs:392–419`. `gleichstaende()` paart nur Regeln mit gemeinsamem Schlüssel (gleiche Klasse oder gleiches Element im Schluss-Teil).
- Kleinster Fall: `gleichstaende('.a{color:red}', '.b{color:blue}', () => true)` liefert `[]`, auch wenn ein Element `className="a b"` trägt. Genau das ist die gefährliche Richtung: eine falsche Meldung „unverändert“.
- Echte Fälle:
  - `app/earth-explorer.tsx:402` `className="help-dialog guide-dialog…"`: `.help-dialog{max-height:88dvh}` (`app/globals.css:44`, auch :17, :21, :45) gegen `.guide-dialog{…max-height:calc(100dvh - 24px)…}` (`app/guide-dialog.css:2`).
  - `app/parent-guide.tsx:6` `parent-guide guide-dialog` (`globals.css:50`, `:131` gegen `guide-dialog.css:2`, `:19`).
  - `app/game-shell.tsx:13` `className="reader-toolbar game-room-header"`: `app/playground.css:32/38` gegen `app/journeys.css:47/55`.
- Probe „Hilfe fest statt nachgeladen“ auf dem Weg des Unit-Tests: Der Bericht nennt 14 Paare, aber keins der 7 Paare an der Dialogbox selbst (max-height, width, padding).
- Umfang über alle Dateipaare, nach den eigenen Filtern des Werkzeugs: 32 solche Paare zusätzlich zu 128 gemeldeten. Beim Lernreisen-Fall fehlen 8.
- Proben und Ausgaben im Scratchpad: `schluss/p1.mjs`, `p2.mjs`, `p4.mjs`, `p5.mjs` mit `p1-alle.txt`, `p2.txt`, `p4.txt`, `p5.txt`.
- Vorschlag, in einer Kopie eingesetzt und geprobt (17/17 Tests grün, Laufzeit praktisch gleich); Patch im Scratchpad `schluss/vorschlag-gesamt.patch`:
  ```js
  // gleichstaende(), vor der Schleife:
  const mitKlasse = regelnB.filter(b => b.schluss.klassen.length);
  // je a: Zwei verschiedene Klassen am selben Element teilen keinen Schlüssel;
  // solche Paare zählen, wenn je eine Klasse der beiden Schluss-Teile zusammen in einem className steht.
  const ohneSchluessel = a.schluss.klassen.length ? mitKlasse.filter(b => !(a.schluss.element && b.schluss.element) && a.schluss.klassen.some(x => b.schluss.klassen.some(y => x !== y && zusammen(x, y)))) : [];
  for (const b of [...schluessel(a).flatMap(s => index.get(s) ?? []), ...ohneSchluessel]) {
  // klassenGruppen(), statt gruppen.some(...):
  const partner = new Map();
  for (const gruppe of gruppen) for (const x of gruppe) { if (!partner.has(x)) partner.set(x, new Set()); for (const y of gruppe) partner.get(x).add(y); }
  return (x, y) => partner.get(x)?.has(y) ?? false;
  ```
- Gemessene Wirkung des Vorschlags:

  | Fall | Kopf | mit Vorschlag |
  |---|---|---|
  | Rückblick 4356c29a | 5 Paare | 5 Paare |
  | Rückblick 0dcb3bf6 | 4 Paare | 4 Paare |
  | Lernreisen fest | 31 Regelpaare, 2 Dateipaare | 40 Regelpaare, 3 Dateipaare |
  | Hilfe fest | 14 | 21 |
  | `--nachgeladen` | 2 | 6 |

- Beim Einbau nachziehen: einen festen Testfall und eine Gegenprobe; die Zahlen in Bericht, BACKLOG und PR-Text (31 → 40, 2 → 6).
- Mindestens (ohne Einbau): die Lücke als Grenze in den Kopf des Skripts (Zeilen 31–47), in den Bericht, in den BACKLOG-Punkt „Lücken der Paarsuche“ und in Abschnitt W des Bauplans schreiben. Ich empfehle den Einbau: Umbau 3a verlässt sich auf dieses Werkzeug.

**V2: „Keine Regelpaare, die ihren Sieger wechseln können.“ ist bei neuer oder entfallener CSS-Datei zu stark.**
- Stelle: `scripts/css-reihenfolge.mjs:546–560`. `wanderBericht()` überspringt Paare mit `vorher === null || nachher === null`.
- Probe `schluss/p6.mjs`: neue Datei `app/kern/kopf.css` im Startpaket vor `globals.css`. Der Weg des Unit-Tests zeigt 4 Paare, `--alt/--neu` zeigt 0 und sagt „Keine Regelpaare“.
- Regeln in eine neue Datei zu ziehen ist genau Umbau 3a. Der Bericht nennt das unter „Entscheidungen“ (kommt mit W); der Kopf des Skripts und die Ausgabe nennen es nicht.
- Vorschlag: eine Zeile „nicht verglichen: <datei> (neu oder entfallen)“ ausgeben und die Grenze im Kopf ergänzen.

**V3: Der PR-Text stimmt bei der Verdichtung nicht.**
- Punkt 1 im PR-Text: „Vier Paare mit gleicher Ausfallart und gleichem Gegenmittel sind zusammengelegt.“
- Laut `docs/entwurf/2026-12-09-fehlerliste-verdichtung.md` (Zeilen 8–9) sind 6 Zeilen in 4 andere aufgegangen: eine Vierergruppe, zwei Paare, eine in eine bestehende Zeile. Dieselbe Ausfallart hat nur eines davon.
- Gezählt: 78 → 72 Einträge. Vorschlag: „Sechs Zeilen sind in vier andere aufgegangen (78 → 72 Einträge)“.

**V4: Die Fehlerliste verspricht mehr, als das Werkzeug hält.**
- Stelle: `docs/fehler-nicht-wiederholen.md:66`. Neu: „… nennt `tests/css-reihenfolge.test.mjs` die Paare mit neuem Sieger“. Das alte Gegenmittel „Stile alt/neu je Karte“ ist gestrichen.
- Das Werkzeug nennt Kandidaten mit benannten Grenzen, dazu V1 und V2. Der Stilvergleich kommt laut Bauplan erst mit W.
- Vorschlag: „nennt … die Kandidatenpaare (Grenzen im Kopf von `scripts/css-reihenfolge.mjs`); Stile alt/neu je Karte bleiben, bis der Stilvergleich (Bauplan W) steht“.

### BACKLOG / später

- **K1:** `breite()` in `scripts/css-reihenfolge.mjs:373–384` prüft `/,|\b(not|only|or)\b/` ohne `i`. `@media NOT all and (min-width:600px)` gegen `(max-width:500px)` fällt fälschlich weg. Die App hat keinen solchen Fall. Der Satz der Code-Nachprüfung „Großschreibung auf der sicheren Seite“ stimmt für `NOT` nicht. `/i` ist geprobt (17/17 grün).
- **K2:** Für `or` fehlt eine Gegenprobe: Die Mutation `\b(not|only)\b` bliebe grün. Ein Fall in `tests/gegenproben/css-reihenfolge.mjs` genügt.
- **K3:** `BACKLOG.md` nennt „114 Paare beim Fall aus PR #148“ (ohne Klassenfilter). Das stammt vom Stand c943ddc7; am Kopf messe ich 138.
- **K4 (alter Stand, nicht im Browser gemessen):** `app/kern/kern.css:190` `.secondary-button` gegen `app/nature-photo.css:3` `.nature-atlas-link{display:flex;height:auto;min-height:48px;…}` am Element `app/earth-explorer.tsx:379`. `nature-photo.css` steht im Startpaket vor `globals.css`, also verliert `.nature-atlas-link` vermutlich bei display, min-height und line-height. Mit dem Patch aus V1 würde das Werkzeug das Paar zeigen.

## 3. Fragen

- **F1:** Ist „too much recursion“ ein Engine-Ausfall unter Last oder ein echter Fehler bei knappem Stapel? Klärung: Firefox-Probe nur mit dem Suchschritt (`spiel-auswahl.mjs:692–770`), viermal gleichzeitig, mit CPU-Bremse; dazu die Firefox-Jobs der letzten roten Läufe auf dieselbe Meldung durchsuchen. Ich habe nur die Liste der 15 letzten roten Läufe gesehen, nicht ihre Logs.
- **F2:** Die Vollprüfung von Hand läuft auf 0c05dd35, nicht auf dem Kopf. Der Unterschied `0c05dd35..55de01da` trifft nur Werkzeug, Tests und Unterlagen. Reicht das als Übertrag? Das muss so im PR-Text stehen.

## 4. Geprüft und in Ordnung

- **Zahlen am Kopf nachgemessen:** 17 Tests (17/17 grün); 31 Gegenproben, eigener Lauf `node scripts/gegenprobe.mjs css-reihenfolge` mit 0 Lücken; 231 von 3477 Regeln ohne Schlüssel; 36 CSS-Dateien; 31 Regelpaare beim Lernreisen-Fall; Rückblicke 5 und 4 Paare; Fixture gleich dem Stand im fertigen `dist/assets/index-*.css`.
- **W1 (Schein-Teil je Datei):** eigene „Gegenprobe der Probe“ über 256 Teilmengen der 14 nachgeladenen Module und 206 Fälle in Gegenrichtung. Keine verdeckte Beziehungsänderung.
- **W2, K4 der Nachprüfung:** Gegenproben vorhanden. Bereichsschreibweise, `@container`, Komma und em bleiben vorsichtig (das Paar bleibt).
- **Neuer Browser-Schritt `legendeInTagesentdeckung`:** weiche Gegenprobe in Chromium gegen einen eigenen Server. Am Kopf grün; mit zurückgenommenem Selektor wäre er rot. Er schützt also.
- **Gestrichener Fotosynthese-Zweig:** tot, keine Verweise mehr. Keine sichtbare Änderung, darum ist kein `design-pruefer` nötig.
- **Fehlerliste:** 36 489 → 33 998 Bytes, 78 → 72 Einträge, 238 Backtick-Marken vorher und nachher. Kein Gegenmittel und kein Test ging verloren (bis auf die Formulierung in V4).
- **CHANGELOG:** Eintrag 1615 Bytes. „Messwerte folgt“ ist in `STATUS.md` zugeordnet.
- **Gestrichener BACKLOG-Punkt:** Satz für Satz gedeckt.
- **Regeln:** Autor und Committer stimmen; keine Modellnamen in Betreffzeilen, PR-Text oder Diff; `git diff --check` leer.
- **Belege:** `node scripts/beleg.mjs HEAD` sagt „Prüfkette grün auf 55de01d (lokal)“. Lokal keine roten Läufe. Alle früheren Commits des PR haben Pflicht-Check und beide Engine-Schnellprüfungen grün.

## 5. Nicht geprüft

- Die Ursache des roten Firefox-Laufs (nur eingeordnet).
- Die Vollprüfung auf 0c05dd35: Bei der letzten Abfrage war nur „webkit offline-tiere“ fertig (grün), sechs Gruppen liefen noch.
- K4 im Browser.
- Der Abschnitt „Prüfung“ des PR-Texts (noch Platzhalter).
- Die Entwurfsunterlagen habe ich nur überflogen.

## Ideen

1. **Selbstprüfung „Klassen am selben Element“:** Ein Test zählt jede Klassenkombination aus einem `className`, deren Klassen Regeln in zwei Dateien haben, und verlangt, dass die Paarsuche sie vergleicht. Das hätte V1 gefunden und schützt Umbau 3a. Es passt in Abschnitt W des Bauplans.
2. **„Gegenprobe der Probe“ als Skript außerhalb von `pnpm test`:** alle nachgeladenen Module, Teilmengen, beide Richtungen (meine Probe: 256 + 206 Fälle in je rund 16 s), statt nur 1, 2 oder 7 Bereiche. Vorlagen im Scratchpad: `schluss/p3.mjs` und `p10.mjs`.

## Für meine Anleitung

1. Bei Paar- oder Kandidatensuchen den Fall „kein gemeinsamer Schlüssel“ am echten Code auszählen: alle Paare nach den eigenen Filtern des Werkzeugs ohne dessen Index bilden und gegen die gemeldeten halten (Anlass: V1, 32 fehlende gegen 128 gemeldete).
2. Die Check-Läufe des Kopf-Commits am Ende der Prüfung noch einmal abfragen, auch wenn sie am Anfang liefen (hier wurde der Firefox-Lauf erst währenddessen rot). Bei Kopien per `git archive` an Ordner denken, die per `@import` von außerhalb `app/` kommen (`vendor/`).

## Was daraus wurde

- **S1:** geklärt, soweit es geht. Der PR ändert weder `app/search-ranking.ts` noch `app/global-search.tsx`; `app/` ist seit 9d201f7f unverändert. Lokal in Firefox 6 von 6 Läufen einzeln und 12 von 12 viermal gleichzeitig grün (`spiel-auswahl`), dazu grün in der Engine-Schnellprüfung der Vollprüfung auf 0c05dd35. Ursache ungeklärt; neuer Eintrag „Roter Engine-Lauf, den lokal nichts nachstellt“ in `docs/fehler-nicht-wiederholen.md`, Untersuchung im BACKLOG („Firefox: „too much recursion“ in der Suche“). Zählt unter „späte Funde“; der `technik-pruefer` läuft danach. Der neue Kopf läuft ohnehin neu durch die CI.
- **V1:** behoben mit dem Vorschlag (`ohneSchluessel` in `gleichstaende()`, `partner`-Map in `klassenGruppen()`). Neuer Test „Fester Fall: zwei Klassen am selben Element“ mit Gegenfällen und dem echten Paar `.help-dialog` gegen `.guide-dialog`; Gegenproben `css-paar-ohne-schluessel` und `css-paar-verschiedene-elemente`. Selbst nachgemessen: Rückblicke 5 und 4 Paare, Lernreisen 40 Regelpaare in 3 Dateipaaren, Hilfe 21, `--nachgeladen` 6. Die 4 neuen nachgeladenen Paare sind im [Bericht](2026-12-09-css-pruefung.md) einzeln eingeordnet, keins ein echter Konflikt.
- **V2:** behoben. `wanderBericht()` nennt jede Datei, die nur ein Stand lädt („Nicht verglichen, nur neu/alt geladen“); Test „Wanderbericht: neue oder entfallene Datei“, Gegenprobe `css-wander-neue-datei-still`. Auf den echten Wegen (Unit-Test, Rückblicke, Arbeitsordner gegen `test-live`) kommt die Zeile nicht vor, die Prüfung wird also nicht lauter.
- **V3:** behoben im PR-Text („Sechs Zeilen sind in vier andere aufgegangen (78 → 72 Einträge)“).
- **V4:** behoben in `docs/fehler-nicht-wiederholen.md` (Kandidatenpaare, Grenzen im Kopf des Skripts, Stile alt/neu je Karte bis Bauplan W).
- **K1:** behoben (`/i`), Fall `NOT` in „Gleichstände“, Gegenprobe `css-breite-gross-not`.
- **K2:** behoben, Fall `or` in „Gleichstände“, Gegenprobe `css-breite-or-gelesen`.
- **K3:** behoben im BACKLOG; ohne Klassenfilter sind es mit V1 jetzt 1987 Paare im Rückblick (statt 5), `--nachgeladen` 6436.
- **K4:** in `BACKLOG.md` („`.nature-atlas-link` verliert vermutlich gegen `.secondary-button`“), im Browser nachsehen.
- **F1:** siehe S1. **F2:** Übertrag steht im PR-Text: Nach 0c05dd35 änderten sich nur Werkzeug, Tests und Unterlagen.
- **Idee 1:** in `BACKLOG.md` („Selbstprüfung „Klassen am selben Element““), mit dem Werkzeug-PR W; dazu im Bauplan, Abschnitt W.
- **Idee 2:** in `BACKLOG.md` („„Gegenprobe der Probe“ als Skript“), mit dem Werkzeug-PR W.
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/schluss-pruefer.md` („Kandidatensuchen ohne den eigenen Index auszählen“, „Am Ende der Prüfung fragst du die Check-Läufe des Kopf-Commits noch einmal ab“).
