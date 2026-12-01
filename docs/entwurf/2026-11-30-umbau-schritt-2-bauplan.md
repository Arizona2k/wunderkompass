# Bauplan Umbau-Schritt 2: Schriften (30.11.2026)

Stand: Plan von Claude zum freigegebenen [Entwurf](2026-11-25-design-umbau.md), Abschnitt „Schritt 2“. Er nimmt die [Vorprüfung](2026-11-30-schriften-vorpruefung.md) und die Entscheidung zu Andika aus `STATUS.md` (30.11.2026) auf. Gemessen am 30.11.2026 auf Stand `ba60b17`. Gegengelesen vom `code-pruefer` ([Bericht](2026-11-30-umbau-schritt-2-codepruefung.md)); seine Befunde sind unten eingearbeitet, die Entscheidungen stehen im Abschnitt „Codeprüfung: Entscheidungen“. Gebaut wird auf dem Branch `claude/schriften-schritt-2`, getrennt vom Fleisch-Paket. Diese Datei und der Bericht der Codeprüfung liegen gleichlautend auch auf dem Arbeitsbranch des Fleisch-Pakets, damit sich die beiden PRs nicht stören; Änderungen kommen in beide.

## Was Kinder merken

- Die Textschrift wird Andika, eine Schrift für Leseanfänger. Großes I und kleines l sind gut zu unterscheiden („Illi, die Igelin“), a und g haben die Schulform.
- Überschriften und die großen Knöpfe werden Bricolage Grotesque, wie in der Stilprobe C „Kompass“.
- Namen wie „Białowieża“, „Hōryū-ji“ oder „Rabīndranāth Ṭhākur“ bleiben in einer Schrift.
- Beim Laden springt der Text nicht: Bis die Schrift da ist, steht der Text in einer Ersatzschrift mit denselben Maßen. Ein Test lädt die Schriften absichtlich langsam und prüft das.
- Die Zeichnungen bleiben in diesem Schritt, wie sie sind; sie bekommen einen eigenen Schritt.
- Offline geht weiter alles.

## Entscheidungen

### E1 Textschrift: eigener Zuschnitt aus Andika 7.000, umbenannt

- **Quelle:** `https://software.sil.org/downloads/r/andika/Andika-7.000.zip`, SHA-256 `88ba6ea41ef4a8e5214b090df8fa2983be1babe4843efaa99cdb6078b0e2c070`. Das Archiv enthält `web/Andika-*.woff2` (je rund 300 KB, 4234 Glyphen) und `OFL.txt` mit „Reserved Font Names "Andika" and "SIL"“. Andika 7.000 hat die Stärken Regular, Medium, SemiBold und Bold, dazu Kursive.
- **Name:** „WunderKompass Text“, in den Namenseinträgen 1, 3, 4 und 6, bei Medium auch 16. Kein Eintrag 1, 3, 4, 6, 16, 17, 21 oder 22 nennt „Andika“ oder „SIL“. So verlangt es die Lizenz, weil der Zuschnitt eine veränderte Fassung ist (OFL Punkt 3, FAQ 2.6). Unverändert bleiben Copyright (0), Hersteller und Gestalter (8, 9), Lizenz und Lizenz-Adresse (13, 14); sie nennen SIL zu Recht.
- **Der Lizenztext (Eintrag 13) bleibt in jeder Datei**, obwohl er je Datei rund 2 KB kostet: Die OFL verlangt Copyright und Lizenz bei jeder Kopie, auch bei einzeln ausgelieferten Schriftdateien.
- **Stärken: 500 und 700.** Fließtext wird Medium (500) statt Regular (400). Das Vergleichsbild bei 390 px zeigt: 400 ist sichtbar heller als das heutige Nunito 500, 500 ist so kräftig wie heute.
  - Grund: Kinder lesen oft auf dem Handy, auch draußen, und die gewohnte Textstärke bleibt.
  - Hervorhebungen in 700 heben sich weiter deutlich ab.
  - Eine Angabe 400 nimmt im Browser die 500, weil es keine 400 gibt (Regel der Schriftauswahl in CSS).
  - Bild: [`vergleich-390.png`](2026-11-30-umbau-schritt-2-bauplan/vergleich-390.png) (oben heute Nunito 500, dann Andika 400, dann Andika 500).
