# Fleisch-Paket 2: Entwurf „Was ist neu?“ (karten-autor, 01.12.2026)

Bericht des `karten-autor`, gesichert von Claude. Nach dem Auftrag kam eine Korrektur: Auf Profi und Experte spielt zurzeit kein Mischfresser mit. Sie ist eingearbeitet.

## Entwurf

**Fassung A (empfohlen):** oben in `NEUIGKEITEN`, vor `lese-schrift` (gleiches Datum, erlaubt).

```ts
  {id: 'pflanzenfresser-profi', datum: '2026-12-01', symbol: 'lupe', titel: 'Mehr Tiere bei „Wer frisst was?“', text: 'Als Profi oder Experte triffst du jetzt auch Giraffe, Panda und Biber. Die Giraffe zupft mit der Zunge Akazienblätter zwischen spitzen Dornen ab.'},
```

**Fassung B:**

```ts
  {id: 'bambus-oder-akazie', datum: '2026-12-01', symbol: 'lupe', titel: 'Bambus, Eukalyptus oder Akazie?', text: 'Als Profi triffst du in „Wer frisst was?“ auch Giraffe, Panda und Koala. Ein neuer Tipp fragt: Was wächst dort, wo das Tier lebt?'},
```

- IDs: beide neu (0 Treffer in `app/` und `tests/`), passen zum ID-Muster des Tests. Symbol `lupe` wie `raubtier-beute`.
- Warum A: Satz 1 sagt, wo das Neue gilt (Profi oder Experte, nicht Entdecker); Satz 2 ist ein Bild wie der Eisbär am Eisloch in Paket 1; der Titel nennt das Spiel.
- B nennt Experte nicht (stimmt trotzdem, weil Experte in den Welt-Spielen Profi spielt, `app/world-game-runde.ts`, `weltSpielStufe`), Satz 1 hat 13 Wörter.

## Quellen

- Rückkehr der fünf Pflanzenfresser, 21 statt 16 Tiere: [Entscheidungen 3](2026-12-01-fleisch-paket-2-entscheidungen-3.md), Einleitung; `profiVorerstNicht.nahrung` in `app/world-game-tier-fallen.json`.
- A, Satz 2: Auflösung `tiere["animal-giraffe"].futter` in `app/world-game-tier-aufloesung.json` („In Afrika haben Akazien spitze Dornen. Die Giraffe zupft die Blätter mit ihrer langen Zunge ab.“), Kartenabsatz und Faktzeile der Giraffe in `app/world-catalog.json`; Kartenquelle San Diego Zoo Wildlife Alliance, Giraffe. Keine neuen Fakten, kein „nur Akazien“.
- B: `diet` von Panda, Koala und Giraffe; Satz 2 zitiert `FUTTER_TIPP.plant` in `app/world-game-support.mjs`.

## Zahlen (Satzzähler des Tests)

| | Titel | Text | Sätze | Wörter je Satz |
|---|---|---|---|---|
| A | 32 Zeichen, 6 Wörter | 145 Zeichen | 2 | 12 / 11 |
| B | 31 Zeichen, 4 Wörter | 129 Zeichen | 2 | 13 / 11 |

Grenzen: Titel höchstens 40, Text höchstens 160 Zeichen, 2 Sätze. Das „?“ in „Wer frisst was?“ zählt nicht als Satzende (schließendes Anführungszeichen folgt).

## Offen (vom Autor)

1. A nennt die richtige Antwort der Giraffe, wie Paket 1 beim Eisbären die Robben („Lernen, nicht Verraten“). „Akazienblätter“ ist Falle beim Koala (Restrisiko Nr. 32) und beim Biber; die Neuigkeit lenkt eher weg von der Falle.
2. „Panda“ statt „Großer Panda“: für die kurze Neuigkeit kindgerecht; die `kinder-redaktion` möge entscheiden.
3. Nicht im Text: Biber „Rinde von Birke und Ahorn“, Blauwal „Fast nur Krill“, neue Papageitaucher-Fallen (kein Platz, keine erlebbare Neuheit).
4. „Mehr Tiere“ im Titel gilt nur für Profi und Experte; Satz 1 grenzt gleich ein. Alternative „Mehr Tiere für Profis“.
5. Noch ungeprüft.

## Ideen

1. Plätze oben werden knapp: Mit diesem Eintrag rutscht `neue-farben` unter „Früher“ (`OBEN_HOECHSTENS = 6`); drei der oberen Einträge betreffen Tierspiele. Bei weiteren Tierpaketen einen Eintrag fortschreiben statt neu anlegen.
2. Spielfrage noch steif („Welche Beschreibung passt zur Nahrung? Tier: …“, `app/world-game-bank.ts`); steht im BACKLOG.

## Für meine Anleitung

1. Hinweis, dass Experte in den Welt-Spielen Profi spielt (`weltSpielStufe`).
2. Vor dem Entwurf zählen, welcher Eintrag nach „Früher“ rutscht, und es unter „Offen“ melden.
