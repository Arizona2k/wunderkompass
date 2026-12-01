# Spieltest Schriften-Schritt (Stand fb3e96c)

Helfer: `spieltester` (sonnet/high), 01.12.2026, Build auf 127.0.0.1:4175. Kein Kindertest. Bilder lagen im Scratchpad (nicht in Git). Bericht unverändert gesichert; Entscheidungen stehen im PR und in STATUS.md.

## Spieltest nach dem Schriftwechsel (zwei Rollen, Stand: Build auf http://127.0.0.1:4175/)

Bilder liegen in `/tmp/claude-0/-home-user-wunderkompass/4a4a7896-724e-564e-925b-219f2a896e05/scratchpad/spieltest-schriften/` (im Folgenden `…/spieltest-schriften/`). Die Skripte (`mia*.mjs`, `jonas*.mjs`, `treiber-jonas.mjs`, `font*.mjs`) liegen im selben Ordner. Es wurden keine Dateien im Repository geändert. Ich hatte kurz zwei Hilfsdateien aus Versehen im Repo-Wurzelordner angelegt (falscher Pfad nach fehlgeschlagenem `cd`) und sofort wieder gelöscht; `git status` ist sauber. Der Server auf 4175 blieb unberührt. Mein Treiber-Prozess hat sich über den Befehl „quit“ selbst beendet.

### 1. Auftrag
- **Mia:** 6 Jahre, iPhone 13 (Playwright-Gerät, 390 px, Touch), mit Mama. Mama schaltet „Größere Schrift“ ein. Ziel: „Was ist neu?“ vorlesen lassen, Tierkarte Löwe öffnen, Steckbrief ansehen, eine Runde „Wer frisst was?“ auf Entdecker spielen.
- **Jonas:** 10 Jahre, Rechner 1280×800, allein. Ziel: Personenkarte und Erfindung lesen, Labor mit allen Knöpfen der Laborleiste benutzen, Quiz mit langen Antworten auf Profi spielen, Pass ansehen.
- Gelesen: `docs/fehler-nicht-wiederholen.md` (besonders die Zeilen zu Wortbruch, Ersatzschrift, `size-adjust`, Überlauf in Knöpfen).
- Gespielt wurde mit leerem Pass (frischer Kontext).

### 2. Ergebnis in einem Satz
- **Mia:** Die Runde „Wer frisst was?“ ist geschafft (5 Aufgaben, falsche Antworten dazwischen, „Spielstempel sammeln“), Löwe samt Steckbrief gelesen. **„Was ist neu?“ vorlesen lassen ging nicht**, weil es dort keinen Vorlesen-Knopf gibt.
- **Jonas:** Alles erreicht. Ada Lovelace und Rakete gelesen, Labor Mondphasen und Wasserkreislauf mit allen Knöpfen bedient, „Stimmt das wirklich?“ auf Profi bis zum Ende gespielt, Pass angesehen.
- Handlungen: Mia rund 30, Jonas rund 45 (die Laborleiste hat viele Knöpfe, die Grenze von rund 30 war damit überschritten). Lese-Klicks eines Lese-Skripts gab es nicht.

### 3. Ablauf (Auswahl)
**Mia**
1. Startseite (`mia-01-start.png`): gut lesbar, Überschrift klar.
2. Entdeckerpass öffnen, nach unten bis „Größere Schrift“ scrollen und einschalten: `mia-02-nach-groesser.png`. Der Schalter geht, die Schrift wird spürbar größer.
3. „Was ist neu?“ steht ganz unten auf der Startseite (Seitenhöhe 6646 px). Seite: `mia-03-neu.png`. Der Eintrag „Eine Schrift zum Lesenlernen“ ist sauber gesetzt. Knöpfe auf der Seite: nur „Für Eltern“ und „Für offline vorbereiten“, kein Vorlesen.
4. Welten, Tierwelt, Löwe (`mia-01-loewe-oben.png`, `mia-01-steckbrief.png`, `mia-02-steckbrief2.png`): Steckbrief mit „Wie groß? / Was frisst es? / Wie alt? / Tiergruppe“ bricht nirgends im Wort um und ragt nicht heraus.
5. Spielen, „Wer frisst was?“ (Eintrag Nr. 26 von 31 in einer langen Liste), Entdecker:
   - Falsche Antwort: `mia-02-falsch-A.png`. Die Rückmeldung ist sichtbar: „Noch nicht ganz“ plus Kreuz.
   - Richtige Antwort: `mia-06-ende.png`, „Richtig!“ mit grünem Haken.
   - Alle 5 Aufgaben gelöst, Endbild „Eine ganze Runde gelöst!“ (`mia-06-ende.png` im zweiten Lauf). Die Aufgaben kommen zufällig, deshalb gibt es zwei Läufe mit unterschiedlichen Tieren.
