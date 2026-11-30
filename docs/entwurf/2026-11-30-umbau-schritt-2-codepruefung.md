<!-- Bericht des code-pruefer vom 30.11.2026 zum Bauplan docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md (Stand 05b507e, Code ba60b17), unverändert gesichert. Umsetzung: Abschnitt „Entscheidungen zur Codeprüfung“ im Bauplan. -->

## Ergebnis
Der Bauplan geht nur mit Änderungen. Offline, Fingerabdruck, Zeilenangaben und Zählungen stimmen fast alle. Drei Punkte müssen vor dem Bau geklärt sein: Die Ersatzschriften für fette Schrift und Überschriften greifen in Chromium und Firefox auf die normale Arial zu (gemessen). Die Regel für die Zeichnungen stützt sich auf eine Prüfung, die es nicht gibt. Die SIL-Lizenzdatei hält der Push-Wächter an (gemessen).

Geprüft auf Stand `05b507e` (Plan) mit Code `ba60b17`. Im Repository ist nichts geändert. Gemessen habe ich nur im Scratchpad: Playwright-Proben in drei Engines, `npm pack` von Bricolage 5.3.0, das Andika-Archiv per `curl` (SHA-256 stimmt), PyPI-Daten. Ehrlich: Ein Messskript lag kurz als `.qa-lokal-probe.mjs` im Repo. Ich habe es sofort gelöscht, `git status` ist sauber.

---

## Befunde

### M1 Ersatzschrift für 700 und Bricolage lädt die normale Arial, nicht die fette
- **Stelle:** Plan E5, Zeile 64: `src: local("Arial"), local("Liberation Sans"), local("Arimo")` gilt für alle Ersatz-Regeln. Die Werte für 700 und für Bricolage 740 sind aber gegen Arial Bold gerechnet (Tabelle Zeile 70 bis 71).
- **Grund:** `local()` sucht nach dem vollen Namen einer einzelnen Schriftdatei. „Liberation Sans“ ist die normale Datei, die fette heißt „Liberation Sans Bold“ (PostScript-Name `LiberationSans-Bold`). So steht es in `fc-list` im Container.
- **Gemessen** (Breite von „Die Igelin Illi frisst Käfer“ bei 700 und 40 px):

  | Engine | `local("Liberation Sans")` mit Gewicht 700 | Fett-Namen | echte Bold |
  |---|---|---|---|
  | Chromium | 416 | 452 | 456 |
  | Firefox | 418 | 456 | 456 |
  | WebKit | 456 | 462 | 456 |

  - WebKit nimmt den Namen als Familie und wählt die fette Datei selbst.
  - Chromium und Firefox nehmen die normale Datei und verfetten nicht, weil die Regel 700 angibt.
- **Folge:** In Chromium und Firefox ist die Ersatzschrift für fetten Text und für alle Überschriften rund 9 % zu schmal. Beim Laden springt der Text dann doch. Das widerspricht „Was Kinder merken“, Zeile 10.
- **Vorschlag:**
  - Ersatz 500: `local("Arial"), local("ArialMT"), local("Liberation Sans"), local("LiberationSans"), local("Arimo")`.
  - Ersatz 700 und „Bricolage Ersatz“: `local("Arial Bold"), local("Arial-BoldMT"), local("Liberation Sans Bold"), local("LiberationSans-Bold"), local("Arimo Bold"), local("Arimo-Bold")`.
  - Je Regel `font-weight: 500` bzw. `700` angeben.
  - Die Namen kommen in den Unit-Test (siehe S4).
  - Unterstützt sind `size-adjust` und `ascent-override` in allen drei Playwright-Engines (gemessen).

