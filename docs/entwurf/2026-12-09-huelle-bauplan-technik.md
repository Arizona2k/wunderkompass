# Prüfung des Bauplans „Hülle“ durch den `technik-pruefer` (09.12.2026)

Bericht des `technik-pruefer` (opus/high), ungekürzt. Geprüft: der erste Entwurf des [Bauplans](2026-12-09-huelle-bauplan.md) (damals im Scratchpad) gegen den Code, Kopf `c943ddc7`. Die Messprobe `breite.mjs`, auf die er am Ende verweist, lag im Scratchpad und ist mit dem Chat verloren; ihre Ergebnisse stehen in der Tabelle unter S1. Was daraus wurde, steht am Ende.

## Ergebnis

Die Aufteilung in 3a und 3b stimmt, und die meisten Tatsachen im Plan stimmen auch (Bricolage, Budgets, Zeilen, Zahlen). Fünf Punkte müssen vor der Freigabe in den Plan:
- Das „Sieger“-Werkzeug ist so beschrieben, dass es genau die Verschiebungen von 3a nicht sieht.
- Für „0 Unterschiede“ gibt es kein Werkzeug.
- „Globus unter Welten“ ist fachlich offen, und zwei Tests dazu fehlen im Plan.
- 3b nennt eine einzige Übersetzung der alten Stufen, die im Code schon dreimal verschieden und geprüft vorliegt.
- 3b sagt nicht, ob Labore und Reisen die gemeinsame Stufe teilen.

Ich habe nichts geändert. Gelaufen sind nur lesende Befehle, `--liste` und eine kleine Schriftmess-Probe im Scratchpad.

## Befunde

### Muss in den Plan

**M1. „Sieger alt gegen neu“ sieht Verschiebungen zwischen `globals.css` und `kern.css` nicht**
- `app/globals.css:1-10` bindet `kern.css`, `discovery.css`, `article-atlas.css`, `pass-atlas.css`, `playground.css`, `foundation.css` und `research.css` per `@import` ein. `scripts/css-reihenfolge.mjs:266-284` setzt deren Regeln in die Liste von `app/globals.css` ein; für das Werkzeug ist das eine einzige Datei.
- `wanderBericht` (`:455-468`) bildet nur Paare zweier verschiedener Dateien (`j = i + 1`) und auch nur, wenn sich ihre Reihenfolge ändert (`vorher === nachher → continue`).
- Wandert eine Regel von `globals.css` nach `kern.css`, steht sie also weiter „in derselben Datei“ und bleibt unsichtbar. `kern.css` liegt an der `@import`-Stelle, also vor den eigenen Regeln von `globals.css`.
- Meine Probe mit 262 Kandidaten hatte `kern.css` als eigene Datei zerlegt. Die 262 sind der ganze Bestand an Gleichständen, nicht die zu erwartende Ausgabe.
- Vorschlag für `--sieger`:
  - Je Ladeweg eine Gesamtliste aller Regeln mit Rang (Datei-Reihenfolge, Stelle des `@import`, Zeile) bauen.
  - Paare auch innerhalb einer Datei bilden.
  - Regeln alt und neu über normierten Selektor, Rahmen und Eigenschaft zuordnen, nicht über Datei:Zeile.
  - Nur melden: Sieger gewechselt, und neue Gleichstände, bei denen eine neue oder verschobene Regel still verliert.
  - Feste Fälle: Wanderung `globals.css`↔`kern.css`, Verschiebung innerhalb einer Datei, geänderte Spezifität. Dazu Gegenproben in `tests/gegenproben/css-reihenfolge.mjs` und `node scripts/gegenprobe.mjs --betroffen`.
  - Der `design-pruefer` bekommt nur die Wechsel, nicht 260 Zeilen.
- „rund 1 Stunde“ ist zu knapp. Realistisch sind 2 bis 3 Stunden für `--sieger` und 1 bis 2 Stunden für den Vergleich aus M2.

