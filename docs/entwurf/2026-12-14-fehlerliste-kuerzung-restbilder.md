# Fehlerliste: Kürzung für die Lehren aus „Vier neue Fotos“ (14.12.2026)

PR #156 bringt zwei Lehren in `docs/fehler-nicht-wiederholen.md`. Die Liste stand vorher bei 39 988 von höchstens 40 000 Bytes.

- **Neue Zeile:** „Neues Foto macht die Karte zum Startbild“ (Design-Prüfung PR #156; Schlussprüfung H3).
- **Ergänzung einer Zeile:** „Text, Aufbau, Adresse, Ladeweg oder Auswahl geändert, Tests oder Exporte vergessen“ hat jetzt den vierten Fall (Schlussprüfung V1: `home-visits` kopierte die alte Startbild-Auswahl) und das Gegenmittel „Listen der App importieren, nie nachbauen“.

Damit Platz ist, sind in zehn alten Zeilen Einzelheiten aus dem Anlass gekürzt. Kein Gegenmittel und kein Test fällt weg. Gestrichen oder ersetzt ist nur der folgende Wortlaut:

| Zeile | Gestrichen oder ersetzt |
|---|---|
| „WebKit unter Linux ignoriert `font-optical-sizing: auto`“ | „(122 gegen 135 px bei 16 px)“ und „Der erste Testkommentar nannte bei 320 px 16 px frei, Chromium und Firefox ließen 4,5 px.“ |
| „Sperrklinke sieht ein neues Werkzeug nicht“ | „Die Sperre dagegen las nur `tests/browser/`, die gegen ungewartete Browserfehler auch (zwei Funde).“ |
| „Playwright rollt selbst, der Test fürs Rollen sieht es nicht“ | „, gegen den alten Stand war nur der Fokus rot“ |
| „Teil oder Foto ohne Platz“ | „(25.11. M1, W1, V1)“ |
| „Roter Engine-Lauf, den lokal nichts nachstellt“ | „(PR #150, 09.12.2026, später Fund; PR #153 und wohl 23.11.2026 in `offline-resilience`)“ wurde „(PR #150, später Fund, und PR #153, 09. und 14.12.2026)“ |
| „Versuch eines Helfers füllt den Speicher …“ | „installierte sich verschachtelt nach, bis der OOM-Killer die Browser der Prüfkette beendete“ wurde „füllte den Speicher, der OOM-Killer beendete die Browser der Prüfkette“ |
| „Build oder Test hängt still an der Umgebung des Containers“ | „(Code-Prüfung V1)“ und „(Gegenprobe `ohne-git-ungeordnet`)“ |
| „Pass gelesen, bevor die Seite ihn schrieb“ | „(`app/saved-games.tsx`)“ |
| „Limit-Fehlalarm bei Helferberichten“ | „(„Quote 89 %“)“ |
| „Hintergrund-Läufe enden nach 30 Minuten“ | „nach 29 von rund 44 Minuten“ wurde „nach 29 Minuten“ |

In der Zeile „Text, Aufbau …“ ist außerdem die Klammer verdichtet: „(Schriften 01.12., Zurück im Spiel 02.12., PR #148 09.12.2026; dreimal, späte Funde)“ wurde „(01.12., 02.12., PR #148 09.12., PR #156 14.12.2026; viermal, drei späte Funde)“.

Danach: 39 997 Bytes. Damit ist der Werkzeug-PR „Fehlerliste entlasten“ fällig (BACKLOG, Technik und Prüfung, bei „Vollprüfung als Pflicht vor dem Zusammenführen“); die nächste Lehre hat keinen Platz mehr.
