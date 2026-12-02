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
