# Design-Prüfung PR #155 „Leiste frei vom Home-Balken“

Helfer: `design-pruefer` (opus / high), 14.12.2026. Grundlage waren die gebauten Stände `alt/dist` und `neu-dist` (gebaut nach dem letzten Code-Commit). Im Repository wurde nichts geändert. Bilder und Messwerte liegen nur im Scratchpad der Sitzung. Bericht leicht gekürzt.

Nichts blockiert den Merge. Zwei Punkte sind wichtig, aber älter als dieser PR; der PR macht sie etwas enger.

## Gesamteindruck je Fall

- **Ohne Schutzränder** (320, 390, 768, 1280, 1440 px; Start, Eisbär-Karte, Pass offen; Chromium, Firefox, WebKit): Alt und neu sind gleich, bis auf die gewollt neue Lage der Vorlese-Leiste am Handy. Verglichen wurden alle Elementkästen samt Abständen, Seitenbreite und -höhe sowie das Bild. Unterschiede gab es nur bei zufällig gemischten Antwortknöpfen und bei Bilddateien, die nicht byte-gleich, aber pixelgleich waren.
- **iPhone hochkant** (402×874, unten 34):
  - Die Leiste reicht lückenlos an alle drei Ränder.
  - Die Wörter enden bei 837, der Schutzrand beginnt bei 840.
  - Der Kopf reicht bis oben, nichts läuft waagerecht über.
- **iPhone als Web-App** (oben 62):
  - Der Kopf wird 126 px hoch, Marke und Knöpfe liegen frei unter der Insel.
  - Beim Rollen läuft Inhalt unter die Uhr, weil der Kopf nicht klebt. Ob das am Gerät vorkommt, ist fraglich (siehe „Nicht geprüft“).
- **iPhone quer** (874×402; 0/62/21/62):
  - Die Kopffläche reicht von 0 bis 874, der Inhalt beginnt bündig bei 86 px.
  - Die Fläche an den Seiten hat die Farbe der Seite, es gibt keine Kante.
  - Alle Dialoge bleiben im sicheren Bereich.
- **iPad** (oben 24, unten 20): sauber.
- **Weitere Seiten quer** (iPhone und Android 740×360; Globus, Spiele, Labor, Reise, Buch, Welten): nichts läuft waagerecht über.

## Befunde

**Blockierend:** keine.

**Wichtig, später (BACKLOG), am besten zusammen mit dem Feinschliff unten**

1. **Pass am Handy quer: kaum Platz für den Inhalt.**
   - Kopf (99 px) und Fuß (81 px) des Passes brauchen zusammen 180 px.
   - Für den rollbaren Teil bleiben am iPhone quer 154 px (vorher 196), am Android quer 122 px (vorher 154).
   - Am Android quer sind die Reiter nur halb zu sehen, vom eigentlichen Pass nichts. Ein Kind erkennt nicht, dass es rollen soll.
   - Vorschlag: Bei geringer Höhe (etwa `@media (max-height: 480px)`) Kopf und Fuß verdichten.
2. **Dialoge ziehen den Schutzrand doppelt ab.**
   - `2*var(--kern-schutz-hoehe)` zieht das Doppelte des größeren Randes ab.
   - Hochkant in Safari (oben 0, unten 34) wird der Pass dadurch 68 px niedriger, obwohl oben gar kein Rand ist.
   - Quer kostet es 42 statt 21 px, am Android 32 statt 16 px.
   - Vorschlag (darf auch in diesen PR): beide Ränder einzeln abziehen und die Mitte um die Hälfte ihres Unterschieds verschieben; seitlich genauso.

**Feinschliff (BACKLOG)**

3. **Vorlese-Leiste verdeckt am Seitenende den Fuß.**
   - Sie liegt jetzt richtig 12 px über der Leiste.
   - Ganz unten auf der Seite verdeckt sie aber den Satz „Wissen entdecken …“ und den Rand von „Für offline vorbereiten“.
   - Am Android quer deckt sie rund 30 % des Inhalts zwischen Kopf und Leiste, solange vorgelesen wird.
   - Vorschlag: Solange vorgelesen wird, unten Platz in Höhe der Vorlese-Leiste anfügen.
