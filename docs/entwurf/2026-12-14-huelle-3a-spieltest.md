# Spieltest Umbau-Schritt 3a (14.12.2026)

Helfer: `spieltester` (sonnet / high), Stand Entwicklungsserver mit `9e49df00`. Kein Kindertest. Bericht unverändert, danach „Was daraus wurde“.

**Spieltest Umbau-Schritt 3a (Kopf, Leiste, Fuß), zwei Rollen. Kein Kindertest, keine Aussage über Lernwirkung.**

## 1. Auftrag
- Rolle 1: Kind, 7 Jahre, mit Elternteil, Handy 360 × 740 mit Touch, danach „Größere Schrift“ bei 320 × 568.
- Rolle 2: Kind, 10 Jahre, allein, Rechner 1280 × 800, Tastatur; danach Fenster 900 und 899 px.
- Stand: Entwicklungsserver http://127.0.0.1:5173/. Nichts gebaut oder neu gestartet, keine Datei im Repository geändert.
- Ich habe `docs/fehler-nicht-wiederholen.md` ganz gelesen (120 Zeilen).
- Bilder und Skripte liegen alle in `/tmp/claude-0/s/649363074639/scratchpad/spieltest-3a/`.
- Handlungen, geschätzt: Rolle 1 etwa 45 (davon rund 21 Tipper im Memory-Spiel, das ein Skript spielte, weil die Karten zufällig liegen), Rolle 2 etwa 35. Das ist über der Grenze von rund 30 je Rolle. Grund: Skripte mehrfach neu gelaufen, weil ich ein Wort und die Pass-Knopfnamen falsch geraten hatte. Prüfwege (Zurück, Neuladen, Messläufe zu Wortbrüchen) sind nicht mitgezählt.

## 2. Ergebnis in einem Satz
Beide Rollen kamen ans Ziel: Leiste, Spiel, Suche, Karte, „Was ist neu?“ und Pass funktionierten, und der aktive Bereich war immer erkennbar. Dabei fielen aber ein Wortbruch im Memory und ein Pass-Knopf ohne Wort ab 899 px auf.

## 3. Ablauf

**Rolle 1, 360 × 740**
1. Start: Kompass links, „WunderKompass“, Lupe und Pass rechts. Unten sechs Bereiche: Start, Welten, Spielen, Labor, Reisen, Buch. Start hat die helle Fläche, auch `aria-current=page`. Bild `r1a-01-start.png`.
2. Tipp auf „Spielen“ führt zu `#games`, Spielen leuchtet auf. Bild `r1b-01-spielen.png`.
3. Tipp auf „Länder-Memory“ führt zu `#games/classic/memory`. Spielen bleibt aktiv, die Leiste bleibt unten. Bild `r1d-01-memory.png`.
4. Ein falsches Paar zeigt „Diese zwei gehören noch nicht zusammen. … Karten wieder zudecken“. Das ist verständlich, und Karten decken sich nicht von selbst zu. Bild `r1h-01-falsches-paar.png`.
5. Spiel bis „6 von 6 Paaren“ gespielt. Endkarte „Abenteuer geschafft!“ mit Stempelzeile, aber erst nach dem Runterscrollen sichtbar. Bilder `r1i-01-ende.png`, `r1j-04-memory-ende-unten.png`.
6. Tipp auf „Start“ führt zur Startseite, Start leuchtet.
7. Lupe „Suchen“ öffnet einen Dialog. Eingabe „Elefant“ zeigt „Afrikanischer Savannenelefant“. Bilder `r1j-06-suchen-offen.png`, `r1j-07-suche-elefant.png`.
8. Tipp auf das Ergebnis öffnet die Karte, in der Leiste leuchtet „Welten“. Bild `r1k-01-karte.png`.
9. Zurück-Geste von der Karte führt zur Startseite, `r1k-03-nach-zurueck.png`.
10. Fuß: unter „Entdeckung des Tages“ stehen „Was ist neu?“ und „Für Eltern“, `r1k-04-fuss.png`. „Was ist neu?“ führt zu `#updates`. Oben steht „14. Dezember 2026 – Unser neues Zeichen: ein Kompass. Oben links steht jetzt ein Kompass. Seine Nadel ist halb orange und halb dunkelblau.“ Daneben steht dasselbe Kompass-Zeichen. Bild `r1k-05-neu.png`.
11. Prüfwege Memory, `r1n`:
    - Neuladen mitten im Spiel: bleibt im Memory, aber ein neues, zugedecktes Spiel (die Karten sind neu gemischt).
    - Zurück-Geste mitten im Spiel: landet auf `#games`.
    - Neuladen am Ende: bleibt im Memory, „6 von 6 Paaren“ und „Abenteuer geschafft“ bleiben erhalten.
    - Zurück-Geste am Ende: landet auf `#games`.

