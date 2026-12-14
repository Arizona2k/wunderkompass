# Fehlerliste: Kürzung für die Lehren aus „Leiste frei vom Home-Balken“ (14.12.2026)

PR #155 bringt fünf Lehren in `docs/fehler-nicht-wiederholen.md`: zwei neue Zeilen und drei Ergänzungen bestehender Zeilen (zwei davon im Nachtrag unten). Die Liste stand vorher bei 39 286 von höchstens 40 000 Bytes. Damit Platz ist, sind in vier alten Zeilen Einzelheiten aus dem Anlass gekürzt: drei in der Tabelle, die vierte („Teil oder Foto ohne Platz“) im Nachtrag. (Richtiggestellt nach der Schlussprüfung, V2; zuerst stand hier „drei Lehren“ und „drei alten Zeilen“.) Kein Gegenmittel und kein Test fällt weg. Gestrichen ist nur der folgende Wortlaut:

| Zeile | Gestrichen |
|---|---|
| „Roter Engine-Lauf, den lokal nichts nachstellt“ | Ort der Regexe „(`foldSearch`, `words`; ohne Rekursion)“, „React erholte sich (#520)“ und zum Firefox-Bug 2096645 „Wettlauf um die Stapelgrenze, trifft jedes Regex“ |
| „Sperrklinke sieht ein neues Werkzeug nicht“ | Orte der zwei Funde: `scripts/stilvergleich.mjs` und `scripts/rundgang/rundgang.mjs` |
| „Wartende Hilfe, die nach ihrem Zeitlimit trotzdem handelt …“ | Wortlaut vorher: „`scheduleRouteRestoreNachLaden` stellte nach dem Limit Rollen und Fokus her; nach dem Neuladen in einem Spiel rollten `useHashRoute` und der Spielraum, wer zuletzt kam, gewann.“ |

Neu in der Liste:

- **Abstand auf `body`, die Dialog-Sperre nimmt ihn weg** (Abschnitt App-Code).
- **Zugeklappter Inhalt gilt als sichtbar** (Abschnitt Browser-Tests).
- In „Teil oder Foto ohne Platz“: Die Handy-Regel der Vorlese-Leiste in `kern.css` gewann nie gegen `globals.css`.

Danach: 39 962 Bytes. Die nächste neue Zeile braucht eine Verdichtung; geplant ist sie im nächsten Werkzeug-PR („Fehlerliste entlasten“, BACKLOG, Technik und Prüfung, bei „Vollprüfung als Pflicht vor dem Zusammenführen“).

**Nachtrag nach Code- und Design-Prüfung (14.12.2026):** Zwei Lehren kamen in bestehende Zeilen, ohne neue Zeile:

- „Teil oder Foto ohne Platz“: drei Dialog-Regeln in `globals.css` verloren gegen `!important` und nachgeladenes CSS (Code-Prüfung K3); Gegenmittel „Mutation je Regel“. Gestrichen dafür: „Abgleich mit Vite: `build/start-paket.ts`“ (steht im Kopf von `scripts/css-reihenfolge.mjs`) und der Zusatz „alte findet nur eine Messung der Wirkung“.
- „Abstand auf `body` …“: Der Test misst die Pass-Höhe, damit kein Rand doppelt abgezogen wird (Design-Prüfung, Befund 2). Gestrichen dafür: „mit den Schutzrändern auf `body`“ (steht schon im Titel der Zeile).

Danach: 39 988 Bytes.