### M2 Die Regel für die Zeichnungen stützt sich auf eine Prüfung, die es nicht gibt
- **Stelle:** Plan Zeile 99 („Meldet die Prüfung `text-geometry` …“) und Zeile 122 (`text-geometry` „einzeln in Chromium“).
- **Beleg:** `text-geometry` ist eine Hilfsdatei, keine Suite. `tests/browser/suites.mjs` kennt den Namen nicht, `run.mjs` bricht mit „Unbekannte Suite“ ab. Das war schon M2 meiner Codeprüfung vom 25.11.2026.
  - Die Hilfe prüft nur Text in Knöpfen (`assertTextInsideControls`) und Farbkontrast in Zeichnungen, keine Beschriftungen in SVG.
  - Beschriftungen in Zeichnungen prüfen 19 andere Dateien mit `getBBox` oder `getComputedTextLength` (z. B. `planet-diagrams`, `inside-diagrams`, `book-*-diagrams`, `science-originals`, `building-originals`, `game-number-labels`). Sie laufen meist nur in vollen Suiten: `journeys`, `research`, `offline-resilience`, die Buchsuiten, `playground`.
  - Im Container gibt es kein Trebuchet MS. Tests vergleichen Andika also mit Liberation Sans, nicht mit dem Trebuchet auf Windows und Mac.
  - `kern.css:493-497` sagt selbst, dass schon Nunito Zahlen aus den Bildern schob.
- **Vorschlag:** `svg` bleibt in diesem Schritt bei Trebuchet, wie im Entwurf als Ausweg genannt. Die Zeichnungen bekommen ihren eigenen Schritt. Will Claude doch umstellen, steht im Plan die Entscheidung „nach der CI-Vollprüfung, Suiten X, Y, Z“ statt `text-geometry`.

### M3 Lizenzdatei „unverändert“ hält der Push-Wächter an
- **Stelle:** Plan E7, Zeile 89 („`OFL.txt` aus dem SIL-Archiv unverändert“).
- **Gemessen:**
  - `Andika-7.000/OFL.txt` hat CRLF-Zeilenenden auf allen 94 Zeilen.
  - In einem Wegwerf-Repo meldet `git diff --check` 94-mal „trailing whitespace“.
  - Der Push-Wächter (`.claude/hooks/push-waechter.mjs:116`) hält solche Commits an.
- **Vorschlag:** Text unverändert, Zeilenenden LF. Das so im Plan schreiben, damit niemand den Haken umgeht. Die Bricolage-`LICENSE` ist sauber (LF, ohne Leerzeichen am Zeilenende, gemessen).

### S1 Nur 7 Knöpfe bekommen Bricolage, die 238 Hauptknöpfe nicht
- **Stelle:** Plan E8, Zeile 97 (`.kern-knopf` in Bricolage 680, „Knöpfe sind seit Schritt 1 Kern-Bausteine“).
- **Beleg:**
  - `.kern-knopf` gibt es nur 7-mal (`kern.css:242`, kleine Kopfknöpfe der Karte).
  - Die Kern-Knöpfe aus Schritt 1 sind `.primary-button` (47) und `.secondary-button` (191), siehe `kern.css:89-104`.
  - In der Stilprobe steht `.knopf` und `.knopf.zweit` mit `font:680 18px var(--kopf)` (`c.css:56-57`).
- **Folge:** Zwei Knopfschriften nebeneinander, gegen die Regel „Einheitlich“.
- **Vorschlag:**
  - Entweder alle drei Klassen auf Bricolage 680, oder alle bleiben in der Textschrift bis Schritt 6.
  - `.kern-knopf` setzt `font: inherit`. Eine eigene Regel für die Schrift muss in `kern.css` danach stehen.
  - Bei Bricolage in Knöpfen passen die Ersatz-Werte für 740 bei `opsz` 32 nicht genau zu 18 px. Das in die Messung aufnehmen.