- **Keine Kursive**, wie heute bei Nunito.
- **Ohne Hinting.** Hinting sind eingebaute Hilfen für sehr kleine Schrift auf alten Windows-Bildschirmen; heutige Browser glätten selbst. Ob das auf Windows gut aussieht, sehen wir erst auf einem echten Gerät (Risiko unten).
- **Ohne Graphite-Tabellen** (Silf, Glat, Gloc, Feat, Silt). So zeichnen alle Browser mit denselben OpenType-Regeln, auch Firefox, das Graphite sonst nutzen würde.

### E2 Zuschnitt: zwei Dateien je Stärke

| Teil | Zeichen | Größe 500 / 700 (gemessen) |
|---|---|---|
| `latin` | Bereich von Google und Fontsource wie heute bei Nunito, dazu ← ↑ → ↓ ↔ √ ≈ (U+2190–2194, U+221A, U+2248) | 19 828 / 19 136 Byte |
| `latin-ext` | U+0100–024F, U+1E00–1EFF, U+2020, U+2070–209F (hoch- und tiefgestellte Zeichen wie in H₂O), U+2113 | 25 956 / 24 996 Byte |

- Die App braucht über U+00FF hinaus diese lateinischen Zeichen: ā ă ī ł ń ō ū ż ș Ṭ ạ, dazu ₂ in einer Zeichnung. Alle stehen in `latin-ext`. Pfeile → (68-mal) und ← kommen heute aus der Systemschrift, danach aus der Textschrift.
- Die hoch- und tiefgestellten Zeichen stehen in `latin-ext`, nicht in `latin`: In `latin` kosteten sie je Datei rund 2 KB beim Start (gemessen), gebraucht werden sie selten.
- Nicht in der Textschrift und wie heute aus der Systemschrift: Griechisch (Δ π), Kyrillisch (6 Buchstaben), drei chinesische Zeichen, ✓ und 🌍. Diese Liste steht fest im Test (Vorgehen 2); jedes neue Zeichen außerhalb der Bereiche macht ihn rot.
- Gezählt wird in `app/`, `components/`, `lib/` und in `public/world/photo-credits.json` (Bildnachweise mit Namen).
- `latin-ext` lädt der Browser nur, wenn ein Zeichen daraus auf der Seite steht. Die Vorprüfung hat das in Chromium, Firefox und WebKit gemessen.

### E3 Werkzeug: Skript mit fester Version, die Ergebnisse liegen im Repository

- `scripts/schriften/zuschnitt.py`: liest das Archiv (oder lädt es), prüft die SHA-256, schneidet zu, benennt um und schreibt `app/kern/schriften/wk-text-{latin,latin-ext}-{500,700}.woff2`. Dazu schreibt es `app/kern/schriften/schriften.json` mit den Unicode-Bereichen, den abgedeckten Zeichen je Datei, den Namenseinträgen, der SHA-256 jeder Datei und der Quelle. Am Ende gibt es die Werte der Ersatzschrift aus (E5).
- `scripts/schriften/requirements.txt`: `fonttools==4.68.0`, `brotli==1.2.1`, exakt gepinnt wie alle Pakete, ohne `--hash`. Beide sind MIT-lizenziert und kostenlos, fonttools 4.68.0 ist vom 27.10.2026, brotli 1.2.1 vom 22.10.2026; beide sind die neuesten Versionen, die mindestens 7 Tage alt sind. Ohne `--hash`, weil das Skript nur von Hand läuft und der Unit-Test die SHA-256 jeder erzeugten Datei prüft: Ein verändertes Paket könnte nur andere Dateien erzeugen, und die stünden im Diff.
- Das Skript läuft nur von Hand in einer venv im Scratchpad, nie im Build oder in der CI. `.gitignore` kennt `.venv/` und `__pycache__/`. Der Build liest nur die fertigen Dateien. Die liegen unter `app/`, also erfasst der Build-Fingerabdruck sie (`build/learning-fingerprint.mjs` geht durch `app`). Ein Tausch der Schrift macht so den Offline-Vorrat neu.
- **Gleiches Ergebnis bei jedem Lauf:** `TTFont(..., recalcTimestamp=False)`, sonst schreibt fonttools die Uhrzeit in `head.modified`. Zwei Läufe ergeben dieselben Bytes (geprüft).
- Das Skript bricht selbst ab, wenn ein Namenseintrag 1, 3, 4, 6, 16, 17, 21 oder 22 noch „Andika“ oder „SIL“ enthält, wenn ein Zeichen der App aus den Bereichen fehlt oder wenn `OFL.txt` den Satz zu den geschützten Namen nicht mehr hat.