**Rolle 1, 320 × 568 mit „Größerer Schrift“**
1. Pass geöffnet mit „Entdeckerpass öffnen“. Der Reiter heißt „Pass sichern“, der Abschnitt darin „Sichern & mitnehmen“. „Größere Schrift“ ist ein Schalter, `r1m-02-gross-an.png`.
2. Spielen, Memory, Suche, Karte, Fuß und „Was ist neu?“ liefen ohne waagerechten Überlauf (`docWidth` 320), `r1m-03` bis `r1m-10`.
3. Der Kompass im Eintrag „Was ist neu?“ ist wiederzufinden, `r1m-10-neu-gross.png`.

**Rolle 2, 1280 × 800, Tastatur**
1. Die Tab-Reihenfolge am Seitenanfang ist stimmig:
   - Sprunglink „Zum Entdecken“, dann Logo, dann Start bis Buch, dann Suchen, dann „Entdeckerpass“, dann der Inhalt.
   - Alle Ziele sind 48 px hoch. Der Fokusring ist 3 px dick, solide und petrolfarben, auch am aktiven Bereich.
   - Bilder `r2a-02-tab1.png`, `r2a-04-tab3.png`.
2. Sprunglink mit Enter: URL bleibt, Fokus liegt auf dem `main`-Bereich, der nächste Tab geht zum ersten Inhaltslink. Bild `r2b-01`.
3. Welten per Tab ×4 und Enter führt zu `#world`. Der Fokus springt auf die Überschrift „Wissenswelten“, „Welten“ ist aktiv, der nächste Tab geht in die Weltkarten.
4. Reisen per Tab ×7 und Enter führt zu `#journeys`. Der Fokus liegt auf der Überschrift „Lernreisen“, Reisen ist aktiv. Bild `r2d-01-reisen.png`.
5. Pass: Enter am Knopf öffnet den Dialog, der Fokus liegt auf „Entdeckerpass schließen“ (44 × 44). Tab bewegt sich durch die fünf Reiter, Escape schließt, und der Fokus liegt wieder auf „Entdeckerpass öffnen“. Es gibt zwei Schließen-Wege, den X-Knopf und „Weiter entdecken“. Bilder `r2d-03-pass-offen.png`, `r2d-04-pass-zu.png`.
6. Reise beginnen: Tab bis „Unser blauer Planet“, Enter führt zu `#journeys/planet/1`. Das ist Kapitel 1 „Ein Zuhause im Weltall“, Reisen bleibt aktiv, die Kapitelkarte steht rechts. Bild `r2e-02-reise.png`.
7. Breiten 900 und 899 siehe Befund W1.

## 4. Befunde

### Wichtig

**W1. Pass-Knopf ab 899 px ohne Wort (Gesehen; zur Verständlichkeit nur Vermutung).**
- Bei 900 px und mehr steht „Entdeckerpass“ am Knopf, bei 899 px und weniger nur ein runder Knopf mit Ausweis-Symbol. Das gilt auch am Handy (360 px) und am Tablet (768 px).
- Das Wort verschwindet genau zwischen 900 und 899. Bilder `r2f-900.png` und `r2f-899.png`.
- Der Knopf hat keinen `title` (`title=null`) und beim Darüberfahren keinen Text, nur eine Farbänderung (`r2g-01-hover899.png`). Der „Suchen“-Knopf daneben hat dagegen `title="Suchen"`. Das ist uneinheitlich.
- Vermutung: Ein Ausweis-Symbol erklärt sich einem Kind nicht von selbst, und im Hauptweg unten ist der Pass nicht als Bereich aufgeführt. Ein 7-jähriges Kind muss die Bedeutung erraten oder ausprobieren.
- Vorschlag: `title` am Knopf und, wenn Platz ist, ein kurzes Wort. Bei 899 px bis etwa 700 px ist Platz, `r2f-899.png` zeigt viel Leerraum neben dem Knopf. Alternativ ein sichtbares „Pass“.

