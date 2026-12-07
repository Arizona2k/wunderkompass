# Helfer-Einsatzplan

Entscheidet Claude (Nutzer, 25.11.2026: „wer welches Modell nimmt, musst du entscheiden“). Hier steht für jeden Helfer: welches Modell und warum, wann er anfängt und wann er wieder läuft. Claude passt den Plan an, sobald ein Helfer daneben liegt, und nennt die Änderung im nächsten Bericht. Die Tabelle in `CLAUDE.md` und die Kopfzeilen in `.claude/agents/*.md` folgen diesem Plan.

## Grundsätze

- **Stärke nach Folgen:** Wo ein Fehler Kinder trifft (falsche Fakten, unfaire Fragen, verlorener Pass, schwere Texte), nimmt der Helfer `opus`. Wo er viele Klicks oder Suchen macht und Claude das Ergebnis ohnehin prüft, reicht `sonnet`. `fable` prüft zuletzt das Ganze. `haiku` zurzeit nicht: Massenprüfungen, bei denen nur ja oder nein zählt, sind Tests; `haiku` nur nach einer Probe für Urteile ohne feste Regel (Modell-Prüfung, 07.12.2026).
- **Höher stufen, wenn etwas durchrutscht:** Findet eine spätere Prüfung, was ein Helfer hätte sehen müssen, schärft Claude zuerst seine Anleitung (Abschnitt „Aus Fehlern lernen und vorausdenken“). Rutscht danach wieder etwas Gleichartiges durch, läuft er zuerst noch einmal am bekannten Fund (Nachlauf: alter Stand, alte Anleitung und Fehlerliste). Angehoben wird, was dort den Fund bringt: eine höhere Stufe oder ein stärkeres Modell. Bringt beides nichts, bleibt es bei der schärferen Anleitung (Messung am `code-pruefer`, 07.12.2026).
- **Stufe:** `high` ist die Grundstufe für jede Prüf- und Schreibarbeit; `medium` nur für Suchen mit vielen Werkzeugschritten (`bild-recherche`). `xhigh` nur, wo ein Nachlauf an einem bekannten Fund einen Gewinn belegt, oder als gekennzeichnete Messung (der `schluss-pruefer` am Phasenende); eine abweichende Stufe setzt der Aufruf mit dem Parameter `effort`. Ob Modell und Stufe passen, prüft der `technik-pruefer` (Punkt 5 seiner Anleitung; [erster Bericht](entwurf/2026-12-07-modell-pruefung-helfer.md)).
- **Herunterstufen, wenn es reicht:** Liefert ein Helfer über mehrere Einsätze nur Bestätigungen und keine Funde, prüft Claude, ob ein schwächeres Modell oder seltenere Einsätze genügen. Das spart Nutzungslimit für die Stellen, die zählen.
- **Gründlich in jedem Bestand:** Ein Helfer, der etwas anpackt, prüft das Neue und das Alte in der Nähe gleich gründlich, auch Themen, die bald kommen (Regel „Kein Bestandsschutz“).

## Je Helfer

| Helfer | Modell / Stufe | Warum | Fängt an | Läuft wieder |
|---|---|---|---|---|
| `karten-autor` | opus / high | Schreibt alle Kindertexte; Ton und Quellen müssen stimmen | Beim Entwurf jedes neuen oder geänderten Kindertexts, große Aufträge in Paketen | Nach Prüferfunden nur für die betroffenen Texte |
| `kinder-redaktion` | opus / high | Verständlichkeit für 5- bis 10-Jährige braucht Feingefühl | Jede Fassung eines Kindertexts, auch „Was ist neu?“ | Nach jeder Umschreibung, nur für die geänderten Texte |
| `fakten-pruefer` | opus / high | Falsche Aussagen sind der teuerste Fehler | Jede neue oder geänderte Aussage, Zahl oder Verbindung, in Paketen | Nach jeder inhaltlichen Korrektur, nur für die Korrektur |
| `stufen-pruefer` | opus / high | Ratemuster und unfaire Fallen sind schwer zu sehen | Jede neue oder geänderte Frage, Falle oder Stufe | Nach Änderungen an Fallen oder Fragen |
| `code-pruefer` | opus / high | Schützt Pass, IDs und Links. `xhigh` brachte am alten Stand von A1 keinen Gewinn beim gesuchten Befund ([Messung, 07.12.2026](entwurf/2026-12-07-messung-code-pruefer-xhigh-a1.md)) | Jede Code-Änderung, vor dem PR | Nach Korrekturen an Code, nur der Diff seit seinem Bericht |
| `design-pruefer` | opus / high | Seit 25.11.2026 statt sonnet: Der Design-Umbau „Kompass“ ist der wichtigste sichtbare Schritt, und Stimmigkeit über viele Seiten braucht mehr Urteil | Jede sichtbare Änderung, vor dem PR | Nach sichtbaren Korrekturen, nur die betroffenen Ansichten; nach Umbau-Schritt 7 prüfen, ob `sonnet` wieder reicht |
| `spieltester` | sonnet / high | Viele Klicks im Browser; sein Urteil prüfen danach die Fach-Helfer | Sichtbare Änderung an Spiel, Karte, Labor, Reise oder Bedienung, mit genauem Namen, Weg, Rolle und Gerät | Nach Korrekturen am Ablauf; am Phasenende |
| `bild-recherche` | sonnet / medium | Suchen und Lizenzen lesen; Claude prüft jeden Nachweis vor dem Einbau | Für jede Karte ohne freies Original, in Paketen von etwa 8 | Wenn ein Kandidat abgelehnt wird |
| `ideen-scout` | opus / high | Seit 25.11.2026 statt sonnet: Er soll weiter denken als naheliegende Ideen; läuft selten | Vor jedem neuen Bereich oder Spiel und einmal je Phase | Wenn ein Entwurf hängt |
| `technik-pruefer` | opus / high | Seit 25.11.2026 statt sonnet: prüft, räumt auf, plant voraus und schlägt Verbesserungen vor | Nach Merges mit App-, Inhalts-, Test- oder Werkzeugänderung im Hintergrund („Vorausdenken“, höchstens einmal am Tag), nach jedem späten Fund, am Phasenende | Wenn seine Vorschläge umgesetzt sind, prüft er sie beim nächsten Lauf mit |
| `schluss-pruefer` | fable / high, Phasenende xhigh | Letzter, unabhängiger Blick auf das Ganze | Jeder PR mit App-, Inhalts-, Test- oder Werkzeugänderung, vor PR-Link oder Auto-Merge | Nach blockierenden Funden, nur die Korrektur |

## Ablauf je Schritt

Der Ablauf steht in den Kurzbefehlen: `/weiter` (Einstieg), `/textrunde` (Texte), `/pruefen` (vor dem PR, mit `schluss-pruefer` zuletzt), `/nach-merge` (Vorausdenken).