### E4 Überschriftenschrift: Bricolage aus dem Fontsource-Paket, Fassung `opsz`

- `@fontsource-variable/bricolage-grotesque@5.3.0`, exakt gepinnt (vom 19.07.2026, OFL ohne geschützten Namen, darum ohne Umbenennung). Eigene `@font-face` in `kern.css` mit `unicode-range` für `latin` und `latin-ext`, mit den Dateien `bricolage-grotesque-{latin,latin-ext}-opsz-normal.woff2` (76 888 und 30 736 Byte, gemessen). So landen nur diese beiden Dateien im Build.
- Fassung `opsz` (Achsen `wght` und `opsz`) mit `font-optical-sizing: auto`, wie die freigegebene Stilprobe. Die Fassung nur mit `wght` ist bei großer Schrift bis 8 % breiter (Vorprüfung).
- Selbst auf die gebrauchten Stärken zuschneiden spart nur 8 KB (gemessen: 69 statt 77 KB). Das lohnt das eigene Werkzeug nicht.
- **„Il“-Frage:** Überschriften in Stärke 740 statt 800. Heute setzen 19 Regeln mit h1 bis h3 die Stärke 750 oder 800 (183 Regeln mit h1 bis h3 in 19 Dateien, gezählt am 30.11.2026, vom `code-pruefer` bestätigt). Diese 19 Regeln bekommen `var(--kern-kopf-gewicht)` (740), dazu die zwei Dialogtitel, die eigene Regeln haben: `pass-atlas.css:5` (750) und `globals.css:131` (`.parent-guide>[data-slot="dialog-title"]`, 800). Regeln mit 500 bis 700 bleiben.
- **Knöpfe:** `.primary-button`, `.secondary-button` und `.kern-knopf` bekommen Bricolage 680, wie `.knopf` in der Stilprobe. Alle drei zusammen, sonst stünden zwei Knopfschriften nebeneinander. Die Regel steht in `kern.css` nach `.kern-knopf { font: inherit }`. Antwort- und Wahlknöpfe (`quiz-answer`, `.visual-choice button`, `model-choice`) bleiben in der Textschrift, weil dort gelesen wird.
- Bricolage hat kein Ṭ und lässt U+1EA0–1EF1 aus (Vietnamesisch, eine eigene Datei im Paket; „ạ“ in Hạ Long). Darum steht die Textschrift in der Schriftliste der Überschriften gleich danach (E5).

### E5 Schriftlisten und Ersatzschriften

In `kern.css` stehen zwei Kürzel, die alle anderen Regeln nutzen:

```css
--kern-schrift-text: "WunderKompass Text", "WunderKompass Text Ersatz", system-ui, sans-serif;
--kern-schrift-kopf: "Bricolage Grotesque Variable", "Bricolage Ersatz", "WunderKompass Text", "WunderKompass Text Ersatz", system-ui, sans-serif;
```

- **Reihenfolge der `@font-face`:** je Schrift zuerst `latin-ext`, dann `latin`, wie heute bei Nunito. Die Bereiche überschneiden sich (U+0131, U+0152–0153, U+2020), und bei Überschneidung gewinnt die zuletzt geschriebene Regel. So lädt ein „œ“ die Startdatei, nicht die Erweiterung.
- **Ersatzschriften mit den Namen der einzelnen Datei:** `local()` sucht nach dem vollen Namen einer Schriftdatei. `local("Liberation Sans")` ist die normale Datei; Chromium und Firefox verfetten sie nicht, wenn die Regel 700 angibt (vom `code-pruefer` gemessen: 9 % zu schmal). Darum:
  - „WunderKompass Text Ersatz“, `font-weight: 500`: `local("Arial"), local("ArialMT"), local("Liberation Sans"), local("LiberationSans"), local("Arimo")`.
  - „WunderKompass Text Ersatz“, `font-weight: 700`: `local("Arial Bold"), local("Arial-BoldMT"), local("Liberation Sans Bold"), local("LiberationSans-Bold"), local("Arimo Bold"), local("Arimo-Bold")`.
  - „Bricolage Ersatz“, `font-weight: 700`, nur mit der `unicode-range` von `latin` (so kommen Ṭ und ạ beim Laden aus der Textschrift oder ihrem Ersatz): dieselben fetten Namen. Knöpfe in 680 nehmen diese Regel (nächste Stärke).
  - Liberation Sans und Arimo haben genau die Breiten von Arial.