**W2. Memory-Karten brechen Wörter mitten durch (Gesehen, nicht durch 3a verursacht).**
- 360 px: „Frankreic/h“ (Bild `r1i-01-ende.png`, Karte 105 px breit). Eine Messung (Wortbruch-Messung) fand es zweimal von zwei Läufen.
- 320 px: „Australien“ und „Canberra“ (Karten 91 px). „Neu-Delhi“ bricht an seinem Bindestrich, das ist in Ordnung.
- 360 px, zweiter Lauf, und 390 px: keine Brüche gefunden, aber der 390-px-Lauf brach mit einem Fehler im Skript ab. Das ist nicht belegt.
- Die Länder wechseln je Lauf, andere lange Namen könnten also auch betroffen sein.
- Passt zum Muster „Wortbruch, den keine Suite sah“ in der Fehlerliste. Die `umbruch-karten`-Suiten prüfen Wissenskarten, aber vermutlich nicht die Memory-Karten (Vermutung, nicht nachgesehen).
- Vorschlag: Kartentext kleiner (`clamp`) oder die Spalte etwas breiter machen.

### Feinschliff

**F1. „Größere Schrift“ ändert Kopf und Leiste nicht (Gesehen).** Der Inhalt wächst, `r1m-03-start-gross.png` und `r1m-05-memory-gross.png`. Die Leiste mit 15 px Schrift und „WunderKompass“ bleiben gleich. Vermutung: Das ist Absicht, weil am Rand kein Platz ist. Wer „Größere Schrift“ wählt, hat aber gerade bei den Leistenworten oft das Problem.

**F2. Bei 320 px stehen „Welten“ und „Spielen“ in der Leiste fast ohne Lücke (Gesehen).** Siehe `r1l-01-start-normal.png`. Es bricht kein Wort und kein Überlauf auf (`scrollWidth` gleich `clientWidth`). Tippflächen sind 53 × 63, also über 44. Trotzdem eng.

**F3. „Was ist neu?“ hat keinen aktiven Bereich (Gesehen).** In der Leiste leuchtet dort nichts (`aria-current` leer), laut `bereiche.ts` Absicht. Überschrift „Was ist neu?“ zeigt, wo man ist. Es gibt aber keinen „Zurück“-Link, nur die Leiste. Ein 7-jähriges Kind kann so zwar in einen Bereich, nicht aber „zurück dorthin, wo es war“ (Zurück-Geste geht).

**F4. Sprunglink heißt „Zum Entdecken“ (Gesehen).** Der Name sagt nicht klar, dass er den Kopf überspringt, ein Wort wie „Zum Inhalt springen“ wäre deutlicher (Vermutung). Fokussiert überdeckt er das Logo, `r2a-02-tab1.png`. Das ist üblich und in Ordnung.

**F5. Suchdialog springt (Gesehen).** Ohne Eingabe sitzt der Dialog oben (`r1j-06-suchen-offen.png`), mit einem Treffer ist er mittig (`r1j-07-suche-elefant.png`). Beim Tippen ändern sich Höhe und Lage. Mit „Größerer Schrift“ bei 320 × 568 ist die Trefferliste angeschnitten („Entdeckungen“ halb unter dem Eingabefeld, `r1m-07-suche-gross.png`). Vermutung: Hier gibt es auf einem echten Handy mit Bildschirmtastatur noch weniger Platz.

**F6. Kleines Foto-Namensfeld (Gesehen, nicht 3a).** Der Link „NASA“ bei Reise Kapitel 1 ist 35 × 21 px und liegt als erstes Fokusziel im Inhalt. Das liegt unter 44 px, ist aber ein Bildnachweis und kein Hauptweg.

**F7. „Kapitel 1 von 5“ und sechs Einträge in der Kapitelkarte (Gesehen, nicht 3a).** Die Karte listet „Dein Experiment & Rätsel“ als sechsten Eintrag, `r2e-02-reise.png`.

**F8. Reisen-Seite: Zeile „16 passende Reisen“ klebt oben an den Bildern (Gesehen).** `r2d-01-reisen.png`.

**F9. Spielende ist unter den Karten (Gesehen).** „Abenteuer geschafft!“ erscheint unter dem Karten-Raster und ist ohne Scrollen nicht zu sehen (`r1i-01-ende.png` zeigt nur das Raster). Beim 7-jährigen Kind ist die Rückmeldung nur beim Runterrollen da. Vermutung: Ein kurzer Rollhinweis oder Rollen zur Endkarte wäre hilfreich.