**M2. „Ziel 0 Unterschiede“ hat kein Verfahren**
- Die Skripte in `docs/entwurf/2026-12-01-design-rundgang-skripte/` (`c1.mjs`, `c2.mjs`) machen Bilder und Messungen, sie vergleichen nichts.
- Vorschlag:
  - Für die 17 Ansichten aus `tests/browser/rundgang.mjs` bei 390 und 1440 px berechnete Stile je Element in `main` auslesen (ohne `header`, `nav` und `footer`), mit festem Pass und `festeTagesentdeckung`, und alt gegen neu vergleichen.
  - Der alte Stand ist `c943ddc7`. Er wird einmal vor der ersten CSS-Änderung gebaut, im Scratchpad über `git worktree`; `sicherung.mjs` meldet den Nebenordner, und während eines Beleg-Laufs darf kein Build laufen.
- Ohne das vergleicht der `design-pruefer` Bilder mit dem Auge, und V1 aus PR #148 kann sich wiederholen.

**M3. „Globus leuchtet unter Welten“ ist fachlich offen, und die Tests dazu fehlen**
- Die Welten sind sechs Kategorien ohne Erde oder Geografie (`app/world-types.ts:3`). Die Weltenseite (`app/world-view.tsx`) hat keinen Weg zur Weltkugel.
- Zum Globus kommt man über:
  - den Start („Direkt zur Weltkugel“, `app/discovery-central.tsx:24`),
  - das Spiel „Weltreise-Suche“ (`app/learning-games.tsx:22`, `huntAction` in `app/earth-explorer.tsx:245` → `#globe`),
  - die Reisen (`app/journey-links.ts:10-19`),
  - die Suche (`atlasAction`, `:243`),
  - das Quiz („Zur Weltkugel“, `:354`).
- Der ursprüngliche Befund (`docs/entwurf/2026-11-25-umbau-schritt-1-spieltest.md:46`) erwartete „Spielen“, weil der Globus aus der Weltreise-Suche kam. Mit dem Plan zeigt genau dieser Weg „Welten“.
- Eine zweite Kopie der Zuordnung steht in `app/earth-explorer.tsx:268` (`area`). Sie steuert die Vorlese-Meldung (`:341`) und den Kasten „next-adventures“ (`:394`).
- Rot würden `tests/kern-bereiche.test.mjs:15-17` und `tests/browser/discovery-central.mjs:272` (`layers`/`day` → „Start“). Die zweite Stelle liegt in der Suite `home`, die nur in der Vollprüfung läuft: ein sicherer später Fund.
- Empfehlung: In 3a bei „Start“ bleiben, denn 3a soll reines CSS mit Marke sein. Die Frage kommt als Punkt 4 unter „Zu entscheiden“ und wird mit Schritt 4 (Welten) entschieden. Dort wäre der saubere Weg eine Kachel „Unsere Erde“ (Weltkugel, Erdschichten, Tag & Nacht) auf der Weltenseite; erst dann leuchtet „Welten“. Wird es doch 3a, gehören beide Tests, `area` und die Kachel in den Plan.

**M4. 3b: Die eine Übersetzung `stufeAusAltwert` widerspricht geprüften Übersetzungen**
- Heute gibt es drei verschiedene Übersetzungen:
  - Klassik: Mittel und Schwer werden Profi (`app/classic-learning.ts:21` und `:28`, Stufen-Prüfung vom 24.11.2026: „keine der schweren Fragen ist eine echte Experten-Frage“).
  - Kreuz und quer: `stufeDerFrage`, Leicht wird Entdecker, sonst `level ?? profi` (`app/knowledge-challenge.ts:43`).
  - `stufeAusAltwert`: `hard` und 2 werden Experte (`app/kern/stufe.ts:13-18`).
  - Dazu das Quiz: `tricky` wird Profi (`stufe.ts:27`, `quizStufe`).
- Liefe alles über `stufeAusAltwert`, würden alte Klassik-Runden auf „Schwer“ zu Experte. Damit änderten sich `rundenStufe` und `spielVorschlagErlaubt`.
- Weitere Stellen, die der Plan nennen muss:
  - Die Prüfer `classic-learning.ts:55` und `knowledge-challenge.ts:63` verwerfen eine Runde, die eine `stufe` und zugleich ein `level` oder eine `difficulty` ungleich `null` hat. „Zusätzlich schreiben“ darf dort nicht gelten, sonst geht die Runde verloren.
  - Im Labor heißt die Antwort auf Leicht `answer`, nicht `researchAnswer-easy` (`app/research-guide.tsx:30`). Auf Schwer sind die Antworten umsortiert (`app/research-task-answers.mjs:7` und `:14`).
  - Die Reisen speichern `chapter:N:answer:L` und `taskRevision:L` (`app/journey-inquiry.tsx:10-12`).
  - Das Quiz hat zwei Felder: `settings.difficulty` und `quizSession.difficulty` (`app/progress-storage.ts:48` und `:50`).
  - Die gemeinsame Stufe `kern:stufe` gibt es schon (`stufe.ts:7` und `:26`).
  - `lockLevel` (`app/world-models.tsx:25`) ist ein Rätselschritt, keine Stufe; das sollte ausdrücklich ausgenommen werden.