- Die Werte sind gerechnet mit den Breiten echter Kartentexte (23 335 Zeichen aus Titel, Einstieg und Zusammenfassung aller Karten) gegen Liberation Sans:

| Ersatz für | `size-adjust` | `ascent-override` | `descent-override` | `line-gap-override` |
|---|---|---|---|---|
| WunderKompass Text 500 (gegen Arial) | 105,28 % | 115,95 % | 37,10 % | 0 % |
| WunderKompass Text 700 (gegen Arial Bold) | 101,71 % | 120,02 % | 38,41 % | 0 % |
| Bricolage 740, `opsz` 32 (gegen Arial Bold) | 100,31 % | 92,71 % | 26,92 % | 0 % |

- Das Skript aus E3 gibt die Werte für die Textschrift bei jedem Lauf aus. Für Bricolage stimmen sie bei `opsz` 32; bei 18 px in Knöpfen weicht die Breite etwas ab. Das misst der Test mit verzögerten Schriften (Vorgehen 5).
- Auf Android gibt es meist kein Arial. Dort greift die Ersatzschrift ohne Anpassung, und beim Laden kann der Text etwas springen. Das wird nicht gemessen.
- **Kein `preload`.** Ob der Text beim Laden springt, kann die Suite `performance` nicht zeigen: Sie lädt ungebremst, die Schriften sind fast sofort da (`tests/browser/foundation.mjs:12`). Darum prüft ein eigener Test mit absichtlich verzögerten Schriften (Vorgehen 5). `performance` misst CLS und LCP trotzdem vorher und nachher, beide Werte kommen in den PR-Text.

### E6 Größenbudget in zwei Zahlen

| Schlüssel | Was | Gemessen | Grenze |
|---|---|---|---|
| `fontBytesStart` | die drei Startdateien: Textschrift `latin` 500 und 700, Bricolage `latin` | 19 828 + 19 136 + 76 888 = 115 852 Byte | 125 000 |
| `fontBytes` | alle sechs Schriftdateien | 115 852 + 25 956 + 24 996 + 30 736 = 197 540 Byte | 210 000 |

- Heute: Nunito `latin` 39 KB beim Start, beide Dateien 75 KB. Der Start wird also um rund 77 KB größer, fast nur durch Bricolage. Das ist der Preis der freigegebenen Überschriftenschrift. Der Entwurf nannte als Ziel „höchstens etwa 150 KB für alle Schriften“; alle sechs Dateien liegen mit 198 KB darüber, aber `latin-ext` lädt nur bei Bedarf. Beim Start liegen sie mit 116 KB darunter.
- Neu in `performance-budgets.json` unter `build`, dazu die Messung in `scripts/performance-budget.mjs` und der Schlüssel in `tests/foundation.test.mjs:38`.
- **Eine fehlende Schrift fällt auf:** `measureBuild` bricht ab, wenn nicht genau sechs `.woff2` im Build liegen, wie heute bei `journeyData`. Sonst gälte `fontBytes = 0` als bestanden, etwa wenn ein `url()` nicht stimmt (Vite warnt dann nur).
- Eingeteilt wird nach dem Grundnamen vor dem Hash von Vite (`assets/[name]-[hash].woff2`): Start ist `/^(wk-text|bricolage-grotesque)-latin-(?!ext)/`. Der Testordner für `measureBuild` (`tests/foundation.test.mjs:8-21`) bekommt je eine `latin`- und eine `latin-ext`-Datei.

### E7 Lizenzen

