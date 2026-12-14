# Code-Prüfung Umbau-Schritt 3a „Kopf, Leiste, Fuß“ (PR #153)

Helfer: `code-pruefer` (opus / high), 14.12.2026. Geprüft: Commits `7066a177`, `07570da2`, `9e49df00` (den dritten nach einem Nachtrag). Proben gegen den Entwicklungsserver: 1 und 2 auf `07570da2` (08:46 bis 08:48 UTC), 3 auf `9e49df00`; `--sieger` um 08:48:36 UTC auf einem Zwischenstand, in dem `kern.css` schon wie in `9e49df00` war.

## Ergebnis

Bereit nach einer kleinen Änderung (V1). Pass, IDs, Links und Offline unverändert in Ordnung.

## Befunde

**Blockierend:** keine.

**Vor dem Merge beheben**

- **V1. `leisteLuft` fängt keinen Sprung der Schriftstärke ab, obwohl der Kommentar es sagt** (`tests/browser/kern-huelle.mjs`, Kopfkommentar vor `KOPF_FAELLE`; `app/kern/kern.css`, aktiver Eintrag der Leiste). „WunderKompass Text“ (Andika) hat nur die Dateien 500 und 700. Ein verlangtes 800 nimmt die 700er Datei: Das alte `font-weight: 800` am aktiven Eintrag war schon vorher wirkungslos, „Leiste ohne Gewichtssprung“ ändert nichts Sichtbares. Gemessen in allen drei Engines: 800 wieder eingespielt, Breiten auf die Hundertstel gleich (z. B. „Spielen“ bei 320 px 49,39 px), kleinste Lücke 4,59 px, grün; echter Sprung (alle 500, aktiv 700): Lücken 5,23 / 5,44 / 6,08 px, weiter grün. Vorschlag: In `kopfUndLeiste` prüfen, dass jedes Wort in den drei Zuständen gleich breit ist (± 0,1 px), sonst den Satz streichen; im PR-Text „ohne Gewichtssprung“ nicht als sichtbare Änderung nennen.

**Später / klein**

- **K1.** `scripts/marke-bilder.mjs` startet Chromium, steht aber nicht in `WERKZEUGE` (`tests/browser-dateien.mjs`). In einer Kopie eingetragen: alle fünf Sperrklinken mit `browserDateien` grün.
- **K2.** In den Luft-Fällen fehlt „360 große Schrift“. Heute dieselbe CSS wie 360 normal; eine spätere Regel `.large-reading … 16px` ab 360 px gäbe grob geschätzt (nicht gemessen) rund 4,3 px und würde nie gemessen.
- **K3.** `tests/marke.test.mjs` prüft die PNG-Bilder nur auf ihre Größe. Ändert jemand eine Kern-Farbe und vergisst das Skript, bleiben App-Symbol und Vorschaubild still alt (Idee 1).

## Geprüft und in Ordnung