- Vorschlag:
  - In `stufe.ts` eine Tabelle Familie → Altwert → Stufe.
  - Die Werte für Labor Mittel und Schwer, die Reise-Stufen und die Denkbausteine legt der `stufen-pruefer` vor dem Bau fest, nicht erst in 3b.6. Klassik bleibt bei Schwer = Profi.
  - Der Pass-Beleg nimmt auch einen v2-Altpass und die Fixtures `gespeicherte-antworten*.json` und `journey-task-identities.json` mit. Pass-Lesen in Browser-Fällen nach den Regeln 6 und 7 im Kopf von `tests/browser/harness.mjs`.

**M5. 3b: Teilen Labore, Reisen und Denkbausteine die gemeinsame Stufe? Diese Entscheidung fehlt**
- `StufenWahl` bedient heute die gemeinsame Stufe von Karten und Spielen.
- Labore, Reisekapitel und Denkbausteine speichern ihre Stufe je Ort (`research-guide.tsx:26`, `journey-inquiry.tsx:10`, `science-thinking.tsx:19`, `people-evidence.tsx:24`, `animal-inquiry.tsx:16`, `bronze-evidence.tsx:17`).
- Folgt das Labor der gemeinsamen Stufe, ändert eine Wahl im Labor auch Karten und Spiele. Bleibt es je Ort, braucht `StufenWahl` eine eigene Form, und „Stufe: Profi“ im Labor heißt dann etwas anderes als auf der Karte. Das gehört als Punkt 5 unter „Zu entscheiden“.
- Daran hängen viele Tests, die heute einen Knopf direkt klicken:
  - `.journey-levels button` mit `nth()` (`tests/browser/journeys.mjs:173`, `:185`, `:231`, `:271`; `journey-zoom.mjs:34`),
  - `.research-levels button` (`research.mjs:51`),
  - die Gruppe „Denkstufe zum Modell“ (`science-originals.mjs:101`),
  - die Gruppe „Freiwillige Denkstufe“ (`history-learning.mjs:42`),
  - `people-learning.mjs:62` (wählt die Stufe nach Alter),
  - `umbruch-reisen` mit allen drei Denkstufen (`umbruch.mjs:169` und `:259`, CI-Satz).
- Vorschlag: eine Hilfe `stufeWaehlen` in `harness.mjs` und eine Sperrklinke gegen direkte `nth()`-Klicks.
- „Stufen-Baustein mit Pass-Beleg rund 4 Stunden“ ist zu knapp; allein `journeys` dauert rund 44 Minuten je Lauf.

### Sollte

**S1. Bricolage unter 16 px widerspricht einem dokumentierten Befund**
- `docs/entwurf/2026-12-01-schriften-design-pruefung.md:71`: „Für Text unter 16 px aber Bricolage meiden“. Andika wurde für Leseanfänger gewählt (`docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md:7`, einstöckiges a). Der Plan sollte das begründen oder `design-pruefer` und `kinder-redaktion` fragen.
- Variabel ist Bricolage wirklich: `wght` 200 bis 800 (`app/kern/kern.css:46-62`, `fvar` gelesen). 600 und 760 brauchen also keinen neuen Schnitt.
- Wortbreiten aus den Schriftdateien (Standardinstanz `wght` 800 / `opsz` 96, ohne Kerning, etwa ±5 %):

| Wort | 14 px Bricolage | 14 px Andika 700 | 15 px Bricolage | 16 px Bricolage |
|---|---|---|---|---|
| Welten | 44,1 | 48,7 | 47,3 | 50,4 |
| Spielen | 45,7 | 49,4 | 48,9 | 52,2 |