6. „Vorlesen“ in Spiel und Karte (`mia-01-vorlesen-spiel.png`): siehe Befund 4.

**Jonas**
1. Buch: nur Wörterliste (`jonas-02-buch.png`). Personenkarte Ada Lovelace (`jonas-01-ada-oben.png`, `jonas-02-ada-mitte.png`, `jonas-03-ada-unten.png`). Erfindung Rakete (`jonas-01-rakete-oben.png`, `jonas-02-rakete-mitte.png`).
2. Labor Wasserkreislauf: alle Knöpfe benutzt (Stationen, Regler, Beobachtung A/B merken, Modell zurücksetzen, Stufen Leicht/Mittel/Schwer, Antworten) (`jonas-01-wasser-oben.png`, `jonas-02-beob-nach-AB.png`, `jonas-03-nach-zuruecksetzen.png`).
3. Labor Mondphasen: alle Knöpfe benutzt (`jonas-01-mond-oben.png`, `jonas-01-mond-absatz.png`, `jonas-02-bahn.png`, `jonas-01-vollmond.png`).
   - Knöpfe der Laborleiste: „Alle Experimente“ (zurück zur Liste, ging) und „Modell zurücksetzen“ (setzt zurück, ging). Beide Knöpfe liegen oben links und oben rechts.
   - „Experiment vorlesen“: zeigt wegen fehlender Stimme nur die Meldung.
4. Quiz „Stimmt das wirklich?“ auf Profi (4 lange Antworten je Frage): `jonas-01-q1-falsch.png`, `jonas-02-q1-richtig.png`, `jonas-03-q4-richtig.png`, `jonas-04-ende.png`.
5. Pass: `jonas-05-pass.png` zeigt „1/31 Spiele geschafft“ und „Deine gespeicherte Aktivität: Stimmt das wirklich? – Fortsetzen“. Dazu `jonas-06-pass-abzeichen.png` und `jonas-07-pass-gespeichert.png`.

### 4. Befunde

**Wichtig**

