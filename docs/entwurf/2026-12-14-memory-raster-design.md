# Design-Prüfung: Rasterwahl für die beiden Memorys (14.12.2026)

Helfer: `design-pruefer` (opus/high), Auftrag vor dem Bau des Memory-PR. Grundlage: Proben „heute“, B (2 Spalten, 84 px hohe Karten) und C (2 Spalten, 76 px) bei 320 bis 1440 px, gemessen in Chromium und WebKit („iPhone 13“: Ansicht 390×664 px). Bericht gekürzt und in eigenen Worten; Messskripte lagen nur im Scratchpad.

## Empfehlung

C (76 px), mit zwei Pflichtänderungen: eigener Aufbau der Flaggenkarte, und offene Karten nicht mehr halb durchsichtig. Grenzen 430 px (3 Spalten) und 700 px (4 Spalten) passen. Haken als gefülltes Abzeichen in der Ecke.

Grund: Beide lösen den Wortbruch („Deutschland“ 97 px Text in rund 121 px Innenraum bei 320 px), Tippflächen 141×76 bis 176×84 px. Unterschied ist die Höhe: Beim iPhone 13 bleiben unter dem Spielkopf 261 px bis zur Leiste; hochgerollt passen C (506 px) gerade noch über die Leiste, B (554 px) mit der Statuszeile nicht.

## Befunde

**Muss**

1. Offene Karten und bei einem Fehlpaar das ganze Feld nur 65 % deckend: `button:disabled{opacity:.65}` (`app/globals.css:17`); `.matched` setzt zurück, `.flipped` nicht. Name dann 2,9:1, Typ-Zeile 2,2:1. Gerade die zwei Karten zum Merken sind am blassesten. Gegenmittel: `.memory-card:disabled{opacity:1}`, offene Karte deutlich (weiß, Rand in Orange).
2. Nach einem Fehlpaar hängt das Kind fest: „Karten wieder zudecken“ liegt beim iPhone 13 bei y = 955 (heute) / 994 (C), die Leiste beginnt bei 600; alle Karten gesperrt. Gegenmittel: Tippen auf eine verdeckte Karte deckt das Fehlpaar zu und öffnet die neue; Knopf darf bleiben, nicht als einziger Weg.
3. Flaggenkarte passt weder in B noch in C (Typ-Zeile überlappt den Rand, Flagge ragt 3 px heraus, schrumpft auf 60 px). Gegenmittel: keine sichtbare Zeile „Flagge“ (bleibt im `aria-label`), Flagge mittig 64×48 px.
4. Typ-Zeile im Länder-Memory 12 px, `#6d858f` auf `#ebf6ee` = 3,51:1 (unter AA). Gegenmittel: beide Spiele 14 px mit `var(--kern-text-leise)` (5,99:1).

**Sollte**

5. Haken als rundes Abzeichen 22–24 px, gefüllt `#3c7451`, weißer Haken, in der Ecke auf allen Breiten (Rot-Grün-Schwäche: Ränder grün/beige liegen nah).
6. Beide Spiele angleichen: Nummern auf verdeckten Flaggenkarten, Statuszeile „3 von 6 Paaren“, Fortschrittsbalken, „Ohne Zeitdruck“.
7. Grenzen: 430 px lässt 11 px Luft (knapp, passt), 700 px rund 22 px. 660 px statt 700 nur kleiner Nutzen.

**Kann**

8. „Größere Schrift“ wirkt nicht auf das Memory; mit 2 Spalten wäre Platz (18 px „Deutschland“ ≈ 109 px von 121 px), dann 3-Spalten-Grenze bei großer Schrift auf etwa 480 px.
9. Flaggen ab 700 px größer (88–96 px).
10. `aria-label` „Flagge: 🇩🇪“ klingt doppelt und verrät das Paar (nicht gemessen).
11. `:hover` klebt nach dem Tippen (allgemeine Knopfregeln nicht verglichen).

## Nicht geprüft

Echte Geräte, Bildschirmleser, B/C in Firefox, Android-Textskalierung, Handys quer, Fokusring, Bewegung (Aufnahmen mit `reduce`).

## Ideen des Helfers

1. Memory mit aufgedeckten Karten in die Suite `umbruch` (ist im Bau: `umbruch-spiele`).
2. Kompakter Spielkopf auf dem Handy für alle Spiele (Kopf belegt rund 200 px).

## Für meine Anleitung

1. Geräteprofil „iPhone 13“ hat 390×664 px Ansicht, nicht 844: „Was sieht das Kind ohne Rollen?“ immer mit dem Profil messen.
2. Unter „Nicht gedeckt“: Zustand `disabled` und Zwischenzustände (Fehlpaar, gesperrte Runde).

## Entscheidung (Claude)

Übernommen: C mit 1–6, dazu 8 (große Schrift wirkt im Memory, wenn es ohne neue Grenze passt; sonst BACKLOG), 9 und 10 (Flaggen-Ansage „Flagge von Deutschland“ wäre Verraten; darum „Flagge“ plus Beschreibung aus `FLAG_DESCRIPTIONS`, wie schon heute im Bild). 11 und Idee 2 ins BACKLOG (alle Spiele, eigener Schritt).

## Was daraus wurde

- Idee 1: übernommen in `tests/browser/umbruch.mjs`: „Memory-Namen“ (Suite `umbruch-spiele`, beide Memorys mit allen zwölf Ländern).
- Idee 2: offen (BACKLOG, eigener Schritt für alle Spiele).
- Für meine Anleitung 1: übernommen in `.claude/agents/design-pruefer.md`: „Ansicht 390×664 px, nicht 844“.
- Für meine Anleitung 2: übernommen in `.claude/agents/design-pruefer.md`: „Zwischenzustände im Spiel“.