- Abgleich mit dem Messwert: Andika ergibt bei 320 px gerechnet 4,3 px Abstand, gemessen sind rund 2 px. Ich ziehe also etwa 2 px ab.
- Geschätzte Abstände je Breite:
  - 320 px groß, 14 px Bricolage: etwa 6 px, die 4 px sind erreichbar.
  - 360 px normal, 15 px: etwa 10 px, gut.
  - 360 px groß, 16 px: „Spielen“ braucht etwa 52 bis 55 px bei 56 px Innenbreite (`kern.css:431-437`). Mit der aktiven Stärke 800 (`kern.css:403`) droht Abschneiden.
- Vorschlag: „wo Platz ist“ festlegen. Große Schrift 15 px ab 360 px und 16 px erst ab 390 px (Feld 65 px). Die neue 4-px-Prüfung misst mit „Spielen“ und „Welten“ jeweils aktiv, in allen drei Engines, Chromium mit `--font-render-hinting=none` (Fehlerliste), erst nach dem Laden der Schriften.

**S2. `.kern-knopf` gibt es auch außerhalb des Kopfes**
- Stufenwahl „Ändern“ (`app/kern/stufen-wahl.tsx:45`), Stufenvorschlag (`stufen-vorschlag.tsx:37-38`), „Ordne richtig“ auf Karten (`app/kern/karte/ordne-richtig.tsx:57-58`).
- „Rund“ also nur für `.kern-knoepfe .kern-knopf`, sonst entstehen Unterschiede außerhalb der Hülle.

**S3. Die Testliste in 3a.7 ist unvollständig**
- An Klassen hängen:
  - `.kern-marke` (`spiel-auswahl.mjs:325`),
  - `.kern-pass` (`rundgang.mjs:43`),
  - `.kern-kopf, .kern-leiste` (`spiel-fokus.mjs:49`),
  - `footer.kern-fuss` (`kern-huelle.mjs:370`),
  - `.offline-learning` (`offline-cold.mjs:57`, `offline-resilience.mjs:40`, `:56`, `:95`, `:97`),
  - `.skip-link` (`article-atlas.mjs:64-72`, läuft über `core` und `offline-cold`).
- An Wörtern hängt `FUSS` (`tests/browser-tasten.test.mjs:147`): Ändert sich ein Wort im Offline-Kasten, muss die Regex mit.
- `kern-huelle` misst nur 320, 390, 768 und 1440 px (`kern-huelle.mjs:17`). Der neue Umbruch bei 900 px und die engste einreihige Breite 1200 px groß (Leiste gegen Knöpfe) sind nicht gedeckt.
- Erzwungene Farben, aktiv gegen Fokus (`kern.css:749` gegen `:405`): nach „Neue Regel nur mit Prüfung“ ein Fall in `kern-huelle` mit `emulateMedia({forcedColors:'active'})`, nicht nur ein Auge.

**S4. Marke auf Geräten**
- `index.html:4` hat kein `apple-touch-icon`. Annahme, nicht geprobt: Safari nimmt erst ab 15.4 die Symbole aus dem Manifest, und auf dem iPhone schon abgelegte Symbole bleiben alt.
- `learning-icon-512.png` ist „any maskable“: Eine Datei kann nicht beides gut. Besser eine eigene maskierbare Datei mit Schutzrand.
- `og:image` ist relativ (`/og.png`). Annahme, nicht geprobt: viele Dienste brauchen eine absolute Adresse, und unter gleichem Namen halten sie das alte Bild im Speicher.
- Das Skript, das die Bilder erzeugt, gehört nach `scripts/`, dazu ein Unit-Test: Größen im Manifest gleich den PNG-Maßen.

**S5. Ein zweiter Offline-Hinweis fehlt im Plan**
- `.offline-note` (`app/globals.css:44`, beige `#fff1da`), angezeigt in `app/earth-explorer.tsx:338`. In 3a mitnehmen oder ins BACKLOG.

**S6. Werkzeug und Beleg**
- `scripts/` zählt nicht als übertragbar (`scripts/beleg.mjs:46-48`). Jede Änderung an `css-reihenfolge.mjs` oder `scripts/rundgang/` nach der ersten Prüfkette kostet eine neue Kette von rund 12 Minuten.
- Darum das Werkzeug als eigenen Werkzeug-PR vor 3a, oder ganz fertig vor der ersten Kette.
- Beim Umzug der Skripte `.claude/agents/design-pruefer.md:28` nachführen.