1. **Sackgasse (Auftrag), „Was ist neu?“ hat keinen Vorlesen-Knopf.** Auf `#updates` gibt es nur „Für Eltern“ und „Für offline vorbereiten“ (`mia-03-neu.png`). Ein Kind, das kaum liest, kann sich den neuen Eintrag also nicht vorlesen lassen. Der Eintrag gehört zu dem Schriftwechsel, der „zum Lesenlernen“ gedacht ist. Vorschlag: Vorlesen je Eintrag oder oben einen Knopf „Alles vorlesen“; sonst Satz im Auftrag streichen.
2. **Sieht falsch aus (Schrift springt im Satz), Lab-Rückmeldung.** Im Labor Mondphasen ist „kein Schatten der Erde“ im Satz „Mondphasen sind gewöhnlich **kein Schatten der Erde**.“ größer als der Rest. Gemessen: `<strong>` hat 20 px, der Absatz `.lab-feedback` 16 px (`jonas-01-mond-absatz.png`). Vermutlich eine globale `strong`-Größe aus dem Umbau (Vermutung, Quelltext nicht geprüft). Vorschlag: `strong` in `.lab-feedback` auf `font-size: inherit` setzen und an anderen Stellen suchen, wo `<strong>` im Fließtext steht (z. B. „Das kannst du danach“ im Wasserlabor sieht richtig aus, es ist also nicht überall).
3. **Überschriften zu eng gesetzt (Buchstaben berühren sich), Bricolage bei großer Größe.** Beispiele: „Wer frisst was?“ (W–e, f–r, s–s–t, w–a) und „Eine ganze Runde gelöst!“ (Zoom: `zoom-ueberschriften.png`). Auf dem Handy mit „Größere Schrift“ ist es am deutlichsten (`mia-02-wfw-start.png`); im Rechner „Wasserkreislauf“ ist „Wa“ ähnlich eng. Für Kinder, die lesen lernen, sind zusammenstoßende Buchstaben schwer. Ursache vermutlich `font-optical-sizing: auto` (Display-Schnitt bei großer Größe, kein negatives `letter-spacing` in `kern.css` gefunden). Vorschlag: `opsz` für `h1`–`h3` begrenzen (z. B. `font-variation-settings: "opsz" 36`) oder `letter-spacing: 0.01–0.02em`.
4. **Vorlesen ohne Stimme: Meldung ist auf dem Handy nicht zu sehen.** Tippt man „Vorlesen“ (Spiel oder Karte), erscheint „Noch keine deutsche Stimme verfügbar …“ ganz oben auf der Seite (kleiner brauner Text). Wer weiter unten steht (Mia), sieht danach gar nichts: `mia-01-vorlesen-spiel.png`, Knopf tut scheinbar nichts. Am Rechner steht die Meldung sichtbar, aber winzig (`jonas-03-vorlesen.png`). Im Testbrowser gibt es keine Stimme; echte Geräte haben meist eine, trotzdem: Meldung direkt beim Knopf zeigen.
5. **Größere Schrift ist schwer zu finden.** Im Entdeckerpass-Dialog steht der Schalter unter „So entdeckst du gern“ weit unten. Die fünf Sprungknöpfe oben (Überblick, Lernwege, Gespeichertes & Notizen, Pass sichern, Abzeichen) haben keinen Eintrag für Darstellung/Einstellungen, obwohl der Einleitungstext „Einstellungen“ nennt (`mia-01-pass.png` im ersten Lauf zeigt nur den Dialogkopf). Für Mama mit Handy: mehrere Bildschirme scrollen. Vorschlag: Sprungknopf „Darstellung“.

**Feinschliff**