- `pnpm test` auf `07570da2` und in einer Kopie auf `9e49df00`: je 788/788 grün.
- Pass, IDs, Links: Diff berührt weder Speicher noch Fixtures noch `bereiche.ts` noch Routen; kein Rest von „Lernwelt durchsuchen“ außerhalb von `docs/` und BACKLOG; „Suchen“ trifft genau einen Knopf (der auf der Startseite heißt „WunderKompass durchsuchen …“); die Umbenennungen in 9 Testdateien sind reine Namenswechsel.
- Offline: alle fünf PNG, `favicon.svg` und das Manifest stehen in `ASSETS` von `dist/learning-worker.js`.
- `node scripts/marke-bilder.mjs` in einer Kopie: alle sechs Dateien Byte für Byte gleich.
- Die vier Gleichstände `.kern-knoepfe .kern-knopf` gegen `.stufen-vorschlag …` (`--sieger origin/test-live`) sind vom Bau her ohne Wirkung: `.kern-knoepfe` nur in `kopfzeile.tsx` mit zwei Knöpfen ohne Kinder, `.stufen-vorschlag` nur in `stufen-vorschlag.tsx`.
- Systemfarben: `emulateMedia({forcedColors})` greift in allen drei Engines; `leisteSystemfarben` prüft überall.
- Raster aus `9e49df00`: bei 320 px Marke 0 px aus dem Link (altes Raster 3,2 px, Chromium und Firefox; WebKit mit beiden sauber); bei 340, 359, 360 und 390 px beide Raster gleich.
- Tastatur bei 320 px: Sprunglink → Marke → Leiste; Sprunglink bei Fokus sichtbar; Fokusrahmen der Marke im Kopf. Suche und Pass nach der Leiste ist BACKLOG Punkt 14.
- Große Schrift am Tablet (768, 899, 1199 px): „Welten“ und „Spielen“ reichen bei 768 px 1,3 bzw. 2,1 px in den Innenabstand ihres Links, nicht hinaus; älterer Stand.
- Neue Testteile gegen die Regeln in `harness.mjs`: Regel 7 (Pass per `addInitScript`), 3 (`bereichOeffnen`), 4 (Tab, dann `focus()`), 2 (kein festes `route`); eigener Chromium in `finally` geschlossen.
- `kopfPlatz`-Gegenproben (gedacht, eine gemessen): ohne runde Form rot, Innenabstand 12 px rot („kein Kreis“), Wort ab 768 px rot, Marke 18 px bei 320 px rot.
- Kontrast gerechnet: `.offline-ready` #2E7A55 auf #EDF1EA 4,55:1, Text der Offline-Box #4A5F70 5,8:1.

## Nicht geprüft

Keine großen Suiten, kein Build, kein Service Worker im Browser; Ersatz alter installierter App-Symbole auf Android und iOS ist eine Annahme; Kontrast nur gerechnet; Lücken auf echten Handys mit Hinting.

## Ideen

1. Farbprobe der PNG-Bilder im Unit-Test (Randpixel von maskierbarem Symbol und Apple-Symbol gegen `--kern-petrol`), ohne Browser.
2. Prüfung „Schriftstärke ohne Wirkung“: `font-weight` für eine Familie ohne eigene `@font-face`-Datei melden.

## Für meine Anleitung

1. Bei Prüfungen, die Schriftstärke oder -größe schützen sollen: zuerst die Stärken der Schrift als Datei nachsehen, dann die Gegenprobe mit `addStyleTag` messen.
2. Proben gegen den Entwicklungsserver gelten für den Stand zur Uhrzeit der Probe; vor und nach jeder Probe `git status` und Änderungszeit notieren.

## Was daraus wurde (Claude, 14.12.2026)

- V1: `kopfUndLeiste` prüft jetzt, dass jedes Wort der Leiste mit „Start“, „Welten“ und „Spielen“ aktiv gleich breit ist (± 0,1 px); Kommentar entsprechend. Im PR-Text und CHANGELOG steht „ohne Gewichtssprung“ nicht als sichtbare Änderung.
- K1: `scripts/marke-bilder.mjs` steht in `WERKZEUGE`.
- K2: Fall „360 große Schrift“ aufgenommen.
- K3 / Idee 1: `tests/marke.test.mjs` liest das erste Pixel jedes PNG (bei jedem Filter roh) und vergleicht es mit den Kern-Farben bzw. mit „durchsichtig“.
- Idee 2: nicht übernommen. Die Textschrift hat nur zwei Stärken, die Kopfschrift ist variabel; den Fall, der Kinder trifft (ein Wort springt beim Wechsel), fängt jetzt der Vergleich der Wortbreiten aus V1. Eine allgemeine Prüfung lohnt erst mit einer dritten Schriftfamilie.
- Für meine Anleitung 1 und 2: übernommen in `.claude/agents/code-pruefer.md`: „welche Stärken die Schriftdateien wirklich haben“, „Proben gegen den Entwicklungsserver gelten nur für den Stand zur Uhrzeit der Probe“.