**S7. 3b besser zweiteilen: 3b1 Stufen und Pass, 3b2 Rückweg**
- Der Rückweg ändert Wege, nicht den Pass, und „Alle Spiele“ steht an 28 Stellen in 10 Testdateien.
- `rueckweg.css` lädt heute nur mit den Welten (`app/kern/karte/rueckweg.tsx:6`). Ein gemeinsamer Baustein verschiebt CSS, darum auch in 3b `css-reihenfolge` laufen lassen, mit `--nachgeladen`.
- 3b.4 („Pfeil und Ziel im Namen“) widerspricht dem BACKLOG-Eintrag zu Schritt 6 (`BACKLOG.md:270`: Spiel-Symbol statt Pfeil). Das muss entschieden werden.

### Kleinigkeiten

- **K1.** „Entdeckerpass öffnen“ steht heute an 99 Stellen in 61 Testdateien (`git grep`), nicht an 95 in 59.
- **K2.** Für die Leiste sind die alten Links `#globe`, `#layers` und `#day` wichtig (dazu `#news` → Start), nicht `#world/...`.
- **K3.** Für die Marke nicht `letter-spacing: -.02em` aus `docs/entwurf/2026-11-25-stilproben/c.css:39` übernehmen (Fehlerliste „Alte Laufweiten“). `--kern-kopf-gewicht` ist 740 (`kern.css:127`): 760 begründen oder den Wert nehmen.
- **K4.** Der Eintrag in „Was ist neu?“ für die neue Marke fehlt (Arbeitsablauf 7).
- **K5.** BACKLOG Punkt 14 (Tab-Reihenfolge im Kopf, `viewport-fit=cover`) gehört zum Kopf: in 3a lösen oder ausdrücklich verschieben.
- **K6.** Der Sprunglink steht im BACKLOG unter Schritt 7 (`BACKLOG.md:245`) und wandert jetzt nach 3a: nachführen.

## Geprüft und in Ordnung

- Bricolage `wght` 200 bis 800. `fontBytesStart` = 76 888 (Bricolage latin) + 19 828 + 19 136 = 115 852, also kein neuer Schnitt.
- Alle Budgetzahlen stimmen mit `.qa-output/performance-build.json` überein.
- Feld der Leiste 53,3 px. Heutige Größen: 14 px unter 768 px, groß 15 px zwischen 360 und 767 px, 16 und 18 px ab 768 px (`kern.css:431-459`). Wort „Entdeckerpass“ heute ab 768 px (`kern.css:456`). Prüfung auf 14 px in `kern-huelle.mjs:521`.
- `FUSS_AUSNAHMEN` gleich 3 (`browser-tasten.test.mjs:148`). Die Zeilen 17, 62, 154 und 156 in `globals.css` stimmen.
- „Lernwelt durchsuchen“ an 25 Stellen in 9 Testdateien, in der App an den drei genannten Stellen. „Wissens-Challenge“ steht nur in `app/kern/neuigkeiten.ts:24`. `stufeAusAltwert` wird nur in `tests/stufe.test.mjs` benutzt.
- Offline-Liste: Neue Symbole kommen von selbst hinein (`build/learning-assets.mjs:6`). `public/` und `index.html` stecken im Fingerabdruck (`build/learning-fingerprint.mjs`), also gibt es bei jeder Änderung einen neuen Offline-Stand. `vercel.json` hat keine Cache-Regeln für die Symbole.
- Alle 19 Suitennamen aus Plan und Bericht gibt es (`--liste`, Exit 0).
- Ein zusätzliches Feld `stufe` sprengt den Pass nicht (höchstens 2000 Spielstände zu je 400 000 Zeichen, `progress-storage.ts:54-55`).
- Meine Anleitung auf der Platte stimmt mit der geladenen überein.

## Nicht geprüft

- Kein Build und kein Browser: Die Wortbreiten sind aus der Standardinstanz geschätzt (ohne `opsz` 14 / `wght` 600, ohne Kerning).
- Das Verhalten von iOS, WhatsApp und Facebook bei Symbolen und Vorschaubild ist Annahme.
- Ob Labor Mittel und Schwer und die Reise-Stufen fachlich zu Profi und Experte passen, entscheidet der `stufen-pruefer`.