4. **Die Trennlinie über dem Fuß endet quer 62 px vor dem Rand,** die Linie unter dem Kopf geht bis an den Rand. Kaum sichtbar, aber ungleich.

## Was gut ist

- Kopf- und Leistenfläche reichen in allen Fällen lückenlos an den Rand.
- Ohne Schutzrand sind Rechner und Handys unverändert.
- Suche, Hilfe, „Für Eltern“ und die Pass-Bestätigung bleiben in allen Fällen im sicheren Bereich; der Helfer hat das mit eigenem Skript gemessen.
- Der Sprunglink ist quer ganz zu sehen.
- Der Kopf ragt bei offenem Dialog nicht über den Rand.

## Nicht geprüft

- **Echte Geräte:** Ob iOS-Safari unten 34 meldet, solange die schwebende Tab-Leiste zu sehen ist.
- **Startbildschirm-App mit oben 62:** Ohne `apple-mobile-web-app-status-bar-style` ist die Statusleiste dort wohl undurchsichtig, der Rand oben wäre dann 0. Das ist eine Annahme, nicht gemessen.
- **Firefox und WebKit mit Schutzrändern:** Dort lassen sie sich nicht nachstellen.
- **Sonst:** Bildschirmleser und „Größere Schrift“ mit Schutzrändern.

## Ideen

1. Ein Baustein für Dialoge bei geringer Höhe: Kopf einzeilig, Fuß ohne Spruch bei Pass, Hilfe und „Für Eltern“ (gegen Befund 1).
2. Platzhalter unten, solange vorgelesen wird, allgemein für alles, was fest über dem Inhalt schwebt (Befund 3).

## Für meine Anleitung

1. Seiten mit Zufall machen den Vergleich alt gegen neu unbrauchbar, und `festeTagesentdeckung` reicht dafür nicht. Vorschlag: ein fester Zufallsgeber als Hilfe in `tests/browser/harness.mjs` (`Math.random` mit Startwert über `addInitScript`), vorgeschrieben für jeden Vergleich alt gegen neu.
2. Abschnitt Schutzränder: Sie lassen sich nur in Chromium nachstellen (CDP), die Prüffälle stehen in `kern-huelle` (`SCHUTZ_FAELLE`). Auch die Höhe des Rollteils in Dialogen quer messen, nicht nur, ob der Dialog im sicheren Bereich liegt.

## Was daraus wurde (Claude, 14.12.2026)

- Befund 2: übernommen in `app/kern/kern.css`: „Mitte des sicheren Bereichs“. Dialoge und Vorlese-Leiste ziehen beide Ränder einmal ab und rücken um den halben Unterschied; der Pass ist hochkant 34 px höher als vorher.
- Befund 2, Test: übernommen in `tests/browser/kern-huelle.mjs`: „Rand doppelt abgezogen?“. Mutationsproben: mit dem alten doppelten Abzug rot (Pass 726 statt 754 px hoch), ohne das Rücken in die Mitte rot (Pass 2 px im Rand oben).
- Befunde 1 und 4: übernommen in `BACKLOG.md`: „Pass am Handy quer“, „Die Trennlinie über dem Fuß“.
- Befund 3: übernommen in `BACKLOG.md`: „Platzhalter unten in ihrer Höhe“.
- Idee 1: übernommen in `BACKLOG.md`: „als gemeinsamer Baustein für Pass, Hilfe“.
- Idee 2: übernommen in `BACKLOG.md`: „allgemein für alles, was fest über dem Inhalt schwebt“.
- „Für meine Anleitung“ 1: übernommen in `.claude/agents/design-pruefer.md`: „Vergleich alt gegen neu mit Bildern“. Statt einer neuen Hilfe im Harness ist `zufallFest` aus `scripts/stilvergleich.mjs` jetzt exportiert.
- „Für meine Anleitung“ 2: übernommen in `.claude/agents/design-pruefer.md`: „wie viel Platz zum Rollen in Dialogen quer bleibt“.