6. **Verwechselbare Buchstaben (großes I, kleines l).** Im Fließtext „WunderKompass Text“ ist alles gut zu unterscheiden: I hat Querstriche, l einen Haken, 1 eine Fahne. In den Überschriften (Bricolage) sind großes I und kleines l gleich: einfacher Strich, nur die Höhe unterscheidet (`glyph-probe.png`, dritte Zeile; ich habe dafür einen Probe-Absatz in die Seite gesetzt, nur zum Lesen der Buchstabenformen). Praktisch selten betroffen (Wörter wie „Ilse“, „Illustration“), deshalb nur Feinschliff. O und 0 sind im Fließtext kaum zu unterscheiden (Zahlen wie „100“, „2026“ sind aber eindeutig).
7. **Schrift im Bild nicht ersetzt.** Die Beschriftungen in der Mond-Grafik („Sonne“, „Erde“, „So sehen wir ihn von der Erde“) sind in einer Systemschrift (Arial-ähnlich), nicht in „WunderKompass Text“ (`jonas-01-mond-oben.png`). Sieht neben dem Text uneinheitlich aus.
8. **Zwei verschiedene Regler.** In „Mondphasen“ hat der Regler „Mondposition“ kaum sichtbare Schiene (nur der Daumen ist zu erkennen, `jonas-01-mond-absatz.png`), der Regler „Richtung der Bahnknoten“ darunter hat eine deutliche Schiene (`jonas-02-bahn.png`). Im Wasserkreislauf ist die Schiene mit rund 6 px Höhe sehr dünn; ein Mausklick darauf traf anfangs daneben.
9. **Toggle-Beschriftung verwirrt.** Der Knopf „Geneigte Mondbahn aktiv“ wechselt beim Tippen zu „Flache Vergleichsbahn aktiv“. „aktiv“ steht hinter dem Zustand, nicht hinter der Handlung (`jonas-02-bahn.png`).
10. **Zahlenschreibweise.** „0.0 von etwa 29,53 Tagen“, „4.7 von etwa 29,53 Tagen“: Punkt und Komma gemischt in einem Satz (Mondphasen). Dazu „100 % hell · zunehmend“ beim Vollmond und „0 % hell · zunehmend“ beim Neumond (`jonas-01-vollmond.png` und Text im Lauf).
11. **Wasserkreislauf: Platzhalter statt Foto bei Erfindungen.** Die Rakete-Karte zeigt eine Glühbirne in einer Kachel mit wiederholtem „Die Rakete“ (`jonas-01-rakete-oben.png`). Sieht aus wie ein Platzhalter; zweifacher Titel.
12. **Doppelt.** Bei Ada Lovelace stehen „Das Arbeitsgebiet: Mathematikerin und Autorin“ und im Steckbrief direkt darunter nochmal „Arbeitsgebiet: Mathematikerin und Autorin“ (`jonas-03-ada-unten.png`). Außerdem sind „Schon gewusst?“ („Veröffentlichter Algorithmus für die Analytical Engine; Vorstellung allgemein nutzbarer Informationsverarbeitung.“) und „Kurz erklärt“ (Wörter wie „bedingte Vorstellung“) für 10-Jährige auf Entdecker zu schwer und kein ganzer Satz.
13. **Hover kann wie „ausgewählt“ aussehen.** Nach einer falschen Antwort war die Option C im Quiz türkis hervorgehoben (die Maus lag darauf, `jonas-01-q1-falsch.png`). Die Farbe ähnelt „ausgewählt“. Kleine Sache, aber bei Maus-Nutzern möglich.
14. **Zu leicht / Ratemuster.**
    - Rakete: „Bei welchem Problem half die Rakete?“ Die richtige Antwort ist wörtlich der Untertitel der Karte direkt darüber („Menschen wollten Geräte und später Menschen ins Weltall bringen.“); die falschen sind Untertitel anderer Karten.
    - „Stimmt das wirklich?“ auf Profi: Falsche Antworten enthalten fast immer Absolutes („nur“, „alle“, „nie mehr“, „gar nichts“, „steht still“, „beweist“, „jede“), richtige sind gemäßigt. Beispiele: Meer-Frage („Ja, auch ohne Wind und Sturm“ wiederholt „Auch“ aus der Frage), Schlamm-Frage („alle Meerestiere“), „Wer lebt wo?“ auf Profi (richtig = kürzeste: „Sie liefern passende Blätter“, falsch mit „beweist“/„jede“).
    - Ada-Karte (Rate mal): Die richtige Antwort ist die längste.
15. **Pass und Quiz-Ende.** Nach der fertigen Runde bietet der Pass unter „Deine gespeicherte Aktivität“ „Fortsetzen“ für das schon beendete Spiel. Und das Ende sagt „Das war leicht für dich. Willst du Experte probieren?“, obwohl die erste Antwort in Frage 1 falsch war.
16. **Spielplatz sehr lang.** 31 Karten in einer Liste (Seitenhöhe 9608 px bei Größerer Schrift auf dem Handy); „Wer frisst was?“ ist erst nach langem Scrollen erreichbar. Für 6-Jährige ohne Mama kaum auffindbar.

