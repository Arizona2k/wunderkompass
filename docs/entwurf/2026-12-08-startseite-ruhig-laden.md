# Startseite und Wissenskarte laden ruhig (PR #148, 08.12.2026)

Anlass: BACKLOG „Fuß der Startseite springt nach dem Laden um über 1000 px“ und „Klick in den Fuß bei festgehaltener Anfrage“. Ein Tipp in den Fuß ging auf einem langsamen Handy ins Leere, weil der Fuß noch nach unten rutschte; in den Tests verpufften deshalb schon zwei Klicks (CI-Lauf 45397127026 und 48050055674, beide Firefox).

## Ursachen (gemessen)

Gemessen wurde die Lage des Fußes in jedem Bild (`requestAnimationFrame`) ab dem Aufruf der Seite, dazu Layout-Verschiebungen (`PerformanceObserver`, `layout-shift`) und eingefügte Elemente (`MutationObserver`). Gebaute Stände im Vergleich (Vorschau-Server, Service Worker aus), Chromium, je Breite mehrere Läufe mit normalem und gebremstem Netz (300 ms Latenz, 1,5 Mbit/s, CPU 4-fach langsamer).

1. **Nachgeladene Teile ohne Platzhalter.** Die Tagesentdeckung (`app/earth-explorer.tsx`), das Bild des Kopfmotivs, die Vorschau der Aktivitäten und die Aktivitäten selbst (`app/discovery-central.tsx`) kamen über `lazy` mit `fallback={null}`. Sie erschienen erst nach dem ersten Bild und schoben den Fuß am Handy um rund 2700 px nach unten.
2. **Fotos ohne Platz vor dem Laden.** In der Tagesentdeckung und im Kopf stehen Fotos mit `width:auto;height:auto` in einer Figur mit `width:fit-content`. Bis zum Laden ist so ein Bild 0 × 0 px groß; danach wächst es auf bis zu 430 px Höhe.
3. **Ladezeile des Passes.** „Dein Entdeckerpass wird geladen …“ erschien beim Öffnen für Hundertstelsekunden und verschwand wieder; jede Seite rutschte dabei um eine Zeile.
4. **Wissenskarte: Nachweis kommt spät.** Das Kartenfoto wartete auf die Liste aller Bildnachweise (`world-photos.json`); erst dann erschien die Nachweiszeile (209 px bei 320 px Breite), und alles darunter rutschte um 269 bis 295 px. Die Fotodaten jeder Karte mit Foto stehen aber schon im Kartenverzeichnis (`homePhoto`, 86 Karten) oder in `world-photo-core.json` (6 Karten); keine Karte mit Foto fehlt.
5. **Schriftwechsel.** Wenn die Webschriften eintreffen, verschiebt sich der Fuß um 25 bis 33 px. Gegenprobe ohne Webschriften: in allen Läufen kein Sprung. Nicht in diesem PR (siehe „Offen“).

## Lösung

- Die vier Teile der Startseite kommen mit dem Startpaket (statisch eingebunden). Kosten: das Startpaket wächst von 243 347 auf 255 117 Byte gzip (Grenze 293 000).
- Die Ortskarte rechnet die Equal-Earth-Projektion selbst (`app/topic-map-layout.mjs`) statt mit `d3-geo`; mit `d3-geo` wäre das Startpaket um 25,5 kB statt 11,8 kB gewachsen. `tests/topic-map.test.mjs` vergleicht alle Orte des Katalogs und ein Gitter über die ganze Erde mit `d3-geo` (Abweichung unter 10⁻⁹ px).
- Fotos bekommen Seitenverhältnis und Eigenbreite als CSS-Variablen (`app/world-media.tsx`); die Startseite rechnet daraus die Breite schon vor dem Laden (`app/discovery.css`, „Platz vor dem Laden“). Die Eigenbreite ist bei `srcset` der Platz aus dem `sizes`-Attribut, sonst die Breite der Datei. Fehlt eine Variable, gilt die Regel nicht, und das Bild verhält sich wie vorher.
- Die Ladezeile des Passes erscheint erst nach 800 ms (`SpaeteMeldung` in `app/learning-components.tsx`).
- Das Kartenfoto bekommt seine Fotodaten gleich mit (`immediatePhoto` in `app/kern/karte/kartenbild.tsx`). Ebenso die Kacheln der Welt-Übersicht (`app/world-view.tsx`, Fund der Design-Prüfung: auf `#world/animals` bei 390 px rutschte der Fuß um 374 px, wenn die Nachweisliste spät kam).
- Nebenwirkung, gefunden von der Design-Prüfung: `science-diagram.css` und `topic-map.css` kommen jetzt mit der Haupt-CSS, vor den Regeln der Startseite. Dadurch hatte der Nachweis der Fotosynthese-Zeichnung in „Eine Frage. Zwei Welten.“ plötzlich 14 statt 16 px Schrift. Das neue Bild gilt (wie alle Nachweise der Kacheln); `app/discovery.css` nennt das Schaubild jetzt mit einem stärkeren Wähler, damit es nicht mehr an der Reihenfolge hängt. Sonst zeigte ein Vergleich der berechneten Stile auf 19 Wissensspuren und 23 weiteren Seiten keinen Unterschied.
- Im freien Fotoplatz zeigt Firefox den Alt-Text nicht mehr als Fließtext (`color: transparent`).

## Messwerte

Sprung des Fußes beim Laden der Startseite (Chromium, größter Wert aus mehreren Läufen, normales und gebremstes Netz):

| Breite | vorher | nur Teile mitgeladen | dazu Fotoplatz und Ladezeile |
|---|---|---|---|
| 390 px | rund 2700 px | rund 190 px | 0 px |
| 320 px | rund 2900 px | 150 bis 175 px | 0 bis 25 px |
| 768 px | rund 2100 px | 14 bis 42 px | 0 bis 28 px |
| 1440 px | rund 1150 px | 17 bis 55 px | 0 bis 32 px |

