# Messskripte des stufen-pruefer (30.11.2026)

Gehören zum Abschnitt „Stufen“ in `../../2026-11-30-tier-fallen-ueberarbeitung-pruefung.md`. Aufruf vom Projektordner aus, mit dem Ordner eines Arbeitsstands als erstem Wert:

- `node ausschluss-daten.cjs <ordner>`: Anteil der Profi-Aufgaben bei „Wer frisst was?“, die schon mit Entdecker-Wissen lösbar sind (Futtergruppe und Land/Wasser aus den Projektdaten).
- `node ausschluss.cjs <ordner> [stufe]`, `node kategorie.cjs <ordner> [stufe] [tier]`: feinere Einteilung nach `kat.json`.
- `node laenge.cjs <ordner> <stufe> <nahrung|lebensraum>`: einzige längste, einzige kürzeste, Form.
- `node vorrat.cjs <ordner>`: wie oft jeder Fallentext in Profi-Listen steht.

Vorlage für einen möglichen Unit-Test „ohne Fachwissen lösbar ≤ X %“ (Vorschlag im Bericht, „Für meine Anleitung“).
- `node je-tier.cjs <ordner> [ids...]` (karten-autor, Fleisch-Paket 1): je Tier und Stufe einzige längste (L), einzige kürzeste (K), „Form einzigartig“ und wie viele Fallen dieselbe Futterart haben. Ziel: je Tier höchstens 33 % auf Entdecker und 25 % auf Profi.
- `node kind-wasser.cjs <ordner> [stufe]` (stufen-pruefer, Fleisch-Paket 1): Landtiere, bei denen Fallen nach Kinderlogik nach Meer klingen (Fisch, Meer, Robben, Krill, Plankton, Muschel, Wasser, Krebs, Algen). `messen-mit-r7.cjs` sieht das nicht, weil es nach dem Lebensraum des Besitzers zählt.
- `messen-mit-r7.cjs` bricht ab, wenn ein Antworttext nicht in `kat.json` steht. Neue Texte dort mit T (Tier), P (Pflanze) oder M (gemischt) eintragen.
