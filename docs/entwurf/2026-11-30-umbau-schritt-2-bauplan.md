# Bauplan Umbau-Schritt 2: Schriften (30.11.2026)

Stand: Plan von Claude zum freigegebenen [Entwurf](2026-11-25-design-umbau.md), Abschnitt „Schritt 2“. Er nimmt die [Vorprüfung](2026-11-30-schriften-vorpruefung.md) und die Entscheidung zu Andika aus `STATUS.md` (30.11.2026) auf. Alle Zahlen unten sind am 30.11.2026 gemessen, auf Stand `ba60b17`. Gemessen wurde in einer Wegwerf-Kopie im Scratchpad, im Repository ist nichts geändert. Gegenlesen: `code-pruefer`. Gebaut wird nach dem Fleisch-Paket oder parallel dazu auf einem eigenen Branch, weil sich die beiden PRs keine Datei teilen.

## Was Kinder merken

- Die Textschrift wird Andika, eine Schrift für Leseanfänger. Großes I und kleines l sind gut zu unterscheiden („Illi, die Igelin“), a und g haben die Schulform.
- Überschriften werden Bricolage Grotesque, wie in der Stilprobe C „Kompass“.
- Namen wie „Białowieża“, „Hōryū-ji“ oder „Rabīndranāth Ṭhākur“ bleiben in einer Schrift.
- Beim Laden springt der Text nicht: Bis die Schrift da ist, steht der Text in einer Ersatzschrift mit denselben Maßen.
- Die Seite lädt beim Start nicht mehr als heute, offline geht weiter alles.

## Entscheidungen

### E1 Textschrift: eigener Zuschnitt aus Andika 7.000, umbenannt

- **Quelle:** `https://software.sil.org/downloads/r/andika/Andika-7.000.zip`, SHA-256 `88ba6ea41ef4a8e5214b090df8fa2983be1babe4843efaa99cdb6078b0e2c070`. Am 30.11.2026 wieder geladen, die Prüfsumme stimmt. Das Archiv enthält `web/Andika-*.woff2` (je rund 300 KB, 4234 Glyphen, Latein, Kyrillisch und mehr) und `OFL.txt` mit „Reserved Font Names "Andika" and "SIL"“. Andika 7.000 hat die Stärken Regular, Medium, SemiBold und Bold.
- **Name:** „WunderKompass Text“, in den Namenseinträgen 1, 3, 4 und 6. Kein Eintrag nennt als Schriftname „Andika“ oder „SIL“. So verlangt es die Lizenz, weil der Zuschnitt eine veränderte Fassung ist (OFL Punkt 3, FAQ 2.6). Unverändert bleiben Copyright (0), Hersteller und Gestalter (8, 9), Lizenz und Lizenz-Adresse (13, 14).
- **Stärken: 500 und 700.** Fließtext wird Medium (500) statt Regular (400). Das Vergleichsbild bei 390 px zeigt: 400 ist sichtbar heller als das heutige Nunito 500, 500 ist so kräftig wie heute.
  - Grund: Kinder lesen oft auf dem Handy, auch draußen, und die gewohnte Textstärke bleibt.
  - Hervorhebungen in 700 heben sich weiter deutlich ab.
  - Die Bytes bleiben gleich: Eine Angabe 400 nimmt im Browser die 500, weil es keine 400 gibt (Regel der Schriftauswahl in CSS).
  - Bild: [`vergleich-390.png`](2026-11-30-umbau-schritt-2-bauplan/vergleich-390.png) (oben heute Nunito 500, dann Andika 400, dann Andika 500).
- **Keine Kursive**, wie heute bei Nunito.
- **Ohne Hinting** (`--no-hinting`). Das macht die Datei je Stärke von 26 auf 17 KB kleiner. Hinting sind eingebaute Hilfen für sehr kleine Schrift auf alten Windows-Bildschirmen; heutige Browser glätten selbst. Ob das auf Windows gut aussieht, sehen wir erst auf einem echten Gerät, nicht im Container (Risiko unten).

### E2 Zuschnitt: zwei Dateien je Stärke

| Teil | Zeichen | Größe je Stärke (gemessen) |
|---|---|---|
| `latin` | Bereich von Google und Fontsource wie heute bei Nunito, dazu ← ↑ → ↓ ↔ √ ≈ (U+2190–2194, U+221A, U+2248; alle in Andika enthalten) | 16,9 KB (500: 17,7 KB) |
| `latin-ext` | U+0100–024F, U+1E00–1EFF, U+2020, U+2113 | 20,9 KB (500: 21,9 KB) |