- `public/licenses/wunderkompass-text-OFL.txt`: oben ein kurzer Hinweis, dann `OFL.txt` aus dem SIL-Archiv, mit dem Satz zu den geschützten Namen. Der Text ist unverändert, nur die Zeilenenden sind LF statt CRLF (sonst hält der Push-Wächter den Commit wegen `git diff --check` an). Der Hinweis sagt das. Er nennt die veränderte Fassung: „WunderKompass Text ist eine veränderte Fassung von Andika 7.000 (© SIL Global): zugeschnitten auf lateinische Zeichen, ohne Hinting, umbenannt. Andika und SIL sind geschützte Schriftnamen.“
- `public/licenses/bricolage-grotesque-OFL.txt`: die `LICENSE` aus dem Paket (LF, ohne Leerzeichen am Zeilenende, vom `code-pruefer` geprüft).
- `app/parent-guide.tsx:17`: Der Link „Schrift-Lizenz (Nunito)“ wird zu zwei Links („Schrift-Lizenzen: Text, Überschriften“). Das sind Elterntexte, sie brauchen keine Textrunde.
- Neuer Unit-Test: Jeder Link `/licenses/…` in `app/` zeigt auf eine Datei in `public/licenses/`. Er fängt einen toten Link nach dem Entfernen von Nunito ab.
- `public/licenses/learning-motion.json` betrifft nur die Bewegungsbibliothek und nennt Nunito nicht. Er bleibt, wie er ist.

### E8 Wo die Schriften gelten

- `globals.css:17` (`body`) und `globals.css:16` (`--font-sans`) bekommen `var(--kern-schrift-text)`. Ohne diese Änderung käme die neue Schrift nicht durch. Dazu `font-weight: 500` wie heute.
- `kern.css`: `h1, h2, h3 { font-family: var(--kern-schrift-kopf); font-optical-sizing: auto; }`, dazu die drei Knopfklassen (E4).
- h4 bis h6 bleiben in der Textschrift (fett). Das sieht der `design-pruefer` sich im Buch und in den Laboren an, wo viele h4 neben h3 stehen.
- Kopf, Leiste und Fuß bekommen ihre Schrift erst in Schritt 3 (Hülle), Karten- und Spieltitel ohne `h`-Element in den Schritten 5 und 6.
- **Zeichnungen bleiben in diesem Schritt bei Trebuchet:** `svg { font-family: "Trebuchet MS", … }` (`kern.css:497`), `globals.css:121` und `system-ui` in `book-cell-process-figure.css` und `book-gene-figures.css` ändern sich nicht. Grund (Codeprüfung M2): Es gibt keine einzelne Prüfung für Beschriftungen in Zeichnungen; 19 Hilfsdateien messen sie mit `getBBox` in vollen Suiten, und im Container fehlt Trebuchet, Tests vergleichen also mit Liberation Sans. `kern.css:493-497` sagt selbst, dass schon Nunito Zahlen aus den Bildern schob. Die Zeichnungen bekommen einen eigenen Schritt (BACKLOG), mit dem Attribut `fontFamily="sans-serif"` in `app/people-astronomy-evidence.tsx:6,23` und ₂ in `photosynthesis-roles-drawing.tsx`.
- Silbentrennung bleibt, wie sie ist: Heute trennen nur die Überschriften von „Was ist neu?“, und keins unter 10 Buchstaben (`kern.css:457`, Test `kern-huelle.mjs:720`). Kein `hyphens: manual`.
- **Build-Fingerabdruck:** `'vendor'` kommt in die Liste in `build/learning-fingerprint.mjs:8`, mit einem Fall im Fingerabdruck-Test (`tests/foundation.test.mjs:22ff`). `globals.css:3` bindet `vendor/shadcn-tailwind-4.13.0.css` ein; ein Tausch dort änderte heute den Offline-Vorrat nicht (Entwurf, Codeprüfung S1 vom 25.11.2026).

## Vorgehen (kleine Schritte, je ein Commit)