## Ideen

1. **Bestandsliste der Pass-Felder als Unit-Test:** Ein Test sucht in `app/` alle Schlüssel von `useSavedModel` und `useSavedGame` mit `Level`, `easy|medium|hard` oder 0 bis 2 und vergleicht sie mit einer Fixture samt Übersetzung je Familie. Ein neues Stufenfeld ohne Übersetzung wird rot. Das trifft genau die Lücke aus M4.
2. **Leistenwörter ohne Browser messen:** Breiten direkt aus der woff2 (meine Probe: rund 60 Zeilen, unter 0,1 s), Wörter aus `BEREICHE` gegen die Feldbreiten bei 320, 360 und 390 px. Ein längeres Wort fiele so schon in `pnpm test` auf. Die Breiten sind nur auf etwa 5 % genau, darum als Warnung.

## Für meine Anleitung

1. Bei CSS-Plänen zuerst `grep -n @import app/globals.css`: Eingebundene Dateien behandelt `scripts/css-reihenfolge.mjs` als eine Datei, Gleichstände darin sieht es nicht.
2. Bei Plänen, die gespeicherte Werte übersetzen, alle bestehenden Übersetzungen und Prüfer suchen (`git grep -n "==='easy'\|level==='easy'\|'tricky'" app`, `emptyReasonRound`, `restoreModelValue`), nicht nur die Funktion, die der Plan nennt.

Die Messprobe liegt unter `/tmp/claude-0/s/878473123316/scratchpad/probe/breite.mjs`.

## Was daraus wurde

- **M1:** in den Bauplan, Schritt W.1 („Sieger alt gegen neu“ mit Gesamtliste und Paaren in einer Datei); als Grenze in den Kopf von `scripts/css-reihenfolge.mjs` und in den [Bericht zur CSS-Prüfung](2026-12-09-css-pruefung.md).
- **M2:** in den Bauplan, Schritt W.3 (Stilvergleich der 17 Ansichten bei 390 und 1440 px).
- **M3:** in den Bauplan, Frage 4 und „Nicht in diesem Schritt“; in 3a bleibt „Start“.
- **M4:** in den Bauplan, Schritt 3b1.2 (Tabelle Familie → Altwert → Stufe, Werte vom `stufen-pruefer` vor dem Bau, Prüfer der Runden).
- **M5:** in den Bauplan, Frage 5 und Schritt 3b1.5 (`stufeWaehlen` mit Sperrklinke).
- **S1:** in den Bauplan, Schritt 3a.3: Die Leiste bleibt in Andika, Größen nach Messung, Prüfung in allen drei Engines.
- **S2, S3 und S5:** in den Bauplan, Schritte 3a.2, 3a.6 und 3a.4.
- **S4:** in den Bauplan, Schritt 3a.1 (`apple-touch-icon`, eigene maskierbare Datei, Skript in `scripts/` mit Test); das Vorschaubild bleibt relativ, bis es eine feste Adresse gibt.
- **S6:** in den Bauplan, Abschnitt „Aufteilung“ (Werkzeug als eigener PR W vor 3a, `design-pruefer.md` in W.4).
- **S7:** in den Bauplan, Teile 3b1 und 3b2 und Frage 6.
- **K1 bis K6:** im Bauplan berichtigt (99 Stellen in 61 Dateien, alte Links `#globe`, `#layers`, `#day`, Gewicht 740 ohne enge Laufweite, Eintrag in „Was ist neu?“, BACKLOG Punkt 14 in „Nicht in diesem Schritt“, Sprunglink in 3a.4).
- **Idee 1:** in den Bauplan, Schritt 3b1.3 (Bestandsliste der Stufenfelder als Unit-Test).
- **Idee 2:** nicht übernommen: Die Messung im Browser in `kern-huelle` (3a.3) prüft dasselbe genau und in allen drei Engines; eine Schätzung auf 5 % wäre nur eine Warnung.
- **Für meine Anleitung 1 und 2:** übernommen in `.claude/agents/technik-pruefer.md` („Bei CSS-Plänen zuerst `grep -n @import app/globals.css`“, „suchst du alle bestehenden Übersetzungen und Prüfer“).