**Kein Befund (geprüft)**
- Kein Text abgeschnitten, keine waagerechte Verschiebung (390 px, Größere Schrift an) auf Startseite, Welten, Tierwelt, Löwe, Ada, Spielen, Labor, Wasser, Mond, Reisen, Buch und „Was ist neu?“. Gemessen mit einem Lese-Skript (`mess.mjs`; die Seiten wurden dafür per Adresse geöffnet, nur zum Messen). Einzige Meldung war „Filter“ in Spielen, dort ist es ein aufklappbares Feld mit verstecktem Inhalt, Messartefakt.
- Knöpfe der Laborleiste, Quiz-Knöpfe, Pass-Knöpfe: Text liegt im Knopf, einzeilig außer „Gespeichertes & Notizen“ (zweizeilig, sauber).
- Schriftsprung beim Laden: Ich habe die Schriftdateien (`.woff2`) künstlich um 2,5 s verzögert (Handy und Rechner). Seitenhöhe vorher/nachher: Handy 3546 → 3522 px (24 px, unterhalb des sichtbaren Bereichs), Rechner unverändert. Layout-Shift-Werte beim Nachladen der Schriften 0,0001–0,0003 (die größeren Werte davor kommen nicht von den Schriften). Überschrift und erster Absatz bewegen sich nicht. Ein Bild der Ersatzschrift habe ich nicht bekommen (der Screenshot wartet auf die Schriften), siehe „Nicht geprüft“.

### 5. Was Spaß machte
- „Wer frisst was?“: Die erklärenden Sätze („Das ist länger, als du wach bist“, „Zähl mal mit!“) lesen sich gut. Nach falscher Antwort kommt eine freundliche Spur („Deine Antwort passt zu einem anderen Tier: Koala“).
- Quiz-Rückmeldung mit „Noch prüfen“ / „Passt“ am Antwortknopf ist klar.
- Labor Mondphasen: Knöpfe „Neumond / Erstes Viertel / Vollmond / Letztes Viertel“ springen sofort, die Werte stimmen (50 % beim Viertel, 100 % beim Vollmond). Der Löwenfoto-Kopf und die ruhigen Karten gefallen.
- Der neue „a“-Buchstabe in „Was ist neu?“ ist wirklich gut lesbar.

### 6. Browser-Meldungen
Keine Konsolenfehler, keine Seitenfehler, keine gescheiterten Anfragen in allen Läufen.

### 7. Nicht geprüft
- Ton und echte Stimmen (Testbrowser hat keine deutsche Stimme); ob Vorlesen in Safari/Chrome auf dem Handy funktioniert.
- 3D-Globus, Weltreise-Suche.
- Aussehen der Ersatzschrift vor dem Laden (Screenshot wartet auf Schriften); echte Geräte, Safari/WebKit und Firefox, andere Breiten als 390 und 1280.
- Quiz auf Experte, Labor außer Wasserkreislauf und Mondphasen, Reisen, Wörterliste im Buch im Detail.
- Pass nach Neuladen (jeder Skriptlauf ist ein frischer Pass).

### Ideen (höchstens zwei)
1. **Vorlesen sichtbar machen:** Eine feste, kleine Meldung neben dem Knopf („Keine deutsche Stimme auf diesem Gerät“) statt oben auf der Seite; Anlass Befund 4, gilt für Spiel, Karte und Labor.
2. **Spielplatz nach Alter:** Anlass Befund 16 (31 Karten, „Wer frisst was?“ als Nr. 26). Oben „Für 6-Jährige“ als erste Reihe oder eine Suche; Beleg: Seitenhöhe 9608 px.

### Für meine Anleitung
1. Im Startgerüst: `getByRole('button', {name: new RegExp(...)})` mit Regex ist groß-/kleinschreibungsempfindlich (der Knopf „Stufe ändern“ ließ sich nur mit `/ändern/i` finden); außerdem haben Antwortknöpfe nur im sichtbaren Text („A\n…“), nicht im Namen den Buchstaben mit Leerzeichen; `hasText` nutzt `textContent` (ohne Zeilenumbruch). Hilfreiche Zeile: „Antwortknöpfe: `page.locator('button').filter({hasText: /^A(?=[A-ZÄÖÜ])/})`.“
2. Ein Hinweis, dass Playwright-Screenshots auf geladene Webschriften warten (ein „Ersatzschrift“-Bild geht nur mit gedrosseltem Schriftabruf plus Messung per `getBoundingClientRect`, nicht per Bild) und dass der `cd` auf den Auftragsordner vor `cat > datei` mit `&&` abgesichert werden muss (sonst landen Dateien im Repo-Wurzelordner).