## 5. Was Spaß machte
- Der Kompass-Eintrag in „Was ist neu?“ passt, das Zeichen steht gleich daneben, und der Text ist kurz („Seine Nadel ist halb orange und halb dunkelblau“).
- Aktive Leiste: helle Fläche, Symbol und Wort fett. Man sieht immer sofort, wo man ist, in Spiel, Karte und Reise.
- Memory „Ohne Zeitdruck“ mit der klaren Rückmeldung bei falschem Paar.
- Tastatur: Nach Enter auf einen Bereich springt der Fokus auf die neue Überschrift, und der Pass gibt den Fokus nach Escape richtig zurück.
- Der Weg Suche → Elefant → Karte dauert drei Handlungen.

## 6. Browser-Meldungen
Keine Konsolenfehler, Seitenfehler oder gescheiterten Anfragen in allen Läufen.

## 7. Nicht geprüft
- Ton und Vorlesen, 3D-Globus, echte Geräte, Bildschirmleser und andere Browser als Chromium.
- Bildschirmtastatur beim Suchen (sie öffnet sich im Testbrowser nicht).
- 390 px beim Memory-Wortbruch: Der Lauf scheiterte am Skript, das Ergebnis fehlt.
- Spiel- und Reiseverläufe über das Kopf-Leiste-Fuß-Thema hinaus (Reise nur bis Kapitel 1 geöffnet).
- Zurück-Geste bei Rolle 2 und Rolle 1 mit „Größerer Schrift“.
- Weitere Bereiche außer Start, Welten, Spielen, Reisen: Labor und Buch nicht angetippt.

## Ideen
1. **Memory-Endkarte sichtbar machen.** Beim 7-jährigen Kind liegt der Stempel unter dem Raster. Nach dem letzten Paar zur Meldung „Abenteuer geschafft!“ rollen, damit der Gewinn gleich sichtbar ist (Anlass: F9, Bild `r1i-01-ende.png`).
2. **Pass-Knopf mit `title` und Wort, wo Platz ist.** Zwischen 899 und etwa 700 px reicht der Platz im Kopf für ein Wort, am Handy bleibt das Symbol (Anlass: W1, `r2f-899.png`).

## Für meine Anleitung
1. Der Pass-Dialog zeigt Reiter statt Abschnittsnamen: „Pass sichern“ (Reiter) und „Sichern & mitnehmen“ (Abschnitt darin). Aufträge mit „Pass → Sichern & mitnehmen“ treffen den Knopf nicht, der Reiter heißt „Pass sichern“. Bitte den Reiter in der Anleitung nennen und den Hinweis `getByRole('button', {name: 'Pass sichern', exact: true})` (sonst trifft er auch „Entdeckerpass sichern“).
2. Ein Skript, das den Browser offen lässt (wie mein `r2c.mjs` ohne `browser.close()`), hängt als Hintergrundaufgabe. Hinweis in die Anleitung: immer `try/finally` mit `browser.close()`. Beenden ging nur mit fester PID (`ps -eo pid,args | grep skriptname`, dann `kill <Zahl>`).

## Was daraus wurde (Claude, 14.12.2026)

- W1: Der Pass-Knopf hat jetzt einen gleichlautenden Hinweis beim Darüberfahren (`title`), `kern-huelle` prüft ihn. Ob das Wort schon ab 768 px kommt, ist eine Abweichung vom Bauplan: Frage an den Nutzer.
- W2 (Memory bricht Wörter) und F9 (Spielende unter dem Raster): ins BACKLOG als kleiner Fix-PR gleich nach 3a, mit einer Prüfung der Wortbrüche in einer Suite.
- F1 bis F4: so gewollt, keine Änderung (große Schrift wächst im Kopf ab 390 px; 4,6 px Luft bei 320 px liegen über der Grenze von 4 px; „Was ist neu?“ ist kein Bereich; der Name des Sprunglinks bleibt).
- F5 (Suchdialog): ins BACKLOG, mit Design-Befund 9.
- F6 bis F8: nicht Teil von 3a, nur notiert.
- Idee 1: übernommen in `BACKLOG.md`: „Kleiner Fix-PR gleich nach 3a, Memory“.
- Idee 2: übernommen in `app/kern/kopfzeile.tsx`: „title="Entdeckerpass öffnen"“; das Wort ab 768 px ist die Frage an den Nutzer.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/spieltester.md`: „Der Pass-Dialog hat Reiter“, „Jedes Skript schließt den Browser immer“.
