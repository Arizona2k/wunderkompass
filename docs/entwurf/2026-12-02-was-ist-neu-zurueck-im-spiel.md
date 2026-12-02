# „Was ist neu?“ zu „Zurück im Spiel und ruhige Kacheln“: Entwurf und Prüfung

> Entwurf des `karten-autor` (02.12.2026), von Claude gesichert. Die Prüfung der `kinder-redaktion` folgt als eigener
> Abschnitt, danach die Entscheidung.

## Entwurf

**Fassung A (empfohlen)**
```ts
  {id: 'zurueck-im-spiel', datum: '2026-12-02', symbol: 'kompass', titel: 'Zurück aus dem Spiel', text: 'Gehst du zurück, landest du dort, wo du das Spiel geöffnet hast. Lädst du die Seite neu, spielst du einfach weiter.'},
```

**Fassung B**
```ts
  {id: 'zurueck-im-spiel', datum: '2026-12-02', symbol: 'kompass', titel: 'Spiele: Zurück und neue Runden', text: 'Gehst du zurück, landest du dort, wo du das Spiel geöffnet hast. Wechselst du nach einer fertigen Runde die Stufe, startet gleich eine neue.'},
```

| Fassung | Titel (höchstens 40) | Text (höchstens 160) | Sätze (höchstens 2) | Wörter je Satz |
|---|---|---|---|---|
| A | 20 | 115 | 2 | 12 / 9 |
| B | 30 | 140 | 2 | 12 / 12 |

Gezählt nach der Regel aus `tests/neuigkeiten.test.mjs` (`/[.!?](\s|$)/g`). Die ID `zurueck-im-spiel` ist neu und passt zur ID-Regel.

**Warum A (karten-autor):**
- Zurück-Geste und Neuladen merken Kinder am deutlichsten, auf dem Handy bei jedem Spiel. Der Stufenwechsel nach einer fertigen Runde betrifft nur einen Sonderfall.
- A ist kürzer und hat einen Gedanken je Satz. B packt zwei Neuerungen zusammen.

**Prüfung gegen den Bauplan (karten-autor):**
- „dort, wo du das Spiel geöffnet hast“: Vom Spielplatz aus geöffnet, führt Zurück zum Spielplatz. Von Karte, Suche, Startseite oder Pass aus geöffnet, führt Zurück dorthin. „Geöffnet“ statt „angefangen“, weil eine Runde, die auf der Startseite fortgesetzt wird, mit Zurück auf die Startseite führt.
- „spielst du einfach weiter“: Neuladen zeigt dasselbe Spiel mit gespeichertem Stand. Bewusst nicht „genau dort“.

**Offen (karten-autor):**
- Mit dem neuen Eintrag rutscht `technik-kurz` (25.11.2026) nach „Früher“ (`OBEN_HOECHSTENS` ist 6).
- Weg über den Pass: Der Pass ist ein Dialog. Zurück führt auf die Seite darunter, der Pass geht nicht wieder auf. Für diesen Weg ist „dort, wo du das Spiel geöffnet hast“ etwas ungenau.

**Ideen (karten-autor):**
1. Ein optionales Feld `ziel` je Eintrag mit Knopf „Ausprobieren“: Neuerungen am Verhalten muss man tun, nicht sehen.
2. Verbotene Technikwörter (Adresse, URL, Hover, Browser, Hash, Cache) als Liste in `tests/neuigkeiten.test.mjs`, wie heute die Prüfung auf „Nachrichten“.

**Für die Anleitung des karten-autor:**
1. Wo die sichtbaren Namen der Bereiche stehen: Seitentitel in `PAGE_HEADINGS` (`app/earth-explorer.tsx`), Leistenwörter in `app/kern/bereiche.ts`.
2. Auch in „Was ist neu?“ Sätze meist unter 12 Wörtern; die Wörter je Satz mit demselben `node -e` mitzählen.

## Prüfung der kinder-redaktion (02.12.2026)

Note: gut. Empfohlene Zeile, von der Redaktion nachgezählt (Titel 20, Text 98 Zeichen, 2 Sätze, 10 und 8 Wörter):

```ts
  {id: 'zurueck-im-spiel', datum: '2026-12-02', symbol: 'kompass', titel: 'Zurück aus dem Spiel', text: 'Gehst du zurück, landest du dort, wo du vorher warst. Lädst du die Seite neu, bleibst du im Spiel.'},
```

- **„wo du vorher warst“ statt „wo du das Spiel geöffnet hast“:** Beim Weg über den Pass zeigt „geöffnet“ auf den Pass, der nicht wieder aufgeht, also wäre der Satz dort falsch. „vorher“ stimmt auch dort, weil der Pass über der Seite liegt. „wieder“ entfällt (doppelt mit „vorher“).
- **„bleibst du im Spiel“ statt „spielst du einfach weiter“:** Weiterspielen mit gespeichertem Stand versprachen schon `weiterspielen` und `tierspiele-klarer`. Neu ist, dass man nach dem Neuladen im Spiel bleibt und nicht auf dem Spielplatz landet. Stimmt auch bei einer fertigen Runde.
- **„Lädst du die Seite neu“** bleibt: Die einfacheren Wörter („zu und wieder auf“, „neu öffnest“, „runder Pfeil“) stimmen nicht oder hängen vom Browser ab; Eltern lesen mit.
- Fassung B ist schwächer (Sonderfall Stufenwechsel, 12 und 12 Wörter).
- Nach dem Einbau stehen oben sechs Einträge, `technik-kurz` rutscht nach „Früher“ (nachgezählt). Kein Tier, keine Lösung, darum kein Fallen-Abgleich.
- **Befund am Rand:** Der Knopf „Alle Spiele“ zeigt in den meisten Spielen einen Pfeil nach links (`app/game-shell.tsx`), im Quiz das Spiel-Symbol. Der Pfeil liest sich wie „Zurück“, führt aber immer zum Spielplatz. Am Text muss sich nichts ändern, weil der Knopf ehrlich „Alle Spiele“ heißt.

## Entscheidung (Claude, 02.12.2026)

- **Eingebaut: die Zeile der kinder-redaktion** (oben). Beide Änderungen machen den Satz auf allen Wegen richtig und versprechen nichts doppelt.
- **Pfeil am Knopf „Alle Spiele“:** nicht in diesem PR. Er kommt mit Grund ins BACKLOG zu Umbau-Schritt 6 („Ein Spielbrett für alle Spiele“), weil dort der Spielkopf aller Spiele ohnehin vereinheitlicht wird; ein Einzelwechsel jetzt würde dort noch einmal angefasst.
- **Für die Anleitung der kinder-redaktion:** beide Vorschläge als Prüfpunkt 10 übernommen (Bedienungs-Einträge gegen Wege und sichtbare Knöpfe lesen, „Früher“ nach demselben Versprechen durchsuchen).
- **Ideen des karten-autor:** Feld `ziel` mit Knopf „Ausprobieren“ und eine Liste verbotener Technikwörter in `tests/neuigkeiten.test.mjs` kommen in die Ideen-Sammlung des BACKLOG.
