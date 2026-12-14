# Design-Prüfung Umbau-Schritt 3a (14.12.2026)

Helfer: `design-pruefer` (opus / high), Stand `07570da2` und Nachtrag `9e49df00`. Bericht unverändert, danach „Was daraus wurde“.


Ich habe die Fehlerliste (alle 120 Zeilen), den Bauplan 3a und die Stilprobe C gelesen.

**Was ich wo geprüft habe:**
- **Kopf und Leiste:** Entwicklungsserver auf 5173. Den Nachtrag (Raster mit zwei Spalten, Commit `9e49df00`) habe ich berücksichtigt und 320 bis 900 px neu aufgenommen (Ordner `neu2/`).
- **Fuß mit Offline-Zeile:** Das geht nur im Produktionsbau, darum über `dist/` auf einem eigenen Port. Dieser Bau ist von 08:38 UTC, also vor `9e49df00`; das betrifft den Kopf, nicht den Fuß.
- **Alter Stand:** `alt/dist` auf Port 4481.
- **Engines:** Chromium bei 320, 360, 390, 768, 899, 900, 1200, 1280 und 1440 px, jeweils normal und mit „Größerer Schrift“. Firefox und WebKit bei 320, 360/390, 900, 1200 und 1440 px, groß bei 320, 390 und 1200 px.
- **Am Handy:** WebKit mit dem Profil „iPhone 13“ und echtem `tap`; nach jedem Tippen habe ich `:hover` gelesen.

Meine beiden Server habe ich mit ihrer PID beendet. Im Repository habe ich nichts geändert.

Alle Bilder liegen unter `/tmp/claude-0/s/649363074639/scratchpad/design-3a/`, Messwerte je Lauf in `messung.jsonl` und `dlg/dialoge.jsonl`.

### Gesamteindruck je Breite
- **320 px:** Der Kopf trägt. Zwischen Wort und Lupe liegen 13 px (Chromium, Firefox) bzw. 26 px (WebKit), das Wort bleibt im Link. In der Leiste stehen „Welten“ und „Spielen“ immer noch eng: 4,5 bis 4,6 px in Firefox und WebKit, 3,3 px in Chromium mit Hinting.
- **360/390 px:** Ruhig und klar. Die Leiste hat 15/16 px Schrift (17 px groß), die Luft beträgt 7 bis 9 px, die runden Knöpfe sind 48 px groß.
- **768/899 px:** Zwei Reihen, aufgeräumt. Der Pass-Knopf zeigt hier nur noch das Symbol, obwohl rund 390 px frei sind.
- **900, 1200, 1280, 1440 px:** Nah an der Stilprobe. Ab 1200 px steht alles in einer Reihe, mit mindestens 27 px Abstand zu Marke und Knöpfen, auch mit großer Schrift.
- **Kein waagerechter Überlauf** in irgendeiner Breite oder Engine, kein Wort bricht in der Leiste um oder ragt aus seinem Feld.

### Befunde

**Blockierend:** keine.

**Vor dem Merge beheben (klein):**
1. **In WebKit wird die Marke schmaler und enger gesetzt.**
   - Bild: `z-wk-kopf.png` (iPhone 13, dreifache Auflösung) neben `z-cr-kopf.png` (Chromium); dazu `wk/webkit-390-gross-oben.png`.
   - Gemessen: Das Wort „WunderKompass“ ist in WebKit 122 statt 135 px breit (16 px Schrift), 137 statt 153 px (18 px) und 160 statt 176 px (21 px), also rund 10 % schmaler.
   - Wirkung: „r“ und „K“ stoßen fast aneinander, und am iPhone wirkt die Marke kleiner als die 17-px-Wörter der Leiste.
   - Ursache: `font-optical-sizing: auto`. WebKit wählt offenbar eine größere optische Größe (Titelschnitt).
   - Vorschlag: Die optische Größe an `.kern-marke` festlegen (z. B. `font-variation-settings: "opsz" 18` bzw. passend zu 16/21 px; der Wert in `og.png` stimmt dann ebenfalls überein). So sieht die Marke in allen drei Engines gleich aus. Die übrigen h1 bis h3 betrifft das ebenso, das gehört aber nicht in diesen PR.
   - Vorbehalt: Gemessen nur mit WebKit unter Linux, nicht an einem echten iPhone.