- Die App braucht über U+00FF hinaus diese lateinischen Zeichen: ā ă ī ł ń ō ū ż ș Ṭ ạ. Gezählt am 30.11.2026 in `app/`, `components/`, `lib/`, alle sind in `latin-ext` enthalten. Pfeile → (68-mal) und ← kommen heute aus der Systemschrift, danach aus der Textschrift.
- Nicht in der Textschrift und wie heute aus der Systemschrift: Griechisch (Δ π), Kyrillisch (6 Buchstaben), drei chinesische Zeichen, ✓ und 🌍.
- `latin-ext` lädt der Browser nur, wenn ein Zeichen daraus auf der Seite steht. Die Vorprüfung hat das in Chromium, Firefox und WebKit gemessen.

### E3 Werkzeug: Skript mit fester Version, die Ergebnisse liegen im Repository

- `scripts/schriften/zuschnitt.py`: lädt das Archiv, prüft die SHA-256, schneidet zu, benennt um und schreibt `app/kern/schriften/wk-text-{latin,latin-ext}-{500,700}.woff2`. Dazu schreibt es `app/kern/schriften/schriften.json` mit den Unicode-Bereichen, den abgedeckten Zeichen je Datei, den Namenseinträgen, der SHA-256 jeder Datei und der Quelle.
- `scripts/schriften/requirements.txt`: `fonttools==4.68.0`, `brotli==1.2.1`, mit `--hash` für jede Datei (`pip install --require-hashes`). Beide sind MIT-lizenziert und kostenlos. fonttools 4.68.0 ist vom 27.10.2026, brotli 1.2.1 vom 22.10.2026; beide sind die neuesten Versionen, die mindestens 7 Tage alt sind. 4.69.1 vom 25.11.2026 ist noch zu jung.
- Das Skript läuft nur von Hand in einer venv, nie im Build oder in der CI. Der Build liest nur die fertigen Dateien. Die liegen unter `app/`, also erfasst der Build-Fingerabdruck sie (`build/learning-fingerprint.mjs` geht durch `app`). Ein Tausch der Schrift macht so den Offline-Vorrat neu.
- **Gleiches Ergebnis bei jedem Lauf:** speichern mit `recalcTimestamp=False`, sonst schreibt fonttools die Uhrzeit in `head.modified`. Beim Bau zweimal laufen lassen und die SHA-256 vergleichen.
- Das Skript prüft am Ende selbst: Kein Namenseintrag 1, 3, 4, 6, 16, 17, 21 oder 22 enthält „Andika“ oder „SIL“; jedes Zeichen der App aus den beiden Bereichen ist abgedeckt.

### E4 Überschriftenschrift: Bricolage aus dem Fontsource-Paket, Fassung `opsz`

- `@fontsource-variable/bricolage-grotesque@5.3.0`, exakt gepinnt (vom 19.07.2026, OFL ohne geschützten Namen, darum ohne Umbenennung). Eigene `@font-face` in `kern.css` mit `unicode-range` für `latin` und `latin-ext`, wie heute bei Nunito, mit den Dateien `bricolage-grotesque-{latin,latin-ext}-opsz-normal.woff2` (76,9 und 30,7 KB). So landen nur diese beiden Dateien im Build.
- Fassung `opsz` (Achsen `wght` und `opsz`) mit `font-optical-sizing: auto`, wie die freigegebene Stilprobe. Die Fassung nur mit `wght` ist bei großer Schrift bis 8 % breiter (Vorprüfung).
- Selbst auf die gebrauchten Stärken zuschneiden (600 bis 800) spart nur 8 KB (gemessen: 69 statt 77 KB). Das lohnt das eigene Werkzeug nicht.
- **„Il“-Frage:** Überschriften in Stärke 740 statt 800. Heute setzen 19 Regeln mit h1 bis h3 die Stärke 750 oder 800 (in 19 Dateien stehen 183 Regeln mit h1 bis h3, gezählt am 30.11.2026). Diese 19 Regeln bekommen `var(--kern-kopf-gewicht)` (740). Regeln mit 500 bis 700 bleiben.
- Bricolage hat kein Ṭ. Darum steht die Textschrift in der Schriftliste der Überschriften gleich danach (E5).

### E5 Schriftlisten und Ersatzschriften

In `kern.css` stehen zwei Kürzel, die alle anderen Regeln nutzen:

```css
--kern-schrift-text: "WunderKompass Text", "WunderKompass Text Ersatz", system-ui, sans-serif;
--kern-schrift-kopf: "Bricolage Grotesque Variable", "Bricolage Ersatz", "WunderKompass Text", "WunderKompass Text Ersatz", system-ui, sans-serif;
```

