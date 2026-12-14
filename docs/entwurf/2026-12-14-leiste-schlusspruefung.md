# Schlussprüfung PR #155 „Leiste frei vom Home-Balken“ (14.12.2026)

Helfer: `schluss-pruefer` (fable / high). Nur geprüft, nichts geändert. Bericht wörtlich übernommen; unten steht, was daraus wurde.

**Kopf am Anfang:** `b002d79bfd3f562bafd9b942639c8b12f34dc8b6`. **Kopf am Ende:** `96efbb3183877016c4c5356dee5965361d74a38e`.
Der eine Commit dazwischen ändert nur `STATUS.md` und `BACKLOG.md`; der Prüfer hat seinen Diff gelesen. Alle Messungen liefen auf dem Build von `b002d79b`.

## 1. Ergebnis

**Bereit mit kleinen Punkten.** Nichts blockiert. Die Mitte-Regel wirkt in allen 14 gemessenen Rand-Fällen, mit und ohne Bewegung und mit großer Schrift.

## 2. Befunde

### Blockiert den Merge

Keine.

### Vor dem Merge beheben (alle klein, nur Text oder Kommentar)

**V1. Sieben neue CSS-Regeln hält kein Test, und das steht nirgends als Grenze.**
Neun Regeln einzeln aus dem gebauten CSS genommen und `schutzraender` laufen lassen. Rot wurden nur zwei: Dialog `margin-left` (Android quer, Pass links 28 < 32) und Dialog `margin-top` (iPhone hochkant, Pass oben 60 < 62). Grün blieben:

| Regel | Datei |
|---|---|
| `.earth-app .speech-player { margin-left }` | `app/kern/kern.css` |
| `.earth-app { padding-bottom }` ab 768 px | `app/kern/kern.css` |
| `min-height` von `.kern-kopf` mit Rand oben | `app/kern/kern.css` |
| Breite von `.search-dialog` | `app/globals.css` |
| Höhe von `.search-dialog` | `app/globals.css` |
| `max-width` von `.speech-player` (beide Regeln) | `app/globals.css` |
| `max-height` von `.pass-confirmation` | `app/pass-atlas.css` |

- **Widerspruch zur eigenen Lehre:** Der PR trägt selbst „Mutation je Regel“ in die Fehlerliste ein (Zeile „Teil oder Foto ohne Platz“).
- **Lücke im Bericht:** K2 der Code-Prüfung nannte neun grün gebliebene Mutationen. „Was daraus wurde“ deckt davon nur die Breitenregel in `guide-dialog.css` ab; der PR-Text sagt „K1 bis K6 umgesetzt“.
- **Entwarnung für eine Regel:** Ohne `padding-bottom` an `.earth-app` bleibt der Fußtext am iPhone quer und iPad hochkant trotzdem 10 px über dem Rand, weil der Fuß eigenen Innenabstand hat. Sichtbar ist dort nur die Fußfläche unter dem Balken.
- **Vorschlag:** Entweder je Regel ein Messpunkt, oder die sieben als „ungemessen“ im Kommentar über `SCHUTZ_FAELLE` (`tests/browser/kern-huelle.mjs`) und im BACKLOG nennen. Im PR-Text dann „K2 zum Teil“.

**V2. `CHANGELOG.md` zählt die Fehlerliste falsch.**
Dort steht „drei Lehren, dafür drei alte Zeilen gekürzt“. Nach dem Nachtrag sind es fünf Lehren (zwei neue Zeilen, drei Ergänzungen) und vier gekürzte alte Zeilen; „Teil oder Foto ohne Platz“ kam dazu. Beleg: `git diff -U0` der Fehlerliste und der Nachtrag in `docs/entwurf/2026-12-14-fehlerliste-kuerzung-leiste.md`. Dessen erster Satz („drei Lehren … drei alten Zeilen“) ist ebenso überholt.

**V3. `CHANGELOG.md` sagt noch „`schluss-pruefer` folgt“.**
Nach dieser Prüfung nachtragen. Der Eintrag muss dabei unter 2500 Bytes bleiben; `tests/unterlagen.test.mjs` ist jetzt grün (17 von 17).

**V4. Die Mitte-Regel hat kein Design-Helfer gesehen.**
Der `design-pruefer` prüfte nur den ersten Entwurf; die Korrektur nach seinem Befund 2 kam danach. Die Messung des Prüfers und drei Bilder zeigen nichts Auffälliges. Entscheidung von Claude: Reicht das als Ersatz, gehört ein Satz dazu in den PR-Text; sonst ein kurzer Nachlauf des `design-pruefer` auf dem Kopf-Build.

### Kann warten (BACKLOG)