**Später:**
2. **Das Tab-Symbol ist bei 16 px schwach.**
   - Bild: `favicon-dpr1-z.png` (vierfach vergrößert), `favicon-dpr2.png`.
   - Bei einfacher Pixeldichte wird der Ring knapp 0,7 px dünn, die acht Striche werden zu Rauschen, und die orange Nadel ist nur ein Splitter. Auf hellen Tab-Leisten wirkt das Symbol blass; das alte orange Quadrat fiel stärker auf. Bei 32 px und doppelter Dichte ist die Rose gut.
   - Vorschlag: eine Variante für kleine Größen mit dickerem Ring (etwa 14 statt 9), ohne die kurzen Striche und mit breiterer Nadel. Sie gilt nur fürs Favicon; die App-Symbole bleiben, wie sie sind.
3. **Das Pass-Wort fehlt am Tablet hochkant (768 bis 899 px).**
   - Bild: `neu2/chromium-768-oben.png`.
   - Im alten Stand stand „Entdeckerpass“ bei 768 px da. Jetzt zeigt das iPad hochkant (768/810/820/834 px) nur das Ausweis-Symbol, obwohl rund 390 px frei sind. Die Stilprobe setzte 900 px, weil die Leiste dort unten lag; in der App steht sie hier aber als zweite Kopfreihe.
   - Vorschlag: das Wort wieder ab 768 px zeigen. Das ist eine Planentscheidung, darum hier nur als Empfehlung.
4. **Der aktive Eintrag in der Handy-Leiste fällt leise aus.**
   - Bild: `z-320-leiste-neu.png` neben `z-320-leiste-alt.png`.
   - Gemessen: Die Pille hat `#DCEFEF` auf Weiß (etwa 1,15:1). Das aktive Wort ist `#15314A`, die anderen sind `#4A5F70`, alle gleich fett. Gut erkennbar ist es, aber schwächer als vorher (ganzes Feld getönt, Wort in Petrol und fett).
   - Am Rechner ist das aktive Wort Petrol-dunkel, am Handy Tinte. Gleiche Bedeutung, verschiedene Farbe.
   - Vorschlag: das aktive Wort auch am Handy in `--kern-petrol-dunkel` setzen. Die Breite ändert sich dadurch nicht, also springt auch nichts.
5. **Bei erzwungenen Farben bleibt die Pille in der Handy-Leiste farbig.**
   - Bild: `z-dunkel-390-leiste.png` (dunkles Schema) und `z-chromium-390-forced-aktiv.png`.
   - Chromium zwingt die Hintergrundfarbe am `svg` nicht um. Im dunklen Kontrastmodus steht deshalb eine hellgrüne Pille mit Petrol-Symbol, als einzige Fläche außerhalb der Systemfarben. Lesbar ist alles; Unterstreichung (aktiv) und Rahmen (Fokus) sind klar verschieden, auch auf demselben Feld (390 und 1440 px).
   - Vorschlag: im Block `@media (forced-colors: active)` die Regel `.kern-leiste a[aria-current="page"] svg { background: none; }` ergänzen (oder `Highlight` mit `HighlightText`).
6. **Der Sprunglink sitzt schief über der Marke.**
   - Bild: `z-skip-390.png`.
   - Er liegt bei `top: 1rem; left: 1rem` und ist 48 px hoch, die Marke bei x=12 und y=7,5. Oben links lugt die Rose hervor, rechts das „ss“, und der Fokusrahmen ragt über die Kopflinie.
   - Vorschlag: `top: 8px; left: 12px`, dann deckt er die Marke genau ab.
7. **Im Fuß stehen zentrierte und linksbündige Teile gemischt.**
   - Bilder: `dist/chromium-320-fuss.png` und `dist/chromium-1440-unten.png`.
   - „Was ist neu?“, „Für Eltern“ und der Leitsatz sind zentriert. Die Offline-Zeile steht bei 320 px linksbündig dazwischen, bei 1440 px als 760-px-Block mit dem Knopf rechts.
   - Vorschlag: bei 320 bis 767 px die Offline-Zeile ebenfalls zentrieren, oder den ganzen Fuß linksbündig setzen.
