# Fleisch-Paket 2: „Was ist neu?“, Prüfung der Kinder-Redaktion (01.12.2026)

Bericht der `kinder-redaktion` zum Entwurf in [2026-12-01-fleisch-paket-2-neuigkeit.md](2026-12-01-fleisch-paket-2-neuigkeit.md), gekürzt von Claude. Darunter die Entscheidung.

## Befunde

- **A statt B.** B klingt im Titel wie ein Quiz, das es nicht gibt; die drei Lösungen im Titel stehen fast in der Reihenfolge der Tiere im Text (fertige Zuordnung); Satz 2 erklärt einen Tipp statt ein Bild zu zeigen.
- **„Panda“ bleibt.** Es gibt keinen zweiten Panda im Katalog, Kinder sagen „Panda“.
- **Titel bleibt.** Satz 1 grenzt sofort auf Profi und Experte ein; der Titel ist die einzige Stelle, die das Spiel nennt.
- **Satz 2 von A verrät die Profi-Lösung der Giraffe** („Akazienblätter“) und schwächt dieselbe Falle bei Panda, Koala und Biber. Außerdem ist „Akazienblätter“ ein langes, unbekanntes Wort. Vorschlag: „Mit ihrer langen Zunge pflückt die Giraffe Blätter zwischen spitzen Dornen.“ oder, näher an der Auflösung, „Mit ihrer langen Zunge zupft die Giraffe Blätter zwischen spitzen Dornen ab.“ „Dornen“ ist ein sanfter Hinweis, keine Lösung; die Auflösung der Giraffe greift die Dornen später auf.
- **Zählfehler im Entwurf:** Mit dem neuen Eintrag rutscht `rueckmeldung-ganz` unter „Früher“, nicht `neue-farben`. Oben stehen dann drei Tierspiel-Einträge mit Symbol `lupe`, mit klar verschiedenen Titeln (vertretbar).
- **Unsicher:** „triffst du jetzt auch“, obwohl die Tiere vor dem 30.11. schon auf Profi waren; „wieder“ müsste man erklären, darum bleibt es.

## Entscheidung (Claude)

| Punkt | Entscheidung | Grund |
|---|---|---|
| Fassung | A | Gründe der Redaktion |
| Satz 2 | „Mit ihrer langen Zunge zupft die Giraffe Blätter zwischen spitzen Dornen ab.“ | Verb wie in der schon geprüften Auflösung („zupft … ab“), darum keine neue Faktenfrage; verrät die Profi-Lösung nicht |
| Tiere in Satz 1 | Giraffe, Panda, Biber | Der Biber hat die überraschendste Antwort (Rinde); Koala wäre ebenso möglich |
| Länge | Titel 32, Text 149 Zeichen, 2 Sätze | Grenzen 40 / 160 / 2 (Test `tests/neuigkeiten.test.mjs` grün) |

## Ideen der Redaktion

1. Unit-Test, der richtige Profi-Antworten aus „Wer frisst was?“ im Text neuer Einträge meldet (Warnliste mit Ausnahmen wie „Robben“). → BACKLOG, Ideen-Sammlung.
2. Statt der Lösung ein Bild aus Lebensraum oder Körper zeigen. → in die Anleitung der `kinder-redaktion` übernommen.

## Für die Anleitung (übernommen)

- Selbst nachzählen, welcher Eintrag nach „Früher“ rutscht.
- Beispiel gegen die Fallen *anderer* Tiere lesen, in denen die Lösung als Falle steht.