**B1. `.pass-confirmation` zieht seitlich keinen Schutzrand ab** (`app/pass-atlas.css`).
Bei 600×340 px quer mit Rand links 32 klebt die Bestätigung an Rand und Fensterkante (x 32 bis 600, Luft 0 auf beiden Seiten), und mit großer Schrift rollt sie. Sie bleibt im sicheren Bereich. Ab 640 px greift `sm:max-w-lg`; echte Handys sind quer mindestens 640 px breit.

**B2. „34 px höher“ gilt für Safari hochkant, der Test misst den App-Fall.**
Nachgemessen gegen den ersten Entwurf: Safari hochkant (unten 34) 782 → 816 px, also 34 px. Im App-Fall (oben 62, unten 34) 726 → 754 px, also 28 px. Beide Sätze stimmen, nennen aber verschiedene Fälle (PR-Text, `CHANGELOG.md`, Design-Bericht). Ein Halbsatz „in Safari“ reicht.

## 3. Fragen

Alle drei klärt nur ein echtes Gerät; im PR-Text steht dazu bisher nur der Safari-Satz.

1. **Safari am iPhone:** `safe-area-inset-bottom` ist dort 34 nur bei eingeklappter Browserleiste und ändert sich beim Rollen. Springt die feste Leiste dabei?
2. **Chrome am Android:** `viewport-fit=cover` schaltet dort „edge-to-edge“ ein, und der untere Rand ändert sich beim Rollen. Chromium am Rechner stellt das nicht nach.
3. **App vom Home-Bildschirm:** Das Manifest hat `display: standalone` und keinen `apple-mobile-web-app-status-bar-style`. Dann ist der Rand oben vermutlich 0, und der Testfall „oben 62“ wäre ein strengerer Ersatzfall.

## 4. Geprüft und in Ordnung

- **GitHub:** PR #155 offen, Entwurf, ohne Auto-Merge, `mergeable_state: clean`. Bei allen sieben Commits sind Pflicht-Check und Engine-Schnellprüfung in Firefox und WebKit grün; am Ende für `96efbb31` noch einmal abgefragt.
- **Prüfkette:** `node scripts/beleg.mjs HEAD` meldet grün auf `b002d79`, danach nur Übertrags-Pfade. Das Log endet mit „Alle Suiten bestanden“.
- **Rote Zeilen im Protokoll:** Die drei roten `kern-huelle`-Läufe (14:46 bis 14:48 UTC) sind die drei genannten Mutationsproben; die Dauern passen. Das CSS dieser Läufe hat denselben Hash wie der Build des Prüfers aus `b002d79b`.
- **Vorschau:** Der Baum von `vorschau` ist gleich `HEAD^{tree}` (`8be7f2cb`).
- **Neuer Testschritt allein im Runner einer Kopie:** gegen den Kopf-Build grün, gegen den Build von `3504b7fe` rot (Kopfknöpfe im Rand oben).
- **Mitte-Regel in 14 Rand-Fällen** (iPhone hochkant Safari und App, iPhone quer, iPhone mini, Android quer mit Kamera links und rechts, drei Knöpfe rechts, iPad hoch und quer, 600 px quer, Rechner, 320 px), je normal, große Schrift und mit Bewegung:
  - Suche, Pass, Bestätigung, Hilfe, „Für Eltern“ und Vorlese-Leiste liegen im sicheren Bereich und genau in dessen Mitte; 294 Messzeilen, keine rot.
  - Der Pass hat überall 12 px Luft.
  - Mit Bewegung bleibt die Mitte während des Öffnens fest: Tailwind setzt `translate`, die Animation `transform`.
  - Keine Dialogklasse überschreibt die `margin`; die beiden Slots tragen nur `dialog.tsx` und `alert-dialog.tsx`.
- **Ohne Schutzränder, alt gegen neu** (8 Größen von 320 bis 1440 px, normal und groß; vier Dialoge, Bestätigung, Kopf, Sprunglink, je 25 berechnete Eigenschaften): 122 von 128 Ansichten gleich. Die sechs übrigen unterscheiden sich nur im Ladezustand eines nachgeladenen Pass-Teils, in beide Richtungen; das ist ein Rennen der Probe.
- **Pass-Höhenprüfung wackelt nicht:** 40 Läufe ohne und 40 mit sechsfacher CPU-Bremse, immer 754 px nach „`waitFor` plus zwei Bilder“.
- **Unterlagen:** Fehlerliste 39 988 von 40 000 Bytes, `STATUS.md` nennt die Zahl seit `96efbb31` richtig. Der PR-Text auf GitHub ist bis auf die Fußzeile gleich dem Entwurf, ohne Modellnamen; `kern-huelle` ist ein gültiger Suitenname.
- **Regeln:** Pass, IDs, Links und Offline sind nicht berührt; keine neuen Pakete oder Bilder.
- **Aufgeräumt:** Alle Server des Prüfers beendet, `git status` sauber, im Repository nichts geändert.