- „Bricolage Ersatz“ bekommt nur die `unicode-range` von `latin`. So kommt Ṭ beim Laden und danach aus der Textschrift, nicht aus Arial.
- Ersatzschriften: `src: local("Arial"), local("Liberation Sans"), local("Arimo")`. Liberation Sans und Arimo haben genau die Breiten von Arial.
- Die Werte sind gerechnet mit den Breiten echter Kartentexte (23 335 Zeichen aus Titel, Einstieg und Zusammenfassung aller Karten) gegen Liberation Sans:

| Ersatz für | `size-adjust` | `ascent-override` | `descent-override` | `line-gap-override` |
|---|---|---|---|---|
| WunderKompass Text 500 (gegen Arial) | 105,28 % | 115,95 % | 37,10 % | 0 % |
| WunderKompass Text 700 (gegen Arial Bold) | 101,71 % | 120,02 % | 38,41 % | 0 % |
| Bricolage 740, `opsz` 32 (gegen Arial Bold) | 100,31 % | 92,71 % | 26,92 % | 0 % |

- Die Vorprüfung rechnete mit Andika 6.101 und der englischen Buchstabenhäufigkeit von Capsize (104,93 %). Die neuen Werte gelten für 7.000 und deutsche Texte. Das Skript aus E3 gibt sie bei jedem Lauf aus. Ändert sich die Schrift, ändern sich auch die Werte.
- Auf Android gibt es meist kein Arial. Dort greift die Ersatzschrift ohne Anpassung, und beim Laden kann der Text etwas springen. Das wird nicht gemessen; die Suite `performance` misst nur Chromium auf Linux.
- **Kein `preload`**, solange `performance` mit `homeCls ≤ 0,1` und LCP grün bleibt. Gemessen wird vor und nach dem Umbau, beide Werte kommen in den PR-Text.

### E6 Größenbudget in zwei Zahlen

| Schlüssel | Was | Gemessen (Plan) | Grenze |
|---|---|---|---|
| `fontBytesStart` | alle `dist/assets/*.woff2` mit `latin` und ohne `latin-ext` im Namen | 2 × 17,3 + 76,9 = 111,5 KB | 125 000 |
| `fontBytes` | alle `dist/assets/*.woff2` | 111,5 + 2 × 21,4 + 30,7 = 185 KB | 200 000 |

- Heute: Nunito `latin` 39 KB beim Start, beide Dateien 75 KB. Der Start wird also um rund 72 KB größer, fast nur durch Bricolage. Das ist der Preis der freigegebenen Überschriftenschrift. Der Entwurf nannte als Ziel „höchstens etwa 150 KB für alle Schriften“; der Plan liegt mit 185 KB darüber, weil `latin-ext` nur bei Bedarf lädt. Beim Start liegt er mit 112 KB darunter.
- Neu in `performance-budgets.json` unter `build`. Dazu kommt eine Messung in `scripts/performance-budget.mjs` (sonst zählt ein fehlender Wert als Verstoß) und der Schlüssel in `tests/foundation.test.mjs:38`.

### E7 Lizenzen

- `public/licenses/wunderkompass-text-OFL.txt`: oben ein kurzer Hinweis, dann `OFL.txt` aus dem SIL-Archiv unverändert, mit dem Satz zu den geschützten Namen. Der Hinweis: „WunderKompass Text ist eine veränderte Fassung von Andika 7.000 (© SIL Global): zugeschnitten auf lateinische Zeichen, ohne Hinting, umbenannt. Andika und SIL sind geschützte Schriftnamen.“
- `public/licenses/bricolage-grotesque-OFL.txt`: die `LICENSE` aus dem Paket.
- `app/parent-guide.tsx:17`: Der Link „Schrift-Lizenz (Nunito)“ wird zu zwei Links („Schrift-Lizenzen: Text, Überschriften“). Das sind Elterntexte, sie brauchen keine Textrunde.
- `public/licenses/learning-motion.json` betrifft nur die Bewegungsbibliothek (`motion`) und nennt Nunito nicht; kein Skript erzeugt ihn (gesucht am 30.11.2026). Er bleibt, wie er ist.

### E8 Wo die Schriften gelten

