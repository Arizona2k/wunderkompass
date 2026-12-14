# Spieltest Länder-Memory und Flaggen-Memory (14.12.2026)

Helfer: `spieltester` (sonnet / high), Stand 7d442f61, Build auf Port 4174. Kein Kindertest; alles beobachtet. Wortlaut gekürzt.

## Auftrag

- Rolle 1: 6 Jahre mit Elternteil, 390 × 664, Touch, Chromium. Ziel: Länder-Memory ganz schaffen.
- Rolle 2: 9 Jahre allein, 320 × 640, Touch, WebKit, „Größere Schrift“ an. Ziel: Flaggen-Memory ganz schaffen.
- Jede Rolle startete mit leerem Entdeckerpass.

## Ergebnis

Beide Spiele bis „Abenteuer geschafft!“ gespielt, kein blockierender Fehler. Der Weg Startseite → Spielen → Kachel klappte in beiden Rollen beim ersten Versuch. Rolle 1: 31 Handlungen und 4 Prüfwege, Rolle 2: 27 Handlungen und 4 Prüfwege. Keine Konsolenfehler, Seitenfehler oder gescheiterten Anfragen.

## Ablauf (kurz)

- Fehlpaar mit „Karten wieder zudecken“ und Fehlpaar mit direktem Weitertippen: beide sauber, nur die neue Karte bleibt offen.
- Neuladen mitten im Spiel mit offener Karte: Adresse und Stand bleiben. Zurück-Geste: „Spielplatz“ mit „Fortsetzen: Länder-Memory“, Stand unverändert.
- Letztes Paar mit der Karte oben: Die Seite rollt von selbst zur Meldung (y = 0 → 594 → 613), „Abenteuer geschafft!“ liegt über der Leiste, der Stempelsatz ist ganz zu lesen.
- Neuladen, Zurück und Wieder-Öffnen am Ende: kein Sprung zur Endkarte, die Seite steht oben (kurzes Zucken über 100 ms von y = 250 auf 88, kaum zu sehen).
- „Neu mischen“: 0 von 6 Paaren, alle Karten zu, Seite oben.
- Namen in Rolle 2 alle einzeilig, ohne Wortbruch; Karten 141 × 76 px, kein seitliches Wischen.

## Befunde

Keiner blockiert, keiner muss vor dem Merge behoben werden.

- **S1 – später, verwirrend.** Der Hinweis für den nächsten Schritt steht unter dem Spielfeld außer Sicht: Bei einer offenen Karte steht oben weiter „Lass dir Zeit“; „Welche Karte passt dazu?“ steht unter den 12 Karten (Rolle 2: Knopf „Karten wieder zudecken“ bei etwa 1134 px, Bild 640 px hoch). Vorschlag: den Hinweis rechts oben zeigen, wo „Lass dir Zeit“ steht.
- **S2 – später, verwirrend.** „Dein Stempel ist im Entdeckerpass.“ wird im Pass nicht sichtbar eingelöst: Der Pass zeigt nur „1/31 Spiele geschafft“ und „15 Entdeckerpunkte“; ein Stempel mit Namen oder Bild fehlt.
- **S3 – später, einheitlich.** Gleicher Knopf, zwei Namen: „Neu mischen“ und „Neue Runde“. Auf 320 px groß brechen die Kopfknöpfe in zwei Zeilen, lesbar und groß genug.
- **S4 – später, Feinschliff.** „Lass dir Zeit“ bleibt auch bei „6 von 6 Paaren“ stehen.
- **S5 – Feinschliff.** Das Rollen zur Meldung geschieht in zwei Stufen (etwa 19 px Nachrutschen nach 300 bis 700 ms), die Meldung bleibt im Bild.
- **S6 – Feinschliff.** Flaggen-Memory für 9-Jährige eher leicht (3 bis 5 Fehlpaare). Im Länder-Memory erklärt „Diese zwei passen nicht zusammen“ bei zwei Ländern nicht, warum.

## Nicht geprüft

Ton und Vorlesen, echte Geräte, Firefox, Bildschirmleser, das Länder-Memory auf Tablet und Rechner, der Rest der Länderliste.

## Ideen

1. **Hinweis bei zwei gleichen Kartenarten im Länder-Memory:** „Das sind zwei Länder. Suche eine Hauptstadt dazu.“ Nutzen: 6-Jährige lernen die Regel statt zu raten.
2. **Mehr Paare für Größere:** nach einer geschafften Runde eine schwerere Runde mit 8 oder 10 Paaren, vor allem im Flaggen-Memory.

## Für meine Anleitung

1. In Memory-Spielen steht der Inhalt aufgedeckter Karten im `aria-label`; die Anordnung wird bei jedem Laden neu gemischt, also ein lesendes Skript statt Neu-Abspielen. Zum Prüfen des Rollens den Rollstand vor und nach dem letzten Tippen ablesen; das letzte Tippen aufs obere Paar.
2. In mobilem WebKit geht `page.mouse.wheel` nicht; dort `page.evaluate(() => scrollTo(…))`. „Größere Schrift“ ist ein `switch`.

## Was daraus wurde (Claude, 14.12.2026)

- S4: behoben in diesem PR. Nach dem Sieg bleibt die zweite Angabe der Statuszeile leer (`app/kern/memory-spiel.tsx`), gleich gemeldet als K5 der Code-Prüfung.
- S1, S2, S3, S5 und S6: BACKLOG, Phase 1, Schritt 3, „Aus den Prüfungen zum Memory-PR“. S1 nicht in diesem PR: Oben und unten stünde derselbe Hinweis; das gehört mit D6 der Design-Prüfung und der `kinder-redaktion` in einen Schritt.
- Idee 1 und 2: BACKLOG, an derselben Stelle.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/spieltester.md`: „Memorys mischen bei jedem Laden neu“, „In mobilem WebKit geht“.
