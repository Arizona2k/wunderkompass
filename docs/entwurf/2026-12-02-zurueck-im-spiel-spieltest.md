# Spieltest „Zurück im Spiel und ruhige Kacheln“ (02.12.2026)

> Bericht des `spieltester` (sonnet / high), von Claude gekürzt gesichert. Kein Kindertest. Stand: fertiger `dist/` dieses
> PR, eigene Vorschau. Bilder lagen im Scratchpad des Chats (nicht in Git).

**Rollen.** A: 7 Jahre, mit Elternteil, iPhone 13 (Playwright-WebKit, Touch). B: 9 Jahre, allein, Android (Chromium, 390 px, Touch), nur Ziel 1.
**Zählung.** Rund 150 Tipps in rund 14 Läufen (jeder Lauf mit leerem Pass, darum über der Richtgrenze von 30), rund 40 Prüfwege (Zurück, Vor, Neuladen, Alle Spiele, Leiste).

**Ergebnis.** Alle fünf Ziele auf iPhone (WebKit) und Android (Chromium) erreicht. Keine Sackgasse, kein verlorener Spielstand, keine hängende Verfärbung. Keine Konsolenfehler, Seitenfehler oder gescheiterten Anfragen.

## Ziele

1. **„Wer frisst was?“ und die Zurück-Wege.** Adresse `#games/world/food`.
   - Zurück-Geste: Spielplatz, Fokus auf der Kachel „Wer frisst was?“ mitten im Bild (WebKit und Chromium gleich).
   - Vor-Geste: Spiel mit „Aufgabe 3 von 5“, also mit Stand.
   - Neuladen: dasselbe Spiel mit Stand. Auf der Endseite bleibt die Endseite. Zurück und Vor dort sauber.
   - „Alle Spiele“: Spielplatz, Zurück danach zur Startseite (ein Schritt).
   - Leiste „Spielen“: Spielplatz, Zurück zur Startseite.
   - „Spielen“ sofort nach dem Neuladen (nur auf `commit` gewartet): Spielplatz. Das Spiel geht auch nach 2 s nicht nachträglich auf, Zurück führt zur Startseite.
   - Wissenskarte aus der Endseite: Der Link „Zurück“ und die Zurück-Geste führen auf die Endseite zurück.
2. **Spiel von außen öffnen.**
   - Startseite „Fortsetzen“: Zurück zur Startseite, Vor zum Spiel, „Alle Spiele“ zum Spielplatz, Zurück danach zur Startseite.
   - Suche „Flaggen“ (`#games/extra/flags`): Zurück zur Startseite, Vor zum Spiel, „Alle Spiele“ zum Spielplatz, Zurück danach zur Startseite.
   - Karte „Dazu passt“: Auf der Giraffe gibt es keinen Spiel-Link, nicht gespielt.
3. **W1, Stufenwechsel nach fertiger Runde** (Profi bis zum Ende, dann Stufe gewechselt):

   | Spiel | neue Stufe | Ergebnis |
   |---|---|---|
   | Tier & Lebensraum | Experte | neue Runde „Aufgabe 1 von 8“, dazu „Experten-Aufgaben gibt es hier noch nicht. Du spielst Profi.“ |
   | Tier & Lebensraum | Entdecker | neue Runde „Aufgabe 1 von 5“ |
   | Wer lebt wo? | Experte | neue Runde „Aufgabe 1 von 4“, derselbe ehrliche Satz |
   | Kreuz und quer | Entdecker | neue Runde „Aufgabe 1 von 6“ |
   | Kreuz und quer | Experte | neue Runde „Aufgabe 1 von 6“, dazu „Hier gibt es erst wenige Experten-Fragen. Du bekommst bis zu drei davon, dann Profi-Fragen.“ |

4. **F6, ein „Fortsetzen“.**
   - Mitten in der Runde: genau ein „Fortsetzen: Wer frisst was?“ oben im Spielplatz, keine Karte „Weiter entdecken“ dort.
   - Startseite: „Weiter entdecken: Wer frisst was? – Fortsetzen“.
   - Nach einer fertigen Runde: nirgends „Fortsetzen“ (Spielplatz, Startseite). Der Pass zeigt „1/31 Spiele geschafft“ ohne Fortsetzen-Karte.
5. **Ruhige Kacheln.** Im Testbrowser `(hover: hover)` falsch, `(pointer: coarse)` wahr.
   - Getippt: „Andere Frage entdecken“, „Filter“, „Pass → Lernwege“, „Pass → Abzeichen“, eine Weltkachel, die Spielkachel „Flaggen-Memory“.
   - Farbe, Rand, Schatten und Transform vorher und nachher gleich. Die Spielkachel nach der Rückkehr: `transform none`, `box-shadow none`.
   - `:hover` bleibt nur beim zuletzt getippten Knopf wahr (WebKit-typisch), ohne sichtbaren Stilwechsel.