1. **Werkzeug und Dateien** (erledigt): `scripts/schriften/zuschnitt.py`, `requirements.txt`, die vier Dateien der Textschrift, `schriften.json`, `public/licenses/wunderkompass-text-OFL.txt`. Zwei Läufe, gleiche SHA-256.
2. **Unit-Test `tests/schriften.test.mjs`** (vier Fälle erledigt, Gegenproben gemacht):
   - Jede Datei in `app/kern/schriften/` steht mit SHA-256 und Größe in `schriften.json`, und jede dort genannte Datei gibt es.
   - Die Namenseinträge 1, 4, 6 (und 16, wo vorhanden) nennen „WunderKompass“; keiner der Einträge 1, 3, 4, 6, 16, 17, 21, 22 nennt „Andika“ oder „SIL“. Die Lizenzdatei hat den Satz zu den geschützten Namen.
   - Jedes Zeichen der Texte in den Bereichen von `latin` oder `latin-ext` ist in der Datei für 500 und 700 abgedeckt.
   - Jedes andere Zeichen über U+00FF liegt in einem Bereich oder steht auf der festen Liste für die Systemschrift.
   - **Mit dem Einbau dazu:** Die `unicode-range` der Textschrift in `kern.css` ist gleich den Bereichen in `schriften.json`. Die Ersatzschriften nennen je Stärke die Namen aus E5. Die Schriftliste der Überschriften hat „WunderKompass Text“ direkt nach „Bricolage Ersatz“. Jede `url()` einer Schrift in `kern.css` zeigt auf eine vorhandene Datei. Je Schrift steht `latin-ext` vor `latin`.
3. **Einbau:** `pnpm add -E @fontsource-variable/bricolage-grotesque@5.3.0`, `public/licenses/bricolage-grotesque-OFL.txt`. `@font-face` (vier Dateien Text, zwei Bricolage, drei Ersatz) und die Kürzel in `kern.css`, `globals.css:16-17`, h1 bis h3, die drei Knopfklassen, die 19 Regeln mit 750/800 und die zwei Dialogtitel.
4. **Budget und Fingerabdruck:** E6 und E8 (`vendor`), mit den Testfällen.
5. **Browser-Tests anpassen,** in einem Durchgang (gesucht nach Wortlaut und Auslöser: `Nunito`, `document.fonts`, `fontFamily`, `font-family`):
   - `kern-huelle.mjs:160-188`: „WunderKompass Text“ geladen, die Schriftliste beginnt damit, „Białowieża“ lädt die Datei mit U+0100; eine Überschrift und ein Hauptknopf sind in Bricolage geladen. „Ṭ“ in einer Überschrift kommt aus der Textschrift: Breite gleich wie mit „WunderKompass Text“ allein, und als Gegenprobe anders als mit `system-ui` (ohne Gegenprobe kann der Test nicht rot werden). Die Zeile im Bericht (`kern-huelle.mjs:57`, „Schrift Nunito“) nennt die neue Schrift.
   - **Neu in `kern-huelle`: Laden mit verzögerten Schriften.** `page.route('**/*.woff2')` hält jede Schrift 1,5 s an. Gemessen werden ein Absatz, eine Überschrift und ein Hauptknopf vor dem Laden (Ersatzschrift) und nach `document.fonts.ready` (echte Schrift): Zeilenzahl gleich, Höhe und Breite höchstens wenige Prozent anders. Dazu: Die Startseite lädt genau die drei Startdateien und keine `latin-ext`. Damit sind „springt nicht“ und „lädt nicht mehr als geplant“ belegt statt nur einmal gemessen.
   - `offline-cold.mjs:78-83`: offline `document.fonts.load('500 1em "WunderKompass Text"')`, `'700 1em "WunderKompass Text"'` und `'740 1em "Bricolage Grotesque Variable"'`, je Stärke `status === 'loaded'`. So hängt die Prüfung nicht davon ab, ob die Startseite zufällig fett schreibt.
   - `tests/offline-assets.test.mjs:10-11`: Dateiname im Testordner auf die neue Schrift umstellen (schützt nichts, verwirrt sonst).
6. **Nunito entfernen:** `pnpm remove @fontsource-variable/nunito`, im selben Commit `kern.css:3-21`, `public/licenses/nunito-OFL.txt` und der Link, dazu der Test für Lizenz-Links (E7). Danach in `app/`, `components/`, `tests/` nach `nunito` und `@fontsource` suchen, weil Vite ein fehlendes `url()` nur als Warnung meldet.
7. **„Was ist neu?“**: ein kurzer Eintrag („Neue Schrift: Buchstaben wie I und l sind jetzt leichter zu unterscheiden.“), geschrieben vom `karten-autor`, geprüft von der `kinder-redaktion`.

## Prüfen