## 5. Nicht geprüft

- Echte Geräte (siehe Fragen).
- Firefox und WebKit mit Schutzrändern: Die Ränder lassen sich nur in Chromium nachstellen; ohne Ränder sind beide Engines in der CI grün.
- Bildschirmleser.
- Kindertext des Neuigkeiten-Eintrags `leiste-frei`: Die `kinder-redaktion` lief nicht; es sind zwei kurze Sätze.
- Stilvergleich (17 Ansichten), `css-reihenfolge --sieger` und die Viewport-Meta-Probe am alten Stand nicht selbst wiederholt.
- `test:full` lief nicht; für diesen PR laut Ablauf nicht nötig.

## Ideen

1. **„Mutation je Regel“ als Werkzeug.** Ein kleines Skript nimmt jede Deklaration des Diffs mit `safe-area` oder `--kern-schutz` einzeln aus einer Kopie von `dist/` und fährt die passende Suite mit `QA_DIST`. Von Hand waren das neun Proben zu je rund 30 s, und sie zeigten sieben ungeschützte Regeln (V1), die schon die Code-Prüfung gemeldet hatte.
2. **Offene Dialoge im Stilvergleich.** Er zeigt Suche, Hilfe, „Für Eltern“ und Bestätigung bisher nicht. Die Probe des Prüfers (122 von 128 gleich) musste das von Hand nachholen, obwohl der PR genau diese Teile ändert.

## Für meine Anleitung

1. **Schutzrand-PRs:** `Emulation.setSafeAreaInsetsOverride` setzt die Ränder in Chromium auch ohne `viewport-fit=cover`. Ein roter Lauf am alten Stand belegt darum die fehlenden Abstände, nicht das Meta-Tag; das hält nur der Unit-Test. Dazu die Fälle, die `SCHUTZ_FAELLE` nicht hat: Safari hochkant (oben 0, unten 34), Kamera rechts, iPad, eine Breite unter 640 px quer.
2. **Eigene Dialog-Proben:** Nach dem Schließen eines Alert-Dialogs erst auf `detached` warten, dann Escape; sonst trifft die Taste den schließenden Dialog, und der Pass bleibt offen (30 s Hänger). Beim Vergleich alt gegen neu am Pass auf den nachgeladenen Teil warten statt fest zu pausieren; sonst entstehen Scheinunterschiede (6 von 128).

## Was daraus wurde

- V1: Die Vorlese-Leiste misst jetzt auch ihre Mitte (`schutzMitte` in `tests/browser/kern-huelle.mjs`, waagerecht; Dialoge und Bestätigung waagerecht und senkrecht). Mutationsprobe ohne die Regel `.earth-app .speech-player { margin-left }`: rot („Android quer: Vorlese-Leiste … Abweichung -16.0 px“); mit der Regel grün auf dem geprüften Build. Die übrigen sechs Regeln stehen als „ungemessen“ im Kommentar über `SCHUTZ_FAELLE` und im BACKLOG (Punkt 14, mit den Fällen, die sie messen würden). Der PR-Text sagt „K2 zum Teil“.
- V2: `CHANGELOG.md` zählt fünf Lehren (zwei neue Zeilen, drei Ergänzungen) und vier gekürzte alte Zeilen; der erste Satz des Kürzungsberichts ist richtiggestellt.
- V3: `CHANGELOG.md` nennt die Funde der Schlussprüfung unter „Messwerte“ (nur der `schluss-pruefer` 4, 1 weiterer ins BACKLOG).
- V4: Kein Nachlauf des `design-pruefer`. Ersatz ist die Messung dieses Berichts (14 Rand-Fälle, je normal, große Schrift und mit Bewegung, 294 Messzeilen, keine rot) mit den drei Bildern und den eigenen Bildern vom Pass quer und von der Vorlese-Leiste; der PR-Text sagt das in einem Satz.
- B1: BACKLOG, Punkt 14, „Nach PR #155 offen“.
- B2: PR-Text sagt „in Safari hochkant 34 px“; `CHANGELOG.md` nannte den Fall schon. Der Design-Bericht bleibt wörtlich.
- Fragen 1 bis 3: BACKLOG, Punkt 14 („Am echten Gerät klären“); der Nutzer schaut am iPhone.
- Idee 1: BACKLOG, bei der Prüfung „tote Regeln“.
- Idee 2: BACKLOG (Technik und Prüfung, „Offene Dialoge im Stilvergleich“).
- Für meine Anleitung 1: übernommen in `.claude/agents/schluss-pruefer.md`: „Schutzrand-PRs“, „auch ohne `viewport-fit=cover`“.
- Für meine Anleitung 2: übernommen in `.claude/agents/schluss-pruefer.md`: „Eigene Dialog-Proben“, „erst auf `detached` warten“.