## Befunde

Blockierend: keine. Wichtig: keine.

**Feinschliff**
1. **Ratemuster in Welt-Spielen:** Die richtige Antwort ist oft die längste oder die vorsichtigste. Beispiele:
   - „Kleine wirbellose Tiere“ gegen „Bambus“ und „Rinde von Birke und Ahorn“.
   - „Nein, Wärme kann die Zusammenarbeit mit Algen stören“ gegen „Ja, … genügt immer“ (Wer lebt wo?, Experte).
   - „Ob genügend passende Blätter erreichbar bleiben“ (Wer lebt wo?, Profi).
   - „Übertragungen müssen untersucht werden“ gegen „Bäume sprechen nachweislich wie Menschen“ (Kreuz und quer, Profi; dort teils gewollt).
2. **Startseite (nicht Teil des PR):** Beim ersten Besuch stand als Startfrage „Welche Aussage beschreibt im behandelten Beispiel die physikalische Erklärung und nicht nur den chemischen Befund?“. Für 7-Jährige viel zu schwer. Die Startfrage wird ohne Blick auf die Stufe gelost.
3. **Unsicher:** Bei „Dazu passt“ auf der Giraffe war die Bildfläche der Kachel „Rotes Riesenkänguru“ grau. Vermutlich noch nicht geladen (Bild sofort nach dem Rollen aufgenommen), nicht nachgeprüft.
4. **Startseite:** „Weiter entdecken“ steht unter „Andere Frage entdecken“, also unter dem ersten Bildschirm. Der Spielplatz hat sein „Fortsetzen“ ganz oben.

**Was Spaß machte:**
- „Noch nicht ganz“ nennt das verwechselte Tier.
- Tippknopf, „Vorlesen“ und das Angebot „eine Stufe leichter“.
- Die Endseiten mit Spielstempel.
- Das Zurück fühlt sich im Spiel jetzt „normal“ an.

**Nicht geprüft:**
- Echtes iOS-Safari (nur die Nachbildung in Playwright-WebKit). Ob vor dem PR etwas hängen blieb, nicht gezeigt.
- Ton und „Vorlesen“.
- Spiel aus Karte, Pass oder Mission öffnen.
- „Stimmt das wirklich?“, die Kette „Spiel A, Suche, Spiel B“ und ein Stufenwechsel mitten in der Runde.
- Pass laden im Spiel.
- Rolle B für die Ziele 3 bis 5.
- Die Ersatzschrift.

**Ideen:**
1. Ratemuster-Prüfung für die Antworten der Welt-Spiele.
2. „Weiter entdecken“ auf der Startseite weiter nach oben.

**Für meine Anleitung:**
1. Den Server nicht mit `pnpm exec vite preview` starten: Das sind drei Prozesse, `kill` auf eine PID reicht nicht.
2. Die Endknöpfe der Spiele kennen. `/^Entdecker/` trifft auch „Entdeckerpass“.

## Was daraus wurde (Claude, 02.12.2026)

| Punkt | Entscheidung |
|---|---|
| Ziele 1 bis 5 | Bestätigen den PR auf Handy-Nachbildungen. Die Wege decken sich mit den Suiten `spiel-auswahl`, `playground`, `challenge` und `core` (Namen mit `--liste` geprüft). |
| Befund 1, Idee 1 | Nicht in diesem PR (Inhalt). Die Prüfung `tests/karten-inhalt.test.mjs` deckt Zusatzfragen und „Kreuz und quer“ schon ab (45 %). Für „Tier & Lebensraum“ und „Wer lebt wo?“ ins BACKLOG zum Lebensraum-Paket, dort prüft der `stufen-pruefer` ohnehin. |
| Befund 2 | Die Frage ist die Startfrage der Karte „Lise Meitner“ (`app/world-index.json`, `homeQuestion`; 92 Startfragen). Ins BACKLOG zu Teilschritt 5 (Startseite): Startfrage nach Stufe wählen oder schwere Startfragen umschreiben. |
| Befund 3 | Das Bild `public/world/red-kangaroo.webp` ist da. Die Bilder prüfen die Offline-Suiten. Kein Eingriff. |
| Befund 4, Idee 2 | Ins BACKLOG zu Teilschritt 5 (Startseite baut neu). |
| Für meine Anleitung | Beide übernommen (`.claude/agents/spieltester.md`, Punkte 1 und 3). Die Knopfnamen sind im Code nachgesehen. |