### S2 Die Tempo-Suite kann „kein Springen“ nicht belegen
- **Stelle:** Plan E5, Zeile 75 („Kein `preload`, solange `performance` mit `homeCls ≤ 0,1` grün bleibt“).
- **Beleg:** `tests/browser/foundation.mjs:12` meldet selbst „no throttling“. Lokal kommen die Schriften fast sofort, der Tausch passiert meist vor dem ersten Zeichnen. `QA_FRAME_DELAY_MS` bremst keine Schriftdateien.
- **Folge:** Die Suite bleibt grün, auch wenn die Ersatzschrift falsch ist (siehe M1).
- **Vorschlag:** Eine kleine Prüfung, zum Beispiel in `kern-huelle`:
  - `page.route('**/*.woff2', …)` mit 1 bis 2 s Verzögerung.
  - Dann einen Absatz und eine Überschrift vor und nach dem Laden vergleichen (Höhe, Breite, Zeilenzahl), oder CLS bis nach `document.fonts.ready` messen.
  - Nur damit lässt sich die Aussage „springt nicht“ belegen.

### S3 Größenbudget: fehlende Schrift fiele nicht auf, Testordner fehlt
- **Stelle:** Plan E6, Zeile 85.
- **Beleg:**
  - `violations()` prüft nur Obergrenzen.
  - Fehlt eine Schrift, weil ein `url()` nicht stimmt (Vite warnt dann nur, Plan Zeile 116), gilt `fontBytes = 0` als bestanden.
  - Der Test für `measureBuild` legt einen Ordner ohne `.woff2` an (`tests/foundation.test.mjs:8-21`). Die neue Messung wäre so ungeprüft. Der Plan nennt nur Zeile 38.
- **Vorschlag:**
  - `measureBuild` bricht ab, wenn die Zahl der `.woff2` nicht der erwarteten entspricht (6), wie heute bei `journeyData`.
  - Die Einteilung nach dem Grundnamen vor dem Hash, z. B. `/^(wk-text|bricolage-grotesque)-latin-(?!ext)/`, statt „enthält latin“.
  - Den Testordner um je eine `latin`- und eine `latin-ext`-Datei ergänzen.
  - Die Hash-Namen von Vite (`assets/[name]-[hash].woff2`, `vite.config.ts` ohne eigene `assetFileNames`) passen zur Einteilung des Plans. Eingebettet wird nichts, die Dateien sind über 4 KB groß.

### S4 Unit-Test `tests/schriften.test.mjs`: Widerspruch, Lücken, falsches Beispiel
- **Widerspruch** (Vorgehen 2, Zeile 107 gegen E1 Zeile 18 und E3 Zeile 44):
  - „Kein Namenseintrag in `schriften.json` enthält Andika oder SIL“ geht nicht, wenn die Einträge 0, 8, 9, 13 und 14 unverändert bleiben sollen. Sie nennen „SIL Global“ bzw. die SIL-Lizenz.
  - Der Test muss die Einträge nennen: 1, 3, 4, 6, 16, 17, 21, 22.
- **Zeichen außerhalb beider Bereiche** prüft der Test nicht, sie fallen still in die Systemschrift.
  - Heute schon: `₂` (U+2082) in „H₂O“, „CO₂“, „O₂“ (`app/photosynthesis-roles-drawing.tsx:26-27`, Beschriftungen einer Zeichnung). Die Liste in E2 Zeile 35 nennt es nicht.
  - **Vorschlag:** U+2070–209F in `latin` aufnehmen. Der Test kennt eine feste Liste erlaubter Systemzeichen (Griechisch, die 6 kyrillischen, 3 chinesische, ✓, 🌍). Jedes andere Zeichen über U+00FF macht ihn rot.
- **Ort der Texte:** `public/world/photo-credits.json` wird angezeigt und gehört dazu. Heute stehen dort keine neuen Buchstaben, nur Kyrillisch, Chinesisch und Striche.
- **Falsches Beispiel** im Abschnitt Risiken (Zeile 142): „Person mit ő → Test wird rot“ stimmt nicht. ő (U+0151) liegt in U+0100–024F und ist schon im Zuschnitt. Rot wird der Test nur bei Zeichen, die im Bereich liegen, aber in Andika fehlen.
- **Ergänzen:**
  - Die `local()`-Namen der Ersatzschriften (M1).
  - Die Schriftliste der Überschriften enthält „WunderKompass Text“ direkt nach „Bricolage Ersatz“.
  - Jede `url()` der Schriften in `kern.css` zeigt auf eine vorhandene Datei.