- `pnpm run check` (im Hintergrund, lange Frist).
- Gleich nach dem Einbau einzeln in Chromium: `kontrast`, `kern-huelle`, `offline-cold`, `performance` (vorher gemessen, nachher gleich messen). `kern-huelle` und `offline-cold` dazu in Firefox und WebKit, weil die Ersatzschriften sich dort verschieden verhalten (Codeprüfung M1). Suitennamen nur aus `tests/browser/suites.mjs`.
- Weil `app/kern/kern.css` sich ändert: `node tests/browser/run.mjs --suite full core offline-cold-full` (rund 18 Minuten).
- Danach die CI-Vollprüfung von Hand (`workflow_dispatch`), weil sich Textbreiten überall ändern (Buch, Labore, Tiere, Reisen) und die Vollprüfung alle drei Engines sieht.
- `design-pruefer`: Bilder in 320, 390, 768, 1280, 1440 px, Start, Karte, Spiel, Buch, Pass, auch „Große Schrift“. Achten auf: Umbrüche in Knöpfen bei 320 px (Text 3,7 % breiter; shadcn `Button` und `Tabs` haben `whitespace-nowrap`), senkrechter Sitz des Texts in Knöpfen (Andika hat hohe Ober- und Unterlängen), Überschriften mit I, h4 neben h3, Beschriftungen auf dem Globus (HTML, `globe.tsx:287`), enge Abstände in Dialogtiteln (`letter-spacing` war für Nunito gesetzt), „Białowieża“.
- `code-pruefer` auf den Diff, `schluss-pruefer` vor dem PR-Link.
- Vorschau-Link mit dem Hinweis, auf dem eigenen Handy und, wenn möglich, auf einem Windows-Rechner anzusehen (Hinting).

## Wege (Regel „Alle Wege prüfen“)

- **Erster Besuch online:** Ersatzschrift mit gleichen Maßen, dann die echte Schrift (`font-display: swap`). Geprüft mit dem Test mit verzögerten Schriften.
- **Offline nach Update:** Neue Schriftdateien haben neue Namen mit Prüfsumme. Die Offline-Liste nimmt jede `.woff2` und `.txt` von selbst auf (`build/learning-assets.mjs:6`), der Fingerabdruck ändert sich, der Worker legt einen neuen Vorrat an und wird erst aktiv, wenn der vollständig ist (`build/learning-worker.js:94`). Das prüft `offline-cold`.
- **Offline-Kaltstart ohne neue Dateien und alte Tabs:** Der alte Vorrat hat Nunito und die alte CSS, beides passt zusammen; alte Tabs bekommen alte Dateien aus dem behaltenen Vorrat. Gemischte Stände gibt es nicht.
- **„Große Schrift“** (`.large-reading`): Größen bleiben, nur die Schrift ist neu. Bilder vom `design-pruefer` auch in diesem Zustand.
- **Pass, IDs, Links:** nicht berührt.

## Risiken

- **Windows ohne Hinting:** Kleine Schrift könnte auf alten Bildschirmen weicher aussehen. Gegenmittel: Der Nutzer sieht die Vorschau, wenn möglich auch auf Windows. Fällt es auf, liefert das Skript mit einer Zeile mehr die Fassung mit Hinting (rund 9 KB mehr je Datei, Grenzen anpassen).
- **Textbreiten:** Fließtext wird im Mittel 3,7 % breiter. Lange Wörter in schmalen Knöpfen bei 320 px können umbrechen. Das prüfen `design-pruefer` und die Vollprüfung.
- **Android ohne Arial:** Die Ersatzschrift passt dort nicht genau (E5). Nicht messbar im Container.
- **Neue Zeichen in neuen Inhalten** (z. B. ein griechisches λ oder ein ★): Der Unit-Test wird rot. Dann wird der Bereich im Skript erweitert und neu erzeugt, oder das Zeichen kommt bewusst auf die Liste für die Systemschrift. Das ist gewollt. (Ein Name mit ő macht ihn nicht rot: ő liegt in U+0100–024F und ist schon in der Schrift.)

## Nicht in diesem Schritt

- Zeichnungen (eigener Schritt, E8).
- Schrift von Kopf, Leiste und Fuß (Schritt 3), Karten- und Spieltitel ohne `h`-Element (Schritte 5 und 6).
- Kyrillisch und Griechisch in der Textschrift: Heute stehen 6 kyrillische und 2 griechische Zeichen in der App, sie kommen wie heute aus der Systemschrift.
- Nachtmodus (Schritt 8).