CLS bei 1440 px jetzt 0 bis 0,015. Die Restsprünge kommen nur vom Schriftwechsel.

Fotoplatz: In 322 von 322 Messungen (Startseite, alle Motive, vier Breiten) ist die fertige Größe eines Fotos gleich der alten (± 1 px), und der Platz vor dem Laden ist gleich der fertigen Größe (± 1 px).

Eisbär-Karte (`#world/topic/animal-polar-bear`, Chromium, normales Netz): vorher drei Stufen (leere Hülle, Karte, Nachweiszeile), jetzt zwei; die letzte Stufe von 269 px ist weg. CLS bei 768 px 0,075 → 0,025, bei 1440 px 0,051 → 0,017. Die verbleibende Stufe ist der Wechsel von der leeren Hülle zur Karte; der Fuß liegt dabei in allen vier Breiten unterhalb des sichtbaren Bereichs.

## Test

Neuer Schritt `ladenOhneSprung` in `tests/browser/kern-huelle.mjs` (CI-Satz, alle drei Engines): Startseite bei 390, 1024 und 1440 px, Eisbär-Karte bei 320 px, Welt-Übersicht der Tiere bei 390 px (Fall „Tierwelt 390“, seit der Design-Prüfung). Fotos und Schriften werden festgehalten; ab der Überschrift zeichnet die Seite in jedem Bild die Lage des Fußes auf. Dann kommen die Fotos (der Test prüft, dass das Foto der Tagesentdeckung bzw. der Karte wirklich ankommt), und die Seite rollt bis unten. Grenze: 2 px. Den Fall 1024 px und die Ankunft des Fotos brachte die Code-Prüfung; sie deckt die Regeln für 801 bis 1100 px.

Dazu zwei schnelle Sperren in `tests/laden-ohne-sprung.test.mjs` (Ideen der Code-Prüfung): Jedes `Suspense` in `app/` und `components/` hat einen Platzhalter (keiner zeigt nichts), und der Fotoplatz `--foto-platz` in `discovery.css` folgt genau den `sizes` der Fotos in `world-media.tsx`. Beide gegen einen absichtlich falschen Stand geprobt: rot.

Probe mit einem Skript gleichen Ablaufs gegen beide Stände, je Engine ein Lauf:

| Fall | Chromium vorher / neu | Firefox vorher / neu | WebKit vorher / neu |
|---|---|---|---|
| Startseite 390 | 2669 / 0 px | 2698 / 0 px | 2909 / 0 px |
| Startseite 1440 | 1102 / 0 px | 1153 / 0 px | 1198 / 0 px |
| Eisbär-Karte 320 | 295 / 0 px | 294 / 0 px | 295 / 0 px |

Gilt das über diese drei Fälle hinaus? Nachgemessen mit demselben Ablauf (Chromium, ein Lauf je Fall), weil die Kinder-Redaktion fragte, ob „eine Wissenskarte“ für jede Karte stimmt:

| Fall | vorher | neu |
|---|---|---|
| Karten bei 320 px: Marie Curie (Porträt) / Löwe | 60 / 107 px | 0 / 0 px |
| Karten bei 320 px: Pyramiden, Burj Khalifa, Glühbirne, Steinwerkzeuge, Stromkreis (Foto, Zeichnung, Motiv) | 0 px | 0 px |
| Startseite 390 / 1440 mit Tagesentdeckung Marie Curie (Porträt) | 2772 / 1334 px | 0 / 0 px |
| Startseite 390 / 1440 mit Tagesentdeckung Pyramiden | 2685 / 1073 px | 0 / 0 px |
| Startseite 390 / 1440 mit Tagesentdeckung Steinwerkzeuge (Zeichnung) | 2863 / 1136 px | 0 / 0 px |

Kein weiterer Testfall: Karten mit Zeichnung oder Motiv waren schon vorher ruhig, und Porträt wie Querformat laufen über dieselben Maße (`fotoMasse`), die der Elefant der festen Tagesentdeckung und der Eisbär schon prüfen.

## Offen

- **Karte „Weiter entdecken“:** Bei gespeichertem Pass erscheint sie erst, wenn der Pass gelesen ist, und schiebt alles darunter nach unten: 45 bis 60 ms nach der Überschrift, der Fuß rutscht um 105 px (1440 px) bzw. 153 px (390 px) (Messung der Code-Prüfung, Chromium). Nicht im Test (frischer Pass). BACKLOG.
- **Schriftwechsel:** 25 bis 33 px beim ersten Besuch. Die Ersatzschriften sind schon angeglichen (`size-adjust`, `app/kern/kern.css`); `schriftenOhneSprung` hält Zeilenhöhe und Breite fest. Ein weiterer Schritt lohnt erst, wenn Kinder ihn merken. BACKLOG.
- **`FUSS_AUSNAHMEN` bleibt bei 3:** Die direkten Klicks in `offline-resilience.mjs` bleiben, weil der native Lauf von `journeys` selbst eine Anfrage festhält und `klickNachRuhe` darauf warten würde. Auf der Karte, auf der sie klicken, wandert der Fuß nach der Überschrift jetzt nicht mehr; das Zeitfenster für einen verlorenen Klick ist damit weg. Der Weg zu 0 (Warten auf eine ruhige Lage des Ziels) bleibt im BACKLOG.
- Die gebremste Messung der Karte lief nicht bis zur fertigen Karte (das Messfenster war zu kurz); die Karte ist nur mit normalem Netz und mit festgehaltenen Fotos (Test) gemessen.