- `globals.css:17` (`body`) und `globals.css:16` (`--font-sans`) bekommen `var(--kern-schrift-text)`. Ohne diese Änderung käme die neue Schrift nicht durch (Codeprüfung M1). Dazu `font-weight: 500` wie heute.
- `kern.css`: `h1, h2, h3 { font-family: var(--kern-schrift-kopf); font-optical-sizing: auto; }` dazu `.kern-knopf` in Bricolage 680 wie in der Stilprobe (Knöpfe sind seit Schritt 1 Kern-Bausteine).
- Kopf, Leiste und Fuß bekommen ihre Schrift erst in Schritt 3 (Hülle), Karten- und Spieltitel ohne `h`-Element in den Schritten 5 und 6.
- Zeichnungen: `svg { font-family: "Trebuchet MS", … }` (`kern.css:497`) und `globals.css:121` werden `var(--kern-schrift-text)`. `system-ui` in `book-cell-process-figure.css` und `book-gene-figures.css` ebenso. Andika 500 ist im Mittel 3,7 % breiter als Nunito 500 (gemessen an denselben Kartentexten); bei den Zeichnungen hängt es vom Vergleich mit Trebuchet ab. Meldet die Prüfung `text-geometry` mehr als wenige Zeichnungen, bleibt `svg` in diesem Schritt bei Trebuchet, und die Zeichnungen bekommen einen eigenen Schritt (wie im Entwurf).
- Silbentrennung bleibt, wie sie ist: Heute trennen nur die Überschriften von „Was ist neu?“, und keins unter 10 Buchstaben (`kern.css:457`, Test `kern-huelle.mjs:720`). Die Zeilenangabe `kern.css:313-317` im Entwurf ist veraltet. Kein `hyphens: manual`.

## Vorgehen (kleine Schritte, je ein Commit)

1. **Werkzeug und Dateien:** `scripts/schriften/zuschnitt.py`, `requirements.txt`, die vier Andika-Dateien, `schriften.json`, beide Lizenzdateien. Zweimal laufen lassen, die SHA-256 müssen gleich sein. `pnpm add -E @fontsource-variable/bricolage-grotesque@5.3.0`.
2. **Unit-Test `tests/schriften.test.mjs`** (vor dem Einbau, er schützt Kinder vor Kästchen statt Buchstaben):
   - Jede Datei in `app/kern/schriften/` steht mit SHA-256 in `schriften.json`, und jede dort genannte Datei gibt es.
   - Kein Namenseintrag in `schriften.json` enthält „Andika“ oder „SIL“ (Lizenz).
   - Jedes Zeichen aus `app/`, `components/` und `lib/` in den Bereichen von `latin` oder `latin-ext` ist in einer Datei abgedeckt. Kommt mit neuen Inhalten ein Name mit neuem Buchstaben, wird der Test rot. Dann läuft das Skript neu, mit einem größeren Bereich.
   - Die `unicode-range` der Textschrift in `kern.css` ist gleich den Bereichen in `schriften.json`.
3. **Einbau:** `@font-face` (vier Dateien Text, zwei Bricolage, drei Ersatz) und die Kürzel in `kern.css`, `globals.css:16-17`, h1 bis h3, `.kern-knopf`, die 19 Regeln mit 750/800, `svg`.
4. **Budget:** E6.
5. **Browser-Tests anpassen,** in einem Durchgang (nach Wortlaut und Auslöser gesucht: `Nunito`, `document.fonts`, `fontFamily`):
   - `kern-huelle.mjs:160-188`: Grundlage „WunderKompass Text“ geladen, Schriftliste beginnt damit, „Białowieża“ lädt die Datei mit U+0100; neu: eine Überschrift ist in Bricolage geladen, und „Ṭ“ in einer Überschrift kommt aus der Textschrift, nicht aus der Ersatzschrift.
   - `offline-cold.mjs:78-83`: Offline geladen sind „WunderKompass Text“ 500 und 700 und Bricolage. Eine fehlende Überschriftenschrift fällt dann offline auf (Codeprüfung M4).
   - `tests/offline-assets.test.mjs`: nennt Nunito; auf die neuen Dateien umstellen.
6. **Nunito entfernen:** `pnpm remove @fontsource-variable/nunito`, im selben Commit `kern.css:3-21`, `public/licenses/nunito-OFL.txt` und der Link. Danach in `app/`, `components/`, `tests/` nach `nunito` und `@fontsource` suchen, weil Vite ein fehlendes `url()` nur als Warnung meldet.
7. **„Was ist neu?“**: ein kurzer Eintrag („Neue Schrift: Buchstaben wie I und l sind jetzt leichter zu unterscheiden.“), geschrieben vom `karten-autor`, geprüft von der `kinder-redaktion`.

## Prüfen