### S5 Der Build-Fingerabdruck erfasst `vendor` noch nicht
- **Stelle:** Entwurf, Schritt 2: „`vendor` kommt dabei gleich in die Liste“ (Codeprüfung S1). Der Plan lässt das weg.
- **Beleg:** `build/learning-fingerprint.mjs:8` geht nur durch `app, components, public, migration, hooks, lib`. `globals.css:3` bindet `vendor/shadcn-tailwind-4.13.0.css` ein.
- **Vorschlag:** `'vendor'` in die Liste aufnehmen, mit einem Fall im Fingerabdruck-Test (`tests/foundation.test.mjs:22ff`). Das ist klein und passt gut in diesen Schritt.

### S6 Überschriften in Dialogen fehlen bei der „Il“-Frage
- **Stelle:** Plan E4, Zeile 51 („19 Regeln“).
- **Beleg:**
  - Die Zahl stimmt für Selektoren mit h1 bis h3 (nachgezählt: 183 Regeln in 19 Dateien, 19 davon mit 750 oder 800).
  - Radix-Dialogtitel sind aber h2-Elemente und haben eigene Regeln: `pass-atlas.css:5` (750, dazu `letter-spacing:-.03em`) und `globals.css:131` (`.parent-guide>[data-slot="dialog-title"]`, 800).
  - Sie werden Bricolage, behalten aber 750 und 800.
- **Vorschlag:** Diese zwei Regeln ebenfalls auf `var(--kern-kopf-gewicht)` setzen. Die engen Abstände (`letter-spacing` negativ, für Nunito gesetzt) prüft der `design-pruefer`.

### H1 Reihenfolge der `@font-face`-Regeln
`latin` und `latin-ext` überschneiden sich: U+0131, U+0152–0153, U+2020. Bei Überschneidung gewinnt die zuletzt geschriebene Regel (CSS Fonts 4, Abschnitt 4.5). Wie heute bei Nunito (`kern.css:5-21`) zuerst `latin-ext`, dann `latin` schreiben, sonst lädt ein „œ“ oder „†“ die ext-Datei. Heute kommt keins dieser Zeichen vor (gezählt).

### H2 Ṭ und ạ in Überschriften
- Ṭ kommt erst aus der Textschrift, wenn deren `latin-ext`-Datei geladen ist. Vorher kommt es aus „WunderKompass Text Ersatz“ oder der Systemschrift. „Beim Laden“ in Zeile 63 stimmt also nicht ganz.
- Die Bricolage-Dateien `latin` und `latin-ext` lassen auch U+1EA0–1EF1 aus (Vietnamesisch, im Paket eine eigene Datei; gelesen in `opsz.css`). „ạ“ (Hạ Long, 10-mal) kommt in Überschriften darum ebenfalls aus der Textschrift. Die Liste fängt das richtig ab.
- Für den geplanten Ṭ-Test die Methode festlegen: Breite gegen „WunderKompass Text“ allein und gegen `system-ui` als Gegenprobe. Ohne Gegenprobe kann der Test nicht rot werden.

### H3 Offline-Prüfung muss die Schriften selbst laden
Schriften laden nur, wenn sie gebraucht werden. `offline-cold.mjs:78-83` sollte darum offline `document.fonts.load('500 1em "WunderKompass Text"')`, `'700 …'` und `'740 1em "Bricolage Grotesque Variable"'` aufrufen und je Gewicht `status === 'loaded'` prüfen. So kommt es nicht darauf an, ob die Startseite zufällig fett schreibt.

### H4 Kleinigkeiten im Code
- `app/people-astronomy-evidence.tsx:6,23` setzt `fontFamily="sans-serif"` als Attribut an `<text>`. Das schlägt die `svg`-Regel. Der Plan nennt es nicht.
- `kern-huelle.mjs:57` nennt im Bericht „Schrift Nunito“, das bitte mitändern.
- `tests/offline-assets.test.mjs:10-11` benutzt nur einen Dateinamen im Testordner. Umbenennen schadet nicht, schützt aber nichts.