8. **Der Hinweis „Du bist gerade offline“ ist ruhig, aber leicht zu übersehen.**
   - Bild: `z-offline-1440.png`, `dlg/chromium-320-offline.png`.
   - Er steht nach dem Startmotiv, bei 320 px auf y=779, also außerhalb des ersten Bildschirms. Bei 1440 px klebt er mit 14 px Abstand direkt über „Sechs Welten entdecken“ und liest sich wie eine Unterzeile davon.
   - Der Ort ist alt, nur der Stil ist neu.
   - Vorschlag: mindestens 24 px Abstand nach unten; später den Hinweis an den Anfang von `main` stellen.
9. **Suchdialog (alter Teil, neben dem neuen Wort „Suchen“).**
   - Bild: `dlg/chromium-390-suche.png`, `dlg/chromium-1440-suche-mond.png`.
   - Die Bereichsnamen („Labore“, „Die Tierwelt“) sind 12 px groß, die Beschreibungen und „Ideen für deine nächste Entdeckung“ 14 px.
   - „Suche schließen“ ist ein 44-px-Quadrat mit 11 px Rundung, während die Kopfknöpfe jetzt runde 48-px-Knöpfe sind: gleiche Rolle, verschiedene Form.
   - Die Lupe im Feld ist 20 px groß und blass.
   - Vorschlag: mit Schritt 4 oder 5 Mindestgröße 16 px für die Beschreibungen, 14 px für die Bereichsnamen, und das Schließen als runder 48-px-Knopf wie im Kopf.
10. **Die Themenzeile in `public/og.png` passt nicht zu den Welten.**
    - „Länder · Tiere · Geschichte · Erfindungen · Wissenschaft“: „Länder“ ist keine Welt, „Große Köpfe“ und „Bauwerke“ fehlen.
    - Vorschlag: die sechs Welten so nennen, wie die Seite sie nennt (z. B. „Tiere · Geschichte · Große Köpfe · Erfindungen · Bauwerke · Weltall“).

### Was gut ist
- **Kopf wie in der Stilprobe C:** Die Rose entspricht `rose({klein: true, peilung: 30})` genau. Die Marke ist in Bricolage 740 ohne enge Laufweite gesetzt, die Knöpfe sind runde 48-px-Knöpfe mit 3,6:1-Rand, das Wort „Entdeckerpass“ steht ab 900 px in einer Pille. Ab 1200 px steht alles in einer Reihe, in allen Engines und auch mit großer Schrift.
- **Leiste:** Alle Felder sind gleich breit, und beim Wechsel springt nichts: Am iPhone getippt, wandert die Pille ohne Breitenänderung. Nach dem Tippen bleibt keine sichtbare Hover-Hervorhebung kleben (WebKit hat `:hover` am Symbol, aber ohne Stil). Der Fokus geht danach auf h1 oder `main`, ohne Rahmen.
- **Fokus mit Tab:** überall deutlich (3 px Petrol, Abstand 2 px bzw. innen −3 px in der Leiste). Bei erzwungenen Farben sind aktiv und Fokus klar verschieden. Die Rose behält dort dank `forced-color-adjust: none` ihre Scheibe (`z-dunkel-1440-kopf.png`).
- **„Was ist neu?“ bei 320 (normal und groß) und 1440 px:** Die Rose ist 40 px groß wie die anderen Symbolkreise, es gibt keinen Überlauf, und der Text ist kindgerecht.
- **Neues Vorschaubild:** `og.png` ist ein deutlicher Gewinn gegenüber dem alten (Höhenlinien, Rose, Bricolage).
- **App-Symbole:** Beim maskierbaren Symbol hat die Rose 60 % Durchmesser und liegt damit sicher in der 80-%-Zone, auch bei runder und Squircle-Maske. Das `apple-touch-icon` hat Petrol bis an den Rand, iOS füllt also nichts schwarz.
- **Fuß:** Die Offline-Zeile auf Papier passt zur Seite. Der Knopf „Für offline vorbereiten“ ist bei 320 px einzeilig (alt: zweizeilig).