## Codeprüfung: Entscheidungen

| Befund | Entscheidung |
|---|---|
| M1 Ersatz für 700 und Bricolage lädt die normale Arial | übernommen: Namen je Stärke, `font-weight` je Regel, Test auf die Namen, Test mit verzögerten Schriften in drei Engines (E5, Vorgehen 2 und 5) |
| M2 Regel für Zeichnungen stützt sich auf eine Prüfung, die es nicht gibt | übernommen: Zeichnungen bleiben bei Trebuchet, eigener Schritt (E8, BACKLOG); Lehre in `docs/fehler-nicht-wiederholen.md` |
| M3 Lizenzdatei mit CRLF | war beim Bau schon so gelöst (LF, Hinweis in der Datei); E7 sagt es jetzt |
| S1 nur 7 Knöpfe in Bricolage | übernommen: alle drei Knopfklassen in Bricolage 680, Antwortknöpfe in der Textschrift (E4) |
| S2 `performance` kann „springt nicht“ nicht belegen | übernommen: Test mit verzögerten Schriften in `kern-huelle` (Vorgehen 5) |
| S3 fehlende Schrift fiele im Budget nicht auf | übernommen: genau sechs Dateien, Einteilung nach Grundnamen, Testordner mit zwei Dateien (E6) |
| S4 Unit-Test: Widerspruch, Lücken, Beispiel | übernommen: nur die Einträge 1, 3, 4, 6, 16, 17, 21, 22; ₂ und die übrigen hochgestellten Zeichen in `latin-ext` (nicht `latin`, kostete 2 KB beim Start); Bildnachweise gezählt; Liste der Systemzeichen; Beispiel berichtigt; weitere Fälle mit dem Einbau (Vorgehen 2) |
| S5 `vendor` fehlt im Fingerabdruck | übernommen (E8) |
| S6 Dialogtitel bei der „Il“-Frage | übernommen (E4) |
| H1 Reihenfolge der `@font-face` | übernommen (E5) |
| H2 Ṭ und ạ in Überschriften, Testmethode | übernommen: Gegenprobe mit `system-ui` (Vorgehen 5) |
| H3 Offline-Prüfung lädt die Schriften selbst | übernommen (Vorgehen 5) |
| H4 Kleinigkeiten | `kern-huelle.mjs:57` und `offline-assets` übernommen; `people-astronomy-evidence.tsx` gehört zu den Zeichnungen (BACKLOG) |
| H5 Werkzeug | `.gitignore` ergänzt; sonst bestätigt |
| H6 Hinweise für den `design-pruefer` | in dessen Auftrag (Prüfen) |
| Idee 1 Schriften der Startseite prüfen | übernommen, im Test mit verzögerten Schriften |
| Idee 2 Test liest die Schriftdateien selbst | BACKLOG: Die SHA-256 bindet die Dateien heute schon an `schriften.json`, und das Skript schreibt die Liste aus den Dateien; ein eigener WOFF2-Leser im Test bringt wenig mehr. Der Test auf Lizenz-Links ist übernommen (E7) |

## So wurde gemessen (zum Nachmachen)

In einer venv im Scratchpad mit `fonttools==4.68.0` und `brotli==1.2.1`: `scripts/schriften/zuschnitt.py --zip <Archiv>`, Größen aus der Ausgabe, Abdeckung mit `TTFont(...).getBestCmap()`. Bricolage: `npm pack @fontsource-variable/bricolage-grotesque@5.3.0`, Achsen aus `fvar`, Zuschnitt zum Vergleich mit `fontTools.varLib.instancer`. Breiten: Summe der Vorschubbreiten (`hmtx`) über die Kartentexte, geteilt durch die Zeichenzahl. Liberation Sans aus `/usr/share/fonts/truetype/liberation/` (gleiche Breiten wie Arial); daraus `size-adjust` = Breite der Schrift / Breite der Ersatzschrift und `ascent-override` = hhea-Ascent / (Einheiten je Geviert × `size-adjust`). Vergleichsbild: Playwright-Chromium, 390 px breit, `deviceScaleFactor` 2. Ladewerte vorher (Suite `performance`, Chromium, Stand `ba60b17`): CLS höchstens 0,0368 (Buch), LCP höchstens 476 ms (Labore).