### H5 Werkzeug (E3)
- Der Weg ist sauber. Eine einfachere Lösung, die Umbenennen und WOFF2 kann, sehe ich nicht. harfbuzz kann nicht umbenennen, Node bräuchte zwei neue Pakete.
- `recalcTimestamp=False` reicht, wenn auch das Speichern nach dem Umbenennen über `TTFont(..., recalcTimestamp=False)` läuft. `pyftsubset` setzt die Zeit ohnehin nicht neu. brotli ist gepinnt.
- Die Versionsdaten stimmen (PyPI: fonttools 4.68.0 vom 27.10., 4.69.x vom 25.11.; brotli 1.2.1 vom 22.10.; beide MIT).
- Die venv gehört ins Scratchpad. In `.gitignore` fehlen `.venv/` und `__pycache__/`.
- Das Archiv enthält auch Kursive. Die Liste in E1 Zeile 17 ist unvollständig, für den Plan aber egal.

### H6 Für den `design-pruefer`
- Andika hat hohe Ober- und Unterlängen (115,95 % / 37,10 %). Text kann in Knöpfen senkrecht anders sitzen.
- h4 bis h6 bleiben Andika fett neben h3 in Bricolage, im Buch und in den Laboren mit vielen h4.
- shadcn `Button` und `Tabs` haben `whitespace-nowrap` (`components/ui/button.tsx:8`, `tabs.tsx:67`), dazu die breitere Schrift bei 320 px.
- Die Beschriftungen auf dem Globus sind HTML (`globe.tsx:287`) und werden breiter.

---

## Geprüft und in Ordnung
- **Offline:**
  - `build/learning-assets.mjs:6` nimmt jede `.woff2` und `.txt` auf, die Lizenzdateien sind also offline da.
  - `build/learning-worker.js` kennt keine Schriftnamen: Treffer über die Liste oder `/assets/….woff2`, Zeile 130.
  - Ein neuer Worker wird erst aktiv, wenn sein Vorrat vollständig ist (Zeile 94). Alte Tabs bekommen alte Dateien aus dem behaltenen Vorrat (Zeile 134-140, 97-100).
  - Offline-Kaltstart mit altem Vorrat: alte HTML, CSS und Nunito passen zusammen. Gemischte Stände gibt es nicht.
  - Dateien unter `app/kern/schriften/` stecken im Fingerabdruck.
  - `vite.config.ts` und `build/` erwarten keine Schriftnamen.
- **Schriftauswahl (E1),** nach CSS Fonts 4, Abschnitt 5.2, aus dem Code geschlossen:
  - 400 und 200 nehmen 500; 600, 650, 750 und 800 nehmen 700.
  - Es gibt nirgends `font-synthesis` oder `font-variation-settings`.
  - Tailwind nutzt nur `font-medium` (500) und `font-semibold` (600).
  - `font:22px system-ui` setzt 400 und nimmt damit 500.
- **Zeilen und Zahlen:**
  - `globals.css:16/17/121`, `kern.css:3-21/457/497`, `parent-guide.tsx:17`, `foundation.test.mjs:38`, `kern-huelle.mjs:160-188` und `:720`, `offline-cold.mjs:78-83` stimmen.
  - Zählung 183/19/19 stimmt.
  - Die Zeichenliste ā ă ī ł ń ō ū ż ș Ṭ ạ, 68-mal →, 6 kyrillische, 3 chinesische Zeichen, Δ π, ✓ und 🌍 stimmen. Es fehlt nur ₂.
  - Bricolage-Dateien 76 888 und 30 736 Byte mit genau diesen Namen (Paket geladen).
  - Andika-SHA-256 stimmt, `OFL.txt` mit dem Satz zu den geschützten Namen ist vorhanden.