### Nicht geprüft
- Echte Geräte: iPhone-Safari (wichtig für Befund 1), Android-Startbildschirm mit echter Maske, Windows-Kontrastmodus. Bildschirmleser.
- Den Fuß mit dem Stand nach `9e49df00`: Er kam aus `dist/` von 08:38 UTC. Die Änderung betrifft nur das Kopfraster.
- Firefox mit erzwungenen Farben, Suchdialog in Firefox, „Bewegung reduzieren“ über den Kopf hinaus, Spiele, Labore und Reisen.

### Ideen
1. **Optische Größe für alle Bricolage-Überschriften festlegen**, nicht nur für die Marke (Anlass: Befund 1, rund 10 % schmaler in WebKit). Eine Zeile Variablen in `kern.css` macht Überschriften auf iPhone und Rechner gleich breit und schützt vor Umbrüchen, die nur ein Gerät zeigt. Der Stilvergleich kann es belegen (Laufweite je h1 bis h3 in drei Engines).
2. **„Du bist offline“ als feste ruhige Zeile oben**, direkt unter dem Kopf auf allen Seiten statt nach dem Startmotiv (Anlass: Befund 8). Kinder und Eltern sehen sofort, warum ein Foto fehlt, und der Hinweis taucht nicht mitten zwischen Abschnitten auf.

### Für meine Anleitung
1. **Der Offline-Kasten erscheint nur im Produktionsbau.** Der Entwicklungsserver zeigt ihn nie (`__EARTH_PRODUCTION__`), darum gehört der Fuß über `dist/` geprüft. Die Anleitung sollte das sagen und zugleich darauf hinweisen, das Alter von `dist/` gegen den letzten Commit zu prüfen.
2. **Eigene Skripte sollten Bildpfade nur absolut schreiben.** Zweimal landeten Aufnahmen über einen relativen Pfad im Wurzelordner des Repositorys, weil das Skript dort lief. Ich habe sie sofort ins Scratchpad verschoben, `git status` war sauber.

## Was daraus wurde (Claude, 14.12.2026)

- 1 (optische Größe der Marke): umgesetzt in `app/kern/kern.css` mit `font-variation-settings: "opsz"` 16, 18 und 21; `kern-huelle` misst es (`kopfPlatz`). Gemessen danach: WebKit 135,2 / 151,8 / 176,5 px wie Chromium und Firefox. Lehre in der Fehlerliste.
- 2 (Tab-Symbol bei 16 px): ins BACKLOG (Punkt 29, „aus Schritt 3a bewusst verschoben“).
- 3 (Pass-Wort ab 768 px): Abweichung vom freigegebenen Bauplan, darum Frage an den Nutzer; Empfehlung ja, im nächsten PR.
- 4 (aktives Wort am Handy): umgesetzt, Wort in Petrol-dunkel wie am Rechner.
- 5 (Pille bei Systemfarben): umgesetzt, `leisteSystemfarben` prüft jetzt auch, dass das Symbol ohne Pille steht.
- 6 (Sprunglink): umgesetzt, deckt die Marke in allen Breiten ganz ab (gemessen bei 320, 359, 360, 390, 767, 768 und 1280 px), die Lupe bleibt frei.
- 7 (Fuß): Offline-Zeile unter 768 px zentriert.
- 8 (Offline-Hinweis): 24 px Abstand nach unten umgesetzt; der Ort oben steht mit Idee 2 im BACKLOG.
- 9 (Suchdialog): ins BACKLOG, mit Spieltest F5.
- 10 (Themenzeile im Vorschaubild): umgesetzt, die sechs Welten in zwei Zeilen wie auf der Seite.
- Ideen 1 und 2: übernommen in `BACKLOG.md`: „Optische Größe aller Bricolage-Überschriften“, „Offline-Hinweis oben“.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/design-pruefer.md`: „Offline-Kasten und Fuß nur im Produktionsbau“, „Bild- und Logpfade in eigenen Skripten und Aufrufen schreibst du nur absolut“.