- `pnpm run check` (im Hintergrund, lange Frist).
- Gleich nach dem Einbau einzeln: `kontrast`, `kern-huelle`, `offline-cold`, `performance` (vorher und nachher), `text-geometry`, in Chromium. `offline-cold` dazu in WebKit, das macht die WebKit-Kurzprüfung. Suiten, deren Kommentar ein Sonderverhalten von Firefox oder WebKit nennt und die Schrift berühren, einzeln in dieser Engine (Regel „Engine-Sonderverhalten“).
- Weil `app/kern/kern.css` sich ändert: `node tests/browser/run.mjs --suite full core offline-cold-full` (rund 18 Minuten).
- Danach die CI-Vollprüfung von Hand (`workflow_dispatch`), weil sich Textbreiten überall ändern (Buch, Labore, Tiere, Reisen) und die Vollprüfung alle drei Engines sieht.
- `design-pruefer`: Bilder in 320, 390, 768, 1280, 1440 px, Start, Karte, Spiel, Buch, Pass, auch „Große Schrift“. Achten auf: Umbrüche in Knöpfen bei 320 px (Text 3,7 % breiter), Überschriften mit I, Zeichnungen, „Białowieża“.
- `code-pruefer` auf den Diff, `schluss-pruefer` vor dem PR-Link.
- Vorschau-Link mit dem Hinweis, auf dem eigenen Handy und, wenn möglich, auf einem Windows-Rechner anzusehen (Hinting).

## Wege (Regel „Alle Wege prüfen“)

- **Erster Besuch online:** Ersatzschrift mit gleichen Maßen, dann die echte Schrift (`font-display: swap`).
- **Offline nach Update:** Neue Schriftdateien haben neue Namen mit Prüfsumme. Die Offline-Liste nimmt jede `.woff2` von selbst auf (`build/learning-assets.mjs`), der Fingerabdruck ändert sich, der Worker legt einen neuen Vorrat an. Das prüft `offline-cold`.
- **Offline-Kaltstart ohne neue Dateien:** Der alte Vorrat hat Nunito und die alte CSS, beides passt zusammen. Gemischte Stände gibt es nicht, weil CSS und Schrift im selben Vorrat liegen.
- **„Große Schrift“** (`.large-reading`): Größen bleiben, nur die Schrift ist neu. Bilder vom `design-pruefer` auch in diesem Zustand.
- **Pass, IDs, Links:** nicht berührt.

## Risiken

- **Windows ohne Hinting:** Kleine Schrift könnte auf alten Bildschirmen weicher aussehen. Gegenmittel: Der Nutzer sieht die Vorschau, wenn möglich auch auf Windows. Fällt es auf, liefert das Skript mit einer Zeile mehr die Fassung mit Hinting (26 statt 17 KB je Datei, `fontBytesStart` dann rund 130 KB, Grenze anpassen).
- **Textbreiten:** Fließtext wird im Mittel 3,7 % breiter. Lange Wörter in schmalen Knöpfen bei 320 px können umbrechen. Das prüfen `design-pruefer` und die Vollprüfung (`text-geometry`).
- **Android ohne Arial:** Die Ersatzschrift passt dort nicht genau (E5). Nicht messbar im Container.
- **Neue Buchstaben in neuen Inhalten** (z. B. eine Person mit ő): Der Unit-Test aus Schritt 2 wird rot, das Skript läuft neu. Das ist gewollt.

## Nicht in diesem Schritt

- Schrift von Kopf, Leiste und Fuß (Schritt 3), Karten- und Spieltitel ohne `h`-Element (Schritte 5 und 6).
- Kyrillisch und Griechisch in der Textschrift: Heute stehen 6 kyrillische und 2 griechische Zeichen in der App, sie kommen wie heute aus der Systemschrift.
- Nachtmodus (Schritt 8).

## So wurde gemessen (zum Nachmachen)

In einer venv im Scratchpad mit `fonttools==4.68.0` und `brotli==1.2.1`: `pyftsubset Andika-<Stärke>.woff2 --unicodes=<Bereich> --flavor=woff2 --no-hinting`, Größen mit `ls -l`. Abdeckung mit `TTFont(...).getBestCmap()`. Bricolage: `npm pack @fontsource-variable/bricolage-grotesque@5.3.0`, Achsen aus `fvar`, Zuschnitt mit `fontTools.varLib.instancer`. Breiten: Summe der Vorschubbreiten (`hmtx`) über die Kartentexte, geteilt durch die Zeichenzahl. Liberation Sans aus `/usr/share/fonts/truetype/liberation/` (gleiche Breiten wie Arial); daraus `size-adjust` = Breite der Schrift / Breite der Ersatzschrift und `ascent-override` = hhea-Ascent / (Einheiten je Geviert × `size-adjust`). Vergleichsbild: Playwright-Chromium, 390 px breit, `deviceScaleFactor` 2.