- **Lizenz:** `learning-motion.json` wird nicht erzeugt und nennt Nunito nicht.
- **Kontrast:** `kontrast` (axe) rechnet mit berechneten Stärken. 740 bleibt bei 700 und mehr, die Bewertung ändert sich nicht.
- **Weitere Wege:** Es gibt keine Druckregeln, keine Texte in Canvas oder WebGL, kein Preload in `index.html`. `title`-Texte zeigt das System selbst an.

## Nicht geprüft
- Kein `pnpm test`, Build oder Browser-Suite: Es gibt nur einen Plan, keinen Code.
- Die Werte für `size-adjust` und die übrigen Ersatz-Werte, die 3,7 % mehr Breite und die Dateigrößen der Andika-Zuschnitte. Ohne fonttools konnte ich sie nicht nachrechnen, und ich habe bewusst nichts mit `pip` installiert.
- Die Namenseinträge in den Andika-WOFF2 (16/17/21/22).
- Echte Geräte: Android ohne Arial, Safari, Windows ohne Hinting.
- Wie es aussieht (Bild `vergleich-390.png` nicht bewertet).
- Ob die Startseite offline überhaupt fetten Text oder eine h1 bis h3 zeigt (für H3).

## Ideen
1. **Schriften auf der Startseite prüfen** (Suite `performance` oder `kern-huelle`): Die Startseite lädt genau die erwarteten `latin`-Dateien und keine `latin-ext`. Dazu die Prüfung mit verzögerten `.woff2` aus S2. So ist „Start lädt nicht mehr als geplant“ und „springt nicht“ von selbst belegt statt nur einmal gemessen.
2. **Unit-Test liest die Schriftdateien selbst:** Node kann WOFF2 mit `zlib.brotliDecompressSync` entpacken. Die Tabellen `cmap` und `name` sind nicht umgeformt. Der Test liest Abdeckung und Namen dann direkt aus den Dateien, statt `schriften.json` zu glauben (rund 50 Zeilen, kein Paket). Nebenbei: Ein Test, dass jedes `href="/licenses/…"` in `app/` eine Datei in `public/` hat. Er fängt einen toten Link nach dem Entfernen von Nunito ab.

## Für meine Anleitung
1. „Bash nur lesend“ klarer fassen: Messungen im Scratchpad sind erlaubt (Playwright-Probe mit Import über den absoluten Pfad `/home/user/wunderkompass/node_modules/playwright/index.mjs`, `npm pack`, `curl`). Nie eine Datei ins Repository kopieren, auch nicht kurz. Mir ist das einmal passiert, ich habe sie sofort gelöscht.
2. Zwei feste Prüfschritte bei Bauplänen: Jeden Suitennamen gegen `tests/browser/suites.mjs` prüfen (Hilfsdateien wie `text-geometry` sind keine Suiten; der Fehler kam jetzt zum zweiten Mal). Und übernommene Fremddateien (Lizenzen, Daten) auf CRLF und Leerzeichen am Zeilenende prüfen, weil der Push-Wächter `git diff --check` anwendet.

Relevante Dateien: `/home/user/wunderkompass/docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md`, `/home/user/wunderkompass/app/kern/kern.css`, `/home/user/wunderkompass/app/globals.css`, `/home/user/wunderkompass/build/learning-fingerprint.mjs`, `/home/user/wunderkompass/build/learning-worker.js`, `/home/user/wunderkompass/scripts/performance-budget.mjs`, `/home/user/wunderkompass/tests/foundation.test.mjs`, `/home/user/wunderkompass/tests/browser/foundation.mjs`, `/home/user/wunderkompass/tests/browser/kern-huelle.mjs`, `/home/user/wunderkompass/tests/browser/offline-cold.mjs`, `/home/user/wunderkompass/app/photosynthesis-roles-drawing.tsx`, `/home/user/wunderkompass/app/people-astronomy-evidence.tsx`, `/home/user/wunderkompass/.claude/hooks/push-waechter.mjs`.
